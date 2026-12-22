// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v104";
const SHELL = ["./", "index.html", "styles.css?v=105", "app.js?v=105", "daily.js?v=105",
  "games.js?v=105", "icons.js?v=105", "anim.js?v=105", "sound.js?v=105", "learn.js?v=105", "learn2.js?v=105", "learn3.js?v=105", "ideas.js?v=105", "data.js?v=105", "explain.js?v=105", "names.js?v=105", "quotes.js?v=105", "images/manifest.js?v=105", "images/own/index.js", "notion-data.js?v=105", "series.js?v=105", "charts.js?v=105", "schools.js?v=105", "markets.js?v=105", "systems.js?v=105", "buyout.js?v=105", "savings.js?v=105", "loans.js?v=105", "tax.js?v=105", "rhymes.js?v=105", "sw-register.js?v=105", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
