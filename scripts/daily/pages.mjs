// Halaman kecil per berita Today's Read, supaya link yang dibagikan punya judul dan foto berita itu di preview
// WhatsApp, Telegram, dan lainnya. Aplikasi pembuat preview tidak menjalankan skrip dan tidak membaca bagian #...,
// jadi tiap berita butuh alamat sendiri. Orang yang membukanya langsung diteruskan ke beritanya di app (baca/go.js).
//
// baca/<id>.html = bahasa Indonesia, read/<id>.html = bahasa Inggris (hanya kalau beritanya punya terjemahan).
// Alamat situs diambil dari og:url di index.html, jadi pindah domain cukup mengubah satu tempat lalu menjalankan ini.
//
// Pakai: node scripts/daily/pages.mjs
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, loadApp } from "./lib.mjs";

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ukuran JPEG dari penanda SOF; dipakai og:image:width/height supaya preview besar langsung muncul
function jpegSize(file) {
  const b = readFileSync(file);
  for (let i = 2; i + 9 < b.length;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

const T = {
  id: { dir: "baca", locale: "id_ID", min: n => `${n} menit`, go: "Baca di Wizi", tag: "Today's Read di Wizi", photo: "Foto" },
  en: { dir: "read", locale: "en_US", min: n => `${n} min`, go: "Read it on Wizi", tag: "Today's Read on Wizi", photo: "Photo" },
};

function page(d, x, lang, base) {
  const t = T[lang], name = `${d.id.slice(1)}.html`, url = `${base}${t.dir}/${name}`, img = d.photo.src;
  const size = existsSync(join(ROOT, img)) ? jpegSize(join(ROOT, img)) : null;
  const to = `../?lang=${lang}#baca-${d.id}`;
  return [`${t.dir}/${name}`, `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
<title>${esc(x.title)} · Wizi</title>
<meta name="description" content="${esc(x.lead)}">
<link rel="canonical" href="${esc(url)}">
<link rel="icon" href="../icons/logo.svg" type="image/svg+xml">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Wizi">
<meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${esc(x.title)}">
<meta property="og:description" content="${esc(x.lead)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(base + img)}">
<meta property="og:image:type" content="image/jpeg">
${size ? `<meta property="og:image:width" content="${size.w}">
<meta property="og:image:height" content="${size.h}">
` : ""}<meta property="og:image:alt" content="${esc(x.alt)}">
<meta property="article:published_time" content="${d.date}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="../baca/go.css">
<script src="../baca/go.js" defer></script>
</head>
<body>
<main>
<img src="../${esc(img)}" alt="${esc(x.alt)}"${size ? ` width="${size.w}" height="${size.h}"` : ""}>
<p class="tag">${esc(t.tag)} · ${t.min(d.min)}</p>
<h1>${esc(x.title)}</h1>
<p>${esc(x.lead)}</p>
<a id="go" href="${esc(to)}">${t.go}</a>
<p class="cr">${t.photo}: ${esc(d.photo.artist)}, ${esc(d.photo.license)}, <a href="${esc(d.photo.page)}">Wikimedia Commons</a></p>
</main>
</body>
</html>
`];
}

// semua halaman yang seharusnya ada: Map nama berkas -> isi
export function buildPages() {
  const { W } = loadApp(["daily.js", "daily.en.js"]);
  const m = readFileSync(join(ROOT, "index.html"), "utf8").match(/<meta property="og:url" content="(https:\/\/[^"]+\/)">/);
  if (!m) throw new Error("og:url tidak ditemukan di index.html");
  const out = new Map();
  for (const d of W.DAILY || []) {
    if (!d.photo) continue;
    out.set(...page(d, { title: d.title, lead: d.lead, alt: d.photo.alt }, "id", m[1]));
    const e = d.en || (W.DAILY_EN || {})[d.id];
    if (e) out.set(...page(d, { title: e.title, lead: e.lead, alt: e.alt || d.photo.alt }, "en", m[1]));
  }
  return out;
}

export function pagesOnDisk() {
  const out = new Map();
  for (const { dir } of Object.values(T)) {
    if (!existsSync(join(ROOT, dir))) continue;
    for (const f of readdirSync(join(ROOT, dir))) if (f.endsWith(".html")) out.set(`${dir}/${f}`, readFileSync(join(ROOT, dir, f), "utf8"));
  }
  return out;
}

export function writePages() {
  const want = buildPages(), have = pagesOnDisk();
  let n = 0;
  for (const { dir } of Object.values(T)) mkdirSync(join(ROOT, dir), { recursive: true });
  for (const [f, body] of want) if (have.get(f) !== body) { writeFileSync(join(ROOT, f), body); n++; }
  for (const f of have.keys()) if (!want.has(f)) { unlinkSync(join(ROOT, f)); n++; }
  return { total: want.size, changed: n };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = writePages();
  console.log(`${r.total} halaman berita, ${r.changed} berubah`);
}
