// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v110";
const SHELL = ["./", "index.html", "styles.css?v=111", "app.js?v=111", "daily.js?v=111",
  "games.js?v=111", "icons.js?v=111", "anim.js?v=111", "sound.js?v=111", "learn.js?v=111", "learn2.js?v=111", "learn3.js?v=111", "ideas.js?v=111", "data.js?v=111", "explain.js?v=111", "names.js?v=111", "quotes.js?v=111", "images/manifest.js?v=111", "images/own/index.js", "notion-data.js?v=111", "series.js?v=111", "charts.js?v=111", "schools.js?v=111", "markets.js?v=111", "systems.js?v=111", "buyout.js?v=111", "savings.js?v=111", "loans.js?v=111", "tax.js?v=111", "rhymes.js?v=111", "sw-register.js?v=111", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
