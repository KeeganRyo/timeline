// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v106";
const SHELL = ["./", "index.html", "styles.css?v=107", "app.js?v=107", "daily.js?v=107",
  "games.js?v=107", "icons.js?v=107", "anim.js?v=107", "sound.js?v=107", "learn.js?v=107", "learn2.js?v=107", "learn3.js?v=107", "ideas.js?v=107", "data.js?v=107", "explain.js?v=107", "names.js?v=107", "quotes.js?v=107", "images/manifest.js?v=107", "images/own/index.js", "notion-data.js?v=107", "series.js?v=107", "charts.js?v=107", "schools.js?v=107", "markets.js?v=107", "systems.js?v=107", "buyout.js?v=107", "savings.js?v=107", "loans.js?v=107", "tax.js?v=107", "rhymes.js?v=107", "sw-register.js?v=107", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
