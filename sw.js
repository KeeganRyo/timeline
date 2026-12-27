// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v165";
const SHELL = ["./", "index.html", "styles.css?v=166", "app.js?v=166", "share.js?v=166", "daily.js?v=166", "barang.js?v=166",
  "games.js?v=166", "icons.js?v=166", "anim.js?v=166", "sound.js?v=166", "wizlet.js?v=166", "learn.js?v=166", "learn2.js?v=166", "learn3.js?v=166", "learn4.js?v=166", "asal.js?v=166", "dunia.js?v=166", "mudah.js?v=166", "sims.js?v=166", "i18n.js?v=166", "ideas.en.js?v=166", "ideas.js?v=166", "paths.js?v=166", "data.js?v=166", "explain.js?v=166", "names.js?v=166", "quotes.js?v=166", "images/manifest.js?v=166", "images/own/index.js", "notion-data.js?v=166", "series.js?v=166", "charts.js?v=166", "schools.js?v=166", "markets.js?v=166", "systems.js?v=166", "buyout.js?v=166", "kalkulator.js?v=166", "rhymes.js?v=166", "sw-register.js?v=166", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
