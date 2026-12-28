// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v166";
const SHELL = ["./", "index.html", "styles.css?v=167", "app.js?v=167", "share.js?v=167", "daily.js?v=167", "barang.js?v=167",
  "games.js?v=167", "icons.js?v=167", "anim.js?v=167", "sound.js?v=167", "wizlet.js?v=167", "learn.js?v=167", "learn2.js?v=167", "learn3.js?v=167", "learn4.js?v=167", "asal.js?v=167", "dunia.js?v=167", "mudah.js?v=167", "sims.js?v=167", "i18n.js?v=167", "ideas.en.js?v=167", "ideas.js?v=167", "paths.js?v=167", "data.js?v=167", "explain.js?v=167", "names.js?v=167", "quotes.js?v=167", "images/manifest.js?v=167", "images/own/index.js", "notion-data.js?v=167", "series.js?v=167", "charts.js?v=167", "schools.js?v=167", "markets.js?v=167", "systems.js?v=167", "buyout.js?v=167", "kalkulator.js?v=167", "rhymes.js?v=167", "sw-register.js?v=167", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
