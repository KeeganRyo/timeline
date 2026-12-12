// Network first, so a new version shows as soon as it is online; the cache is only a fallback when offline.
const CACHE = "timeline-v39";
const SHELL = ["./", "index.html", "styles.css?v=40", "app.js?v=40", "icons.js?v=40", "learn.js?v=40", "data.js?v=40", "explain.js?v=40", "images/manifest.js?v=40", "notion-data.js?v=40", "series.js?v=40", "charts.js?v=40", "manifest.webmanifest", "icons/icon-192.png", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (e.request.url.includes("basemaps.cartocdn.com")) return; // map tiles: leave to the browser cache
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(r => {
        if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
