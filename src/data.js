// Loads the geometry that tools/ exported from the CAD drawing and answers "what is at x,z".
import { THREE, U, S, clamp } from './core.js';
import { gunzip } from 'fflate';
export const D = {};
const base = import.meta.env.BASE_URL + 'data/';
let total = 0, done = 0;
async function bin(name, bytes, cb) {
  const r = await fetch(base + name + '.gz?v=' + __V__); if (!r.ok) throw new Error('Could not load ' + name);
  const rd = r.body.getReader(), parts = []; let n = 0;
  for (;;) { const { done: d, value } = await rd.read(); if (d) break; parts.push(value); n += value.length; done += value.length; cb(clamp(done / total)); }
  const u = new Uint8Array(n); let o = 0; for (const p of parts) { u.set(p, o); o += p.length; }
  if (u[0] !== 0x1f || u[1] !== 0x8b) return u.buffer.byteLength === u.length ? u.buffer : u.slice().buffer; // some hosts already unpack .gz
  return new Promise((res, rej) => gunzip(u, (e, v) => e ? rej(e) : res(v.buffer.byteLength === v.length ? v.buffer : v.slice().buffer)));
}
const img = (u) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = base + u + '?v=' + __V__; });
export async function load(progress) {
  const man = await (await fetch(base + 'manifest.json?v=' + __V__)).json(); total = Object.values(man).reduce((a, b) => a + b, 0);
  const names = ['world.json', 'ground.bin', 'props.bin', 'buildings.bin', 'solids.bin', 'trees.bin', 'plants.bin', 'map.bin', 'height.bin', 'light.bin', 'nav.bin', 'people.bin'];
  const [ta, tn, fa, w, g, p, b, so, tr, pl, mp, h, li, nav, pp] = await Promise.all([img('tex_a.webp'), img('tex_n.webp'), img('face.webp'), ...names.map(n => bin(n, man[n], progress))]);
  D.world = JSON.parse(new TextDecoder().decode(w)); D.ground = g; D.props = p; D.build = b; D.ta = ta; D.tn = tn; D.face = fa; D.people = pp;
  [D.X0, D.Y0, D.X1, D.Y1] = D.world.bounds;
  // maps
  let dv = new DataView(mp); const mw = dv.getUint32(0, true), mh = dv.getUint32(4, true); D.ms = dv.getFloat32(8, true); D.mw = mw; D.mh = mh; const n = mw * mh;
  D.mat = new Uint8Array(mp, 12, n); D.veg = new Uint8Array(mp, 12 + n, n); for (const a of [D.mat, D.veg]) for (let i = mw; i < n; i++) a[i] += a[i - mw]; // stored as differences to the row above
  const hw = mw >> 1, hh = mh >> 1, soft = (o) => { const a = new Uint8Array(mp, o, hw * hh); for (let y = 0, i = 0; y < hh; y++) for (let x = 0, p = 0; x < hw; x++, i++) { p = p + a[i] & 255; a[i] = p + (y ? a[i - hw] : 0); } return a; }, ao = soft(12 + 2 * n), bo = soft(12 + 2 * n + hw * hh);
  dv = new DataView(li); const lw = dv.getUint32(0, true), lh = dv.getUint32(4, true), L = new Uint8Array(li, 12);
  const rg = new Uint8Array(n * 2); for (let i = 0; i < n; i++) { rg[i * 2] = D.mat[i]; rg[i * 2 + 1] = D.veg[i]; }
  const t1 = new THREE.DataTexture(rg, mw, mh, THREE.RGFormat); t1.magFilter = t1.minFilter = THREE.NearestFilter; t1.unpackAlignment = 1; t1.needsUpdate = true; U.uMapN.value = t1;
  // half resolution for the soft channels (tree shade, building shade, lamp light)
  const q = new Uint8Array(hw * hh * 4);
  for (let y = 0; y < hh; y++) for (let x = 0; x < hw; x++) { const i = y * hw + x; q[i * 4] = ao[i]; q[i * 4 + 1] = bo[i]; const lx = Math.min(lw - 1, x * lw / hw | 0), ly = Math.min(lh - 1, y * lh / hh | 0); q[i * 4 + 2] = L[ly * lw + lx]; q[i * 4 + 3] = 255; }
  const t2 = new THREE.DataTexture(q, hw, hh, THREE.RGBAFormat); t2.magFilter = THREE.LinearFilter; t2.minFilter = THREE.LinearFilter; t2.needsUpdate = true; U.uMapL.value = t2;
  U.uMapW.value.set(D.X0, D.Y0, 1 / (D.X1 - D.X0), 1 / (D.Y1 - D.Y0));
  dv = new DataView(h); D.hw = dv.getUint32(0, true); D.hh = dv.getUint32(4, true); D.hs = dv.getFloat32(8, true); const hr = new Uint16Array(h, 12); D.h = new Float32Array(hr.length); const hf = new Uint16Array(hr.length);
  for (let i = 0; i < hr.length; i++) { D.h[i] = hr[i] / 2000 - 4; hf[i] = THREE.DataUtils.toHalfFloat(D.h[i]); }
  const t3 = new THREE.DataTexture(hf, D.hw, D.hh, THREE.RedFormat, THREE.HalfFloatType); t3.magFilter = t3.minFilter = THREE.LinearFilter; t3.unpackAlignment = 1; t3.needsUpdate = true; U.uHgt.value = t3;
  // instances
  dv = new DataView(tr); let c = dv.getUint32(0, true); D.nSheet = dv.getUint32(4, true); let x = new Uint16Array(tr.slice(8, 8 + c * 2)), y = new Uint16Array(tr.slice(8 + c * 2, 8 + c * 4)), s = new Uint8Array(tr, 8 + c * 4, c), d = new Uint8Array(tr, 8 + c * 5, c);
  D.trees = []; for (let i = 0; i < c; i++) { const X = x[i] / 20 + D.X0, Z = -(y[i] / 20 + D.Y0); D.trees.push({ x: X, z: Z, y: hAt(X, Z), s: s[i], d: d[i] / 10, i }); }
  c = new DataView(pl).getUint32(0, true); x = new Uint16Array(pl.slice(8, 8 + c * 2)); y = new Uint16Array(pl.slice(8 + c * 2, 8 + c * 4)); s = new Uint8Array(pl, 8 + c * 4, c); d = new Uint8Array(pl, 8 + c * 5, c);
  D.plants = []; for (let i = 0; i < c; i++) { const X = x[i] / 30 + D.X0, Z = -(y[i] / 30 + D.Y0); D.plants.push({ x: X, z: Z, y: hAt(X, Z), s: s[i], d: d[i] / 50, i }); }
  // navigation
  const nv = new Uint32Array(nav, 0, 4); let o = 16; const take = (T, k) => { const a = new T(nav.slice(o, o + k * T.BYTES_PER_ELEMENT)); o += k * T.BYTES_PER_ELEMENT; return a; };
  const mk = (N, E) => { const g = { n: N.length / 2, x: new Float32Array(N.length / 2), z: new Float32Array(N.length / 2), adj: [] }; for (let i = 0; i < g.n; i++) { g.x[i] = N[i * 2]; g.z[i] = -N[i * 2 + 1]; g.adj.push([]); } for (let i = 0; i < E.length; i += 2) { g.adj[E[i]].push(E[i + 1]); g.adj[E[i + 1]].push(E[i]); } return g; };
  const N1 = take(Float32Array, nv[0] * 2), E1 = take(Uint16Array, nv[1] * 2), N2 = take(Float32Array, nv[2] * 2), E2 = take(Uint16Array, nv[3] * 2); D.walk = mk(N1, E1); D.cycle = mk(N2, E2);
  // solids
  const sc = new DataView(so).getUint32(0, true), cnt = new Uint8Array(so, 4, sc); o = 4 + sc + ((4 - sc % 4) % 4); const zz = new Float32Array(so.slice(o, o + sc * 8)); o += sc * 8; const pts = new Float32Array(so.slice(o)); D.solids = []; let k = 0;
  for (let i = 0; i < sc; i++) { const a = new Float32Array(cnt[i] * 2); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let j = 0; j < cnt[i]; j++) { const X = pts[k++], Z = -pts[k++]; a[j * 2] = X; a[j * 2 + 1] = Z; x0 = Math.min(x0, X); x1 = Math.max(x1, X); z0 = Math.min(z0, Z); z1 = Math.max(z1, Z); } D.solids.push({ p: a, lo: zz[i * 2], hi: zz[i * 2 + 1], x0, x1, z0, z1 }); }
}
export function hAt(x, z) {
  const fx = clamp((x - D.X0) / D.hs - 0.25, 0, D.hw - 1.01), fy = clamp((-z - D.Y0) / D.hs - 0.25, 0, D.hh - 1.01), i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, k = j * D.hw + i;
  return (D.h[k] * (1 - u) + D.h[k + 1] * u) * (1 - v) + (D.h[k + D.hw] * (1 - u) + D.h[k + D.hw + 1] * u) * v;
}
export const mAt = (x, z) => { const i = clamp((x - D.X0) / D.ms | 0, 0, D.mw - 1), j = clamp((-z - D.Y0) / D.ms | 0, 0, D.mh - 1); return D.mat[j * D.mw + i]; };
export const vegAt = (x, z) => { const i = clamp((x - D.X0) / D.ms | 0, 0, D.mw - 1), j = clamp((-z - D.Y0) / D.ms | 0, 0, D.mh - 1); return D.veg[j * D.mw + i]; };
export const M = { URBAN: 0, LAWN: 1, MEADOW: 2, LILAC: 3, DRY: 4, MATRIX: 5, DARK: 6, REED: 7, GRAVEL: 8, BRICK: 9, SLAB: 10, DECK: 11, RUNWAY: 12, ASPHALT: 13, ROAD: 14, CYCLE: 15, BLUE: 16, WHITE: 17, WATER: 18, CANAL: 19, SAND: 20, FOREST: 21, TACTILE: 22, CONC: 23, BANK: 24, COURT: 25 };
// ground the player stands on: decks sit 7 cm proud, pools and canal are sunk
export function groundY(x, z) { const m = mAt(x, z); let h = hAt(x, z); if (m === 11) h += 0.07; else if (m === 18) h -= 0.62; else if (m === 19) h -= 2.0; return h; }
// spatial hash for solids and trunks
const CS = 6, grid = new Map(); const key = (i, j) => i * 100003 + j;
export function buildHash() {
  for (const s of D.solids) addSolid(s);
  for (const t of D.trees) { const r = t.s === 0 ? 0.3 : 0.12 + t.d * 0.022; const k = key(Math.floor(t.x / CS), Math.floor(t.z / CS)); if (!grid.has(k)) grid.set(k, { s: [], t: [] }); grid.get(k).t.push({ x: t.x, z: t.z, r }); }
}
export function addSolid(s) { for (let i = Math.floor(s.x0 / CS); i <= Math.floor(s.x1 / CS); i++) for (let j = Math.floor(s.z0 / CS); j <= Math.floor(s.z1 / CS); j++) { const k = key(i, j); if (!grid.has(k)) grid.set(k, { s: [], t: [] }); grid.get(k).s.push(s); } }
export function boxSolid(x, z, hx, hz, a, lo, hi) { const c = Math.cos(a), s = Math.sin(a), p = new Float32Array(8);[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v], i) => { p[i * 2] = x + c * u * hx - s * v * hz; p[i * 2 + 1] = z + s * u * hx + c * v * hz; }); const X = [p[0], p[2], p[4], p[6]], Z = [p[1], p[3], p[5], p[7]]; const o = { p, lo, hi, x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Z), z1: Math.max(...Z) }; addSolid(o); return o; }
function inside(p, x, z) { let r = false; for (let i = 0, n = p.length, j = n - 2; i < n; j = i, i += 2) { const zi = p[i + 1], zj = p[j + 1]; if ((zi > z) !== (zj > z) && x < (p[j] - p[i]) * (z - zi) / (zj - zi) + p[i]) r = !r; } return r; }
// highest surface at or below feet+step
export function floorAt(x, z, feet, step = 0.45) {
  let g = groundY(x, z); const c = grid.get(key(Math.floor(x / CS), Math.floor(z / CS)));
  if (c) for (const s of c.s) if (!s.off && s.hi > g && s.hi <= feet + step && x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1 && inside(s.p, x, z)) g = s.hi;
  return g;
}
// push a circle out of solids; returns [x,z,hit]
const out = [0, 0, 0];
export function collide(x, z, r, feet, height = 1.6, step = 0.45) {
  let hit = 0;
  for (let it = 0; it < 2; it++) {
    const i0 = Math.floor((x - r) / CS), i1 = Math.floor((x + r) / CS), j0 = Math.floor((z - r) / CS), j1 = Math.floor((z + r) / CS);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const c = grid.get(key(i, j)); if (!c) continue;
      for (const t of c.t) { const dx = x - t.x, dz = z - t.z, d = Math.hypot(dx, dz), R = r + t.r; if (d < R && d > 1e-4) { x = t.x + dx / d * R; z = t.z + dz / d * R; hit = 1; } }
      for (const s of c.s) {
        if (s.off || s.hi <= feet + step || s.lo >= feet + height || x + r < s.x0 || x - r > s.x1 || z + r < s.z0 || z - r > s.z1) continue;
        const p = s.p, ins = inside(p, x, z); let bd = 1e9, bx = 0, bz = 0;
        for (let a = 0, n = p.length, b = n - 2; a < n; b = a, a += 2) { const ex = p[a] - p[b], ez = p[a + 1] - p[b + 1], t = clamp(((x - p[b]) * ex + (z - p[b + 1]) * ez) / (ex * ex + ez * ez || 1)), qx = p[b] + ex * t, qz = p[b + 1] + ez * t, d = (x - qx) ** 2 + (z - qz) ** 2; if (d < bd) { bd = d; bx = qx; bz = qz; } }
        bd = Math.sqrt(bd); if (!ins && bd >= r) continue; hit = 1;
        if (bd < 1e-5) continue; const k = (ins ? -1 : 1) * r / bd; x = bx + (x - bx) * k; z = bz + (z - bz) * k;
      }
    }
  }
  out[0] = x; out[1] = z; out[2] = hit; return out;
}
export const mv = (x, y, z) => new THREE.Vector3(x, y, z);
// is this point inside something solid? used by the camera and by aircraft
export function solidAt(x, y, z) { const c = grid.get(key(Math.floor(x / CS), Math.floor(z / CS))); if (!c) return false; for (const s of c.s) if (!s.off && y < s.hi && y > s.lo && x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1 && inside(s.p, x, z)) return true; return false; }
export function treeNear(x, z, R) { const i0 = Math.floor((x - R) / CS), i1 = Math.floor((x + R) / CS), j0 = Math.floor((z - R) / CS), j1 = Math.floor((z + R) / CS); let b = null, bd = R; for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const c = grid.get(key(i, j)); if (c) for (const t of c.t) { const d = Math.hypot(t.x - x, t.z - z); if (d < bd) { bd = d; b = t; } } } return b; }
