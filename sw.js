// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v79";
const SHELL = ["./", "index.html", "styles.css?v=80", "app.js?v=80",
  "games.js?v=80", "icons.js?v=80", "sound.js?v=80", "learn.js?v=80", "learn2.js?v=80", "learn3.js?v=80", "ideas.js?v=80", "data.js?v=80", "explain.js?v=80", "names.js?v=80", "quotes.js?v=80", "images/manifest.js?v=80", "images/own/index.js", "notion-data.js?v=80", "series.js?v=80", "charts.js?v=80", "schools.js?v=80", "markets.js?v=80", "systems.js?v=80", "buyout.js?v=80", "savings.js?v=80", "loans.js?v=80", "tax.js?v=80", "rhymes.js?v=80", "sw-register.js?v=80", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
