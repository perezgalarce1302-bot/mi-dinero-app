// Cloud uses live authenticated data. Retire the previous offline cache worker.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    // Only remove caches specifically identified as belonging to Mi Dinero.
    for (const name of await caches.keys()) {
      if (/^mi[-_ ]?dinero/i.test(name)) await caches.delete(name);
    }
    await self.registration.unregister();
  })());
});
