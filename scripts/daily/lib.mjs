// Bagian bersama untuk pipeline Today's Read: memuat konteks app, memeriksa satu berita, dan menyisipkannya ke daily.js.
// Tidak memakai paket apa pun, supaya scripts/qa/check-data.mjs juga bisa memakainya.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = f => readFileSync(join(ROOT, f), "utf8");

// jalankan skrip browser di sandbox dengan DOM tiruan secukupnya
export function loadApp(files = ["data.js", "notion-data.js", "ideas.js", "icons.js", "anim.js", "daily.js"]) {
  const noop = () => {};
  const el = () => ({ style: {}, dataset: {}, classList: { add: noop, remove: noop, toggle: noop }, setAttribute: noop, appendChild: noop, addEventListener: noop, querySelector: () => null, querySelectorAll: () => [] });
  const document = { addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, createElement: el, documentElement: el(), body: el() };
  const ctx = { console, document, matchMedia: () => ({ matches: true, addEventListener: noop }), addEventListener: noop, requestAnimationFrame: noop, setTimeout: noop, IntersectionObserver: class { observe() {} } };
  ctx.window = ctx; vm.createContext(ctx);
  const errors = [];
  for (const f of files) {
    try { vm.runInContext(read(f), ctx, { filename: f }); } catch (e) { errors.push(`${f}: ${e.message}`); }
  }
  return { W: ctx, errors };
}

