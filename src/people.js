// The human figure: sculpted by tools/people, bent and dressed in the vertex shader so that a crowd still costs three draw calls.
import { THREE, U, clamp } from './core.js';
import { D } from './data.js';
const uFace = { value: null };
export function figures() { // people.bin: three levels of detail
  const B = new Uint8Array(D.people), h = new Uint32Array(D.people, 0, 6); let o = 24;
  if (!uFace.value) { const t = uFace.value = new THREE.Texture(D.face); t.anisotropy = 4; t.needsUpdate = true; }
  return [0, 1, 2].map(l => {
    const n = h[l * 2], ni = h[l * 2 + 1], pos = new Int16Array(n * 4), idx = new Uint16Array(ni); for (let c = 0; c < 3; c++) { let p = 0; const a = o + c * 2 * n; for (let i = 0; i < n; i++) { p = (p + (B[a + i] | B[a + n + i] << 8)) << 16 >> 16; pos[i * 4 + c] = p; } } o += 6 * n;
    const take = (T, k) => { const r = new T(n * 4); for (let c = 0; c < k; c++) for (let i = 0; i < n; i++) r[i * 4 + c] = B[o + c * n + i]; o += k * n; return r; }, nr = take(Int8Array, 3), aP = take(Uint8Array, 4), aW = take(Uint8Array, 4), aM = take(Int8Array, 4); let p = 0; for (let i = 0; i < ni; i++) { p = (p + (B[o + i] | B[o + ni + i] << 8)) & 65535; idx[i] = p; } o += 2 * ni;
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 4, true)); g.setAttribute('normal', new THREE.BufferAttribute(nr, 4, true)); g.setAttribute('aP', new THREE.BufferAttribute(aP, 4)); g.setAttribute('aW', new THREE.BufferAttribute(aW, 4, true)); g.setAttribute('aM', new THREE.BufferAttribute(aM, 4, true)); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 2); return g; });
}
// slots: 0 skin 1 top 2 bottom 3 shoe 4 hair 5 dark 6 cup 7 scarf/cap 8 pack/umbrella 9 leg skin 10 sole 11 eye 12 phone
// aP slot, garment, chain, build · aW legs: knee hip ankle side, arms: elbow shoulder twist fingers, head: - - head - · aM woman (xyz), shade
const VERT = /* glsl */`attribute vec4 aP,aW,aM,iA,iB,iC,iJ0,iJ1,iJ2,iJ3; varying vec3 vOb; varying vec2 vAo; flat varying vec4 vC,vI; flat varying vec3 vX,vY; bool dp=false;
  vec3 up(float f){ return vec3(floor(f/65536.),mod(floor(f/256.),256.),mod(f,256.))/255.; }
  bool has(int k){ return ((int(iB.w+.5)>>k)&1)==1; }
  bool worn(int k){ if(k==0) return true; if(k<16) return has(k); bool sh=has(11),sk=has(6); return k==20?!has(12):k==21?!(sh||sk):k==22?(sh||sk):k==23?(sh&&!sk):k==24?(has(5)&&has(12)):(has(5)&&!has(12)); }
  void rx(inout vec3 p,inout vec3 n,float y,float z,float f){ float c=cos(f),s=sin(f); vec2 q=p.yz-vec2(y,z); p.yz=vec2(q.x*c+q.y*s+y,q.y*c-q.x*s+z); n.yz=vec2(n.y*c+n.z*s,n.z*c-n.y*s); }
  void rz(inout vec3 p,inout vec3 n,vec2 v,float a){ float c=cos(a),s=sin(a); vec2 q=p.xy-v; p.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c)+v; n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c); }
  void ry(inout vec3 p,inout vec3 n,vec2 v,float a){ float c=cos(a),s=sin(a); vec2 q=p.xz-v; p.xz=vec2(q.x*c+q.y*s,q.y*c-q.x*s)+v; n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s); }
  vec4 who(){ float h=fract(iC.w*37.73+iC.x*.0001310+iC.y*.0003770); return vec4(h,fract(h*57.31+iC.z*.00071),has(2)||has(3)||has(4)?1.:0.,iB.y<.8?1.:0.); }
  void body(inout vec3 p,inout vec3 n,inout vec3 X,inout vec3 Y,vec4 me){
    int sl=int(aP.x+.5),vr=int(aP.y+.5),ch=int(aP.z+.5); bool fp=iB.x>5.; if(!worn(vr)||(fp&&ch==0&&!dp)){ p=vec3(iA.x,iA.y-30.,iA.z); return; }
    float fb=me.z*(1.-me.w)*(.78+.44*me.x),fh=mix(me.z*(.8+.35*me.y),.9,me.w),y0=p.y,w=aW.y; vec3 o0=vec3(0.);
    p+=aM.xyz*.05*(ch==0?mix(fb,fh,aW.z):fb); p+=n*(aP.w/255.)*(me.y*me.y*.026-.004)*(1.-.6*me.w); float ws=smoothstep(.88,1.24,y0);
    if(ch==1){ float m=aW.w,hp=mix(iJ0.y,iJ0.x,m),kn=mix(iJ0.w,iJ0.z,m),kw=aW.x,an=kn-hp; an=an>0.?min(an,.42):an*.35;
      if(vr==6){ float f=smoothstep(-.08,.08,p.z),hi=max(iJ0.x,iJ0.y),lo=min(iJ0.x,iJ0.y),st=smoothstep(.7,1.35,lo); if(has(4)&&p.y<.98){ p.y=.98-(.98-p.y)*1.82; kw=smoothstep(.62,.36,p.y)*.85; w=smoothstep(.985,.79,p.y); } hp=mix(hp,mix(lo,hi,f),.75); kn=mix(mix(max(iJ0.z,iJ0.w),min(iJ0.z,iJ0.w)*.6,f),(iJ0.z+iJ0.w)*.5,st); p.z*=1.-(p.z<0.?.45:-.10)*st*smoothstep(.95,.72,y0); }
      if(vr==22&&has(6)){ float s=1.-.26*smoothstep(.44,.60,y0),cx=m>.5?.083:-.083; p.x=cx+(p.x-cx)*s; p.z*=s; }
      if(aW.z>0.) rx(p,n,.085,-.005,an*aW.z); if(kw>0.) rx(p,n,.50,0.,-kn*kw); if(w>0.) rx(p,n,.88,0.,hp*w); }
    else if(ch==2){ float sd=p.x<0.?-1.:1.,sh=sd>0.?iJ1.x:iJ1.y,el=sd>0.?iJ1.z:iJ1.w,px=.19-.017*fb,q=smoothstep(.35,1.15,sh+el),iw=floor((iJ3.w+50.)/100.),hd=iJ3.w-100.*iw,gr=floor((hd+5.)/10.),tw=hd-10.*gr; gr=gr>1.5?(sd<0.?1.:0.):gr*q;
      { if(aW.w>0.&&gr>0.) rz(p,n,vec2(.2105*sd,.7985),-sd*aW.w*gr*1.2); if(aW.z>0.) ry(p,n,vec2(.21*sd,.001),-tw*q*sd*aW.z); if(aW.x>0.){ rx(p,n,1.13,0.,el*aW.x); if(iw!=0.) ry(p,n,vec2(.205*sd,-.002),-sd*iw*.01*smoothstep(.25,.9,el)*aW.x); } }
      if(w>0.){ rz(p,n,vec2(px*sd,1.40),iJ2.w*sd*w); rx(p,n,1.40,0.,sh*w); p.y+=.028*w*smoothstep(1.3,2.6,sh); }
      if(sl==1&&has(4)&&y0>1.27) p-=n*.013*smoothstep(.175,.140,length(vec2(p.x,(1.43-y0)*step(y0,1.43)*1.1))); float hw=(1.-w)*.36*smoothstep(1.02,.85,y0); if(hw>0.){ float hh=mix(iJ0.y,iJ0.x,smoothstep(-.12,.12,p.x)); p.z+=hw*(p.z>0.?max(hh,0.):min(hh,0.))*.13; } if(hw>0.) rx(p,n,.88,0.,max(0.,mix(iJ0.y,iJ0.x,smoothstep(-.10,.10,p.x))-.45)*1.45*hw); ws=mix(ws,1.,w); }
    else if(ch==0){ float a=aW.z; if(a>0.){ if(sl==0&&has(4)&&p.z<.035) p.x=clamp(p.x,-.0715,.0715); if(sl==4&&has(9)){ vec3 c=vec3(0.,1.6645,-.010),r=vec3(.0790,.0835,.0995),q=(p-c)/r; float l=length(q); if(p.y>1.672+.10*p.z) p=c+q*min(1.,.97/l)*r; }
        p=mix(p,vec3(0.,1.52,-.01)+(p-vec3(0.,1.52,-.01))*iB.z,a); float nd=(iJ2.x*.62-iJ3.x)*a; rx(p,n,1.50,-.018,nd); ry(p,n,vec2(0.,-.01),iJ2.z*a); if(sl==0){ rx(o0,X,0.,0.,nd); rx(o0,Y,0.,0.,nd); ry(o0,X,vec2(0.),iJ2.z*a); ry(o0,Y,vec2(0.),iJ2.z*a); } } }
    else { ws=1.; if(fp&&vr==7) p.x-=.115; }
    float L=-iJ2.x*ws; rx(p,n,.92,0.,L); if(iJ3.y!=0.) ry(p,n,vec2(0.),iJ3.y*ws); p.x+=iJ3.z*smoothstep(0.,.86,p.y)*(1.-.6*smoothstep(.92,1.45,p.y));
    p.y+=iJ2.y; p*=iB.y; float ln=iB.x>25.?iB.x-30.:iB.x>5.?iB.x-10.:iB.x; if(ln!=0.) rz(p,n,vec2(0.),ln); ry(p,n,vec2(0.),iA.w); p+=iA.xyz;
    if(sl==0&&ch==0){ rx(o0,X,0.,0.,L); rx(o0,Y,0.,0.,L); float t=iJ3.y*ws; ry(o0,X,vec2(0.),t); ry(o0,Y,vec2(0.),t); rz(o0,X,vec2(0.),ln); rz(o0,Y,vec2(0.),ln); ry(o0,X,vec2(0.),iA.w); ry(o0,Y,vec2(0.),iA.w); } }`;
