// Bikin images/own/index.js dari isi folder images/own.
// Nama file = slug nama tokoh atau judul kejadian, mis. "sudono-salim.jpg" atau "sarinah-dibuka.jpg".
// Aplikasi memakai file ini untuk memasang foto otomatis tanpa perlu mengubah data.js.
// Jalankan: node scripts/build_own_images.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "images", "own");
const EXT = /\.(jpe?g|png|webp)$/i;
const RANK = { jpg: 0, jpeg: 1, webp: 2, png: 3 };
const slug = v => String(v).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const map = {};
for (const f of existsSync(dir) ? readdirSync(dir).sort() : []) {
  if (!EXT.test(f)) continue;
  const ext = f.split(".").pop().toLowerCase();
  const k = slug(f.replace(EXT, ""));
  if (!k) continue;
  const prev = map[k];
  if (!prev || RANK[ext] < RANK[prev.split(".").pop().toLowerCase()]) map[k] = "images/own/" + encodeURIComponent(f).replace(/%2F/gi, "/");
}
const keys = Object.keys(map).sort();
const body = keys.map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(map[k])}`).join(",\n");
const out = `// Dibuat otomatis oleh scripts/build_own_images.mjs. Jangan diubah manual.\n// Tambah foto: unggah ke images/own dengan nama slug, mis. "sarinah-dibuka.jpg".\nwindow.OWN_IMAGES = {\n${body}\n};\n`;
const file = join(dir, "index.js");
const old = existsSync(file) ? readFileSync(file, "utf8") : "";
if (old !== out) { writeFileSync(file, out); console.log(`images/own/index.js diperbarui: ${keys.length} foto`); }
else console.log(`images/own/index.js sudah terbaru: ${keys.length} foto`);
