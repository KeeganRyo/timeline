// Pemeriksa tampilan: buka setiap halaman, game, pelajaran, dan tutor di browser sungguhan,
// di layar HP (360, mode gelap) dan desktop (1280, mode terang). Gagal kalau ada:
//   - error JavaScript
//   - halaman melebar ke samping (scroll horizontal)
//   - teks keluar dari kartunya
//   - teks menempel ke tepi kartu (jarak < 8px), seperti label yang menabrak garis
//   - kartu, kotak, dan label kecil yang gayanya beda sendiri (sudut, jarak isi, ukuran huruf)
//   - ilustrasi bergerak yang teksnya sesak, bertumpuk, atau berat sebelah (lihat scenes.mjs)
// Jalankan: `node scripts/qa/check-ui.mjs` (butuh paket playwright dan Chromium).
import { createServer } from "node:http";
import { readdirSync, readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { auditScenes } from "./scenes.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".webp": "image/webp" };

// server statis kecil, supaya tidak butuh apa pun selain Node
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^([/\\])+/, "");
  const file = join(ROOT, path || "index.html");
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  try { const body = await readFile(file); res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }); res.end(body); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}/index.html?nosw=1`;

// ---- detektor, dijalankan di dalam halaman
function detect() {
  const out = [];
  const surf = el => { const c = getComputedStyle(el); const r = parseFloat(c.borderTopLeftRadius) || 0;
    const bg = !/rgba\(0, 0, 0, 0\)|transparent/.test(c.backgroundColor);
    return r >= 8 && (bg || c.backgroundImage !== "none" || c.boxShadow !== "none" || parseFloat(c.borderLeftWidth) > 0 || parseFloat(c.borderTopWidth) > 0); };
  const hidden = el => { for (let a = el; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (s.display === "none" || s.visibility === "hidden" || +s.opacity === 0) return true; if (a.tagName === "DETAILS" && !a.open && !a.querySelector(":scope > summary")?.contains(el)) return true; } return false; };
  const name = e => (e.className && typeof e.className === "string" ? "." + e.className.trim().split(/\s+/).join(".") : e.tagName.toLowerCase());
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), seen = new Set(), rg = document.createRange();
  while (tw.nextNode()) {
    const t = tw.currentNode; if (!t.data.trim()) continue;
    const el = t.parentElement; if (!el || seen.has(el)) continue; seen.add(el);
    if (el.closest("script,style,svg,option,select,textarea,input,.leaflet-container,.av,[hidden]") || hidden(el)) continue;
    rg.selectNodeContents(t); const tr = rg.getBoundingClientRect(); if (!tr.width || !tr.height) continue;
    let a = el; while (a && a !== document.body && !surf(a)) a = a.parentElement;
    if (!a || a === document.body) continue;
    const c = getComputedStyle(a); if (/auto|scroll|hidden/.test(c.overflowX)) continue;
    let clipped = false; for (let p = el; p && p !== a; p = p.parentElement) { const q = getComputedStyle(p); if (/auto|scroll|hidden/.test(q.overflowX) || q.position === "absolute" || q.position === "fixed") { clipped = true; break; } }
    if (clipped) continue;
    const ar = a.getBoundingClientRect(); if (ar.height < 34) continue;
    const L = tr.left - ar.left, R = ar.right - tr.right, T = tr.top - ar.top, B = ar.bottom - tr.bottom;
    const txt = `"${t.data.trim().slice(0, 40)}"`;
    if (Math.min(L, R) < -1.5 || Math.min(T, B) < -2) out.push(`teks keluar dari ${name(a)}: ${txt}`);
    else if (L < Math.min(8, parseFloat(c.borderTopLeftRadius) / 2) || R < 6 || T < 3 || B < 3) out.push(`teks menempel tepi ${name(a)}: ${txt} (kiri ${L | 0}, kanan ${R | 0}, atas ${T | 0}, bawah ${B | 0})`);
  }
  // teks yang tertutup elemen lain (misalnya lencana "vs" yang tertimpa kartu di sebelahnya).
  // Diuji dengan elementFromPoint di tengah baris pertama setiap teks yang terlihat di layar.
  const fixedish = e => { for (let a = e; a && a !== document.body; a = a.parentElement) { const q = getComputedStyle(a).position; if (q === "fixed" || q === "sticky") return a; } return null; };
  for (const el of seen) {
    if (el.closest("script,style,svg,option,select,textarea,input,.leaflet-container,.av,[hidden]") || hidden(el)) continue;
    const t = [...el.childNodes].find(n => n.nodeType === 3 && n.data.trim()); if (!t) continue;
    let srOnly = false; for (let a = el; a && a !== document.body; a = a.parentElement) { const q = getComputedStyle(a); if (q.clip !== "auto" || q.clipPath !== "none") { srOnly = true; break; } }
    if (srOnly) continue; // teks khusus pembaca layar memang disembunyikan
    rg.selectNodeContents(t); const r = rg.getClientRects()[0]; if (!r || r.width < 4 || r.height < 4) continue;
    const x = r.left + Math.min(r.width / 2, 12), y = r.top + r.height / 2;
    if (x < 1 || y < 1 || x > innerWidth - 1 || y > innerHeight - 1) continue;
    let inView = true; for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const q = getComputedStyle(a); if (/auto|scroll|hidden|clip/.test(q.overflowX + q.overflowY)) { const ar = a.getBoundingClientRect(); if (x < ar.left || x > ar.right || y < ar.top || y > ar.bottom) { inView = false; break; } } }
    if (!inView) continue;
    const h = document.elementFromPoint(x, y); if (!h || h === el || el.contains(h) || h.contains(el)) continue;
    const fx = fixedish(h); if (fx && !fx.contains(el)) continue;
    // teks yang sedang tergulir di bawah bilah tetap (misalnya footer pelajaran) bukan tabrakan tata letak
    let sc = el.parentElement; while (sc && sc !== document.body && !/auto|scroll/.test(getComputedStyle(sc).overflowY)) sc = sc.parentElement;
    if (sc && sc !== document.body && !sc.contains(h)) continue;
    if (fixedish(el) && !fx) continue;
    out.push(`teks tertutup ${name(h)}: "${t.data.trim().slice(0, 40)}"`);
  }
  // elemen melayang (position:absolute) tanpa z-index yang menumpuk saudara sesudahnya: di Safari saudara yang
  // sedang/selesai beranimasi (transform) digambar di atasnya, jadi lencana seperti "vs" bisa hilang.
  for (const a of document.querySelectorAll("body *")) {
    const c = getComputedStyle(a); if (c.position !== "absolute" || c.zIndex !== "auto" || hidden(a) || a.closest("svg,.leaflet-container")) continue;
    const r = a.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
    for (let n = a.nextElementSibling; n; n = n.nextElementSibling) {
      const q = getComputedStyle(n); if (q.position === "absolute" || q.position === "fixed" || hidden(n)) continue;
      const nr = n.getBoundingClientRect(); const ix = Math.min(r.right, nr.right) - Math.max(r.left, nr.left), iy = Math.min(r.bottom, nr.bottom) - Math.max(r.top, nr.top);
      if (ix > 2 && iy > 2) { out.push(`elemen melayang ${name(a)} menumpuk ${name(n)} tanpa z-index`); break; }
    }
  }
  // tombol berbentuk pil: isi harus di tengah (jarak kiri dan kanan seimbang), kecuali tombol dengan bulatan panah .arr
  for (const el of document.querySelectorAll("a,button")) {
    if (hidden(el) || el.querySelector(".arr") || el.classList.contains("pchip")) continue; // .pchip: foto bulat memang menempel di kiri
    const r = el.getBoundingClientRect(); if (r.height < 28 || r.width < r.height + 12 || r.width > innerWidth * .9) continue;
    const c = getComputedStyle(el); if ((parseFloat(c.borderTopLeftRadius) || 0) < r.height / 2 - 1 || !surf(el)) continue;
    const rg = document.createRange(); rg.selectNodeContents(el); const cr = rg.getBoundingClientRect(); if (!cr.width) continue;
    const L = cr.left - r.left, R = r.right - cr.right;
    if (Math.abs(L - R) > 8 && Math.min(L, R) < 12) out.push(`isi tombol ${name(el)} tidak seimbang (kiri ${Math.round(L)}px, kanan ${Math.round(R)}px)`);
  }
  if (document.documentElement.scrollWidth > innerWidth + 1) out.push(`halaman melebar ${document.documentElement.scrollWidth}px > ${innerWidth}px`);
  return out;
}

// tombol atau kolom isian yang tidak kelihatan bentuknya: warnanya sama dengan latar dan tanpa garis atau bayangan.
// Contoh nyata: pilihan jawaban Quiz di mode terang (putih di atas putih, garisnya transparan).
function invisibleControls() {
  const P = s => { const m = (s.match(/[\d.]+/g) || []).map(Number); return /^color\(srgb/.test(s) ? [m[0] * 255, m[1] * 255, m[2] * 255, m[3] ?? 1] : /^rgb/.test(s) ? [m[0], m[1], m[2], m[3] ?? 1] : [0, 0, 0, 0]; };
  const over = (f, g) => [0, 1, 2].map(i => f[i] * f[3] + g[i] * (1 - f[3])).concat(1);
  const far = (a, b) => Math.max(...[0, 1, 2].map(i => Math.abs(a[i] - b[i]))) > 5;
  const back = e => {
    const st = [];
    for (let a = e; a; a = a.parentElement) { const c = getComputedStyle(a); if (/url\(/.test(c.backgroundImage)) return null; const k = P(c.backgroundColor); if (k[3] > 0) st.push(k); if (k[3] >= 1) break; }
    return st.reverse().reduce((r, k) => over(k, r), [255, 255, 255, 1]);
  };
  const out = [];
  for (const e of document.querySelectorAll("button,select,textarea,input:not([type=range],[type=checkbox],[type=radio],[type=file])")) {
    const r = e.getBoundingClientRect(), c = getComputedStyle(e), bg = P(c.backgroundColor);
    if (r.width < 28 || r.height < 28 || bg[3] === 0 || c.visibility === "hidden" || !(e.textContent.trim() || e.placeholder)) continue; // latar transparan = tombol teks, memang tanpa bentuk
    const pb = back(e.parentElement); if (!pb) continue;
    const me = over(bg, pb); if (far(me, pb)) continue;
    if (["Top", "Right", "Bottom", "Left"].some(s => parseFloat(c[`border${s}Width`]) > 0 && far(over(P(c[`border${s}Color`]), me), pb))) continue;
    if ((c.boxShadow.match(/(?:rgba?|color)\([^)]*\)/g) || []).some(s => far(over(P(s), pb), pb))) continue;
    out.push(`tombol tidak kelihatan bentuknya: ${e.tagName.toLowerCase()}.${String(e.className).trim().split(/\s+/).join(".")} "${(e.textContent.trim() || e.placeholder).slice(0, 30)}"`);
  }
  return [...new Set(out)];
}

// kotak yang warnanya beda sendiri: elemen bersudut siku dengan latar beda dari permukaan di belakangnya, padahal tidak selebar permukaan itu.
// Contoh nyata: bilah tombol di sambutan versi desktop (warna halaman di atas kartu).
function oddBoxes() {
  const P = s => { const m = (s.match(/[\d.]+/g) || []).map(Number); return /^color\(srgb/.test(s) ? [m[0] * 255, m[1] * 255, m[2] * 255, m[3] ?? 1] : /^rgb/.test(s) ? [m[0], m[1], m[2], m[3] ?? 1] : [0, 0, 0, 0]; };
  const over = (f, g) => [0, 1, 2].map(i => f[i] * f[3] + g[i] * (1 - f[3])).concat(1);
  const back = e => { const st = []; for (let a = e; a; a = a.parentElement) { const c = getComputedStyle(a); if (/url\((?!"?data:)/.test(c.backgroundImage)) return null; const k = P(c.backgroundColor); if (k[3] > 0) st.push(k); if (k[3] >= 1) break; } return st.reverse().reduce((r, k) => over(k, r), [255, 255, 255, 1]); };
  const name = e => e.tagName.toLowerCase() + (typeof e.className === "string" && e.className.trim() ? "." + e.className.trim().split(/\s+/).join(".") : "") + (e.id ? "#" + e.id : "");
  const out = [];
  for (const e of document.querySelectorAll("body *")) {
    if (e.closest("svg,.leaflet-container,script,style,canvas,mark,abbr,.sr") || /^(IMG|I|B|EM|SPAN|HR|INPUT|PROGRESS|CANVAS|VIDEO|IFRAME)$/.test(e.tagName)) continue;
    if (!e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
    const c = getComputedStyle(e), bg = P(c.backgroundColor); if (bg[3] === 0) continue;
    const r = e.getBoundingClientRect(); if (r.width < 60 || r.height < 20) continue;
    const pb = back(e.parentElement); if (!pb) continue; const me = over(bg, pb);
    if (Math.max(...[0, 1, 2].map(i => Math.abs(me[i] - pb[i]))) <= 2) continue;
    if (Math.max(...["TopLeft", "TopRight", "BottomLeft", "BottomRight"].map(k => parseFloat(c[`border${k}Radius`]) || 0)) >= 6) continue;
    let s = e.parentElement; while (s && s !== document.documentElement && P(getComputedStyle(s).backgroundColor)[3] === 0 && !/auto|scroll|hidden|clip/.test(getComputedStyle(s).overflowX)) s = s.parentElement;
    const sc = getComputedStyle(s), q = s === document.documentElement || s === document.body ? { left: 0, right: document.documentElement.clientWidth, top: -1e9, bottom: 1e9 } : s.getBoundingClientRect();
    const bw = parseFloat(sc.borderLeftWidth) || 0;
    if (r.left - q.left <= bw + 2 && q.right - r.right <= bw + 18) { // selebar permukaannya: cukup pastikan sudut membulatnya tidak bocor
      const rad = parseFloat(sc.borderBottomLeftRadius) || 0, clip = /hidden|clip|auto|scroll/.test(sc.overflowX);
      if (rad >= 8 && !clip && (Math.abs(r.top - q.top) < 3 || Math.abs(r.bottom - q.bottom) < 3)) out.push(`sudut siku ${name(e)} keluar dari sudut bulat ${name(s)}`);
      continue;
    }
    out.push(`kotak beda warna ${name(e)} di atas ${name(s)} (${Math.round(r.width)}x${Math.round(r.height)}, ${me.slice(0, 3).map(Math.round)} vs ${pb.slice(0, 3).map(Math.round)})`);
  }
  return [...new Set(out)];
}

// tombol yang tampak terpilih padahal cuma menerima fokus dari dialog yang baru dibuka (garis fokus tanpa keyboard)
function fakeFocus() {
  const e = document.activeElement; if (!e || e === document.body || document.documentElement.dataset.kb || /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)) return [];
  const c = getComputedStyle(e);
  return c.outlineStyle !== "none" && parseFloat(c.outlineWidth) > 0 ? [`garis fokus tanpa keyboard di "${(e.textContent.trim() || e.getAttribute("aria-label") || e.className).slice(0, 30)}"`] : [];
}

// teks yang nyaris tidak terbaca: kontras di bawah 3:1 terhadap warna latar terdekat (latar bergambar dilewati)
function lowContrast() {
  const c = s => { const m = (s.match(/[\d.]+/g) || []).map(Number); return /^color\(srgb/.test(s) ? [m[0] * 255, m[1] * 255, m[2] * 255, m[3] ?? 1] : [m[0], m[1], m[2], m[3] ?? 1]; };
  const over = (f, g) => [0, 1, 2].map(i => f[i] * f[3] + g[i] * (1 - f[3])).concat(1);
  const lum = k => { const [r, g, b] = k.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  // kilau tipis (gradien yang hampir bening) bukan latar sungguhan: warna di bawahnya tetap diperiksa
  const sheen = s => !/url\(/.test(s) && (s.match(/(?:rgba?|color)\([^)]*\)/g) || []).every(k => c(k)[3] <= .25);
  const page = document.documentElement.dataset.theme === "dark" ? [20, 18, 28, 1] : [255, 255, 255, 1], out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
    const e = n.parentElement; if (!n.nodeValue.trim() || !e.offsetParent || e.closest("svg,script,style,.leaflet-container,[disabled]")) continue;
    const cs = getComputedStyle(e); if (cs.visibility === "hidden") continue;
    const st = []; let img = false;
    for (let q = e; q; q = q.parentElement) { const s = getComputedStyle(q); if (s.backgroundImage !== "none" && !sheen(s.backgroundImage)) { img = true; break; } const k = c(s.backgroundColor); if (k[3] > 0) st.push(k); if (k[3] === 1) break; }
    const solid = st.length && st[st.length - 1][3] === 1; if (img && !solid) continue;
    let g = solid ? st.pop() : page; while (st.length) g = over(st.pop(), g);
    const a = lum(over(c(cs.color), g)), d = lum(g), cr = (Math.max(a, d) + .05) / (Math.min(a, d) + .05);
    if (cr < 3) out.push(`kontras teks ${cr.toFixed(1)}:1 di .${String(e.className).split(" ")[0] || e.tagName} "${n.nodeValue.trim().slice(0, 30)}"`);
  }
  return [...new Set(out)].slice(0, 5);
}

// satu sistem gaya: kartu utama, kartu baris, dan kotak isi punya sudut dan jarak isi yang sama di semua halaman,
// tidak ada tulisan kapital semua, dan tidak ada segitiga bawaan browser di tombol buka-tutup.
function styleSystem() {
  const out = [], seen = e => e.getClientRects().length && e.offsetWidth > 40, name = e => "." + String(e.className).trim().split(/\s+/)[0];
  const pad = getComputedStyle(document.documentElement).getPropertyValue("--pad").trim();
  const set = (sel, r, p) => { for (const e of document.querySelectorAll(sel)) { if (!seen(e)) continue; const c = getComputedStyle(e);
    if (c.borderTopLeftRadius !== r) out.push(`sudut ${name(e)} ${c.borderTopLeftRadius}, seharusnya ${r}`);
    if (p && c.paddingLeft !== p) out.push(`jarak isi ${name(e)} ${c.paddingLeft}, seharusnya ${p}`); } };
  set(".swidget,.pt-head,.le-box,.gdaily,.gcard,.rintro,.rhead,.rsec,.rbox,.rwatch,.mzcard,.cform,.fx,.essay,.kqcard,.otd,.fam:not(.av),.lcard,.svside,.svempty", "20px", pad);
  set(".hcard,.pstep,.qcard,.gstage,.mzrail,.nplotw,.qhero,.dl-card,.col .cfaces,.map", "20px");
  set(".mzans,.lfee>div,.rpnb,.nlesson>p,.hubc,.cbars li,.lbars li", "16px", "18px");
  set(".pt-st,.rq,.rpick,.fabout,.tsteps,.ntscroll,.tpc button", "16px");
  set(".mzqa>div,.nmbox,.simple,.ctx,.rhy,.mzleg,.gdb,.rlu,.rsrow li,.frlesson", "12px", "16px");
  for (const e of document.querySelectorAll("summary")) if (seen(e) && getComputedStyle(e).display === "list-item" && getComputedStyle(e).listStyleType !== "none") out.push(`tombol buka-tutup memakai segitiga bawaan browser: "${e.textContent.trim().slice(0, 40)}"`);
  // sudut hanya boleh dari satu skala (sampai 8, lalu 12, 16, 20, atau bulat penuh), tulisan tidak dikapitalkan, foto tidak diwarnai abu-abu
  const boleh = v => v.endsWith("%") || parseFloat(v) <= 8 || [12, 16, 20].includes(parseFloat(v)) || parseFloat(v) >= 99;
  for (const e of document.querySelectorAll(".band *,.dlg *,.lesson *")) { if (!e.getClientRects().length || e.closest("svg,.leaflet-control-container")) continue; const c = getComputedStyle(e);
    const r = c.borderTopLeftRadius.split(" ")[0]; if (!boleh(r)) out.push(`sudut ${name(e)} ${r} di luar skala 8, 12, 16, 20`);
    if (c.textTransform === "uppercase") out.push(`huruf kapital semua di ${name(e)}`);
    if (e.tagName === "IMG" && c.filter.includes("grayscale")) out.push(`foto ${name(e.parentElement)} dibuat abu-abu`); }
  return [...new Set(out)];
}
const PANES = "beranda,ide,rencana,belajar,kamus,kuis,main,linimasa,rima,koleksi,peta,jelajah,investasi,mazhab,sistem,hitung,analisis,nabung,pinjam,pajak,buyout,barang,kutipan,kutipan-hari-ini,guru,silsilah,rentang,simpan".split(",");
// mode ketiga: versi Inggris (hanya Beranda, Learn, dan beberapa pelajaran inti), sekaligus memastikan tidak ada teks Indonesia yang tersisa di pelajaran
const MODES = [{ w: 360, h: 780, theme: "dark" }, { w: 1280, h: 860, theme: "light" }, { w: 390, h: 844, theme: "light", lang: "en" }].filter(m => !process.env.QA_WIDTH || m.w === +process.env.QA_WIDTH);
const problems = new Map(); // pesan -> tempat pertama
const browser = await chromium.launch();

// ---- anggaran kecepatan untuk Beranda: hanya yang perlu untuk layar pertama yang boleh dimuat
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/fonts\.g|tile\.openstreetmap|youtube|wikimedia/, r => r.abort());
  const p = await ctx.newPage(); const reqs = [];
  p.on("request", r => reqs.push(new URL(r.url()).pathname));
  await p.goto(`${BASE}#beranda`, { waitUntil: "load" }); await p.waitForTimeout(400);
  const imgs = reqs.filter(u => u.startsWith("/images/")).length;
  const BUDGET = { requests: 45, images: 12 };
  if (reqs.length > BUDGET.requests) problems.set(`Beranda memuat ${reqs.length} file (batas ${BUDGET.requests})`, "anggaran kecepatan");
  if (imgs > BUDGET.images) problems.set(`Beranda memuat ${imgs} foto (batas ${BUDGET.images}); foto di panel tersembunyi harus loading="lazy"`, "anggaran kecepatan");
  if (reqs.some(u => u.includes("leaflet"))) problems.set("Leaflet ikut dimuat di Beranda; seharusnya baru saat peta dibuka", "anggaran kecepatan");
  const cards = await p.$$eval("#tl > li", e => e.length);
  if (cards > 0) problems.set(`daftar Timeline (${cards} kartu) dirender saat Beranda dibuka; seharusnya ditunda`, "anggaran kecepatan");
  await ctx.close();
}

