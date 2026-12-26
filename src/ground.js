// Ground, water and distant land. Every surface polygon comes from the drawing; the shader gives it its material.
import { THREE, U, Q, S, patch, depthOf, lerp, clamp, rng } from './core.js';
import { D, hAt } from './data.js';
export const G = {};
const lin = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
// real-world colour per material and season (spring, summer, autumn, winter)
const COL = [
  ['#b3b0a4'], ['#80953f', '#8a9646', '#7c8a45', '#7a8252'], ['#86944c', '#9d9852', '#94884c', '#8c8258'], ['#87865f', '#8d7c78', '#87755c', '#82775c'], ['#a39a5c', '#b8a565', '#a98f55', '#97885e'], ['#90a04c', '#a5a154', '#a08c4a', '#8f8656'], ['#5c7d38', '#66803a', '#73753a', '#6e7148'], ['#6f8b44', '#7d8f45', '#94834a', '#97895c'],
  ['#d3c4a4'], ['#cdb393'], ['#cfcabc'], ['#a67d57'], ['#9a9b95'], ['#636564'], ['#757674'], ['#a8463f'], ['#4d7fa6'], ['#eeece2'], ['#5a6a58'], ['#5a6a5a'], ['#dcc79c'], ['#7f8a4a', '#928b4c', '#957c45', '#83794f'], ['#d8b85a'], ['#b9b7ad'], ['#7f9257', '#90945a', '#90855a', '#847f60'], ['#ffffff']];
