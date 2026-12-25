const CACHE_NAME = 'yatirim-defteri-v34';
const ASSETS = [
  './',
  './index.html',
  './css/app.css?v=34',
  './js/providers.js?v=34',
  './js/app.js?v=34',
  './js/growth.js?v=34',
  './js/quickadd.js?v=34',
  './manifest.json',
  './icon-512.svg',
  './maskable-icon-512.svg',
  './icon-192.png',
  './icon-512.png',
  './maskable-icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  // API/proxy isteklerini asla önbellekleme
  if (url.pathname.startsWith('/api/') || url.origin !== self.location.origin) {
    return;
  }
  // Uygulama dosyaları: önce ağdan taze al (HTTP önbelleğini atla), çevrimdışıysa önbellekten ver
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
