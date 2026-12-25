// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v148";
const SHELL = ["./", "index.html", "styles.css?v=149", "app.js?v=149", "share.js?v=149", "daily.js?v=149",
  "games.js?v=149", "icons.js?v=149", "anim.js?v=149", "sound.js?v=149", "learn.js?v=149", "learn2.js?v=149", "learn3.js?v=149", "learn4.js?v=149", "asal.js?v=149", "mudah.js?v=149", "sims.js?v=149", "i18n.js?v=149", "ideas.en.js?v=149", "ideas.js?v=149", "paths.js?v=149", "data.js?v=149", "explain.js?v=149", "names.js?v=149", "quotes.js?v=149", "images/manifest.js?v=149", "images/own/index.js", "notion-data.js?v=149", "series.js?v=149", "charts.js?v=149", "schools.js?v=149", "markets.js?v=149", "systems.js?v=149", "buyout.js?v=149", "kalkulator.js?v=149", "rhymes.js?v=149", "sw-register.js?v=149", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-party.svg", "icons/wizi-love.svg", "icons/wizi-wink.svg", "icons/wizi-sleepy.svg", "icons/wizi-sad.svg", "icons/wizi-fierce.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
