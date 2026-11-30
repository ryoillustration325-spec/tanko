// film base movie：オフラインでも開けるように。電波が弱い時は2.5秒で手元の版を出す
var C = 'filmmovie-v10';
self.addEventListener('install', function(e){ self.skipWaiting(); e.waitUntil(caches.open(C).then(function(c){ return c.addAll(['./', 'index.html', 'manifest.webmanifest', 'mediabunny.min.mjs', 'movie-icon-180.png', 'movie-icon-192.png', 'movie-icon-512.png']); })); });
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k !== C; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener('fetch', function(e){ if (e.request.method !== 'GET') return; var req = e.request;
  if (req.url.indexOf('blob:') === 0) return;
  e.respondWith(new Promise(function(ok){ var done = false;
    var t = setTimeout(function(){ caches.match(req).then(function(c){ if (c && !done){ done = true; ok(c); } }); }, 2500);
    fetch(req, { cache:'no-cache' }).then(function(r){ var cp = r.clone(); caches.open(C).then(function(c){ c.put(req, cp); }); if (!done){ done = true; clearTimeout(t); ok(r); } })
      .catch(function(){ caches.match(req).then(function(c){ if (!done){ done = true; clearTimeout(t); ok(c || Response.error()); } }); }); })); });
