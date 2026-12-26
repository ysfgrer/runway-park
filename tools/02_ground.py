"""Partition the drawing into non-overlapping material polygons per tile, shape terrain, triangulate, export."""
import sys,pickle,math,struct,time,os,collections
import numpy as np
import multiprocessing as mp
Pool=mp.get_context('fork').Pool
from shapely.geometry import Polygon,box,MultiPolygon,LineString,Point
from shapely.ops import unary_union
from shapely import STRtree,make_valid,set_precision
import shapely, mapbox_earcut as earcut
from scipy import ndimage as ndi
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(__file__)); from common import *
W=sys.argv[1]; OUT=sys.argv[2]
G=[];HF=None
def clean(g):
    if not g.is_valid: g=make_valid(g)
    ps=polys(g)
    return MultiPolygon() if not ps else unary_union(ps)
def op(f,a,b):
    try: return clean(getattr(shapely,f)(a,b,grid_size=0.001))
    except Exception:
        a=clean(a.buffer(0)); b=clean(b.buffer(0))
        try: return clean(getattr(shapely,f)(a,b,grid_size=0.002))
        except Exception: return clean(getattr(shapely,f)(a.buffer(0.0005),b.buffer(0.0005)))
def topoly(rings):
    g=None
    for r in rings:
        if abs(area(r))<1e-4: continue
        p=Polygon(r)
        if not p.is_valid: p=clean(p)
        g=p if g is None else op('symmetric_difference',g,p)
    return g
def polys(g):
    if g.is_empty: return []
    if g.geom_type=='Polygon': return [g]
    if hasattr(g,'geoms'): return [q for a in g.geoms for q in polys(a)]
    return []
def load():
    D=pickle.load(open(W+'/flat1000.pkl','rb')); L=[]
    for o in D['out']:
        l=o[2]
        if o[0]!='H' or l in D['off'] or not o[6] or not o[9]: continue
        if l in SHADOW or l in BUILD or is_tree(l) or is_plant(l) or is_furn(l): continue
        m=mat_of(l,o[6])
        if m is None: continue
        if o[6]==(238,233,216): m=8
        if l=='cicek' and o[8]=='SOLID' and abs(area(o[9][0]))<3: continue
        g=topoly(o[9])
        if g is None or g.is_empty: continue
        if l.startswith(('R68_outer_meadow','R68_edges_','R68_kite_long_grass','R68_outer_forest')) and g.area>20: g=clean(g.simplify(.12))
        L.append((g,m,o[6],o[11] if o[11] is not None else 0,l))
    return D,L
def tile(t):
    i,j=t; x=X0+i*TILE; y=Y0+j*TILE; bx=box(x,y,x+TILE,y+TILE)
    idx=sorted(TREE.query(bx)); items=[]
    rem=bx; parts=[]
    for k in reversed(idx):
        g,m,c,a,l=G[k]
        q=op('intersection',g,rem)
        if q.is_empty or q.area<1e-3: continue
        parts.append((q,m,c,a)); rem=op('difference',rem,q)
        if rem.is_empty or rem.area<1e-3: break
    if not rem.is_empty and rem.area>1e-3: parts.append((rem,0,(242,241,236),0))
    # merge by key
    key=collections.defaultdict(list)
    for q,m,c,a in parts: key[(m,c,a if m in(9,10,11) else 0)].append(q)
    res=[]
    for (m,c,a),qs in key.items():
        u=clean(shapely.union_all(qs,grid_size=0.001))
        for p in polys(u):
            if p.area>2e-3: res.append((p,m,c,a))
    return (i,j,res)
def init(): pass
def sampleH(x,y):
    fx=(x-X0)/HS-0.5; fy=(y-Y0)/HS-0.5
    return ndi.map_coordinates(HF,[np.atleast_1d(fy),np.atleast_1d(fx)],order=1,mode='nearest')
def tri(p):
    v=[];ends=[]
    for r in [p.exterior]+list(p.interiors):
        c=np.asarray(r.coords)[:-1]; v.append(c); ends.append(sum(len(q) for q in v))
    v=np.concatenate(v); return v,earcut.triangulate_float64(v,np.array(ends,dtype=np.uint32))
