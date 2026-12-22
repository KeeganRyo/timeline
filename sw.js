// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v101";
const SHELL = ["./", "index.html", "styles.css?v=102", "app.js?v=102", "daily.js?v=102",
  "games.js?v=102", "icons.js?v=102", "anim.js?v=102", "sound.js?v=102", "learn.js?v=102", "learn2.js?v=102", "learn3.js?v=102", "ideas.js?v=102", "data.js?v=102", "explain.js?v=102", "names.js?v=102", "quotes.js?v=102", "images/manifest.js?v=102", "images/own/index.js", "notion-data.js?v=102", "series.js?v=102", "charts.js?v=102", "schools.js?v=102", "markets.js?v=102", "systems.js?v=102", "buyout.js?v=102", "savings.js?v=102", "loans.js?v=102", "tax.js?v=102", "rhymes.js?v=102", "sw-register.js?v=102", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
