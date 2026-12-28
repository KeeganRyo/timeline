// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v169";
const SHELL = ["./", "index.html", "styles.css?v=170", "app.js?v=170", "share.js?v=170", "daily.js?v=170", "barang.js?v=170",
  "games.js?v=170", "icons.js?v=170", "anim.js?v=170", "sound.js?v=170", "wizlet.js?v=170", "learn.js?v=170", "learn2.js?v=170", "learn3.js?v=170", "learn4.js?v=170", "asal.js?v=170", "dunia.js?v=170", "mudah.js?v=170", "sims.js?v=170", "i18n.js?v=170", "ideas.en.js?v=170", "ideas.js?v=170", "paths.js?v=170", "data.js?v=170", "explain.js?v=170", "names.js?v=170", "quotes.js?v=170", "images/manifest.js?v=170", "images/own/index.js", "notion-data.js?v=170", "series.js?v=170", "charts.js?v=170", "schools.js?v=170", "markets.js?v=170", "systems.js?v=170", "buyout.js?v=170", "kalkulator.js?v=170", "rhymes.js?v=170", "sw-register.js?v=170", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
