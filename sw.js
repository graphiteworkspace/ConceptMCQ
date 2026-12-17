// ConceptMCQ Service Worker: the app keeps working without a connection
const CACHE_NAME = 'conceptmcq-v5.8-job';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './css/style.css?v=20261220_access',
  './css/profile.css?v=20261214_profile',
  './css/header.css?v=20261214_profile',
  './js/config.js?v=20261220_access',
  './js/vocab-questions.js?v=20261214_vocab4',
  './js/app.js?v=20261220_access',
  './js/picker.js?v=20261220_access',
  './js/profile.js?v=20261220_access',
  './css/exam-center.css?v=20261220_access',
  './js/exam-center.js?v=20261220_access',
  './css/dialog.css?v=20261220_access',
  './js/dialog.js?v=20261220_access',
  './js/cloud.js?v=20261220_access',
  './js/access.js?v=20261220_access',
  './js/install.js?v=20261220_access',
  './js/membership.js?v=20261220_access',
  './css/membership.css?v=20261220_access',
  './js/wordsmart-data.js?v=20261220_access',
  './js/wordsmart.js?v=20261220_access',
  './js/vocabhome.js?v=20261220_access',
  './js/job.js?v=20261220_access',
  './css/job.css?v=20261220_access',
  './css/wordsmart.css?v=20261220_access',
  './css/vocabhome.css?v=20261220_access',
  './manifest.json',
  './icons/icon-192.png',
  './img/ws-dots.jpg'
];
// Fonts, the math library and banner images are kept the first time they are used
const RUNTIME_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'images.unsplash.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .catch((err) => console.warn('Offline cache not ready:', err))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

function store(request, response) {
  // "opaque" is a cross-origin image or stylesheet, which reports status 0
  if (response.ok || response.type === 'opaque') {
    const copy = response.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
  }
  return response;
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  // The app's own files: newest from the network, saved copy when offline
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(e.request)
        .then(async (response) => {
          // A refresh on /vocabulary/... has no file on a static host: open the app instead
          if (e.request.mode === 'navigate' && response.status === 404) {
            const app = await fetch('./index.html').catch(() => null);
            if (app && app.ok) return app;
          }
          return store(e.request, response);
        })
        .catch(async () => {
          const saved = await caches.match(e.request);
          if (saved) return saved;
          return e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error();
        })
    );
    return;
  }

  if (RUNTIME_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.match(e.request).then((saved) => saved || fetch(e.request).then((response) => store(e.request, response)))
    );
  }
});
