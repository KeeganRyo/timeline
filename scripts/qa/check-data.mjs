// Pemeriksa kesehatan data: jalankan `node scripts/qa/check-data.mjs`.
// Gagal (exit 1) kalau ada referensi rusak, tanggal salah format, file hilang, atau versi cache tidak sinkron.
// Tidak butuh paket apa pun, cukup Node 18+.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { loadApp, appContext, checkEntry, checkEn } from "../daily/lib.mjs";
import { buildPages, pagesOnDisk } from "../daily/pages.mjs";
import { daftar, soal, split } from "../suara/daftar.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = f => readFileSync(join(ROOT, f), "utf8");
const errors = [], warns = [];
const err = (area, msg) => errors.push(`[${area}] ${msg}`);
const warn = (area, msg) => warns.push(`[${area}] ${msg}`);

// muat semua skrip data seperti di browser, dengan urutan yang sama dengan index.html
const html = read("index.html");
const scripts = [...html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)].map(m => m[1]).filter(f => /^(data|learn\d?|asal|dunia|explain|names|quotes|notion-data|series|rhymes|ideas|paths)\.js$|^images\/(manifest|own\/index)\.js$/.test(f)).concat("sims.js"); // sims.js dimuat app.js waktu pelajaran dibuka
const ctx = { window: {}, console };
ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of scripts) {
  if (!existsSync(join(ROOT, f))) { err("html", `script hilang: ${f}`); continue; }
  try { vm.runInContext(read(f), ctx, { filename: f }); } catch (e) { err("js", `${f} gagal dijalankan: ${e.message}`); }
}
// data yang sama dalam bahasa lain: berkas terjemahan dimuat lebih dulu, seperti di browser
const loadLang = en => { const c = { window: { TL_LANG: "en" }, console }; c.window.window = c.window; vm.createContext(c); for (const f of [...en, ...scripts]) try { vm.runInContext(read(f), c, { filename: f }); } catch (e) { err("js", `${f} (en) gagal dijalankan: ${e.message}`); } return c.window; };
const W = ctx.window, T = W.TIMELINE;
if (!T) { console.error("TIMELINE tidak termuat"); process.exit(1); }

// ---- tanggal
const DATE = /^-?\d{1,4}(-\d{2}(-\d{2})?)?$/;
const num = s => { const neg = s.startsWith("-"); const [y, m = 1, d = 1] = (neg ? s.slice(1) : s).split("-").map(Number); return (neg ? -y : y) * 10000 + m * 100 + d; };
const okDate = (s, area, what) => {
  if (typeof s !== "string" || !DATE.test(s)) { err(area, `${what}: format tanggal salah "${s}"`); return false; }
  const p = (s.startsWith("-") ? s.slice(1) : s).split("-").map(Number);
  if (p[1] && (p[1] < 1 || p[1] > 12)) { err(area, `${what}: bulan tidak valid "${s}"`); return false; }
  if (p[2]) { const max = new Date(Date.UTC(2000, p[1], 0)).getUTCDate(); if (p[2] < 1 || p[2] > max) { err(area, `${what}: tanggal tidak valid "${s}"`); return false; } }
  return true;
};

// ---- tokoh
const people = new Map();
for (const p of T.people) {
  if (!p.name) { err("people", "tokoh tanpa nama"); continue; }
  if (people.has(p.name)) err("people", `nama ganda: ${p.name}`);
  people.set(p.name, p);
  if (p.born && okDate(p.born, "people", `${p.name} lahir`) && p.died && okDate(p.died, "people", `${p.name} wafat`) && num(p.died) < num(p.born)) err("people", `${p.name}: wafat sebelum lahir`);
}

// wilayah dan bidang harus ada di filter Timeline (GROUPS di app.js). Kalau tidak, isinya tidak pernah tampil di mana pun
const app = read("app.js"), group = k => new Set([...(app.match(new RegExp(`key: "${k}", label: "[^"]+", opts: \\{([^}]*)\\}`)) || [, ""])[1].matchAll(/(\w+):/g)].map(m => m[1]));
const REGIONS = group("region"), FIELDS = group("field");
if (!REGIONS.size || !FIELDS.size) err("data", "daftar wilayah atau bidang di app.js tidak terbaca");
for (const x of [...T.people, ...T.events]) {
  if (!REGIONS.has(x.region)) err("data", `${x.name || x.title}: wilayah "${x.region}" tidak ada di filter Timeline`);
  if (!FIELDS.has(x.field)) err("data", `${x.name || x.title}: bidang "${x.field}" tidak ada di filter Timeline`);
}

