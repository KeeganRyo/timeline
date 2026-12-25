// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v138";
const SHELL = ["./", "index.html", "styles.css?v=139", "app.js?v=139", "share.js?v=139", "daily.js?v=139",
  "games.js?v=139", "icons.js?v=139", "anim.js?v=139", "sound.js?v=139", "learn.js?v=139", "learn2.js?v=139", "learn3.js?v=139", "learn4.js?v=139", "sims.js?v=139", "i18n.js?v=139", "ideas.en.js?v=139", "ideas.js?v=139", "paths.js?v=139", "data.js?v=139", "explain.js?v=139", "names.js?v=139", "quotes.js?v=139", "images/manifest.js?v=139", "images/own/index.js", "notion-data.js?v=139", "series.js?v=139", "charts.js?v=139", "schools.js?v=139", "markets.js?v=139", "systems.js?v=139", "buyout.js?v=139", "savings.js?v=139", "loans.js?v=139", "tax.js?v=139", "rhymes.js?v=139", "sw-register.js?v=139", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-party.svg", "icons/wizi-love.svg", "icons/wizi-wink.svg", "icons/wizi-sleepy.svg", "icons/wizi-sad.svg", "icons/wizi-fierce.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