// tombol bahasa: diklik sungguhan dari dua arah, dengan dan tanpa #bagian di alamat (bahasa lewat localStorage saja tidak cukup)
if (process.env.QA_ONLY !== "lessons") for (const h of ["", "#belajar", "#linimasa"]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "id-ID", timezoneId: "Asia/Jakarta" });
  await ctx.addInitScript(() => { try { localStorage.setItem("tl.ob", JSON.stringify("done")); } catch {} });
  await ctx.route(/tile\.openstreetmap|cartocdn|youtube|wikimedia/, r => r.abort());
  const p = await ctx.newPage(); await p.goto(BASE + h); await p.waitForSelector("#tblang");
  for (const want of ["en", "id"]) {
    await p.click("#tblang");
    // pakai evaluate berulang, bukan waitForFunction: waitForFunction butuh eval, yang diblokir CSP situs ini
    let ok = false;
    for (const end = Date.now() + 40000; !ok && Date.now() < end; await p.waitForTimeout(250)) ok = await p.evaluate(w => document.readyState === "complete" && document.documentElement.lang === w && document.querySelector("#tblang span")?.textContent === w.toUpperCase(), want).catch(() => false);
    if (!ok) { problems.set(`tombol bahasa tidak mengganti ke ${want}`, h || "beranda"); break; }
    if (h && !p.url().endsWith(h)) problems.set("ganti bahasa memindahkan halaman", h);
  }
  await ctx.close();
}

