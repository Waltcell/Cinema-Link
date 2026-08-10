// Cinema List – Service Worker
const CACHE_NAME = 'cinema-list-v4';
const ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './css/calendar.css',
  './js/data.js',
  './js/db.js',
  './js/app.js',
  './js/tmdb.js',
  './js/charts.js',
  './js/relation.js',
  './js/calendar.js',
  './js/recommend.js',
  './js/dashboard.js',
  './js/worldmap.js',
  './js/era-timeline.js',
  './manifest.json',
];

// インストール時にキャッシュ
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// 古いキャッシュ削除
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// リクエスト時：キャッシュ優先、なければネットワーク
self.addEventListener('fetch', event => {
  // 外部API（TMDb、D3、Chart.js等）はネットワーク優先
  if (!event.request.url.startsWith(self.location.origin)) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }
  // ローカルファイルはキャッシュ優先
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
