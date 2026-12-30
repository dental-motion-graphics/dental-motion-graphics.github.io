// Dental Motion Graphics app (service worker), public site only. Copied to dist/web/sw.js by build.py with 20261230052855 = build time.
// Pages: network first, the last copy when offline (so an upload reaches everyone at once). Fonts: cache first.
// revoked.json / offer.json / assistant.json (answers taught in the panel) are never cached here: the lock must see a real fetch (OFFLINE_DAYS rule). Videos are not cached.
const V = '20261230052855', PAGES = 'dmg-pages', FONTS = 'dmg-fonts', SKIP = /\/(revoked|offer|assistant|free)\.json$|\/g\/\w+\.json$|\.mp4$/;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(PAGES).then(c => c.addAll(['./', 'workspace.html', 'manifest.webmanifest', 'icon-192.png'])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k !== PAGES && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())));

// which pages may open offline: set by every page (shared/nav.html) from the doctor's yearly codes. null = all (no subscriptions).
const ALLOW = 'https://allow.invalid/list';
async function allowed(u) {
  const hit = await (await caches.open(PAGES)).match(ALLOW); if (!hit) return false;
  const a = await hit.json(); if (a.pages === null) return true;
  if (a.until && a.until < new Date().toISOString().slice(0, 10)) return false;
  const f = u.pathname.split('/').pop() || './';
  return a.pages.includes(f) || (f === './' && a.pages.includes('index.html'));
}
const OFFLINE = '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Offline</title>'
  + '<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0d0e12;color:#e8ebee;font:16px system-ui;text-align:center;padding:24px">'
  + '<div><div style="font-size:48px">📶</div><h1 style="font-size:22px">Connect to the internet · وصّل النت</h1>'
  + '<p style="color:#8d97a2;max-width:420px">Offline use is part of the yearly plan, for the tools in it.<br>الاستخدام من غير نت للمشتركين السنويين، في الأدوات اللي مشتركين فيها.</p></div>';
async function net(r) {
  const c = await caches.open(PAGES);
  try {
    const res = await fetch(r);
    if (res.ok && res.type === 'basic' && !r.headers.has('range')) c.put(r, res.clone());
    return res;
  } catch (err) {
    const u = new URL(r.url), page = r.mode === 'navigate' || /\.html$|\/$/.test(u.pathname);
    if (page && !(await allowed(u))) return new Response(OFFLINE, {headers: {'Content-Type': 'text/html; charset=utf-8'}});
    const hit = await c.match(r, {ignoreSearch: true});
    if (hit) return hit;
    if (r.mode === 'navigate') { const home = await c.match('workspace.html') || await c.match('./'); if (home) return home }
    throw err;
  }
}
async function font(r) {
  const c = await caches.open(FONTS), hit = await c.match(r);
  if (hit) return hit;
  const res = await fetch(r);
  if (res.ok || res.type === 'opaque') c.put(r, res.clone());
  return res;
}
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) { if (!SKIP.test(u.pathname)) e.respondWith(net(r)); return }
  if (u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com') e.respondWith(font(r));
});
// the workspace page asks to keep every tool for offline use: {type:'cacheAll', urls:[...]} → progress messages
self.addEventListener('message', e => {
  const m = e.data || {}, src = e.source;
  if (m.type === 'allow') { e.waitUntil(caches.open(PAGES).then(c => c.put(ALLOW, new Response(JSON.stringify({pages: m.pages, until: m.until || null}))))); return }
  if (m.type === 'version') { src && src.postMessage({type: 'version', v: V}); return }
  if (m.type !== 'cacheAll') return;
  // only pages the allow list opens offline are worth keeping (checked again when served)
  e.waitUntil((async () => {
    const c = await caches.open(PAGES); let done = 0, bad = 0;
    for (const u of m.urls) {
      try { const res = await fetch(u, {cache: 'no-cache'}); if (res.ok) await c.put(u, res); else bad++ } catch (err) { bad++ }
      done++; src && src.postMessage({type: 'cacheAll', done, total: m.urls.length, bad});
    }
  })());
});