const SHOE = 'vec3 shoe(float h){ return h<.36?vec3(.74,.72,.68):h<.56?vec3(.022,.022,.025):h<.68?vec3(.24,.25,.27):h<.80?vec3(.035,.055,.11):h<.92?vec3(.13,.060,.030):vec3(.40,.07,.05); }';
export const HV = {
  uniforms: { uFace }, vHead: VERT + SHOE,
  vNormal: 'vec3 hp=position*2.4; vec3 hX=vec3(1.,0.,0.),hY=vec3(0.,1.,0.); vec4 me=who(); body(hp,objectNormal,hX,hY,me);', vNormalD: 'dp=true; vec3 hp=position*2.4; vec3 hn=vec3(0.,1.,0.),hX=hn,hY=hn; vec4 me=who(); body(hp,hn,hX,hY,me); hp-=uSunDir*.022;',
  vBegin: `transformed=hp; vOb=position*2.4; vX=hX; vY=hY; vAo=vec2(aM.w,aW.y); float hi=mod(floor(iC.w),4.),ton=fract(iC.w); int sl=int(aP.x+.5); vI=vec4(me.xyz,me.w+2.*hi+(iB.x>5.?8.:0.));
    vec3 sk=mix(vec3(.60,.415,.315),vec3(.235,.135,.086),pow(ton,1.25)); sk*=mix(vec3(1.),vec3(1.04,.96,.92),me.y); vec3 c=vec3(.012);
    if(sl==0) c=sk; else if(sl==1) c=up(iC.x); else if(sl==2) c=up(iC.y); else if(sl==3) c=shoe(me.y); else if(sl==4) c=vec3(1.); else if(sl==6) c=vec3(.66,.60,.52); else if(sl==7||sl==8) c=up(iC.z); else if(sl==9) c=has(6)&&!has(12)?mix(vec3(.018,.017,.021),sk,.07):sk; else if(sl==10) c=me.y>.80&&me.y<.92||me.x>.86?vec3(.03,.025,.022):vec3(.72,.71,.68); vC=vec4(c,aP.x+((sl==9&&has(6))||(sl==1&&!has(12))||(sl==0&&has(3))?.25:0.));`,
};
export const CF = {
  fHead: `varying vec3 vOb; varying vec2 vAo; flat varying vec4 vC,vI; flat varying vec3 vX,vY; uniform sampler2D uFace; vec4 gS=vec4(.02,10.,0.,0.); vec3 gN=vec3(0.,0.,1.),gUp=vec3(0.,1.,0.); float gW=0.,gAo=1.,gF=0.;
    vec3 hairCol(float i){ return i<.5?vec3(.020,.015,.013):i<1.5?vec3(.050,.026,.014):i<2.5?vec3(.145,.078,.034):vec3(.36,.345,.33); }`,
  fColor: `{ int sl=int(vC.w+.1); if(vI.w>7.5&&sl==1&&vAo.y<.20&&vOb.y>(abs(vOb.x)>.10?1.10:1.19)) discard; // own body in the first-person view: sleeves and belly only
     vec3 c=vC.rgb; float kid=mod(vI.w,2.),hi=floor(vI.w*.5+.01),near=smoothstep(26.,7.,length(vViewPosition)); vec3 hc=hairCol(hi); vec2 fu=vec2((vOb.x+.085)/.17,(vOb.y-1.5065)/.17),fdx=dFdx(fu)*vec2(.5,1.),fdy=dFdy(fu)*vec2(.5,1.); float nz=texture2D(uNoise,vec2(vOb.x*1.5+vOb.z*1.1,vOb.y*.85)).r,n2=texture2D(uNoise,vec2(vOb.x*5.+vOb.z*4.,vOb.y*4.3)).g; gAo=vAo.x;
    if(sl==0||sl==9){ gS=vec4(.55,26.,1.,0.); c*=.90+.12*nz+.10*n2; c*=mix(vec3(1.),vec3(1.05,.88,.85),smoothstep(.90,.80,vOb.y)*step(vC.w,.5));
      if(sl==9){ if(vC.w<9.1&&vOb.y<(vI.y>.5?.165:.125)){ c=vI.x>.62?vec3(.03):vec3(.66,.65,.62); gS=vec4(.02,8.,0.,0.); } else if(vC.w>9.1&&c.r<.09) gS=vec4(.05,10.,0.,0.); }
      else if(vOb.y>1.44){ float wm=max(vI.z,kid); if(vOb.z>-.026&&abs(fu.x-.5)<.499&&abs(fu.y-.5)<.499){ float fr=smoothstep(-.004,.022,vOb.z); vec2 uv=vec2(clamp(fu.x,.006,.994)*.5,fu.y); vec3 a=textureGrad(uFace,uv,fdx,fdy).rgb,b=textureGrad(uFace,uv+vec2(.5,0.),fdx,fdy).rgb; vec2 e=vec2(abs(vOb.x),vOb.y-1.6245);
          gN.xy=a.rg*2.-1.; gN.z=sqrt(max(1.-dot(gN.xy,gN.xy),0.)); gW=fr*smoothstep(.10,.42,gN.z); float bl=exp(-dot((e-vec2(.046,-.032))/vec2(.017,.014),(e-vec2(.046,-.032))/vec2(.017,.014)))+.6*exp(-dot((e-vec2(0.,-.038))/vec2(.012,.010),(e-vec2(0.,-.038))/vec2(.012,.010)));
          c*=mix(vec3(1.),vec3(1.06,.86,.83),min(1.,bl)*(.30+.25*wm)); c=mix(c,c*vec3(.86,.74,.72),exp(-dot((e-vec2(.031,-.010))/vec2(.014,.006),(e-vec2(.031,-.010))/vec2(.014,.006)))*.55);
          if(wm<.5){ float bd=vI.y<.34?.16:vI.y<.66?.55:1.; b.b*=smoothstep(-.024,.012,vOb.z); float k=b.b*bd; c=mix(c,hc*1.25+c*.05,clamp(vI.y<.66?k:smoothstep(.10,.62,b.b)*.93,0.,1.)); }
          vec3 lc=mix(c*vec3(1.02,.60,.56),vec3(.36,.075,.075),vI.z*(1.-kid)*step(.45,vI.x)*.62); c=mix(c,lc,b.g*(.55+.35*wm)*fr); gS.x+=b.g*.6;
          float br=mix(smoothstep(.10,.62,b.r),smoothstep(.34,.95,b.r)*.85,wm); c=mix(c,hc*1.1,br*fr*.92); c*=mix(vec3(1.),mix(vec3(a.b),vec3(1.),vec3(.20,.05,.03)),fr); gAo=mix(gAo,(.45+.55*gAo)*(.6+.4*a.b),fr); if(vC.w>.1){ float ax=abs(vOb.x),hl=min(.0675-2.6*ax*ax-.55*max(ax-.038,0.)-e.y,(vOb.z-.018-.8*e.y)*.8)+(texture2D(uNoise,vec2(vOb.x*11.,vOb.z*11.+vOb.y*1.2)).r-.5)*.008; c=mix(c,hc*1.05,smoothstep(.0050,-.0010,hl)*.9); } }
        } }
    else if(sl==1||sl==2){ float sh=.93+.13*nz,an=atan(vOb.x,vOb.z);
      if(sl==1){ c=mix(vec3(dot(c,vec3(.25,.6,.15))),c,.76)*.94; float h=vI.x,nk=vOb.y>1.38?(length(vec2(vOb.x/.080,(vOb.z+.012+(vOb.y-1.45)*.15)/.076))-1.)*.078:1.; float fw=fwidth(vOb.y)*24.; vec3 alt=dot(c,vec3(.3,.6,.1))>.22?c*.30:mix(c,vec3(.72,.69,.62),.82);
        if(h<.17){ float s=abs(fract(vOb.y*24.)-.5)*2.; c=mix(c,alt,smoothstep(.62-fw,.62+fw,s)*clamp(1.6-fw*2.,.35,1.)); } else if(h<.27){ float u=vAo.y>.5?atan(vOb.z,abs(vOb.x)-.207)*.9549:abs(vOb.x)<.17?vOb.x*17.:vOb.z*17.,fx=fwidth(u)*2.; float s=smoothstep(.5-fx,.5+fx,abs(fract(u)-.5)*2.),q=smoothstep(.5-fw,.5+fw,abs(fract(vOb.y*17.)-.5)*2.); c=mix(c,alt,(s+q)*.36*clamp(1.6-fw*2.,.4,1.)); }
        else if(h<.35) c=mix(c,alt,smoothstep(.40,.44,vAo.y)); else if(h<.45){ float q=abs(vOb.y-1.250),fy=fwidth(vOb.y); c=mix(c,alt,(smoothstep(.030+fy,.030-fy,q)+smoothstep(.0045+fy,.0045-fy,abs(q-.041)))*.95); }
        bool lg=vC.w>1.1; float rib=smoothstep(.0190,.0180,nk),rb=lg?smoothstep(.942,.938,vOb.y):0.; if(!lg) c*=1.-near*.30*smoothstep(.0014,.0004,abs(vOb.y-.892)); c*=1.-rib*near*(.10+.10*sin(an*150.)); c*=1.-rb*near*(.10+.12*sin(vAo.y>.5?atan(vOb.x-sign(vOb.x)*.21,vOb.z)*42.:an*170.)); }
      else { bool dn=c.b>c.r*1.25; c=mix(vec3(dot(c,vec3(.25,.6,.15))),c,.72); if(dn){ float f=smoothstep(-.02,.09,vOb.z)*(smoothstep(.86,.70,vOb.y)*smoothstep(.36,.52,vOb.y)); c=mix(c,c*1.15+vec3(.050,.058,.070),f*.55*(.4+.9*n2)); float tw=sin((vOb.y+vOb.x+vOb.z)*2600.); c*=1.+.10*tw*smoothstep(3.,1.,length(vViewPosition)); } float sm=smoothstep(.0016,.0005,abs(vOb.z+.004))*step(.09,abs(vOb.x))*step(vOb.y,.98); c*=1.-near*.28*sm; }
      c*=sh; gS=vec4(.05,7.,0.,0.); gF=1.; }
    else if(sl==4){ float s=texture2D(uNoise,vec2((vOb.x+vOb.z*.7)*13.,vOb.y*1.3+vOb.z*2.)).r,s2=texture2D(uNoise,vec2((vOb.x-vOb.z)*29.,vOb.y*2.1)).g; c=hc*(.55+.65*s+.35*s2)*(.45+.60*vAo.x); gS=vec4(1.,40.,0.,1.); gW=0.; gF=(s-.5)*.9+(s2-.5)*.6; }
    else if(sl==3){ c*=.88+.24*n2; gS=vec4(vI.y>.80&&vI.y<.92?.8:.22,22.,0.,0.); if(vOb.z>.035&&vOb.z<.112&&vOb.y>.062&&abs(abs(vOb.x)-.083)<.021) c=mix(c,c.r>.3?c*.62:vec3(.55),.7); }
    else if(sl==6){ float q=vOb.y-1.05; c=q>.022&&q<.066?vec3(.20,.105,.050):q>.087?vec3(.78,.76,.72):c; }
    else if(sl==7){ c=mix(vec3(dot(c,vec3(.25,.6,.15))),c,.78); c*=.93+.13*nz; gS=vec4(.10,9.,0.,0.); gF=.6; }
    else if(sl==8){ c=mix(vec3(dot(c,vec3(.25,.6,.15))),c,.80); c*=.92+.15*nz; gS=vec4(.12,12.,0.,0.); gF=.4; }
    else if(sl==11){ vec3 e=vOb-vec3(sign(vOb.x)*.0315,1.6247,.0690); float tk=floor(uTime*.55+vI.x*31.),h1=fract(sin(tk*12.9898+vI.y*78.2)*43758.5),h2=fract(sin(tk*39.34+vI.x*11.1)*24634.6); vec2 g=e.xy-vec2(h1-.5,(h2-.5)*.4)*.0042; float r=length(g)/.0124,q=hash1(vec2(vI.x*7.,3.)); vec3 ir=q<.70?vec3(.075,.034,.014):q<.86?vec3(.125,.075,.028):q<.94?vec3(.085,.105,.050):vec3(.10,.17,.25);
      c=vec3(.60,.565,.53); c=mix(c,ir*(.55+1.1*smoothstep(.18,.46,r)),smoothstep(.505,.465,r)); c*=1.-.65*smoothstep(.055,.0,abs(r-.485)); c*=smoothstep(.17,.215,r)*.98+.02; c*=mix(.40,1.,smoothstep(.0058,.0006,e.y))*mix(.60,1.,smoothstep(.0150,.0075,abs(e.x))); gS=vec4(2.2,190.,0.,0.); float bk=fract(uTime*.21+vI.y*7.); if(bk<.03){ c=vec3(.30,.16,.10); gS=vec4(.1,10.,1.,0.); } }
    else if(sl==12){ gS=vec4(.8,60.,0.,0.); if(vOb.x>-.1812&&abs(vOb.z-.004)<.032&&abs(vOb.y-.806)<.067) c=vec3(.05,.075,.10)*(1.+.4*step(.5,fract(vOb.y*55.))); }
    diffuseColor.rgb=c; gUp=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; }`,
  fNormal: `if(gW>0.){ vec3 wn=normalize(vX*gN.x+vY*gN.y+cross(vX,vY)*gN.z); normal=normalize(mix(normal,(viewMatrix*vec4(wn,0.)).xyz,gW)); } else if(gS.w>.5) normal=normalize(normal+cross(normal,gUp)*gF*.55); else if(gF>0.){ vec2 cu=vec2(vOb.x*3.6+vOb.z*2.9,vOb.y*2.3); float q=texture2D(uNoise,cu).r; normal=normalize(normal+vec3(q-texture2D(uNoise,cu+vec2(.012,0.)).r,q-texture2D(uNoise,cu+vec2(0.,.012)).r,0.)*.75*gF); }`,
  fAO: 'gAo*gAo*.30+gAo*.70', sunMul: '(.45+.55*gAo)',
  post: (v, f) => [v, f.replace('#include <shadowmap_pars_fragment>', THREE.ShaderChunk.shadowmap_pars_fragment.replace(/float phi = [\s\S]*?\) \* 0\.2;/, 'vec2 st=texelSize*1.2; shadow=0.; for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) shadow+=texture(shadowMap,vec3(shadowCoord.xy+vec2(i,j)*st,shadowCoord.z))*float((2-abs(i))*(2-abs(j))); shadow*=.0625;')).replace('#include <lights_lambert_pars_fragment>', THREE.ShaderChunk.lights_lambert_pars_fragment.replace(/float dotNL = saturate\( dot\( geometryNormal, directLight\.direction \) \);\s*vec3 irradiance = dotNL \* directLight\.color;/, `float nl=dot(geometryNormal,directLight.direction); vec3 wr=vec3(.05)+vec3(.30,.09,.04)*gS.z; vec3 irradiance=saturate((nl+wr)/(1.+wr))*directLight.color; vec3 hv=normalize(directLight.direction+geometryViewDir); float nh=saturate(dot(geometryNormal,hv)),fz=.04+.96*pow(1.-saturate(dot(geometryViewDir,hv)),5.);
    if(gS.w>.5){ vec3 tg=normalize(gUp-geometryNormal*dot(gUp,geometryNormal)+geometryNormal*(.10+gF*.25)); float th=dot(tg,hv),q=sqrt(max(1.-th*th,0.)); reflectedLight.directDiffuse+=directLight.color*saturate(nl*2.+.3)*(pow(q,90.)*.030+pow(q,18.)*.10*material.diffuseColor); } else reflectedLight.directDiffuse+=directLight.color*saturate(nl*3.)*pow(nh,gS.y)*(gS.y+8.)*.0398*fz*gS.x*.32;`))],
  fPlan: 'if(uPlan>.75||distance(vWPos,uCam)<.20) discard;',
  fEnd: 'float lp=texture2D(uMapL,mapUV(vWPos.xz)).b; gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.66,.34)*lp*uNight*1.6; vec3 Vv=normalize(uCam-vWPos); float rm=1.-abs(dot(normalize(inverseTransformDirection(normal,viewMatrix)),Vv)); rm*=rm*rm; gl_FragColor.rgb+=(uHor*.10+uSunCol*.035*max(uSunDir.y,0.))*rm*(.22+diffuseColor.rgb)*gAo;',
};
// ---------- movement: joint curves of a walking and a running adult, in degrees, one value every five percent of the stride (0 = heel strike)
const HIP = [22, 20, 18, 15, 10, 6, 1, -3, -7, -10, -11, -10, -5, 2, 9, 15, 19, 22, 23, 22.5], KNE = [4, 10, 16, 18, 17, 14, 10, 7, 5, 5, 8, 16, 31, 47, 59, 63, 57, 42, 22, 7];
const RHI = [31, 27, 20, 12, 4, -4, -10, -12, -9, 0, 12, 24, 34, 41, 45, 45, 42, 38, 35, 33], RKN = [17, 30, 40, 40, 33, 23, 16, 19, 34, 55, 76, 92, 98, 94, 80, 60, 39, 23, 14, 12];
const at = (T, c) => { c = (c - Math.floor(c)) * 20; const i = c | 0, u = c - i, a = T[(i + 19) % 20], b = T[i % 20], d = T[(i + 1) % 20], e = T[(i + 2) % 20]; return (b + .5 * u * (d - a + u * (2 * a - 5 * b + 4 * d - e + u * (3 * (b - d) + e - a)))) * Math.PI / 180; };
const SOLE = [[-.085, -.062], [-.085, .112], [-.074, .196]];
function sole(h, k) { let an = k - h, m = 9; an = an > 0 ? Math.min(an, .42) : an * .35; const ca = Math.cos(an), sa = Math.sin(an), ck = Math.cos(k), sk = Math.sin(k), ch = Math.cos(h), sh = Math.sin(h); for (const [y, z] of SOLE) { const a = y * ca + z * sa - .415, b = z * ca - y * sa - .005; m = Math.min(m, (a * ck - b * sk - .38) * ch + (b * ck + a * sk) * sh + .88); } return m; } // lowest point of the shoe
// J = [hipL,hipR,kneeL,kneeR, shL,shR,elL,elR, lean,drop,headYaw,armOut, nod,twist,sway,hands]; hands = 10 x grip + turn of the forearm
export function pose(J, k, ph, g = 1, t = 0, h = 0) {
  J.fill(0); J[11] = .06;
  if (k === 'move') {
    if (g < .05) { const q = Math.sin(t * .13 + h * 5), w = clamp(q * 3, -1, 1), f = Math.abs(w), r = w > 0 ? 1 : 0, u = Math.sin(t * 1.25 + h); J[14] = w * .030; J[r] = .13 * f; J[2 + r] = .27 * f; J[1 - r] = -.02 * f; J[2] += .03; J[3] += .03; J[8] = .012 + u * .006; J[10] = Math.sin(t * .31 + h * 7) * .45 + Math.sin(t * .13 + h * 3) * .2; J[12] = .04 + .05 * Math.sin(t * .23 + h * 4); J[13] = w * .05; J[4] = .05 + u * .012; J[5] = .03 - u * .012; J[6] = .22; J[7] = .26; J[9] = -Math.max(sole(J[0], J[2]), sole(J[1], J[3])) * .0 - Math.min(sole(J[0], J[2]), sole(J[1], J[3])); return J; }
    const c = ph / (Math.PI * 2) + .65, s = Math.sin(ph), run = clamp((g - 1.2) / .8), a = Math.pow(Math.min(g, 1), .75), m = (T, R, c, x) => at(T, c) * a * (1 - run) * x + at(R, c) * run; J[0] = m(HIP, RHI, c, 1.06); J[1] = m(HIP, RHI, c + .5, 1.06); J[2] = m(KNE, RKN, c, 1); J[3] = m(KNE, RKN, c + .5, 1);
    const sw = Math.sin(ph - .25); J[4] = .03 - sw * a * (.34 + .24 * run) - run * .10; J[5] = .03 + sw * a * (.34 + .24 * run) - run * .10; J[6] = .20 + a * .16 * Math.max(0, -sw) + run * 1.25; J[7] = .20 + a * .16 * Math.max(0, sw) + run * 1.25; J[8] = .015 + .025 * a + run * .09; J[13] = s * .085 * a * (1 + run * .6); J[14] = Math.cos(ph + 2.2) * .017 * a * (1 - run * .6); J[11] = .075 + run * .095; J[12] = -.02; J[15] = run * 10;
    const y0 = sole(J[0], J[2]), y1 = sole(J[1], J[3]), b = .5 + .5 * Math.cos((c - .425) * Math.PI * 4); J[9] = -Math.min(y0, y1) + run * .055 * b * b; J[10] = Math.sin(t * .37 + h * 7) * .10; }
  else if (k === 'sit') { const v = (h * .7131) % 1, b = Math.sin(t * .8 + h); J[9] = -.80; J[10] = Math.sin(t * .27 + h * 11) * .5; J[12] = .05 + .06 * Math.sin(t * .19 + h * 3); J[0] = J[1] = 1.42; J[2] = J[3] = 1.42 + .08 * Math.sin(h * 9); J[1] += .05 * Math.sin(h * 5); J[8] = .04 + .01 * b; J[4] = J[5] = .36; J[6] = J[7] = .50; J[11] = .05; J[15] = 2001.35; J[13] = .05 * Math.sin(t * .17 + h);
    if (v < .22) { J[8] = .50 + .01 * b; J[4] = J[5] = .62; J[6] = J[7] = .98; J[11] = .05; J[12] = -.08; J[15] = 6000; } else if (v < .42) { J[8] = -.10; J[4] = J[5] = .22; J[6] = J[7] = .86; J[11] = .05; J[15] = 6500; J[2] = 1.12; J[3] = 1.02; } else if (v < .56) { J[4] = .10; J[6] = .42; J[11] = .16; J[5] = .40; J[7] = .48; J[3] = 1.62; J[15] = 1.35; } }
  else if (k === 'cycle') { const s = Math.sin(ph), c = Math.cos(ph); J[0] = .86 + .40 * s; J[1] = .86 - .40 * s; J[2] = 1.12 + .42 * c + .30 * s; J[3] = 1.12 - .42 * c - .30 * s; J[8] = .52; J[4] = J[5] = 1.30; J[6] = J[7] = .22; J[9] = .075; J[11] = .0; J[15] = 11.25; J[10] = Math.sin(t * .4 + h) * .12; }
  else if (k === 'coast') { J[0] = 1.02; J[1] = .66; J[2] = 1.35; J[3] = .86; J[8] = .48; J[4] = J[5] = 1.28; J[6] = J[7] = .22; J[9] = .075; J[11] = 0; J[15] = 11.25; }
  else if (k === 'clap') { const c = Math.abs(Math.sin(t * 9 + h * 6)); J[4] = J[5] = .55; J[6] = J[7] = 1.36; J[11] = .02 + .05 * c; J[15] = 100 * Math.round(62 - 26 * c); J[12] = -.04; J[8] = .03; if (g > 1) { J[0] = J[1] = 1.42; J[2] = J[3] = 1.4; J[9] = -.80; } }
  else if (k === 'cheer') { const u = t * 8 + h; J[4] = 2.25 + .22 * Math.sin(u); J[5] = 2.25 - .22 * Math.sin(u); J[6] = J[7] = .62; J[11] = .16; J[12] = -.15; J[15] = 11; const q = Math.abs(Math.sin(t * 7 + h)); J[0] = J[1] = .22 * (1 - q); J[2] = J[3] = .44 * (1 - q); J[9] = -Math.min(sole(J[0], J[2]), .2) + .06 * q; }
  else if (k === 'control') { J[4] = J[5] = .36; J[6] = J[7] = 1.0; J[11] = .08; J[12] = .12; J[8] = .01; J[15] = 5010.3; J[2] = J[3] = .05; J[0] = J[1] = .02; }
  else if (k === 'phone') { J[5] = .34; J[7] = 1.72; J[4] = .05; J[6] = .22; J[8] = .03; J[11] = .06; J[12] = .46 + .03 * Math.sin(t * .4 + h); J[15] = 5008.8; J[14] = .026; J[0] = .12; J[2] = .25; J[1] = -.02; }
  else if (k === 'wave') { J[5] = 2.05; J[7] = .85 + .10 * Math.sin(t * 9); J[4] = .05; J[6] = .22; J[11] = .13 + .16 * Math.sin(t * 9); J[15] = 1.35; J[14] = -.02; J[12] = -.03; }
  else if (k === 'air') { J[0] = .55; J[1] = .15; J[2] = .8; J[3] = .5; J[4] = J[5] = -.1; J[11] = .9; J[6] = J[7] = .4; J[8] = .06; }
  else if (k === 'swing') { J[0] = J[1] = 1.35 + .3 * g; J[2] = J[3] = 1.3 - g; J[4] = J[5] = 1.55; J[6] = J[7] = .7; J[8] = -.28 * g; J[9] = -.36; J[15] = 10.6; J[11] = .06; }
  else if (k === 'crouch') { J[0] = J[1] = 1.7; J[2] = J[3] = 2.2; J[8] = .75; J[9] = -.52; J[4] = J[5] = .9; J[6] = J[7] = .3; J[12] = .1; }
  else if (k === 'paint') { J[5] = 1.15 + .12 * Math.sin(t * 3); J[7] = .5 + .12 * Math.cos(t * 2.3); J[4] = .5; J[6] = 1.4; J[15] = 10.7; J[14] = .02; }
  else if (k === 'dance') { const s = Math.sin(t * 5.2 + h), q = Math.abs(s); J[0] = .12 * s + .1; J[1] = -.12 * s + .1; J[2] = .26 + .2 * s; J[3] = .26 - .2 * s; J[4] = 1.0 + .5 * s; J[5] = 1.0 - .5 * s; J[6] = J[7] = 1.3; J[11] = .3; J[13] = .16 * s; J[14] = .035 * s; J[12] = .08 * q; J[10] = .15 * s; J[9] = -Math.min(sole(J[0], J[2]), sole(J[1], J[3])); }
  else if (k === 'ground') { J[0] = 1.50; J[1] = 1.62 + .1 * Math.sin(h); J[2] = .10; J[3] = .35 + .3 * Math.sin(h * 3); J[8] = -.10; J[9] = -.80; J[4] = -.30; J[5] = .55 + .25 * Math.sin(t * .7 + h); J[6] = .1; J[7] = 1.1 + .35 * Math.sin(t * .9 + h * 2); J[10] = Math.sin(t * .4 + h * 7) * .6; J[11] = .12; }
  else if (k === 'stretch') { const q = (t * .16 + h) % 1, u = .5 - .5 * Math.cos(q * 6.283); J[4] = J[5] = .1 + 2.45 * u; J[6] = J[7] = .15; J[11] = .12 + .5 * u * (1 - u) * 4; J[0] = q > .5 ? -.5 * Math.sin((q - .5) * 6.283) : 0; J[1] = q > .5 ? .7 * Math.sin((q - .5) * 6.283) : 0; J[3] = q > .5 ? .8 * Math.sin((q - .5) * 6.283) : 0; J[9] = q > .5 ? -.10 * Math.sin((q - .5) * 6.283) : 0; }
  else if (k === 'lie') { J[0] = J[1] = 0; }
  else if (k === 'umb') hold(J);
  return J;
}
export const hold = (J, cup) => { if (cup) { J[5] = .1; J[7] = 1.35; J[15] = 3010; } else { J[5] = .25; J[7] = 1.80; J[15] = 3510; } }; // right hand round an umbrella or a cup
export const phone = (J) => { J[5] = .34; J[7] = 1.72; J[12] = .46; J[15] = 5008.8; J[13] *= .4; };
export const F = { SHORT: 2, LONG: 4, BUN: 8, SCARF: 16, PACK: 32, SKIRT: 64, UMB: 128, CUP: 256, CAP: 512, CTRL: 1024, SHORTS: 2048, TEE: 4096, PHONE: 8192 };
