// Ilustrasi yang bisa digeser: satu kartu pelajaran, satu atau dua penggeser, hasilnya langsung berubah.
// Tidak ada benar-salah. Tantangan kecil (goal) hanya mengajak mencoba; tombol Lanjut selalu bisa dipakai.
// Angkanya hitungan contoh, bukan ramalan. window.SIM = { html(key), mount(root), has(key), list }
(() => {
  const en = window.TL_LANG === "en", _ = (a, b) => en ? b : a;
  const nf = (n, d = 0) => n.toLocaleString(en ? "en-US" : "id-ID", { maximumFractionDigits: d });
  const rp = n => { const a = Math.abs(n), s = n < 0 ? "−" : "";
    return s + (a >= 1e9 ? `Rp${nf(a / 1e9, 1)} ${_("miliar", "billion")}` : a >= 1e6 ? `Rp${nf(a / 1e6, a < 1e7 ? 1 : 0)} ${_("juta", "million")}` : `Rp${nf(Math.round(a / 100) * 100)}`); };
  // contoh sehari-hari versi Inggris memakai dolar, dengan angka yang wajar di sana; cerita nyata Indonesia (kurs) tetap rupiah
  const usd = n => { const a = Math.abs(n), s = n < 0 ? "−$" : "$";
    return s + (a >= 1e6 ? `${nf(a / 1e6, 1)} million` : a < 100 && Math.abs(a - Math.round(a)) > .004 ? a.toFixed(2) : nf(Math.round(a))); };
  const duit = en ? usd : rp;
  const pc = (n, d = 1) => `${n < 0 ? "−" : ""}${nf(Math.abs(n), d)}%`, sg = n => (n > 0 ? "+" : "") + pc(n);
  const yrs = n => en ? `${n} ${n === 1 ? "year" : "years"}` : `${n} tahun`;
  // c: penggeser [label, min, max, langkah, awal, format]; f(...nilai) => { big, cap, bars: [[label, nilai, teks, nada]], max, hit }
  const X = {
    bunga: { c: [[_("Lama disimpan", "Time saved"), 0, 30, 1, 5, yrs]], goal: _("Geser sampai uangnya jadi dua kali lipat.", "Slide until the money doubles."),
      done: _("Sekitar 12 tahun. Cocok dengan Aturan 72: 72 : 6 = 12.", "About 12 years. It fits the Rule of 72: 72 ÷ 6 = 12."),
      f: y => { const P0 = _(1e7, 1000); const a = P0 * 1.06 ** y, b = P0 * (1 + .06 * y); return { big: duit(a), cap: _("dari Rp10 juta, bunga 6 persen ditanam lagi", "from $1,000 at 6 percent, reinvested"), max: P0 * 1.06 ** 30, hit: a >= P0 * 2,
        bars: [[_("Bunganya ditanam lagi", "Interest reinvested"), a, duit(a), "good"], [_("Bunganya diambil terus", "Interest taken out"), b, duit(b)]] }; } },
    inflasi: { c: [[_("Waktu berjalan", "Time passing"), 0, 30, 1, 5, yrs]], goal: _("Geser sampai Rp10.000 cuma cukup untuk 1 porsi.", "Slide until $10 buys only one bowl."),
      done: _("Uangnya masih Rp10.000. Yang mengecil adalah isinya.", "It's still $10. What shrank is what it buys."),
      f: y => { const W = _(1e4, 10), B = _(5000, 5); const p = B * 1.05 ** y, n = W / p; return { big: `${nf(n, 1)} ${_("porsi", nf(n, 1) === "1" ? "bowl" : "bowls")}`, cap: _("bakso untuk Rp10.000, kalau harga naik 5 persen setahun", "of soup for $10, with prices up 5 percent a year"), max: B * 1.05 ** 30, hit: n < 1.05,
        bars: [[_("Harga seporsi", "Price per bowl"), p, duit(p), "bad"], [_("Uang di dompet", "Money in your wallet"), W, duit(W)]] }; } },
    pasar: { c: [[_("Harga cabai sekilo", "Chili price per pound"), 10, 90, 5, 25, v => en ? usd(v / 10) : rp(v * 1000)]], goal: _("Cari harga yang membuat keduanya pas.", "Find the price where both sides match."),
      done: _("Di harga ini semua cabai laku dan tidak ada pembeli yang kehabisan.", "At this price every chili sells and no buyer misses out."),
      f: p => { const d = 100 - p, s = p; return { big: d === s ? _("Pas!", "A match!") : d > s ? _("Cabai kurang", "Not enough chili") : _("Cabai menumpuk", "Too much chili"), cap: d === s ? _("yang dicari sama dengan yang dijual", "wanted equals sold") : d > s ? _(`${d - s} kilo dicari tapi tidak ada`, `${d - s} pounds wanted but missing`) : _(`${s - d} kilo tidak laku`, `${s - d} pounds unsold`), max: 100, hit: d === s,
        bars: [[_("Mau dibeli", "Wanted"), d, `${d} ${_("kg", "lb")}`], [_("Mau dijual", "For sale"), s, `${s} ${_("kg", "lb")}`, "good"]] }; } },
    jungkit: { c: [[_("Bunga di pasar sekarang", "Market rate now"), 1, 10, .5, 3, v => pc(v)]], goal: _("Buat obligasi lamamu lebih berharga dari Rp1 juta.", "Make your old bond worth more than $1,000."),
      done: _("Bunga turun, obligasi lama yang berbunga 3 persen jadi rebutan.", "Rates fell, so your old 3 percent bond is in demand."),
      f: r => { const F = _(1e6, 1000); const k = r / 100, v = .03 * F * (1 - (1 + k) ** -10) / k + F * (1 + k) ** -10; return { big: duit(v), cap: _("harga obligasi lamamu (Rp1 juta, bunga 3 persen, sisa 10 tahun)", "price of your old bond ($1,000, 3 percent, 10 years left)"), max: F * 1.25, hit: v > F * 1.001,
        bars: [[_("Harga sekarang", "Price now"), v, duit(v), v < F * .999 ? "bad" : "good"], [_("Harga awal", "Starting price"), F, duit(F)]] }; } },
    ungkit: { c: [[_("Harga rumah berubah", "House price change"), -30, 30, 5, 10, sg]], goal: _("Cari penurunan yang menghabiskan uangmu.", "Find the drop that wipes out your money."),
      done: _("Rumahnya turun 20 persen, uangmu hilang 100 persen. Itulah kaca pembesar.", "The house fell 20 percent; your money fell 100 percent. That's the magnifier."),
      f: c => { const H = _(5e8, 5e5); const h = H * (1 + c / 100), e = h - H * .8; return { big: duit(e), cap: _(`sisa uangmu dari Rp100 juta (${sg(c * 5)})`, `left of your $100,000 (${sg(c * 5)})`), max: H * 1.3, hit: e <= 0,
        bars: [[_("Harga rumah", "House price"), h, duit(h)], [_("Utang ke bank", "Bank debt"), H * .8, duit(H * .8), "bad"], [_("Modalmu", "Your money"), Math.max(0, e), duit(e), "good"]] }; } },
    kurs: { c: [[_("Kurs satu dolar", "Price of one dollar"), 2400, 16000, 400, 2400, v => `Rp${nf(v)}`]], goal: _("Geser sampai utangnya melebihi pendapatan perusahaan.", "Slide until the debt exceeds the company's income."),
      done: _("Utangnya tetap 1 juta dolar. Hanya kursnya yang bergerak.", "The debt is still 1 million dollars. Only the rate moved."),
      f: k => { const d = k * 1e6; return { big: rp(d), cap: _("utang 1 juta dolar dalam rupiah", "a 1 million dollar debt in rupiah"), max: 1.6e10, hit: d > 5e9,
        bars: [[_("Utang", "Debt"), d, rp(d), "bad"], [_("Pendapatan (contoh)", "Income (example)"), 5e9, rp(5e9), "good"]] }; } },
    flat: { c: [[_("Bulan ke", "Month"), 1, 12, 1, 1, v => `${v}`]], goal: _("Geser ke bulan terakhir, lihat bedanya.", "Slide to the last month and compare."),
      done: _("Sisa utangnya tinggal sedikit, tapi bunga flat tetap dihitung dari utang penuh.", "Little debt is left, but flat interest is still charged on the full amount."),
      f: m => { const L = _(12e6, 1200); const left = (13 - m) * L / 12, e = left * .01; return { big: duit(left), cap: _("sisa utang sebelum cicilan bulan ini", "still owed before this month's payment"), max: L * .01, hit: m === 12,
        bars: [[_("Bunga flat", "Flat interest"), L * .01, duit(L * .01), "bad"], [_("Bunga efektif", "Effective interest"), e, duit(e), "good"]] }; } },
    antre: { c: [[_("Pembeli", "Buyers"), 1, 20, 1, 10, v => `${v}`], [_("Penjual", "Sellers"), 1, 20, 1, 10, v => `${v}`]], goal: _("Buat harganya turun di bawah Rp900.", "Push the price below $9."),
      done: _("Penjual lebih banyak dari pembeli, jadi mereka saling menurunkan harga.", "With more sellers than buyers, sellers undercut each other."),
      f: (b, s) => { const H = p => en ? `$${(p / 100).toFixed(2)}` : `Rp${nf(p)}`; const p = Math.round(1000 * (1 + (b - s) * .02) / 5) * 5; return { big: H(p), cap: _("harga saham, awalnya Rp1.000 (gambaran sederhana)", "share price, starting at $10 (simplified)"), max: 1000, hit: p < 900,
        bars: [[_("Harga", "Price"), Math.max(0, p - 500), H(p), p < 1000 ? "bad" : "good"]] }; } },
    indeks: { c: [[_("Saham raksasa (nilai Rp900 triliun)", "Giant stock (worth $90 billion)"), -10, 10, 1, 0, sg], [_("Saham kecil (nilai Rp100 triliun)", "Small stock (worth $10 billion)"), -10, 10, 1, 0, sg]], goal: _("Naikkan yang kecil penuh, lalu buat indeksnya tetap turun.", "Push the small one to the top, then still make the index fall."),
      done: _("Yang raksasa cukup turun sedikit untuk menghapus kenaikan yang kecil.", "A small dip in the giant wipes out the small one's rise."),
      f: (a, b) => { const i = .9 * a + .1 * b; return { big: sg(+i.toFixed(1)), cap: _("perubahan indeks yang hanya berisi dua saham ini", "change in an index holding just these two"), max: 9, hit: b === 10 && i < 0,
        bars: [[_("Sumbangan raksasa", "Giant's share"), Math.abs(.9 * a), sg(+(.9 * a).toFixed(1)), a < 0 ? "bad" : "good"], [_("Sumbangan yang kecil", "Small one's share"), Math.abs(.1 * b), sg(+(.1 * b).toFixed(1)), b < 0 ? "bad" : "good"]] }; } },
    biaya: { c: [[_("Biaya setahun", "Yearly fee"), 0, 3, .25, 0, v => pc(v, 2)]], goal: _("Cari biaya yang menghapus lebih dari 40 persen hasilnya.", "Find the fee that erases over 40 percent of the result."),
      done: _("Dua persen setahun terdengar kecil. Dikali 30 tahun, tidak lagi.", "Two percent a year sounds small. Over 30 years it isn't."),
      f: k => { const M = _(1e7, 1000); const a = M * 1.08 ** 30, v = M * (1.08 - k / 100) ** 30; return { big: duit(v), cap: _(`hasil akhirnya, ${pc((1 - v / a) * 100, 0)} hilang karena biaya`, `at the end, ${pc((1 - v / a) * 100, 0)} lost to fees`), max: a, hit: v / a < .6,
        bars: [[_("Yang kamu terima", "What you get"), v, duit(v), "good"], [_("Habis untuk biaya", "Lost to fees"), a - v, duit(a - v), "bad"]] }; } },
    pensiun: { c: [[_("Mulai umur", "Starting age"), 20, 50, 1, 40, v => `${v}`]], goal: _("Geser sampai hasilnya lebih dari Rp500 juta.", "Slide until it passes $50,000."),
      done: _("Mulai umur 25, yang paling banyak bekerja adalah waktunya.", "Start at 25 and time does most of the work."),
      f: a => { const S = _(5e5, 50); const n = (55 - a) * 12, i = .06 / 12, s = S * n, v = S * ((1 + i) ** n - 1) / i; return { big: duit(v), cap: _("di umur 55, menyetor Rp500 ribu sebulan", "at 55, paying in $50 a month"), max: S * ((1 + i) ** 420 - 1) / i, hit: v >= _(5e8, 5e4),
        bars: [[_("Yang kamu setor", "You paid in"), s, duit(s)], [_("Hasil bunganya", "Growth"), v - s, duit(v - s), "good"]] }; } },
    kpr: { c: [[_("Bunga setahun", "Yearly rate"), 3, 14, .5, 8, v => pc(v)], [_("Lama mencicil", "Term"), 5, 30, 5, 10, yrs]], goal: _("Buat total bunganya lebih besar dari harga pinjamannya.", "Make the total interest exceed the loan."),
      done: _("Kamu membayar rumahnya dua kali: sekali ke penjual, sekali ke bank.", "You pay for the home twice: once to the seller, once to the bank."),
      f: (r, y) => { const L = _(5e8, 2e5); const i = r / 1200, n = y * 12, m = L * i / (1 - (1 + i) ** -n), t = m * n - L; return { big: duit(m), cap: _("cicilan per bulan", "per month"), max: Math.max(L, t), hit: t > L,
        bars: [[_("Pinjamannya", "The loan"), L, duit(L)], [_("Total bunganya", "Total interest"), t, duit(t), "bad"]] }; } },
    elastis: { c: [[_("Harga naik", "Price rise"), 0, 50, 5, 10, v => pc(v)]], goal: _("Geser sampai kedai kopinya kehilangan separuh pembeli.", "Slide until the café loses half its customers."),
      done: _("Pembeli bensin baru berkurang sedikit. Kopi mudah diganti, bensin tidak.", "Fuel has barely lost any. Coffee is easy to replace; fuel isn't."),
      f: p => { const a = Math.round(100 - p * .2), b = Math.max(0, Math.round(100 - p * 1.8)); return { big: `${a} vs ${b}`, cap: _("pembeli yang tersisa dari 100: bensin dan kopi satu kedai (angka contoh)", "customers left out of 100: fuel and one café's coffee (example figures)"), max: 100, hit: b <= 50,
        bars: [[_("Bensin", "Fuel"), a, `${a}`, "good"], [_("Kopi satu kedai", "One café's coffee"), b, `${b}`, "bad"]] }; } },
    impas: { c: [[_("Harga segelas", "Price per cup"), ...(en ? [2, 10, .5, 6, usd] : [10, 30, 1, 18, v => rp(v * 1000)])], [_("Terjual sehari", "Cups a day"), 5, 60, 1, 12, v => `${v} ${_("gelas", "cups")}`]], goal: _("Geser sampai usahanya tidak rugi lagi.", "Slide until it stops losing money."),
      done: _("Itulah titik impas. Lewat dari sini, tiap gelas jadi untung.", "That's break-even. Beyond here, each cup is profit."),
      f: (p, c) => { const R = _(6e6, 3000); const g = en ? (p - 1) * c * 30 : (p - 8) * 1000 * c * 30, n = g - R; return { big: n < 0 ? `${_("Rugi", "Loss")} ${duit(-n)}` : n === 0 ? _("Impas", "Break-even") : `${_("Untung", "Profit")} ${duit(n)}`, cap: _("sebulan, buka 30 hari", "a month, open 30 days"), max: Math.max(R, g), hit: n >= 0,
        bars: [[_("Sumbangan penjualan", "Earned from sales"), g, duit(g), "good"], [_("Sewa dan gaji", "Rent and wages"), R, duit(R), "bad"]] }; } },
    unit: { c: [[_("Promo per pesanan", "Promo per order"), ...(en ? [0, 8, .5, 5, usd] : [0, 20, 1, 15, v => rp(v * 1000)])]], goal: _("Cari promo terbesar yang tidak membuat rugi.", "Find the biggest promo that doesn't lose money."),
      done: _("Rp8.000 adalah batasnya. Di atas itu, tiap pesanan menambah rugi.", "$3 is the limit. Above that, each order adds to the loss."),
      f: p => { const I = _(12e3, 5), O = _(4e3, 2) + p * _(1000, 1), n = I - O; return { big: n < 0 ? `${_("Rugi", "Loss")} ${duit(-n)}` : n === 0 ? _("Impas", "Break-even") : `${_("Untung", "Profit")} ${duit(n)}`, cap: _(`per pesanan. Kalau 1.000 pesanan: ${duit(n * 1000)}`, `per order. For 1,000 orders: ${duit(n * 1000)}`), max: I * 2, hit: n === 0,
        bars: [[_("Komisi dan biaya layanan", "Commission and fees"), I, duit(I), "good"], [_("Promo dan biaya lain", "Promo and other costs"), O, duit(O), "bad"]] }; } },
    menua: { c: [[_("Lansia dari 100 orang", "Elderly out of 100"), 5, 40, 1, 8, v => `${v}`]], goal: _("Geser sampai seperti Jepang: sekitar 29.", "Slide to Japan's level: about 29."),
      done: _("Kurang dari dua pekerja untuk tiap lansia. Di negara muda bisa sepuluh.", "Fewer than two workers per elderly person. In a young country it can be ten."),
      f: e => { const w = 80 - e; return { big: `${nf(w / e, 1)} ${_("pekerja", "workers")}`, cap: _("menanggung tiap lansia (anak-anak dianggap 20 orang)", "supporting each elderly person (assuming 20 children)"), max: 80, hit: e >= 28 && e <= 30,
        bars: [[_("Usia kerja", "Working age"), w, `${w}`, "good"], [_("Lansia", "Elderly"), e, `${e}`]] }; } }
  };
  const E = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const html = k => { const d = X[k]; if (!d) return "";
    const r = d.f(...d.c.map(c => c[4]));
    return `<div class="sim" data-sim="${k}"><p class="sim-g" data-sg aria-live="polite">${window.ic ? window.ic("target") : ""}<span>${E(d.goal)}</span></p>
      <p class="sim-big" data-sb aria-live="polite"></p><p class="sim-cap" data-sc></p>
      <div class="sim-bars" aria-hidden="true">${r.bars.map((b, i) => `<div class="sim-b" data-si="${i}"><span class="sim-l">${E(b[0])}</span><b class="sim-v"></b><span class="sim-t"><i></i></span></div>`).join("")}</div>
      ${d.c.map((c, i) => `<label class="sim-r"><span>${E(c[0])}<b data-so="${i}"></b></span><input type="range" min="${c[1]}" max="${c[2]}" step="${c[3]}" value="${c[4]}" data-sr="${i}"></label>`).join("")}</div>`; };
  const mount = root => { for (const el of root.querySelectorAll("[data-sim]")) { if (el._sim) continue; el._sim = true;
    const d = X[el.dataset.sim], ins = [...el.querySelectorAll("[data-sr]")]; let won = false, moved = false;
    const draw = () => { const v = ins.map(i => +i.value), r = d.f(...v);
      el.querySelector("[data-sb]").textContent = r.big; el.querySelector("[data-sc]").textContent = r.cap;
      r.bars.forEach((b, i) => { const x = el.querySelector(`[data-si="${i}"]`), t = x.querySelector("i"); x.className = `sim-b ${b[3] || ""}`; x.querySelector(".sim-v").textContent = b[2]; t.style.width = `${Math.max(0, Math.min(100, b[1] / r.max * 100))}%`; });
      ins.forEach((n, i) => { const c = d.c[i], t = c[5](v[i]); el.querySelector(`[data-so="${i}"]`).textContent = t; n.setAttribute("aria-valuetext", t); n.style.setProperty("--p", `${(v[i] - c[1]) / (c[2] - c[1]) * 100}%`); });
      if (moved && r.hit && !won) { won = true; const g = el.querySelector("[data-sg]"); g.classList.add("ok"); g.innerHTML = `${window.ic ? window.ic("circle-check") : ""}<span>${E(d.done)}</span>`; } };
    ins.forEach(n => n.addEventListener("input", () => { moved = true; draw(); })); draw(); } };
  window.SIM = { html, mount, has: k => !!X[k], list: Object.keys(X), defs: X };
})();
