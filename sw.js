// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v111";
const SHELL = ["./", "index.html", "styles.css?v=112", "app.js?v=112", "daily.js?v=112",
  "games.js?v=112", "icons.js?v=112", "anim.js?v=112", "sound.js?v=112", "learn.js?v=112", "learn2.js?v=112", "learn3.js?v=112", "ideas.js?v=112", "data.js?v=112", "explain.js?v=112", "names.js?v=112", "quotes.js?v=112", "images/manifest.js?v=112", "images/own/index.js", "notion-data.js?v=112", "series.js?v=112", "charts.js?v=112", "schools.js?v=112", "markets.js?v=112", "systems.js?v=112", "buyout.js?v=112", "savings.js?v=112", "loans.js?v=112", "tax.js?v=112", "rhymes.js?v=112", "sw-register.js?v=112", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
