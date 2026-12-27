// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v162";
const SHELL = ["./", "index.html", "styles.css?v=163", "app.js?v=163", "share.js?v=163", "daily.js?v=163",
  "games.js?v=163", "icons.js?v=163", "anim.js?v=163", "sound.js?v=163", "wizlet.js?v=163", "learn.js?v=163", "learn2.js?v=163", "learn3.js?v=163", "learn4.js?v=163", "asal.js?v=163", "mudah.js?v=163", "sims.js?v=163", "i18n.js?v=163", "ideas.en.js?v=163", "ideas.js?v=163", "paths.js?v=163", "data.js?v=163", "explain.js?v=163", "names.js?v=163", "quotes.js?v=163", "images/manifest.js?v=163", "images/own/index.js", "notion-data.js?v=163", "series.js?v=163", "charts.js?v=163", "schools.js?v=163", "markets.js?v=163", "systems.js?v=163", "buyout.js?v=163", "kalkulator.js?v=163", "rhymes.js?v=163", "sw-register.js?v=163", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
