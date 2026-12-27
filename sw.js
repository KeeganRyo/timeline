// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v163";
const SHELL = ["./", "index.html", "styles.css?v=164", "app.js?v=164", "share.js?v=164", "daily.js?v=164", "barang.js?v=164",
  "games.js?v=164", "icons.js?v=164", "anim.js?v=164", "sound.js?v=164", "wizlet.js?v=164", "learn.js?v=164", "learn2.js?v=164", "learn3.js?v=164", "learn4.js?v=164", "asal.js?v=164", "mudah.js?v=164", "sims.js?v=164", "i18n.js?v=164", "ideas.en.js?v=164", "ideas.js?v=164", "paths.js?v=164", "data.js?v=164", "explain.js?v=164", "names.js?v=164", "quotes.js?v=164", "images/manifest.js?v=164", "images/own/index.js", "notion-data.js?v=164", "series.js?v=164", "charts.js?v=164", "schools.js?v=164", "markets.js?v=164", "systems.js?v=164", "buyout.js?v=164", "kalkulator.js?v=164", "rhymes.js?v=164", "sw-register.js?v=164", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
