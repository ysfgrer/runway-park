"""Tileable material textures, generated from noise (no third-party images). Also the night light raster."""
import sys,json,numpy as np,struct
from PIL import Image
from scipy import ndimage as ndi
from scipy.spatial import cKDTree
OUT=sys.argv[1]; N=512; rng=np.random.RandomState(7)
f=np.fft.fftfreq(N)*N; FX,FY=np.meshgrid(f,f); FR=np.hypot(FX,FY); FR[0,0]=1
def noise(beta=2,lo=1,hi=256,ax=1,ay=1,seed=None):
    r=rng if seed is None else np.random.RandomState(seed)
    fr=np.hypot(FX*ax,FY*ay); fr[0,0]=1; s=fr**(-beta/2)*((fr>=lo)&(fr<=hi)); z=np.fft.ifft2(np.fft.fft2(r.randn(N,N))*s).real; return z/z.std()
def vor(n,seed,jit=None):
    r=np.random.RandomState(seed); p=r.rand(n,2)*N if jit is None else jit; k=cKDTree(p%N,boxsize=N); y,x=np.mgrid[0:N,0:N]; d,i=k.query(np.column_stack([y.ravel(),x.ravel()]),k=2); return d[:,0].reshape(N,N),d[:,1].reshape(N,N),i[:,0].reshape(N,N),r.rand(n)
def nrm(h,s):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s; l=np.sqrt(dx*dx+dy*dy+1); return -dx/l*.5+.5,-dy/l*.5+.5
def st(z): z=z-z.min(); return z/z.max()
L=[]
def add(rgb,h,s=3): L.append((np.clip(rgb,0,1),h,s))
def col(v,c0,c1): return np.array(c0)[None,None]*(1-v[...,None])+np.array(c1)[None,None]*v[...,None]
S=lambda a,b,x: np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
# 0 lawn: thousands of blade strokes seen from above
def blades(n,ln,w,c0,c1,seed,bg):
    import math
    from PIL import ImageDraw
    K=2; r=np.random.RandomState(seed); im=Image.new('RGB',(N*K,N*K),bg); hm=Image.new('L',(N*K,N*K),40); d=ImageDraw.Draw(im); dh=ImageDraw.Draw(hm)
    for q in range(n):
        x,y=r.rand(2)*N*K; a=r.rand()*math.tau; l=ln*K*(.5+r.rand()); t=q/n; m=r.rand(); c=tuple(int((c0[k]*(1-m)+c1[k]*m)*(.45+.65*t)*(.85+.3*r.rand())) for k in range(3)); ex,ey=x+math.cos(a)*l,y+math.sin(a)*l
        for ox in(-N*K,0,N*K):
            for oy in(-N*K,0,N*K):
                if -60<x+ox<N*K+60 and -60<y+oy<N*K+60: d.line([x+ox,y+oy,ex+ox,ey+oy],fill=c,width=w); dh.line([x+ox,y+oy,ex+ox,ey+oy],fill=int(60+190*t),width=w)
    return np.asarray(im.resize((N,N),1))/255.,np.asarray(hm.resize((N,N),1))/255.
a,h=blades(26000,11,2,(118,142,62),(168,182,96),1,(50,58,30)); add(a*(1+.10*noise(2,1,8)[...,None]*.5),h,2.2)
a,h=blades(15000,20,2,(112,122,58),(190,180,112),2,(66,56,38)); add(a*(1+.12*noise(2,1,10)[...,None]*.5),h,2.6)
# 2 fine gravel
d0,d1,i,r=vor(5200,3); e=S(0,2.6,d1-d0); h=e*(.55+.45*r[i]); t=r[i]; c=col(t,(.60,.54,.44),(.93,.88,.77)); c=c*(.62+.38*e[...,None])*(1+.05*noise(1.5,2,40)[...,None]); add(c,ndi.gaussian_filter(h,.7,mode='wrap'),2.2)
# 3 brick pavers, running bond, 2 m tile
def bond(rows,cols,gap,seed,off=.5):
    y,x=np.mgrid[0:N,0:N]/N; ry=y*rows; j=np.floor(ry).astype(int); rx=(x*cols+(j%2)*off)%cols; k=np.floor(rx).astype(int); fy=ry-j; fx=rx-k; g=np.minimum(np.minimum(fx,1-fx)*N/cols,np.minimum(fy,1-fy)*N/rows); r=np.random.RandomState(seed).rand(rows,cols,4); return S(gap*.4,gap*1.6,g),r[j%rows,k%cols],fx,fy
