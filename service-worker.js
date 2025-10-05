self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('slabtec-cache-v1').then(cache => cache.addAll([
      './',
      './index.html',
      './offline.html',
      './manifest.webmanifest'
    ]))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  // For navigation requests, try network first, fallback to offline page
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match('./offline.html'))
    );
    return;
  }
  // For other requests, cache-first then network
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});