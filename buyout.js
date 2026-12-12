// Simulasi leveraged buyout: cara private equity memakai utang untuk melipatgandakan hasil (dan rugi).
// Model sengaja sederhana: harga beli 8 kali laba, setengah laba tiap tahun dipakai membayar bunga dan cicilan,
// tanpa pajak dan biaya transaksi. Tujuannya menunjukkan arah, bukan menilai perusahaan sungguhan.
(() => {
  const TL = window.TL, root = document.getElementById("buyout");
  if (!TL || !root) return;
  const { esc, IC } = TL;
  const $ = s => root.querySelector(s);
  const nf = (v, d = 0) => v.toLocaleString("id-ID", { maximumFractionDigits: d, minimumFractionDigits: d });
  const rp = v => "Rp" + nf(Math.round(v)) + " miliar";
  const E0 = 100, BUY = 8, CASH = 0.5;
  const F = [
    { k: "d", lab: "Porsi utang", min: 0, max: 85, step: 5, def: 60, fmt: v => v + "%", lo: "0%", hi: "85%" },
    { k: "r", lab: "Bunga utang", min: 3, max: 16, step: 1, def: 9, fmt: v => v + "%", lo: "3%", hi: "16%" },
    { k: "g", lab: "Laba tumbuh per tahun", min: -15, max: 15, step: 1, def: 6, fmt: v => (v > 0 ? "+" : "") + v + "%", lo: "−15%", hi: "+15%" },
    { k: "n", lab: "Lama dipegang", min: 3, max: 8, step: 1, def: 5, fmt: v => v + " th", lo: "3 tahun", hi: "8 tahun" },
    { k: "x", lab: "Dijual seharga", min: 5, max: 11, step: 0.5, def: 8, fmt: v => nf(v, v % 1 ? 1 : 0) + "×", lo: "5× laba", hi: "11× laba" }
  ];
  const PRE = [
    ["biasa", "Biasa", { d: 60, r: 9, g: 6, n: 5, x: 8 }],
    ["besar", "Utang besar", { d: 85, r: 13, g: 4, n: 5, x: 8 }],
    ["jatuh", "Laba anjlok", { d: 70, r: 10, g: -12, n: 4, x: 6.5 }],
    ["tanpa", "Tanpa utang", { d: 0, r: 9, g: 6, n: 5, x: 8 }]
  ];
  let v = Object.fromEntries(F.map(f => [f.k, f.def]));
  try { const s = JSON.parse(localStorage.getItem("tl.lbo")); if (s) for (const f of F) if (typeof s[f.k] === "number" && s[f.k] >= f.min && s[f.k] <= f.max) v[f.k] = s[f.k]; } catch {}

  const form = $("#lform"), out = $("#lout");
  form.innerHTML = `<div class="cquick" id="lpre" role="group" aria-label="Skenario cepat">${PRE.map(([k, lab]) => `<button type="button" class="chip" data-lpre="${k}" aria-pressed="false">${esc(lab)}</button>`).join("")}</div>` +
    F.map(f => `<div class="lfield"><div class="cfield"><label for="l${f.k}">${esc(f.lab)}</label><output id="l${f.k}v" for="l${f.k}"></output></div>
      <input type="range" id="l${f.k}" data-lk="${f.k}" min="${f.min}" max="${f.max}" step="${f.step}">
      <div class="cscale" aria-hidden="true"><span>${esc(f.lo)}</span><span>${esc(f.hi)}</span></div></div>`).join("") +
    `<p class="lnote">${IC("info")}<span>Perusahaan contoh: laba operasional Rp${E0} miliar setahun, dibeli seharga ${BUY} kali laba (Rp${E0 * BUY} miliar). Setengah laba tiap tahun dipakai membayar bunga dan cicilan utang. Pajak dan biaya transaksi diabaikan.</span></p>`;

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
      <span class="lbnum"><span><s class="k eq"></s>Modal ${esc(rp(eq))}</span>${debt > 0 ? `<span><s class="k debt"></s>Utang ${esc(rp(debt))}</span>` : ""}${cash > 0 ? `<span><s class="k cash"></s>Kas ${esc(rp(cash))}</span>` : ""}</span></li>`;

    // biaya 2 dan 20 (perkiraan): biaya kelola 2% modal per tahun, carry 20% dari untung bersih
    const fee = 0.02 * L.eq0 * v.n, gain = L.eq - L.eq0 - fee, carry = Math.max(gain, 0) * 0.2, lp = Math.max(L.eq - fee - carry, 0);
    const lesson = !lev ? "Tanpa utang, hasilnya hanya ikut pertumbuhan laba dan harga jual. Geser porsi utang untuk melihat efek leverage."
      : wiped ? "Utang memperbesar rugi. Nilai perusahaan jatuh di bawah utangnya, sehingga seluruh modal sendiri habis, sementara pemberi pinjaman masih didahulukan. Inilah nasib banyak LBO yang gagal."
      : L.moic > U.moic ? `Laba tumbuh lebih cepat dari beban bunga, jadi utang bekerja untuk pemilik modal: hasilnya ${multTxt(L.moic)}, dibanding ${multTxt(U.moic)} kalau dibeli tunai. Tapi coba geser pertumbuhan laba ke minus.`
      : "Bunga lebih berat daripada pertumbuhan laba, jadi utang justru menggerus hasil dibanding membeli tunai.";
    out.innerHTML = `
      <div class="chead">
        <p class="cbig">${wiped
          ? `Modal sendiri <b>${esc(rp(L.eq0))}</b> <b class="hl">habis</b> dalam ${v.n} tahun.`
          : `Modal sendiri <b>${esc(rp(L.eq0))}</b> jadi <b class="hl">${esc(rp(L.eq))}</b>: ${multTxt(L.moic)} dalam ${v.n} tahun.`}</p>
        <p class="csub">${wiped ? "Hasil per tahun: −100%." : `Setara sekitar <b>${pctTxt(L.irr)} per tahun</b>.`} Laba perusahaan bergerak dari Rp${E0} miliar ke Rp${nf(L.e)} miliar, lalu dijual ${nf(v.x, v.x % 1 ? 1 : 0)} kali laba: ${esc(rp(L.ev))}.</p>
      </div>
      <h4 class="ch4">Siapa memiliki perusahaan itu</h4>
      <ul class="lbars">
        ${bar("Saat dibeli", "tahun 0", L.eq0, L.debt0, 0)}
        ${bar("Saat dijual", `tahun ${v.n}`, L.eq, debtN, wiped ? 0 : cashN)}
      </ul>
      <h4 class="ch4">Dibanding membeli tunai</h4>
      <ul class="cbars lcmp" style="--need:${(1 / Math.max(L.moic, U.moic, 1) * 100).toFixed(2)}%">
        ${[["Dengan utang " + v.d + "%", L, "landmark"], ["Tanpa utang", U, "wallet"]].map(([t, R, ic]) => `<li class="${R.moic >= 1 ? "win" : "lose"}">
          <span class="clab">${IC(ic)}${esc(t)}</span>
          <span class="ctrack"><i style="width:${(R.moic / Math.max(L.moic, U.moic, 1) * 100).toFixed(2)}%"></i><s aria-hidden="true"></s></span>
          <span class="cval"><b>${multTxt(R.moic)}</b><em>${R.moic > 0 ? pctTxt(R.irr) + " per tahun" : "modal habis"}</em></span>
        </li>`).join("")}
      </ul>
      <p class="clegend"><s aria-hidden="true"></s>Garis putus-putus: 1×, modal kembali utuh.</p>
      <div class="cexp"><p>${IC("lightbulb")}<span><b>Pelajarannya:</b> ${esc(lesson)}</span></p></div>
      ${lev && !wiped && gain > 0 ? `<h4 class="ch4">Siapa dapat apa (skema 2 dan 20)</h4>
      <dl class="lfee">
        <div><dt>Biaya kelola untuk pengelola (GP)</dt><dd>${esc(rp(fee))}</dd><p>2% dari modal per tahun, selama ${v.n} tahun, untung atau rugi.</p></div>
        <div><dt>Carried interest untuk GP</dt><dd>${esc(rp(carry))}</dd><p>20% dari keuntungan setelah biaya.</p></div>
        <div class="lp"><dt>Dibawa pulang investor (LP)</dt><dd>${esc(rp(lp))}</dd><p>Sekitar ${multTxt(lp / L.eq0)} dari modalnya, lebih kecil dari ${multTxt(L.moic)} sebelum biaya.</p></div>
      </dl>` : ""}`;
  };
  form.addEventListener("input", ev => { const k = ev.target.dataset.lk; if (!k) return; v[k] = +ev.target.value; draw(); });
  form.addEventListener("click", ev => { const b = ev.target.closest("[data-lpre]"); if (!b) return; v = { ...PRE.find(p => p[0] === b.dataset.lpre)[2] }; draw(); });
  form.addEventListener("submit", ev => ev.preventDefault());
  draw();
})();
