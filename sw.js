// Halaman, audio, dan gambar: jaringan dulu, supaya versi baru langsung tampil; simpanan hanya dipakai saat offline.
// Kode dan data bernomor versi (?v=184): simpanan dulu, supaya layar pertama langsung muncul. Nomornya naik tiap rilis, jadi isinya tidak pernah basi.
const CACHE = "timeline-v183";
const SHELL = ["./", "index.html", "styles.css?v=184", "app.js?v=184", "share.js?v=184", "daily.js?v=184", "barang.js?v=184",
  "games.js?v=184", "icons.js?v=184", "anim.js?v=184", "sound.js?v=184", "wizlet.js?v=184", "kota.js?v=184", "learn.js?v=184", "learn2.js?v=184", "learn3.js?v=184", "learn4.js?v=184", "asal.js?v=184", "dunia.js?v=184", "mudah.js?v=184", "sims.js?v=184", "i18n.js?v=184", "ideas.en.js?v=184", "ideas.js?v=184", "paths.js?v=184", "data.js?v=184", "explain.js?v=184", "names.js?v=184", "quotes.js?v=184", "images/manifest.js?v=184", "images/own/index.js", "notion-data.js?v=184", "series.js?v=184", "charts.js?v=184", "schools.js?v=184", "markets.js?v=184", "systems.js?v=184", "buyout.js?v=184", "kalkulator.js?v=184", "rhymes.js?v=184", "sw-register.js?v=184", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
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
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // ubin peta dan tautan luar: biarkan browser yang mengurus
  const net = () => fetch(req, { cache: "no-cache" }).then(r => {
    if (r.ok && (r.type === "basic" || r.type === "cors")) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
    return r;
  });
  // daily.js dan daily.en.js bisa berubah tanpa nomor versi baru (berita), jadi tetap jaringan dulu
  if (/^\?v=\d+$/.test(url.search) && !/\/daily\.(en\.)?js$/.test(url.pathname)) {
    const hit = caches.open(CACHE).then(c => c.match(req)).catch(() => {});
    e.respondWith(hit.then(r => r || net()));
    e.waitUntil(hit.then(r => r && net()).catch(() => {})); // disegarkan di belakang, untuk kunjungan berikutnya
    return;
  }
  e.respondWith(net().catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
