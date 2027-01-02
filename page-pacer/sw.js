const CACHE = "page-pacer-v15";
const FILES = ["./index.html", "./manifest.json", "./icons/icon-180.png?v=14", "./icons/icon-192.png?v=14", "./icons/icon-512.png?v=14", "./icons/favicon-32.png?v=14"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    // "no-cache" makes the browser check with the server instead of reusing a stale copy.
    fetch(event.request, event.request.url.startsWith(self.location.origin) ? { cache: "no-cache" } : {})
      .then((res) => {
        var copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
