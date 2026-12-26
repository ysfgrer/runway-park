import { defineConfig } from 'vite'; import { createHash } from 'crypto'; import fs from 'fs'; import path from 'path';
const site = process.env.SITE || './', walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
// the project sheets count apart, so that new sheets do not make every visitor load the park again
const sum = (L) => { const h = createHash('sha1'); for (const f of L.sort()) h.update(fs.readFileSync(f)); return h.digest('hex').slice(0, 8); }, own = (f) => f.split(path.sep)[1] === 'sheets', V = sum(walk('public').filter(f => !own(f))), VS = sum(walk('public').filter(own));
// start the big downloads while the script itself is still on its way
const EARLY = ['ground.bin.gz', 'map.bin.gz', 'props.bin.gz', 'buildings.bin.gz', 'world.json.gz', 'people.bin.gz', 'tex_a.webp', 'tex_n.webp'].map(f => `<link rel="preload" ${f.endsWith('webp') ? 'as="image"' : 'as="fetch" crossorigin'} href="./data/${f}?v=${V}">\n`).join('');
export default defineConfig({
  base: './', define: { __V__: JSON.stringify(V), __VS__: JSON.stringify(VS) }, build: { target: 'es2020', chunkSizeWarningLimit: 3000, assetsInlineLimit: 0, rollupOptions: { input: { index: 'index.html', qr: 'qr.html' } } }, server: { port: 5199, strictPort: true },
  plugins: [{ name: 'site', transformIndexHtml: { order: 'post', handler: (s, c) => { s = s.replaceAll('__SITE__', site); return c.path.endsWith('qr.html') ? s : s.replace('</head>', EARLY + '</head>'); } }, closeBundle() { // offline copy: everything the park needs, cached after the first visit
    if (!fs.existsSync('dist/index.html')) return; const files = walk('dist').map(f => path.relative('dist', f).split(path.sep).join('/')).filter(f => !/^(sw\.js|index\.html|qr\.html|assets\/(q\d|code)-.*|film\/.*|sheets\/.*|og\.jpg|CNAME|\.nojekyll)$/.test(f)); const list = files.map(f => /^(data\/|map\.webp)/.test(f) ? f + '?v=' + V : f); const id = createHash('sha1').update(JSON.stringify(list) + fs.readFileSync('dist/index.html')).digest('hex').slice(0, 8);
    fs.writeFileSync('dist/sw.js', `const C='runway-${id}',L=${JSON.stringify(['./', ...list])};
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('runway-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='fill')e.waitUntil(caches.open(C).then(async c=>{for(const u of L){if(!await c.match(u))try{await c.add(u)}catch{}}}))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.endsWith('/qr.html')||u.pathname.includes('/film/'))return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok)caches.open(C).then(c=>c.put('./',k));return r}).catch(()=>caches.open(C).then(c=>c.match('./'))));return}
e.respondWith(caches.open(C).then(async c=>{const m=await c.match(e.request);if(m)return m;const r=await fetch(e.request);if(r.ok&&r.status===200)c.put(e.request,r.clone());return r}))});`); fs.writeFileSync('dist/.nojekyll', ''); } }],
});
