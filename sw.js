const CACHE='stock-control-v51-product-picker-custom-images';
const FILES=['./','./index.html','./styles.css?v=51','./app.js?v=51','./cloud.js?v=51','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png',
'./assets/two-stroke-500ml.webp?v=51','./assets/petromark-two-stroke-20l.webp?v=51','./assets/nylon-line.webp?v=51','./assets/nylon-line-5m.webp?v=51','./assets/toilet-roll-single.webp?v=51',
'./assets/pine-gel-5l.webp?v=51','./assets/pine-gel-20l.webp?v=51','./assets/non-selective-20l.webp?v=51',
'./assets/non-selective-1l.webp?v=51','./assets/selective-20l.webp?v=51','./assets/selective-5l.webp?v=51',
'./assets/bleach-5l.webp?v=51','./assets/bleach-20l.webp?v=51','./assets/toilet-paper.webp?v=51','./assets/black-bags.webp?v=51',
'./assets/rake.webp?v=51','./assets/broom.webp?v=51','./assets/mop.webp?v=51','./assets/broom-sticks.webp?v=51',
'./assets/broom-head.webp?v=51',
'./assets/all-purpose-cleaner-20l.webp?v=51',
'./assets/all-purpose-cleaner-5l.webp?v=51',
'./assets/tile-cleaner-20l.webp?v=51',
'./assets/tile-cleaner-5l.webp?v=51',
'./assets/mop-head.webp?v=51',
'./assets/dish-washing-liquid-20l.webp?v=51',
'./assets/dish-washing-liquid-5l.webp?v=51',
'./assets/hand-soap-20l.webp?v=51',
'./assets/hand-soap-5l.webp?v=51',
'./assets/a660-turf-adhesive.webp?v=51',
'./assets/oilcap-25l.webp?v=51',
'./assets/outpace-flowable-5l.webp?v=51',
'./assets/viroaxe-5l.webp?v=51',
'./assets/starbug-5l.webp?v=51',
'./assets/cypermethrin-1l.webp?v=51',
'./assets/hth-clear4weeks-12kg.webp?v=51',
'./assets/black-sanitiser.webp?v=51',
'./assets/custom-template-container-small.webp?v=51',
'./assets/custom-template-container-large.webp?v=51',
'./assets/custom-template-bucket-small.webp?v=51',
'./assets/custom-template-bucket-large.webp?v=51',
'./assets/custom-template-bottle-1l.webp?v=51',
'./assets/custom-template-bottle-500ml.webp?v=51'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('stock-control-') && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

const SHARE_CACHE = 'stock-screenshot-inbox';
const SHARE_MAX_AGE = 60 * 60 * 1000;

async function receiveScreenshot(request) {
  const destination = new URL('./index.html', self.registration.scope);
  destination.searchParams.set('shared', 'invalid');
  try {
    const form = await request.formData();
    const files = form.getAll('screenshot');
    const file = files[0];
    if (files.length !== 1 || !(file instanceof Blob) || !/^image\/(png|jpeg|webp)$/.test(file.type)
        || !file.size || file.size > 12 * 1024 * 1024) return Response.redirect(destination, 303);

    const cache = await caches.open(SHARE_CACHE);
    const now = Date.now();
    await Promise.all((await cache.keys()).map(async key => {
      const entry = await cache.match(key);
      if (now - Number(entry?.headers.get('x-stock-shared-at')) > SHARE_MAX_AGE) await cache.delete(key);
    }));
    const id = crypto.randomUUID();
    const imageKey = new URL('./shared-image/' + id, self.registration.scope);
    await cache.put(imageKey, new Response(file, {headers: {
      'Content-Type': file.type, 'x-stock-shared-at': String(now)
    }}));
    destination.searchParams.set('shared', id);
  } catch {
    destination.searchParams.set('shared', 'unavailable');
  }
  return Response.redirect(destination, 303);
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method === 'POST' && request.url === new URL('./share-screenshot', self.registration.scope).href) {
    event.respondWith(receiveScreenshot(request));
    return;
  }
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request, {cache: 'no-cache'});
        if (response.ok) return response;
      } catch {
        // Use the bundled shell when the network is unavailable.
      }
      return (await cache.match('./index.html')) || Response.error();
    }
    return (await cache.match(request)) || fetch(request);
  })());
});
