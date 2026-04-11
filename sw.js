/**
 * Aeon Ledger – Atelier Wealth
 * Service Worker  |  Cache-first strategy
 * Version: 1.0.0
 */

const CACHE_NAME = 'aeon-ledger-v1';

/** All static assets to pre-cache on install */
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './expenses.html',
  './analysis.html',
  './goals.html',
  './manifest.json',
  // CSS
  './css/global.css',
  './css/expenses.css',
  './css/analysis.css',
  './css/goals.css',
  // JS
  './js/main.js',
  './js/expenses.js',
  './js/analysis.js',
  './js/goals.js',
  // Assets
  './assets/img/apartment.png',
  './assets/icons/icon-96.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
];

/* --------------------------------------------------------------------------
   INSTALL – pre-cache all static assets
   -------------------------------------------------------------------------- */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

/* --------------------------------------------------------------------------
   ACTIVATE – purge outdated caches
   -------------------------------------------------------------------------- */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

/* --------------------------------------------------------------------------
   FETCH – Cache-first, fallback to network
   -------------------------------------------------------------------------- */
self.addEventListener('fetch', (event) => {
  // Only handle GET requests for same-origin or CDN fonts
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          // Cache successful responses for same-origin requests
          if (
            response.ok &&
            (event.request.url.startsWith(self.location.origin) ||
              event.request.url.includes('fonts.googleapis.com') ||
              event.request.url.includes('fonts.gstatic.com'))
          ) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          // Fallback: return index.html for navigation requests (SPA-style)
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
    })
  );
});
