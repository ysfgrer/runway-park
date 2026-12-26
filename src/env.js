// Sky, sun position for Bursa (40.24° N), seasons, weather, image pipeline.
import { THREE, U, Q, S, GLSL, clamp, lerp, smooth, damp, rand } from './core.js';
export const E = { hour: 10.2, speed: 1 / 60, season: 0, weather: 'clear', cloud: 0.3, rain: 0, fog: 0, snow: 0, wind: 0.4, wet: 0, pool: 0.75, thunder: 0, flash: 0, paused: false };
export const WEATHER = { clear: { cloud: .40, rain: 0, fog: 0, wind: .35 }, cloudy: { cloud: .72, rain: 0, fog: .15, wind: .55 }, rain: { cloud: .98, rain: 1, fog: .5, wind: .8 }, mist: { cloud: .5, rain: 0, fog: 2.6, wind: .12 }, storm: { cloud: 1.05, rain: 1.5, fog: .8, wind: 1.35 } };
let R, scene, sun, hemi, sky, envScene, envSky, pm, envRT, envAge = 1e9, cam, cube;
const v = new THREE.Vector3(), c1 = new THREE.Color(), DECL = [8, 22, -9, -22];
const K = (h) => new THREE.Color(h);
// elevation keyed palette:      zenith      horizon     glow      sun        sunI  hemi
const KEY = [
  [-18, K('#0c1732'), K('#24365c'), K('#000000'), K('#8fa6d8'), .10, .16],
  [-9, K('#101f45'), K('#33466f'), K('#2a1c1a'), K('#8fa6d8'), .10, .24],
  [-5.5, K('#152a55'), K('#6b6480'), K('#7a3a2c'), K('#8fa6d8'), .02, .34],
  [-2.5, K('#27457c'), K('#cf8e6c'), K('#d8602c'), K('#ff9a5c'), .0, .42],
  [2, K('#47689f'), K('#f5a878'), K('#ff7a30'), K('#ff8a3c'), 2.9, .66],
  [9, K('#4a80c0'), K('#f6cd9c'), K('#ff9a48'), K('#ffae62'), 4.6, .82],
  [22, K('#3a82cc'), K('#dfe2de'), K('#b88a56'), K('#ffd9a6'), 4.8, .95],
  [60, K('#2b7acb'), K('#c6deee'), K('#5a5448'), K('#fff4e2'), 4.8, 1.08]];
