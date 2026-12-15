// ホーム画面から開くためのService Worker。
// 方針: 売上データ（Googleスプレッドシート）は一切キャッシュしない。
// このサイト内の画面ファイルだけ「まずネットから取り、つながらない時だけ前回の分を使う」。
// 画面を直したら CACHE_VERSION を上げる必要はない（毎回ネットを先に見るため）。
const CACHE_VERSION = 'dashboard-shell-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  // 別サイト（売上データ等）とGET以外はブラウザに任せる
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // このアプリの範囲外（同じドメインの別ページ）も触らない
  if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
