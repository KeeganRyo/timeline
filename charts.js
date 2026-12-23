// Grafik indikator (inflasi, suku bunga BI, IHSG, emas) dan kalkulator "dulu vs sekarang".
// Butuh window.SERIES (series.js), window.EXPLAIN.fx (explain.js) dan window.TL (dari app.js).
(() => {
  const S = window.SERIES, TL = window.TL, EX = window.EXPLAIN || {};
  if (!S || !TL) return;
  const { esc, IC, jumpTo, evByTitle, state } = TL;
  const $ = s => document.querySelector(s);
  const NS = "http://www.w3.org/2000/svg";
  const nf = (v, d = 0) => v.toLocaleString(window.TL_LOC, { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const BLN = window.TL_MON;
  const visible = it => it && (state.personal || !it.personal) ? it : null;

  // ---- deret: { "1998": 58.4, "1998-08": 70.8 } -> titik terurut
  const toPts = s => Object.entries(s.data).map(([k, v]) => {
    const [y, m] = String(k).split("-").map(Number);
    const mk = s.marks && s.marks[k];
    const it = mk ? visible(evByTitle.get(mk[0])) : null;
    const mm = m || (s.at === "end" ? 12 : 0);
    return { k, y, m: m || 12, x: mm ? y + (mm - .5) / 12 : y + .5, v, label: mk ? mk[1] : "", it, est: (s.est || []).includes(y) && !m, when: m ? `${BLN[m - 1]} ${y}` : String(y) };
  }).sort((a, b) => a.x - b.x);

  const fmtV = (s, v) => s.unit === "%" ? nf(v, 2).replace(/[.,]00$/, "") + "%" : s.unit === "$" ? "$" + nf(v) : s.unit === "$bn" ? (v >= 1000 ? `$${nf(v / 1000, 2)} ${LL("triliun", "trillion")}` : `$${nf(v, 1)} ${LL("miliar", "billion")}`) : nf(v, v < 1000 ? 1 : 0);
  const niceStep = span => { const p = Math.pow(10, Math.floor(Math.log10(span))), r = span / p; return (r <= 1.5 ? 1 : r <= 3 ? 2 : r <= 7 ? 5 : 10) * p; };
  const shortV = (s, v) => {
    if (s.unit === "$bn") return v >= 1000 ? "$" + nf(v / 1000, 1) + LL(" T", "tn") : "$" + nf(v) + LL(" M", "bn");
    const t = v >= 1000 ? nf(v / 1000, 1) + LL(" rb", "k") : nf(v, Math.abs(v) < 10 && v % 1 ? 1 : 0);
    return s.unit === "%" ? t + "%" : s.unit === "$" ? "$" + t : t;
  };

  // ---- satu grafik yang bisa dipakai ulang
  const chart = (plot, live, s, opt = {}) => {
    const P = toPts(s);
    let cur = -1, geo = null, logScale = !!opt.log;
    const draw = () => {
      const W = plot.clientWidth; if (!W) return;
      const small = W < 600, H = small ? 240 : 320;
      const m = { l: small ? 44 : 56, r: small ? 10 : 18, t: 16, b: 28 };
      const x0 = s.kind === "bar" ? Math.floor(P[0].x) - .2 : P[0].x - .4, x1 = s.kind === "bar" ? Math.ceil(P[P.length - 1].x) + .2 : P[P.length - 1].x + .4;
      const vmax0 = Math.max(...P.map(p => p.v)), vmin0 = Math.min(...P.map(p => p.v));
      let sy, yt;
      if (logScale) {
        const lo = Math.pow(10, Math.floor(Math.log10(vmin0))), hi = Math.pow(10, Math.ceil(Math.log10(vmax0)));
        yt = []; for (let d = lo; d <= hi; d *= 10) for (const k of [1, 2, 5]) if (d * k >= lo && d * k <= hi) yt.push(d * k);
        const a = Math.log(yt[0]), b = Math.log(yt[yt.length - 1]);
        sy = v => m.t + (1 - (Math.log(v) - a) / (b - a)) * (H - m.t - m.b);
      } else {
        const lo0 = Math.min(0, vmin0), step = niceStep((vmax0 - lo0) / 4), hi = Math.ceil(vmax0 / step) * step, lo = Math.floor(lo0 / step) * step;
        yt = []; for (let v = lo; v <= hi + 1e-9; v += step) yt.push(+v.toFixed(6));
        sy = v => m.t + (1 - (v - lo) / (hi - lo)) * (H - m.t - m.b);
      }
      const sx = x => m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r);
      const span = x1 - x0, every = span > 40 ? (small ? 10 : 5) : span > 20 ? 5 : 2;
      const xt = []; for (let y = Math.ceil(x0 / every) * every; y <= x1; y += every) xt.push(y);
      const tx = y => sx(s.kind === "bar" ? y + .5 : y);
      const base = H - m.b;
      const pts = P.map(p => ({ X: sx(p.x), Y: sy(p.v) }));
      let body = "";
      if (s.kind === "bar") {
        const bw = Math.max(2, (sx(1) - sx(0)) - 2), r = Math.min(4, bw / 2), Z = logScale ? base : sy(0);
        body = `${Z < base - 1 ? `<line class="fxzero" x1="${m.l}" x2="${W - m.r}" y1="${Z}" y2="${Z}"/>` : ""}<g class="ibars">${P.map((p, i) => {
          const L = pts[i].X - bw / 2, T = pts[i].Y;
          if (T > Z) { const rr = Math.min(r, T - Z); return `<path class="neg${p.it ? " mk" : ""}${p.est ? " est" : ""}" d="M${L.toFixed(1)},${Z}V${(T - rr).toFixed(1)}Q${L.toFixed(1)},${T.toFixed(1)} ${(L + rr).toFixed(1)},${T.toFixed(1)}H${(L + bw - rr).toFixed(1)}Q${(L + bw).toFixed(1)},${T.toFixed(1)} ${(L + bw).toFixed(1)},${(T - rr).toFixed(1)}V${Z}Z"/>`; }
          const base = Z, rr = Math.min(r, base - T);
          return `<path class="${p.it ? "mk" : ""}${p.est ? " est" : ""}" d="M${L.toFixed(1)},${base}V${(T + rr).toFixed(1)}Q${L.toFixed(1)},${T.toFixed(1)} ${(L + rr).toFixed(1)},${T.toFixed(1)}H${(L + bw - rr).toFixed(1)}Q${(L + bw).toFixed(1)},${T.toFixed(1)} ${(L + bw).toFixed(1)},${(T + rr).toFixed(1)}V${base}Z"/>`;
        }).join("")}</g>`;
      } else {
        const d = P.map((p, i) => {
          if (!i) return `M${pts[0].X.toFixed(1)},${pts[0].Y.toFixed(1)}`;
          return s.kind === "step" ? `H${pts[i].X.toFixed(1)}V${pts[i].Y.toFixed(1)}` : `L${pts[i].X.toFixed(1)},${pts[i].Y.toFixed(1)}`;
        }).join("");
        const gid = "ga" + Math.random().toString(36).slice(2, 8);
        body = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".26"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path class="fxarea" fill="url(#${gid})" d="${d}V${base}H${pts[0].X.toFixed(1)}Z"/><path class="fxline" d="${d}"/>`;
      }
      const marks = P.map((p, i) => p.it ? `<circle cx="${pts[i].X}" cy="${s.kind === "bar" ? (p.v < 0 ? pts[i].Y + 9 : pts[i].Y - 9) : pts[i].Y}" r="4.5"/>` : "").join("");
      geo = { pts: pts.map((q, i) => s.kind === "bar" ? { X: q.X, Y: q.Y } : q), m, W, H };
      plot.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
        <g class="fxgrid">${yt.map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${sy(v)}" y2="${sy(v)}"/><text x="${m.l - 8}" y="${sy(v) + 4}" text-anchor="end">${shortV(s, v)}</text>`).join("")}</g>
        <g class="fxax">${xt.filter(y => tx(y) >= m.l - 2 && tx(y) <= W - m.r + 2).map(y => `<text x="${tx(y)}" y="${H - 8}" text-anchor="middle">${y}</text>`).join("")}<line x1="${m.l}" x2="${W - m.r}" y1="${base}" y2="${base}"/></g>
        ${body}
        <g class="fxmarks">${marks}</g>
        <g class="fxcross" visibility="hidden"><line y1="${m.t}" y2="${base}"/><circle r="5.5"/></g>
      </svg><div class="fxtip" hidden><p class="fxv"></p><p class="fxw"></p><p class="fxl"></p></div>`;
      if (cur >= 0) show(cur);
    };
    const show = i => {
      if (!geo) return;
      cur = i; const p = P[i], q = geo.pts[i];
      const cross = plot.querySelector(".fxcross"), tip = plot.querySelector(".fxtip");
      cross.setAttribute("visibility", "visible");
      const ln = cross.querySelector("line"); ln.setAttribute("x1", q.X); ln.setAttribute("x2", q.X);
      const c = cross.querySelector("circle"); c.setAttribute("cx", q.X); c.setAttribute("cy", q.Y);
      c.style.display = s.kind === "bar" ? "none" : "";
      plot.querySelectorAll(".ibars path").forEach((b, j) => b.classList.toggle("on", j === i));
      tip.querySelector(".fxv").textContent = fmtV(s, p.v) + (p.est ? LL(" (perkiraan)", " (estimate)") : "");
      tip.querySelector(".fxw").textContent = p.when;
      tip.querySelector(".fxl").textContent = p.it ? `${p.label}: ${LL("ketuk untuk membuka", "tap to open")}` : (p.label || "");
      tip.hidden = false;
      const tw = tip.offsetWidth, th = tip.offsetHeight;
      let left = q.X + 14; if (left + tw > geo.W - 4) left = q.X - 14 - tw;
      tip.style.left = Math.max(4, left) + "px";
      tip.style.top = Math.max(4, Math.min(q.Y - th / 2, geo.H - geo.m.b - th)) + "px";
      live.textContent = `${p.when}: ${fmtV(s, p.v)}${p.label ? ", " + p.label : ""}`;
    };
    const hide = () => {
      cur = -1; const c = plot.querySelector(".fxcross"), t = plot.querySelector(".fxtip");
      if (c) c.setAttribute("visibility", "hidden"); if (t) t.hidden = true;
      plot.querySelectorAll(".ibars path.on").forEach(b => b.classList.remove("on"));
    };
    const nearest = ev => {
      const r = plot.getBoundingClientRect(), X = ev.clientX - r.left, Y = ev.clientY - r.top;
      let best = 0, bd = Infinity;
      geo.pts.forEach((q, i) => { const dd = Math.abs(q.X - X) + (P[i].it ? -4 : 0); if (dd < bd) { bd = dd; best = i; } });
      return { i: best, near: Math.hypot(geo.pts[best].X - X, geo.pts[best].Y - Y) < 30 && s.kind !== "bar" };
    };
    let prev = -1;
    plot.onpointerdown = () => { prev = cur; };
    plot.onpointermove = ev => { if (geo) show(nearest(ev).i); };
    plot.onpointerleave = ev => { if (ev.pointerType === "mouse") hide(); };
    plot.onclick = ev => {
      if (!geo) return;
      const { i, near } = nearest(ev), p = P[i];
      if (p.it && (near || prev === i)) return jumpTo(p.it.id);
      show(i);
    };
    plot.onkeydown = ev => {
      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") { ev.preventDefault(); show(Math.max(0, Math.min(P.length - 1, (cur < 0 ? P.length : cur) + (ev.key === "ArrowRight" ? 1 : -1)))); }
      else if (ev.key === "Home" || ev.key === "End") { ev.preventDefault(); show(ev.key === "Home" ? 0 : P.length - 1); }
      else if (ev.key === "Enter" && cur >= 0 && P[cur].it) jumpTo(P[cur].it.id);
      else if (ev.key === "Escape") hide();
    };
    plot.onblur = hide;
    const ro = new ResizeObserver(() => draw()); ro.observe(plot);
    draw();
    return { P, draw, setLog(v) { logScale = v; hide(); draw(); }, stop() { ro.disconnect(); } };
  };

  // ---- kartu indikator dengan tab
  const ind = $("#ind");
  if (ind) {
    const order = [["inflation", LL("Inflasi", "Inflation"), "flame"], ["bi", LL("Suku bunga BI", "BI rate"), "landmark"], ["ihsg", LL("IHSG", "Jakarta stock index"), "trending-up"], ["gold", LL("Emas", "Gold"), "coins"], ["growth", LL("Pertumbuhan", "Growth"), "chart-column"], ["gdp", LL("PDB", "GDP"), "landmark"], ["gdppc", LL("PDB per kapita", "GDP per capita"), "users"], ["unemp", LL("Pengangguran", "Unemployment"), "users-round"], ["poverty", LL("Kemiskinan", "Poverty"), "hand-heart"], ["gini", LL("Ketimpangan", "Inequality"), "scale"]];
    const tabs = ind.querySelector(".indtabs"), plot = $("#indplot"), live = $("#indlive");
    let ch = null, curKey = store("ind", "inflation");
    if (!order.some(([k]) => k === curKey)) curKey = "inflation";
    function store(k, d) { try { const v = localStorage.getItem("tl." + k); return v == null ? d : JSON.parse(v); } catch { return d; } }
    tabs.innerHTML = order.map(([k, lab, ic]) => `<button type="button" class="tab" role="tab" data-ind="${k}" aria-selected="false">${IC(ic)}${lab}</button>`).join("");
    const stats = (k, s, P) => {
      const first = P.find(p => !p.m || p.m === 12) || P[0], last = P[P.length - 1];
      const hi = P.reduce((a, b) => (b.v > a.v ? b : a)), lo = P.reduce((a, b) => (b.v < a.v ? b : a));
      if (k === "inflation") {
        const avg = arr => arr.reduce((a, b) => a + b.v, 0) / arr.length;
        return [[LL("Tertinggi", "Highest"), `${fmtV(s, hi.v)} (${hi.when})`], [LL("Rata-rata 1980-an", "1980s average"), fmtV(s, +avg(P.filter(p => p.y < 1990)).toFixed(1))], [LL("Rata-rata 2015–2024", "2015–2024 average"), fmtV(s, +avg(P.filter(p => p.y >= 2015 && p.y <= 2024)).toFixed(1))], [`${LL("Terbaru", "Latest")} (${last.when})`, fmtV(s, last.v)]];
      }
      if (k === "poverty" || k === "gini") return [[`${P[0].when}`, fmtV(s, P[0].v)], [LL("Tertinggi", "Highest"), `${fmtV(s, hi.v)} (${hi.when})`], [LL("Terendah", "Lowest"), `${fmtV(s, lo.v)} (${lo.when})`], [`${LL("Terbaru", "Latest")} (${last.when})`, fmtV(s, last.v)]];
      if (k === "growth" || k === "unemp") {
        const avg = arr => arr.reduce((a, b) => a + b.v, 0) / arr.length;
        return [[LL("Tertinggi", "Highest"), `${fmtV(s, hi.v)} (${hi.when})`], [LL("Terendah", "Lowest"), `${fmtV(s, lo.v)} (${lo.when})`], [LL("Rata-rata 2010–2024", "2010–2024 average"), fmtV(s, +avg(P.filter(p => p.y >= 2010 && p.y <= 2024)).toFixed(1))], [`${LL("Terbaru", "Latest")} (${last.when})`, fmtV(s, last.v)]];
      }
      if (k === "bi") return [[LL("Puncak krisis", "Crisis peak"), `${fmtV(s, hi.v)} (${hi.when})`], [LL("Terendah", "Lowest"), `${fmtV(s, lo.v)} (${lo.when})`], [`${LL("Akhir", "End of")} ${last.when}`, fmtV(s, last.v)]];
      const mult = last.v / first.v;
      return [[`${first.when}`, fmtV(s, first.v)], [`${last.when}`, fmtV(s, last.v)], [LL("Naik", "Up"), LL(`${nf(mult, mult < 10 ? 1 : 0)} kali lipat`, `${nf(mult, mult < 10 ? 1 : 0)} times`)], [LL("Jatuh terdalam", "Deepest fall"), deepest(P)]];
    };
    const deepest = P => {
      let peak = P[0], worst = 0, at = null;
      for (const p of P) { if (p.v > peak.v) peak = p; const dd = 1 - p.v / peak.v; if (dd > worst) { worst = dd; at = [peak, p]; } }
      return at ? `−${Math.round(worst * 100)}% (${at[0].when}–${at[1].when})` : "–";
    };
    const pick = k => {
      curKey = k; try { localStorage.setItem("tl.ind", JSON.stringify(k)); } catch {}
      const s = S[k];
      tabs.querySelectorAll("[data-ind]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.ind === k)));
      $("#indtitle").textContent = s.title; $("#indsub").textContent = s.sub;
      const sc = ind.querySelector(".indscale"); sc.hidden = !s.log;
      sc.querySelectorAll("[data-iscale]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.iscale === (s.log ? "log" : "lin"))));
      if (ch) ch.stop();
      ch = chart(plot, live, s, { log: s.log });
      $("#indstats").innerHTML = stats(k, s, ch.P).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");
      $("#indnote").innerHTML = `${esc(s.note)} ${LL("Sumber", "Source")}: <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.source)}</a>.`;
      plot.setAttribute("aria-label", `${s.title}, ${ch.P[0].when} ${LL("sampai", "to")} ${ch.P[ch.P.length - 1].when}. ${LL("Gunakan panah kiri dan kanan untuk menelusuri, Enter untuk membuka kejadian.", "Use the left and right arrows to move along, Enter to open an event.")}`);
      $("#indtable").innerHTML = `<thead><tr><th scope="col">${LL("Waktu", "Date")}</th><th scope="col">${LL("Nilai", "Value")}</th><th scope="col">${LL("Kejadian", "Event")}</th></tr></thead><tbody>${ch.P.map(p => `<tr><td>${esc(p.when)}</td><td>${esc(fmtV(s, p.v))}${p.est ? LL(" (perkiraan)", " (estimate)") : ""}</td><td>${p.it ? `<button type="button" class="glink" data-goto="${p.it.id}">${esc(p.label)}</button>` : esc(p.label || "")}</td></tr>`).join("")}</tbody>`;
    };
    tabs.addEventListener("click", ev => { const b = ev.target.closest("[data-ind]"); if (b) pick(b.dataset.ind); });
    tabs.addEventListener("keydown", ev => {
      if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
      const ks = order.map(o => o[0]); const i = (ks.indexOf(curKey) + (ev.key === "ArrowRight" ? 1 : ks.length - 1)) % ks.length;
      pick(ks[i]); tabs.querySelector(`[data-ind="${ks[i]}"]`).focus();
    });
    ind.querySelector(".indscale").addEventListener("click", ev => {
      const b = ev.target.closest("[data-iscale]"); if (!b || !ch) return;
      ind.querySelectorAll("[data-iscale]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      ch.setLog(b.dataset.iscale === "log");
    });
    ind.addEventListener("click", ev => { const g = ev.target.closest("[data-goto]"); if (g && !g.closest(".fxplot")) jumpTo(g.dataset.goto); });
    pick(S[curKey] ? curKey : "inflation");
  }

  // ---- kalkulator: dulu vs sekarang
  const calc = $("#hitung");
  if (calc && EX.fx) {
    const END = 2025;
    const INF = S.inflation.data, IH = S.ihsg.data, AU = S.gold.data;
    const FX = EX.fx.map(p => { const [y, m] = p.d.split("-").map(Number); return { y, m, v: p.v }; });
    // kurs terakhir yang tercatat sampai akhir tahun y
    const fxAt = y => { let r = null; for (const p of FX) if (p.y <= y) r = p; return r && r.v; };
    const priceRatio = y => { let r = 1; for (let t = y + 1; t <= END; t++) r *= 1 + INF[t] / 100; return r; };
    const rp = v => window.TL_RP(v, v >= 1e8 && v < 1e9 ? 0 : 1);
    const amt = $("#camt"), yr = $("#cyr"), yv = $("#cyrv"), out = $("#cout");
    $("#cform")?.addEventListener("submit", ev => ev.preventDefault());
    const st = (() => { try { return JSON.parse(localStorage.getItem("tl.calc")) || {}; } catch { return {}; } })();
    const a0 = Math.floor(+st.a), y0 = Math.floor(+st.y);
    amt.value = nf(a0 > 0 && a0 < 1e15 ? a0 : 100000); yr.value = y0 >= 1980 && y0 <= 2024 ? y0 : 1997;
    const parseAmt = () => Math.min(1e15, +String(amt.value).replace(/[^\d]/g, "").slice(0, 16) || 0);
    const quick = $("#cquick");
    quick.innerHTML = [1980, 1990, 1997, 2005, 2015].map(y => `<button type="button" class="chip" data-cy="${y}">${y}</button>`).join("");
    const run = () => {
      const a = parseAmt(), y = +yr.value;
      yv.textContent = y;
      quick.querySelectorAll("[data-cy]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.cy === y)));
      try { localStorage.setItem("tl.calc", JSON.stringify({ a, y })); } catch {}
      if (!a) { out.innerHTML = `<p class="cempty">${LL("Isi jumlah uangnya dulu.", "Enter an amount first.")}</p>`; return; }
      const need = a * priceRatio(y), keep = a / priceRatio(y);
      const fx0 = fxAt(y), fx1 = fxAt(END);
      const rows = [
        { k: "cash", ic: "wallet", t: LL("Disimpan tunai di lemari", "Kept as cash at home"), v: a, why: LL("Jumlahnya tetap, tapi harga barang terus naik.", "The amount stays the same, but prices keep rising.") },
        { k: "usd", ic: "banknote", t: LL("Ditukar ke dolar Amerika", "Changed into US dollars"), v: a / fx0 * fx1, why: LL(`Kurs ${y}: Rp${nf(fx0)} per dolar. Kurs ${END}: Rp${nf(fx1)}.`, `Rate in ${y}: Rp${nf(fx0)} per dollar. In ${END}: Rp${nf(fx1)}.`) },
        AU[y] ? { k: "gold", ic: "coins", t: LL("Dibelikan emas", "Used to buy gold"), v: a / (AU[y] * fx0) * (AU[END] * fx1), why: LL(`Emas ${y}: $${nf(AU[y])} per ounce. ${END}: sekitar $${nf(AU[END])}.`, `Gold in ${y}: $${nf(AU[y])} per ounce. In ${END}: about $${nf(AU[END])}.`) } : null,
        IH[y] ? { k: "ihsg", ic: "trending-up", t: LL("Ditaruh di saham (ikut IHSG)", "Put into shares (the Jakarta stock index)"), v: a * IH[END] / IH[y], why: LL(`IHSG akhir ${y}: ${nf(IH[y], 1)}. Akhir ${END}: ${nf(IH[END], 1)}. Belum termasuk dividen.`, `Index at the end of ${y}: ${nf(IH[y], 1)}. End of ${END}: ${nf(IH[END], 1)}. Dividends not included.`) }
          : { k: "ihsg", ic: "trending-up", t: LL("Ditaruh di saham (ikut IHSG)", "Put into shares (the Jakarta stock index)"), v: null, why: LL("Data IHSG baru mulai akhir 1982.", "Index data only starts at the end of 1982.") }
      ].filter(Boolean);
      const max = Math.max(need, ...rows.map(r => r.v || 0));
      const pct = v => (v / max * 100).toFixed(2) + "%";
      const best = rows.filter(r => r.v).reduce((p, r) => (r.v > p.v ? r : p));
      out.innerHTML = `
        <div class="chead">
          <p class="cbig">${LL(`<b>${esc(rp(a))}</b> di tahun ${y} punya daya beli kira-kira sama dengan <b class="hl">${esc(rp(need))}</b> di ${END}.`, `<b>${esc(rp(a))}</b> in ${y} bought about as much as <b class="hl">${esc(rp(need))}</b> in ${END}.`)}</p>
          <p class="csub">${LL(`Artinya harga barang rata-rata naik sekitar <b>${nf(priceRatio(y), priceRatio(y) < 10 ? 1 : 0)} kali lipat</b>. Kalau uangnya cuma disimpan, daya belinya tinggal ${esc(rp(keep))} versi ${y}, sekitar ${nf(Math.round(keep / a * 100))}%.`, `Prices went up about <b>${nf(priceRatio(y), priceRatio(y) < 10 ? 1 : 0)} times</b> on average. Money that just sat there now buys what ${esc(rp(keep))} did in ${y}, about ${nf(Math.round(keep / a * 100))}%.`)}</p>
        </div>
        <h4 class="ch4">If in ${y} that money…</h4>
        <ul class="cbars" style="--need:${pct(need)}">
          ${rows.map(r => `<li class="${r.v && r.v >= need ? "win" : r.v ? "lose" : "na"}">
            <span class="clab">${IC(r.ic)}${esc(r.t)}</span>
            <span class="ctrack"><i style="width:${r.v ? pct(r.v) : "0"}"></i><s aria-hidden="true"></s></span>
            <span class="cval">${r.v ? `<b>${esc(rp(r.v))}</b><em>${r.v >= need ? `${LL("menang dari inflasi", "beat inflation")} (${nf(r.v / need, 1)}×)` : LL("kalah dari inflasi", "lost to inflation")}</em>` : `<em>${esc(r.why)}</em>`}</span>
            ${r.v ? `<span class="cwhy">${esc(r.why)}</span>` : ""}
          </li>`).join("")}
        </ul>
        <p class="clegend"><s aria-hidden="true"></s>${LL(`Garis putus-putus: ${esc(rp(need))}, jumlah yang dibutuhkan di ${END} supaya daya belinya sama.`, `Dashed line: ${esc(rp(need))}, the amount you need in ${END} to buy the same things.`)}</p>
        <div class="cexp">
          <p>${IC("lightbulb")}<span><b>${LL("Pelajarannya:", "The lesson:")}</b> ${best.k === "cash" ? LL("di periode ini tidak ada pilihan yang lebih baik dari tunai.", "in this period, nothing did better than cash.") : LL(`untuk periode ${y}–${END}, yang paling kuat menjaga nilai adalah <b>${esc(best.t.toLowerCase())}</b>.`, `from ${y} to ${END}, the best way to protect its value was <b>${esc(({ usd: "US dollars", gold: "gold", ihsg: "shares" })[best.k])}</b>.`)} ${y <= 1998 && y >= 1990 ? LL("Periode ini melewati krisis 1998, saat rupiah dan saham jatuh sekaligus, sementara dolar dan emas justru melonjak.", "This period includes the 1998 crisis, when the rupiah and shares fell together while the dollar and gold soared.") : ""} ${LL("Hasil masa lalu tidak menjamin masa depan; urutan pemenang bisa berubah total di periode lain.", "Past results don't guarantee the future; the winners can change completely in another period.")}</span></p>
        </div>
        <p class="hint">${LL("Hitungan kasar: inflasi rata-rata tahunan (IMF), kurs terakhir yang tercatat tiap tahun, harga emas rata-rata tahunan, IHSG penutupan akhir tahun. Belum menghitung bunga deposito, biaya, pajak, atau dividen.", "A rough estimate: average yearly inflation (IMF), the last recorded exchange rate of each year, the average yearly gold price, and the stock index at year-end. Deposit interest, fees, taxes and dividends are not included.")}</p>`;
    };
    amt.addEventListener("input", () => {
      const pos = amt.value.length - amt.selectionStart;
      const v = parseAmt(); amt.value = v ? nf(Math.min(v, 1e15)) : "";
      const p = Math.max(0, amt.value.length - pos); amt.setSelectionRange(p, p);
      run();
    });
    yr.addEventListener("input", run);
    quick.addEventListener("click", ev => { const b = ev.target.closest("[data-cy]"); if (b) { yr.value = b.dataset.cy; run(); } });
    calc.querySelector(".cpre").addEventListener("click", ev => {
      const b = ev.target.closest("[data-ca]"); if (!b) return; amt.value = nf(+b.dataset.ca); run();
    });
    run();
  }
})();
