// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v172";
const SHELL = ["./", "index.html", "styles.css?v=173", "app.js?v=173", "share.js?v=173", "daily.js?v=173", "barang.js?v=173",
  "games.js?v=173", "icons.js?v=173", "anim.js?v=173", "sound.js?v=173", "wizlet.js?v=173", "learn.js?v=173", "learn2.js?v=173", "learn3.js?v=173", "learn4.js?v=173", "asal.js?v=173", "dunia.js?v=173", "mudah.js?v=173", "sims.js?v=173", "i18n.js?v=173", "ideas.en.js?v=173", "ideas.js?v=173", "paths.js?v=173", "data.js?v=173", "explain.js?v=173", "names.js?v=173", "quotes.js?v=173", "images/manifest.js?v=173", "images/own/index.js", "notion-data.js?v=173", "series.js?v=173", "charts.js?v=173", "schools.js?v=173", "markets.js?v=173", "systems.js?v=173", "buyout.js?v=173", "kalkulator.js?v=173", "rhymes.js?v=173", "sw-register.js?v=173", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
