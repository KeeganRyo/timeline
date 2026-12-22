// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v108";
const SHELL = ["./", "index.html", "styles.css?v=109", "app.js?v=109", "daily.js?v=109",
  "games.js?v=109", "icons.js?v=109", "anim.js?v=109", "sound.js?v=109", "learn.js?v=109", "learn2.js?v=109", "learn3.js?v=109", "ideas.js?v=109", "data.js?v=109", "explain.js?v=109", "names.js?v=109", "quotes.js?v=109", "images/manifest.js?v=109", "images/own/index.js", "notion-data.js?v=109", "series.js?v=109", "charts.js?v=109", "schools.js?v=109", "markets.js?v=109", "systems.js?v=109", "buyout.js?v=109", "savings.js?v=109", "loans.js?v=109", "tax.js?v=109", "rhymes.js?v=109", "sw-register.js?v=109", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
