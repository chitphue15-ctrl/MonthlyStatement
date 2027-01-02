const CACHE_NAME = 'monthlystatement-v25';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css?v=55',
  './i18n.js?v=55',
  './app.js?v=55',
  './manifest.json?v=52',
  './icons/icon-192.png?v=52',
  './icons/icon-512.png?v=52',
  './icons/app-logo.png?v=52',
  './icons/favicon.png?v=52'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never intercept Firebase / Google APIs / Auth traffic or live version.json checks
  if (
    url.pathname.endsWith('/version.json') ||
    url.hostname.includes('firebase') ||
    url.hostname.includes('googleapis.com') && !url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('gstatic.com') && !url.pathname.includes('firebasejs') && !url.hostname.includes('fonts.gstatic.com')
  ) {
    return;
  }

  // Network-first (bypassing Safari stale HTTP cache) for same-origin app files
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((m) => m || caches.match('./index.html')))
    );
    return;
  }

  // Stale-while-revalidate for CDN fonts and scripts
  event.respondWith(
    caches.match(req).then((cached) => {
      const fetched = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetched;
    })
  );
});
