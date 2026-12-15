/* Pacific VIP OS 10.1 — cache do shell. Dados autenticados e APIs nunca são armazenados pelo SW. */
const CACHE = 'pacific-vip-os-10-1-1-mobile-text-fix';
const SHELL = [
  './', './index.html','./inventory.js', './manifest.webmanifest',
  './core/bootstrap.js', './core/module-registry.js', './core/security-audit.js',
  './core/release-manifest.js', './core/storage-contract.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'
];
const PRIVATE_PATHS = ['/auth/', '/rest/', '/realtime/', '/storage/', '/functions/', '/rpc/'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('pacific-vip-os-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || PRIVATE_PATHS.some(p => url.pathname.includes(p))) return;
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh.ok) (await caches.open(CACHE)).put('./index.html','./inventory.js', fresh.clone()).catch(() => {});
        return fresh;
      } catch {
        return (await caches.match(req)) || (await caches.match('./index.html','./inventory.js')) || Response.error();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(req);
    if (cached) return cached;
    try {
      const fresh = await fetch(req);
      if (fresh.ok && url.pathname.match(/\.(?:js|css|png|svg|webmanifest|woff2?|html)$/i)) (await caches.open(CACHE)).put(req, fresh.clone()).catch(() => {});
      return fresh;
    } catch { return Response.error(); }
  })());
});
