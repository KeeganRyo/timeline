// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v158";
const SHELL = ["./", "index.html", "styles.css?v=159", "app.js?v=159", "share.js?v=159", "daily.js?v=159",
  "games.js?v=159", "icons.js?v=159", "anim.js?v=159", "sound.js?v=159", "wizlet.js?v=159", "learn.js?v=159", "learn2.js?v=159", "learn3.js?v=159", "learn4.js?v=159", "asal.js?v=159", "mudah.js?v=159", "sims.js?v=159", "i18n.js?v=159", "ideas.en.js?v=159", "ideas.js?v=159", "paths.js?v=159", "data.js?v=159", "explain.js?v=159", "names.js?v=159", "quotes.js?v=159", "images/manifest.js?v=159", "images/own/index.js", "notion-data.js?v=159", "series.js?v=159", "charts.js?v=159", "schools.js?v=159", "markets.js?v=159", "systems.js?v=159", "buyout.js?v=159", "kalkulator.js?v=159", "rhymes.js?v=159", "sw-register.js?v=159", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
