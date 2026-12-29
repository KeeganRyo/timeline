// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v176";
const SHELL = ["./", "index.html", "styles.css?v=177", "app.js?v=177", "share.js?v=177", "daily.js?v=177", "barang.js?v=177",
  "games.js?v=177", "icons.js?v=177", "anim.js?v=177", "sound.js?v=177", "wizlet.js?v=177", "kota.js?v=177", "learn.js?v=177", "learn2.js?v=177", "learn3.js?v=177", "learn4.js?v=177", "asal.js?v=177", "dunia.js?v=177", "mudah.js?v=177", "sims.js?v=177", "i18n.js?v=177", "ideas.en.js?v=177", "ideas.js?v=177", "paths.js?v=177", "data.js?v=177", "explain.js?v=177", "names.js?v=177", "quotes.js?v=177", "images/manifest.js?v=177", "images/own/index.js", "notion-data.js?v=177", "series.js?v=177", "charts.js?v=177", "schools.js?v=177", "markets.js?v=177", "systems.js?v=177", "buyout.js?v=177", "kalkulator.js?v=177", "rhymes.js?v=177", "sw-register.js?v=177", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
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
