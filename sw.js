// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v160";
const SHELL = ["./", "index.html", "styles.css?v=161", "app.js?v=161", "share.js?v=161", "daily.js?v=161",
  "games.js?v=161", "icons.js?v=161", "anim.js?v=161", "sound.js?v=161", "wizlet.js?v=161", "learn.js?v=161", "learn2.js?v=161", "learn3.js?v=161", "learn4.js?v=161", "asal.js?v=161", "mudah.js?v=161", "sims.js?v=161", "i18n.js?v=161", "ideas.en.js?v=161", "ideas.js?v=161", "paths.js?v=161", "data.js?v=161", "explain.js?v=161", "names.js?v=161", "quotes.js?v=161", "images/manifest.js?v=161", "images/own/index.js", "notion-data.js?v=161", "series.js?v=161", "charts.js?v=161", "schools.js?v=161", "markets.js?v=161", "systems.js?v=161", "buyout.js?v=161", "kalkulator.js?v=161", "rhymes.js?v=161", "sw-register.js?v=161", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
