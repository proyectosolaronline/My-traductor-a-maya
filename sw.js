/* Service worker del traductor: guarda la página, las fuentes y la librería QR para abrir sin internet.
   Colócalo en la misma carpeta que traductor.html. */
const V = 'trad-v1';

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c => c.add(self.registration.scope)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Traducciones y tipos de cambio: la propia app los guarda en localStorage
  if (u.hostname.includes('mymemory') || u.hostname.includes('er-api')) return;
  e.respondWith(
    caches.match(r, {ignoreSearch: r.mode === 'navigate'}).then(hit => {
      const net = fetch(r).then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(V).then(c => c.put(r, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