RAISE={11:0.07}
def mesh(t):
    i,j,res=t; x=X0+i*TILE; y=Y0+j*TILE
    V=[];A=[];I=[];n=0; WV=[];WI=[];wn=0;WK=[]
    step=2.0; ii=slice(max(0,int((y-Y0)/HS)-1),int((y+TILE-Y0)/HS)+2); jj=slice(max(0,int((x-X0)/HS)-1),int((x+TILE-X0)/HS)+2)
    act=ACT[ii,jj].any()
    cells=[box(x+a*4,y+b*4,x+a*4+4,y+b*4+4) for a in range(16) for b in range(16)] if act else None
    cact=None
    if act:
        cact=[ACT[int((c.bounds[1]-Y0)/HS):int((c.bounds[3]-Y0)/HS)+1,int((c.bounds[0]-X0)/HS):int((c.bounds[2]-X0)/HS)+1].any() for c in cells]
        ac=[c for c,a in zip(cells,cact) if a]; restarea=unary_union([c for c,a in zip(cells,cact) if not a]) if not all(cact) else None
        sub=[]
        for c in ac:
            b=c.bounds
            for a_ in range(2):
                for b_ in range(2): sub.append(box(b[0]+a_*2,b[1]+b_*2,b[0]+a_*2+2,b[1]+b_*2+2))
    for p,m,c,a in res:
        if m in(18,19):   # water: separate surface + basin floor handled at runtime
            v,ix=tri(p); WV.append(v); WI.append(ix+wn); wn+=len(v); WK+= [m]*len(v)
            # skirt walls + floor in ground mesh
            depth=0.75 if m==18 else 2.2
            fl=sampleH(v[:,0],v[:,1])-depth
            V.append(np.column_stack([v,fl])); A.append(np.tile([24 if m==18 else 23,150,160,130,0],(len(v),1))); I.append(ix+n); n+=len(v)
            for r in [p.exterior]+list(p.interiors):
                cs=np.asarray(r.coords); keep=[]
                for q in range(len(cs)-1):
                    a0,b0=cs[q],cs[q+1]
                    if (abs(a0[0]-b0[0])<1e-6 and min(abs(a0[0]-x),abs(a0[0]-x-TILE))<1e-6) or (abs(a0[1]-b0[1])<1e-6 and min(abs(a0[1]-y),abs(a0[1]-y-TILE))<1e-6): continue
                    ha=sampleH(a0[0],a0[1])[0]; hb=sampleH(b0[0],b0[1])[0]
                    V.append(np.array([[a0[0],a0[1],ha+.05],[b0[0],b0[1],hb+.05],[b0[0],b0[1],hb-depth],[a0[0],a0[1],ha-depth]])); A.append(np.tile([24 if m==18 else 23,176,178,150,0],(4,1))); I.append(np.array([0,1,2,0,2,3,0,2,1,0,3,2],dtype=np.uint32)+n); n+=4
            continue
        ps=[p]
        if act and m!=11:
            ps=[]
            if restarea is not None: ps+=polys(op('intersection',p,restarea))
            pp=shapely.prepared.prep(p)
            for c_ in sub:
                if pp.contains(c_): ps.append(c_)
                elif pp.intersects(c_): ps+=polys(op('intersection',p,c_))
        for q in ps:
            if q.area<1e-4: continue
            v,ix=tri(q)
            if len(ix)==0: continue
            hh=sampleH(v[:,0],v[:,1])
            if m==11:
                hh=sampleB(v[:,0],v[:,1])+RAISE[11]
                cs=np.asarray(q.exterior.coords)
                for s in range(len(cs)-1):
                    a0,b0=cs[s],cs[s+1]; ha=sampleB(a0[0:1],a0[1:2])[0]+RAISE[11]; hb=sampleB(b0[0:1],b0[1:2])[0]+RAISE[11]
                    V.append(np.array([[a0[0],a0[1],ha],[b0[0],b0[1],hb],[b0[0],b0[1],hb-.32],[a0[0],a0[1],ha-.32]])); A.append(np.tile([11,120,86,58,200],(4,1))); I.append(np.array([0,2,1,0,3,2],dtype=np.uint32)+n); n+=4
            V.append(np.column_stack([v,hh])); A.append(np.tile([m,c[0],c[1],c[2],int(a)],(len(v),1))); I.append(ix.astype(np.uint32)+n); n+=len(v)
    def pack(V,I):
        V=np.concatenate(V); I=np.concatenate(I).astype(np.uint32); return V,I
    out=b''
    V,I=pack(V,I); A=np.concatenate(A).astype(np.uint8)
    # weld identical verts
    q=np.round(np.column_stack([(V[:,0]-x)*1000,(V[:,1]-y)*1000])).astype(np.int64); q=np.clip(q,0,65535); z=np.round((V[:,2]+8)*1000).astype(np.int64)
    key=np.column_stack([q,z,A]); u,inv=np.unique(key,axis=0,return_inverse=True); I=inv.reshape(-1)[I].astype(np.uint32)
    T=I.reshape(-1,3); T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]
    # orient up for flat ones (ccw in x,y)
    p=u[:,:2].astype(float); a=(p[T[:,1],0]-p[T[:,0],0])*(p[T[:,2],1]-p[T[:,0],1])-(p[T[:,1],1]-p[T[:,0],1])*(p[T[:,2],0]-p[T[:,0],0]); f=a<-1; T[f]=T[f][:,[0,2,1]]
    # vertex cache/delta friendly ordering
    order=np.argsort(T.min(1),kind='stable'); T=T[order]
    wv=np.zeros((0,3));wi=np.zeros(0,np.uint32)
    if WV: wv=np.column_stack([np.concatenate(WV),np.array(WK)]); wi=np.concatenate(WI).astype(np.uint32)
    return (i,j,u.astype(np.int32),T.astype(np.uint32),wv,wi)
