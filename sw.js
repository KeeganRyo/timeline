// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v170";
const SHELL = ["./", "index.html", "styles.css?v=171", "app.js?v=171", "share.js?v=171", "daily.js?v=171", "barang.js?v=171",
  "games.js?v=171", "icons.js?v=171", "anim.js?v=171", "sound.js?v=171", "wizlet.js?v=171", "learn.js?v=171", "learn2.js?v=171", "learn3.js?v=171", "learn4.js?v=171", "asal.js?v=171", "dunia.js?v=171", "mudah.js?v=171", "sims.js?v=171", "i18n.js?v=171", "ideas.en.js?v=171", "ideas.js?v=171", "paths.js?v=171", "data.js?v=171", "explain.js?v=171", "names.js?v=171", "quotes.js?v=171", "images/manifest.js?v=171", "images/own/index.js", "notion-data.js?v=171", "series.js?v=171", "charts.js?v=171", "schools.js?v=171", "markets.js?v=171", "systems.js?v=171", "buyout.js?v=171", "kalkulator.js?v=171", "rhymes.js?v=171", "sw-register.js?v=171", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
