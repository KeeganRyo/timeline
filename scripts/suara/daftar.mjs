// Semua kalimat yang diucapkan Wizlet: kunci rekaman -> teks, per bahasa. Dipakai rekam.py dan scripts/qa/check-data.mjs.
// Jalankan `node scripts/suara/daftar.mjs` untuk melihat daftarnya sebagai JSON, tiap teks sudah dipotong per kalimat.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export let split;
export const daftar = () => {
  const none = () => {}, ctx = { window: {}, addEventListener: none, document: { documentElement: { dataset: {} }, addEventListener: none, querySelectorAll: () => [] } };
  vm.createContext(ctx);
  for (const f of ["wizlet.js", "mudah.js", "ideas.js", "barang.js", "dunia.js"]) vm.runInContext(readFileSync(join(ROOT, f), "utf8"), ctx);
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
  split = ctx.window.VOICE.split;
  return out;
};
if (process.argv[1] === fileURLToPath(import.meta.url)) { const d = daftar(); for (const l in d) for (const k in d[l]) d[l][k] = [...split(d[l][k])]; console.log(JSON.stringify(d)); }