// ---- suara Wizlet (wizlet.js), dengan rekaman sungguhan: kartu cerita dan cara main dibaca sampai habis (kalimatnya menyala bergantian),
// soal cuma instruksinya, mulutnya bergerak mengikuti suara, wajahnya sesuai situasi,
// ketukan mengulang, suara dimatikan = diam sampai Wizlet diketuk, dan keluar dari pelajaran = berhenti
// halamannya dibuka bergantian: dua belas halaman yang dimuat bersamaan membuat mesin CI kehabisan waktu
let antre = Promise.resolve();
const buka = (p, url) => { const x = antre.then(() => p.goto(url)); antre = x.catch(() => {}); return x; };
async function voice(lang) {
  const spoken = JSON.parse(readFileSync(new URL("../../voice/daftar.json", import.meta.url), "utf8"))[lang], at = `suara Wizlet (${lang})`, fail = msg => { if (!problems.has(msg)) problems.set(msg, at); };
  const open = async ({ sound = true, ob = "done" } = {}) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "id-ID", timezoneId: "Asia/Jakarta" }), clips = [];
    await ctx.route(/tile\.openstreetmap|cartocdn|youtube|wikimedia|zgo|goatcounter/, r => r.abort());
    await ctx.addInitScript(([on, o]) => { try { if (o) localStorage.setItem("tl.ob", JSON.stringify(o)); localStorage.setItem("tl.sound", JSON.stringify(on)); } catch {} }, [sound, ob]);
    const p = await ctx.newPage(); p.setDefaultTimeout(8000); p.on("pageerror", e => fail(`error JS: ${e.message}`));
    p.on("response", r => { const m = r.url().match(/\/voice\/(\w+)\/([\w-]+)\.mp3/); if (!m) return; clips.push(m[2]); if (m[1] !== lang) fail(`memutar suara bahasa "${m[1]}"`); if (!r.ok()) fail(`rekaman ${m[2]} gagal dimuat (${r.status()})`); });
    const go = async h => { await p.goto("about:blank"); await buka(p, `${BASE}${BASE.includes("?") ? "&" : "?"}lang=${lang}#${h}`); await p.waitForTimeout(600); };
    // tunggu Wizlet mulai bicara; hasilnya kunci rekaman yang diputar
    const heard = async (ms = 5000) => { const t = Date.now(); let a = []; while (Date.now() - t < ms && !(a = await p.evaluate(() => window.VOICE.history.splice(0))).length) await p.waitForTimeout(60); return a; };
    const says = async (what, re) => { const a = await heard(); if (!a.length) fail(`${what}: Wizlet diam`); else if (a.length > 1) fail(`${what}: bicara ${a.length} kali`); else if (!re.test(a[0])) fail(`${what}: mengucapkan "${a[0]}"`); return a[0] || ""; };
    // selama bicara: mulutnya membuka lebar, lalu menutup sampai kurang dari 60% bukaan itu; sesudahnya: diam dan wajahnya kembali
    const mouth = async (what, sel) => {
      const r = await p.evaluate(async q => { const v = [], t = performance.now(), lit = [], want = [...document.querySelectorAll(`${q} .wzsay`)].map((_, i) => i).join(), key = window.VOICE.talking; let two = false;
        while (window.VOICE.talking && performance.now() - t < 20000) { const m = document.querySelector(`${q} .wzr.talk .w-mo`), x = m && m.style.transform.match(/scale\([\d.]+,\s*([\d.]+)\)/); if (x) v.push(+x[1]); const on = [...document.querySelectorAll(`${q} .wzsay`)].map((s, i) => getComputedStyle(s).boxShadow !== "none" && s.classList.contains("on") ? i : -1).filter(i => i >= 0); if (on.length > 1) two = true; if (on.length && on[0] !== lit[lit.length - 1]) lit.push(on[0]); await new Promise(r => setTimeout(r, 40)); }
        return { n: v.length, lo: Math.min(...v), hi: Math.max(...v), lit: lit.join(), two, want, key, text: [...document.querySelectorAll(`${q} .wzsay`)].map(s => s.textContent).join(" "), left: !!document.querySelector(".wzr.talk, .wzsay.on"), on: window.VOICE.talking }; }, sel);
      if (r.n < 5) fail(`${what}: mulut Wizlet tidak bergerak`); else if (r.hi < .7 || r.lo > r.hi * .6) fail(`${what}: mulut Wizlet hampir tidak bergerak (${r.lo} sampai ${r.hi})`);
      if (r.lit !== r.want || r.two) fail(`${what}: kalimatnya harus menyala satu per satu sampai habis (${r.want}), yang menyala ${r.lit || "tidak ada"}`); if (r.want && r.text !== spoken[r.key]) fail(`${what}: di layar "${r.text}", yang dibaca "${spoken[r.key]}"`); if (r.left || r.on) fail(`${what}: mulut atau kalimatnya tidak berhenti setelah selesai bicara`);
    };
    const face = sel => p.evaluate(q => document.querySelector(q)?.dataset.mood, sel);
    return { p, go, heard, says, mouth, face, clips, close: () => ctx.close() };
  };
  const quiet = async (a, what) => { const h = await a.heard(1100); if (h.length) fail(`${what}: seharusnya diam, terdengar "${h[0]}"`); };
  await Promise.all([
    async () => { // semua halaman Rinciannya: Wizlet membacakan intinya, bukan diam atau mengulang kalimat halaman sebelumnya
      const a = await open({ sound: false }), { p } = a; await a.go("belajar"); await p.evaluate(() => window.__learn.easy()); await p.waitForFunction(() => window.MUDAH);
      const r = await p.evaluate(() => { const L = window.__learn, o = []; for (const n of L.nodes.filter(x => x.kind === "lesson")) { L.start("lesson", n.id); const S = L.S; S.queue.forEach((s, i) => { if (s.t !== "card") return; S.phase = "ask"; S.i = i; S.sub = 0; L.draw(); if (!S.pages.includes("more")) return; S.sub = 1; L.draw(); o.push(document.querySelector("#lesson .le-in").dataset.say); }); } return o; });
      if (r.length < 400) fail(`halaman rincian: cuma ${r.length} yang terbuka`); const diam = r.filter(k => !spoken[k]); if (diam.length) fail(`halaman rincian tanpa bacaan Wizlet: ${diam.length} (${diam.slice(0, 5).join()})`); await a.close();
    },
    async () => { // pelajaran: pembuka, kartu, rincian, soal, tanggapan benar dan salah, ulangi, berhenti
      const a = await open(), { p } = a; await a.go("belajar");
      await p.evaluate(() => window.__learn.start("lesson", "u0l1")); await p.click(".le-top"); await a.says("pembuka pelajaran", /^start\d$/); await p.click(".le-in [data-wz]"); await a.says("ketukan di pembuka", /^start\d$/);
      await p.click(".le-go"); await a.says("kartu pelajaran", /^u0l1-0$/); await a.mouth("kartu pelajaran", ".le-in");
      if (!/^(hi|hmm|wow|yay|wink|oops)$/.test(await a.face(".le-in .wzr"))) fail("kartu pelajaran: ekspresi Wizlet tidak dikenal");
      await p.click(".le-in [data-wz]"); await a.says("ketukan pada Wizlet", /^u0l1-0$/);
      await p.click(".le-go"); await a.says("halaman rincian", /^u0l1-0r$/); await a.mouth("halaman rincian", ".le-in"); await p.click(".le-in [data-wz]"); await a.says("ketukan di halaman rincian", /^u0l1-0r$/);
      for (const good of [true, false]) {
        for (let i = 0; i < 6 && !await p.$("[data-opt]"); i++) { await p.click(".le-go"); await p.waitForTimeout(150); }
        // kartu yang dilewati cepat boleh sempat bicara; yang harus terdengar terakhir adalah ajakan menjawab
        const q = []; for (let i = 0; i < 4 && !/^(pick|tf|blank|when)\d$/.test(q[q.length - 1] || ""); i++) q.push(...await a.heard(3000)); if (!/^(pick|tf|blank|when)\d$/.test(q[q.length - 1] || "")) fail(`soal: mengucapkan "${q.join()}"`);
        const i = await p.evaluate(g => { const S = window.__learn.S; return S.queue[S.i].opts.findIndex(o => !!o.ok === g); }, good);
        await p.click(`[data-opt="${i}"]`); await quiet(a, "memilih jawaban"); await p.click(".le-go");
        const k = await a.says(good ? "jawaban benar" : "jawaban salah", good ? /^ok\d$/ : /^(bad|again)\d$/), m = await a.face(".le-fb .wzr");
        if (good ? !/^(yay|love|wink)$/.test(m) : !/^(oops|sad)$/.test(m)) fail(`ekspresi setelah jawaban ${good ? "benar" : "salah"}: "${m}"`);
        if (!await p.evaluate(x => document.querySelector(".le-fb b").textContent === window.VOICE.text(x), k)) fail("judul tanggapan berbeda dengan yang diucapkan");
        await p.click(".le-fb [data-wz]"); await a.says("ulangan tanggapan", new RegExp(`^${k}$`)); await p.click(".le-go");
      }
      await a.heard(900); await p.click(".le-in [data-wz]"); await a.heard(); await p.click("[data-le=close]"); await p.waitForTimeout(200);
      if (await p.evaluate(() => window.VOICE.talking)) fail("Wizlet tetap bicara setelah pelajaran ditutup"); await a.close();
    },
    async () => { // game
      const a = await open(), { p } = a;
      for (const [g, act] of [["susun", "[data-slot]"], ["tahun", "[data-gsubmit]"], ["rima", "[data-gpick]"], ["siapa", "[data-gwho]"], ["bank", "[data-gd]"]]) {
        await a.go("main"); await p.click(`[data-game="${g}"]`); await a.says(`cara main ${g}`, new RegExp(`^g-${g}$`)); await a.mouth(`cara main ${g}`, "#gstage"); await p.click("[data-gplay]"); await a.says(`soal ${g}`, new RegExp(`^p-${g}$`)); await a.mouth(`soal ${g}`, "#gstage");
        await p.click(act); await a.says(`hasil di game ${g}`, g === "bank" ? /^[pr]-bank$/ : /^(ok|bad)\d$/); await p.click("#gstage [data-wz]"); await a.says(`ketukan di game ${g}`, g === "bank" ? /^[pr]-bank$/ : /^(ok|bad)\d$/);
      }
      await a.close();
    },
    async () => { // Quiz, Home, dan Today's Read: diam sampai diketuk, dan rekamannya tidak dimuat sebelum perlu
      const a = await open(), { p } = a; await a.go("beranda"); await quiet(a, "Home baru dibuka"); if (a.clips.length) fail(`Home memuat rekaman sebelum diketuk: ${a.clips.join()}`);
      await p.click(".hgreet [data-wz]"); await a.says("sapaan Home", /^tb0$/); await a.mouth("sapaan Home", ".hgreet"); await p.click(".hopt"); await a.says("tebakan di Home", /^(ok\d|bad1)$/);
      await a.go("kuis"); await quiet(a, "Quiz baru dibuka"); await p.click("#qcard [data-wz]"); await a.says("soal Quiz", /^pick\d$/); await p.click(".qopt"); await a.says("hasil Quiz", /^(ok|bad)\d$/); await p.click("#qnext"); await a.says("soal Quiz berikutnya", /^pick\d$/);
      await a.go("barang"); await quiet(a, "Price Stories baru dibuka"); await p.click("[data-brg=kopi]"); await a.says("tebakan cerita harga", /^b-kopi-tebak$/); await a.mouth("tebakan cerita harga", ".le-in"); await p.click('[data-opt="0"]'); await p.click(".le-go"); await a.says("hasil tebakan cerita harga", /^(ok\d|tebak1)$/);
      await p.click(".le-go"); await a.says("pembagian harga", /^b-kopi-bagi$/); await p.click(".le-go"); await a.says("siapa yang kena", /^b-kopi-kena$/); await p.click(".le-go"); await a.says("soal cerita harga", /^tf\d$/);
      await a.go("harian"); await quiet(a, "Today's Read baru dibuka"); await p.click(".dl-meta [data-wz]"); await a.says("Today's Read", /^daily1$/); await a.close();
    },
    async () => { // sambutan: bahasa yang sama langsung disapa, lalu satu kalimat per langkah
      const a = await open({ ob: "" }), { p } = a; await buka(p, `${BASE}${BASE.includes("?") ? "&" : "?"}lang=${lang}`); await p.waitForSelector(".obdlg"); await p.waitForTimeout(300);
      if (await p.$("[data-oblang]")) await p.click(`[data-oblang="${lang}"]`); else await p.click(".obdlg [data-wz]"); await a.says("sambutan", /^ob0$/); await a.mouth("sambutan", ".obdlg");
      await p.click('[data-ob="next"]'); await a.says("sambutan: menit", /^ob1$/); await p.click("[data-obm]"); await a.says("sambutan: rencana", /^ob2$/); await a.mouth("sambutan: rencana", ".obdlg"); await a.close();
    },
    async () => { // suara dimatikan: tidak bicara sendiri dan tidak memuat rekaman, tapi ketukan tetap berbunyi
      const a = await open({ sound: false }), { p } = a; await a.go("belajar"); await p.click("body", { position: { x: 5, y: 300 } }); await p.evaluate(() => window.__learn.start("lesson", "u0l1")); await quiet(a, "suara dimatikan"); if (a.clips.length) fail("rekaman dimuat padahal suara dimatikan");
      await p.click(".le-in [data-wz]"); await a.says("ketukan saat suara mati", /^start\d$/); await a.close();
    },
  ].map(f => f().catch(e => fail(`tes berhenti: ${e.message.split("\n").filter(l => /waiting for|Timeout|intercepts/.test(l)).slice(0, 3).join(" ").trim() || e.message.slice(0, 120)}`))));
}
if (process.env.QA_ONLY !== "lessons" && (!process.env.QA_WIDTH || +process.env.QA_WIDTH === 390)) await Promise.all([voice("id"), voice("en")]);
if (process.env.QA_ONLY === "voice") MODES.length = 0;

