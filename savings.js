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
  const nf = (v, d = 0) => v.toLocaleString("id-ID", { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const rp = v => v >= 1e12 ? `Rp${nf(v / 1e12, 2)} triliun` : v >= 1e9 ? `Rp${nf(v / 1e9, 2)} miliar` : v >= 1e6 ? `Rp${nf(v / 1e6, v >= 1e8 ? 0 : 1)} juta` : "Rp" + nf(Math.round(v));
  const rpShort = v => v >= 1e9 ? nf(v / 1e9, 1) + " M" : v >= 1e6 ? nf(v / 1e6, 0) + " jt" : nf(v / 1e3, 0) + " rb";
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
    { k: "cash", name: "Tunai di lemari", short: "Tunai", ic: "wallet", ref: true },
    { k: "depo", name: "Deposito", short: "Deposito", ic: "landmark", c: 1 },
    { k: "gold", name: "Emas", short: "Emas", ic: "coins", c: 2 },
    { k: "ihsg", name: "Saham (ikut IHSG)", short: "IHSG", ic: "trending-up", c: 3 }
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
    <label class="cfield" for="namt"><span>Setoran tiap bulan</span></label>
    <div class="cin"><b>Rp</b><input id="namt" type="text" inputmode="numeric" autocomplete="off" maxlength="14"></div>
    <div class="cpre">${PRESET.map(v => `<button type="button" class="chip" data-na="${v}">${v >= 1e6 ? nf(v / 1e6) + " juta" : nf(v / 1e3) + " rb"}</button>`).join("")}</div>
    <div class="cfield cyr"><label for="nyr">Mulai tahun</label><output id="nyrv" for="nyr"></output></div>
    <input type="range" id="nyr" min="${FIRST}" max="${END - 1}" step="1">
    <div class="cscale" aria-hidden="true"><span>${FIRST}</span><span>${END - 1}</span></div>
    <div class="cquick" role="group" aria-label="Tahun cepat">${[1999, 2005, 2010, 2015, 2020].map(y => `<button type="button" class="chip" data-ny="${y}">${y}</button>`).join("")}</div>
    <p class="lnote">${IC("info")}<span>Setor di awal tiap bulan sampai Desember ${END}. Deposito memakai suku bunga BI dipotong pajak 20%. IHSG belum termasuk dividen. Emas memakai harga rata-rata tahunan, tanpa selisih beli dan jual. Hasilnya perkiraan kasar.</span></p>`;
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
    if (!a) { out.innerHTML = `<p class="cempty">Isi setoran bulanannya dulu.</p>`; plot.innerHTML = ""; $("#ntable").innerHTML = ""; $("#nlegend").innerHTML = ""; cur = null; return; }
    const R = run(a, y0); cur = R;
    const vals = OPT.map(o => ({ ...o, v: R[o.k] }));
    const max = Math.max(R.need, ...vals.map(o => o.v));
    const pct = v => (v / max * 100).toFixed(2) + "%";
    const best = vals.filter(o => !o.ref).reduce((p, o) => (o.v > p.v ? o : p));
    const months = (END - y0 + 1) * 12;
    out.innerHTML = `
      <div class="chead">
        <p class="cbig">Nabung <b>${esc(rp(a))}</b> tiap bulan sejak ${y0}: total setoran <b>${esc(rp(R.cash))}</b> selama ${months} bulan.</p>
        <p class="csub">Karena harga terus naik, supaya daya belinya tetap utuh, uang itu harus menjadi sekitar <b>${esc(rp(R.need))}</b> di akhir ${END}.</p>
      </div>
      <h4 class="ch4">Kalau setorannya ditaruh di…</h4>
      <ul class="cbars" style="--need:${pct(R.need)}">
        ${vals.map(o => `<li class="${o.v >= R.need ? "win" : "lose"}">
          <span class="clab">${IC(o.ic)}${esc(o.name)}</span>
          <span class="ctrack"><i style="width:${pct(o.v)}"></i><s aria-hidden="true"></s></span>
          <span class="cval"><b>${esc(rp(o.v))}</b><em>${o.v >= R.need ? `menang dari inflasi (${nf(o.v / R.need, 1)}×)` : "kalah dari inflasi"}</em></span>
        </li>`).join("")}
      </ul>
      <p class="clegend"><s aria-hidden="true"></s>Garis putus-putus: ${esc(rp(R.need))}, jumlah yang dibutuhkan supaya daya beli setoranmu tetap sama.</p>
      <div class="cexp"><p>${IC("lightbulb")}<span><b>Pelajarannya:</b> untuk ${y0} sampai ${END}, hasil tertinggi datang dari <b>${esc(best.name.toLowerCase())}</b>. ${R.cash < R.need ? "Uang tunai yang didiamkan selalu kalah dari inflasi. " : ""}Lihat grafiknya: hasil akhir yang tinggi sering datang dengan jalan yang naik-turun tajam.</span></p></div>`;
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
    plot.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik nilai tabungan per tahun untuk tunai, deposito, emas, dan IHSG" width="${W}" height="${H}">
      ${g}<line class="nbase" x1="${PL}" x2="${W - PR}" y1="${sy(0)}" y2="${sy(0)}"/>
      ${OPT.map(o => `<path class="nline ${o.ref ? "ref" : "s" + o.c}" d="${path(o.k)}"/>`).join("")}
      ${ends.map(e => `<text class="nend ${e.o.ref ? "ref" : ""}" x="${W - PR + 6}" y="${(e.y + 4).toFixed(1)}">${esc(e.o.short)}</text>`).join("")}
      <g class="ncross" style="display:none"><line y1="${PT}" y2="${H - PB}"/>${OPT.map(o => `<circle r="4" class="${o.ref ? "ref" : "s" + o.c}"/>`).join("")}</g>
    </svg>`;
    $("#nlegend").innerHTML = OPT.map(o => `<span><i class="${o.ref ? "ref" : "s" + o.c}"></i>${esc(o.short)}</span>`).join("");
    $("#ntable").innerHTML = `<thead><tr><th>Akhir tahun</th>${OPT.map(o => `<th>${esc(o.short)}</th>`).join("")}</tr></thead><tbody>${R.rows.map(r => `<tr><td>${r.y}</td>${OPT.map(o => `<td>${esc(rp(r[o.k]))}</td>`).join("")}</tr>`).join("")}</tbody>`;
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
    tip.innerHTML = `<b>Akhir ${r.y}</b>${OPT.slice().sort((a, b) => r[b.k] - r[a.k]).map(o => `<span><i class="${o.ref ? "ref" : "s" + o.c}"></i>${esc(o.short)}<em>${esc(rp(r[o.k]))}</em></span>`).join("")}`;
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
