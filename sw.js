// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v179";
const SHELL = ["./", "index.html", "styles.css?v=180", "app.js?v=180", "share.js?v=180", "daily.js?v=180", "barang.js?v=180",
  "games.js?v=180", "icons.js?v=180", "anim.js?v=180", "sound.js?v=180", "wizlet.js?v=180", "kota.js?v=180", "learn.js?v=180", "learn2.js?v=180", "learn3.js?v=180", "learn4.js?v=180", "asal.js?v=180", "dunia.js?v=180", "mudah.js?v=180", "sims.js?v=180", "i18n.js?v=180", "ideas.en.js?v=180", "ideas.js?v=180", "paths.js?v=180", "data.js?v=180", "explain.js?v=180", "names.js?v=180", "quotes.js?v=180", "images/manifest.js?v=180", "images/own/index.js", "notion-data.js?v=180", "series.js?v=180", "charts.js?v=180", "schools.js?v=180", "markets.js?v=180", "systems.js?v=180", "buyout.js?v=180", "kalkulator.js?v=180", "rhymes.js?v=180", "sw-register.js?v=180", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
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
