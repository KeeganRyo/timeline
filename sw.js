// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v97";
const SHELL = ["./", "index.html", "styles.css?v=98", "app.js?v=98", "daily.js?v=98",
  "games.js?v=98", "icons.js?v=98", "anim.js?v=98", "sound.js?v=98", "learn.js?v=98", "learn2.js?v=98", "learn3.js?v=98", "ideas.js?v=98", "data.js?v=98", "explain.js?v=98", "names.js?v=98", "quotes.js?v=98", "images/manifest.js?v=98", "images/own/index.js", "notion-data.js?v=98", "series.js?v=98", "charts.js?v=98", "schools.js?v=98", "markets.js?v=98", "systems.js?v=98", "buyout.js?v=98", "savings.js?v=98", "loans.js?v=98", "tax.js?v=98", "rhymes.js?v=98", "sw-register.js?v=98", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