for (const m of MODES) {
  const ctx = await browser.newContext({ viewport: { width: m.w, height: m.h } });
  await ctx.addInitScript(([t, lang]) => { try { localStorage.setItem("tl.theme", JSON.stringify(t)); localStorage.setItem("tl.sound", "false"); localStorage.setItem("tl.ob", JSON.stringify("done")); localStorage.setItem("tl.lang", JSON.stringify(lang)); } catch {} }, [m.theme, m.lang || "id"]);
  await ctx.route(/tile\.openstreetmap|cartocdn|youtube|wikimedia/, r => r.abort());
  const p = await ctx.newPage(), tag = `${m.w}px ${m.theme}${m.lang ? " " + m.lang : ""}`;
  let where = "";
  const add = (msg, at = where) => { const k = `${tag} · ${msg}`; if (!problems.has(k)) problems.set(k, at); };
  p.on("pageerror", e => add(`error JS: ${e.message}`));
  p.on("console", x => { if (x.type() === "error" && !/Failed to load resource|ERR_|net::/i.test(x.text())) add(`console error: ${x.text().slice(0, 160)}`); });
  const check = async at => {
    where = at; for (const f of [detect, oddBoxes, fakeFocus, styleSystem]) for (const msg of await p.evaluate(f)) add(msg, at);
    if (m.lang === "en") { const left = await p.evaluate(() => { const ov = document.getElementById("lesson"); const t = ov && !ov.hidden ? ov.innerText : ""; const hit = t.replace(/[^.\n]*\bshort for\b[^.\n]*/gi, "").match(/[^.\n]*\b(yang|dengan|untuk|tidak|adalah|sudah|belum|kalimat|pelajaran|kata|kunci|artinya|jawaban|pilih|ketuk|soal|benar|berapa|kenapa|nama|harga|bulan|tahun)\b[^.\n]*/i); return hit ? hit[0].trim().slice(0, 90) : ""; }); if (left) add(`teks Indonesia di versi Inggris: "${left}"`, at); }
  };
  const fresh = async hash => { await p.goto("about:blank"); await p.goto(`${BASE}#${hash}`); await p.waitForTimeout(700); };

  // versi Inggris: semua halaman tanpa sisa bahasa Indonesia, dan kejadian yang dibuka tidak meluber
  if (process.env.QA_ONLY !== "lessons" && m.lang === "en") {
    await fresh("linimasa");
    for (const pane of ["linimasa", "rima", "koleksi", "silsilah", "rentang", "harian", "kutipan-hari-ini", "kamus", "jelajah", "investasi", "mazhab", "sistem", "kutipan", "hitung", "analisis", "buyout", "nabung", "pinjam", "pajak", "kuis", "main"]) {
      await p.evaluate(h => { location.hash = h; }, pane); await p.waitForTimeout(700);
      if (pane === "linimasa") { await p.evaluate(() => [...document.querySelectorAll("#tl .morebtn")].slice(0, 60).forEach(b => b.click())); await p.waitForTimeout(500); }
      await check(`halaman #${pane}`);
      for (const msg of [...await p.evaluate(lowContrast), ...await p.evaluate(invisibleControls)]) add(msg, `halaman #${pane}`);
      const left = await p.evaluate(id => { const orig = [...document.querySelectorAll(`#${id} [lang="id"]`)].map(e => e.innerText.trim()); const t = document.getElementById(id).innerText.split("\n").filter(x => !/, (Public domain|CC )|short for|Indonesian word|in Indonesian/i.test(x) && !orig.some(o => o.includes(x.trim()))); return t.filter(x => (x.match(/\b(yang|dengan|untuk|tidak|adalah|karena|menjadi|setelah|sebagai|dari|lahir|wafat|kejadian|tahun|bulan|juta|miliar|triliun|pilih|cari|soal|benar|kutipan|istilah)\b/gi) || []).length >= 1).slice(0, 3); }, pane);
      for (const x of left) add(`teks Indonesia di versi Inggris: "${x.trim().slice(0, 90)}"`, `halaman #${pane}`);
    }
    // profil semua tokoh dan awal tiap cerita: label dan tanggalnya juga harus Inggris
    await fresh("guru");
    const sisa = await p.evaluate(async () => { const BLN = /\b(sekarang|Kini|berusia|tahun|Januari|Februari|Maret|Mei|Juni|Juli|Agustus|Oktober|Desember|Lahir|Wafat|Belum ada|(Tambah|Ganti) foto|Salin|Tutup|Lihat|Profil|Sebelumnya|Berikutnya)\b/, NAMA = /Mei (Fung|Kim)|Juni Setiawati/, out = [], jeda = ms => new Promise(r => setTimeout(r, ms)); let n = 0;
      const baca = (sel, di) => { const e = document.querySelector(sel), t = e.innerText.split("\n").map(x => x.trim()).filter(Boolean); if (t.length > 3) n++; for (const x of t) if (BLN.test(x) && !NAMA.test(x)) out.push([x.slice(0, 80), di]); };
      const id = [...new Set([...document.querySelectorAll("[data-profile]")].map(e => e.dataset.profile))];
      for (const i of id) { document.querySelector(`[data-profile="${i}"]`).click(); await jeda(40); baca("#profile", "profil " + i); document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await jeda(10); }
      location.hash = "koleksi"; await jeda(500); const c = document.querySelectorAll("#koleksi .col [data-story]");
      for (const b of c) { b.click(); await jeda(40); for (let k = 0; k < 2; k++) { baca("#reel", "cerita " + b.dataset.story); document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })); await jeda(60); } document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await jeda(20); }
      return { n, harus: id.length + c.length * 2, out }; });
    if (sisa.n < sisa.harus) add(`hanya ${sisa.n} dari ${sisa.harus} profil dan cerita yang terbaca`, "profil dan cerita (en)");
    for (const [x, di] of sisa.out.slice(0, 5)) add(`teks Indonesia di versi Inggris: "${x}"`, di);
    for (const g of ["susun", "tahun", "rima", "siapa", "bank"]) {
      await fresh("main"); await p.evaluate(g => document.querySelector(`[data-game="${g}"]`).click(), g); await p.waitForTimeout(300); await check(`game ${g} (en), layar awal`);
      await p.evaluate(() => document.querySelector("[data-gplay]").click()); await p.waitForTimeout(300);
      await p.evaluate(() => { for (const s of ["[data-ghint]", "[data-gsubmit]", "[data-slot]", "[data-gpick]", "[data-gwho]", "[data-gd]"]) document.querySelector(s)?.click(); }); await p.waitForTimeout(300); await check(`game ${g} (en), sesudah menjawab`);
      const left = await p.evaluate(() => ([...document.querySelectorAll("#main [lang=\"id\"]")].reduce((t, e) => t.replace(e.innerText, ""), document.getElementById("main").innerText).match(/[^\n]*\b(yang|dengan|untuk|tidak|adalah|benar|tahun|kuartal|kutipan)\b[^\n]*/i) || [""])[0].slice(0, 90));
      if (left) add(`teks Indonesia di versi Inggris: "${left}"`, `game ${g}`);
    }
  }

  if (process.env.QA_ONLY !== "lessons" && !m.lang) {
  await fresh("beranda");
  // bar tab: tombol harus mengisi seluruh lebar bar (jumlah kolom ikut jumlah tab), dan setiap halaman punya judul yang sama dengan label menunya
  const bar = await p.evaluate(() => {
    const t = document.getElementById("tabbar"), as = [...t.querySelectorAll("a")].filter(a => a.offsetParent);
    if (!as.length) return null;
    const r = t.getBoundingClientRect(), cs = getComputedStyle(t), pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const used = as[as.length - 1].getBoundingClientRect().right - as[0].getBoundingClientRect().left;
    return { gap: Math.round(r.width - pad - used) };
  });
  if (bar && bar.gap > 8) add(`bar tab menyisakan ruang kosong ${bar.gap}px`, "bar tab");
  const rhythm = [];
  for (const pane of PANES) { await p.evaluate(h => { location.hash = h; }, pane); await p.waitForTimeout(450); await check(`halaman #${pane}`);
    for (const msg of [...await p.evaluate(lowContrast), ...await p.evaluate(invisibleControls)]) add(msg, `halaman #${pane}`);
    const mis = await p.evaluate(id => {
      const cur = document.querySelector("#subnav a[aria-current]"), el = document.getElementById(id);
      if (!cur || !el || el.hidden || cur.getAttribute("href") !== "#" + id) return "";
      const h = el.querySelector("h2.sec"); const ht = h ? h.textContent.trim() : "";
      return h && ht !== cur.textContent.trim() ? `label menu "${cur.textContent.trim()}" beda dengan judul halaman "${ht}"` : "";
    }, pane);
    if (mis) add(mis, `halaman #${pane}`);
    // pola judul yang sama di semua halaman: judul, (penghitung bergaya .dsub), lalu satu paragraf pengantar
    const head = await p.evaluate(id => {
      const el = document.getElementById(id); if (!el || el.hidden || ["beranda", "top", "rencana"].includes(id)) return ""; // rencana: kartu tutor + streak, bukan halaman berjudul
      const h = el.querySelector("h2.sec"); if (!h) return "halaman tanpa judul h2.sec";
      if (!el.querySelector(".intro")) return "halaman tanpa paragraf pengantar (.intro)";
      const c = h.closest(".dhead")?.querySelector(":scope > :not(h2):not(.dsub):not(.btn)");
      return c ? `penghitung di samping judul pakai .${c.className || c.tagName}, seharusnya .dsub` : "";
    }, pane);
    if (head) add(head, `halaman #${pane}`);
    // irama jarak: catat jarak bar sub-menu ke isi pertama, dan isi terakhir ke kotak Tentang
    const gap = await p.evaluate(id => {
      const el = document.getElementById(id), sub = document.getElementById("subnav"), ab = document.querySelector(".fabout");
      if (!el || el.hidden || !sub || !sub.offsetParent || document.querySelector("#subnav a[aria-current]")?.getAttribute("href") !== "#" + id) return null;
      const wrap = el.querySelector(":scope > .wrap") || el; const first = [...wrap.children].find(c => c.offsetParent);
      if (!first) return null;
      const shift = Math.round(scrollY); // kunjungan pertama harus mulai dari paling atas (tanpa lompatan anchor bawaan browser)
      document.documentElement.style.scrollBehavior = "auto"; window.scrollTo(0, 0); // bar sub-menu menempel, jadi ukur dari posisi paling atas
      return { shift, top: Math.round(first.getBoundingClientRect().top - sub.getBoundingClientRect().bottom), end: ab && ab.offsetParent ? Math.round(ab.getBoundingClientRect().top - wrap.getBoundingClientRect().bottom) : null };
    }, pane);
    if (gap && gap.shift > 2) add(`halaman terbuka sudah tergulir ${gap.shift}px, judulnya tertutup bar sub-menu`, `halaman #${pane}`);
    if (gap) rhythm.push([pane, gap]); }
  // semua halaman harus punya jarak atas dan bawah yang sama (selisih maksimal 2px dari yang paling umum)
  const modeOf = xs => { const c = new Map(); xs.forEach(x => c.set(x, (c.get(x) || 0) + 1)); return [...c].sort((x, y) => y[1] - x[1])[0]?.[0]; };
  for (const k of ["top", "end"]) {
    const m0 = modeOf(rhythm.map(([, g]) => g[k]).filter(v => v != null));
    for (const [pane, g] of rhythm) if (g[k] != null && Math.abs(g[k] - m0) > 2) add(`jarak ${k === "top" ? "atas" : "ke kotak Tentang"} ${g[k]}px, halaman lain ${m0}px`, `halaman #${pane}`);
  }
  // Beranda: jarak antar-section harus sama
  await fresh("beranda");
  const hg = await p.evaluate(() => {
    const ids = ["top", "rencana", "ide"].map(i => document.getElementById(i)).filter(e => e && !e.hidden && e.offsetParent);
    const box = e => (e.querySelector(":scope > .wrap") || e).getBoundingClientRect();
    const out = []; for (let i = 1; i < ids.length; i++) out.push([ids[i].id, Math.round(box(ids[i]).top - box(ids[i - 1]).bottom)]);
    const ab = document.querySelector(".fabout"); if (ab && ids.length) out.push(["tentang", Math.round(ab.getBoundingClientRect().top - box(ids[ids.length - 1]).bottom)]);
    return out;
  });
  const between = hg.filter(([k]) => k !== "tentang").map(([, v]) => v);
  for (const [id, v] of hg) if (id !== "tentang" && Math.abs(v - Math.max(...between)) > 2) add(`jarak sebelum #${id} ${v}px, section lain ${Math.max(...between)}px`, "Beranda");
  const endH = hg.find(([k]) => k === "tentang"), endO = modeOf(rhythm.map(([, g]) => g.end).filter(v => v != null));
  if (endH && endO != null && Math.abs(endH[1] - endO) > 2) add(`jarak ke kotak Tentang ${endH[1]}px, halaman lain ${endO}px`, "Beranda");

  // hero: tebakan bisa dijawab, penjelasannya muncul, dan tetap terjawab setelah dimuat ulang
  await p.click("#hguess [data-tb='0']"); await p.waitForTimeout(150); await check("hero: tebakan terjawab");
  if (!(await p.$("#hguess .hwhy")) || !(await p.$("#hguess .hopt.right"))) add("tebakan di hero tidak menampilkan jawaban", "Beranda");
  await fresh("beranda"); if (!(await p.$("#hguess .hgo"))) add("jawaban tebakan hilang setelah dimuat ulang", "Beranda");
  // semua tebakan harus muat di kartu
  const nTb = await p.evaluate(() => window.TEBAK.length);
  if (m.w < 800) for (let n = 0; n < nTb; n++) { await p.evaluate(n => localStorage.setItem("tl.tebak", JSON.stringify({ n, a: null, d: "" })), n); await fresh("beranda"); await p.click("#hguess [data-tb='1']"); await check(`hero: tebakan ${n + 1}`); }

  // kuis: 60 soal berturut-turut tanpa soal yang sama, dan istilah yang sama tidak muncul lagi dalam 6 soal terakhir
  await p.evaluate(() => { const d = {}; for (const u of window.LEARN.units) for (const l of u.lessons) if (/^u(16|40|41)l/.test(l.id)) d[l.id] = { at: "2026-01-01", best: 100 }; localStorage.setItem("tl.learn", JSON.stringify({ done: d })); localStorage.removeItem("tl.qseen"); });
  for (const mode of ["concept", "mix", "history"]) {
    await fresh("kuis"); await p.click(`[data-qmode=${mode}]`);
    const rep = await p.evaluate(() => { const seen = [], bad = []; for (let i = 0; i < 60; i++) {
      const c = document.querySelector("#qcard"), t = c.querySelector(".qtext").textContent, k = t + "|" + (c.querySelector(".qdef")?.textContent || "") + (/lebih dulu|first/.test(t) ? [...c.querySelectorAll(".qopt")].map(x => x.textContent).sort().join() : "");
      if (seen.includes(k)) bad.push(k.slice(0, 80)); seen.push(k); c.querySelector(".qopt").click(); document.querySelector("#qnext").click(); } return bad; });
    if (rep.length) add(`soal kuis berulang (${mode}): ${rep.length}x, misalnya "${rep[0]}"`, "kuis");
  }
  await p.evaluate(() => localStorage.removeItem("tl.learn"));

  // tutor: isi pengaturan lalu lihat rencana
  // sambutan pertama kali: dari tombol Atur tutor di Learn. Satu pertanyaan saja (berapa menit), lalu rencana siap
  await fresh("belajar");
  if (!(await p.$("[data-le=ob]"))) add("tombol Atur tutor untuk pengguna baru tidak muncul", "tutor");
  else {
    await p.click("[data-le=ob]"); await p.waitForTimeout(300); await check("sambutan: layar 1");
    await p.click("[data-ob=next]"); await p.waitForTimeout(200); await check("sambutan: menit");
    await p.click("[data-obm='10']"); await p.waitForTimeout(400); await check("sambutan: rencana siap");
    const first = await p.evaluate(() => [document.querySelector(".ob-road li span").textContent, window.LEARN.units.flatMap(u => u.lessons).find(l => l.id === window.PATHS[0].stages[0].ls[0]).title]);
    if (m.lang !== "en" && first[0] !== first[1]) add(`pelajaran pertama di rencana salah: ${first}`, "tutor");
    await p.click("[data-ob=done]"); await p.waitForTimeout(300);
    if (await p.$(".obdlg")) add("sambutan tidak tertutup", "tutor");
    await p.evaluate(() => { location.hash = "#rencana"; }); await p.waitForTimeout(500);
    await check("tutor: rencana");
    await p.click("[data-tp=edit]"); await p.waitForTimeout(200); await check("tutor: ubah rencana");
    if ((await p.$$eval("[data-tpm][aria-pressed=true]", e => e.map(x => x.dataset.tpm).join())) !== "10") add("menit yang dipilih tidak tersimpan", "tutor");
    await p.click("[data-tpm='5']"); await p.waitForTimeout(300);
    if ((await p.evaluate(() => JSON.parse(localStorage.getItem("tl.learn")).prof.mins)) !== 5 || await p.$("[data-tpm]")) add("mengubah menit tidak tersimpan", "tutor");
  }

  // satu jalan: tiga tingkat di Home dan Learn, tepat satu langkah berikutnya, nomor urut, dan setiap bagian bisa dibuka.
  // Pengguna lama (profil dengan topik dan level) tetap membawa progresnya.
  await p.evaluate(() => localStorage.setItem("tl.learn", JSON.stringify({ prof: { goal: "crises", goals: ["crises", "money"], level: "new", mins: 10 }, path: "crises", lvl: { u44l1: "new" }, done: { u44l1: { at: "2026-01-01", best: 100 } } })));
  await fresh("beranda");
  const tier = await p.$$eval("#idegrid [data-tier]", e => e.map(x => x.dataset.tier).join());
  if (tier !== "beginner,intermediate,advanced") add(`tingkat di Home salah: ${tier}`, "beranda (pengguna lama)");
  if (await p.$("#hplan [data-tpm], #tplan [data-tpm]")) add("pengguna lama diminta mengatur rencana lagi", "beranda (pengguna lama)");
  await check("beranda: pengguna lama"); await p.click("#idegrid [data-tier=intermediate]"); await p.waitForTimeout(400);
  const y = await p.evaluate(() => Math.round(document.querySelector("#jalur-intermediate").getBoundingClientRect().top)); if (y < 40 || y > 260) add(`kartu tingkat tidak menggulir ke tempatnya: ${y}`, "beranda (pengguna lama)");
  await fresh("belajar");
  for (const t of await p.evaluate(() => window.PATHS.map(t => ({ id: t.id, st: t.stages.map(x => `bab-${x.id}`), n: t.stages.flatMap(x => x.ls).length })))) {
    for (const id of t.st) if (!await p.evaluate(id => document.getElementById(id).classList.contains("open"), id)) await p.click(`[data-sec="${id}"]`);
    await p.waitForTimeout(100);
    const no = await p.$$eval(`#jalur-${t.id} .pt-li:not(.rev) .pt-node`, e => e.map(x => +(x.getAttribute("aria-label").match(/\d+/) || [0])[0]));
    if (no.length !== t.n || no.some((x, i) => x !== i + 1)) add(`nomor pelajaran ${t.id} tidak urut atau kurang: ${no}`, "jalur");
    await check(`jalur ${t.id}, semua bagian terbuka`);
  }
  if ((await p.$$(".pt-li.cur")).length !== 1) add("langkah berikutnya harus tepat satu", "jalur");
  if (!await p.$(".pt-li.done [data-node=u44l1]")) add("progres pengguna lama hilang dari jalur", "jalur");
  const s1 = (await p.evaluate(() => `bab-${window.PATHS[2].stages[0].id}`)); await p.click(`[data-sec="${s1}"]`); await p.waitForTimeout(100);
  if (await p.evaluate(id => document.getElementById(id).classList.contains("open") || !!document.querySelector(`#${id} .pt-ol`), s1)) add("bagian tidak bisa ditutup lagi", "jalur");
  // pelajaran terkunci menjelaskan alasannya, dan tautan dari halaman lain membuka bagian yang tepat
  await p.click(".pt-li.lock .pt-node"); if (!(await p.$(".pt-li.lock.open .pt-open [data-le=start]"))) add("pelajaran terkunci tidak menjelaskan alasannya", "jalur");
  await check("jalur: pelajaran terkunci dibuka");
  await fresh("belajar"); await p.evaluate(() => window.TL_SHOW.idea("i4")); await p.waitForTimeout(400);
  const lk = await p.evaluate(() => { const e = document.querySelector("#bab-i4"); return [e.classList.contains("open"), Math.round(e.getBoundingClientRect().top)]; });
  if (!lk[0] || lk[1] < 40 || lk[1] > 260) add(`tautan ide salah: ${lk}`, "jalur");
  await p.evaluate(() => localStorage.removeItem("tl.learn"));

  // overlay: cari, simpanan, cerita
  for (const id of ["tbsearch", "tbsaved", "tbstory"]) {
    await fresh("linimasa"); const b = p.locator(`#${id}:visible`);
    if (!(await b.count())) continue;
    await b.click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(400);
    if (id === "tbstory") for (const msg of await p.evaluate(lowContrast)) add(msg, `overlay #${id}`);
    if (id === "tbsearch") { await p.keyboard.type("medici"); await p.waitForTimeout(400); }
    await check(`overlay #${id}`);
  }

  // link ke satu berita Today's Read (halaman kecil di baca/ dan read/), lalu "Jelasin ke temen" sampai gambarnya jadi
  {
    const dir = m.lang === "en" ? "read" : "baca", f = readdirSync(join(ROOT, dir)).filter(x => x.endsWith(".html")).sort()[0];
    await p.goto(`${BASE.replace(/index\.html.*$/, "")}${dir}/${f}`); await p.waitForTimeout(900);
    const at = await p.evaluate(() => [location.hash, !!document.querySelector("#harian:not([hidden]) .dl-card.open")]);
    if (at[0] !== `#baca-d${f.slice(0, -5)}` || !at[1]) add(`link ${dir}/${f} tidak membuka beritanya: ${at}`, "berita dibagikan");
    else {
      await check("berita dari link"); await p.click("[data-dshare]");
      await p.waitForSelector(".shprev img", { timeout: 6000 }).catch(() => add("gambar tidak jadi", "Jelasin ke temen"));
      await p.waitForTimeout(300); await check("Jelasin ke temen");
      const im = await p.evaluate(() => { const i = document.querySelector(".shprev img"), r = i && i.getBoundingClientRect(); return i ? [i.naturalWidth, i.naturalHeight, r.bottom <= innerHeight && r.top >= 0] : [0]; });
      if (im[0] !== 1080 || im[1] < 1000 || !im[2]) add(`gambar tidak utuh: ${im}`, "Jelasin ke temen");
      await p.keyboard.press("Escape"); if (await p.$(".shdlg")) add("Escape tidak menutup dialog", "Jelasin ke temen");
    }
  }

  // Price Stories: keenam cerita, semua langkah, tebakan salah tidak dihukum, soal salah diulang, dan jalur belajar tidak tersentuh
  await fresh("barang");
  for (const id of await p.$$eval("[data-brg]", e => e.map(x => x.dataset.brg))) {
    const at = `cerita harga ${id}`, before = await p.evaluate(() => JSON.stringify([__learn.L.done, __learn.L.at, __learn.L.last, __learn.L.miss, __learn.L.srs]));
    await p.click(`[data-brg="${id}"]`); await p.waitForTimeout(250); await check(`${at}: tebak`);
    const pickIt = ok => p.evaluate(ok => { const S = __learn.S, s = S.queue[S.i]; document.querySelector(`[data-opt="${s.opts.findIndex(o => o.ok === ok)}"]`).click(); }, ok), go = async () => { await p.click(".le-go"); await p.waitForTimeout(120); };
    await pickIt(false); await go(); if (await p.$(".le-opt.wrong,.le-foot.bad")) add("tebakan pembuka dihukum", at); await check(`${at}: hasil tebakan`);
    await go(); await p.waitForTimeout(1300); await check(`${at}: 100 koin`); if (await p.$$eval(".le-koin i", e => e.length) !== 100) add("koinnya bukan 100", at);
    if (!await p.evaluate(() => { const n = [...document.querySelectorAll(".le-koin i")]; return n.length && n.every(i => Math.abs(i.offsetWidth - i.offsetHeight) < 1.5 && getComputedStyle(i).backgroundColor !== "rgba(0, 0, 0, 0)"); })) add("ada koin yang gepeng atau tidak berwarna", at);
    await go(); await p.waitForTimeout(700); await check(`${at}: siapa yang kena`); await go(); await check(`${at}: soal`);
    await pickIt(false); await go(); if (!await p.$(".le-foot.bad")) add("jawaban salah tidak ditanggapi", at); if (await p.$(".le-qsc")) add("ilustrasi pelajaran lain muncul di soal", at); await check(`${at}: jawaban salah`);
    await go(); await pickIt(true); await go(); await check(`${at}: jawaban benar`); await go(); await p.waitForTimeout(500); await check(`${at}: selesai`);
    if (!await p.$(".le-src a")) add("tidak ada sumber di akhir cerita", at);
    if (await p.evaluate(() => JSON.stringify([__learn.L.done, __learn.L.at, __learn.L.last, __learn.L.miss, __learn.L.srs])) !== before) add("cerita harga mengubah jalur belajar", at);
    await p.click('.le-foot [data-le="close"]'); await p.waitForTimeout(150);
    if (!await p.$(`[data-brg="${id}"] .brg-ok`)) add("cerita yang selesai tidak ditandai", at);
  }

  // semua game: layar awal dan beberapa langkah
  await fresh("main");
  const games = await p.$$eval("[data-game]", e => e.map(x => x.dataset.game));
  for (const g of games) {
    await fresh("main"); await p.click(`[data-game="${g}"]`, { timeout: 5000 }).catch(() => add(`game ${g} tidak bisa dibuka`));
    await p.waitForTimeout(300); await check(`game ${g}`);
    for (let r = 0; r < 5; r++) {
      const b = p.locator(".gstage button:not(.gback):not([disabled]):visible").first();
      if (!(await b.count())) break;
      await b.click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(250); await check(`game ${g}, langkah ${r + 1}`);
    }
  }

  }
  // pelajaran: mainkan beberapa pelajaran pertama dan satu dari bab terakhir, termasuk satu jawaban salah
  if (m.lang) { await fresh("beranda"); await check("beranda (en)"); }
  // tutor versi Inggris: dari sambutan sampai form ubah rencana, tanpa sisa bahasa Indonesia
  if (m.lang === "en") {
    const idn = async (sel, at) => { const l = await p.evaluate(s => (document.querySelector(s).innerText.match(/[^\n]*\b(yang|dengan|untuk|sudah|belum|menit|sehari|pilih|ketuk|tujuan|rencana|santai|rutin|serius|batal|main|ubah|berapa|seberapa|mulai|lanjut|kembali)\b[^\n]*/i) || [""])[0], sel); if (l) add(`teks Indonesia di versi Inggris: "${l.slice(0, 90)}"`, at); };
    await fresh("belajar"); await p.click("[data-le=ob]"); await p.waitForTimeout(250); await idn(".obdlg", "sambutan 1 (en)");
    await p.click("[data-ob=next]"); await p.waitForTimeout(200); await idn(".obdlg", "sambutan 2 (en)");
    await check("sambutan menit (en)"); await p.click("[data-obm='10']"); await p.waitForTimeout(400);
    await idn(".obdlg", "sambutan akhir (en)"); await check("sambutan akhir (en)"); await p.click("[data-ob=done]"); await p.waitForTimeout(300);
    await p.evaluate(() => { location.hash = "#rencana"; }); await p.waitForTimeout(400); await idn("#tplan", "rencana (en)"); await check("rencana (en)");
    await p.click("[data-tp=edit]"); await p.waitForTimeout(200); await idn("#tplan", "ubah rencana (en)"); await check("ubah rencana (en)");
  }
  await fresh("belajar");
  // semua ilustrasi bergerak, dua bahasa: bingkai akhir dan di tengah gerakan
  if (m.w < 1000) for (const x of await auditScenes(p, [.08, .16, .24, .32, .4, .48, .56, .64, .72, .8, .9, .98])) { const [k, jenis, teks, d] = x.split(" | "); if (jenis !== "ukur") add(`ilustrasi ${k.split("@")[0]}: ${jenis}, "${teks}" (${d})`, `ilustrasi ${k}`); }
  if (m.lang) await check("belajar (en)");
  if (m.lang === "en") { const l = await p.evaluate(() => (document.querySelector("#belajar").innerText.match(/[^\n]*\b(satu|pelajaran|yang|dari|bagian|tingkat|sampai|kamu)\b[^\n]*/i) || [""])[0]); if (l) add(`teks Indonesia di versi Inggris: "${l.slice(0, 90)}"`, "#belajar"); }
  // semua kartu dan soal di semua pelajaran digambar sekali: tidak ada teks yang keluar dari kotaknya atau menyentuh tepi layar
  if (m.w < 500) { await p.evaluate(() => window.__learn.easy());
    for (const x of await p.evaluate(async () => { const L = window.__learn, out = []; let n = 0;
      for (const node of L.nodes.filter(x => x.kind === "lesson")) { L.start("lesson", node.id); const S = L.S;
        for (let i = 0; i < S.queue.length; i++) for (let sub = 0; sub < 3; sub++) { S.phase = "ask"; S.i = i; S.sub = sub; L.draw(); if (n++ % 8 === 0) await new Promise(ok => setTimeout(ok)); else await null;
          const R = document.querySelector("#lesson .le-stage").getBoundingClientRect();
          for (const e of document.querySelectorAll("#lesson .le-in :is(p,span,b,small,h2,li,div,dd,dt,button)")) { const q = e.getBoundingClientRect(); if (!q.width || !e.textContent.trim() || e.closest("svg,.wzb,.wz,.gone")) continue;
            const c = getComputedStyle(e); if (q.right > R.right - 19 || q.left < R.left + 19 || (c.display !== "inline" && c.overflow !== "hidden" && e.scrollWidth > e.clientWidth + 1)) { out.push([`${node.id}#${i}${sub ? ` halaman ${sub + 1}` : ""}`, e.textContent.trim().slice(0, 50)]); break; } }
          if (S.queue[i].t !== "card" || sub >= S.pages.length - 1) break; } }
      return out; })) add(`teks keluar dari kotaknya: "${x[1]}"`, `pelajaran ${x[0]}`);
    await fresh("belajar"); }
  // QA_LESSONS=all memainkan SEMUA pelajaran (lama), QA_LESSONS=u20l1,u12l1 hanya pelajaran itu; bawaan hanya beberapa contoh plus pelajaran yang punya kartu vs dan soal pasangkan.
  const nodes = await p.evaluate(all => { const n = window.__learn.nodes; if (all === "all") return n.map(x => [x.kind, x.id]); if (all) return n.filter(x => all.split(",").includes(x.id)).map(x => [x.kind, x.id]); const pick = [...n.slice(0, 3), n[n.length - 2]]; for (const want of ["u43l1", "u40l1", "u50l2", "u53l4", "u55l1"]) { const x = n.find(y => y.id === want); if (x) pick.push(x); } return [...new Set(pick.filter(Boolean))].map(x => [x.kind, x.id]); }, process.env.QA_LESSONS || (m.lang ? "u40l1,u41l3,u42l2,u44l1,u46l3,u25l2,u29l5,u33l4" : ""));
  for (const [kind, id] of nodes) {
    await p.evaluate(([k, i]) => window.__learn.start(k, i), [kind, id]); await p.waitForTimeout(100);
    if (kind === "lesson") { await p.evaluate(() => window.__learn.easy()); await check(`pelajaran ${id}: pembuka`); }
    let wrong = true;
    for (let g = 0; g < 40; g++) {
      if (await p.$(".le-end")) { await check(`pelajaran ${id}: selesai`); break; }
      const s = await p.evaluate(() => { const S = window.__learn.S, s = S.queue[S.i]; if (document.querySelector("#lesson").innerText.includes("¦")) throw new Error("tanda ¦ tampil di layar"); return { t: s.t, ph: S.phase, ok: s.opts ? s.opts.findIndex(o => o.ok) : -1, n: s.opts ? s.opts.length : 0, pairs: s.pairs ? s.pairs.length : 0, nw: s.t === "build" ? s.need : 0, its: s.its ? s.its.map(x => [x.id, x.t]) : null }; });
      if (s.t === "card") await p.waitForTimeout(900); // tunggu animasi masuk blok selesai
      if (kind === "lesson" && m.lang === "en") { const l = await p.evaluate(() => (document.querySelector("#lesson").innerText.match(/[^\n]*\b(yang|dengan|untuk|sudah|belum|kamu|uang|orang|adalah|tidak)\b[^\n]*/i) || [""])[0]); if (l) add(`teks Indonesia di versi Inggris: "${l.slice(0, 90)}"`, `pelajaran ${id}`); }
      if (kind === "lesson" && s.t === "card" && s.ph === "ask" && await p.evaluate(() => !window.__learn.S.sub && !document.querySelector("#lesson .le-ez .le-bub")?.textContent.trim())) add("kartu tanpa kalimat sehari-hari", id);
      await check(`pelajaran ${id}: ${s.t} (${s.ph})`);
      if (s.t === "card" && await p.$("#lesson .sim")) { // sim: penggeser di kedua ujung tetap rapi, hasilnya berubah, dan tantangannya bisa dicapai
        const r = await p.evaluate(() => { const root = document.querySelector("#lesson .sim"), rs = [...root.querySelectorAll("input[type=range]")], key = root.dataset.sim, d = window.SIM.defs[key];
          const put = vs => rs.forEach((x, i) => { x.value = vs[i]; x.dispatchEvent(new Event("input", { bubbles: true })); });
          const before = root.innerText; put(rs.map(x => x.max)); const moved = root.innerText !== before;
          const ax = d.c.map(([, a, b, st]) => Array.from({ length: Math.round((b - a) / st) + 1 }, (_, i) => a + i * st)); const all = ax.length === 1 ? ax[0].map(v => [v]) : ax[0].flatMap(a => ax[1].map(b => [a, b]));
          const hit = all.find(v => d.f(...v).hit); put(hit); return { key, moved, ok: root.querySelector("[data-sg]").classList.contains("ok") }; });
        if (!r.moved) add(`sim ${r.key}: angka tidak berubah saat digeser`, id); if (!r.ok) add(`sim ${r.key}: tantangan tidak ditandai selesai`, id);
        await check(`pelajaran ${id}: sim tercapai`); await p.evaluate(() => document.querySelectorAll(".sim input").forEach(x => { x.value = x.max; x.dispatchEvent(new Event("input", { bubbles: true })); })); await check(`pelajaran ${id}: sim maksimum`);
      }
      if (s.ph !== "ask" || s.t === "card") { await p.click(".le-go"); continue; }
      if (s.t === "match") { for (let q = 0; q < s.pairs; q++) { await p.click(`[data-m="L:${q}"]`); await p.click(`[data-m="R:${q}"]`); if (q === 1) await check(`pelajaran ${id}: match sebagian`); } await p.waitForTimeout(300); await check(`pelajaran ${id}: match dipasangkan`); await p.click(".le-go"); continue; }
      if (s.t === "build") { for (let i = 0; i < s.nw; i++) { await p.click(`[data-bw="P:${i}"]`); if (i === 1) await check(`pelajaran ${id}: susun sebagian`); } await p.click(".le-go"); await p.waitForTimeout(300); await check(`pelajaran ${id}: susun dijawab`); await p.click(".le-go"); continue; }
      if (s.t === "order") { for (const i of s.its.sort((a, b) => a[1] - b[1]).map(x => x[0])) await p.click(`[data-ord="P:${i}"]`); await p.click(".le-go"); await p.waitForTimeout(300); await check(`pelajaran ${id}: order dijawab`); await p.click(".le-go"); continue; }
      let pick = s.ok; if (wrong && s.n > 1) { pick = (s.ok + 1) % s.n; wrong = false; }
      const salah = pick !== s.ok;
      await p.click(`[data-opt="${pick}"]`); await p.click(".le-go"); await p.waitForTimeout(300); await check(`pelajaran ${id}: ${s.t} dijawab`);
      if (salah && await p.evaluate(() => { const q = window.__learn.S.queue, d = q.findIndex(x => x.dunia); return d >= 0 && q.length - 1 - d > 1; })) add("soal ulangan muncul sesudah kartu negara lain", id);
      await p.click(".le-go");
    }
    await p.click(".le-go").catch(() => {}); await p.waitForTimeout(100);
  }
  // kartu "Di negara lain" di semua pelajaran inti: muat satu layar di HP, tiga batang dengan panjang yang sesuai angkanya, dan sumbernya bisa dibuka
  for (const id of await p.evaluate(() => Object.keys(window.DUNIA))) {
    await p.evaluate(id => { const L = window.__learn; L.start("lesson", id); const S = L.S; S.phase = "ask"; S.i = S.queue.findIndex(x => x.dunia); L.draw(); }, id); await p.waitForTimeout(120);
    const d = await p.evaluate(id => { const e = document.querySelector("#lesson .le-dn"), st = document.querySelector("#lesson .le-stage"); if (!e) return "kartunya tidak tampil";
      const b = [...e.querySelectorAll(".sim-b")], v = window.DUNIA[id].rows.map(r => r[2]), w = b.map(x => parseFloat(x.querySelector(".sim-t i").style.width));
      return b.length !== 3 || !b[0].classList.contains("id") ? "barisnya tidak tiga atau Indonesia bukan yang pertama" : v.some((x, i) => v.some((y, j) => x > y && w[i] < w[j])) ? "panjang batang tidak sesuai angkanya" : !e.querySelector(".le-cn a[href^=https]") ? "tidak ada sumber" : !document.querySelector("#lesson .le-ez .le-bub")?.textContent.trim() ? "Wizlet diam" : innerHeight >= 800 && st.scrollHeight - st.clientHeight > 1 ? "tidak muat satu layar" : ""; }, id);
    if (d) add(`negara lain: ${d}`, id); await check(`negara lain ${id}`);
  }
  await ctx.close();
}

