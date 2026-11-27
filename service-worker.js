/* ============================================================
   Service worker — "install it to the home screen and it opens without a network"

   What it is allowed to touch:
   - GET requests to this origin only. Everything else (in particular the
     POST to a model provider, when the reader brings their own key) passes
     straight through, untouched and uncached.
   - The core files, precached at install, so the first screen paints offline.
   - Region packs, cached the first time they are downloaded, so a pack also
     survives a cleared cache.

   CACHE must carry the same version token as the ?v= on the assets in
   index.html; tools/validate-data.mjs fails the build if the two drift apart.
   ============================================================ */

var CACHE = 'ec-20261126d12';

var PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles.css?v=20261126d12',
  './favicon.svg?v=20261126d12',
  './data.js?v=20261126d12',
  './events.js?v=20261126d12',
  './event-tips.js?v=20261126d12',
  './local-lines.js?v=20261126d12',
  './packs-index.js?v=20261126d12',
  './marks.js?v=20261126d12',
  './app.js?v=20261126d12',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (cache) {
      // one missing file must not abort the whole install
      return Promise.all(PRECACHE.map(function (url) {
        return cache.add(url).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;                       // the provider POST is not ours
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;         // never wrap third parties

  // a navigation goes to the shell, so a cold offline start still opens the app
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).catch(function () {
        return caches.match('./index.html', { ignoreSearch: true });
      })
    );
    return;
  }

  /* Exact match on purpose: an ignoreSearch match would hand back last week's
     stylesheet after a version bump, and the reader would have to reinstall the
     app to see a change. New ?v= means a cache miss, which is the point. */
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
