// Simulasi leveraged buyout: cara private equity memakai utang untuk melipatgandakan hasil (dan rugi).
// Model sengaja sederhana: harga beli 8 kali laba, setengah laba tiap tahun dipakai membayar bunga dan cicilan,
// tanpa pajak dan biaya transaksi. Tujuannya menunjukkan arah, bukan menilai perusahaan sungguhan.
(() => {
  const TL = window.TL, root = document.getElementById("buyout");
  if (!TL || !root) return;
  const { esc, IC } = TL;
  const $ = s => root.querySelector(s);
  const nf = (v, d = 0) => v.toLocaleString(window.TL_LOC, { maximumFractionDigits: d, minimumFractionDigits: d });
  const rp = v => LL("Rp", "$") + nf(Math.round(v)) + LL(" miliar", " million"); // versi Inggris: dolar
  const E0 = 100, BUY = 8, CASH = 0.5;
  const F = [
    { k: "d", lab: LL("Porsi utang (leverage)", "Share of debt (leverage)"), min: 0, max: 85, step: 5, def: 60, fmt: v => v + "%", lo: "0%", hi: "85%" },
    { k: "r", lab: LL("Bunga utang", "Interest on the debt"), min: 3, max: 16, step: 1, def: 9, fmt: v => v + "%", lo: "3%", hi: "16%" },
    { k: "g", lab: LL("EBITDA tumbuh per tahun", "EBITDA growth per year"), min: -15, max: 15, step: 1, def: 6, fmt: v => (v > 0 ? "+" : "") + v + "%", lo: "−15%", hi: "+15%" },
    { k: "n", lab: LL("Lama dipegang", "Holding period"), min: 3, max: 8, step: 1, def: 5, fmt: v => v + LL(" th", " yrs"), lo: LL("3 tahun", "3 years"), hi: LL("8 tahun", "8 years") },
    { k: "x", lab: "Exit multiple", min: 5, max: 11, step: 0.5, def: 8, fmt: v => nf(v, v % 1 ? 1 : 0) + "×", lo: "5× EBITDA", hi: "11× EBITDA" }
  ];
  const PRE = [
    ["biasa", LL("Biasa", "Typical"), { d: 60, r: 9, g: 6, n: 5, x: 8 }],
    ["besar", LL("Utang besar", "Heavy debt"), { d: 85, r: 13, g: 4, n: 5, x: 8 }],
    ["jatuh", LL("Laba anjlok", "Profit slump"), { d: 70, r: 10, g: -12, n: 4, x: 6.5 }],
    ["tanpa", LL("Tanpa utang", "No debt"), { d: 0, r: 9, g: 6, n: 5, x: 8 }]
  ];
  let v = Object.fromEntries(F.map(f => [f.k, f.def]));
  try { const s = JSON.parse(localStorage.getItem("tl.lbo")); if (s) for (const f of F) if (typeof s[f.k] === "number" && s[f.k] >= f.min && s[f.k] <= f.max) v[f.k] = s[f.k]; } catch {}

  const form = $("#lform"), out = $("#lout");
  form.innerHTML = `<div class="cquick" id="lpre" role="group" aria-label="${LL("Skenario cepat", "Quick scenarios")}">${PRE.map(([k, lab]) => `<button type="button" class="chip" data-lpre="${k}" aria-pressed="false">${esc(lab)}</button>`).join("")}</div>` +
    F.map(f => `<div class="lfield"><div class="cfield"><label for="l${f.k}">${esc(f.lab)}</label><output id="l${f.k}v" for="l${f.k}"></output></div>
      <input type="range" id="l${f.k}" data-lk="${f.k}" min="${f.min}" max="${f.max}" step="${f.step}">
      <div class="cscale" aria-hidden="true"><span>${esc(f.lo)}</span><span>${esc(f.hi)}</span></div></div>`).join("") +
    `<p class="lnote">${IC("info")}<span>${LL(`Perusahaan contoh: EBITDA (laba operasional) Rp${E0} miliar setahun, dibeli seharga ${BUY}× EBITDA (Rp${E0 * BUY} miliar). Setengah laba tiap tahun dipakai membayar bunga dan cicilan utang. Pajak dan biaya transaksi diabaikan.`, `Example company: EBITDA (operating profit) of $${E0} million a year, bought for ${BUY}× EBITDA ($${E0 * BUY} million). Half of each year's profit goes to interest and paying down debt. Taxes and deal costs are ignored.`)}</span></p>`;

  // jalankan satu skenario; d = porsi utang (0..1)
  const run = d => {
    const ev0 = E0 * BUY, eq0 = ev0 * (1 - d);
    let e = E0, nd = ev0 * d;
    for (let t = 1; t <= v.n; t++) {
      e *= 1 + v.g / 100;
      nd += Math.max(nd, 0) * v.r / 100 - CASH * e;
    }
    const ev = e * v.x, eq = Math.max(ev - nd, 0), moic = eq / eq0;
    return { ev0, eq0, debt0: ev0 * d, e, ev, nd, eq, moic, irr: moic > 0 ? Math.pow(moic, 1 / v.n) - 1 : -1 };
  };
  const pctTxt = x => (x >= 0 ? "" : "−") + nf(Math.abs(x * 100), Math.abs(x) < .1 ? 1 : 0) + "%";
  const multTxt = m => nf(m, m < 10 ? 1 : 0) + "×";

  const draw = () => {
    for (const f of F) { $(`#l${f.k}`).value = v[f.k]; $(`#l${f.k}v`).textContent = f.fmt(v[f.k]); }
    const on = PRE.find(([, , p]) => F.every(f => p[f.k] === v[f.k]));
    form.querySelectorAll("[data-lpre]").forEach(b => b.setAttribute("aria-pressed", String(!!on && on[0] === b.dataset.lpre)));
    try { localStorage.setItem("tl.lbo", JSON.stringify(v)); } catch {}

    const L = run(v.d / 100), U = run(0);
    const wiped = L.eq <= 0, lev = v.d > 0;
    const debtN = Math.max(L.nd, 0), cashN = Math.max(-L.nd, 0);
    const top = Math.max(L.ev0, L.ev + cashN, debtN);
    const w = x => (Math.max(x, 0) / top * 100).toFixed(2) + "%";
    const bar = (lab, sub, eq, debt, cash) => `<li><span class="lblab"><b>${esc(lab)}</b><em>${esc(sub)}</em></span>
      <span class="lbar">${eq > 0 ? `<i class="eq" style="width:${w(eq - cash)}"></i>` : ""}${cash > 0 ? `<i class="cash" style="width:${w(cash)}"></i>` : ""}${debt > 0 ? `<i class="debt" style="width:${w(Math.min(debt, top))}"></i>` : ""}</span>
      <span class="lbnum"><span><s class="k eq"></s>Equity ${esc(rp(eq))}</span>${debt > 0 ? `<span><s class="k debt"></s>${LL("Utang", "Debt")} ${esc(rp(debt))}</span>` : ""}${cash > 0 ? `<span><s class="k cash"></s>${LL("Kas", "Cash")} ${esc(rp(cash))}</span>` : ""}</span></li>`;

    // biaya 2 and 20 (perkiraan): biaya kelola 2% modal per tahun, carry 20% dari untung bersih
    const fee = 0.02 * L.eq0 * v.n, gain = L.eq - L.eq0 - fee, carry = Math.max(gain, 0) * 0.2, lp = Math.max(L.eq - fee - carry, 0);
    const lesson = !lev ? LL("Tanpa utang, hasilnya hanya ikut pertumbuhan laba dan harga jual. Geser porsi utang untuk melihat efek leverage.", "With no debt, the result just follows profit growth and the selling price. Move the debt slider to see what leverage does.")
      : wiped ? LL("Utang memperbesar rugi. Nilai perusahaan jatuh di bawah utangnya, sehingga seluruh equity habis, sementara pemberi pinjaman masih didahulukan. Banyak LBO gagal dengan cara ini.", "Debt magnifies losses. The company is now worth less than its debt, so all the equity is gone, while lenders still get paid first. Many failed buyouts end this way.")
      : L.moic > U.moic ? LL(`Laba tumbuh lebih cepat dari beban bunga, jadi utang bekerja untuk pemilik modal: hasilnya ${multTxt(L.moic)}, dibanding ${multTxt(U.moic)} kalau dibeli tunai. Tapi coba geser pertumbuhan laba ke minus.`, `The company earns more than its debt costs, so debt works for the owners: ${multTxt(L.moic)}, versus ${multTxt(U.moic)} if they had paid cash. Now try pushing profit growth below zero.`)
      : LL("Bunga lebih berat daripada pertumbuhan laba, jadi utang justru menggerus hasil dibanding membeli tunai.", "Interest weighs more than profit growth, so debt eats into the result compared with paying cash.");
    out.innerHTML = `
      <div class="chead">
        <p class="cbig">${wiped
          ? LL(`Equity <b>${esc(rp(L.eq0))}</b> <b class="hl">habis</b> dalam ${v.n} tahun.`, `Equity of <b>${esc(rp(L.eq0))}</b> is <b class="hl">wiped out</b> in ${v.n} years.`)
          : LL(`Equity <b>${esc(rp(L.eq0))}</b> jadi <b class="hl">${esc(rp(L.eq))}</b>: ${multTxt(L.moic)} dalam ${v.n} tahun.`, `Equity of <b>${esc(rp(L.eq0))}</b> becomes <b class="hl">${esc(rp(L.eq))}</b>: ${multTxt(L.moic)} in ${v.n} years.`)}</p>
        <p class="csub">${wiped ? "IRR: −100%." : LL(`IRR sekitar <b>${pctTxt(L.irr)} per tahun</b>.`, `IRR of about <b>${pctTxt(L.irr)} a year</b>.`)} ${LL(`Laba perusahaan bergerak dari Rp${E0} miliar ke Rp${nf(L.e)} miliar, lalu dijual ${nf(v.x, v.x % 1 ? 1 : 0)} kali laba: ${esc(rp(L.ev))}.`, `Company profit moves from $${E0} million to $${nf(L.e)} million, then it sells for ${nf(v.x, v.x % 1 ? 1 : 0)} times profit: ${esc(rp(L.ev))}.`)}</p>
      </div>
      <h4 class="ch4">Who Owns the Company</h4>
      <ul class="lbars">
        ${bar(LL("Saat dibeli", "At purchase"), LL("tahun 0", "year 0"), L.eq0, L.debt0, 0)}
        ${bar(LL("Saat dijual", "At sale"), `${LL("tahun", "year")} ${v.n}`, L.eq, debtN, wiped ? 0 : cashN)}
      </ul>
      <h4 class="ch4">Versus Buying with Cash</h4>
      <ul class="cbars lcmp" style="--need:${(1 / Math.max(L.moic, U.moic, 1) * 100).toFixed(2)}%">
        ${[[LL("Dengan utang " + v.d + "%", "With " + v.d + "% debt"), L, "landmark"], [LL("Tanpa utang", "No debt"), U, "wallet"]].map(([t, R, ic]) => `<li class="${R.moic >= 1 ? "win" : "lose"}">
          <span class="clab">${IC(ic)}${esc(t)}</span>
          <span class="ctrack"><i style="width:${(R.moic / Math.max(L.moic, U.moic, 1) * 100).toFixed(2)}%"></i><s aria-hidden="true"></s></span>
          <span class="cval"><b>${multTxt(R.moic)}</b><em>${R.moic > 0 ? pctTxt(R.irr) + LL(" per tahun", " a year") : LL("modal habis", "all capital lost")}</em></span>
        </li>`).join("")}
      </ul>
      <p class="clegend"><s aria-hidden="true"></s>${LL("Garis putus-putus: 1×, modal kembali utuh.", "Dashed line: 1×, you get your money back in full.")}</p>
      <div class="cexp"><p>${IC("lightbulb")}<span><b>${LL("Pelajarannya:", "The lesson:")}</b> ${esc(lesson)}</span></p></div>
      ${lev && !wiped && gain > 0 ? `<h4 class="ch4">Who Gets What (2 and 20)</h4>
      <dl class="lfee">
        <div><dt>${LL("Biaya kelola untuk pengelola (GP)", "Management fee for the manager (GP)")}</dt><dd>${esc(rp(fee))}</dd><p>${LL(`2% dari modal per tahun, selama ${v.n} tahun, untung atau rugi.`, `2% of the capital a year, for ${v.n} years, win or lose.`)}</p></div>
        <div><dt>${LL("Carried interest untuk GP", "Carried interest for the GP")}</dt><dd>${esc(rp(carry))}</dd><p>${LL("20% dari keuntungan setelah biaya.", "20% of the profit after fees.")}</p></div>
        <div class="lp"><dt>${LL("Dibawa pulang investor (LP)", "What investors (LPs) take home")}</dt><dd>${esc(rp(lp))}</dd><p>${LL(`Sekitar ${multTxt(lp / L.eq0)} dari modalnya, lebih kecil dari ${multTxt(L.moic)} sebelum biaya.`, `About ${multTxt(lp / L.eq0)} their capital, less than the ${multTxt(L.moic)} before fees.`)}</p></div>
      </dl>` : ""}`;
  };
  form.addEventListener("input", ev => { const k = ev.target.dataset.lk; if (!k) return; v[k] = +ev.target.value; draw(); });
  form.addEventListener("click", ev => { const b = ev.target.closest("[data-lpre]"); if (!b) return; v = { ...PRE.find(p => p[0] === b.dataset.lpre)[2] }; draw(); });
  form.addEventListener("submit", ev => ev.preventDefault());
  draw();
})();
