// Ilustrasi bergerak untuk kartu pelajaran dan soal.
// Setiap adegan adalah SVG kecil (tanpa gambar atau video) yang digerakkan dengan Web Animations API.
// Aturan: keadaan diam = bingkai akhir yang bermakna (jadi tetap jelas tanpa animasi),
// diputar beberapa kali lalu berhenti, bisa dijeda/diulang, dan tidak bergerak bila pengguna memilih "kurangi gerakan".
(() => {
  const ICO = window.ICONS || {};
  const N = 3; // berapa kali satu adegan diulang sebelum berhenti
  const at = (o = {}) => `${o.id ? ` data-a="${o.id}"` : ""}${o.c ? ` class="${o.c}"` : ""}${o.st ? ` style="${o.st}"` : ""}`;
  // ikon Lucide sebagai "pemain": pembungkus luar untuk posisi, tengah untuk animasi, dalam untuk skala
  const I = (n, x, y, s = 24, o = {}) => `<g transform="translate(${x} ${y})"><g${at(o)}><g transform="scale(${s / 24})" class="si">${ICO[n] || ""}</g></g></g>`;
  const T = (x, y, str, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}"${at(o)}>${str}</text>`;
  const coin = (x, y, r = 8, o = {}) => `<g${at(o)}><circle cx="${x}" cy="${y}" r="${r}" class="coin"/><text x="${x}" y="${y + r * .38}" text-anchor="middle" class="ct" style="font-size:${r * 1.05}px">Rp</text></g>`;
  const bill = (x, y, o = {}) => `<g${at(o)}><rect x="${x}" y="${y}" width="34" height="18" rx="4" class="bill"/><circle cx="${x + 17}" cy="${y + 9}" r="4.5" class="billc"/></g>`;

  // ---- penyusun keyframe: K(prop, [[offset, nilai], ...]) — awal dan akhir diisi otomatis
  const EASE = "cubic-bezier(.45,0,.25,1)", BOUNCE = "cubic-bezier(.3,1.5,.5,1)";
  const K = (id, prop, stops, ease = EASE) => [id, prop, stops, ease];
  const pop = (id, a, b) => [K(id, "opacity", [[a, 0], [a + (b - a) * .4, 1]]), K(id, "transform", [[a, "scale(0)"], [b, "scale(1)"]], BOUNCE)];
  const fadeIn = (id, a, b) => [K(id, "opacity", [[a, 0], [b, 1]])];
  const fadeOut = (id, a, b, to = 0) => [K(id, "opacity", [[a, 1], [b, to]])];
  const draw = (id, a, b) => [K(id, "strokeDashoffset", [[a, 1], [b, 0]])];
  const swap = (ids, times) => ids.flatMap((id, n) => { // ganti teks/angka bergantian (silang-pudar)
    const s = [];
    if (n > 0) s.push([times[n - 1], 0], [times[n - 1] + .06, 1]);
    if (n < ids.length - 1) s.push([times[n], 1], [times[n] + .06, 0]);
    if (n === 0) s.unshift([0, 1]);
    return [K(id, "opacity", s)];
  });
  const DR = `pathLength="1" stroke-dasharray="1"`; // garis yang "digambar"
  const ground = y => `<path class="lm" d="M24 ${y}H296"/>`;

  // ======================= ADEGAN =======================
  const S = {};

  S.tarik = { d: 5, cap: "Pembeli bertambah, barang berkurang: harga terdorong naik.", svg: () => `
    ${ground(128)}<path class="fc" d="M150 128 160 108 170 128Z"/>
    <g data-a="beam" style="transform-box:view-box;transform-origin:160px 108px;transform:rotate(-7deg)">
      <path class="ln" d="M48 108H272M52 108v-5M268 108v-5"/>
      ${I("user", 54, 80, 24)}${I("user", 78, 80, 24)}${I("user", 102, 80, 24, { id: "b3" })}${I("user", 126, 80, 24, { id: "b4" })}
      ${I("package", 184, 80, 24, { c: "ca" })}${I("package", 210, 80, 24, { id: "g2", c: "ca", st: "opacity:0" })}${I("package", 236, 80, 24, { id: "g3", c: "ca", st: "opacity:0" })}
    </g>
    ${T(100, 146, "Pembeli")}${T(222, 146, "Barang")}
    <g data-a="tag"><rect x="122" y="10" width="76" height="30" rx="10" class="tagb"/>${T(160, 30, "Rp 20rb", { id: "p0", c: "tb", st: "opacity:0" })}${T(160, 30, "Rp 60rb", { id: "p1", c: "tb" })}</g>
    ${T(114, 30, "Harga", { a: "end" })}${I("trending-up", 204, 13, 22, { id: "up", c: "cu" })}`,
    a: [K("beam", "transform", [[.18, "rotate(0deg)"], [.58, "rotate(-7deg)"]]), ...pop("b3", .14, .26), ...pop("b4", .26, .38),
      ...fadeOut("g3", .3, .4), ...fadeOut("g2", .42, .52), K("tag", "transform", [[.2, "translateY(18px)"], [.62, "translateY(0px)"]]),
      ...swap(["p0", "p1"], [.56]), ...pop("up", .62, .72)] };

  S.patok = { d: 5, cap: "Harga ditahan di bawah pasar: pembeli menyerbu, rak kosong, antrean memanjang.", svg: () => `
    <rect x="18" y="34" width="92" height="34" rx="10" class="tagb"/>${T(64, 56, "Rp 14rb", { c: "tb" })}${I("lock", 98, 20, 22, { id: "lk", c: "cd" })}
    ${T(64, 90, "Harga dipatok")}
    <rect x="128" y="22" width="78" height="100" rx="8" class="fc"/><path class="lm" d="M128 72H206"/>
    ${I("droplets", 136, 42, 24, { id: "d1", c: "ca", st: "opacity:0" })}${I("droplets", 170, 42, 24, { id: "d2", c: "ca", st: "opacity:0" })}${I("droplets", 136, 92, 24, { id: "d3", c: "ca", st: "opacity:0" })}${I("droplets", 170, 92, 24, { id: "d4", c: "ca", st: "opacity:0" })}
    ${T(167, 76, "HABIS", { id: "hb", c: "tb td" })}${T(167, 146, "Rak toko")}
    ${I("user", 220, 70, 24, { id: "q1" })}${I("user", 244, 70, 24, { id: "q2" })}${I("user", 268, 70, 24, { id: "q3" })}${I("user", 292, 70, 24, { id: "q4" })}
    ${T(258, 146, "Antrean")}${ground(128)}`,
    a: [...pop("lk", .04, .14), ...fadeOut("d4", .26, .34), ...fadeOut("d3", .36, .44), ...fadeOut("d2", .46, .54), ...fadeOut("d1", .56, .64), ...pop("hb", .66, .76),
      ...pop("q1", .24, .32), ...pop("q2", .36, .44), ...pop("q3", .48, .56), ...pop("q4", .6, .68)] };

  S.cetak = { d: 5, cap: "Uang dicetak berlipat, berasnya tetap satu karung: harganya ikut berlipat.", svg: () => `
    ${I("printer", 14, 26, 44)}
    ${bill(70, 104)}${bill(70, 92, { id: "m1" })}${bill(70, 80, { id: "m2" })}${bill(70, 68, { id: "m3" })}
    ${T(87, 146, "Uang beredar")}
    ${I("wheat", 150, 70, 40, { c: "ca" })}${T(170, 146, "Beras tetap")}
    <rect x="226" y="62" width="82" height="32" rx="10" class="tagb"/>
    ${T(267, 83, "Rp 10rb", { id: "r0", c: "tb", st: "opacity:0" })}${T(267, 83, "Rp 20rb", { id: "r1", c: "tb", st: "opacity:0" })}${T(267, 83, "Rp 40rb", { id: "r2", c: "tb" })}
    ${T(267, 146, "Harga beras")}${I("trending-up", 290, 34, 22, { id: "up", c: "cu" })}${ground(128)}`,
    a: [...["m1", "m2", "m3"].flatMap((id, n) => [K(id, "transform", [[.06 + n * .17, "translate(-46px,-44px)"], [.2 + n * .17, "translate(0px,0px)"]]), ...fadeIn(id, .06 + n * .17, .1 + n * .17)]),
      ...swap(["r0", "r1", "r2"], [.3, .62]), ...pop("up", .68, .78)] };

  S.percaya = { d: 6, cap: "Selembar kertas berpindah tangan karena semua yakin orang berikutnya mau menerimanya.", svg: () => `
    ${I("user", 18, 66, 32)}${I("user", 144, 66, 32)}${I("user", 270, 66, 32)}
    ${bill(253, 30, { id: "bl" })}
    ${I("circle-check", 166, 56, 18, { id: "k2", c: "cu" })}${I("circle-check", 292, 56, 18, { id: "k3", c: "cu" })}
    <path class="lm dash" d="M52 40C90 18 120 18 140 34M178 40C216 18 246 18 266 34"/>
    ${T(34, 122, "Kamu")}${T(160, 122, "Penjual")}${T(286, 122, "Orang berikutnya")}${ground(108)}`,
    a: [K("bl", "transform", [[.12, "translate(-252px,0px)"], [.24, "translate(-189px,-16px)"], [.36, "translate(-126px,0px)"], [.52, "translate(-126px,0px)"], [.64, "translate(-63px,-16px)"], [.76, "translate(0px,0px)"]]),
      ...pop("k2", .36, .44), ...pop("k3", .76, .84)] };

  S.barter = { d: 6, cap: "Barter harus menunggu dua orang saling butuh. Uang menjadi penengah yang diterima semua.", svg: () => `
    ${I("user", 16, 56, 34)}${I("wheat", 56, 62, 24, { c: "ca" })}${I("user", 270, 56, 34)}${I("hammer", 240, 62, 24, { c: "ca" })}
    <path class="lm dash" d="M86 74H140M180 74H234"/>
    ${I("circle-x", 146, 60, 28, { id: "no", c: "cd", st: "opacity:0" })}${I("coins", 144, 58, 32, { id: "cn", c: "ca" })}
    ${T(48, 124, "Punya beras")}${T(272, 124, "Punya jasa tukang")}${T(160, 32, "Uang: diterima semua", { id: "lb", c: "tb" })}${ground(106)}`,
    a: [K("no", "opacity", [[.12, 0], [.18, 1], [.42, 1], [.48, 0]]), K("no", "transform", [[.12, "scale(0)"], [.2, "scale(1)"]], BOUNCE), ...pop("cn", .52, .62), ...pop("lb", .62, .72)] };

  S.inflasi = { d: 6, cap: "Uangnya sama, tahun berganti: barang yang bisa dibeli makin sedikit.", svg: () => `
    ${bill(26, 52)}${T(43, 96, "Rp 100rb", { c: "tb" })}${T(43, 112, "uang yang sama")}
    ${I("arrow-right", 82, 52, 22)}
    <path class="fc" d="M118 62H302L290 120H130Z"/>
    ${[0, 1, 2, 3, 4, 5].map(n => I("package", 124 + n * 29, 32, 26, { id: "i" + n, c: "ca", st: n > 2 ? "opacity:0" : "" })).join("")}
    ${T(210, 146, "2015", { id: "y0", c: "tb", st: "opacity:0" })}${T(210, 146, "2020", { id: "y1", c: "tb", st: "opacity:0" })}${T(210, 146, "2025", { id: "y2", c: "tb" })}`,
    a: [...swap(["y0", "y1", "y2"], [.3, .6]), ...fadeOut("i5", .3, .38), ...fadeOut("i4", .46, .54), ...fadeOut("i3", .6, .68)] };

  const BH = [12, 16, 21, 28, 37, 49, 65, 86];
  S.bunga = { d: 6, cap: "Bunga ditambahkan ke pokok, lalu ikut berbunga: makin lama makin cepat tumbuh.", svg: () => `
    ${ground(126)}
    ${BH.map((h, n) => `<g data-a="b${n}" style="transform-origin:bottom"><rect x="${34 + n * 33}" y="${126 - h}" width="22" height="${h}" rx="4" class="fa"/><rect x="${34 + n * 33}" y="114" width="22" height="12" class="fm"/></g>`).join("")}
    ${I("sprout", 263, 14, 22, { id: "sp", c: "cu" })}
    ${T(45, 144, "Awal")}${T(276, 144, "Puluhan tahun")}
    <rect x="34" y="8" width="10" height="10" rx="2" class="fm"/>${T(50, 17, "pokok", { a: "start" })}<rect x="96" y="8" width="10" height="10" rx="2" class="fa"/>${T(112, 17, "bunga", { a: "start" })}`,
    a: [...BH.flatMap((h, n) => [K("b" + n, "transform", [[.04 + n * .075, "scaleY(0)"], [.12 + n * .075, "scaleY(1)"]])]), ...pop("sp", .7, .8)] };

  S.r72 = { d: 6, cap: "Aturan 72: 72 dibagi persen bunga per tahun = kira-kira berapa tahun sampai uang jadi dua kali lipat.", svg: () => `
    ${T(58, 50, "72", { c: "big", id: "e1" })}${T(98, 50, ":", { c: "big", id: "e2" })}${T(140, 50, "6", { c: "big", id: "e3" })}${T(178, 50, "=", { c: "big", id: "e4" })}${T(236, 50, "12", { c: "big", id: "e5" })}
    ${T(58, 68, "angka tetap")}${T(140, 68, "% bunga")}${T(236, 68, "tahun", { id: "e6" })}
    <path class="lm" d="M44 118H276"/>
    <g data-a="dt"><circle cx="44" cy="118" r="4" class="fa"/></g>
    ${coin(44, 103, 11)}${T(44, 142, "Rp10 jt")}
    ${coin(276, 103, 11, { id: "c1" })}${coin(276, 80, 11, { id: "c2" })}${T(276, 142, "Rp20 jt", { id: "l2", c: "tb tu" })}${T(160, 142, "12 tahun kemudian", { id: "ly" })}`,
    a: [...pop("e1", .02, .1), ...fadeIn("e2", .1, .15), ...pop("e3", .14, .22), ...fadeIn("e4", .22, .27), ...pop("e5", .27, .36), ...fadeIn("e6", .3, .36),
      K("dt", "transform", [[.4, "translateX(0px)"], [.7, "translateX(232px)"]]), ...fadeIn("ly", .45, .6),
      ...pop("c1", .7, .78), ...pop("c2", .76, .84), ...pop("l2", .8, .9)] };

  S.risiko = { d: 5, cap: "Imbal hasil lebih tinggi hampir selalu datang bersama naik-turun yang lebih liar.", svg: () => `
    <path class="lm" d="M28 18V126H240"/>
    <path data-a="la" class="ln lmuted" ${DR} d="M28 100C100 96 170 90 236 84"/>
    <path data-a="lb" class="ln lacc" ${DR} d="M28 104 50 88 70 106 94 74 116 96 140 58 160 84 184 44 204 70 236 30"/>
    <g data-a="ta">${T(246, 84, "Deposito", { a: "start", c: "tb" })}${T(246, 98, "stabil, kecil", { a: "start" })}</g>
    <g data-a="tb">${T(246, 30, "Saham", { a: "start", c: "tb" })}${T(246, 44, "naik-turun", { a: "start" })}</g>
    ${T(134, 144, "Waktu")}`,
    a: [...draw("la", .06, .62), ...draw("lb", .06, .62), ...fadeIn("ta", .62, .7), ...fadeIn("tb", .62, .7)] };

  S.rem = { d: 5, cap: "Suku bunga naik: kredit lebih mahal, belanja melambat, harga lebih tenang.", svg: () => `
    <path class="lm thick" d="M26 104A52 52 0 0 1 130 104"/><path class="lbad thick" d="M108 64A52 52 0 0 1 130 104"/>
    <g data-a="nd" style="transform-box:view-box;transform-origin:78px 104px;transform:rotate(55deg)"><path class="ln" d="M78 104V60"/></g><circle cx="78" cy="104" r="6" class="dot"/>
    ${T(78, 138, "Suku bunga", { c: "tb" })}${T(26, 120, "rendah", { a: "start" })}${T(130, 120, "tinggi", { a: "end" })}
    ${["Kredit", "Belanja", "Inflasi"].map((l, n) => `<g data-a="s${n}" style="transform-origin:bottom;transform:scaleY(.45)"><rect x="${170 + n * 46}" y="34" width="28" height="74" rx="5" class="fa"/></g>${T(184 + n * 46, 128, l)}`).join("")}
    ${I("trending-down", 214, 6, 22, { id: "dn", c: "cd" })}${ground(108)}`,
    a: [K("nd", "transform", [[.12, "rotate(-55deg)"], [.4, "rotate(55deg)"]]), ...[0, 1, 2].flatMap(n => [K("s" + n, "transform", [[.36 + n * .06, "scaleY(1)"], [.66 + n * .06, "scaleY(.45)"]])]), ...pop("dn", .74, .84)] };

  S.kaca = { d: 6, cap: "Uang muka 20%, sisanya utang. Harga rumah naik 10%: modalmu naik 50%. Turun 20%: modalmu habis.", svg: () => `
    <rect x="58" y="48" width="56" height="78" class="fm"/><rect x="58" y="30" width="56" height="18" class="fa"/>
    <g data-a="gn" style="transform-origin:bottom"><rect x="58" y="21" width="56" height="9" class="fu"/></g>
    ${T(86, 14, "Harga +10%", { c: "tb" })}${T(86, 144, "Modal +50%", { id: "l1", c: "tu tb" })}
    <rect x="206" y="48" width="56" height="78" class="fm"/>
    <g data-a="ls" style="transform-origin:bottom;transform:scaleY(0)"><rect x="206" y="30" width="56" height="18" class="fa"/></g>
    <rect x="206" y="30" width="56" height="18" class="ghost"/>
    ${T(234, 14, "Harga −20%", { c: "tb" })}${T(234, 144, "Modal habis", { id: "l2", c: "td tb" })}
    <rect x="138" y="62" width="10" height="10" rx="2" class="fa"/>${T(154, 71, "modalmu", { a: "start" })}
    <rect x="138" y="84" width="10" height="10" rx="2" class="fm"/>${T(154, 93, "utang KPR", { a: "start" })}`,
    a: [K("gn", "transform", [[.2, "scaleY(0)"], [.46, "scaleY(1)"]]), K("ls", "transform", [[.2, "scaleY(1)"], [.46, "scaleY(0)"]]), ...pop("l1", .52, .62), ...pop("l2", .58, .68)] };

  const BC = [[152, 96], [242, 34], [242, 50], [242, 98]]; // posisi akhir koin: brankas, KPR, KPR, usaha
  S.bank = { d: 6, cap: "Tabunganmu sebagian besar dipinjamkan lagi. Hanya sebagian kecil yang benar-benar diam di brankas.", svg: () => `
    ${I("user", 18, 50, 34)}${T(35, 108, "Tabunganmu")}
    ${I("landmark", 136, 28, 48)}${T(160, 20, "Bank", { c: "tb" })}${T(160, 124, "di brankas")}
    ${I("house", 262, 26, 28)}${T(276, 70, "KPR")}${I("store", 262, 82, 28)}${T(276, 126, "Usaha")}
    ${BC.map(([x, y], n) => coin(x, y, 7, { id: "c" + n })).join("")}`,
    a: BC.map(([x, y], n) => K("c" + n, "transform", [[.04 + n * .06, `translate(${60 - x}px,${70 - y}px)`], [.2 + n * .06, `translate(${160 - x}px,${76 - y}px)`], [.48 + n * .05, `translate(${160 - x}px,${76 - y}px)`], [.66 + n * .05, "translate(0px,0px)"]])) };

  S.rush = { d: 5, cap: "Semua menarik uang bersamaan: brankas cepat kosong, walau banknya sehat.", svg: () => `
    ${I("landmark", 228, 30, 56)}${T(256, 112, "Bank", { c: "tb" })}
    <rect x="294" y="32" width="16" height="64" rx="5" class="fc"/>
    <g data-a="vf" style="transform-origin:bottom;transform:scaleY(.08)"><rect x="297" y="35" width="10" height="58" rx="3" class="fa"/></g>
    ${T(302, 112, "Isi")}
    ${[0, 1, 2, 3, 4, 5].map(n => I("user", 14 + n * 32, 62, 26, { id: "u" + n })).join("")}
    ${T(100, 112, "Semua datang bersamaan")}${I("triangle-alert", 246, 4, 22, { id: "al", c: "cd" })}${ground(90)}`,
    a: [...[0, 1, 2, 3, 4, 5].flatMap(n => [K("u" + n, "transform", [[.04 + (5 - n) * .07, "translateX(-220px)"], [.2 + (5 - n) * .07, "translateX(0px)"]]), ...fadeIn("u" + n, .04 + (5 - n) * .07, .12 + (5 - n) * .07)]),
      K("vf", "transform", [[.24, "scaleY(1)"], [.76, "scaleY(.08)"]]), ...pop("al", .78, .88)] };

  S.siklus = { d: 6, cap: "Optimisme, utang menumpuk, lalu krisis. Wujudnya berganti, iramanya berulang.", svg: () => `
    <path class="lm" d="M20 74H300"/>
    <path data-a="wv" class="ln lacc thick" ${DR} d="M20 90C45 90 55 34 85 34S125 112 150 112 195 34 220 34 260 112 285 112 300 100 300 100"/>
    ${T(85, 22, "Boom", { id: "t1", c: "tu tb" })}${T(150, 134, "Krisis", { id: "t2", c: "td tb" })}${T(220, 22, "Boom", { id: "t3", c: "tu tb" })}${T(285, 134, "Krisis", { id: "t4", c: "td tb" })}`,
    a: [...draw("wv", .04, .86), ...pop("t1", .2, .28), ...pop("t2", .4, .48), ...pop("t3", .6, .68), ...pop("t4", .8, .88)] };

  S.apbn = { d: 6, cap: "Pajak dan hasil bumi masuk ke kas negara, lalu keluar jadi sekolah, rumah sakit, jalan, dan subsidi.", svg: () => `
    <path class="lm dash" d="M52 38 128 64M52 104 128 80M192 72 262 24M192 72H262M192 72 262 120"/>
    ${I("receipt", 22, 24, 28)}${T(36, 70, "Pajak")}${I("pickaxe", 22, 86, 28)}${T(36, 132, "Hasil bumi")}
    <rect x="124" y="48" width="72" height="48" rx="14" class="fa"/>${T(160, 77, "APBN", { c: "tb dark" })}
    ${I("school", 266, 8, 26)}${I("hospital", 266, 58, 26)}${I("route", 266, 106, 26)}
    ${T(279, 46, "Sekolah")}${T(279, 96, "Kesehatan")}${T(279, 146, "Jalan")}
    ${coin(52, 38, 7, { id: "i1", st: "opacity:0" })}${coin(52, 104, 7, { id: "i2", st: "opacity:0" })}
    ${coin(250, 28, 7, { id: "o1" })}${coin(250, 72, 7, { id: "o2" })}${coin(250, 116, 7, { id: "o3" })}`,
    a: [K("i1", "transform", [[.06, "translate(0px,0px)"], [.3, "translate(76px,26px)"]]), K("i1", "opacity", [[.04, 0], [.08, 1], [.28, 1], [.32, 0]]),
      K("i2", "transform", [[.14, "translate(0px,0px)"], [.38, "translate(76px,-24px)"]]), K("i2", "opacity", [[.12, 0], [.16, 1], [.36, 1], [.4, 0]]),
      ...[[1, 28], [2, 72], [3, 116]].flatMap(([n, y]) => [K("o" + n, "transform", [[.42 + n * .06, `translate(${192 - 250}px,${72 - y}px)`], [.62 + n * .06, "translate(0px,0px)"]]), ...fadeIn("o" + n, .42 + n * .06, .46 + n * .06)])] };

  S.kurs = { d: 5, cap: "Saat dolar banyak dicari, butuh lebih banyak rupiah untuk membeli 1 dolar. Itu artinya rupiah melemah.", svg: () => `
    <path class="fc" d="M150 128 160 108 170 128Z"/>${ground(128)}
    <g data-a="bm" style="transform-box:view-box;transform-origin:160px 108px">
      <path class="ln" d="M52 108H268"/>
      ${I("circle-dollar-sign", 70, 70, 36, { c: "ca" })}
      ${bill(200, 90)}${bill(200, 78)}${bill(200, 66)}${bill(200, 54, { id: "x1" })}${bill(200, 42, { id: "x2" })}
    </g>
    ${T(88, 146, "1 dolar")}${T(217, 146, "Rupiah")}
    ${T(160, 22, "1 dolar = Rp 15.000", { id: "k0", c: "tb", st: "opacity:0" })}${T(160, 22, "1 dolar = Rp 16.000", { id: "k1", c: "tb" })}`,
    a: [K("bm", "transform", [[.14, "rotate(-8deg)"], [.62, "rotate(0deg)"]]), ...pop("x1", .3, .4), ...pop("x2", .44, .54), ...swap(["k0", "k1"], [.6])] };

  S.modal = { d: 6, cap: "Bunga di Amerika naik, uang investor pindah ke sana. Rupiah ditinggal dan melemah.", svg: () => `
    <rect x="14" y="40" width="100" height="64" rx="14" class="fc"/>${T(64, 30, "Indonesia", { c: "tb" })}
    <rect x="206" y="40" width="100" height="64" rx="14" class="fc"/>${T(256, 30, "Amerika", { c: "tb" })}
    ${T(256, 96, "bunga 2%", { id: "a0", st: "opacity:0" })}${T(256, 96, "bunga 5%", { id: "a1", c: "tu" })}${I("trending-up", 282, 4, 20, { id: "au", c: "cu" })}
    ${[0, 1, 2].map(n => coin(232 + n * 24, 68, 9, { id: "m" + n })).join("")}
    <path class="lm dash" d="M120 72H200"/>
    ${T(64, 128, "Rupiah melemah", { id: "rw", c: "td tb" })}`,
    a: [...swap(["a0", "a1"], [.16]), ...pop("au", .18, .26), ...[0, 1, 2].flatMap(n => [K("m" + n, "transform", [[.28 + n * .08, "translate(-192px,0px)"], [.38 + n * .08, "translate(-96px,-18px)"], [.48 + n * .08, "translate(0px,0px)"]])]), ...pop("rw", .7, .8)] };

  S.dagang = { d: 6, cap: "Dagang membuat barang lebih murah dan beragam. Tarif seperti gerbang: barang tetap masuk, tapi harganya lebih mahal.", svg: () => `
    <path class="lwater" d="M14 106q12-6 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0"/>
    ${I("store", 12, 62, 32)}${T(10, 132, "Negara asal", { a: "start" })}${I("store", 274, 62, 32)}${T(310, 132, "Negaramu", { a: "end" })}
    <g data-a="sh">${I("ship", 186, 66, 36, { c: "ca" })}</g>
    <g data-a="gt"><rect x="240" y="48" width="9" height="60" rx="3" class="fd"/></g>${T(245, 40, "Tarif", { id: "tl", c: "td tb" })}
    <g data-a="pt"><rect x="166" y="20" width="76" height="26" rx="8" class="tagb"/>${T(204, 38, "lebih mahal", { c: "td tb" })}</g>`,
    a: [K("sh", "transform", [[.06, "translateX(-140px)"], [.48, "translateX(0px)"]]), K("gt", "transform", [[.3, "translateY(-70px)"], [.42, "translateY(0px)"]], BOUNCE), ...fadeIn("gt", .3, .34), ...pop("tl", .4, .48), ...pop("pt", .56, .66)] };

  S.produktif = { d: 5, cap: "Jam kerjanya sama, alatnya berbeda: hasilnya berlipat. Itulah produktivitas.", svg: () => `
    ${T(160, 18, "Satu jam kerja", { c: "tb" })}
    ${I("user", 18, 38, 30)}${T(33, 82, "Cangkul")}
    <rect x="72" y="44" width="230" height="18" rx="9" class="fm"/><g data-a="f1" style="transform-origin:left;transform:scaleX(.18)"><rect x="72" y="44" width="230" height="18" rx="9" class="fa"/></g>
    ${I("tractor", 14, 96, 34)}${T(33, 144, "Traktor")}
    <rect x="72" y="104" width="230" height="18" rx="9" class="fm"/><g data-a="f2" style="transform-origin:left"><rect x="72" y="104" width="230" height="18" rx="9" class="fa"/></g>
    ${T(302, 82, "sepetak kecil", { a: "end" })}${T(302, 144, "sawah luas", { a: "end", c: "tb", id: "l2" })}`,
    a: [K("f1", "transform", [[.08, "scaleX(0)"], [.78, "scaleX(.18)"]], "linear"), K("f2", "transform", [[.08, "scaleX(0)"], [.78, "scaleX(1)"]], "linear"), ...pop("l2", .8, .88)] };

  const MS = [["factory", "Mesin uap"], ["zap", "Listrik"], ["cpu", "Komputer"], ["bot", "AI"]];
  S.mesin = { d: 6, cap: "Tiap gelombang mesin menghapus sebagian pekerjaan lama dan memunculkan pekerjaan baru.", svg: () => `
    <path class="lm thick" d="M40 112H280"/><path data-a="pg" class="lacc thick" ${DR} d="M40 112H280"/>
    ${MS.map(([ic, l], n) => `${I(ic, 22 + n * 80, 30, 36, { id: "w" + n })}${T(40 + n * 80, 90, l, { c: "tb" })}<circle cx="${40 + n * 80}" cy="112" r="5" class="dot"/>`).join("")}
    ${T(40, 140, "1800-an")}${T(280, 140, "sekarang")}`,
    a: [...draw("pg", .04, .84), ...MS.flatMap((_, n) => [K("w" + n, "opacity", [[.06 + n * .24, .2], [.12 + n * .24, 1]]), K("w" + n, "transform", [[.06 + n * .24, "scale(.7)"], [.14 + n * .24, "scale(1)"]], BOUNCE)])] };

  const PI = ["shopping-cart", "coins", "percent", "landmark", "building-2", "ship", "factory"];
  const PP = PI.map((_, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / 7; return [160 + 118 * Math.cos(a), 75 + 56 * Math.sin(a)]; });
  S.peta = { d: 6, cap: "Tujuh ide yang saling terhubung, dengan satu pertanyaan di tengah: siapa yang kena?", svg: () => `
    <path data-a="rg" class="lm thick" ${DR} d="M${PP.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L")}Z"/>
    ${PP.map(([x, y], k) => `<path class="lm dash" d="M160 75L${x.toFixed(1)} ${y.toFixed(1)}"/>`).join("")}
    ${PP.map(([x, y], k) => `<g data-a="n${k}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" class="fc"/>${I(PI[k], x - 10, y - 10, 20, { c: "ca" })}</g>`).join("")}
    <g data-a="ct"><circle cx="160" cy="75" r="20" class="fa"/>${I("circle-help", 148, 63, 24, { c: "dark" })}</g>`,
    a: [...PI.flatMap((_, k) => pop("n" + k, .04 + k * .06, .12 + k * .06)), ...draw("rg", .44, .74), ...pop("ct", .76, .86)] };

  const RP = [[108, "Langsung"], [176, ""], [236, ""], [290, "Belakangan"]];
  S.riak = { d: 5, cap: "Satu keputusan seperti batu di kolam: ada yang kena langsung, ada yang kena belakangan.", svg: () => `
    ${[38, 100, 160, 220].map((r, n) => `<circle data-a="r${n}" cx="58" cy="78" r="${r}" class="ring"/>`).join("")}
    <circle data-a="st" cx="58" cy="78" r="8" class="dot"/>
    ${RP.map(([x, l], n) => I("user", x - 13, 62, 26, { id: "p" + n, c: "ca" }) + (l ? T(x, 112, l) : "")).join("")}`,
    a: [K("st", "transform", [[0, "translateY(-70px)"], [.14, "translateY(0px)"]], "cubic-bezier(.5,0,1,1)"), ...[0, 1, 2, 3].flatMap(n => [K("r" + n, "transform", [[.14 + n * .1, "scale(0)"], [.4 + n * .12, "scale(1)"]]), K("r" + n, "opacity", [[.14 + n * .1, 1], [.4 + n * .12, .35]])]),
      ...RP.flatMap((_, n) => [K("p" + n, "opacity", [[.22 + n * .14, .2], [.3 + n * .14, 1]])])] };

  S.diversif = { d: 5, cap: "Satu saham jatuh 75%. Kalau cuma punya itu, tabunganmu ikut jatuh. Kalau tersebar di lima, dampaknya jauh lebih kecil.", svg: () => `
    ${T(70, 18, "Satu saham", { c: "tb" })}${T(230, 18, "Lima saham", { c: "tb" })}<path class="lm" d="M160 26V126"/>
    <g data-a="s1" style="transform-origin:bottom;transform:scaleY(.25)"><rect x="50" y="40" width="40" height="80" rx="5" class="fa"/></g>
    ${T(70, 144, "−75%", { id: "v1", c: "td tb" })}
    ${[0, 1, 2, 3, 4].map(n => `<g data-a="f${n}" style="transform-origin:bottom${n === 2 ? ";transform:scaleY(.25)" : ""}"><rect x="${182 + n * 20}" y="40" width="14" height="80" rx="4" class="fa"/></g>`).join("")}
    ${T(230, 144, "−15%", { id: "v2", c: "tb" })}${ground(120)}`,
    a: [K("s1", "transform", [[.26, "scaleY(1)"], [.5, "scaleY(.25)"]]), K("f2", "transform", [[.26, "scaleY(1)"], [.5, "scaleY(.25)"]]), ...pop("v1", .56, .66), ...pop("v2", .62, .72)] };

  S.bubble = { d: 6, cap: "Semua ikut membeli karena harga terus naik, sampai tidak ada pembeli baru. Lalu gelembungnya pecah.", svg: () => `
    <path class="lm" d="M24 18V126H300"/>
    <circle data-a="bb" cx="200" cy="46" r="30" class="bub" style="opacity:0"/>
    <path data-a="up" class="ln lacc thick" ${DR} d="M24 118C80 116 120 104 150 80S190 26 204 22"/>
    <path data-a="dn" class="lbad thick" ${DR} d="M204 22 222 98 300 106"/>
    ${T(112, 60, "Semua ikut beli", { id: "t1", c: "tb" })}${T(264, 82, "Pecah", { id: "t2", c: "td tb" })}`,
    a: [...draw("up", .04, .5), K("bb", "transform", [[.12, "scale(.1)"], [.52, "scale(1)"], [.58, "scale(1.25)"]]), K("bb", "opacity", [[.1, 0], [.18, 1], [.54, 1], [.58, 0]]), ...draw("dn", .58, .74), ...pop("t1", .3, .38), ...pop("t2", .7, .78)] };

  S.jerat = { d: 6, cap: "Bunga, denda, dan pinjaman baru menempel di utang lama: bolanya membesar sendiri.", svg: () => `
    <path class="lm thick" d="M8 40 300 128"/>
    <g data-a="ball"><circle cx="262" cy="94" r="24" class="fa"/>${T(262, 100, "Utang", { c: "tb dark" })}</g>
    ${T(70, 40, "+ bunga", { id: "t1", c: "td tb" })}${T(140, 62, "+ denda", { id: "t2", c: "td tb" })}${T(196, 78, "+ pinjam lagi", { id: "t3", c: "td tb" })}`,
    a: [K("ball", "transform", [[.04, "translate(-222px,-66px) scale(.3) rotate(-540deg)"], [.76, "translate(0px,0px) scale(1) rotate(0deg)"]], "cubic-bezier(.4,0,.6,1)"), ...pop("t1", .2, .28), ...pop("t2", .4, .48), ...pop("t3", .58, .66)] };

  S.pajak = { d: 5, cap: "Setiap belanja, sebagian harga mengalir ke kas negara lewat pajak.", svg: () => `
    <rect x="22" y="10" width="100" height="132" rx="10" class="fc"/>
    ${T(72, 32, "Harga barang")}${T(72, 52, "Rp 100rb", { c: "tb" })}<path class="lm dash" d="M34 64H110M34 112H110"/>${T(72, 130, "Bayar Rp 111rb", { c: "tb" })}
    <g data-a="ch"><rect x="224" y="94" width="80" height="26" rx="13" class="fa"/>${T(264, 112, "PPN Rp 11rb", { c: "tb dark" })}</g>
    ${I("building-2", 240, 28, 48)}${T(264, 20, "Negara", { c: "tb" })}<path class="lm dash" d="M130 98H214"/>`,
    a: [K("ch", "transform", [[.2, "translate(-192px,-20px)"], [.56, "translate(0px,0px)"]]), ...fadeIn("ch", .1, .18)] };

  S.saham = { d: 6, cap: "Satu lembar saham adalah sepotong kecil perusahaan. Kalau untung, sebagian dibagi sebagai dividen.", svg: () => `
    <circle cx="90" cy="72" r="46" class="fc"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = -Math.PI / 2 + k * Math.PI / 4; return `<path class="lm" d="M90 72L${(90 + 46 * Math.cos(a)).toFixed(1)} ${(72 + 46 * Math.sin(a)).toFixed(1)}"/>`; }).join("")}
    <path data-a="sl" class="fa" style="transform:translate(100px,8px)" d="M90 72 90 26A46 46 0 0 1 122.5 39.5Z"/>
    ${T(90, 140, "Perusahaan", { c: "tb" })}${I("user", 242, 52, 38)}${T(261, 112, "Kamu, pemilik kecil")}
    ${coin(228, 120, 8, { id: "dv" })}${T(228, 144, "dividen", { id: "dl" })}`,
    a: [K("sl", "transform", [[.12, "translate(0px,0px)"], [.42, "translate(100px,8px)"]]), K("dv", "transform", [[.56, "translate(-120px,-40px)"], [.76, "translate(0px,0px)"]]), ...fadeIn("dv", .56, .6), ...pop("dl", .76, .84)] };

  S.obligasi = { d: 6, cap: "Obligasi: kamu meminjamkan uang, dibayar bunga (kupon) rutin, dan pokoknya kembali di akhir.", svg: () => `
    ${I("user", 16, 46, 36)}${T(34, 104, "Kamu")}${I("landmark", 248, 40, 46)}${T(271, 104, "Negara / perusahaan")}
    <path class="lm dash" d="M64 62H236"/>
    <g data-a="pk"><rect x="58" y="112" width="44" height="22" rx="6" class="fa"/>${T(80, 128, "Pokok", { c: "tb dark" })}</g>
    ${[0, 1, 2].map(n => coin(120 + n * 20, 123, 7, { id: "k" + n })).join("")}${T(160, 146, "kupon", { id: "kl" })}`,
    a: [K("pk", "transform", [[.04, "translate(0px,0px)"], [.2, "translate(176px,-60px)"], [.78, "translate(176px,-60px)"], [.94, "translate(0px,0px)"]]),
      ...[0, 1, 2].flatMap(n => [K("k" + n, "transform", [[.3 + n * .14, `translate(${150 - n * 20}px,-60px)`], [.42 + n * .14, "translate(0px,0px)"]]), ...fadeIn("k" + n, .3 + n * .14, .34 + n * .14)]), ...pop("kl", .34, .42)] };

  const PYR = [[1, 8], [2, 36], [4, 64], [7, 92]];
  S.ponzi = { d: 6, cap: "Skema Ponzi: \"untung\" anggota lama dibayar dari uang anggota baru. Begitu anggota baru berhenti datang, semuanya runtuh.", svg: () => `
    <g data-a="pyr" style="transform-box:view-box;transform-origin:160px 120px;transform:rotate(5deg) translateY(4px)">
    ${PYR.map(([n, y], r) => `<g data-a="l${r}">${Array.from({ length: n }, (_, k) => I("user", 160 - n * 13 + k * 26, y, 22, { c: r ? "" : "ca" })).join("")}</g>`).join("")}
    </g>
    <g data-a="em">${Array.from({ length: 9 }, (_, k) => `<circle cx="${56 + k * 26}" cy="126" r="8" class="ghost"/>`).join("")}</g>
    ${T(160, 148, "anggota baru berhenti datang", { id: "el" })}${T(276, 30, "Runtuh", { id: "rt", c: "td tb" })}`,
    a: [...PYR.flatMap((_, r) => fadeIn("l" + r, .04 + r * .1, .1 + r * .1)), ...fadeIn("em", .46, .52), ...fadeIn("el", .5, .56),
      K("pyr", "transform", [[.62, "rotate(0deg) translateY(0px)"], [.72, "rotate(5deg) translateY(4px)"]], BOUNCE), K("pyr", "opacity", [[.62, 1], [.72, .55]]), ...pop("rt", .74, .82)] };

  const DROPS = [[40, 20], [70, 40], [100, 14], [210, 22], [244, 42], [280, 16]];
  S.darurat = { d: 4, cap: "Musibah pasti datang. Dana darurat seperti payung: kebutuhan mendadak tidak harus ditutup dengan utang.", svg: () => `
    ${T(80, 146, "Tanpa dana darurat")}${T(240, 146, "Dengan dana darurat")}<path class="lm" d="M160 20V126"/>
    ${DROPS.map(([x, y], n) => `<path data-a="d${n}" class="lrain" d="M${x} ${y}v10"/>`).join("")}
    ${I("wallet", 60, 86, 38)}${I("hand-coins", 104, 60, 24, { id: "ut", c: "cd" })}${T(116, 100, "utang", { id: "ul", c: "td" })}
    ${I("umbrella", 206, 34, 68, { c: "ca" })}${I("wallet", 222, 94, 34)}${I("circle-check", 262, 92, 20, { id: "ok", c: "cu" })}`,
    a: [...DROPS.map((_, n) => K("d" + n, "transform", [[(n % 3) * .1, "translateY(-20px)"], [(n % 3) * .1 + .5, "translateY(70px)"]], "linear")), ...DROPS.flatMap((_, n) => [K("d" + n, "opacity", [[(n % 3) * .1, 0], [(n % 3) * .1 + .05, 1], [(n % 3) * .1 + .45, 1], [(n % 3) * .1 + .5, 0]])]),
      ...pop("ut", .5, .6), ...pop("ul", .54, .64), ...pop("ok", .5, .6)] };

  S.pilihan = { d: 5, cap: "Uang dan waktu terbatas. Memilih satu berarti melepas yang lain: itulah biaya peluang.", svg: () => `
    ${I("wallet", 14, 46, 42)}${T(35, 112, "Rp 100rb", { c: "tb" })}
    <rect data-a="ca" x="96" y="30" width="92" height="84" rx="14" class="fc"/>${I("book-open", 126, 46, 32, { c: "ca" })}${T(142, 102, "Buku", { c: "tb" })}
    <g data-a="cb"><rect x="208" y="30" width="92" height="84" rx="14" class="fc"/>${I("gamepad-2", 238, 46, 32, { c: "ca" })}${T(254, 102, "Game", { c: "tb" })}</g>
    ${I("circle-check", 174, 20, 24, { id: "ok", c: "cu" })}${T(254, 136, "yang dilepas", { id: "lp", c: "td tb" })}`,
    a: [K("cb", "opacity", [[.38, 1], [.5, .3]]), ...pop("ok", .32, .42), ...pop("lp", .52, .62)] };

  S.digital = { d: 5, cap: "Uang digital: angka berpindah dari satu rekening ke rekening lain, tanpa selembar kertas pun.", svg: () => `
    ${I("smartphone", 28, 30, 56)}${I("qr-code", 186, 46, 30)}${I("store", 240, 34, 56)}
    ${T(56, 112, "Saldo: Rp 50rb", { id: "s0", st: "opacity:0" })}${T(56, 112, "Saldo: Rp 35rb", { id: "s1", c: "tb" })}${T(254, 112, "Penjual +Rp 15rb", { id: "pj", c: "tu tb" })}
    <g data-a="dt"><circle cx="178" cy="62" r="6" class="dot"/></g><path class="lm dash" d="M92 62H180"/>`,
    a: [K("dt", "transform", [[.16, "translateX(-84px)"], [.46, "translateX(0px)"]]), ...fadeIn("dt", .14, .18), ...swap(["s0", "s1"], [.36]), ...pop("pj", .5, .6)] };

  S.polusi = { d: 6, cap: "Barangnya murah karena ada biaya yang tidak masuk harga: asap yang ditanggung orang lain.", svg: () => `
    ${I("factory", 16, 58, 56)}${T(44, 134, "Pabrik")}<rect x="18" y="20" width="62" height="24" rx="8" class="tagb"/>${T(49, 37, "murah", { c: "tb" })}
    ${[0, 1, 2].map(n => `<circle data-a="sm${n}" cx="196" cy="44" r="${10 + n * 3}" class="smoke"/>`).join("")}
    ${I("house", 248, 74, 40)}${T(268, 134, "Warga sekitar")}${T(268, 58, "biaya berobat", { id: "bb", c: "td tb" })}`,
    a: [0, 1, 2].flatMap(n => [K("sm" + n, "transform", [[n * .14, "translate(-130px,16px) scale(.3)"], [n * .14 + .5, "translate(0px,0px) scale(1)"]]), K("sm" + n, "opacity", [[n * .14, 0], [n * .14 + .08, .9], [n * .14 + .5, .6]])]).concat(pop("bb", .66, .76)) };

  S.timpang = { d: 5, cap: "Saat ekonomi tumbuh, tidak semua kelompok ikut naik dengan kecepatan yang sama.", svg: () => `
    ${[["20% termiskin", .14], ["", .22], ["", .32], ["", .48], ["20% terkaya", 1]].map(([l, h], n) => `<g data-a="q${n}" style="transform-origin:bottom"><rect x="${36 + n * 54}" y="${120 - 96 * h}" width="36" height="${96 * h}" rx="5" class="${n === 4 ? "fa" : "fm2"}"/></g>${l ? T(54 + n * 54, 140, l) : ""}`).join("")}
    ${ground(120)}`,
    a: [0, 1, 2, 3, 4].map(n => K("q" + n, "transform", [[.06 + n * .02, "scaleY(.55)"], [.7, "scaleY(1)"]])) };

  S.pdb = { d: 5, cap: "PDB menjumlahkan nilai semua barang dan jasa yang dibuat di satu negara dalam setahun.", svg: () => `
    ${I("tractor", 14, 18, 30)}${I("factory", 14, 62, 30)}${I("store", 14, 106, 30)}
    <path class="lm dash" d="M54 33H150M54 77H150M54 121H150"/>
    ${[33, 77, 121].map((y, n) => coin(150, y, 7, { id: "c" + n, st: "opacity:0" })).join("")}
    <rect x="164" y="40" width="140" height="74" rx="14" class="fc"/>${T(234, 64, "PDB setahun")}
    ${T(234, 96, "Rp 19.000 T", { id: "v0", c: "tb", st: "opacity:0" })}${T(234, 96, "Rp 21.000 T", { id: "v1", c: "tb" })}`,
    a: [[0, 33], [1, 77], [2, 121]].flatMap(([n, y]) => [K("c" + n, "transform", [[.08 + n * .12, "translateX(-96px)"], [.3 + n * .12, `translate(20px,${77 - y}px)`]]), K("c" + n, "opacity", [[.08 + n * .12, 0], [.12 + n * .12, 1], [.28 + n * .12, 1], [.32 + n * .12, 0]])]).concat(swap(["v0", "v1"], [.6])) };

  // ---- adegan khusus kartu inti (supaya kartu dalam satu pelajaran tidak berulang)
  const HL = [["Cabai mahal lagi", "shopping-cart", "Harga"], ["Rupiah melemah", "ship", "Dunia"], ["BI naikkan bunga", "percent", "Bunga"]];
  S.koran = { d: 6, cap: "Berita ekonomi yang terdengar rumit biasanya cerita dari beberapa ide yang sama.", svg: () => `
    ${HL.map(([h, ic, l], n) => `<g data-a="h${n}"><rect x="12" y="${14 + n * 44}" width="150" height="32" rx="9" class="fc"/>${I("newspaper", 20, 20 + n * 44, 20)}${T(48, 34 + n * 44, h, { a: "start", c: "tb" })}</g>
      <path data-a="a${n}" class="lm" ${DR} d="M168 ${30 + n * 44}H236"/>
      <g data-a="c${n}"><circle cx="254" cy="${30 + n * 44}" r="16" class="fa"/>${I(ic, 244, 20 + n * 44, 20, { c: "dark" })}</g>${T(276, 34 + n * 44, l, { a: "start", c: "tb", id: "l" + n })}`).join("")}`,
    a: [0, 1, 2].flatMap(n => [...pop("h" + n, .04 + n * .1, .12 + n * .1), ...draw("a" + n, .36 + n * .1, .46 + n * .1), ...pop("c" + n, .44 + n * .1, .52 + n * .1), ...fadeIn("l" + n, .48 + n * .1, .54 + n * .1)]) };

  const LR = [["wheat", "Barang", 14], ["coins", "Emas", 60], ["circle-dollar-sign", "Dolar", 106]];
  S.lari = { d: 6, cap: "Saat orang tidak lagi percaya pada uangnya, mereka buru-buru menukarnya dengan barang, emas, atau dolar.", svg: () => `
    ${bill(20, 68)}${bill(24, 60)}${bill(28, 52)}${T(45, 108, "Uang kertas")}
    ${LR.map(([ic, l, y]) => `<path class="lm dash" d="M70 70 226 ${y + 16}"/>`).join("")}
    ${LR.map(([ic, l, y], n) => `${I(ic, 230, y, 30, { id: "g" + n, c: "ca" })}${T(268, y + 20, l, { a: "start", c: "tb" })}${bill(36, 52, { id: "b" + n, st: "opacity:0" })}`).join("")}
    ${T(12, 132, "cepat-cepat dilepas", { a: "start", id: "tx", c: "td tb" })}`,
    a: [...LR.flatMap(([, , y], n) => [K("b" + n, "transform", [[.08 + n * .16, "translate(0px,0px)"], [.24 + n * .16, `translate(176px,${y - 44}px)`]]), K("b" + n, "opacity", [[.08 + n * .16, 0], [.1 + n * .16, 1], [.22 + n * .16, 1], [.26 + n * .16, 0]]), ...pop("g" + n, .24 + n * .16, .32 + n * .16)]), ...pop("tx", .7, .8)] };

  S.panggil = { d: 6, cap: "Harga tinggi memanggil penjual: petani menanam lebih banyak, pedagang mendatangkan pasokan. Lalu harganya turun lagi.", svg: () => `
    <rect x="14" y="20" width="98" height="32" rx="10" class="tagb"/>${T(63, 41, "Rp 80rb/kg", { id: "p0", c: "tb", st: "opacity:0" })}${T(63, 41, "Rp 40rb/kg", { id: "p1", c: "tb" })}
    ${T(63, 70, "Harga cabai")}${I("megaphone", 118, 22, 26, { id: "mg", c: "ca", st: "opacity:0" })}${I("trending-down", 118, 22, 26, { id: "dn", c: "cu" })}
    ${I("sprout", 140, 82, 26, { id: "s0", c: "cu" })}${I("sprout", 168, 82, 26, { id: "s1", c: "cu" })}${I("sprout", 196, 82, 26, { id: "s2", c: "cu" })}${T(168, 132, "Petani menanam")}
    <g data-a="tr">${I("truck", 252, 78, 34, { c: "ca" })}</g>${T(310, 132, "Pasokan", { a: "end" })}${ground(110)}`,
    a: [...pop("mg", .04, .12), K("mg", "opacity", [[.04, 0], [.08, 1], [.66, 1], [.7, 0]]), ...pop("s0", .2, .28), ...pop("s1", .28, .36), ...pop("s2", .36, .44),
      K("tr", "transform", [[.4, "translateX(90px)"], [.6, "translateX(0px)"]]), ...swap(["p0", "p1"], [.66]), ...pop("dn", .7, .78)] };

  S.duasisi = { d: 5, cap: "Harga cabai naik: petani yang panennya selamat untung, ibu rumah tangga dan warung makan yang menanggung.", svg: () => `
    <rect x="98" y="12" width="124" height="28" rx="10" class="tagb"/>${T(160, 31, "Harga cabai naik", { c: "tb" })}
    ${I("user", 20, 48, 34)}${T(37, 100, "Petani")}${[0, 1, 2, 3, 4].map(n => coin(84, 114 - n * 10, 8, { id: "a" + n })).join("")}${T(84, 140, "untung", { id: "ua", c: "tu tb" })}
    ${I("user", 264, 48, 34)}${T(281, 100, "Ibu & warung")}${[0, 1, 2, 3, 4].map(n => coin(232, 114 - n * 10, 8, { id: "b" + n, st: n > 1 ? "opacity:0" : "" })).join("")}${T(232, 140, "dompet menipis", { id: "ub", c: "td tb" })}`,
    a: [...pop("a3", .2, .3), ...pop("a4", .3, .4), ...fadeOut("b4", .2, .3), ...fadeOut("b3", .3, .4), ...fadeOut("b2", .4, .5), ...pop("ua", .56, .66), ...pop("ub", .62, .72)] };

  S.nol = { d: 5, cap: "Desember 1965: Rp1.000 uang lama ditukar Rp1 uang baru. Nolnya hilang, tapi harga tetap melonjak karena uang terus dicetak.", svg: () => `
    ${T(160, 24, "Desember 1965", { c: "tb" })}
    <g data-a="rp" style="transform:translateX(34px)"><text x="168" y="80" text-anchor="end" class="big">Rp1</text></g>
    <g data-a="z" style="opacity:0"><text x="168" y="80" text-anchor="start" class="big">.000</text><path data-a="x" class="lbad" ${DR} d="M170 70H238"/></g>
    ${T(160, 108, "uang baru", { id: "nb", c: "tb" })}${T(160, 138, "harga tetap melonjak", { id: "hg", c: "td tb" })}${I("trending-up", 230, 122, 22, { id: "up", c: "cd" })}`,
    a: [...draw("x", .14, .26), K("z", "opacity", [[.3, 1], [.44, 0]]), K("z", "transform", [[.3, "translateY(0px)"], [.44, "translateY(-24px)"]]), K("rp", "transform", [[.44, "translateX(0px)"], [.56, "translateX(34px)"]]),
      ...pop("nb", .56, .64), ...pop("hg", .7, .78), ...pop("up", .74, .82)] };

  S.tunggu = { d: 5, cap: "Hampir semua orang memilih uang hari ini. Karena itu yang rela menunggu meminta bayaran: bunga.", svg: () => `
    <rect x="12" y="40" width="108" height="56" rx="12" class="fc"/>${T(66, 66, "Rp1 juta", { c: "tb" })}${T(66, 84, "hari ini")}
    <g data-a="hg">${I("hourglass", 144, 52, 32)}</g>
    <rect x="200" y="40" width="108" height="56" rx="12" class="fc"/>${T(254, 66, "Rp1 juta", { c: "tb" })}${T(254, 84, "tahun depan")}
    <g data-a="bg"><rect x="214" y="106" width="80" height="26" rx="13" class="fa"/>${T(254, 124, "+ bunga", { c: "tb dark" })}</g>
    ${T(254, 28, "harus menunggu", { id: "tw" })}${I("circle-check", 104, 30, 20, { id: "ck", c: "cu" })}`,
    a: [...pop("ck", .06, .14), K("hg", "transform", [[.18, "rotate(0deg)"], [.4, "rotate(180deg)"]]), ...fadeIn("tw", .3, .38), ...pop("bg", .5, .62)] };

  S.penabung = { d: 5, cap: "Inflasi 5% setahun menggerus nilai uang: tabungan yang diam menyusut, beban utang yang nilainya tetap juga terasa lebih ringan.", svg: () => `
    ${T(160, 18, "Inflasi 5% setahun", { c: "tb" })}${I("trending-up", 146, 26, 28, { c: "cd" })}
    ${T(71, 38, "Penabung", { c: "tb" })}<rect x="40" y="46" width="62" height="74" rx="5" class="ghost"/><g data-a="sv" style="transform-origin:bottom;transform:scaleY(.95)"><rect x="40" y="46" width="62" height="74" rx="5" class="fa"/></g>
    ${T(71, 140, "daya beli ≈ Rp9,5 jt", { id: "l1", c: "td tb" })}
    ${T(249, 38, "Peminjam", { c: "tb" })}<rect x="218" y="46" width="62" height="74" rx="5" class="ghost"/><g data-a="db" style="transform-origin:bottom;transform:scaleY(.95)"><rect x="218" y="46" width="62" height="74" rx="5" class="fm"/></g>
    ${T(249, 140, "utang lebih ringan", { id: "l2", c: "tu tb" })}${T(71, 88, "Rp10 jt", { c: "tb dark" })}${T(249, 88, "utang Rp10 jt", { c: "tb" })}${ground(120)}`,
    a: [K("sv", "transform", [[.2, "scaleY(1)"], [.55, "scaleY(.95)"]]), K("db", "transform", [[.2, "scaleY(1)"], [.55, "scaleY(.95)"]]), ...pop("l1", .58, .68), ...pop("l2", .64, .74)] };

  S.obat = { d: 6, cap: "Volcker menaikkan suku bunga sampai mendekati 20%. Inflasi patah, tapi Amerika harus melewati resesi. (Gambaran sederhana)", svg: () => `
    <path class="lm" d="M26 16V124H232"/>
    <rect data-a="rs" x="104" y="16" width="70" height="108" class="rec"/>${T(139, 30, "resesi", { id: "rl", c: "td tb" })}
    <path data-a="ra" class="lacc" ${DR} d="M30 69 70 57 90 70 110 29 130 50 150 62 190 79 230 73"/>
    <path data-a="in" class="lbad" ${DR} d="M30 68 70 57 110 72 150 93 190 108 230 102"/>
    <g data-a="t1">${T(238, 74, "Suku bunga", { a: "start", c: "tb" })}</g><g data-a="t2">${T(238, 106, "Inflasi", { a: "start", c: "td tb" })}</g>
    ${T(30, 142, "1979")}${T(230, 142, "1984")}`,
    a: [...draw("ra", .04, .6), ...draw("in", .1, .66), ...fadeIn("t1", .6, .66), ...fadeIn("t2", .66, .72), ...fadeIn("rs", .4, .5), ...pop("rl", .46, .54)] };

  S.jamin = { d: 5, cap: "Simpanan dijamin (LPS di Indonesia, FDIC di Amerika). Nasabah tidak perlu berebut menarik uang.", svg: () => `
    ${I("landmark", 176, 34, 52)}${T(202, 106, "Bank", { c: "tb" })}${I("shield-check", 226, 22, 32, { id: "sh", c: "cu" })}
    <g data-a="pl"><rect x="134" y="116" width="160" height="26" rx="13" class="fa"/>${T(214, 134, "dijamin s.d. Rp2 miliar", { c: "tb dark" })}</g>
    ${[0, 1, 2, 3].map(n => I("user", 18 + n * 30, 60, 26, { id: "u" + n })).join("")}
    ${T(74, 110, "tidak perlu berebut", { id: "tl", c: "tu tb" })}${ground(90)}`,
    a: [...pop("sh", .12, .22), ...pop("pl", .24, .34), ...[0, 1, 2, 3].flatMap(n => [K("u" + n, "opacity", [[.4 + n * .05, 1], [.56 + n * .05, .35]]), K("u" + n, "transform", [[.4 + n * .05, "translateY(0px)"], [.5 + n * .05, "translateY(-6px)"], [.56 + n * .05, "translateY(0px)"]])]), ...pop("tl", .66, .76)] };
  S.jamin.svg0 = S.jamin.svg;
  S.jamin.svg = () => S.jamin.svg0().replace(/data-a="u(\d)"/g, 'data-a="u$1" style="opacity:.35"');

  S.publik = { d: 6, cap: "Jalan umum dipakai semua orang dan sulit ditagih satu per satu. Hal seperti ini biasanya diurus negara.", svg: () => `
    ${I("building-2", 12, 54, 40)}${T(32, 112, "Negara")}
    <path data-a="rd" class="road" ${DR} d="M64 98H310"/><path class="lroad" d="M70 98H306"/>
    ${[0, 1, 2, 3].map(n => I("user", 92 + n * 52, 44, 24, { id: "u" + n })).join("")}${T(186, 32, "dipakai semua orang", { id: "tl", c: "tb" })}
    <g data-a="tr">${I("truck", 270, 84, 28, { c: "ca" })}</g>${T(186, 136, "sulit ditagih satu per satu", { id: "t2" })}`,
    a: [...draw("rd", .04, .3), ...[0, 1, 2, 3].flatMap(n => pop("u" + n, .3 + n * .06, .38 + n * .06)), ...fadeIn("tl", .34, .42), K("tr", "transform", [[.4, "translateX(-200px)"], [.9, "translateX(0px)"]], "linear"), ...fadeIn("tr", .4, .44), ...fadeIn("t2", .6, .68)] };

  S.blt = { d: 6, cap: "2005: harga bensin dinaikkan dari Rp2.400 ke Rp4.500. Sebagian hematnya dikirim langsung ke rumah tangga miskin sebagai BLT.", svg: () => `
    ${I("fuel", 16, 18, 32)}<rect x="56" y="18" width="92" height="30" rx="10" class="tagb"/>${T(102, 38, "Rp2.400", { id: "f0", c: "tb", st: "opacity:0" })}${T(102, 38, "Rp4.500", { id: "f1", c: "td tb" })}
    ${T(102, 64, "bensin per liter")}${I("trending-up", 154, 22, 22, { id: "up", c: "cd" })}
    ${I("building-2", 18, 92, 32)}${T(34, 140, "Negara")}<path class="lm dash" d="M56 108H260"/>
    ${[0, 1, 2].map(n => I("house", 180 + n * 46, 94, 28)).join("")}
    ${[0, 1, 2].map(n => coin(194 + n * 46, 86, 7, { id: "c" + n })).join("")}${T(240, 140, "BLT Rp100rb/bulan", { id: "bl", c: "tu tb" })}`,
    a: [...swap(["f0", "f1"], [.2]), ...pop("up", .22, .3), ...[0, 1, 2].flatMap(n => [K("c" + n, "transform", [[.38 + n * .08, `translate(${56 - 194 - n * 46}px,22px)`], [.56 + n * .08, "translate(0px,0px)"]]), ...fadeIn("c" + n, .38 + n * .08, .42 + n * .08)]), ...pop("bl", .76, .84)] };

  S.menetap = { d: 6, cap: "Pajak penghasilan Inggris: dipungut untuk perang tahun 1799, dihapus 1816, dipungut lagi 1842, dan bertahan sampai sekarang.", svg: () => `
    <path class="lm thick" d="M24 84H300"/>
    <path data-a="s1" class="lacc thick" ${DR} d="M44 84H116"/><path data-a="s2" class="lacc thick" ${DR} d="M190 84H300"/>
    <g data-a="m1"><circle cx="44" cy="84" r="7" class="dot"/>${I("swords", 32, 42, 24)}</g>${T(44, 110, "1799", { c: "tb" })}${T(44, 126, "untuk perang")}
    <g data-a="m2">${I("circle-x", 104, 42, 24, { c: "cd" })}</g>${T(116, 110, "1816", { c: "tb" })}${T(116, 126, "dihapus")}
    <g data-a="m3"><circle cx="190" cy="84" r="7" class="dot"/>${I("receipt", 178, 42, 24, { c: "ca" })}</g>${T(190, 110, "1842", { c: "tb" })}${T(190, 126, "dipungut lagi")}
    ${T(296, 110, "kini", { a: "end", c: "tb" })}${T(296, 126, "masih ada", { a: "end", id: "km", c: "tu tb" })}`,
    a: [...pop("m1", .04, .12), ...draw("s1", .12, .3), ...pop("m2", .3, .38), ...pop("m3", .48, .56), ...draw("s2", .56, .82), ...pop("km", .82, .9)] };

  S.dolar = { d: 6, cap: "Eksportir membawa dolar masuk, importir dan pengutang dolar membutuhkannya. Kalau yang butuh lebih banyak, harga dolar naik.", svg: () => `
    ${T(160, 20, "1 dolar = Rp15.500", { id: "k0", c: "tb", st: "opacity:0" })}${T(160, 20, "1 dolar = Rp16.000", { id: "k1", c: "tb" })}
    ${I("ship", 14, 50, 36)}${T(32, 106, "Eksportir", { c: "tb" })}${T(10, 120, "membawa dolar", { a: "start" })}
    <rect x="128" y="36" width="64" height="76" rx="10" class="fc"/><g data-a="lv" style="transform-origin:bottom;transform:scaleY(.55)"><rect x="133" y="41" width="54" height="66" rx="6" class="fu"/></g>${T(160, 132, "Dolar tersedia")}
    ${I("shopping-cart", 270, 50, 34)}${T(288, 106, "Importir", { c: "tb" })}${T(288, 120, "butuh dolar")}
    ${coin(60, 68, 8, { id: "i0", st: "opacity:0" })}${coin(206, 68, 8, { id: "o0", st: "opacity:0" })}${coin(206, 68, 8, { id: "o1", st: "opacity:0" })}`,
    a: [K("i0", "transform", [[.08, "translateX(0px)"], [.28, "translateX(80px)"]]), K("i0", "opacity", [[.06, 0], [.1, 1], [.26, 1], [.3, 0]]),
      ...[0, 1].flatMap(n => [K("o" + n, "transform", [[.3 + n * .16, "translateX(0px)"], [.5 + n * .16, "translateX(60px)"]]), K("o" + n, "opacity", [[.28 + n * .16, 0], [.32 + n * .16, 1], [.48 + n * .16, 1], [.52 + n * .16, 0]])]),
      K("lv", "transform", [[.06, "scaleY(.7)"], [.3, "scaleY(.82)"], [.46, "scaleY(.68)"], [.64, "scaleY(.55)"]]), ...swap(["k0", "k1"], [.66])] };

  S.tukar = { d: 6, cap: "Tiap negara fokus pada keunggulannya, lalu bertukar. Keduanya mendapat barang yang sulit mereka buat sendiri.", svg: () => `
    <rect x="12" y="34" width="116" height="62" rx="14" class="fc"/>${T(70, 24, "Indonesia", { c: "tb" })}${T(70, 114, "sawit, batu bara, nikel")}
    <rect x="192" y="34" width="116" height="62" rx="14" class="fc"/>${T(250, 24, "Negara lain", { c: "tb" })}${T(250, 114, "chip, pesawat")}
    ${I("pickaxe", 24, 52, 26, { c: "ca" })}${I("pickaxe", 56, 52, 26, { c: "ca" })}${I("cpu", 92, 52, 26, { id: "in" })}
    ${I("cpu", 204, 52, 26)}${I("cpu", 236, 52, 26)}${I("pickaxe", 272, 52, 26, { id: "pk", c: "ca" })}
    ${I("ship", 146, 70, 28)}${I("circle-check", 112, 24, 18, { id: "k1", c: "cu" })}${I("circle-check", 292, 24, 18, { id: "k2", c: "cu" })}`,
    a: [K("in", "transform", [[.14, "translate(144px,0px)"], [.32, "translate(72px,-34px)"], [.5, "translate(0px,0px)"]]), K("pk", "transform", [[.14, "translate(-216px,0px)"], [.32, "translate(-108px,-34px)"], [.5, "translate(0px,0px)"]]), ...pop("k1", .56, .64), ...pop("k2", .6, .68)] };

  S.tutup = { d: 6, cap: "Pembeli menikmati barang impor yang murah, tapi pabrik lokal yang kalah bersaing bisa tutup dan pekerjanya harus mencari kerja baru.", svg: () => `
    <g data-a="sh">${I("ship", 10, 40, 34, { c: "ca" })}</g><rect x="12" y="84" width="58" height="22" rx="8" class="tagb"/>${T(41, 99, "murah", { c: "tb" })}
    ${I("shopping-cart", 110, 46, 30)}${I("circle-check", 134, 36, 18, { id: "ck", c: "cu" })}${T(125, 100, "Pembeli hemat")}
    <g data-a="fc" style="opacity:.3">${I("factory", 226, 24, 50)}</g>${T(251, 90, "Pabrik lokal", { c: "tb" })}${T(251, 104, "tutup", { id: "tt", c: "td tb" })}
    <g data-a="wk" style="transform:translateX(-52px)">${I("user", 268, 110, 26)}</g>${I("circle-help", 194, 106, 20, { id: "q", c: "cd" })}${T(186, 144, "cari kerja baru", { id: "tq", c: "td" })}`,
    a: [K("sh", "transform", [[.04, "translateX(-50px)"], [.26, "translateX(0px)"]]), ...fadeIn("sh", .04, .1), ...pop("ck", .3, .38), K("fc", "opacity", [[.42, 1], [.56, .3]]), ...pop("tt", .54, .62),
      K("wk", "transform", [[.6, "translateX(0px)"], [.8, "translateX(-52px)"]]), ...pop("q", .8, .88), ...fadeIn("tq", .82, .88)] };

  const BB = [["wrench", "Alat"], ["route", "Infrastruktur"], ["graduation-cap", "Keterampilan"], ["gavel", "Aturan main"]];
  S.bahan = { d: 6, cap: "Alat, infrastruktur, keterampilan, dan aturan main yang baik: bahan bakar yang membuat satu jam kerja menghasilkan lebih banyak.", svg: () => `
    ${BB.map(([ic, l], n) => `${I(ic, 26 + n * 76, 12, 28, { id: "b" + n, c: "ca" })}${T(40 + n * 76, 58, l)}<path class="lm dash" d="M${40 + n * 76} 66V88"/>`).join("")}
    <rect x="22" y="94" width="276" height="20" rx="10" class="fm"/><g data-a="br" style="transform-origin:left"><rect x="22" y="94" width="276" height="20" rx="10" class="fa"/></g>
    ${T(160, 136, "Hasil satu jam kerja")}`,
    a: [...BB.flatMap((_, n) => pop("b" + n, .06 + n * .15, .14 + n * .15)), K("br", "transform", [[.08, "scaleX(.1)"], [.18, "scaleX(.3)"], [.33, "scaleX(.5)"], [.48, "scaleX(.74)"], [.63, "scaleX(1)"]])] };

  S.luddite = { d: 6, cap: "Mesin tenun membuat kain jauh lebih murah, tapi penenun lama kehilangan pekerjaan dan upah.", svg: () => `
    <g data-a="wv" style="opacity:.35">${I("user", 14, 40, 36)}</g>${T(32, 98, "Penenun", { c: "tb" })}${T(32, 114, "upah turun", { id: "ut", c: "td tb" })}
    ${I("factory", 110, 34, 50)}${T(135, 98, "Mesin tenun", { c: "tb" })}
    ${[0, 1, 2, 3].map(n => I("package", 192 + n * 28, 50, 24, { id: "k" + n, c: "ca" })).join("")}${T(246, 98, "kain makin murah", { id: "km", c: "tu tb" })}${ground(84)}`,
    a: [...[0, 1, 2, 3].flatMap(n => [K("k" + n, "transform", [[.06 + n * .1, "translateX(-50px) scale(.4)"], [.16 + n * .1, "translateX(0px) scale(1)"]]), ...fadeIn("k" + n, .06 + n * .1, .1 + n * .1)]), K("wv", "opacity", [[.4, 1], [.56, .35]]), ...pop("ut", .56, .64), ...pop("km", .62, .7)] };

  S.ford = { d: 6, cap: "Ban berjalan memangkas waktu merakit mobil. Ford lalu menggandakan upah jadi $5 sehari, dan buruhnya sanggup membeli mobil buatan mereka sendiri.", svg: () => `
    ${I("factory", 10, 40, 44)}${T(10, 104, "Ban berjalan, 1913", { a: "start" })}
    <path class="lm thick" d="M60 84H206"/>
    ${[0, 1, 2].map(n => `<g data-a="c${n}">${I("truck", 172, 58, 26, { c: "ca" })}</g>`).join("")}
    <g data-a="wg"><rect x="58" y="14" width="146" height="28" rx="10" class="fa"/>${T(131, 33, "Upah $5 sehari, 1914", { c: "tb dark" })}</g>
    ${I("user", 230, 50, 32)}${I("truck", 270, 60, 28, { id: "own", c: "ca" })}${I("circle-check", 288, 44, 18, { id: "ck", c: "cu" })}${T(312, 112, "buruh bisa membeli mobil", { a: "end", id: "tl", c: "tu tb" })}`,
    a: [...[0, 1, 2].flatMap(n => [K("c" + n, "transform", [[.04 + n * .14, "translateX(-110px)"], [.22 + n * .14, "translateX(0px)"]], "linear"), K("c" + n, "opacity", [[.04 + n * .14, 0], [.08 + n * .14, 1], [.2 + n * .14, 1], [.24 + n * .14, 0]])]),
      ...pop("wg", .46, .56), ...pop("own", .64, .72), ...pop("ck", .7, .78), ...fadeIn("tl", .72, .8)] };
  S.ford.svg0 = S.ford.svg; S.ford.svg = () => S.ford.svg0().replace(/data-a="c(\d)"/g, 'data-a="c$1" style="opacity:0"');

  S.cepat = { d: 6, cap: "Teknologi baru menyebar makin cepat: mesin uap butuh puluhan tahun, ChatGPT mencapai sekitar 100 juta pengguna dalam dua bulan.", svg: () => `
    ${T(160, 18, "Seberapa cepat menyebar", { c: "tb" })}
    ${I("factory", 14, 34, 30)}${T(29, 80, "Mesin uap")}
    <rect x="72" y="42" width="230" height="16" rx="8" class="fm"/><g data-a="f1" style="transform-origin:left;transform:scaleX(.14)"><rect x="72" y="42" width="230" height="16" rx="8" class="fa"/></g>${T(302, 76, "puluhan tahun", { a: "end" })}
    ${I("cpu", 14, 94, 30)}${T(29, 140, "ChatGPT")}
    <rect x="72" y="102" width="230" height="16" rx="8" class="fm"/><g data-a="f2" style="transform-origin:left"><rect x="72" y="102" width="230" height="16" rx="8" class="fa"/></g>${T(302, 136, "± 100 juta pengguna, 2 bulan", { a: "end", c: "tb", id: "l2" })}`,
    a: [K("f1", "transform", [[.06, "scaleX(0)"], [.86, "scaleX(.14)"]], "linear"), K("f2", "transform", [[.06, "scaleX(0)"], [.22, "scaleX(1)"]]), ...pop("l2", .24, .32)] };

  S.jalan = { d: 6, cap: "Ekonomi seperti jalan menanjak: kemiringannya ditentukan produktivitas, guncangannya datang dari harga, uang, bunga, utang, negara, dan dunia.", svg: () => `
    ${T(22, 20, "Menanjak karena produktivitas", { a: "start", c: "tb" })}
    <path data-a="rd" class="lacc thick" ${DR} d="M20 128 60 110 74 120 112 98 152 82 164 96 204 72 244 56 256 68 300 34"/>
    ${[["shopping-cart", 74, 120], ["landmark", 164, 96], ["ship", 256, 68]].map(([ic, x, y], n) => `<g data-a="k${n}"><circle cx="${x}" cy="${y + 20}" r="12" class="fc"/>${I(ic, x - 8, y + 12, 16, { c: "cd" })}</g>`).join("")}
    ${T(118, 140, "guncangan", { id: "gt", c: "td" })}`,
    a: [...draw("rd", .04, .74), ...pop("k0", .22, .3), ...pop("k1", .44, .52), ...pop("k2", .62, .7), ...fadeIn("gt", .3, .38)] };

  const MN = [["Thailand", 14, "Juli 1997"], ["Indonesia", 116, ""], ["Korea Sel.", 218, ""]];
  S.menular = { d: 6, cap: "Juli 1997 Thailand melepas patokan baht. Investor panik menarik uang dari negara tetangga yang terlihat mirip, dan krisis menjalar.", svg: () => `
    ${MN.map(([l, x, t], n) => `<rect x="${x}" y="44" width="88" height="56" rx="12" class="fc"/><rect data-a="r${n}" x="${x}" y="44" width="88" height="56" rx="12" class="rec"/>${T(x + 44, 77, l, { c: "tb" })}${t ? T(x + 44, 30, t, { c: "tb" }) : ""}
      ${coin(x + 30, 90, 7, { id: "c" + n, st: "opacity:0" })}${coin(x + 58, 90, 7, { id: "d" + n, st: "opacity:0" })}${I("trending-down", x + 32, 110, 24, { id: "t" + n, c: "cd" })}`).join("")}
    <path class="lm dash" d="M104 72H114M206 72H216"/>`,
    a: MN.flatMap((_, n) => [...fadeIn("r" + n, .1 + n * .24, .2 + n * .24), ...["c", "d"].flatMap((p, j) => [K(p + n, "transform", [[.1 + n * .24 + j * .04, "translateY(0px)"], [.26 + n * .24 + j * .04, "translateY(-70px)"]]), K(p + n, "opacity", [[.1 + n * .24 + j * .04, 0], [.13 + n * .24 + j * .04, 1], [.22 + n * .24 + j * .04, 1], [.26 + n * .24 + j * .04, 0]])]), ...pop("t" + n, .2 + n * .24, .28 + n * .24)]) };

  S.ltcm = { d: 6, cap: "LTCM memakai utang berlipat-lipat dari modalnya. Saat krisis Rusia 1998, guncangan kecil cukup untuk menghapus modal itu: rugi 4,6 miliar dolar.", svg: () => `
    <rect x="132" y="36" width="44" height="90" class="fm"/>
    <g data-a="md" style="transform-origin:bottom;transform:scaleY(0)"><rect x="132" y="26" width="44" height="10" class="fa"/></g><rect x="132" y="26" width="44" height="10" class="ghost"/>
    ${T(186, 34, "modal sendiri", { a: "start", c: "tb" })}${T(186, 84, "utang, berlipat-lipat", { a: "start" })}
    ${T(64, 40, "Krisis Rusia 1998", { c: "tb", id: "kr" })}${I("trending-down", 52, 50, 24, { id: "dn", c: "cd" })}
    ${T(64, 110, "rugi 4,6 miliar dolar", { id: "lo", c: "td tb" })}${ground(126)}`,
    a: [...pop("kr", .2, .28), ...pop("dn", .26, .34), K("md", "transform", [[.36, "scaleY(1)"], [.56, "scaleY(0)"]]), ...pop("lo", .6, .7)] };

  // ---- adegan untuk topik Go Deeper yang sering muncul
  S.monopoli = { d: 6, cap: "Saat penjual tinggal satu, pembeli tidak punya pilihan lain: penjual bebas menaikkan harga.", svg: () => `
    ${[0, 1, 2, 3].map(n => I("store", 20 + n * 46, 50, 34, { id: "s" + n, c: n ? "" : "ca", st: n ? "opacity:.15" : "" })).join("")}
    ${I("crown", 26, 22, 22, { id: "cr", c: "ca" })}${T(100, 112, "banyak penjual → satu", { c: "tb" })}
    <rect x="222" y="52" width="88" height="32" rx="10" class="tagb"/>${T(266, 73, "Rp10rb", { id: "p0", c: "tb", st: "opacity:0" })}${T(266, 73, "Rp18rb", { id: "p1", c: "td tb" })}${T(266, 104, "Harga")}${ground(90)}`,
    a: [...[3, 2, 1].flatMap((n, j) => fadeOut("s" + n, .2 + j * .1, .28 + j * .1, .15)), ...pop("cr", .5, .6), ...swap(["p0", "p1"], [.62])] };

  const SK = [[86, "kecil"], [60, "sedang"], [40, "besar"], [28, "raksasa"]];
  S.skala = { d: 5, cap: "Makin banyak yang dibuat, biaya mesin dan pabrik terbagi ke lebih banyak barang: biaya per bungkus turun.", svg: () => `
    ${T(160, 16, "Biaya per bungkus", { c: "tb" })}
    ${SK.map(([h, l], n) => `<g data-a="b${n}" style="transform-origin:bottom"><rect x="${40 + n * 66}" y="${122 - h}" width="40" height="${h}" rx="5" class="fa"/></g>${I("factory", 48 + n * 66, 128 - h - 30, 24 - 0)}${T(60 + n * 66, 142, l)}`).join("")}
    ${ground(122)}${I("trending-down", 282, 6, 22, { id: "dn", c: "cu" })}`,
    a: [...SK.flatMap((_, n) => [K("b" + n, "transform", [[.06 + n * .14, "scaleY(0)"], [.18 + n * .14, "scaleY(1)"]])]), ...pop("dn", .7, .8)] };

  const WF = [["Penjualan", 20, 120, "fa"], ["Bahan", 20, 60, "fd"], ["Gaji, sewa", 60, 90, "fd"], ["Pajak", 90, 98, "fd"], ["Laba", 98, 120, "fu"]];
  S.laba = { d: 6, cap: "Laporan laba rugi: mulai dari penjualan, dikurangi biaya demi biaya. Sisanya baru laba.", svg: () => `
    ${WF.map(([l, a, b, c], n) => `<g data-a="w${n}" style="transform-origin:top"><rect x="${22 + n * 60}" y="${a}" width="42" height="${b - a}" rx="4" class="${c}"/></g>${T(43 + n * 60, 140, l, { c: n === 4 ? "tb" : "" })}${n < 4 ? `<path class="lm dash" d="M${64 + n * 60} ${n ? b : a}H${82 + n * 60}"/>` : ""}`).join("")}${ground(120)}`,
    a: WF.flatMap((_, n) => [K("w" + n, "transform", [[.06 + n * .14, "scaleY(0)"], [.18 + n * .14, "scaleY(1)"]]), ...fadeIn("w" + n, .06 + n * .14, .1 + n * .14)]) };

  S.bias = { d: 5, cap: "Untung dan rugi yang jumlahnya sama tidak terasa sama: rugi terasa kira-kira dua kali lebih berat.", svg: () => `
    ${ground(128)}<path class="fc" d="M150 128 160 108 170 128Z"/>
    <g data-a="bm" style="transform-box:view-box;transform-origin:160px 108px;transform:rotate(9deg)">
      <path class="ln" d="M48 108H272"/>${I("smile", 66, 70, 34, { c: "cu" })}${I("frown", 220, 64, 40, { c: "cd" })}
    </g>${T(84, 146, "untung Rp100rb", { c: "tu tb" })}${T(238, 146, "rugi Rp100rb", { c: "td tb" })}${T(160, 24, "terasa 2x lebih berat", { id: "tl", c: "tb" })}`,
    a: [K("bm", "transform", [[.16, "rotate(0deg)"], [.5, "rotate(9deg)"]], BOUNCE), ...pop("tl", .56, .66)] };

  const MP = [[30, 46], [80, 30], [120, 64], [56, 96], [112, 110]];
  S.sistem = { d: 6, cap: "Siapa yang memutuskan apa yang dibuat? Di pasar, jutaan pembeli dan penjual lewat harga. Di ekonomi komando, perencana pusat.", svg: () => `
    ${T(80, 16, "Pasar", { c: "tb" })}${T(240, 16, "Komando", { c: "tb" })}<path class="lm" d="M160 24V136"/>
    ${[[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 3]].map(([a, b], n) => `<path data-a="e${n}" class="lacc" ${DR} style="stroke-width:2" d="M${MP[a][0] + 11} ${MP[a][1] + 11}L${MP[b][0] + 11} ${MP[b][1] + 11}"/>`).join("")}
    ${MP.map(([x, y]) => `<circle cx="${x + 11}" cy="${y + 11}" r="13" class="fc"/>${I("user", x, y, 22)}`).join("")}
    ${I("building-2", 224, 28, 34, { c: "ca" })}
    ${[0, 1, 2, 3].map(n => `<path data-a="c${n}" class="lacc" ${DR} style="stroke-width:2" d="M241 66L${190 + n * 34} 106"/>${I("user", 179 + n * 34, 108, 22)}`).join("")}`,
    a: [...[0, 1, 2, 3, 4, 5].flatMap(n => draw("e" + n, .06 + n * .08, .16 + n * .08)), ...[0, 1, 2, 3].flatMap(n => draw("c" + n, .2 + n * .1, .3 + n * .1))] };

  const GN = [[96, "membangun"], [62, "menikmati"], [22, "menghabiskan"]];
  S.generasi = { d: 6, cap: "Pepatah di banyak negara: harta keluarga sering habis dalam tiga generasi.", svg: () => `
    ${GN.map(([h, l], n) => `${I("user", 44 + n * 96, 6, 24)}${T(56 + n * 96, 44, "Generasi " + (n + 1), { c: "tb" })}<g data-a="g${n}" style="transform-origin:bottom"><rect x="${34 + n * 96}" y="${126 - h * .8}" width="44" height="${h * .8}" rx="5" class="${n === 2 ? "fd" : "fa"}"/></g>${T(56 + n * 96, 142, l)}`).join("")}${ground(126)}`,
    a: GN.map((_, n) => K("g" + n, "transform", [[.08 + n * .2, "scaleY(0)"], [.24 + n * .2, "scaleY(1)"]])) };

  S.mall = { d: 6, cap: "Pemilik mal jarang berjualan sendiri. Ia menyewakan ruang: makin ramai pengunjung, makin mahal sewa yang bisa ditagih.", svg: () => `
    <path class="fc" d="M24 50 110 24 196 50V122H24Z"/>${T(110, 44, "MAL", { c: "tb" })}
    ${[0, 1, 2].map(n => `<rect x="${36 + n * 54}" y="60" width="46" height="40" rx="6" class="ghost"/>${I("store", 46 + n * 54, 68, 26, { id: "t" + n, c: "ca" })}`).join("")}
    ${I("user", 252, 30, 34)}${T(269, 80, "Pemilik mal", { c: "tb" })}
    ${[0, 1, 2].map(n => coin(232 + n * 12, 104, 7, { id: "c" + n })).join("")}${T(269, 140, "uang sewa", { id: "sw", c: "tu tb" })}
    ${[0, 1, 2, 3].map(n => I("user", 40 + n * 36, 124, 18, { id: "v" + n })).join("")}`,
    a: [...[0, 1, 2].flatMap(n => pop("t" + n, .06 + n * .08, .14 + n * .08)), ...[0, 1, 2, 3].flatMap(n => pop("v" + n, .3 + n * .05, .36 + n * .05)),
      ...[0, 1, 2].flatMap(n => [K("c" + n, "transform", [[.52 + n * .08, `translate(${59 + n * 54 - 232 - n * 12}px,-24px)`], [.68 + n * .08, "translate(0px,0px)"]]), ...fadeIn("c" + n, .52 + n * .08, .56 + n * .08)]), ...pop("sw", .8, .88)] };

  S.raja = { d: 6, cap: "Meminjamkan uang ke raja membuka pintu kekuasaan, tapi raja tidak bisa digugat kalau menolak membayar.", svg: () => `
    ${I("landmark", 16, 40, 48)}${T(40, 108, "Bankir", { c: "tb" })}
    ${I("crown", 250, 40, 48, { c: "ca" })}${T(274, 108, "Raja", { c: "tb" })}${I("swords", 214, 18, 22, { id: "sw" })}
    <path class="lm dash" d="M72 64H240"/>
    ${[0, 1, 2].map(n => coin(232 - n * 14, 64, 8, { id: "c" + n })).join("")}
    <g data-a="gb">${I("circle-x", 146, 90, 24, { c: "cd" })}${T(158, 134, "gagal bayar", { c: "td tb" })}</g>`,
    a: [...[0, 1, 2].flatMap(n => [K("c" + n, "transform", [[.06 + n * .08, `translate(${-160 + n * 14}px,0px)`], [.26 + n * .08, "translate(0px,0px)"]]), ...fadeIn("c" + n, .06 + n * .08, .1 + n * .08)]), ...pop("sw", .48, .56), ...pop("gb", .68, .78)] };

  S.aman = { d: 5, cap: "Beli jauh di bawah nilai sebenarnya. Kalau hitunganmu meleset, masih ada ruang aman: margin of safety.", svg: () => `
    <rect x="60" y="22" width="60" height="100" rx="6" class="ghost"/><rect x="60" y="22" width="60" height="100" rx="6" class="fm" style="opacity:.5"/>${T(90, 140, "Nilai sebenarnya", { c: "tb" })}
    <g data-a="pr" style="transform-origin:bottom"><rect x="180" y="62" width="60" height="60" rx="6" class="fa"/></g>${T(210, 140, "Harga beli", { c: "tb" })}
    <g data-a="gp"><path class="lm" d="M248 22V62M244 22H252M244 62H252"/>${T(258, 38, "ruang", { a: "start", c: "tu tb" })}${T(258, 52, "aman", { a: "start", c: "tu tb" })}</g>
    <path class="lm dash" d="M120 22H248"/>${ground(122)}`,
    a: [K("pr", "transform", [[.12, "scaleY(1.66)"], [.5, "scaleY(1)"]]), ...fadeIn("gp", .52, .62)] };

  const LP = [["5%", "≤60 jt"], ["15%", "60–250 jt"], ["25%", "250–500 jt"], ["30%", "500 jt+"]];
  S.lapis = { d: 6, cap: "Tarif berlapis: tiap lapisan penghasilan kena tarifnya sendiri. Tarif tinggi hanya berlaku untuk bagian di atas batasnya.", svg: () => `
    ${T(160, 16, "Penghasilan kena pajak setahun", { c: "tb" })}
    ${LP.map(([r, l], n) => `<rect x="${24 + n * 68}" y="52" width="68" height="34" class="fc"/>${T(58 + n * 68, 42, r, { c: "tb" })}${T(58 + n * 68, 104, l)}`).join("")}
    <g data-a="fl" style="transform-origin:left;transform:scaleX(.74)"><rect x="24" y="52" width="272" height="34" class="fa" style="opacity:.85"/></g>
    ${T(296, 130, "lapisan 30% belum tersentuh", { a: "end", id: "tl" })}`,
    a: [K("fl", "transform", [[.06, "scaleX(0)"], [.7, "scaleX(.74)"]], "linear"), ...fadeIn("tl", .72, .8)] };

  S.jungkat = { d: 5, cap: "Bunga baru naik, obligasi lama dengan kupon lebih kecil jadi kurang menarik: harganya turun. Seperti jungkat-jungkit.", svg: () => `
    ${ground(128)}<path class="fc" d="M150 128 160 108 170 128Z"/>
    <g data-a="bm" style="transform-box:view-box;transform-origin:160px 108px;transform:rotate(12deg)">
      <path class="ln" d="M44 108H276"/><rect x="50" y="84" width="76" height="24" rx="8" class="fa"/>${T(88, 101, "Suku bunga", { c: "tb dark" })}
      <rect x="194" y="84" width="76" height="24" rx="8" class="fc"/>${T(232, 101, "Harga obligasi", { c: "tb" })}
    </g>${I("trending-up", 76, 22, 24, { id: "u", c: "cu" })}${I("trending-down", 222, 30, 24, { id: "d", c: "cd" })}`,
    a: [K("bm", "transform", [[.14, "rotate(0deg)"], [.5, "rotate(12deg)"]]), ...pop("u", .5, .6), ...pop("d", .56, .66)] };

  S.utangdolar = { d: 6, cap: "Utangnya tetap 1 juta dolar, pendapatannya rupiah. Saat dolar naik dari Rp2.400 ke sekitar Rp16.000, utang dalam rupiah membengkak hampir tujuh kali.", svg: () => `
    <rect x="14" y="20" width="98" height="30" rx="10" class="tagb"/>${T(63, 40, "Utang $1 juta", { c: "tb" })}
    ${T(63, 76, "Rp2.400 per $", { id: "k0", st: "opacity:0" })}${T(63, 76, "Rp16.000 per $", { id: "k1", c: "td tb" })}${T(63, 92, "1997–1998")}
    <rect x="150" y="104" width="50" height="18" rx="4" class="fm"/>${T(175, 140, "Pendapatan")}
    <g data-a="ut" style="transform-origin:bottom"><rect x="232" y="4" width="50" height="118" rx="4" class="fd"/></g>${T(257, 140, "Utang (Rp)", { c: "td tb" })}${ground(122)}`,
    a: [...swap(["k0", "k1"], [.5]), K("ut", "transform", [[.14, "scaleY(.15)"], [.66, "scaleY(1)"]])] };

  const HS = [["pickaxe", "Bijih mentah", 20], ["factory", "Smelter", 52], ["package", "Barang olahan", 96]];
  S.hilir = { d: 6, cap: "Hilirisasi: bahan mentah diolah dulu di dalam negeri, supaya nilai tambahnya tinggal di sini.", svg: () => `
    ${HS.map(([ic, l, h], n) => `${I(ic, 30 + n * 100, 10, 34, { id: "i" + n, c: n ? "ca" : "" })}${T(47 + n * 100, 60, l, { c: "tb" })}<g data-a="v${n}" style="transform-origin:bottom"><rect x="${30 + n * 100}" y="${126 - h * .6}" width="34" height="${h * .6}" rx="4" class="fu"/></g>${n < 2 ? `<path class="lm dash" d="M${74 + n * 100} 28H${120 + n * 100}"/>` : ""}`).join("")}
    ${T(160, 144, "nilai jualnya")}${ground(126)}`,
    a: HS.flatMap((_, n) => [...pop("i" + n, .06 + n * .22, .14 + n * .22), K("v" + n, "transform", [[.1 + n * .22, "scaleY(0)"], [.22 + n * .22, "scaleY(1)"]])]) };

  // ======================= PEMETAAN =======================
  // Kartu inti: dipilih manual per judul. Kartu Go Deeper: dicocokkan dari kata kunci judul, lalu isi kartu.
  const BY_TITLE = {
    "Pelajaran sejak Romawi": null,
    "Tidak serumit kelihatannya": "koran", "Tujuh ide": "peta", "Satu pertanyaan sakti": "riak",
    "Tarik-menarik": "tarik", "Harga tinggi memanggil penjual": "panggil", "Niatnya baik": "patok", "Minyak goreng 2022": "patok",
    "Dua sisi harga": "duasisi", "Efek sesudahnya": "riak",
    "Kenapa kertas bisa membeli nasi": "percaya", "Lebih praktis dari barter": "barter", "Saat kepercayaan hilang": "lari",
    "Inflasi": "inflasi", "Uang bertambah, barang tetap": "cetak", "Rupiah 1965": "nol", "Penabung vs peminjam": "penabung", "Penjaga rupiah": "rem",
    "Sekarang atau nanti": "tunggu", "Bunga berbunga": "bunga", "Aturan 72": "r72", "Dua bayaran": "risiko", "Kalau terlalu bagus": "ponzi", "Terra-LUNA": "bubble",
    "Rem ekonomi": "rem", "Obat pahit Volcker": "obat", "2022: terasa sampai Jakarta": "modal",
    "Rumah dengan uang muka": "kaca", "Sisi sebaliknya": "kaca", "Pintar pun tidak kebal": "ltcm",
    "Uangmu tidak diam di brankas": "bank", "Rush BCA 1998": "rush", "Penjaga baru": "jamin",
    "Irama yang berulang": "siklus", "November 1997": "rush",
    "Kamu ikut membayar": "pajak", "Ke mana perginya": "apbn", "Yang sulit diurus sendiri": "publik", "BLT 2005": "blt",
    "Godaan jalan pintas": "cetak", "Pajak yang menetap": "menetap",
    "Rupiah juga punya harga": "kurs", "Siapa yang mencari dolar": "dolar", "Uang mencari tempat terbaik": "modal", "Dari Bangkok ke Jakarta": "menular",
    "Kenapa berdagang": "tukar", "Tapi ada yang kalah": "tutup", "Liberation Day 2025": "dagang",
    "Satu jam kerja": "produktif", "Bahan bakar produktivitas": "bahan", "Luddite": "luddite", "Ford: berbagi hasil": "ford", "Giliran AI": "cepat",
    "Jalan dan guncangannya": "jalan", "Krisis 1998, dibaca dengan tujuh ide": "peta", "Langkah berikutnya": null
  };
  // Kartu Go Deeper: dipilih manual per judul. null = sengaja tanpa adegan (gambarnya tidak akan menambah pemahaman).
  const DEEP = {
    "Keinginan vs sumber daya": "pilihan", "Harga tersembunyi setiap pilihan": "pilihan", "Langka berarti mahal": "tarik",
    "Demand: sisi pembeli": "tarik", "Supply: sisi penjual": "panggil", "Price ceiling": "patok", "Banyak penjual, satu penjual": "monopoli",
    "Apa, bagaimana, untuk siapa": "sistem", "Kuncinya: siapa pemilik pabrik": "sistem",
    "Repotnya barter": "barter", "Dari surat titipan": "percaya", "Uang hanyalah angka": "digital",
    "Menitip sekaligus meminjamkan": "bank", "Bunga adalah harga sewa uang": "tunggu", "Kenapa bank bisa kehabisan uang": "rush", "LPS menjamin simpananmu": "jamin",
    "Harga naik, uang mengecil": "inflasi", "Penyebab paling klasik": "cetak", "Saat harga naik tiap hari": "lari", "Indonesia pernah mengalaminya": "nol", "Bank sentral": "rem",
    "Payung sebelum hujan": "darurat", "Jaminan LPS": "jamin", "Aturan 72": "bunga", "Inflasi juga memakai aturan 72": "inflasi", "Terlalu bagus untuk jadi kenyataan": "ponzi",
    "Uang orang lain": "jerat", "Gali lubang tutup lubang": "jerat", "Berapa yang sehat": "aman", "Krisis yang dimulai dari utang": "siklus",
    "Satu kode untuk semua": "digital", "Naik-turun yang ekstrem": "bubble", "CBDC": "digital",
    "Harga peradaban": "apbn", "Langsung dan tidak langsung": "pajak", "Tarif berlapis": "lapis", "PPN di setiap struk": "pajak",
    "Memiliki sepotong perusahaan": "saham", "Bubble": "bubble", "Investasi nilai": "aman", "Compound interest": "bunga",
    "Ingat lagi: sepotong perusahaan": "saham", "Meminjamkan, bukan memiliki": "obligasi", "Harga dan yield bergerak berlawanan": "jungkat", "Junk bond": "risiko",
    "Tidak ada makan siang gratis": "risiko", "Telur dan keranjang": "diversif", "Beli seluruh pasar": "diversif",
    "Rugi lebih sakit": "bias", "Tulip sampai GameStop": "bubble",
    "Dari penjualan ke laba": "laba", "Utang yang terlalu besar": "kaca", "Murah karena alasan": "aman",
    "Para jenius yang terlalu yakin": "ltcm", "Trust yang jadi monopoli": "monopoli",
    "Leveraged buyout": "kaca",
    "Makin besar, makin murah": "skala", "Dari ramai ke sendirian": "monopoli", "Pasar tidak selalu benar": "polusi", "Penumpang gelap": "publik",
    "Satu angka untuk seluruh ekonomi": "pdb", "Siklus bisnis": "siklus",
    "Harga sebuah mata uang": "kurs", "Utang dolar, pendapatan rupiah": "utangdolar",
    "Ekspor dan impor": "tukar", "Ada yang menang, ada yang kalah": "tutup", "Tarif dibayar siapa?": "dagang", "Naik kelas lewat hilirisasi": "hilir",
    "APBN": "apbn", "Obligasi adalah surat utang": "obligasi",
    "Satu negara, satu pasar raksasa": "tarik", "Dua pedal": "rem", "Efek berantai": "riak", "Tiga bahan pertumbuhan": "bahan",
    "Pajak penghasilan untuk perang": "menetap", "Tiga bentuk beban": "lapis",
    "Utang dalam mata uang asing": "utangdolar", "Utang membuat cepat besar": "kaca", "Jungkat-jungkit": "jungkat",
    "Utang dolar, kurs dipatok": "utangdolar", "Dari kurs ke bank": "rush", "Resesi pertama sejak 1998": "siklus",
    "Penolong terakhir": "rush", "Satu angka, banyak efek": "rem", "Obat yang pahit": "obat", "Kurs juga ikut": "modal", "Kenapa harus independen": "cetak",
    "Jangan jual mentah": "hilir", "Sisi gelapnya": "polusi", "Eksternalitas": "polusi",
    "Rasio Gini": "timpang", "Kaya dalam satu generasi": "bahan", "Target 2045": "jalan",
    "Takut pada mesin": "luddite", "Hilang dan lahir": "mesin", "Produktivitas dan upah": "produktif", "ChatGPT dan setelahnya": "cepat", "Siapa yang menikmati hasilnya": "timpang",
    "Monetarisme": "cetak", "Behavioral economics": "bias",
    "Jembatan yang terlalu kuat": "aman", "Tikus di Hanoi, 1902": "riak",
    "Uang membeli kekuasaan": "raja", "Pepatah yang sama di mana-mana": "generasi", "Terlalu besar untuk dibiarkan": "monopoli", "Satu orang menyelamatkan sistem": "rush", "Menjual ramai, bukan barang": "mall",
    "Bola salju": "bunga", "Empat kata paling mahal": "bubble", "Irama yang sama": "siklus"
  };
  const RULES = [
    [/ponzi|skema piramida|investasi bodong|penipuan|terlalu bagus|money game/i, "ponzi"],
    [/pinjol|paylater|kartu kredit|jerat|bunga flat|gali lubang|snowball|avalanche/i, "jerat"],
    [/dana darurat|asuransi|proteksi/i, "darurat"],
    [/bubble|gelembung|tulip|mania|dot-com|euforia|crash|kali ini berbeda/i, "bubble"],
    [/rush|bank run|penarikan besar|lps|fdic|penjamin/i, "rush"],
    [/leverage|buyout|uang muka|margin call|pakai utang|kaca pembesar|gagal bayar|default|archegos|ltcm/i, "kaca"],
    [/cetak|hiperinflasi|zimbabwe|weimar|sanering/i, "cetak"],
    [/inflasi|daya beli|harga naik/i, "inflasi"],
    [/bunga berbunga|compounding|majemuk|waktu dan|menabung rutin|dca/i, "bunga"],
    [/diversifikasi|keranjang|index fund|reksa ?dana|rebalanc/i, "diversif"],
    [/obligasi|surat utang|\bsbn\b|\bsun\b|kupon|yield/i, "obligasi"],
    [/saham|stock|dividen|ipo|bursa|kepemilikan/i, "saham"],
    [/risiko|imbal hasil|volatil|hedge fund|venture|kripto|bitcoin/i, "risiko"],
    [/bi rate|suku bunga|bank sentral|the fed|moneter|volcker|\bqe\b|quantitative/i, "rem"],
    [/bank|kredit|pinjaman|cadangan|brankas/i, "bank"],
    [/kurs|rupiah melemah|dolar|devisa|mata uang|dipatok|mengambang/i, "kurs"],
    [/modal asing|modal kabur|hot money|capital|arus modal/i, "modal"],
    [/tarif|ekspor|impor|dagang|perdagangan|rantai pasok|globalisasi|keunggulan komparatif|neraca dagang/i, "dagang"],
    [/qris|dompet digital|e-wallet|digital|cbdc|rupiah digital|fintech/i, "digital"],
    [/barter|kesepakatan|kepercayaan|uang kertas|koin|emas sebagai uang/i, "percaya"],
    [/pajak|ppn|pph|cukai|nonton pajak/i, "pajak"],
    [/apbn|subsidi|anggaran|belanja negara|defisit|blt|bansos/i, "apbn"],
    [/pdb|gdp|produk domestik|pertumbuhan ekonomi/i, "pdb"],
    [/resesi|siklus|boom|krisis|depresi/i, "siklus"],
    [/ketimpangan|gini|kemiskinan|miskin|kaya raya|warisan/i, "timpang"],
    [/polusi|emisi|karbon|iklim|eksternalitas|esg|greenwashing/i, "polusi"],
    [/\bai\b|otomatisasi|mesin|robot|revolusi industri|luddite/i, "mesin"],
    [/produktivitas|teknologi|alat|modal manusia|pendidikan/i, "produktif"],
    [/harga dipatok|harga eceran tertinggi|het\b|kelangkaan|price ceiling/i, "patok"],
    [/permintaan|penawaran|supply|demand|tarik-menarik/i, "tarik"],
    [/opportunity cost|biaya peluang|terbatas|kelangkaan|pilihan|trade-off|margin/i, "pilihan"],
    [/efek lanjutan|insentif|siapa yang kena|dampak/i, "riak"]
  ];
  // kunci adegan untuk satu kartu (atau null kalau tidak ada yang cukup pas)
  const keyFor = s => {
    if (!s) return null;
    if (s.anim) return S[s.anim] ? s.anim : null;
    if (s.title && s.title in BY_TITLE) return BY_TITLE[s.title];
    if (s.title && DEEP[s.title]) return DEEP[s.title];
    if (s.t && s.t !== "card") return null;
    // kartu baru yang belum dipetakan: cocokkan dari judulnya saja (isi kartu terlalu sering menyebut topik lain)
    for (const [re, k] of RULES) if (s.title && re.test(s.title)) return k;
    return null;
  };
  // adegan untuk soal: dari soalnya sendiri, atau dari kartu konsep terdekat sebelumnya dalam pelajaran
  const keyForQ = (q, steps) => {
    if (q.anim && S[q.anim]) return q.anim;
    if (steps) { const i = steps.indexOf(q); for (let j = i - 1; j >= 0; j--) if (steps[j].t === "card") { const k = keyFor(steps[j]); if (k) return k; } }
    const t = [q.q, q.why, ...(q.pairs || []).flat()].join(" ");
    for (const [re, k] of RULES) if (re.test(t)) return k;
    return null;
  };

  const esc = v => String(v).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const RM = matchMedia("(prefers-reduced-motion: reduce)");
  const html = (key, label = "") => {
    const sc = S[key]; if (!sc) return "";
    return `<figure class="sc-fig" data-sc="${key}">${label ? `<b>${esc(label)}</b>` : ""}<svg class="sc" viewBox="0 0 320 150" role="img" aria-label="${esc(sc.cap)}"><g class="sc-stage">${sc.svg()}</g></svg>
      <figcaption><span>${esc(sc.cap)}</span><button type="button" class="sc-btn" data-sc-btn aria-label="Jeda animasi">${window.ic ? window.ic("pause") : ""}</button></figcaption></figure>`;
  };
  const setBtn = (fig, state) => {
    const b = fig.querySelector("[data-sc-btn]"); if (!b) return;
    const ic = state === "play" ? "pause" : state === "pause" ? "play" : "rotate-ccw";
    b.innerHTML = window.ic ? window.ic(ic) : "";
    b.setAttribute("aria-label", state === "play" ? "Jeda animasi" : state === "pause" ? "Lanjutkan animasi" : "Putar ulang animasi");
    fig.dataset.state = state;
  };
  const play = fig => {
    const sc = S[fig.dataset.sc]; if (!sc) return;
    (fig._anims || []).forEach(a => a.cancel());
    const dur = sc.d * 1000, list = [];
    const stage = fig.querySelector(".sc-stage");
    list.push(stage.animate([{ opacity: 0 }, { opacity: 1, offset: .04 }, { opacity: 1 }], { duration: dur, iterations: N }));
    for (const [id, prop, stops, ease] of sc.a) {
      const el = fig.querySelector(`[data-a="${id}"]`); if (!el || !stops.length) continue;
      const fr = stops.map(([o, v]) => ({ offset: o, [prop]: v, easing: ease }));
      if (fr[0].offset > 0) fr.unshift({ offset: 0, [prop]: stops[0][1], easing: ease });
      if (fr[fr.length - 1].offset < 1) fr.push({ offset: 1, [prop]: stops[stops.length - 1][1] });
      try { list.push(el.animate(fr, { duration: dur, iterations: N })); } catch (e) { /* keyframe tidak didukung: biarkan bingkai diam */ }
    }
    fig._anims = list;
    setBtn(fig, "play");
    list[0].finished.then(() => { if (fig._anims === list) setBtn(fig, "done"); }).catch(() => {});
  };
  const toggle = fig => {
    const st = fig.dataset.state, an = fig._anims || [];
    if (st === "play") { an.forEach(a => a.pause()); setBtn(fig, "pause"); }
    else if (st === "pause") { an.forEach(a => a.play()); setBtn(fig, "play"); }
    else play(fig);
  };
  let io = null;
  const mount = root => {
    const figs = [...root.querySelectorAll(".sc-fig:not([data-m])")];
    for (const fig of figs) {
      fig.dataset.m = "1";
      if (RM.matches || !fig.animate) { fig.classList.add("still"); continue; }
      setBtn(fig, "done");
      fig.querySelector("[data-sc-btn]").addEventListener("click", e => { e.stopPropagation(); toggle(fig); });
      if ("IntersectionObserver" in window) {
        io = io || new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); play(e.target); } }, { threshold: .5 });
        io.observe(fig);
      } else play(fig);
    }
  };
  window.SCENE = { keyFor, keyForQ, html, mount, list: Object.keys(S), scenes: S, N };
})();
