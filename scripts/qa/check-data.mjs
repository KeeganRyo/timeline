// Pemeriksa kesehatan data: jalankan `node scripts/qa/check-data.mjs`.
// Gagal (exit 1) kalau ada referensi rusak, tanggal salah format, file hilang, atau versi cache tidak sinkron.
// Tidak butuh paket apa pun, cukup Node 18+.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { loadApp, appContext, checkEntry, checkEn } from "../daily/lib.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = f => readFileSync(join(ROOT, f), "utf8");
const errors = [], warns = [];
const err = (area, msg) => errors.push(`[${area}] ${msg}`);
const warn = (area, msg) => warns.push(`[${area}] ${msg}`);

// muat semua skrip data seperti di browser, dengan urutan yang sama dengan index.html
const html = read("index.html");
const scripts = [...html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)].map(m => m[1]).filter(f => /^(data|learn\d?|explain|names|quotes|notion-data|series|rhymes|ideas|paths)\.js$|^images\/(manifest|own\/index)\.js$/.test(f));
const ctx = { window: {}, console };
ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of scripts) {
  if (!existsSync(join(ROOT, f))) { err("html", `script hilang: ${f}`); continue; }
  try { vm.runInContext(read(f), ctx, { filename: f }); } catch (e) { err("js", `${f} gagal dijalankan: ${e.message}`); }
}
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
// nama ikon yang tersedia (icons.js), untuk memeriksa ikon di kartu pelajaran
const ICONSET = new Set([...read("icons.js").matchAll(/"([a-z0-9-]+)":\s*"/g)].map(m => m[1]));
const icOk = (ic, at) => { if (!ICONSET.has(ic)) err("learn", `${at}: ikon "${ic}" tidak ada di icons.js`); };
if (L) {
  const ids = new Set();
  for (const u of L.units) for (const l of u.lessons) {
    if (ids.has(l.id)) err("learn", `id pelajaran ganda: ${l.id}`); ids.add(l.id);
    l.steps.forEach((s, i) => {
      const at = `${l.id}#${i}`;
      if (s.see && !events.has(s.see)) err("learn", `${at}: see "${s.see}" tidak ada`);
      if (s.t === "card") {
        if (!Array.isArray(s.text) || !(s.text.length || s.list || s.flow || s.calc || s.vs)) err("learn", `${at}: kartu tanpa isi`);
        if (s.art) icOk(s.art, at);
        for (const x of s.list || []) { icOk(x[0], at); if (!x[1]) err("learn", `${at}: item daftar tanpa judul`); }
        for (const x of (s.flow || {}).s || []) { icOk(x[0], at); if (x[2] && !["good", "bad", "key"].includes(x[2])) err("learn", `${at}: nada alur "${x[2]}" tidak dikenal`); }
        if (s.vs) for (const x of [s.vs.a, s.vs.b]) { if (!x) err("learn", `${at}: perbandingan kurang satu sisi`); else icOk(x[0], at); }
        for (const r of (s.calc || {}).rows || []) if (r.length < 2) err("learn", `${at}: baris hitungan tidak lengkap`);
      }
      for (const t of s.items || []) if (!events.has(t)) err("learn", `${at}: urutan "${t}" tidak ada`);
      if ((s.t === "pick" || s.t === "blank") && !(s.opts || s.options || []).length) err("learn", `${at}: soal tanpa pilihan`);
      if (s.t === "order" && (s.items || []).length < 2) err("learn", `${at}: soal urutan kurang dari 2 item`);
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
  const unitIds = new Set(L.units.map(u => u.id));
  for (const c of L.chapters || []) for (const u of c.units) if (!unitIds.has(u)) err("learn", `bab ${c.id}: unit "${u}" tidak ada`);
  // setiap unit tepat di satu bab, setiap ide punya unit inti di awal babnya
  const seen = new Map();
  for (const c of L.chapters || []) for (const u of c.units) { if (seen.has(u)) err("learn", `unit ${u} ada di bab ${seen.get(u)} dan ${c.id}`); seen.set(u, c.id); }
  for (const u of L.units) if (!seen.has(u.id)) err("learn", `unit ${u.id} tidak masuk bab mana pun`);
  // jalur topik: semua pelajaran harus bisa dicapai lewat minimal satu topik, tanpa pelajaran ganda di satu topik
  const reach = new Set(), pid = new Set();
  for (const p of W.PATHS || []) {
    if (pid.has(p.id)) err("paths", `id topik ganda: ${p.id}`); pid.add(p.id); icOk(p.icon, `topik ${p.id}`);
    for (const k of ["title", "name", "line", "en"]) if (!p[k]) err("paths", `topik ${p.id}: ${k} kosong`);
    const all = p.stages.flatMap(x => x[1]);
    for (const l of all) { if (!ids.has(l)) err("paths", `topik ${p.id}: pelajaran "${l}" tidak ada`); reach.add(l); }
    if (new Set(all).size !== all.length) err("paths", `topik ${p.id}: ada pelajaran ganda`);
  }
  for (const l of ids) if (!reach.has(l)) err("paths", `pelajaran ${l} tidak ada di topik mana pun`);
  if (!reach.size) err("paths", "paths.js tidak termuat");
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
  const G = E.W.EXPLAIN.glossary, T = E.W.TOOLS_EN || { g: [], n: {} };
  if (T.g.length !== G.length) err("inggris", `tools.en.js punya ${T.g.length} istilah, glosarium ${G.length}: tambahkan istilah baru di akhir g`);
  T.g.forEach((g, i) => { if (!Array.isArray(g) || !g[0] || !g[2]) err("inggris", `tools.en.js g[${i}] tidak lengkap`); });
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
