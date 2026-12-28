// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v175";
const SHELL = ["./", "index.html", "styles.css?v=176", "app.js?v=176", "share.js?v=176", "daily.js?v=176", "barang.js?v=176",
  "games.js?v=176", "icons.js?v=176", "anim.js?v=176", "sound.js?v=176", "wizlet.js?v=176", "kota.js?v=176", "learn.js?v=176", "learn2.js?v=176", "learn3.js?v=176", "learn4.js?v=176", "asal.js?v=176", "dunia.js?v=176", "mudah.js?v=176", "sims.js?v=176", "i18n.js?v=176", "ideas.en.js?v=176", "ideas.js?v=176", "paths.js?v=176", "data.js?v=176", "explain.js?v=176", "names.js?v=176", "quotes.js?v=176", "images/manifest.js?v=176", "images/own/index.js", "notion-data.js?v=176", "series.js?v=176", "charts.js?v=176", "schools.js?v=176", "markets.js?v=176", "systems.js?v=176", "buyout.js?v=176", "kalkulator.js?v=176", "rhymes.js?v=176", "sw-register.js?v=176", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
// hanya file milik situs ini yang disimpan untuk offline

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return; // ubin peta dan tautan luar: biarkan browser yang mengurus
  e.respondWith(
    fetch(req, { cache: "no-cache" })
      .then(r => {
        if (r.ok && (r.type === "basic" || r.type === "cors")) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
        return r;
      })
      .catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