def sampleB(x,y):
    fx=(np.atleast_1d(x)-X0)/HS-0.5; fy=(np.atleast_1d(y)-Y0)/HS-0.5
    return ndi.map_coordinates(HB,[fy,fx],order=1,mode='nearest')
HS=0.5
def base(y):    # piecewise linear, knots on tile rows: section 'Street to campus' 100.85 -> 98.95
    ks=[-768,-384,-320,-256,-192,-128,-64,0,64,768]; vs=[2.05,2.05,1.9,1.42,0.98,0.62,0.34,0.08,0,0]
    return np.interp(y,ks,vs)
if __name__=='__main__':
    t0=time.time(); D,G=load(); print('ground polys',len(G),time.time()-t0)
    c=collections.Counter()
    for g,m,col,a,l in G: c[(l,'#%02x%02x%02x'%col,m)]+=g.area
    inv={v:k for k,v in M.items()}
    open(W+'/matmap.txt','w').write('\n'.join('%s %s %s %d'%(k[0],k[1],inv[k[2]],v) for k,v in c.most_common()))
    TREE=STRtree([g[0] for g in G])
    nx=int((X1-X0)/TILE);ny=int((Y1-Y0)/TILE); T=[(i,j) for i in range(nx) for j in range(ny)]
    with Pool(8) as p: R=p.map(tile,T,chunksize=4)
    print('partition',time.time()-t0, sum(len(r[2]) for r in R))
    # raster material map @0.5
    rw=int((X1-X0)/HS);rh=int((Y1-Y0)/HS); im=Image.new('L',(rw*2,rh*2),0); dr=ImageDraw.Draw(im); pc=Image.new('RGB',(rw,rh)); dp=ImageDraw.Draw(pc)
    for i,j,res in R:
        for p,m,c_,a in sorted(res,key=lambda r:-r[0].area):
            q=lambda r:[((x-X0)/HS*2,(y-Y0)/HS*2) for x,y in r.coords]
            if not len(p.interiors) or p.area<.4: dr.polygon(q(p.exterior),fill=m); continue
            e=q(p.exterior); ox=int(min(a for a,b in e))-1; oy=int(min(b for a,b in e))-1; sz=(int(max(a for a,b in e))-ox+2,int(max(b for a,b in e))-oy+2)
            k=Image.new('L',sz,0); dk=ImageDraw.Draw(k); dk.polygon([(a-ox,b-oy) for a,b in e],fill=255)
            for r in p.interiors: dk.polygon([(a-ox,b-oy) for a,b in q(r)],fill=0)
            im.paste(m,(ox,oy,ox+sz[0],oy+sz[1]),k)
    # interiors repaint: small-over-large order across tile handles holes
    mat2=np.asarray(im); mat=mat2[1::2,1::2].copy()
    # terrain
    yy=Y0+(np.arange(rh)+.5)*HS; HB=np.repeat(base(yy)[:,None],rw,1).astype(np.float32)
    berm=np.zeros((rh,rw),np.float32)
    acc=Image.new('L',(rw,rh),0)
    lv=np.zeros((rh,rw),np.float32)
    for o in D['out']:
        if o[2]=='es_yukselti' and len(o[9][0])>3:
            z=o[8][0]; t=Image.new('L',(rw,rh),0); 
            r=[((x-X0)/HS,(y-Y0)/HS) for x,y in o[9][0]]; bx=[int(min(a for a,b in r))-1,int(min(b for a,b in r))-1,int(max(a for a,b in r))+2,int(max(b for a,b in r))+2]
            t=Image.new('L',(bx[2]-bx[0],bx[3]-bx[1]),0); ImageDraw.Draw(t).polygon([(a-bx[0],b-bx[1]) for a,b in r],fill=1)
            s=lv[bx[1]:bx[3],bx[0]:bx[2]]; np.maximum(s,np.asarray(t)*z,out=s)
    # smooth stepped contours into a rise
    b=lv+ (lv>0)*0.0; sm=ndi.gaussian_filter(b,3.2); sm=np.where(lv>0,np.maximum(sm,lv*.75),sm)
    hard=np.isin(mat,list(HARD)); dh=ndi.distance_transform_edt(~hard)*HS
    sm=ndi.gaussian_filter(sm,1.6)*1.08*np.clip(dh/2.2,0,1)
    water=(mat==18); dw=ndi.distance_transform_edt(~water)*HS
    dip=-0.42*(1-np.clip(dw/3.2,0,1))**1.5*np.clip(dh/1.4,0,1)
    # gentle lawn undulation only in soft ground far from paths
    rng=np.random.RandomState(3); nz=ndi.gaussian_filter(rng.randn(rh//8,rw//8),2.5); nz/=nz.std(); nz=ndi.zoom(nz,8,order=1)[:rh,:rw]
    nz=np.pad(nz,((0,rh-nz.shape[0]),(0,rw-nz.shape[1])),mode='edge'); soft=np.isin(mat,list(VEG))
    HF=(HB+sm+dip).astype(np.float32); HF=ndi.gaussian_filter(HF,0.8)
    ACT=(np.abs(HF-HB)>0.02)
    print('berm max',sm.max(),'active',ACT.mean(),time.time()-t0)
    with Pool(8) as p: Q=p.map(mesh,R,chunksize=4)
    print('mesh',time.time()-t0,'verts',sum(len(q[2]) for q in Q),'tris',sum(len(q[3]) for q in Q),'water tris',sum(len(q[5])//3 for q in Q))
    # write: column-wise delta for compression
    f=open(OUT+'/ground.bin','wb'); f.write(struct.pack('<III',len(Q),0,0))
    for i,j,u,T,wv,wi in Q:
        f.write(struct.pack('<iiIIII',i,j,len(u),len(T),len(wv),len(wi)))
        for k in range(3): f.write(u[:,k].astype('<u2').tobytes())
        for k in range(3,8): f.write(u[:,k].astype(np.uint8).tobytes())
        if len(f.name) and f.tell()%2: f.write(b'\0')
        t=T.reshape(-1).astype(np.int64); f.write(t.astype('<u4').tobytes()) if len(u)>65535 else f.write(t.astype('<u2').tobytes())
        for k in range(2): f.write(np.round((wv[:,k]-(X0+i*TILE if k==0 else Y0+j*TILE))*1000).clip(0,65535).astype('<u2').tobytes())
        f.write(wv[:,2].astype('<u2').tobytes()); f.write(wi.astype('<u2').tobytes())
        assert len(wv)<65536
    f.close()
    np.savez_compressed(W+'/rasters.npz',mat=mat,HF=HF,HB=HB,dh=dh.astype(np.float32),dw=dw.astype(np.float32),berm=sm.astype(np.float32))
    pickle.dump([(i,j,[(p.wkb,m,c_,a) for p,m,c_,a in res]) for i,j,res in R],open(W+'/parts.pkl','wb'))
    print('done',os.path.getsize(OUT+'/ground.bin')/1e6,'MB',time.time()-t0)
