import ezdxf,sys,pickle,math,time
from ezdxf import path as P
from ezdxf.colors import aci2rgb
t0=time.time()
d=ezdxf.readfile(sys.argv[1]); m=d.modelspace()
TX,TY=415702.3424923599,4456088.43216918; TW=math.radians(-0.1822209880494357); CX,CY=-55.22234640617329,-69.82472669045399
c,s=math.cos(TW),math.sin(TW)
def L(x,y):
    x-=TX;y-=TY
    return (round(c*x-s*y-CX,3), round(s*x+c*y-CY,3))   # x east, y north (sheet centred)
lays={l.dxf.name:l for l in d.layers}
out=[];ins=[];txt=[]
def rgbof(e,n):
    l=lays.get(n)
    if e.rgb: return tuple(e.rgb)
    if e.dxf.color not in(256,0): return tuple(aci2rgb(e.dxf.color)) if e.dxf.color!=7 else (32,36,32)
    if l is None: return (32,36,32)
    if l.rgb: return tuple(l.rgb)
    return (32,36,32) if abs(l.color)==7 else tuple(aci2rgb(abs(l.color)))
def emit(e,top,lay,blk,order,iid):
    t=e.dxftype(); n=e.dxf.layer if e.dxf.layer!='0' else lay
    if t=='INSERT':
        for q in e.virtual_entities(): emit(q,top,n,blk or e.dxf.name,order,iid)
        return
    try:
        if t=='HATCH':
            rings=[]
            for p in P.from_hatch(e):
                r=[L(v.x,v.y) for v in p.flattening(0.03)]
                if len(r)>2: rings.append(r)
            fill=tuple(e.bgcolor) if e.bgcolor else (rgbof(e,n) if e.dxf.solid_fill else None)
            ang=round(e.pattern.lines[0].angle%180,1) if e.pattern and e.pattern.lines else None
            out.append(('H',order,top,n,blk,iid,fill,rgbof(e,n),e.dxf.pattern_name,rings,e.dxf.handle,ang))
        elif t in('LWPOLYLINE','LINE','CIRCLE','ARC','SPLINE','ELLIPSE','POLYLINE'):
            p=P.make_path(e); r=[L(v.x,v.y) for v in p.flattening(0.03)]
            z=e.dxf.get('elevation') if t=='LWPOLYLINE' else None
            cl=bool(getattr(e,'closed',False)) or t in('CIRCLE',)
            out.append(('L',order,top,n,blk,iid,None,rgbof(e,n),(z,cl,e.dxf.lineweight),[r],e.dxf.handle))
        elif t in('TEXT','MTEXT'):
            tx=e.plain_text() if t=='MTEXT' else e.dxf.text
            txt.append((n,tx,L(e.dxf.insert.x,e.dxf.insert.y),e.dxf.get('char_height') if t=='MTEXT' else e.dxf.height,e.dxf.handle))
    except Exception as ex: print('ERR',t,n,ex)
off={l.dxf.name for l in d.layers if l.is_off() or l.is_frozen()}
for i,e in enumerate(m.entities_in_redraw_order()):
    n=e.dxf.layer
    if e.dxftype()=='INSERT':
        p=e.dxf.insert; ins.append((i,n,e.dxf.name,L(p.x,p.y),e.dxf.get('xscale',1),e.dxf.get('yscale',1),e.dxf.get('rotation',0)+math.degrees(TW),n in off,e.dxf.handle))
        emit(e,n,n,None,i,len(ins)-1)
    else: emit(e,n,n,None,i,-1)
pickle.dump(dict(out=out,ins=ins,txt=txt,off=off),open(sys.argv[2],'wb'))
print(len(out),len(ins),len(txt),'off',len(off),time.time()-t0)
