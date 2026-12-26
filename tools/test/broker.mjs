// A tiny message relay for tests on this machine only, so that trials never touch the public relays or real visitors.
// usage: node broker.mjs <port> [delayMs] [lossShare]
import { createRequire } from 'module'; const require = createRequire(process.env.PJ + '/'); const { WebSocketServer } = require('ws');
const port = +process.argv[2] || 1885, lag = +process.argv[3] || 0, loss = +process.argv[4] || 0;
const len = n => { const o = []; do { let d = n % 128; n = n / 128 | 0; if (n) d |= 128; o.push(d); } while (n); return Buffer.from(o); }, pk = (t, b) => Buffer.concat([Buffer.from([t]), len(b.length), b]);
const all = new Set(); let msgs = 0, bytes = 0; const w = new WebSocketServer({ port, host: '127.0.0.1', handleProtocols: () => 'mqtt' });
const out = (topic, payload) => { const t = Buffer.from(topic), b = pk(0x30, Buffer.concat([Buffer.from([t.length >> 8, t.length & 255]), t, payload])); for (const c of all) if (c.subs.has(topic)) { if (loss && Math.random() < loss) continue; msgs++; bytes += b.length; const f = () => c.ws.readyState === 1 && c.ws.send(b); lag ? setTimeout(f, lag * (.8 + Math.random() * .6)) : f(); } };
w.on('connection', ws => {
  const c = { ws, subs: new Set(), will: null }; all.add(c); let buf = Buffer.alloc(0);
  ws.on('message', d => { buf = Buffer.concat([buf, d]); for (; ;) { if (buf.length < 2) return; let m = 1, L = 0, j = 1; do { if (j >= buf.length) return; L += (buf[j] & 127) * m; m *= 128; } while (buf[j++] & 128); if (buf.length < j + L) return; const t = buf[0] >> 4, b = buf.subarray(j, j + L); buf = buf.subarray(j + L); let i = 0; const s = () => { const n = b.readUInt16BE(i); i += 2 + n; return b.subarray(i - n, i); };
    if (t === 1) { s(); i++; const fl = b[i++]; i += 2; s(); if (fl & 4) c.will = [s().toString(), Buffer.from(s())]; ws.send(Buffer.from([0x20, 2, 0, 0])); } else if (t === 8) { const id = b.subarray(0, 2); i = 2; c.subs.add(s().toString()); ws.send(pk(0x90, Buffer.from([id[0], id[1], 0]))); } else if (t === 10) { i = 2; c.subs.delete(s().toString()); ws.send(Buffer.from([0xb0, 2, b[0], b[1]])); } else if (t === 3) { const q = s().toString(); out(q, Buffer.from(b.subarray(i))); } else if (t === 12) ws.send(Buffer.from([0xd0, 0])); else if (t === 14) c.will = null; } });
  ws.on('close', () => { all.delete(c); if (c.will) out(...c.will); }); ws.on('error', () => { });
});
if (process.env.LOG) setInterval(() => { console.log(port, 'clients', all.size, 'delivered', msgs, 'kB', bytes / 1024 | 0); msgs = bytes = 0; }, 5000); console.log('relay on', port, 'lag', lag, 'loss', loss);
