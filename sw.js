// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v147";
const SHELL = ["./", "index.html", "styles.css?v=148", "app.js?v=148", "share.js?v=148", "daily.js?v=148",
  "games.js?v=148", "icons.js?v=148", "anim.js?v=148", "sound.js?v=148", "learn.js?v=148", "learn2.js?v=148", "learn3.js?v=148", "learn4.js?v=148", "asal.js?v=148", "mudah.js?v=148", "sims.js?v=148", "i18n.js?v=148", "ideas.en.js?v=148", "ideas.js?v=148", "paths.js?v=148", "data.js?v=148", "explain.js?v=148", "names.js?v=148", "quotes.js?v=148", "images/manifest.js?v=148", "images/own/index.js", "notion-data.js?v=148", "series.js?v=148", "charts.js?v=148", "schools.js?v=148", "markets.js?v=148", "systems.js?v=148", "buyout.js?v=148", "kalkulator.js?v=148", "rhymes.js?v=148", "sw-register.js?v=148", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-party.svg", "icons/wizi-love.svg", "icons/wizi-wink.svg", "icons/wizi-sleepy.svg", "icons/wizi-sad.svg", "icons/wizi-fierce.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
