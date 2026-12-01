const CACHE='stock-control-v61-black-bag-images';
const FILES=['./','./index.html','./styles.css?v=61','./app.js?v=61','./cloud.js?v=61','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png',
'./assets/two-stroke-500ml.webp?v=61','./assets/petromark-two-stroke-20l.webp?v=61','./assets/nylon-line.webp?v=61','./assets/nylon-line-5m.webp?v=61','./assets/toilet-roll-single.webp?v=61',
'./assets/pine-gel-5l.webp?v=61','./assets/pine-gel-20l.webp?v=61','./assets/non-selective-20l.webp?v=61',
'./assets/non-selective-1l.webp?v=61','./assets/selective-20l.webp?v=61','./assets/selective-5l.webp?v=61',
'./assets/bleach-5l.webp?v=61','./assets/bleach-20l.webp?v=61','./assets/toilet-paper.webp?v=61','./assets/black-bags.webp?v=61',
'./assets/black-bag-single.webp?v=61',
'./assets/rake.webp?v=61','./assets/broom.webp?v=61','./assets/mop.webp?v=61','./assets/broom-sticks.webp?v=61',
'./assets/broom-head.webp?v=61',
'./assets/all-purpose-cleaner-20l.webp?v=61',
'./assets/all-purpose-cleaner-5l.webp?v=61',
'./assets/tile-cleaner-20l.webp?v=61',
'./assets/tile-cleaner-5l.webp?v=61',
'./assets/mop-head.webp?v=61',
'./assets/dish-washing-liquid-20l.webp?v=61',
'./assets/dish-washing-liquid-5l.webp?v=61',
'./assets/hand-soap-20l.webp?v=61',
'./assets/hand-soap-5l.webp?v=61',
'./assets/a660-turf-adhesive.webp?v=61',
'./assets/oilcap-25l.webp?v=61',
'./assets/outpace-flowable-5l.webp?v=61',
'./assets/viroaxe-5l.webp?v=61',
'./assets/starbug-5l.webp?v=61',
'./assets/cypermethrin-1l.webp?v=61',
'./assets/hth-clear4weeks-12kg.webp?v=61',
'./assets/black-sanitiser.webp?v=61',
'./assets/custom-template-container-small.webp?v=61',
'./assets/custom-template-container-large.webp?v=61',
'./assets/custom-template-bucket-small.webp?v=61',
'./assets/custom-template-bucket-large.webp?v=61',
'./assets/custom-template-bottle-1l.webp?v=61',
'./assets/custom-template-bottle-500ml.webp?v=61'];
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
    const text = String(form.get('text') || '').trim();
    const sharedUrl = String(form.get('url') || '').trim();
    const title = String(form.get('title') || '').trim();
    const message = [text || (!sharedUrl ? title : ''), sharedUrl].filter(Boolean).join('\n').trim();

    if (files.length > 1 || (file && (!(file instanceof Blob) || !/^image\/(png|jpeg|webp)$/.test(file.type)
        || !file.size || file.size > 12 * 1024 * 1024)) || (!message && !file) || message.length > 6000) {
      return Response.redirect(destination, 303);
    }

    const cache = await caches.open(SHARE_CACHE);
    const now = Date.now();
    await Promise.all((await cache.keys()).map(async key => {
      const entry = await cache.match(key);
      if (now - Number(entry?.headers.get('x-stock-shared-at')) > SHARE_MAX_AGE) await cache.delete(key);
    }));
    const id = crypto.randomUUID();
    if (message) {
      const textKey = new URL('./shared-text/' + id, self.registration.scope);
      await cache.put(textKey, new Response(message, {headers: {
        'Content-Type': 'text/plain;charset=utf-8', 'x-stock-shared-at': String(now)
      }}));
    }
    if (file) {
      const imageKey = new URL('./shared-image/' + id, self.registration.scope);
      await cache.put(imageKey, new Response(file, {headers: {
        'Content-Type': file.type, 'x-stock-shared-at': String(now)
      }}));
    }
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
