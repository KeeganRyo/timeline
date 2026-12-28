// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v167";
const SHELL = ["./", "index.html", "styles.css?v=168", "app.js?v=168", "share.js?v=168", "daily.js?v=168", "barang.js?v=168",
  "games.js?v=168", "icons.js?v=168", "anim.js?v=168", "sound.js?v=168", "wizlet.js?v=168", "learn.js?v=168", "learn2.js?v=168", "learn3.js?v=168", "learn4.js?v=168", "asal.js?v=168", "dunia.js?v=168", "mudah.js?v=168", "sims.js?v=168", "i18n.js?v=168", "ideas.en.js?v=168", "ideas.js?v=168", "paths.js?v=168", "data.js?v=168", "explain.js?v=168", "names.js?v=168", "quotes.js?v=168", "images/manifest.js?v=168", "images/own/index.js", "notion-data.js?v=168", "series.js?v=168", "charts.js?v=168", "schools.js?v=168", "markets.js?v=168", "systems.js?v=168", "buyout.js?v=168", "kalkulator.js?v=168", "rhymes.js?v=168", "sw-register.js?v=168", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
