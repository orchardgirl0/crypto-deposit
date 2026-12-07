const CACHE_PREFIX = 'crypto-deposit-pwa-';
const CACHE_NAME = CACHE_PREFIX + '5a8d2951421fbb0c';
const appUrl = self.registration.scope;
const indexPath = new URL('./index.html', appUrl).pathname;
const staticFiles = [
  "./",
  "./app-icons/apple-touch-icon.png",
  "./app-icons/icon-192.png",
  "./app-icons/icon-512.png",
  "./event-history.js",
  "./events/10aa317288f1eb.webp",
  "./events/121424bea0a044.webp",
  "./events/12a68943a1d345.webp",
  "./events/23145e2e3c7837.webp",
  "./events/23f076eb3d6be6.webp",
  "./events/2448336192f9ef.webp",
  "./events/2a274755dd8019.webp",
  "./events/2a64357b6a4535.webp",
  "./events/2fc3346ff00aa5.webp",
  "./events/2ffb3a02401dd0.webp",
  "./events/3fb8e5af326ab5.webp",
  "./events/41bb3ff6f1c93f.webp",
  "./events/47634a22688911.webp",
  "./events/4fb51137c2533f.webp",
  "./events/586c35d302b1b3.webp",
  "./events/5f8760a7ecafcc.webp",
  "./events/606815b1443642.webp",
  "./events/795c94d861832e.webp",
  "./events/7bb51a4622fa4f.webp",
  "./events/8512798339b72d.webp",
  "./events/8672e76e873a17.webp",
  "./events/8cb64d2919f03a.webp",
  "./events/8de322aeb27338.webp",
  "./events/93723826377177.webp",
  "./events/9c59a97a0fe12d.webp",
  "./events/a06b0cd2918bf3.webp",
  "./events/a102501e9e1a3b.webp",
  "./events/a20eca44a3422a.webp",
  "./events/a804ca481bcc3b.webp",
  "./events/a840f155a9e23f.webp",
  "./events/adc37ca93a77eb.webp",
  "./events/af42c23c362628.webp",
  "./events/b42b998aba43b3.webp",
  "./events/b8f8a222d06343.webp",
  "./events/c2e1dbcb74cd14.webp",
  "./events/c55798ec2cc0bf.webp",
  "./events/c726f3790cea1f.webp",
  "./events/cc22da8a894429.webp",
  "./events/cf79a009492649.webp",
  "./events/d0e0d7306cae43.webp",
  "./events/d411f075f65a5e.webp",
  "./events/d9ebe0bc92e724.webp",
  "./events/fba3311df9ed1d.webp",
  "./icons/amd.svg",
  "./icons/apple.svg",
  "./icons/bnb.svg",
  "./icons/btc.svg",
  "./icons/doge.svg",
  "./icons/google.svg",
  "./icons/nvidia.svg",
  "./icons/sol.svg",
  "./icons/trx.svg",
  "./icons/usdc.svg",
  "./icons/usdt.svg",
  "./icons/xrp.svg",
  "./manifest.webmanifest",
  "./qr-code.js"
];
const assetUrls = new Set(staticFiles.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([...assetUrls].map(url => new Request(url, {cache: 'reload', redirect: 'error'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  if (request.mode === 'navigate') {
    const url = new URL(request.url);
    if (url.pathname !== new URL(appUrl).pathname && url.pathname !== indexPath) return;
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        return response.redirected ? Response.redirect(response.url) : response;
      } catch {
        const cache = await caches.open(CACHE_NAME);
        const offline = await cache.match(appUrl);
        return offline && !offline.redirected ? offline : Response.error();
      }
    })());
  } else if (assetUrls.has(request.url)) {
    event.respondWith(caches.open(CACHE_NAME).then(async cache => (await cache.match(request)) || fetch(request)));
  }
});
