// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v129";
const SHELL = ["./", "index.html", "styles.css?v=130", "app.js?v=130", "daily.js?v=130",
  "games.js?v=130", "icons.js?v=130", "anim.js?v=130", "sound.js?v=130", "learn.js?v=130", "learn2.js?v=130", "learn3.js?v=130", "learn4.js?v=130", "learn5.js?v=130", "sims.js?v=130", "i18n.js?v=130", "ideas.en.js?v=130", "ideas.js?v=130", "paths.js?v=130", "data.js?v=130", "explain.js?v=130", "names.js?v=130", "quotes.js?v=130", "images/manifest.js?v=130", "images/own/index.js", "notion-data.js?v=130", "series.js?v=130", "charts.js?v=130", "schools.js?v=130", "markets.js?v=130", "systems.js?v=130", "buyout.js?v=130", "savings.js?v=130", "loans.js?v=130", "tax.js?v=130", "rhymes.js?v=130", "sw-register.js?v=130", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-party.svg", "icons/wizi-love.svg", "icons/wizi-wink.svg", "icons/wizi-sleepy.svg", "icons/wizi-sad.svg", "icons/wizi-fierce.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
