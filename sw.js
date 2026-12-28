// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v173";
const SHELL = ["./", "index.html", "styles.css?v=174", "app.js?v=174", "share.js?v=174", "daily.js?v=174", "barang.js?v=174",
  "games.js?v=174", "icons.js?v=174", "anim.js?v=174", "sound.js?v=174", "wizlet.js?v=174", "kota.js?v=174", "learn.js?v=174", "learn2.js?v=174", "learn3.js?v=174", "learn4.js?v=174", "asal.js?v=174", "dunia.js?v=174", "mudah.js?v=174", "sims.js?v=174", "i18n.js?v=174", "ideas.en.js?v=174", "ideas.js?v=174", "paths.js?v=174", "data.js?v=174", "explain.js?v=174", "names.js?v=174", "quotes.js?v=174", "images/manifest.js?v=174", "images/own/index.js", "notion-data.js?v=174", "series.js?v=174", "charts.js?v=174", "schools.js?v=174", "markets.js?v=174", "systems.js?v=174", "buyout.js?v=174", "kalkulator.js?v=174", "rhymes.js?v=174", "sw-register.js?v=174", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
