/* Solicitudes comerciales · service worker
   Estrategia «primero la red»: siempre se carga la última versión publicada en GitHub
   y solo se usa la copia guardada si no hay conexión. */
const CACHE = 'solicitudes-v2';
const BASICOS = ['./', './index.html', './manifest.webmanifest', './icono-192.png', './icono-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASICOS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // Firebase, fuentes y librerías van directas
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      const copia = res.clone();
      caches.open(CACHE).then(c => c.put(req, copia)).catch(() => {});
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
// Al tocar un aviso, abre la app en esa solicitud
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const numero = e.notification.data && e.notification.data.numero;
  const destino = './' + (numero ? '?s=' + encodeURIComponent(numero) : '');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) { c.navigate(destino).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(destino);
  }));
});
