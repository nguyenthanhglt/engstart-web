/* EngStart PWA Service Worker v87 — Safe network-first so updates always apply immediately */
const CACHE_NAME = 'nt-engstart-pwa-v87';

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith('nt-engstart-pwa-') && k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch { return; }

  // Never intercept cross-origin, Vercel APIs, or Vercel Analytics
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/_vercel/')) return;

  // Keep range requests, user-supplied URLs and private responses out of the cache.
  if (req.headers.has('range') || req.headers.has('authorization')) return;
  const page = req.mode === 'navigate' && ['/', '/index.html', '/index'].includes(url.pathname);
  if (!page && !/^\/(js|css|assets)\//.test(url.pathname) && url.pathname !== '/manifest.json') return;
  if (page && url.search) return;
  const requestKey = page ? '/' : req;
  const result = fetch(req, { cache: page ? 'no-cache' : 'default' });
  event.waitUntil(result.then(res => {
    if (res.status === 200 && res.type === 'basic' && !res.redirected &&
        !/private|no-store/i.test(res.headers.get('Cache-Control') || '')) {
      const copy = res.clone();
      return caches.open(CACHE_NAME).then(cache => cache.put(requestKey, copy));
    }
  }).catch(() => {}));
  event.respondWith(result.catch(async () => {
    const cache = await caches.open(CACHE_NAME);
    return (await cache.match(requestKey)) || new Response('Bạn đang ngoại tuyến.', { status: 503 });
  }));
});
