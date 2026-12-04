const CACHE_NAME = "game-world-tower-v21";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json?v=2",
  "./island-world.bundle.js?v=1",
  "./icons/icon-192.png?v=2",
  "./icons/icon-512.png?v=2",
  "./icons/favicon-64.png?v=2",
  "./dragon-gate/",
  "./dragon-gate/index.html",
  "./dragon-gate/styles.css?v=3",
  "./dragon-gate/game.js?v=3",
  "./survival-camp/",
  "./survival-camp/index.html",
  "./survival-camp/styles.css?v=2",
  "./survival-camp/camp.bundle.js?v=8"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// 採用 Network-First（網路優先）：每次開啟皆優先取得最新線上版本，斷網時才退回快取
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
  );
});
