const CACHE_NAME = 'salati-cache-v9';
const CORE_FILES = [
  './',
  'index.html',
  'style.css',
  'script.js',
  'manifest.json',
  'prayer-data.json',
  'azan.mp3',
  'icon-192.png',
  'icon-512.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_FILES))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Network-first: fresh code and prayer data when online, cached response offline.
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // Offline audio: iPhone/Safari asks for byte ranges and needs a 206 reply.
  const range = /bytes=(\d+)-(\d*)/.exec(request.headers.get('range') || '');
  if (range) {
    event.respondWith(fetch(request).catch(async () => {
      const cached = await caches.match(request.url);
      if (!cached) return Response.error();
      const data = await cached.arrayBuffer();
      const start = Number(range[1]);
      const end = range[2] ? Math.min(Number(range[2]), data.byteLength - 1) : data.byteLength - 1;
      return new Response(data.slice(start, end + 1), {
        status: 206,
        headers: {
          'Content-Type': 'audio/mpeg',
          'Content-Range': `bytes ${start}-${end}/${data.byteLength}`,
          'Content-Length': String(end - start + 1)
        }
      });
    }));
    return;
  }

  event.respondWith(
    fetch(request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
      }
      return response;
    }).catch(() => caches.match(request).then(cached => cached || caches.match('./')))
  );
});
