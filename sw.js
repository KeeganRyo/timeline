// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v112";
const SHELL = ["./", "index.html", "styles.css?v=113", "app.js?v=113", "daily.js?v=113",
  "games.js?v=113", "icons.js?v=113", "anim.js?v=113", "sound.js?v=113", "learn.js?v=113", "learn2.js?v=113", "learn3.js?v=113", "ideas.js?v=113", "data.js?v=113", "explain.js?v=113", "names.js?v=113", "quotes.js?v=113", "images/manifest.js?v=113", "images/own/index.js", "notion-data.js?v=113", "series.js?v=113", "charts.js?v=113", "schools.js?v=113", "markets.js?v=113", "systems.js?v=113", "buyout.js?v=113", "savings.js?v=113", "loans.js?v=113", "tax.js?v=113", "rhymes.js?v=113", "sw-register.js?v=113", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
