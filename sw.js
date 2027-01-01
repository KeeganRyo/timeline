// Halaman, audio, dan gambar: jaringan dulu, supaya versi baru langsung tampil; simpanan hanya dipakai saat offline.
// Kode dan data bernomor versi (?v=189): simpanan dulu, supaya layar pertama langsung muncul. Nomornya naik tiap rilis, jadi isinya tidak pernah basi.
const CACHE = "timeline-v188";
const SHELL = ["./", "index.html", "styles.css?v=189", "app.js?v=189", "share.js?v=189", "daily.js?v=189", "barang.js?v=189",
  "games.js?v=189", "icons.js?v=189", "gambar.js?v=189", "anim.js?v=189", "sound.js?v=189", "wizlet.js?v=189", "kota.js?v=189", "learn.js?v=189", "learn2.js?v=189", "learn3.js?v=189", "learn4.js?v=189", "asal.js?v=189", "dunia.js?v=189", "mudah.js?v=189", "ringkas.js?v=189", "sims.js?v=189", "i18n.js?v=189", "ideas.en.js?v=189", "ideas.js?v=189", "paths.js?v=189", "data.js?v=189", "explain.js?v=189", "names.js?v=189", "quotes.js?v=189", "images/manifest.js?v=189", "images/own/index.js", "notion-data.js?v=189", "series.js?v=189", "charts.js?v=189", "schools.js?v=189", "markets.js?v=189", "systems.js?v=189", "buyout.js?v=189", "kalkulator.js?v=189", "rhymes.js?v=189", "sw-register.js?v=189", "manifest.webmanifest", "icons/icon-192.png", "icons/logo.svg", "icons/wizi-party.svg", "icons/wizi-wink.svg", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/fonts/inter-latin.woff2", "vendor/fonts/inter-latin-ext.woff2", "vendor/fonts/plus-jakarta-sans-latin.woff2", "vendor/fonts/plus-jakarta-sans-latin-ext.woff2"];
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
