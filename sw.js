// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v164";
const SHELL = ["./", "index.html", "styles.css?v=165", "app.js?v=165", "share.js?v=165", "daily.js?v=165", "barang.js?v=165",
  "games.js?v=165", "icons.js?v=165", "anim.js?v=165", "sound.js?v=165", "wizlet.js?v=165", "learn.js?v=165", "learn2.js?v=165", "learn3.js?v=165", "learn4.js?v=165", "asal.js?v=165", "mudah.js?v=165", "sims.js?v=165", "i18n.js?v=165", "ideas.en.js?v=165", "ideas.js?v=165", "paths.js?v=165", "data.js?v=165", "explain.js?v=165", "names.js?v=165", "quotes.js?v=165", "images/manifest.js?v=165", "images/own/index.js", "notion-data.js?v=165", "series.js?v=165", "charts.js?v=165", "schools.js?v=165", "markets.js?v=165", "systems.js?v=165", "buyout.js?v=165", "kalkulator.js?v=165", "rhymes.js?v=165", "sw-register.js?v=165", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
// hanya file milik situs ini dan font Google yang disimpan untuk offline
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin, font = FONT_HOSTS.includes(url.hostname);
  if (!own && !font) return; // ubin peta dan tautan luar: biarkan browser yang mengurus
  e.respondWith(
    fetch(req, { cache: "no-cache" })
      .then(r => {
        if ((r.ok && (r.type === "basic" || r.type === "cors")) || (font && r.type === "opaque")) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
        return r;
      })
      .catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
