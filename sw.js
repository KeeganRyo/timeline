// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v92";
const SHELL = ["./", "index.html", "styles.css?v=93", "app.js?v=93",
  "games.js?v=93", "icons.js?v=93", "anim.js?v=93", "sound.js?v=93", "learn.js?v=93", "learn2.js?v=93", "learn3.js?v=93", "ideas.js?v=93", "data.js?v=93", "explain.js?v=93", "names.js?v=93", "quotes.js?v=93", "images/manifest.js?v=93", "images/own/index.js", "notion-data.js?v=93", "series.js?v=93", "charts.js?v=93", "schools.js?v=93", "markets.js?v=93", "systems.js?v=93", "buyout.js?v=93", "savings.js?v=93", "loans.js?v=93", "tax.js?v=93", "rhymes.js?v=93", "sw-register.js?v=93", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
