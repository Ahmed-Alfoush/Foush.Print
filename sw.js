/* Foush Print service worker — v126 (MERGED worker, Option A).
   One worker per scope: this file serves the app shell AND OneSignal
   push (importScripts below). Do NOT register a separate
   OneSignalSDKWorker.js at this scope. Scope: /Foush.Print/
   The OneSignal import is wrapped in try/catch: if the CDN is
   unreachable (offline first visit, or a OneSignal outage) the
   import failure must NOT kill this worker — PWA caching works
   with or without OneSignal; push is simply absent then. */
try {
  importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
} catch (e) { /* OneSignal CDN unreachable — PWA caching still works. */ }

var CACHE_NAME = 'foush-print-v127';
var APP_SHELL = [
  './',
  'index.html',
  'config.js',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'fonts/a-suls.ttf',
  'fonts/a-thuluth.ttf',
  'fonts/af-diwani.ttf',
  'fonts/diwani-letter.ttf',
  'fonts/az-topaz.ttf',
  'fonts/abdo-free-bold.otf',
  'fonts/aldhabi.ttf',
  'fonts/milkshake.ttf',
  'fonts/joseph-sophia.ttf',
  'fonts/alex-brush.ttf',
  'fonts/amoresa.otf',
  'fonts/amoitar.ttf',
  'fonts/magnolia-script.otf',
  'fonts/gista-danes.ttf',
  'fonts/halaney-demo.otf',
  'fonts/getlles.otf',
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      /* add() per file: one missing file (e.g. a font not deployed yet)
         must not fail the whole install. */
      return Promise.all(APP_SHELL.map(function (url) {
        return cache.add(url).catch(function () { /* skip missing */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE_NAME && key.indexOf('foush-print-') === 0) {
          return caches.delete(key);
        }
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isSheetData(url) {
  /* Sheet CSV / Apps Script data: network-first, never stale-as-fresh.
     The site's own 10-minute localStorage cache 'fpd' is untouched. */
  return url.indexOf('docs.google.com') !== -1 ||
    url.indexOf('script.google.com') !== -1 ||
    url.indexOf('googleusercontent.com') !== -1 ||
    url.slice(-4) === '.csv';
}

function isOneSignal(url) {
  return url.indexOf('onesignal.com') !== -1;
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = req.url;
  if (isOneSignal(url)) return; /* never cache OneSignal */
  if (url.indexOf(self.location.origin) !== 0) return; /* pass through */

  if (isSheetData(url)) {
    /* network-first for product data */
    event.respondWith(
      fetch(req).then(function (res) { return res; }).catch(function () {
        return caches.match(req);
      })
    );
    return;
  }

  /* app shell: cache-first, then network (and populate the cache) */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, copy);
          });
        }
        return res;
      });
    })
  );
});
