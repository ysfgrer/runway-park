"""Buildings, planting, furniture, lights, pipes, labels, collision solids, navigation graph."""
import sys,pickle,math,struct,time,os,collections,json,csv,re
import numpy as np
from shapely.geometry import Polygon,box,MultiPolygon,LineString,Point,MultiPoint
from shapely.ops import unary_union
from shapely import STRtree,make_valid
import shapely, mapbox_earcut as earcut
from scipy import ndimage as ndi
from scipy.spatial import cKDTree
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(__file__)); from common import *
W=sys.argv[1]; OUT=sys.argv[2]; SRC=sys.argv[3]; HS=.5
D=pickle.load(open(W+'/flat1000.pkl','rb')); R=np.load(W+'/rasters.npz'); mat=R['mat'];HF=R['HF'];HB=R['HB']
def smp(F,x,y): return float(ndi.map_coordinates(F,[[(y-Y0)/HS-.5],[(x-X0)/HS-.5]],order=1,mode='nearest')[0])
def gz(x,y): return smp(HF,x,y)
def matat(x,y): return int(mat[min(max(int((y-Y0)/HS),0),mat.shape[0]-1),min(max(int((x-X0)/HS),0),mat.shape[1]-1)])
def P(r):
    if len(r)<3: return None
    p=Polygon(r); 
    if not p.is_valid: p=make_valid(p)
    if p.geom_type!='Polygon':
        q=[g for g in getattr(p,'geoms',[]) if g.geom_type=='Polygon']; 
        if not q: return None
        p=max(q,key=lambda g:g.area)
    return p if p.area>1e-4 else None
def obb(p):
    r=p.minimum_rotated_rectangle
    if r.geom_type!='Polygon': return None
    c=list(r.exterior.coords); a=math.hypot(c[1][0]-c[0][0],c[1][1]-c[0][1]); b=math.hypot(c[2][0]-c[1][0],c[2][1]-c[1][1])
    ang=math.atan2(c[1][1]-c[0][1],c[1][0]-c[0][0]) if a>=b else math.atan2(c[2][1]-c[1][1],c[2][0]-c[1][0])
    return r.centroid.x,r.centroid.y,max(a,b),min(a,b),ang
