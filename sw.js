// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v168";
const SHELL = ["./", "index.html", "styles.css?v=169", "app.js?v=169", "share.js?v=169", "daily.js?v=169", "barang.js?v=169",
  "games.js?v=169", "icons.js?v=169", "anim.js?v=169", "sound.js?v=169", "wizlet.js?v=169", "learn.js?v=169", "learn2.js?v=169", "learn3.js?v=169", "learn4.js?v=169", "asal.js?v=169", "dunia.js?v=169", "mudah.js?v=169", "sims.js?v=169", "i18n.js?v=169", "ideas.en.js?v=169", "ideas.js?v=169", "paths.js?v=169", "data.js?v=169", "explain.js?v=169", "names.js?v=169", "quotes.js?v=169", "images/manifest.js?v=169", "images/own/index.js", "notion-data.js?v=169", "series.js?v=169", "charts.js?v=169", "schools.js?v=169", "markets.js?v=169", "systems.js?v=169", "buyout.js?v=169", "kalkulator.js?v=169", "rhymes.js?v=169", "sw-register.js?v=169", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
