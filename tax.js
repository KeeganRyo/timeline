// Mode UMKM: PPh final 0,5% dari omzet (PP 55/2022) untuk omzet sampai Rp4,8 miliar setahun;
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
    <div class="cquick" role="group" aria-label="${LL("Bentuk usaha", "Type of business")}"><button type="button" class="chip" data-tj="OP">${LL("Orang pribadi", "Individual")}</button><button type="button" class="chip" data-tj="BD">${LL("PT, CV, koperasi", "Company or cooperative")}</button></div>
    <label class="cfield cyr" for="tmargin"><span>${LL("Perkiraan laba bersih (% dari omzet)", "Estimated net profit (% of sales)")}</span></label>
    <div class="cin"><input id="tmargin" type="text" inputmode="numeric" autocomplete="off" maxlength="2"><b>%</b></div>
    <p class="lnote">${IC("info")}<span>${LL("Perkiraan PPh final UMKM 0,5% menurut PP 55/2022. Berlaku untuk omzet sampai Rp4,8 miliar setahun dan dalam batas waktu tertentu (7 tahun untuk orang pribadi, lebih singkat untuk badan). Aturan bisa berubah, jadi cek pajak.go.id.", "An estimate of the 0.5% final tax for small businesses under Government Regulation 55/2022. It covers sales up to Rp4.8 billion a year, for a limited time (7 years for individuals, shorter for companies). Rules can change, so check pajak.go.id.")}</span></p>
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
