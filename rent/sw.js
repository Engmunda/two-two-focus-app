// The rentals app moved to /two-two-focus-rentals/. Remove this old worker and its cache.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ttf-rent-')).map(k => caches.delete(k)))).then(() => self.registration.unregister())));