m,r,fx,fy=bond(20,10,1.4,4); n=noise(1.6,4,200)*.5; c=col(r[...,0],(.74,.62,.49),(.93,.82,.68))*(1+.06*n[...,None]); c=c*m[...,None]+np.array([.55,.49,.40])*(1-m[...,None]); add(c,m*(.8+.2*r[...,1])+.03*n,2.2)
# 4 stone slabs 2.4 m tile
m,r,fx,fy=bond(6,3,1.2,5,.37); n=noise(1.4,3,220)*.5; sp=S(1.6,2.6,noise(0.4,60,256)); c=col(r[...,0],(.80,.78,.72),(.92,.905,.86))*(1+.035*n[...,None]-.10*sp[...,None]); c=c*m[...,None]+np.array([.56,.54,.49])*(1-m[...,None]); add(c,m+.02*n,2)
# 5 timber deck, boards along +x, 16 boards / 2.4 m
def wood(rows,cols,gap,seed,c0,c1):
    m,r,fx,fy=bond(rows,cols,gap,seed,.31); 
    out=np.zeros((N,N)); g=noise(1.7,1,250,ax=9,ay=1,seed=seed); g2=noise(1.0,8,256,ax=22,ay=1,seed=seed+1); sh=(r[...,1]*N).astype(int); y,x=np.mgrid[0:N,0:N]; g=g[(y*1)%N,(x+sh)%N]; v=.5+.17*g+.10*g2; c=col(np.clip(v,0,1),c0,c1)*(.80+.34*r[...,0])[...,None]; c*=(1+(r[...,2]-.5)*.10)[...,None]; 
    scr=S(1.8,.6,np.hypot((np.minimum(fx,1-fx))*N/cols-7,(np.minimum(fy,1-fy))*N/rows-8)); c=c*(1-.55*scr[...,None]); c=c*m[...,None]+np.array([.10,.07,.05])*(1-m[...,None]); return c,m*.9+.06*g2*.3
