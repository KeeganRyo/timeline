// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v74";
const SHELL = ["./", "index.html", "styles.css?v=75", "app.js?v=75",
  "games.js?v=75", "icons.js?v=75", "sound.js?v=75", "learn.js?v=75", "learn2.js?v=75", "learn3.js?v=75", "data.js?v=75", "explain.js?v=75", "names.js?v=75", "quotes.js?v=75", "images/manifest.js?v=75", "images/own/index.js", "notion-data.js?v=75", "series.js?v=75", "charts.js?v=75", "schools.js?v=75", "markets.js?v=75", "systems.js?v=75", "buyout.js?v=75", "savings.js?v=75", "loans.js?v=75", "tax.js?v=75", "rhymes.js?v=75", "sw-register.js?v=75", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
