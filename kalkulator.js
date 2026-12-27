// Tiga kalkulator di Explore dalam satu file, supaya Home memuat lebih sedikit file: nabung rutin, cicilan, dan pajak.
// Tiap bagian berdiri sendiri.

// Simulator nabung rutin: setor tiap bulan sejak tahun tertentu sampai akhir 2025, ke tunai, deposito, emas, atau IHSG.
// Data dari series.js (suku bunga BI, IHSG akhir tahun, emas rata-rata tahunan, inflasi) dan kurs dari explain.js.
// Hitungannya perkiraan kasar: bunga deposito disamakan dengan suku bunga BI akhir tahun sebelumnya dipotong pajak 20%,
// harga bulanan diisi dengan interpolasi, IHSG tanpa dividen, emas tanpa selisih harga beli dan jual.
(() => {
  const S = window.SERIES, TL = window.TL, EX = window.EXPLAIN || {}, root = document.getElementById("nabung");
  if (!S || !TL || !root || !EX.fx) return;
  const { esc, IC } = TL;
  const $ = s => root.querySelector(s);
  const NS = "http://www.w3.org/2000/svg";
  const nf = (v, d = 0) => v.toLocaleString(window.TL_LOC, { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const rp = v => window.TL_RP(v, v >= 1e9 ? 2 : v >= 1e8 ? 0 : 1);
  const rpShort = v => v >= 1e9 ? nf(v / 1e9, 1) + LL(" M", "bn") : v >= 1e6 ? nf(v / 1e6, 0) + LL(" jt", "m") : nf(v / 1e3, 0) + LL(" rb", "k");
  const END = 2025, FIRST = 1999;
  const INF = S.inflation.data, BI = S.bi.data, IH = S.ihsg.data, AU = S.gold.data;
  const FX = EX.fx.map(p => { const [y, m] = p.d.split("-").map(Number); return { t: y + (m - .5) / 12, v: p.v }; }).sort((a, b) => a.t - b.t);
  // interpolasi log antara titik-titik (t, v); di luar rentang: nilai ujung
  const logInterp = (pts, t) => {
    if (t <= pts[0].t) return pts[0].v;
    for (let i = 1; i < pts.length; i++) if (t <= pts[i].t) {
      const a = pts[i - 1], b = pts[i], f = (t - a.t) / (b.t - a.t);
      return Math.exp(Math.log(a.v) + f * (Math.log(b.v) - Math.log(a.v)));
    }
    return pts[pts.length - 1].v;
  };
  const IHP = Object.entries(IH).filter(([k]) => !k.includes("-")).map(([k, v]) => ({ t: +k + 1, v })); // akhir tahun
  const AUP = Object.entries(AU).filter(([k]) => !k.includes("-")).map(([k, v]) => ({ t: +k + .5, v })); // rata-rata tahunan
  const ihsg = t => logInterp(IHP, t), goldRp = t => logInterp(AUP, t) * logInterp(FX, t);

  const OPT = [
    { k: "cash", name: LL("Tunai di lemari", "Cash at home"), short: LL("Tunai", "Cash"), ic: "wallet", ref: true },
    { k: "depo", name: LL("Deposito", "Time deposit"), short: LL("Deposito", "Time deposit"), ic: "landmark", c: 1 },
    { k: "gold", name: LL("Emas", "Gold"), short: LL("Emas", "Gold"), ic: "coins", c: 2 },
    { k: "ihsg", name: LL("Saham (ikut IHSG)", "Shares (Jakarta index)"), short: LL("IHSG", "Shares"), ic: "trending-up", c: 3 }
  ];

  const run = (amt, start) => {
    let cash = 0, depo = 0, gUnits = 0, iUnits = 0, need = 0;
    const rows = [];
    for (let y = start; y <= END; y++) {
      const r = (BI[y - 1] ?? BI[y]) * 0.8 / 100 / 12;
      for (let m = 1; m <= 12; m++) {
        const t = y + (m - 1) / 12;
        cash += amt; depo += amt; gUnits += amt / goldRp(t); iUnits += amt / ihsg(t);
        // nilai setoran ini dalam rupiah akhir 2025: inflasi sisa tahun ini, lalu tahun-tahun berikutnya
        let k = Math.pow(1 + INF[y] / 100, (13 - m) / 12);
        for (let z = y + 1; z <= END; z++) k *= 1 + INF[z] / 100;
        need += amt * k;
        depo *= 1 + r;
      }
      rows.push({ y, cash, depo, gold: gUnits * goldRp(y + 1), ihsg: iUnits * ihsg(y + 1) });
    }
    const last = rows[rows.length - 1];
    return { rows, need, ...last };
  };

  const form = $("#nform"), out = $("#nout");
  const PRESET = [100000, 500000, 1000000, 5000000];
  form.innerHTML = `
    <label class="cfield" for="namt"><span>${LL("Setoran tiap bulan", "Monthly deposit")}</span></label>
    <div class="cin"><b>Rp</b><input id="namt" type="text" inputmode="numeric" autocomplete="off" maxlength="14"></div>
    <div class="cpre">${PRESET.map(v => `<button type="button" class="chip" data-na="${v}">${v >= 1e6 ? nf(v / 1e6) + LL(" juta", " million") : nf(v / 1e3) + LL(" rb", "k")}</button>`).join("")}</div>
    <div class="cfield cyr"><label for="nyr">${LL("Mulai tahun", "Starting year")}</label><output id="nyrv" for="nyr"></output></div>
    <input type="range" id="nyr" min="${FIRST}" max="${END - 1}" step="1">
    <div class="cscale" aria-hidden="true"><span>${FIRST}</span><span>${END - 1}</span></div>
    <div class="cquick" role="group" aria-label="${LL("Tahun cepat", "Quick years")}">${[1999, 2005, 2010, 2015, 2020].map(y => `<button type="button" class="chip" data-ny="${y}">${y}</button>`).join("")}</div>
    <p class="lnote">${IC("info")}<span>${LL(`Setor di awal tiap bulan sampai Desember ${END}. Deposito memakai suku bunga BI dipotong pajak 20%. IHSG belum termasuk dividen. Emas memakai harga rata-rata tahunan, tanpa selisih beli dan jual. Hasilnya perkiraan kasar.`, `You deposit at the start of every month until December ${END}. Time deposits use the Bank Indonesia rate minus 20% tax. The stock index leaves out dividends. Gold uses yearly average prices, with no gap between buying and selling. The results are rough estimates.`)}</span></p>`;
  const amtIn = $("#namt"), yr = $("#nyr"), yv = $("#nyrv");
  let st = { a: 500000, y: 2010 };
  try { const s = JSON.parse(localStorage.getItem("tl.nabung")); if (s && s.a > 0 && s.y >= FIRST && s.y < END) st = s; } catch {}
  amtIn.value = nf(st.a); yr.value = st.y;

  // ---- grafik garis
  let W = 720, H = 300; const PL = 56, PR = 74, PT = 14, PB = 28;
  const plot = $("#nplot"), tip = $("#ntip");
  let cur = null;
  const draw = () => {
    const a = Math.min(Math.max(+String(amtIn.value).replace(/\D/g, "") || 0, 0), 1e10), y0 = +yr.value;
    yv.textContent = y0;
    form.querySelectorAll("[data-na]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.na === a)));
    form.querySelectorAll("[data-ny]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.ny === y0)));
    try { localStorage.setItem("tl.nabung", JSON.stringify({ a, y: y0 })); } catch {}
    if (!a) { out.innerHTML = `<p class="cempty">${LL("Isi setoran bulanannya dulu.", "Enter a monthly deposit first.")}</p>`; plot.innerHTML = ""; $("#ntable").innerHTML = ""; $("#nlegend").innerHTML = ""; cur = null; return; }
    const R = run(a, y0); cur = R;
    const vals = OPT.map(o => ({ ...o, v: R[o.k] }));
    const max = Math.max(R.need, ...vals.map(o => o.v));
    const pct = v => (v / max * 100).toFixed(2) + "%";
    const best = vals.filter(o => !o.ref).reduce((p, o) => (o.v > p.v ? o : p));
    const months = (END - y0 + 1) * 12;
    out.innerHTML = `
      <div class="chead">
        <p class="cbig">${LL(`Nabung <b>${esc(rp(a))}</b> tiap bulan sejak ${y0}: total setoran <b>${esc(rp(R.cash))}</b> selama ${months} bulan.`, `Saving <b>${esc(rp(a))}</b> a month since ${y0}: <b>${esc(rp(R.cash))}</b> deposited over ${months} months.`)}</p>
        <p class="csub">${LL(`Karena harga terus naik, supaya daya belinya tetap utuh, uang itu harus menjadi sekitar <b>${esc(rp(R.need))}</b> di akhir ${END}.`, `Because prices keep rising, that money has to grow to about <b>${esc(rp(R.need))}</b> by the end of ${END} just to keep its buying power.`)}</p>
      </div>
      <h4 class="ch4">If the deposits went into…</h4>
      <ul class="cbars" style="--need:${pct(R.need)}">
        ${vals.map(o => `<li class="${o.v >= R.need ? "win" : "lose"}">
          <span class="clab">${IC(o.ic)}${esc(o.name)}</span>
          <span class="ctrack"><i style="width:${pct(o.v)}"></i><s aria-hidden="true"></s></span>
          <span class="cval"><b>${esc(rp(o.v))}</b><em>${o.v >= R.need ? `${LL("menang dari inflasi", "beat inflation")} (${nf(o.v / R.need, 1)}×)` : LL("kalah dari inflasi", "lost to inflation")}</em></span>
        </li>`).join("")}
      </ul>
      <p class="clegend"><s aria-hidden="true"></s>${LL(`Garis putus-putus: ${esc(rp(R.need))}, jumlah yang dibutuhkan supaya daya beli setoranmu tetap sama.`, `Dashed line: ${esc(rp(R.need))}, the amount your deposits need to reach to keep the same buying power.`)}</p>
      <div class="cexp"><p>${IC("lightbulb")}<span><b>${LL("Pelajarannya:", "The lesson:")}</b> ${LL(`untuk ${y0} sampai ${END}, hasil tertinggi datang dari <b>${esc(best.name.toLowerCase())}</b>.`, `from ${y0} to ${END}, the highest result came from <b>${esc(({ depo: "time deposits", gold: "gold", ihsg: "shares" })[best.k])}</b>.`)} ${R.cash < R.need ? LL("Uang tunai yang didiamkan selalu kalah dari inflasi. ", "Cash that just sits there always loses to inflation. ") : ""}${LL("Lihat grafiknya: hasil akhir yang tinggi sering datang dengan jalan yang naik-turun tajam.", "Look at the chart: high final results often come with a bumpy ride.")}</span></p></div>`;
    drawChart(R);
  };

  const drawChart = R => {
    W = Math.max(300, Math.round(plot.clientWidth || 720)); H = W < 560 ? 240 : 300;
    const rows = [{ y: R.rows[0].y - 1, cash: 0, depo: 0, gold: 0, ihsg: 0 }, ...R.rows];
    const x0 = rows[0].y, x1 = rows[rows.length - 1].y;
    const yMax = Math.max(...rows.flatMap(r => [r.cash, r.depo, r.gold, r.ihsg])) * 1.05 || 1;
    const sx = x => PL + (x - x0) / (x1 - x0) * (W - PL - PR), sy = v => PT + (1 - v / yMax) * (H - PT - PB);
    const step = (() => { const raw = yMax / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * p; })();
    const ystep = Math.max(1, Math.ceil((x1 - x0) / 6));
    let g = "";
    for (let v = 0; v <= yMax; v += step) g += `<line class="ngrid" x1="${PL}" x2="${W - PR}" y1="${sy(v)}" y2="${sy(v)}"/><text class="ntick" x="${PL - 8}" y="${sy(v) + 4}" text-anchor="end">${rpShort(v)}</text>`;
    for (let x = x0; x <= x1; x += ystep) g += `<text class="ntick" x="${sx(x)}" y="${H - 8}" text-anchor="middle">${x}</text>`;
    const path = k => rows.map((r, i) => `${i ? "L" : "M"}${sx(r.y).toFixed(1)},${sy(r[k]).toFixed(1)}`).join("");
    // label langsung di ujung garis, digeser supaya tidak bertumpuk
    const ends = OPT.map(o => ({ o, y: sy(rows[rows.length - 1][o.k]) })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;
    const over = ends[ends.length - 1].y - (H - PB);
    if (over > 0) for (const e of ends) e.y -= over;
    plot.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${LL("Grafik nilai tabungan per tahun untuk tunai, deposito, emas, dan IHSG", "Chart of savings value per year for cash, time deposits, gold and shares")}" width="${W}" height="${H}">
      ${g}<line class="nbase" x1="${PL}" x2="${W - PR}" y1="${sy(0)}" y2="${sy(0)}"/>
      ${OPT.map(o => `<path class="nline ${o.ref ? "ref" : "s" + o.c}" d="${path(o.k)}"/>`).join("")}
      ${ends.map(e => `<text class="nend ${e.o.ref ? "ref" : ""}" x="${W - PR + 6}" y="${(e.y + 4).toFixed(1)}">${esc(e.o.short)}</text>`).join("")}
      <g class="ncross" style="display:none"><line y1="${PT}" y2="${H - PB}"/>${OPT.map(o => `<circle r="4" class="${o.ref ? "ref" : "s" + o.c}"/>`).join("")}</g>
    </svg>`;
    $("#nlegend").innerHTML = OPT.map(o => `<span><i class="${o.ref ? "ref" : "s" + o.c}"></i>${esc(o.short)}</span>`).join("");
    $("#ntable").innerHTML = `<thead><tr><th>${LL("Akhir tahun", "Year-end")}</th>${OPT.map(o => `<th>${esc(o.short)}</th>`).join("")}</tr></thead><tbody>${R.rows.map(r => `<tr><td>${r.y}</td>${OPT.map(o => `<td>${esc(rp(r[o.k]))}</td>`).join("")}</tr>`).join("")}</tbody>`;
    plot._map = { rows, sx, sy, x0, x1 };
    tip.hidden = true;
  };

  // hover dan sentuh: garis bantu + nilai per tahun
  const hover = ev => {
    const M = plot._map; if (!M) return;
    const svg = plot.querySelector("svg"), box = svg.getBoundingClientRect();
    const x = (ev.clientX - box.left) / box.width * W;
    const yr = Math.round(M.x0 + (x - PL) / (W - PL - PR) * (M.x1 - M.x0));
    const r = M.rows.find(q => q.y === Math.min(Math.max(yr, M.x0 + 1), M.x1)); if (!r) return;
    const cx = M.sx(r.y), g = svg.querySelector(".ncross");
    g.style.display = "";
    const ln = g.querySelector("line"); ln.setAttribute("x1", cx); ln.setAttribute("x2", cx);
    g.querySelectorAll("circle").forEach((c, i) => { c.setAttribute("cx", cx); c.setAttribute("cy", M.sy(r[OPT[i].k])); });
    tip.hidden = false;
    tip.innerHTML = `<b>${LL("Akhir", "End of")} ${r.y}</b>${OPT.slice().sort((a, b) => r[b.k] - r[a.k]).map(o => `<span><i class="${o.ref ? "ref" : "s" + o.c}"></i>${esc(o.short)}<em>${esc(rp(r[o.k]))}</em></span>`).join("")}`;
    const left = (cx / W) * box.width, tw = tip.offsetWidth;
    tip.style.left = Math.min(Math.max(left - tw / 2, 0), box.width - tw) + "px";
  };
  plot.addEventListener("pointermove", hover);
  plot.addEventListener("pointerdown", hover);
  plot.addEventListener("pointerleave", () => { tip.hidden = true; const g = plot.querySelector(".ncross"); if (g) g.style.display = "none"; });
  let rw = 0;
  new ResizeObserver(() => { const w = Math.round(plot.clientWidth); if (cur && w && Math.abs(w - rw) > 4) { rw = w; drawChart(cur); } }).observe(plot);

  amtIn.addEventListener("input", () => { const d = amtIn.value.replace(/\D/g, ""); amtIn.value = d ? nf(+d) : ""; draw(); });
  yr.addEventListener("input", draw);
  form.addEventListener("click", ev => {
    const a = ev.target.closest("[data-na]"); if (a) { amtIn.value = nf(+a.dataset.na); draw(); return; }
    const y = ev.target.closest("[data-ny]"); if (y) { yr.value = y.dataset.ny; draw(); }
  });
  form.addEventListener("submit", ev => ev.preventDefault());
  draw();
})();

// Kalkulator cicilan: pinjaman yang sama, angka bunga yang sama, dihitung flat vs efektif (anuitas).
// Flat: bunga per bulan = pokok awal x bunga, cicilan = pokok/n + bunga itu, sama setiap bulan.
// Efektif: cicilan tetap (anuitas) dihitung dari sisa pokok, seperti KPR dan kredit bank pada umumnya.
// Biaya admin, provisi, asuransi, dan denda tidak dihitung.
(() => {
  const TL = window.TL, root = document.getElementById("pinjam");
  if (!TL || !root) return;
  const { esc, IC } = TL;
  const $ = s => root.querySelector(s);
  const nf = (v, d = 0) => v.toLocaleString(window.TL_LOC, { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const EN = window.TL_LANG === "en"; // versi Inggris: pinjaman contoh dalam dolar, supaya angkanya langsung terasa
  const rp = v => EN ? "$" + (v < 1000 ? v.toFixed(v % 1 ? 2 : 0) : nf(v)) : window.TL_RP(v, 2);
  const pc = v => nf(v, v < 10 ? 2 : 1) + "%";

  const annuity = (P, r, n) => r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n));
  // bunga efektif per bulan yang menghasilkan cicilan tetap sebesar pay
  const effRate = (P, pay, n) => {
    let lo = 0, hi = 1;
    for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (annuity(P, mid, n) > pay) hi = mid; else lo = mid; }
    return (lo + hi) / 2;
  };

  const form = $("#pform"), out = $("#pout");
  const PRE_A = EN ? [1000, 5000, 12000, 50000] : [1000000, 5000000, 12000000, 50000000], PRE_N = [6, 12, 24, 36], PRE_R = [0.8, 1, 1.5, 3];
  form.innerHTML = `
    <label class="cfield" for="pamt"><span>${LL("Jumlah pinjaman", "Loan amount")}</span></label>
    <div class="cin"><b>${EN ? "$" : "Rp"}</b><input id="pamt" type="text" inputmode="numeric" autocomplete="off" maxlength="14"></div>
    <div class="cpre">${PRE_A.map(v => `<button type="button" class="chip" data-pa="${v}">${EN ? rp(v) : `${nf(v / 1e6)} juta`}</button>`).join("")}</div>
    <div class="cfield cyr"><label for="pn">${LL("Tenor", "Loan term")}</label><output id="pnv" for="pn"></output></div>
    <input type="range" id="pn" min="3" max="60" step="1">
    <div class="cquick" role="group" aria-label="${LL("Tenor cepat", "Quick terms")}">${PRE_N.map(n => `<button type="button" class="chip" data-pn="${n}">${n} ${LL("bulan", "months")}</button>`).join("")}</div>
    <div class="cfield cyr"><label for="pr">${LL("Bunga per bulan", "Interest per month")}</label><output id="prv" for="pr"></output></div>
    <input type="range" id="pr" min="0.3" max="5" step="0.1">
    <div class="cquick" role="group" aria-label="${LL("Bunga cepat", "Quick rates")}">${PRE_R.map(r => `<button type="button" class="chip" data-pr="${r}">${nf(r, 1)}%</button>`).join("")}</div>
    <p class="lnote">${IC("info")}<span>${LL("Bunga efektif di sini memakai cicilan tetap (anuitas), cara yang umum dipakai KPR dan kredit bank. Biaya admin, provisi, asuransi, dan denda belum dihitung. Untuk pinjaman daring, cek izin dan batas biayanya di situs resmi OJK.", "Effective interest here uses fixed payments (an annuity), the usual method for mortgages and bank loans. Admin fees, provision, insurance and penalties are not included. Before you borrow online, check that the lender is licensed.")}</span></p>`;
  const aIn = $("#pamt"), nIn = $("#pn"), rIn = $("#pr");
  const KEY = EN ? "tl.pinjam.en" : "tl.pinjam";
  let st = { a: EN ? 12000 : 12000000, n: 12, r: 1 };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.a > 0 && s.n >= 3 && s.n <= 60 && s.r > 0 && s.r <= 5) st = s; } catch {}
  aIn.value = nf(st.a); nIn.value = st.n; rIn.value = st.r;

  const draw = () => {
    const P = Math.min(Math.max(+String(aIn.value).replace(/\D/g, "") || 0, 0), 1e11), n = +nIn.value, rm = +rIn.value, r = rm / 100;
    $("#pnv").textContent = `${n} ${LL("bulan", "months")}`; $("#prv").textContent = `${nf(rm, 1)}%`;
    form.querySelectorAll("[data-pa]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.pa === P)));
    form.querySelectorAll("[data-pn]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.pn === n)));
    form.querySelectorAll("[data-pr]").forEach(b => b.setAttribute("aria-pressed", String(Math.abs(+b.dataset.pr - rm) < 1e-9)));
    try { localStorage.setItem(KEY, JSON.stringify({ a: P, n, r: rm })); } catch {}
    if (!P) { out.innerHTML = `<p class="cempty">${LL("Isi jumlah pinjamannya dulu.", "Enter a loan amount first.")}</p>`; $("#ptable").innerHTML = ""; return; }

    const flatPay = P / n + P * r, flatTot = flatPay * n;
    const effPay = annuity(P, r, n), effTot = effPay * n;
    const eqm = effRate(P, flatPay, n), eqy = (Math.pow(1 + eqm, 12) - 1) * 100;
    const max = flatTot;
    const w = v => (v / max * 100).toFixed(2) + "%";
    const rows = [
      { k: "pokok", name: LL("Pokok pinjaman", "Amount borrowed"), ic: "wallet", v: P, em: LL("uang yang kamu terima", "the money you receive"), cls: "" },
      { k: "eff", name: `${LL("Bunga efektif", "Effective interest")} ${nf(rm, 1)}%`, ic: "landmark", v: effTot, em: LL(`cicilan ${rp(effPay)}/bulan, bunga ${rp(effTot - P)}`, `${rp(effPay)} a month, ${rp(effTot - P)} interest`), cls: "win" },
      { k: "flat", name: `${LL("Bunga flat", "Flat interest")} ${nf(rm, 1)}%`, ic: "triangle-alert", v: flatTot, em: LL(`cicilan ${rp(flatPay)}/bulan, bunga ${rp(flatTot - P)}`, `${rp(flatPay)} a month, ${rp(flatTot - P)} interest`), cls: "" }
    ];
    out.innerHTML = `
      <div class="chead">
        <p class="cbig">${LL(`Pinjam <b>${esc(rp(P))}</b> selama ${n} bulan dengan bunga <b>${nf(rm, 1)}% per bulan</b>.`, `Borrow <b>${esc(rp(P))}</b> for ${n} months at <b>${nf(rm, 1)}% a month</b>.`)}</p>
        <p class="csub">${LL(`Angka bunganya sama, tapi cara menghitungnya berbeda. Dengan bunga flat kamu membayar <b>${esc(rp(flatTot - effTot))}</b> lebih banyak.`, `The rate looks the same, but it is calculated differently. With flat interest you pay <b>${esc(rp(flatTot - effTot))}</b> more.`)}</p>
      </div>
      <h4 class="ch4">Total You Pay Back</h4>
      <ul class="cbars" style="--need:${w(P)}">
        ${rows.map(o => `<li class="${o.cls}">
          <span class="clab">${IC(o.ic)}${esc(o.name)}</span>
          <span class="ctrack"><i style="width:${w(o.v)}"></i><s aria-hidden="true"></s></span>
          <span class="cval"><b>${esc(rp(o.v))}</b><em>${esc(o.em)}</em></span>
        </li>`).join("")}
      </ul>
      <p class="clegend"><s aria-hidden="true"></s>${LL(`Garis putus-putus: pokok pinjaman ${esc(rp(P))}. Semua yang di kanannya adalah bunga.`, `Dashed line: the ${esc(rp(P))} you borrowed. Everything to the right of it is interest.`)}</p>
      <div class="cexp"><p>${IC("lightbulb")}<span><b>${LL("Pelajarannya:", "The lesson:")}</b> ${LL(`bunga flat ${nf(rm, 1)}% per bulan sebenarnya setara bunga efektif sekitar <b>${pc(eqm * 100)} per bulan</b>, atau <b>${pc(eqy)} per tahun</b>. Supaya cicilan ${esc(rp(flatPay))} tidak lebih dari 30% penghasilan, gajimu perlu sekitar <b>${esc(rp(flatPay / 0.3))}</b> sebulan.`, `flat interest of ${nf(rm, 1)}% a month really equals an effective rate of about <b>${pc(eqm * 100)} a month</b>, or <b>${pc(eqy)} a year</b>. To keep a ${esc(rp(flatPay))} payment under 30% of your income, you need to earn about <b>${esc(rp(flatPay / 0.3))}</b> a month.`)}</span></p></div>`;

    // jadwal cicilan
    let sisa = P, sumF = 0, sumE = 0, tb = "";
    for (let m = 1; m <= n; m++) {
      const bE = sisa * r, pE = effPay - bE; sisa = Math.max(0, sisa - pE); sumF += P * r; sumE += bE;
      tb += `<tr><td>${m}</td><td>${esc(rp(P * r))}</td><td>${esc(rp(bE))}</td><td>${esc(rp(sisa))}</td></tr>`;
    }
    $("#ptable").innerHTML = `<thead><tr><th>${LL("Bulan", "Month")}</th><th>${LL("Bunga flat", "Flat interest")}</th><th>${LL("Bunga efektif", "Effective interest")}</th><th>${LL("Sisa utang (efektif)", "Debt left (effective)")}</th></tr></thead><tbody>${tb}</tbody><tfoot><tr><th>Total</th><th>${esc(rp(sumF))}</th><th>${esc(rp(sumE))}</th><th></th></tr></tfoot>`;
  };

  aIn.addEventListener("input", () => { const d = aIn.value.replace(/\D/g, ""); aIn.value = d ? nf(+d) : ""; draw(); });
  nIn.addEventListener("input", draw); rIn.addEventListener("input", draw);
  form.addEventListener("click", ev => {
    const a = ev.target.closest("[data-pa]"); if (a) { aIn.value = nf(+a.dataset.pa); draw(); return; }
    const b = ev.target.closest("[data-pn]"); if (b) { nIn.value = b.dataset.pn; draw(); return; }
    const c = ev.target.closest("[data-pr]"); if (c) { rIn.value = c.dataset.pr; draw(); }
  });
  form.addEventListener("submit", ev => ev.preventDefault());
  draw();
})();

// Mode UMKM: PPh final 0,5% dari omzet (PP 55/2022, diubah PP 20/2026) untuk omzet sampai Rp4,8 miliar setahun;
// orang pribadi tidak dikenai pajak atas omzet sampai Rp500 juta setahun (UU HPP).
// Kalkulator PPh 21 setahun untuk karyawan tetap (perkiraan), mengikuti UU HPP:
// bruto setahun - biaya jabatan (5%, maks Rp6 juta) - iuran JHT/JP karyawan - PTKP = PKP (dibulatkan ke ribuan),
// lalu tarif berlapis 5/15/25/30/35%. Sejak 2024 potongan bulanan memakai tarif efektif rata-rata (TER),
// tapi totalnya disesuaikan di bulan terakhir sehingga sama dengan hitungan setahun ini.
(() => {
  const TL = window.TL, root = document.getElementById("pajak");
  if (!TL || !root) return;
  const { esc, IC } = TL;
  const $ = s => root.querySelector(s);
  const nf = (v, d = 0) => v.toLocaleString(window.TL_LOC, { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const rp = v => window.TL_RP(v, 2);
  const BR = [[60e6, .05], [250e6, .15], [500e6, .25], [5e9, .30], [Infinity, .35]];
  const label = (lo, hi) => hi === Infinity ? `${LL("di atas", "above")} ${rp(lo)}` : `${lo ? rp(lo) : "Rp0"} ${LL("sampai", "to")} ${rp(hi)}`;

  const form = $("#tform"), out = $("#tout");
  const PRE = [5e6, 10e6, 25e6, 50e6];
  const OPRE = [10e6, 50e6, 100e6, 300e6];
  form.innerHTML = `
    <div class="fxtoggle tmode" role="group" aria-label="${LL("Jenis penghasilan", "Type of income")}"><button type="button" class="tab" data-tm="kar">${LL("Karyawan", "Employee")}</button><button type="button" class="tab" data-tm="umkm">${LL("UMKM", "Small business")}</button></div>
    <div id="tkar" class="tpane">
    <label class="cfield" for="tgaji"><span>${LL("Gaji bruto per bulan", "Gross salary per month")}</span></label>
    <div class="cin"><b>Rp</b><input id="tgaji" type="text" inputmode="numeric" autocomplete="off" maxlength="14"></div>
    <div class="cpre">${PRE.map(v => `<button type="button" class="chip" data-tg="${v}">${nf(v / 1e6)} ${LL("juta", "million")}</button>`).join("")}</div>
    <label class="cfield cyr" for="tbonus"><span>${LL("THR dan bonus setahun", "Holiday pay (THR) and bonus per year")}</span></label>
    <div class="cin"><b>Rp</b><input id="tbonus" type="text" inputmode="numeric" autocomplete="off" maxlength="14"></div>
    <div class="cfield cyr"><span>Status</span></div>
    <div class="cquick" role="group" aria-label="${LL("Status pernikahan", "Marital status")}"><button type="button" class="chip" data-ts="TK">${LL("Lajang", "Single")}</button><button type="button" class="chip" data-ts="K">${LL("Menikah", "Married")}</button></div>
    <div class="cfield cyr"><span>${LL("Tanggungan", "Dependents")}</span></div>
    <div class="cquick" role="group" aria-label="${LL("Jumlah tanggungan", "Number of dependents")}">${[0, 1, 2, 3].map(n => `<button type="button" class="chip" data-tn="${n}">${n}</button>`).join("")}</div>
    <label class="tchk"><input type="checkbox" id="tiur"> <span>${LL("Potong iuran JHT 2% dan JP 1% dari gaji", "Deduct old-age savings (JHT, 2%) and pension (JP, 1%) from the salary")}</span></label>
    <p class="lnote">${IC("info")}<span>${LL("Perkiraan untuk karyawan tetap. Tanggungan maksimal 3 orang. Batas upah iuran JP diabaikan. Tunjangan dan natura lain belum dihitung. Aturan bisa berubah, jadi cek pajak.go.id untuk angka resminya.", "An estimate for permanent employees in Indonesia. Up to 3 dependents. The wage cap for pension contributions is ignored, and other allowances and benefits in kind are not included. Rules can change, so check pajak.go.id for the official figures.")}</span></p>
    </div>
    <div id="tumkm" class="tpane" hidden>
    <label class="cfield" for="tomzet"><span>${LL("Omzet rata-rata per bulan", "Average sales per month")}</span></label>
    <div class="cin"><b>Rp</b><input id="tomzet" type="text" inputmode="numeric" autocomplete="off" maxlength="14"></div>
    <div class="cpre">${OPRE.map(v => `<button type="button" class="chip" data-to="${v}">${nf(v / 1e6)} ${LL("juta", "million")}</button>`).join("")}</div>
    <div class="cfield cyr"><span>${LL("Bentuk usaha", "Type of business")}</span></div>
    <div class="cquick" role="group" aria-label="${LL("Bentuk usaha", "Type of business")}"><button type="button" class="chip" data-tj="OP">${LL("Orang pribadi", "Individual")}</button><button type="button" class="chip" data-tj="BD">${LL("PT perorangan, koperasi", "One-person company or cooperative")}</button></div>
    <label class="cfield cyr" for="tmargin"><span>${LL("Perkiraan laba bersih (% dari omzet)", "Estimated net profit (% of sales)")}</span></label>
    <div class="cin"><input id="tmargin" type="text" inputmode="numeric" autocomplete="off" maxlength="2"><b>%</b></div>
    <p class="lnote">${IC("info")}<span>${LL("Perkiraan PPh final UMKM 0,5% menurut PP 20/2026. Berlaku untuk omzet sampai Rp4,8 miliar setahun. CV dan PT biasa yang baru memakai tarif umum. Aturan bisa berubah, jadi cek pajak.go.id.", "An estimate of the 0.5% final tax for small businesses under Government Regulation 20/2026. It covers sales up to Rp4.8 billion a year. New partnerships and regular companies pay the general rate. Rules can change, so check pajak.go.id.")}</span></p>
    </div>`;
  const gIn = $("#tgaji"), bIn = $("#tbonus"), iur = $("#tiur"), oIn = $("#tomzet"), mIn = $("#tmargin");
  let st = { m: "kar", g: 10e6, b: 10e6, s: "TK", n: 0, i: true, o: 50e6, j: "OP", p: 10 };
  try {
    const v = JSON.parse(localStorage.getItem("tl.pajak"));
    if (v && v.g >= 0 && v.b >= 0 && (v.s === "TK" || v.s === "K") && v.n >= 0 && v.n <= 3) st = { ...st, g: v.g, b: v.b, s: v.s, n: v.n, i: v.i !== false };
    if (v && (v.m === "kar" || v.m === "umkm")) st.m = v.m;
    if (v && v.o >= 0) st.o = v.o;
    if (v && (v.j === "OP" || v.j === "BD")) st.j = v.j;
    if (v && v.p >= 1 && v.p <= 99) st.p = v.p;
  } catch {}
  gIn.value = nf(st.g); bIn.value = nf(st.b); iur.checked = st.i; oIn.value = nf(st.o); mIn.value = String(st.p);
  const num = el => Math.min(Math.max(+String(el.value).replace(/\D/g, "") || 0, 0), 1e11);

  const drawUmkm = () => {
    const o = num(oIn), p = Math.min(Math.max(+mIn.value.replace(/\D/g, "") || 0, 0), 99);
    st = { ...st, o, p: p || st.p };
    form.querySelectorAll("[data-to]").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.to === o)));
    form.querySelectorAll("[data-tj]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.tj === st.j)));
    try { localStorage.setItem("tl.pajak", JSON.stringify(st)); } catch {}
    if (!o) { out.innerHTML = `<p class="cempty">${LL("Isi omzetnya dulu.", "Enter your sales first.")}</p>`; return; }
    const year = o * 12, op = st.j === "OP";
    if (year > 4.8e9) {
      out.innerHTML = `<div class="chead"><p class="cbig">${LL(`Omzet setahun <b>${esc(rp(year))}</b> melewati batas Rp4,8 miliar.`, `Yearly sales of <b>${esc(rp(year))}</b> are over the Rp4.8 billion limit.`)}</p>
        <p class="csub">${LL("Tarif final UMKM 0,5% tidak bisa dipakai. Usaha ini wajib menyelenggarakan pembukuan dan membayar pajak dari laba dengan tarif umum.", "The 0.5% final tax doesn't apply. This business has to keep full books and pay tax on its profit at the general rate.")}</p></div>`;
      return;
    }
    const free = op ? Math.min(year, 500e6) : 0;
    const base = year - free, tax = base * .005;
    const profit = year * (p || st.p) / 100;
    const ofProfit = profit ? tax / profit * 100 : 0;
    const freeMonths = op && o ? Math.min(12, Math.floor(500e6 / o)) : 0;
    out.innerHTML = `
      <div class="chead">
        <p class="cbig">${tax ? LL(`PPh final setahun sekitar <b>${esc(rp(tax))}</b>, rata-rata <b>${esc(rp(tax / 12))}</b> per bulan.`, `Final tax of about <b>${esc(rp(tax))}</b> a year, or <b>${esc(rp(tax / 12))}</b> a month on average.`) : LL("Tidak ada <b>PPh final UMKM</b> yang terutang.", "You owe <b>no final tax</b>.")}</p>
        <p class="csub">${tax ? LL(`Itu <b>0,5%</b> dari omzet kena pajak. Kalau laba bersihmu sekitar ${nf(p || st.p)}% dari omzet, pajak ini setara <b>${nf(ofProfit, 1)}%</b> dari laba.`, `That is <b>0.5%</b> of taxable sales. If your net profit is about ${nf(p || st.p)}% of sales, this tax equals <b>${nf(ofProfit, 1)}%</b> of your profit.`) : LL(`Omzet setahunmu ${esc(rp(year))} masih di bawah batas bebas Rp500 juta untuk orang pribadi.`, `Your yearly sales of ${esc(rp(year))} are under the Rp500 million tax-free limit for individuals.`)}</p>
      </div>
      <h4 class="ch4">How It's Calculated</h4>
      <ol class="tsteps">
        <li><span>${LL("Omzet setahun", "Yearly sales")}</span><b>${esc(rp(year))}</b></li>
        ${op ? `<li><span>${LL("Bagian bebas pajak (orang pribadi)", "Tax-free part (individuals)")}</span><b>− ${esc(rp(free))}</b></li>` : ""}
        <li class="tsum"><span>${LL("Omzet kena pajak", "Taxable sales")}</span><b>${esc(rp(base))}</b></li>
        <li><span>${LL("PPh final 0,5%", "Final tax, 0.5%")}</span><b>${esc(rp(tax))}</b></li>
      </ol>
      ${tax ? `<div class="cexp"><p>${IC("lightbulb")}<span><b>${LL("Pelajarannya:", "The lesson:")}</b> ${LL("pajak ini dihitung dari omzet, bukan laba, jadi tetap ada walaupun usahamu rugi.", "this tax is based on sales, not profit, so you owe it even if your business loses money.")} ${op && freeMonths < 12 ? LL(`Karena Rp500 juta pertama bebas, setoran biasanya baru dimulai sekitar bulan ke-${freeMonths + 1}, saat omzet kumulatif melewati Rp500 juta. `, `Because the first Rp500 million is free, payments usually start around month ${freeMonths + 1}, when total sales pass Rp500 million. `) : ""}${LL("Usaha bermargin sangat tipis perlu menimbang apakah pembukuan dan tarif umum lebih menguntungkan.", "A business with very thin margins should check whether full books and the general rate would cost less.")}</span></p></div>` : ""}`;
  };

  const draw = () => {
    form.querySelectorAll("[data-tm]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.tm === st.m)));
    $("#tkar").hidden = st.m !== "kar"; $("#tumkm").hidden = st.m !== "umkm";
    if (st.m === "umkm") return drawUmkm();
    const g = num(gIn), bonus = num(bIn);
    st = { ...st, g, b: bonus, i: iur.checked };
    form.querySelectorAll("[data-tg]").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.tg === g)));
    form.querySelectorAll("[data-ts]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.ts === st.s)));
    form.querySelectorAll("[data-tn]").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.tn === st.n)));
    try { localStorage.setItem("tl.pajak", JSON.stringify(st)); } catch {}
    if (!g && !bonus) { out.innerHTML = `<p class="cempty">${LL("Isi gajinya dulu.", "Enter your salary first.")}</p>`; return; }

    const bruto = g * 12 + bonus;
    const jab = Math.min(bruto * .05, 6e6);
    const iuran = st.i ? g * .03 * 12 : 0;
    const neto = bruto - jab - iuran;
    const ptkp = 54e6 + (st.s === "K" ? 4.5e6 : 0) + 4.5e6 * st.n;
    const pkp = Math.max(0, Math.floor((neto - ptkp) / 1000) * 1000);
    let lo = 0, tax = 0; const layers = [];
    for (const [hi, r] of BR) {
      const part = Math.max(0, Math.min(pkp, hi) - lo);
      layers.push({ lo, hi, r, part, t: part * r }); tax += part * r;
      lo = hi; if (pkp <= hi) break;
    }
    const eff = bruto ? tax / bruto * 100 : 0;
    const home = (bruto - iuran - tax) / 12;
    out.innerHTML = `
      <div class="chead">
        <p class="cbig">${tax ? LL(`PPh 21 setahun sekitar <b>${esc(rp(tax))}</b>, rata-rata <b>${esc(rp(tax / 12))}</b> per bulan.`, `Income tax (PPh 21) of about <b>${esc(rp(tax))}</b> a year, or <b>${esc(rp(tax / 12))}</b> a month on average.`) : LL("Tidak ada <b>PPh 21</b> yang terutang.", "You owe <b>no income tax</b>.")}</p>
        <p class="csub">${LL(`Itu <b>${nf(eff, 1)}%</b> dari penghasilan bruto ${esc(rp(bruto))}. Setelah pajak${st.i ? " dan iuran" : ""}, yang dibawa pulang rata-rata <b>${esc(rp(home))}</b> per bulan.`, `That is <b>${nf(eff, 1)}%</b> of your gross income of ${esc(rp(bruto))}. After tax${st.i ? " and contributions" : ""}, you take home about <b>${esc(rp(home))}</b> a month.`)}</p>
      </div>
      <h4 class="ch4">How It's Calculated</h4>
      <ol class="tsteps">
        <li><span>${LL("Penghasilan bruto setahun", "Gross income per year")}</span><b>${esc(rp(bruto))}</b></li>
        <li><span>${LL("Biaya jabatan (5%, maks Rp6 juta)", "Job expense deduction (5%, max Rp6 million)")}</span><b>− ${esc(rp(jab))}</b></li>
        ${st.i ? `<li><span>${LL("Iuran JHT dan JP", "Old-age and pension contributions")}</span><b>− ${esc(rp(iuran))}</b></li>` : ""}
        <li><span>${LL(`PTKP (${st.s === "K" ? "menikah" : "lajang"}, ${st.n} tanggungan)`, `Tax-free allowance (${st.s === "K" ? "married" : "single"}, ${st.n} ${st.n === 1 ? "dependent" : "dependents"})`)}</span><b>− ${esc(rp(ptkp))}</b></li>
        <li class="tsum"><span>${LL("Penghasilan kena pajak", "Taxable income")}</span><b>${esc(rp(pkp))}</b></li>
      </ol>
      ${pkp ? `<h4 class="ch4">Tax by Bracket</h4>
      <ul class="cbars">${layers.filter(l => l.part > 0).map(l => `<li class="${l === layers[layers.length - 1] ? "win" : ""}">
        <span class="clab">${nf(l.r * 100)}% ${LL("untuk", "on")} ${esc(label(l.lo, l.hi))}</span>
        <span class="ctrack"><i style="width:${(l.part / pkp * 100).toFixed(2)}%"></i></span>
        <span class="cval"><b>${esc(rp(l.t))}</b><em>${LL("dari", "of")} ${esc(rp(l.part))}</em></span>
      </li>`).join("")}</ul>` : `<div class="cexp"><p>${IC("lightbulb")}<span>${LL("Penghasilan setahunmu masih di bawah PTKP, jadi <b>tidak ada PPh 21</b> yang terutang.", "Your yearly income is under the tax-free allowance, so you owe <b>no income tax</b>.")}</span></p></div>`}
      ${pkp ? `<div class="cexp"><p>${IC("lightbulb")}<span><b>${LL("Pelajarannya:", "The lesson:")}</b> ${LL(`tarif tertinggimu ${nf(layers[layers.length - 1].r * 100)}%, tapi tarif efektifnya hanya ${nf(eff, 1)}%. Tarif yang lebih tinggi hanya berlaku untuk lapisan di atas batasnya, jadi naik gaji tidak pernah membuat penghasilan bersihmu turun.`, `your top rate is ${nf(layers[layers.length - 1].r * 100)}%, but your effective rate is only ${nf(eff, 1)}%. A higher rate only applies to the part above its limit, so a raise never makes your take-home pay go down.`)}</span></p></div>` : ""}`;
  };

  mIn.addEventListener("input", () => { mIn.value = mIn.value.replace(/\D/g, ""); draw(); });
  for (const el of [gIn, bIn, oIn]) el.addEventListener("input", () => { const d = el.value.replace(/\D/g, ""); el.value = d ? nf(+d) : ""; draw(); });
  iur.addEventListener("change", draw);
  form.addEventListener("click", ev => {
    const m = ev.target.closest("[data-tm]"); if (m) { st.m = m.dataset.tm; draw(); return; }
    const o = ev.target.closest("[data-to]"); if (o) { oIn.value = nf(+o.dataset.to); draw(); return; }
    const j = ev.target.closest("[data-tj]"); if (j) { st.j = j.dataset.tj; draw(); return; }
    const a = ev.target.closest("[data-tg]"); if (a) { gIn.value = nf(+a.dataset.tg); draw(); return; }
    const b = ev.target.closest("[data-ts]"); if (b) { st.s = b.dataset.ts; draw(); return; }
    const c = ev.target.closest("[data-tn]"); if (c) { st.n = +c.dataset.tn; draw(); }
  });
  form.addEventListener("submit", ev => ev.preventDefault());
  draw();
})();

// Versi Inggris: di samping isian rupiah tertulis kira-kira berapa dolarnya, supaya pembaca luar bisa membayangkan besarnya
(() => {
  if (window.TL_LANG !== "en") return;
  const PER = 18500; // kurs kira-kira, akhir 2026
  for (const box of document.querySelectorAll(".cin")) {
    const b = box.querySelector("b"), inp = box.querySelector("input"); if (!b || !inp || b.textContent.trim() !== "Rp") continue;
    const em = document.createElement("em"); em.className = "cusd"; box.append(em);
    const paint = () => { const v = +inp.value.replace(/\D/g, "") / PER, r = v < 10 ? v : v < 1000 ? Math.round(v) : Number(v.toPrecision(2));
      em.textContent = v < .05 ? "" : r >= 1e6 ? `≈ $${(r / 1e6).toLocaleString("en-US", { maximumFractionDigits: 1 })}m` : `≈ $${v < 10 ? r.toFixed(2) : r.toLocaleString("en-US")}`; if (em.textContent && inp.id === "camt") em.textContent += " now"; };
    inp.addEventListener("input", paint);
    const f = box.closest("form"); if (f) f.addEventListener("click", () => setTimeout(paint));
    paint();
  }
})();
