// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v161";
const SHELL = ["./", "index.html", "styles.css?v=162", "app.js?v=162", "share.js?v=162", "daily.js?v=162",
  "games.js?v=162", "icons.js?v=162", "anim.js?v=162", "sound.js?v=162", "wizlet.js?v=162", "learn.js?v=162", "learn2.js?v=162", "learn3.js?v=162", "learn4.js?v=162", "asal.js?v=162", "mudah.js?v=162", "sims.js?v=162", "i18n.js?v=162", "ideas.en.js?v=162", "ideas.js?v=162", "paths.js?v=162", "data.js?v=162", "explain.js?v=162", "names.js?v=162", "quotes.js?v=162", "images/manifest.js?v=162", "images/own/index.js", "notion-data.js?v=162", "series.js?v=162", "charts.js?v=162", "schools.js?v=162", "markets.js?v=162", "systems.js?v=162", "buyout.js?v=162", "kalkulator.js?v=162", "rhymes.js?v=162", "sw-register.js?v=162", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
