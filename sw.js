// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v95";
const SHELL = ["./", "index.html", "styles.css?v=96", "app.js?v=96", "daily.js?v=96",
  "games.js?v=96", "icons.js?v=96", "anim.js?v=96", "sound.js?v=96", "learn.js?v=96", "learn2.js?v=96", "learn3.js?v=96", "ideas.js?v=96", "data.js?v=96", "explain.js?v=96", "names.js?v=96", "quotes.js?v=96", "images/manifest.js?v=96", "images/own/index.js", "notion-data.js?v=96", "series.js?v=96", "charts.js?v=96", "schools.js?v=96", "markets.js?v=96", "systems.js?v=96", "buyout.js?v=96", "savings.js?v=96", "loans.js?v=96", "tax.js?v=96", "rhymes.js?v=96", "sw-register.js?v=96", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
