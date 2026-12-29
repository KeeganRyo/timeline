// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v177";
const SHELL = ["./", "index.html", "styles.css?v=178", "app.js?v=178", "share.js?v=178", "daily.js?v=178", "barang.js?v=178",
  "games.js?v=178", "icons.js?v=178", "anim.js?v=178", "sound.js?v=178", "wizlet.js?v=178", "kota.js?v=178", "learn.js?v=178", "learn2.js?v=178", "learn3.js?v=178", "learn4.js?v=178", "asal.js?v=178", "dunia.js?v=178", "mudah.js?v=178", "sims.js?v=178", "i18n.js?v=178", "ideas.en.js?v=178", "ideas.js?v=178", "paths.js?v=178", "data.js?v=178", "explain.js?v=178", "names.js?v=178", "quotes.js?v=178", "images/manifest.js?v=178", "images/own/index.js", "notion-data.js?v=178", "series.js?v=178", "charts.js?v=178", "schools.js?v=178", "markets.js?v=178", "systems.js?v=178", "buyout.js?v=178", "kalkulator.js?v=178", "rhymes.js?v=178", "sw-register.js?v=178", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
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
