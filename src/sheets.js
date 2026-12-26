// The project sheets. They open from the main menu only, there is nothing of them inside the park.
// Each sheet comes as a small picture, a whole one (2560 px) and full-size pieces that load where the visitor looks closely.
import { clamp } from './core.js'; import { T, TT, $, el } from './ui.js';
const LIST = [[5477, 3874, ['Site analysis', 'Alan analizi']], [5477, 3874, ['Along the canal', 'Kanal boyunca']], [5477, 3874, ['Common ground', 'Ortak zemin']], [5477, 3874, ['From airfield to common ground', 'Havaalanından ortak zemine']], [5056, 3576, ['Master plan', 'Master plan'], '1:5000'], [5056, 3576, ['Runway Park', 'Runway Park'], '1:1000'], [5056, 3576, ['Rain gardens', 'Yağmur bahçeleri'], '1:500']];
const TILE = 1024, MID = 2560, base = import.meta.env.BASE_URL + 'sheets/', calm = matchMedia('(prefers-reduced-motion:reduce)'); export const sheets = { on: false };
let box, st, cv, g, n = 0, s = 1, x = 0, y = 0, off = 0, W = 0, H = 0, dpr = 1, m = [0, 0, 0, 0], raf = 0, last = 0, zoom = null, slide = null, vx = 0, vy = 0, clock = 0, lost = 0;
// ---------- pictures, kept as long as there is room
const pics = new Map(), px = (q) => q.b ? q.b.width * q.b.height : 0;
const decode = async (f) => { try { return await createImageBitmap(f); } catch { const i = new Image(); i.src = URL.createObjectURL(f); try { await i.decode(); return i; } finally { URL.revokeObjectURL(i.src); } } };
function pic(k) { // the picture if it is here, otherwise it is fetched and drawn when it arrives
  let q = pics.get(k); if (!q) pics.set(k, q = { tries: 0, at: 0 }); q.t = clock; if (q.b) return q.b; if (q.busy || performance.now() < q.at) return null; q.busy = true;
  fetch(`${base}${k}.webp?v=${__VS__}`).then(r => { if (!r.ok) throw r.status; return r.blob(); }).then(decode).then(b => { if (pics.get(k) !== q) { b.close?.(); return; } q.b = b; lost = 0; trim(); }).catch(() => { const w = Math.min(8000, 500 * 2 ** q.tries++); q.at = performance.now() + w; lost++; setTimeout(ask, w + 20); }).finally(() => { q.busy = false; ask(); }); return null;
}
function trim() { let a = 0; for (const q of pics.values()) a += px(q); const room = document.body.classList.contains('touch') ? 30e6 : 80e6; for (const [k, q] of [...pics].sort((a, b) => a[1].t - b[1].t)) { if (a <= room || q.t === clock) break; if (!q.b) continue; a -= px(q); q.b.close?.(); pics.delete(k); } }
// ---------- view, in screen pixels
const fit = (i) => Math.min((W - m[0] - m[1]) / LIST[i][0], (H - m[2] - m[3]) / LIST[i][1]), most = () => Math.max(2, dpr), whole = () => s <= fit(n) * 1.01, mid = (a, b, w) => a + (b - a - w) / 2;
function hold() { const w = LIST[n][0] * s, h = LIST[n][1] * s; x = w <= W - m[0] - m[1] + 1 ? mid(m[0], W - m[1], w) : clamp(x, W - m[1] - w, m[0]); y = h <= H - m[2] - m[3] + 1 ? mid(m[2], H - m[3], h) : clamp(y, H - m[3] - h, m[2]); }
function scale(k, cx, cy) { k = clamp(k, fit(n), Math.max(most(), fit(n))); x = cx - (cx - x) * k / s; y = cy - (cy - y) * k / s; s = k; hold(); ask(); }
const reset = () => { s = fit(n); hold(); }, still = () => { zoom = slide = null; vx = vy = off = 0; }, glide = (k, cx = W / 2, cy = H / 2) => { still(); k = clamp(k, fit(n), Math.max(most(), fit(n))); if (calm.matches) scale(k, cx, cy); else { zoom = { t: 0, a: s, b: k, cx, cy }; ask(); } };
function size() { const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; const was = W ? whole() : true, ux = (W / 2 - x) / s, uy = (H / 2 - y) / s; dpr = Math.min(devicePixelRatio || 1, 3); W = cv.width = Math.round(w * dpr); H = cv.height = Math.round(h * dpr); const wide = getComputedStyle(box).getPropertyValue('--wide').trim() === '1'; m = (wide ? [18, 76, 18, 18] : [10, 10, 10, 10]).map(v => v * dpr); if (was) reset(); else { s = clamp(s, fit(n), Math.max(most(), fit(n))); x = W / 2 - ux * s; y = H / 2 - uy * s; hold(); } off = 0; slide = zoom = null; draw(); }
// ---------- drawing
function sheet(i, s, x, y) {
  const [w, h] = LIST[i], X = Math.round(x), Y = Math.round(y), R = Math.round(x + w * s), B = Math.round(y + h * s); if (R < 0 || X > W) return; g.fillStyle = '#fbfaf6'; g.fillRect(X, Y, R - X, B - Y); const a = pic(i + 1 + 'm') || box.querySelectorAll('.list img')[i]; if (a && (a.width > 500 || a.complete && a.naturalWidth)) g.drawImage(a, X, Y, R - X, B - Y);
  if (w * s > MID * 1.12) { const L = []; for (let r = 0; r * TILE < h; r++) for (let c = 0; c * TILE < w; c++) { const x0 = Math.round(x + c * TILE * s), y0 = Math.round(y + r * TILE * s), x1 = Math.round(x + Math.min(w, (c + 1) * TILE) * s), y1 = Math.round(y + Math.min(h, (r + 1) * TILE) * s); if (x1 > 0 && y1 > 0 && x0 < W && y0 < H) L.push([Math.hypot(x0 + x1 - W, y0 + y1 - H), r, c, x0, y0, x1 - x0, y1 - y0]); } for (const [, r, c, a, b, u, v] of L.sort((a, b) => a[0] - b[0])) { const q = pic(`${i + 1}-${r}-${c}`); if (q) g.drawImage(q, a, b, u, v); } }
  g.strokeStyle = '#c9c6bb'; g.lineWidth = Math.max(1, Math.round(dpr / 2)); const o = g.lineWidth / 2; g.strokeRect(X - o, Y - o, R - X + 2 * o, B - Y + 2 * o);
}
function draw() {
  clock++; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#e3e0d6'; g.fillRect(0, 0, W, H); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; sheet(n, s, x + off, y); const i = n + (off < 0 ? 1 : -1);
  if (off && LIST[i]) { const k = fit(i); sheet(i, k, mid(m[0], W - m[1], LIST[i][0] * k) + off + (off < 0 ? W : -W), mid(m[2], H - m[3], LIST[i][1] * k)); } else if (pics.get(n + 1 + 'm')?.b && LIST[n + 1]) pic(n + 2 + 'm'); // the next sheet waits ready
  const bad = lost > 1 && !pics.get(n + 1 + 'm')?.b; if (bad !== box.classList.contains('lost')) { box.classList.toggle('lost', bad); hint(); }
}
const ask = () => { if (sheets.on && !raf) { raf = requestAnimationFrame(tick); } };
function tick(now) {
  raf = 0; if (!sheets.on) return; const dt = Math.min(40, now - last || 16); last = now; let go = false; const ease = (t) => 1 - (1 - t) ** 3;
  if (zoom) { zoom.t = Math.min(1, zoom.t + dt / 300); const z = zoom; scale(z.a * (z.b / z.a) ** ease(z.t), z.cx, z.cy); if (z.t === 1) zoom = null; go = true; }
  if (slide) { slide.t = Math.min(1, slide.t + dt / 280); off = slide.a + (slide.b - slide.a) * ease(slide.t); if (slide.t === 1) { off = 0; slide = null; } go = true; }
  if (vx || vy) { x += vx * dt; y += vy * dt; const a = x, b = y; hold(); const f = Math.exp(-dt / 190); vx = a === x ? vx * f : 0; vy = b === y ? vy * f : 0; if (Math.hypot(vx, vy) < .02 * dpr) vx = vy = 0; go = true; }
  draw(); if (go) ask();
}
// ---------- one sheet to the next
function show(i, from = null) {
  if (!LIST[i]) return; const d = i - n, one = Math.abs(d) === 1 && (whole() || from !== null) && !calm.matches; still(); n = i; reset(); if (one) { off = (from ?? 0) + (d > 0 ? W : -W); slide = { t: 0, a: off, b: 0 }; } label(); ask();
}
function label() {
  const [, , t, k] = LIST[n]; $('.now', box).textContent = `${n + 1} / ${LIST.length}  ${TT(t)}${k ? ', ' + k : ''}`; cv.setAttribute('aria-label', T(`Sheet ${n + 1} of ${LIST.length}, ${TT(t)}`, `Pafta ${n + 1} / ${LIST.length}, ${TT(t)}`)); const L = $('.list', box), b = L.children[n]; for (const q of L.children) if (q === b) q.setAttribute('aria-current', 'true'); else q.removeAttribute('aria-current'); const how = calm.matches ? 'auto' : 'smooth'; L.scrollTo({ left: b.offsetLeft - (L.clientWidth - b.offsetWidth) / 2, top: b.offsetTop - (L.clientHeight - b.offsetHeight) / 2, behavior: how });
}
const hint = () => { const t = document.body.classList.contains('touch'); $('.hint', box).textContent = box.classList.contains('lost') ? T('The sheet could not be loaded. Trying again, please check your connection.', 'Pafta yüklenemedi. Yeniden deneniyor, bağlantını kontrol et.') : t ? T('Pinch to zoom, swipe for the next sheet', 'İki parmakla yakınlaş, yana kaydırıp pafta değiştir') : T('Scroll to zoom, drag to move, arrow keys for the next sheet', 'Kaydırarak yakınlaş, sürükleyerek gez, ok tuşlarıyla pafta değiştir'); };
// ---------- mouse, trackpad, fingers, keys
function hands() {
  const P = new Map(), at = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; }; let far = 0, tap = null, t0 = 0, two = false; const seen = () => box.classList.add('used');
  cv.onpointerdown = (e) => { if (e.button) return; try { cv.setPointerCapture(e.pointerId); } catch { } if (slide) { slide = null; off = 0; } zoom = null; vx = vy = 0; if (!P.size) { far = 0; two = false; } P.set(e.pointerId, at(e)); if (P.size > 1) { two = true; off = 0; } t0 = e.timeStamp; ask(); };
  cv.onpointermove = (e) => { const p = P.get(e.pointerId); if (!p) return; const q = at(e), dx = q[0] - p[0], dy = q[1] - p[1]; far += Math.hypot(dx, dy); if (P.size === 1) { if (whole() && !two) off += LIST[n + (off + dx < 0 ? 1 : -1)] ? dx : dx * .3; else { x += dx; y += dy; hold(); } const w = Math.max(1, e.timeStamp - t0); t0 = e.timeStamp; vx = vx * .6 + dx / w * .4; vy = vy * .6 + dy / w * .4; } else if (P.size === 2) { const o = [...P].find(([k]) => k !== e.pointerId)[1], a = Math.hypot(p[0] - o[0], p[1] - o[1]), b = Math.hypot(q[0] - o[0], q[1] - o[1]); x += dx / 2; y += dy / 2; scale(s * b / Math.max(1, a), (q[0] + o[0]) / 2, (q[1] + o[1]) / 2); vx = vy = 0; } P.set(e.pointerId, q); if (far > 8 * dpr) seen(); ask(); };
  cv.onpointerup = cv.onpointercancel = (e) => { const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); if (P.size) { t0 = e.timeStamp; vx = vy = 0; return; } if (e.timeStamp - t0 > 90) vx = vy = 0;
    if (off) { const d = off < 0 ? 1 : -1, a = off, go = LIST[n + d] && e.type === 'pointerup' && (Math.abs(off) > W * .22 || Math.abs(vx) > .45 * dpr && Math.sign(vx) === Math.sign(off)); vx = vy = 0; if (go) show(n + d, a); else { slide = { t: 0, a, b: 0 }; ask(); } tap = null; return; }
    if (whole() || two) vx = vy = 0; if (far < 9 * dpr && !two) { if (tap && e.timeStamp - tap[2] < 340 && Math.hypot(p[0] - tap[0], p[1] - tap[1]) < 40 * dpr) { tap = null; seen(); glide(whole() ? Math.max(1, fit(n) * 2.2) : fit(n), p[0], p[1]); } else tap = [p[0], p[1], e.timeStamp]; } else tap = null; ask(); };
  st.addEventListener('wheel', (e) => { e.preventDefault(); if (P.size) return; still(); seen(); const [a, b] = at(e), d = e.deltaY * (e.deltaMode ? 30 : 1); if (d) scale(s * Math.exp(-clamp(d, -140, 140) * (e.ctrlKey ? .011 : .0024)), a, b); }, { passive: false });
  let g0 = 1; for (const k of ['gesturestart', 'gesturechange', 'gestureend']) st.addEventListener(k, (e) => { e.preventDefault(); if (P.size) return; if (k === 'gesturestart') { still(); g0 = s; } else { seen(); scale(g0 * e.scale, ...at(e)); } }, { passive: false }); // trackpad pinch in Safari
}
function key(e) {
  e.stopPropagation(); if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key; if (k === 'Tab') { const f = [...box.querySelectorAll('button')], a = f.indexOf(document.activeElement); if (e.shiftKey ? a <= 0 : a === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } return; }
  const act = { Escape: close, ArrowRight: () => show(n + 1), PageDown: () => show(n + 1), ArrowDown: () => show(n + 1), ArrowLeft: () => show(n - 1), PageUp: () => show(n - 1), ArrowUp: () => show(n - 1), Home: () => show(0), End: () => show(LIST.length - 1), '+': () => glide(s * 1.7), '=': () => glide(s * 1.7), '-': () => glide(s / 1.7), '0': () => glide(fit(n)) }[k]; if (act) { e.preventDefault(); act(); }
}
let eye = null; const sv = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
function open(i = 0) {
  if (sheets.on) return; sheets.on = true; still(); W = 0; n = i; lost = 0; box = el(`<div id="sheets" class="on" role="dialog" aria-modal="true" aria-label="${T('Project sheets', 'Proje paftaları')}"><div class="side"><div class="hd"><h2>${T('Sheets', 'Paftalar')}</h2><p class="now" aria-live="polite"></p></div><div class="list">${LIST.map(([w, h, t, k], j) => `<button data-i="${j}"><img src="${base}${j + 1}s.webp?v=${__VS__}" alt="" width="400" height="${Math.round(h * 400 / w)}" draggable="false"><span><small>${T('Sheet', 'Pafta')} ${j + 1}${k ? ', ' + k : ''}</small>${TT(t)}</span></button>`).join('')}</div></div><div class="st"><canvas role="img"></canvas></div><p class="hint"></p><div class="zm"><button data-z="1.7" aria-label="${T('Zoom in', 'Yakınlaş')}">${sv('M12 5v14M5 12h14')}</button><button data-z=".588" aria-label="${T('Zoom out', 'Uzaklaş')}">${sv('M5 12h14')}</button></div><button class="cl" aria-label="${T('Back to the menu', 'Menüye dön')}">${sv('M6 6l12 12M18 6 6 18')}</button></div>`);
  $('#ui').appendChild(box); st = $('.st', box); cv = $('canvas', box); g = cv.getContext('2d', { alpha: false }); for (const b of box.querySelectorAll('[data-i]')) { b.onclick = () => show(+b.dataset.i); $('img', b).onload = ask; } for (const b of box.querySelectorAll('[data-z]')) b.onclick = () => { box.classList.add('used'); glide((zoom ? zoom.b : s) * +b.dataset.z); }; $('.cl', box).onclick = close; const t = $('#title'); if (t) t.inert = true;
  hands(); hint(); addEventListener('keydown', key, true); eye = new ResizeObserver(size); eye.observe(st); size(); label(); $('.cl', box).focus({ preventScroll: true });
}
function close() {
  if (!sheets.on) return; sheets.on = false; removeEventListener('keydown', key, true); eye.disconnect(); cancelAnimationFrame(raf); raf = 0; still(); const b = box; b.classList.add('hide'); setTimeout(() => { b.remove(); }, 260); for (const q of pics.values()) q.b?.close?.(); pics.clear(); const t = $('#title'); if (t) t.inert = false; $('#gP')?.focus({ preventScroll: true });
}
Object.assign(sheets, { open, close, show }); if (import.meta.env.DEV) sheets.now = () => ({ n, s, x, y, off, W, H, dpr, fit: W ? fit(n) : 0, pics: [...pics].filter(([, q]) => q.b).map(([k]) => k), mp: [...pics.values()].reduce((a, q) => a + px(q), 0) / 1e6 });
