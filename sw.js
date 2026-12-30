// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v180";
const SHELL = ["./", "index.html", "styles.css?v=181", "app.js?v=181", "share.js?v=181", "daily.js?v=181", "barang.js?v=181",
  "games.js?v=181", "icons.js?v=181", "anim.js?v=181", "sound.js?v=181", "wizlet.js?v=181", "kota.js?v=181", "learn.js?v=181", "learn2.js?v=181", "learn3.js?v=181", "learn4.js?v=181", "asal.js?v=181", "dunia.js?v=181", "mudah.js?v=181", "sims.js?v=181", "i18n.js?v=181", "ideas.en.js?v=181", "ideas.js?v=181", "paths.js?v=181", "data.js?v=181", "explain.js?v=181", "names.js?v=181", "quotes.js?v=181", "images/manifest.js?v=181", "images/own/index.js", "notion-data.js?v=181", "series.js?v=181", "charts.js?v=181", "schools.js?v=181", "markets.js?v=181", "systems.js?v=181", "buyout.js?v=181", "kalkulator.js?v=181", "rhymes.js?v=181", "sw-register.js?v=181", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
// hanya file milik situs ini yang disimpan untuk offline

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return; // ubin peta dan tautan luar: biarkan browser yang mengurus
  e.respondWith(
    fetch(req, { cache: "no-cache" })
      .then(r => {
        if (r.ok && (r.type === "basic" || r.type === "cors")) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
        return r;
      })
      .catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