// ---- kejadian
const events = new Map();
for (const e of T.events) {
  if (!e.title) { err("events", "kejadian tanpa judul"); continue; }
  if (events.has(e.title)) err("events", `judul ganda: ${e.title}`);
  events.set(e.title, e);
  okDate(e.date, "events", e.title);
  if (e.end && okDate(e.end, "events", `${e.title} (akhir)`) && num(e.end) < num(e.date)) err("events", `${e.title}: tanggal akhir sebelum awal`);
  for (const w of e.who || []) if (!people.has(w)) err("events", `${e.title}: tokoh "${w}" tidak ada`);
  if (!(e.sources || []).length && !e.personal) warn("events", `${e.title}: belum ada sumber`);
  for (const s of e.sources || []) { const u = typeof s === "string" ? s : s && (s.url || s[1]); if (u && !/^https?:\/\//.test(u)) err("events", `${e.title}: sumber bukan URL "${u}"`); }
}
for (const e of T.events) for (const ef of e.effects || []) { const t = Array.isArray(ef) ? ef[0] : ef; if (!events.has(t)) err("events", `${e.title}: efek ke "${t}" tidak ada`); }

// ---- lokasi peta
for (const [k, v] of Object.entries(T.places || {})) {
  const base = k.replace(/ (lahir|wafat)$/, "");
  if (!events.has(k) && !people.has(base)) err("places", `kunci "${k}" tidak cocok dengan kejadian/tokoh`);
  if (!Array.isArray(v) || Math.abs(v[0]) > 90 || Math.abs(v[1]) > 180) err("places", `${k}: koordinat tidak valid`);
}

// ---- koleksi, mentor, keluarga
for (const c of T.collections || []) {
  for (const n of c.people || []) if (!people.has(n)) err("collections", `${c.title}: tokoh "${n}" tidak ada`);
  for (const t of c.events || []) if (!events.has(t)) err("collections", `${c.title}: kejadian "${t}" tidak ada`);
}
// mentor boleh merujuk nama tanpa profil (tampil sebagai teks), cukup diingatkan
for (const m of T.mentors || []) for (const n of m.slice(0, 2)) if (!people.has(n)) warn("mentors", `"${n}" belum punya profil`);
const walk = (n, fam) => { if (!n) return; if (n.ref && !people.has(n.ref)) err("families", `${fam}: ref "${n.ref}" tidak ada`); for (const c of n.children || []) walk(c, fam); };
for (const f of T.families || []) walk(f.tree, f.name);
// setiap keluarga wajib punya deskripsi peran yang lengkap
for (const f of T.families || []) {
  const r = f.role;
  if (!r) { err("families", `${f.name}: belum punya role (deskripsi peran)`); continue; }
  for (const k of ["era", "base", "sector", "summary", "end", "lesson"]) if (typeof r[k] !== "string" || !r[k].trim()) err("families", `${f.name}: role.${k} kosong`);
  if (!Array.isArray(r.how) || !r.how.length) err("families", `${f.name}: role.how kosong`);
}

// ---- kurikulum belajar
const L = W.LEARN;
// gambar berwarna (gambar.js) dan ikon garis (icons.js), untuk memeriksa nama ikon di kartu pelajaran
{ const c = { window: {} }; c.window.window = c.window; vm.createContext(c); vm.runInContext(read("gambar.js"), c); W.GAMBAR = c.window.GAMBAR; }
const ICONSET = new Set([...read("icons.js").matchAll(/"([a-z0-9-]+)":\s*"/g)].map(m => m[1]));
const icOk = (ic, at) => { if (!ICONSET.has(ic) && !W.GAMBAR.ada(ic)) err("learn", `${at}: ikon "${ic}" tidak ada di icons.js atau gambar.js`); };
if (L) {
  const ids = new Set();
  for (const u of L.units) for (const l of u.lessons) {
    if (ids.has(l.id)) err("learn", `id pelajaran ganda: ${l.id}`); ids.add(l.id);
    l.steps.forEach((s, i) => {
      const at = `${l.id}#${i}`;
      if (s.see && !events.has(s.see)) err("learn", `${at}: see "${s.see}" tidak ada`);
      if (s.t === "card") {
        if (!Array.isArray(s.text) || !(s.text.length || s.list || s.flow || s.calc || s.vs || s.sim || s.dunia)) err("learn", `${at}: kartu tanpa isi`);
        if (s.sim && !(W.SIM && W.SIM.has(s.sim))) err("learn", `${at}: sim "${s.sim}" tidak ada di sims.js`);
        if (s.art) icOk(s.art, at);
        for (const x of s.list || []) { icOk(x[0], at); if (!x[1]) err("learn", `${at}: item daftar tanpa judul`); }
        for (const x of (s.flow || {}).s || []) { icOk(x[0], at); if (x[2] && !["good", "bad", "key"].includes(x[2])) err("learn", `${at}: nada alur "${x[2]}" tidak dikenal`); }
        if (s.vs) for (const x of [s.vs.a, s.vs.b]) { if (!x) err("learn", `${at}: perbandingan kurang satu sisi`); else icOk(x[0], at); }
        for (const r of (s.calc || {}).rows || []) if (r.length < 2) err("learn", `${at}: baris hitungan tidak lengkap`);
      }
      for (const t of s.items || []) if (!events.has(t)) err("learn", `${at}: urutan "${t}" tidak ada`);
      if ((s.t === "pick" || s.t === "blank") && !(s.opts || s.options || []).length) err("learn", `${at}: soal tanpa pilihan`);
      // urutan tahun kejadian itu hafalan: soal susun sekarang harus sebab-akibat (chain)
      if (s.t === "order" && !(Array.isArray(s.chain) && s.chain.length >= 3 && new Set(s.chain).size === s.chain.length && s.why)) err("learn", `${at}: soal susun butuh chain 3+ langkah berbeda dan why`);
      for (const t of s.rel || []) if (!events.has(t)) err("learn", `${at}: rel "${t}" tidak ada`);
      if (s.t === "match" && (s.pairs || []).length < 2) err("learn", `${at}: soal pasangan kurang dari 2`);
      if (s.t === "build") {
        const bare = t => t.replace(/[.,?!]/g, ""), ws = (s.a || "").split(" ").filter(Boolean).map(bare), key = a => [...a].map(bare).sort().join("|");
        if (ws.length < 3) err("learn", `${at}: kalimat susun terlalu pendek`);
        if (!s.q) err("learn", `${at}: soal susun tanpa pertanyaan`);
        if (!(s.fix >= 0 && ws.length - s.fix >= 2 && ws.length - s.fix <= 5)) err("learn", `${at}: sisa kata untuk disusun harus 2-5`);
        if (!s.why) err("learn", `${at}: soal susun tanpa penjelasan`);
        for (const x of s.x || []) if (ws.includes(bare(x))) err("learn", `${at}: kata pengecoh "${x}" ada di kalimat`);
        for (const t of s.alt || []) if (key(t.split(" ")) !== key(ws)) err("learn", `${at}: urutan lain "${t}" memakai kata yang berbeda`);
      }
    });
  }
  // pelajaran dua bahasa (learn4.js, asal.js): setiap "Indonesia¦English" punya tepat dua sisi, tidak ada ¦ yang lolos ke layar
  for (const f of ["learn4.js", "asal.js"]) for (const m of read(f).matchAll(/"((?:[^"\\\n]|\\.)*¦(?:[^"\\\n]|\\.)*)"/g)) {
    const p = m[1].split("¦"); if (p.length === 2 && !p[0] && !p[1]) continue;
    if (p.length !== 2 || !p[0].trim() || !p[1].trim()) err("learn", `${f}: teks dua bahasa tidak lengkap "${m[1].slice(0, 60)}"`);
    else if (p[0] === p[1]) err("learn", `${f}: kedua bahasa sama persis "${p[0].slice(0, 60)}"`);
  }
  if (JSON.stringify(L.units, (k, v) => k === "say" ? undefined : v).includes("¦")) err("learn", "tanda ¦ belum dipisah per bahasa");
  for (const u of L.units) if (u.fresh) for (const l of u.lessons) {
    const m = (L.meta || {})[l.id] || {}; if (!m.goal || !m.recap || !m.why) err("learn", `${l.id}: goal/recap/why belum lengkap`);
    if (l.steps.filter(s => s.t !== "card").length < 3) err("learn", `${l.id}: soal kurang dari 3`);
    l.steps.forEach((s, i) => { const at = `${l.id}#${i}`;
      if (s.t === "card" && (!s.lead || s.lead.length > 130)) err("learn", `${at}: kalimat pembuka kosong atau lebih dari 130 huruf`);
      if (s.t !== "card" && !s.why) err("learn", `${at}: soal tanpa penjelasan`);
      if (s.t === "pick" && new Set(s.opts).size !== s.opts.length) err("learn", `${at}: pilihan ganda`);
      if (s.t === "blank" && s.q.split("___").length !== 2) err("learn", `${at}: soal isian harus punya satu ___`); });
  }
  // kartu asal-usul (asal.js): semuanya terpasang, pendek, dan nomor langkah lama tidak bergeser
  if (!(W.ASAL || []).length) err("asal", "asal.js tidak termuat");
  const lessons = new Map(L.units.flatMap(u => u.lessons).map(l => [l.id, l]));
  for (const a of W.ASAL || []) {
    const l = lessons.get(a.id), at = `asal ${a.id}`; if (!l) { err("asal", `${at}: pelajaran tidak ada`); continue; }
    const ks = l.steps.map(s => s.k), old = ks.filter(k => typeof k === "number"), i = ks.indexOf("a0");
    if (i !== a.at || ks[i + 1] !== "a1") err("asal", `${at}: kartu atau soalnya tidak di tempatnya`);
    if (old.some((k, n) => k !== n) || old.length !== l.steps.filter(s => !s.dunia).length - 2) err("asal", `${at}: nomor langkah lama berubah`);
    if (!a.card.lead || a.card.lead.length > 130) err("asal", `${at}: kalimat pembuka kosong atau lebih dari 130 huruf`);
    if (!a.q.why || (a.q.opts && new Set(a.q.opts).size !== a.q.opts.length)) err("asal", `${at}: soal tanpa penjelasan atau pilihannya ganda`);
    if (!a.when || !a.head || a.pic.length !== 3) err("asal", `${at}: gambar belum lengkap`);
    for (const p of a.pic) { for (const ic of p[0].split(" ")) icOk(ic, at); if (!p[1] || !p[2]) err("asal", `${at}: gambar tanpa label`); }
  }
  // kartu tambahan yang baru ada dalam bahasa Inggris (TAMBAH di learn.en.js): terpasang hanya di sana, pendek, lengkap gambarnya, dan nomor langkah lama tidak bergeser
  { const E = loadLang(["ideas.en.js", "learn.en.js"]), by = new Map(E.LEARN.units.flatMap(u => u.lessons).map(l => [l.id, l]));
    if (!(E.TAMBAH || []).length) err("tambah", "TAMBAH di learn.en.js tidak termuat");
    for (const a of E.TAMBAH || []) {
      const at = `tambah ${a.id}`, l = by.get(a.id), ada = n => n.split(" ").filter(Boolean); if (!l) { err("tambah", `${at}: pelajaran tidak ada`); continue; }
      const ks = l.steps.map(s => s.k), old = ks.filter(k => typeof k === "number"), i = ks.indexOf("e0");
      if (i < 0 || ks[i + 1] !== "e1" || ks[i + 2] !== a.at) err("tambah", `${at}: kartu atau soalnya tidak di tempatnya`);
      if (old.some((k, n) => k !== n) || old.length !== lessons.get(a.id).steps.filter(s => typeof (s.k ?? 0) === "number").length) err("tambah", `${at}: nomor langkah lama berubah`);
      if (lessons.get(a.id).steps.some(s => /^e/.test(s.k))) err("tambah", `${at}: ikut terpasang di versi Indonesia`);
      if (!a.say || a.say.length > 130 || /¦/.test(JSON.stringify(a))) err("tambah", `${at}: kalimat di layar kosong, lebih dari 130 huruf, atau memakai ¦`);
      if (!a.more || a.more.length > 135 || a.more.split(/(?<=[.!?])\s/).length > 4 || /[\d"“”—;:]/.test(a.more)) err("tambah", `${at}: halaman keduanya kosong, kepanjangan, atau memakai angka dan tanda baca khusus`);
      if (!/^(hi|hmm|wow|yay|wink|oops)$/.test(a.mood)) err("tambah", `${at}: ekspresi "${a.mood}" tidak dikenal`); if (a.term.length > 28) err("tambah", `${at}: istilah lebih dari 28 huruf`);
      for (const n of [...ada(a.gb), ...ada(a.gq), ...ada(a.go)]) if (!W.GAMBAR.ada(n)) err("tambah", `${at}: gambar "${n}" tidak ada di gambar.js`); if (!a.gb || (a.go && ada(a.go).length !== a.q.opts.length)) err("tambah", `${at}: gambarnya kurang`);
      for (const n of [a.card.art, ...((a.card.flow || {}).s || []).map(x => x[0]), ...a.pic.flatMap(p => ada(p[0]))]) icOk(n, at); if (!a.when || !a.head || a.pic.length !== 3 || a.pic.some(p => !p[1] || !p[2])) err("tambah", `${at}: adegannya belum lengkap`);
      if (!a.q.why || (a.q.opts || a.q.chain).length < 3 || new Set(a.q.opts || a.q.chain).size !== (a.q.opts || a.q.chain).length) err("tambah", `${at}: soal tanpa penjelasan atau pilihannya kurang`);
    } }
  // mudah.js: setiap kartu punya satu kalimat sehari-hari, dua bahasa, pendek; kata baru punya arti yang pendek
  vm.runInContext(read("mudah.js"), ctx);
  const MU = W.MUDAH || {}, two = (t, at) => {
    const p = String(t).split("¦"), mood = p.pop(); if (p.length !== 2 || p.some(x => !x.trim())) return err("mudah", `${at}: harus dua bahasa`);
    if (!/^(hi|hmm|wow|yay|wink|oops)$/.test(mood)) err("mudah", `${at}: ekspresi "${mood}" tidak dikenal`);
    for (const x of p) { if (x.length > 130) err("mudah", `${at}: lebih dari 130 huruf`); if (/[‹›]/.test(x)) err("mudah", `${at}: tanda ‹ › tidak dipakai lagi, Wizlet membaca semuanya`); }
  };
  for (const [id, l] of lessons) {
    const want = l.steps.map((s, i) => s.t === "card" && !s.dunia ? String(s.k ?? i) : null).filter(Boolean), have = Object.keys(MU[id] || {});
    for (const k of want) if (!have.includes(k)) err("mudah", `${id}:${k}: kartu tanpa kalimat sehari-hari`); else two(MU[id][k], `${id}:${k}`);
    for (const k of have) if (!want.includes(k)) err("mudah", `${id}:${k}: kalimat sehari-hari tanpa kartu`);
  }
  for (const id of Object.keys(MU)) if (!lessons.has(id)) err("mudah", `${id}: pelajaran tidak ada`);
  // ringkas.js: halaman kedua setiap kartu (dua bahasa, sama persis dengan yang dibacakan Wizlet) dan gambar untuk kartu, soal, dan pilihannya
  vm.runInContext(read("ringkas.js"), ctx);
  { const RK = W.RINGKAS || {}, rinci = JSON.parse(read("scripts/suara/rinci.json")), adegan = read("anim.js"); let polos = 0; // "@nama": adegan di anim.js; "a/b": a untuk Indonesia, b untuk Inggris
    const pic = (t, at, max = 3) => { if (/\//.test(t || "")) return Math.min(...t.split("/").map(x => pic(x, at, max))); const a = String(t || "").split(" ").filter(Boolean); if (a.length > max) err("ringkas", `${at}: lebih dari ${max} gambar`); if (new Set(a).size !== a.length && max < 4) err("ringkas", `${at}: gambar yang sama dua kali`); for (const n of a) if (!(n[0] === "@" ? adegan.includes(`  S.${n.slice(1)} = `) : W.GAMBAR.ada(n))) err("ringkas", `${at}: gambar "${n}" tidak ada di gambar.js`); return a.length; };
    for (const [id, l] of lessons) {
      const have = new Set(Object.keys(RK[id] || {}));
      l.steps.forEach((s, i) => { if (s.dunia) return;
        const k = String(s.k ?? i), at = `${id}:${k}`, x = String((RK[id] || {})[k] || "").split("¦"); have.delete(k);
        if (s.t === "card") {
          const [a, b, dua, satu, ist, term] = x, v = rinci[`${id}-${k}`];
          if (!a || !b) return err("ringkas", `${at}: kartu tanpa halaman kedua`);
          if (!v || v[0] !== a || v[1] !== b) err("ringkas", `${at}: teksnya beda dengan yang dibacakan (rinci.json)`);
          if (!pic(dua, at)) err("ringkas", `${at}: halaman kedua tanpa gambar`); pic(satu, at);
          if (!ist !== !term && !(/^(PPN|APBN)$/.test(ist) && !term)) err("ringkas", `${at}: istilah harus dua bahasa`); if (Math.max((ist || "").length, (term || "").length) > 28) err("ringkas", `${at}: istilah lebih dari 28 huruf`);
        } else { const n = (s.opts || s.options || []).length, ada = pic(x[2], at), op = pic(x[3], at, 9); if (x[0] || x[1]) err("ringkas", `${at}: soal tidak punya teks tambahan`);
          if (op && op !== n) err("ringkas", `${at}: ${op} gambar untuk ${n} pilihan`); if (!ada && !op && ["pick", "tf", "blank", "build"].includes(s.t)) polos++; } });
      for (const k of have) err("ringkas", `${id}:${k}: tidak ada langkahnya`);
    }
    if (polos) err("ringkas", `${polos} soal tanpa gambar sama sekali`);
    for (const id of Object.keys(RK)) if (!lessons.has(id)) err("ringkas", `${id}: pelajaran tidak ada`); }
  // Di negara lain (dunia.js): setiap pelajaran inti ditutup satu kartu, Indonesia di baris pertama, tiga negara, dua bahasa, ada sumbernya, nomor langkah lama tidak bergeser
  { const DU = W.DUNIA || {}, core = L.units.filter(u => u.core).flatMap(u => u.lessons).map(l => l.id);
    for (const id of core) if (!DU[id]) err("dunia", `${id}: pelajaran inti belum punya kartu negara lain`);
    for (const [id, d] of Object.entries(DU)) {
      const l = lessons.get(id), at = `dunia ${id}`; if (!l) { err("dunia", `${at}: pelajaran tidak ada`); continue; }
      const ks = l.steps.map(s => s.k), old = ks.filter(k => typeof k === "number");
      if (ks.filter(k => k === "d").length !== 1 || old.some((k, n) => k !== n)) err("dunia", `${at}: kartunya tidak terpasang sekali atau nomor langkah lama berubah`);
      const isi = (t, max, wajib = true) => { const p = String(t).split("¦"); if (p.length > 2 || p.some(x => !x.trim()) && wajib || (wajib && p.length < 2 && /\s/.test(t) && !/^[A-Z\d]/.test(t))) err("dunia", `${at}: "${String(t).slice(0, 40)}" harus dua bahasa`); for (const x of p) if (x.length > max) err("dunia", `${at}: lebih dari ${max} huruf: "${x.slice(0, 50)}"`); };
      two(d.say, at); if (d.title.split("¦").length !== 2 || d.h.split("¦").length !== 2) err("dunia", `${at}: judul dan keterangannya harus dua bahasa`); isi(d.title, 40); isi(d.h, 70);
      if (d.rows.length !== 3 || d.rows[0][0] !== "Indonesia") err("dunia", `${at}: harus tiga baris, Indonesia yang pertama`);
      for (const [n, t, v, w] of d.rows) { isi(n, 16); isi(t, 28, false); isi(w, 18); if (!(v > 0) || (d.max && v > d.max)) err("dunia", `${at}: angka "${n}" tidak sah`); }
      if (!d.src.length || d.src.some(([n, u]) => !n || !/^https:\/\//.test(u))) err("dunia", `${at}: sumber belum lengkap`);
    } }
  // Versi Inggris dibaca orang yang belum tentu kenal Indonesia: contoh sehari-hari memakai dolar. Rupiah hanya untuk kejadian atau aturan nyata di Indonesia,
  // di pelajaran-pelajaran ini, dan pelajarannya harus menyebut Indonesia atau rupiah.
  const RP_EN = new Set("u2l3 u3l2 u4l1 u4l2 u6l2 u7l1 u9l3 u23l2 u23l3 u31l3 u45l2 u46l1 u47l3 u50l1 u54l1 u56l3".split(" "));
  { const E = loadLang(["ideas.en.js", "learn.en.js"]);
    for (const l of E.LEARN.units.flatMap(u => u.lessons)) {
      const t = JSON.stringify([l, (E.LEARN.meta || {})[l.id], Object.values(MU[l.id] || {}).map(x => String(x).split("¦")[1])]);
      if (/Rp ?\d/.test(t) && !(RP_EN.has(l.id) && /Indonesia|rupiah/i.test(t))) err("inggris", `${l.id}: contoh di versi Inggris memakai rupiah (${(t.match(/.{0,40}Rp ?\d.{0,20}/) || [""])[0]})`);
    }
    for (const x of W.TEBAK || []) { const t = JSON.stringify(x.en || ""); if (/Rp ?\d/.test(t) || (/rupiah/i.test(t) && !/Indonesia/.test(t))) err("inggris", `pertanyaan di Home memakai rupiah tanpa konteks: ${(x.en || {}).q}`); } }
  const kid = new Set(); for (const k of W.KATA || []) {
    if (k.length !== 6 || kid.has(k[0])) err("mudah", `kata "${k[0]}": baris tidak lengkap atau ganda`); kid.add(k[0]);
    if (k[0] !== "-lewati") for (const n of [0, 1]) if (k[n] !== "-" && (!k[2 + n] || k[2 + n].length > 70)) err("mudah", `kata "${k[n]}": arti kosong atau lebih dari 70 huruf`);
  }
  if (kid.size < 100) err("mudah", "daftar kata baru tidak termuat");
  // soal juga muncul sendirian di latihan dan ulasan, jadi tidak boleh menunjuk ke kartu sebelumnya
  for (const [id, l] of lessons) l.steps.forEach((s, i) => { if (s.t !== "card" && /\b(contoh tadi|kartu tadi|cerita tadi|di atas tadi|that example|the card above|the story above)\b/i.test(s.q || "")) err("learn", `${id}#${i}: soal menunjuk ke kartu sebelumnya`); });
  // sim: setiap posisi penggeser menghasilkan angka yang sah, dan tantangannya bisa dicapai
  for (const [k, d] of Object.entries((W.SIM || {}).defs || {})) {
    const vals = d.c.map(([, a, b, st]) => Array.from({ length: Math.round((b - a) / st) + 1 }, (_, i) => a + i * st));
    const all = vals.length === 1 ? vals[0].map(v => [v]) : vals[0].flatMap(a => vals[1].map(b => [a, b])); let hits = 0;
    for (const v of all) { const r = d.f(...v); if (r.hit) hits++;
      if (!r.big || !r.cap || /NaN|undefined|Infinity/.test(r.big + r.cap + r.bars.map(b => b[2]).join())) err("sims", `${k}(${v}): hasil tidak sah`);
      for (const b of r.bars) if (!(b[1] >= 0 && b[1] <= r.max * 1.001)) err("sims", `${k}(${v}): batang "${b[0]}" di luar skala`); }
    if (!hits) err("sims", `${k}: tantangan tidak bisa dicapai`);
    if (d.f(...d.c.map(c => c[4])).hit) err("sims", `${k}: tantangan sudah tercapai sebelum digeser`);
  }
  const unitIds = new Set(L.units.map(u => u.id));
  for (const c of L.chapters || []) for (const u of c.units) if (!unitIds.has(u)) err("learn", `bab ${c.id}: unit "${u}" tidak ada`);
  // setiap unit tepat di satu bab, setiap ide punya unit inti di awal babnya
  const seen = new Map();
  for (const c of L.chapters || []) for (const u of c.units) { if (seen.has(u)) err("learn", `unit ${u} ada di bab ${seen.get(u)} dan ${c.id}`); seen.set(u, c.id); }
  for (const u of L.units) if (!seen.has(u.id)) err("learn", `unit ${u.id} tidak masuk bab mana pun`);
  // satu jalur: Beginner, Intermediate, Advanced. Setiap pelajaran tepat satu kali, dan tautan dari History memakai id bagian i0 sampai i7
  // tiap unit punya gambar tempatnya sendiri di kota
  const kt = { window: {} }, gambar = new Map(); vm.createContext(kt); vm.runInContext(read("kota.js"), kt);
  for (const x of (W.PATHS || []).flatMap(p => p.stages || [])) { const g = kt.window.KOTA(x.id, true); if (/undefined|NaN/.test(g)) err("kota", `gambar ${x.id} rusak`); if (gambar.has(g)) err("kota", `${x.id} memakai gambar yang sama dengan ${gambar.get(g)}`); gambar.set(g, x.id); }
  const road = [], sid = new Set(), dua = t => String(t || "").split("¦").filter(x => x.trim()).length === 2;
  if ((W.PATHS || []).map(p => p.id).join() !== "beginner,intermediate,advanced") err("paths", "harus tepat tiga tingkat: beginner, intermediate, advanced");
  for (const p of W.PATHS || []) {
    icOk(p.icon, `tingkat ${p.id}`); if (!p.title || !dua(p.line)) err("paths", `tingkat ${p.id}: judul atau kalimatnya belum lengkap`);
    for (const x of p.stages || []) {
      if (sid.has(x.id)) err("paths", `id bagian ganda: ${x.id}`); sid.add(x.id); icOk(x.icon, `bagian ${x.id}`);
      if (!x.title || !dua(x.line) || !(x.ls || []).length) err("paths", `bagian ${x.id}: judul, kalimat, atau pelajarannya kosong`);
      for (const l of x.ls || []) { if (!ids.has(l)) err("paths", `bagian ${x.id}: pelajaran "${l}" tidak ada`); if (road.includes(l)) err("paths", `pelajaran ${l} muncul dua kali di jalur`); road.push(l); }
    }
  }
  for (const l of ids) if (!road.includes(l)) err("paths", `pelajaran ${l} tidak ada di jalur`);
  for (let i = 0; i < 8; i++) if (!sid.has("i" + i)) err("paths", `bagian i${i} hilang, padahal dipakai tautan dari halaman lain`);
  // urutan kata, dua bahasa: soal tidak boleh memakai istilah (KATA di mudah.js) yang belum pernah muncul di kartu mana pun sebelumnya di jalur
  for (const en of [false, true]) {
    const E = en ? loadLang(["ideas.en.js", "learn.en.js"]) : ctx.window, side = en ? 1 : 0, by = new Map(E.LEARN.units.flatMap(u => u.lessons).map(l => [l.id, l])), form = new Map(), seen = new Set();
    for (const k of W.KATA || []) if (k[side] !== "-" && k[2 + side]) for (const x of [k[side], ...String(k[4 + side] || "").split(";")]) if (x && x !== "-") form.set(x.toLowerCase(), k[side]);
    const re = new RegExp("(?<![\\p{L}\\d])(" + [...form.keys()].sort((x, y) => y.length - x.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(s|es)?(?![\\p{L}\\d])", "giu");
    const teks = v => typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(teks) : [], kata = t => new Set([...teks(t).join(" \n ").matchAll(re)].map(m => form.get(m[1].toLowerCase())));
    for (const id of road) (by.get(id) || { steps: [] }).steps.forEach((s, i) => {
      // kartu negara lain menutup pelajaran: tidak boleh membawa istilah baru
      if (s.dunia) { const { src, ...isi } = s.dunia; for (const x of kata([s.title, s.say.split("¦")[side], isi])) if (!seen.has(x)) err("kata", `${id} negara lain (${en ? "EN" : "ID"}): memakai "${x}" yang belum diajarkan`); return; }
      if (s.t === "card") { const { art, anim, see, sim, k, t, ...isi } = s; for (const x of kata([isi, String((MU[id] || {})[s.k ?? i] || "").split("¦")[side] || ""])) seen.add(x); return; }
      for (const x of kata([s.q, s.opts, s.pairs, s.chain, s.items, s.a, s.x, s.why])) if (!seen.has(x)) { err("kata", `${id}#${s.k ?? i} (${en ? "EN" : "ID"}): soal memakai "${x}" yang belum muncul di kartu mana pun sebelumnya`); seen.add(x); }
    });
  }
  const IDS = W.IDEAS;
  if (IDS) {
    if (IDS.list.length !== 7) err("ideas", `jumlah ide ${IDS.list.length}, harusnya 7`);
    for (const d of IDS.list) {
      const c = (L.chapters || []).find(x => x.id === d.id);
      if (!c) err("ideas", `ide ${d.id} tidak punya bab`);
      else if (c.units[0] !== d.unit) err("ideas", `bab ${d.id}: unit pertama harus unit inti ${d.unit}`);
      const u = L.units.find(x => x.id === d.unit);
      if (!u || !u.core) err("ideas", `unit inti ${d.unit} hilang atau tidak ditandai core`);
      for (const l of (u ? u.lessons : [])) { const m = (L.meta || {})[l.id] || {}; if (!m.goal || !m.recap || !m.why) err("ideas", `${l.id}: goal/recap/why belum lengkap`); }
    }
    for (const p of (W.RHYMES || {}).patterns || []) if (!IDS.list.some(d => d.n === p.idea)) err("rhymes", `pola ${p.id}: idea ${p.idea} tidak dikenal`);
  }
}

// ---- suara Wizlet: setiap teks yang dibacanya punya rekaman yang teksnya sama persis, sampai habis, di dua bahasa (rekam ulang dengan scripts/suara/rekam.py untuk Indonesia, inggris.py untuk Inggris)
{
  const want = daftar(), have = existsSync(join(ROOT, "voice/daftar.json")) ? JSON.parse(read("voice/daftar.json")) : { id: {}, en: {} };
  // bacaan Rinciannya dan pertanyaannya direkam per level: yang diputar app (RINCI dan SOAL di app.js) harus ada rekamannya, sisanya cuma diingatkan
  const siapDi = n => { const r = (read("app.js").match(new RegExp(`const ${n} = LL\\((\\[.*?\\]), (\\[.*?\\])\\)`)) || []).slice(1).map(x => JSON.parse(x)); if (r.length !== 2) err("suara", `${n} tidak ditemukan di app.js`); return r; };
  const siap = siapDi("RINCI"), siapQ = siapDi("SOAL"), lvQ = new Map(soal().map(x => [x.k, x.level])), antreQ = { id: 0, en: 0 };
  const tingkat = Object.fromEntries(W.PATHS.flatMap(p => p.stages.flatMap(x => x.ls.map(l => [l, p.id])))), antre = { id: 0, en: 0 };
  for (const [i, l] of ["id", "en"].entries()) {
    const dir = join(ROOT, "voice", l), files = new Set(existsSync(dir) ? readdirSync(dir) : []);
    for (const [k, t] of Object.entries(want[l])) {
      if (!t) { err("suara", `${l}/${k}: kalimatnya kosong`); continue; }
      if (/^u.*r$/.test(k) && !(siap[i] || []).includes(tingkat[k.split("-")[0]]) && have[l][k] !== t) { antre[l]++; continue; }
      if (lvQ.has(k) && !(siapQ[i] || []).includes(lvQ.get(k)) && have[l][k] !== t) { antreQ[l]++; continue; }
      if (t.split(/\s+/).length > 30 || split(t).length > 5) err("suara", `${l}/${k}: ${t.split(/\s+/).length} kata dalam ${split(t).length} kalimat, terlalu panjang untuk didengar`);
      if (have[l][k] !== t) err("suara", `${l}/${k}: ${have[l][k] ? "teksnya sudah berubah" : "belum direkam"}, jalankan scripts/suara/${l === "en" ? "inggris" : "rekam"}.py`);
      if (!files.delete(`${k}.mp3`)) err("suara", `${l}/${k}.mp3 tidak ada`); else { const n = statSync(join(dir, `${k}.mp3`)).size; if (n < 4000 || n > 260000) err("suara", `${l}/${k}.mp3: ukurannya ${n} byte, tidak wajar`); }
    }
    for (const f of files) err("suara", `voice/${l}/${f} tidak dipakai`);
  }
  if (antreQ.id + antreQ.en) warn("suara", `pertanyaan menunggu direkam: ${antreQ.id} Indonesia, ${antreQ.en} Inggris`);
  if (antre.id + antre.en) warn("suara", `bacaan Rinciannya menunggu direkam: ${antre.id} Indonesia, ${antre.en} Inggris`);
  // rinci.json: inti halaman Rinciannya, cuma diucapkan. Tiap kunci adalah kartu cerita, cukup satu dua kalimat, dan tidak mengulang kalimat di halaman pertama
  for (const [k, v] of Object.entries(JSON.parse(read("scripts/suara/rinci.json")))) for (const [i, l] of ["id", "en"].entries()) {
    const t = v[i] || "", layar = want[l][k]; if (!layar) { err("rinci", `${l}/${k}: kartunya tidak ada`); continue; }
    if (!t || t.length > 135 || split(t).length > 4) err("rinci", `${l}/${k}: ${t.length} huruf dalam ${split(t).length} kalimat`); if (t === layar) err("rinci", `${l}/${k}: sama dengan halaman pertama`); if (/[\d"“”—;:]/.test(t)) err("rinci", `${l}/${k}: tulis seperti orang bicara, tanpa angka dan tanda baca khusus`);
  }
  // naskah.json: cara mengucapkan teks di layar. Kalimatnya harus sejajar dengan yang di layar, karena wizlet.js menyalakan kalimat yang sedang dibaca
  const naskah = JSON.parse(read("scripts/suara/naskah.json")), tanya = s => /[?…]["”]?$/.test(s);
  for (const l of ["id", "en"]) for (const [k, t] of Object.entries(naskah[l])) {
    if (!want[l][k]) { err("naskah", `${l}/${k}: tidak ada di daftar suara`); continue; }
    const layar = [...split(want[l][k])], baca = [...split(t)];
    if (layar.length !== baca.length) err("naskah", `${l}/${k}: ${baca.length} kalimat, di layar ${layar.length}`);
    else layar.forEach((x, i) => { if (tanya(x) !== tanya(baca[i])) err("naskah", `${l}/${k}: kalimat ${i + 1} ${tanya(x) ? "bertanya di layar, tapi tidak di naskah" : "bertanya di naskah, tapi tidak di layar"}`); });
    if (l === "id" && /\d/.test(t)) err("naskah", `${l}/${k}: tulis angkanya dengan huruf`);
  }
  // kunci yang dipakai di app harus ada
  const keys = Object.keys(want.id), src = ["app.js", "games.js", "daily.js"].map(read).join("\n");
  for (const [, b] of src.matchAll(/VO\.pick\("([a-z]+)"/g)) if (!keys.some(k => k === `${b}1`)) err("suara", `kelompok "${b}" tidak ada di wizlet.js`);
  for (const [, k] of src.matchAll(/"((?:[pgr]-(?:susun|tahun|rima|siapa|bank))|(?:home|gend|daily|again|perfect|out|sim|bad)\d)"/g)) if (!keys.includes(k)) err("suara", `kalimat "${k}" tidak ada di wizlet.js`);
  for (const l of ctx.window.LEARN.units.flatMap(u => u.lessons)) for (const s of l.steps) if (s.t !== "card" && !keys.includes(`${s.t}1`)) err("suara", `${l.id}: soal jenis "${s.t}" belum punya ajakan dari Wizlet`);
}

// ---- Price Stories (barang.js): koinnya 100 dan cocok dengan angka sumbernya, dua bahasa lengkap, kalimatnya pendek, dan ada sumbernya
{
  const c = { window: {} }; vm.createContext(c); vm.runInContext(read("barang.js"), c);
  const ids = new Set(), ROLE = ["buat", "kirim", "bahan", "olah", "jual", "pajak", "untung"];
  for (const b of c.window.BARANG) {
    const at = b.id, two = (t, max, n = 2) => { const x = String(t).split("¦"); if (x.length !== n || x.some(y => !y.trim())) return err("barang", `${at}: "${String(t).slice(0, 40)}" harus dua bahasa`); for (const y of x.slice(0, 2)) if (y.length > max) err("barang", `${at}: lebih dari ${max} huruf: "${y.slice(0, 50)}"`); };
    if (ids.has(at)) err("barang", `${at}: ganda`); ids.add(at);
    two(b.title, 24); two(b.hook, 56); two(b.core, 100); two(b.split.note, 130); two(b.hit.title, 34);
    for (const t of [b.guess.q, b.split.say, b.hit.say]) { two(t, 110, 3); if (!/¦(hi|hmm|wow|yay|wink|oops)$/.test(t)) err("barang", `${at}: ekspresi Wizlet tidak dikenal`); }
    for (const q of [b.guess, b.check]) { two(q.q, 130, q === b.guess ? 3 : 2); two(q.why, 150); if (q.t !== "tf") { if (q.opts.length !== 3) err("barang", `${at}: pilihan harus tiga`); q.opts.forEach(o => two(o, 48)); } else if (typeof q.a !== "boolean") err("barang", `${at}: jawaban benar/salah belum diisi`); }
    const rows = b.split.rows, coins = rows.reduce((n, r) => n + r[4], 0), raw = rows.reduce((n, r) => n + r[5], 0);
    if (coins !== 100) err("barang", `${at}: koinnya ${coins}, harus 100`);
    if (Math.abs(raw - b.split.raw) > b.split.raw * .002) err("barang", `${at}: bagian di sumber berjumlah ${raw}, harganya ${b.split.raw}`);
    if (new Set(rows.map(r => r[0])).size !== rows.length) err("barang", `${at}: dua bagian memakai warna yang sama`);
    for (const [role, ic, n, t, co, r] of rows) { if (!ROLE.includes(role)) err("barang", `${at}: peran "${role}" tidak dikenal`); icOk(ic, `barang ${at}`); two(n, 28); two(t, 100); if (Math.abs(co - r / b.split.raw * 100) > .6) err("barang", `${at}: "${n}" ${co} koin, di sumber ${(r / b.split.raw * 100).toFixed(1)}`); }
    for (const [ic, t, tone] of b.hit.s) { icOk(ic, `barang ${at}`); two(t, 130); if (tone && !["good", "bad", "key"].includes(tone)) err("barang", `${at}: nada "${tone}" tidak dikenal`); }
    for (const e of b.ev) if (!events.has(e)) err("barang", `${at}: kejadian tidak ada: ${e}`);
    if (!b.src.length || b.src.some(([n, u]) => !n || !/^https:\/\//.test(u))) err("barang", `${at}: sumber belum lengkap`);
  }
}

// ---- foto
for (const [k, v] of Object.entries(W.IMAGES || {})) {
  if (!v.src || !existsSync(join(ROOT, v.src))) err("images", `${k}: file ${v.src} hilang`);
  if (!events.has(k) && !people.has(k)) warn("images", `foto "${k}" tidak terpakai`);
}

// foto sendiri: setiap file di images/own harus masuk daftar, dan namanya (slug) cocok dengan tokoh atau kejadian
{
  const fslug = v => String(v).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const known = new Set([...people.keys(), ...events.keys()].map(fslug));
  const own = W.OWN_IMAGES || {};
  for (const [k, f] of Object.entries(own)) {
    if (!existsSync(join(ROOT, decodeURIComponent(f)))) err("images", `foto sendiri ${f} hilang`);
    if (!known.has(k)) warn("images", `images/own: "${k}" tidak cocok dengan nama tokoh atau judul kejadian mana pun`);
  }
  const dir = join(ROOT, "images", "own");
  const files = existsSync(dir) ? readdirSync(dir).filter(f => /\.(jpe?g|png|webp)$/i.test(f)) : [];
  const listed = new Set(Object.values(own).map(f => decodeURIComponent(f).split("/").pop()));
  const stale = files.filter(f => !listed.has(f) && !own[fslug(f.replace(/\.[^.]+$/, ""))]);
  if (stale.length) err("images", `images/own/index.js belum memuat ${stale.join(", ")}: jalankan node scripts/build_own_images.mjs`);
}

// ---- Today's Read (daily.js): ikon, adegan, kejadian Timeline, sumber, dan isi kuis harus valid
{
  const A = loadApp();
  for (const e of A.errors) err("daily", `gagal memuat: ${e}`);
  const DC = appContext(A.W), D = A.W.DAILY || [];
  if (!D.length) err("daily", "window.DAILY kosong atau tidak termuat");
  const ids = new Set();
  for (const d of D) {
    if (ids.has(d.id)) err("daily", `id dobel: ${d.id}`); ids.add(d.id);
    for (const m of checkEntry(d, DC)) err("daily", m);
    if (d.photo && !existsSync(join(ROOT, d.photo.src))) err("daily", `${d.id}: foto hilang ${d.photo.src}`);
  }
  // versi Inggris: berita di daily.en.js, glosarium dan asal nama di tools.en.js harus sejumlah aslinya
  const E = loadApp(["explain.js", "names.js", "daily.en.js", "tools.en.js"]);
  for (const e of E.errors) err("inggris", `gagal memuat: ${e}`);
  for (const [id, en] of Object.entries(E.W.DAILY_EN || {})) { const d = D.find(x => x.id === id); if (!d) err("inggris", `daily.en.js: berita ${id} tidak ada`); else for (const m of checkEn(d, en)) err("inggris", m); }
  // halaman link per berita (baca/ dan read/) harus sama dengan isi daily.js, supaya preview di WhatsApp benar
  const want = buildPages(), have = pagesOnDisk();
  for (const [f, body] of want) if (have.get(f) !== body) err("daily", `${f} ${have.has(f) ? "tidak sama dengan daily.js" : "belum ada"}: jalankan node scripts/daily/pages.mjs`);
  for (const f of have.keys()) if (!want.has(f)) err("daily", `${f} tidak punya berita: jalankan node scripts/daily/pages.mjs`);
  const G = E.W.EXPLAIN.glossary, T = E.W.TOOLS_EN || { g: [], n: {} };
  if (T.g.length !== G.length) err("inggris", `tools.en.js punya ${T.g.length} istilah, glosarium ${G.length}: tambahkan istilah baru di akhir g`);
  T.g.forEach((g, i) => { if (!Array.isArray(g) || !g[0] || !g[2]) err("inggris", `tools.en.js g[${i}] tidak lengkap`); });
  // pengantar koleksi dicari lewat judul koleksi; kalau judulnya diganti tanpa mengganti kuncinya, pengantarnya diam-diam hilang
  const cols = new Set(W.TIMELINE.collections.map(c => c.title));
  for (const k of cols) if (!E.W.EXPLAIN.stories[k]) err("koleksi", `koleksi "${k}" belum punya pengantar di explain.js`);
  for (const [k, ps] of Object.entries(E.W.EXPLAIN.stories)) {
    if (!cols.has(k)) err("koleksi", `pengantar "${k}" di explain.js tidak punya koleksi dengan judul itu`);
    for (const p of ps) if (!T.s[p]) err("inggris", `tools.en.js: pengantar "${k}" belum diterjemahkan: ${p.slice(0, 50)}`);
  }
  for (const k of Object.keys(E.W.NAMES || {})) if (!T.n[k] && !T.n["@" + k]) err("inggris", `tools.en.js: asal nama "${k}" belum diterjemahkan`);
}

// ---- cache & service worker
const vers = new Set([...html.matchAll(/\?v=(\d+)/g)].map(m => m[1]));
const sw = read("sw.js");
const swv = new Set([...sw.matchAll(/\?v=(\d+)/g)].map(m => m[1]));
if (vers.size !== 1) err("cache", `index.html memakai beberapa versi: ${[...vers]}`);
if ([...swv].some(v => !vers.has(v))) err("cache", `sw.js (${[...swv]}) tidak sama dengan index.html (${[...vers]})`);
for (const m of sw.matchAll(/"([^"]+\.(?:js|css|html|png|svg|webmanifest))(?:\?v=\d+)?"/g)) if (!existsSync(join(ROOT, m[1]))) err("sw", `file di cache SW hilang: ${m[1]}`);
for (const m of html.matchAll(/(?:href|src)="(?!https?:|#|data:|mailto:)([^"?#]+)/g)) if (!existsSync(join(ROOT, m[1]))) err("html", `file hilang: ${m[1]}`);
// script inline hanya jalan kalau hash-nya terdaftar di CSP; kalau isinya diubah tanpa memperbarui hash, tema gelap dll. diam-diam mati
{
  const { createHash } = await import("node:crypto");
  const csp = (html.match(/Content-Security-Policy"\s+content="([^"]+)"/) || [])[1] || "";
  for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    const h = `'sha256-${createHash("sha256").update(code).digest("base64")}'`;
    if (!csp.includes(h)) err("csp", `script inline tidak terdaftar di CSP, tambahkan ${h}`);
  }
}

// ---- laporan
console.log(`Data: ${people.size} tokoh, ${events.size} kejadian, ${Object.keys(T.places || {}).length} lokasi, ${(T.families || []).length} keluarga, ${L ? L.units.length : 0} unit belajar`);
if (warns.length) console.log(`\n${warns.length} peringatan:\n  ` + warns.slice(0, 30).join("\n  ") + (warns.length > 30 ? `\n  ...dan ${warns.length - 30} lagi` : ""));
if (errors.length) { console.error(`\n${errors.length} MASALAH:\n  ` + errors.join("\n  ")); process.exit(1); }
console.log("\nSemua cek data lulus.");
