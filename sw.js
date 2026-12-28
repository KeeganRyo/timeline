// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v174";
const SHELL = ["./", "index.html", "styles.css?v=175", "app.js?v=175", "share.js?v=175", "daily.js?v=175", "barang.js?v=175",
  "games.js?v=175", "icons.js?v=175", "anim.js?v=175", "sound.js?v=175", "wizlet.js?v=175", "kota.js?v=175", "learn.js?v=175", "learn2.js?v=175", "learn3.js?v=175", "learn4.js?v=175", "asal.js?v=175", "dunia.js?v=175", "mudah.js?v=175", "sims.js?v=175", "i18n.js?v=175", "ideas.en.js?v=175", "ideas.js?v=175", "paths.js?v=175", "data.js?v=175", "explain.js?v=175", "names.js?v=175", "quotes.js?v=175", "images/manifest.js?v=175", "images/own/index.js", "notion-data.js?v=175", "series.js?v=175", "charts.js?v=175", "schools.js?v=175", "markets.js?v=175", "systems.js?v=175", "buyout.js?v=175", "kalkulator.js?v=175", "rhymes.js?v=175", "sw-register.js?v=175", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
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
