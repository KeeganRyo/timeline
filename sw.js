// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v181";
const SHELL = ["./", "index.html", "styles.css?v=182", "app.js?v=182", "share.js?v=182", "daily.js?v=182", "barang.js?v=182",
  "games.js?v=182", "icons.js?v=182", "anim.js?v=182", "sound.js?v=182", "wizlet.js?v=182", "kota.js?v=182", "learn.js?v=182", "learn2.js?v=182", "learn3.js?v=182", "learn4.js?v=182", "asal.js?v=182", "dunia.js?v=182", "mudah.js?v=182", "sims.js?v=182", "i18n.js?v=182", "ideas.en.js?v=182", "ideas.js?v=182", "paths.js?v=182", "data.js?v=182", "explain.js?v=182", "names.js?v=182", "quotes.js?v=182", "images/manifest.js?v=182", "images/own/index.js", "notion-data.js?v=182", "series.js?v=182", "charts.js?v=182", "schools.js?v=182", "markets.js?v=182", "systems.js?v=182", "buyout.js?v=182", "kalkulator.js?v=182", "rhymes.js?v=182", "sw-register.js?v=182", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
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
