// Semua kalimat yang diucapkan Wizlet: kunci rekaman -> teks, per bahasa. Dipakai rekam.py dan scripts/qa/check-data.mjs.
// Jalankan `node scripts/suara/daftar.mjs` untuk melihat daftarnya sebagai JSON.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const daftar = () => {
  const none = () => {}, ctx = { window: {}, addEventListener: none, document: { documentElement: { dataset: {} }, addEventListener: none, querySelectorAll: () => [] } };
  vm.createContext(ctx);
  for (const f of ["wizlet.js", "mudah.js"]) vm.runInContext(readFileSync(join(ROOT, f), "utf8"), ctx);
  const out = { id: {}, en: {} };
  for (const [k, [, id, en]] of Object.entries(ctx.window.VOICE.lines)) { out.id[k] = id; out.en[k] = en; }
  for (const [l, o] of Object.entries(ctx.window.MUDAH)) for (const [s, t] of Object.entries(o)) {
    const [id, en] = t.split("¦").map(x => (x.match(/‹([^‹›]+)›/) || [])[1] || "");
    out.id[`${l}-${s}`] = id; out.en[`${l}-${s}`] = en;
  }
  return out;
};
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(JSON.stringify(daftar()));
