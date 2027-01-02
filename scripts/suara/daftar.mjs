// Semua kalimat yang diucapkan Wizlet: kunci rekaman -> teks, per bahasa. Dipakai rekam.py, inggris.py, dan scripts/qa/check-data.mjs.
// Jalankan `node scripts/suara/daftar.mjs` untuk melihat daftarnya sebagai JSON, tiap teks sudah dipotong per kalimat.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export let split;
// Pertanyaan di pelajaran, persis seperti di layar, dengan kunci "<pelajaran>-<nomor langkah>" dan level jalurnya,
// termasuk soal di cerita asal-usul (asal.js, nomornya "a1") dan di kartu tambahan versi Inggris (TAMBAH di learn.en.js, nomornya "e1"; id-nya kosong).
// Soal benar atau salah dibuka dengan ajakannya, supaya kalimatnya jelas sebuah pertanyaan.
export const soal = () => {
  const berkas = [...readFileSync(join(ROOT, "index.html"), "utf8").matchAll(/<script src="([^"?]+)/g)].map(m => m[1]).filter(f => /^(learn\d?|asal|ideas|paths)\.js$/.test(f));
  const muat = en => { const c = { window: en ? { TL_LANG: "en" } : {}, console }; c.window.window = c.window; vm.createContext(c); for (const f of [...(en ? ["ideas.en.js", "learn.en.js"] : []), ...berkas]) vm.runInContext(readFileSync(join(ROOT, f), "utf8"), c); return c.window; };
  const I = muat(false), E = muat(true), by = W => new Map(W.LEARN.units.flatMap(u => u.lessons).map(l => [l.id, l.steps])), A = by(I), B = by(E), out = [];
  for (const p of I.PATHS) for (const st of p.stages) for (const l of st.ls) B.get(l).forEach((e, i) => {
    if (e.t === "card") return; const k = String(e.k ?? i), s = A.get(l).find((x, n) => String(x.k ?? n) === k), b = e.t === "tf" ? ["Benar atau salah? ", "True or false? "] : ["", ""];
    out.push({ k: `${l}-${k}`, level: p.id, t: e.t, id: s ? b[0] + s.q : "", en: b[1] + e.q });
  });
  return out;
};
export const daftar = () => {
  const none = () => {}, ctx = { window: {}, addEventListener: none, document: { documentElement: { dataset: {} }, addEventListener: none, querySelectorAll: () => [] } };
  vm.createContext(ctx);
  for (const f of ["wizlet.js", "mudah.js", "ideas.js", "barang.js", "learn.en.js", "dunia.js"]) vm.runInContext(readFileSync(join(ROOT, f), "utf8"), ctx);
  const out = { id: {}, en: {} };
  for (const [k, [, id, en]] of Object.entries(ctx.window.VOICE.lines)) { out.id[k] = id; out.en[k] = en; }
  for (const [l, o] of Object.entries(ctx.window.MUDAH)) for (const [s, t] of Object.entries(o)) {
    const [id, en] = t.split("¦"); out.id[`${l}-${s}`] = id; out.en[`${l}-${s}`] = en;
  }
  // halaman Rinciannya: inti kartunya dalam satu dua kalimat, cuma diucapkan (tidak tertulis di layar)
  for (const [k, [id, en]] of Object.entries(JSON.parse(readFileSync(join(ROOT, "scripts/suara/rinci.json"), "utf8")))) { out.id[`${k}r`] = id; out.en[`${k}r`] = en; }
  // tebakan di Home: sapaan dan pertanyaannya dibaca sampai habis
  ctx.window.TEBAK.forEach((t, i) => { out.id[`tb${i}`] = `${out.id.home1} ${t.q}`; out.en[`tb${i}`] = `${out.en.home1} ${t.en.q}`; });
  // Price Stories: tebakan dan kedua kartunya dibaca sampai habis
  for (const b of ctx.window.BARANG) for (const [k, t] of [["tebak", b.guess.q], ["bagi", b.split.say], ["kena", b.hit.say]]) {
    const [id, en] = t.split("¦"); out.id[`b-${b.id}-${k}`] = id; out.en[`b-${b.id}-${k}`] = en;
  }
  // Di negara lain: kartu penutup pelajaran inti
  for (const [l, d] of Object.entries(ctx.window.DUNIA)) { const [id, en] = d.say.split("¦"); out.id[`${l}-d`] = id; out.en[`${l}-d`] = en; }
  // kartu yang baru ada dalam bahasa Inggris: kalimat di layar dan halaman keduanya
  for (const a of ctx.window.TAMBAH) { out.en[`${a.id}-e0`] = a.say; out.en[`${a.id}-e0r`] = a.more; }
  for (const s of soal()) { if (s.id) out.id[s.k] = s.id; out.en[s.k] = s.en; }
  split = ctx.window.VOICE.split;
  return out;
};
if (process.argv[1] === fileURLToPath(import.meta.url)) { const d = daftar(); for (const l in d) for (const k in d[l]) d[l][k] = [...split(d[l][k])]; console.log(JSON.stringify(d)); }
