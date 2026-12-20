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

// periksa satu berita; mengembalikan daftar masalah (kosong = lolos)
export function checkEntry(d, C) {
  const bad = [], at = d && d.id ? d.id : "(tanpa id)";
  const need = (ok, msg) => { if (!ok) bad.push(`${at}: ${msg}`); };
  if (!d || typeof d !== "object") return ["berita bukan objek"];
  need(/^d\d{8}-[a-z0-9-]+$/.test(d.id || ""), `id harus seperti d20261216-birate, dapat "${d.id}"`);
  need(DATE.test(d.date || "") && !isNaN(Date.parse(d.date)), `tanggal salah "${d.date}"`);
  need(Number.isInteger(d.min) && d.min >= 1 && d.min <= 5, "min (menit baca) harus 1 sampai 5");
  need(isStr(d.title, 90), "judul kosong atau lebih dari 90 huruf");
  need(isStr(d.lead, 160), "lead kosong atau lebih dari 160 huruf");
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
  if (d.photo != null) need(["src", "alt", "artist", "license", "page"].every(k => isStr(d.photo[k])), "photo harus lengkap: src, alt, artist, license, page");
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
