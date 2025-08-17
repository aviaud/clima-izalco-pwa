
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('clima-cache').then(cache => {
      return cache.addAll([
        './clima_izalco_movil.html',
        './manifest.json',
        './icon-192.png',
        './icon-512.png'
      ]);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
