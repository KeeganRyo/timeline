// Kalkulator PPh 21 setahun untuk karyawan tetap (perkiraan), mengikuti UU HPP:
// bruto setahun - biaya jabatan (5%, maks Rp6 juta) - iuran JHT/JP karyawan - PTKP = PKP (dibulatkan ke ribuan),
// lalu tarif berlapis 5/15/25/30/35%. Sejak 2024 potongan bulanan memakai tarif efektif rata-rata (TER),
// tapi totalnya disesuaikan di bulan terakhir sehingga sama dengan hitungan setahun ini.
(() => {
  const TL = window.TL, root = document.getElementById("pajak");
  if (!TL || !root) return;
  const { esc, IC } = TL;
  const $ = s => root.querySelector(s);
  const nf = (v, d = 0) => v.toLocaleString("id-ID", { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const rp = v => v >= 1e9 ? `Rp${nf(v / 1e9, 2)} miliar` : v >= 1e6 ? `Rp${nf(v / 1e6, 2)} juta` : "Rp" + nf(Math.round(v));
  const BR = [[60e6, .05], [250e6, .15], [500e6, .25], [5e9, .30], [Infinity, .35]];
  const label = (lo, hi) => hi === Infinity ? `di atas ${rp(lo)}` : `${lo ? rp(lo) : "Rp0"} sampai ${rp(hi)}`;

  const form = $("#tform"), out = $("#tout");
  const PRE = [5e6, 10e6, 25e6, 50e6];
  form.innerHTML = `
    <label class="cfield" for="tgaji"><span>Gaji bruto per bulan</span></label>
    <div class="cin"><b>Rp</b><input id="tgaji" type="text" inputmode="numeric" autocomplete="off" maxlength="14"></div>
    <div class="cpre">${PRE.map(v => `<button type="button" class="chip" data-tg="${v}">${nf(v / 1e6)} juta</button>`).join("")}</div>
    <label class="cfield" for="tbonus"><span>THR dan bonus setahun</span></label>
    <div class="cin"><b>Rp</b><input id="tbonus" type="text" inputmode="numeric" autocomplete="off" maxlength="14"></div>
    <div class="cfield cyr"><span>Status</span></div>
    <div class="cquick" role="group" aria-label="Status pernikahan"><button type="button" class="chip" data-ts="TK">Lajang</button><button type="button" class="chip" data-ts="K">Menikah</button></div>
    <div class="cfield cyr"><span>Tanggungan</span></div>
    <div class="cquick" role="group" aria-label="Jumlah tanggungan">${[0, 1, 2, 3].map(n => `<button type="button" class="chip" data-tn="${n}">${n}</button>`).join("")}</div>
    <label class="tchk"><input type="checkbox" id="tiur"> <span>Potong iuran JHT 2% dan JP 1% dari gaji</span></label>
    <p class="lnote">${IC("info")}<span>Perkiraan untuk karyawan tetap. Tanggungan maksimal 3 orang. Batas upah iuran JP diabaikan. Tunjangan dan natura lain belum dihitung. Aturan bisa berubah, jadi cek pajak.go.id untuk angka resminya.</span></p>`;
  const gIn = $("#tgaji"), bIn = $("#tbonus"), iur = $("#tiur");
  let st = { g: 10e6, b: 10e6, s: "TK", n: 0, i: true };
  try { const v = JSON.parse(localStorage.getItem("tl.pajak")); if (v && v.g >= 0 && v.b >= 0 && (v.s === "TK" || v.s === "K") && v.n >= 0 && v.n <= 3) st = { ...st, ...v, i: v.i !== false }; } catch {}
  gIn.value = nf(st.g); bIn.value = nf(st.b); iur.checked = st.i;
  const num = el => Math.min(Math.max(+String(el.value).replace(/\D/g, "") || 0, 0), 1e11);

  const draw = () => {
    const g = num(gIn), bonus = num(bIn);
    st = { ...st, g, b: bonus, i: iur.checked };
    form.querySelectorAll("[data-tg]").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.tg === g)));
    form.querySelectorAll("[data-ts]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.ts === st.s)));
    form.querySelectorAll("[data-tn]").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.tn === st.n)));
    try { localStorage.setItem("tl.pajak", JSON.stringify(st)); } catch {}
    if (!g && !bonus) { out.innerHTML = `<p class="cempty">Isi gajinya dulu.</p>`; return; }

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
        <p class="cbig">${tax ? `PPh 21 setahun sekitar <b>${esc(rp(tax))}</b>, rata-rata <b>${esc(rp(tax / 12))}</b> per bulan.` : "Tidak ada <b>PPh 21</b> yang terutang."}</p>
        <p class="csub">Itu <b>${nf(eff, 1)}%</b> dari penghasilan bruto ${esc(rp(bruto))}. Setelah pajak${st.i ? " dan iuran" : ""}, yang dibawa pulang rata-rata <b>${esc(rp(home))}</b> per bulan.</p>
      </div>
      <h4 class="ch4">How It's Calculated</h4>
      <ol class="tsteps">
        <li><span>Penghasilan bruto setahun</span><b>${esc(rp(bruto))}</b></li>
        <li><span>Biaya jabatan (5%, maks Rp6 juta)</span><b>− ${esc(rp(jab))}</b></li>
        ${st.i ? `<li><span>Iuran JHT dan JP</span><b>− ${esc(rp(iuran))}</b></li>` : ""}
        <li><span>PTKP (${st.s === "K" ? "menikah" : "lajang"}, ${st.n} tanggungan)</span><b>− ${esc(rp(ptkp))}</b></li>
        <li class="tsum"><span>Penghasilan kena pajak</span><b>${esc(rp(pkp))}</b></li>
      </ol>
      ${pkp ? `<h4 class="ch4">Tax by Bracket</h4>
      <ul class="cbars">${layers.filter(l => l.part > 0).map(l => `<li class="${l === layers[layers.length - 1] ? "win" : ""}">
        <span class="clab">${nf(l.r * 100)}% untuk ${esc(label(l.lo, l.hi))}</span>
        <span class="ctrack"><i style="width:${(l.part / pkp * 100).toFixed(2)}%"></i></span>
        <span class="cval"><b>${esc(rp(l.t))}</b><em>dari ${esc(rp(l.part))}</em></span>
      </li>`).join("")}</ul>` : `<div class="cexp"><p>${IC("lightbulb")}<span>Penghasilan setahunmu masih di bawah PTKP, jadi <b>tidak ada PPh 21</b> yang terutang.</span></p></div>`}
      ${pkp ? `<div class="cexp"><p>${IC("lightbulb")}<span><b>Pelajarannya:</b> tarif tertinggimu ${nf(layers[layers.length - 1].r * 100)}%, tapi tarif efektifnya hanya ${nf(eff, 1)}%. Tarif yang lebih tinggi hanya berlaku untuk lapisan di atas batasnya, jadi naik gaji tidak pernah membuat penghasilan bersihmu turun.</span></p></div>` : ""}`;
  };

  for (const el of [gIn, bIn]) el.addEventListener("input", () => { const d = el.value.replace(/\D/g, ""); el.value = d ? nf(+d) : ""; draw(); });
  iur.addEventListener("change", draw);
  form.addEventListener("click", ev => {
    const a = ev.target.closest("[data-tg]"); if (a) { gIn.value = nf(+a.dataset.tg); draw(); return; }
    const b = ev.target.closest("[data-ts]"); if (b) { st.s = b.dataset.ts; draw(); return; }
    const c = ev.target.closest("[data-tn]"); if (c) { st.n = +c.dataset.tn; draw(); }
  });
  form.addEventListener("submit", ev => ev.preventDefault());
  draw();
})();