// daftar yang boleh dipakai oleh satu berita: kejadian Timeline, ikon, adegan animasi, tujuh ide
export function appContext(W) {
  const T = W.TIMELINE || { events: [], knownNotion: [] };
  const known = new Set(T.knownNotion || []);
  const LIFE = /^(.+?)\s+(?:was\s+)?(?:born|lahir|died|passed away|wafat|meninggal(?:\s+dunia)?|tewas)$/i;
  const pub = e => !(e.personal || e.field === "pribadi" || e.field === "Pribadi");
  const events = [];
  for (const e of T.events || []) if (pub(e)) events.push({ title: e.title, year: String(e.date || "").split("-")[0] });
  for (const r of W.NOTION_ROWS || []) if (!known.has(r.id) && pub(r) && !LIFE.test(r.title || "")) events.push({ title: r.title, year: String(r.date || "").split("-")[0] });
  // nama orang yang lahir/wafat juga muncul di Timeline dengan judul "<nama> lahir"
  for (const p of T.people || []) if (pub(p) && p.born) events.push({ title: `${p.name} lahir`, year: String(p.born).split("-")[0] });
  return {
    events,
    eventTitles: new Set(events.map(e => e.title)),
    icons: Object.keys(W.ICONS || {}),
    scenes: (W.SCENE && W.SCENE.list) || [],
    ideas: ((W.IDEAS && W.IDEAS.list) || []).map(x => ({ n: x.n, title: x.title })),
  };
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isStr = (s, max) => typeof s === "string" && s.trim().length > 0 && (!max || s.length <= max);

// halaman yang isinya berganti-ganti (pencarian, indeks, tag, beranda) tidak bisa jadi sumber: pembaca tidak akan
// menemukan faktanya di sana, dan isinya biasanya cuma judul dan ringkasan
const LISTING = /^(cari|search|pencarian|hasil-pencarian|indeks|index|tags?|topik|topics?|kategori|category|home|beranda|berita|news|default)(\.\w+)?$/i;
export function listingPage(url) {
  let u; try { u = new URL(url); } catch { return true; }
  const seg = u.pathname.split("/").filter(Boolean);
  if (!seg.length || LISTING.test(seg[seg.length - 1])) return true;
  if (/^(cari|search|pencarian|tags?|topik|topics?|indeks)$/i.test(seg[0])) return true;
  return ["q", "s", "search", "keyword", "query"].some(k => u.searchParams.has(k));
}

// periksa satu berita; mengembalikan daftar masalah (kosong = lolos). Foto wajib, kecuali di tahap tulis (foto dipilih sesudahnya)
export function checkEntry(d, C, { photo = true } = {}) {
  const bad = [], at = d && d.id ? d.id : "(tanpa id)";
  const need = (ok, msg) => { if (!ok) bad.push(`${at}: ${msg}`); };
  if (!d || typeof d !== "object") return ["berita bukan objek"];
  need(/^d\d{8}-[a-z0-9-]+$/.test(d.id || ""), `id harus seperti d20261216-birate, dapat "${d.id}"`);
  need(DATE.test(d.date || "") && !isNaN(Date.parse(d.date)), `tanggal salah "${d.date}"`);
  need(Number.isInteger(d.min) && d.min >= 1 && d.min <= 5, "min (menit baca) harus 1 sampai 5");
  need(isStr(d.title, 90), "judul kosong atau lebih dari 90 huruf");
  need(isStr(d.lead, 160), "lead kosong atau lebih dari 160 huruf");
  // dua kalimat pendek untuk gambar "Jelasin ke temen"
  need(d.card && isStr(d.card.what, 120) && isStr(d.card.next, 120), "card.what dan card.next wajib (maks 120 huruf), dipakai di gambar yang dibagikan");
  need(Array.isArray(d.ideas) && d.ideas.length >= 1 && d.ideas.length <= 2 && d.ideas.every(n => C.ideas.some(x => x.n === n)) && new Set(d.ideas).size === d.ideas.length, "ideas harus 1-2 nomor ide yang ada (1-7), tanpa dobel");
  need(Array.isArray(d.what) && d.what.length >= 1 && d.what.length <= 3 && d.what.every(s => isStr(s, 420)), "what harus 1-3 kalimat (maks 420 huruf)");
  if (d.ctx != null) need(C.eventTitles.has(d.ctx), `ctx "${d.ctx}" tidak ada di Timeline`);
  need(d.why && isStr(d.why.h, 90) && isStr(d.why.t, 600), "why.h dan why.t wajib (maks 90 / 600 huruf)");
  if (d.why && d.why.scene != null) need(!C.scenes.length || C.scenes.includes(d.why.scene), `adegan "${d.why.scene}" tidak ada`);
  const icon = i => !C.icons.length || C.icons.includes(i);
  for (const side of ["win", "lose"]) {
    const L = d.who && d.who[side];
    need(Array.isArray(L) && L.length >= 1 && L.length <= 3, `who.${side} harus 1-3 baris`);
    for (const r of L || []) need(Array.isArray(r) && r.length === 3 && icon(r[0]) && isStr(r[1], 50) && isStr(r[2], 200), `who.${side} baris salah: ${JSON.stringify(r)}`);
  }
  need(Array.isArray(d.next) && d.next.length >= 2 && d.next.length <= 4, "next harus 2-4 langkah");
  for (const r of d.next || []) need(Array.isArray(r) && (r.length === 2 || r.length === 3) && icon(r[0]) && isStr(r[1], 220) && (r.length === 2 || ["key", "good", "bad"].includes(r[2])), `next salah: ${JSON.stringify(r)}`);
  if (d.rhyme != null) need(C.eventTitles.has(d.rhyme.ev) && isStr(d.rhyme.same, 260) && isStr(d.rhyme.diff, 320), `rhyme.ev "${d.rhyme && d.rhyme.ev}" tidak ada di Timeline, atau same/diff kosong`);
  const q = d.q || {};
  need(isStr(q.q, 160) && Array.isArray(q.opts) && q.opts.length === 3 && q.opts.every(o => isStr(o, 160)) && Number.isInteger(q.ok) && q.ok >= 0 && q.ok < 3 && isStr(q.why, 320), "q harus punya pertanyaan, 3 pilihan, ok 0-2, dan why");
  need(Array.isArray(d.src) && d.src.length >= 1 && d.src.every(s => Array.isArray(s) && s.length === 2 && isStr(s[0], 120) && /^https:\/\/[^\s]+$/.test(s[1])), "src harus 1+ pasangan [nama sumber, URL https]");
  for (const s of Array.isArray(d.src) ? d.src : []) if (Array.isArray(s) && listingPage(s[1])) bad.push(`${at}: sumber ${s[1]} adalah halaman pencarian, daftar, atau beranda; pakai halaman beritanya sendiri`);
  if (d.en != null) bad.push(...checkEn(d, d.en));
  if (photo || d.photo != null) need(d.photo && ["src", "alt", "artist", "license", "page"].every(k => isStr(d.photo[k])) && /^images\/[\w./-]+\.jpg$/.test(d.photo.src) && /^https:\/\//.test(d.photo.page), "setiap berita wajib punya foto lengkap: src (images/….jpg), alt, artist, license, page");
  return bad;
}

// periksa terjemahan Inggris satu berita (bagian "en", atau isi daily.en.js): jumlah baris harus sama dengan aslinya
export function checkEn(d, e) {
  const bad = [], need = (ok, msg) => { if (!ok) bad.push(`${d.id} (en): ${msg}`); };
  if (!e || typeof e !== "object") return [`${d.id} (en): bukan objek`];
  need(isStr(e.title, 110) && isStr(e.lead, 200), "title (maks 110) atau lead (maks 200) salah");
  need(e.card && isStr(e.card.what, 150) && isStr(e.card.next, 150), "card.what / card.next salah (maks 150 huruf)");
  need(Array.isArray(e.what) && e.what.length === d.what.length && e.what.every(s => isStr(s, 520)), "what harus sejumlah aslinya (maks 520 huruf)");
  need(e.why && isStr(e.why.h, 110) && isStr(e.why.t, 750), "why.h / why.t salah (maks 110 / 750 huruf)");
  for (const s of ["win", "lose"]) need(e.who && Array.isArray(e.who[s]) && e.who[s].length === d.who[s].length && e.who[s].every(r => Array.isArray(r) && r.length === 2 && isStr(r[0], 60) && isStr(r[1], 250)), `who.${s} harus sejumlah aslinya, tiap baris [label, teks]`);
  need(Array.isArray(e.next) && e.next.length === d.next.length && e.next.every(s => isStr(s, 270)), "next harus sejumlah aslinya (maks 270 huruf)");
  if (d.rhyme) need(e.rhyme && isStr(e.rhyme.same, 320) && isStr(e.rhyme.diff, 400), "rhyme.same / rhyme.diff salah");
  need(e.q && isStr(e.q.q, 200) && Array.isArray(e.q.opts) && e.q.opts.length === d.q.opts.length && e.q.opts.every(o => isStr(o, 200)) && isStr(e.q.why, 400), "q harus punya q, pilihan sejumlah aslinya, dan why");
  if (d.photo) need(isStr(e.alt, 200), "alt (keterangan foto) wajib, maks 200 huruf");
  need(Array.isArray(e.src) && e.src.length === d.src.length && e.src.every(s => isStr(s, 140)), "src harus sejumlah aslinya");
  return bad;
}

// sisipkan berita baru di urutan pertama (jadi "Terbaru"), tanpa mengubah isi lain di daily.js
export function insertEntry(src, d) {
  const mark = "window.DAILY = [\n";
  const i = src.indexOf(mark);
  if (i < 0) throw new Error("penanda 'window.DAILY = [' tidak ditemukan di daily.js");
  const body = JSON.stringify(d, null, 2).split("\n").map(l => "  " + l).join("\n");
  return src.slice(0, i + mark.length) + body + ",\n" + src.slice(i + mark.length);
}
