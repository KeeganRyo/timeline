{
  const D = window.TIMELINE;
  // versi Inggris (history.en.js): teks History ditukar per kalimat. Judul kejadian dan nama tokoh tetap bahasa asli
  // di data karena dipakai sebagai kunci (koleksi, peta, foto, tautan); keduanya diterjemahkan saat tampil lewat kamus i18n.
  if (window.TL_LANG === "en" && window.HIST_EN) {
    const TE = window.TOOLS_EN || { g: [], n: {}, s: {} };
    const S = Object.assign({}, window.HIST_EN.s, TE.s);
    const swap = (o, M = S) => { for (const k in o) { const v = o[k]; if (typeof v === "string") { if (M[v]) o[k] = M[v]; } else if (v && typeof v === "object") swap(v, M); } };
    for (const o of [D, window.RHYMES]) if (o) swap(o, window.HIST_EN.s || {});
    if (window.EXPLAIN) swap(window.EXPLAIN);
    const T = Object.assign({}, window.HIST_EN.t);
    for (const p of D.people || []) { const n = T[p.name] || p.name; T[p.name + " lahir"] = n + " is born"; T[p.name + " wafat"] = n + " dies"; }
    if (window.TL_ADD) window.TL_ADD(T);
    // Glossary, asal nama, kutipan, dan grafik. Mazhab, jenis investasi, dan sistem memanggil TL_SWAP dari filenya sendiri.
    window.TL_SWAP = o => {
      swap(o);
      for (const x of o) { delete x.idn; if (Array.isArray(x.who)) x.who = x.who.map(w => (TE.w || {})[w] || w); } // idn: nama Indonesia di bawah judul Inggris
      return o;
    };
    const GX = (window.EXPLAIN || {}).glossary || [], key = {};
    GX.forEach((g, i) => { const e = TE.g[i]; if (!e) return; key[g.term] = e[0]; g.term = e[0]; g.alias = e[1] ? e[1].split(";") : []; g.plain = e[2]; g.example = e[3]; });
    const NEW = {};
    for (const [k, v] of Object.entries(TE.n)) { if (k[0] === "@") { key[k.slice(1)] = v[0]; NEW[v[0]] = v[1]; } else NEW[key[k] || k] = v; }
    window.NAMES = NEW;
    for (const k in window.NAME_KEYS || {}) window.NAME_KEYS[k] = window.NAME_KEYS[k].map(t => key[t] || t);
    window.GLOSS_CAT = (window.GLOSS_CAT || []).map(([c, ts]) => [S[c] || c, ts.map(t => key[t] || t)]);
    for (const q of window.QUOTES || []) {
      // kutipan berbahasa Inggris tidak perlu terjemahan; yang aslinya Indonesia tampil Indonesia dengan arti Inggris
      if (q.orig) { q.text = q.orig; delete q.orig; } else if (S[q.text]) { q.orig = q.text; q.text = S[q.text]; }
      for (const k of ["role", "note", "src"]) if (S[q[k]]) q[k] = S[q[k]];
    }
    for (const o of [window.QUOTE_TAGS, window.SERIES]) if (o) swap(o);
  }
  const IMG = window.IMAGES || {};
  if (window.TL_LANG === "en") for (const v of Object.values(IMG)) if (v && v.artist === "Tidak diketahui") v.artist = "Unknown";
  const $ = s => document.querySelector(s);
  const IC = (n, c) => (window.ic ? window.ic(n, c) : "");
  // Wizlet yang bisa diketuk untuk mendengar penjelasannya lagi (sound.js)
  const VO = window.VOICE, WZB = (mood, cls = "wz-q", size = 84) => VO.btn(mood, cls, size);
  // Ikon game (gaya chunky penuh warna) untuk streak, XP, hari cadangan, piala. Ikon garis (Lucide) tetap untuk navigasi.
  const GICS = {
    flame: '<path d="M12 2.4c.7 3.3 5 5.4 6.1 9.4 1.3 4.7-1.8 9.8-6.1 9.8s-7.6-3.8-6.7-8.3c.4-2 1.6-3.4 2.7-4.4.2 1.8 1 3 2.1 3.4-.6-3.9.4-7.5 1.9-9.9z" fill="#ff8a3d"/><path d="M12 12.4c1.6 1.6 3.4 3.1 3.2 5.5-.2 1.9-1.5 3.2-3.2 3.2s-3.3-1.3-3.2-3.3c.1-1.7 1.4-2.6 2.3-3.4.3.8.6 1.2 1.1 1.3-.4-1.1-.5-2.3-.2-3.3z" fill="#ffd23f"/>',
    heart: '<path d="M12 21s-8.6-5.1-8.6-11.4c0-3.1 2.3-5.2 4.9-5.2 1.6 0 3 .8 3.7 2 .7-1.2 2.1-2 3.7-2 2.6 0 4.9 2.1 4.9 5.2C20.6 15.9 12 21 12 21z" fill="#ff5c7a"/><path d="M7.1 7.7c.8-.8 2-.9 2.9-.3" stroke="#fff" stroke-opacity=".75" stroke-width="1.9" stroke-linecap="round" fill="none"/>',
    zap: '<path d="M13.6 2.2 4.8 13.4h6.3l-1.6 8.4 8.9-11.6h-6.4z" fill="#ffc83d" stroke="#f0a000" stroke-width="1.1" stroke-linejoin="round"/>',
    freeze: '<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4.6" fill="#7cc8ff"/><path d="M7.6 8h4.6M7.6 11.3h2.4" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/><path d="M14.5 16.6h2" stroke="#3d9be8" stroke-width="2" stroke-linecap="round"/>',
    trophy: '<path d="M7 3.4h10v5.7a5 5 0 0 1-10 0z" fill="#ffc83d"/><path d="M7 5H4.4v1.4A3.6 3.6 0 0 0 8 10M17 5h2.6v1.4A3.6 3.6 0 0 1 16 10" stroke="#f0a000" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M10.4 13.6h3.2l.5 3.4h-4.2z" fill="#f0a000"/><rect x="7.4" y="16.8" width="9.2" height="3.8" rx="1.6" fill="#8b5cf6"/>'
  };
  // Statistik anonim lewat GoatCounter: tanpa cookie, tanpa data pribadi, tanpa skrip pihak ketiga (cuma satu permintaan gambar).
  // Mati selama GOAT kosong, saat Do Not Track aktif, saat pengguna mematikannya di bagian Tentang, dan di localhost.
  const GOAT = "wizi";
  const statOff = () => { try { return localStorage.getItem("tl.nostat") === "1"; } catch { return true; } };
  const stat = (path, ev) => {
    try {
      if (!GOAT || statOff() || navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
      if (/^(localhost|127\.|\[::1\])/.test(location.hostname) && localStorage.getItem("tl.stattest") !== "1") return;
      const q = new URLSearchParams({ p: path, t: ev ? path : document.title, e: ev ? "true" : "false", s: `${screen.width},${screen.height},${window.devicePixelRatio || 1}`, rnd: Math.random().toString(36).slice(2, 10) });
      if (!ev && document.referrer && !document.referrer.startsWith(location.origin)) q.set("r", document.referrer);
      new Image().src = `https://${GOAT}.goatcounter.com/count?${q}`;
    } catch {}
  };
  // sinyal "kembali": sekali per hari, berapa hari sejak kunjungan pertama (dikelompokkan), tanpa identitas apa pun
  try {
    const k = "tl.statday", d = new Date(), today = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    const st = JSON.parse(localStorage.getItem(k) || "{}");
    if (!st.first) st.first = Date.now();
    if (st.last !== today) {
      const n = Math.floor((Date.now() - st.first) / 864e5), b = n < 4 ? String(n) : n < 7 ? "4-6" : n < 14 ? "7-13" : n < 30 ? "14-29" : "30+";
      st.last = today; localStorage.setItem(k, JSON.stringify(st));
      setTimeout(() => stat(`aktif-hari-ke-${b}`, true), 1500);
    }
  } catch {}
  window.__stat = stat;
  const statBtn = document.getElementById("statopt");
  if (statBtn) {
    const draw = () => { statBtn.textContent = statOff() ? "Statistik anonim: mati. Nyalakan" : "Statistik anonim: nyala. Matikan"; statBtn.setAttribute("aria-pressed", String(!statOff())); };
    document.getElementById("statp").hidden = !GOAT; draw();
    statBtn.addEventListener("click", () => { try { statOff() ? localStorage.removeItem("tl.nostat") : localStorage.setItem("tl.nostat", "1"); } catch {} draw(); });
  }
  const GIC = n => `<svg class="ic gic gic-${n}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${GICS[n] || ""}</svg>`;
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // hanya tautan http(s) yang boleh jadi href; mencegah javascript: atau data: dari data luar (Notion)
  const safeUrl = u => { try { const x = new URL(String(u)); return /^https?:$/.test(x.protocol) ? x.href : ""; } catch { return ""; } };
  // penjelasan untuk orang awam (explain.js): primer, kamus istilah, cerita koleksi, "Gampangnya"
  const EX = Object.assign({ primer: [], glossary: [], stories: {}, simple: {} }, window.EXPLAIN || {});
  const GL = EX.glossary;
  // asal-usul nama (names.js): kotak "Kenapa namanya begitu?"
  const NM = window.NAMES || {};
  const nameBox = (keys, cls = "") => {
    const ks = [...new Set(keys)].filter(k => NM[k]); if (!ks.length) return "";
    return `<div class="nmbox ${cls}"><p class="nmh">${IC("book-marked")}<b>${ks.length === 1 ? LL(`Kenapa namanya ${esc(ks[0])}?`, `Why is it called ${esc(ks[0])}?`) : LL("Kenapa namanya begitu?", "Where do the names come from?")}</b></p>${ks.map(k => `<p>${ks.length > 1 ? `<b>${esc(k)}.</b> ` : ""}${esc(NM[k])}</p>`).join("")}</div>`;
  };
  const aliasMap = new Map();
  // kata Inggris yang terlalu umum: tetap bisa dicari di Glossary, tapi tidak otomatis jadi tautan di dalam kalimat
  const COMMON = new Set(window.TL_LANG === "en" ? ["exit", "floating", "floated", "marginal", "algorithmic", "progressive", "trusts", "beneficiary", "acquired", "merged", "multiplier", "elastic", "downstream", "automated", "two metals", "annuity"] : []);
  GL.forEach((g, i) => g.alias.forEach(a => { if (!COMMON.has(a.toLowerCase())) aliasMap.set(a.toLowerCase(), i); }));
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const aliasRe = aliasMap.size
    ? new RegExp("(?<![\\p{L}\\d])(" + [...aliasMap.keys()].sort((a, b) => b.length - a.length).map(reEsc).join("|") + ")(?![\\p{L}\\d])", "giu")
    : null;
  // teks biasa -> HTML, dengan istilah pertama (per kartu) bisa diketuk untuk melihat artinya
  const gloss = (str, used = new Set()) => {
    if (!str) return "";
    if (!aliasRe) return esc(str);
    let out = "", last = 0;
    for (const m of str.matchAll(aliasRe)) {
      const gi = aliasMap.get(m[0].toLowerCase());
      if (gi == null || used.has(gi)) continue;
      used.add(gi);
      // Tanda baca di sekitar istilah ikut "dilem" supaya tidak pindah baris sendirian.
      const tail = /^[)\].,;:!?"']+/.exec(str.slice(m.index + m[0].length));
      const btn = `<button type="button" class="term" data-term="${gi}">${esc(m[0])}</button>`;
      const pre = str.slice(last, m.index), lead = /[(\["']+$/.exec(pre), body = lead ? pre.slice(0, lead.index) : pre;
      out += esc(body) + (tail || lead ? `<span class="tnw">${lead ? esc(lead[0]) : ""}${btn}${tail ? esc(tail[0]) : ""}</span>` : btn);
      last = m.index + m[0].length + (tail ? tail[0].length : 0);
    }
    return out + esc(str.slice(last));
  };
  const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const GROUPS = [
    { key: "kind", label: "Jenis", opts: { born: "Kelahiran", died: "Wafat", event: "Peristiwa" } },
    { key: "region", label: "Wilayah", opts: { indonesia: "Indonesia", asia: "Asia", eropa: "Eropa", amerika: "Amerika", dunia: "Global" } },
    { key: "field", label: "Bidang", opts: { politik: "Politik", ekonomi: "Ekonomi", bisnis: "Bisnis", perang: "Perang & legenda", pribadi: "Pribadi" } }
  ];
  const LABEL = Object.assign({}, ...GROUPS.map(g => g.opts));
  const wide = window.matchMedia("(min-width: 980px)");

  const now = new Date();
  const TODAY = { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };

  // "-356-07-20" -> { y: -356, m: 7, d: 20 }
  const parse = s => {
    const m = /^(-?)(\d+)(?:-(\d\d)(?:-(\d\d))?)?$/.exec(String(s).trim());
    if (!m) return null;
    return { y: (m[1] ? -1 : 1) * +m[2], m: m[3] ? +m[3] : 0, d: m[4] ? +m[4] : 0 };
  };
  const dec = p => p.y + ((p.m || 1) - 1) / 12 + ((p.d || 1) - 1) / 365;
  // whole years between two dates; there is no year zero between 1 SM and 1 M
  const yearsBetween = (a, b) => b.y - a.y - (a.y < 0 && b.y > 0 ? 1 : 0);
  const age = (a, b) => {
    let n = yearsBetween(a, b);
    if (a.m && b.m && (b.m < a.m || (b.m === a.m && b.d && a.d && b.d < a.d))) n -= 1;
    return n;
  };
  const yr = y => (y < 0 ? `${-y} ${window.TL_LANG === "en" ? "BC" : "SM"}` : `${y}`);
  const fmt = p => (p.d ? `${p.d} ${BULAN[p.m - 1]} ` : p.m ? `${BULAN[p.m - 1]} ` : "") + yr(p.y);
  const fmtWhen = it => {
    if (it.end) {
      const a = it.date, b = it.end;
      const span = a.y < 0 && b.y < 0 ? `${-a.y}–${-b.y} SM`
        : a.y === b.y && a.m && b.m ? (a.m === b.m && a.d && b.d ? `${a.d}–${b.d} ${BULAN[a.m - 1]} ${yr(a.y)}` : `${a.d ? a.d + " " : ""}${BULAN[a.m - 1]} – ${fmt(b)}`)
        : a.y === b.y ? yr(a.y) : `${yr(a.y)}–${yr(b.y)}`;
      return (it.approx ? "sekitar " : "") + span;
    }
    return (it.approx ? "sekitar " : "") + fmt(it.date);
  };
  const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
  const century = y => (y > 0 ? `${ord(Math.ceil(y / 100))} century` : `${ord(Math.ceil(-y / 100))} century BC`);
  const initials = name => name.replace(/\(.*?\)/g, "").split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase();


  // ---- rows added in Notion that this file does not know yet
  {
    const known = new Set(D.knownNotion || []);
    const RG = { Indonesia: "indonesia", Asia: "asia", Eropa: "eropa", Amerika: "amerika", Global: "dunia", Dunia: "dunia" };
    const FD = { Politik: "politik", Ekonomi: "ekonomi", Bisnis: "bisnis", "Perang & legenda": "perang", Pribadi: "pribadi" };
    const norm = v => String(v || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const BORN = /^(.+?)\s+(?:was\s+)?(?:born|lahir)$/i;
    const DIED = /^(.+?)\s+(?:died|passed away|wafat|meninggal(?:\s+dunia)?|tewas)$/i;
    const pending = [];
    for (const r of window.NOTION_ROWS || []) {
      if (known.has(r.id)) continue;
      const region = RG[r.region] || "lain", field = FD[r.field] || "lain";
      const personal = r.personal || field === "pribadi";
      const mb = BORN.exec(r.title), md = DIED.exec(r.title);
      if (mb || md) {
        const name = (mb || md)[1].trim();
        let p = D.people.find(x => norm(x.name) === norm(name) || norm(x.aka) === norm(name));
        if (!p) { p = { name, region, field, personal, checked: true, facts: [], death: [], fromNotion: true }; D.people.push(p); }
        if (mb && !p.born) { p.born = r.date; p.approx = r.approx; if (r.note) p.note = r.note; p.facts = (p.facts || []).concat(r.facts); }
        if (r.sources && r.sources.length) p.sources = (p.sources || []).concat(r.sources);
        else if (md && !p.died) { p.died = r.date; p.death = (p.death || []).concat(r.facts); }
        else pending.push(r);
      } else pending.push(r);
      for (const q of pending.splice(0)) D.events.push({ title: q.title, date: q.date, end: q.end, approx: q.approx, note: q.note, facts: q.facts, sources: q.sources || [],
        region: RG[q.region] || "lain", field: FD[q.field] || "lain", personal: q.personal || q.field === "Pribadi", checked: true });
    }
    // a death recorded without a birth stays a plain event
    for (const p of D.people.filter(x => !x.born)) {
      D.events.push({ title: `${p.name} wafat`, date: p.died, facts: p.death, region: p.region, field: p.field, personal: p.personal, checked: true });
      D.people.splice(D.people.indexOf(p), 1);
    }
    if ([...D.people, ...D.events].some(x => x.region === "lain")) GROUPS[1].opts.lain = "Lainnya";
    if ([...D.people, ...D.events].some(x => x.field === "lain")) GROUPS[2].opts.lain = "Lainnya";
    LABEL.lain = "Lainnya";
  }

  // ---- people and timeline items
  const people = D.people.map((p, i) => ({ ...p, id: "p" + i, b: parse(p.born), x: p.died ? parse(p.died) : null }));
  // urutan foto: foto dari perangkat ini > foto pilihan di data.js > file di images/own (nama = slug) > Wikimedia
  const OWN = window.OWN_IMAGES || {};
  const fileSlug = v => String(v).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const isPic = v => typeof v === "string" && v.length < 400000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v);
  const MYPH = (() => { try { const v = JSON.parse(localStorage.getItem("tl.photos") || "{}"); const o = {}; if (v && typeof v === "object" && !Array.isArray(v)) for (const [k, x] of Object.entries(v)) if (isPic(x)) o[k] = x; return o; } catch { return {}; } })();
  // Bingkai foto. Tiap foto di manifest punya ukuran (w, h) dan titik fokus (f: x, y, tinggi wajah dalam persen), jadi wajah atau
  // bagian utamanya selalu masuk. R = lebar banding tinggi bingkai, px = lebar bingkai di layar untuk foto yang wajahnya boleh didekatkan.
  // Logo, uang, dokumen, dan grafik (fit) ditampilkan utuh di atas warna tepinya.
  const batas = (v, a, b) => Math.min(Math.max(v, a), b);
  const bingkai = (ph, R = 1, px = 0) => {
    if (!ph || !ph.f) return "";
    if (ph.fit) return ` class="utuh" style="background:${ph.fit}"`;
    const A = ph.w / ph.h, x = ph.f[0] / 100, y = ph.f[1] / 100, t = (ph.f[2] || 0) / 100, vw = A > R ? R / A : 1, vh = A > R ? 1 : A / R;
    const z = px && t ? batas(.5 / (t / vh), 1, batas(ph.w * vw / (px * 1.6), 1, 2.4)) : 1, L = batas(x - vw / 2, 0, 1 - vw), T = batas(y - vh * .47, 0, 1 - vh);
    let s = `object-position:${Math.round(vw < 1 ? L / (1 - vw) * 100 : 50)}% ${Math.round(vh < 1 ? T / (1 - vh) * 100 : 50)}%`;
    if (z > 1.04) { const l = batas(x - vw / z / 2, 0, 1 - vw / z), u = batas(y - vh / z * .47, 0, 1 - vh / z), o = (d, D, v) => Math.round(batas((d - D) / (v * (1 - 1 / z)), 0, 1) * 100); s += `;transform:scale(${z.toFixed(2)});transform-origin:${o(l, L, vw)}% ${o(u, T, vh)}%`; }
    return ` style="${s}"`;
  };
  // foto besar: bentuk bingkai mengikuti fotonya, dari potret 4:5 sampai lebar 16:9; versi tajam dipakai kalau ada
  const rasio = (ph, a = .8, b = 1.78) => ph && ph.w ? batas(ph.w / ph.h, a, b) : a;
  // profil dan cerita di HP: persegi untuk potret (wajah masuk utuh), melebar untuk foto lanskap
  const lebarFoto = ph => ph && ph.w ? ` style="--rf:${rasio(ph, 1, 1.5).toFixed(3)}"` : "";
  const sumber = (ph, sizes) => `src="${esc(ph.src)}"${ph.b ? ` srcset="${esc(ph.src)} ${ph.w}w, ${esc(ph.src.replace("images/", "images/b/").replace(/\.\w+$/, ".webp"))} ${ph.b}w" sizes="${sizes}"` : ""}`;
  const IKON_BIDANG = { politik: "landmark", ekonomi: "chart-line", bisnis: "briefcase", perang: "flag" };
  const photoOf = (key, own) => {
    if (isPic(MYPH[key])) return { src: MYPH[key], mine: true };
    if (own) return { src: own, repo: true };
    const f = OWN[fileSlug(key)];
    return f ? { src: f, repo: true } : IMG[key] || null;
  };

  const items = [];
  for (const p of people) {
    const photo = photoOf(p.name, p.photo);
    items.push({
      kind: "born", person: p, field: p.field, region: p.region, personal: !!p.personal || p.field === "pribadi", checked: !!p.checked, photo, face: p.name,
      sources: p.sources || [], title: `${p.name} lahir`, aka: p.aka, date: p.b, approx: p.approx, note: p.note, facts: p.facts || []
    });
    if (p.x) items.push({
      kind: "died", person: p, field: p.field, region: p.region, personal: !!p.personal || p.field === "pribadi", checked: !!p.checked, photo, face: p.name,
      sources: p.sources || [], title: `${p.name} wafat`, date: p.x, facts: p.death || []
    });
  }
  for (const e of D.events) {
    items.push({
      kind: "event", field: e.field, region: e.region, personal: !!e.personal || e.field === "pribadi", checked: !!e.checked,
      photo: photoOf(e.title, e.photo), ownPhoto: e.photo, face: e.title, sources: e.sources || [],
      title: e.title, date: parse(e.date), end: e.end ? parse(e.end) : null, approx: e.approx, note: e.note, context: e.context, facts: e.facts || [], effects: e.effects || [], whoNames: e.who || [], simple: EX.simple[e.title] || ""
    });
  }
  items.forEach((it, i) => {
    it.id = "k" + i;
    it.t = dec(it.date);
    it.status = it.checked ? "checked" : "draft";
    it.place = (D.places || {})[it.title] || null;
    if (!it.context && it.person && it.kind === "born") it.context = it.person.context;
    it.text = [it.title, window.TL_LANG === "en" && window.TL_T ? window.TL_T(it.title) : "", it.aka, it.context, it.simple, ...it.facts].join(" ").toLowerCase();
    it.out = []; it.in = [];
    const y = it.date.y;
    it.century = "c" + (y > 0 ? Math.ceil(y / 100) : -Math.ceil(-y / 100));
  });
  {
    // sebab-akibat: effects: [["Judul kejadian lain", "bagaimana pengaruhnya"]]
    const byTitle = new Map(items.filter(it => it.kind === "event").map(it => [it.title, it]));
    for (const it of items) for (const [t, why] of it.effects || []) {
      const to = byTitle.get(t);
      if (!to) { console.warn("effects: tidak ketemu", t); continue; }
      it.out.push({ it: to, why }); to.in.push({ it, why });
    }
    // tokoh terlibat: who: ["Nama tokoh di people"]
    const pn = new Map(people.map(p => [p.name, p]));
    for (const it of items) {
      it.who = (it.whoNames || []).map(n => { const q = pn.get(n); if (!q) console.warn("who: tidak ketemu", n); return q; }).filter(Boolean);
      for (const q of it.who) (q.involved = q.involved || []).push(it);
    }
    for (const it of items) it.text += " " + it.who.map(q => q.name).join(" ").toLowerCase();
    for (const it of items) it.text += " " + [...it.out, ...it.in].map(l => l.why || "").join(" ").toLowerCase();
  }
  {
    const cs = [...new Set(items.map(it => it.century))].sort((a, b) => +a.slice(1) - +b.slice(1));
    GROUPS.push({ key: "century", label: "Abad", opts: Object.fromEntries(cs.map(c => { const n = +c.slice(1); return [c, n < 0 ? `${-n} SM` : `${n}`]; })) });
    GROUPS.push({ key: "status", label: "Cek fakta", opts: { checked: "Dicocokkan ke sumber", draft: "Draf" } });
  }

  // size in px gives a round face; a class name gives a face sized by CSS
  // ed: "in" = wajah di dalam tombol lain (ketuk wajah untuk tambah foto), "btn" = wajah jadi tombol sendiri.
  // Wajah tanpa foto diberi lencana kamera; data-phk dipakai untuk memperbarui wajah begitu fotonya dipasang.
  const avatar = (it, size, ed) => {
    const ph = it.photo, num = typeof size === "number", ev = it.kind === "event" && !ph;
    const cls = num ? "av" : `av ${size}${ph ? " has" : ""}`;
    const key = ed ? (it.person ? it.person.name : it.title || it.face) : "";
    const tag = key ? ` data-phk="${esc(key)}" data-phz="${esc(String(size))}" data-phm="${ed}"` : "";
    const [R, px] = num ? [1, size] : { day: [.8, 64], quiz: [.8, 96], port: [wide.matches ? .8 : 1, 112], qface: [4 / 3, 160], leface: [rasio(ph, 1, 1.78), 0], fam: [1, 88], tri: [1, 64] }[size] || [1, 44];
    const sty = num ? ` style="--s:${size}px"` : size === "leface" && ph ? ` style="aspect-ratio:${R.toFixed(3)}"` : "";
    if (ev && size === "port") return `<span class="av port" hidden${tag}></span>`;
    const isi = ph ? `<img ${size === "leface" ? sumber(ph, "(min-width:760px) 640px, 92vw") : `src="${esc(ph.src)}"`} alt="" loading="lazy"${bingkai(ph, R, it.kind === "event" ? 0 : px)}>` : ev ? IC(IKON_BIDANG[it.field] || "calendar-days") : esc(initials(it.face));
    if (key && !ph) {
      const lab = `Tambah foto ${esc(key)}`, cam = ed === "btn" ? `<i class="avcam" aria-hidden="true">${IC("camera")}</i>` : "";
      return ed === "btn" ? `<button type="button" class="${cls} nop"${sty}${tag} aria-label="${lab}" title="${lab}">${isi}${cam}</button>`
        : `<span class="${cls} nop"${sty}${tag} title="${lab}">${isi}${cam}</span>`;
    }
    return `<span class="${cls}"${sty}${tag}>${isi}</span>`;
  };

  const sfx = (n, a) => window.SFX && window.SFX.play(n, a);
  // ---- state
  // garis fokus hanya tampil selagi keyboard dipakai: dialog yang memindahkan fokus sendiri tidak membuat tombol pertama tampak terpilih
  const kb = on => { if (on) document.documentElement.dataset.kb = "1"; else delete document.documentElement.dataset.kb; };
  document.addEventListener("keydown", ev => { if (!ev.metaKey && !ev.ctrlKey && !ev.altKey) kb(true); }, true);
  document.addEventListener("pointerdown", () => kb(false), true);
  const store = {
    get(k, d) { try { const v = localStorage.getItem("tl." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("tl." + k, JSON.stringify(v)); } catch {} }
  };
  const state = {
    q: "", f: {},
    personal: store.get("personal", false) === true, asc: store.get("asc", true) !== false, era: String(store.get("era", "modern")),
    year: null, active: null, col: null
  };
  const hooks = [];
  // ---- simpanan pribadi: bintang dan catatan, disimpan per kejadian (kunci = slug judul)
  // data simpanan bisa rusak atau datang dari file cadangan: periksa bentuknya sebelum dipakai
  const isObj = v => v !== null && typeof v === "object" && !Array.isArray(v);
  const cleanStars = v => (Array.isArray(v) ? v.filter(k => typeof k === "string" && k.length < 200).slice(0, 5000) : []);
  const cleanNotes = v => { const o = Object.create(null); if (isObj(v)) for (const [k, t] of Object.entries(v)) if (typeof t === "string" && t.trim() && k.length < 200) o[k] = t.slice(0, 2000); return o; };
  const saved = { stars: new Set(cleanStars(store.get("stars", []))), notes: cleanNotes(store.get("notes", {})) };
  const saveStars = () => store.set("stars", [...saved.stars]);
  const saveNotes = () => store.set("notes", saved.notes);
  const visibleAll = () => items.filter(it => state.personal || !it.personal);

  // ---- header
  const renderStats = () => {
    const all = visibleAll();
    const ts = all.map(it => it.date.y).concat(all.filter(i => i.end).map(i => i.end.y));
    const lo = Math.min(...ts), hi = Math.max(...ts);
    const n = people.filter(p => state.personal || !p.personal).length;
    // angka arsip ditampilkan di Timeline, tempat arsipnya dijelajahi; beranda cukup menjelaskan janjinya
    const tl = $("#tlintro");
    if (tl) tl.textContent = `${all.length.toLocaleString("id-ID")} kejadian dan ${n} tokoh, dari ${yr(lo)} sampai ${yr(hi)}. Cari, saring, atau putar Story Mode untuk menelusurinya seperti cerita.`;
    if ($("#lede")) $("#lede").textContent = "Tujuh ide sederhana menjelaskan sebagian besar berita ekonomi, dari harga cabai sampai krisis 1998. Tiap pelajaran tiga menit, dijelaskan dari nol.";
  };

  // ---- hero: tokoh acak, tombol bar atas, penanda bagian aktif
  // ---- tema terang / gelap
  const darkMq = matchMedia("(prefers-color-scheme: dark)");
  const setTheme = (t, anim) => {
    const root = document.documentElement;
    if (anim) { root.classList.add("tswitch"); clearTimeout(setTheme.tm); setTheme.tm = setTimeout(() => root.classList.remove("tswitch"), 400); }
    root.dataset.theme = t;
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta && root.dataset.buka !== "") meta.content = t === "dark" ? "#25282f" : "#ffffff"; // selama layar pembuka tampil, bar ponsel ikut ungu
    const b = $("#tbtheme");
    if (b) { b.setAttribute("aria-pressed", String(t === "dark")); }
  };
  setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  // ---- layar pembuka (ungu, dari index.html): ditutup begitu semua isi siap, tapi paling cepat ,9 detik setelah tampil supaya tidak cuma berkedip
  { const root = document.documentElement, boot = document.querySelector(".boot");
    if (root.dataset.buka === "") document.addEventListener("DOMContentLoaded", () => {
      const tampil = performance.getEntriesByType("paint")[0]?.startTime || 0;
      setTimeout(() => { root.dataset.buka = "pergi"; setTheme(root.dataset.theme); setTimeout(() => { delete root.dataset.buka; boot.remove(); }, 300); }, Math.max(0, 900 - (performance.now() - tampil)));
    }); }
  $("#tbtheme")?.addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    store.set("theme", t); setTheme(t, true); sfx(t === "dark" ? "off" : "on");
  });
  // ---- suara on/off
  const syncSound = () => {
    const b = $("#tbsound"); if (!b || !window.SFX) return;
    const on = window.SFX.on;
    b.setAttribute("aria-pressed", String(on));
  };
  syncSound();
  $("#tbsound")?.addEventListener("click", () => {
    if (!window.SFX) return;
    if (window.SFX.on) { sfx("off"); window.SFX.set(false); } else window.SFX.set(true);
    syncSound();
  });
  darkMq.addEventListener?.("change", e => { if (!store.get("theme", null)) setTheme(e.matches ? "dark" : "light", true); });
  $("#tbsearch")?.addEventListener("click", () => {
    goPane("linimasa", { scroll: false });
    $("#controls").scrollIntoView({ behavior: "auto", block: "start" });
    $("#q").focus({ preventScroll: true });
  });
  // ---- lembar kecil: menu, tingkat, daftar unit, streak, dan tebakan. Dibuka dari ikon (data-sheet), isinya ada di index.html.
  let shOpen = null, shBack = null;
  const closeSheet = (quiet) => {
    if (!shOpen) return;
    const el = shOpen; shOpen = null; el.hidden = true; document.body.classList.remove("lock"); if (window.VOICE) window.VOICE.reset();
    if (!quiet) { sfx("close"); if (shBack && shBack.isConnected) shBack.focus({ preventScroll: true }); }
    shBack = null;
  };
  const openSheet = (id, from) => {
    const el = $("#sh-" + id); if (!el) return;
    const back = shOpen && from && shOpen.contains(from) ? shBack : from || null; // lembar yang dibuka dari lembar lain kembali ke tombol yang pertama
    if (shOpen) closeSheet(true);
    dispatchEvent(new CustomEvent("tl:sheet", { detail: { id, from } }));
    shBack = back; shOpen = el; el.hidden = false; el.querySelector(".sht-in").scrollTop = 0; document.body.classList.add("lock"); sfx("open");
    el.querySelector("h2").focus({ preventScroll: true });
    dispatchEvent(new CustomEvent("tl:sheeton", { detail: { id, from } }));
  };
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-sheet]"); if (b) { ev.preventDefault(); openSheet(b.dataset.sheet, b); return; }
    if (shOpen && (ev.target === shOpen || ev.target.closest("[data-sheetx]"))) closeSheet();
  });
  document.addEventListener("keydown", ev => {
    if (!shOpen) return;
    if (ev.key === "Escape") { ev.preventDefault(); closeSheet(); return; }
    if (ev.key !== "Tab") return;
    const f = [...shOpen.querySelectorAll("button:not([disabled]),a[href]")].filter(e => e.offsetParent); if (!f.length) return;
    if (ev.shiftKey && (document.activeElement === f[0] || !f.includes(document.activeElement))) { ev.preventDefault(); f[f.length - 1].focus(); }
    else if (!ev.shiftKey && document.activeElement === f[f.length - 1]) { ev.preventDefault(); f[0].focus(); }
  });
  // ---- kerangka app: 4 tab utama. App langsung terbuka di Learn (jalur pelajaran). Play berisi games dan kuis, History berisi kejadian,
  // Explore mengumpulkan kamus, materi lanjutan, alat hitung, dan tokoh dalam satu halaman pembuka.
  // kalimat khas Wizi: pendek, berima, dan tidak menjanjikan cepat kaya
  const WZ_SPELLS = [
    "One step closer to becoming a financial wizard.",
    "Easy peasy, Wizi.",
    "Small steps, big wizard.",
    "No headache, just Wizi.",
    "Think twice, spend wise.",
    "Bit by bit, wiz by wiz.",
    "Wizard in progress.",
    "Read the news, not the noise."
  ];
  window.WZ_SPELLS = WZ_SPELLS;
  const TABS = [
    { id: "belajar", label: "Learn", ic: "graduation-cap", panes: [["belajar", "Learn"]] },
    { id: "main", label: "Play", ic: "gamepad-2", panes: [["main", "Games"], ["kuis", "Quiz"]] },
    { id: "sejarah", label: "History", ic: "history", panes: [["linimasa", "Timeline"], ["rima", "History Rhymes"], ["koleksi", "Collections"], ["peta", "Map"]] },
    { id: "jelajah", label: "Explore", ic: "compass", panes: [["jelajah", "Explore"], ["harian", "Today's Read"], ["barang", "Price Stories"], ["kamus", "Glossary"],
      ["investasi", "Investments"], ["mazhab", "Schools of Thought"], ["sistem", "Economic Systems"],
      ["hitung", "Then vs Now"], ["analisis", "Charts"], ["nabung", "Savings"], ["pinjam", "Loans"], ["pajak", "Tax"], ["buyout", "Buyout"],
      ["kutipan", "Quotes"], ["kutipan-hari-ini", "On This Day"], ["guru", "Mentors"], ["silsilah", "Family Trees"], ["rentang", "Lifespans"]],
      groups: [
        ["Stories", "Cerita ekonomi yang dekat sama kamu.", ["barang", "harian"]],
        ["Reference", "Arti kata, jenis investasi, dan cara berpikir ekonom.", ["kamus", "investasi", "mazhab", "sistem"]],
        ["Tools", "Coba angkanya sendiri.", ["hitung", "analisis", "nabung", "pinjam", "pajak", "buyout"]],
        ["People", "Orang-orang di balik kejadian.", ["kutipan", "kutipan-hari-ini", "guru", "silsilah", "rentang"]]
      ] },
    { id: "simpan", label: "Saved", ic: "bookmark", hide: true, panes: [["simpan"]] }
  ];
  const paneTab = new Map();
  for (const t of TABS) for (const [p] of t.panes) paneTab.set(p, t);
  // alamat lama tetap jalan: Home, tingkat, dan rencana sekarang ada di Learn; dua yang terakhir membuka lembarnya
  const ALIAS = { "": "belajar", beranda: "belajar", top: "belajar", ide: "belajar", rencana: "belajar", explore: "jelajah", sejarah: "linimasa", history: "linimasa" };
  const SHEETOF = { ide: "level", rencana: "streak" };
  // #baca-<id berita> dibuka daily.js di halaman Today's Read
  const paneOf = h => ALIAS[h] ?? (h.startsWith("baca-") ? "harian" : h);
  const lastPane = Object.fromEntries(TABS.map(t => [t.id, t.panes[0][0]]));
  const scrollMem = new Map();
  const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tabbar = $("#tabbar"), subnav = $("#subnav"), topbar = $("#topbar");
  let curTab = null, curPane = null;
  const viewKey = () => (curTab ? curPane : "");
  const paneHash = () => (!curTab || curTab.id === "belajar" ? "" : "#" + curPane);
  const tabHref = t => "#" + lastPane[t.id];
  tabbar.innerHTML = TABS.filter(t => !t.hide).map(t => `<a href="${tabHref(t)}" data-tab="${t.id}">${IC(t.ic)}<span>${t.label}</span></a>`).join("");
  let lastStat = "";
  const showPane = (pid, opt = {}) => {
    const t = paneTab.get(pid); if (!t) return false;
    const before = viewKey();
    closeSheet(true);
    if (before) scrollMem.set(before, scrollY);
    curTab = t; curPane = pid; lastPane[t.id] = curPane;
    if (curPane !== lastStat) { lastStat = curPane; stat(`/${curPane}`); }
    for (const [p] of paneTab) { const el = document.getElementById(p); if (el) el.hidden = p !== pid; }
    document.body.dataset.tab = t.id;
    for (const a of tabbar.querySelectorAll("a")) {
      const on = a.dataset.tab === t.id;
      a.href = tabHref(TABS.find(x => x.id === a.dataset.tab));
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    }
    $("#tbsaved")?.toggleAttribute("aria-current", t.id === "simpan");
    // Explore: halaman pembuka tanpa sub-menu; di dalam satu kelompok, sub-menu berisi kelompok itu saja
    const grp = t.groups && t.groups.find(g => g[2].includes(curPane));
    const subs = t.panes.length < 2 ? [] : t.groups ? (grp ? [t.panes[0], ...t.panes.filter(p => grp[2].includes(p[0]))] : []) : t.panes;
    subnav.hidden = !subs.length;
    subnav.innerHTML = subs.length ? `<div class="subin" role="group" aria-label="${esc(t.label)}">${subs.map(([p, lab]) => `<a href="#${p}"${p === curPane ? ' aria-current="page"' : ""}>${esc(lab)}</a>`).join("")}</div>` : "";
    const cur = subnav.querySelector("[aria-current]");
    if (cur) { const box = cur.parentElement; if (box.scrollWidth > box.clientWidth) box.scrollLeft = cur.offsetLeft - box.clientWidth / 2 + cur.offsetWidth / 2; }
    if (opt.push) { const h = paneHash() || location.pathname + location.search; if (location.hash !== (paneHash() || "")) history.pushState(null, "", h); }
    const after = viewKey();
    if (opt.scroll !== false) {
      // Learn terbuka di pelajaran berikutnya, bukan di atas: titiknya dihitung TL_NOW
      if (pid === "belajar" && window.TL_NOW && (after === before || !scrollMem.has(after))) window.TL_NOW(after === before);
      else {
        const y = after !== before ? scrollMem.get(after) || 0 : 0;
        if (after !== before) scrollTo(0, y); else scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
        // lompatan anchor bawaan browser (#kamus dll.) datang sesudah ini; kembalikan ke posisi yang dimaksud
        if (after !== before) requestAnimationFrame(() => { if (viewKey() === after && Math.abs(scrollY - y) > 1) scrollTo(0, y); });
      }
    }
    dispatchEvent(new CustomEvent("tl:pane", { detail: curPane }));
    return true;
  };
  const goPane = (pid, opt = {}) => { if (curPane === pid) return; showPane(pid, { push: true, ...opt }); };
  // render berat untuk panel yang belum terlihat ditunda: jalan saat panel dibuka, atau saat browser senggang setelah halaman pertama tampil
  const whenShown = (id, fn) => {
    let done = false;
    const run = () => { if (done) return; done = true; removeEventListener("tl:pane", on); fn(); };
    const on = () => { if (paneTab.get(id) === curTab) run(); };
    if (!curTab || paneTab.get(id) === curTab) return run();
    addEventListener("tl:pane", on);
    const idle = window.requestIdleCallback || (f => setTimeout(f, 1));
    setTimeout(() => idle(run, { timeout: 2500 }), 1200);
  };
  // tautan #bagian di mana pun: pindah panel tanpa reload
  document.addEventListener("click", ev => {
    if (ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    const a = ev.target.closest('a[href^="#"]'); if (!a) return;
    const raw = a.getAttribute("href").slice(1), id = ALIAS[raw] ?? raw;
    if (!paneTab.has(id)) return;
    ev.preventDefault();
    showPane(id, { push: true });
    if (SHEETOF[raw]) openSheet(SHEETOF[raw]);
  });
  // tinggi bar atas dipakai elemen lengket di bawahnya
  // di HP tab utama melayang di bawah layar. iOS Safari salah menaruh elemen fixed yang ada di dalam
  // header sticky (ikut tergeser saat scroll), jadi di HP navnya dipindah keluar dari header.
  const tbAct = topbar.querySelector(".tbact"), mqTab = matchMedia("(max-width: 900px)");
  const placeTab = () => {
    if (mqTab.matches) { if (tabbar.parentNode !== document.body) topbar.after(tabbar); }
    else if (tabbar.parentNode !== tbAct.parentNode) tbAct.before(tabbar);
  };
  mqTab.addEventListener?.("change", placeTab); placeTab();
  // iOS kadang membiarkan layar yang terlihat (visual viewport) bergeser dari dasar posisi elemen fixed/sticky,
  // misalnya setelah keyboard ditutup atau bar Safari mengecil. Akibatnya bar bawah melayang di tengah layar dan
  // header hilang ke atas. Selisihnya diukur lalu bar digeser balik. Saat mengetik dibiarkan seperti bawaan iOS.
  if (window.visualViewport) {
    const vv = window.visualViewport, rootS = document.documentElement.style;
    const probe = document.createElement("div");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "position:fixed;top:0;bottom:0;left:0;width:0;visibility:hidden;pointer-events:none";
    document.body.append(probe);
    const typing = () => { const a = document.activeElement; return !!a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)); };
    let vvRaf = 0, vvT = 0, vvB = 0;
    const vvSync = () => {
      vvRaf = 0;
      let t = 0, b = 0;
      if (Math.abs(vv.scale - 1) < 0.01 && !typing()) {
        t = Math.round(vv.offsetTop);
        b = Math.round(vv.offsetTop + vv.height - probe.getBoundingClientRect().height);
        if (Math.abs(t) < 2) t = 0; if (Math.abs(b) < 2) b = 0;
      }
      if (t === vvT && b === vvB) return;
      vvT = t; vvB = b;
      rootS.setProperty("--vvt", t + "px"); rootS.setProperty("--vvb", b + "px");
      document.documentElement.classList.toggle("vvfix", !!(t || b));
    };
    const vvQueue = () => { if (!vvRaf) vvRaf = requestAnimationFrame(vvSync); };
    vv.addEventListener("resize", vvQueue); vv.addEventListener("scroll", vvQueue);
    addEventListener("scroll", vvQueue, { passive: true });
    // setelah keyboard ditutup, minta iOS menyusun ulang posisi lalu ukur lagi
    document.addEventListener("focusout", e => {
      if (!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !e.target.isContentEditable) return;
      setTimeout(() => { if (!typing()) { scrollTo(scrollX, scrollY); vvQueue(); } }, 120);
    });
    addEventListener("pageshow", vvQueue); vvSync();
  }
  const setNavH = () => document.documentElement.style.setProperty("--navh", topbar.offsetHeight + "px");
  new ResizeObserver(setNavH).observe(topbar); setNavH();

  // ---- Explore: halaman pembuka untuk materi lanjutan, alat hitung, dan tokoh; tiap kartu ditandai ide yang paling dekat
  {
    const HUB = {
      kamus: ["book-open", "Arti kata ekonomi dalam bahasa sehari-hari.", 0],
      investasi: ["compass", "Jenis investasi dari emas sampai venture capital, plus kuis profil risiko.", 3],
      mazhab: ["library", "Aliran pemikiran ekonomi: apa yang mereka percayai dan di mana mereka berselisih.", 5],
      sistem: ["globe", "Pasar, sosialisme, dan campuran: cara negara-negara mengatur ekonominya.", 5],
      hitung: ["calculator", "Harga zaman dulu kalau dihitung dengan uang sekarang.", 2],
      analisis: ["chart-line", "Grafik inflasi, BI rate, IHSG, PDB, kemiskinan, dan lainnya.", 0],
      nabung: ["piggy-bank", "Simulasi menabung rutin dan bunga berbunga.", 3],
      pinjam: ["credit-card", "Hitung cicilan dan total bunga sebelum meminjam.", 4],
      barang: ["tag", "Uangmu jatuh ke siapa saja, dari kopi sampai tiket konser.", 1],
      harian: ["newspaper", "Berita ekonomi terbaru, dibaca dua menit.", 0],
      pajak: ["receipt", "Hitung PPh 21 dari gajimu.", 5],
      buyout: ["briefcase", "Simulasi membeli perusahaan dengan uang pinjaman.", 4],
      kutipan: ["quote", "Kutipan tokoh ekonomi dan bisnis, dengan konteksnya.", 0],
      "kutipan-hari-ini": ["calendar-days", "Kutipan hari ini dan kejadian pada tanggal yang sama.", 0],
      guru: ["users", "Siapa belajar dari siapa, dari Adam Smith sampai Buffett.", 0],
      silsilah: ["network", "Dinasti bisnis dari Medici sampai konglomerat Indonesia.", 4],
      rentang: ["hourglass", "Garis hidup para tokoh, berdampingan dalam satu skala waktu.", 0]
    };
    const IDL = (window.IDEAS && window.IDEAS.list) || [];
    const t = TABS.find(x => x.id === "jelajah"), lab = Object.fromEntries(t.panes);
    const el = $("#hubgrid");
    if (el) el.innerHTML = t.groups.map(([g, sub, ps]) => `<section class="hubgrp" aria-label="${esc(g)}">
        <h3 class="hubh">${esc(g)}<span>${esc(sub)}</span></h3>
        <ul class="hubcards">${ps.map(p => { const [ic, line, n] = HUB[p] || ["compass", "", 0]; const d = IDL.find(x => x.n === n);
          return `<li><a class="hubc" href="#${p}"><span class="hubic">${IC(ic)}</span><span class="hubt"><b>${esc(lab[p])}</b><span>${esc(line)}</span>${d ? `<em class="idechip ia${d.n}">${IC(d.icon)}Idea ${d.n} · ${esc(d.title)}</em>` : ""}</span>${IC("arrow-right")}</a></li>`; }).join("")}</ul>
      </section>`).join("");
  }

  // ---- lifespan chart
  const ERAS = [
    { id: "kuno", label: "Dunia kuno", from: -380, to: -20, has: p => p.b.y < 0, start: -330 },
    { id: "tengah", label: "1100–1850", from: 1140, to: 1850, has: p => p.b.y > 0 && p.b.y < 1800, start: 1293 },
    { id: "modern", label: "Modern", from: 1830, to: TODAY.y + 2, has: p => p.b.y >= 1800, start: 1965 }
  ];
  const chart = $("#chart");
  const era = () => ERAS.find(e => e.id === state.era) || ERAS[2];
  const pct = (y, e) => ((y - e.from) / (e.to - e.from)) * 100;
  const chartPeople = () => people.filter(p => era().has(p) && (state.personal || !p.personal)).sort((a, b) => dec(a.b) - dec(b.b));
  const bornItem = p => items.find(it => it.person === p && it.kind === "born");

  $("#eras").innerHTML = ERAS.map(e => `<button class="tab" role="tab" type="button" data-era="${e.id}">${esc(e.label)}</button>`).join("");
  $("#eras").addEventListener("click", ev => {
    const b = ev.target.closest("[data-era]"); if (!b) return;
    state.era = b.dataset.era; store.set("era", state.era); state.year = null; drawChart();
  });

  const tickStep = (span, want) => {
    for (const s of [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000]) if (span / s <= want) return s;
    return 1000;
  };

  const drawChart = () => {
    const e = era();
    for (const b of document.querySelectorAll("[data-era]")) b.setAttribute("aria-selected", b.dataset.era === e.id);
    if (state.year == null) state.year = e.start;
    const W = chart.clientWidth || 700;
    const step = tickStep(e.to - e.from, W < 520 ? 4 : 7);
    const ticks = [];
    for (let y = Math.ceil(e.from / step) * step; y <= e.to; y += step) ticks.push(y);
    const evs = items.filter(it => it.kind === "event" && it.t >= e.from && it.t <= e.to && (state.personal || !it.personal));
    const ps = chartPeople();

    const rows = ps.map(p => {
      const a = pct(dec(p.b), e);
      const b = Math.min(100, pct(p.x ? dec(p.x) : dec(TODAY), e));
      return `<div class="row cat-${esc(p.field)}" data-id="${p.id}">
        <button class="nm" type="button" data-profile="${p.id}" title="${LL("Profil", "Profile:")} ${esc(p.name)}">${avatar(bornItem(p), 30, "in")}<span>${esc(p.name)}</span></button>
        <div class="tr"><span class="bar${p.x ? "" : " alive"}" style="left:${a}%;width:${Math.max(.8, b - a)}%"></span><span class="yrs">${esc(`${yr(p.b.y)}–${p.x ? yr(p.x.y) : "kini"}`)}</span></div>
      </div>`;
    }).join("");

    chart.innerHTML = `
      <div class="axis">${ticks.map(y => `<span style="left:${pct(y, e)}%">${esc(yr(y))}</span>`).join("")}</div>
      <div class="marks">${evs.map(it => `<span class="mark" style="left:${pct(it.t, e)}%" title="${esc(it.title)}"></span>`).join("")}</div>
      ${rows || `<p class="hint">Belum ada tokoh di era ini.</p>`}
      <div class="cursor" id="cursor"></div>`;
    chart.classList.toggle("on", ps.length > 0);
    // year labels: after the bar, else before it, else hidden
    for (const row of chart.querySelectorAll(".row")) {
      const tr = row.querySelector(".tr"), bar = row.querySelector(".bar"), lab = row.querySelector(".yrs");
      const T = tr.getBoundingClientRect(), B = bar.getBoundingClientRect(), L = lab.offsetWidth + 8;
      if (B.right + L <= T.right) lab.style.left = `${B.right - T.left + 8}px`;
      else if (B.left - L >= T.left) lab.style.right = `${T.right - B.left + 8}px`;
      else lab.classList.add("in");
    }
    setYear(state.year);
  };

  const trackBox = () => {
    const ax = chart.querySelector(".axis");
    const r = ax.getBoundingClientRect();
    return { left: r.left, width: r.width, offset: ax.offsetLeft };
  };

  const setYear = y => {
    const e = era();
    y = Math.round(Math.max(e.from, Math.min(e.to, y)));
    if (y === 0) y = 1;
    state.year = y;
    const box = trackBox();
    const cur = $("#cursor");
    if (cur) cur.style.left = `${box.offset + (pct(y, e) / 100) * box.width}px`;
    const alive = [];
    for (const p of chartPeople()) {
      const on = y >= p.b.y && y <= (p.x ? p.x.y : TODAY.y);
      const row = chart.querySelector(`[data-id="${p.id}"]`);
      if (row) row.classList.toggle("off", !on);
      if (on) alive.push(`<span class="who">${avatar(bornItem(p), 34)}<span>${esc(p.name)} <em>${yearsBetween(p.b, { y })}</em></span></span>`);
    }
    const near = items.filter(it => it.kind === "event" && (state.personal || !it.personal) &&
      (it.end ? y >= it.date.y && y <= it.end.y : it.date.y === y));
    $("#readout").innerHTML = `
      <span class="yr">${esc(yr(y))}</span>
      <div class="faces">${alive.length ? alive.slice(0, 10).join("") + (alive.length > 10 ? `<span class="more">+${alive.length - 10} tokoh lain</span>` : "") : `<p>Tidak ada tokoh tercatat yang hidup di tahun ini.</p>`}</div>
      <p>${near.length ? `Peristiwa tahun ini: <b>${near.slice(0, 4).map(it => esc(window.TL_T ? window.TL_T(it.title) : it.title)).join(", ")}</b>${near.length > 4 ? `, dan ${near.length - 4} lainnya` : ""}` : alive.length ? "Angka di samping nama adalah perkiraan usia di tahun itu." : ""}</p>`;
  };

  const fromPointer = ev => {
    if (ev.target.closest(".nm")) return;
    const box = trackBox();
    if (!box.width) return;
    const f = (ev.clientX - box.left) / box.width;
    if (f < -0.02 || f > 1.02) return;
    const e = era();
    setYear(e.from + f * (e.to - e.from));
  };
  chart.addEventListener("pointermove", fromPointer);
  chart.addEventListener("pointerdown", fromPointer);
  chart.addEventListener("keydown", ev => {
    const k = ev.shiftKey ? 10 : 1;
    if (ev.key === "ArrowRight") { setYear(state.year + k); ev.preventDefault(); }
    if (ev.key === "ArrowLeft") { setYear(state.year - k); ev.preventDefault(); }
  });
  let jumpLock = 0;
  const jumpTo = (id, instant = false) => {
    const it = items.find(i => i.id === id);
    if (it && it.personal && !state.personal) return;
    if (curPane !== "linimasa") instant = true; // pindah dari tab lain: langsung sampai, seperti pindah halaman
    goPane("linimasa", { scroll: false });
    if (it && !passes(it)) resetFilters();
    if (state.q) { state.q = ""; $("#q").value = ""; syncChips(); }
    renderList();
    const el = document.getElementById(id);
    jumpLock = Date.now() + 1500;
    if (!el) return;
    const block = () => (el.offsetHeight > innerHeight * .55 ? "start" : "center");
    el.scrollIntoView({ behavior: instant || matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: block() });
    setActive(id);
    // foto di atasnya bisa selesai dimuat saat menggulir dan menggeser posisi; luruskan lagi kalau pengguna belum menggulir sendiri
    const tok = ++jumpTok;
    const settle = () => {
      if (tok !== jumpTok) return;
      const r = el.getBoundingClientRect();
      if (r.top < 70 || r.top > innerHeight * .7) el.scrollIntoView({ behavior: "auto", block: block() });
    };
    if ("onscrollend" in window) addEventListener("scrollend", () => setTimeout(settle, 150), { once: true });
    else setTimeout(settle, 1500);
    setTimeout(settle, 2600);
  };
  let jumpTok = 0;
  for (const t of ["wheel", "touchstart", "keydown"]) addEventListener(t, () => { if (Date.now() > jumpLock - 1300) jumpTok++; }, { passive: true });
  chart.addEventListener("click", ev => {
    const b = ev.target.closest("[data-jump]"); if (b) jumpTo(b.dataset.jump);
  });
  let lastW = 0;
  const ro = new ResizeObserver(() => { if (chart.clientWidth !== lastW) { lastW = chart.clientWidth; drawChart(); } });
  ro.observe(chart);

  // ---- controls
  const allOf = g => new Set(Object.keys(g.opts));
  const resetFilters = () => { for (const g of GROUPS) state.f[g.key] = allOf(g); state.col = null; syncChips(); };
  const passes = it => GROUPS.every(g => state.f[g.key].has(it[g.key])) && (!state.col || state.col.set.has(it));
  const filtersEl = $("#filters");
  filtersEl.innerHTML = GROUPS.map(g => `<div class="fgroup" role="group" aria-label="${g.label}">
      <span class="flabel">${g.label}</span>
      <button class="chip all" type="button" data-g="${g.key}" data-v="*">Semua</button>
      ${Object.entries(g.opts).map(([k, v]) => `<button class="chip ${g.key === "field" ? "cat-" + k : ""}" type="button" data-g="${g.key}" data-v="${k}">${g.key === "field" ? "<i></i>" : ""}${esc(v)}</button>`).join("")}
    </div>`).join("");
  const syncChips = () => {
    let active = 0;
    for (const g of GROUPS) {
      const sel = state.f[g.key], full = sel.size === Object.keys(g.opts).length;
      if (!full) active++;
      for (const b of filtersEl.querySelectorAll(`[data-g="${g.key}"]`))
        b.setAttribute("aria-pressed", b.dataset.v === "*" ? full : !full && sel.has(b.dataset.v));
    }
    filtersEl.querySelector('[data-v="pribadi"]').hidden = !state.personal;
    $("#reset").hidden = !active && !state.q && !state.col;
    const fc = $("#fcount"); fc.hidden = !active; fc.textContent = active;
    const cc = $("#colchip");
    cc.hidden = !state.col;
    if (state.col) cc.innerHTML = `Koleksi: <b>${esc(state.col.title)}</b> <button type="button" class="x" aria-label="Lepas koleksi">×</button>`;
  };
  // first click on a chip shows only that option; further clicks add or remove options
  filtersEl.addEventListener("click", ev => {
    const b = ev.target.closest("[data-g]"); if (!b) return;
    const g = GROUPS.find(x => x.key === b.dataset.g), sel = state.f[g.key], v = b.dataset.v;
    const full = sel.size === Object.keys(g.opts).length;
    if (v === "*") state.f[g.key] = allOf(g);
    else if (full) state.f[g.key] = new Set([v]);
    else { sel.has(v) ? sel.delete(v) : sel.add(v); if (!sel.size) state.f[g.key] = allOf(g); }
    syncChips(); renderList();
  });
  $("#ftoggle").addEventListener("click", () => {
    const p = $("#fpanel"), open = p.hidden;
    p.hidden = !open; $("#ftoggle").setAttribute("aria-expanded", open);
  });
  $("#colchip").addEventListener("click", ev => { if (ev.target.closest(".x")) { state.col = null; syncChips(); renderList(); } });
  $("#reset").addEventListener("click", () => { state.q = ""; $("#q").value = ""; resetFilters(); renderList(); });
  for (const g of GROUPS) state.f[g.key] = allOf(g);
  const personalBox = $("#personal");
  // situs publik: kalau tidak ada catatan pribadi, sakelarnya tidak perlu tampil
  if (!items.some(it => it.personal)) { personalBox.closest("label").hidden = true; state.personal = false; }
  personalBox.checked = state.personal;
  personalBox.addEventListener("change", () => {
    state.personal = personalBox.checked; store.set("personal", state.personal);
    const fs = state.f.field;
    if (!state.personal && fs.size === 1 && fs.has("pribadi")) state.f.field = allOf(GROUPS[2]);
    syncChips(); renderStats(); drawChart(); renderList(); renderDaily(); renderCollections();
  });
  $("#q").addEventListener("input", ev => { state.q = ev.target.value.trim().toLowerCase(); syncChips(); renderList(); });
  const orderBtn = $("#order");
  const syncOrder = () => { orderBtn.innerHTML = IC("arrow-up-down") + (state.asc ? "Terlama dulu" : "Terbaru dulu"); };
  orderBtn.addEventListener("click", () => { state.asc = !state.asc; store.set("asc", state.asc); syncOrder(); renderList(); });

  // ---- timeline
  const subline = it => {
    const p = it.person;
    if (!p) return "";
    if (it.kind === "died") return `Wafat di usia ${age(p.b, p.x)} tahun.`;
    if (p.x) return `Hidup ${age(p.b, p.x)} tahun, sampai ${yr(p.x.y)}.`;
    return p.b.m ? `Kini berusia ${age(p.b, TODAY)} tahun.` : `Kini sekitar ${yearsBetween(p.b, TODAY)} tahun.`;
  };
  const kindLabel = it => (it.kind === "born" ? "Kelahiran" : it.kind === "died" ? "Wafat" : "Peristiwa");
  const simpleHtml = (it, u) => it.simple ? `<div class="simple"><h5>${IC("lightbulb")}Gampangnya</h5><p>${gloss(it.simple, u)}</p></div>` : "";
  const ctxHtml = (it, u) => it.context ? `<div class="ctx"><h5>${IC("info")}Konteks</h5><p>${gloss(it.context, u)}</p></div>` : "";
  const moreLabel = it => (it.context ? "Konteks & " : "") + (it.facts.length > 1 ? `${it.facts.length - 1} fakta lainnya` : "selengkapnya");
  const factsHtml = (it, u) => it.facts.length
    ? `<ul class="facts">${it.facts.map(f => `<li>${u ? gloss(f, u) : esc(f)}</li>`).join("")}</ul>`
    : it.kind === "died" ? "" : `<p class="empty">Belum ada catatan.</p>`;
  const linkLi = (l, dir) => `<li><button type="button" data-goto="${l.it.id}"><span class="ldir">${dir}</span><b>${esc(l.it.title)}</b><em>${esc(fmtWhen(l.it))}</em></button>${l.why ? `<p>${esc(l.why)}</p>` : ""}</li>`;
  // pola History Rhymes yang memuat sebuah kejadian (judul -> daftar pola)
  const RHY = (window.RHYMES && window.RHYMES.patterns) || [];
  const rhyOf = new Map();
  for (const p of RHY) for (const [t, n] of p.events) { if (!rhyOf.has(t)) rhyOf.set(t, []); rhyOf.get(t).push({ p, n }); }
  const rhymeHtml = it => {
    const hit = it.kind === "event" ? rhyOf.get(it.title) : null; if (!hit) return "";
    return `<div class="rhy"><h5>${IC("repeat-2")}History rhymes</h5>${hit.map(({ p, n }) => `<p>${esc(n)}</p><button type="button" class="rhylink" data-rima="${esc(p.id)}">${IC(p.icon)}<span>Pola: <b>${esc(p.title)}</b> · ${p.events.length} kejadian</span>${IC("arrow-right")}</button>`).join("")}</div>`;
  };
  // rantai sebab-akibat: semua pemicu (ke belakang) dan akibat (ke depan) sebuah kejadian.
  // Kalau terlalu panjang untuk diputar, kedalamannya dikurangi sampai muat.
  const CHAIN_MAX = 30;
  const chainOf = it => {
    if (it.chain) return it.chain;
    const walk = (dir, depth) => {
      const seen = new Map([[it, 0]]), q = [it];
      while (q.length) {
        const x = q.shift(), d = seen.get(x);
        if (d < depth) for (const l of x[dir]) if (!seen.has(l.it)) { seen.set(l.it, d + 1); q.push(l.it); }
      }
      return [...seen.keys()];
    };
    let set;
    for (let depth = 8; depth >= 1; depth--) {
      set = new Set([...walk("in", depth), ...walk("out", depth)]);
      if (set.size <= CHAIN_MAX) break;
    }
    return (it.chain = [...set]);
  };
  const linksHtml = it => it.in.length || it.out.length
    ? `<div class="links"><h5>${IC("route")}Saling memengaruhi</h5><ul>${it.in.map(l => linkLi(l, "Dipicu")).join("")}${it.out.map(l => linkLi(l, "Memicu")).join("")}</ul><button class="btn chainbtn" type="button" data-chain="${it.id}">${IC("play")}Putar rantai sebab-akibat · ${chainOf(it).length} kejadian</button></div>` : "";
  const whoHtml = it => it.who && it.who.length
    ? `<div class="who"><h5>${IC("users")}Tokoh terlibat</h5><div class="pchips">${it.who.filter(q => state.personal || !q.personal).map(q => chip(q)).join("")}</div></div>` : "";
  const wikiQ = it => `https://${LL("id", "en")}.wikipedia.org/w/index.php?search=${encodeURIComponent(it.person ? it.person.name : judulT(it))}`;
  const judulT = it => (window.TL_T ? window.TL_T(it.title) : it.title); // judul dalam bahasa yang sedang dipakai
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
  // label jujur: "dicocokkan" berarti tanggal dan angkanya sudah dibandingkan dengan sumber yang dicantumkan, bukan jaminan bebas salah.
  // Siapa pun bisa melapor lewat GitHub Issues (butuh akun GitHub); judul dan isi laporan sudah terisi.
  const reportUrl = it => "https://github.com/KeeganRyo/timeline/issues/new?" + new URLSearchParams({
    title: `${LL("Koreksi", "Correction")}: ${judulT(it)}`,
    body: LL(`Kejadian: ${it.title}\nTanggal di app: ${fmtWhen(it)}\n\nYang keliru:\n\nYang benar (sertakan sumber kalau ada):\n`, `Event: ${judulT(it)}\nDate in the app: ${window.TL_T ? window.TL_T(fmtWhen(it)) : fmtWhen(it)}\n\nWhat's wrong:\n\nWhat's right (add a source if you have one):\n`)
  });
  const srcHtml = it => `<p class="src">${IC(it.checked ? "badge-check" : "circle-help")}${it.checked ? LL("Dicocokkan dengan sumber, tetap bisa keliru", "Checked against sources, but mistakes can slip through") : LL("Draf, belum dicocokkan dengan sumber", "Draft, not yet checked against sources")}${it.sources.filter(safeUrl).length ? LL(". Sumber: ", ". Sources: ") + it.sources.filter(safeUrl).map(u => `<a href="${esc(safeUrl(u))}" target="_blank" rel="noopener noreferrer">${esc(host(u))}</a>`).join(", ") : ""}. <a href="${esc(wikiQ(it))}" target="_blank" rel="noopener noreferrer">${LL("Cek di Wikipedia", "Check on Wikipedia")}</a> · <a class="srcrep" href="${esc(reportUrl(it))}" target="_blank" rel="noopener noreferrer">${IC("flag")}${LL("Lapor salah", "Report a mistake")}</a></p>`;
  const tagsHtml = it => `<div class="tags">
      <span class="tag cat-${esc(it.field)}"><i></i>${esc(LABEL[it.field] || it.field)}</span>
      <span class="tag">${esc(LABEL[it.region] || it.region)}</span>
      <span class="tag">${kindLabel(it)}</span>
      ${it.checked ? "" : `<span class="tag draft">${LL("draf", "draft")}</span>`}
    </div>`;

  const noteOf = it => saved.notes[it.key] || "";
  const actsHtml = it => {
    const on = saved.stars.has(it.key), n = noteOf(it);
    return `<div class="iacts" data-key="${esc(it.key)}">
      <button type="button" class="iact" data-star="${it.id}" aria-pressed="${on}">${IC("star", on ? "fill" : "")}<span>${on ? "Tersimpan" : "Simpan"}</span></button>
      <button type="button" class="iact" data-note="${it.id}" aria-expanded="false">${IC("pencil-line")}<span>${n ? "Ubah catatan" : "Catatan"}</span></button>
      <button type="button" class="iact" data-share="${it.id}">${IC("share-2")}<span>Bagikan</span></button>
      <button type="button" class="iact" data-photo="${it.id}">${IC("camera")}<span>Foto</span></button>
    </div>
    <div class="mynote"${n ? "" : " hidden"}><p class="mnlab">${IC("notebook-text")}Catatanku</p><p class="mntext">${esc(n)}</p></div>`;
  };
  const itemHtml = (it, u = new Set()) => `<li class="item ${it.kind} cat-${esc(it.field)}" id="${it.id}" tabindex="0">
      <div class="when">${esc(fmtWhen(it))}${it.note ? `<small>${esc(it.note)}</small>` : ""}</div>
      <span class="dot" aria-hidden="true"></span>
      <div class="body">
        ${avatar(it, "port", "btn")}
        <h4>${esc(it.title)}</h4>
        ${it.aka ? `<p class="sub">${esc(it.aka)}</p>` : ""}
        ${subline(it) ? `<p class="sub">${esc(subline(it))}</p>` : ""}
        ${simpleHtml(it, u)}<div class="more">${factsHtml(it, u)}${ctxHtml(it, u)}${it.facts.length > 1 || it.context ? `<button class="morebtn" type="button" aria-expanded="false" data-label="${esc(moreLabel(it))}">${esc(moreLabel(it))}</button>` : ""}${whoHtml(it)}${linksHtml(it)}${rhymeHtml(it)}${it.person ? `<button class="plink" type="button" data-profile="${it.person.id}">Lihat profil ${esc(it.person.name)}</button>` : ""}${actsHtml(it)}${tagsHtml(it)}</div>
      </div>
    </li>`;

  const panel = $("#panel");
  panel.addEventListener("click", ev => { const g = ev.target.closest("[data-goto]"); if (g) jumpTo(g.dataset.goto); });
  const renderPanel = it => {
    if (!it) { panel.innerHTML = ""; return; }
    const used = new Set();
    const ph = it.photo;
    const pic = ph
      ? `<img ${sumber(ph, "400px")} alt="${esc(it.face)}" loading="lazy" decoding="async"${bingkai(ph, rasio(ph))}>`
      : it.kind === "event" ? `<span class="bigyr">${esc(fmtWhen(it))}</span>` : `<span class="ini">${esc(initials(it.face))}</span>`;
    const cap = ph && ph.artist ? `<figcaption>${LL("Foto", "Photo")}: ${esc(ph.artist)}, ${esc(ph.license)}</figcaption>` : "";
    panel.innerHTML = `<article class="plate swap">
      <figure><div class="pic"${ph ? ` style="aspect-ratio:${rasio(ph).toFixed(3)}"` : ""}>${pic}</div>${cap}</figure>
      <div class="pwhen">${esc(fmtWhen(it))}</div>
      <h3>${esc(it.title)}</h3>
      ${it.aka ? `<p class="aka">${esc(it.aka)}</p>` : ""}
      ${subline(it) ? `<p class="sub">${esc(subline(it))}</p>` : ""}
      ${it.note ? `<p class="note">${esc(it.note)}</p>` : ""}
      ${actsHtml(it)}
      ${simpleHtml(it, used)}
      ${ctxHtml(it, used)}
      ${factsHtml(it, used)}
      ${whoHtml(it)}
      ${linksHtml(it)}
      ${rhymeHtml(it)}
      ${it.place ? `<p class="where">${IC("map-pin")}${esc(it.place[2])}</p>` : ""}
      ${tagsHtml(it)}
      ${srcHtml(it)}
      ${it.person ? `<button class="plink" type="button" data-profile="${it.person.id}">Lihat profil ${esc(it.person.name)}</button>` : ""}
    </article>`;
  };

  const setActive = id => {
    if (state.active === id) return;
    state.active = id;
    for (const el of document.querySelectorAll(".item.act")) el.classList.remove("act");
    const el = document.getElementById(id);
    if (el) el.classList.add("act");
    if (wide.matches && !panel.querySelector(".noteed")) renderPanel(items.find(i => i.id === id));
  };

  // the entry crossing a line 40% down the screen becomes active while scrolling
  let hoverLock = 0;
  const io = new IntersectionObserver(entries => {
    if (Date.now() < hoverLock || Date.now() < jumpLock) return;
    const hit = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (hit) setActive(hit.target.id);
  }, { rootMargin: "-38% 0px -58% 0px" });

  const tl = $("#tl");
  tl.addEventListener("pointerover", ev => {
    if (ev.pointerType !== "mouse") return;
    const li = ev.target.closest(".item"); if (!li) return;
    hoverLock = Date.now() + 600;
    setActive(li.id);
  });
  tl.addEventListener("focusin", ev => { const li = ev.target.closest(".item"); if (li) setActive(li.id); });
  tl.addEventListener("click", ev => {
    const li = ev.target.closest(".item"); if (!li) return;
    const lk = ev.target.closest("[data-goto]");
    if (lk) { ev.stopPropagation(); jumpTo(lk.dataset.goto); return; }
    const mb = ev.target.closest(".morebtn");
    if (mb) {
      const open = li.classList.toggle("open");
      mb.setAttribute("aria-expanded", open);
      mb.textContent = open ? "Tutup" : mb.dataset.label;
    }
    jumpLock = Date.now() + 800;
    setActive(li.id);
  });
  window.addEventListener("scroll", () => { hoverLock = 0; }, { passive: true });

  const shownItems = () => items
    .filter(it => (state.personal || !it.personal) && passes(it) && (!state.q || it.text.includes(state.q)))
    .sort((a, b) => (state.asc ? a.t - b.t : b.t - a.t));
  const renderList = () => { renderListInner(); hooks.forEach(f => f()); };
  const renderListInner = () => {
    const shown = shownItems();
    const total = visibleAll().length;
    $("#count").textContent = shown.length === total ? `Menampilkan semua ${total} kejadian.` : `Menampilkan ${shown.length} dari ${total} kejadian.`;
    io.disconnect();
    if (!shown.length) {
      tl.classList.remove("live");
      tl.innerHTML = `<li class="none wzempty">${VO.svg("hmm", "wz", 72)}<span>Tidak ada kejadian yang cocok dengan filter ini. Coba kata kunci lain atau pilih "Semua".</span></li>`;
      state.active = null; renderPanel(null);
      return;
    }
    let html = "", lastC = null, prev = null;
    for (const it of shown) {
      const c = century(it.date.y);
      if (prev) {
        const g = Math.abs(yearsBetween(state.asc ? prev.date : it.date, state.asc ? it.date : prev.date));
        if (g >= 40) html += `<li class="gap">${g.toLocaleString("id-ID")} tahun ${state.asc ? "kemudian" : "sebelumnya"}</li>`;
      }
      if (c !== lastC) { html += `<li class="era"><h3>${esc(c)}</h3></li>`; lastC = c; }
      html += itemHtml(it);
      prev = it;
    }
    tl.innerHTML = html;
    tl.classList.add("live");
    const keep = shown.find(i => i.id === state.active) ? state.active : shown[0].id;
    state.active = null;
    setActive(keep);
    for (const el of tl.querySelectorAll(".item")) io.observe(el);
  };
  wide.addEventListener("change", () => { const a = state.active; state.active = null; setActive(a); });

  // ---- family trees
  const byName = Object.fromEntries(people.map(p => [p.name, p]));
  const famNode = n => {
    const p = n.ref ? byName[n.ref] : null;
    const it = p ? bornItem(p) : { photo: n.name ? photoOf(n.name) : null, face: n.name || "?", title: n.name, kind: "born" };
    const name = p ? p.name : n.name;
    const years = p ? `${yr(p.b.y)}–${p.x ? yr(p.x.y) : "kini"}` : n.years || "";
    const info = n.info || (p && p.aka) || "";
    const inner = `${avatar(it, "fam", p ? "in" : n.name ? "btn" : "")}<span class="fn">${esc(name)}</span>${years ? `<span class="fy">${esc(years)}</span>` : ""}${info ? `<span class="fi">${esc(info)}</span>` : ""}`;
    return p ? `<button class="person linked" type="button" data-profile="${p.id}" title="Profil ${esc(name)}">${inner}</button>` : `<div class="person">${inner}</div>`;
  };
  const famTree = n => `<li><div class="couple">${famNode(n)}${n.spouse ? `<span class="amp" aria-label="menikah dengan">&amp;</span>${famNode(n.spouse)}` : ""}</div>${
    n.children && n.children.length ? `<ul>${n.children.map(famTree).join("")}</ul>` : ""}</li>`;
  const bizHtml = b => `<div class="biz"><h4>${esc(b.group || "Bisnis keluarga")}</h4><ul>${(b.companies || []).map(c => `<li${c.past ? ' class="past"' : ""}>
      <p class="bpt"><b>${esc(c.pt)}</b>${c.code ? `<span class="bcode">${esc(c.code)}</span>` : ""}${c.past ? `<span class="bpast">dulu</span>` : ""}</p>
      ${c.info ? `<p class="binfo">${esc(c.info)}</p>` : ""}
      ${c.products && c.products.length ? `<p class="bprod">${c.products.map(x => `<span>${esc(x)}</span>`).join("")}</p>` : ""}</li>`).join("")}</ul></div>`;
  const inTree = (n, name) => !!n && (n.ref === name || inTree(n.spouse, name) || (n.children || []).some(c => inTree(c, name)));
  const bizOf = p => (D.families || []).filter(f => f.biz && inTree(f.tree, p.name));
  // peran dinasti dalam sejarah: era, basis, dari mana hartanya, akhir ceritanya, pelajarannya
  const roleHtml = r => `<div class="frole">
      <p class="frmeta"><span>${IC("calendar-days")}${esc(r.era)}</span><span>${IC("map-pin")}${esc(r.base)}</span><span>${IC("briefcase")}${esc(r.sector)}</span></p>
      <p class="frsum">${esc(r.summary)}</p>
      <div class="frcols">
        <div><h4>Cara membangun kekayaan</h4><ul>${r.how.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div><h4>Akhir ceritanya</h4><p>${esc(r.end)}</p></div>
      </div>
      <p class="frlesson"><b>${IC("lightbulb")}Pelajaran</b>${esc(r.lesson)}</p>
    </div>`;
  const famSlug = f => "fam-" + f.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const eraY = f => f.role ? parseInt(f.role.era, 10) || 9999 : 9999;
  const FG = [["dunia", "Business Dynasties"], ["indonesia", "Indonesian Families"]];
  const famsOf = g => (D.families || []).filter(f => (f.group || "indonesia") === g).sort((a, b) => g === "dunia" ? eraY(a) - eraY(b) : 0);
  let famG = "dunia";
  const renderFams = () => {
    const list = famsOf(famG);
    $("#famtabs").innerHTML = FG.map(([k, l]) => `<button type="button" class="chip" data-famg="${k}" aria-pressed="${k === famG}">${esc(l)} <span class="fcount">${famsOf(k).length}</span></button>`).join("");
    $("#famjump").innerHTML = list.map(f => `<a href="#silsilah" data-famjump="${famSlug(f)}">${esc(f.name.replace(/ Family.*$/, ""))}</a>`).join("");
    $("#families").innerHTML = list.map(f => `<article class="fam" id="${famSlug(f)}">
      <h3>${esc(f.name)}</h3>
      ${f.role ? roleHtml(f.role) : ""}
      <div class="tree"><ul>${famTree(f.tree)}</ul></div><p class="treehint">Geser ke kiri dan kanan untuk melihat seluruh silsilah.</p>
      ${f.biz ? bizHtml(f.biz) : ""}
    </article>`).join("");
    requestAnimationFrame(centerTrees);
  };
  // pohon lebar: mulai dari tengah supaya akar keluarga langsung terlihat
  const centerTrees = () => document.querySelectorAll("#families .tree").forEach(t => { const w = t.scrollWidth > t.clientWidth + 2; t.classList.toggle("wide", w); if (w) t.scrollLeft = (t.scrollWidth - t.clientWidth) / 2; });
  renderFams();
  $("#famtabs").addEventListener("click", e => { const b = e.target.closest("[data-famg]"); if (!b || b.dataset.famg === famG) return; famG = b.dataset.famg; renderFams(); });
  $("#famjump").addEventListener("click", e => { const a = e.target.closest("[data-famjump]"); if (!a) return; e.preventDefault(); document.getElementById(a.dataset.famjump)?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" }); });
  new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { centerTrees(); o.disconnect(); } }).observe($("#families"));

  // ---- guru dan murid
  const MENT = (D.mentors || []).map(([from, to, kind, how]) => ({ from, to, kind, how }));
  const KIND_UP = { guru: "Guru", bos: "Atasan dan mentor", pengaruh: "Panutan, lewat buku atau teladan", mitra: "Mitra" };
  const KIND_DOWN = { guru: "Murid", bos: "Anak didik", pengaruh: "Terinspirasi olehnya", mitra: "Mitra" };
  const mface = name => {
    const p = byName[name];
    const it = p ? bornItem(p) : { photo: photoOf(name), face: name, title: name, kind: "born" };
    return { p, it, link: !!p && (state.personal || !p.personal) };
  };
  const mentorRow = (name, label, how, kind) => {
    const { p, it, link } = mface(name);
    const years = p ? `${yr(p.b.y)}–${p.x ? yr(p.x.y) : "kini"}` : "";
    const head = `${avatar(it, "chip", link ? "in" : "btn")}<span class="mrn"><b>${esc(name)}</b><em><span class="lkind k-${esc(kind)}">${esc(label)}</span>${years ? ` ${esc(years)}` : ""}</em></span>`;
    return `<li class="mrow">${p && (state.personal || !p.personal) ? `<button type="button" class="mwho" data-profile="${p.id}">${head}</button>` : `<span class="mwho off">${head}</span>`}${how ? `<p>${esc(how)}</p>` : ""}</li>`;
  };
  const mentorsOf = p => {
    const up = MENT.filter(m => m.to === p.name && m.kind !== "mitra");
    const mates = MENT.filter(m => m.kind === "mitra" && (m.to === p.name || m.from === p.name));
    const down = MENT.filter(m => m.from === p.name && m.kind !== "mitra");
    return { up, mates, down, n: up.length + mates.length + down.length };
  };
  const mentorSection = p => {
    const { up, mates, down, n } = mentorsOf(p);
    if (!n) return "";
    const grp = (t, rows) => rows.length ? `<p class="plabel">${t}</p><ul class="mlist">${rows.join("")}</ul>` : "";
    return `<section><h3>Mentors &amp; Protégés</h3>
      ${grp("Belajar dari", up.map(m => mentorRow(m.from, KIND_UP[m.kind], m.how, m.kind)))}
      ${grp("Mitra", mates.map(m => mentorRow(m.from === p.name ? m.to : m.from, "Mitra", m.how, "mitra")))}
      ${grp("Murid dan penerus", down.map(m => mentorRow(m.to, KIND_DOWN[m.kind], m.how, m.kind)))}
    </section>`;
  };
  const lineEl = $("#lineages");
  if (lineEl) {
    const covered = new Set();
    const node = (name, depth, seen, via) => {
      const { p, it, link } = mface(name);
      const years = p ? `${yr(p.b.y)}–${p.x ? yr(p.x.y) : "kini"}` : "";
      const kids = MENT.filter(m => m.from === name && m.kind !== "mitra");
      const mates = MENT.filter(m => m.kind === "mitra" && (m.from === name || m.to === name));
      mates.forEach(m => covered.add(m));
      const rep = seen.has(name); seen.add(name);
      const nm = `${avatar(it, "lin", link ? "in" : "btn")}<span class="lnm"><b>${esc(name)}</b>${years ? `<em>${esc(years)}</em>` : ""}</span>`;
      const who = p && (state.personal || !p.personal) ? `<button type="button" class="lwho" data-profile="${p.id}">${nm}</button>` : `<span class="lwho off">${nm}</span>`;
      const mateHtml = mates.length ? `<p class="lmate">Mitra: ${mates.map(m => { const o = m.from === name ? m.to : m.from, q = byName[o]; return q ? `<button type="button" class="glink" data-profile="${q.id}">${esc(o)}</button>` : esc(o); }).join(", ")}</p>` : "";
      const kidsHtml = !rep && kids.length ? `<ul class="lkids">${kids.map(m => { covered.add(m); return node(m.to, depth + 1, seen, m); }).join("")}</ul>` : "";
      return `<li class="lnode">${via ? `<span class="lkind k-${esc(via.kind)}">${esc(KIND_DOWN[via.kind])}</span>` : ""}${who}${via && via.how ? `<p class="lhow">${esc(via.how)}</p>` : ""}${rep ? `<p class="lhow">Lihat di atas.</p>` : mateHtml}${kidsHtml}</li>`;
    };
    const cards = (D.lineages || []).map(l => `<article class="lcard">
        <h3>${esc(l.title)}</h3>${l.desc ? `<p class="ldesc">${esc(l.desc)}</p>` : ""}
        <ul class="ltree">${node(l.root, 0, new Set(), null)}</ul>
      </article>`).join("");
    const rest = MENT.filter(m => !covered.has(m));
    lineEl.innerHTML = cards + (rest.length ? `<article class="lcard lrest"><h3>Other Connections</h3><p class="ldesc">Guru, atasan, dan mitra yang membentuk tokoh-tokoh lain di Timeline.</p>
      <ul class="mlist">${rest.map(m => {
        const a = byName[m.from], b = byName[m.to];
        const nm = (n, q) => q ? `<button type="button" class="glink strong" data-profile="${q.id}">${esc(n)}</button>` : `<b>${esc(n)}</b>`;
        return `<li class="mpair"><p class="mpn">${nm(m.from, a)} <span class="marr" aria-label="${m.kind === "mitra" ? LL("bermitra dengan", "partnered with") : LL("membimbing", "mentored")}">${m.kind === "mitra" ? "&amp;" : "→"}</span> ${nm(m.to, b)} <span class="lkind k-${esc(m.kind)}">${esc(m.kind === "mitra" ? "Mitra" : KIND_UP[m.kind])}</span></p><p>${esc(m.how)}</p></li>`;
      }).join("")}</ul></article>` : "");
  }

  // ---- today in history and computed trivia
  const DAY = 864e5;
  const todayMid = new Date(TODAY.y, TODAY.m - 1, TODAY.d);
  const daysUntil = p => {
    let d = new Date(TODAY.y, p.m - 1, p.d);
    if (d < todayMid) d = new Date(TODAY.y + 1, p.m - 1, p.d);
    return Math.round((d - todayMid) / DAY);
  };
  const dayLine = it => {
    const n = daysUntil(it.date);
    const passed = new Date(TODAY.y, it.date.m - 1, it.date.d) < todayMid;
    const years = yearsBetween(it.date, { y: TODAY.y + (passed ? 1 : 0) });
    if (window.TL_LANG === "en") {
      const w = n === 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`;
      return `${window.TL_MON[it.date.m - 1]} ${it.date.d} (${w}): ${it.kind === "born" && !it.person.x ? `turns ${years}` : years === 1 ? "1 year ago" : `${years.toLocaleString("en-US")} years ago`}`;
    }
    const when = n === 0 ? "hari ini" : n === 1 ? "besok" : `${n} hari lagi`;
    const what = it.kind === "born" && !it.person.x ? `genap berusia ${years} tahun` : `genap ${years.toLocaleString("id-ID")} tahun`;
    return `${it.date.d} ${BULAN[it.date.m - 1]} (${when}): ${what}`;
  };
  const dayRow = it => `<button class="drow" type="button" data-jump="${it.id}">
      ${avatar(it, "day", "in")}
      <span class="dt"><span class="dw">${esc(dayLine(it))}</span><span class="dn">${esc(it.title)}</span></span>
    </button>`;

  const seedOf = str => { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  let shuffleN = 0;
  const trivia = () => {
    const ps = people.filter(p => state.personal || !p.personal);
    const out = [];
    for (const a of ps) for (const b of ps) {
      if (a === b) continue;
      const ab = dec(a.b), bb = dec(b.b);
      if (ab < bb && a.b.y === b.b.y && a.b.m && b.b.m) out.push({ who: [a, b], text: `${a.name} dan ${b.name} lahir di tahun yang sama, ${yr(a.b.y)}.` });
      if (ab < bb && (!a.x || dec(a.x) > bb)) {
        const n = age(a.b, b.b);
        if (n >= 35) out.push({ who: [a, b], text: `Saat ${b.name} lahir (${yr(b.b.y)}), ${a.name} sudah berusia ${n} tahun.` });
      }
      if (a.x && dec(a.x) < bb) {
        const g = yearsBetween(a.x, b.b);
        if (g <= 25) out.push({ who: [a, b], text: `${a.name} wafat hanya ${g} tahun sebelum ${b.name} lahir.` });
      }
      if (ab < bb && a.x && b.x && a.x.y === b.x.y) out.push({ who: [a, b], text: `${a.name} dan ${b.name} wafat di tahun yang sama, ${yr(a.x.y)}.` });
    }
    for (const e of items.filter(i => i.kind === "event" && (state.personal || !i.personal) && !i.end)) {
      for (const p of ps) {
        if (dec(p.b) >= e.t || (p.x && dec(p.x) < e.t)) continue;
        const n = age(p.b, e.date);
        if (n >= 4 && n <= 95 && !e.title.includes(p.name)) out.push({ who: [p], ev: e, text: `Saat ${e.title} (${yr(e.date.y)}), ${p.name} berusia ${n} tahun.` });
      }
    }
    // shuffle with a seed that changes each day and with the button
    let s = seedOf(`${TODAY.y}-${TODAY.m}-${TODAY.d}#${shuffleN}`);
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    const pick = [], used = new Set();
    for (const t of out) {
      const k = t.who.map(p => p.id).join();
      if (t.who.some(p => used.has(p.id))) continue;
      pick.push(t); t.who.forEach(p => used.add(p.id));
      if (pick.length === 3) break;
    }
    return { pick, total: out.length };
  };

  const renderDaily = () => {
    const dated = items.filter(it => it.date.m && it.date.d && !it.approx && (state.personal || !it.personal));
    const now = dated.filter(it => daysUntil(it.date) === 0);
    const next = dated.filter(it => daysUntil(it.date) > 0).sort((a, b) => daysUntil(a.date) - daysUntil(b.date)).slice(0, now.length ? 2 : 3);
    $("#dday").textContent = `${TODAY.d} ${BULAN[TODAY.m - 1]} ${TODAY.y}`;
    $("#today").innerHTML =
      (now.length ? now.map(dayRow).join("") : `<p class="dnone">Belum ada kejadian tercatat di tanggal ini.</p>`) +
      (next.length ? `<p class="dsub">Segera</p>${next.map(dayRow).join("")}` : "");
    const tv = $("#trivia"); if (!tv) return;
    const { pick, total } = trivia();
    tv.innerHTML = pick.map(t => `<button class="tcard" type="button" data-jump="${t.ev ? t.ev.id : bornItem(t.who[0]).id}">
        <span class="tfaces">${t.who.map(p => avatar(bornItem(p), "tri")).join("")}${t.ev ? avatar(t.ev, "tri") : ""}</span>
        <span class="ttext">${esc(t.text)}</span>
      </button>`).join("") || `<p class="dnone">Tambah lebih banyak tokoh untuk melihat fakta sezaman.</p>`;
    $("#tcount").textContent = total ? `${total} fakta sezaman dihitung dari data` : "";
  };
  $("#shuffle")?.addEventListener("click", () => { shuffleN++; renderDaily(); });
  for (const id of ["#today", "#trivia"]) $(id)?.addEventListener("click", ev => {
    const b = ev.target.closest("[data-jump]"); if (b) jumpTo(b.dataset.jump);
  });

  // ---- person profile (opens as a sheet, address #tokoh-name)
  const slug = v => String(v).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  {
    const seenKey = new Set();
    for (const it of items) {
      let k = slug(it.title) || it.id;
      if (seenKey.has(k)) k += "-" + slug(yr(it.date.y));
      while (seenKey.has(k)) k += "-x";
      seenKey.add(k); it.key = k;
    }
  }
  const byKey = new Map(items.map(it => [it.key, it]));
  // judul yang pernah diganti: link lama tetap jalan, bintang dan catatan lama dipindah ke kunci baru
  {
    const byTitle = new Map(items.map(it => [it.title, it]));
    let moved = false;
    for (const [o, n] of Object.entries(D.renamed || {})) {
      const it = byTitle.get(n), k = slug(o); if (!it || !k || byKey.has(k)) continue;
      byKey.set(k, it);
      if (saved.stars.delete(k)) { saved.stars.add(it.key); moved = true; }
      if (saved.notes[k] != null) { if (saved.notes[it.key] == null) saved.notes[it.key] = saved.notes[k]; delete saved.notes[k]; moved = true; }
    }
    if (moved) { saveStars(); saveNotes(); }
  }
  const evUrl = it => location.href.split("#")[0] + "#kejadian-" + it.key;

  // toast kecil di bawah layar
  const toast = (() => {
    const el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); el.hidden = true;
    document.body.appendChild(el); let tm;
    return t => { el.textContent = t; el.hidden = false; el.classList.remove("go"); void el.offsetWidth; el.classList.add("go"); clearTimeout(tm); tm = setTimeout(() => (el.hidden = true), 2400); };
  })();
  const copyText = (t, ok) => {
    const fall = () => { const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); let r = false; try { r = document.execCommand("copy"); } catch {} ta.remove(); toast(r ? ok : t); };
    try { navigator.clipboard.writeText(t).then(() => { sfx("copy"); toast(ok); }, fall); } catch { fall(); }
  };
  const shareItem = it => {
    const url = evUrl(it), title = it.title + " · Wizi";
    if (navigator.share && matchMedia("(pointer: coarse)").matches) navigator.share({ title, text: it.simple || it.title, url }).catch(() => {});
    else copyText(url, "Link kejadian disalin");
  };
  const syncActs = it => {
    for (const box of document.querySelectorAll(`.iacts[data-key="${CSS.escape(it.key)}"]`)) {
      const on = saved.stars.has(it.key), n = noteOf(it);
      const sb = box.querySelector("[data-star]");
      sb.setAttribute("aria-pressed", String(on)); sb.innerHTML = `${IC("star", on ? "fill" : "")}<span>${on ? "Tersimpan" : "Simpan"}</span>`;
      box.querySelector("[data-note] span").textContent = n ? "Ubah catatan" : "Catatan";
      const mn = box.nextElementSibling;
      if (mn && mn.classList.contains("mynote")) { mn.hidden = !n; mn.querySelector(".mntext").textContent = n; }
    }
    renderSaved();
  };
  const toggleStar = it => {
    if (saved.stars.has(it.key)) saved.stars.delete(it.key); else saved.stars.add(it.key);
    saveStars(); syncActs(it); sfx(saved.stars.has(it.key) ? "save" : "unsave");
    toast(saved.stars.has(it.key) ? "Disimpan ke Saved" : "Dihapus dari Saved");
  };
  const editNote = (it, btn) => {
    const box = btn.closest(".iacts"), mn = box.nextElementSibling;
    const open = box.parentElement.querySelector(".noteed");
    if (open) { open.remove(); btn.setAttribute("aria-expanded", "false"); if (open.dataset.key === it.key) return; }
    const ed = document.createElement("div"); ed.className = "noteed"; ed.dataset.key = it.key;
    ed.innerHTML = `<label class="sr" for="ned-${it.id}">Catatan untuk ${esc(it.title)}</label>
      <textarea id="ned-${it.id}" rows="3" maxlength="2000" placeholder="Tulis apa yang kamu pelajari, pertanyaan, atau hubungannya dengan hidupmu.">${esc(noteOf(it))}</textarea>
      <div class="nedact"><button type="button" class="pill sm dark" data-nsave>Simpan catatan</button><button type="button" class="pill sm outline" data-ncancel>Batal</button>${noteOf(it) ? `<button type="button" class="pill sm outline" data-ndel>${IC("trash-2")}Hapus</button>` : ""}</div>`;
    (mn || box).after(ed);
    btn.setAttribute("aria-expanded", "true");
    const ta = ed.querySelector("textarea"); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
    const close = () => { ed.remove(); btn.setAttribute("aria-expanded", "false"); btn.focus(); };
    ed.addEventListener("click", ev => {
      ev.stopPropagation();
      if (ev.target.closest("[data-nsave]")) {
        const v = ta.value.trim();
        if (v) saved.notes[it.key] = v; else delete saved.notes[it.key];
        saveNotes(); close(); syncActs(it); sfx(v ? "save" : "unsave"); toast(v ? "Catatan disimpan" : "Catatan dihapus");
      } else if (ev.target.closest("[data-ndel]")) { delete saved.notes[it.key]; saveNotes(); close(); syncActs(it); sfx("unsave"); toast("Catatan dihapus"); }
      else if (ev.target.closest("[data-ncancel]")) close();
    });
    ta.addEventListener("keydown", ev => {
      if (ev.key === "Escape") { ev.stopPropagation(); close(); }
      if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey)) ed.querySelector("[data-nsave]").click();
    });
  };
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-star],[data-note],[data-share]"); if (!b) return;
    ev.stopPropagation();
    const it = items.find(i => i.id === (b.dataset.star || b.dataset.note || b.dataset.share)); if (!it) return;
    if (b.dataset.star) toggleStar(it); else if (b.dataset.note) editNote(it, b); else shareItem(it);
  }, true);

  // ---- foto buatan sendiri: pilih foto di perangkat (langsung tampil), lalu unggah ke images/own supaya permanen
  const photoKey = it => (it.person ? it.person.name : it.title);
  const REPO_UP = "https://github.com/KeeganRyo/timeline/upload/claude/elegant-johnson-taf482/images/own";
  const savePhotos = () => {
    try { localStorage.setItem("tl.photos", JSON.stringify(MYPH)); return true; }
    catch { toast("Memori browser penuh. Hapus beberapa foto lokal dulu."); return false; }
  };
  const refreshPhoto = key => {
    for (const it of items) if (photoKey(it) === key) it.photo = photoOf(key, it.person ? it.person.photo : it.ownPhoto);
    renderList(); renderSaved(); renderMyPhotos();
    const fresh = phItem(key);
    for (const el of document.querySelectorAll("[data-phk]")) {
      if (el.dataset.phk !== key) continue;
      const z = el.dataset.phz;
      el.outerHTML = avatar(fresh, /^\d+$/.test(z) ? +z : z, el.dataset.phm);
    }
    const pic = sheet.hidden ? null : sheet.querySelector(".ppic");
    const pn = sheet.querySelector("#pf-name");
    if (pic && pn && pn.textContent === key) { const ph = items.find(it => it.person && it.person.name === key)?.photo; pic.innerHTML = ph ? `<img src="${esc(ph.src)}" alt="${esc(key)}"${bingkai(ph, .8)}>` : `<span>${esc(initials(key))}</span>`; }
  };
  // kecilkan foto: sisi terpanjang 480px, JPEG. Cukup tajam untuk avatar dan kartu, tetap ringan di localStorage
  const shrink = file => new Promise((ok, no) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, 480 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error("bukan gambar")); };
    img.src = url;
  });
  const dlData = (href, name) => { const a = document.createElement("a"); a.href = href; a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
  const copyTxt = (t, msg) => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast(msg), () => toast(t));
  let phDlg = null;
  const closePhoto = () => {
    if (!phDlg) return; let back = phDlg._from;
    // wajah yang tadi diketuk bisa sudah diganti (fotonya baru dipasang): kembalikan fokus ke penggantinya kalau bisa
    if (back && !back.isConnected && back.dataset && back.dataset.phk) back = [...document.querySelectorAll("[data-phk]")].find(e => e.dataset.phk === back.dataset.phk && e.matches("button,[tabindex]")) || null; phDlg.remove(); phDlg = null; if (sheet.hidden && reel.hidden) document.body.classList.remove("lock"); back && back.focus && back.focus(); };
  const openPhoto = (it, from) => {
    closePhoto();
    const key = photoKey(it), file = fileSlug(key) + ".jpg", ph = photoOf(key, it.person ? it.person.photo : it.ownPhoto);
    const src = !ph ? "Belum ada foto. Inisial dipakai sebagai gantinya."
      : ph.mine ? "Foto dari perangkat ini. Belum terlihat di perangkat lain."
      : ph.repo ? "Foto dari folder images/own di repo."
      : `Wikimedia Commons${ph.artist ? `: ${ph.artist}` : ""}${ph.license ? `, ${ph.license}` : ""}.`;
    phDlg = document.createElement("div");
    phDlg.className = "phdlg"; phDlg._from = from;
    phDlg.innerHTML = `<div class="phin" role="dialog" aria-modal="true" aria-labelledby="ph-h">
      <button type="button" class="pclose" data-phx aria-label="Tutup">${IC("x")}Tutup</button>
      <h3 id="ph-h">${IC("camera")}Foto</h3>
      <p class="phkey">${esc(key)}</p>
      <div class="phrow">
        <div class="phprev">${ph ? `<img src="${esc(ph.src)}" alt=""${bingkai(ph, .8)}>` : `<span>${esc(initials(it.face))}</span>`}</div>
        <div class="phside">
          <p class="phsrc">${esc(src)}</p>
          <div class="phbtns">
            <label class="pill sm dark">${IC("image-plus")}${ph && ph.mine ? "Ganti foto" : "Pilih foto"}<input type="file" accept="image/*" class="sr" data-phfile></label>
            ${ph && ph.mine ? `<button type="button" class="pill sm outline" data-phdel>${IC("trash-2")}Hapus</button>` : ""}
          </div>
          <p class="hint">Foto dikecilkan otomatis (maks. 480px) dan disimpan di browser ini, ikut masuk file cadangan.</p>
        </div>
      </div>
      <div class="phrepo">
        <p class="plabel">${IC("folder-up")}Supaya tampil di semua perangkat</p>
        <ol class="phsteps">
          <li>${ph && ph.mine ? `<button type="button" class="linkb" data-phdl>Unduh file siap unggah</button>` : "Pilih foto di atas, lalu unduh file siap unggah"} (sudah bernama benar).</li>
          <li>Unggah ke folder <code>images/own</code> di GitHub dengan nama <code class="phname">${esc(file)}</code> <button type="button" class="linkb" data-phcopy>Salin nama</button></li>
          <li>Selesai. Situs memasang fotonya otomatis dalam beberapa menit, tanpa ubah kode.</li>
        </ol>
        <a class="pill sm outline" href="${REPO_UP}" target="_blank" rel="noopener noreferrer">${IC("external-link")}Buka halaman unggah GitHub</a>
      </div>
    </div>`;
    document.body.appendChild(phDlg); document.body.classList.add("lock");
    phDlg.querySelector("[data-phx]").focus();
    phDlg.addEventListener("keydown", ev => { if (ev.key === "Escape") { ev.stopPropagation(); closePhoto(); } }, true);
    phDlg.addEventListener("click", ev => {
      if (ev.target === phDlg || ev.target.closest("[data-phx]")) return closePhoto();
      if (ev.target.closest("[data-phdel]")) { delete MYPH[key]; savePhotos(); refreshPhoto(key); sfx("unsave"); toast("Foto lokal dihapus"); return openPhoto(it, from); }
      if (ev.target.closest("[data-phdl]") && MYPH[key]) return dlData(MYPH[key], file);
      if (ev.target.closest("[data-phcopy]")) return copyTxt(file, `Nama file disalin: ${file}`);
    });
    phDlg.querySelector("[data-phfile]").addEventListener("change", async ev => {
      const f = ev.target.files && ev.target.files[0]; if (!f) return;
      try {
        const data = await shrink(f), prev = MYPH[key];
        MYPH[key] = data;
        if (!savePhotos()) { if (prev) MYPH[key] = prev; else delete MYPH[key]; return; }
        refreshPhoto(key); sfx("save"); toast("Foto dipasang di perangkat ini"); openPhoto(it, from);
      } catch { toast("File itu tidak bisa dibaca sebagai gambar"); }
    });
  };
  // wajah apa pun (tokoh, kejadian, atau nama tanpa profil) bisa dicarikan foto
  const phItem = key => {
    const p = people.find(q => q.name === key); if (p) return bornItem(p);
    return items.find(i => i.title === key) || { title: key, face: key, photo: photoOf(key), kind: "born" };
  };
  document.addEventListener("click", ev => {
    const f = ev.target.closest("[data-phk].nop"); if (!f) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); sfx("tap");
    openPhoto(phItem(f.dataset.phk), f.closest("button") || f);
  }, true);
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-photo]"); if (!b) return;
    ev.stopPropagation();
    const it = items.find(i => i.id === b.dataset.photo); if (it) openPhoto(it, b);
  }, true);
  // daftar foto lokal + daftar yang belum punya foto (CSV), di bagian Saved
  const myPh = $("#myph");
  // nama yang muncul di Mentors dan Family Trees tapi belum punya profil tokoh
  const extraNames = () => {
    const out = new Set(), has = new Set(people.map(p => p.name));
    for (const m of D.mentors || []) for (const n of [m[0], m[1]]) if (!has.has(n)) out.add(n);
    const walk = n => { if (!n) return; if (!n.ref && n.name) out.add(n.name); walk(n.spouse); (n.children || []).forEach(walk); };
    for (const f of D.families || []) walk(f.tree);
    return [...out].sort();
  };
  function renderMyPhotos() {
    if (!myPh) return;
    const keys = Object.keys(MYPH).sort();
    myPh.innerHTML = `<p>${keys.length ? `<b>${keys.length} ${LL("foto", keys.length === 1 ? "photo" : "photos")}</b> ${LL("tersimpan di perangkat ini.", "saved on this device.")}` : LL("Belum ada foto buatanmu.", "You haven't added any photos yet.")}</p>
      ${keys.length ? `<ul class="myphl">${keys.map(k => `<li><span class="av chip has"><img src="${esc(MYPH[k])}" alt=""></span><span class="myphn"><b>${esc(k)}</b><code>${esc(fileSlug(k))}.jpg</code></span><button type="button" class="iact" data-myphdl="${esc(k)}" aria-label="Unduh ${esc(k)}">${IC("download")}</button></li>`).join("")}</ul>` : ""}
      <div class="svbtns"><button type="button" class="pill sm outline" data-myphcsv>${IC("download")}${LL("Daftar tanpa foto (CSV)", "List without photos (CSV)")}</button></div>`;
  }
  myPh && myPh.addEventListener("click", ev => {
    const d = ev.target.closest("[data-myphdl]");
    if (d && MYPH[d.dataset.myphdl]) return dlData(MYPH[d.dataset.myphdl], fileSlug(d.dataset.myphdl) + ".jpg");
    if (ev.target.closest("[data-myphcsv]")) {
      const seen = new Set(), rows = [["nama", "jenis", "nama_file"]];
      for (const it of [...items].sort((a, b) => a.t - b.t)) {
        const k = photoKey(it); if (it.personal || it.photo || seen.has(k)) continue; seen.add(k);
        rows.push([k, it.person ? "tokoh" : "kejadian", fileSlug(k) + ".jpg"]);
      }
      for (const n of extraNames()) if (!photoOf(n) && !seen.has(n)) { seen.add(n); rows.push([n, "nama tanpa profil", fileSlug(n) + ".jpg"]); }
      const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
      const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" }));
      dlData(url, "foto-belum-ada.csv"); setTimeout(() => URL.revokeObjectURL(url), 2000);
    }
  });

  // ---- bagian Simpananku + cadangan
  const svList = $("#svlist");
  function renderSaved() {
    if (!svList) return;
    const list = items.filter(it => (saved.stars.has(it.key) || saved.notes[it.key]) && (state.personal || !it.personal)).sort((a, b) => a.t - b.t);
    const nS = items.filter(it => saved.stars.has(it.key)).length, nN = Object.keys(saved.notes).length;
    $("#svcount").textContent = `${nS} disimpan · ${nN} catatan`;
    svList.innerHTML = list.length ? `<ul class="svl">${list.map(it => `<li>
        <button type="button" class="svgo" data-goto="${it.id}">${avatar(it, "chip", "in")}<span><em>${esc(fmtWhen(it))}</em><b>${esc(it.title)}</b></span></button>
        ${saved.notes[it.key] ? `<p class="svnote">${esc(saved.notes[it.key])}</p>` : ""}
        <div class="svact">
          <button type="button" class="iact" data-star="${it.id}" aria-pressed="${saved.stars.has(it.key)}">${IC("star", saved.stars.has(it.key) ? "fill" : "")}<span>${saved.stars.has(it.key) ? "Tersimpan" : "Simpan"}</span></button>
          <button type="button" class="iact" data-share="${it.id}">${IC("share-2")}<span>Bagikan</span></button>
        </div>
      </li>`).join("")}</ul>`
      : `<div class="svempty">${VO.svg("wink", "wz", 80)}<p><b>Belum ada yang disimpan.</b> Buka kejadian di Timeline, lalu ketuk <b>Simpan</b> atau <b>Catatan</b>. Semuanya muncul di sini.</p><a class="pill sm dark" href="#linimasa">Buka Timeline</a></div>`;
  }
  svList && svList.addEventListener("click", ev => { const g = ev.target.closest("[data-goto]"); if (g) jumpTo(g.dataset.goto); });
  $("#svexport")?.addEventListener("click", () => {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("tl.")) data[k] = localStorage.getItem(k); }
    const blob = new Blob([JSON.stringify({ app: "random-timeline", v: 1, at: new Date().toISOString(), data }, null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `timeline-cadangan-${TODAY.y}-${String(TODAY.m).padStart(2, "0")}-${String(TODAY.d).padStart(2, "0")}.json`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    sfx("save"); toast("Cadangan diunduh");
  });
  $("#svimport")?.addEventListener("change", ev => {
    const f = ev.target.files[0]; if (!f) return;
    if (f.size > 2e6) { toast("File terlalu besar untuk cadangan"); ev.target.value = ""; return; }
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const j = JSON.parse(rd.result);
        if (!isObj(j) || j.app !== "random-timeline" || !isObj(j.data)) throw 0;
        // hanya kunci yang dikenal aplikasi, dan nilainya harus JSON dengan bentuk yang benar
        const ok = {
          "tl.stars": Array.isArray, "tl.notes": isObj, "tl.learn": isObj, "tl.calc": isObj,
          "tl.best": v => typeof v === "number", "tl.personal": v => typeof v === "boolean", "tl.asc": v => typeof v === "boolean",
          "tl.era": v => typeof v === "string" && v.length < 40, "tl.ind": v => typeof v === "string" && v.length < 40,
          "tl.theme": v => v === "light" || v === "dark",
          "tl.lang": v => v === "en" || v === "id"
        };
        const keys = Object.keys(j.data).filter(k => {
          if (!Object.prototype.hasOwnProperty.call(ok, k) || typeof j.data[k] !== "string" || j.data[k].length > 500000) return false;
          try { return ok[k](JSON.parse(j.data[k])); } catch { return false; }
        });
        if (!keys.length) throw 0;
        if (!confirm(`Pulihkan ${keys.length} data dari cadangan ${String(j.at || "").slice(0, 10)}? Progres di perangkat ini akan ditimpa.`)) return;
        keys.forEach(k => localStorage.setItem(k, j.data[k]));
        sfx("done"); toast("Cadangan dipulihkan, memuat ulang…"); setTimeout(() => location.reload(), 700);
      } catch { sfx("bad"); toast("File ini bukan cadangan dari app ini"); }
      ev.target.value = "";
    };
    rd.readAsText(f);
  });
  const sheet = $("#profile");
  const famLinks = p => {
    const out = [];
    const walk = (n, parent, grand, sibs) => {
      const me = n.ref === p.name || (n.spouse && n.spouse.ref === p.name && "spouse");
      if (me) {
        const add = (m, rel) => m && m.ref !== p.name && out.push({ rel, m });
        if (me === "spouse") add(n, "Pasangan"); else add(n.spouse, "Pasangan");
        if (me !== "spouse") {
          if (parent) { add(parent, "Orang tua"); add(parent.spouse, "Orang tua"); }
          if (grand) add(grand, "Kakek");
          (sibs || []).filter(x => x !== n).forEach(x => add(x, "Saudara"));
        }
        (n.children || []).forEach(c => { add(c, "Anak"); if (me !== "spouse") (c.children || []).forEach(g => add(g, "Cucu")); });
      }
      (n.children || []).forEach(c => walk(c, n, parent, n.children));
    };
    (D.families || []).forEach(f => walk(f.tree, null, null, null));
    const seen = new Set();
    return out.filter(o => { const k = o.rel + (o.m.ref || o.m.name); if (seen.has(k)) return false; seen.add(k); return true; });
  };
  const chip = (p, extra) => `<button class="pchip" type="button" data-profile="${p.id}">${avatar(bornItem(p), "chip", "in")}<span><b>${esc(p.name)}</b>${extra ? `<em>${esc(extra)}</em>` : ""}</span></button>`;

  const openProfile = id => {
    const p = people.find(x => x.id === id);
    if (!p || (p.personal && !state.personal)) return closeProfile();
    const born = bornItem(p), died = items.find(it => it.person === p && it.kind === "died");
    const end = p.x || TODAY;
    const span = `${fmt(p.b)} – ${p.x ? fmt(p.x) : "sekarang"}`;
    const ageTxt = p.x ? `Hidup ${age(p.b, p.x)} tahun` : `Kini berusia ${p.b.m ? age(p.b, TODAY) : yearsBetween(p.b, TODAY)} tahun`;
    const fam = famLinks(p);
    const others = people.filter(o => o !== p && (state.personal || !o.personal)).map(o => {
      const a = Math.max(dec(p.b), dec(o.b)), b = Math.min(dec(end), dec(o.x || TODAY));
      return { o, n: Math.floor(b - a) };
    }).filter(x => x.n >= 1).sort((a, b) => b.n - a.n).slice(0, 8);
    const inv = (p.involved || []).filter(it => state.personal || !it.personal).sort((a, b) => a.t - b.t);
    const evs = items.filter(it => it.kind === "event" && !inv.includes(it) && !it.end && (state.personal || !it.personal) && it.t >= dec(p.b) && it.t <= dec(end));
    const ph = born.photo;
    sheet.innerHTML = `<div class="sheet-in" role="dialog" aria-modal="true" aria-labelledby="pf-name">
      <button class="pclose" type="button" aria-label="Tutup profil">${IC("x")}Tutup</button>
      <header class="phead">
        <div class="ppic"${lebarFoto(ph)}>${ph ? `<img ${sumber(ph, "(min-width:760px) 320px, 92vw")} alt="${esc(p.name)}" loading="lazy" decoding="async"${bingkai(ph, innerWidth <= 760 ? rasio(ph, 1, 1.5) : .8, 0)}>` : `<span>${esc(initials(p.name))}</span>`}</div>
        <div class="pinfo">
          <h2 id="pf-name">${esc(p.name)}</h2>
          ${p.aka ? `<p class="paka">${esc(p.aka)}</p>` : ""}
          <p class="pspan">${esc(span)}</p>
          <p class="page">${esc(ageTxt)}</p>
          <div class="tags"><span class="tag cat-${esc(p.field)}"><i></i>${esc(LABEL[p.field] || p.field)}</span><span class="tag">${esc(LABEL[p.region] || p.region)}</span></div>
          ${ph && ph.artist ? `<p class="pcred">${LL("Foto", "Photo")}: ${esc(ph.artist)}, ${esc(ph.license)}</p>` : ""}
          <div class="pact"><button class="btn" type="button" data-goto="${born.id}">${IC("list")}Lihat di Timeline</button><button class="btn" type="button" id="pcopy">${IC("link")}<span>Salin link</span></button><button class="btn" type="button" data-photo="${born.id}">${IC("camera")}<span>${ph ? "Ganti foto" : "Tambah foto"}</span></button></div>
        </div>
      </header>
      ${p.context ? `<section><h3>Context</h3><p class="pctx">${esc(p.context)}</p></section>` : ""}
      <section><h3>Life</h3>
        <div class="plife">
          <div><p class="plabel">Lahir, ${esc(fmtWhen(born))}</p>${born.note ? `<p class="pnote">${esc(born.note)}</p>` : ""}${factsHtml(born)}</div>
          ${died ? `<div><p class="plabel">Wafat, ${esc(fmt(died.date))}</p>${died.facts.length ? factsHtml(died) : `<p class="empty">Belum ada catatan.</p>`}</div>` : ""}
        </div>
      </section>
      ${fam.length ? `<section><h3>Family</h3><div class="pchips">${fam.map(f => {
        const q = f.m.ref ? byName[f.m.ref] : null;
        return q ? chip(q, f.rel) : `<span class="pchip off"><span class="av chip">${esc(initials(f.m.name))}</span><span><b>${esc(f.m.name)}</b><em>${esc(f.rel)}</em></span></span>`;
      }).join("")}</div></section>` : ""}
      ${mentorSection(p)}
      ${bizOf(p).length ? `<section><h3>Family Business</h3>${bizOf(p).map(f => bizHtml(f.biz)).join("")}</section>` : ""}
      ${inv.length ? `<section><h3>Directly Involved</h3><ul class="pevents">${inv.map(e => `<li><button type="button" data-goto="${e.id}"><span>${esc(fmtWhen(e))}</span><b>${esc(e.title)}</b><em>${e.t >= dec(p.b) ? `usia ${age(p.b, e.date)} tahun` : p.x && e.t > dec(p.x) ? `${yearsBetween(p.x, e.date)} tahun setelah wafat` : ""}</em></button></li>`).join("")}</ul></section>` : ""}
      ${evs.length ? `<section><h3>Other Events in Their Lifetime</h3><ul class="pevents">${evs.map(e => `<li><button type="button" data-goto="${e.id}"><span>${esc(fmt(e.date))}</span><b>${esc(e.title)}</b><em>usia ${age(p.b, e.date)} tahun</em></button></li>`).join("")}</ul></section>` : ""}
      ${others.length ? `<section><h3>Contemporaries</h3><div class="pchips">${others.map(x => chip(x.o, `hidup bersamaan ${x.n} tahun`)).join("")}</div></section>` : ""}
    </div>`;
    if (sheet.hidden) sfx("open");
    sheet.hidden = false;
    document.body.classList.add("lock");
    sheet.scrollTop = 0;
    const h = "#tokoh-" + slug(p.name);
    if (location.hash !== h) history.pushState(null, "", h);
    sheet.querySelector(".pclose").focus();
    $("#pcopy").addEventListener("click", ev => {
      const url = location.href.split("#")[0] + h;
      const lab = $("#pcopy span"); const done = t => { lab.textContent = t; setTimeout(() => (lab.textContent = "Salin link"), 1800); };
      try { navigator.clipboard.writeText(url).then(() => done("Tersalin"), () => done(url)); } catch { done(url); }
    });
  };
  const closeProfile = () => {
    if (sheet.hidden) return;
    sfx("close"); sheet.hidden = true; sheet.innerHTML = "";
    if (reel.hidden) document.body.classList.remove("lock");
    if (location.hash.startsWith("#tokoh-")) history.pushState(null, "", location.pathname + location.search + paneHash());
  };
  const fromHash = () => {
    let h = ""; try { h = decodeURIComponent(location.hash.replace(/^#/, "")); } catch { h = ""; }
    const pid = paneOf(h);
    if (paneTab.has(pid)) {
      if (!sheet.hidden) { sheet.hidden = true; sheet.innerHTML = ""; if (reel.hidden) document.body.classList.remove("lock"); }
      if (pid !== curPane) showPane(pid);
      if (SHEETOF[h]) openSheet(SHEETOF[h]);
      return;
    }
    if (!curTab) showPane("belajar", { scroll: false });
    if (h.startsWith("kejadian-")) {
      const it = byKey.get(h.slice(9));
      if (it) { if (it.personal && !state.personal) return; showPane("linimasa", { scroll: false }); setTimeout(() => { jumpTo(it.id, true); const el = document.getElementById(it.id); if (el) { el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 2200); } }, 60); }
      return;
    }
    if (!h.startsWith("tokoh-")) { if (!sheet.hidden) { sheet.hidden = true; sheet.innerHTML = ""; if (reel.hidden) document.body.classList.remove("lock"); } return; }
    const p = people.find(x => "tokoh-" + slug(x.name) === h);
    if (p && (!(p.personal || p.field === "pribadi") || state.personal)) openProfile(p.id);
  };
  window.addEventListener("hashchange", fromHash);
  window.addEventListener("popstate", fromHash);
  // panel awal ditentukan sedini mungkin, supaya panel lain sudah tersembunyi sebelum isinya dirender
  { let h = ""; try { h = decodeURIComponent(location.hash.replace(/^#/, "")); } catch {} const pid = paneOf(h); showPane(paneTab.has(pid) ? pid : "belajar", { scroll: false }); }
  sheet.addEventListener("click", ev => {
    if (ev.target === sheet || ev.target.closest(".pclose")) return closeProfile();
    const g = ev.target.closest("[data-goto]");
    if (g) { closeProfile(); jumpTo(g.dataset.goto); }
  });
  document.addEventListener("keydown", ev => { if (ev.key === "Escape") closeProfile(); });
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-profile]"); if (!b) return;
    ev.stopPropagation(); openProfile(b.dataset.profile);
  }, true);

  // ---- quiz
  const TLT = s => (window.TL_T ? window.TL_T(s) : s); // judul dan tanggal di dalam kalimat
  const quiz = { score: 0, streak: 0, best: Math.max(0, Math.floor(+store.get("best", 0)) || 0), q: null, done: false };
  // Versi Inggris: kejadian yang hanya dikenal orang Indonesia (mal, perusahaan lokal) tidak ditanyakan di kuis dan game; halaman History tetap lengkap
  const LUAR = /Indonesia|Indies|\bJava|rupiah|IMF|Sukarno|Soekarno|Soeharto/i;
  const umum = it => window.TL_LANG !== "en" || it.region !== "indonesia" || (it.field !== "bisnis" && LUAR.test(TLT(it.title)));
  const pool = () => items.filter(it => (state.personal || !it.personal) && umum(it));
  const rand = arr => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  const near = (v, n, spread, ok) => {
    const set = new Set([v]);
    let guard = 0;
    while (set.size < n && guard++ < 200) { const d = Math.round((Math.random() * 2 - 1) * spread); if (d && ok(v + d)) set.add(v + d); }
    return shuffle([...set]);
  };
  const makeQ = () => {
    const P = pool(), kind = rand(["order", "order", "year", "age"]);
    if (kind === "order") {
      for (let i = 0; i < 50; i++) {
        const a = rand(P), b = rand(P);
        if (a === b || a.person && a.person === b.person || Math.abs(a.t - b.t) < 1) continue;
        return { key: "h:" + [a.title, b.title].sort().join("|"), about: [a.title, b.title], text: LL("Mana yang terjadi lebih dulu?", "Which happened first?"), opts: [a, b].map(it => ({ it, label: TLT(it.title), ok: it.t === Math.min(a.t, b.t) })),
          explain: [a, b].sort((x, y) => x.t - y.t).map(it => `${TLT(it.title)}: ${TLT(fmtWhen(it))}`).join(". ") + "." };
      }
    }
    if (kind === "age") {
      const p = rand(people.filter(x => x.x && x.b.m && (state.personal || !x.personal) && (window.TL_LANG !== "en" || x.region !== "indonesia" || LUAR.test(x.name))));
      if (p) {
        const v = age(p.b, p.x);
        return { key: "a:" + p.name, about: [p.name], text: LL(`Di usia berapa ${p.name} wafat?`, `How old was ${TLT(p.name)} at death?`), face: bornItem(p), opts: near(v, 4, 12, x => x > 15).map(x => ({ label: LL(`${x} tahun`, `${x} years old`), ok: x === v })),
          explain: LL(`${p.name} lahir ${fmt(p.b)} dan wafat ${fmt(p.x)}, di usia ${v} tahun.`, `${TLT(p.name)}: born ${TLT(fmt(p.b))}, died ${TLT(fmt(p.x))}, at age ${v}.`) };
      }
    }
    const it = rand(P.filter(x => !x.approx && !x.end));
    const v = it.date.y;
    return { key: "y:" + it.title, about: [it.title], text: LL(`Tahun berapa: ${it.title}?`, `What year: ${TLT(it.title)}?`), face: it, opts: near(v, 4, Math.max(8, Math.min(60, Math.abs(v) / 25)), x => x !== 0).map(x => ({ label: yr(x), ok: x === v })),
      explain: `${TLT(it.title)}: ${TLT(fmtWhen(it))}.` };
  };
  // soal konsep: istilah kamus (arti disamarkan) dan soal pilihan dari pelajaran
  const GLq = ((window.EXPLAIN || {}).glossary || []).filter(g => g.plain && g.plain.length > 40);
  const CATq = new Map((window.GLOSS_CAT || []).flatMap(([c, ts]) => ts.map(t => [t, c])));
  const LSq = ((window.LEARN || {}).units || []).flatMap(u => u.lessons.flatMap(l => l.steps
    .filter(st => (st.t === "pick" || st.t === "blank") && Array.isArray(st.opts) && st.opts.length > 1 || st.t === "tf")
    .map(st => ({ ...st, unit: u.title, lesson: l.title, lid: l.id }))));
  // hanya soal dari pelajaran yang sudah diselesaikan: soal dari pelajaran yang belum dibuka menanyakan hal yang belum diajarkan
  const doneLSq = () => { const d = (store.get("learn", {}) || {}).done || {}; return LSq.filter(st => d[st.lid]); };
  const firstSent = t => (t.match(/^.+?[.!?](?=\s|$)/) || [t])[0].trim();
  const maskTerm = (txt, g) => [g.term, ...(g.alias || [])].filter(w => w.length > 2).sort((a, b) => b.length - a.length)
    .reduce((out, w) => out.replace(new RegExp("(?<![\\p{L}\\d])" + reEsc(w) + "(?![\\p{L}\\d])", "giu"), "___"), txt);
  // petunjuk dari kamus: kalimat pertama, ditambah kalimat berikutnya kalau setelah istilahnya ditutup isinya nyaris kosong ("___.")
  const clue = g => { const all = g.plain.match(/.+?[.!?](?=\s|$)\s*|.+$/g) || [g.plain]; let n = 1, t; do { t = maskTerm(all.slice(0, n).join("").trim(), g); } while (t.replace(/___/g, "").split(/\s+/).filter(w => /\p{L}{2}/u.test(w)).length < 4 && n++ < all.length); return t; };
  // Soal tidak boleh berulang: QN soal terakhir diingat (juga setelah app ditutup). Selain soal yang persis sama, topik yang
  // baru saja muncul juga dilewati, karena soal pelajaran dan arti di kamus bisa menanyakan hal yang sama (misalnya komunisme).
  const QN = 120, QTOPIC = 8;
  const qseen = (() => { const v = store.get("qseen", []); return Array.isArray(v) ? v.filter(k => typeof k === "string").slice(-QN) : []; })();
  const qtopics = [];
  const normQ = t => String(t).toLowerCase().normalize("NFKD").replace(/[^\p{L}\d ]+/gu, " ");
  const stem = t => { const n = normQ(t).trim(); return n.length > 7 ? n.slice(0, Math.max(6, n.length - 3)) : n; };
  const sawTopic = (terms, txt) => qtopics.some(q => terms.some(t => q.txt.includes(" " + stem(t))) || q.terms.some(t => (" " + txt).includes(" " + stem(t))));
  const remember = q => {
    const i = qseen.indexOf(q.key); if (i >= 0) qseen.splice(i, 1);
    qseen.push(q.key); if (qseen.length > QN) qseen.shift(); store.set("qseen", qseen);
    qtopics.push({ txt: " " + normQ([q.text, q.quote || "", ...q.opts.filter(o => o.ok).map(o => o.label), ...(q.about || [])].join(" ")), terms: q.about || [] });
    if (qtopics.length > QTOPIC) qtopics.shift();
  };
  const lsKey = st => "l:" + st.lid + ":" + st.q;
  const lsText = st => normQ(st.q + " " + (st.t === "tf" ? "" : st.opts[0]));
  const makeConcept = () => {
    const pool = doneLSq().filter(st => !qseen.includes(lsKey(st)) && !sawTopic([], lsText(st)));
    if (pool.length && (Math.random() < .55 || GLq.length < 4)) {
      const st = rand(pool), tail = LL(` (Pelajaran: ${st.lesson}.)`, ` (Lesson: ${st.lesson}.)`);
      if (st.t === "tf") return { key: lsKey(st), text: st.q, tag: st.unit, opts: [{ label: LL("Benar", "True"), ok: st.a === true }, { label: LL("Salah", "False"), ok: st.a === false }], explain: (st.why || "") + tail };
      return { key: lsKey(st), text: st.q, tag: st.unit, opts: shuffle(st.opts.map((o, i) => ({ label: o, ok: i === 0 }))), explain: (st.why || "") + tail };
    }
    const free = GLq.filter(x => !qseen.includes("g:" + x.term) && !sawTopic([x.term], normQ(x.term + " " + firstSent(x.plain))));
    const g = rand(free.length ? free : GLq), cat = CATq.get(g.term);
    let alt = GLq.filter(x => x !== g && CATq.get(x.term) === cat); if (alt.length < 3) alt = GLq.filter(x => x !== g);
    return { key: "g:" + g.term, about: [g.term], text: LL("Istilah apa yang dijelaskan di sini?", "Which term does this describe?"), quote: clue(g), tag: LL("Kamus", "Glossary") + (cat ? ` · ${cat}` : ""),
      opts: shuffle([g, ...shuffle(alt.slice()).slice(0, 3)].map(x => ({ label: x.term, ok: x === g }))), explain: `${g.term}: ${g.plain}` };
  };
  const QMODES = [["mix", LL("Campur", "Mixed")], ["history", LL("Sejarah", "History")], ["concept", LL("Konsep", "Concepts")]];
  quiz.mode = QMODES.some(m => m[0] === store.get("qmode", "mix")) ? store.get("qmode", "mix") : "mix";
  const makeOne = () => quiz.mode === "history" ? makeQ() : quiz.mode === "concept" ? makeConcept() : (Math.random() < .5 ? makeConcept() : makeQ());
  const makeAny = () => { let q; for (let i = 0; i < 60; i++) { q = makeOne(); if (!qseen.includes(q.key) && !(q.about || []).some(a => qtopics.some(t => (t.terms || []).includes(a)))) break; } return q; };
  const qmodeEl = $("#qmode");
  const paintMode = () => { if (qmodeEl) qmodeEl.innerHTML = QMODES.map(([k, l]) => `<button type="button" class="tab" data-qmode="${k}" aria-pressed="${k === quiz.mode}">${l}</button>`).join(""); };
  paintMode();
  if (qmodeEl) qmodeEl.addEventListener("click", ev => {
    const b = ev.target.closest("[data-qmode]"); if (!b) return;
    quiz.mode = b.dataset.qmode; store.set("qmode", quiz.mode); paintMode(); nextQ(); talkQ(320);
  });
  const renderQuiz = () => {
    const q = quiz.q;
    $("#qscore").innerHTML = [[LL("Skor", "Score"), quiz.score], [LL("Beruntun", "Streak"), quiz.streak], [LL("Terbaik", "Best"), quiz.best]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    // yang diucapkan Wizlet: ajakan menjawab, lalu tanggapannya
    const line = VO.pick(!quiz.done ? "pick" : q.opts.some(o => o.pick && o.ok) ? "ok" : "bad", quiz.n);
    Object.assign($("#qcard").dataset, { say: line, vk: `${quiz.n}${quiz.done}` });
    $("#qcard").innerHTML = `
      ${q.face ? avatar(q.face, "quiz") : ""}
      ${q.tag ? `<p class="qtag">${esc(q.tag)}</p>` : ""}
      <div class="le-say">${WZB(VO.mood(line))}<p class="qtext le-bub">${esc(q.text)}</p></div>
      ${q.quote ? `<blockquote class="qdef">${esc(q.quote)}</blockquote>` : ""}
      <div class="qopts ${q.opts.length === 2 ? "two" : ""}">${q.opts.map((o, i) => `<button class="qopt${quiz.done ? (o.ok ? " right" : o.pick ? " wrong" : "") : ""}" type="button" data-i="${i}" ${quiz.done ? "disabled" : ""}>${o.it ? avatar(o.it, "qface") : ""}<span>${esc(o.label)}</span></button>`).join("")}</div>
      <div class="qfoot">${quiz.done ? `<p class="qexp"><b>${esc(VO.text(line))}</b> ${esc(q.explain)}</p><button class="btn dark qnext" type="button" id="qnext">${LL("Soal berikutnya", "Next question")}${IC("arrow-right")}</button>` : ""}</div>`;
  };
  const nextQ = () => { if (quiz.q) remember(quiz.q); quiz.q = makeAny(); quiz.done = false; quiz.n = (quiz.n ?? Math.floor(Math.random() * 40)) + 1; renderQuiz(); };
  const talkQ = delay => VO.auto(() => $("#qcard"), delay);
  $("#qcard").addEventListener("click", ev => {
    if (ev.target.closest("#qnext")) { nextQ(); $("#qcard").querySelector(".qopt")?.focus(); talkQ(320); return; }
    const b = ev.target.closest(".qopt"); if (!b || quiz.done) return;
    const o = quiz.q.opts[+b.dataset.i]; o.pick = true; quiz.done = true; remember(quiz.q);
    if (o.ok) { quiz.score++; quiz.streak++; sfx("ok"); if (quiz.streak > quiz.best) { quiz.best = quiz.streak; store.set("best", quiz.best); if (quiz.best > 1 && quiz.best % 5 === 0) setTimeout(() => sfx("goal"), 420); } }
    else { quiz.streak = 0; sfx("bad"); }
    renderQuiz();
    $("#qnext")?.focus(); talkQ(620);
  });
  nextQ();

  // ---- belajar: jalur pelajaran pendek dengan XP dan streak. Tidak ada nyawa: salah berapa kali pun pelajarannya jalan terus
  const LE = window.LEARN;
  if (LE && $("#belajar")) {
    const L0 = store.get("learn", {}), L1 = isObj(L0) ? L0 : {};
    const L = {
      done: isObj(L1.done) ? L1.done : {},
      xp: Math.max(0, +L1.xp || 0),
      days: isObj(L1.days) ? L1.days : {},
      streak: isObj(L1.streak) ? { n: Math.max(0, +L1.streak.n || 0), last: String(L1.streak.last || ""), best: Math.max(0, +L1.streak.best || 0, +L1.streak.n || 0) } : { n: 0, last: "", best: 0 },
      // streak freeze: menjaga streak saat satu hari terlewat; dapat satu tiap 7 hari beruntun, maksimal 2
      freeze: isObj(L1.freeze) ? { n: Math.min(2, Math.max(0, +L1.freeze.n || 0)), used: Array.isArray(L1.freeze.used) ? L1.freeze.used.filter(d => typeof d === "string").slice(-60) : [], saved: String(L1.freeze.saved || "") } : { n: 1, used: [], saved: "" },
      miss: Array.isArray(L1.miss) ? L1.miss.filter(m => typeof m === "string") : [],
      last: typeof L1.last === "string" ? L1.last : "",
      // kartu pengulangan berjarak: kunci soal -> { b: kotak 0-5, due: tanggal jatuh tempo, n: dijawab, w: salah }
      srs: isObj(L1.srs) ? L1.srs : {},
      // rencana belajar: cukup menit per hari. Profil lama (tujuan, topik, level) tetap terbaca, yang dipakai hanya menitnya
      prof: isObj(L1.prof) ? { mins: [5, 10, 20].includes(+L1.prof.mins) ? +L1.prof.mins : 10 } : null,
      at: typeof L1.at === "string" ? L1.at : "", // titik terakhir yang diselesaikan di jalur: yang berikutnya dicari setelah titik ini
      road: Math.max(0, +L1.road || 0), // progres lama sudah disesuaikan sampai jalur versi berapa
      kata: isObj(L1.kata) ? L1.kata : {}, // istilah -> sudah berapa kali artinya ditunjukkan
      revDay: typeof L1.revDay === "string" ? L1.revDay : ""
    };
    const saveL = () => { store.set("learn", L); renderHomeNext(); renderPlan(); renderStreak(); renderTop(); };
    const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
    const streakNow = () => (L.streak.last === dayKey() || L.streak.last === yesterday() ? L.streak.n : 0);
    const parseDay = k => { const [y, m, d] = String(k).split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); };
    // hari yang terlewat ditutup otomatis oleh streak freeze, kalau persediaannya cukup
    (() => {
      if (!L.streak.n || !L.streak.last || L.streak.last >= yesterday()) return;
      const miss = []; const d = parseDay(L.streak.last); d.setDate(d.getDate() + 1);
      while (dayKey(d) < dayKey() && miss.length < 5) { miss.push(dayKey(d)); d.setDate(d.getDate() + 1); }
      if (!miss.length || miss.length > L.freeze.n || dayKey(d) !== dayKey()) return;
      L.freeze.n -= miss.length; L.freeze.used.push(...miss); L.freeze.saved = dayKey(); L.streak.last = yesterday();
      store.set("learn", L);
    })();
    const MINS = { 5: 10, 10: 20, 20: 40 };
    let GOAL = (L.prof && MINS[L.prof.mins]) || LE.goal || 20;
    const IDEAS = window.IDEAS || { list: [], lens: "" };
    // jarak pengulangan per kotak (hari): salah kembali ke kotak 0 dan muncul lagi hari ini
    const INT = [0, 1, 3, 7, 16, 35];
    const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); };
    const grade = (key, ok) => {
      if (!key) return;
      const c = isObj(L.srs[key]) ? L.srs[key] : { b: 0, n: 0, w: 0 };
      c.n = (+c.n || 0) + 1;
      if (ok) c.b = Math.min(INT.length - 1, (+c.b || 0) + 1); else { c.b = 0; c.w = (+c.w || 0) + 1; }
      c.due = addDays(INT[c.b]);
      L.srs[key] = c;
    };
    const leT = new Map(items.filter(it => it.kind === "event").map(it => [it.title, it]));
    const evT = t => leT.get(t);
    // semua titik di jalur, berurutan: pelajaran lalu ulangan unit
    const nodes = [];
    LE.units.forEach((u, ui) => u.lessons.forEach((l, li) => nodes.push({ kind: "lesson", id: l.id, u, ui, l, li, icon: l.icon, title: l.title })));
    // satu jalan untuk semua orang (paths.js): Beginner, Intermediate, Advanced. Tiap tingkat terdiri dari beberapa bagian,
    // dan tiap bagian ditutup dengan ulangan. Tidak ada pertanyaan level: semua mulai dari atas, makin ke bawah makin sulit.
    const nodeOf = id => nodes.find(n => n.id === id);
    const two = t => LL(...t.split("¦"));
    const JP = (window.PATHS || []).map(p => ({ ...p, line: two(p.line), st: p.stages.map(x => {
      const ls = x.ls.map(nodeOf).filter(Boolean);
      const rv = { kind: "review", id: `${x.id}-r`, u: { id: x.id, title: x.title, icon: "trophy", lessons: ls.map(n => n.l) }, ui: -1, icon: "trophy", title: `Ulangan: ${x.title}` };
      nodes.push(rv);
      return { title: x.title, icon: x.icon, line: two(x.line), id: `bab-${x.id}`, ls, ns: [...ls, rv] };
    }) }));
    const STS = JP.flatMap(p => p.st), SEQ = STS.flatMap(x => x.ns);
    // yang sudah belajar sebelum jalurnya disatukan: bagian yang semua pelajarannya sudah selesai dihitung tamat
    if (!L.road) { for (const x of STS) { const r = x.ns[x.ns.length - 1]; if (!L.done[r.id] && x.ls.every(n => L.done[n.id])) L.done[r.id] = { at: dayKey(), best: 0 }; } }
    const pathWith = id => JP.find(p => p.st.some(x => x.ns.some(n => n.id === id))) || JP[0];
    // jalur versi 2: urutannya berubah dan beberapa pelajaran digabung. Yang sudah setengah jalan kembali ke pelajaran pertama yang belum dibuka di tingkatnya,
    // supaya tidak ada yang terlewat, dan catatan soal dari pelajaran yang nomor soalnya berubah dilepas
    if (L.road < 2) {
      if (SEQ.some(n => n.id === L.at)) { const p = pathWith(L.at), i = SEQ.findIndex(n => pathWith(n.id) === p && !L.done[n.id]); if (i >= 0) L.at = i ? SEQ[i - 1].id : ""; }
      const ganti = k => /^u(15l2|26l1|3l1|7l1|17l3|8l1|8l3|18l3|55l2|54l3|4l3|10l2|2l2|59l2|22l2):/.test(k);
      L.miss = L.miss.filter(k => !ganti(k)); for (const k of Object.keys(L.srs)) if (ganti(k)) delete L.srs[k];
      L.road = 2;
    }
    const stageWith = id => STS.find(x => x.ns.some(n => n.id === id));
    const nextNode = () => { const i = SEQ.findIndex(n => n.id === L.at); return SEQ.find((n, k) => k > i && !L.done[n.id]) || SEQ.find(n => !L.done[n.id]) || null; };
    const activePath = () => { const n = nextNode(); return n ? pathWith(n.id) : JP[JP.length - 1]; };
    const lessonsOf = p => p.st.flatMap(x => x.ls);
    const progOf = p => { const ls = lessonsOf(p); return [ls.filter(n => L.done[n.id]).length, ls.length]; };
    const stepNo = (p, n) => (n.kind === "lesson" ? lessonsOf(p).indexOf(n) + 1 : 0);
    const stepLabel = (p, n) => (n.kind === "review" ? LL("ulangan bagian ini", "stage review") : LL(`pelajaran ${stepNo(p, n)} dari ${progOf(p)[1]}`, `lesson ${stepNo(p, n)} of ${progOf(p)[1]}`));
    // rapor mingguan: XP 7 hari terakhir dibanding 7 hari sebelumnya (melawan diri sendiri, tanpa akun)
    const weekXp = off => { let x = 0; for (let i = off; i < off + 7; i++) { const d = new Date(); d.setDate(d.getDate() - i); x += L.days[dayKey(d)] || 0; } return x; };
    const weekChip = () => {
      const a = weekXp(0), b = weekXp(7); if (!a && !b) return "";
      const d = a - b;
      return `<span class="sw-chip wk" title="XP 7 hari terakhir dibanding 7 hari sebelumnya">${GIC("zap")}${a} XP minggu ini${d > 0 && b ? `<em class="up">+${d}</em>` : ""}</span>`;
    };
    // pengingat: file kalender (.ics) berulang tiap hari, tanpa server dan tanpa izin notifikasi
    const remindIcs = hm => {
      const [h, m] = hm.split(":"), d = new Date(), p = x => String(x).padStart(2, "0");
      const day = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`, url = location.origin + location.pathname;
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wizi//Pengingat//ID", "BEGIN:VEVENT",
        `UID:wizi-${day}-${h}${m}@wizi`, `DTSTAMP:${day}T000000Z`, `DTSTART:${day}T${h}${m}00`, "DURATION:PT5M", "RRULE:FREQ=DAILY",
        window.TL_LANG === "en" ? "SUMMARY:Wizi · one lesson, 3 minutes" : "SUMMARY:Wizi · satu pelajaran, 3 menit", `DESCRIPTION:${window.TL_LANG === "en" ? "Keep your streak" : "Jaga streak-mu"}. Small steps\\, big wizard. ${url}`, `URL:${url}`,
        "BEGIN:VALARM", "ACTION:DISPLAY", window.TL_LANG === "en" ? "DESCRIPTION:Time for Wizi" : "DESCRIPTION:Waktunya Wizi", "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "pengingat-wizi.ics";
      document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    };
    // kartu bagikan: gambar 1080x1350 dengan Wizlet, angka besar, dan satu kalimat khas Wizi
    const shareCard = async ({ big, unit, icon = "party", line }) => {
      stat("bagikan-kartu", true);
      try {
        const W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
        const g = c.getContext("2d");
        await (document.fonts ? document.fonts.ready : Promise.resolve());
        const font = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
        g.fillStyle = "#ebe5ff"; g.fillRect(0, 0, W, H);
        g.fillStyle = "rgba(255,255,255,.7)"; g.beginPath(); g.arc(W / 2, 470, 360, 0, Math.PI * 2); g.fill();
        const img = new Image(); img.src = `icons/wizi-${icon}.svg`; await img.decode();
        g.drawImage(img, W / 2 - 230, 190, 460, 460);
        g.textAlign = "center"; g.fillStyle = "#1d1530";
        g.font = `800 220px ${font}`; g.fillText(String(big), W / 2, 900);
        g.font = `600 56px ${font}`; g.fillStyle = "#5b3fd1"; g.fillText((window.TL_T || (x => x))(unit), W / 2, 985);
        g.font = `700 50px ${font}`; g.fillStyle = "#1d1530"; g.fillText(line || rand(WZ_SPELLS), W / 2, 1120);
        g.font = `500 36px ${font}`; g.fillStyle = "rgba(29,21,48,.55)"; g.fillText(window.TL_LANG === "en" ? "Wizi · economics without the headache" : "Wizi · ekonomi tanpa pusing", W / 2, 1250);
        const blob = await new Promise(r => c.toBlob(r, "image/png"));
        const file = new File([blob], "wizi.png", { type: "image/png" });
        const text = window.TL_LANG === "en" ? `${big} ${(window.TL_T || (x => x))(unit)} on Wizi. ${location.origin + location.pathname}` : `${big} ${unit} di Wizi. ${location.origin + location.pathname}`;
        if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "wizi.png";
        document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        toast("Gambar tersimpan. Bagikan ke Story atau WhatsApp.");
      } catch (e) { if (!e || e.name !== "AbortError") toast("Gambar belum bisa dibuat di browser ini."); }
    };
    window.__shareCard = shareCard;
    // Quick Guess (ikon Tebak di jalur): satu tebakan ringan yang dijawab dengan sekali ketuk, bukan paragraf untuk dibaca.
    // Satu tebakan per hari, berurutan per orang supaya semua pemula mulai dari yang paling mudah.
    const TB = window.TEBAK || [];
    const tb = (() => { const v = store.get("tebak", {}), t = isObj(v) ? v : {}; return { n: Math.max(0, Math.floor(+t.n) || 0), a: [0, 1].includes(t.a) ? t.a : null, d: typeof t.d === "string" ? t.d : "" }; })();
    const renderHomeNext = () => {
      const el = $("#hguess"), say = $("#hsay"); if (!el || !say || !TB.length) return;
      if (tb.a !== null && tb.d !== dayKey()) { tb.n++; tb.a = null; }
      const T = TB[tb.n % TB.length], q = LL(T.q, T.en.q), opts = LL(T.o, T.en.o), why = LL(T.w, T.en.w);
      const cur = nextNode(), fresh = !Object.keys(L.done).length, open = tb.a === null, right = tb.a === T.ok;
      const line = open ? "home1" : right ? VO.pick("ok", tb.n) : "bad1", hz = $(".wz-hero"); if (hz) hz.dataset.mood = open && fresh ? "hi" : VO.mood(line);
      Object.assign(say.closest("[data-vo]").dataset, { say: open ? `tb${tb.n % TB.length}` : line, vk: tb.n });
      say.innerHTML = `<span class="hlab">${open ? VO.html(VO.text(line), esc) : esc(VO.text(line))}</span><b class="hq">${open ? VO.html(q, esc) : esc(q)}</b>`;
      el.innerHTML = `<div class="hopts" role="group" aria-label="${esc(q)}">${opts.map((o, i) => `<button type="button" class="hopt${open ? "" : i === T.ok ? " right" : i === tb.a ? " wrong" : " dim"}" data-tb="${i}"${open ? "" : " disabled"}><span>${esc(o)}</span>${open ? "" : i === T.ok ? IC("check") : i === tb.a ? IC("x") : ""}</button>`).join("")}</div>
        ${open ? "" : `<p class="hwhy">${esc(why)}</p><button type="button" class="pill flame hgo" data-tb="go">${cur ? (fresh ? LL("Mulai pelajaran pertama", "Start the first lesson") : LL("Lanjut belajar", "Keep learning")) : LL("Latihan", "Practice")}${IC("arrow-right")}</button>`}`;
    };
    $("#hguess")?.addEventListener("click", ev => {
      const b = ev.target.closest("[data-tb]"); if (!b) return;
      if (b.dataset.tb === "go") { const n = nextNode(); return n ? start(n.kind, n.id) : start("practice"); }
      tb.a = +b.dataset.tb; tb.d = dayKey(); store.set("tebak", tb); sfx(tb.a === TB[tb.n % TB.length].ok ? "ok" : "tap");
      renderHomeNext(); renderExtras(); $("#hguess .hgo")?.focus({ preventScroll: true });
      VO.auto(() => $("#sh-guess:not([hidden]) .hcard"), 420);
    });
    renderHomeNext();
    // ---- rencana harian: cukup pilih berapa menit sehari; isinya disusun dari jadwal review dan jalur
    let editPlan = false;
    const BULAN_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const MINS_OPT = [[5, "santai"], [10, "rutin"], [20, "serius"]];
    const MINS_SUB = "Bisa diubah kapan saja. Sedikit tapi rutin lebih membekas daripada banyak sekali.";
    const setMins = m => { L.prof = { mins: m }; GOAL = MINS[m]; editPlan = false; sfx("goal"); saveL(); renderLearn(); };
    function renderPlan() {
      const el = $("#tplan"); if (!el) return;
      if (!L.prof || editPlan) {
        el.innerHTML = `<div class="tp-setup">
          <p class="tp-k">${IC("clock")}${LL("Rencana harian", "Daily plan")}</p>
          <h2 id="plan-h">Berapa menit sehari?</h2>
          <p class="tp-sub">${MINS_SUB}</p>
          <div class="tp-opts">${MINS_OPT.map(([m, t]) => `<button type="button" class="tp-opt" data-tpm="${m}" aria-pressed="${!!L.prof && L.prof.mins === m}">${IC("clock")}<span><b>${m} menit</b><em>${LL(t, (window.TL_T || (x => x))(t))} · target ${MINS[m]} XP</em></span></button>`).join("")}</div>
          ${L.prof ? `<div class="tp-act"><button type="button" class="pill outline" data-tp="cancel">Batal</button></div>` : ""}
        </div>`;
        return;
      }
      const t = dayKey(), now = new Date(), today = L.days[t] || 0, pct = Math.min(100, Math.round(today / GOAL * 100));
      const dueN = dueKeys().length, missN = L.miss.filter(findStep).length, anyDone = nodes.some(n => L.done[n.id]);
      const cur = nextNode(), weak = weakSpot();
      const G = store.get("games", {}) || {}, gd = (G.daily || {})[t] || {};
      const gameDone = !!(gd.susun != null || gd.tahun != null);
      const revDone = L.revDay === t || (!dueN && !missN);
      const items = [
        { id: "review", done: revDone, ic: "rotate-ccw", title: "Review",
          text: dueN ? `${dueN} soal waktunya diulang, sebelum kamu lupa.` : missN ? `${missN} soal yang pernah salah menunggu diulang.` : anyDone ? "Tidak ada yang jatuh tempo. Ingatanmu aman hari ini." : "Review muncul setelah kamu menyelesaikan pelajaran pertama.",
          btn: (dueN || missN) && L.revDay !== t ? `${IC("play")}Mulai` : "" },
        { id: "lesson", done: today >= GOAL, ic: cur ? cur.u.icon : "trophy", title: cur ? (cur.kind === "review" ? LL("Ulangan", "Review quiz") : LL("Pelajaran berikutnya", "Next lesson")) : "Semua pelajaran selesai",
          text: cur ? `${TLT(cur.title)} · ${activePath().title}, ${stepLabel(activePath(), cur)}` : "Lanjutkan dengan review supaya tidak lupa.",
          btn: cur ? `${IC("play")}${L.done[cur.id] ? "Ulangi" : "Mulai"}` : "" },
        { id: "game", done: gameDone, ic: "gamepad-2", title: "Daily Challenge",
          text: gameDone ? "Tantangan hari ini sudah dimainkan." : "Susun timeline atau tebak tahun: satu ronde, soal sama untuk semua orang hari ini.",
          btn: gameDone ? "" : `${IC("arrow-right")}${LL("Main", "Play")}` }
      ];
      if (!anyDone) items.shift(); // review baru berarti setelah ada pelajaran yang selesai
      if (weak) items.push({ id: "weak", done: false, ic: "target", title: `${LL("Fokus", "Focus")}: ${weak.u.title}`,
        text: LL(`Jawabanmu benar ${weak.acc}% di bagian ini. Ulangi "${weak.node.title}" supaya makin paham.`, `You got ${weak.acc}% right in this section. Redo "${TLT(weak.node.title)}" to make it stick.`), btn: `${IC("rotate-ccw")}Ulangi` });
      const doneC = items.filter(i => i.done).length;
      const mastered = Object.values(L.srs).filter(c => isObj(c) && c.b >= 3).length;
      const hr = now.getHours(), hi = hr < 11 ? "Selamat pagi" : hr < 15 ? "Selamat siang" : hr < 19 ? "Selamat sore" : "Selamat malam";
      el.innerHTML = `<div class="tp-head">
          <div class="tp-hl"><p class="tp-k">${IC("calendar-check")}${LL("Rencana hari ini", "Today's Plan")} · ${now.getDate()} ${BULAN_ID[now.getMonth()]}</p>
            <h2 id="plan-h">${hi}. ${doneC === items.length ? "Semua beres hari ini." : `${doneC} dari ${items.length} selesai.`}</h2>
            <p class="tp-sub"><span class="tp-goal">${IC(activePath().icon)}${esc(activePath().title)} · ${L.prof.mins} ${LL("menit sehari", "min a day")}</span><button type="button" class="tp-link" data-tp="edit">Ubah</button></p></div>
          <div class="tp-ring" style="--p:${pct}" role="img" aria-label="${today} dari ${GOAL} XP hari ini"><b>${today}</b><span>/${GOAL} XP</span></div>
        </div>
        <ol class="tp-list">${items.map(i => `<li class="tp-item${i.done ? " done" : ""}">
          <span class="tp-ic">${IC(i.done ? "check" : i.ic)}</span>
          <div class="tp-tx"><b>${esc(i.title)}</b><p>${esc(i.text)}</p></div>
          ${i.btn && !i.done ? `<button type="button" class="pill ${i.id === "lesson" ? "flame" : "light"} sm" data-tp="${i.id}">${i.btn}</button>` : ""}
        </li>`).join("")}</ol>
        <p class="tp-foot"><span>${GIC("flame")}${streakNow()} hari beruntun</span><span>${IC("brain")}${mastered} soal dikuasai</span><span>${GIC("zap")}${L.xp} XP total</span></p>`;
    }
    // ---- widget streak: hitungan hari beruntun, 7 hari terakhir, dan streak freeze
    const HARI = window.TL_LANG === "en" ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] : ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    // suasana hati Wizlet: ekspresi + satu kalimat pendek, mengikuti progres dan jam (pagi menyapa, malam mendesak)
    function wzMood() {
      const h = new Date().getHours(), n = streakNow(), done = (L.days[dayKey()] || 0) > 0;
      if (done) return n >= 7 ? ["party", "Streak aman. Keren!"] : ["yay", "Streak aman hari ini!"];
      if (!n) return L.streak.best ? ["sad", "Streak putus. Mulai lagi, yuk."] : ["wink", "Yuk, mulai streak pertamamu!"];
      if (h < 12) return ["hi", "Belajar sebentar, yuk?"];
      if (h < 18) return ["wink", "Tiga menit saja, yuk!"];
      if (h < 21) return ["sleepy", "Sudah malam, jangan lupa!"];
      return ["fierce", "Kesempatan terakhir!"];
    }
    function renderStreak() {
      const el = $("#swidget"); if (!el) return;
      const t = dayKey(), n = streakNow(), doneToday = (L.days[t] || 0) > 0, now = new Date();
      const used = new Set(L.freeze.used);
      const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = dayKey(d);
        return { k, lab: HARI[d.getDay()], st: (L.days[k] || 0) > 0 ? "on" : used.has(k) ? "frz" : k === t ? "now" : "off" }; });
      const left = 24 - now.getHours();
      const msg = doneToday ? (n >= 7 ? "Sampai besok! Wizard in progress." : "One step closer to becoming a financial wizard.")
        : L.freeze.saved === t && n ? "Hari cadangan menjaga streak-mu kemarin. Lanjutkan hari ini!"
        : n ? `Belum belajar hari ini. Sisa ${left} jam sebelum streak putus.`
        : L.streak.best ? "Satu pelajaran hari ini sudah cukup untuk mulai lagi."
        : "Selesaikan satu pelajaran untuk mulai streak.";
      const [face, say] = wzMood(), nx = nextNode();
      // sudah belajar hari ini: tetap ada jalan untuk lanjut, tapi tombolnya tenang karena satu sehari sudah cukup
      const more = !nx ? IC("rotate-ccw") + LL("Latihan sebentar", "Quick practice")
        : IC("play") + (nx.kind === "lesson" ? LL("Lanjut pelajaran berikutnya", "Continue to next lesson") : LL("Lanjut ke ulangan", "Continue to review"));
      // belum pernah belajar: cukup ajakan dan satu tombol, angka streak dan pengaturannya muncul setelah pelajaran pertama
      if (!n && !L.streak.best && !L.xp) {
        el.className = "swidget baru";
        el.innerHTML = `<div class="sw-main"><p class="sw-say">${esc(say)}</p><p class="sw-msg">${esc(msg)}</p></div><button type="button" class="pill flame sm" data-sw="go">${IC("play")}Mulai</button>`;
        return;
      }
      el.className = `swidget${doneToday ? " lit" : ""}`;
      el.innerHTML = `<div class="sw-main">
          <p class="sw-n">${GIC("flame")}<b>${n}</b><span>${window.TL_LANG === "en" ? (n === 1 ? "day" : "days") : "hari"}</span></p>
          <p class="sw-say">${esc(say)}</p>
          <p class="sw-msg">${esc(msg)}</p>
          <ol class="sw-week" aria-label="7 hari terakhir">${week.map((w, i) => {
            const on = s => s === "on"; const jl = on(w.st) && i > 0 && on(week[i - 1].st), jr = on(w.st) && i < 6 && on(week[i + 1].st);
            const lab = w.st === "on" ? "belajar" : w.st === "frz" ? "dijaga hari cadangan" : w.st === "now" ? "hari ini, belum" : "tidak belajar";
            return `<li class="sd ${w.st}${jl ? " jl" : ""}${jr ? " jr" : ""}" aria-label="${w.lab}: ${lab}"><em>${w.lab}</em><span>${w.st === "on" ? IC("check") : w.st === "frz" ? IC("snowflake") : ""}</span></li>`; }).join("")}</ol>
        </div>
        <div class="sw-side" aria-hidden="true">${VO.svg(face, "sw-wz", 96)}</div>
        <div class="sw-foot">
          <span class="sw-chip frz" title="Hari cadangan menjaga streak kalau kamu absen sehari. Dapat satu tiap 7 hari beruntun, maksimal 2.">${GIC("freeze")}${L.freeze.n} ${LL("hari cadangan", L.freeze.n === 1 ? "spare day" : "spare days")}</span>
          ${Math.max(L.streak.best || 0, n) ? `<span class="sw-chip">${GIC("trophy")}Terbaik ${Math.max(L.streak.best || 0, n)} hari</span>` : ""}
          ${weekChip()}
          <div class="sw-acts">
            <button type="button" class="sw-act" data-sw="remind" aria-expanded="false">${IC("bell")}Pengingat</button>
            ${n || L.xp ? `<button type="button" class="sw-act" data-sw="share">${IC("share-2")}Bagikan</button>` : ""}
          </div>
          ${doneToday
            ? `<button type="button" class="pill light sm" data-sw="go">${more}</button>`
            : `<button type="button" class="pill flame sm" data-sw="go">${IC("play")}${n ? "Jaga streak" : "Mulai"}</button>`}
        </div>
        <div class="sw-rem" hidden>
          <p>Pasang pengingat harian di kalender HP-mu. Pilih jamnya:</p>
          <div>${[["07:00", "Pagi"], ["12:30", "Siang"], ["19:30", "Malam"]].map(([t, l]) => `<button type="button" class="chip" data-sw-t="${t}">${l} · ${t.replace(":", ".")}</button>`).join("")}</div>
        </div>`;
      // ikon aplikasi (PWA yang terpasang): tanda 1 kalau streak belum aman hari ini
      try { if ("setAppBadge" in navigator) { (n && !doneToday ? navigator.setAppBadge(1) : navigator.clearAppBadge()).catch(() => {}); } } catch {}
    }
    $("#swidget")?.addEventListener("click", ev => {
      const t = ev.target.closest("[data-sw-t]");
      if (t) { remindIcs(t.dataset.swT); stat("pasang-pengingat", true); toast("File pengingat dibuat. Buka untuk menambahkannya ke kalender."); return; }
      const b = ev.target.closest("[data-sw]"); if (!b) return;
      const k = b.dataset.sw;
      if (k === "remind") { const r = $("#swidget .sw-rem"); r.hidden = !r.hidden; b.setAttribute("aria-expanded", String(!r.hidden)); return; }
      if (k === "share") { const n = streakNow(); return shareCard(n ? { big: n, unit: n === 1 ? "hari belajar" : "hari beruntun", icon: "party" } : { big: L.xp, unit: "XP terkumpul", icon: "party" }); }
      if (k === "go") { const nx = nextNode(); if (nx) start(nx.kind, nx.id); else start("practice"); }
    });
    $("#tplan")?.addEventListener("click", ev => {
      const b = ev.target.closest("button"); if (!b) return;
      if (b.dataset.tpm) { setMins(+b.dataset.tpm); toast(LL("Rencana belajarmu sudah disusun", "Your learning plan is ready")); return; }
      const k = b.dataset.tp;
      if (k === "cancel") { editPlan = false; return renderPlan(); }
      if (k === "edit") { editPlan = true; renderPlan(); return; }
      if (k === "review") return start("practice");
      if (k === "lesson") { const n = nextNode(); if (n) start(n.kind, n.id); return; }
      if (k === "weak") { const w = weakSpot(); if (w && w.node) start("lesson", w.node.id); return; }
      if (k === "game") { closeSheet(true); location.hash = "#main"; return; }
    });
    // lembar yang isinya bergantung pada progres disusun ulang tepat sebelum dibuka
    addEventListener("tl:sheet", ({ detail: { id, from } }) => {
      // dari menu (Rencana harian) lembarnya langsung berisi pilihan menit; dari ikon api, streak dulu lalu rencana hari ini
      if (id === "streak") { const plan = !!(from && from.dataset.plan); editPlan = plan; renderPlan(); renderStreak(); $("#swidget").hidden = plan; $("#sh-streak-h").textContent = plan ? "Daily Plan" : "Streak"; }
      if (id === "level") renderIdeas();
      if (id === "units") renderUnits();
      if (id === "guess") renderHomeNext();
    });
    addEventListener("tl:sheeton", ({ detail: { id } }) => {
      if (id === "guess") VO.auto(() => $("#sh-guess:not([hidden]) .hcard"), 300);
      // menggulir isi lembarnya saja: scrollIntoView di Chrome lama ikut menggeser halaman di belakangnya
      const c = id === "units" && $("#lunits [aria-current]"), box = c && c.closest(".sht-in");
      if (c) box.scrollTop += c.getBoundingClientRect().top - box.getBoundingClientRect().top - (box.clientHeight - c.offsetHeight) / 2;
    });
    // ---- sambutan pertama kali: jelaskan app dengan bahasa awam, atur tutor, lalu langsung ke pelajaran pertama
    let obEl = null;
    const closeOb = done => {
      if (!obEl) return;
      store.set("ob", done ? "done" : "skip");
      obEl.remove(); obEl = null; document.body.classList.remove("lock"); VO.reset();
    };
    // langkah nol, khusus kunjungan pertama: pilih bahasa. Teksnya dua bahasa karena bahasanya belum diketahui (data-noi18n: jangan diterjemahkan)
    const renderLang = () => {
      const one = (l, name, sub) => `<button type="button" class="tp-opt ob-opt" data-oblang="${l}" lang="${l}"><i class="ob-lc" aria-hidden="true">${l.toUpperCase()}</i><span><b>${name}</b><em>${sub}</em></span></button>`;
      obEl.querySelector(".ob-in").innerHTML = `<div data-noi18n>${VO.svg("hi", "wz wz-ob", 104)}
          <h2 id="ob-h" tabindex="-1">Pilih bahasa</h2><p class="ob-sub" lang="en">Choose your language</p>
          <div class="ob-opts">${one("id", "Bahasa Indonesia", "Penjelasan dalam bahasa Indonesia")}${one("en", "English", "Everything in English")}</div>
          <p class="ob-note">Bisa diganti kapan saja di menu Wizi.<br><span lang="en">You can change it anytime in the Wizi menu.</span></p></div>`;
      obEl.dataset.step = "lang"; obEl.scrollTop = 0;
      obEl.querySelector("#ob-h").focus({ preventScroll: true });
    };
    const pickLang = b => {
      const l = b.dataset.oblang; store.set("langok", true);
      if (l === window.TL_LANG) { store.set("lang", l); renderOb(0); return; }
      // bahasa lain: halaman dimuat ulang, lalu sambutannya dibuka lagi dari sapaan
      try { sessionStorage.setItem("tl.obgo", "1"); } catch {}
      obEl.querySelectorAll("button").forEach(x => { x.disabled = true; });
      b.querySelector("em").textContent = l === "en" ? "Loading…" : "Memuat…";
      window.TL_SETLANG(l);
    };
    const renderOb = step => {
      const dots = `<ol class="ob-dots" aria-label="${LL(`Langkah ${step + 1} dari 3`, `Step ${step + 1} of 3`)}">${[0, 1, 2].map(i => `<li class="${i < step ? "on" : i === step ? "now" : ""}"></li>`).join("")}</ol>`;
      const skip = `<button type="button" class="ob-skip" data-ob="skip">Lewati</button>`;
      let body;
      if (step === 0) {
        body = `${WZB("hi", "wz-ob", 104)}
          <p class="ob-k">${VO.html("Halo, aku Wizlet!")}</p>
          <h2 id="ob-h" tabindex="-1">${VO.html("Gambaran besar ekonomi, tanpa pusing.")}</h2>
          <p class="ob-sub">${VO.html(LL("Belum tahu apa-apa? Justru pas. Kita mulai dari nol.", "Know nothing yet? Perfect. We start from zero."))}</p>
          <ul class="ob-feat">
            <li>${IC("sprout")}<span><b>${LL("Mulai dari asal-usulnya", "Start with the origins")}</b>${LL("Kenapa ada uang, bank, dan pajak.", "Why money, banks and taxes exist.")}</span></li>
            <li>${IC("route")}<span><b>${LL("Satu jalan, pelan-pelan naik", "One road, step by step")}</b>${LL("Tiap pelajaran memakai yang sebelumnya.", "Each lesson builds on the one before.")}</span></li>
            <li>${IC("clock")}<span><b>${LL("3 menit per pelajaran", "3 minutes per lesson")}</b>${LL("Cerita singkat, gambar, lalu soal ringan.", "A short story, a picture, then easy questions.")}</span></li>
          </ul>
          <div class="ob-act"><button type="button" class="pill flame" data-ob="next">${IC("sparkles")}Mulai</button><button type="button" class="pill outline" data-ob="skip">Lihat-lihat dulu</button></div>`;
      } else if (step === 1) {
        body = `<p class="ob-k">${IC("clock")}${LL("Satu pertanyaan saja", "Just one question")}</p>
          <div class="le-say">${WZB("hmm")}<h2 id="ob-h" class="le-bub" tabindex="-1">${VO.html(VO.text("ob1"))}</h2></div><p class="ob-sub">${MINS_SUB}</p>
          <div class="ob-opts">${MINS_OPT.map(([m, t]) => `<button type="button" class="tp-opt ob-opt" data-obm="${m}" aria-pressed="${!!L.prof && L.prof.mins === m}">${IC("clock")}<span><b>${m} menit</b><em>${t}</em></span></button>`).join("")}</div>
          <div class="ob-act"><button type="button" class="pill outline sm" data-ob="back">${IC("arrow-left")}Kembali</button></div>`;
      } else {
        const n = nextNode(), ap = activePath(), i = SEQ.indexOf(n), three = n ? SEQ.slice(i).filter(x => x.kind === "lesson" && !L.done[x.id]).slice(0, 3) : [], left = progOf(ap)[1] - progOf(ap)[0] - three.length;
        body = `<p class="ob-k">${IC("calendar-check")}${Object.keys(L.done).length ? LL("Kita lanjut dari sini", "We pick up here") : LL("Kita mulai dari nol", "We start from zero")}</p>
          <div class="le-say">${WZB("yay")}<h2 id="ob-h" class="le-bub" tabindex="-1">${VO.html(VO.text("ob2")).replace("</span> <span", "</span><br><span")}</h2></div>
          <p class="ob-sub">${LL("Pelajaranmu tersusun berurutan. Cukup satu sehari.", "Your lessons are lined up in order. One a day is enough.")}</p>
          <ol class="ob-road">${three.map((x, i) => `<li><i class="gnum${i ? "" : " on"}" aria-hidden="true">${i + 1}</i><span>${esc(TLT(x.title))}</span></li>`).join("")}${left > 0 ? `<li class="more"><i class="gnum" aria-hidden="true">+</i><span>${LL(`${left} pelajaran lagi di ${ap.title}`, `${left} more lessons in ${ap.title}`)}</span></li>` : ""}</ol>
          <div class="ob-act">${n ? `<button type="button" class="pill flame" data-ob="go">${IC("play")}Mulai pelajaran</button>` : ""}<button type="button" class="pill outline" data-ob="done">Nanti saja</button></div>`;
      }
      const lang = `<button type="button" class="ob-skip ob-lang" data-ob="lang" data-noi18n aria-label="${LL("Ganti bahasa. Sekarang: Bahasa Indonesia", "Change language. Current: English")}">${IC("globe")}${LL("Bahasa Indonesia", "English")}</button>`;
      const box = obEl.querySelector(".ob-in"), same = obEl.dataset.step === String(step);
      box.innerHTML = `<div class="ob-top">${dots}${!step ? lang : step < 2 ? skip : ""}</div>${body}`;
      obEl.dataset.step = step; box.dataset.say = `ob${step}`;
      VO.auto(() => obEl && obEl.dataset.step === String(step) ? box : null, 420);
      // pindah langkah: fokus ke judulnya (dibacakan pembaca layar), bukan ke pilihan pertama, supaya tidak ada yang tampak sudah terpilih
      if (!same) { obEl.scrollTop = 0; obEl.querySelector("#ob-h").focus({ preventScroll: true }); }
    };
    const fresh = () => !store.get("ob", "") && !L.prof && !Object.keys(L.done).length; // belum pernah memakai app ini
    const openOb = () => {
      if (obEl) return;
      obEl = document.createElement("div");
      obEl.className = "obdlg";
      obEl.innerHTML = `<div class="ob-in phin" data-vo="main" role="dialog" aria-modal="true" aria-labelledby="ob-h"></div>`;
      document.body.append(obEl); document.body.classList.add("lock");
      if (fresh() && !window.TL_LANGOK) renderLang(); else renderOb(0);
      obEl.addEventListener("click", ev => {
        const b = ev.target.closest("button"); if (!b) return;
        if (b.dataset.oblang) { sfx("tap"); return pickLang(b); }
        if (b.dataset.ob === "lang") return renderLang();
        const step = +obEl.dataset.step;
        if (b.dataset.obm) { setMins(+b.dataset.obm); obEl.querySelectorAll("[data-obm]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); return setTimeout(() => obEl && renderOb(2), 160); }
        const k = b.dataset.ob;
        if (k === "next") return renderOb(step + 1);
        if (k === "back") return renderOb(Math.max(0, step - 1));
        if (k === "skip") { closeOb(false); toast(LL("Rencana harian bisa diatur kapan saja di menu Wizi", "You can set a daily plan anytime in the Wizi menu")); return; }
        if (k === "done") { closeOb(true); return; }
        if (k === "go") { const n = nextNode(); closeOb(true); if (n) start(n.kind, n.id); }
      });
      obEl.addEventListener("keydown", ev => {
        if (ev.key === "Escape") { ev.preventDefault(); closeOb(false); return; }
        if (ev.key !== "Tab") return;
        const f = [...obEl.querySelectorAll("button:not([disabled])")]; if (!f.length) return;
        if (ev.shiftKey && document.activeElement === f[0]) { ev.preventDefault(); f[f.length - 1].focus(); }
        else if (!ev.shiftKey && document.activeElement === f[f.length - 1]) { ev.preventDefault(); f[0].focus(); }
      });
    };
    window.TL_ONBOARD = openOb;
    let obgo = false; try { obgo = sessionStorage.getItem("tl.obgo") === "1"; sessionStorage.removeItem("tl.obgo"); } catch {}
    if (obgo || (fresh() && /^#?(beranda|top|belajar)?$/.test(location.hash))) queueMicrotask(openOb); // tepat sesudah file ini selesai, sebelum layar sempat digambar: halaman Learn tidak berkedip dulu
    // k = nomor tetap sebuah langkah (asal.js): kartu baru boleh disisipkan tanpa menggeser progres yang sudah tersimpan
    const stepKey = (l, i) => `${l.id}:${l.steps[i].k ?? i}`;
    const findStep = k => {
      if (k.startsWith("when:")) return null; // soal tebak tahun sudah tidak dipakai di pelajaran (masih ada di Games)
      const [lid, i] = k.split(":"); const l = nodes.find(n => n.id === lid)?.l;
      const s = l && l.steps.find((x, n) => String(x.k ?? n) === i);
      return s && s.t !== "card" ? { ...s, key: k, _src: s } : null;
    };
    const dueKeys = () => Object.keys(L.srs).filter(k => isObj(L.srs[k]) && String(L.srs[k].due || "") <= dayKey() && findStep(k));
    // titik lemah: bagian dengan persentase salah tertinggi (minimal 4 jawaban)
    const weakSpot = () => {
      const by = {};
      for (const [k, c] of Object.entries(L.srs)) {
        if (!isObj(c) || k.startsWith("when:")) continue;
        const lid = k.split(":")[0], u = stageWith(lid); if (!u) continue;
        const o = by[u.id] || (by[u.id] = { u, n: 0, w: 0, ls: {} });
        o.n += +c.n || 0; o.w += +c.w || 0; o.ls[lid] = (o.ls[lid] || 0) + (+c.w || 0);
      }
      const w = Object.values(by).filter(o => o.n >= 4 && o.w / o.n >= 0.25).sort((a, b) => b.w / b.n - a.w / a.n)[0];
      if (!w) return null;
      const lid = Object.entries(w.ls).sort((a, b) => b[1] - a[1])[0][0];
      return { u: w.u, acc: Math.round((1 - w.w / w.n) * 100), node: nodes.find(x => x.id === lid) };
    };
    const qsOf = ls => ls.flatMap(l => l.steps.map((s, i) => ({ ...s, key: stepKey(l, i) })).filter(s => s.t !== "card"));
    const META = LE.meta || {};

    // ---- jalur: halaman pertama app. Satu tingkat, unit demi unit, tiap pelajaran satu bulatan; hanya satu yang menyala.
    // Perintilan lain (tebakan, berita, ulangan, streak, tingkat, daftar unit) cukup jadi ikon yang membuka lembar kecil.
    let sel = null, viewLv = "", nowId = ""; // sel: bulatan yang keterangannya terbuka; viewLv: tingkat yang sedang dilihat (kosong = yang sedang dijalani)
    const viewed = () => JP.find(p => p.id === viewLv) || activePath();
    const isFresh = () => !Object.keys(L.done).length;
    // jalan kota: titik pelajaran bergantian di kiri dan kanan (persen dari lebar jalan), unitnya berakhir di satu tempat (kota.js)
    const XL = 36.6, XR = 85.7, XP = 50.6;
    const POSES = ["yay", "wow", "wink", "hi", "love", "hmm", "party"];
    function renderTop() {
      const p = viewed(), n = streakNow(), hot = (L.days[dayKey()] || 0) > 0, lv = $("#tblevel"), st = $("#tbstreak"), mp = $("#mnplan");
      if (lv) { lv.innerHTML = `${IC(p.icon)}<b>${esc(p.title)}</b>`; lv.setAttribute("aria-label", LL(`Tingkat ${p.title}. Lihat semua tingkat`, `Level: ${p.title}. See all levels`)); lv.title = "Levels"; }
      if (st) { st.innerHTML = `${GIC("flame")}<b>${n}</b>`; st.classList.toggle("hot", hot); st.setAttribute("aria-label", LL(`Streak ${n} hari`, `${n} day streak`)); st.title = "Streak"; }
      if (mp) mp.textContent = L.prof ? LL(`${L.prof.mins} menit`, `${L.prof.mins} min`) : LL("Atur", "Set");
    }
    // ikon di samping jalur; titik merah berarti ada yang baru atau waktunya diulang
    function renderExtras() {
      const el = $("#lx"); if (!el) return;
      const nw = window.TL_NEWS && window.TL_NEWS(), due = dueKeys().length || L.miss.filter(findStep).length;
      const tile = (attr, ic, lab, dot, tag = "button") => `<${tag}${tag === "button" ? ' type="button"' : ""} class="lx" ${attr}><span class="lx-i">${IC(ic)}</span><b>${lab}</b>${dot ? `<i class="lx-d"></i><span class="sr">${LL("Baru", "New")}</span>` : ""}</${tag}>`;
      el.innerHTML = [
        TB.length ? tile(`data-sheet="guess" title="${LL("Tebakan hari ini", "Today's guess")}"`, "circle-help", LL("Tebak", "Guess"), tb.a === null || tb.d !== dayKey()) : "",
        nw ? tile(`href="#harian" title="${esc(nw.title)}"`, "newspaper", LL("Berita", "News"), !nw.read, "a") : "",
        isFresh() ? "" : tile(`data-le="practice" title="${due ? LL("Ada soal yang waktunya diulang", "Some questions are due") : LL("Latihan acak", "Random practice")}"`, "rotate-ccw", LL("Ulang", "Review"), due > 0)
      ].join("");
    }
    // letak semua titik di satu unit. c: titik yang sedang dijalani (-1 = tidak ada, jumlah pelajaran = ulangan unit), dalam piksel dari atas jalannya
    const letak = (x, c, k) => {
      const n = x.ls.length; let y = 0;
      const Y = x.ls.map((_, i) => (y += i ? (c === i || c === i - 1 ? 146 : 90) : c === 0 ? 96 : k ? 62 : 76));
      const pt = Math.max(y + (c === n - 1 ? 92 : c === n ? 66 : 46), c === n ? 240 : 0), base = pt + 135; // gambar tempat 172x150, tanahnya di 135
      return { Y, pt, base, H: base + (c === n ? 196 : 66), P: [[76, k ? -16 : 12], ...Y.map((v, i) => [i % 2 ? XR : XL, v]), [XP, base - 6]] };
    };
    const kelok = ([a, b], [c, d]) => `M${a} ${b}C${a} ${b + (d - b) * .68} ${c} ${b + (d - b) * .32} ${c} ${d}`;
    const renderPath = () => {
      const nx = nextNode(), cs = nx && stageWith(nx.id), hi = nx ? SEQ.indexOf(nx) : SEQ.length, p = viewed(), here = nx ? p.st.indexOf(cs) : 0; // semua tamat: ikon samping tetap ada, di unit pertama
      const node = (n, i, G) => {
        const done = !!L.done[n.id], cur = n === nx, st = done ? "done" : cur ? "cur" : SEQ.indexOf(n) < hi ? "free" : "lock", rev = n.kind === "review", open = sel === n.id && !cur;
        const no = stepNo(p, n), name = rev ? LL("Ulangan unit", "Unit review") : TLT(n.title);
        const info = st === "lock" ? LL("Selesaikan yang sebelumnya dulu, supaya yang ini gampang diikuti.", "Finish the ones before this first, so it's easy to follow.")
          : rev ? LL("Campuran soal dari unit ini, supaya benar-benar nempel.", "Mixed questions from this unit, so it really sticks.")
          : META[n.id] ? META[n.id].goal : LL("Sekitar 3 menit.", "About 3 minutes.");
        const btn = st === "lock" ? ["light", "play", LL("Buka saja", "Open anyway")] : done ? ["light", "rotate-ccw", LL("Ulangi", "Redo")] : ["flame", "play", LL("Mulai", "Start")];
        const lab = `${no ? `${LL("Pelajaran", "Lesson")} ${no}: ` : ""}${name}${st === "lock" ? LL(", terkunci", ", locked") : done ? LL(", selesai", ", done") : cur ? LL(", mulai", ", start") : ""}`;
        const place = rev ? window.KOTA(n.u.id, done) : "";
        return `<li class="jn ${st}${open ? " open" : ""}${rev ? " rev" : i % 2 ? " ka" : " ki"}" style="top:${rev ? G.pt : G.Y[i]}px">${cur
            ? `${place}<button type="button" class="jn-b jn-go" data-le="start" data-id="${n.id}" data-node="${n.id}" aria-label="${esc(lab)}"><b>${esc(name)}</b><span>${IC("play")}${LL("Mulai", "Start")}</span></button>`
            : `<button type="button" class="jn-b" aria-expanded="${open}" data-node="${n.id}" aria-label="${esc(lab)}">${place || `<span class="jn-i">${done ? IC("check") : ""}</span>`}<span class="jn-t">${esc(name)}</span></button>`}
            ${open ? `<div class="jn-pop"><b>${esc(name)}</b><p>${esc(info)}</p><button type="button" class="pill ${btn[0]}" data-le="start" data-id="${n.id}">${IC(btn[1])}${btn[2]}</button></div>` : ""}
          </li>`;
      };
      const unit = (x, k) => {
        const on = k === here, fin = x.ns.every(n => L.done[n.id]), c = on && nx ? x.ns.indexOf(nx) : -1, n = x.ls.length, last = k === p.st.length - 1, G = letak(x, c, k);
        // bagian jalan yang sudah dilewati: sampai titik yang sedang dijalani, atau sampai titik terakhir yang selesai berurutan
        const ruas = G.P.slice(1).map((q, i) => kelok(G.P[i], q)), lulus = x.ns.findIndex(q => !L.done[q.id]), sampai = c >= 0 ? c + 1 : fin ? n + 1 : lulus, keluar = last ? "" : kelok([XP, G.base - 6], [76, G.H + 16]);
        const jalan = `<svg class="jl" viewBox="0 0 100 ${G.H}" preserveAspectRatio="none" style="height:${G.H}px" aria-hidden="true"><path d="${ruas.join("")}${keluar}"/>${sampai > 0 ? `<path class="ok" d="${ruas.slice(0, sampai).join("")}${fin ? keluar : ""}"/>` : ""}</svg>`;
        const wz = c < 0 ? "" : `<div class="lu-wz${c === n ? " rev" : c % 2 ? " ka" : " ki"}" style="top:${c === n ? G.base + 6 : G.Y[c]}px" data-vo="main" data-say="${VO.pick("start", isFresh() ? 0 : 2)}">${VO.btn(isFresh() ? "hi" : POSES[k % POSES.length], "", 108)}</div>`;
        return `<section class="lu${on ? " here" : fin ? " fin" : ""}${x.ns.some(n => n.id === sel) ? " pop" : ""}" id="${x.id}" aria-labelledby="${x.id}-h">
          <header class="lu-b"><div><p>${LL(`Unit ${k + 1} dari ${p.st.length}`, `Unit ${k + 1} of ${p.st.length}`)}</p><h2 id="${x.id}-h" tabindex="-1">${esc(x.title)}</h2></div><button type="button" class="lu-l" data-sheet="units" aria-haspopup="dialog" aria-label="${LL("Lihat semua unit di peta", "See all units on the map")}" title="The Big Picture">${IC("map")}</button></header>
          <div class="lu-w" style="height:${G.H}px">${jalan}${on ? `<div class="lxs" id="lx"></div>` : ""}<ol class="lu-ol">${x.ns.map((q, i) => node(q, i, G)).join("")}</ol>${wz}</div></section>`;
      };
      const up = JP[JP.indexOf(p) + 1];
      $("#lpath").innerHTML = p.st.map(unit).join("") + (up ? `<section class="jalur-end"><p>${LL("Tingkat berikutnya", "Next level")}</p><h2>${esc(up.title)}</h2><p>${esc(up.line)}</p><button type="button" class="pill light" data-tier="${up.id}">${LL("Lihat isinya", "Take a look")}${IC("arrow-right")}</button></section>` : "");
      // judul pelajaran yang tertimpa kotak keterangan disembunyikan, supaya tidak mengintip setengah
      const pop = $("#lpath .jn-pop"); if (pop) { const k = pop.getBoundingClientRect(); for (const t of $("#lpath").querySelectorAll(".jn-t")) { const r = t.getBoundingClientRect(); if (r.bottom > k.top && r.top < k.bottom && r.right > k.left && r.left < k.right) t.style.visibility = "hidden"; } }
      const moved = nowId !== (nx ? nx.id : ""); nowId = nx ? nx.id : "";
      renderExtras(); renderTop(); watchNow();
      return moved;
    };
    // sesudah satu pelajaran selesai, Wizlet berjalan dari titik tadi ke titik berikutnya
    const melangkah = () => {
      const w = $("#lpath .lu.here .lu-wz"), nx = nextNode(); if (!w || !nx || reduceMotion() || !w.animate) return;
      const x = stageWith(nx.id), c = x.ns.indexOf(nx), G = letak(x, c, viewed().st.indexOf(x)), [a, b] = [G.P[c], G.P[c + 1]], W = w.parentElement.clientWidth / 100, K = [];
      for (let i = 0; i <= 16; i++) { const t = i / 16, s = t * t * (3 - 2 * t); K.push({ translate: `${((a[0] - b[0]) * (1 - s) * W).toFixed(1)}px ${((a[1] - b[1]) * (1 - t) - (i % 2 ? 5 : 0)).toFixed(1)}px` }); }
      w.firstElementChild.animate(K, { duration: 1100, delay: 350, fill: "backwards" });
    };
    // tombol kembali: muncul saat pelajaran berikutnya tidak terlihat di layar
    let nowIO = null;
    const watchNow = () => {
      const b = $("#lnow"), c = $("#lpath .jn.cur .jn-b"); if (nowIO) nowIO.disconnect(); nowIO = null;
      const show = up => { b.hidden = false; b.innerHTML = IC(up ? "arrow-up" : "arrow-down"); };
      b.setAttribute("aria-label", LL("Kembali ke pelajaranmu", "Back to your lesson")); b.title = b.getAttribute("aria-label");
      if (!nowId) { b.hidden = true; return; }
      if (!c) return show(JP.indexOf(activePath()) < JP.indexOf(viewed()));
      nowIO = new IntersectionObserver(([e]) => { if (e.isIntersecting || !e.rootBounds) b.hidden = true; else show(e.boundingClientRect.top < innerHeight / 2); }, { rootMargin: `-${topbar.offsetHeight + 60}px 0px -${mqTab.matches ? 90 : 0}px 0px` });
      nowIO.observe(c);
    };
    const scrollY1 = (y, smooth) => scrollTo({ top: Math.max(0, Math.round(y)), behavior: smooth && !reduceMotion() ? "smooth" : "instant" });
    const unitY = u => u === $("#lpath").firstElementChild ? 0 : u.getBoundingClientRect().top + scrollY - topbar.offsetHeight;
    const toNow = smooth => {
      if (viewed() !== activePath()) { viewLv = ""; sel = null; renderPath(); }
      const c = $("#lpath .jn.cur .jn-b"); if (!c) return scrollY1(0, smooth);
      const y = unitY(c.closest(".lu")), r = c.getBoundingClientRect(), low = r.bottom + scrollY + 24 - (innerHeight - (mqTab.matches ? 90 : 0));
      scrollY1(low > y ? r.top + scrollY - innerHeight * .42 : y, smooth);
    };
    window.TL_NOW = toNow;
    // The Big Picture: semua unit di tingkat ini sebagai tempat di satu kota; yang sudah selesai berwarna
    const renderUnits = () => {
      const p = viewed(), nx = nextNode(), cs = nx && stageWith(nx.id), done = x => x.ns.every(n => L.done[n.id]), N = p.st.length, T = 124, X = i => (i % 2 ? 76.5 : 23.5), kini = p.st.indexOf(cs);
      const ruas = p.st.slice(1).map((_, i) => `M${X(i)} ${i * T + 102}C${X(i)} ${i * T + 186} ${X(i + 1)} ${i * T + 122} ${X(i + 1)} ${i * T + T + 102}`), lulus = p.st.findIndex(x => !done(x)), sampai = kini >= 0 ? kini : lulus < 0 ? N : lulus - 1;
      $("#lunits-n").textContent = LL(`${p.title} · ${p.st.filter(done).length} dari ${N} tempat sudah jadi`, `${p.title} · ${p.st.filter(done).length} of ${N} places built`);
      $("#lunits").innerHTML = `<li class="ul-j" role="presentation"><svg class="jl" viewBox="0 0 100 ${N * T}" preserveAspectRatio="none" style="height:${N * T}px" aria-hidden="true"><path d="${ruas.join("")}"/>${sampai > 0 ? `<path class="ok" d="${ruas.slice(0, sampai).join("")}"/>` : ""}</svg></li>` + p.st.map((x, k) => { const d = x.ls.filter(n => L.done[n.id]).length, fin = done(x), on = x === cs, sub = !on ? "" : !d ? LL("Kamu di sini", "You are here") : d === x.ls.length ? LL("Tinggal ulangannya", "Just the review left") : LL(`${d} dari ${x.ls.length} pelajaran`, `${d} of ${x.ls.length} lessons`);
        return `<li><button type="button" class="ul-b${fin ? " fin" : ""}${k % 2 ? " ka" : ""}" data-unit="${x.id}"${on ? ' aria-current="true"' : ""} aria-label="${esc(`Unit ${k + 1}: ${x.title}${fin ? LL(", selesai", ", done") : sub ? `, ${sub}` : ""}`)}">${window.KOTA(x.id.slice(4), fin)}${on ? VO.svg("hi", "ul-wz", 72) : ""}<span class="ul-x"><b>${esc(x.title)}</b>${sub ? `<em>${sub}</em>` : ""}</span></button></li>`; }).join("");
    };
    const renderIdeas = () => {
      const ap = activePath();
      $("#idegrid").innerHTML = JP.map(p => { const [d, t] = progOf(p), on = p === ap;
        return `<li class="tpc${on ? " on" : ""}${d === t ? " fin" : ""}"><button type="button" data-tier="${p.id}"${p === viewed() ? ' aria-current="true"' : ""}>
          <span class="tpc-ic">${IC(d === t ? "check" : p.icon)}</span><span class="tpc-t"><b>${esc(p.title)}</b><em>${esc(p.line)}</em></span>
          <span class="tpc-f"><span class="tpc-bar" aria-hidden="true"><i style="width:${Math.round(d / Math.max(1, t) * 100)}%"></i></span><small>${d === t ? LL("Tamat", "Done") : d ? LL(`${d} dari ${t} pelajaran`, `${d} of ${t} lessons`) : on ? LL("Mulai di sini", "Start here") : LL(`${t} pelajaran`, `${t} lessons`)}</small></span>
        </button></li>`; }).join("");
    };
    // dibuka dari lembar, History, Today's Read, dan Games: tampilkan tingkatnya, lalu gulir ke unitnya
    const showStage = x => {
      const p = JP.find(q => q.st.includes(x)); if (!p) return;
      closeSheet(true); goPane("belajar", { scroll: false }); viewLv = p.id; sel = null; renderPath();
      requestAnimationFrame(() => { const u = document.getElementById(x.id); scrollY1(unitY(u)); u.querySelector("h2").focus({ preventScroll: true }); });
    };
    const showTier = id => { const p = JP.find(x => x.id === id); if (!p) return; sfx("tap"); if (p === activePath()) { closeSheet(true); return toNow(); } showStage(p.st.find(x => x.ns.some(n => !L.done[n.id])) || p.st[0]); };
    window.TL_SHOW = {
      idea: id => { const x = STS.find(s => s.id === "bab-" + id); if (x) showStage(x); },
      unit: ui => { const u = LE.units[ui], x = u && stageWith(u.lessons[0].id); if (x) showStage(x); }
    };
    $("#idegrid").addEventListener("click", ev => { const a = ev.target.closest("[data-tier]"); if (a) showTier(a.dataset.tier); });
    $("#lunits").addEventListener("click", ev => { const a = ev.target.closest("[data-unit]"); if (a) { sfx("tap"); showStage(STS.find(x => x.id === a.dataset.unit)); } });
    $("#lnow").addEventListener("click", () => { sfx("tap"); toNow(true); });
    const renderLearn = () => renderPath();
    renderLearn(); renderPlan(); renderStreak();
    // berita dimuat sesudah file ini, dan tinggi banner bisa berubah saat hurufnya selesai dimuat
    document.addEventListener("DOMContentLoaded", () => { renderExtras(); if (SHEETOF[location.hash.slice(1)]) openSheet(SHEETOF[location.hash.slice(1)]); });
    addEventListener("tl:pane", e => { if (e.detail === "belajar") renderExtras(); });
    if (curPane === "belajar") { toNow(); let moved = false; addEventListener("wheel", () => { moved = true; }, { once: true, passive: true }); addEventListener("touchmove", () => { moved = true; }, { once: true, passive: true }); if (document.fonts) document.fonts.ready.then(() => { if (!moved && curPane === "belajar" && !shOpen && scrollY) toNow(); }); }

    // ---- pemutar pelajaran
    const ov = $("#lesson");
    let S = null;
    const makeWhen = s => {
      const it = evT(s.event); if (!it) return null;
      const v = it.date.y;
      return { ...s, q: `Tahun berapa: ${it.title}?`, opts: near(v, 4, Math.max(5, Math.min(40, Math.abs(v) / 30)), x => x !== 0 && x <= TODAY.y).map(x => ({ label: yr(x), ok: x === v })), why: `${it.title}: ${fmtWhen(it)}.`, it };
    };
    const bare = t => t.replace(/[.,?!]/g, "");
    const prep = s => {
      if (s.t === "when") return makeWhen(s);
      s = { ...s, _src: s._src || s };
      if (s.t === "pick" || s.t === "blank") return { ...s, opts: shuffle(s.opts.map((o, i) => ({ label: o, ok: i === 0, n: i }))) };
      if (s.t === "tf") return { ...s, opts: [{ label: "Benar", ok: s.a === true, g: "circle-check" }, { label: "Salah", ok: s.a === false, g: "circle-x" }] };
      if (s.t === "match") return { ...s, left: shuffle(s.pairs.map((p, i) => ({ i, label: p[0] }))), right: shuffle(s.pairs.map((p, i) => ({ i, label: p[1], sub: p[2] }))), gotL: [], gotR: [], mis: 0 };
      // kartu kata tanpa tanda baca (seperti kartu kata biasa); penilaian juga mengabaikan tanda baca
      // kata awal (fix) sudah terisi; sisanya jadi kartu, ditambah pengecoh. need = jumlah kartu yang harus dipakai.
      if (s.t === "build") { const all = s.a.split(" "), f = s.fix || 0, ws = [...all.slice(f), ...(s.x || [])].map(bare); return { ...s, head: all.slice(0, f).join(" "), need: all.length - f, tiles: shuffle(ws.map((w, i) => ({ i, w }))), seq: [] }; }
      // chain: susun sebab-akibat, ditulis dalam urutan yang benar
      if (s.t === "order" && s.chain) { const its = s.chain.map((title, i) => ({ id: "c" + i, title, t: i, chain: true })); let pool = shuffle([...its]); if (pool.every((x, i) => x.t === i)) pool.reverse(); return { ...s, its, pool, seq: [] }; }
      if (s.t === "order") { const its = eraHints(s._src, s.items.map(evT).filter(Boolean)); return { ...s, its, pool: shuffle([...its]), seq: [] }; }
      return { ...s };
    };
    // ---- kalimat sehari-hari untuk setiap kartu (mudah.js) dan arti kata yang baru pertama kali muncul
    let mudahP = null;
    const VER = ((document.querySelector('script[src^="app.js"]') || {}).src || "").match(/\?.*$/)?.[0] || "";
    const muatJs = f => new Promise(ok => { const js = document.createElement("script"); js.src = f + VER; js.onload = () => ok(true); js.onerror = () => { js.remove(); ok(false); }; document.head.appendChild(js); });
    const lengkap = () => !!(window.MUDAH && window.RINGKAS && window.SIM);
    const muatMudah = () => lengkap() ? Promise.resolve() : mudahP || (mudahP = Promise.all([window.MUDAH || muatJs("mudah.js"), window.RINGKAS || muatJs("ringkas.js"), window.SIM || muatJs("sims.js")]).then(x => { if (x.includes(false)) mudahP = null; }));
    const SIDE = window.TL_LANG === "en" ? 1 : 0;
    // mudah.js: "Indonesia¦English¦ekspresi"; Wizlet membacakan semuanya, dan kalimat yang sedang dibaca menyala
    const easyOf = (s, n = SIDE) => { if (s.say) return s.say.split("¦")[n]; const [l, k] = String(s.key || "").split(":"), t = ((window.MUDAH || {})[l] || {})[k]; return t ? t.split("¦")[n] : ""; };
    // ringkas.js: [Indonesia, Inggris, gambar halaman kata baru atau gambar soal, gambar halaman pertama atau gambar tiap pilihan, istilah, istilah Inggris, "1" = rinciannya selalu ikut]
    const rk = s => { const [l, k] = String(s.key || "").split(":"), t = s.rk || ((window.RINGKAS || {})[l] || {})[k]; return t ? t.split("¦").map((x, i) => i > 1 && x.includes("/") ? x.split("/")[SIDE] : x) : []; }; // "a/b": a untuk Indonesia, b untuk Inggris
    const gb = (n, v) => window.GAMBAR ? GAMBAR.svg(n, "", v) : "", gbs = t => (t || "").split(" ").filter(Boolean).map(gb).join("");
    // kunci ucapan Wizlet untuk satu langkah: kartu punya kalimatnya sendiri, soal memakai ajakan singkat sesuai jenisnya
    // SOAL: level yang pertanyaannya sudah direkam (Indonesia, Inggris); di level lain Wizlet cuma menyebut ajakannya
    const SOAL = LL(["beginner", "intermediate", "advanced"], ["beginner", "intermediate", "advanced"]), lvOf = s => { const id = String(s.key || "").split(":")[0], p = pathWith(id); return id && p.st.some(x => x.ns.some(n => n.id === id)) ? p.id : ""; }, dibaca = s => SOAL.includes(lvOf(s));
    const sayKey = (s, i) => s.t === "card" || s.guess || dibaca(s) ? String(s.key || "").replace(":", "-") : VO.pick(s.t, S.vr + i);
    // halaman Rinciannya: Wizlet menyebut intinya dan nama istilahnya (scripts/suara/rinci.json). RINCI: level yang sudah direkam (Indonesia, Inggris).
    const RINCI = LL(["beginner", "intermediate", "advanced"], ["beginner", "intermediate", "advanced"]), sayMore = s => RINCI.includes(lvOf(s)) ? sayKey(s) + "r" : sayKey(s);
    // kata yang mungkin baru: bentuk yang tertulis di layar -> { id, term, arti }
    let KT = null;
    const kataAll = () => {
      if (KT || !window.KATA) return KT;
      const m = new Map(), rows = window.KATA.map(k => ({ id: k[0], term: k[SIDE], arti: k[2 + SIDE], more: k[4 + SIDE] })).filter(x => x.term !== "-" || !x.arti);
      const stem = w => (w.toLowerCase().match(/[\p{L}\d]+/gu) || []).filter(x => x.length > 1).map(x => x.slice(0, 4));
      // bentuk lain dari Glossary hanya dipakai kalau mirip dengan istilahnya, supaya kata di kotak selalu terlihat di kartunya
      for (const x of rows) { const g = GL.find(y => y.term === x.term); if (g) for (const a of [g.term, ...g.alias]) if (!COMMON.has(a.toLowerCase()) && stem(a).some(y => stem(x.term).includes(y))) m.set(a.toLowerCase(), x); }
      for (const x of rows) for (const a of (x.more || "").split(";")) if (a && a !== "-") m.set(a.toLowerCase(), x);
      return KT = { m, re: new RegExp("(?<![\\p{L}\\d])(" + [...m.keys()].sort((a, b) => b.length - a.length).map(reEsc).join("|") + ")(?![\\p{L}\\d])", "giu") };
    };
    const kataIn = t => { const K = kataAll(); return K ? [...new Set([...t.matchAll(K.re)].map(([w]) => { const x = K.m.get(w.toLowerCase()); return x && /^[A-Z]{2,}$/.test(x.term) && w.length === x.term.length && w !== x.term ? null : x; }))].filter(x => x && x.arti) : []; }; // singkatan harus sama besar-kecilnya: LPS bukan "LPs"
    const isNew = x => !S.kata.has(x.id) && (+L.kata[x.id] || 0) < 3; // sudah tiga kali dijelaskan: tidak perlu diulang lagi
    const showKata = xs => { for (const x of xs) { S.kata.add(x.id); L.kata[x.id] = (+L.kata[x.id] || 0) + 1; } return xs; };
    const kataBox = xs => xs.length ? `<div class="le-kata"><p class="le-gh">${IC("book-marked")}<b>${LL("Kata baru", "New words")}</b></p><dl>${xs.map(x => `<div><dt>${esc(x.term)}</dt><dd>${esc(x.arti)}</dd></div>`).join("")}</dl></div>` : "";
    const cardKata = s => {
      if (s._kata) return s._kata;
      const rows = [...(s.list || []).map(x => x[1]), ...(s.vs ? [s.vs.a[1], s.vs.b[1]] : [])].map(x => String(x).toLowerCase());
      const t = [s.title, s.lead || "", ...s.text, s.flow ? [s.flow.h || "", ...s.flow.s.map(x => x[1])].join(" ") : "", ...(s.list || []).flatMap(x => x.slice(1)), ...(s.vs ? [s.vs.a, s.vs.b].flatMap(x => x.slice(1)) : []), ...(s.calc ? [s.calc.h || "", ...s.calc.rows.flatMap(x => [x[0], x[3] || ""]), s.calc.note || ""] : []), ...(s.post || []), s.ex || "", s.tip || ""].join(" \n ");
      // yang artinya sudah tertulis di kartu itu sendiri ("Pokok: uang yang...") tidak diulang di kotak
      const told = x => rows.some(y => y === x.term.toLowerCase() || y === x.term.toLowerCase() + "s") || t.toLowerCase().includes(x.term.toLowerCase() + ": ");
      const all = kataIn(t).filter(isNew), rate = all.some(x => x.id === "Suku bunga"); for (const x of all) if (told(x)) S.kata.add(x.id);
      return s._kata = showKata(all.filter(x => !told(x) && !(rate && x.id === "Bunga")).slice(0, 3)); // "bunga" dan "suku bunga" cukup satu
    };
    // bantuan di soal: kata sulit yang belum sempat dijelaskan. Tidak ditampilkan kalau artinya bisa membocorkan jawaban.
    const askKata = s => {
      if (s._kata) return s._kata;
      const ws = t => new Set((String(t).toLowerCase().match(/\p{L}{4,}/gu) || []));
      const labs = (s.opts || []).map(o => o.label), leak = x => { const a = ws(x.arti), hit = t => [...ws(t)].filter(w => a.has(w)).length; return labs.some(o => hit(o) >= 1 || kataIn(o).includes(x)) || hit(s.q) >= 2; };
      const def = /\b(apa itu|artinya|arti dari|berarti|disebut|namanya|sebenarnya|means?|called|what is|really)\b/i.test(s.q) || (s.t === "tf" && /^.{3,40}? (adalah|is an?|are) /.test(s.q));
      return s._kata = def ? [] : showKata(kataIn(s.q).filter(isNew).filter(x => !leak(x)).slice(0, 2));
    };
    window.TL_KATA = term => (S && window.KATA ? (window.KATA.find(k => k[SIDE] === term) || [])[2 + SIDE] || "" : "");
    // soal yang salah diulang di akhir pelajaran, tetapi sebelum kartu penutupnya
    const ulang = st => { const q = S.queue; let z = q.length; while (z - 1 > S.i && q[z - 1].t === "card") z--; q.splice(z, 0, st); };
    const lessonSteps = l => l.steps.map((s, i) => ({ ...s, key: stepKey(l, i), _src: s }));
    const start = (kind, id) => {
      closeSheet(true);
      let steps = [], title = "", xp = 10, node = null;
      if (kind === "lesson") { node = nodes.find(n => n.id === id); title = node.title; steps = lessonSteps(node.l); xp = L.done[id] ? 5 : 10; }
      if (kind === "review") { node = nodes.find(n => n.id === id); title = node.title; steps = shuffle(qsOf(node.u.lessons)).slice(0, 10); xp = L.done[id] ? 5 : 20; }
      if (kind === "practice") {
        title = "Review";
        const due = shuffle(dueKeys()).slice(0, 10).map(findStep).filter(Boolean);
        const miss = L.miss.map(findStep).filter(Boolean).filter(m => !due.some(d => d.key === m.key)).slice(0, Math.max(0, 10 - due.length));
        const have = [...due, ...miss];
        const doneLs = nodes.filter(n => n.kind === "lesson" && L.done[n.id]).map(n => n.l);
        const fill = shuffle(qsOf(doneLs).filter(s => !have.some(m => m.key === s.key)));
        steps = shuffle([...have, ...fill.slice(0, Math.max(0, 8 - have.length))]);
        xp = 10;
      }
      // Price Stories (barang.js): id berisi satu cerita utuh. Tidak menyentuh jalur belajar: tanpa catatan soal salah.
      const story = kind === "story" ? id : null;
      if (story) { title = story.title; steps = story.steps; xp = story.done ? 2 : 5; id = story.id; }
      steps = steps.map(prep).filter(Boolean);
      if (!steps.length) return;
      const meta = kind === "lesson" ? META[id] : null;
      S = { kind, id, node, story, path: pathWith(id), title, xp, queue: steps, base: steps.length, i: 0, prog: 0, pct: 0, mistakes: 0, asked: 0, requeued: new Set(), graded: new Set(), vr: Math.floor(Math.random() * 40), t0: Date.now(), phase: meta ? "intro" : "ask", pick: null, seen: new Set(), kata: new Set(), kal: 0, meta };
      if (ov.hidden) sfx("open");
      ov.hidden = false; document.body.classList.add("lock");
      if (meta) drawIntro(); else drawStep();
      // review dibuka langsung ke soal: gambarnya menyusul begitu ringkas.js selesai dimuat
      const me = S; if (!lengkap()) muatMudah().then(() => { if (S === me && !meta && !S.i && S.phase === "ask" && S.pick == null) drawStep(); });
      ov.querySelector(".le-x")?.focus();
    };
    let usaiSorak = null; // layar "semua benar" yang sedang tampil
    const close = () => { if (usaiSorak) usaiSorak(true); if (!ov.hidden) sfx("close"); ov.hidden = true; ov.innerHTML = ""; document.body.classList.remove("lock"); S = null; VO.reset(); sel = null; if (renderLearn() && curPane === "belajar") { toNow(true); melangkah(); } };
    const talkEl = () => ov.hidden ? null : ov.querySelector(".le-in"), talk = delay => VO.auto(talkEl, delay);
    const say = (mood, bub) => `<div class="le-say${bub.replace(/<[^>]+>/g, "").length > 84 ? " panjang" : ""}">${WZB(mood)}${bub}</div>`;
    const shell = (body, foot, line) => {
      const to = Math.min(100, S.prog / S.base * 100), st = S.story || S.kind === "practice" ? null : stageWith(S.id), pos = v => `calc(${v}% + ${(18 - v * .36).toFixed(1)}px)`;
      ov.innerHTML = `<div class="le-top"><button type="button" class="ibtn le-x" data-le="close" aria-label="Keluar dari pelajaran">${IC("x")}</button>
        <div class="le-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(to)}" aria-label="Kemajuan pelajaran"><i style="width:${S.pct}%"></i><span class="le-jalan" style="left:${pos(S.pct)}" aria-hidden="true">${VO.svg("hi", "", 36)}</span></div>${st ? window.KOTA(st.id.slice(4), st.ns.every(n => L.done[n.id])) : ""}<button type="button" class="ibtn tbsound le-snd" data-le="sound" data-sfx="none" aria-pressed="${window.SFX.on}" aria-label="${window.SFX.on ? "Matikan suara" : "Nyalakan suara"}">${IC("volume-2", "i-von")}${IC("volume-x", "i-voff")}</button></div>
        <div class="le-stage"><div class="le-in" data-vo="main" data-say="${line}" data-vk="${S.i}${/^sim/.test(line) ? "s" : S.phase === "ask" ? "" : "f"}">${body}</div></div>${foot}`;
      // Wizlet berjalan dari tempatnya tadi ke kemajuan yang baru
      if (to !== S.pct) { const b = ov.querySelector(".le-bar"); void b.offsetWidth; b.firstElementChild.style.width = `${to}%`; b.lastElementChild.style.left = pos(to); S.pct = to; }
      // istilah yang tidak boleh terpotong baris bisa lebih lebar dari ruang di samping Wizlet: hurufnya mengecil secukupnya
      const q = ov.querySelector(".le-say .le-bub"); if (q && q.scrollWidth > q.clientWidth + 1) q.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(q).fontSize) * q.clientWidth / q.scrollWidth * 10) / 10}px`;
      // soal yang tidak muat di layar dirapatkan bertahap, supaya semua pilihannya terlihat tanpa menggulir
      const tanya = S.phase === "ask" && ov.querySelector(".le-tanya"), layar = ov.querySelector(".le-stage");
      if (tanya) for (const k of ["rapat", "rapat2"]) if (layar.scrollHeight > layar.clientHeight + 1) tanya.classList.add(k);
      if (window.SCENE) window.SCENE.mount(ov);
      if (window.SIM) window.SIM.mount(ov);
    };
    const footHtml = (label, enabled, fb = "") => `<div class="le-foot${S.phase === "ask" || S.phase === "intro" ? "" : ` ${S.phase}`}"><div class="le-fin">${fb}<button type="button" class="pill dark le-go" data-le="go" ${enabled ? "" : "disabled"}>${label}</button></div></div>`;
    const optBtn = (o, i, extra = "") => {
      const st = S.phase === "ask" ? (S.pick === i ? " sel" : "") : o.ok ? " right" : S.pick === i && S.phase !== "see" ? " wrong" : " dim";
      return `<button type="button" class="le-opt${st}${extra}" data-opt="${i}" ${S.phase === "ask" ? "" : "disabled"}><kbd>${i + 1}</kbd>${o.g ? gb(o.g) : ""}<span>${esc(o.label)}</span></button>`;
    };
    // layar pembuka: tempat yang sedang dibangun, judul, dan lamanya
    const drawIntro = () => {
      const hello = VO.pick("start", Object.keys(L.done).length + 1), st = stageWith(S.id);
      shell(`<div class="le-buka"><div class="le-tempat">${st ? window.KOTA(st.id.slice(4), true) : ""}${WZB(VO.mood(hello), "wz-b", 120)}</div><h2 class="le-h">${esc(S.title)}</h2><p class="le-meta">${IC("clock")}${LL("3 menit", "3 minutes")}</p></div>`,
        `<div class="le-foot"><div class="le-fin"><span></span><button type="button" class="pill dark le-go" data-le="go">${IC("play")}Mulai</button></div></div>`, hello);
      talk(420);
    };
    // ---- kartu konsep: ilustrasi, angka ditebalkan, dan blok terstruktur (daftar, alur, hitungan, perbandingan)
    // Ilustrasi kartu: s.art kalau ada; kalau tidak, ditebak dari kata kunci judul; terakhir ikon pelajaran atau unit.
    // Angka penting (rupiah, dolar, persen) ditebalkan supaya mata langsung menangkapnya; hanya di teks, tidak di dalam tag.
    const NUMRE = /(Rp\s?\d(?:[.,]?\d)*(?:\s(?:ribu|juta|miliar|triliun|thousand|million|billion|trillion)\b)?|\d(?:[.,]?\d)*(?:–\d(?:[.,]?\d)*)?\s?(?:persen|percent|%)|\d(?:[.,]?\d)*\s(?:juta|miliar|triliun)\s(?:dolar|rupiah))/g;
    const emph = html => html.split(/(<[^>]+>)/).map(x => x.startsWith("<") ? x : x.replace(NUMRE, '<span class="le-num">$1</span>')).join("");
    const GI = n => gb(n) || IC(n); // gambar berwarna, atau ikon garis kalau gambarnya belum ada
    const rich = (str, used) => emph(gloss(str, used));
    const tipHtml = (s, used) => s.tip ? `<div class="le-tip"><span class="le-tic" aria-hidden="true">${IC("smile")}</span><div><b>Intinya</b><p>${rich(s.tip, used)}</p></div></div>` : "";
    // Price Stories: 100 koin (5 baris isi 20), diwarnai per bagian; di bawahnya siapa yang menerimanya
    const splitHtml = sp => { let n = 0;
      return `<div class="le-blk le-split"><div class="le-koin" aria-hidden="true">${sp.rows.flatMap(([role, , , , c]) => Array.from({ length: c }, () => `<i class="pr-${role}" style="--i:${n++}"></i>`)).join("")}</div>
        <ul>${sp.rows.map(([role, ic, b, t, c], k) => `<li style="--i:${k}"><span class="le-lic pr-${role}" aria-hidden="true">${GI(ic)}</span><div><b>${esc(b)}</b><span>${esc(t)}</span></div><strong>${c}<small>${LL("koin", c === 1 ? "coin" : "coins")}</small></strong></li>`).join("")}</ul>
        <p class="le-note">${esc(sp.note)}</p></div>`; };
    // Kartu penutup pelajaran inti (dunia.js): Indonesia dan dua negara lain sebagai batang angka
    const duniaHtml = d => { const top = d.max || Math.max(...d.rows.map(r => r[2]));
      return `<div class="le-dn"><p class="le-bh">${esc(d.h)}</p><div class="sim-bars">${d.rows.map(([b, t, n, v], k) => `<div class="sim-b${k ? "" : " id"}" style="--i:${k}"><span class="sim-l"><b>${esc(b)}</b>${t ? `<small>${esc(t)}</small>` : ""}</span><span class="sim-v">${esc(v)}</span><span class="sim-t" aria-hidden="true"><i style="width:${Math.max(2, Math.round(n / top * 100))}%"></i></span></div>`).join("")}</div>
        <p class="le-cn">${d.note ? `${esc(d.note)} ` : ""}${d.year ? `${esc(d.year)}. ` : ""}${LL("Sumber", "Source")}: ${d.src.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}</a>`).join(", ")}</p></div>`; };
    const blocksHtml = (s, used) => {
      let h = "";
      if (s.dunia) h += duniaHtml(s.dunia);
      if (s.list) h += `<ul class="le-list${s.list.every(x => !x[2]) ? " mini" : s.list.length > 5 ? " tight" : ""}">${s.list.map(([ic, b, t], n) => `<li style="--i:${n}"><span class="le-lic" aria-hidden="true">${GI(ic)}${s.num ? `<i>${n + 1}</i>` : ""}</span><div><b>${esc(b)}</b>${t ? `<span>${rich(t, used)}</span>` : ""}</div></li>`).join("")}</ul>`;
      if (s.split) h += splitHtml(s.split);
      if (s.flow) h += `<div class="le-blk le-flow">${s.flow.h ? `<p class="le-bh">${esc(s.flow.h)}</p>` : ""}<ol>${s.flow.s.map(([ic, t, tone], n) => `<li class="${tone || ""}" style="--i:${n}"><span class="le-fic" aria-hidden="true">${GI(ic)}</span><p>${rich(t, used)}</p></li>`).join("")}</ol></div>`;
      if (s.vs) h += `<div class="le-vs">${[s.vs.a, s.vs.b].map(([ic, b, t], n) => `<div class="${n ? "b" : "a"}" style="--i:${n}"><span class="le-vic" aria-hidden="true">${GI(ic)}</span><b>${esc(b)}</b><p>${rich(t, used)}</p></div>`).join(`<span class="le-vsx" aria-hidden="true">vs</span>`)}</div>`;
      if (s.calc) h += `<div class="le-blk le-calc">${s.calc.h ? `<p class="le-bh">${IC("calculator")}${esc(s.calc.h)}</p>` : ""}<dl>${s.calc.rows.map(([k, v, kind, sub], n) => `<div class="${kind || ""}" style="--i:${n}"><dt>${esc(k)}${sub ? `<small>${esc(sub)}</small>` : ""}</dt><dd>${/\bup\b/.test(kind) ? IC("trending-up") : /\bdown\b/.test(kind) ? IC("trending-down") : ""}${esc(v)}</dd></div>`).join("")}</dl>${s.calc.note ? `<p class="le-cn">${rich(s.calc.note, used)}</p>` : ""}</div>`;
      if (s.post) h += s.post.map(p => `<p class="le-post">${rich(p, used)}</p>`).join("");
      return h;
    };
    // ilustrasi bergerak (anim.js): kartu memakai adegannya sendiri, kecuali sudah tampil di kartu sebelumnya dalam pelajaran yang sama;
    // soal memakai adegan dari kartu konsep terdekat sebelumnya, menggantikan gambar soalnya setelah dijawab.
    // Soal Urutkan: kejadian yang belum dibahas di kartu pelajarannya (tahun dan namanya tidak disebut) diberi perkiraan zaman,
    // supaya pemula tidak dipaksa menebak hal yang belum pernah diajarkan.
    const ORD_STOP = new Set("pertama setelah sampai dengan untuk dalam menjadi tahun negara dunia besar".split(" "));
    const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
    const eraOf = y => window.TL_LANG === "en" ? (y < 0 ? "BC" : y < 1800 ? `${ord(Math.floor((y - 1) / 100) + 1)} century` : `${Math.floor(y / 10) * 10}s`) : y < 0 ? "sebelum Masehi" : y < 1800 ? `abad ke-${Math.floor((y - 1) / 100) + 1}` : `${Math.floor(y / 10) * 10}-an`;
    const eraHints = (src, its) => {
      const l = lessonOf(src); if (!l) return its;
      const txt = l.steps.filter(x => x.t === "card").map(x => JSON.stringify({ ...x, see: undefined })).join(" ").toLowerCase();
      const known = it => { if (txt.includes(String(it.date.y))) return true;
        const w = it.title.toLowerCase().split(/[^\p{L}\d]+/u).filter(x => x.length >= 4 && !ORD_STOP.has(x));
        return w.length > 0 && w.filter(x => txt.includes(x.length > 6 ? x.slice(0, -2) : x)).length / w.length >= .6; };
      const out = its.map(it => known(it) ? it : { ...it, hint: eraOf(it.date.y) });
      // dua petunjuk yang sama tidak membantu mengurutkan: pakai tahunnya
      const dup = new Set(out.filter(it => it.hint && out.some(o => o !== it && o.hint === it.hint)));
      for (const it of dup) it.hint = `${window.TL_LANG === "en" ? "year" : "tahun"} ${yr(it.date.y)}`;
      return out;
    };
    const lessonOf = src => { for (const n of nodes) if (n.l && n.l.steps.includes(src)) return n.l; return null; };
    const sceneCard = s => {
      if (!window.SCENE) return "";
      const src = s._src || s, l = lessonOf(src);
      let k = SCENE.keyFor(src);
      if (k && l) { const i = l.steps.indexOf(src); if (l.steps.slice(0, i).some(x => x.t === "card" && SCENE.keyFor(x) === k)) k = null; }
      return k ? SCENE.html(k) : "";
    };
    const sceneQ = s => {
      if (!window.SCENE || S.phase === "ask" || S.story) return "";
      const src = s._src || s, l = lessonOf(src), k = SCENE.keyForQ(src, l ? l.steps : null);
      return k ? SCENE.html(k) : "";
    };
    // satu kalimat sekali tampil di sebelah Wizlet; titik di bawahnya menunjukkan sampai mana
    const kal = (t, mood) => { const n = VO.split(t).length; return `<div class="le-say le-ez le-kal">${WZB(mood)}<p class="le-bub" aria-live="polite">${VO.html(t, x => emph(esc(x)))}</p></div>${n > 1 ? `<p class="le-titik" aria-hidden="true">${"<i></i>".repeat(n)}</p>` : ""}`; };
    const kalimat = i => {
      const x = [...ov.querySelectorAll(".le-kal .wzsay")]; if (!S || !x[i]) return false;
      x.forEach((e, n) => e.classList.toggle("cur", n === i)); ov.querySelectorAll(".le-titik i").forEach((e, n) => e.classList.toggle("on", n === i));
      S.kal = Math.max(S.kal, i); return true;
    };
    document.addEventListener("tl:kalimat", ev => kalimat(ev.detail));
    const drawStep = () => {
      const s = S.queue[S.i];
      const unitIc = S.node ? S.node.u.icon : "brain";
      let body = "", ready = false, line = sayKey(s, S.i); const gu = new Set();
      const mood = () => s.guess && S.phase === "ask" ? easyOf(s, 2) : S.phase === "see" ? "wink" : S.phase === "ask" ? VO.mood(s.t === "card" ? line : VO.pick(s.t, S.vr + S.i)) : VO.mood(fk());
      // tanggapan: judulnya persis yang diucapkan Wizlet. Varian diputar bergiliran, jadi tidak pernah sama dua kali berturut-turut
      const okKey = n => VO.pick("ok", S.vr + n), badKey = n => VO.pick("bad", S.vr + n), fk = () => S.phase === "see" ? "tebak1" : S.phase === "ok" ? okKey(S.asked) : S.again && S.mistakes % 2 === 0 ? "again1" : badKey(S.asked);
      // pertanyaan yang dibacakan: tiap kalimatnya menyala saat diucapkan
      const ajak = S.phase === "ask" && s.t !== "card" && dibaca(s), baca = (t, f) => ajak ? VO.html(t, f) : f(t);
      // gambar soal di atas pertanyaannya; setelah dijawab berganti jadi adegan dari kartunya. Kalau tidak ada gambarnya, pilihannya yang bergambar.
      const Q = s.t === "card" ? [] : rk(s), qg = gbs(Q[2] || s.g), adegan = s.t === "card" ? "" : sceneQ(s), pilG = (Q[3] || "").split(" ");
      const panel = qg ? `<div class="le-gbr le-gbq">${adegan || `<div class="le-gbi">${qg}</div>`}</div>` : "";
      if (s.t === "card") {
        // Satu kartu: (1) gambarnya dan kalimat sehari-hari dari Wizlet, (2) nama istilahnya dan intinya, (3) kalau ada, ilustrasi yang bisa digeser.
        // Rinciannya (alur, daftar, contoh, asal nama) dibuka lewat tautan; ikut di alurnya hanya kalau ada soal yang menanyakan isinya.
        const used = new Set();
        // kalau kalimat sehari-harinya belum termuat (misalnya sedang offline), halaman 1 memakai s.lead atau kalimat pertama kartunya,
        // dan sisanya pindah ke halaman Rinciannya
        const sents = (s.text[0] || "").split(/(?<=[.!?:])\s+(?=[A-Z"'(])/);
        let lead = s.lead || sents[0], rest = s.lead ? s.text.slice() : [sents.slice(1).join(" "), ...s.text.slice(1)].filter(Boolean);
        if (!s.lead && /:$/.test(lead)) { rest.unshift(lead); lead = lead.replace(/:$/, "."); }
        const ez = easyOf(s);
        if (ez) { rest = s.lead ? [lead, ...rest] : s.text.slice(); }
        const face = easyOf(s, 2) || "hi";
        const used2 = new Set();
        const more = `${rest.map(p => `<p>${rich(p, used2)}</p>`).join("")}${blocksHtml(s, used2)}${s.ex ? `<div class="le-ex"><b>${IC("info")}Contoh</b><p>${rich(s.ex, used2)}</p></div>` : ""}${tipHtml(s, used2)}`;
        const sc = sceneCard(s), sim = s.sim && window.SIM ? SIM.html(s.sim) : "", R = rk(s), inti = R[SIDE] || "", istilah = R[4 + SIDE] || "", ikut = R[6] === "1";
        const one = S.story || s.dunia, satu = !!(ez && inti && !one); // cerita harga dan kartu negara lain cukup satu halaman
        S.pages = one ? ["main"] : ["main", ...(satu ? ["kata"] : []), ...(more && (!satu || ikut || S.dalam) ? ["more"] : []), ...(sim ? ["sim"] : [])];
        S.more = (S.sub || 0) < S.pages.length - 1; const pg = S.pages[S.sub || 0]; if (pg === "sim") line = "sim1"; else if (pg !== "main") line = sayMore(s);
        const judul = `<h2 class="sr">${esc(s.title)}</h2>`, gb1 = gbs(R[3]), ad2 = /^@/.test(R[2] || "") && window.SCENE ? SCENE.html(R[2].slice(1)) : ""; // "@nama": halaman keduanya adegan
        const head = (label, f) => `<div class="le-khead">${WZB(f, "wz-k", 60)}<div><p class="le-kind">${label}</p><h2 class="le-h">${esc(s.title)}</h2></div></div>`;
        body = S.story ? `<div class="le-satu"><h2 class="le-h">${esc(s.title)}</h2>${kal(ez, face)}<div class="le-card">${blocksHtml(s, used)}</div></div>`
          : s.dunia ? `<div class="le-satu">${judul}<div class="le-gbr le-gbd">${blocksHtml(s, used)}</div>${kal(ez, face)}</div>`
          : pg === "more" ? `${head(LL("Rinciannya", "The details"), face)}${ez ? kataBox(cardKata(s)) : ""}<div class="le-card">${more}</div>`
          : pg === "sim" ? `${head(LL("Coba sendiri", "Try it"), "wink")}${sim}`
          : pg === "kata" ? `<div class="le-satu"><div class="le-gbr${ad2 ? "" : " le-gbs"}">${ad2 || `<div class="le-gbi">${gbs(R[2])}</div>`}${istilah ? `<p class="le-baru">${LL("Kata baru", "New word")}</p><h2 class="le-istilah">${esc(istilah)}</h2>` : ""}</div>${istilah ? "" : judul}${kal(inti, "wink")}${more && !ikut ? `<button type="button" class="le-dalam" data-le="dalam">${LL("Baca rinciannya", "Read the details")}</button>` : ""}</div>`
          : `<div class="le-satu">${judul}${sc ? `<div class="le-gbr">${sc}</div>` : gb1 ? `<div class="le-gbr le-gbs"><div class="le-gbi">${gb1}</div></div>` : ""}${ez ? kal(ez, face) : `<div class="le-card le-main"><p>${rich(lead, used)}</p></div>`}</div>`;
        ready = true;
      } else if (s.t === "pick" || s.t === "when") {
        body = `${s.guess ? `<p class="le-kind">${LL("Tebak dulu", "Take a guess")}</p>` : ""}${panel}${say(mood(), `<h2 class="le-h le-bub">${s.guess ? VO.html(s.q) : baca(s.q, x => gloss(x, gu))}</h2>`)}
          ${s.it ? `<div class="le-face">${avatar(s.it, "leface")}</div>` : ""}
          <div class="le-opts">${s.opts.map((o, i) => optBtn({ ...o, g: pilG[o.n] }, i)).join("")}</div>`;
        ready = S.pick != null;
      } else if (s.t === "tf") {
        body = `${panel}<p class="le-kind">${ajak ? `<span class="wzsay"><span>${LL("Benar atau salah?", "True or false?")}</span></span>` : LL("Benar atau salah?", "True or false?")}</p>${say(mood(), `<blockquote class="le-quote le-bub">${baca(s.q, x => gloss(x, gu))}</blockquote>`)}
          <div class="le-opts two">${s.opts.map((o, i) => optBtn(o, i, " big")).join("")}</div>`;
        ready = S.pick != null;
      } else if (s.t === "blank") {
        const fill = S.pick != null ? `<span class="le-slot on${S.phase === "ask" ? "" : s.opts[S.pick].ok ? " right" : " wrong"}">${esc(s.opts[S.pick].label)}</span>` : `<span class="le-slot">&nbsp;</span>`;
        body = `${panel}${say(mood(), `<h2 class="le-h le-sent le-bub">${baca(s.q, x => x.split("___").map(y => gloss(y, gu)).join(fill))}</h2>`)}
          <div class="le-chips">${s.opts.map((o, i) => `<button type="button" class="le-chip${S.pick === i ? " used" : ""}${S.phase !== "ask" && o.ok ? " right" : ""}" data-opt="${i}" ${S.phase === "ask" ? "" : "disabled"}><kbd>${i + 1}</kbd>${esc(o.label)}</button>`).join("")}</div>`;
        ready = S.pick != null;
      } else if (s.t === "match") {
        const gotOf = side => side === "L" ? s.gotL : s.gotR;
        // Pasangan yang sudah benar diberi nomor yang sama di kiri dan kanan, supaya terlihat mana berpasangan dengan mana.
        const col = (arr, side) => arr.map(x => { const k = gotOf(side).indexOf(x.i); return `<button type="button" class="le-m${k >= 0 ? " got" : ""}${s.sel && s.sel.side === side && s.sel.i === x.i ? " sel" : ""}${s.flash && s.flash[side] === x.i ? " bad" : ""}${x.sub ? " has-sub" : ""}" data-m="${side}:${x.i}" ${k >= 0 ? "disabled" : ""}><span class="le-mi">${k >= 0 ? `<span class="le-mk" aria-label="pasangan ${k + 1}">${k + 1}</span>` : ""}<span class="le-mt"><span>${esc(x.label)}</span>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span></span></button>`; }).join("");
        body = `<p class="le-kind">${IC("link")}Cari pasangannya</p>${say(mood(), `<h2 class="le-h le-mh le-bub">${baca(s.q || "Pasangkan yang cocok", x => gloss(x, gu))}</h2>`)}${S.phase === "ask" ? `<p class="le-hint">${IC("info")}Ketuk satu di kiri, lalu pasangannya di kanan.</p>` : ""}
          <div class="le-match"><div>${col(s.left, "L")}</div><div>${col(s.right, "R")}</div></div>`;
        ready = s.gotL.length === s.pairs.length;
      } else if (s.t === "build") {
        // susun kalimat: ketuk kata di bawah untuk menaruhnya di garis, ketuk lagi untuk mengembalikan. Kata yang terpakai meninggalkan bayangan
        // di tempatnya, supaya kata lain tidak bergeser.
        const on = S.phase === "ask" ? "" : "disabled", used = new Set(s.seq);
        body = `${panel}<p class="le-kind">${IC("pencil-line")}Susun kalimatnya</p>${say(mood(), `<h2 class="le-h le-bub">${baca(s.q, esc)}</h2>`)}
          ${S.phase === "ask" ? `<p class="le-hint">${IC("lightbulb")}Lanjutkan kalimatnya dengan ${s.need} kata. Ada ${(s.x || []).length === 1 ? "satu" : (s.x || []).length} kata yang tidak dipakai.</p>` : ""}
          <div class="le-bline${S.phase === "ok" ? " right" : S.phase === "bad" ? " wrong" : ""}" aria-label="Kalimatmu">${s.head ? `<span class="le-bhead">${esc(s.head)}</span>` : ""}${s.seq.map(i => `<button type="button" class="le-w" data-bw="S:${i}" ${on}>${esc(s.tiles.find(t => t.i === i).w)}</button>`).join("")}</div>
          ${S.phase !== "ask" ? "" : `<div class="le-bpool">`}${S.phase !== "ask" ? "" : s.tiles.map(t => `<button type="button" class="le-w${used.has(t.i) ? " gone" : ""}" data-bw="P:${t.i}" ${used.has(t.i) || on ? "disabled" : ""}${used.has(t.i) ? ' aria-hidden="true" tabindex="-1"' : ""}>${esc(t.w)}</button>`).join("") + "</div>"}`;
        ready = s.seq.length === s.need;
      } else if (s.t === "order") {
        const tile = (it, where) => it.chain ? `<button type="button" class="le-ev chain" data-ord="${where}:${it.id}" ${S.phase === "ask" ? "" : "disabled"}><span class="le-evt"><span>${esc(it.title)}</span></span></button>` : `<button type="button" class="le-ev" data-ord="${where}:${it.id}" ${S.phase === "ask" ? "" : "disabled"}>${avatar(it, "leev")}<span class="le-evt"><span>${esc(it.title)}</span>${S.phase !== "ask" ? `<em>${esc(fmtWhen(it))}</em>` : it.hint ? `<em class="le-hintera">${IC("lightbulb")}${esc(it.hint)}</em>` : ""}</span></button>`;
        body = `<p class="le-kind">${IC("list-ordered")}${s.chain ? "Susun sebab-akibatnya" : "Urutkan"}</p>${say(mood(), `<h2 class="le-h le-bub">${baca(s.q || "Urutkan dari yang paling lama", esc)}</h2>`)}${S.phase === "ask" && s.its.some(it => it.hint) ? `<p class="le-hint">${IC("lightbulb")}Kejadian yang belum dibahas diberi perkiraan zamannya.</p>` : ""}
          <ol class="le-seq${S.phase === "ok" ? " right" : S.phase === "bad" ? " wrong" : ""}">${s.seq.map((it, n) => `<li${S.phase === "bad" ? ` class="${[...s.its].sort((a, b) => a.t - b.t)[n] === it ? "pos-ok" : "pos-bad"}"` : ""}><span class="le-n">${n + 1}</span>${tile(it, "S")}</li>`).join("")}${s.seq.length < s.its.length ? `<li class="le-hole"><span class="le-n">${s.seq.length + 1}</span><span>${s.chain ? "Ketuk langkah di bawah" : "Ketuk kejadian di bawah"}</span></li>` : ""}</ol>
          <div class="le-pool">${s.pool.map(it => tile(it, "P")).join("")}</div>`;
        ready = s.seq.length === s.its.length;
      }
      let fb = "", label = "Periksa";
      if (s.t === "card") label = "Lanjut";
      const fbHead = () => `<div class="le-fb"><div><b>${esc(VO.text(line = fk()))}</b>`;
      if (S.phase === "ok" || S.phase === "see") { label = "Lanjut"; fb = `${fbHead()}${s.why ? `<p>${gloss(s.why)}</p>` : ""}</div></div>`; }
      if (S.phase === "bad") {
        label = "Mengerti";
        const right = s.opts ? s.opts.find(o => o.ok)?.label : s.t === "build" ? s.a : s.t === "order" ? [...s.its].sort((a, b) => a.t - b.t).map(it => it.title).join(" → ") : "";
        fb = `${fbHead()}${right ? `<p>Jawaban yang benar: <strong>${esc(right)}</strong></p>` : ""}${s.t === "match" ? `<p>Ada pasangan yang sempat tertukar. Perhatikan nomornya: angka yang sama berarti satu pasangan.</p>` : ""}${s.why ? `<p>${gloss(s.why)}</p>` : ""}</div></div>`;
      }
      if (s.t === "match" && S.phase === "ask") label = "Lanjut";
      if (S.kind === "lesson" && ["pick", "tf", "blank"].includes(s.t) && S.phase === "ask") body += kataBox(askKata(s));
      // soal tanpa panel gambar: adegannya di bawah jawaban, dan tombol kecil di tanggapan yang membawa ke sana
      if (adegan && !panel && s.t !== "build") { body += `<div class="le-qsc le-gbr">${adegan}</div>`; fb = fb.replace(/<\/div><\/div>$/, `<button type="button" class="le-pic" data-le="pic">${IC("eye")}${LL("Lihat gambarnya", "See the picture")}</button></div></div>`); }
      if (s.t !== "card") body = `<div class="le-tanya">${body}</div>`;
      shell(body, footHtml(label, S.phase !== "ask" || ready || s.t === "card", fb), line);
      if (s.t === "match" && S.phase === "ask" && !ready) ov.querySelector(".le-go").disabled = true;
      kalimat(0);
      talk(S.phase === "ask" ? 260 : 560); // bunyi benar atau salah selesai dulu, baru Wizlet bicara
      // suara berikutnya dimuat lebih dulu supaya tidak telat
      const nx = S.queue[S.i + 1]; VO.prep([S.more && S.pages[(S.sub || 0) + 1] === "kata" && sayMore(s), ...(s.t !== "card" && S.phase === "ask" ? [okKey(S.asked + 1), s.guess ? "tebak1" : badKey(S.asked + 1)] : []), nx && sayKey(nx, S.i + 1)]);
    };
    const judge = () => {
      const s = S.queue[S.i];
      if (s.t === "match") return s.mis === 0;
      if (s.t === "order") return s.seq.every((it, n) => n === 0 || s.seq[n - 1].t <= it.t);
      if (s.t === "build") { const t = bare([s.head, ...s.seq.map(i => s.tiles.find(x => x.i === i).w)].filter(Boolean).join(" ")); return [s.a, ...(s.alt || [])].some(a => bare(a) === t); }
      return !!s.opts[S.pick]?.ok;
    };
    const answer = () => {
      const s = S.queue[S.i];
      const ok = judge();
      // tebakan pembuka cerita harga: belum diajarkan, jadi tidak ada salahnya
      if (s.guess) { S.asked++; S.prog++; S.phase = ok ? "ok" : "see"; sfx(ok ? "ok" : "tap"); drawStep(); ov.querySelector(".le-go")?.focus(); return; }
      if (S.story) {
        S.asked++; S.phase = ok ? "ok" : "bad"; S.again = false; sfx(ok ? "ok" : "bad");
        if (ok) S.prog++; else { S.mistakes++; if (!S.requeued.has(s.key)) { S.again = true; S.requeued.add(s.key); ulang(prep(s._src)); } else S.prog++; }
        drawStep(); ov.querySelector(".le-go")?.focus(); return;
      }
      S.asked++;
      S.phase = ok ? "ok" : "bad"; S.again = false;
      sfx(ok ? "ok" : "bad");
      if (!S.graded.has(s.key)) { S.graded.add(s.key); grade(s.key, ok); } else if (ok) grade(s.key, true);
      if (ok) { S.prog++; L.miss = L.miss.filter(k => k !== s.key); }
      else {
        S.mistakes++;
        if (!L.miss.includes(s.key)) L.miss.push(s.key);
        if (!S.requeued.has(s.key)) { S.again = true; S.requeued.add(s.key); ulang(prep(findStep(s.key) || s)); }
        else S.prog++;
        if (navigator.vibrate) try { navigator.vibrate(60); } catch {}
      }
      saveL();
      drawStep();
      ov.querySelector(".le-go")?.focus();
      ov.querySelector(".le-opt.right")?.scrollIntoView({ block: "nearest" }); // jawaban yang benar tidak tertutup tanggapan
    };
    const next = () => {
      const s = S.queue[S.i];
      // kalimat berikutnya dulu; kalau suaranya menyala, Wizlet langsung lompat ke kalimat itu
      if (s.t === "card" && kalimat(S.kal + 1)) { if (window.SFX.on || VO.talking) VO.say(talkEl().dataset.say, 0, S.kal); return; }
      S.kal = 0;
      if (s.t === "card" && S.more) { S.sub = (S.sub || 0) + 1; drawStep(); ov.querySelector(".le-stage")?.scrollTo(0, 0); ov.querySelector(".le-go")?.focus(); return; }
      if (s.t === "card") S.prog++;
      S.i++; S.phase = "ask"; S.again = false; S.pick = null; S.sub = 0; S.more = false; S.dalam = false;
      if (S.i >= S.queue.length) return finish();
      drawStep();
      ov.querySelector(".le-opt,.le-chip,.le-m:not([disabled]),.le-ev,.le-go:not([disabled])")?.focus();
    };
    // semua jawaban benar: satu layar penuh dulu (Wizlet mengangkat tongkatnya, cahaya dan bintang berhamburan), lalu layar selesai. Ketuk untuk melewati
    const SINAR = [[-78, 7, 0], [-40, 4, 1], [-8, 9, 2], [30, 5, 0], [62, 8, 1], [104, 4, 2], [136, 9, 0], [172, 5, 1], [205, 7, 2], [246, 4, 0]].map(([a, l, w]) => { const t = d => { const r = (d - 90) * Math.PI / 180; return `${Math.round(Math.cos(r) * 900)} ${Math.round(Math.sin(r) * 900)}`; }; return `<path class="sk${w}" d="M0 0L${t(a - l / 2)}L${t(a + l / 2)}z"/>`; }).join("");
    const TABUR = [[-132, -96, 30, 0], [-96, -168, 20, 2], [-8, -200, 26, 1], [128, -182, 18, 3], [182, 6, 24, 1], [142, 84, 18, 2], [-164, 12, 18, 3], [-128, 104, 26, 1]];
    const sorak = lanjut => {
      const tm = document.querySelector('meta[name="theme-color"]'), warna = tm.content, el = document.createElement("button"), kata = LL("Semua benar!", "All correct!");
      Object.assign(el, { type: "button", className: "sorak" }); Object.assign(el.dataset, { le: "sorak", sfx: "none", vo: "main", say: "perfect1" }); el.setAttribute("aria-label", `${kata} ${LL("Lanjut", "Continue")}`);
      el.innerHTML = `<span class="sk-p"><svg class="sk-s" viewBox="-900 -900 1800 1800" aria-hidden="true">${SINAR}</svg><i class="sk-g"></i>${TABUR.map(([x, y, z, n]) => `<svg class="sk-b" viewBox="-12 -12 24 24" width="${z}" height="${z}" style="--x:${x};--y:${y};--n:${n}" aria-hidden="true"><path d="M0-10 3-3.7 9.9-2.8 4.9 2 6.1 8.9 0 5.6-6.1 8.9-4.9 2-9.9-2.8-3-3.7z"/></svg>`).join("")}<span class="sk-w">${VO.svg("sihir", "", 200)}</span></span><b class="sk-t">${kata}</b>`;
      ov.append(el); ov.classList.add("bersorak"); for (const e of ov.querySelectorAll(".le-stage,.le-foot")) e.inert = true; tm.content = "#8b6cf5"; el.focus({ preventScroll: true });
      const jam = setTimeout(() => usaiSorak && usaiSorak(), reduceMotion() ? 2000 : 3500);
      usaiSorak = tutup => {
        clearTimeout(jam); usaiSorak = null; tm.content = warna; ov.classList.remove("bersorak"); if (tutup) return el.remove();
        for (const e of ov.querySelectorAll("[inert]")) e.inert = false; el.classList.add("pergi"); delete el.dataset.le; setTimeout(() => el.remove(), 300); lanjut();
      };
    };
    const finish = () => {
      const secs = Math.round((Date.now() - S.t0) / 1000); S.prog = S.base;
      const perfect = S.mistakes === 0;
      const gain = S.xp + (perfect && S.asked && !S.story ? 5 : 0);
      L.xp += gain; L.days[dayKey()] = (L.days[dayKey()] || 0) + gain;
      let gotFreeze = false;
      stat(S.story ? "cerita-harga-selesai" : S.kind === "lesson" ? "pelajaran-selesai" : `latihan-selesai`, true);
      if (L.streak.last !== dayKey()) {
        L.streak.n = L.streak.last === yesterday() ? L.streak.n + 1 : 1; L.streak.last = dayKey(); L.streak.best = Math.max(L.streak.best || 0, L.streak.n);
        if ([1, 2, 3, 7, 14, 30, 100].includes(L.streak.n)) stat(`streak-${L.streak.n}-hari`, true);
        if (L.streak.n % 7 === 0 && L.freeze.n < 2) { L.freeze.n++; gotFreeze = true; }
      }
      if (gotFreeze) setTimeout(() => toast(`${L.streak.n} hari beruntun! Dapat 1 hari cadangan`), 600);
      if (S.kind === "practice") L.revDay = dayKey();
      if (S.story) S.story.finish();
      if (S.kind !== "practice" && !S.story) { L.last = S.id; if (!L.done[S.id]) L.at = S.id; }
      const pertama = !L.done[S.id], baru = S.kind === "review" && pertama;
      if (S.kind !== "practice" && !S.story) L.done[S.id] = { at: dayKey(), best: Math.max(L.done[S.id]?.best || 0, S.asked ? Math.round((S.asked - S.mistakes) / S.asked * 100) : 100) };
      saveL();
      const acc = S.asked ? Math.max(0, Math.round((S.asked - S.mistakes) / S.asked * 100)) : 100;
      const evs = S.story ? S.story.ev.map(evT).filter(Boolean) : S.node && S.node.l ? [...new Set(S.node.l.steps.flatMap(s => [s.see, ...(s.items || s.rel || [])]).filter(Boolean))].map(evT).filter(Boolean) : [];
      const today = L.days[dayKey()];
      sfx(perfect ? "win" : "done");
      if (today >= GOAL && today - gain < GOAL) setTimeout(() => sfx("goal"), 1500);
      // layar selesai: jalan melingkar yang terisi sejauh hasilnya, tiga bintang di jalannya, Wizlet di tengah. Satu layar, sedikit tulisan; sisanya di balik tombol
      const bin = perfect ? 3 : acc >= 60 ? 2 : 1, isi = perfect ? 100 : acc >= 60 ? 52 + (acc - 60) / 2 : 28 + acc / 3;
      const busur = "M39.9 182A104 104 0 1 1 220.1 182", star = (x, y, z, n) => `<g transform="translate(${x} ${y}) scale(${z})"><g class="fin-b${n <= bin ? " on" : ""}" style="--n:${n}"><path d="M0-10 3-3.7 9.9-2.8 4.9 2 6.1 8.9 0 5.6-6.1 8.9-4.9 2-9.9-2.8-3-3.7z"/>${n <= bin ? `<path class="fin-g" d="M-5.9-1.3-1.7-2 .2-5.9"/>` : ""}</g></g>`;
      const puncak = (judul, baris, tengah) => `<h2>${judul}</h2>${baris ? `<p>${baris}</p>` : ""}
          <div class="fin-r"><svg viewBox="0 -6 260 212" role="img" aria-label="${LL(`${bin} dari 3 bintang`, `${bin} of 3 stars`)}"><path class="fin-j" d="${busur}"/><path class="fin-j ok" d="${busur}" pathLength="100" style="--isi:${100 - isi}"/>${star(39.9, 78, 2.5, 1)}${star(130, 26, 2.9, 2)}${star(220.1, 78, 2.5, 3)}</svg>${tengah}<p class="fin-xp"><b>+${gain}</b> XP</p></div>`;
      const daftarEv = evs.length ? `<h3>Timeline</h3><ul class="pseel">${evs.map(it => `<li><button type="button" data-le="goto" data-id="${it.id}"><span>${esc(yr(it.date.y))}</span>${esc(it.title)}</button></li>`).join("")}</ul>` : "";
      const lagi = (label, isi, tambah = "") => `<div class="fin-k">${isi ? `<button type="button" class="pill light sm" data-le="lagi" aria-expanded="false" aria-controls="finm">${label}</button>` : ""}${tambah}</div>${isi ? `<div class="fin-m" id="finm" hidden>${isi}</div>` : ""}`;
      const naik = () => { // angka XP menghitung naik bersama jalannya
        const b = ov.querySelector(".fin-xp b"), t = performance.now(); if (reduceMotion() || !b) return;
        const f = now => { const q = Math.min(1, Math.max(0, now - t) / 700); b.textContent = `+${Math.round(gain * q)}`; if (q < 1 && b.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f);
      };
      if (S.story) {
        const nx = S.story.next();
        shell(`<div class="le-end fin">${puncak(LL("Cerita selesai!", "Story complete!"), "", WZB(perfect ? "party" : "yay", "wz-end", 118))}
          <p class="fin-inti">${esc(S.story.core)}</p>
          ${lagi(`${IC("book-open")}Timeline`, daftarEv)}
          <p class="le-src">${IC("badge-check")}<span>${LL("Sumber", "Sources")}: ${S.story.src.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}</a>`).join(" · ")}</span></p></div>`,
          `<div class="le-foot"><div class="le-fin">${nx ? `<button type="button" class="pill outline" data-le="close">${LL("Selesai", "Done")}</button><button type="button" class="pill flame le-go" data-le="nextstory">${esc(nx.title)}${IC("arrow-right")}</button>` : `<span></span><button type="button" class="pill flame le-go" data-le="close">${LL("Selesai", "Done")}</button>`}</div></div>`, "cerita1");
        ov.querySelector(".le-go").focus(); naik(); talk(2000);
        return;
      }
      const kota = S.kind === "review" ? stageWith(S.id) : null, jadi = kota && kota.ns.every(n => L.done[n.id]), Kt = on => window.KOTA(kota.id.slice(4), on), [dn, tn] = S.kind === "practice" ? [0, 1] : progOf(S.path), n = S.path ? S.path.st.filter(x => x.ns.every(q => L.done[q.id])).length : 0;
      const baris = dn === tn && pertama ? LL(`${S.path.title} tamat. Keren!`, `You finished ${S.path.title}. Well done!`) : jadi ? LL(`${n} dari ${S.path.st.length} tempat di ${S.path.title}`, `${n} of ${S.path.st.length} places in ${S.path.title}`)
        : today >= GOAL && today - gain < GOAL ? LL("Target harian tercapai.", "Daily goal reached.") : perfect ? esc(rand(WZ_SPELLS)) : LL("Yang salah nanti muncul lagi.", "The ones you missed will come back.");
      const angka = (k, ikon, label, v) => `<div class="${k}"><dt>${label}</dt><dd>${gb(ikon)}<b>${v}</b></dd></div>`;
      shell(`<div class="le-end fin">${puncak(jadi ? LL(`${esc(kota.title)} sudah jadi!`, `You built ${esc(kota.title)}!`) : perfect ? "Sempurna!" : S.kind === "practice" ? "Review selesai!" : "Pelajaran selesai!", baris,
            jadi ? `<div class="le-kota${baru ? " baru" : ""}">${Kt(0)}${Kt(1)}${WZB(perfect ? "party" : "yay", "wz-end", 84)}</div>` : WZB(perfect ? "party" : "yay", "wz-end", 118))}
          <dl class="fin-a">${angka("h", "circle-check", LL("Benar", "Correct"), S.asked ? `${Math.max(0, S.asked - S.mistakes)}/${S.asked}` : "–")}${angka("b", "clock", LL("Waktu", "Time"), `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`)}${angka("g", "flame", LL("Hari beruntun", "Day streak"), L.streak.n)}</dl>
          ${lagi(`${IC("lightbulb")}Intinya`, (S.meta ? `<ol>${S.meta.recap.map(r => `<li>${gloss(r)}</li>`).join("")}</ol>` : "") + daftarEv, `<button type="button" class="pill light sm" data-le="sharecard">${IC("share-2")}Bagikan</button>`)}
        </div>`,
        `<div class="le-foot"><div class="le-fin"><span></span><button type="button" class="pill flame le-go" data-le="close">Lanjut</button></div></div>`, perfect ? "perfect1" : VO.pick("end", Object.keys(L.done).length));
      const akhir = () => { ov.querySelector(".le-go").focus(); naik(); };
      if (perfect && S.asked) { sorak(akhir); talk(650); } else { akhir(); talk(2000); }
    };
    // mulai dari layar pembuka; tunggu kalimat sehari-harinya selesai dimuat (paling lama 3 detik, lalu memakai teks biasa)
    const begin = () => { S.phase = "ask"; sfx("start"); drawStep(); ov.querySelector(".le-opt,.le-go:not([disabled])")?.focus(); };
    ov.addEventListener("click", ev => {
      if (ev.target.closest("[data-wz]")) kalimat(0); // diulang dari kalimat pertama
      const a = ev.target.closest("[data-le]");
      if (a) {
        const k = a.dataset.le;
        if (k === "close") return close();
        if (k === "sorak") return usaiSorak && usaiSorak();
        if (k === "sound") { $("#tbsound").click(); const on = window.SFX.on; a.setAttribute("aria-pressed", String(on)); a.setAttribute("aria-label", on ? "Matikan suara" : "Nyalakan suara"); if (on) VO.say(talkEl()?.dataset.say, 250); return; }
        if (k === "dalam") { S.dalam = true; S.kal = 0; S.sub++; drawStep(); ov.querySelector(".le-stage").scrollTo(0, 0); return ov.querySelector(".le-go")?.focus(); }
        if (k === "pic") { a.hidden = true; return ov.querySelector(".le-qsc")?.scrollIntoView({ block: "start", behavior: reduceMotion() ? "auto" : "smooth" }); }
        if (k === "nextstory") { const n = S.story.next(); close(); return n && start("story", n); }
        if (k === "goto") { const id = a.dataset.id; close(); return jumpTo(id); }
        if (k === "lagi") { const b = ov.querySelector("[data-le=lagi]"), m = ov.querySelector(".fin-m"), buka = m.hidden; m.hidden = !buka; b.setAttribute("aria-expanded", String(buka)); sfx(buka ? "open" : "close"); if (buka) m.scrollIntoView({ block: "nearest", behavior: reduceMotion() ? "auto" : "smooth" }); return; }
        if (k === "sharecard") { const n = streakNow(); window.__shareCard(n ? { big: n, unit: n === 1 ? "hari belajar" : "hari beruntun" } : { big: L.xp, unit: "XP terkumpul" }); return; }
        if (k === "go") { if (!S) return; if (S.phase === "intro") { if (lengkap()) return begin(); const me = S; a.disabled = true; Promise.race([muatMudah(), new Promise(ok => setTimeout(ok, 3000))]).then(() => { if (S === me && S.phase === "intro") begin(); }); return; } const s = S.queue[S.i]; if (S.phase !== "ask" || s.t === "card") return next(); if (s.t === "match") return answer(); return answer(); }
      }
      if (!S || S.phase !== "ask") return;
      const s = S.queue[S.i];
      const o = ev.target.closest("[data-opt]");
      if (o) { S.pick = +o.dataset.opt; drawStep(); ov.querySelector(`[data-opt="${S.pick}"]`)?.focus(); return; }
      const m = ev.target.closest("[data-m]");
      if (m && s.t === "match") {
        const [side, i] = m.dataset.m.split(":"); const n = +i;
        s.flash = null;
        if (!s.sel || s.sel.side === side) s.sel = { side, i: n };
        else {
          const li = side === "L" ? n : s.sel.i, ri = side === "R" ? n : s.sel.i;
          // Bandingkan label, bukan nomor: soal klasifikasi punya beberapa jawaban kanan yang sama (mis. dua kali "Mikro").
          if (li === ri || s.pairs[li][1] === s.pairs[ri][1]) { s.gotL.push(li); s.gotR.push(ri); if (s.gotL.length < s.pairs.length) sfx("pair"); }
          else { sfx("miss"); s.mis++; s.flash = { [s.sel.side]: s.sel.i, [side]: n }; if (s.mis === 1) { S.mistakes++; if (!L.miss.includes(s.key)) L.miss.push(s.key); saveL(); } }
          s.sel = null;
        }
        drawStep();
        if (s.gotL.length === s.pairs.length) { grade(s.key, !s.mis); S.asked++; S.prog++; S.phase = s.mis ? "bad" : "ok"; sfx(s.mis ? "done" : "ok"); if (!s.mis) L.miss = L.miss.filter(k => k !== s.key); saveL(); drawStep(); ov.querySelector(".le-go")?.focus(); }
        else ov.querySelector(`[data-m="${side}:${n}"]:not([disabled])`)?.focus();
        return;
      }
      const w = ev.target.closest("[data-bw]");
      if (w && s.t === "build" && S.phase === "ask") {
        const [where, i] = w.dataset.bw.split(":");
        if (where === "P") { if (s.seq.length < s.need) s.seq.push(+i); } else s.seq = s.seq.filter(x => x !== +i);
        sfx("tap"); drawStep();
        return;
      }
      const e = ev.target.closest("[data-ord]");
      if (e && s.t === "order") {
        const [where, id] = e.dataset.ord.split(":");
        if (where === "P") { const it = s.pool.find(x => x.id === id); s.pool = s.pool.filter(x => x !== it); s.seq.push(it); }
        else { const it = s.seq.find(x => x.id === id); s.seq = s.seq.filter(x => x !== it); s.pool.push(it); }
        drawStep();
      }
    });
    document.addEventListener("keydown", ev => {
      if (!S || ov.hidden) return;
      if (ev.key === "Escape") { close(); return; }
      if (ev.target.closest && ev.target.closest(".gpop")) return;
      const s = S.queue[S.i];
      if (S.phase === "ask" && /^[1-9]$/.test(ev.key) && s && s.opts && +ev.key <= s.opts.length) { S.pick = +ev.key - 1; drawStep(); ev.preventDefault(); return; }
      if (ev.key === "Enter" && !(ev.target.closest && ev.target.closest("button:not(.le-go)"))) { const g = ov.querySelector(".le-go"); if (g && !g.disabled) { g.click(); ev.preventDefault(); } }
    });
    $("#belajar").addEventListener("click", ev => {
      const a = ev.target.closest("[data-le]");
      if (a && a.dataset.le === "start") { const n = nodes.find(x => x.id === a.dataset.id); sel = null; return start(n.kind, n.id); }
      if (a && a.dataset.le === "practice") return start("practice");
      const tr = ev.target.closest("[data-tier]"); if (tr) return showTier(tr.dataset.tier);
      const b = ev.target.closest("[data-node]");
      if (b) { sel = sel === b.dataset.node ? null : b.dataset.node; sfx("tap"); renderPath(); $(`[data-node="${b.dataset.node}"]`)?.focus({ preventScroll: true }); $(".jn-pop")?.scrollIntoView({ block: "nearest", behavior: reduceMotion() ? "auto" : "smooth" }); return; }
      if (sel && !ev.target.closest(".jn-pop")) { sel = null; renderPath(); }
    });
    document.addEventListener("keydown", ev => { if (ev.key !== "Escape" || !sel || shOpen || !ov.hidden) return; const id = sel; sel = null; renderPath(); $(`[data-node="${id}"]`)?.focus({ preventScroll: true }); });
    window.__learn = { start, L, nodes, next: nextNode, draw: () => drawStep(), easy: muatMudah, get S() { return S; } };
  }

  // ---- story mode: one entry per screen, like slides
  const reel = $("#reel");
  const story = { list: [], i: 0, timer: null, title: "" };
  const STORY_MS = 8000;
  // di cerita, tampilkan dulu "kenapa terjadi": pemicu yang juga ada di cerita ini
  const whyHtml = it => {
    const ls = it.in.filter(l => story.list.includes(l.it));
    return ls.length ? `<div class="swhy"><h5>${IC("route")}Kenapa terjadi</h5><ul>${ls.map(l => `<li><b>${esc(l.it.title)}</b> (${esc(yr(l.it.date.y))}): ${esc(l.why || "")}</li>`).join("")}</ul></div>` : "";
  };
  const slideHtml = it => {
    if (it.intro) return `<div class="slide sintro">
      <div class="stext">
        <p class="swhen">Pengantar cerita</p>
        <h2>${esc(it.title)}</h2>
        ${it.paras.map(p => `<p class="lead">${gloss(p)}</p>`).join("")}
        <p class="sub">${it.n} kejadian, ${esc(it.span)}. Tekan Berikutnya untuk mulai.</p>
      </div>
    </div>`;
    const used = new Set();
    const ph = it.photo;
    return `<div class="slide ${ph ? "" : "nopic"}">
      <figure class="spic"${lebarFoto(ph)}>${ph ? `<img ${sumber(ph, "(min-width:760px) 560px, 92vw")} alt="${esc(it.face)}" decoding="async"${bingkai(ph, innerWidth <= 760 ? rasio(ph, 1, 1.5) : .8, 0)}>` : `<span>${esc(it.kind === "event" ? yr(it.date.y) : initials(it.face))}</span>`}</figure>
      <div class="stext">
        <p class="swhen">${esc(fmtWhen(it))}</p>
        <h2>${esc(it.title)}</h2>
        ${subline(it) ? `<p class="sub">${esc(subline(it))}</p>` : ""}
        ${it.place ? `<p class="where">${IC("map-pin")}${esc(it.place[2])}</p>` : ""}
        ${simpleHtml(it, used)}
        ${whyHtml(it)}
        ${ctxHtml(it, used)}
        ${factsHtml(it, used)}
        <div class="sact"><button class="btn" type="button" data-goto="${it.id}">${IC("list")}Lihat di Timeline</button>${it.person ? `<button class="btn" type="button" data-profile="${it.person.id}">${IC("user")}Profil</button>` : ""}</div>
      </div>
    </div>`;
  };
  const showSlide = () => {
    const it = story.list[story.i];
    const stage = reel.querySelector(".rstage"); stage.innerHTML = slideHtml(it); stage.scrollTop = 0;
    const im = stage.querySelector(".spic img"), land = () => im.naturalWidth > im.naturalHeight * 1.05 && im.parentElement.classList.add("land");
    if (im) { if (im.complete) land(); else im.addEventListener("load", land, { once: true }); }
    reel.querySelector(".rcount").textContent = `${story.i + 1} / ${story.list.length}`;
    reel.querySelector(".rbar i").style.width = ((story.i + 1) / story.list.length * 100) + "%";
    reel.querySelector(".rprev").disabled = story.i === 0;
    reel.querySelector(".rnext").disabled = story.i === story.list.length - 1;
  };
  const stopPlay = () => { clearInterval(story.timer); story.timer = null; reel.querySelector(".rplay").innerHTML = IC("play") + "Putar otomatis"; };
  const step = d => {
    const n = story.i + d;
    if (n < 0 || n >= story.list.length) { if (d > 0) stopPlay(); return; }
    story.i = n; sfx("page"); showSlide();
  };
  const openStory = (list, title) => {
    list = list.filter(it => state.personal || !it.personal).sort((a, b) => a.t - b.t);
    if (!list.length) return;
    const paras = EX.stories[title];
    if (paras) list = [{ intro: true, title, paras, n: list.length, span: `${yr(list[0].date.y)} sampai ${yr(list[list.length - 1].date.y)}`, in: [] }, ...list];
    story.list = list; story.i = 0; story.title = title;
    reel.innerHTML = `<div class="rtop"><p class="rtitle">${esc(title)}</p><p class="rcount"></p><button class="btn rplay" type="button">${IC("play")}Putar otomatis</button><button class="btn rclose" type="button">${IC("x")}Tutup</button></div>
      <div class="rbar"><i></i></div>
      <div class="rstage" aria-live="polite"></div>
      <div class="rnav"><button class="btn rprev" type="button">${IC("chevron-left")}Sebelumnya</button><button class="btn dark rnext" type="button">Berikutnya${IC("chevron-right")}</button></div>`;
    sfx("open"); reel.hidden = false; document.body.classList.add("lock");
    showSlide();
    reel.querySelector(".rnext").focus();
  };
  const closeStory = () => { if (reel.hidden) return; sfx("close"); stopPlay(); reel.hidden = true; reel.innerHTML = ""; if (sheet.hidden) document.body.classList.remove("lock"); };
  reel.addEventListener("click", ev => {
    if (ev.target.closest(".rclose")) return closeStory();
    if (ev.target.closest(".rprev")) { stopPlay(); return step(-1); }
    if (ev.target.closest(".rnext")) { stopPlay(); return step(1); }
    if (ev.target.closest(".rplay")) {
      if (story.timer) return stopPlay();
      if (story.i === story.list.length - 1) { story.i = 0; showSlide(); }
      story.timer = setInterval(() => step(1), STORY_MS);
      reel.querySelector(".rplay").innerHTML = IC("pause") + "Jeda";
      return;
    }
    const g = ev.target.closest("[data-goto]");
    if (g) { closeStory(); jumpTo(g.dataset.goto); }
  });
  let sx = null;
  reel.addEventListener("pointerdown", ev => { if (ev.pointerType !== "mouse") sx = ev.clientX; });
  reel.addEventListener("pointerup", ev => {
    if (sx == null) return;
    const dx = ev.clientX - sx; sx = null;
    if (Math.abs(dx) > 60) { stopPlay(); step(dx < 0 ? 1 : -1); }
  });
  document.addEventListener("keydown", ev => {
    if (reel.hidden || !sheet.hidden) return;
    if (ev.key === "Escape") closeStory();
    if (ev.key === "ArrowRight") { stopPlay(); step(1); }
    if (ev.key === "ArrowLeft") { stopPlay(); step(-1); }
  });
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-chain]"); if (!b) return;
    ev.stopPropagation();
    const it = items.find(i => i.id === b.dataset.chain);
    if (it) openStory(chainOf(it), "Rantai: " + it.title);
  }, true);
  $("#storybtn").addEventListener("click", () => {
    const list = shownItems();
    openStory(list, state.col ? state.col.title : list.length === visibleAll().length ? "Seluruh Timeline" : "Timeline terfilter");
  });

  // ---- collections
  const collections = (D.collections || []).map((c, i) => {
    const set = new Set(items.filter(it =>
      (c.people || []).includes(it.person && it.person.name) || (c.events || []).includes(it.title) ||
      (c.match && Object.entries(c.match).every(([k, v]) => it[k] === v))));
    return { ...c, i, set };
  });
  const renderCollections = () => {
    $("#collections").innerHTML = collections.map(c => {
      const list = [...c.set].filter(it => state.personal || !it.personal).sort((a, b) => a.t - b.t);
      if (!list.length) return "";
      const faces = []; const seen = new Set();
      const nilai = it => (it.photo ? it.photo.fit ? 2 : it.person ? 0 : 1 : 3);
      for (const it of [...list].sort((a, b) => nilai(a) - nilai(b))) { const k = it.photo && it.photo.src; if (!k || seen.has(k)) continue; seen.add(k); faces.push(it); if (faces.length === 3) break; } // satu foto cukup sekali di sampul
      return `<article class="col">
        <div class="cfaces n${faces.length}">${faces.map((it, k) => `<img ${sumber(it.photo, k ? "200px" : "(min-width:760px) 400px, 60vw")} alt="" loading="lazy" decoding="async"${bingkai(it.photo, 1.25)}>`).join("") || `<span>${esc(c.title[0])}</span>`}</div>
        <div class="cbody">
          <h3>${esc(c.title)}</h3>
          <p class="cdesc">${esc(c.desc || "")}</p>
          ${EX.stories[c.title] ? `<details class="cstory"><summary>Baca pengantarnya</summary>${EX.stories[c.title].map(p => `<p>${gloss(p)}</p>`).join("")}</details>` : ""}
          <p class="cmeta">${list.length} kejadian, ${esc(yr(list[0].date.y))} sampai ${esc(yr(list[list.length - 1].date.y))}</p>
          <div class="cact"><button class="btn dark" type="button" data-story="${c.i}">${IC("play")}Putar cerita</button><button class="btn" type="button" data-col="${c.i}">${IC("list")}Lihat di Timeline</button></div>
        </div>
      </article>`;
    }).join("");
  };
  $("#collections").addEventListener("click", ev => {
    const s1 = ev.target.closest("[data-story]");
    if (s1) { const c = collections[+s1.dataset.story]; return openStory([...c.set], c.title); }
    const b = ev.target.closest("[data-col]"); if (!b) return;
    const c = collections[+b.dataset.col];
    for (const g of GROUPS) state.f[g.key] = allOf(g);
    state.q = ""; $("#q").value = "";
    state.col = c; syncChips(); renderList();
    goPane("linimasa", { scroll: false });
    $("#linimasa").scrollIntoView({ behavior: "auto" });
  });

  // ---- History Rhymes: pola yang berulang, kejadiannya dijajarkan di satu rel waktu
  const rimaEl = $("#rima");
  let openRima = () => {};
  if (rimaEl && RHY.length) {
    const byT = new Map(items.filter(x => x.kind === "event").map(x => [x.title, x]));
    // pola diurutkan per ide (Harga, Uang, ... Produktivitas) supaya tiap rima punya tempat di peta tujuh ide
    const IDL = (window.IDEAS && window.IDEAS.list) || [], ideaOf = n => IDL.find(d => d.n === n);
    const pats = RHY.map((p, i) => ({ ...p, i, evs: p.events.map(([t, n, c, d, k]) => ({ it: byT.get(t), n, c, d, k })).filter(e => e.it).sort((a, b) => a.it.t - b.it.t) })).filter(p => p.evs.length)
      .sort((a, b) => (a.idea || 99) - (b.idea || 99) || a.i - b.i);
    const unitWhere = id => { const u = LU.find(x => x.id === id), l = u && u.lessons[0].id; for (const p of window.PATHS || []) for (const x of p.stages) if (x.ls.includes(l)) return x.title; return ""; };
    let cur = Math.max(0, pats.findIndex(p => p.id === store.get("rima", ""))), stg = 0;
    const stepHtml = p => {
      const rows = p.evs.filter(e => e.c && e.c[stg]);
      return `<ol class="rsrow">${rows.map(e => `<li><span class="rsk"><b>${esc(yr(e.it.date.y))}</b>${esc((e.k || e.it.title).replace(/ \d{3,4}$/, ""))}</span><span class="rsv">${esc(e.c[stg])}</span></li>`).join("")}</ol>`;
    };
    const span = p => `${yr(p.evs[0].it.date.y)} – ${yr(p.evs[p.evs.length - 1].it.date.y)}`;
    const gapTxt = (a, b) => { const d = b.date.y - a.date.y; return d <= 0 ? "di tahun yang sama" : d === 1 ? "setahun kemudian" : `${d.toLocaleString("id-ID")} tahun kemudian`; };
    const LU = (window.LEARN && window.LEARN.units) || [];
    $("#rintro").innerHTML = `<blockquote lang="en"><p>${esc(window.RHYMES.intro.quote)}</p></blockquote><p class="rinote">${esc(window.RHYMES.intro.note)}</p>`;
    const renderList = () => {
      $("#rlist").innerHTML = pats.map((p, i) => { const d = ideaOf(p.idea), first = d && (i === 0 || pats[i - 1].idea !== p.idea);
        return `${first ? `<p class="rgrp">${IC(d.icon)}Idea ${d.n} · ${esc(d.title)}</p>` : ""}<button type="button" class="rpick${i === cur ? " on" : ""}" data-ri="${i}" aria-pressed="${i === cur}">
          <span class="rpic">${IC(p.icon)}</span><span class="rptx"><b>${esc(p.title)}</b><em>${esc(span(p))} · ${p.evs.length} kejadian</em></span></button>`; }).join("");
    };
    const renderDet = () => {
      const p = pats[cur], used = new Set();
      const units = p.units.map(id => ({ u: LU.find(x => x.id === id), ui: LU.findIndex(x => x.id === id) })).filter(x => x.u);
      $("#rdet").innerHTML = `
        <header class="rhead">
          <p class="reyb">${IC(p.icon)}${LL(`Pola ${cur + 1} dari ${pats.length}`, `Pattern ${cur + 1} of ${pats.length}`)} · ${esc(span(p))}</p>
          <h3 id="rdet-h" tabindex="-1">${esc(p.title)}</h3>
          <p class="rline">${esc(p.line)}</p>
          ${ideaOf(p.idea) ? `<p class="ridea"><a class="idechip ia${p.idea}" href="#bab-${ideaOf(p.idea).id}" data-ridea="${ideaOf(p.idea).id}">${IC(ideaOf(p.idea).icon)}Idea ${p.idea} · ${esc(ideaOf(p.idea).title)}</a><span>${esc(ideaOf(p.idea).line)}</span></p>` : ""}
          <div class="ract"><button type="button" class="btn dark" data-rstory>${IC("play")}Putar sebagai cerita</button></div>
        </header>
        <section class="rsec"><h4>${IC("search")}The Recurring Cause</h4><p>${gloss(p.cause, used)}</p></section>
        <section class="rsec"><h4>${IC("repeat-2")}Events That Rhyme</h4>
          <ol class="rrail">${p.evs.map((e, k) => `${k ? `<li class="rgap" aria-hidden="true"><span>${esc(gapTxt(p.evs[k - 1].it, e.it))}</span></li>` : ""}<li class="rnode">
              <span class="ryr">${esc(yr(e.it.date.y))}</span>
              <button type="button" class="rcard" data-goto="${e.it.id}">${avatar(e.it, "chip", "in")}<span class="rctx"><b>${esc(e.it.title)}</b><span>${esc(e.n)}</span>${e.d ? `<span class="rbeda"><i>Bedanya</i>${esc(e.d)}</span>` : ""}<em>${IC("list")}Lihat di Timeline</em></span></button>
            </li>`).join("")}</ol>
        </section>
        ${p.stages ? `<section class="rsec rsteps"><h4>${IC("list-ordered")}The Rhyme, Step by Step</h4>
          <p class="rsnote">Pilih satu tahap untuk melihat bagaimana tiap kejadian melewatinya.</p>
          <div class="rstabs" role="group" aria-label="Tahap rima">${p.stages.map((x, i) => `<button type="button" class="rstab" data-rst="${i}" aria-pressed="${i === stg}"><span>${i + 1}</span>${esc(x)}</button>`).join("")}</div>
          <div id="rsbody">${stepHtml(p)}</div>
        </section>` : ""}
        <div class="rcmp">
          <section class="rbox same"><h4>${IC("check")}What Stays the Same</h4><ul>${p.same.map(x => `<li>${gloss(x, used)}</li>`).join("")}</ul></section>
          <section class="rbox diff"><h4>${IC("sparkles")}What Changes</h4><ul>${p.diff.map(x => `<li>${gloss(x, used)}</li>`).join("")}</ul></section>
        </div>
        ${p.verdict ? `<section class="rsec rverd"><h4>${IC("scale")}How Close Is the Rhyme</h4><p>${gloss(p.verdict, used)}</p></section>` : ""}
        <section class="rwatch"><h4>${IC("target")}Spot It Today</h4><p>${gloss(p.watch, used)}</p></section>
        ${units.length ? `<section class="rsec"><h4>${IC("graduation-cap")}Learn the Basics</h4><div class="rlearn">${units.map(({ u, ui }) => `<button type="button" class="rlu" data-runit="${ui}">${IC(u.icon)}<span><em>${esc(unitWhere(u.id))}</em><b>${esc(u.title)}</b></span>${IC("arrow-right")}</button>`).join("")}</div></section>` : ""}
        <nav class="rpn" aria-label="Pola lain">
          ${cur > 0 ? `<button type="button" class="rpnb" data-ri="${cur - 1}">${IC("arrow-left")}<span><em>Sebelumnya</em><b>${esc(pats[cur - 1].title)}</b></span></button>` : "<span></span>"}
          ${cur < pats.length - 1 ? `<button type="button" class="rpnb nx" data-ri="${cur + 1}"><span><em>Berikutnya</em><b>${esc(pats[cur + 1].title)}</b></span>${IC("arrow-right")}</button>` : "<span></span>"}
        </nav>`;
    };
    const select = (i, focus) => {
      const ni = Math.max(0, Math.min(pats.length - 1, i)); if (ni !== cur) stg = 0; cur = ni; store.set("rima", pats[cur].id);
      renderList(); renderDet();
      const pick = $("#rlist .rpick.on"); if (pick) { const box = $("#rlist"); if (box.scrollWidth > box.clientWidth) box.scrollLeft = pick.offsetLeft - box.clientWidth / 2 + pick.offsetWidth / 2; }
      if (focus) { $("#rdet").scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" }); $("#rdet-h")?.focus({ preventScroll: true }); }
    };
    openRima = id => { const i = pats.findIndex(p => p.id === id); if (i < 0) return; select(i); goPane("rima", { scroll: false }); scrollTo(0, 0); };
    rimaEl.addEventListener("click", ev => {
      const r = ev.target.closest("[data-ri]"); if (r) { sfx("tap"); return select(+r.dataset.ri, r.classList.contains("rpnb") || matchMedia("(max-width: 900px)").matches); }
      const st = ev.target.closest("[data-rst]");
      if (st) { sfx("tap"); stg = +st.dataset.rst; rimaEl.querySelectorAll(".rstab").forEach(b => b.setAttribute("aria-pressed", String(b === st))); $("#rsbody").innerHTML = stepHtml(pats[cur]); return; }
      if (ev.target.closest("[data-rstory]")) { const p = pats[cur]; return openStory(p.evs.map(e => e.it), p.title); }
      const g = ev.target.closest("[data-goto]"); if (g) return jumpTo(g.dataset.goto);
      const ri = ev.target.closest("[data-ridea]");
      if (ri) { ev.preventDefault(); window.TL_SHOW?.idea(ri.dataset.ridea); return; }
      const lu = ev.target.closest("[data-runit]");
      if (lu) window.TL_SHOW?.unit(+lu.dataset.runit);
    });
    whenShown("rima", () => select(cur));
  }
  document.addEventListener("click", ev => { const b = ev.target.closest("[data-rima]"); if (b) { ev.preventDefault(); openRima(b.dataset.rima); } });

  // ---- map (Leaflet, loaded only when the section comes near)
  const mapEl = $("#map");
  let map = null, layer = null, lastKey = "", groups = [], fitAll = null;
  const REGIONS = [["dunia", "Dunia", null], ["indonesia", "Indonesia", [[-11, 94], [6, 141]]], ["asia", "Asia", [[-10, 60], [50, 146]]], ["eropa", "Eropa", [[35, -11], [60, 40]]], ["amerika", "Amerika", [[-38, -122], [52, -62]]], ["afrika", "Afrika & Timur Tengah", [[-35, -18], [38, 60]]]];
  const regEl = $("#mapreg");
  if (regEl) {
    regEl.innerHTML = REGIONS.map(([k, l]) => `<button type="button" class="chip" data-mreg="${k}" aria-pressed="${k === "dunia"}">${esc(l)}</button>`).join("");
    regEl.addEventListener("click", ev => {
      const b = ev.target.closest("[data-mreg]"); if (!b || !map) return;
      const r = REGIONS.find(x => x[0] === b.dataset.mreg);
      for (const x of regEl.querySelectorAll("[data-mreg]")) x.setAttribute("aria-pressed", x === b);
      if (r[2]) map.flyToBounds(r[2], { padding: [16, 16], duration: reduceMotion() ? 0 : .6 }); else if (fitAll) fitAll();
      sfx("tap");
    });
  }
  const popHtml = list => {
    const byPlace = new Map();
    for (const it of list) { const k = it.place[2] || ""; if (!byPlace.has(k)) byPlace.set(k, []); byPlace.get(k).push(it); }
    const places = [...byPlace];
    const head = places.length === 1 ? esc(places[0][0]) : `${places.length} tempat`;
    return `<div class="mpop"><p class="mphead">${head}<span>${list.length} kejadian</span></p><div class="mpscroll">${places.map(([pl, xs]) => `${places.length > 1 ? `<p class="mplace">${esc(pl)}</p>` : ""}<ul>${xs.sort((a, b) => a.t - b.t).map(x => `<li><button type="button" data-goto="${x.id}"><span>${esc(fmtWhen(x))}</span><b>${esc(x.title)}</b></button></li>`).join("")}</ul>`).join("")}</div></div>`;
  };
  // gabungkan penanda yang berdekatan di layar, dihitung ulang setiap kali zoom berubah
  const cluster = () => {
    if (!map) return;
    layer.clearLayers();
    const z = map.getZoom(), R = z < 3 ? 46 : 54, out = [];
    for (const g of [...groups].sort((a, b) => b.items.length - a.items.length)) {
      const p = map.project(g.ll, z);
      const c = out.find(c => c.p.distanceTo(p) < R);
      if (c) { c.groups.push(g); c.n += g.items.length; } else out.push({ p, groups: [g], n: g.items.length });
    }
    for (const c of out) {
      const items = c.groups.flatMap(g => g.items).sort((a, b) => a.t - b.t);
      const it = items.find(x => x.photo) || items[0], ph = it.photo, multi = c.groups.length > 1;
      const ll = multi ? map.unproject(L.point(c.groups.reduce((s, g) => s + map.project(g.ll, z).x, 0) / c.groups.length, c.groups.reduce((s, g) => s + map.project(g.ll, z).y, 0) / c.groups.length), z) : c.groups[0].ll;
      const size = c.n >= 20 ? 54 : c.n >= 5 ? 48 : 42;
      const icon = L.divIcon({
        className: "mk" + (multi ? " grp" : ""), iconSize: [size, size], iconAnchor: [size / 2, size / 2], popupAnchor: [0, -size / 2 + 2],
        html: c.n > 1 ? `<span class="mkf n" style="--mk:${size}px">${c.n}</span>` : `<span class="mkf cat-${esc(it.field)}" style="--mk:${size}px">${ph && it.person ? `<img src="${esc(ph.src)}" alt="" loading="lazy"${bingkai(ph, 1, size)}>` : IC(IKON_BIDANG[it.field] || "calendar-days")}</span>`
      });
      const m = L.marker(ll, { icon, title: multi ? `${c.n} kejadian di ${c.groups.length} tempat` : items.map(judulT).join(", "), keyboard: true, riseOnHover: true });
      if (multi && z < map.getMaxZoom() - 1) {
        m.on("click", () => { sfx("tap"); map.flyToBounds(L.latLngBounds(c.groups.map(g => g.ll)), { padding: [60, 60], maxZoom: Math.min(map.getMaxZoom(), z + 4), duration: reduceMotion() ? 0 : .5 }); });
      } else m.bindPopup(popHtml(items), { maxWidth: 300, minWidth: 220, autoPanPaddingTopLeft: [60, 16], autoPanPaddingBottomRight: [16, 16] });
      m.addTo(layer);
    }
  };
  const drawMap = () => {
    if (!map) return;
    const list = shownItems().filter(it => it.place);
    const all = shownItems();
    $("#mapnote").textContent = `${list.length} kejadian punya lokasi. Angka di penanda adalah jumlahnya, ketuk untuk memperbesar.`;
    const gm = new Map();
    for (const it of list) {
      const k = it.place[0].toFixed(2) + "," + it.place[1].toFixed(2);
      if (!gm.has(k)) gm.set(k, { ll: L.latLng(it.place[0], it.place[1]), items: [] });
      gm.get(k).items.push(it);
    }
    groups = [...gm.values()];
    const key = [...gm.keys()].join("|");
    fitAll = () => list.length && map.flyToBounds(L.latLngBounds(list.map(it => [it.place[0], it.place[1]])), { padding: [24, 24], maxZoom: 5, duration: reduceMotion() ? 0 : .6 });
    if (key !== lastKey && list.length) { lastKey = key; map.fitBounds(L.latLngBounds(list.map(it => [it.place[0], it.place[1]])), { padding: [24, 24], maxZoom: 5 }); }
    cluster();
  };
  // zoom terkecil: dunia selalu memenuhi kotak peta, tidak ada ruang kosong
  const fitMin = () => { if (!map) return; const s = map.getSize(); const z = Math.max(1, Math.log2(Math.max(s.x, s.y * 1.25) / 256)); map.setMinZoom(Math.ceil(z * 4) / 4); };
  // Leaflet (±160 KB) baru dimuat saat peta pertama kali terlihat, bukan di setiap halaman
  let leafletP = null;
  const loadLeaflet = () => leafletP || (leafletP = new Promise((ok, no) => {
    if (window.L && window.L.map) return ok();
    const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "vendor/leaflet/leaflet.css"; document.head.appendChild(css);
    const js = document.createElement("script"); js.src = "vendor/leaflet/leaflet.js"; js.onload = () => ok(); js.onerror = () => { leafletP = null; no(); }; document.head.appendChild(js);
  }));
  const initMap = () => {
    if (map) return;
    if (!window.L || !window.L.map) { loadLeaflet().then(initMap, () => { $("#mapnote").textContent = "Peta gagal dimuat. Periksa koneksi lalu buka lagi halaman ini."; }); return; }
    map = L.map(mapEl, { scrollWheelZoom: false, worldCopyJump: true, zoomSnap: 0.25, zoomDelta: 1, maxBounds: [[-75, -220], [85, 220]], maxBoundsViscosity: .8 }).setView([10, 60], 2);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18, crossOrigin: false,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(map);
    layer = L.layerGroup().addTo(map);
    const zoomCls = () => mapEl.classList.toggle("far", map.getZoom() < 3.5);
    map.on("zoomend", () => { zoomCls(); cluster(); });
    fitMin(); drawMap(); zoomCls();
    new ResizeObserver(() => { map.invalidateSize(); fitMin(); }).observe(mapEl);
  };
  hooks.push(drawMap);
  addEventListener("tl:pane", e => { if (e.detail === "peta" && map) requestAnimationFrame(() => map.invalidateSize()); });
  mapEl.addEventListener("click", ev => { const g = ev.target.closest("[data-goto]"); if (g) jumpTo(g.dataset.goto); });
  new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { initMap(); o.disconnect(); } }, { rootMargin: "400px" }).observe(mapEl);

  // ---- mulai dari sini: primer dasar + kamus istilah
  const evByTitle = new Map(items.filter(it => it.kind === "event").map(it => [it.title, it]));
  const kamus = $("#kamus");
  if (kamus) {
    $("#primer").innerHTML = EX.primer.map((st, i) => {
      const see = (st.see || []).map(t => evByTitle.get(t)).filter(it => it && (state.personal || !it.personal));
      return `<details class="pstep"${i === 0 ? " open" : ""}>
        <summary><span class="pnum">${i + 1}</span>${esc(st.title)}</summary>
        <div class="pbody">${st.body.map(b => `<p>${gloss(b)}</p>`).join("")}
        ${see.length ? `<p class="psee">${LL("Contohnya di Timeline:", "Examples in the Timeline:")}</p><ul class="pseel">${see.map(it => `<li><button type="button" data-goto="${it.id}"><span>${esc(yr(it.date.y))}</span>${esc(it.title)}</button></li>`).join("")}</ul>` : ""}</div>
      </details>`;
    }).join("");
    const order = GL.map((g, i) => i).sort((a, b) => GL[a].term.localeCompare(GL[b].term, window.TL_LANG));
    const CATS = window.GLOSS_CAT || [], catOf = new Map(CATS.flatMap(([c, ts]) => ts.map(t => [t, c])));
    let gcat = "", glim = 12;
    const moreGloss = n => { glim += n; $("#gmore").hidden = [...$("#glist").children].filter((el, i) => { el.classList.toggle("gx", i >= glim); return i >= glim; }).length === 0; };
    $("#gmore").addEventListener("click", () => moreGloss(24));
    const renderCats = () => { $("#gcat").innerHTML = [["", LL("Semua", "All")], ...CATS.map(([c]) => [c, c])].map(([k, lab]) => `<button type="button" class="chip" data-gcat="${esc(k)}" aria-pressed="${k === gcat}">${esc(lab)}</button>`).join(""); };
    const renderGloss = q => {
      q = (q || "").trim().toLowerCase();
      const inCat = i => !gcat || catOf.get(GL[i].term) === gcat;
      const named = i => [GL[i].term, ...GL[i].alias].join(" ").toLowerCase().includes(q);
      const starts = i => GL[i].term.toLowerCase().startsWith(q);
      const meant = i => (GL[i].plain + " " + (NM[GL[i].term] || "")).toLowerCase().includes(q);
      const hit = (!q ? order : [...order.filter(starts), ...order.filter(i => !starts(i) && named(i)), ...order.filter(i => !named(i) && meant(i))]).filter(inCat);
      $("#gmore").hidden = hit.length <= glim;
      $("#glist").innerHTML = hit.map((i, n) => {
        const g = GL[i];
        return `<div class="gitem${n >= glim ? " gx" : ""}" id="istilah-${i}"><dt>${esc(g.term)}${catOf.has(g.term) && !gcat ? `<small>${esc(catOf.get(g.term))}</small>` : ""}</dt><dd><p>${gloss(g.plain, new Set([i]))}</p>${g.example ? `<p class="gex">${LL("Contoh", "Example")}: ${esc(g.example)}</p>` : ""}${NM[g.term] ? `<p class="gname">${IC("book-marked")}<span><b>${LL("Asal nama", "Name origin")}:</b> ${esc(NM[g.term])}</span></p>` : ""}${g.alias.length ? `<button type="button" class="glink" data-gsearch="${i}">${LL("Cari di Timeline", "Find in the Timeline")}</button>` : ""}</dd></div>`;
      }).join("") || `<p class="empty wzempty">${VO.svg("sleepy", "wz", 72)}<span>${LL('Istilah tidak ditemukan. Coba kata yang lebih umum, misalnya "inflasi" atau "bunga".', 'No match. Try a more common word, like "inflation" or "interest".')}</span></p>`;
      $("#gcount").textContent = LL(`${hit.length} istilah`, `${hit.length} ${hit.length === 1 ? "term" : "terms"}`);
    };
    renderCats();
    renderGloss("");
    $("#gq").addEventListener("input", ev => { glim = 12; renderGloss(ev.target.value); });
    $("#gcat").addEventListener("click", ev => { const b = ev.target.closest("[data-gcat]"); if (!b) return; gcat = b.dataset.gcat; glim = 12; renderCats(); renderGloss($("#gq").value); });
    kamus.addEventListener("click", ev => {
      const g = ev.target.closest("[data-goto]"); if (g) return jumpTo(g.dataset.goto);
      const s = ev.target.closest("[data-gsearch]"); if (s) searchTerm(+s.dataset.gsearch);
    });
  }
  // cari semua kejadian yang memakai sebuah istilah
  const searchTerm = i => {
    const g = GL[i]; if (!g || !g.alias.length) return;
    const q = $("#q"); q.value = g.alias[0]; q.dispatchEvent(new Event("input", { bubbles: true }));
    goPane("linimasa", { scroll: false });
    $("#linimasa").scrollIntoView({ behavior: "auto" });
  };
  // popover arti istilah: ketuk kata bergaris titik di mana saja
  const gpop = document.createElement("div");
  gpop.className = "gpop"; gpop.hidden = true; gpop.setAttribute("role", "dialog");
  document.body.appendChild(gpop);
  let gFrom = null;
  const closeGpop = () => { if (gpop.hidden) return; gpop.hidden = true; if (gFrom) gFrom.setAttribute("aria-expanded", "false"); gFrom = null; };
  const openGpop = btn => {
    const i = +btn.dataset.term, g = GL[i]; if (!g) return;
    if (gFrom === btn) return closeGpop();
    closeGpop();
    gpop.innerHTML = `<p class="gterm">${esc(g.term)}</p>${(ez => ez ? `<p class="gez">${esc(ez)}</p>` : "")(window.TL_KATA ? window.TL_KATA(g.term) : "")}<p>${esc(g.plain)}</p>${g.example ? `<p class="gex">${LL("Contoh", "Example")}: ${esc(g.example)}</p>` : ""}${NM[g.term] ? `<p class="gname">${IC("book-marked")}<span><b>${LL("Asal nama", "Name origin")}:</b> ${esc(NM[g.term])}</span></p>` : ""}
      <div class="gact">${g.alias.length ? `<button type="button" class="btn" data-gsearch="${i}">${IC("search")}${LL("Cari kejadian lain", "Find more events")}</button>` : ""}<button type="button" class="btn" data-gkamus="${i}">${IC("book-marked")}${LL("Buka kamus", "Open the Glossary")}</button><button type="button" class="btn gx">${LL("Tutup", "Close")}</button></div>`;
    if (gpop.hidden) sfx("open");
    gpop.hidden = false; gFrom = btn; btn.setAttribute("aria-expanded", "true");
    const r = btn.getBoundingClientRect(), w = Math.min(340, innerWidth - 24);
    gpop.style.width = w + "px";
    gpop.style.left = Math.max(12, Math.min(r.left, innerWidth - w - 12)) + "px";
    const h = gpop.offsetHeight;
    gpop.style.top = (r.bottom + 8 + h > innerHeight - 8 && r.top - 8 - h > 8 ? r.top - 8 - h : Math.min(r.bottom + 8, innerHeight - h - 8)) + "px";
  };
  document.addEventListener("click", ev => {
    const t = ev.target.closest(".term");
    if (t) { ev.stopPropagation(); ev.preventDefault(); return openGpop(t); }
    if (!gpop.contains(ev.target)) return closeGpop();
    ev.stopPropagation();
    const s = ev.target.closest("[data-gsearch]"), k = ev.target.closest("[data-gkamus]");
    closeGpop();
    if (!s && !k) return;
    if (!reel.hidden) closeStory();
    if (!sheet.hidden) closeProfile();
    const lov = $("#lesson"); if (lov && !lov.hidden) lov.querySelector('[data-le="close"]')?.click();
    if (s) return searchTerm(+s.dataset.gsearch);
    $("#gq").value = ""; const all = $('#gcat [data-gcat=""]'); if (all && all.getAttribute("aria-pressed") !== "true") all.click(); else renderGlossAll();
    goPane("kamus", { scroll: false });
    const el = document.getElementById("istilah-" + k.dataset.gkamus);
    if (el) { el.classList.remove("gx"); el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1800); }
  }, true);
  const renderGlossAll = () => $("#gq").dispatchEvent(new Event("input"));
  document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !gpop.hidden) { ev.stopImmediatePropagation(); closeGpop(); } }, true);
  document.addEventListener("scroll", closeGpop, { passive: true, capture: true });
  addEventListener("resize", closeGpop);

  // ---- analisis: grafik kurs rupiah + esai
  const anal = $("#analisis");
  if (anal && EX.fx && EX.fx.length) {
    const BLN = window.TL_MON;
    const rp = v => "Rp" + v.toLocaleString(window.TL_LOC);
    const FX = EX.fx.map(p => {
      const [y, m] = p.d.split("-").map(Number);
      const it = p.ev ? evByTitle.get(p.ev) : null;
      return { ...p, y, m, x: y + (m - .5) / 12, when: `${BLN[m - 1]} ${y}`, it: it && (state.personal || !it.personal) ? it : null };
    });
    const first = FX[0], last = FX[FX.length - 1], peak = FX.reduce((a, b) => (b.v > a.v && b.y < 2000 ? b : a));
    const lost = Math.round((1 - FX[1].v / last.v) * 100);
    $("#fxstats").innerHTML = [
      [`${FX[1].when}`, rp(FX[1].v)], [LL("Titik terlemah 1998", "Weakest point, 1998"), rp(peak.v)], [last.when, rp(last.v)], [LL("Nilai rupiah yang hilang", "Value the rupiah has lost"), LL(`±${lost}%`, `about ${lost}%`)]
    ].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#fxnote").textContent = LL("Angka dibulatkan: kurs resmi sampai Agustus 1997, lalu kurs pasar (akhir tahun, kecuali yang bertanggal bulan). Cukup untuk melihat pola, bukan untuk transaksi.", "Rounded figures: the official rate until August 1997, then the market rate (year-end, unless a month is shown). Good for seeing the pattern, not for trading.");
    $("#fxtable").innerHTML = `<thead><tr><th scope="col">${LL("Waktu", "Date")}</th><th scope="col">${LL("Rupiah per dolar", "Rupiah per dollar")}</th><th scope="col">${LL("Kejadian", "Event")}</th></tr></thead><tbody>${FX.map(p => `<tr><td>${esc(p.when)}</td><td>${esc(rp(p.v))}</td><td>${p.it ? `<button type="button" class="glink" data-goto="${p.it.id}">${esc(p.label || TLT(p.it.title))}</button>` : esc(p.label || "")}</td></tr>`).join("")}</tbody>`;
    const plot = $("#fxplot");
    plot.setAttribute("aria-label", LL(`Grafik garis kurs rupiah per dolar Amerika dari ${first.y} sampai ${last.y}: dari ${rp(first.v)} menjadi ${rp(last.v)}, dengan lonjakan ke ${rp(peak.v)} pada ${peak.when}. Gunakan panah kiri dan kanan untuk menelusuri titik, Enter untuk membuka kejadian.`, `Line chart of rupiah per US dollar from ${first.y} to ${last.y}: from ${rp(first.v)} to ${rp(last.v)}, with a spike to ${rp(peak.v)} in ${peak.when}. Use the left and right arrows to move between points, Enter to open an event.`));
    let logScale = false, cur = -1, geo = null;
    const NS = "http://www.w3.org/2000/svg";
    const draw = () => {
      const W = plot.clientWidth; if (!W) return;
      const small = W < 600, H = small ? 260 : 340;
      const m = { l: small ? 46 : 58, r: small ? 10 : 18, t: 14, b: 28 };
      const x0 = 1969.5, x1 = 2027, vmin = 300, vmax = 20000;
      const sx = x => m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r);
      const sy = logScale
        ? v => m.t + (1 - (Math.log(v) - Math.log(vmin)) / (Math.log(vmax) - Math.log(vmin))) * (H - m.t - m.b)
        : v => m.t + (1 - v / vmax) * (H - m.t - m.b);
      const yt = logScale ? [500, 1000, 2000, 5000, 10000, 20000] : [0, 5000, 10000, 15000, 20000];
      const xt = small ? [1970, 1980, 1990, 2000, 2010, 2020] : [1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025];
      const fmtY = v => v >= 1000 ? (v / 1000).toLocaleString(window.TL_LOC) + LL(" rb", "k") : String(v);
      const d = FX.map((p, i) => `${i ? "L" : "M"}${sx(p.x).toFixed(1)},${sy(p.v).toFixed(1)}`).join("");
      const pts = FX.map(p => ({ X: sx(p.x), Y: sy(p.v) }));
      geo = { pts, m, W, H };
      plot.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
        <g class="fxgrid">${yt.map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${sy(Math.max(v, logScale ? vmin : 0))}" y2="${sy(Math.max(v, logScale ? vmin : 0))}"/><text x="${m.l - 8}" y="${sy(Math.max(v, logScale ? vmin : 0)) + 4}" text-anchor="end">${fmtY(v)}</text>`).join("")}</g>
        <g class="fxax">${xt.map(y => `<text x="${sx(y)}" y="${H - 8}" text-anchor="middle">${y}</text>`).join("")}<line x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/></g>
        <defs><linearGradient id="gafx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".26"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
        <path class="fxarea" fill="url(#gafx)" d="${d}V${H - m.b}H${pts[0].X.toFixed(1)}Z"/>
        <path class="fxline" d="${d}"/>
        <g class="fxmarks">${FX.map((p, i) => p.it ? `<circle cx="${pts[i].X}" cy="${pts[i].Y}" r="4.5"/>` : "").join("")}</g>
        <g class="fxcross" visibility="hidden"><line y1="${m.t}" y2="${H - m.b}"/><circle r="5.5"/></g>
      </svg><div class="fxtip" hidden><p class="fxv"></p><p class="fxw"></p><p class="fxl"></p></div>`;
      if (cur >= 0) show(cur);
    };
    const show = i => {
      if (!geo) return;
      cur = i; const p = FX[i], q = geo.pts[i];
      const cross = plot.querySelector(".fxcross"), tip = plot.querySelector(".fxtip");
      cross.setAttribute("visibility", "visible");
      cross.querySelector("line").setAttribute("x1", q.X); cross.querySelector("line").setAttribute("x2", q.X);
      cross.querySelector("circle").setAttribute("cx", q.X); cross.querySelector("circle").setAttribute("cy", q.Y);
      tip.querySelector(".fxv").textContent = rp(p.v);
      tip.querySelector(".fxw").textContent = p.when;
      tip.querySelector(".fxl").textContent = p.it ? `${p.label || TLT(p.it.title)}: ${LL("ketuk untuk membuka", "tap to open")}` : (p.label || "");
      tip.hidden = false;
      const tw = tip.offsetWidth, th = tip.offsetHeight;
      let left = q.X + 14; if (left + tw > geo.W - 4) left = q.X - 14 - tw;
      tip.style.left = Math.max(4, left) + "px";
      tip.style.top = Math.max(4, Math.min(q.Y - th / 2, geo.H - geo.m.b - th)) + "px";
      $("#fxlive").textContent = `${p.when}: ${rp(p.v)}${p.label ? ", " + p.label : ""}`;
    };
    const hide = () => { cur = -1; const c = plot.querySelector(".fxcross"), t = plot.querySelector(".fxtip"); if (c) c.setAttribute("visibility", "hidden"); if (t) t.hidden = true; };
    const nearest = ev => {
      const r = plot.getBoundingClientRect(), X = ev.clientX - r.left, Y = ev.clientY - r.top;
      let best = 0, bd = Infinity;
      geo.pts.forEach((q, i) => { const dd = Math.abs(q.X - X) + (FX[i].it ? -6 : 0); if (dd < bd) { bd = dd; best = i; } });
      return { i: best, near: Math.hypot(geo.pts[best].X - X, geo.pts[best].Y - Y) < 28 };
    };
    let prev = -1;
    plot.addEventListener("pointerdown", ev => { prev = cur; });
    plot.addEventListener("pointermove", ev => { if (geo) show(nearest(ev).i); });
    plot.addEventListener("pointerleave", ev => { if (ev.pointerType === "mouse") hide(); });
    plot.addEventListener("click", ev => {
      if (!geo) return;
      const { i, near } = nearest(ev);
      const p = FX[i];
      if (p.it && (near || prev === i)) return jumpTo(p.it.id);
      show(i);
    });
    plot.addEventListener("keydown", ev => {
      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") { ev.preventDefault(); show(Math.max(0, Math.min(FX.length - 1, (cur < 0 ? FX.length : cur) + (ev.key === "ArrowRight" ? 1 : -1)))); }
      else if (ev.key === "Home" || ev.key === "End") { ev.preventDefault(); show(ev.key === "Home" ? 0 : FX.length - 1); }
      else if (ev.key === "Enter" && cur >= 0 && FX[cur].it) jumpTo(FX[cur].it.id);
      else if (ev.key === "Escape") hide();
    });
    plot.addEventListener("blur", hide);
    anal.querySelector(".fxtoggle").addEventListener("click", ev => {
      const b = ev.target.closest("[data-scale]"); if (!b) return;
      logScale = b.dataset.scale === "log";
      anal.querySelectorAll("[data-scale]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      draw();
    });
    new ResizeObserver(() => draw()).observe(plot);
    draw();
  }
  if (anal && EX.analysis && EX.analysis.length) {
    $("#essays").innerHTML = EX.analysis.map((a, n) => {
      const used = new Set();
      const see = (a.see || []).map(t => evByTitle.get(t)).filter(it => it && (state.personal || !it.personal));
      return `<article class="essay">
        <p class="enum">${String(n + 1).padStart(2, "0")}</p>
        <h3>${esc(a.title)}</h3>
        <p class="elede">${gloss(a.lede, used)}</p>
        <details${n === 0 ? " open" : ""}><summary>${LL("Baca analisisnya", "Read the analysis")}</summary>
          <div class="ebody">${a.body.map(b => `<p>${gloss(b, used)}</p>`).join("")}
          ${see.length ? `<p class="psee">${LL("Kejadian yang dibahas:", "Events discussed:")}</p><ul class="pseel">${see.map(it => `<li><button type="button" data-goto="${it.id}"><span>${esc(yr(it.date.y))}</span>${esc(it.title)}</button></li>`).join("")}</ul>` : ""}</div>
        </details>
      </article>`;
    }).join("");
  }
  if (anal) anal.addEventListener("click", ev => {
    const g = ev.target.closest("[data-goto]"); if (g && !g.closest("#fxplot")) jumpTo(g.dataset.goto);
  });

  // ---- photo credits
  $("#credits").innerHTML = Object.entries(IMG).map(([k, v]) =>
    `<li>${esc(window.TL_T ? window.TL_T(k) : k)}: ${esc(v.artist)}, ${esc(v.license)}, ${safeUrl(v.page) ? `<a href="${esc(safeUrl(v.page))}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>` : "Wikimedia Commons"}</li>`).join("") || "<li>Belum ada foto.</li>";


  // ---- kutipan: satu kutipan hari ini, lalu semua kutipan bisa disaring per tema
  const QT = Array.isArray(window.QUOTES) ? window.QUOTES : [];
  if (QT.length && $("#kutipan")) {
    const qHero = $("#qhero"), qGrid = $("#qgrid"), qChips = $("#qchips");
    const TAGS = window.QUOTE_TAGS || [["semua", "Semua"]];
    const tagName = Object.fromEntries(TAGS);
    const personOf = name => people.find(p => p.name === name && !(p.personal || p.field === "pribadi"));
    const who = (q, size) => {
      const p = personOf(q.by), face = p ? avatar(bornItem(p) || { face: p.name, title: p.name, photo: photoOf(p.name) }, size, "in") : avatar({ face: q.by, title: q.by, photo: photoOf(q.by) }, size, "btn");
      const inner = `${face}<span><b>${esc(q.by)}</b><small>${esc(q.role || "")}</small></span>`;
      return p ? `<button type="button" class="qwho" data-profile="${p.id}" title="${LL("Profil", "Profile:")} ${esc(p.name)}">${inner}</button>` : `<span class="qwho">${inner}</span>`;
    };
    // kutipan tampil dalam bahasa aslinya; terjemahan Indonesia jadi baris kecil di bawahnya
    const plain = q => `“${q.orig || q.text}” (${q.by})`;
    const body = (q, big) => `<blockquote class="qtext"${q.orig ? ` lang="${LL("en", "id")}"` : ""}><p>${esc(q.orig || q.text)}</p></blockquote>
      ${q.orig ? `<p class="qorig"><span>${LL("Artinya:", "Meaning:")}</span> ${esc(q.text)}</p>` : ""}
      ${q.note ? `<p class="qnote">${IC("lightbulb")}${esc(q.note)}</p>` : ""}
      <figcaption class="qfoot">${who(q, big ? 46 : 34)}<button type="button" class="ibtn qcopy" data-qcopy="${QT.indexOf(q)}" aria-label="${LL("Salin kutipan", "Copy the quote by")} ${esc(q.by)}" title="${LL("Salin", "Copy")}">${IC("copy")}</button></figcaption>
      <p class="qsrc">${esc(q.src)}</p>`;
    const dayIdx = () => { const d = new Date(), s0 = new Date(d.getFullYear(), 0, 0); return Math.floor((d - s0) / 864e5) % QT.length; };
    let heroI = dayIdx(), heroDay = true;
    const drawHero = () => {
      const q = QT[heroI];
      qHero.innerHTML = `<div class="qhtop"><p class="qhlab">${IC("quote")}${heroDay ? LL("Kutipan hari ini", "Quote of the Day") : LL("Kutipan acak", "Random Quote")}</p>
        <button type="button" class="pill sm ghost qnext" data-qnext>${IC("shuffle")}${LL("Kutipan lain", "Another quote")}</button></div>${body(q, true)}`;
    };
    let tag = "semua";
    const drawGrid = () => {
      const list = QT.filter(q => tag === "semua" || q.tags.includes(tag));
      qChips.innerHTML = TAGS.map(([k, lab]) => `<button type="button" class="chip" data-qtag="${k}" aria-pressed="${k === tag}">${esc(lab)}<span class="qn">${k === "semua" ? QT.length : QT.filter(q => q.tags.includes(k)).length}</span></button>`).join("");
      qGrid.innerHTML = list.map(q => `<figure class="kqcard"><div class="qtags">${q.tags.map(t => `<span class="qtag">${esc(tagName[t] || t)}</span>`).join("")}</div>${body(q, false)}</figure>`).join("");
    };
    const onQ = ev => {
      const t = ev.target.closest("[data-qtag]"); if (t) { tag = t.dataset.qtag; drawGrid(); return; }
      if (ev.target.closest("[data-qnext]")) { let n; do n = Math.floor(Math.random() * QT.length); while (QT.length > 1 && n === heroI); heroI = n; heroDay = false; drawHero(); return; }
      const c = ev.target.closest("[data-qcopy]"); if (c) { const q = QT[+c.dataset.qcopy]; if (q) copyText(plain(q), LL("Kutipan disalin", "Quote copied")); }
    };
    $("#kutipan").addEventListener("click", onQ); qHero.addEventListener("click", onQ);
    drawHero(); drawGrid();
  }
  const openUnit = ui => window.TL_SHOW?.unit(ui);
  window.TL = { jumpTo, evByTitle, items, esc, IC, state, gloss, store, toast, nameBox, avatar, fmtWhen, yr, goPane, sfx, bingkai, openUnit, openRima: id => openRima(id), reduceMotion, WZB, umum };
  renderSaved(); renderMyPhotos();
  syncOrder();
  renderDaily();
  renderCollections();
  fromHash();
  syncChips();
  renderStats();
  drawChart();
  whenShown("linimasa", renderList);
}
