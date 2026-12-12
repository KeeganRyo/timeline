{
  const D = window.TIMELINE;
  const IMG = window.IMAGES || {};
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // penjelasan untuk orang awam (explain.js): primer, kamus istilah, cerita koleksi, "Gampangnya"
  const EX = Object.assign({ primer: [], glossary: [], stories: {}, simple: {} }, window.EXPLAIN || {});
  const GL = EX.glossary;
  const aliasMap = new Map();
  GL.forEach((g, i) => g.alias.forEach(a => aliasMap.set(a.toLowerCase(), i)));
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
      out += esc(str.slice(last, m.index)) + `<button type="button" class="term" data-term="${gi}">${esc(m[0])}</button>`;
      last = m.index + m[0].length;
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
  const yr = y => (y < 0 ? `${-y} SM` : `${y}`);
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
  const century = y => (y > 0 ? `Abad ke-${Math.ceil(y / 100)}` : `Abad ke-${Math.ceil(-y / 100)} SM`);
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
  const photoOf = (key, own) => (own ? { src: own } : IMG[key] || null);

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
      photo: photoOf(e.title, e.photo), face: e.title, sources: e.sources || [],
      title: e.title, date: parse(e.date), end: e.end ? parse(e.end) : null, approx: e.approx, note: e.note, context: e.context, facts: e.facts || [], effects: e.effects || [], whoNames: e.who || [], simple: EX.simple[e.title] || ""
    });
  }
  items.forEach((it, i) => {
    it.id = "k" + i;
    it.t = dec(it.date);
    it.status = it.checked ? "checked" : "draft";
    it.place = (D.places || {})[it.title] || null;
    if (!it.context && it.person && it.kind === "born") it.context = it.person.context;
    it.text = [it.title, it.aka, it.context, it.simple, ...it.facts].join(" ").toLowerCase();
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
    GROUPS.push({ key: "status", label: "Cek fakta", opts: { checked: "Sudah dicek", draft: "Draf" } });
  }

  // size in px gives a round face; a class name gives a face sized by CSS
  const avatar = (it, size) => {
    const ph = it.photo;
    const attr = typeof size === "number" ? `class="av" style="--s:${size}px"` : `class="av ${size}${ph ? " has" : ""}"`;
    return `<span ${attr}>${ph ? `<img src="${esc(ph.src)}" alt="" loading="lazy">` : esc(initials(it.face))}</span>`;
  };

  // ---- state
  const store = {
    get(k, d) { try { const v = localStorage.getItem("tl." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("tl." + k, JSON.stringify(v)); } catch {} }
  };
  const state = {
    q: "", f: {},
    personal: store.get("personal", false), asc: store.get("asc", true), era: store.get("era", "modern"),
    year: null, active: null, col: null
  };
  const hooks = [];
  const visibleAll = () => items.filter(it => state.personal || !it.personal);

  // ---- header
  const renderStats = () => {
    const all = visibleAll();
    const ts = all.map(it => it.date.y).concat(all.filter(i => i.end).map(i => i.end.y));
    const lo = Math.min(...ts), hi = Math.max(...ts);
    const n = people.filter(p => state.personal || !p.personal).length;
    $("#stats").innerHTML = [["Kejadian", all.length], ["Tokoh", n], ["Tahun", yearsBetween({ y: lo }, { y: hi }).toLocaleString("id-ID")]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#lede").textContent = `${all.length} kejadian yang tercatat, dari ${yr(lo)} sampai ${yr(hi)}, lengkap dengan fakta menarik di setiap kejadian.`;
  };

  // ---- hero: tokoh acak, tombol bar atas, penanda bagian aktif
  const featPool = people.filter(p => !p.personal && (p.field === "bisnis" || p.field === "ekonomi") && photoOf(p.name, p.photo));
  let featAt = Math.floor(Math.random() * Math.max(1, featPool.length));
  const renderFeat = (swap) => {
    const el = $("#feat"); if (!el || !featPool.length) return;
    const p = featPool[(featAt + featPool.length) % featPool.length];
    const ph = photoOf(p.name, p.photo);
    const span = p.x ? `${yr(p.b.y)}–${yr(p.x.y)}` : `Lahir ${yr(p.b.y)}`;
    el.innerHTML = `<button type="button" class="fcard" data-profile="${p.id}">
        <span class="fpic"><img src="${esc(ph.src)}" alt="" loading="lazy"></span>
        <span class="ftext"><span class="flab">Tokoh acak</span><b>${esc(p.name)}</b><span class="fyrs">${esc(span)}</span></span>
      </button>
      <div class="fnav"><i></i><button type="button" class="fbtn" data-feat="-1" aria-label="Tokoh sebelumnya">←</button><button type="button" class="fbtn on" data-feat="1" aria-label="Tokoh berikutnya">→</button></div>`;
    if (swap) el.querySelector(".fcard").classList.add("swap");
  };
  renderFeat();
  $("#feat")?.addEventListener("click", ev => {
    const b = ev.target.closest("[data-feat]"); if (!b) return;
    featAt += +b.dataset.feat; renderFeat(true);
  });
  $("#tbstory")?.addEventListener("click", () => $("#storybtn").click());
  $("#tbsearch")?.addEventListener("click", () => {
    $("#controls").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setTimeout(() => $("#q").focus({ preventScroll: true }), 350);
  });
  if ("IntersectionObserver" in window) {
    const navLinks = [...document.querySelectorAll("#nav a")];
    const secs = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const seen = new Map();
    const io = new IntersectionObserver(ents => {
      for (const e of ents) seen.set(e.target.id, e.isIntersecting ? e.boundingClientRect.top : null);
      const vis = secs.filter(s => seen.get(s.id) != null);
      const cur = vis.length ? vis[0].id : null;
      for (const a of navLinks) {
        const on = a.getAttribute("href") === "#" + cur;
        a.classList.toggle("on", on);
        if (on && a.dataset.on !== "1") { const box = a.parentElement; if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: a.offsetLeft - box.clientWidth / 2 + a.offsetWidth / 2 }); }
        a.dataset.on = on ? "1" : "";
      }
    }, { rootMargin: "-120px 0px -55% 0px" });
    secs.forEach(s => io.observe(s));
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
        <button class="nm" type="button" data-profile="${p.id}" title="Profil ${esc(p.name)}">${avatar(bornItem(p), 30)}<span>${esc(p.name)}</span></button>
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
      if (on) alive.push(`<span class="who">${avatar(bornItem(p), 34)}${esc(p.name)} <em>${yearsBetween(p.b, { y })}</em></span>`);
    }
    const near = items.filter(it => it.kind === "event" && (state.personal || !it.personal) &&
      (it.end ? y >= it.date.y && y <= it.end.y : it.date.y === y));
    $("#readout").innerHTML = `
      <span class="yr">${esc(yr(y))}</span>
      <div class="faces">${alive.length ? alive.join("") : `<p>Tidak ada tokoh tercatat yang hidup di tahun ini.</p>`}</div>
      <p>${near.length ? `Peristiwa tahun ini: <b>${near.map(it => esc(it.title)).join(", ")}</b>` : alive.length ? "Angka di samping nama adalah perkiraan usia di tahun itu." : ""}</p>`;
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
  const jumpTo = id => {
    const it = items.find(i => i.id === id);
    if (it && it.personal && !state.personal) return;
    if (it && !passes(it)) resetFilters();
    if (state.q) { state.q = ""; $("#q").value = ""; syncChips(); }
    renderList();
    const el = document.getElementById(id);
    jumpLock = Date.now() + 1500;
    if (el) { el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" }); setActive(id); }
  };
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
  $("#colchip").addEventListener("click", ev => { if (ev.target.closest(".x")) { state.col = null; syncChips(); renderList(); } });
  $("#reset").addEventListener("click", () => { state.q = ""; $("#q").value = ""; resetFilters(); renderList(); });
  for (const g of GROUPS) state.f[g.key] = allOf(g);
  const personalBox = $("#personal");
  personalBox.checked = state.personal;
  personalBox.addEventListener("change", () => {
    state.personal = personalBox.checked; store.set("personal", state.personal);
    const fs = state.f.field;
    if (!state.personal && fs.size === 1 && fs.has("pribadi")) state.f.field = allOf(GROUPS[2]);
    syncChips(); renderStats(); drawChart(); renderList(); renderDaily(); renderCollections();
  });
  $("#q").addEventListener("input", ev => { state.q = ev.target.value.trim().toLowerCase(); syncChips(); renderList(); });
  const orderBtn = $("#order");
  const syncOrder = () => { orderBtn.textContent = state.asc ? "Terlama dulu" : "Terbaru dulu"; };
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
  const simpleHtml = (it, u) => it.simple ? `<div class="simple"><h5>Gampangnya</h5><p>${gloss(it.simple, u)}</p></div>` : "";
  const ctxHtml = (it, u) => it.context ? `<div class="ctx"><h5>Konteks</h5><p>${gloss(it.context, u)}</p></div>` : "";
  const moreLabel = it => (it.context ? "Konteks & " : "") + (it.facts.length > 1 ? `${it.facts.length - 1} fakta lainnya` : "selengkapnya");
  const factsHtml = (it, u) => it.facts.length
    ? `<ul class="facts">${it.facts.map(f => `<li>${u ? gloss(f, u) : esc(f)}</li>`).join("")}</ul>`
    : it.kind === "died" ? "" : `<p class="empty">Belum ada catatan.</p>`;
  const linkLi = (l, dir) => `<li><button type="button" data-goto="${l.it.id}"><span class="ldir">${dir}</span><b>${esc(l.it.title)}</b><em>${esc(fmtWhen(l.it))}</em></button>${l.why ? `<p>${esc(l.why)}</p>` : ""}</li>`;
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
    ? `<div class="links"><h5>Saling memengaruhi</h5><ul>${it.in.map(l => linkLi(l, "Dipicu")).join("")}${it.out.map(l => linkLi(l, "Memicu")).join("")}</ul><button class="btn chainbtn" type="button" data-chain="${it.id}">Putar rantai sebab-akibat · ${chainOf(it).length} kejadian</button></div>` : "";
  const whoHtml = it => it.who && it.who.length
    ? `<div class="who"><h5>Tokoh terlibat</h5><div class="pchips">${it.who.filter(q => state.personal || !q.personal).map(q => chip(q)).join("")}</div></div>` : "";
  const wikiQ = it => `https://id.wikipedia.org/w/index.php?search=${encodeURIComponent(it.person ? it.person.name : it.title)}`;
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
  const srcHtml = it => `<p class="src">${it.checked ? "Sudah dicek" : "Draf, belum dicek"}${it.sources.length ? ". Sumber: " + it.sources.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(host(u))}</a>`).join(", ") : ""}. <a href="${wikiQ(it)}" target="_blank" rel="noopener">Cek di Wikipedia</a></p>`;
  const tagsHtml = it => `<div class="tags">
      <span class="tag cat-${esc(it.field)}"><i></i>${esc(LABEL[it.field] || it.field)}</span>
      <span class="tag">${esc(LABEL[it.region] || it.region)}</span>
      <span class="tag">${kindLabel(it)}</span>
      ${it.checked ? "" : `<span class="tag draft">draf</span>`}
    </div>`;

  const itemHtml = (it, u = new Set()) => `<li class="item ${it.kind} cat-${esc(it.field)}" id="${it.id}" tabindex="0">
      <div class="when">${esc(fmtWhen(it))}${it.note ? `<small>${esc(it.note)}</small>` : ""}</div>
      <span class="dot" aria-hidden="true"></span>
      <div class="body">
        ${avatar(it, "port")}
        <h4>${esc(it.title)}</h4>
        ${it.aka ? `<p class="sub">${esc(it.aka)}</p>` : ""}
        ${subline(it) ? `<p class="sub">${esc(subline(it))}</p>` : ""}
        ${simpleHtml(it, u)}<div class="more">${factsHtml(it, u)}${ctxHtml(it, u)}${it.facts.length > 1 || it.context ? `<button class="morebtn" type="button" aria-expanded="false" data-label="${esc(moreLabel(it))}">${esc(moreLabel(it))}</button>` : ""}${whoHtml(it)}${linksHtml(it)}${it.person ? `<button class="plink" type="button" data-profile="${it.person.id}">Lihat profil ${esc(it.person.name)}</button>` : ""}${tagsHtml(it)}</div>
      </div>
    </li>`;

  const panel = $("#panel");
  panel.addEventListener("click", ev => { const g = ev.target.closest("[data-goto]"); if (g) jumpTo(g.dataset.goto); });
  const renderPanel = it => {
    if (!it) { panel.innerHTML = ""; return; }
    const used = new Set();
    const ph = it.photo;
    const pic = ph
      ? `<img src="${esc(ph.src)}" alt="${esc(it.face)}">`
      : it.kind === "event" ? `<span class="bigyr">${esc(fmtWhen(it))}</span>` : `<span class="ini">${esc(initials(it.face))}</span>`;
    const cap = ph && ph.artist ? `<figcaption>Foto: ${esc(ph.artist)}, ${esc(ph.license)}</figcaption>` : "";
    panel.innerHTML = `<article class="plate swap">
      <figure><div class="pic">${pic}</div>${cap}</figure>
      <div class="pwhen">${esc(fmtWhen(it))}</div>
      <h3>${esc(it.title)}</h3>
      ${it.aka ? `<p class="aka">${esc(it.aka)}</p>` : ""}
      ${subline(it) ? `<p class="sub">${esc(subline(it))}</p>` : ""}
      ${it.note ? `<p class="note">${esc(it.note)}</p>` : ""}
      ${simpleHtml(it, used)}
      ${ctxHtml(it, used)}
      ${factsHtml(it, used)}
      ${whoHtml(it)}
      ${linksHtml(it)}
      ${it.place ? `<p class="where">${esc(it.place[2])}</p>` : ""}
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
    if (wide.matches) renderPanel(items.find(i => i.id === id));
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
      tl.innerHTML = `<li class="none">Tidak ada kejadian yang cocok dengan filter ini. Coba kata kunci lain atau pilih "Semua".</li>`;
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
    const it = p ? bornItem(p) : { photo: null, face: n.name || "?", kind: "born" };
    const name = p ? p.name : n.name;
    const years = p ? `${yr(p.b.y)}–${p.x ? yr(p.x.y) : "kini"}` : n.years || "";
    const info = n.info || (p && p.aka) || "";
    const inner = `${avatar(it, "fam")}<span class="fn">${esc(name)}</span>${years ? `<span class="fy">${esc(years)}</span>` : ""}${info ? `<span class="fi">${esc(info)}</span>` : ""}`;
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
  $("#families").innerHTML = (D.families || []).map(f => `<article class="fam">
      <h3>${esc(f.name)}</h3>
      <div class="tree"><ul>${famTree(f.tree)}</ul></div>
      ${f.biz ? bizHtml(f.biz) : ""}
    </article>`).join("");

  // ---- guru dan murid
  const MENT = (D.mentors || []).map(([from, to, kind, how]) => ({ from, to, kind, how }));
  const KIND_UP = { guru: "Guru", bos: "Atasan dan mentor", pengaruh: "Panutan, lewat buku atau teladan", mitra: "Mitra" };
  const KIND_DOWN = { guru: "Murid", bos: "Anak didik", pengaruh: "Terinspirasi olehnya", mitra: "Mitra" };
  const mface = name => {
    const p = byName[name];
    const it = p ? bornItem(p) : { photo: null, face: name, kind: "born" };
    return { p, it };
  };
  const mentorRow = (name, label, how, kind) => {
    const { p, it } = mface(name);
    const years = p ? `${yr(p.b.y)}–${p.x ? yr(p.x.y) : "kini"}` : "";
    const head = `${avatar(it, "chip")}<span class="mrn"><b>${esc(name)}</b><em><span class="lkind k-${esc(kind)}">${esc(label)}</span>${years ? ` ${esc(years)}` : ""}</em></span>`;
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
    return `<section><h3>Guru dan murid</h3>
      ${grp("Belajar dari", up.map(m => mentorRow(m.from, KIND_UP[m.kind], m.how, m.kind)))}
      ${grp("Mitra", mates.map(m => mentorRow(m.from === p.name ? m.to : m.from, "Mitra", m.how, "mitra")))}
      ${grp("Murid dan penerus", down.map(m => mentorRow(m.to, KIND_DOWN[m.kind], m.how, m.kind)))}
    </section>`;
  };
  const lineEl = $("#lineages");
  if (lineEl) {
    const covered = new Set();
    const node = (name, depth, seen, via) => {
      const { p, it } = mface(name);
      const years = p ? `${yr(p.b.y)}–${p.x ? yr(p.x.y) : "kini"}` : "";
      const kids = MENT.filter(m => m.from === name && m.kind !== "mitra");
      const mates = MENT.filter(m => m.kind === "mitra" && (m.from === name || m.to === name));
      mates.forEach(m => covered.add(m));
      const rep = seen.has(name); seen.add(name);
      const nm = `${avatar(it, "lin")}<span class="lnm"><b>${esc(name)}</b>${years ? `<em>${esc(years)}</em>` : ""}</span>`;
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
    lineEl.innerHTML = cards + (rest.length ? `<article class="lcard lrest"><h3>Hubungan lain</h3><p class="ldesc">Guru, atasan, dan mitra yang membentuk tokoh-tokoh lain di linimasa.</p>
      <ul class="mlist">${rest.map(m => {
        const a = byName[m.from], b = byName[m.to];
        const nm = (n, q) => q ? `<button type="button" class="glink strong" data-profile="${q.id}">${esc(n)}</button>` : `<b>${esc(n)}</b>`;
        return `<li class="mpair"><p class="mpn">${nm(m.from, a)} <span class="marr" aria-label="${m.kind === "mitra" ? "bermitra dengan" : "membimbing"}">${m.kind === "mitra" ? "&amp;" : "→"}</span> ${nm(m.to, b)} <span class="lkind k-${esc(m.kind)}">${esc(m.kind === "mitra" ? "Mitra" : KIND_UP[m.kind])}</span></p><p>${esc(m.how)}</p></li>`;
      }).join("")}</ul></article>` : "");
    $("#lcount").textContent = `${MENT.length} hubungan`;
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
    const when = n === 0 ? "hari ini" : n === 1 ? "besok" : `${n} hari lagi`;
    const what = it.kind === "born" && !it.person.x ? `genap berusia ${years} tahun` : `genap ${years.toLocaleString("id-ID")} tahun`;
    return `${it.date.d} ${BULAN[it.date.m - 1]} (${when}): ${what}`;
  };
  const dayRow = it => `<button class="drow" type="button" data-jump="${it.id}">
      ${avatar(it, "day")}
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
    const next = dated.filter(it => daysUntil(it.date) > 0).sort((a, b) => daysUntil(a.date) - daysUntil(b.date)).slice(0, now.length ? 3 : 4);
    $("#dday").textContent = `${TODAY.d} ${BULAN[TODAY.m - 1]} ${TODAY.y}`;
    $("#today").innerHTML =
      (now.length ? now.map(dayRow).join("") : `<p class="dnone">Belum ada kejadian tercatat di tanggal ini.</p>`) +
      (next.length ? `<p class="dsub">Segera</p>${next.map(dayRow).join("")}` : "");
    const { pick, total } = trivia();
    $("#trivia").innerHTML = pick.map(t => `<button class="tcard" type="button" data-jump="${t.ev ? t.ev.id : bornItem(t.who[0]).id}">
        <span class="tfaces">${t.who.map(p => avatar(bornItem(p), "tri")).join("")}${t.ev ? avatar(t.ev, "tri") : ""}</span>
        <span class="ttext">${esc(t.text)}</span>
      </button>`).join("") || `<p class="dnone">Tambah lebih banyak tokoh untuk melihat fakta sezaman.</p>`;
    $("#tcount").textContent = total ? `${total} fakta sezaman dihitung dari data` : "";
  };
  $("#shuffle").addEventListener("click", () => { shuffleN++; renderDaily(); });
  for (const id of ["#today", "#trivia"]) $(id).addEventListener("click", ev => {
    const b = ev.target.closest("[data-jump]"); if (b) jumpTo(b.dataset.jump);
  });

  // ---- person profile (opens as a sheet, address #tokoh-name)
  const slug = v => String(v).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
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
  const chip = (p, extra) => `<button class="pchip" type="button" data-profile="${p.id}">${avatar(bornItem(p), "chip")}<span><b>${esc(p.name)}</b>${extra ? `<em>${esc(extra)}</em>` : ""}</span></button>`;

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
      <button class="pclose" type="button" aria-label="Tutup profil">Tutup</button>
      <header class="phead">
        <div class="ppic">${ph ? `<img src="${esc(ph.src)}" alt="${esc(p.name)}">` : `<span>${esc(initials(p.name))}</span>`}</div>
        <div class="pinfo">
          <h2 id="pf-name">${esc(p.name)}</h2>
          ${p.aka ? `<p class="paka">${esc(p.aka)}</p>` : ""}
          <p class="pspan">${esc(span)}</p>
          <p class="page">${esc(ageTxt)}</p>
          <div class="tags"><span class="tag cat-${esc(p.field)}"><i></i>${esc(LABEL[p.field] || p.field)}</span><span class="tag">${esc(LABEL[p.region] || p.region)}</span></div>
          ${ph && ph.artist ? `<p class="pcred">Foto: ${esc(ph.artist)}, ${esc(ph.license)}</p>` : ""}
          <div class="pact"><button class="btn" type="button" data-goto="${born.id}">Lihat di linimasa</button><button class="btn" type="button" id="pcopy">Salin link</button></div>
        </div>
      </header>
      ${p.context ? `<section><h3>Konteks</h3><p class="pctx">${esc(p.context)}</p></section>` : ""}
      <section><h3>Kehidupan</h3>
        <div class="plife">
          <div><p class="plabel">Lahir, ${esc(fmtWhen(born))}</p>${born.note ? `<p class="pnote">${esc(born.note)}</p>` : ""}${factsHtml(born)}</div>
          ${died ? `<div><p class="plabel">Wafat, ${esc(fmt(died.date))}</p>${died.facts.length ? factsHtml(died) : `<p class="empty">Belum ada catatan.</p>`}</div>` : ""}
        </div>
      </section>
      ${fam.length ? `<section><h3>Keluarga</h3><div class="pchips">${fam.map(f => {
        const q = f.m.ref ? byName[f.m.ref] : null;
        return q ? chip(q, f.rel) : `<span class="pchip off"><span class="av chip">${esc(initials(f.m.name))}</span><span><b>${esc(f.m.name)}</b><em>${esc(f.rel)}</em></span></span>`;
      }).join("")}</div></section>` : ""}
      ${mentorSection(p)}
      ${bizOf(p).length ? `<section><h3>Bisnis keluarga</h3>${bizOf(p).map(f => bizHtml(f.biz)).join("")}</section>` : ""}
      ${inv.length ? `<section><h3>Terlibat langsung</h3><ul class="pevents">${inv.map(e => `<li><button type="button" data-goto="${e.id}"><span>${esc(fmtWhen(e))}</span><b>${esc(e.title)}</b><em>${e.t >= dec(p.b) ? `usia ${age(p.b, e.date)} tahun` : p.x && e.t > dec(p.x) ? `${yearsBetween(p.x, e.date)} tahun setelah wafat` : ""}</em></button></li>`).join("")}</ul></section>` : ""}
      ${evs.length ? `<section><h3>Peristiwa lain di masa hidupnya</h3><ul class="pevents">${evs.map(e => `<li><button type="button" data-goto="${e.id}"><span>${esc(fmt(e.date))}</span><b>${esc(e.title)}</b><em>usia ${age(p.b, e.date)} tahun</em></button></li>`).join("")}</ul></section>` : ""}
      ${others.length ? `<section><h3>Sezaman</h3><div class="pchips">${others.map(x => chip(x.o, `hidup bersamaan ${x.n} tahun`)).join("")}</div></section>` : ""}
    </div>`;
    sheet.hidden = false;
    document.body.classList.add("lock");
    sheet.scrollTop = 0;
    const h = "#tokoh-" + slug(p.name);
    if (location.hash !== h) history.pushState(null, "", h);
    sheet.querySelector(".pclose").focus();
    $("#pcopy").addEventListener("click", ev => {
      const url = location.href.split("#")[0] + h;
      const done = t => { ev.target.textContent = t; setTimeout(() => (ev.target.textContent = "Salin link"), 1800); };
      try { navigator.clipboard.writeText(url).then(() => done("Tersalin"), () => done(url)); } catch { done(url); }
    });
  };
  const closeProfile = () => {
    if (sheet.hidden) return;
    sheet.hidden = true; sheet.innerHTML = "";
    if (reel.hidden) document.body.classList.remove("lock");
    if (location.hash.startsWith("#tokoh-")) history.pushState(null, "", location.pathname + location.search);
  };
  const fromHash = () => {
    const h = location.hash.replace(/^#/, "");
    if (!h.startsWith("tokoh-")) { if (!sheet.hidden) { sheet.hidden = true; sheet.innerHTML = ""; if (reel.hidden) document.body.classList.remove("lock"); } return; }
    const p = people.find(x => "tokoh-" + slug(x.name) === h);
    if (p) openProfile(p.id);
  };
  window.addEventListener("hashchange", fromHash);
  window.addEventListener("popstate", fromHash);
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
  const quiz = { score: 0, streak: 0, best: store.get("best", 0), q: null, done: false };
  const pool = () => items.filter(it => state.personal || !it.personal);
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
        return { text: "Mana yang terjadi lebih dulu?", opts: [a, b].map(it => ({ it, label: it.title, ok: it.t === Math.min(a.t, b.t) })),
          explain: [a, b].sort((x, y) => x.t - y.t).map(it => `${it.title}: ${fmtWhen(it)}`).join(". ") + "." };
      }
    }
    if (kind === "age") {
      const p = rand(people.filter(x => x.x && x.b.m && (state.personal || !x.personal)));
      if (p) {
        const v = age(p.b, p.x);
        return { text: `Di usia berapa ${p.name} wafat?`, face: bornItem(p), opts: near(v, 4, 12, x => x > 15).map(x => ({ label: `${x} tahun`, ok: x === v })),
          explain: `${p.name} lahir ${fmt(p.b)} dan wafat ${fmt(p.x)}, di usia ${v} tahun.` };
      }
    }
    const it = rand(P.filter(x => !x.approx && !x.end));
    const v = it.date.y;
    return { text: `Tahun berapa: ${it.title}?`, face: it, opts: near(v, 4, Math.max(8, Math.min(60, Math.abs(v) / 25)), x => x !== 0).map(x => ({ label: yr(x), ok: x === v })),
      explain: `${it.title}: ${fmtWhen(it)}.` };
  };
  const renderQuiz = () => {
    const q = quiz.q;
    $("#qscore").innerHTML = [["Skor", quiz.score], ["Beruntun", quiz.streak], ["Terbaik", quiz.best]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    $("#qcard").innerHTML = `
      ${q.face ? avatar(q.face, "quiz") : ""}
      <p class="qtext">${esc(q.text)}</p>
      <div class="qopts ${q.opts.length === 2 ? "two" : ""}">${q.opts.map((o, i) => `<button class="qopt${quiz.done ? (o.ok ? " right" : o.pick ? " wrong" : "") : ""}" type="button" data-i="${i}" ${quiz.done ? "disabled" : ""}>${o.it ? avatar(o.it, "qface") : ""}<span>${esc(o.label)}</span></button>`).join("")}</div>
      <div class="qfoot">${quiz.done ? `<p class="qexp"><b>${q.opts.some(o => o.pick && o.ok) ? "Benar." : "Kurang tepat."}</b> ${esc(q.explain)}</p><button class="btn qnext" type="button" id="qnext">Soal berikutnya</button>` : ""}</div>`;
  };
  const nextQ = () => { quiz.q = makeQ(); quiz.done = false; renderQuiz(); };
  $("#qcard").addEventListener("click", ev => {
    if (ev.target.closest("#qnext")) { nextQ(); $("#qcard").querySelector(".qopt")?.focus(); return; }
    const b = ev.target.closest(".qopt"); if (!b || quiz.done) return;
    const o = quiz.q.opts[+b.dataset.i]; o.pick = true; quiz.done = true;
    if (o.ok) { quiz.score++; quiz.streak++; if (quiz.streak > quiz.best) { quiz.best = quiz.streak; store.set("best", quiz.best); } }
    else quiz.streak = 0;
    renderQuiz();
    $("#qnext")?.focus();
  });
  nextQ();

  // ---- story mode: one entry per screen, like slides
  const reel = $("#reel");
  const story = { list: [], i: 0, timer: null, title: "" };
  const STORY_MS = 8000;
  // di cerita, tampilkan dulu "kenapa terjadi": pemicu yang juga ada di cerita ini
  const whyHtml = it => {
    const ls = it.in.filter(l => story.list.includes(l.it));
    return ls.length ? `<div class="swhy"><h5>Kenapa terjadi</h5><ul>${ls.map(l => `<li><b>${esc(l.it.title)}</b> (${esc(yr(l.it.date.y))}): ${esc(l.why || "")}</li>`).join("")}</ul></div>` : "";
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
      <figure class="spic">${ph ? `<img src="${esc(ph.src)}" alt="${esc(it.face)}">` : `<span>${esc(it.kind === "event" ? yr(it.date.y) : initials(it.face))}</span>`}</figure>
      <div class="stext">
        <p class="swhen">${esc(fmtWhen(it))}</p>
        <h2>${esc(it.title)}</h2>
        ${subline(it) ? `<p class="sub">${esc(subline(it))}</p>` : ""}
        ${it.place ? `<p class="where">${esc(it.place[2])}</p>` : ""}
        ${simpleHtml(it, used)}
        ${whyHtml(it)}
        ${ctxHtml(it, used)}
        ${factsHtml(it, used)}
        <div class="sact"><button class="btn" type="button" data-goto="${it.id}">Lihat di linimasa</button>${it.person ? `<button class="btn" type="button" data-profile="${it.person.id}">Profil</button>` : ""}</div>
      </div>
    </div>`;
  };
  const showSlide = () => {
    const it = story.list[story.i];
    reel.querySelector(".rstage").innerHTML = slideHtml(it);
    reel.querySelector(".rcount").textContent = `${story.i + 1} / ${story.list.length}`;
    reel.querySelector(".rbar i").style.width = ((story.i + 1) / story.list.length * 100) + "%";
    reel.querySelector(".rprev").disabled = story.i === 0;
    reel.querySelector(".rnext").disabled = story.i === story.list.length - 1;
  };
  const stopPlay = () => { clearInterval(story.timer); story.timer = null; reel.querySelector(".rplay").textContent = "Putar otomatis"; };
  const step = d => {
    const n = story.i + d;
    if (n < 0 || n >= story.list.length) { if (d > 0) stopPlay(); return; }
    story.i = n; showSlide();
  };
  const openStory = (list, title) => {
    list = list.filter(it => state.personal || !it.personal).sort((a, b) => a.t - b.t);
    if (!list.length) return;
    const paras = EX.stories[title];
    if (paras) list = [{ intro: true, title, paras, n: list.length, span: `${yr(list[0].date.y)} sampai ${yr(list[list.length - 1].date.y)}`, in: [] }, ...list];
    story.list = list; story.i = 0; story.title = title;
    reel.innerHTML = `<div class="rtop"><p class="rtitle">${esc(title)}</p><p class="rcount"></p><button class="btn rplay" type="button">Putar otomatis</button><button class="btn rclose" type="button">Tutup</button></div>
      <div class="rbar"><i></i></div>
      <div class="rstage" aria-live="polite"></div>
      <div class="rnav"><button class="btn rprev" type="button">Sebelumnya</button><button class="btn rnext" type="button">Berikutnya</button></div>`;
    reel.hidden = false; document.body.classList.add("lock");
    showSlide();
    reel.querySelector(".rnext").focus();
  };
  const closeStory = () => { if (reel.hidden) return; stopPlay(); reel.hidden = true; reel.innerHTML = ""; if (sheet.hidden) document.body.classList.remove("lock"); };
  reel.addEventListener("click", ev => {
    if (ev.target.closest(".rclose")) return closeStory();
    if (ev.target.closest(".rprev")) { stopPlay(); return step(-1); }
    if (ev.target.closest(".rnext")) { stopPlay(); return step(1); }
    if (ev.target.closest(".rplay")) {
      if (story.timer) return stopPlay();
      if (story.i === story.list.length - 1) { story.i = 0; showSlide(); }
      story.timer = setInterval(() => step(1), STORY_MS);
      ev.target.textContent = "Jeda";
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
    openStory(list, state.col ? state.col.title : list.length === visibleAll().length ? "Seluruh linimasa" : "Linimasa terfilter");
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
      for (const it of list) { const k = it.person ? it.person.name : it.title; if (seen.has(k) || !it.photo) continue; seen.add(k); faces.push(it); if (faces.length === 4) break; }
      return `<article class="col">
        <div class="cfaces">${faces.map(it => `<img src="${esc(it.photo.src)}" alt="">`).join("") || `<span>${esc(c.title[0])}</span>`}</div>
        <div class="cbody">
          <h3>${esc(c.title)}</h3>
          <p class="cdesc">${esc(c.desc || "")}</p>
          ${EX.stories[c.title] ? `<details class="cstory"><summary>Baca pengantarnya</summary>${EX.stories[c.title].map(p => `<p>${gloss(p)}</p>`).join("")}</details>` : ""}
          <p class="cmeta">${list.length} kejadian, ${esc(yr(list[0].date.y))} sampai ${esc(yr(list[list.length - 1].date.y))}</p>
          <div class="cact"><button class="btn dark" type="button" data-story="${c.i}">Putar cerita</button><button class="btn" type="button" data-col="${c.i}">Lihat di linimasa</button></div>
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
    $("#linimasa").scrollIntoView({ behavior: "smooth" });
  });

  // ---- map (Leaflet, loaded only when the section comes near)
  const mapEl = $("#map");
  let map = null, layer = null, lastKey = "";
  const drawMap = () => {
    if (!map) return;
    const list = shownItems().filter(it => it.place);
    const all = shownItems();
    $("#mapnote").textContent = `${list.length} dari ${all.length} kejadian yang tampil punya lokasi. Peta mengikuti filter di linimasa.`;
    const groups = new Map();
    for (const it of list) {
      const k = it.place[0].toFixed(2) + "," + it.place[1].toFixed(2);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(it);
    }
    layer.clearLayers();
    for (const [, g] of groups) {
      g.sort((a, b) => a.t - b.t);
      const it = g[0], ph = it.photo;
      const icon = L.divIcon({
        className: "mk", iconSize: [44, 44], iconAnchor: [22, 22], popupAnchor: [0, -20],
        html: `<span class="mkf cat-${esc(it.field)}">${ph ? `<img src="${esc(ph.src)}" alt="">` : esc(initials(it.face))}</span>${g.length > 1 ? `<b>${g.length}</b>` : ""}`
      });
      L.marker([it.place[0], it.place[1]], { icon, title: g.map(x => x.title).join(", "), keyboard: true })
        .bindPopup(`<div class="mpop"><p class="mplace">${esc(it.place[2])}</p><ul>${g.map(x => `<li><button type="button" data-goto="${x.id}"><span>${esc(fmtWhen(x))}</span><b>${esc(x.title)}</b></button></li>`).join("")}</ul></div>`, { maxWidth: 280 })
        .addTo(layer);
    }
    const key = [...groups.keys()].join("|");
    if (key !== lastKey && list.length) {
      lastKey = key;
      map.fitBounds(L.latLngBounds(list.map(it => [it.place[0], it.place[1]])), { padding: [40, 40], maxZoom: 6 });
    }
  };
  const initMap = () => {
    if (map || !window.L) return;
    map = L.map(mapEl, { scrollWheelZoom: false, worldCopyJump: true, zoomSnap: 0.5 }).setView([10, 60], 2);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd", maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);
    layer = L.layerGroup().addTo(map);
    const zoomCls = () => mapEl.classList.toggle("far", map.getZoom() < 4);
    map.on("zoomend", zoomCls);
    drawMap(); zoomCls();
  };
  hooks.push(drawMap);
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
        ${see.length ? `<p class="psee">Contohnya di linimasa:</p><ul class="pseel">${see.map(it => `<li><button type="button" data-goto="${it.id}"><span>${esc(yr(it.date.y))}</span>${esc(it.title)}</button></li>`).join("")}</ul>` : ""}</div>
      </details>`;
    }).join("");
    const order = GL.map((g, i) => i).sort((a, b) => GL[a].term.localeCompare(GL[b].term, "id"));
    const renderGloss = q => {
      q = (q || "").trim().toLowerCase();
      const named = i => [GL[i].term, ...GL[i].alias].join(" ").toLowerCase().includes(q);
      const starts = i => GL[i].term.toLowerCase().startsWith(q);
      const hit = !q ? order : [...order.filter(starts), ...order.filter(i => !starts(i) && named(i)), ...order.filter(i => !named(i) && GL[i].plain.toLowerCase().includes(q))];
      $("#glist").innerHTML = hit.map(i => {
        const g = GL[i];
        return `<div class="gitem" id="istilah-${i}"><dt>${esc(g.term)}</dt><dd><p>${esc(g.plain)}</p>${g.example ? `<p class="gex">Contoh: ${esc(g.example)}</p>` : ""}${g.alias.length ? `<button type="button" class="glink" data-gsearch="${i}">Cari di linimasa</button>` : ""}</dd></div>`;
      }).join("") || `<p class="empty">Istilah tidak ditemukan.</p>`;
      $("#gcount").textContent = `${hit.length} istilah`;
    };
    renderGloss("");
    $("#gq").addEventListener("input", ev => renderGloss(ev.target.value));
    kamus.addEventListener("click", ev => {
      const g = ev.target.closest("[data-goto]"); if (g) return jumpTo(g.dataset.goto);
      const s = ev.target.closest("[data-gsearch]"); if (s) searchTerm(+s.dataset.gsearch);
    });
  }
  // cari semua kejadian yang memakai sebuah istilah
  const searchTerm = i => {
    const g = GL[i]; if (!g || !g.alias.length) return;
    const q = $("#q"); q.value = g.alias[0]; q.dispatchEvent(new Event("input", { bubbles: true }));
    $("#linimasa").scrollIntoView({ behavior: "smooth" });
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
    gpop.innerHTML = `<p class="gterm">${esc(g.term)}</p><p>${esc(g.plain)}</p>${g.example ? `<p class="gex">Contoh: ${esc(g.example)}</p>` : ""}
      <div class="gact">${g.alias.length ? `<button type="button" class="btn" data-gsearch="${i}">Cari kejadian lain</button>` : ""}<button type="button" class="btn" data-gkamus="${i}">Buka kamus</button><button type="button" class="btn gx" aria-label="Tutup">Tutup</button></div>`;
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
    if (s) return searchTerm(+s.dataset.gsearch);
    $("#gq").value = ""; renderGlossAll();
    const el = document.getElementById("istilah-" + k.dataset.gkamus);
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1800); }
  }, true);
  const renderGlossAll = () => $("#gq").dispatchEvent(new Event("input"));
  document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !gpop.hidden) { ev.stopImmediatePropagation(); closeGpop(); } }, true);
  document.addEventListener("scroll", closeGpop, { passive: true, capture: true });
  addEventListener("resize", closeGpop);

  // ---- analisis: grafik kurs rupiah + esai
  const anal = $("#analisis");
  if (anal && EX.fx && EX.fx.length) {
    const BLN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    const rp = v => "Rp" + v.toLocaleString("id-ID");
    const FX = EX.fx.map(p => {
      const [y, m] = p.d.split("-").map(Number);
      const it = p.ev ? evByTitle.get(p.ev) : null;
      return { ...p, y, m, x: y + (m - .5) / 12, when: `${BLN[m - 1]} ${y}`, it: it && (state.personal || !it.personal) ? it : null };
    });
    const first = FX[0], last = FX[FX.length - 1], peak = FX.reduce((a, b) => (b.v > a.v && b.y < 2000 ? b : a));
    const lost = Math.round((1 - FX[1].v / last.v) * 100);
    $("#fxstats").innerHTML = [
      [`${FX[1].when}`, rp(FX[1].v)], [`Titik terlemah 1998`, rp(peak.v)], [last.when, rp(last.v)], ["Nilai rupiah yang hilang", `±${lost}%`]
    ].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#fxnote").textContent = "Angka dibulatkan: kurs resmi sampai Agustus 1997, lalu kurs pasar (akhir tahun, kecuali yang bertanggal bulan). Cukup untuk melihat pola, bukan untuk transaksi.";
    $("#fxtable").innerHTML = `<thead><tr><th scope="col">Waktu</th><th scope="col">Rupiah per dolar</th><th scope="col">Kejadian</th></tr></thead><tbody>${FX.map(p => `<tr><td>${esc(p.when)}</td><td>${esc(rp(p.v))}</td><td>${p.it ? `<button type="button" class="glink" data-goto="${p.it.id}">${esc(p.label || p.it.title)}</button>` : esc(p.label || "")}</td></tr>`).join("")}</tbody>`;
    const plot = $("#fxplot");
    plot.setAttribute("aria-label", `Grafik garis kurs rupiah per dolar Amerika dari ${first.y} sampai ${last.y}: dari ${rp(first.v)} menjadi ${rp(last.v)}, dengan lonjakan ke ${rp(peak.v)} pada ${peak.when}. Gunakan panah kiri dan kanan untuk menelusuri titik, Enter untuk membuka kejadian.`);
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
      const fmtY = v => v >= 1000 ? (v / 1000).toLocaleString("id-ID") + " rb" : String(v);
      const d = FX.map((p, i) => `${i ? "L" : "M"}${sx(p.x).toFixed(1)},${sy(p.v).toFixed(1)}`).join("");
      const pts = FX.map(p => ({ X: sx(p.x), Y: sy(p.v) }));
      geo = { pts, m, W, H };
      plot.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
        <g class="fxgrid">${yt.map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${sy(Math.max(v, logScale ? vmin : 0))}" y2="${sy(Math.max(v, logScale ? vmin : 0))}"/><text x="${m.l - 8}" y="${sy(Math.max(v, logScale ? vmin : 0)) + 4}" text-anchor="end">${fmtY(v)}</text>`).join("")}</g>
        <g class="fxax">${xt.map(y => `<text x="${sx(y)}" y="${H - 8}" text-anchor="middle">${y}</text>`).join("")}<line x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/></g>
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
      tip.querySelector(".fxl").textContent = p.it ? `${p.label || p.it.title}: ketuk untuk membuka` : (p.label || "");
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
        <details${n === 0 ? " open" : ""}><summary>Baca analisisnya</summary>
          <div class="ebody">${a.body.map(b => `<p>${gloss(b, used)}</p>`).join("")}
          ${see.length ? `<p class="psee">Kejadian yang dibahas:</p><ul class="pseel">${see.map(it => `<li><button type="button" data-goto="${it.id}"><span>${esc(yr(it.date.y))}</span>${esc(it.title)}</button></li>`).join("")}</ul>` : ""}</div>
        </details>
      </article>`;
    }).join("");
  }
  if (anal) anal.addEventListener("click", ev => {
    const g = ev.target.closest("[data-goto]"); if (g && !g.closest("#fxplot")) jumpTo(g.dataset.goto);
  });

  // ---- photo credits
  $("#credits").innerHTML = Object.entries(IMG).map(([k, v]) =>
    `<li>${esc(k)}: ${esc(v.artist)}, ${esc(v.license)}, <a href="${esc(v.page)}">Wikimedia Commons</a></li>`).join("") || "<li>Belum ada foto.</li>";

  syncOrder();
  renderDaily();
  renderCollections();
  fromHash();
  syncChips();
  renderStats();
  drawChart();
  renderList();
}
