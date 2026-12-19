// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v93";
const SHELL = ["./", "index.html", "styles.css?v=94", "app.js?v=94", "daily.js?v=94",
  "games.js?v=94", "icons.js?v=94", "anim.js?v=94", "sound.js?v=94", "learn.js?v=94", "learn2.js?v=94", "learn3.js?v=94", "ideas.js?v=94", "data.js?v=94", "explain.js?v=94", "names.js?v=94", "quotes.js?v=94", "images/manifest.js?v=94", "images/own/index.js", "notion-data.js?v=94", "series.js?v=94", "charts.js?v=94", "schools.js?v=94", "markets.js?v=94", "systems.js?v=94", "buyout.js?v=94", "savings.js?v=94", "loans.js?v=94", "tax.js?v=94", "rhymes.js?v=94", "sw-register.js?v=94", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