c,h=wood(16,2,1.5,6,(.50,.33,.20),(.80,.60,.40)); add(c,h,2.6)
# 6 runway concrete/asphalt, weathered with cracks, 8 m
d0,d1,i,r=vor(46,8); wob=noise(2.2,3,60)*3; cr=S(1.6,.25,np.abs(ndi.map_coordinates(d1-d0,np.mgrid[0:N,0:N]+np.stack([wob,np.roll(wob,99,0)]),order=1,mode='wrap'))); keep=S(-.2,.8,noise(2.4,1,5)); cr*=keep; n=noise(1.8,1,120); fi=noise(.3,50,256); c=np.array([.66,.665,.64])*(1+.075*n[...,None]+.05*fi[...,None]); patch=S(.9,1.1,noise(3,1,6)); c*=1-.10*patch[...,None]; c*=1-.62*cr[...,None]; moss=S(.7,1.6,noise(2,2,30))*S(0,.5,ndi.gaussian_filter(cr,3,mode='wrap')*3); c=c*(1-moss[...,None]*.5)+np.array([.36,.42,.22])*moss[...,None]*.5; add(c,.5+.10*fi-.5*cr+.04*n,1.6)
# 7 asphalt 2 m
d0,d1,i,r=vor(9000,9); e=S(0,2.2,d1-d0); c=col(r[i]**2,(.40,.41,.40),(.70,.71,.69))*(.7+.3*e[...,None])*(1+.05*noise(2,1,20)[...,None]); add(c,ndi.gaussian_filter(e*(.6+.4*r[i]),.6,mode='wrap'),1.7)
# 8 sand
rp=np.sin((np.mgrid[0:N,0:N][0]/N*26+.9*noise(2.4,1,12,seed=12)*.9)*2*np.pi); fi=noise(.2,60,256); c=np.array([.89,.80,.63])*(1+.05*rp[...,None]*.6+.07*fi[...,None]); add(c,.5+.16*rp+.06*fi,1.5)
# 9 forest floor
a,h=blades(9000,16,3,(112,98,52),(168,150,92),14,(70,58,36)); d0,d1,i,r=vor(900,15); lf=S(8,5,d0)*(r[i]>.4); c=a*(1-lf[...,None]*.8)+col(r[i],(.48,.36,.18),(.70,.60,.34))*lf[...,None]*.8; add(c,h*.6+.4*lf,2.2)
# 10 planed timber for furniture / cladding (vertical boards when used on walls)
c,h=wood(8,1,1.6,16,(.56,.38,.24),(.86,.66,.46)); add(c,h,1.8)
# 11 mineral plaster
n=noise(1.7,2,200);fi=noise(.5,40,256); c=np.array([.90,.89,.86])*(1+.022*n[...,None]+.022*fi[...,None]); add(c,.5+.09*fi+.05*n,1.1)
A=np.concatenate([l[0] for l in L]); B=[]
for rgb,h,s in L:
    h=np.clip(h,0,1); a,b=nrm(ndi.gaussian_filter(h,.5,mode='wrap'),s*1.4); B.append(np.stack([a,b,h],-1))
B=np.concatenate(B)
Image.fromarray((A*255).astype('u1')).save(OUT+'/tex_a.webp',quality=84,method=6); Image.fromarray((B*255).astype('u1')).save(OUT+'/tex_n.webp',quality=86,method=6)
m=[l[0].mean((0,1)) for l in L]; print('means',json.dumps([[round(float(v),3) for v in x] for x in m]))
# light raster
w=json.load(open(OUT+'/world.json')); X0,Y0,X1,Y1=w['bounds']; s=1.2; W,H=int((X1-X0)/s),int((Y1-Y0)/s); g=np.zeros((H,W),np.float32)
def lamp(x,y,r,p):
    cx,cy=(x-X0)/s,(y-Y0)/s; q=int(r*3/s)+1; a,b=int(cy),int(cx); y0,y1,x0,x1=max(0,a-q),min(H,a+q),max(0,b-q),min(W,b+q); yy,xx=np.mgrid[y0:y1,x0:x1]+.5; g[y0:y1,x0:x1]+=p*np.exp(-((yy-cy)**2+(xx-cx)**2)*s*s/(r*r))
for x,y,k in w['lights']: lamp(x,y,[4.6,2.6,3.4,8.][k],[.55,.35,.6,.55][k])
for x,y,L_,b,a in w['boards']+w['stalls']: lamp(x,y,4,.5)
for x,y in w['parasols']: lamp(x,y,3,.4)
lamp(-445,134,11,.9); lamp(-372,200,11,.6)
import math
for b in w['buildings']:
    if not b['city'] and b['n']:
        cx,cy,L_,B_,a=b['o']; ca,sa=math.cos(a),math.sin(a)
        for t in np.arange(-L_/2,L_/2+1,5):
            for q in(-B_/2-2,B_/2+2): lamp(cx+ca*t-sa*q,cy+sa*t+ca*q,3.4,.22)
open(OUT+'/light.bin','wb').write(struct.pack('<IIf',W,H,s)+(np.clip(1-np.exp(-g*1.3),0,1)*255).astype('u1').tobytes()); print('light',W,H)
k=Image.new('RGB',(4*300,3*300))
for q in range(12): k.paste(Image.fromarray((A[q*N:(q+1)*N]*255).astype('u1')).resize((300,300)),(q%4*300,q//4*300))
k.save(sys.argv[2])
