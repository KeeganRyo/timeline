// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v159";
const SHELL = ["./", "index.html", "styles.css?v=160", "app.js?v=160", "share.js?v=160", "daily.js?v=160",
  "games.js?v=160", "icons.js?v=160", "anim.js?v=160", "sound.js?v=160", "wizlet.js?v=160", "learn.js?v=160", "learn2.js?v=160", "learn3.js?v=160", "learn4.js?v=160", "asal.js?v=160", "mudah.js?v=160", "sims.js?v=160", "i18n.js?v=160", "ideas.en.js?v=160", "ideas.js?v=160", "paths.js?v=160", "data.js?v=160", "explain.js?v=160", "names.js?v=160", "quotes.js?v=160", "images/manifest.js?v=160", "images/own/index.js", "notion-data.js?v=160", "series.js?v=160", "charts.js?v=160", "schools.js?v=160", "markets.js?v=160", "systems.js?v=160", "buyout.js?v=160", "kalkulator.js?v=160", "rhymes.js?v=160", "sw-register.js?v=160", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
