/**
 * HIBARRA TYPELAB — Service Worker for Offline-First PWA
 */

const CACHE_NAME = 'hibarra-typelab-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/src/css/style.css',
  '/src/js/app.js',
  '/src/js/db.js',
  '/src/js/engine.js',
  '/src/js/dashboard.js',
  '/src/js/text-studio.js',
  '/src/js/code-studio.js',
  '/src/js/documents.js',
  '/src/js/touch-academy.js',
  '/src/js/speed-academy.js',
  '/src/js/assessment.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request).catch(() => {
        // Fallback for offline if needed
        return caches.match('/index.html');
      });
    })
  );
});
