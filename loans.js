// Kalkulator cicilan: pinjaman yang sama, angka bunga yang sama, dihitung flat vs efektif (anuitas).
// Flat: bunga per bulan = pokok awal x bunga, cicilan = pokok/n + bunga itu, sama setiap bulan.
// Efektif: cicilan tetap (anuitas) dihitung dari sisa pokok, seperti KPR dan kredit bank pada umumnya.
// Biaya admin, provisi, asuransi, dan denda tidak dihitung.
(() => {
  const TL = window.TL, root = document.getElementById("pinjam");
  if (!TL || !root) return;
  const { esc, IC } = TL;
  const $ = s => root.querySelector(s);
  const nf = (v, d = 0) => v.toLocaleString("id-ID", { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const rp = v => v >= 1e9 ? `Rp${nf(v / 1e9, 2)} miliar` : v >= 1e6 ? `Rp${nf(v / 1e6, 2)} juta` : "Rp" + nf(Math.round(v));
  const pc = v => nf(v, v < 10 ? 2 : 1) + "%";

  const annuity = (P, r, n) => r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n));
  // bunga efektif per bulan yang menghasilkan cicilan tetap sebesar pay
  const effRate = (P, pay, n) => {
    let lo = 0, hi = 1;
    for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (annuity(P, mid, n) > pay) hi = mid; else lo = mid; }
    return (lo + hi) / 2;
  };

  const form = $("#pform"), out = $("#pout");
  const PRE_A = [1000000, 5000000, 12000000, 50000000], PRE_N = [6, 12, 24, 36], PRE_R = [0.8, 1, 1.5, 3];
  form.innerHTML = `
    <label class="cfield" for="pamt"><span>Jumlah pinjaman</span></label>
    <div class="cin"><b>Rp</b><input id="pamt" type="text" inputmode="numeric" autocomplete="off" maxlength="14"></div>
    <div class="cpre">${PRE_A.map(v => `<button type="button" class="chip" data-pa="${v}">${nf(v / 1e6)} juta</button>`).join("")}</div>
    <div class="cfield cyr"><label for="pn">Tenor</label><output id="pnv" for="pn"></output></div>
    <input type="range" id="pn" min="3" max="60" step="1">
    <div class="cquick" role="group" aria-label="Tenor cepat">${PRE_N.map(n => `<button type="button" class="chip" data-pn="${n}">${n} bulan</button>`).join("")}</div>
    <div class="cfield cyr"><label for="pr">Bunga per bulan</label><output id="prv" for="pr"></output></div>
    <input type="range" id="pr" min="0.3" max="5" step="0.1">
    <div class="cquick" role="group" aria-label="Bunga cepat">${PRE_R.map(r => `<button type="button" class="chip" data-pr="${r}">${nf(r, 1)}%</button>`).join("")}</div>
    <p class="lnote">${IC("info")}<span>Bunga efektif di sini memakai cicilan tetap (anuitas), cara yang umum dipakai KPR dan kredit bank. Biaya admin, provisi, asuransi, dan denda belum dihitung. Untuk pinjaman daring, cek izin dan batas biayanya di situs resmi OJK.</span></p>`;
  const aIn = $("#pamt"), nIn = $("#pn"), rIn = $("#pr");
  let st = { a: 12000000, n: 12, r: 1 };
  try { const s = JSON.parse(localStorage.getItem("tl.pinjam")); if (s && s.a > 0 && s.n >= 3 && s.n <= 60 && s.r > 0 && s.r <= 5) st = s; } catch {}
  aIn.value = nf(st.a); nIn.value = st.n; rIn.value = st.r;

  const draw = () => {
    const P = Math.min(Math.max(+String(aIn.value).replace(/\D/g, "") || 0, 0), 1e11), n = +nIn.value, rm = +rIn.value, r = rm / 100;
    $("#pnv").textContent = `${n} bulan`; $("#prv").textContent = `${nf(rm, 1)}%`;
    form.querySelectorAll("[data-pa]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.pa === P)));
    form.querySelectorAll("[data-pn]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.pn === n)));
    form.querySelectorAll("[data-pr]").forEach(b => b.setAttribute("aria-pressed", String(Math.abs(+b.dataset.pr - rm) < 1e-9)));
    try { localStorage.setItem("tl.pinjam", JSON.stringify({ a: P, n, r: rm })); } catch {}
    if (!P) { out.innerHTML = `<p class="cempty">Isi jumlah pinjamannya dulu.</p>`; $("#ptable").innerHTML = ""; return; }

    const flatPay = P / n + P * r, flatTot = flatPay * n;
    const effPay = annuity(P, r, n), effTot = effPay * n;
    const eqm = effRate(P, flatPay, n), eqy = (Math.pow(1 + eqm, 12) - 1) * 100;
    const max = flatTot;
    const w = v => (v / max * 100).toFixed(2) + "%";
    const rows = [
      { k: "pokok", name: "Pokok pinjaman", ic: "wallet", v: P, em: "uang yang kamu terima", cls: "" },
      { k: "eff", name: `Bunga efektif ${nf(rm, 1)}%`, ic: "landmark", v: effTot, em: `cicilan ${rp(effPay)}/bulan, bunga ${rp(effTot - P)}`, cls: "win" },
      { k: "flat", name: `Bunga flat ${nf(rm, 1)}%`, ic: "triangle-alert", v: flatTot, em: `cicilan ${rp(flatPay)}/bulan, bunga ${rp(flatTot - P)}`, cls: "" }
    ];
    out.innerHTML = `
      <div class="chead">
        <p class="cbig">Pinjam <b>${esc(rp(P))}</b> selama ${n} bulan dengan bunga <b>${nf(rm, 1)}% per bulan</b>.</p>
        <p class="csub">Angka bunganya sama, tapi cara menghitungnya berbeda. Dengan bunga flat kamu membayar <b>${esc(rp(flatTot - effTot))}</b> lebih banyak.</p>
      </div>
      <h4 class="ch4">Total You Pay Back</h4>
      <ul class="cbars" style="--need:${w(P)}">
        ${rows.map(o => `<li class="${o.cls}">
          <span class="clab">${IC(o.ic)}${esc(o.name)}</span>
          <span class="ctrack"><i style="width:${w(o.v)}"></i><s aria-hidden="true"></s></span>
          <span class="cval"><b>${esc(rp(o.v))}</b><em>${esc(o.em)}</em></span>
        </li>`).join("")}
      </ul>
      <p class="clegend"><s aria-hidden="true"></s>Garis putus-putus: pokok pinjaman ${esc(rp(P))}. Semua yang di kanannya adalah bunga.</p>
      <div class="cexp"><p>${IC("lightbulb")}<span><b>Pelajarannya:</b> bunga flat ${nf(rm, 1)}% per bulan sebenarnya setara bunga efektif sekitar <b>${pc(eqm * 100)} per bulan</b>, atau <b>${pc(eqy)} per tahun</b>. Supaya cicilan ${esc(rp(flatPay))} tidak lebih dari 30% penghasilan, gajimu perlu sekitar <b>${esc(rp(flatPay / 0.3))}</b> sebulan.</span></p></div>`;

    // jadwal cicilan
    let sisa = P, sumF = 0, sumE = 0, tb = "";
    for (let m = 1; m <= n; m++) {
      const bE = sisa * r, pE = effPay - bE; sisa = Math.max(0, sisa - pE); sumF += P * r; sumE += bE;
      tb += `<tr><td>${m}</td><td>${esc(rp(P * r))}</td><td>${esc(rp(bE))}</td><td>${esc(rp(sisa))}</td></tr>`;
    }
    $("#ptable").innerHTML = `<thead><tr><th>Bulan</th><th>Bunga flat</th><th>Bunga efektif</th><th>Sisa utang (efektif)</th></tr></thead><tbody>${tb}</tbody><tfoot><tr><th>Total</th><th>${esc(rp(sumF))}</th><th>${esc(rp(sumE))}</th><th></th></tr></tfoot>`;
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
