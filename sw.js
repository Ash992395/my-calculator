// ✅ PWA Service Worker — Calculator ko offline bhi kaam karega!
const CACHE_NAME = 'calculator-v1';

// Yeh files cache hongi (offline ke liye)
const FILES_TO_CACHE = [
  './',
  './index.html',
  './manifest.json'
];

// Install: files cache karo
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('📦 Files cached for offline use');
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activate: purana cache delete karo
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) =>
      Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('🗑️ Old cache deleted:', key);
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

// Fetch: pehle cache se do, internet nahi hai toh bhi chalega
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Cache mein mila? Wahi do. Nahi mila? Network se lo.
      return response || fetch(event.request).catch(() => {
        return caches.match('./index.html');
      });
    })
  );
});