const cols = [0, 1, 2, 3].map(s => COL.map(c => lin(c[s] || c[0]))); const uCol = { value: COL.map((c, i) => new THREE.Vector3(...cols[0][i])) }; G.uCol = uCol;
//          layer,scale(m per tile),rough,normalStrength
const PAR = [[7, 3, .95, .6], [0, 2.1, .95, 1], [1, 2.6, .97, 1], [1, 2.6, .97, 1], [1, 2.6, .97, 1], [1, 2.6, .97, 1], [1, 2.6, .97, 1], [1, 2.2, .97, 1], [2, 1.7, .95, .8], [3, 2.0, .86, .8], [4, 2.6, .74, .6], [5, 2.4, .72, .9], [6, 8, .9, .8], [7, 2, .93, .8], [7, 2.6, .92, .7], [7, 1.6, .88, .45], [7, 1.6, .88, .45], [7, 2, .7, .3], [2, 2, .9, .8], [2, 3, .9, .8], [8, 2.4, .97, .8], [9, 2.4, .97, 1], [4, .8, .8, .8], [11, 3, .85, .6], [1, 2.4, .97, 1], [7, 1.2, .82, .35]];
export function texArray(img) {
  const N = 512, L = img.height / N, c = document.createElement('canvas'); c.width = N; c.height = N; const g = c.getContext('2d', { willReadFrequently: true }), d = new Uint8Array(N * N * 4 * L);
  for (let i = 0; i < L; i++) { g.drawImage(img, 0, -i * N); d.set(g.getImageData(0, 0, N, N).data, i * N * N * 4); }
  const t = new THREE.DataArrayTexture(d, N, N, L); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = [2, 3, 5, 16][Q.tier]; t.needsUpdate = true; return t;
}
export const TEX = { uTA: { value: null }, uTN: { value: null } };
export const TEXHEAD = 'precision highp sampler2DArray; uniform sampler2DArray uTA,uTN;';
// average (linear) colour of each layer, used to normalise the texture to a neutral multiplier
const MEAN = [[.112, .146, .036], [.140, .128, .045], [.375, .33, .235], [.60, .435, .28], [.68, .65, .56], [.29, .14, .058], [.38, .385, .355], [.15, .157, .148], [.77, .605, .356], [.147, .108, .038], [.37, .186, .082], [.79, .77, .71]];
// several tiles as one geometry, so that they cost one draw
export function join(l, at) { const g = new THREE.BufferGeometry(), n = l.reduce((a, q) => a + q.position.length / 3, 0); for (const [k, s] of Object.entries(at)) { const a = new l[0][k].constructor(n * s); let o = 0; for (const q of l) { a.set(q[k], o); o += q[k].length; } g.setAttribute(k, new THREE.BufferAttribute(a, s)); } const I = new (n > 65535 ? Uint32Array : Uint16Array)(l.reduce((a, q) => a + q.index.length, 0)); let o = 0, b = 0; for (const q of l) { for (let k = 0; k < q.index.length; k++) I[o++] = q.index[k] + b; b += q.position.length / 3; } g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); return g; }
export function initGround(scene) {
  TEX.uTA.value = texArray(D.ta); TEX.uTN.value = texArray(D.tn);
  const dv = new DataView(D.ground); const n = dv.getUint32(0, true); let o = 12; const T = 64; const u8 = new Uint8Array(D.ground);
  // written by tools/07_compact.py: low bytes then high bytes; dl also undoes the zigzag differences
  const pl = (k) => { const a = new (k > 65535 * 3 ? Uint32Array : Uint16Array)(k); for (let q = 0; q < k; q++) a[q] = u8[o + q] | u8[o + k + q] << 8; o += k * 2; return a; };
  const dl = (k) => { const a = new Uint16Array(k); let p = 0; for (let q = 0; q < k; q++) { const v = u8[o + q] | u8[o + k + q] << 8; a[q] = p = p + (v >> 1 ^ -(v & 1)) & 65535; } o += k * 2; return a; };
  const uni = { ...TEX, uCol, uPar: { value: PAR.map(p => new THREE.Vector4(...p)) }, uMean: { value: MEAN.map(m => new THREE.Vector3(...m)) } };
  const mat = patch(new THREE.MeshStandardMaterial({ side: THREE.FrontSide }), {
    key: 'ground', uniforms: uni,
    vHead: 'attribute vec4 aM; attribute float aA; flat varying float vM; varying vec3 vPlan; flat varying float vA;', vBegin: 'vM=aM.x; vPlan=pow(aM.yzw/255.,vec3(2.2)); vA=aA/57.29578;', vNormal: 'objectNormal=vec3(0.,1.,0.);',
    fHead: TEXHEAD + `flat varying float vM; varying vec3 vPlan; flat varying float vA; uniform vec3 uCol[26]; uniform vec4 uPar[26]; uniform vec3 uMean[12]; float steep; vec3 gN; float gR,gAO,gLamp; float gPud;
    // relief of the paving seen at an angle: the joints really go down
    vec2 pom(vec2 uv,float L,vec2 du,vec2 gx,vec2 gy){ float st=1./7.,h=1.; du*=st; float ph=textureGrad(uTN,vec3(uv,L),gx,gy).z,pr=ph; for(int i=0;i<7;i++){ if(ph>=h) break; h-=st; uv-=du; pr=ph; ph=textureGrad(uTN,vec3(uv,L),gx,gy).z; } float a=ph-h,b=h+st-pr; return uv+du*clamp(a/(a+b+1e-4),0.,1.); }
    vec3 gnd(int m,vec2 w){ vec4 p=uPar[m]; float a=m==11||m==9||m==10?vA:0.; float ca=cos(a),sa=sin(a); vec2 q=vec2(w.x,-w.y); q=mat2(ca,-sa,sa,ca)*q; vec2 uv=q/p.y; int L=int(p.x); vec2 gx=dFdx(uv),gy=dFdy(uv); float dn=distance(vWPos,uCam),shj=1.; bool pav=m>=8&&m<=11||m==22;
      ${Q.tier > 1 ? `if(pav&&dn<13.){ float dp=(m==9?.012:m==8?.016:m==11?.014:.009)*(1.-smoothstep(8.,13.,dn)); vec3 V=normalize(uCam-vWPos); vec2 vd=mat2(ca,-sa,sa,ca)*vec2(V.x,-V.z)/max(V.y,.22)/p.y; uv=pom(uv,p.x,vd*dp,gx,gy); float h0=textureGrad(uTN,vec3(uv,p.x),gx,gy).z; vec2 sd=mat2(ca,-sa,sa,ca)*vec2(uSunDir.x,-uSunDir.z)/max(uSunDir.y,.22)/p.y; float h1=textureGrad(uTN,vec3(uv+sd*dp*(1.-h0)*.7,p.x),gx,gy).z; shj=1.-.42*smoothstep(.10,.45,h1-h0)*step(.02,uSunDir.y); }` : ''}
      vec3 t=textureGrad(uTA,vec3(uv,p.x),gx,gy).rgb; t*=t; vec3 nn=textureGrad(uTN,vec3(uv,p.x),gx,gy).rgb; float hh=nn.z;
      vec3 c=uCol[m]*mix(vec3(1.),t/uMean[L],m==0||m==14?.30:m==12||m==13||m==15||m==16?.45:m==25?.22:.92); if(m==25) c*=vPlan*.72; else if(m==10) c*=mix(vec3(1.),clamp(vPlan/vec3(.80,.72,.60),.55,1.2),.8);
      if(pav) c*=shj*mix(1.,.58+.46*smoothstep(.10,.72,hh),1.-smoothstep(20.,60.,dn)); ${Q.tier ? "if((m>=12&&m<=16||m==8)&&dn<22.){ vec3 t3=texture(uTA,vec3(uv*3.7+.21,p.x)).rgb; c*=mix(vec3(1.),t3*t3/uMean[L],.42*(1.-smoothstep(5.,22.,dn))); }" : ''}
      vec4 nz=texture2D(uNoise,w*.0047); vec4 n2=texture2D(uNoise,w*.031);
      bool veg=(m>=1&&m<=7)||m==21||m==24;
      if(veg){ ${Q.tier ? 'vec3 t2=texture(uTA,vec3(uv*.19+.37,p.x)).rgb; c*=mix(vec3(1.),t2*t2/uMean[L],.35);' : ''} float dr=smoothstep(.35,.8,nz.r*.65+n2.g*.35); c*=mix(vec3(.66,.75,.72),vec3(1.05,.96,.90),dr); if(m==1) c*=.94+.12*step(.5,fract(w.x*.0625+w.y*.004))*(1.-smoothstep(200.,600.,distance(w,uCam.xz))); }
      else { c*=.88+.24*nz.g; c*=.93+.14*n2.r; if(m==12){ float st=smoothstep(.45,.9,texture2D(uNoise,vec2(w.x*.006,w.y*.05)).r); c*=1.-.16*st; float tuft=smoothstep(.68,.86,n2.b*.6+nz.b*.5); c=mix(c,vec3(.10,.13,.045),tuft*.30); } if(m==15) c=mix(c,vec3(.36,.10,.085),.25); }
      gN=vec3((nn.xy*2.-1.)*p.w,1.); gN.xy=mat2(ca,sa,-sa,ca)*gN.xy; gR=p.z*(m>=8&&m!=21&&m!=24?.80+.34*n2.g:1.); 
      float hd=(m>=8&&m<=17)||m==22||m==23||m==25?1.:0.; gPud=0.; if(uWet>.01){ float pd=smoothstep(.56,.66,texture2D(uNoise,w*.045).g*.6+texture2D(uNoise,w*.011).b*.5-hh*.05); gPud=hd*pd*smoothstep(.25,.9,uWet)*(m==8||m==11?.35:1.); c*=mix(1.,hd>.5?.58:.78,uWet); gR=mix(gR,hd>.5?.42:.85,uWet); gR=mix(gR,.03,gPud); gN.xy*=1.-gPud; c*=1.-.35*gPud; if(uRain>.05&&gPud>.1){ vec2 g=w*5.; vec2 id=floor(g); float r=hash1(id); float ph=fract(uTime*1.5+r); vec2 f=fract(g)-.5; float dd=length(f); gN.xy+=normalize(f+.001)*sin((dd-ph*.5)*50.)*smoothstep(.08,.0,abs(dd-ph*.5))*(1.-ph)*.5*gPud; } }
      if(uSnow>.01){ float sn=smoothstep(.75,.25,texture2D(uNoise,w*.06).r*.6+hh*.25+(1.-uSnow)*.7)*(hd>.5?.55:1.); c=mix(c,vec3(.86,.90,.96),sn*uSnow); gR=mix(gR,.7,sn); }
      return c; }`,
    fColor: `int mi=int(vM+.5); vec2 wxz=vWPos.xz; vec3 gg=normalize(cross(dFdx(vWPos),dFdy(vWPos))); steep=smoothstep(.75,.45,abs(gg.y)); if(steep>.02&&distance(vWPos,uCam)<160.){ vec2 sw=abs(gg.x)>abs(gg.z)?vec2(vWPos.z,vWPos.y):vec2(vWPos.x,vWPos.y); vec2 cu=sw/vec2(1.2,.34); cu.x+=.5*mod(floor(cu.y),2.); vec2 cf=fract(cu); float jt=smoothstep(.0,.035,cf.x)*smoothstep(1.,.965,cf.x)*smoothstep(0.,.09,cf.y)*smoothstep(1.,.91,cf.y); vec3 st=vec3(.42,.39,.33)*(.78+.44*hash1(floor(cu)))*(.8+.4*texture2D(uNoise,sw*.35).r)*mix(.45,1.,jt); float wl=smoothstep(.22,-.35,vWPos.y-texture2D(uHgt,mapUV(wxz)).r+.42-.46*uPool); st=mix(st,st*vec3(.40,.46,.30),wl*.8); diffuseColor.rgb=mix(gnd(mi,sw),st,steep); gN.xy*=1.-.65*steep; } else diffuseColor.rgb=gnd(mi,wxz); vec4 lm=texture2D(uMapL,mapUV(wxz)); float dc=distance(vWPos,uCam); float far=smoothstep(30.,70.,dc); gAO=1.-lm.r*mix(.34,.62,far)-lm.g*.42; gLamp=lm.b;
      if(dc<4.) diffuseColor.rgb*=1.; `,
    fNormal: 'vec3 wn=inverseTransformDirection(normal,viewMatrix); float nf=1.-smoothstep(30.,110.,distance(vWPos,uCam)); if(wn.y>.5){ normal=normalize((viewMatrix*vec4(normalize(wn+vec3(gN.x,0.,-gN.y)*nf*vec3(1.,1.,1.)),0.)).xyz); }',
    fRough: 'roughnessFactor=mix(gR,.85,steep);', fAO: 'clamp(gAO,.2,1.)', sunMul: 'mix(1.,1.-texture2D(uMapL,mapUV(vWPos.xz)).r*.72,smoothstep(38.,66.,distance(vWPos.xz,uCam.xz)))',
    fEmis: 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.28)*gLamp*gLamp*uNight*2.6;', fEnd: S.direct ? '' : 'gl_FragColor.a=1.+gPud*.9*(1.-uPlan);', fPlan: 'gl_FragColor.rgb=mix(gl_FragColor.rgb,vPlan,uPlan);',
  });
  G.mat = mat; const grp = new THREE.Group(); const wv = [], wi = [], wn = [], bl = new Map(); let wc = 0;
  for (let t = 0; t < n; t++) {
    const i = dv.getInt32(o, true), j = dv.getInt32(o + 4, true), nvx = dv.getUint32(o + 8, true), nt = dv.getUint32(o + 12, true), nw = dv.getUint32(o + 16, true), nwi = dv.getUint32(o + 20, true); o += 24;
    const x = dl(nvx), y = dl(nvx), z = dl(nvx), P = new Float32Array(nvx * 3), A = new Uint8Array(nvx * 4), An = new Uint8Array(nvx); const ox = D.X0 + i * T, oy = D.Y0 + j * T;
    for (let k = 0; k < nvx; k++) { P[k * 3] = ox + x[k] / 500; P[k * 3 + 1] = z[k] / 500 - 8; P[k * 3 + 2] = -(oy + y[k] / 500); }
    for (let c = 0; c < 4; c++) { let p = 0; for (let k = 0; k < nvx; k++) A[k * 4 + c] = p = p + u8[o++] & 255; } for (let k = 0, p = 0; k < nvx; k++) An[k] = p = p + u8[o++] & 255;
    const I = pl(nt * 3); for (let k = 0, h = 0; k < I.length; k++) { const c = I[k]; I[k] = h - c; if (!c) h++; } // 0 = a new vertex, else how far back
    const N = new Float32Array(nvx * 3); // flat up normals, tilted by terrain
    for (let k = 0; k < nvx; k++) { const px = P[k * 3], pz = P[k * 3 + 2]; const dx = hAt(px + .8, pz) - hAt(px - .8, pz), dz = hAt(px, pz + .8) - hAt(px, pz - .8), l = Math.hypot(dx / 1.6, 1, dz / 1.6); N[k * 3] = -dx / 1.6 / l; N[k * 3 + 1] = 1 / l; N[k * 3 + 2] = -dz / 1.6 / l; }
    const bk = Math.floor(i / 3) * 4096 + Math.floor(j / 3); (bl.get(bk) || bl.set(bk, []).get(bk)).push({ position: P, aM: A, aA: An, normal: N, index: I });
    const wx = dl(nw), wy = dl(nw), wk = pl(nw), wI = dl(nwi); for (let k = 0; k < nw; k++) { const X = ox + wx[k] / 1000, Z = -(oy + wy[k] / 1000); wv.push(X, hAt(X, Z), Z); wn.push(wk[k] === 19 ? 1 : 0); } for (const q of wI) wi.push(q + wc); wc += nw;
  }
  for (const l of bl.values()) { const m = new THREE.Mesh(join(l, { position: 3, aM: 4, aA: 1, normal: 3 }), mat); m.receiveShadow = true; m.matrixAutoUpdate = false; m.renderOrder = 1; grp.add(m); } // after everything that stands on it: hidden ground is never shaded
  scene.add(grp); G.group = grp; D.ground = null;
  // ---- water
  for (const [k, x, y, a, b, r] of D.world.tanks) if (k === 'basin') { const h = hAt(x, -y) + 2.35, c = Math.cos(r), s = Math.sin(r); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = u * (a / 2 - .3), q = v * (b / 2 - .3); wv.push(x + p * c - q * s, h, -(y + p * s + q * c)); wn.push(1); } wi.push(wc, wc + 1, wc + 2, wc, wc + 2, wc + 3); wc += 4; } // treatment basins stand full, 1 m deep
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wv, 3)); wg.setAttribute('aK', new THREE.Float32BufferAttribute(wn, 1)); wg.setIndex(wi); wg.computeBoundingSphere();
  G.water = waterMat(); const w = new THREE.Mesh(wg, G.water); w.renderOrder = 2; w.receiveShadow = true; scene.add(w); G.waterMesh = w;
  // ---- markings (road dashes, parking lines)
  const dp = [], di = []; let c = 0; for (const [x0, y0, x1, y1] of D.world.dashes) { const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * .06, ny = (x1 - x0) / L * .06; for (const [x, y] of [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]) dp.push(x, hAt(x, -y) + .012, -y); di.push(c, c + 2, c + 1, c, c + 3, c + 2); c += 4; }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3)); dg.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(dp.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3)); dg.setIndex(di); const dm = new THREE.Mesh(dg, patch(new THREE.MeshLambertMaterial({ color: 0xe9e6da, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }), { key: 'dash', fPlan: 'gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,.99,.93),uPlan);' })); dm.receiveShadow = true; scene.add(dm);
  initFar(scene); (S.onSeason ||= []).push((s) => { G.season = s; });
}
export function updateGround(dt) { const s = G.season || 0, k = 1 - Math.exp(-dt * 1.2); for (let i = 0; i < 25; i++) { const c = cols[s][i], v = uCol.value[i]; v.x += (c[0] - v.x) * k; v.y += (c[1] - v.y) * k; v.z += (c[2] - v.z) * k; } }
function waterMat() {
  return patch(new THREE.MeshStandardMaterial({ color: 0x2c4a42, roughness: .06, metalness: 0, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor }), {
    key: 'water', vHead: 'attribute float aK; varying float vK;', vBegin: 'vK=aK; transformed.y+=mix(-.60+.46*uPool,-1.35,aK);', vNormal: 'objectNormal=vec3(0.,1.,0.);',
    fHead: `varying float vK; vec3 wN(vec2 p,float k){ vec2 a=texture2D(uNoise,p*.11+uTime*uWindDir*.012).rg-.5,b=texture2D(uNoise,p*.27-uTime*uWindDir.yx*.017+.4).gb-.5,c=texture2D(uNoise,p*.9+uTime*.03*uWindDir).br-.5; vec2 n=(a*.6+b*.45+c*.25)*(.12+.22*uWind)*k; return vec3(n.x,1.,n.y); }`,
    fColor: `float dc=distance(vWPos,uCam); diffuseColor.rgb=mix(mix(vec3(.030,.060,.045),vec3(.075,.105,.070),uPool*.4),vec3(.035,.085,.080),vK); `,
    fNormal: `vec3 wn2=wN(vWPos.xz+vec2(0.,uTime*.55)*vK,1.-smoothstep(60.,300.,distance(vWPos,uCam))*.8); if(uRain>.03){ for(int i=0;i<2;i++){ vec2 g=vWPos.xz*(3.+float(i)*2.3)+float(i)*7.; vec2 id=floor(g); float r=hash1(id); float ph=fract(uTime*(1.1+r*.5)+r*7.); vec2 f=fract(g)-.5-(vec2(hash1(id+1.3),hash1(id+4.1))-.5)*.5; float dd=length(f); wn2.xz+=normalize(f+.0001)*sin((dd-ph*.45)*46.)*smoothstep(.09,.0,abs(dd-ph*.45))*(1.-ph)*.8*min(uRain,1.); } }
      vec2 fr=vWPos.xz-uFoot.xy; float fd=length(fr); wn2.xz+=normalize(fr+.0001)*sin(fd*9.-uTime*11.)*exp(-fd*.9)*uFoot.z*.55; normal=normalize((viewMatrix*vec4(normalize(wn2),0.)).xyz);`,
    fEnd: `vec3 V=normalize(uCam-vWPos); vec3 Nw=normalize(wn2); float fz=.03+.97*pow(1.-max(dot(V,Nw),0.),5.); vec3 rd=reflect(-V,Nw); rd.y=abs(rd.y); vec3 sk=skyCol(rd); float tr=smoothstep(.34,.06,rd.y+(texture2D(uNoise,vWPos.xz*.012+rd.xz*.12).r-.5)*.34); sk=mix(sk,uHor*vec3(.13,.19,.10)+uSunCol*.012,tr*.72*(1.-.5*uCloud)); float sp=pow(max(dot(rd,uSunDir),0.),900.)*14.+pow(max(dot(rd,uSunDir),0.),90.)*.35; float sh=cloudShadow(vWPos); vec3 lp=vec3(1.,.6,.25)*texture2D(uMapL,mapUV(vWPos.xz+Nw.xz*14.)).b*uNight*.9; vec3 body=diffuseColor.rgb*(uHor*.9+uSunCol*.22*sh); gl_FragColor.rgb=mix(body,sk,fz)+uSunCol*sp*sh*.6+lp*fz*4.; gl_FragColor.a=mix(mix(.80,.93,vK),1.,fz);`,
    fPlan: 'gl_FragColor=mix(gl_FragColor,vec4(mix(vec3(.407,.604,.625),vec3(.45,.61,.6),vK),1.),uPlan);',
  });
}
// Uludağ to the south, lower hills north of the plain, and a wide ground skirt
function initFar(scene) {
  const g = new THREE.BufferGeometry(), P = [], C = [], I = [], NA = 260, NR = 26; const r = rng(9); const nz = (x, s) => { let a = 0, f = s, m = 1; for (let i = 0; i < 6; i++) { a += m * (1 - Math.abs(Math.sin(x * f + i * 1.7 + Math.sin(x * f * .43 + i) * 1.3))); f *= 2.03; m *= .5; } return a / 2; };
  for (let a = 0; a <= NA; a++) for (let k = 0; k <= NR; k++) {
    const th = a / NA * Math.PI * 2, t = k / NR, rad = lerp(5200, 14500, t), x = Math.sin(th) * rad, z = Math.cos(th) * rad; // +z is south
    let dS = th > Math.PI ? th - Math.PI * 2 : th; const south = Math.exp(-Math.pow((dS + .12) / .62, 2)), hill = .5 + .5 * Math.sin(th * 3 + 1);
    const prof = Math.pow(Math.sin(Math.min(1, t * 1.25) * Math.PI / 2), 1.7), rid = nz(th * 5.2 + t * .35, 1) * .62 + nz(th * 13 + t * 1.2, 1.3) * .3 + nz(th * 31 - t * 2.4, 1.7) * .14;
    const y = -40 + prof * (south * (1900 + 720 * rid) * (.72 + .28 * Math.cos((dS + .12) * 1.7)) + (120 + 330 * hill * rid)) + (nz(th * 40 + t * 9, 1) - .5) * 90 * prof * south; P.push(x, y, z);
  }
  for (let a = 0; a < NA; a++) for (let k = 0; k < NR; k++) { const b = a * (NR + 1) + k; I.push(b, b + 1, b + NR + 1, b + 1, b + NR + 2, b + NR + 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
  const m = new THREE.Mesh(g, patch(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), {
    key: 'far', fHead: 'float gH;', fColor: `gH=vWPos.y; float n=texture2D(uNoise,vWPos.xz*.00031).r*.6+texture2D(uNoise,vWPos.xz*.0013).g*.4; vec3 fo=mix(vec3(.050,.085,.032),vec3(.10,.125,.05),n); fo=mix(fo,vec3(.17,.10,.035),uAutumn*.5*n); vec3 rk=vec3(.27,.25,.22)*(.7+.6*n); vec3 c=mix(fo,rk,smoothstep(1150.,1750.,gH+n*420.)); float sl=mix(2050.,900.,uWinter)-uSpring*320.+uAutumn*120.+260.*(1.-uSpring)*(1.-uWinter)*(1.-uAutumn); c=mix(c,vec3(.88,.91,.96),smoothstep(sl,sl+260.,gH+n*380.-190.)); diffuseColor.rgb=c;`,
    sunMul: '1.', fEnd: '', post: (v, f) => [v, f.replace('gl_FragColor.rgb=aerial(gl_FragColor.rgb,vWPos);', 'float fd=1.-exp(-distance(vWPos,uCam)*(.000095+uFogD*.085))*mix(1.,.62,smoothstep(200.,2300.,vWPos.y)); vec3 rr=normalize(vWPos-uCam); gl_FragColor.rgb=mix(gl_FragColor.rgb,skyCol(normalize(vec3(rr.x,max(rr.y,.03)+.02,rr.z))),clamp(fd+smoothstep(.75,1.05,uCloud)*.35,0.,1.));')],
    fPlan: 'if(uPlan>.02) discard;',
  })); m.frustumCulled = false; scene.add(m); G.far = m;
  const sk = new THREE.Mesh(new THREE.RingGeometry(1, 7000, 64, 1), patch(new THREE.MeshLambertMaterial({}), { key: 'skirt', fColor: `if(max(abs(vWPos.x+160.)-924.,abs(vWPos.z)-764.)<0.) discard; vec2 q=vWPos.xz; float n=texture2D(uNoise,q*.0011).r; float n2=texture2D(uNoise,q*.0060).g; vec2 c=floor(q/vec2(150.,110.)); float h=hash1(c+.5); vec3 f=mix(vec3(.13,.20,.07),vec3(.28,.25,.10),h); f=mix(f,vec3(.35,.33,.29),step(.62,n2)*.75*step(.4,n)); diffuseColor.rgb=f*(.7+.6*n2);`, fPlan: 'gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.888,.88,.84),uPlan);' })); sk.rotation.x = -Math.PI / 2; sk.position.y = -.35; sk.receiveShadow = false; scene.add(sk);
}
