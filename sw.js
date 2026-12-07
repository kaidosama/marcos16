importScripts('https://googleapis.com');

const CACHE = "ide-opensource-v5-2";
const offlineFallbackPage = "./index.html";

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then((cache) => {
           return cache.addAll([
        './',
        './index.html',
        './manifest.json',
        './vendor/peerjs.min.js',
        './vendor/qrcode.min.js',
        './icon-192.png',
        './icon-512.png'
      ]);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

if (workbox && workbox.navigationPreload && workbox.navigationPreload.isSupported()) {
  workbox.navigationPreload.enable();
}

self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const preloadResp = await event.preloadResponse;
        if (preloadResp) {
          return preloadResp;
        }
        const networkResp = await fetch(event.request);
        return networkResp;
      } catch (error) {
        const cache = await caches.open(CACHE);
        const cachedResp = await cache.match(offlineFallbackPage);
        return cachedResp;
      }
    })());
  }
});

// Suporte a Notificações Push (PWABuilder)
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.text() : 'Nova meditação diária disponível no IDE Púlpito!';
  event.waitUntil(
    self.registration.showNotification('📖 IDE Open Source', {
      body: data,
      icon: './icon-192.png',
      badge: './icon-192.png'
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('./index.html')
  );
});

// Suporte a Sincronização em Segundo Plano (Background & Periodic Sync)
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-sermons') {
    event.waitUntil(Promise.resolve());
  }
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'daily-verse-sync') {
    event.waitUntil(Promise.resolve());
  }
});
