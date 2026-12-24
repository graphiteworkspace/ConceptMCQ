// ConceptMCQ Service Worker: the app keeps working without a connection
const CACHE_NAME = 'conceptmcq-v0.30.0';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './css/style.css?v=0.30.0',
  './css/profile.css?v=0.30.0',
  './css/header.css?v=0.30.0',
  './js/config.js?v=0.30.0',
  './js/back.js?v=0.30.0',
  './js/vocab-questions.js?v=0.30.0',
  './js/app.js?v=0.30.0',
  './js/picker.js?v=0.30.0',
  './js/profile.js?v=0.30.0',
  './css/exam-center.css?v=0.30.0',
  './js/exam-center.js?v=0.30.0',
  './css/dialog.css?v=0.30.0',
  './js/dialog.js?v=0.30.0',
  './js/cloud.js?v=0.30.0',
  './js/access.js?v=0.30.0',
  './js/install.js?v=0.30.0',
  './js/membership.js?v=0.30.0',
  './css/membership.css?v=0.30.0',
  './js/wordsmart-data.js?v=0.30.0',
  './js/wordsmart.js?v=0.30.0',
  './js/vocabhome.js?v=0.30.0',
  './js/qbank.js?v=0.30.0',
  './js/khata.js?v=0.30.0',
  './js/mistakes.js?v=0.30.0',
  './css/mistakes.css?v=0.30.0',
  './js/job.js?v=0.30.0',
  './css/job.css?v=0.30.0',
  './css/qbank.css?v=0.30.0',
  './css/wordsmart.css?v=0.30.0',
  './css/vocabhome.css?v=0.30.0',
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
