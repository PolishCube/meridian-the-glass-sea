importScripts('./art.js');
const prefix = 'meridian-glass-sea-';
const version = prefix + '2';
const shell = ['./', './index.html', './manifest.webmanifest', './style.css', './game.js', './story.js',
  './film.js', './scenes.js', './bench.js', './mission.js', './art.js', './icon-180.png', './icon-192.png', './icon-512.png', ...images];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(
    shell.map(path => new Request(new URL(path, self.registration.scope), {cache:'reload'}))
  )));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    const hit = await cache.match(request, {ignoreSearch:true});
    return hit || fetch(request);
  })());
});

