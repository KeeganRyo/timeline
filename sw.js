// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v137";
const SHELL = ["./", "index.html", "styles.css?v=138", "app.js?v=138", "share.js?v=138", "daily.js?v=138",
  "games.js?v=138", "icons.js?v=138", "anim.js?v=138", "sound.js?v=138", "learn.js?v=138", "learn2.js?v=138", "learn3.js?v=138", "learn4.js?v=138", "sims.js?v=138", "i18n.js?v=138", "ideas.en.js?v=138", "ideas.js?v=138", "paths.js?v=138", "data.js?v=138", "explain.js?v=138", "names.js?v=138", "quotes.js?v=138", "images/manifest.js?v=138", "images/own/index.js", "notion-data.js?v=138", "series.js?v=138", "charts.js?v=138", "schools.js?v=138", "markets.js?v=138", "systems.js?v=138", "buyout.js?v=138", "savings.js?v=138", "loans.js?v=138", "tax.js?v=138", "rhymes.js?v=138", "sw-register.js?v=138", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-hi.svg", "icons/wizi-yay.svg", "icons/wizi-party.svg", "icons/wizi-love.svg", "icons/wizi-wink.svg", "icons/wizi-sleepy.svg", "icons/wizi-sad.svg", "icons/wizi-fierce.svg", "icons/wizi-hmm.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];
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