vis=[o for o in D['out'] if o[2] not in D['off'] and o[9] and len(o[9][0])>1]
# ============ mesh builder: vertex = x,y,z, r,g,b, mat ; normals computed by face
class MB:
    def __init__(s): s.t=collections.defaultdict(lambda:[[],[],0])
    def add(s,cx,cy,V,I,rgb,m):
        k=(int((cx-X0)//TILE),int((cy-Y0)//TILE)); t=s.t[k]; V=np.asarray(V,float); t[0].append(np.column_stack([V,np.tile([*rgb,m],(len(V),1))])); t[1].append(np.asarray(I,np.uint32)+t[2]); t[2]+=len(V)
props=MB(); solids=[]
TIMBER=(176,124,80);TIMBERL=(214,178,132);METAL=(58,60,56);STONE=(196,190,174);WHITEC=(240,238,230)
def tri2(p):
    v=[];e=[];n=0
    for r in [p.exterior]+list(p.interiors):
        c=np.asarray(r.coords)[:-1]; v.append(c); n+=len(c); e.append(n)
    v=np.concatenate(v); return v,earcut.triangulate_float64(v,np.array(e,dtype=np.uint32)).reshape(-1,3)
def prism(p,z0,z1,rgb,m=0,solid=True,mb=None,zb=None,side=None):
    if p is None: return
    if p.geom_type=='MultiPolygon':
        for g in p.geoms: prism(g,z0,z1,rgb,m,solid,mb,zb,side)
        return
    if p.is_empty or p.area<1e-4: return
    p=p.simplify(.015); p=shapely.geometry.polygon.orient(p,1.0)
    c=p.centroid; b=gz(c.x,c.y) if zb is None else zb
    if matat(c.x,c.y)==11 and zb is None: b+=.07
    mb=mb or props; v,t=tri2(p)
    a=(v[t[:,1],0]-v[t[:,0],0])*(v[t[:,2],1]-v[t[:,0],1])-(v[t[:,1],1]-v[t[:,0],1])*(v[t[:,2],0]-v[t[:,0],0]); f=a<0; t[f]=t[f][:,[0,2,1]]
    mb.add(c.x,c.y,np.column_stack([v,np.full(len(v),b+z1)]),t.reshape(-1),rgb,m)
    if z0>.25: mb.add(c.x,c.y,np.column_stack([v,np.full(len(v),b+z0)]),t[:,[0,2,1]].reshape(-1),tuple(int(q*.6) for q in rgb),m)
    V=[];I=[];n=0
    for r in [p.exterior]+list(p.interiors):
        cs=np.asarray(r.coords)
        for q in range(len(cs)-1):
            V+= [[*cs[q],b+z0],[*cs[q+1],b+z0],[*cs[q+1],b+z1],[*cs[q],b+z1]]; I+=[n,n+1,n+2,n,n+2,n+3]; n+=4
    mb.add(c.x,c.y,V,I,side or tuple(int(q*.86) for q in rgb),m)
    if solid: solids.append((p.simplify(.05),b+max(z0,0) if z0>.9 else b-1,b+z1))
def seat(p,h=.45,rgb=TIMBER,b=None):
    if p is None: return
    o=obb(p)
    if o is None: return
    prism(p,h-.09,h,rgb,1,True,zb=b); q=p.buffer(-min(.12,o[3]*.22)); prism(q,0,h-.09,METAL,2,False,zb=b)
def table(p,rgb=TIMBERL,h=.74,b=None):
    o=obb(p); prism(p,h-.05,h,rgb,1,True,zb=b); prism(p.buffer(-min(.28,o[3]*.33)),0,h-.05,METAL,2,False,zb=b)
def bar(a,b_,z0,z1,w=.05,rgb=METAL,m=2,zb=None):
    prism(LineString([a,b_]).buffer(w/2,cap_style=2),z0,z1,rgb,m,False,zb=zb)
def pline(r,z0,z1,w,rgb,m=2,zb=None):
    ls=LineString(r)
    if ls.length<.05: return
    prism(ls.buffer(w/2,cap_style=2,join_style=2),z0,z1,rgb,m,False,zb=zb)
def posts(r,z,step=1.6,w=.05,zb=None):
    ls=LineString(r); n=max(1,int(ls.length/step))
    for k in range(n+1):
        q=ls.interpolate(k/n,normalized=True); prism(q.buffer(w/2,quad_segs=1),0,z,METAL,2,False,zb=zb)
# ------------ theatre + forum tiers
def fitc(pts):
    A=np.array([[2*x,2*y,1] for x,y in pts]);b=np.array([x*x+y*y for x,y in pts]); s=np.linalg.lstsq(A,b,rcond=None)[0]; return s[0],s[1],math.sqrt(s[2]+s[0]**2+s[1]**2)
world={}
tier_done=set()
th=[o for o in vis if o[2]=='kampus_detay' and o[0]=='H' and -465<o[9][0][0][0]<-424 and 112<o[9][0][0][1]<131.5]
rows=[o for o in th if not(-453<np.mean([p[0] for p in o[9][0]])<-437 and np.mean([p[1] for p in o[9][0]])>130)]
stage=[o for o in vis if o[2]=='kampus_ahsap' and o[0]=='H' and o[6]==(201,171,133) or (o[2]=='kampus_ahsap' and o[0]=='H')]
tc=(-444.9,137.0)
def tiers(center,seats,wedges,extra,z_first,rise,name,maxr=None):
    """group seat arcs by radius -> ring platforms"""
    cs=[]
    for p in seats:
        c=np.asarray(p.exterior.coords); d=np.hypot(c[:,0]-center[0],c[:,1]-center[1]); cs.append((d.min(),d.max(),p))
    cs.sort(key=lambda t:t[0]); g=[]
    for a in cs:
        if g and a[0]-g[-1][-1][0]<.7: g[-1].append(a)
        else: g.append([a])
    rad=[np.mean([a[0] for a in q]) for q in g]; print(name,'rows',len(g),[round(r,2) for r in rad],[len(q) for q in g])
    reg=unary_union(wedges); C=Point(center); st=[]
    for k,q in enumerate(g):
        r0=rad[k]-(.95 if k else .55); r1=(rad[k+1]-.95) if k+1<len(g) else 1e3
        ring=C.buffer(r1,quad_segs=48).difference(C.buffer(r0,quad_segs=48)) ; z=z_first+rise*k
        prism(ring.intersection(reg),0,z,TIMBERL,1,True,zb=gz(*center),side=(150,108,72))
        if extra is not None:
            ex=ring.intersection(extra); prism(ex,0,z,STONE,3,True,zb=gz(*center))
            r2=C.buffer(r0,quad_segs=48).difference(C.buffer(r0-.4,quad_segs=48)).intersection(extra)
            if not r2.is_empty: prism(r2,0,z-rise/2,STONE,3,True,zb=gz(*center))
        for a in q: seat(a[2],.43,TIMBER,gz(*center)+z)
        st.append((round(float(rad[k]),2),round(z,2)))
    return st
wed=[P(o[9][0]) for o in vis if o[2]=='kampus_ahsap' and o[0]=='H' and P(o[9][0]) is not None and 112<P(o[9][0]).centroid.y<131 and -466<P(o[9][0]).centroid.x<-424]
SKIPID=set()
ss=[P(o[9][0]) for o in rows]; allp=[q for p in ss for q in p.exterior.coords]
# arc centre from the front edge of the rows
c0=np.array(tc)
from scipy.optimize import minimize
def cost(c): return sum(np.var(np.hypot(*(np.asarray(p.exterior.coords)[:-1].T-np.array(c)[:,None]))) for p in ss)
c0=minimize(cost,c0,method='Nelder-Mead').x; print('theatre centre',c0,cost(c0))
hull=unary_union(wed).convex_hull; rr=[np.hypot(x-c0[0],y-c0[1]) for w in wed for x,y in w.exterior.coords]
ring=Point(c0).buffer(max(rr),quad_segs=48).difference(Point(c0).buffer(min(rr),quad_segs=48))
aisle=ring.intersection(unary_union([w.buffer(1.3,join_style=2) for w in wed]).buffer(-1.3)).difference(unary_union(wed)); aisle=unary_union([g for g in (aisle.geoms if hasattr(aisle,'geoms') else [aisle]) if g.geom_type=='Polygon' and g.area>1.5])
world['theatre']=dict(center=[round(float(v),2) for v in c0],rows=tiers(c0,ss,wed,aisle,.30,.30,'theatre'))
stg=P(max([o for o in vis if o[2]=='kampus_ahsap' and o[0]=='H' and 132<np.mean([p[1] for p in o[9][0]])<139 and -455<np.mean([p[0] for p in o[9][0]])<-435],key=lambda o:abs(area(o[9][0])))[9][0]); prism(stg,0,.45,(190,140,95),1); world['theatre']['stage']=[round(v,2) for v in obb(stg)]
for o in vis:
    if o[2]=='kampus_detay' and o[0]=='H' and 130<np.mean([p[1] for p in o[9][0]])<132.4 and -453<np.mean([p[0] for p in o[9][0]])<-437:
        yy=np.mean([p[1] for p in o[9][0]]); prism(P(o[9][0]),0,[.12,.23,.34][int(np.clip((yy-130.5)/.6,0,2))],TIMBER,1)
for o in vis:
    if o[2]=='R68_west_guard' and o[0]=='L': pline(o[9][0],2.55,2.62,.06,METAL); posts(o[9][0],2.6,1.8)
    if o[2]=='R68_west_handrail' and o[0]=='L':
        r=o[9][0]; ls=LineString(r); ps=[ls.interpolate(k/8,normalized=True) for k in range(9)]; z=lambda q:np.interp(math.hypot(q.x-c0[0],q.y-c0[1]),[t[0]-.9 for t in world['theatre']['rows']],[t[1] for t in world['theatre']['rows']])
        for a,b_ in zip(ps,ps[1:]): bar((a.x,a.y),(b_.x,b_.y),(z(a)+z(b_))/2+.88,(z(a)+z(b_))/2+.94)
        for a in ps[::2]: prism(a.buffer(.025,quad_segs=1),0,z(a)+.9,METAL,2,False)
# forum
fs=[P(o[9][0]) for o in vis if o[2]=='avlu_seki' and o[0]=='H' and o[9][0] and -376<min(p[0] for p in o[9][0])<-374 and max(p[1] for p in o[9][0])>210]
fw=[P(o[9][0]) for o in vis if o[2]=='avlu_basamak' and o[0]=='H' and P(o[9][0]).area>300]; fg=[P(o[9][0]) for o in vis if o[2]=='avlu_gecis' and o[0]=='H']
def arcpts(p):
    c=np.asarray(p.exterior.coords)[:-1]; return c
def costf(c): 
    s=0
    for p in fs:
        d=np.sort(np.hypot(*(arcpts(p).T-np.array(c)[:,None]))); n=len(d)//2; s+=np.var(d[:n-4])+np.var(d[n+4:])
    return s
fc=min((minimize(costf,g,method='Nelder-Mead') for g in ((-375,201),(-372,196),(-378,206))),key=lambda r:r.fun); fc=fc.x; print('forum centre',fc,costf(fc),len(fs),len(fw))
fst=[]; reg=unary_union(fw); C=Point(fc); gg=unary_union(fg); fs.sort(key=lambda p:p.area); rad=[]
for p in fs: d=np.hypot(*(arcpts(p).T-np.array(fc)[:,None])); rad.append((np.percentile(d,20),p))
rad.sort(key=lambda t:t[0]); base_=gz(*fc)
seatw=[p for r,p in rad]
prev=None
for k,(r,p) in enumerate(rad):
    z=.3*(k+1); inner=[s.buffer(.9,join_style=2) for s in seatw[k:]]
    # tier k = everything of the terrace on or behind row k
    front=Point(fc).buffer(r-.75,quad_segs=48); tier=reg.difference(front)
    # respect the flat northern wing of the L-shaped terrace
    fst.append((round(float(r),2),round(z,2)))
    nxt=Point(fc).buffer(rad[k+1][0]-.75,quad_segs=48) if k+1<len(rad) else None
    t=tier.intersection(nxt) if nxt is not None else tier
    prism(t.difference(gg.buffer(.01)),0,z,TIMBERL,1,True,zb=base_,side=(150,108,72)); g2=t.intersection(gg); prism(g2,0,z,STONE,3,True,zb=base_)
    st2=Point(fc).buffer(r-.75,quad_segs=48).difference(Point(fc).buffer(r-1.15,quad_segs=48)).intersection(gg); prism(st2,0,z-.15,STONE,3,True,zb=base_)
    for q in ([p] if p.geom_type=='Polygon' else p.geoms):
        for s in ([q.difference(gg.buffer(.05))]): 
            for w in ([s] if s.geom_type=='Polygon' else s.geoms): seat(w,.43,TIMBER,base_+z)
world['forum']=dict(center=[round(float(v),2) for v in fc],rows=fst)
SK=set(id(o) for o in th)|set(id(o) for o in vis if o[2] in('avlu_seki',) and o[0]=='H' and o[9][0] and -376<min(p[0] for p in o[9][0])<-374 and max(p[1] for p in o[9][0])>210)
# ------------ general furniture
docks=[];racks=[];boards=[];stalls=[];play=[];lights=[];signals=[];planters=[];parasols=[];tanks=[];umb=[];wings=[]
sports=collections.defaultdict(list); mon=[]; gstep=[]
def inTheatre(p): return -466<p.x<-424 and 112<p.y<132.4
for o in vis:
    l=o[2]; t=o[0]
    if id(o) in SK: continue
    if t=='H':
        if not is_furn(l) or l in LIGHTS or l in('avlu_gecis',): continue
        p=P(o[9][0]); 
        if p is None: continue
        c=p.centroid; col=o[6]; hx='%02x%02x%02x'%col if col else ''
        if l=='kampus_detay' and inTheatre(c): continue
        ob=obb(p)
        if ob is None: continue
        if l=='tribun_basamak' : prism(p,0,.42,TIMBER,1); continue
        if l in SEAT and l not in('kampus_detay',): seat(p); continue
        if l=='kampus_detay': seat(p) if p.area<14 else prism(p,0,.16,TIMBER,1); continue
        if l=='pazar': stalls.append([round(v,2) for v in ob]); continue
        if l=='kiralama': table(p); continue
        if l in TABLE: table(p); continue
        if l in WALL: prism(p,0,.48 if hx!='9c9a80' else .6,STONE if hx!='9c9a80' else (150,148,122),3); continue
        if l in POST: prism(p,0,1.1 if l in('su_korkuluk','bisiklet_ayak') else (3.0 if l in('kapi_ayak','etut_kolon','sacak_ayagi') else 2.72),METAL if l!='kapi_ayak' else (92,64,44),2); continue
        if l in('bisiklet_park','etut_bisiklet_park'): prism(p,.72,.78,METAL,2,False); racks.append([round(v,2) for v in ob]); prism(p.buffer(-.02).intersection(p),0,.05,METAL,2,False); continue
        if l=='kiralik_kilit': prism(p,0,.62,(150,70,58),2); docks.append([round(v,2) for v in ob]); continue
        if l=='kiralik_terminal': prism(p,0,1.18,(236,232,222),0); prism(p,1.18,1.42,(176,62,52),2); continue
        if l=='sergi_panosu': boards.append([round(v,2) for v in ob]); prism(p,.45,2.15,METAL,2); continue
        if l=='kapi_kiris': prism(p,2.95,3.25,TIMBER,1,False); continue
        if l=='kapi_lamel': prism(p,3.25,3.38,TIMBERL,1,False); continue
        if l=='oyun_donatisi': play.append([round(v,2) for v in ob]); continue
        if l=='R68_airfield_session_barrier': prism(p,0,1.0,METAL,2); continue
        if l=='R68_airfield_session_gate': prism(p,0,1.1,(190,64,58) if ob[2]>.5 else METAL,2); continue
        if l=='R68_airfield_marshal_point': prism(p,0,.35,TIMBERL,1); continue
        if l=='R68_west_guard': prism(p,0,2.6,METAL,2,False); continue
        if l=='R68_decks_planter': prism(p,0,.5,(120,110,92),3); planters.append([round(c.x,2),round(c.y,2),round(math.sqrt(p.area),2)]); continue
        if l=='terrace_waffle': prism(p,0,2.7,METAL,2); continue
        if l=='etut_sacak': 
            if hx=='e8dcbd': prism(p,3.05,3.13,(232,220,189),4,False)
            continue
        if l=='etut_vana': world['valve']=[round(c.x,2),round(c.y,2)]; continue
        if l=='bisiklet_sinyali': signals.append([round(v,2) for v in ob]); continue
        if l=='su_havuz':
            if p.area>150: 
                w=p.difference(p.buffer(-.35)); prism(w,0,1.25,(205,208,200),3); tanks.append(['basin']+[round(v,2) for v in ob]); solids.append((p,gz(c.x,c.y)-1,gz(c.x,c.y)+1.2))
            continue
        if l=='su_depo':
            if p.area>120: tanks.append(['tank']+[round(v,2) for v in ob]); solids.append((p,gz(c.x,c.y)-1,gz(c.x,c.y)+4.2))
            continue
        if l=='su_filtre': tanks.append(['filter']+[round(v,2) for v in ob]); continue
        if l=='ucus_esik': prism(p,0,.06 if p.area>1 else .9,STONE if p.area>1 else METAL,3 if p.area>1 else 2,p.area<1); continue
        if l=='R68_airfield_wind_sock':
            if hx=='cd6b69': world['windsock']=[round(c.x,2),round(c.y,2)]
            continue
        if l.startswith('R68_') and l in MISC:
            q=[round(v,2) for v in ob]; k=l[4:]
            if k=='sport_board': prism(p,0,.85,TIMBER,1)
            elif k=='sport_table_tennis': sports['tt'].append(q)
            elif k=='sport_goal': sports['goal'].append(q)
            elif k=='sport_hoop': sports['hoop'].append(q[:2])
            elif k in('sport_net','outer_net'): prism(p,0,1.55 if k=='sport_net' and ob[2]<.18 else 1.08,METAL,2)
            elif k=='outer_play_post': prism(p,0,2.3,TIMBER,1); sports['play'].append(q)
            elif k=='outer_plot': prism(p,0,.34,(98,72,50),1); sports['plot'].append(q)
            elif k in('plaza_canopy','street_canopy'):
                prism(p,3.4,3.52,TIMBERL if k=='plaza_canopy' else TIMBER,1,False)
            elif k in('plaza_canopy_post','street_canopy_post','kite_canopy_post'): prism(p.centroid.buffer(.085,quad_segs=2),0,3.4 if k!='kite_canopy_post' else 2.9,METAL,2)
            elif k=='plaza_monument': mon.append((p,hx,q))
            elif k in('plaza_map_board','street_map_board','kite_info_board'): prism(p,0,2.1,METAL,2); sports['map'].append(q)
            elif k=='plaza_bin': prism(p,0,.95,METAL,2)
            elif k=='plaza_light_mast': prism(p.centroid.buffer(.07,quad_segs=2),0,5.2,METAL,2); lights.append([q[0],q[1],3])
            elif k=='plaza_axis_light': lights.append([q[0],q[1],1])
            elif k=='plaza_wind_pole': prism(p.centroid.buffer(.06,quad_segs=2),0,6.4,WHITEC,2); sports['pennant'].append(q[:2])
            elif k=='plaza_session_rail': prism(p,0,1.0,(181,83,83),2)
            elif k=='stream_stone_block': prism(p,-.2,.40,STONE,3)
            elif k=='stream_stepping_stone': prism(p,-.9,.10,STONE,3,zb=float(smp(HB,c.x,c.y))); sports['step'].append(q)
            elif k=='kite_wind_sock_13' and hx=='494947': sports['sock'].append(q[:2])
            elif k=='kite_ribbon_pole': sports['ribbon'].append(q[:2])
            elif k=='kite_grass_step': gstep.append(p)
            elif k=='edges_bollard': prism(p,0,.95,METAL,2)
            elif k=='cycle_bay_stand': racks.append(q); prism(p,.72,.78,METAL,2,False)
            continue
        if l.startswith(FURN_PREFIX):
            name=l.split('furniture_')[-1] if 'furniture_' in l else ''
            if name in('Exhibits','Peer_review','Display_wings') and hx=='f5f3e4' and ob[3]<.25: prism(p,.35,1.95,WHITEC,5); continue
            if name=='Cafe_parasol':
                continue
            if name=='Pin_up': prism(p,.5 if hx!='d9dac4' else .6,2.0 if hx!='d9dac4' else 1.9,TIMBER if hx!='d9dac4' else WHITEC,5 if hx=='d9dac4' else 1); continue
            if hx in('9f714e','b68d63','ac8c64'): 
                if name=='Critique_steps' or name=='Stage_rostrum': prism(p,0,.42,TIMBER,1)
                else: seat(p)
            elif hx in('d2b48e','e3c9a1','deb88a','c0b190'): (table(p) if p.area>.45 else seat(p,.45,TIMBERL))
            elif hx in('525a51','42453c'): prism(p,0,.80 if ob[2]<.6 else .7,METAL,2,False)
            elif hx=='f5f3e4': prism(p,.75,.82,WHITEC,5,False)
            elif hx=='d9dac4': prism(p,.74,1.12,(214,224,216),4,False)
            else: prism(p,.74,.80,col,1,False)
    else:
        r=o[9][0]; n=len(r); L=LineString(r).length; cl=o[8][1]
        if l in('sirtlik','R68_gardens_seat_back'): pline(r,.52,.88,.07,TIMBER,1)
        elif l in('R68_rest_furniture','R68_nodes_furniture','R68_gate_furniture','R68_cycle_furniture','R68_sport_furniture','R68_plaza_furniture','R68_street_furniture','R68_stream_furniture','R68_outer_furniture','R68_kite_furniture','R68_edges_furniture','R68_edges_proposal_furniture') and n==2: 
            if L>1.2: pline(r,.52,.86,.06,TIMBER,1)
            else: pline(r,.60,.65,.05,METAL)
        elif l in('golgelik',) : pline(r+([r[0]] if cl else []),2.72,2.9,.09,(110,84,60),1)
        elif l in('golgelik_lameli','teras_izgara'): pline(r+([r[0]] if cl else []),2.86,2.96,.06,TIMBER,1)
        elif l in('sacak_izi',): pline(r+([r[0]] if cl else []),2.98,3.14,.1,(110,84,60),1)
        elif l=='sacak_lameli' or (l=='etut_sacak'): pline(r+([r[0]] if cl else []),3.12,3.24,.06,TIMBER,1)
        elif l=='terrace_waffle': pline(r+([r[0]] if cl else []),2.68,2.92,.07,TIMBER,1)
        elif l=='R68_airfield_pit_shade': pline(r+([r[0]] if cl else []),2.6,2.72,.08,TIMBERL,1)
        elif l=='R68_campus_furniture_Shade': pline(r+([r[0]] if cl else []),2.95,3.1,.08,TIMBER,1)
        elif l in('R68_cycle_cycle_stand','R68_gate_cycle_stand','bisiklet_askisi','R68_plaza_cycle_stand','R68_street_cycle_stand') and .4<L<3: 
            a,b_=r[0],r[-1]; bar(a,b_,.74,.80); 
            for q in(a,b_): prism(Point(q).buffer(.03,quad_segs=1),0,.78,METAL,2,False)
            racks.append([round((a[0]+b_[0])/2,2),round((a[1]+b_[1])/2,2),round(L,2),.1,round(math.atan2(b_[1]-a[1],b_[0]-a[0]),3)])
        elif l=='su_korkuluk': pline(r,1.0,1.06,.05,METAL)
        elif l=='R68_airfield_session_barrier' and L>2: pline(r,.86,.9,.04,(190,64,58)); pline(r,.45,.48,.03,METAL)
        elif l=='R68_sport_goal': pass
        elif l=='R68_sport_hoop' and n>8: 
            b=LineString(r).bounds; sports['rim'].append([round((b[0]+b[2])/2,2),round((b[1]+b[3])/2,2)])
        elif l in('R68_sport_net','R68_outer_net') and L>3: sports['net'].append([round(v,2) for v in(*r[0],*r[-1])]+[l[4:9]])
        elif l=='R68_kite_canopy': pline(r+([r[0]] if cl else []),2.9,3.02,.09,TIMBER,1)
# take-off line: five fins rise from 2 m to 9 m along the boulevard walk, the other entrances show one year each
bv=sorted([m for m in mon if m[2][0]>400],key=lambda m:-m[2][0])
for m,z in zip(bv,(2,3.75,5.5,7.25,9)): prism(m[0],0,z,(181,83,83) if m[1]=='b55353' else METAL,2)
for m in mon:
    if m[2][0]<=400: prism(m[0],0,{0:7.25,1:3.75,2:5.5}[0 if m[2][0]<-400 else 1 if m[2][1]<0 else 2],METAL,2)
world['fins']=[m[2] for m in mon]
# watching steps: three grass terraces, the outer one highest
fc_=np.array([-413.,-74.]); gstep.sort(key=lambda p:min(np.hypot(*(np.asarray(p.exterior.coords)-fc_).T)))
for k,p in enumerate(gstep): prism(p,0,.42*(k//2+1),(120,140,70),4,True,side=(150,104,70))
print('steps',len(gstep),'fins',len(mon))
# parasols
for i,ins in enumerate(D['ins']):
    if 'Cafe_parasol' in ins[2] and not ins[7]:
        pts=[q for o in vis if o[5]==i for r in o[9] for q in r]; b=MultiPoint(pts).bounds; parasols.append([round((b[0]+b[2])/2,2),round((b[1]+b[3])/2,2)])
# pit shade posts
ps=[o[9][0] for o in vis if o[2]=='R68_airfield_pit_shade']; 
if ps:
    u=unary_union([LineString(r).buffer(.6) for r in ps]); 
    for g in getattr(u,'geoms',[u]):
        b=g.buffer(-.55).bounds
        for x in(b[0],b[2]):
            for y in(b[1],b[3]): prism(Point(x,y).buffer(.06,quad_segs=1),0,2.62,METAL,2)
# lights
for i,ins in enumerate(D['ins']):
    if ins[1] in LIGHTS and not ins[7]: lights.append([round(ins[3][0],2),round(ins[3][1],2),{'isik':0,'aks_isigi':1,'giris_isigi':0,'sundurma_isigi':2}[ins[1]]])
print('furniture solids',len(solids),'docks',len(docks),'racks',len(racks),'boards',len(boards),'stalls',len(stalls),'play',play,'lights',len(lights),'tanks',len(tanks))
# ============ buildings
sched={}
for r in csv.DictReader(open(SRC+'/6_Schedules/buildings.csv',encoding='utf-8-sig')): sched[r['handle']]=r
bl=[]
lab=collections.defaultdict(list)
for t in D['txt']:
    if t[0]=='yapi_islev': lab['x'].append(t)
HT={'Indoor flight hall':9.5,'Library':8.6,'Shared studios':8.8,'Community hall':8.2,'Exhibition hall':6.4,'Flight simulator lab':7.8,'Flight gallery':7.4,'Airframe shop':6.8,'Timber shop':6.8,'Repair shop':6.2,'Fab lab':6.4,'Field school':7.6,'Study hall':5.6,'Park office':6.8,'Classroom':5.2,'RC Aircraft Club':6.0,'Entrance café':4.6,'First aid':4.0,'Radio lab':4.2,'Cycle hub':5.4,'Soil lab':5.0,'Lab store':3.8,'Seed lab':4.2,'Water operations':7.0,'Water learning centre':6.0,'Staff housing':9.6,'Staff dining':5.2,'Grounds depot':6.2,'Locker rooms':4.0,'Gatehouse':3.2,'Toilets':3.0}
bmesh=MB(); BV=collections.defaultdict(lambda:[[],[],0])
def badd(k,V,I):
    t=BV[k]; V=np.asarray(V,float); t[0].append(V); t[1].append(np.asarray(I,np.uint32)+t[2]); t[2]+=len(V)
rng=np.random.RandomState(11); seen=[]
nb=0; Bpoly=[]
for o in vis:
    if o[0]!='H' or o[2] not in('mevcut_yapi','cevre_yapi') : continue
    p=P(o[9][0])
    if p is None or p.area<6: continue
    c=p.centroid; h_=o[10]; s=sched.get(h_); city=o[2]=='cevre_yapi' and s is None
    if any(q.contains(c) and abs(q.area-p.area)<.35*p.area for q in seen[-60:]): pass
    if any(abs(c.x-q[0])<1 and abs(c.y-q[1])<1 and abs(p.area-q[2])<.3*p.area for q in Bpoly): continue
    p=p.simplify(.12); p=shapely.geometry.polygon.orient(p,1.0)
    if s is None and not city:
        ds=None
        for r in sched.values():
            pass
    name=s['building'] if s else None
    if s is None and o[2]=='mevcut_yapi': city=not(-600<c.x<-250 and c.y>160 or c.x>120 and c.y<-150)
    if city:
        ht=float(3.1*rng.choice([2,3,3,4,4,5]) if p.area>45 else 3.1); 
        if p.area>900: ht=float(rng.choice([8,10,12]))
        kind=0
    else: ht=HT.get(name,3.6 if p.area<160 else 5.4); kind=1 if name not in('Airframe shop','Timber shop','Repair shop','Fab lab','Indoor flight hall','Grounds depot','Water operations') else 2
    Bpoly.append((c.x,c.y,p.area)); bid=len(bl); zb=gz(c.x,c.y)
    seed=int(rng.randint(0,255)); k=(int((c.x-X0)//(TILE*4)),int((c.y-Y0)//(TILE*4)))
    # walls: x,y,z,u,v,len,kind,seed,nx,ny
    cs=np.asarray(p.exterior.coords); V=[];I=[];n=0; u=0
    for q in range(len(cs)-1):
        a,b_=cs[q],cs[q+1]; L=math.hypot(*(b_-a)); 
        if L<.02: continue
        nx,ny=(b_[1]-a[1])/L,-(b_[0]-a[0])/L
        for (pt,uu) in((a,0),(b_,L)):
            for zz in(-.6,ht): V.append([pt[0],pt[1],zb+zz,uu,zz,L,kind,seed,nx,ny,0])
        I+=[n,n+2,n+3,n,n+3,n+1]; n+=4
    badd(k,V,I)
    ob=obb(p); v,t=tri2(p); a=(v[t[:,1],0]-v[t[:,0],0])*(v[t[:,2],1]-v[t[:,0],1])-(v[t[:,1],1]-v[t[:,0],1])*(v[t[:,2],0]-v[t[:,0],0]); f=a<0; t[f]=t[f][:,[0,2,1]]
    hip=city and ob[3]>4 and p.area/(ob[2]*ob[3])>.8 and p.area<420 and rng.rand()<.8
    def roof(q,z0,z1,kd):
        v,t=tri2(q); a=(v[t[:,1],0]-v[t[:,0],0])*(v[t[:,2],1]-v[t[:,0],1])-(v[t[:,1],1]-v[t[:,0],1])*(v[t[:,2],0]-v[t[:,0],0]); f=a<0; t[f]=t[f][:,[0,2,1]]
        badd(k,[[x,y,zb+z1,x,y,ht,kd,seed,0,0,1] for x,y in v],t.reshape(-1))
        if z0<z1-.2 and z0>1: badd(k,[[x,y,zb+z0,x,y,ht,12,seed,0,0,-1] for x,y in v],t[:,[0,2,1]].reshape(-1))
        V=[];I=[];n=0
        for r in [q.exterior]+list(q.interiors):
            cs=np.asarray(r.coords)
            for w in range(len(cs)-1):
                a,b_=cs[w],cs[w+1]; L=math.hypot(*(b_-a)); 
                if L<.02: continue
                nx,ny=(b_[1]-a[1])/L,-(b_[0]-a[0])/L
                V+=[[a[0],a[1],zb+z0,0,z0,L,11,seed,nx,ny,0],[b_[0],b_[1],zb+z0,L,z0,L,11,seed,nx,ny,0],[b_[0],b_[1],zb+z1,L,z1,L,11,seed,nx,ny,0],[a[0],a[1],zb+z1,0,z1,L,11,seed,nx,ny,0]]; I+=[n,n+1,n+2,n,n+2,n+3]; n+=4
        badd(k,V,I)
    if hip:
        cx,cy,L,Wd,an=ob; e=.45; hl=L/2+e;hw=Wd/2+e; rl=max(0,hl-hw); rh=hw*.42; ca,sa=math.cos(an),math.sin(an)
        def T(x,y,z): return [cx+ca*x-sa*y,cy+sa*x+ca*y,zb+z]
        A_=[T(-hl,-hw,ht),T(hl,-hw,ht),T(hl,hw,ht),T(-hl,hw,ht)]; r0=T(-rl,0,ht+rh);r1=T(rl,0,ht+rh)
        for f_ in([A_[0],A_[1],r1,r0],[A_[1],A_[2],r1],[A_[2],A_[3],r0,r1],[A_[3],A_[0],r0]):
            e1=np.subtract(f_[1],f_[0]);e2=np.subtract(f_[-1],f_[0]); nn=np.cross(e1,e2);nn/=np.linalg.norm(nn); el=np.linalg.norm(e1)
            pts=[[*q,float(np.dot(np.subtract(q,f_[0]),e1)/el),float(q[2]-zb-ht)*2.4,el,10,seed,nn[0],nn[1],nn[2]] for q in f_]
            badd(k,pts,[0,1,2,0,2,3] if len(f_)==4 else [0,1,2])
        fl=[A_[3],A_[2],A_[1],A_[0]]; badd(k,[[*q,0,0,1,12,seed,0,0,-1] for q in fl],[0,1,2,0,2,3])
    elif city: roof(p,ht-.05,ht+.5,13)
    else:
        big=p.buffer(.85 if kind==1 and p.area>120 else .35,join_style=2); roof(big,ht,ht+.38,13)
        # roof furniture: skylights / PV
        cx,cy,L,Wd,an=ob
        if p.area>200:
            nsky=int(L//6)
            for q in range(nsky):
                x=(q+.5)/nsky*L-L/2; ca,sa=math.cos(an),math.sin(an); r=Polygon([(cx+ca*(x+a)-sa*b,cy+sa*(x+a)+ca*b) for a,b in((-1.4,-Wd*.22),(1.4,-Wd*.22),(1.4,Wd*.22),(-1.4,Wd*.22))])
                if p.buffer(-.8).contains(r): 
                    if (seed+q)%3==0: roof(r,ht+.38,ht+.95,14)
                    else: roof(r,ht+.40,ht+.56,15)
    solids.append((p,zb-2,zb+ht+.4)); 
    bl.append(dict(n=name,c=[round(c.x,1),round(c.y,1)],h=ht,a=round(p.area),k=kind,o=[round(float(v),2) for v in ob],city=int(city)))
    if name:
        bl[-1]['info']={q:s[q] for q in('use','users','outdoor','busy','threshold') if s[q]}
print('buildings',len(bl),'named',sum(1 for b in bl if b['n']),'missing',set(r['building'] for r in sched.values())-set(b['n'] for b in bl))
# ============ trees & plants
hext={}
for o in vis:
    if o[5]>=0 and (is_tree(o[2]) or is_plant(o[2])):
        e=hext.setdefault(o[5],[1e9,-1e9,1e9,-1e9])
        for r in o[9]:
            for x,y in r:
                if x<e[0]:e[0]=x
                if x>e[1]:e[1]=x
                if y<e[2]:e[2]=y
                if y>e[3]:e[3]=y
trees=[];plants=[]
gate=[]
for i,ins in enumerate(D['ins']):
    if ins[7] or i not in hext: continue
    e=hext[i]; cx,cy=(e[0]+e[1])/2,(e[2]+e[3])/2; d=((e[1]-e[0])+(e[3]-e[2]))/2; l=ins[1]; nm=ins[2]
    if is_plant(l) and nm.startswith('drift_'): plants.append((cx,cy,int(nm[6:]),d))
    elif is_tree(l) and d>1:
        sp=0 if nm=='fistik_cami' else (1 if l=='mevcut_agac' else 2 if nm.startswith('agac') else 3 if nm.startswith('canopy') else 4)
        trees.append((cx,cy,sp,d))
    elif l=='terrace_planting': pass
# shrub blobs drawn directly inside terrace planting blocks
for o in vis:
    if o[0]=='H' and is_plant(o[2]) and (o[4] is None or not str(o[4]).startswith('drift_')):
        a=abs(area(o[9][0])); 
        if .05<a<6: 
            r=np.mean(np.array(o[9][0]),0); plants.append((r[0],r[1],{(0x9f,0xaa,0x74):1,(0x8f,0x9d,0x68):0,(0xab,0xb5,0x81):2}.get(o[6],3 if a>.6 else 6),2*math.sqrt(a/math.pi)))
# remove duplicates
def dd(L,r):
    a=np.array([(t[0],t[1]) for t in L]); k=cKDTree(a); bad=set()
    for i,j in k.query_pairs(r): bad.add(max(i,j)) if L[j][3]<=L[i][3] else bad.add(i)
    return [t for i,t in enumerate(L) if i not in bad]
# species from the 1:500 planting drawing: umbrella pine, small multi-stem trees, upright trees, broad crowns
f5=W+'/flat500.pkl'
if os.path.exists(f5):
    q=[(i[3][0],i[3][1],i[1][11:]) for i in pickle.load(open(f5,'rb'))['ins'] if i[1].startswith('Plant_tree_') and 'shadow' not in i[1]]; kt=cKDTree(np.array([(a,b) for a,b,_ in q])); n5=collections.Counter()
    for i,t in enumerate(trees):
        d_,j=kt.query((t[0],t[1]))
        if d_>1.5: continue
        nm=q[j][2]; n5[nm]+=1; s_=0 if nm.startswith('Pinus') else 1 if nm.startswith('existing') else 4 if re.match('Cercis|Ficus|Prunus|Malus|Punica|Morus|Crataegus|Pyrus|Cydonia|Elaeagnus|Tamarix|Olea',nm) else 3 if re.match('Populus|Alnus|Cupressus',nm) else 2; trees[i]=(t[0],t[1],s_,t[3])
    print('species',n5)
trees=dd(trees,1.2); plants=dd(plants,.12)
print('trees',len(trees),collections.Counter(t[2] for t in trees),'diam',np.percentile([t[3] for t in trees],[5,50,95]),'plants',len(plants),collections.Counter(p[2] for p in plants))
wt=[t for t in trees if matat(t[0],t[1]) in(18,19)]; print('trees in water',len(wt))
trees=[t for t in trees if matat(t[0],t[1]) not in(18,19,25)]
# drawn plant symbols overlap paths and courts at their edge: keep only those rooted in soil or in a planter
pk=cKDTree(np.array([p[:2] for p in planters])) if planters else None; n0=len(plants)
plants=[p for p in plants if matat(p[0],p[1]) not in(8,9,10,12,13,14,15,16,17,18,20,22,25) or (pk is not None and pk.query(p[:2])[0]<1.6)]
from shapely.ops import unary_union as _uu
from shapely.prepared import prep as _prep
_pads=_prep(_uu([P(o[9][0]).buffer(-.1) for o in vis if o[2] in('R68_sport_pad','R68_outer_tennis_pad','R68_sport_court','R68_outer_court') and o[0]=='H' and P(o[9][0]) is not None]))
plants=[p for p in plants if not _pads.contains(Point(p[0],p[1]))]; print('plants on paving and pads removed',n0-len(plants))
nsheet=len(trees)
# context trees beyond the drawn sheet (interpretation): light scatter on surrounding fields and canal verge
rg=np.random.RandomState(5); cnt=0; at=cKDTree(np.array([(t[0],t[1]) for t in trees])); btree=STRtree([s[0] for s in solids])
fld=ndi.gaussian_filter(rg.randn(80,96),2.2); fld/=fld.std()
for _ in range(14000):
    x=rg.uniform(X0+8,X1-8); y=rg.uniform(Y0+8,Y1-8)
    if -600<x<600 and -425<y<425: continue
    if matat(x,y)!=1 and not(matat(x,y)==0 and rg.rand()<.22): continue
    if ndi.map_coordinates(fld,[[ (y-Y0)/1536*79],[(x-X0)/1856*95]],order=1)[0]<.35 and rg.rand()<.93: continue
    if 0<x<140 and y>400 or -1000<x<-560 and 30<y<230: continue
    if at.query((x,y))[0]<6: continue
    q=Point(x,y).buffer(3)
    if any(solids[k][0].intersects(q) for k in btree.query(q)): continue
    trees.append((x,y,5,rg.uniform(5,9))); cnt+=1
    if cnt%40==0: at=cKDTree(np.array([(t[0],t[1]) for t in trees]))
    if cnt>850: break
print('context trees',cnt)
def wbin(fn,arr): open(OUT+'/'+fn,'wb').write(arr)
T=np.array([( (x-X0)*20,(y-Y0)*20,s,d*10) for x,y,s,d in trees]); wbin('trees.bin',struct.pack('<II',len(T),nsheet)+T[:,0].astype('<u2').tobytes()+T[:,1].astype('<u2').tobytes()+T[:,2].astype('u1').tobytes()+T[:,3].clip(0,255).astype('u1').tobytes())
T=np.array([( (x-X0)*30,(y-Y0)*30,s,d*50) for x,y,s,d in plants]); wbin('plants.bin',struct.pack('<II',len(T),0)+T[:,0].astype('<u2').tobytes()+T[:,1].astype('<u2').tobytes()+T[:,2].astype('u1').tobytes()+T[:,3].clip(0,255).astype('u1').tobytes())
# ============ write props
def wmesh(fn,MBt,cols):
    f=open(OUT+'/'+fn,'wb'); f.write(struct.pack('<II',len(MBt),0)); tv=tt=0
    for (i,j),(V,I,n) in sorted(MBt.items()):
        V=np.concatenate(V); I=np.concatenate(I); f.write(struct.pack('<iiII',i,j,len(V),len(I))); f.write(cols(V,i,j)); f.write(I.astype('<u4').tobytes()); tv+=len(V);tt+=len(I)//3
    f.close(); print(fn,'verts',tv,'tris',tt,os.path.getsize(OUT+'/'+fn)/1e6,'MB')
def pc(V,i,j):
    q=lambda a:np.round(a).clip(0,65535).astype('<u2').tobytes()
    b=q((V[:,0]-X0-i*TILE+16)*600)+q((V[:,1]-Y0-j*TILE+16)*600)+q((V[:,2]+8)*1000)+b''.join(V[:,k].astype('u1').tobytes() for k in(3,4,5,6)); return b
wmesh('props.bin',props.t,pc)
def bc(V,i,j): return V[:,:3].astype('<f4').T.tobytes()+V[:,3:6].astype('<f4').T.tobytes()+V[:,6:8].astype('u1').T.tobytes()+((V[:,8:11]*127).round().astype('i1')).T.tobytes()+(b'\0'*((-(len(V)*5))%4))
wmesh('buildings.bin',BV,bc)
# ============ solids
f=open(OUT+'/solids.bin','wb'); f.write(struct.pack('<I',len(solids))); nv=0
sl=[]
for p,z0,z1 in solids:
    r=np.asarray(p.exterior.coords)[:-1]
    if len(r)>255: r=np.asarray(p.simplify(.2).exterior.coords)[:-1][:255]
    sl.append((r,z0,z1)); nv+=len(r)
f.write(np.array([len(r) for r,_,_ in sl],'u1').tobytes()+b'\0'*((-len(sl))%4)); f.write(np.array([[a,b] for _,a,b in sl],'<f4').tobytes()); f.write(np.concatenate([r for r,_,_ in sl]).astype('<f4').tobytes()); f.close(); print('solids',len(sl),nv)
# ============ rasters for runtime
MS=.6; mw=int((X1-X0)/MS);mh=int((Y1-Y0)/MS)
yi=((np.arange(mh)+.5)*MS/HS).astype(int).clip(0,mat.shape[0]-1); xi=((np.arange(mw)+.5)*MS/HS).astype(int).clip(0,mat.shape[1]-1)
veg=np.isin(mat,list(VEG)); dv=ndi.distance_transform_edt(veg)*HS
obs=Image.new('L',(mat.shape[1],mat.shape[0]),0); dr=ImageDraw.Draw(obs)
for r,z0,z1 in sl:
    if z0<2: dr.polygon([((x-X0)/HS,(y-Y0)/HS) for x,y in r],fill=1)
ob_=np.asarray(obs)>0; dv=np.minimum(dv,ndi.distance_transform_edt(~ob_)*HS)
ao=np.zeros(mat.shape,np.float32); im=Image.new('L',(mat.shape[1],mat.shape[0]),0); dr=ImageDraw.Draw(im)
for x,y,s,d in trees: dr.ellipse([(x-d*.47-X0)/HS,(y-d*.47-Y0)/HS,(x+d*.47-X0)/HS,(y+d*.47-Y0)/HS],fill=200)
ao=ndi.gaussian_filter(np.asarray(im).astype(np.float32),2.0); bo=ndi.gaussian_filter((np.asarray(obs)>0).astype(np.float32)*255,3.0)
mm=mat[np.ix_(yi,xi)]; vv=(dv[np.ix_(yi,xi)]*60).clip(0,255).astype('u1'); aa=ao[np.ix_(yi,xi)].clip(0,255).astype('u1'); bb=bo[np.ix_(yi,xi)].clip(0,255).astype('u1')
wbin('map.bin',struct.pack('<IIf',mw,mh,MS)+mm.astype('u1').tobytes()+vv.tobytes()+aa.tobytes()+bb.tobytes())
hs=2; H2=HF[::hs,::hs]; H2=ndi.uniform_filter(HF,2)[::hs,::hs]; wbin('height.bin',struct.pack('<IIf',H2.shape[1],H2.shape[0],HS*hs)+np.round((H2+4)*2000).astype('<u2').tobytes())
# ============ navigation
WALK={8,9,10,11,12,13,16,17,22,25}
wk=np.isin(mat,list(WALK)); lo=np.isin(mat,[0,14,18,19]); wk&=~ob_
yy=Y0+(np.arange(mat.shape[0])+.5)*HS; xx=X0+(np.arange(mat.shape[1])+.5)*HS
reg_=(xx[None,:]>-1000)&(xx[None,:]<500)&(yy[:,None]>-700)&(yy[:,None]<640); wk&=reg_
# keep people off the model airstrip session area and off large bare runway outside the park
wk&=~((xx[None,:]>44)&(xx[None,:]<76)&(yy[:,None]>205)&(yy[:,None]<640)); wk&=~((xx[None,:]>-1000)&(xx[None,:]<-560)&(yy[:,None]>120)&(yy[:,None]<240))
def graph(mask,smin,smax,link,name,clear=.45):
    d=ndi.distance_transform_edt(np.pad(mask,1))[1:-1,1:-1]*HS; 
    lab_,n=ndi.label(mask,structure=np.ones((3,3))); sz=np.bincount(lab_.ravel()); keep=np.argsort(sz[1:])[::-1][:6]+1
    big=keep[0]; m=(lab_==big)
    mx=ndi.maximum_filter(d,5); cand=np.argwhere(m&(d>=mx-1e-3)&(d>.5)); rest=np.argwhere(m&(d>1.2)); rest=rest[rng.permutation(len(rest))[:60000]]
    cand=np.concatenate([cand[np.argsort(-np.minimum(d[cand[:,0],cand[:,1]],3)-rng.rand(len(cand))*.3)],rest]); grid={}; N=[]; g=3.0
    for r,c in cand:
        x,y=xx[c],yy[r]; s=min(max(d[r,c]*1.3,smin),smax); k=(int(x//g),int(y//g)); ok=True; q=int(math.ceil(s/g))
        for a in range(-q,q+1):
            for b in range(-q,q+1):
                for (u,v) in grid.get((k[0]+a,k[1]+b),()):
                    if (u-x)**2+(v-y)**2<s*s: ok=False;break
                if not ok:break
            if not ok:break
        if ok: N.append((x,y)); grid.setdefault(k,[]).append((x,y))
    N=np.array(N); k=cKDTree(N); E=set()
    def los(a,b):
        L=np.hypot(*(b-a)); t=np.linspace(0,1,int(L/.35)+2); p=a+(b-a)*t[:,None]; return (d[((p[:,1]-Y0)/HS).astype(int),((p[:,0]-X0)/HS).astype(int)]>=clear).all()
    for i in range(len(N)):
        cn=0
        for dd_,j in zip(*k.query(N[i],k=14,distance_upper_bound=link)):
            if j==i or j>=len(N): continue
            if (min(i,j),max(i,j)) in E: cn+=1; continue
            if cn>=5: break
            if los(N[i],N[j]): E.add((min(i,j),max(i,j))); cn+=1
    # largest component
    import scipy.sparse as sp
    from scipy.sparse.csgraph import connected_components
    E=np.array(sorted(E)); cc,l_=connected_components(sp.coo_matrix((np.ones(len(E)),(E[:,0],E[:,1])),shape=(len(N),len(N))),directed=False); b=np.bincount(l_).argmax(); kp=l_==b; idx=np.cumsum(kp)-1; E=E[kp[E[:,0]]]; E=np.column_stack([idx[E[:,0]],idx[E[:,1]]]); N=N[kp]
    print(name,'nodes',len(N),'edges',len(E),'components',cc,'kept',kp.mean().round(2)); return N,E
N,E=graph(wk,2.6,7,13,'walk')
cy=np.isin(mat,[15,16]); w=np.isin(mat,[17]); cy|=(w&(ndi.distance_transform_edt(~cy)*HS<2.2)); cy=ndi.binary_closing(cy,np.ones((9,9))); N2,E2=graph(cy,5,5,12,'cycle',.4)
wbin('nav.bin',struct.pack('<IIII',len(N),len(E),len(N2),len(E2))+N.astype('<f4').tobytes()+E.astype('<u2').tobytes()+N2.astype('<f4').tobytes()+E2.astype('<u2').tobytes())
# ============ labels, leaders, pipes
leaders=[o[9][0] for o in vis if o[0]=='L' and o[2] in('ana_not','R68_label_leader','west_notes','middle_notes','club_notes')]
names=[]
for t in D['txt']:
    if t[0] in('ana_not','R68_label_text','west_notes','middle_notes','club_notes'):
        x,y=t[2]; best=min(leaders,key=lambda r:min(math.hypot(r[0][0]-x,r[0][1]-y),math.hypot(r[-1][0]-x,r[-1][1]-y))) ; a,b_=best[0],best[-1]
        da,db=math.hypot(a[0]-x,a[1]-y),math.hypot(b_[0]-x,b_[1]-y); tg=(b_ if da<db else a) if min(da,db)<9 else (x,y)
        names.append([t[1].strip(),round(tg[0],1),round(tg[1],1),round(x,1),round(y,1)])
world['labels']=names
pp=[]
for o in vis:
    if o[0]=='L' and o[2] in('yagmur_suyu','sulama','kanal_deneme','etut_sulama'): pp.append([{'yagmur_suyu':0,'kanal_deneme':1}.get(o[2],2)]+[[round(v,1) for v in q] for q in LineString(o[9][0]).simplify(.3).coords])

def poly(l,cols=None,big=True):
    q=[P(o[9][0]) for o in vis if o[2]==l and o[0]=='H' and (cols is None or '%02x%02x%02x'%o[6] in cols)]; q=[a for a in q if a is not None and a.area>20]; return q
cts=[]
for p in poly('R68_sport_court')+poly('R68_outer_court'):
    q=[round(float(v),2) for v in obb(p)]; cts.append(q+[round(p.area)])
sports['courts']=cts; fp=min(poly('R68_sport_court',('9ba77c',)),key=lambda p:p.centroid.distance(Point(0,-164))); sports['futsal']=[[round(a,2),round(b,2)] for a,b in fp.simplify(.05).exterior.coords][:-1]
print('courts',cts); world['sports']=dict(sports); world.update(pipes=pp,buildings=bl,docks=docks,racks=racks,boards=boards,stalls=stalls,play=play,lights=lights,signals=signals,planters=planters,parasols=parasols,tanks=tanks,bounds=[X0,Y0,X1,Y1])
# dashes and thin markings
dash=[]
for o in vis:
    if o[0]=='L' and o[2] in('yol_serit','park_cizgi','kampus_park_serit','lojman_serit','servis_esik') : 
        r=o[9][0]; dash+= [[round(a[0],2),round(a[1],2),round(b_[0],2),round(b_[1],2)] for a,b_ in zip(r,r[1:]) if math.hypot(a[0]-b_[0],a[1]-b_[1])>.3]
world['dashes']=dash
json.dump(world,open(OUT+'/world.json','w'),separators=(',',':'),ensure_ascii=False); print('labels',len(names),'pipes',len(pp),'dashes',len(dash),os.path.getsize(OUT+'/world.json')/1e3,'kB')
for n in names: print(n)
