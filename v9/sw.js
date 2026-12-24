/* جَنَّة القرءان — Service Worker: العمل بدون إنترنت
   النسخة بتتغيّر مع كل تحديث للملف، والكاش القديم بيتشال لوحده. */
var V = 'jannat-v9-20261225-1';
var AUDIO = 'jn-audio-v1';
var KEEP = [V, AUDIO];

var CORE = [
  './',
  'index.html',
  'salah.html',
  'ayah.html',
  'daftar.html',
  'zakat.html',
  'offline.html',
  'janna-theme.css',
  'sami-colors.css',
  'manifest.webmanifest',
  'js/i18n-v9.js',
  'js/hero-inject.js',
  'js/sw-update.js',
  'js/build-check.js',
  'js/ayah-day.js',
  'design/theme.js',
  'design/hero-ayah.js',
  'i18n/en.js',
  'i18n/apply.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(V).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return KEEP.indexOf(k) < 0; }).map(function (k) {
        return caches.delete(k);
      }));
    })
    .then(function () { return self.clients.claim(); })
    .then(function () {
      return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
        list.forEach(function (c) { try { c.postMessage({ type: 'sw-activated', v: V }); } catch (err) {} });
      });
    })
  );
});

self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'skip-waiting') { self.skipWaiting(); }
});

function isStatic(u) {
  return /\.(?:css|js|png|jpg|jpeg|webp|svg|woff2?|ttf|json|webmanifest)$/i.test(u.pathname);
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') { return; }

  var u;
  try { u = new URL(req.url); } catch (err) { return; }

  /* مش بنتدخّل في أي مصدر خارجي، ولا في طلبات الصوت اللي فيها range. */
  if (u.origin !== location.origin) { return; }
  if (req.headers.get('range')) { return; }

  /* الصوت: كاش أولًا، عشان التلاوة تشتغل أوفلاين بعد أول تشغيل. */
  if (/\.mp3$/i.test(u.pathname)) {
    e.respondWith(
      caches.open(AUDIO).then(function (c) {
        return c.match(req, { ignoreSearch: true }).then(function (hit) {
          if (hit) { return hit; }
          return fetch(req).then(function (res) {
            if (res && res.ok) { c.put(req, res.clone()).catch(function () {}); }
            return res;
          });
        });
      })
    );
    return;
  }

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        var cp = res.clone();
        caches.open(V).then(function (c) { c.put(req, cp); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match('offline.html').then(function (off) {
            return off || caches.match('./');
          });
        });
      })
    );
    return;
  }

  if (isStatic(u)) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        var net = fetch(req).then(function (res) {
          if (res && res.ok) {
            var cp = res.clone();
            caches.open(V).then(function (c) { c.put(req, cp); });
          }
          return res;
        }).catch(function () { return hit; });
        return hit || net;
      })
    );
  }
});
