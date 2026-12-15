/* Megan's Library: saved copy on the phone.
   Library pages and book lists: try the internet first, but if it hasn't answered in
   2 seconds, open the saved copy instead. The internet copy still finishes in the
   background and is saved, so new books show up by the next open at the latest.
   Covers: once loaded, kept and shown straight from the phone.
   Everything else on the site (the moon page, Afford It, Page Pacer, Work Countdown)
   is left alone. */
const CACHE = 'library-v25';
const PAGES = [
  'all-books.html', '2026-reading-stats.html', 'library.html', 'series-tracker.html', 'book-club.html', 'quests.html', 'adaptations.html', 'releases.html',
  'library-tabbar.js', 'reading-data.js', 'owned-books-data.js', 'book-club-data.js', 'quests-data.js', 'adaptations-data.js', 'releases-data.js',
  'app-icons/library.webmanifest', 'app-icons/library-180.png', 'app-icons/library-192.png'
];
const WAIT_MS = 2000;
let slowUntil = 0;   // after one slow answer, use saved copies straight away for a few seconds
const root = new URL('./', self.location).href;
const isPage = path => PAGES.includes(path);
const isCover = path => /\.(jpe?g|png|webp|gif)$/i.test(path) && !/^(budget|page-pacer|work-countdown|app-icons)\//.test(path);

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(PAGES)).then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('library-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(root)) return;
  const url = new URL(e.request.url);
  const path = url.pathname.slice(new URL(root).pathname.length);
  const key = root + path;   // ?view=series etc. share one saved page

  if (isPage(path)) {
    const fresh = fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
      return res;
    });
    e.waitUntil(fresh.catch(() => {}));
    e.respondWith(new Promise(resolve => {
      let done = false;
      const finish = r => { if (!done && r) { done = true; resolve(r); } };
      const fallback = () => caches.match(key).then(saved => saved ? finish(saved) : fresh.then(finish, () => finish(Response.error())));
      const slow = () => { slowUntil = Date.now() + 10000; fallback(); };
      const timer = setTimeout(slow, Date.now() < slowUntil ? 0 : WAIT_MS);
      fresh.then(res => { clearTimeout(timer); finish(res); }, () => { clearTimeout(timer); slow(); });
    }));
    return;
  }

  if (isCover(path)) {
    e.respondWith(caches.match(key).then(saved => saved || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
      return res;
    })));
  }
});
