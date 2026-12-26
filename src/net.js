// Everyone who is in the park at the same moment meets here. The site is only files, so there is no server of its own:
// players find each other through public message relays (MQTT over a secure websocket) and then talk device to device when the network allows it.
// Each player holds two of the three relays, so any two players always share at least one.
const VER = 1, qp = new URLSearchParams(location.search), local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const room = (qp.get('room') || (local ? 'dev' : 'park')).toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24) || 'park', ROOT = `rwpk${VER}/${room}`;
const RELAYS = local && qp.get('relay') ? qp.get('relay').split(',').map(u => ({ u })) : [{ u: 'wss://broker.hivemq.com:8884/mqtt' }, { u: 'wss://public.cloud.shiftr.io', user: 'public', pass: 'public' }, { u: 'wss://broker.emqx.io:8084/mqtt' }];
const STUN = local && qp.has('relay') ? [] : [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
export const N = { id: crypto.getRandomValues(new Uint32Array(1))[0] >>> 0 || 1, ok: !!(crypto.subtle && window.WebSocket), on: false, park: false, peers: new Map(), mine: null, pack: null, cb: {}, game: null, max: 10, out: 0, inn: 0 };
const now = () => performance.now(), hex = (n) => n.toString(16).padStart(8, '0');
// ---------- bytes
const enc = new TextEncoder(), dec = new TextDecoder(); const cat = (...p) => { let n = 0; for (const a of p) n += a.length; const o = new Uint8Array(n); n = 0; for (const a of p) { o.set(a, n); n += a.length; } return o; };
export class Wr {
  constructor(n = 700) { this.v = new DataView(new ArrayBuffer(n)); this.i = 0; }
  u8(x) { this.v.setUint8(this.i++, x); return this; } i8(x) { this.v.setInt8(this.i++, Math.max(-127, Math.min(127, Math.round(x)))); return this; }
  u16(x) { this.v.setUint16(this.i, x); this.i += 2; return this; } i16(x) { this.v.setInt16(this.i, Math.max(-32767, Math.min(32767, Math.round(x)))); this.i += 2; return this; }
  u32(x) { this.v.setUint32(this.i, x); this.i += 4; return this; } f32(x) { this.v.setFloat32(this.i, x); this.i += 4; return this; }
  raw(b) { new Uint8Array(this.v.buffer).set(b, this.i); this.i += b.length; return this; } str(s) { const b = enc.encode(s).subarray(0, 60); return this.u8(b.length).raw(b); } json(o) { const b = enc.encode(JSON.stringify(o)); return this.u16(b.length).raw(b); }
  end() { return new Uint8Array(this.v.buffer, 0, this.i).slice(); }
}
export class Rd { // reading past the end throws, the caller drops such a message
  constructor(b) { this.b = b; this.v = new DataView(b.buffer, b.byteOffset, b.byteLength); this.i = 0; }
  u8() { return this.v.getUint8(this.i++); } i8() { return this.v.getInt8(this.i++); } u16() { this.i += 2; return this.v.getUint16(this.i - 2); } i16() { this.i += 2; return this.v.getInt16(this.i - 2); } u32() { this.i += 4; return this.v.getUint32(this.i - 4); }
  f32() { this.i += 4; const x = this.v.getFloat32(this.i - 4); if (!Number.isFinite(x)) throw 0; return x; } raw(n) { if (this.i + n > this.b.length) throw 0; this.i += n; return this.b.slice(this.i - n, this.i); } str() { return dec.decode(this.raw(this.u8())); } json() { return JSON.parse(dec.decode(this.raw(this.u16()))); }
}
// ---------- the relays are public, so nothing readable is sent through them
let KEY, me2, pub, bye; const rnd = (n) => crypto.getRandomValues(new Uint8Array(n)), AES = { name: 'AES-GCM', length: 256 }, EC = { name: 'ECDH', namedCurve: 'P-256' };
const seal = async (k, b) => { const iv = rnd(12); return cat(iv, new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, b))); };
const open = async (k, b) => { try { return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, k, b.subarray(12))); } catch { return null; } };
const pair = (q) => q.key ||= crypto.subtle.importKey('raw', q.pub, EC, false, []).then(p => crypto.subtle.deriveKey({ name: 'ECDH', public: p }, me2, AES, false, ['encrypt', 'decrypt']));
// ---------- a small MQTT client: connect, subscribe, publish, ping
const mstr = (s) => { const b = typeof s === 'string' ? enc.encode(s) : s; return cat([b.length >> 8, b.length & 255], b); }, frame = (t, ...p) => { const b = cat(...p), l = []; let n = b.length; do { let d = n & 127; n >>= 7; if (n) d |= 128; l.push(d); } while (n); return cat([t], l, b); };
class Relay {
  constructor(o, i) { this.o = o; this.i = i; this.bit = 1 << i; this.up = false; this.subs = new Set(); this.tries = 0; this.next = 0; this.rtt = 400; this.pid = 1; }
  get busy() { return this.up || !!this.ws; }
  open() {
    let ws; this.buf = new Uint8Array(0); this.t0 = now(); try { ws = this.ws = new WebSocket(this.o.u, 'mqtt'); } catch { this.fail(); return; } ws.binaryType = 'arraybuffer'; const o = this.o;
    ws.onopen = () => { const fl = 2 | 4 | (o.user ? 0xc0 : 0); ws.send(frame(0x10, mstr('MQTT'), [4, fl, 0, 40], mstr('r' + hex(N.id) + this.i), mstr(ROOT + '/h'), mstr(bye), ...(o.user ? [mstr(o.user), mstr(o.pass)] : []))); };
    ws.onmessage = (e) => { if (ws === this.ws) this.data(new Uint8Array(e.data)); }; ws.onclose = ws.onerror = () => { if (ws === this.ws) this.fail(); };
  }
  fail() { const ws = this.ws, was = this.up; this.ws = null; this.up = false; try { ws?.close(); } catch { } this.next = now() + (was && now() - this.since > 10e3 ? 800 : Math.min(60e3, 1500 * 2 ** this.tries++) * (.7 + Math.random() * .6)); state(); }
  data(d) {
    if (this.buf.length) d = cat(this.buf, d); let i = 0; while (i + 2 <= d.length) { let L = 0, m = 0, j = i + 1, c; do { if (j >= d.length) { c = -1; break; } c = d[j++]; L |= (c & 127) << m; m += 7; } while (c & 128); if (c === -1 || j + L > d.length) break; const t = d[i] >> 4, b = d.slice(j, j + L); i = j + L;
      if (t === 2) { if (b[1]) { this.tries += 2; this.fail(); return; } this.up = true; this.since = now(); for (const s of this.subs) this.sub(s, true); state(); N.beatNow(true); }
      else if (t === 3) { const n = b[0] << 8 | b[1]; N.inn++; got(this, dec.decode(b.subarray(2, 2 + n)), b.subarray(2 + n)); } } this.buf = d.slice(i);
  }
  send(b) { if (this.ws?.readyState === 1 && this.ws.bufferedAmount < 48e3) this.ws.send(b); }
  pub(t, b) { if (this.up) { N.out++; this.send(frame(0x30, mstr(ROOT + '/' + t), b)); } }
  sub(t, again) { if (!again && this.subs.has(t)) return; this.subs.add(t); if (this.up) { const p = this.pid = this.pid % 65000 + 1; this.send(frame(0x82, [p >> 8, p & 255], mstr(ROOT + '/' + t), [0])); } }
  unsub(t) { if (!this.subs.delete(t) || !this.up) return; const p = this.pid = this.pid % 65000 + 1; this.send(frame(0xa2, [p >> 8, p & 255], mstr(ROOT + '/' + t))); }
  ping() { if (this.up) this.send(new Uint8Array([0xc0, 0])); else if (this.ws && now() - this.t0 > 7000) this.fail(); if (this.up && now() - this.since > 30e3) this.tries = 0; }
}
const R = RELAYS.map((o, i) => new Relay(o, i)), ups = () => R.filter(r => r.up), mask = () => ups().reduce((m, r) => m | r.bit, 0); N.relays = R;
const state = () => { const on = R.some(r => r.up); if (on !== N.on) { N.on = on; N.cb.state?.(on); } };
// the fewest relays that reach all of these players, quickest first
function cover(list) { const u = ups().sort((a, b) => a.rtt - b.rtt), o = []; let rest = list; while (rest.length && o.length < u.length) { let b = null, n = 0; for (const r of u) if (!o.includes(r)) { const k = rest.filter(q => q.mask & r.bit).length; if (k > n) { n = k; b = r; } } if (!b) break; o.push(b); rest = rest.filter(q => !(q.mask & b.bit)); } return o; }
// ---------- players
const left = new Map(), T_HEART = 1, T_STATE = 2, T_EVENT = 3, IN = 1, BYE = 2, ASK = 4;
function peer(id) { let q = N.peers.get(id); if (!q) { if (N.peers.size > 90) return null; q = { id, h: hex(id), name: '', look: 0, x: 0, y: 0, z: 0, yaw: 0, do: 0, arg: 0, mask: 0, seen: now(), park: false, buf: [], off: 1e12, jit: 20, iv: 200, dl: 0, d: 1e4, ht: -1, seq: -1, sx: 0, dh: -1e9, dok: -1e9, tries: 0, nd: 0, ev: new Set() }; N.peers.set(id, q); } return q; }
function gone(q) { N.peers.delete(q.id); hang(q); watch(q, false); if (q.park) { q.park = false; N.cb.left?.(q); } }
async function got(r, topic, b) {
  const k = topic.slice(ROOT.length + 1); if (k[0] === 'd') { const q = N.peers.get(new DataView(b.buffer, b.byteOffset, 4).getUint32(0)); if (!q?.pub) return; const m = await open(await pair(q), b.subarray(4)); if (m) try { word(q, JSON.parse(dec.decode(m))); } catch { } return; }
  const m = await open(KEY, b); if (m) take(m, r, null);
}
function take(m, r, link) { // one message, from a relay or from a direct link
  try {
    const d = new Rd(m), t = d.u8(), id = d.u32(); if (id === N.id) { if (t === T_HEART && r) r.rtt = r.rtt * .6 + (now() - d.u32()) * .4; return; } if (link && link.id !== id) return;
    if (t === T_HEART) { const ts = d.u32(), fl = d.u8(), mk = d.u8(); if (fl & BYE) { const q = N.peers.get(id); if (q && r) { q.byes = (q.byes || 0) | r.bit; const both = q.mask & mask(); if ((q.byes & both) === both || now() - q.seen > 3500) { left.set(id, now()); gone(q); } } return; } if (fl & ASK) N.beatSoon(); if (!(fl & IN) || now() - (left.get(id) || -1e9) < 1500) return;
      const q = peer(id); if (!q) return; q.mask = mk; q.byes = 0; if (q.ht === ts) return; q.ht = ts; q.seen = now(); q.born ||= now(); const look = d.u8(), act = d.u8(), arg = d.u8(), x = d.f32(), y = d.f32(), z = d.f32(), yaw = d.i16() / 1e4, name = d.str(), pb = d.raw(65); if (!q.pub) q.pub = pb; q.look = look; q.name = N.clean?.(name) || name; if (now() - (q.st || -1e9) > 1500) Object.assign(q, { x, y, z, yaw, do: act, arg }); q.hx = x; q.hz = z; q.hy = y; q.hyaw = yaw; q.hT = now(); if (!q.park) { q.park = true; N.cb.join?.(q); } }
    else if (t === T_STATE) { const q = N.peers.get(id); if (!q?.park) return; const iv = d.u8() * 10, hear = d.u8(), sq = d.u16(); if (link) { q.dh = now(); if (hear) q.dok = now(); } const dq = (sq - q.seq) & 65535; if (q.seq >= 0 && (dq === 0 || dq > 32768) && now() - q.st < 4000) return; q.seq = sq; q.seen = q.st = now(); const ts = d.u32(), ei = d.u32(), et = d.u32(), eh = d.u16(); q.ts = ts; if (ei === N.id && et) { const r = now() - et - eh; if (r >= 0 && r < 4000) q.rtt = q.rtt ? q.rtt + (r - q.rtt) * (r < q.rtt ? .3 : .12) : r; } const a = now() - ts; if (!q.offT || Math.abs(a - q.off) > 5000) { q.off = a; q.offT = now(); q.buf.length = 0; } else { q.off = Math.min(q.off + (now() - q.offT) * .004, a); q.offT = now(); } q.jit += (a - q.off - q.jit) * .12; if (iv < 700) q.iv += (iv - q.iv) * .35; const s = N.read(d, q); s.t = ts; s.iv = iv; const l = q.buf; if (l.length && ts < l[l.length - 1].t) return; l.push(s); if (l.length > 14) l.shift(); }
    else if (t === T_EVENT) { const q = N.peers.get(id), e = d.u16(); if (!q?.park || q.ev.has(e)) return; q.ev.add(e); if (q.ev.size > 60) q.ev.delete(q.ev.values().next().value); N.cb.event?.(q, d.json()); }
  } catch { }
}
// ---------- what I send
let beatT = 0, soon = 0, idle = 0, eid = Math.random() * 6e4 | 0; N.beatSoon = () => { if (!soon && N.park && !idle) soon = setTimeout(() => { soon = 0; N.beatNow(); }, Math.max(150 + Math.random() * 500, beatT + 900 - now())); };
N.beatNow = async (ask) => { if (!KEY) return; beatT = now(); const m = N.park ? N.mine() : { x: 0, y: 0, z: 0, yaw: 0, name: '', look: 0, do: 0, arg: 0 }; const w = new Wr().u8(T_HEART).u32(N.id).u32(now()).u8((N.park ? IN : 0) | (ask ? ASK : 0)).u8(mask()).u8(m.look).u8(m.do).u8(m.arg).f32(m.x).f32(m.y).f32(m.z).i16(m.yaw * 1e4).str(m.name).raw(pub); const b = await seal(KEY, w.end()); for (const r of ups()) r.pub('h', b); };
// a word to everyone, or only to those close by
N.event = async (o, all) => { if (!N.park) return; eid = eid + 1 & 65535; const b = new Wr().u8(T_EVENT).u32(N.id).u16(eid).json(o).end(); if (all) { const c = await seal(KEY, b); for (const r of ups()) r.pub('h', c); return; } const rest = []; for (const q of N.peers.values()) if (q.park && q.d < 200) { if (direct(q)) q.dc.send(b); else rest.push(q); } if (rest.length) { const c = await seal(KEY, b); for (const r of cover(rest)) r.pub('p/' + hex(N.id), c); } };
const direct = (q) => q.dc?.readyState === 'open' && now() - q.dh < 2600 && now() - q.dok < 2600; N.direct = direct;
let seq = Math.random() * 6e4 | 0, rx = 0; const rate = (q) => q.vs ? 14 : q.d < 40 ? 11 : q.d < 100 ? 6 : q.d < 230 ? 2.5 : q.dc?.readyState === 'open' ? .8 : 0;
N.jump = () => { rx = 0; for (const q of N.peers.values()) q.sx = 0; if (now() - beatT > 300) N.beatNow(); else N.beatSoon(); }; // I am suddenly somewhere else
N.tick = () => { // called once a frame: near players hear from me often, far ones seldom
  if (!N.park || !N.pack || !N.peers.size) return; const t = now(), ur = N.urgent; N.urgent = false; let due = null, rel = null, hz = 0; const lazy = N.still ? 1.1 : 99;
  for (const q of N.peers.values()) { if (!q.park) continue; const f = Math.min(rate(q), q.vs ? 99 : lazy); if (!f) continue; if (q.dc?.readyState === 'open' && (t - q.sx >= 1000 / f - 4 || ur && q.vs)) { (due ||= []).push([q, f]); } if (!direct(q)) { (rel ||= []).push(q); hz = Math.max(hz, Math.min(f, q.vs ? 9 : 6)); } }
  if (rel && rel.length > 6 && !rel.some(q => q.vs)) hz = Math.min(hz, Math.max(1.2, 40 / rel.length));
  const rl = rel && (t - rx >= 1000 / hz - 4 || ur && rel.some(q => q.vs)); if (!due && !rl) return; seq = seq + 1 & 65535; const w = new Wr().u8(T_STATE).u32(N.id).u8(0).u8(0).u16(seq).u32(t).u32(0).u32(0).u16(0); N.pack(w); const b = w.end(), dv = new DataView(b.buffer), echo = (q) => { dv.setUint32(13, q.id); dv.setUint32(17, q.ts || 0); dv.setUint16(21, Math.max(0, Math.min(65535, t - (q.st || t)))); };
  if (due) for (const [q, f] of due) { q.sx = t; b[5] = Math.min(255, 100 / f); b[6] = t - q.dh < 2600 ? 1 : 0; echo(q); try { if (q.dc.bufferedAmount < 2e4) q.dc.send(b); } catch { } } if (rl) { rx = t; b[5] = Math.min(255, 100 / hz); b[6] = 0; echo(rel.find(q => q.vs) || rel[seq % rel.length]); const c = cover(rel); if (c.length) seal(KEY, b.slice()).then(s => { for (const r of c) r.pub('p/' + hex(N.id), s); }); }
};
// listen to a player only while they are near and not already on a direct link
function watch(q, on) { if (!!q.wt === on) return; q.wt = on; for (const r of R) on ? r.sub('p/' + q.h) : r.unsub('p/' + q.h); }
// ---------- direct links between devices
const links = () => { let n = 0; for (const q of N.peers.values()) if (q.pc) n++; return n; }; async function say(q, o) { if (!q.pub) return; const id = new Wr(4).u32(N.id).end(), b = cat(id, await seal(await pair(q), enc.encode(JSON.stringify(o)))); for (const r of cover([q])) r.pub('d/' + q.h, b); }
function hang(q, wait) { const pc = q.pc; q.pc = q.dc = null; q.dh = q.dok = -1e9; if (pc) { pc.onconnectionstatechange = null; try { pc.close(); } catch { } } if (wait) q.nd = now() + Math.min(90e3, 6000 * 2 ** q.tries++); }
function line(q) { hang(q); const pc = q.pc = new RTCPeerConnection({ iceServers: STUN }); q.pt = now(); const dc = q.dc = pc.createDataChannel('s', { negotiated: true, id: 1, ordered: false, maxRetransmits: 0 }); dc.binaryType = 'arraybuffer'; dc.onopen = () => { q.dh = q.dok = now(); }; dc.onmessage = (e) => { N.inn++; if (e.data instanceof ArrayBuffer) take(new Uint8Array(e.data), null, q); }; dc.onclose = () => { if (q.dc === dc) hang(q, true); }; pc.onconnectionstatechange = () => { if (q.pc === pc && pc.connectionState === 'failed') hang(q, true); }; return pc; }
const gather = (pc) => new Promise(k => { if (pc.iceGatheringState === 'complete') return k(); const t = setTimeout(k, 1600); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); k(); } }); });
async function dial(q) { try { const pc = line(q); await pc.setLocalDescription(await pc.createOffer()); await gather(pc); if (q.pc === pc) say(q, { o: pc.localDescription.sdp }); } catch { hang(q, true); } }
async function word(q, m) { try { if (m.o && q.id < N.id) { if (links() >= N.max + 2 && !q.pc) return say(q, { no: 1 }); const pc = line(q); await pc.setRemoteDescription({ type: 'offer', sdp: m.o }); await pc.setLocalDescription(await pc.createAnswer()); await gather(pc); if (q.pc === pc) say(q, { a: pc.localDescription.sdp }); } else if (m.a && q.pc?.signalingState === 'have-local-offer') await q.pc.setRemoteDescription({ type: 'answer', sdp: m.a }); else if (m.no) { hang(q); q.nd = now() + 60e3; } } catch { hang(q, true); } }
function wire() { const t = now(), l = [...N.peers.values()].filter(q => q.park).sort((a, b) => (a.vs ? 0 : a.d) - (b.vs ? 0 : b.d)); for (const q of l) { const nr = q.vs || q.d < 170; if (q.pc) { if (q.dc?.readyState !== 'open' ? t - q.pt > 14e3 : !direct(q) && t - q.pt > 9e3) hang(q, true); else if (q.d > 300 && !q.vs) hang(q); else if (direct(q) && t - q.pt > 30e3) q.tries = 0; } else if (nr && q.id > N.id && q.pub && t > q.nd && q.tries < 5 && links() < N.max && !qp.has('norelay')) { if (!qp.has('nolink') && window.RTCPeerConnection) dial(q); } if (!direct(q)) q.ds = 0; else q.ds ||= t; watch(q, (!q.ds || t - q.ds < 5000) && (nr || q.d < 250)); } }
// ---------- once a second: relays, heartbeat, silence
const every = () => N.peers.size ? 3000 + Math.max(0, N.peers.size - 12) * 150 : 5000;
let timer = 0, begun = false; function beat() {
  const t = now(); for (const r of R) r.ping(); if (!idle) { let n = R.filter(r => r.busy).length; for (const r of R) if (!r.busy && n < 2 && t > r.next) { n++; r.open(); } }
  if (N.on && !idle && N.park && t - beatT > every()) N.beatNow(); const mute = Math.max(13e3, every() * 3.4); for (const q of [...N.peers.values()]) if (t - q.seen > mute) gone(q); if (N.park && !idle) wire();
}
N.start = async () => { if (!N.ok || begun) return; begun = true; if (window.RTCPeerConnection && !qp.has('nolink')) try { const pc = new RTCPeerConnection(); pc.createDataChannel('w'); setTimeout(() => pc.close(), 4000); } catch { } /* the first link takes the browser some 60 ms to set up, so that happens here and not while somebody is walking */ try { KEY = await crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', enc.encode('runway-park/' + ROOT)), AES, false, ['encrypt', 'decrypt']); const kp = await crypto.subtle.generateKey(EC, false, ['deriveKey']); me2 = kp.privateKey; pub = new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey)); bye = await seal(KEY, new Wr().u8(T_HEART).u32(N.id).u32(0).u8(BYE).u8(0).end()); } catch { N.ok = false; return; } for (const r of R) { r.sub('h'); r.sub('d/' + hex(N.id)); } timer = setInterval(beat, 1000); beat(); };
N.stop = () => { clearInterval(timer); timer = 0; begun = false; leave(); for (const r of R) { const ws = r.ws; r.ws = null; r.up = false; try { ws?.close(); } catch { } } for (const q of [...N.peers.values()]) gone(q); state(); };
N.enter = () => { N.park = true; N.beatNow(true); };
const leave = () => { if (bye) for (const r of ups()) r.pub('h', bye); }; addEventListener('pagehide', () => { if (timer) leave(); });
// a hidden tab leaves the park after a few seconds and comes back when it is looked at again
document.addEventListener('visibilitychange', () => { if (!timer) return; if (document.hidden) idle = setTimeout(() => { leave(); idle = -1; for (const q of [...N.peers.values()]) gone(q); }, 5000); else { const out = idle === -1; clearTimeout(idle); idle = 0; for (const r of R) if (!r.up) { r.next = 0; r.tries = 0; } if (out) N.beatNow(true); beat(); } });
