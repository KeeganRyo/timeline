{
  const D = window.TIMELINE;
  const IMG = window.IMAGES || {};
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const CATS = { dunia: "Sejarah dunia", indonesia: "Indonesia", bisnis: "Bisnis", personal: "Pribadi" };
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
      const span = a.y < 0 && b.y < 0 ? `${-a.y}–${-b.y} SM` : `${yr(a.y)}–${yr(b.y)}`;
      return (it.approx ? "sekitar " : "") + span;
    }
    return (it.approx ? "sekitar " : "") + fmt(it.date);
  };
  const century = y => (y > 0 ? `Abad ke-${Math.ceil(y / 100)}` : `Abad ke-${Math.ceil(-y / 100)} SM`);
  const initials = name => name.replace(/\(.*?\)/g, "").split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase();

  // ---- people and timeline items
  const people = D.people.map((p, i) => ({ ...p, id: "p" + i, b: parse(p.born), x: p.died ? parse(p.died) : null }));
  const photoOf = (key, own) => (own ? { src: own } : IMG[key] || null);

  const items = [];
  for (const p of people) {
    const photo = photoOf(p.name, p.photo);
    items.push({
      kind: "born", person: p, cat: p.cat, personal: !!p.personal, checked: !!p.checked, photo, face: p.name,
      title: `${p.name} lahir`, aka: p.aka, date: p.b, approx: p.approx, note: p.note, facts: p.facts || []
    });
    if (p.x) items.push({
      kind: "died", person: p, cat: p.cat, personal: !!p.personal, checked: !!p.checked, photo, face: p.name,
      title: `${p.name} wafat`, date: p.x, facts: p.death || []
    });
  }
  for (const e of D.events) {
    items.push({
      kind: "event", cat: e.cat, personal: !!e.personal || e.cat === "personal", checked: !!e.checked,
      photo: photoOf(e.title, e.photo), face: e.title,
      title: e.title, date: parse(e.date), end: e.end ? parse(e.end) : null, approx: e.approx, note: e.note, facts: e.facts || []
    });
  }
  items.forEach((it, i) => {
    it.id = "k" + i;
    it.t = dec(it.date);
    it.text = [it.title, it.aka, ...it.facts].join(" ").toLowerCase();
  });

  const avatar = (it, size) => {
    const ph = it.photo;
    return `<span class="av" style="--s:${size}px">${ph ? `<img src="${esc(ph.src)}" alt="" loading="lazy">` : esc(initials(it.face))}</span>`;
  };

  // ---- state
  const store = {
    get(k, d) { try { const v = localStorage.getItem("tl." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("tl." + k, JSON.stringify(v)); } catch {} }
  };
  const state = {
    q: "", cats: new Set(Object.keys(CATS)),
    personal: store.get("personal", false), asc: store.get("asc", true), era: store.get("era", "modern"),
    year: null, active: null
  };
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
      return `<div class="row" data-id="${p.id}">
        <button class="nm" type="button" data-jump="${bornItem(p).id}" title="Lihat kisah ${esc(p.name)}">${avatar(bornItem(p), 22)}<span>${esc(p.name)}</span></button>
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
      if (on) alive.push(`<span class="who">${avatar(bornItem(p), 22)}${esc(p.name)} <em>${yearsBetween(p.b, { y })}</em></span>`);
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
  chart.addEventListener("click", ev => {
    const b = ev.target.closest("[data-jump]"); if (!b) return;
    const it = items.find(i => i.id === b.dataset.jump);
    if (it && !state.cats.has(it.cat)) { state.cats.add(it.cat); syncChips(); }
    if (state.q) { state.q = ""; $("#q").value = ""; }
    renderList();
    const el = document.getElementById(b.dataset.jump);
    if (el) { el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" }); setActive(b.dataset.jump); }
  });
  let lastW = 0;
  const ro = new ResizeObserver(() => { if (chart.clientWidth !== lastW) { lastW = chart.clientWidth; drawChart(); } });
  ro.observe(chart);

  // ---- controls
  $("#cats").innerHTML = Object.entries(CATS).map(([k, v]) =>
    `<button class="chip cat-${k}" type="button" data-cat="${k}" aria-pressed="true"><i></i>${esc(v)}</button>`).join("");
  const syncChips = () => {
    for (const b of document.querySelectorAll("[data-cat]")) b.setAttribute("aria-pressed", state.cats.has(b.dataset.cat));
    $('[data-cat="personal"]').hidden = !state.personal;
  };
  $("#cats").addEventListener("click", ev => {
    const b = ev.target.closest("[data-cat]"); if (!b) return;
    const k = b.dataset.cat;
    state.cats.has(k) ? state.cats.delete(k) : state.cats.add(k);
    syncChips(); renderList();
  });
  const personalBox = $("#personal");
  personalBox.checked = state.personal;
  personalBox.addEventListener("change", () => {
    state.personal = personalBox.checked; store.set("personal", state.personal);
    syncChips(); renderStats(); drawChart(); renderList();
  });
  $("#q").addEventListener("input", ev => { state.q = ev.target.value.trim().toLowerCase(); renderList(); });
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
  const factsHtml = it => it.facts.length
    ? `<ul class="facts">${it.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>`
    : it.kind === "died" ? "" : `<p class="empty">Belum ada catatan.</p>`;
  const tagsHtml = it => `<div class="tags">
      <span class="tag cat-${esc(it.cat)}"><i></i>${esc(CATS[it.cat] || it.cat)}</span>
      <span class="tag">${kindLabel(it)}</span>
      ${it.checked ? "" : `<span class="tag draft">draf</span>`}
    </div>`;

  const itemHtml = it => `<li class="item ${it.kind} cat-${esc(it.cat)}" id="${it.id}" tabindex="0">
      <div class="when">${esc(fmtWhen(it))}${it.note ? `<small>${esc(it.note)}</small>` : ""}</div>
      <span class="dot" aria-hidden="true"></span>
      <div class="body">
        ${avatar(it, 60)}
        <h4>${esc(it.title)}</h4>
        ${it.aka ? `<p class="sub">${esc(it.aka)}</p>` : ""}
        ${subline(it) ? `<p class="sub">${esc(subline(it))}</p>` : ""}
        <div class="more">${factsHtml(it)}${tagsHtml(it)}</div>
      </div>
    </li>`;

  const panel = $("#panel");
  const renderPanel = it => {
    if (!it) { panel.innerHTML = ""; return; }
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
      ${factsHtml(it)}
      ${tagsHtml(it)}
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
    if (Date.now() < hoverLock) return;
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
  tl.addEventListener("click", ev => { const li = ev.target.closest(".item"); if (li) setActive(li.id); });
  window.addEventListener("scroll", () => { hoverLock = 0; }, { passive: true });

  const renderList = () => {
    const shown = items
      .filter(it => (state.personal || !it.personal) && state.cats.has(it.cat) && (!state.q || it.text.includes(state.q)))
      .sort((a, b) => (state.asc ? a.t - b.t : b.t - a.t));
    const total = visibleAll().length;
    $("#count").textContent = shown.length === total ? `Menampilkan semua ${total} kejadian.` : `Menampilkan ${shown.length} dari ${total} kejadian.`;
    io.disconnect();
    if (!shown.length) {
      tl.classList.remove("live");
      tl.innerHTML = `<li class="none">Tidak ada kejadian yang cocok. Coba kata kunci lain atau nyalakan kategori lain.</li>`;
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

  // ---- photo credits
  $("#credits").innerHTML = Object.entries(IMG).map(([k, v]) =>
    `<li>${esc(k)}: ${esc(v.artist)}, ${esc(v.license)}, <a href="${esc(v.page)}">Wikimedia Commons</a></li>`).join("") || "<li>Belum ada foto.</li>";

  syncOrder();
  syncChips();
  renderStats();
  drawChart();
  renderList();
}
