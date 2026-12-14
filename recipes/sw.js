// Bump this on every change so the installed app picks up the new version.
const CACHE = "recipes-v20";
const FILES = ["./index.html", "./recipes-data.js", "./meal-plan-data.js", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png"];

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

// Network first so new recipes show up right away; fall back to the cache in the kitchen with no signal.
self.addEventListener("fetch", (event) => {
  event.respondWith(
    // "no-cache" makes the browser check with the server instead of reusing a stale copy.
    fetch(event.request, event.request.url.startsWith(self.location.origin) ? { cache: "no-cache" } : {})
      .then((res) => {
        var copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
