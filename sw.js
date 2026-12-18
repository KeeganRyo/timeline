// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v90";
const SHELL = ["./", "index.html", "styles.css?v=91", "app.js?v=91",
  "games.js?v=91", "icons.js?v=91", "anim.js?v=91", "sound.js?v=91", "learn.js?v=91", "learn2.js?v=91", "learn3.js?v=91", "ideas.js?v=91", "data.js?v=91", "explain.js?v=91", "names.js?v=91", "quotes.js?v=91", "images/manifest.js?v=91", "images/own/index.js", "notion-data.js?v=91", "series.js?v=91", "charts.js?v=91", "schools.js?v=91", "markets.js?v=91", "systems.js?v=91", "buyout.js?v=91", "savings.js?v=91", "loans.js?v=91", "tax.js?v=91", "rhymes.js?v=91", "sw-register.js?v=91", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
