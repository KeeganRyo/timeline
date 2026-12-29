// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v178";
const SHELL = ["./", "index.html", "styles.css?v=179", "app.js?v=179", "share.js?v=179", "daily.js?v=179", "barang.js?v=179",
  "games.js?v=179", "icons.js?v=179", "anim.js?v=179", "sound.js?v=179", "wizlet.js?v=179", "kota.js?v=179", "learn.js?v=179", "learn2.js?v=179", "learn3.js?v=179", "learn4.js?v=179", "asal.js?v=179", "dunia.js?v=179", "mudah.js?v=179", "sims.js?v=179", "i18n.js?v=179", "ideas.en.js?v=179", "ideas.js?v=179", "paths.js?v=179", "data.js?v=179", "explain.js?v=179", "names.js?v=179", "quotes.js?v=179", "images/manifest.js?v=179", "images/own/index.js", "notion-data.js?v=179", "series.js?v=179", "charts.js?v=179", "schools.js?v=179", "markets.js?v=179", "systems.js?v=179", "buyout.js?v=179", "kalkulator.js?v=179", "rhymes.js?v=179", "sw-register.js?v=179", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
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
