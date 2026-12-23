// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v120";
const SHELL = ["./", "index.html", "styles.css?v=121", "app.js?v=121", "daily.js?v=121",
  "games.js?v=121", "icons.js?v=121", "anim.js?v=121", "sound.js?v=121", "learn.js?v=121", "learn2.js?v=121", "learn3.js?v=121", "i18n.js?v=121", "ideas.en.js?v=121", "ideas.js?v=121", "data.js?v=121", "explain.js?v=121", "names.js?v=121", "quotes.js?v=121", "images/manifest.js?v=121", "images/own/index.js", "notion-data.js?v=121", "series.js?v=121", "charts.js?v=121", "schools.js?v=121", "markets.js?v=121", "systems.js?v=121", "buyout.js?v=121", "savings.js?v=121", "loans.js?v=121", "tax.js?v=121", "rhymes.js?v=121", "sw-register.js?v=121", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-party.svg", "icons/wizi-love.svg", "icons/wizi-wink.svg", "icons/wizi-sleepy.svg", "icons/wizi-sad.svg", "icons/wizi-fierce.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
