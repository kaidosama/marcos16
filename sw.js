// Mude a versão ao publicar uma atualização
const CACHE = 'ide-v4.3';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './screenshot-wide.png',
  './screenshot-mobile.png'
];
const LIBS = [
  'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await Promise.allSettled(SHELL.map(u => c.add(u)));
    await Promise.allSettled(LIBS.map(u => c.add(u)));
    await self.skipWaiting();
  }));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('ide-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Responde do cache e atualiza em segundo plano
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (!url.protocol.startsWith('http')) return;
  if (req.method !== 'GET' || (url.origin !== location.origin && !LIBS.includes(req.url))) return;
  const page = req.mode === 'navigate';
  const key = page ? url.origin + url.pathname : req;
  const cached = caches.match(key);
  const network = fetch(req).then(async res => {
    if (res.ok || res.type === 'opaque') {
      const copy = res.clone();
      await (await caches.open(CACHE)).put(key, copy);
    }
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  e.respondWith(cached.then(hit => hit || network.catch(() => page ? caches.match('./index.html') : Response.error())));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow('./index.html'));
});
