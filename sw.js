// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v150";
const SHELL = ["./", "index.html", "styles.css?v=151", "app.js?v=151", "share.js?v=151", "daily.js?v=151",
  "games.js?v=151", "icons.js?v=151", "anim.js?v=151", "sound.js?v=151", "learn.js?v=151", "learn2.js?v=151", "learn3.js?v=151", "learn4.js?v=151", "asal.js?v=151", "mudah.js?v=151", "sims.js?v=151", "i18n.js?v=151", "ideas.en.js?v=151", "ideas.js?v=151", "paths.js?v=151", "data.js?v=151", "explain.js?v=151", "names.js?v=151", "quotes.js?v=151", "images/manifest.js?v=151", "images/own/index.js", "notion-data.js?v=151", "series.js?v=151", "charts.js?v=151", "schools.js?v=151", "markets.js?v=151", "systems.js?v=151", "buyout.js?v=151", "kalkulator.js?v=151", "rhymes.js?v=151", "sw-register.js?v=151", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-party.svg", "icons/wizi-love.svg", "icons/wizi-wink.svg", "icons/wizi-sleepy.svg", "icons/wizi-sad.svg", "icons/wizi-fierce.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
