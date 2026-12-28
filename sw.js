// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v171";
const SHELL = ["./", "index.html", "styles.css?v=172", "app.js?v=172", "share.js?v=172", "daily.js?v=172", "barang.js?v=172",
  "games.js?v=172", "icons.js?v=172", "anim.js?v=172", "sound.js?v=172", "wizlet.js?v=172", "learn.js?v=172", "learn2.js?v=172", "learn3.js?v=172", "learn4.js?v=172", "asal.js?v=172", "dunia.js?v=172", "mudah.js?v=172", "sims.js?v=172", "i18n.js?v=172", "ideas.en.js?v=172", "ideas.js?v=172", "paths.js?v=172", "data.js?v=172", "explain.js?v=172", "names.js?v=172", "quotes.js?v=172", "images/manifest.js?v=172", "images/own/index.js", "notion-data.js?v=172", "series.js?v=172", "charts.js?v=172", "schools.js?v=172", "markets.js?v=172", "systems.js?v=172", "buyout.js?v=172", "kalkulator.js?v=172", "rhymes.js?v=172", "sw-register.js?v=172", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