const skyF = GLSL + /* glsl */`
varying vec3 vD; uniform float uDirect; uniform vec3 uMoon; uniform float uEnv;
float fb(vec2 p){ return cloudN(p); }
void main(){ vec3 d=normalize(vD); vec3 c=skyCol(d); float mu=max(dot(d,uSunDir),0.);
  if(uEnv<.5){
    if(d.y>0.){ // stars + milky band
      if(uNight>.02){ vec3 a=abs(d); vec2 sp=d.xz/(1.+d.y)*92.; vec2 id=floor(sp); float h=hash1(id); vec2 o=vec2(hash1(id+3.1),hash1(id+7.7)); float s=smoothstep(.09,.0,length(fract(sp)-.2-.6*o))*step(.93,h); float tw=.65+.35*sin(uTime*3.+h*90.); c+=s*tw*uNight*(1.-uCloud)*vec3(1.,.96,.88)*1.1*smoothstep(0.,.25,d.y); float bd=smoothstep(.35,0.,abs(dot(d,normalize(vec3(.5,.35,-.6))))); c+=bd*texture2D(uNoise,d.xz*.8).g*vec3(.05,.055,.085)*uNight*(1.-uCloud); }
      c+=(smoothstep(.99984,.99993,mu)*26.+pow(mu,1400.)*1.6+pow(mu,160.)*.16)*uSunCol*(1.-smoothstep(.75,1.,uCloud));
      float m=dot(d,uMoon); if(m>.9995&&uNight>.02){ float q=smoothstep(.9995,.99958,m); c=mix(c,vec3(.95,.95,.88)*(.75+.35*texture2D(uNoise,d.xy*22.).r)*1.6,q*uNight*(1.-uCloud*.8)); } c+=pow(max(m,0.),220.)*.12*uNight;
      vec2 p=d.xz/(d.y+.09); float den=0.; vec3 cc;
#ifdef VOLC
      { float cl=clamp(uCloud,0.,1.),cov=mix(.735,.20,cl),T=1.; vec2 sl=normalize(uSunDir.xz+1e-4)*.013; vec3 acc=vec3(0.),lo=mix(uZen,uHor,.58)*.74,hi=uSunCol*.30+uHor*.52; // seven slices through a cloud layer, each lit through the cloud between it and the sun
        for(int i=0;i<7;i++){ float h=float(i)/6.; vec2 q=p*(1.+h*.13)*.085+uTime*uWindDir*.0011; float n=cloudN(q)*.70+cloudN(q*3.1+.2)*.30; float th=cov+.17*h*h+.05*(1.-smoothstep(0.,.3,h)); if(i==0&&n<cov-.05) break; n+=(texture2D(uNoise,q*19.+h).g-.5)*.075; float s=smoothstep(th,th+.14,n); if(s>.01){ vec2 q2=q+sl*(1.+h); float n2=cloudN(q2)*.70+cloudN(q2*3.1+.2)*.30; float od=max(n2-th+.05,0.)*4.2+(1.-h)*.75; float lt=exp(-od*1.7)*(1.-.45*exp(-s*3.)); vec3 k=mix(lo,hi,clamp(lt*1.75,0.,1.)); float a=s*.56; acc+=T*a*k; T*=1.-a; if(T<.04) break; } }
        den=1.-T; cc=acc/max(den,.001); den*=smoothstep(.0,.16,d.y); cc+=uGlow*pow(mu,9.)*1.1*(1.-den*.65); cc=mix(cc,uHor*.62,smoothstep(.7,1.05,uCloud)*.55*den); }
#else
      vec2 q=p*.085+uTime*uWindDir*.0011; float n=cloudN(q)*.72+cloudN(q*3.1+.2)*.28; float cov=mix(.80,.26,clamp(uCloud,0.,1.)); den=smoothstep(cov,cov+.20,n)*smoothstep(.0,.16,d.y);
      vec2 l=normalize(uSunDir.xz+1e-4)*.016; float n2=cloudN(q+l)*.72+cloudN((q+l)*3.1+.2)*.28; float lit=clamp(.5+(n-n2)*4.6,0.,1.); 
      cc=mix(mix(uZen,uHor,.55)*.86,uSunCol*.235+uHor*.62,lit*(1.-.55*smoothstep(.6,1.05,uCloud))); cc+=uGlow*pow(mu,9.)*.9*(1.-den*.6); cc=mix(cc,uHor*.62,smoothstep(.7,1.05,uCloud)*.55*den);
#endif
      float ci=smoothstep(.52,.95,texture2D(uNoise,vec2(p.x*.05+p.y*.02,p.y*.012)+uTime*.0002).r)*.30*smoothstep(.05,.3,d.y)*(1.-uCloud*.8); c=mix(c,uSunCol*.16+uHor*.8,ci*.6);
      c=mix(c,cc,den*.94);
    }
  } else if(d.y<0.) c=mix(uHor*.5,vec3(.10,.13,.06)*(uSunCol*max(uSunDir.y,0.)*.5+uHor*.6),smoothstep(0.,-.25,d.y)); else { c=mix(c,vec3(dot(c,vec3(.25,.5,.25))),.42); c=mix(c,uHor*.8,smoothstep(.4,1.05,uCloud)*.6); }
  c=mix(c,vec3(.945,.941,.925),uPlan*(1.-uEnv)); gl_FragColor=vec4(uDirect>.5?mix(grade(c),c,uPlan):c,1.);
  #include <colorspace_fragment>
}`;
export function initEnv(renderer, sc, camera) {
  R = renderer; scene = sc; cam = camera;
  sun = new THREE.DirectionalLight(0xffffff, 4); sun.castShadow = Q.tier > 0 || true; const sz = [1024, 2048, 4096, 4096][Q.tier]; sun.shadow.mapSize.set(sz, sz); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.035; sun.shadow.radius = 2.2; const c = sun.shadow.camera; c.near = 1; c.far = 460; scene.add(sun, sun.target);
  hemi = new THREE.HemisphereLight(0xffffff, 0x667744, 1); scene.add(hemi); S.sun = sun; S.hemi = hemi;
  const uni = { ...U, uDirect: { value: S.direct ? 1 : 0 }, uMoon: { value: new THREE.Vector3(0, 1, 0) }, uEnv: { value: 0 } };
  const mk = (u) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, depthWrite: false, depthTest: false, vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position*10.,1.); gl_Position=p.xyww; }', fragmentShader: (Q.tier > 1 ? '#define VOLC\n' : '') + skyF })); m.frustumCulled = false; m.renderOrder = -100; return m; };
  sky = mk(uni); scene.add(sky); S.sky = sky;
  envScene = new THREE.Scene(); envSky = mk({ ...uni, uEnv: { value: 1 }, uDirect: { value: 0 }, uPlan: { value: 0 } }); envScene.add(envSky); pm = new THREE.PMREMGenerator(R); cube = new THREE.CubeCamera(.1, 100, new THREE.WebGLCubeRenderTarget(64, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }));
}
export function sunDir(hour, season, out) {
  const lat = 40.24 * Math.PI / 180, dec = (DECL[season] ?? 8) * Math.PI / 180, H = (hour - 13.05) * 15 * Math.PI / 180; // Turkey keeps UTC+3 all year, solar noon near 13:05
  const el = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H)); let az = Math.acos(clamp((Math.sin(dec) - Math.sin(el) * Math.sin(lat)) / (Math.cos(el) * Math.cos(lat)), -1, 1)); if (H > 0) az = Math.PI * 2 - az;
  out.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); return el * 180 / Math.PI;
}
const ec = [0, 1, 2, 3].map(() => new THREE.Color());
let lastEl = 99, lastC = 9;
export function setSeason(s) { E.season = s; S.onSeason?.forEach(f => f(s)); envAge = 1e9; }
export function updateEnv(dt, focus, alt) {
  if (!E.paused) E.hour = (E.hour + dt * E.speed) % 24;
  const w = WEATHER[E.weather], snow = E.season === 3 && w.rain > 0; const k = 0.35;
  E.cloud = damp(E.cloud, w.cloud, k, dt); E.rain = damp(E.rain, snow ? 0 : w.rain, k, dt); E.snow = damp(E.snow, snow ? 1 : 0, k, dt); E.fog = damp(E.fog, w.fog, k, dt); E.wind = damp(E.wind, w.wind, k, dt);
  E.wet = clamp(E.wet + dt * (E.rain > .2 ? .05 * E.rain : -.012)); E.pool = clamp(E.pool + dt * (E.rain > .2 ? .012 : E.valve ? .02 : -.0004), .12, 1);
  const t = [1, 0, 0, 0], ss = E.season; U.uSpring.value = damp(U.uSpring.value, ss === 0 ? 1 : 0, 1.5, dt); U.uAutumn.value = damp(U.uAutumn.value, ss === 2 ? 1 : 0, 1.5, dt); U.uWinter.value = damp(U.uWinter.value, ss === 3 ? 1 : 0, 1.5, dt);
  { const a = E.age ?? 1, d = a - U.uAge.value; U.uAge.value = Math.abs(d) < .002 ? a : U.uAge.value + Math.sign(d) * Math.min(Math.abs(d), dt * .22); }
  E.lay = clamp((E.lay || 0) + dt * (E.snow > .3 ? .07 : -.006)); U.uSnow.value = E.lay * (ss === 3 ? 1 : 0);
  const el = sunDir(E.hour, E.season, U.uSunDir.value), sd = U.uSunDir.value; E.el = el;
  let i = 0; while (i < KEY.length - 2 && el > KEY[i + 1][0]) i++; const a = KEY[i], b = KEY[i + 1], q = clamp((el - a[0]) / (b[0] - a[0]));
  for (let j = 0; j < 4; j++) ec[j].copy(a[j + 1]).lerp(b[j + 1], q); let I = lerp(a[5], b[5], q), H = lerp(a[6], b[6], q);
  const cl = clamp(E.cloud), grey = ec[1].r * .3 + ec[1].g * .5 + ec[1].b * .2, dull = smooth(.45, 1, cl);
  c1.setRGB(grey * .62, grey * .68, grey * .75); ec[0].lerp(c1, dull * .92); c1.setRGB(grey * .86, grey * .9, grey * .94); ec[1].lerp(c1, dull * .85); ec[2].multiplyScalar(1 - dull * .9); I *= 1 - dull * .9; H *= 1 - dull * .12;
  if (E.weather === 'storm' && Math.random() < dt * .12) { E.flash = 1; S.audio?.thunder(); } E.flash = Math.max(0, E.flash - dt * 3.2); const fl = E.flash * E.flash * 1.6 * (Math.sin(U.uTime.value * 60) > -.4 ? 1 : .3); if (fl > .01) { ec[1].addScalar(fl * .35); H += fl; }
  ec[0].multiplyScalar(1 + .25 * smooth(0, 14, el)); ec[1].multiplyScalar(1 + .32 * smooth(0, 14, el)); U.uZen.value.set(ec[0].r, ec[0].g, ec[0].b); U.uHor.value.set(ec[1].r, ec[1].g, ec[1].b); U.uGlow.value.set(ec[2].r, ec[2].g, ec[2].b); U.uSunCol.value.set(ec[3].r * I, ec[3].g * I, ec[3].b * I).multiplyScalar(1); 
  const night = smooth(1, -7, el); U.uNight.value = night; S.night = night; U.uCloud.value = cl; U.uCS.value = smooth(3, 14, el) * (1 - dull * .6); U.uWet.value = E.wet; U.uRain.value = E.rain; U.uWind.value = E.wind; U.uPool.value = E.pool; U.uFogD.value = (.00042 + .00125 * E.fog + .00035 * smooth(12, -2, el)) * (1 - .55 * smooth(20, 120, alt)); U.uSat.value = 1.07 - dull * .16;
  U.uExpo.value = lerp(1.3, 1.62, night) * (S.expo || 1) * (S.direct ? .88 : 1) * (1 + dull * .12) * (1 + .22 * smooth(14, 3, el) * (1 - night));
  // light direction: moonlight takes over below the horizon
  const ld = v.copy(sd); if (el < -3) { ld.set(-sd.x * .6 + .2, .75, -sd.z * .6 + .1).normalize(); sun.color.setRGB(.55, .66, 1); sun.intensity = 1.0 * smooth(-3, -9, el) * (1 - cl * .7); } else { sun.color.copy(ec[3]); sun.intensity = I * 1.08 * smooth(-1, 2.5, el); }
  sky.material.uniforms.uMoon.value.set(.35, .62, .62).normalize(); 
  hemi.color.copy(ec[0]).lerp(ec[1], .55); hemi.groundColor.setRGB(.16, .18, .09).multiplyScalar(.4 + 1.2 * clamp(el / 30)); hemi.intensity = S.envMap ? H * .40 : H * 1.6;
  // shadow frustum follows the player and widens with altitude, snapped to texels
  const ext = (S.shadowR || [32, 46, 78, 92][Q.tier]) * (1 + clamp(alt / 26, 0, 6)), sc = sun.shadow.camera; if (Math.abs(sc.right - ext) > ext * .08) { sc.left = sc.bottom = -ext; sc.right = sc.top = ext; sc.updateProjectionMatrix(); sun.shadow.normalBias = .02 + ext * .0009; }
  const tx = 2 * sc.right / sun.shadow.mapSize.x; if (ld.y < .09) { ld.y = .09; ld.normalize(); } sun.target.position.copy(focus); sun.position.copy(focus).addScaledVector(ld, 230); sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
  const m = new THREE.Matrix4().lookAt(sun.position, focus, sun.up), inv = m.clone().invert(), f = focus.clone().applyMatrix4(inv); f.x = Math.round(f.x / tx) * tx; f.y = Math.round(f.y / tx) * tx; f.applyMatrix4(m); sun.target.position.copy(f); sun.position.copy(f).addScaledVector(ld, 230);
  // refresh image based light when the sky has changed enough
  envAge += dt; if (E.dirty || Math.abs(el - lastEl) > 5 && envAge > .12 || (Math.abs(el - lastEl) > 2.4 && envAge > (Q.tier > 1 ? 4 : 8)) || Math.abs(cl - lastC) > .12 && envAge > 1.2 || envAge > 1e8) { E.dirty = false; lastEl = el; lastC = cl; envAge = 0; cube.update(R, envScene); envRT = pm.fromCubemap(cube.renderTarget.texture, envRT); scene.environment = S.envMap = envRT.texture; const g = pm._ggxMaterial; if (g && !g.cheap) { g.cheap = 1; g.fragmentShader = g.fragmentShader.replace('GGX_SAMPLES 256u', 'GGX_SAMPLES 32u').replace('uniform float lodBias;', 'uniform float lodBias; const float LB=1.5;').replace(/\+ lodBias\b/g, '+ lodBias + LB'); g.needsUpdate = true; } } // the sky is smooth: 32 blurrier samples per texel instead of 256
  scene.environmentIntensity = U.uEnvI.value = lerp(.43, 1.9, night) * (1 + dull * .25);
}
// ---------- image pipeline: MSAA half-float scene -> ambient occlusion -> bloom -> filmic grade
export class Post {
  constructor(r) {
    this.r = r; this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.q); this.cam = new THREE.Camera(); this.lv = Q.tier > 1 ? 5 : 4;
    const vs = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }'; const M = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: 'varying vec2 vUv;\n' + f, depthTest: false, depthWrite: false });
    this.dn = M({ t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } }, `uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c=min(texture2D(t,vUv+o*px).rgb,vec3(24.)); return c; } void main(){ vec3 c=s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625; if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.1,2.6,l); } gl_FragColor=vec4(c,1.); }`);
    this.up = M({ t: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } }, `uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) c+=texture2D(t,vUv+vec2(i,j)*px).rgb*float((2-abs(i))*(2-abs(j))); gl_FragColor=vec4(c/16.*k,1.); }`); this.up.blending = THREE.AdditiveBlending; this.up.transparent = true;
    this.ao = M({ d: { value: null }, px: { value: new THREE.Vector2() }, P: { value: new THREE.Matrix4() }, iP: { value: new THREE.Matrix4() }, L: { value: new THREE.Vector3() }, Lk: { value: 0 } }, `uniform sampler2D d; uniform vec2 px; uniform mat4 P,iP; uniform vec3 L; uniform float Lk; vec3 vp(vec2 u){ u=(floor(u/px+.25)+.5)*px; float z=texture2D(d,u).r; vec4 p=iP*vec4(vec3(u,z)*2.-1.,1.); return p.xyz/p.w; }
      float occ(vec3 p,vec3 n,float R,float an,float bias){ float rs=min(R*P[1][1]/-p.z*.5,.30),o=0.; for(int i=0;i<8;i++){ float t=(float(i)+.5)/8.; float g=an+float(i)*2.39996; vec2 u=vUv+vec2(cos(g),sin(g))*rs*t*vec2(px.x/px.y,1.); vec3 q=vp(u)-p; float l=length(q); o+=max(dot(q/max(l,1e-4),n)-bias,0.)*smoothstep(R*1.6,R*.3,l); } return o/8.; }
      void main(){ float z=texture2D(d,vUv).r; if(z>.99999){ gl_FragColor=vec4(1.); return; } vec3 p=vp(vUv); vec3 a=vp(vUv+vec2(px.x,0.))-p,b=p-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-p,e=p-vp(vUv-vec2(0.,px.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e)); float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),an=ig*6.2831;
        float o=1.-clamp(occ(p,n,.75,an,.15)*2.1+occ(p,n,3.4,an+1.1,.22)*1.25,0.,1.); // creases, then the larger shapes around them
        float cs=1.; if(Lk>.01&&-p.z<46.){ float len=.12-.016*p.z; vec3 s=p+n*(.012-.0025*p.z); for(int i=0;i<9;i++){ vec3 r=s+L*len*(float(i)+ig)/9.; vec4 k=P*vec4(r,1.); vec2 u=k.xy/k.w*.5+.5; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) break; float dz=vp(u).z-r.z; if(dz>.012-.0012*p.z&&dz<.10-.03*p.z){ cs=float(i)/9.*.5; break; } } cs=mix(cs,1.,smoothstep(24.,46.,-p.z)); } // short shadows the shadow map is too coarse for
        gl_FragColor=vec4(mix(o,1.,smoothstep(90.,190.,-p.z)),cs,0.,1.); }`);
    this.bl = M({ t: { value: null }, d: { value: null }, px: { value: new THREE.Vector2() } }, `uniform sampler2D t,d; uniform vec2 px; void main(){ float z=texture2D(d,vUv).r,q=max(1.-z,1e-6),dm=.1/q,sc=.1/(q*q)/(.035+.022*dm); vec2 s=vec2(0.); float w=0.; for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){ vec2 u=vUv+(vec2(i,j)+.5)*px; float k=exp(-abs(texture2D(d,u).r-z)*sc); s+=texture2D(t,u).rg*k; w+=k; } gl_FragColor=vec4(w>0.?s/w:vec2(1.),0.,1.); }`);
    // reflections of the real scene on water and puddles: surfaces that reflect write 1..2 into alpha
    this.rf = M({ ...U, t: { value: null }, d: { value: null }, px: { value: new THREE.Vector2() }, P: { value: new THREE.Matrix4() }, iP: { value: new THREE.Matrix4() }, iV: { value: new THREE.Matrix4() }, Vm: { value: new THREE.Matrix4() } }, GLSL + `uniform sampler2D t,d; uniform vec2 px; uniform mat4 P,iP,iV,Vm; vec3 vp(vec2 u){ float z=texture2D(d,u).r; vec4 p=iP*vec4(vec3(u,z)*2.-1.,1.); return p.xyz/p.w; }
      void main(){ float m=clamp(texture2D(t,vUv).a-1.,0.,1.); gl_FragColor=vec4(0.); if(m<.04) return; vec3 p=vp(vUv),w=(iV*vec4(p,1.)).xyz; float dc=length(p); vec2 q=w.xz; vec2 a=texture2D(uNoise,q*.11+uTime*uWindDir*.012).rg-.5,b=texture2D(uNoise,q*.27-uTime*uWindDir.yx*.017+.4).gb-.5,c=texture2D(uNoise,q*.9+uTime*.03*uWindDir).br-.5; vec2 k=(a*.6+b*.45+c*.25)*(.10+.18*uWind)*(1.-smoothstep(40.,200.,dc)*.8); vec3 N=normalize(vec3(k.x,1.,k.y)),V=normalize(w-uCam); float fz=.03+.97*pow(1.-max(dot(-V,N),0.),5.); vec3 R=reflect(V,N); R.y=abs(R.y)+.004; vec3 r=mat3(Vm)*R;
        float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),st=.25+dc*.012,tt=st*ig,hit=0.; vec2 hu=vec2(0.); for(int i=0;i<30;i++){ tt+=st; vec3 s=p+r*tt; if(s.z>-.1) break; vec4 g=P*vec4(s,1.); vec2 u=g.xy/g.w*.5+.5; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) break; float sz=vp(u).z; if(sz>s.z&&sz-s.z<st*2.2+.4){ float lo=tt-st,hi=tt; for(int j=0;j<4;j++){ float md=(lo+hi)*.5; vec3 y=p+r*md; vec4 h=P*vec4(y,1.); u=h.xy/h.w*.5+.5; if(vp(u).z>y.z) hi=md; else lo=md; } hu=u; hit=1.; break; } st*=1.17; }
        if(hit>.5){ vec2 e=smoothstep(vec2(0.),vec2(.10),hu)*smoothstep(vec2(1.),vec2(.92),hu); gl_FragColor=vec4(min(texture2D(t,hu).rgb,vec3(8.)),e.x*e.y*min(1.,fz*1.35+.02)*smoothstep(.04,.5,m)); } }`);
    // the eye adapts: average brightness of the picture, followed slowly
    this.lu = M({ t: { value: null }, k: { value: 1 } }, `uniform sampler2D t; uniform float k; void main(){ float s=0.,w=0.; for(int i=0;i<10;i++)for(int j=0;j<8;j++){ vec2 u=(vec2(i,j)+.5)/vec2(10.,8.); float q=exp(-dot(u-vec2(.5,.45),u-vec2(.5,.45))*5.); float v=dot(min(texture2D(t,u).rgb,vec3(6.)),vec3(.25,.65,.1)); if(!(v>.002&&v<7.)) v=v>1.?6.:.002; s+=log2(v)*q; w+=q; } s/=w; if(!(s>-12.&&s<4.)) s=-2.05; gl_FragColor=vec4(s,0.,0.,k); }`); this.lu.transparent = true;
    this.l1 = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.lk = 1;
    this.fin = M({ ...U, t: { value: null }, b: { value: null }, ao: { value: null }, rf: { value: null }, lu: { value: null }, useAO: { value: 0 }, asp: { value: 1 }, vig: { value: .40 }, sv: { value: new THREE.Vector3() }, dip: { value: 0 }, uw: { value: 0 }, px: { value: new THREE.Vector2() } }, GLSL + `uniform sampler2D t,b,ao,rf,lu; uniform float useAO,asp,vig,dip,uw; uniform vec2 px; uniform vec3 sv; void main(){ vec2 u=vUv; vec4 s=texture2D(t,u); vec3 c=s.rgb; vec3 n=(texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb)*.25; c=max(c+clamp(c-n,-.25,.25)*.24*(1.-uPlan),0.);
      if(useAO>.5){ vec4 r=texture2D(rf,u); c=mix(c,r.rgb,r.a*(1.-uPlan)); vec2 a=texture2D(ao,u).rg; float lit=smoothstep(.10,.55,dot(c,vec3(.3,.6,.1))*uExpo); a.x=mix(a.x,1.,lit*.38); float cs=mix(1.,a.y,lit*.52); vec3 o=mix(vec3(.10,.115,.15),vec3(1.),a.x); o=max(o,a.x*(1.+(1.-a.x)*.35*c/(max(max(c.r,c.g),c.b)+.01)))*mix(vec3(.62,.72,.88),vec3(1.),cs)*mix(.72,1.,cs); c*=mix(o,vec3(1.),uPlan); }
      float ev=clamp(exp2((-2.05-texture2D(lu,vec2(.5)).r)*.36),.78,1.5); c*=mix(mix(ev,1.,uNight*.75),1.,uPlan);
      c+=texture2D(b,u).rgb*(.060+.075*uNight)*(1.-uPlan); if(sv.z>.01){ vec2 st=(sv.xy-vUv)*.075; vec2 su=vUv+st*hash1(vUv*517.); vec3 sh=vec3(0.); for(int i=0;i<10;i++){ sh+=texture2D(b,su).rgb*(1.-float(i)*.08); su+=st; } c+=min(sh,vec3(12.))*vec3(1.,.86,.62)*.011*sv.z; }
      vec2 q=(vUv-.5)*vec2(min(asp,1.4),1.); float vg=1.-vig*dot(q,q)*1.5*(1.-uPlan); vec3 g=grade(c*vg); 
      { vec3 k=sqrt(max(g,0.)); k=mix(k,k*k*(3.-2.*k),.30); float L=dot(k,vec3(.3,.6,.1)); k+=vec3(-.012,.001,.014)*(1.-smoothstep(.05,.45,L)); k*=mix(vec3(.99,1.,1.012),vec3(1.03,1.0,.945),smoothstep(.30,.85,L)); k=max(k,0.)*.99+vec3(.004,.005,.007); g=k*k; } // film print: cool shadows, warm highlights
      g=mix(g,c,uPlan); g+=(hash1(vUv*913.+fract(uTime))-.5)*.030*sqrt(max(g,vec3(.0004)))*(1.-uPlan)*.55; g*=1.-dip; gl_FragColor=vec4(g,1.);
      #include <colorspace_fragment>
      }`);
    this.size(1, 1);
  }
  size(w, h) {
    this.w = w; this.h = h;[this.rt, this.a1, this.a2, this.r1, ...(this.ch || [])].forEach(t => t?.dispose()); const o = { type: THREE.HalfFloatType, depthBuffer: false };
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: Q.tier > 1 && !S.lowAA ? 4 : 2 }); this.useAO = Q.tier > 1 && !S.noAO; if (this.useAO) { this.rt.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); const x = Math.max(1, w >> 1), y = Math.max(1, h >> 1); this.a1 = new THREE.WebGLRenderTarget(x, y, { depthBuffer: false }); this.a2 = new THREE.WebGLRenderTarget(x, y, { depthBuffer: false }); this.r1 = new THREE.WebGLRenderTarget(x, y, o); }
    this.ch = []; let x = w, y = h; for (let i = 0; i < this.lv; i++) { x = Math.max(1, x >> 1); y = Math.max(1, y >> 1); this.ch.push(new THREE.WebGLRenderTarget(x, y, o)); }
  }
  pass(m, rt, clear = true) { this.q.material = m; this.r.setRenderTarget(rt); this.r.autoClear = clear; this.r.render(this.sc, this.cam); }
  render(scene, cam, target = null) {
    const r = this.r; r.setRenderTarget(this.rt); r.autoClear = true; r.render(scene, cam); const sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    if (this.useAO && U.uPlan.value < .9) { this.ao.uniforms.d.value = this.rt.depthTexture; this.ao.uniforms.px.value.set(1 / this.w, 1 / this.h); this.ao.uniforms.P.value.copy(cam.projectionMatrix); this.ao.uniforms.iP.value.copy(cam.projectionMatrixInverse); { const L = this.ao.uniforms.L.value.copy(S.sun.position).sub(S.sun.target.position).normalize().transformDirection(cam.matrixWorldInverse); this.ao.uniforms.Lk.value = U.uSunDir.value.y > .02 ? 1 - U.uCloud.value * .7 : 0; } this.pass(this.ao, this.a1); this.bl.uniforms.t.value = this.a1.texture; this.bl.uniforms.d.value = this.rt.depthTexture; this.bl.uniforms.px.value.set(2 / this.w, 2 / this.h); this.pass(this.bl, this.a2);
      { const u = this.rf.uniforms; u.t.value = this.rt.texture; u.d.value = this.rt.depthTexture; u.P.value.copy(cam.projectionMatrix); u.iP.value.copy(cam.projectionMatrixInverse); u.iV.value.copy(cam.matrixWorld); u.Vm.value.copy(cam.matrixWorldInverse); this.pass(this.rf, this.r1); } }
    { const n = performance.now(), dt = Math.min(.1, (n - (this.lt || 0)) / 1000); this.lt = n; this.lu.uniforms.t.value = this.rt.texture; this.lu.uniforms.k.value = this.lk > .5 || S.cutLight ? 1 : 1 - Math.exp(-dt * 1.7); this.lk = S.cutLight = 0; this.pass(this.lu, this.l1, false); }
    let src = this.rt; this.ch.forEach((c, i) => { const u = this.dn.uniforms; u.t.value = src.texture; u.px.value.set(1 / src.width, 1 / src.height); u.first.value = i === 0 ? 1 : 0; this.pass(this.dn, c); src = c; });
    for (let i = this.ch.length - 1; i > 0; i--) { const u = this.up.uniforms; u.t.value = this.ch[i].texture; u.px.value.set(1 / this.ch[i].width, 1 / this.ch[i].height); u.k.value = .9; this.pass(this.up, this.ch[i - 1], false); }
    const f = this.fin.uniforms; f.t.value = this.rt.texture; f.b.value = this.ch[0].texture; f.ao.value = this.a2?.texture || null; f.rf.value = this.r1?.texture || null; f.lu.value = this.l1.texture; f.useAO.value = this.useAO ? 1 : 0; f.asp.value = this.w / this.h; { const p = this.sp ||= new THREE.Vector3(), d = U.uSunDir.value; p.copy(d).multiplyScalar(1000).add(cam.position).project(cam); cam.getWorldDirection(this.sd ||= new THREE.Vector3()); const a = this.sd.dot(d); f.sv.value.set(p.x * .5 + .5, p.y * .5 + .5, Q.tier > 1 && a > .2 && d.y > -.02 && U.uPlan.value < .1 ? smooth(.2, .75, a) * (1 - U.uCloud.value * .6) : 0); } f.px.value.set(1 / this.w, 1 / this.h); this.pass(this.fin, target); r.autoClear = true; r.shadowMap.autoUpdate = sh; r.setRenderTarget(null);
  }
}
