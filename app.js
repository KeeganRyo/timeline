{
  const D = window.TIMELINE;
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const CATS = { dunia: "Sejarah dunia", indonesia: "Indonesia", bisnis: "Bisnis", personal: "Pribadi" };

  const now = new Date();
  const TODAY = { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };

  // "-356-07-20" -> { y: -356, m: 7, d: 20 }
  const parse = s => {
    const m = /^(-?)(\d+)(?:-(\d\d)(?:-(\d\d))?)?$/.exec(String(s).trim());
    if (!m) return null;
    return { y: (m[1] ? -1 : 1) * +m[2], m: m[3] ? +m[3] : 0, d: m[4] ? +m[4] : 0 };
  };
  const dec = p => p.y + ((p.m || 1) - 1) / 12 + ((p.d || 1) - 1) / 365;
  // years between two dates, with no year zero between 1 SM and 1 M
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
      const span = a.y < 0 && b.y < 0 ? `${-a.y}–${-b.y} SM` : `${yr(a.y)}–${yr(b.y)}`;
      return (it.approx ? "sekitar " : "") + span;
    }
    return (it.approx ? "sekitar " : "") + fmt(it.date);
  };
  const century = y => (y > 0 ? `Abad ke-${Math.ceil(y / 100)}` : `Abad ke-${Math.ceil(-y / 100)} SM`);

  // ---- build people and timeline items
  const people = D.people.map((p, i) => ({
    ...p, id: "p" + i, b: parse(p.born), x: p.died ? parse(p.died) : null
  }));

  const items = [];
  for (const p of people) {
    items.push({
      kind: "born", person: p, cat: p.cat, personal: !!p.personal, checked: !!p.checked,
      title: `${p.name} lahir`, aka: p.aka, date: p.b, approx: p.approx, note: p.note,
      facts: p.facts || []
    });
    if (p.x) items.push({
      kind: "died", person: p, cat: p.cat, personal: !!p.personal, checked: !!p.checked,
      title: `${p.name} wafat`, date: p.x, facts: p.death || []
    });
  }
  for (const e of D.events) {
    items.push({
      kind: "event", cat: e.cat, personal: !!e.personal || e.cat === "personal", checked: !!e.checked,
      title: e.title, date: parse(e.date), end: e.end ? parse(e.end) : null, approx: e.approx,
      note: e.note, facts: e.facts || []
    });
  }
  items.forEach(it => { it.t = dec(it.date); it.text = [it.title, it.aka, ...it.facts].join(" ").toLowerCase(); });

  // ---- state
  const store = {
    get(k, d) { try { const v = localStorage.getItem("tl." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("tl." + k, JSON.stringify(v)); } catch {} }
  };
  const state = {
    q: "",
    cats: new Set(Object.keys(CATS)),
    personal: store.get("personal", false),
    asc: store.get("asc", true),
    era: store.get("era", "modern"),
    year: null
  };

  // ---- header figures
  const visibleAll = () => items.filter(it => state.personal || !it.personal);
  const renderStats = () => {
    const all = visibleAll();
    const ts = all.map(it => it.date.y).concat(all.filter(i => i.end).map(i => i.end.y));
    const lo = Math.min(...ts), hi = Math.max(...ts);
    const n = people.filter(p => state.personal || !p.personal).length;
    $("#stats").innerHTML = [
      ["Kejadian", all.length],
      ["Tokoh", n],
      ["Rentang", `${yearsBetween({ y: lo }, { y: hi }).toLocaleString("id-ID")} th`]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#lede").textContent = `${all.length} kejadian yang tercatat, dari ${yr(lo)} sampai ${yr(hi)}, lengkap dengan fakta menarik di tiap kejadian.`;
  };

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
      const end = p.x ? dec(p.x) : dec(TODAY);
      const b = Math.min(100, pct(end, e));
      const w = Math.max(.8, b - a);
      const label = `${yr(p.b.y)}–${p.x ? yr(p.x.y) : "kini"}`;
      return `<div class="row cat-${esc(p.cat)}" data-id="${p.id}">
        <div class="nm" title="${esc(p.name)}">${esc(p.name)}</div>
        <div class="tr"><span class="bar${p.x ? "" : " alive"}" style="left:${a}%;width:${w}%"></span><span class="yrs">${esc(label)}</span></div>
      </div>`;
    }).join("");

    chart.innerHTML = `
      <div class="axis">${ticks.map(y => `<span style="left:${pct(y, e)}%">${esc(yr(y))}</span>`).join("")}</div>
      <div class="marks">${evs.map(it => `<span class="mark cat-${esc(it.cat)}" style="left:${pct(it.t, e)}%;background:var(--c)" title="${esc(it.title)}"></span>`).join("")}</div>
      ${rows || `<p class="hint">Belum ada tokoh di era ini.</p>`}
      <div class="cursor" id="cursor"></div>`;
    chart.classList.toggle("on", ps.length > 0);
    // keep year labels inside the track: after the bar, else before it, else inside it
    for (const row of chart.querySelectorAll(".row")) {
      const tr = row.querySelector(".tr"), bar = row.querySelector(".bar"), lab = row.querySelector(".yrs");
      const T = tr.getBoundingClientRect(), B = bar.getBoundingClientRect(), L = lab.offsetWidth + 8;
      lab.style.left = lab.style.right = "";
      if (B.right + L <= T.right) lab.style.left = `${B.right - T.left + 8}px`;
      else if (B.left - L >= T.left) lab.style.right = `${T.right - B.left + 8}px`;
      else { lab.style.left = `${B.left - T.left + 8}px`; lab.classList.add("in"); }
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
      const a = p.b.y, b = p.x ? p.x.y : TODAY.y;
      const on = y >= a && y <= b;
      const row = chart.querySelector(`[data-id="${p.id}"]`);
      if (row) row.classList.toggle("off", !on);
      if (on) alive.push(`${esc(p.name)} <span>(${yearsBetween(p.b, { y })})</span>`);
    }
    const near = items.filter(it => it.kind === "event" && (state.personal || !it.personal) &&
      (it.end ? y >= it.date.y && y <= it.end.y : it.date.y === y));
    $("#readout").innerHTML = `
      <span class="yr">${esc(yr(y))}</span>
      <p>${alive.length ? `Masih hidup: <b>${alive.join(", ")}</b>` : "Tidak ada tokoh tercatat yang hidup di tahun ini."}</p>
      <p>${near.length ? `Peristiwa: <b>${near.map(it => esc(it.title)).join(", ")}</b>` : "Angka dalam kurung adalah perkiraan usia di tahun itu."}</p>`;
  };

  const fromPointer = ev => {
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
  let lastW = 0;
  const ro = new ResizeObserver(() => { if (chart.clientWidth !== lastW) { lastW = chart.clientWidth; drawChart(); } });
  ro.observe(chart);

  // ---- controls
  $("#cats").innerHTML = Object.entries(CATS).map(([k, v]) =>
    `<button class="chip cat-${k}" type="button" data-cat="${k}" aria-pressed="true"><i></i>${esc(v)}</button>`).join("");
  $("#cats").addEventListener("click", ev => {
    const b = ev.target.closest("[data-cat]"); if (!b) return;
    const k = b.dataset.cat;
    state.cats.has(k) ? state.cats.delete(k) : state.cats.add(k);
    b.setAttribute("aria-pressed", state.cats.has(k));
    renderList();
  });
  const personalBox = $("#personal");
  personalBox.checked = state.personal;
  const syncPersonalChip = () => { $('[data-cat="personal"]').hidden = !state.personal; };
  personalBox.addEventListener("change", () => {
    state.personal = personalBox.checked; store.set("personal", state.personal);
    syncPersonalChip(); renderStats(); drawChart(); renderList();
  });
  $("#q").addEventListener("input", ev => { state.q = ev.target.value.trim().toLowerCase(); renderList(); });
  const orderBtn = $("#order");
  const syncOrder = () => { orderBtn.textContent = state.asc ? "Urutan: terlama dulu" : "Urutan: terbaru dulu"; };
  orderBtn.addEventListener("click", () => { state.asc = !state.asc; store.set("asc", state.asc); syncOrder(); renderList(); });

  // ---- timeline list
  const subline = it => {
    const p = it.person;
    if (!p) return "";
    if (it.kind === "died") return `Wafat di usia ${age(p.b, p.x)} tahun.`;
    if (p.x) return `Hidup ${age(p.b, p.x)} tahun, sampai ${yr(p.x.y)}.`;
    return p.b.m ? `Kini berusia ${age(p.b, TODAY)} tahun.` : `Kini sekitar ${yearsBetween(p.b, TODAY)} tahun.`;
  };

  const card = (it, side) => {
    const kindLabel = it.kind === "born" ? "Kelahiran" : it.kind === "died" ? "Wafat" : "Peristiwa";
    const facts = it.facts.length
      ? `<ul>${it.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>`
      : it.kind === "died" ? "" : `<p class="empty">Belum ada catatan.</p>`;
    return `<li class="item ${it.kind} ${side} cat-${esc(it.cat)}">
      <span class="dot" aria-hidden="true"></span>
      <article class="card">
        <div class="when">${esc(fmtWhen(it))}${it.note ? `<small>${esc(it.note)}</small>` : ""}</div>
        <h4>${esc(it.title)}${it.aka ? ` <span class="aka">(${esc(it.aka)})</span>` : ""}</h4>
        ${subline(it) ? `<p class="sub">${esc(subline(it))}</p>` : ""}
        ${facts}
        <div class="tags">
          <span class="tag"><i></i>${esc(CATS[it.cat] || it.cat)}</span>
          <span class="tag">${kindLabel}</span>
          ${it.checked ? "" : `<span class="tag draft">draf</span>`}
        </div>
      </article>
    </li>`;
  };

  const renderList = () => {
    const shown = items
      .filter(it => (state.personal || !it.personal) && state.cats.has(it.cat) && (!state.q || it.text.includes(state.q)))
      .sort((a, b) => (state.asc ? a.t - b.t : b.t - a.t));
    const total = visibleAll().length;
    $("#count").textContent = shown.length === total
      ? `Menampilkan semua ${total} kejadian.`
      : `Menampilkan ${shown.length} dari ${total} kejadian.`;

    if (!shown.length) {
      $("#tl").innerHTML = `<li class="none">Tidak ada kejadian yang cocok. Coba kata kunci lain atau nyalakan kategori lain.</li>`;
      return;
    }
    let html = "", lastC = null, prev = null, side = 0;
    for (const it of shown) {
      const c = century(it.date.y);
      if (prev) {
        const g = Math.abs(yearsBetween(state.asc ? prev.date : it.date, state.asc ? it.date : prev.date));
        if (g >= 40) html += `<li class="gap"><span>${g.toLocaleString("id-ID")} tahun ${state.asc ? "kemudian" : "sebelumnya"}</span></li>`;
      }
      if (c !== lastC) { html += `<li class="era"><h3>${esc(c)}</h3></li>`; lastC = c; }
      html += card(it, side++ % 2 ? "r" : "l");
      prev = it;
    }
    $("#tl").innerHTML = html;
  };

  syncOrder();
  syncPersonalChip();
  renderStats();
  drawChart();
  renderList();
}
