// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v109";
const SHELL = ["./", "index.html", "styles.css?v=110", "app.js?v=110", "daily.js?v=110",
  "games.js?v=110", "icons.js?v=110", "anim.js?v=110", "sound.js?v=110", "learn.js?v=110", "learn2.js?v=110", "learn3.js?v=110", "ideas.js?v=110", "data.js?v=110", "explain.js?v=110", "names.js?v=110", "quotes.js?v=110", "images/manifest.js?v=110", "images/own/index.js", "notion-data.js?v=110", "series.js?v=110", "charts.js?v=110", "schools.js?v=110", "markets.js?v=110", "systems.js?v=110", "buyout.js?v=110", "savings.js?v=110", "loans.js?v=110", "tax.js?v=110", "rhymes.js?v=110", "sw-register.js?v=110", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
