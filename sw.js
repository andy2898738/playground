const CACHE_NAME = "game-world-tower-v191";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json?v=2",
  "./icons/icon-192.png?v=2",
  "./icons/icon-512.png?v=2",
  "./icons/favicon-64.png?v=2",
  "./icons/login-hero-hd.jpg?v=2",
  "./shared/tower-ui.css",
  "./shared/tower-icons.js",
  "./shared/tower-airship.js",
  "./dragon-gate/",
  "./dragon-gate/index.html",
  "./dragon-gate/styles.css?v=7",
  "./dragon-gate/game.js?v=12",
  "./survival-camp/",
  "./survival-camp/index.html",
  "./survival-camp/styles.css?v=40",
  "./survival-camp/camp.bundle.js?v=179",
  "./survival-camp/assets/camp_1f.jpg",
  "./survival-camp/assets/rummikub_2f.jpg",
  "./survival-camp/assets/dragongate_3f.jpg",
  "./survival-camp/assets/sudoku_4f.jpg",
  "./sudoku/",
  "./sudoku/index.html",
  "./sudoku/styles.css?v=9",
  "./sudoku/game.js?v=14",
  "./kart-island/",
  "./kart-island/index.html",
  "./kart-island/styles.css?v=4",
  "./kart-island/kart.bundle.js?v=44",
  "./blackjack-island/",
  "./blackjack-island/index.html",
  "./blackjack-island/bj.bundle.js?v=8",
  "./soccer-island/",
  "./soccer-island/index.html",
  "./shaft-island/",
  "./shaft-island/index.html"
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

// 採用 Network-First（網路優先 + 強制向伺服器驗證最新檔，避免手機吃到 GitHub Pages 10 分鐘 HTTP 快取）
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req, { cache: "no-cache" })
      .catch(() => fetch(req))
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === "navigate") return caches.match("./index.html");
          return Response.error();
        })
      )
  );
});
