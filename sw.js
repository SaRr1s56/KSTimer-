const cacheName = 'rubiks-cache-v1';
const filesToCache = [
  './',
  './rubiks.html',
  './manifest.json',
  './script.js'  // Αν έχεις το script.js
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(cacheName).then((cache) => cache.addAll(filesToCache))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});