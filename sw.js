// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v157";
const SHELL = ["./", "index.html", "styles.css?v=158", "app.js?v=158", "share.js?v=158", "daily.js?v=158",
  "games.js?v=158", "icons.js?v=158", "anim.js?v=158", "sound.js?v=158", "wizlet.js?v=158", "learn.js?v=158", "learn2.js?v=158", "learn3.js?v=158", "learn4.js?v=158", "asal.js?v=158", "mudah.js?v=158", "sims.js?v=158", "i18n.js?v=158", "ideas.en.js?v=158", "ideas.js?v=158", "paths.js?v=158", "data.js?v=158", "explain.js?v=158", "names.js?v=158", "quotes.js?v=158", "images/manifest.js?v=158", "images/own/index.js", "notion-data.js?v=158", "series.js?v=158", "charts.js?v=158", "schools.js?v=158", "markets.js?v=158", "systems.js?v=158", "buyout.js?v=158", "kalkulator.js?v=158", "rhymes.js?v=158", "sw-register.js?v=158", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
