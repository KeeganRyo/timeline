// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v66";
const SHELL = ["./", "index.html", "styles.css?v=67", "app.js?v=67",
  "games.js?v=67", "icons.js?v=67", "sound.js?v=67", "learn.js?v=67", "learn2.js?v=67", "data.js?v=67", "explain.js?v=67", "names.js?v=67", "quotes.js?v=67", "images/manifest.js?v=67", "notion-data.js?v=67", "series.js?v=67", "charts.js?v=67", "schools.js?v=67", "markets.js?v=67", "systems.js?v=67", "buyout.js?v=67", "savings.js?v=67", "loans.js?v=67", "tax.js?v=67", "rhymes.js?v=67", "sw-register.js?v=67", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
