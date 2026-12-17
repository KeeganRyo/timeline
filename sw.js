// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v78";
const SHELL = ["./", "index.html", "styles.css?v=79", "app.js?v=79",
  "games.js?v=79", "icons.js?v=79", "sound.js?v=79", "learn.js?v=79", "learn2.js?v=79", "learn3.js?v=79", "ideas.js?v=79", "data.js?v=79", "explain.js?v=79", "names.js?v=79", "quotes.js?v=79", "images/manifest.js?v=79", "images/own/index.js", "notion-data.js?v=79", "series.js?v=79", "charts.js?v=79", "schools.js?v=79", "markets.js?v=79", "systems.js?v=79", "buyout.js?v=79", "savings.js?v=79", "loans.js?v=79", "tax.js?v=79", "rhymes.js?v=79", "sw-register.js?v=79", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
