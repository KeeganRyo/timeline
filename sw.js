// Halaman, audio, dan gambar: jaringan dulu, supaya versi baru langsung tampil; simpanan hanya dipakai saat offline.
// Kode dan data bernomor versi (?v=188): simpanan dulu, supaya layar pertama langsung muncul. Nomornya naik tiap rilis, jadi isinya tidak pernah basi.
const CACHE = "timeline-v187";
const SHELL = ["./", "index.html", "styles.css?v=188", "app.js?v=188", "share.js?v=188", "daily.js?v=188", "barang.js?v=188",
  "games.js?v=188", "icons.js?v=188", "gambar.js?v=188", "anim.js?v=188", "sound.js?v=188", "wizlet.js?v=188", "kota.js?v=188", "learn.js?v=188", "learn2.js?v=188", "learn3.js?v=188", "learn4.js?v=188", "asal.js?v=188", "dunia.js?v=188", "mudah.js?v=188", "ringkas.js?v=188", "sims.js?v=188", "i18n.js?v=188", "ideas.en.js?v=188", "ideas.js?v=188", "paths.js?v=188", "data.js?v=188", "explain.js?v=188", "names.js?v=188", "quotes.js?v=188", "images/manifest.js?v=188", "images/own/index.js", "notion-data.js?v=188", "series.js?v=188", "charts.js?v=188", "schools.js?v=188", "markets.js?v=188", "systems.js?v=188", "buyout.js?v=188", "kalkulator.js?v=188", "rhymes.js?v=188", "sw-register.js?v=188", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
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
