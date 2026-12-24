// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v135";
const SHELL = ["./", "index.html", "styles.css?v=136", "app.js?v=136", "share.js?v=136", "daily.js?v=136",
  "games.js?v=136", "icons.js?v=136", "anim.js?v=136", "sound.js?v=136", "learn.js?v=136", "learn2.js?v=136", "learn3.js?v=136", "learn4.js?v=136", "sims.js?v=136", "i18n.js?v=136", "ideas.en.js?v=136", "ideas.js?v=136", "paths.js?v=136", "data.js?v=136", "explain.js?v=136", "names.js?v=136", "quotes.js?v=136", "images/manifest.js?v=136", "images/own/index.js", "notion-data.js?v=136", "series.js?v=136", "charts.js?v=136", "schools.js?v=136", "markets.js?v=136", "systems.js?v=136", "buyout.js?v=136", "savings.js?v=136", "loans.js?v=136", "tax.js?v=136", "rhymes.js?v=136", "sw-register.js?v=136", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-party.svg", "icons/wizi-love.svg", "icons/wizi-wink.svg", "icons/wizi-sleepy.svg", "icons/wizi-sad.svg", "icons/wizi-fierce.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
