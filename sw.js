// Keeps a copy of the app on the phone so it opens with no signal. Online, the newest version always wins.
const C = 'badge-book', FILES = ['./', 'index.html', 'app.js', 'account.js', 'book.js', 'config.js', 'check.js', 'vendor/firebase.js', 'privacy.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'fonts/young-serif-latin-400-normal.woff2', 'fonts/young-serif-latin-ext-400-normal.woff2', 'fonts/figtree-latin-wght-normal.woff2', 'fonts/figtree-latin-ext-wght-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    try { const r = await fetch(e.request, {cache: 'no-cache', signal: AbortSignal.timeout(6000)}); if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r }
    catch (x) { const r = await c.match(e.request, {ignoreSearch: true}); if (r) return r; throw x }
  })());
});
