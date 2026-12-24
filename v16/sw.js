// Change the release suffix when publishing updated files.
const cacheName = 'cr-v16-shell-1:' + self.registration.scope;
const appRoot = self.registration.scope;
const appFiles = ['index.html', 'config.js', 'engine.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const staticUrls = new Set(appFiles.map(file => new URL(file, appRoot).href));

self.addEventListener('install', event => {
    event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...staticUrls].map(url => new Request(url, {cache: 'reload'})))));
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        for (const key of await caches.keys()) {
            if (key.startsWith('cr-v16-shell-') && key.endsWith(':' + appRoot) && key !== cacheName) {
                await caches.delete(key);
            }
        }
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', event => {
    const {request} = event;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    const shell = request.mode === 'navigate' &&
        (url.href.split(/[?#]/)[0] === appRoot || url.href.split(/[?#]/)[0] === new URL('index.html', appRoot).href);
    if (!shell && !staticUrls.has(url.href)) return;
    event.respondWith((async () => {
        try {
            return await fetch(request, {cache: 'no-cache'});
        } catch {
            const cache = await caches.open(cacheName);
            return await cache.match(shell ? new URL('index.html', appRoot).href : url.href) || Response.error();
        }
    })());
});
