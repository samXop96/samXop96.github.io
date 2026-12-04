// Keeps the app shell available offline. Google and Drive requests are never cached here.
const CACHE = 'gymdesk-m-mx8ktpv1';
const ASSETS = ["./","./index-C24BQF6j.css","./index-is1VjUGZ.js","./index.html","./sql-wasm.wasm","./manifest.webmanifest","./icon-192.png"];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => undefined));
});
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('gymdesk-m-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      try {
        const r = await fetch(e.request);
        if (r.ok) c.put(e.request, r.clone());
        return r;
      } catch {
        const hit = (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? await c.match('./') : undefined);
        if (hit) return hit;
        throw new Error('offline');
      }
    }),
  );
});
