const prefix = 'myschool:' + self.registration.scope + ':';
const cacheName = prefix + 'f74ac5b36c5f1a43';
const files = ["assets/exceljs.min-B1CIT-eb.js","assets/html2canvas.esm-B0tyYwQk.js","assets/index-C5HL0oC3.css","assets/index-DXrtrFKx.js","assets/index.es-Ccrprvi1.js","assets/jspdf.es.min-CKhvFB-T.js","assets/pdf-CIFzrehN.js","assets/pdf.worker-ByF8NTMy.mjs","assets/pdf.worker-CYBvySER.js","assets/purify.es-BKvm9NlY.js","assets/raleway-cyrillic-ext-wght-normal-Dc5xu4We.woff2","assets/raleway-cyrillic-wght-normal-B0Yo_ULV.woff2","assets/raleway-latin-ext-wght-normal-CwtNDoQR.woff2","assets/raleway-latin-wght-normal-CSF1BaNN.woff2","assets/raleway-vietnamese-wght-normal-wikBsL6_.woff2","assets/read-excel-file-AAFsfOYm.js","icons/app-192.png","icons/app-512.png","icons/apple-touch-icon.png","icons/maskable-512.png","index.html","manifest.webmanifest"];
const addresses = new Set(files.map(file => new URL(file, self.registration.scope).href));
const index = new URL('index.html', self.registration.scope).href;

self.addEventListener('install', event => {
  const requests = [...addresses].map(address => new Request(address, { cache: 'reload' }));
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(requests)));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (!url.href.startsWith(self.registration.scope)) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(caches.open(cacheName).then(async cache => await cache.match(index) || fetch(event.request)));
  } else if (addresses.has(url.href)) {
    event.respondWith(caches.open(cacheName).then(async cache => await cache.match(url.href) || fetch(event.request)));
  }
});
