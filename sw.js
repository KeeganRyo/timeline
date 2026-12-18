// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v88";
const SHELL = ["./", "index.html", "styles.css?v=89", "app.js?v=89",
  "games.js?v=89", "icons.js?v=89", "anim.js?v=89", "sound.js?v=89", "learn.js?v=89", "learn2.js?v=89", "learn3.js?v=89", "ideas.js?v=89", "data.js?v=89", "explain.js?v=89", "names.js?v=89", "quotes.js?v=89", "images/manifest.js?v=89", "images/own/index.js", "notion-data.js?v=89", "series.js?v=89", "charts.js?v=89", "schools.js?v=89", "markets.js?v=89", "systems.js?v=89", "buyout.js?v=89", "savings.js?v=89", "loans.js?v=89", "tax.js?v=89", "rhymes.js?v=89", "sw-register.js?v=89", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
