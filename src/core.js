// Shared state, uniforms and shader library. Every material in the park goes through patch().
import * as THREE from 'three';
export { THREE };
export const Q = { tier: 2 };           // 0 low (older phones) · 1 medium (phones) · 2 high (desktop) · 3 ultra
export const S = {};                    // global game state, filled by the modules
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const angd = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const rand = rng(77);

const v3 = (x = 0, y = 0, z = 0) => ({ value: new THREE.Vector3(x, y, z) });
export const U = {
  uTime: { value: 0 }, uPlan: { value: 0 }, uNight: { value: 0 }, uWet: { value: 0 }, uRain: { value: 0 }, uSnow: { value: 0 },
  uWind: { value: 0.4 }, uWindDir: { value: new THREE.Vector2(0.8, 0.6) }, uPool: { value: 0.8 }, uFogD: { value: 0.0011 }, uExpo: { value: 1 },
  uSunDir: v3(0.4, 0.6, 0.4), uSunCol: v3(1, 1, 1), uZen: v3(0.2, 0.4, 0.8), uHor: v3(0.7, 0.8, 0.9), uGlow: v3(1, 0.7, 0.4), uCloud: { value: 0.35 },
  uCam: v3(), uSpring: { value: 0 }, uAutumn: { value: 0 }, uWinter: { value: 0 }, uLens: { value: 0 }, uFoot: { value: new THREE.Vector4() },
  uMapN: { value: null }, uMapL: { value: null }, uMapW: { value: new THREE.Vector4() }, uHgt: { value: null }, uNoise: { value: null }, uCS: { value: 1 }, uSat: { value: 1.0 }, uEnvI: { value: .62 }, uAge: { value: 1 },
};
export const GLSL = /* glsl */`
uniform float uTime,uPlan,uNight,uWet,uRain,uSnow,uWind,uPool,uFogD,uExpo,uCloud,uSpring,uAutumn,uWinter,uLens,uCS,uSat,uEnvI,uAge;
uniform vec2 uWindDir; uniform vec3 uSunDir,uSunCol,uZen,uHor,uGlow,uCam; uniform vec4 uMapW,uFoot;
uniform sampler2D uMapN,uMapL,uHgt,uNoise;
${typeof location !== 'undefined' && /cold=(\d+)/.test(location.search) ? 'const float cold_=' + RegExp.$1 + '.;' : 'const float cold_=0.;'}
vec2 mapUV(vec2 xz){ return (vec2(xz.x,-xz.y)-uMapW.xy)*uMapW.zw; }
float hash1(vec2 p){ p=fract(p*vec2(123.34+cold_*.0001,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec3 skyCol(vec3 d){
  float h=clamp(d.y+cold_*1e-9,0.,1.); float mu=max(dot(d,uSunDir),0.);
  vec3 c=mix(uHor,uZen,1.-pow(1.-h,3.2));
  c+=uGlow*(pow(mu,5.)*.32+pow(mu,48.)*.55)*(1.-.75*uCloud)*pow(1.-h,1.6);
  if(d.y<0.) c=mix(c,uHor*vec3(.62,.66,.6),smoothstep(0.,-.35,d.y));
  return c; }
float cloudN(vec2 p){ return texture2D(uNoise,p).r*.6+texture2D(uNoise,p*2.7+.31).g*.28+texture2D(uNoise,p*7.3).b*.12; }
float cloudShadow(vec3 w){ vec2 p=(w.xz+uSunDir.xz/max(uSunDir.y,.2)*420.)*.00042+uTime*uWindDir*.0009; float n=cloudN(p); float cv=mix(.80,.26,clamp(uCloud,0.,1.)); return 1.-uCS*smoothstep(cv-.02,cv+.13,n)*.66; }
vec3 ambEnv(vec3 n){ vec3 s=mix(uHor,uZen,.42); s=mix(s,vec3(dot(s,vec3(.25,.5,.25))),.42); s=mix(s,uHor*.8,smoothstep(.4,1.05,uCloud)*.6); vec3 g=vec3(.10,.13,.06)*(uSunCol*max(uSunDir.y,0.)*.5+uHor*.6); float k=n.y*.5+.5; return mix(mix(g,uHor*.55,.35),s,smoothstep(0.,1.,k))*uEnvI; }
vec3 aerial(vec3 col,vec3 w){ vec3 r=w-uCam; float d=length(r); vec3 dir=r/max(d,.001); float hh=exp(-max(w.y,0.)*.004); float f=1.-exp(-pow(d*uFogD,1.25)*hh); vec3 s=skyCol(normalize(vec3(dir.x,max(dir.y,.02)+.03,dir.z))); s*=mix(vec3(1.),vec3(.74,.84,.95),smoothstep(300.,3200.,d)*(1.-uNight)); return mix(col,s,clamp(f,0.,1.)*mix(1.,.80,smoothstep(500.,4000.,d)*(1.-clamp(uCloud,0.,1.)))*(1.-uPlan)); }
vec3 grade(vec3 c){ // AgX film response (the curve Blender uses): highlights lose colour instead of clipping, then a small print look
  const mat3 T=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956),B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
  const mat3 I=mat3(.856627153,.137318973,.111898213,.095121241,.761241991,.076799419,.048251606,.101439036,.811302368),O=mat3(1.127100582,-.141329763,-.141329763,-.110606643,1.157823702,-.110606643,-.016493939,-.016493939,1.251936407);
  c=I*(T*(c*uExpo*1.12)); c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232;
  c=pow(max(c,0.),vec3(1.38)); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.26*uSat); c=clamp(B*pow(max(O*c,0.),vec3(2.2)),0.,1.);
  l=dot(c,vec3(.2126,.7152,.0722)); float gr=smoothstep(.0,.16,c.g-max(c.r,c.b)); c=mix(c,l*vec3(1.05,1.04,.72),gr*.26*(1.-uPlan)); return c; }
`;
export const WPOS_V = 'varying vec3 vWPos;';
// patch(material, {vHead,vBegin,vNormal,vPos, fHead,fColor,fNormal,fRough,fEmis,fPlan, key})
export function patch(m, o = {}) {
  m.fog = false; m.toneMapped = false;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, o.uniforms || {});
    let v = sh.vertexShader, f = sh.fragmentShader;
    v = v.replace('#include <common>', '#include <common>\n' + GLSL + WPOS_V + (o.vHead || ''));
    if (o.vNormal) v = v.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + o.vNormal);
    v = v.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vBegin || ''));
    v = v.replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        wp_=instanceMatrix*wp_;
      #endif
      vWPos=(modelMatrix*wp_).xyz; }` + (o.vPost || ''));
    f = f.replace('#include <common>', '#include <common>\n' + GLSL + WPOS_V + (o.fHead || ''));
    f = f.replace('#include <color_fragment>', '#include <color_fragment>\n' + (o.fColor || ''));
    if (o.fNormal) f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + o.fNormal);
    if (o.fRough) f = f.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + o.fRough);
    if (o.fMetal) f = f.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + o.fMetal);
    f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (o.fEmis || ''));
    f = f.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=cloudShadow(vWPos)*' + (o.sunMul || '1.') + ';'));
    if (m.isMeshLambertMaterial) f = f.replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse+=diffuseColor.rgb*ambEnv(inverseTransformDirection(normal,viewMatrix));\n#include <aomap_fragment>');
    if (o.fAO) f = f.replace('#include <aomap_fragment>', 'float ao_=' + o.fAO + '; reflectedLight.indirectDiffuse*=ao_; reflectedLight.indirectSpecular*=ao_;');
    f = f.replace('#include <opaque_fragment>', `#include <opaque_fragment>
      ${o.fEnd || ''}
      gl_FragColor.rgb=aerial(gl_FragColor.rgb,vWPos);
      ${o.fPlan || ''}`);
    f = f.replace('#include <tonemapping_fragment>', S.direct ? 'gl_FragColor.rgb=mix(grade(gl_FragColor.rgb),gl_FragColor.rgb,uPlan);' : 'gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(60.));');
    if (o.post) [v, f] = o.post(v, f);
    sh.vertexShader = v; sh.fragmentShader = f; m.userData.shader = sh;
  };
  const key = (o.key || Math.random().toString(36)) + (S.direct ? 'd' : 'p'); m.customProgramCacheKey = () => key; return m;
}
// depth material sharing the same vertex animation, for shadows
export function depthOf(o, extra = {}) {
  const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide, ...extra });
  d.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, o.uniforms || {});
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + GLSL + WPOS_V + (o.vHead || '')).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vNormalD || '') + (o.vBegin || ''));
    if (o.dHead) sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + GLSL + WPOS_V + o.dHead);
    if (o.dFrag) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', o.dFrag);
  };
  const k = 'depth' + (o.key || Math.random()); d.customProgramCacheKey = () => k; return d;
}
export function noiseTexture() {
  const N = 256, d = new Uint8Array(N * N * 4), r = rng(5);
  for (let ch = 0; ch < 4; ch++) {
    const acc = new Float32Array(N * N); let amp = 1;
    for (let o = 4; o <= 128; o *= 2) {
      const g = new Float32Array(o * o).map(() => r());
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const fx = x / N * o, fy = y / N * o, ix = fx | 0, iy = fy | 0; let u = fx - ix, v = fy - iy; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
        const a = g[iy % o * o + ix % o], b = g[iy % o * o + (ix + 1) % o], c = g[(iy + 1) % o * o + ix % o], e = g[(iy + 1) % o * o + (ix + 1) % o];
        acc[y * N + x] += amp * (a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v);
      }
      amp *= 0.52;
    }
    let mn = 1e9, mx = -1e9; for (const q of acc) { if (q < mn) mn = q; if (q > mx) mx = q; }
    for (let i = 0; i < N * N; i++) d[i * 4 + ch] = (acc[i] - mn) / (mx - mn) * 255;
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
