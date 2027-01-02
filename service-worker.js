const CACHE_NAME = 'yatirim-defteri-v54';
const ASSETS = [
  './',
  './index.html',
  './css/app.css?v=54',
  './vendor/tailwind-3.4.17.js',
  './vendor/chart-4.4.7.umd.min.js',
  './vendor/jspdf-2.5.1.umd.min.js',
  './vendor/jspdf-autotable-3.5.31.min.js',
  './vendor/fonts/fonts.css',
  './vendor/fonts/plus-jakarta-sans-latin.woff2',
  './vendor/fonts/plus-jakarta-sans-latin-ext.woff2',
  './vendor/fonts/jetbrains-mono-latin.woff2',
  './vendor/fonts/jetbrains-mono-latin-ext.woff2',
  './js/boot.js?v=54',
  './js/providers.js?v=54',
  './js/app.js?v=54',
  './js/growth.js?v=54',
  './js/quickadd.js?v=54',
  './js/lock.js?v=54',
  './manifest.json',
  './icon-192.png?v=54',
  './icon-512.png?v=54',
  './apple-touch-icon.png?v=54'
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
  if (event.request.method !== 'GET') return;
  event.respondWith(respond(event));
});

const SLOW_NET_MS = 4000;

async function respond(event) {
  const req = event.request;
  const cache = await caches.open(CACHE_NAME);
  // Kütüphaneler sürümle birlikte değişir; önbellekte varsa ağa hiç gitme
  if (new URL(req.url).pathname.includes('/vendor/')) {
    const hit = await cache.match(req);
    if (hit) return hit;
  }
  const net = fetch(req, { cache: 'no-cache' }).then((res) => {
    if (res.ok) event.waitUntil(cache.put(req, res.clone()).catch(() => {}));
    return res;
  });
  // Bağlantı çok yavaşsa boş ekranda bekletme: kayıtlı kopyayı ver, yenisi arkada insin
  const saved = async () => (await cache.match(req)) || (req.mode === 'navigate' ? cache.match('./index.html') : undefined);
  const slow = new Promise((resolve) => setTimeout(resolve, SLOW_NET_MS)).then(saved);
  event.waitUntil(net.catch(() => {}));
  try {
    return (await Promise.race([net, slow])) || (await net);
  } catch (e) {
    return (await saved()) || Response.error();
  }
}
