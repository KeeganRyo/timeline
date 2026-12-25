// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v141";
const SHELL = ["./", "index.html", "styles.css?v=142", "app.js?v=142", "share.js?v=142", "daily.js?v=142",
  "games.js?v=142", "icons.js?v=142", "anim.js?v=142", "sound.js?v=142", "learn.js?v=142", "learn2.js?v=142", "learn3.js?v=142", "learn4.js?v=142", "sims.js?v=142", "i18n.js?v=142", "ideas.en.js?v=142", "ideas.js?v=142", "paths.js?v=142", "data.js?v=142", "explain.js?v=142", "names.js?v=142", "quotes.js?v=142", "images/manifest.js?v=142", "images/own/index.js", "notion-data.js?v=142", "series.js?v=142", "charts.js?v=142", "schools.js?v=142", "markets.js?v=142", "systems.js?v=142", "buyout.js?v=142", "savings.js?v=142", "loans.js?v=142", "tax.js?v=142", "rhymes.js?v=142", "sw-register.js?v=142", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-party.svg", "icons/wizi-love.svg", "icons/wizi-wink.svg", "icons/wizi-sleepy.svg", "icons/wizi-sad.svg", "icons/wizi-fierce.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