// ---- layar laptop yang pendek (1536x720), terang dan gelap: semua halaman, sambutan dengan pilihan bahasa, Story Mode, pelajaran, dan game.
// Kombinasi desktop + gelap ini dulu tidak pernah dites, padahal banyak dipakai.
if (process.env.QA_ONLY !== "voice" && (!process.env.QA_WIDTH || +process.env.QA_WIDTH === 1536)) await Promise.all(["dark", "light"].map(async theme => {
  const add = (msg, at) => { const k = `1536px ${theme} · ${msg}`; if (!problems.has(k)) problems.set(k, at); };
  const open = async (o = {}, init = {}) => {
    const ctx = await browser.newContext({ viewport: { width: 1536, height: 720 }, colorScheme: theme, locale: "id-ID", timezoneId: "Asia/Jakarta", ...o });
    await ctx.addInitScript(i => { try { if (sessionStorage.qa) return; sessionStorage.qa = 1; for (const [k, v] of Object.entries(i)) localStorage.setItem("tl." + k, JSON.stringify(v)); } catch {} }, { theme, sound: false, ...init });
    await ctx.route(/tile\.openstreetmap|cartocdn|youtube|wikimedia|gc\.zgo|goatcounter/, r => r.abort());
    const p = await ctx.newPage(); p.on("pageerror", e => add(`error JS: ${e.message}`, p.url()));
    const check = async at => { for (const f of [detect, oddBoxes, fakeFocus, lowContrast, invisibleControls, styleSystem]) for (const msg of await p.evaluate(f)) add(msg, at); };
    // ganti bahasa memuat ulang halaman: tunggu sampai sambutannya tampil lagi
    const step = async want => { let st = ""; for (const end = Date.now() + 20000; Date.now() < end; await p.waitForTimeout(120)) { st = await p.evaluate(() => document.readyState === "complete" ? `${document.documentElement.lang} ${document.querySelector(".obdlg")?.dataset.step ?? "-"}` : "").catch(() => ""); if (st === want) break; } if (st !== want) add(`sambutan: seharusnya "${want}", ternyata "${st}"`, "pilihan bahasa"); return st === want; };
    return { p, check, step, close: () => ctx.close() };
  };
  const steps = [
    ...[0, 1, 2].map(k => async () => {
      const { p, check, close } = await open({}, { ob: "done", lang: "id" });
      for (const pane of [...PANES, "harian"].filter((_, i) => i % 3 === k)) { await p.goto("about:blank"); await p.goto(`${BASE}#${pane}`); await p.waitForTimeout(600); await check(`halaman #${pane}`); }
      await close();
    }),
    async () => { // pengunjung baru: bahasa dulu, lalu seluruh sambutan. Bahasanya bisa diganti lagi dari layar sapaan
      const { p, check, step, close } = await open();
      await p.goto(BASE); if (!await step("id lang")) return close();
      await p.waitForTimeout(200); await check("sambutan: pilih bahasa");
      await p.click("[data-oblang=id]"); if (!await step("id 0")) return close();
      await check("sambutan: sapaan"); await p.click("[data-ob=lang]"); await step("id lang"); await p.click("[data-oblang=en]"); if (!await step("en 0")) return close();
      await check("sambutan: sapaan (en)"); await p.reload(); await step("en 0"); // bahasa sudah dipilih: tidak ditanya lagi
      await p.click("[data-ob=next]"); await p.waitForTimeout(200); await check("sambutan: menit");
      const fits = async at => { const cut = await p.evaluate(() => { const d = document.querySelector(".obdlg"); return d.scrollHeight - d.clientHeight; }); if (cut > 1) add(`sambutan tidak muat satu layar (${cut}px terpotong)`, at); };
      await fits("sambutan: menit"); await p.click("[data-obm='10']"); await p.waitForTimeout(400); await fits("sambutan: rencana siap");
      await check("sambutan: rencana siap"); await close();
    },
    async () => { // tebakan bahasa salah (peramban Inggris) lalu memilih Indonesia; dan pengguna lama tidak ditanya
      const a = await open({ locale: "en-US", timezoneId: "America/New_York" });
      await a.p.goto(BASE); if (await a.step("en lang")) { await a.p.click("[data-oblang=id]"); await a.step("id 0"); } await a.close();
      const b = await open({}, { learn: { done: { u40l1: { at: "2026-01-01", best: 100 } } } });
      await b.p.goto(BASE); await b.p.waitForTimeout(900); if (await b.p.$(".obdlg")) add("sambutan muncul untuk pengguna lama", "pilihan bahasa"); await b.close();
    },
    async () => { // Story Mode, pencarian, pelajaran, dan layar awal game
      const { p, check, close } = await open({}, { ob: "done", lang: "id" });
      await p.goto(`${BASE}#linimasa`); await p.waitForTimeout(700); await p.click("#storybtn"); await p.waitForTimeout(500); await check("Story Mode");
      for (let i = 1; i < 4; i++) { await p.click(".rnext"); await p.waitForTimeout(500); await check(`Story Mode, cerita ${i + 1}`); }
      await p.click(".rclose"); await p.goto(`${BASE}#koleksi`); await p.waitForTimeout(700); // pengantar koleksi: di kartu dan di slide pertama
      const intros = await p.evaluate(() => { const d = [...document.querySelectorAll(".cstory")]; d.forEach(x => { x.open = true; }); return d.length; });
      if (!intros) add("tidak ada pengantar koleksi", "halaman #koleksi"); else {
        await p.waitForTimeout(200); await check("Collections, pengantar dibuka");
        await p.evaluate(() => document.querySelector(".cstory").closest(".col").querySelector("[data-story]").click()); await p.waitForTimeout(400);
        if (!await p.$(".sintro .lead")) add("Story Mode koleksi tidak dibuka dengan pengantarnya", "Collections"); await check("Story Mode, pengantar"); await p.click(".rclose");
      }
      await p.goto(`${BASE}#linimasa`); await p.waitForTimeout(700); const n = await p.evaluate(() => document.querySelector("#linimasa").innerText.match(/Menampilkan (?!semua)[^\n]*/)?.[0]);
      if (n) add(`Timeline tanpa filter tidak menampilkan semuanya: "${n}"`, "halaman #linimasa");
      await p.evaluate(() => { location.hash = "#belajar"; }); await p.waitForTimeout(500);
      await p.evaluate(() => window.__learn.start("lesson", "u40l1")); await p.waitForTimeout(600); await check("pelajaran: pembuka");
      await p.click(".le-go"); await p.waitForTimeout(900); await check("pelajaran: kartu");
      for (const g of ["susun", "tahun", "rima", "siapa", "bank"]) { await p.goto("about:blank"); await p.goto(`${BASE}#main`); await p.waitForTimeout(500); await p.click(`[data-game="${g}"]`); await p.waitForTimeout(300); await check(`game ${g}`); await p.evaluate(() => document.querySelector("[data-gplay]")?.click()); await p.waitForTimeout(400); await check(`game ${g}, main`); }
      await close();
    },
  ];
  await Promise.all(steps.map(f => f().catch(e => add(`tes berhenti: ${e.message.split("\n")[0]}`, "desktop"))));
}));
await browser.close(); server.close();

if (problems.size) {
  console.error(`${problems.size} MASALAH TAMPILAN:`);
  for (const [k, at] of problems) console.error(`  ${k}\n      di ${at}`);
  process.exit(1);
}
console.log(`Semua cek tampilan lulus (${PANES.length} halaman, game, overlay, tutor, pelajaran; 360px gelap, 1280px terang, 1536px gelap dan terang, dan versi Inggris).`);
