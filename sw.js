const F=['./','index.html','manifest.webmanifest','icon.png','icon192.png','privacy.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open('lp13').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
