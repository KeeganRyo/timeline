// Ilustrasi bergerak untuk kartu pelajaran dan soal.
// Setiap adegan adalah SVG kecil (tanpa gambar atau video) yang digerakkan dengan Web Animations API.
// Aturan: keadaan diam = bingkai akhir yang bermakna (jadi tetap jelas tanpa animasi),
// diputar beberapa kali lalu berhenti, bisa dijeda/diulang, dan tidak bergerak bila pengguna memilih "kurangi gerakan".
(() => {
  const ICO = window.ICONS || {};
  const N = 3; // berapa kali satu adegan diulang sebelum berhenti
  const at = (o = {}) => `${o.id ? ` data-a="${o.id}"` : ""}${o.c ? ` class="${o.c}"` : ""}${o.st ? ` style="${o.st}"` : ""}`;
  // ikon Lucide sebagai "pemain": pembungkus luar untuk posisi, tengah untuk animasi, dalam untuk skala
  // gambar berwarna (gambar.js) kalau ada, kalau tidak ikon garisnya; orang di satu adegan bergantian rupa
  // bs: seberapa besar gambarnya di adegan ini dan dari sisi mana ia membesar (0 atas, .5 tengah, 1 bawah)
  let org = 0, bs = [1, 1];
  const G = window.GAMBAR;
  const I = (n, x, y, s = 24, o = {}) => { const [k, v] = bs, z = s * k / 24, w = G && G.ada(n);
    return `<g transform="translate(${x} ${y})"><g${at(o)}><g transform="translate(${+(s * (1 - k) / 2).toFixed(2)} ${+(s * (1 - k) * v).toFixed(2)}) scale(${+z.toFixed(3)})" class="${w ? "gb" : "si"}">${w ? G.isi(n, n === "user" ? org++ : 0) : ICO[n] || ""}</g></g></g>`; };
  const T = (x, y, str, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}"${at(o)}>${str}</text>`;
  // Lambang di koin mengikuti ceritanya: rupiah untuk Indonesia, dolar untuk contoh sehari-hari versi Inggris dan cerita berdolar,
  // polos untuk zaman kerajaan dan Romawi.
  const POLOS = "raja rajagagal merkantil fisiokrat koinmenipis tikus".split(" "), DOLAR = "angel pasaruang privcredit menular dolar".split(" "), RUPIAH = "modal blt talangan duakas cbdc blbi amnesti".split(" ");
  let sym = "Rp";
  const symFor = k => POLOS.includes(k) ? "" : DOLAR.includes(k) ? "$" : window.TL_LANG === "en" && !RUPIAH.includes(k) ? "$" : "Rp";
  const coin = (x, y, r = 8, o = {}) => `<g${at(o)}><circle cx="${x}" cy="${y}" r="${r}" class="coin"/>${sym ? `<text x="${x}" y="${y + r * (sym === "$" ? .46 : .38)}" text-anchor="middle" class="ct" style="font-size:${r * (sym === "$" ? 1.3 : 1.05)}px">${sym}</text>` : `<circle cx="${x}" cy="${y}" r="${r * .56}" class="coini"/>`}</g>`;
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
    <g data-a="tag"><rect x="122" y="10" width="76" height="30" rx="10" class="tagb"/>${T(160, 30, "Rp20rb", { id: "p0", c: "tb", st: "opacity:0" })}${T(160, 30, "Rp60rb", { id: "p1", c: "tb" })}</g>
    ${T(114, 30, "Harga", { a: "end" })}${I("trending-up", 204, 13, 22, { id: "up", c: "cu" })}`,
    a: [K("beam", "transform", [[.18, "rotate(0deg)"], [.58, "rotate(-7deg)"]]), ...pop("b3", .14, .26), ...pop("b4", .26, .38),
      ...fadeOut("g3", .3, .4), ...fadeOut("g2", .42, .52), K("tag", "transform", [[.2, "translateY(18px)"], [.62, "translateY(0px)"]]),
      ...swap(["p0", "p1"], [.56]), ...pop("up", .62, .72)] };

  S.patok = { d: 5, cap: "Harga ditahan di bawah pasar: pembeli menyerbu, rak kosong, antrean memanjang.", svg: () => `
    <rect x="18" y="34" width="92" height="34" rx="10" class="tagb"/>${T(64, 56, "Rp14rb", { c: "tb" })}${I("lock", 98, 20, 22, { id: "lk", c: "cd" })}
    ${T(64, 90, "Harga dipatok")}
    <rect x="128" y="22" width="78" height="100" rx="8" class="fc"/><path class="lm" d="M128 72H206"/>
    ${I("droplets", 136, 42, 24, { id: "d1", c: "ca", st: "opacity:0" })}${I("droplets", 170, 42, 24, { id: "d2", c: "ca", st: "opacity:0" })}${I("droplets", 136, 92, 24, { id: "d3", c: "ca", st: "opacity:0" })}${I("droplets", 170, 92, 24, { id: "d4", c: "ca", st: "opacity:0" })}
    ${T(167, 52, "HABIS", { id: "hb", c: "tb td" })}${T(167, 146, "Rak toko")}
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
    ${T(267, 83, "Rp10rb", { id: "r0", c: "tb", st: "opacity:0" })}${T(267, 83, "Rp20rb", { id: "r1", c: "tb", st: "opacity:0" })}${T(267, 83, "Rp40rb", { id: "r2", c: "tb" })}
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
    ${bill(26, 52)}${T(43, 96, "Rp100rb", { c: "tb" })}${T(43, 112, "uang yang sama")}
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
    <rect x="34" y="8" width="10" height="10" rx="2" class="fm"/>${T(50, 17, "pokok", { a: "start" })}<rect x="116" y="8" width="10" height="10" rx="2" class="fa"/>${T(132, 17, "bunga", { a: "start" })}`,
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
    ${["Kredit", "Belanja", "Inflasi"].map((l, n) => `<g data-a="s${n}" style="transform-origin:bottom;transform:scaleY(.45)"><rect x="${157 + n * 54}" y="34" width="28" height="74" rx="5" class="fa"/></g>${T(171 + n * 54, 128, l)}`).join("")}
    ${I("trending-down", 218, 8, 22, { id: "dn", c: "cd" })}${ground(108)}`,
    a: [K("nd", "transform", [[.12, "rotate(-55deg)"], [.4, "rotate(55deg)"]]), ...[0, 1, 2].flatMap(n => [K("s" + n, "transform", [[.36 + n * .06, "scaleY(1)"], [.66 + n * .06, "scaleY(.45)"]])]), ...pop("dn", .74, .84)] };

  S.kaca = { d: 6, cap: "Uang muka 20%, sisanya utang. Harga rumah naik 10%: modalmu naik 50%. Turun 20%: modalmu habis.", svg: () => `
    <rect x="34" y="48" width="56" height="78" class="fm"/><rect x="34" y="30" width="56" height="18" class="fa"/>
    <g data-a="gn" style="transform-origin:bottom"><rect x="34" y="21" width="56" height="9" class="fu"/></g>
    ${T(62, 14, "Harga +10%", { c: "tb" })}${T(62, 144, "Modal +50%", { id: "l1", c: "tu tb" })}
    <rect x="230" y="48" width="56" height="78" class="fm"/>
    <g data-a="ls" style="transform-origin:bottom;transform:scaleY(0)"><rect x="230" y="30" width="56" height="18" class="fa"/></g>
    <rect x="230" y="30" width="56" height="18" class="ghost"/>
    ${T(258, 14, "Harga −20%", { c: "tb" })}${T(258, 144, "Modal habis", { id: "l2", c: "td tb" })}
    <rect x="116" y="62" width="10" height="10" rx="2" class="fa"/>${T(132, 71, "modalmu", { a: "start" })}
    <rect x="116" y="84" width="10" height="10" rx="2" class="fm"/>${T(132, 93, "utang KPR", { a: "start" })}`,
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
    <path data-a="wv" class="ln lacc thick" ${DR} d="M20 90C45 90 55 34 85 34S125 112 150 112 195 34 220 34 260 112 285 112C292 112 298 105 302 96"/>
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
    ${T(160, 22, "1 dolar = Rp15.000", { id: "k0", c: "tb", st: "opacity:0" })}${T(160, 22, "1 dolar = Rp16.000", { id: "k1", c: "tb" })}`,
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
    <g data-a="pt"><rect x="126" y="20" width="88" height="26" rx="8" class="tagb"/>${T(170, 38, "lebih mahal", { c: "td tb" })}</g>`,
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
    <svg x="0" y="0" width="320" height="120" viewBox="0 0 320 120">${[38, 100, 160, 220].map((r, n) => `<circle data-a="r${n}" cx="58" cy="78" r="${r}" class="ring"/>`).join("")}</svg>
    <circle data-a="st" cx="58" cy="78" r="8" class="dot"/>
    ${RP.map(([x, l], n) => I("user", x - 13, 62, 26, { id: "p" + n, c: "ca" }) + (l ? T(n === 3 ? 276 : x, 138, l) : "")).join("")}`,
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
    ${T(66, 36, "+ bunga", { id: "t1", c: "td tb" })}${T(130, 55, "+ denda", { id: "t2", c: "td tb" })}${T(232, 72, "+ pinjam lagi", { a: "end", id: "t3", c: "td tb" })}`,
    a: [K("ball", "transform", [[.04, "translate(-222px,-66px) scale(.3) rotate(-540deg)"], [.76, "translate(0px,0px) scale(1) rotate(0deg)"]], "cubic-bezier(.4,0,.6,1)"), ...pop("t1", .3, .38), ...pop("t2", .46, .54), ...pop("t3", .62, .7)] };

  S.pajak = { d: 5, cap: "Setiap belanja, sebagian harga mengalir ke kas negara lewat pajak.", svg: () => `
    <rect x="22" y="10" width="100" height="132" rx="10" class="fc"/>
    ${T(72, 32, "Harga barang")}${T(72, 52, "Rp100rb", { c: "tb" })}<path class="lm dash" d="M34 64H110M34 112H110"/>${T(72, 130, "Bayar Rp111rb", { c: "tb" })}
    <g data-a="ch"><rect x="220" y="94" width="88" height="26" rx="13" class="fa"/>${T(264, 112, "PPN Rp11rb", { c: "tb dark" })}</g>
    ${I("building-2", 240, 28, 48)}${T(264, 20, "Negara", { c: "tb" })}<path class="lm dash" d="M130 98H210"/>`,
    a: [K("ch", "transform", [[.2, "translate(-192px,-20px)"], [.56, "translate(0px,0px)"]]), ...fadeIn("ch", .1, .18)] };

  S.saham = { d: 6, cap: "Satu lembar saham adalah sepotong kecil perusahaan. Kalau untung, sebagian dibagi sebagai dividen.", svg: () => `
    <circle cx="90" cy="72" r="46" class="fc"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = -Math.PI / 2 + k * Math.PI / 4; return `<path class="lm" d="M90 72L${(90 + 46 * Math.cos(a)).toFixed(1)} ${(72 + 46 * Math.sin(a)).toFixed(1)}"/>`; }).join("")}
    <path data-a="sl" class="fa" style="transform:translate(100px,8px)" d="M90 72 90 26A46 46 0 0 1 122.5 39.5Z"/>
    ${T(90, 140, "Perusahaan", { c: "tb" })}${I("user", 242, 52, 38)}${T(261, 112, "Kamu, pemilik kecil")}
    ${coin(230, 131, 8, { id: "dv" })}${T(243, 135, "dividen", { id: "dl", a: "start" })}`,
    a: [K("sl", "transform", [[.12, "translate(0px,0px)"], [.42, "translate(100px,8px)"]]), K("dv", "transform", [[.56, "translate(-120px,-40px)"], [.76, "translate(0px,0px)"]]), ...fadeIn("dv", .56, .6), ...pop("dl", .76, .84)] };

  S.obligasi = { d: 6, cap: "Obligasi: kamu meminjamkan uang, dibayar bunga (kupon) rutin, dan pokoknya kembali di akhir.", svg: () => `
    ${I("user", 16, 18, 38)}${T(35, 74, "Kamu")}${I("landmark", 246, 14, 44)}${T(314, 74, "Negara / perusahaan", { a: "end" })}
    <path class="lm dash" d="M66 38H234"/>
    <g data-a="pk"><rect x="20" y="96" width="82" height="28" rx="8" class="fa"/>${T(61, 114.5, "Pokok", { c: "tb dark" })}</g>
    ${[0, 1, 2].map(n => coin(124 + n * 24, 104, 9, { id: "k" + n })).join("")}${T(148, 132, "kupon", { id: "kl" })}`,
    a: [K("pk", "transform", [[.02, "translate(46px,-72px)"], [.18, "translate(128px,-72px)"], [.72, "translate(128px,-72px)"], [.92, "translate(0px,0px)"]]), K("pk", "opacity", [[.17, 1], [.22, 0], [.7, 0], [.74, 1]]),
      ...[0, 1, 2].flatMap(n => [K("k" + n, "transform", [[.26 + n * .13, `translate(${98 - n * 24}px,-66px)`], [.32 + n * .13, "translate(0px,-66px)"], [.4 + n * .13, "translate(0px,0px)"]]), ...fadeIn("k" + n, .26 + n * .13, .29 + n * .13)]), ...pop("kl", .38, .46)] };

  S.iou = { d: 6, cap: "Kamu meminjamkan uang, temanmu memberi catatan: aku utang kamu Rp50.000.", svg: () => `
    ${I("user", 16, 46, 40)}${T(36, 104, "Kamu")}${I("user", 264, 46, 40, { c: "ca" })}${T(284, 104, "Temanmu")}
    <path class="lm dash" d="M70 38H210"/>${bill(218, 29, { id: "bl" })}
    <g data-a="nt"><rect x="70" y="66" width="122" height="52" rx="8" class="tagb"/>${T(131, 87, "Aku utang kamu", { c: "tb" })}${T(131, 106, "Rp50.000")}</g>`,
    a: [K("bl", "transform", [[.06, "translateX(-146px)"], [.34, "translateX(0px)"]]), ...fadeIn("bl", .04, .1), K("nt", "transform", [[.44, "translateX(58px)"], [.74, "translateX(0px)"]]), ...fadeIn("nt", .44, .52)] };

  S.pecah = { d: 6, cap: "Negara butuh Rp1 triliun. Utangnya dibagi jadi 1 juta surat seharga Rp1 juta, jadi banyak orang bisa ikut meminjamkan.", svg: () => `
    ${I("landmark", 38, 26, 44)}${T(60, 90, "Negara", { c: "tb" })}${T(60, 106, "butuh Rp1 triliun", { c: "td" })}${I("circle-check", 80, 18, 20, { id: "ok", c: "cu" })}
    ${[...Array(8)].map((_, n) => { const x = 136 + (n % 4) * 45, y = 18 + (n >> 2) * 44; return `${I("user", x, y, 24)}${I("file-text", x + 24, y + 9, 15, { id: "n" + n, c: "ca" })}`; }).join("")}
    ${T(223, 116, "1 juta surat utang", { c: "tb" })}${T(223, 132, "masing-masing Rp1 juta")}`,
    a: [...[...Array(8)].flatMap((_, n) => { const x = 136 + (n % 4) * 45, y = 18 + (n >> 2) * 44; return [K("n" + n, "transform", [[.08 + n * .06, `translate(${92 - x - 24}px,${50 - y - 9}px)`], [.26 + n * .06, "translate(0px,0px)"]]), ...fadeIn("n" + n, .08 + n * .06, .13 + n * .06)]; }), ...pop("ok", .74, .84)] };

  S.ikat = { d: 5, cap: "Bond artinya ikatan. Peminjam terikat pada janjinya untuk membayar.", svg: () => `
    ${T(160, 26, "bond = ikatan", { c: "tb" })}
    ${I("landmark", 30, 48, 48)}${T(54, 116, "Peminjam", { c: "tb" })}${I("file-text", 242, 48, 48, { c: "ca" })}${T(266, 116, "Janji membayar", { c: "tb" })}
    <path data-a="l1" class="ln lacc" ${DR} d="M88 72H136"/><path data-a="l2" class="ln lacc" ${DR} d="M232 72H184"/>
    ${I("link", 144, 56, 32, { id: "lk", c: "ca" })}`,
    a: [...draw("l1", .1, .4), ...draw("l2", .1, .4), ...pop("lk", .4, .54)] };

  S.tempo = { d: 7, cap: "Hari ini kamu meminjamkan Rp1 juta. Setiap tahun kamu menerima kupon, dan di tahun ke-3 pokoknya kembali.", svg: () => `
    <path class="lm" d="M20 88H300"/>${[0, 1, 2, 3].map(n => `<circle cx="${50 + n * 74}" cy="88" r="4" class="dot"/>`).join("")}
    ${T(50, 110, "Hari ini", { c: "tb" })}${[1, 2, 3].map(n => T(50 + n * 74, 110, "Tahun " + n, { c: "tb" })).join("")}
    ${T(50, 128, "kamu pinjamkan")}${T(272, 128, "pokok kembali", { id: "pl", c: "tu tb" })}
    <g data-a="p0"><rect x="10" y="44" width="80" height="26" rx="8" class="tagb"/>${T(50, 61.5, "Rp1 juta", { c: "tb" })}</g>
    ${[1, 2, 3].map(n => coin(50 + n * 74, 62, 10, { id: "c" + n })).join("")}${[1, 2].map(n => T(50 + n * 74, 128, "kupon", { id: "t" + n })).join("")}
    <g data-a="p1"><rect x="232" y="16" width="80" height="26" rx="8" class="fa"/>${T(272, 33.5, "Rp1 juta", { c: "tb dark" })}</g>`,
    a: [...pop("p0", .04, .14), ...[1, 2].flatMap(n => [...pop("c" + n, .1 + n * .15, .2 + n * .15), ...fadeIn("t" + n, .14 + n * .15, .2 + n * .15)]), ...pop("c3", .55, .65), ...pop("p1", .68, .78), ...fadeIn("pl", .72, .8)] };

  S.rapor = { d: 6, cap: "Peminjam dengan rapor bagus cukup membayar bunga kecil. Yang rapornya jelek harus menawarkan bunga besar, karena risiko gagal bayarnya lebih tinggi.", svg: () => `
    ${I("building-2", 60, 16, 40)}${T(80, 76, "Rapor bagus", { c: "tb" })}${I("circle-check", 102, 10, 20, { id: "ok", c: "cu" })}
    ${coin(80, 98, 9, { id: "a" })}${T(80, 128, "bunga kecil", { id: "la", c: "tu" })}
    <path class="lm dash" d="M160 14V132"/>
    ${I("building-2", 220, 16, 40)}${T(240, 76, "Rapor jelek", { c: "tb" })}${I("triangle-alert", 262, 10, 20, { id: "no", c: "cd" })}
    ${[0, 1, 2].map(n => coin(216 + n * 24, 98, 9, { id: "b" + n })).join("")}${T(240, 128, "bunga besar", { id: "lb", c: "td tb" })}`,
    a: [...pop("ok", .08, .16), ...pop("a", .2, .3), ...fadeIn("la", .28, .36), ...pop("no", .42, .5), ...[0, 1, 2].flatMap(n => pop("b" + n, .54 + n * .08, .62 + n * .08)), ...fadeIn("lb", .76, .84)] };
  S.duluan = { d: 6, cap: "Perusahaan membayar pemegang obligasi lebih dulu. Pemegang saham mendapat sisanya, kalau ada.", svg: () => `
    ${I("building-2", 22, 46, 48)}${T(46, 112, "Perusahaan", { c: "tb" })}
    <path class="lm dash" d="M80 62 128 42M80 80 128 100"/>
    ${I("user", 160, 24, 32, { c: "ca" })}${T(202, 38, "Pemegang obligasi", { a: "start", c: "tb" })}${T(202, 54, "dibayar dulu", { a: "start", id: "l1", c: "tu" })}
    ${I("user", 160, 84, 32)}${T(202, 98, "Pemegang saham", { a: "start", c: "tb" })}${T(202, 114, "dapat sisanya", { a: "start", id: "l2" })}
    ${coin(146, 40, 9, { id: "a" })}${coin(146, 102, 9, { id: "b" })}`,
    a: [K("a", "transform", [[.08, "translate(-64px,26px)"], [.3, "translate(0px,0px)"]]), ...fadeIn("a", .08, .12), ...fadeIn("l1", .3, .38), K("b", "transform", [[.48, "translate(-64px,-26px)"], [.7, "translate(0px,0px)"]]), ...fadeIn("b", .48, .52), ...fadeIn("l2", .7, .78)] };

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

  const TOYS = ["gamepad-2", "puzzle", "dices", "bike", "rocket"];
  S.pilihan = { d: 5, cap: "Mainan yang kamu mau ada lima, uangnya cukup untuk satu. Memilih satu berarti melepas yang lain.", svg: () => `
    ${I("wallet", 14, 42, 42)}${T(35, 108, "Rp100rb", { c: "tb" })}
    ${TOYS.map((ic, n) => `<g data-a="m${n}"${n ? ` style="opacity:.3"` : ""}><rect x="${84 + n * 46}" y="42" width="40" height="52" rx="12" class="fc"/>${I(ic, 92 + n * 46, 56, 24, { c: "ca" })}</g>`).join("")}
    ${I("circle-check", 112, 32, 22, { id: "ok", c: "cu" })}${T(219, 116, "yang dilepas", { id: "lp", c: "td tb" })}`,
    a: [...[1, 2, 3, 4].map(n => K("m" + n, "opacity", [[.36 + n * .03, 1], [.46 + n * .03, .3]])), ...pop("ok", .28, .38), ...fadeIn("lp", .58, .68)] };

  // rak mainan: lima yang dimau, uangnya cukup untuk satu
  const RAK = ["mobil", "bola", "rocket", "bot", "layangan"];
  S.rak = { d: 5, cap: "Mainan yang kamu mau ada lima, uangnya cukup untuk satu.", svg: () => `
    <rect x="14" y="76" width="292" height="10" rx="5" fill="#c4b5fd" stroke="#3b2560" stroke-width="2.5"/><path d="M52 86v12h12M268 86v12h-12" fill="none" stroke="#3b2560" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${RAK.map((ic, n) => I(ic, 21 + n * 58, 28, 46, { id: "m" + n, st: n === 2 ? "" : "opacity:.35" })).join("")}
    ${I("circle-check", 168, 12, 24, { id: "ok" })}
    ${coin(160, 120, 19, { id: "kn" })}`,
    a: [...RAK.flatMap((_, n) => [K("m" + n, "transform", [[.03 + n * .06, "translateY(-30px)"], [.12 + n * .06, "translateY(0px)"]], BOUNCE), K("m" + n, "opacity", [[.03 + n * .06, 0], [.08 + n * .06, 1], ...(n === 2 ? [] : [[.62, 1], [.72, .35]])])]), ...pop("kn", .42, .52), ...pop("ok", .58, .68)] };

  // udara di mana-mana, barang lain terbatas
  S.udara = { d: 5, cap: "Udara ada di mana-mana, jadi gratis. Barang lain jumlahnya terbatas.", svg: () => `
    ${[[18, 34, 44], [56, 12, 38], [84, 40, 44]].map(([x, y, s], n) => I("awan", x, y, s, { id: "w" + n })).join("")}
    ${T(74, 104, "Udara", { c: "tb" })}<rect x="42" y="113" width="64" height="24" rx="8" class="tagb"/>${T(74, 129, "gratis", { id: "pw", c: "tb tu" })}
    ${I("mobil", 218, 28, 56, { id: "dm" })}
    ${T(246, 104, "Barang lain", { c: "tb" })}<rect x="205" y="113" width="82" height="24" rx="8" class="tagb"/>${T(246, 129, "terbatas", { id: "pd", c: "tb td" })}`,
    a: [...[0, 1, 2].flatMap(n => [...pop("w" + n, .04 + n * .07, .14 + n * .07)]), ...pop("pw", .32, .42), ...pop("dm", .46, .56), ...pop("pd", .64, .74)] };

  S.lepas = { d: 5, cap: "Sabtu ini kamu bisa main atau jaga toko dan dapat upah. Kamu memilih main, jadi upahnya kamu lepas.", svg: () => `
    ${I("calendar", 14, 42, 42)}${T(35, 108, "Sabtu", { c: "tb" })}
    <rect x="90" y="26" width="96" height="88" rx="12" class="fc"/>${I("gamepad-2", 122, 44, 32, { c: "ca" })}${T(138, 98, "Main", { c: "tb" })}
    <g data-a="cb" style="opacity:.42"><rect x="206" y="26" width="96" height="88" rx="12" class="fc"/>${I("store", 240, 34, 28, { c: "ca" })}${T(254, 82, "Jaga toko", { c: "tb" })}${T(254, 102, "+Rp50rb", { c: "tb tu" })}</g>
    ${I("circle-check", 172, 16, 24, { id: "ok", c: "cu" })}${T(254, 134, "yang dilepas", { id: "lp", c: "td tb" })}`,
    a: [K("cb", "opacity", [[.38, 1], [.5, .42]]), ...pop("ok", .32, .42), ...pop("lp", .52, .62)] };

  S.digital = { d: 5, cap: "Uang digital: angka berpindah dari satu rekening ke rekening lain, tanpa selembar kertas pun.", svg: () => `
    ${I("smartphone", 28, 30, 56)}${I("qr-code", 186, 46, 30)}${I("store", 240, 34, 56)}
    ${T(56, 112, "Saldo: Rp50rb", { id: "s0", st: "opacity:0" })}${T(56, 112, "Saldo: Rp35rb", { id: "s1", c: "tb" })}${T(254, 112, "Penjual +Rp15rb", { id: "pj", c: "tu tb" })}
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
    ${T(234, 96, "Rp19.000 T", { id: "v0", c: "tb", st: "opacity:0" })}${T(234, 96, "Rp21.000 T", { id: "v1", c: "tb" })}`,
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
    <rect x="14" y="20" width="98" height="32" rx="10" class="tagb"/>${T(63, 41, "Rp80rb/kg", { id: "p0", c: "tb", st: "opacity:0" })}${T(63, 41, "Rp40rb/kg", { id: "p1", c: "tb" })}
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
    ${T(72, 38, "Penabung", { c: "tb" })}<rect x="26" y="46" width="92" height="74" rx="5" class="ghost"/><g data-a="sv" style="transform-origin:bottom;transform:scaleY(.95)"><rect x="26" y="46" width="92" height="74" rx="5" class="fa"/></g>
    ${T(72, 140, "daya beli ≈ Rp9,5 jt", { id: "l1", c: "td tb" })}
    ${T(248, 38, "Peminjam", { c: "tb" })}<rect x="202" y="46" width="92" height="74" rx="5" class="ghost"/><g data-a="db" style="transform-origin:bottom;transform:scaleY(.95)"><rect x="202" y="46" width="92" height="74" rx="5" class="fm"/></g>
    ${T(248, 140, "utang lebih ringan", { id: "l2", c: "tu tb" })}${T(72, 88, "Rp10 jt", { c: "tb dark" })}${T(248, 88, "utang Rp10 jt", { c: "tb" })}${ground(120)}`,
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
    <g data-a="pl"><rect x="119" y="117" width="190" height="26" rx="13" class="fa"/>${T(214, 134.5, "dijamin s.d. Rp2 miliar", { c: "tb dark" })}</g>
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
    ${I("factory", 98, 34, 50)}${T(123, 98, "Mesin tenun", { c: "tb" })}
    ${[0, 1, 2, 3].map(n => I("package", 192 + n * 28, 50, 24, { id: "k" + n, c: "ca" })).join("")}${T(248, 98, "kain makin murah", { id: "km", c: "tu tb" })}${ground(84)}`,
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
    ${T(124, 143, "guncangan", { id: "gt", c: "td" })}`,
    a: [...draw("rd", .04, .74), ...pop("k0", .22, .3), ...pop("k1", .44, .52), ...pop("k2", .62, .7), ...fadeIn("gt", .3, .38)] };

  const MN = [["Thailand", 14, "Juli 1997"], ["Indonesia", 116, ""], ["Korea Sel.", 218, ""]];
  S.menular = { d: 6, cap: "Juli 1997 Thailand melepas patokan baht. Investor panik menarik uang dari negara tetangga yang terlihat mirip, dan krisis menjalar.", svg: () => `
    ${MN.map(([l, x, t], n) => `<rect x="${x}" y="44" width="88" height="56" rx="12" class="fc"/><rect data-a="r${n}" x="${x}" y="44" width="88" height="56" rx="12" class="rec"/>${T(x + 44, 77, l, { c: "tb" })}${t ? T(x + 44, 30, t, { c: "tb" }) : ""}
      ${coin(x + 16, 88, 7, { id: "c" + n, st: "opacity:0" })}${coin(x + 72, 88, 7, { id: "d" + n, st: "opacity:0" })}${I("trending-down", x + 32, 110, 24, { id: "t" + n, c: "cd" })}`).join("")}
    <path class="lm dash" d="M104 72H114M206 72H216"/>`,
    a: MN.flatMap((_, n) => [...fadeIn("r" + n, .1 + n * .24, .2 + n * .24), ...["c", "d"].flatMap((p, j) => [K(p + n, "transform", [[.1 + n * .24 + j * .04, "translateY(0px)"], [.26 + n * .24 + j * .04, "translateY(30px)"]]), K(p + n, "opacity", [[.1 + n * .24 + j * .04, 0], [.13 + n * .24 + j * .04, 1], [.22 + n * .24 + j * .04, 1], [.26 + n * .24 + j * .04, 0]])]), ...pop("t" + n, .2 + n * .24, .28 + n * .24)]) };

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
    <g data-a="bm" style="transform-box:view-box;transform-origin:160px 108px;transform:rotate(9deg)">
      <path class="ln" d="M38 108H282"/><rect x="42" y="84" width="100" height="24" rx="8" class="fa"/>${T(92, 101, "Suku bunga", { c: "tb dark" })}
      <rect x="178" y="84" width="100" height="24" rx="8" class="fc"/>${T(228, 101, "Harga obligasi", { c: "tb" })}
    </g>${I("trending-up", 84, 26, 24, { id: "u", c: "cu" })}${I("trending-down", 220, 46, 24, { id: "d", c: "cd" })}`,
    a: [K("bm", "transform", [[.14, "rotate(0deg)"], [.5, "rotate(9deg)"]]), ...pop("u", .5, .6), ...pop("d", .56, .66)] };

  S.utangdolar = { d: 6, cap: "Utangnya tetap 1 juta dolar, pendapatannya rupiah. Saat dolar naik dari Rp2.400 ke sekitar Rp16.000, utang dalam rupiah membengkak hampir tujuh kali.", svg: () => `
    <rect x="9" y="20" width="108" height="30" rx="10" class="tagb"/>${T(63, 40, "Utang $1 juta", { c: "tb" })}
    ${T(63, 76, "Rp2.400 per $", { id: "k0", st: "opacity:0" })}${T(63, 76, "Rp16.000 per $", { id: "k1", c: "td tb" })}${T(63, 92, "1997–1998")}
    <rect x="150" y="104" width="50" height="18" rx="4" class="fm"/>${T(175, 140, "Pendapatan")}
    <g data-a="ut" style="transform-origin:bottom"><rect x="232" y="4" width="50" height="118" rx="4" class="fd"/></g>${T(257, 140, "Utang (Rp)", { c: "td tb" })}${ground(122)}`,
    a: [...swap(["k0", "k1"], [.5]), K("ut", "transform", [[.14, "scaleY(.15)"], [.66, "scaleY(1)"]])] };

  const HS = [["pickaxe", "Bijih mentah", 20], ["factory", "Smelter", 52], ["package", "Barang olahan", 96]];
  S.hilir = { d: 6, cap: "Hilirisasi: bahan mentah diolah dulu di dalam negeri, supaya nilai tambahnya tinggal di sini.", svg: () => `
    ${HS.map(([ic, l, h], n) => `${I(ic, 30 + n * 100, 10, 34, { id: "i" + n, c: n ? "ca" : "" })}${T(47 + n * 100, 60, l, { c: "tb" })}<g data-a="v${n}" style="transform-origin:bottom"><rect x="${30 + n * 100}" y="${126 - h * .6}" width="34" height="${h * .6}" rx="4" class="fu"/></g>${n < 2 ? `<path class="lm dash" d="M${74 + n * 100} 28H${120 + n * 100}"/>` : ""}`).join("")}
    ${T(160, 144, "nilai jualnya")}${ground(126)}`,
    a: HS.flatMap((_, n) => [...pop("i" + n, .06 + n * .22, .14 + n * .22), K("v" + n, "transform", [[.1 + n * .22, "scaleY(0)"], [.22 + n * .22, "scaleY(1)"]])]) };

  // ---------- Go Deeper: dasar, mikro, pasar ----------
  S.langka = { d: 5, cap: "Yang berlimpah seperti air cenderung murah. Yang langka seperti berlian jadi mahal, walau tidak lebih penting untuk hidup.", svg: () => `
    ${[0, 1, 2, 3, 4, 5].map(n => I("air", 26 + (n % 3) * 30, 26 + Math.floor(n / 3) * 32, 24, { id: "w" + n, c: "ca" })).join("")}
    ${T(66, 102, "Air: berlimpah", { c: "tb" })}<rect x="36" y="112" width="60" height="24" rx="8" class="tagb"/>${T(66, 128, "murah", { id: "pw", c: "tb tu" })}
    ${T(160, 66, "vs")}
    ${I("sparkles", 214, 34, 40, { id: "dm", c: "ca" })}
    ${T(234, 102, "Berlian: langka", { c: "tb" })}<rect x="204" y="112" width="60" height="24" rx="8" class="tagb"/>${T(234, 128, "mahal", { id: "pd", c: "tb td" })}`,
    a: [...[0, 1, 2, 3, 4, 5].flatMap(n => pop("w" + n, .04 + n * .05, .12 + n * .05)), ...pop("dm", .42, .54), ...pop("pw", .6, .7), ...pop("pd", .66, .76)] };

  S.runmanhattan = { d: 6, cap: "1667: Belanda memilih Pulau Run karena pala saat itu sangat langka. Nilai bisa berubah: Manhattan kini jadi pusat New York.", svg: () => `
    <ellipse cx="80" cy="106" rx="58" ry="12" class="fc"/>${I("sprout", 64, 64, 32, { c: "cu" })}${T(80, 136, "Pulau Run", { c: "tb" })}
    ${I("circle-check", 102, 46, 20, { id: "ck", c: "cu" })}${T(80, 36, "dipilih Belanda", { id: "lb" })}
    <ellipse cx="240" cy="106" rx="58" ry="12" class="fc"/>
    <g data-a="bd" style="transform-origin:bottom"><rect x="212" y="58" width="16" height="42" rx="2" class="fm"/><rect x="232" y="38" width="16" height="62" rx="2" class="fa"/><rect x="252" y="66" width="16" height="34" rx="2" class="fm"/></g>
    ${T(240, 136, "Manhattan", { c: "tb" })}
    ${T(160, 20, "1667", { id: "y0", c: "tb", st: "opacity:0" })}${T(160, 20, "Kini", { id: "y1", c: "tb" })}`,
    a: [...pop("ck", .12, .22), ...fadeIn("lb", .16, .26), ...swap(["y0", "y1"], [.5]), K("bd", "transform", [[.5, "scaleY(.15)"], [.78, "scaleY(1)"]])] };

  // versi Inggris memakai tiga adegan ini (lihat "anim" di learn.en.js)
  S.matahari = { d: 5, cap: "Sinar matahari cukup untuk semua orang, jadi gratis. Mainan terbatas, jadi harus memilih.", svg: () => `
    ${I("sun", 54, 1, 40, { id: "mt" })}${I("users-round", 43, 37, 62, { id: "or" })}
    ${T(74, 114, "Sinar matahari", { c: "tb" })}<rect x="42" y="121" width="64" height="24" rx="8" class="tagb"/>${T(74, 137, "gratis", { id: "pw", c: "tb tu" })}
    ${I("mobil", 216, 36, 60, { id: "dm" })}
    ${T(246, 114, "Mainan", { c: "tb" })}<rect x="205" y="121" width="82" height="24" rx="8" class="tagb"/>${T(246, 137, "terbatas", { id: "pd", c: "tb td" })}`,
    a: [...pop("mt", .03, .13), ...pop("or", .16, .26), ...pop("pw", .32, .42), ...pop("dm", .46, .56), ...pop("pd", .64, .74)] };
  S.palalangka = { d: 5, cap: "Dulu pala cuma tumbuh di beberapa pulau kecil, jadi harganya mahal sekali.", svg: () => `
    ${I("pala", 32, 12, 72, { id: "pl" })}${T(68, 100, "Pala", { c: "tb" })}<g data-a="hg"><rect x="11" y="110" width="114" height="26" rx="8" class="tagb"/>${T(68, 127, "mahal sekali", { c: "tb td" })}</g>
    ${I("pulau", 136, 46, 54, { id: "p1" })}${I("pulau", 193, 14, 54, { id: "p2" })}${I("pulau", 250, 46, 54, { id: "p3" })}${T(220, 127, "cuma tumbuh di sini", { id: "tx" })}`,
    a: [...pop("pl", .03, .13), ...pop("p1", .2, .29), ...pop("p2", .27, .36), ...pop("p3", .34, .43), ...fadeIn("tx", .4, .5), ...pop("hg", .6, .7)] };
  S.pulaumanhattan = { d: 6, cap: "Dulu Belanda memilih pulau pala yang kecil dan melepas Manhattan, yang sekarang jadi pusat kota New York.", svg: () => `
    ${I("pulau", 42, 20, 72, { id: "pu" })}${I("circle-check", 112, 20, 24, { id: "ck" })}${T(80, 116, "Pulau pala", { c: "tb" })}${T(80, 133, "dipilih Belanda", { id: "lb" })}
    <ellipse cx="240" cy="88" rx="56" ry="11" class="fc"/><g data-a="bd" style="transform-origin:bottom"><rect x="208" y="42" width="18" height="44" rx="2" class="fm"/><rect x="231" y="20" width="18" height="68" rx="2" class="fa"/><rect x="254" y="50" width="18" height="36" rx="2" class="fm"/></g>
    ${T(240, 116, "Manhattan", { c: "tb" })}${T(240, 133, "sekarang New York", { id: "ny" })}`,
    a: [...pop("pu", .03, .13), ...pop("ck", .2, .3), ...fadeIn("lb", .24, .34), K("bd", "transform", [[.48, "scaleY(.15)"], [.74, "scaleY(1)"]]), ...fadeIn("ny", .7, .8)] };

  S.oikos = { d: 5, cap: "Oikos (rumah tangga) + nomos (pengelolaan) = oikonomia, mengurus rumah tangga. Dari situ lahir kata ekonomi.", svg: () => `
    ${I("house", 24, 30, 40, { id: "h" })}${T(44, 92, "oikos", { c: "tb" })}${T(44, 108, "rumah tangga")}
    ${T(104, 62, "+", { c: "big", id: "pl" })}
    ${I("scroll-text", 132, 30, 40, { id: "sc" })}${T(152, 92, "nomos", { c: "tb" })}${T(152, 108, "pengelolaan")}
    ${T(204, 62, "=", { c: "big", id: "eq" })}
    <g data-a="rs"><rect x="224" y="34" width="84" height="44" rx="12" class="fa"/>${T(266, 61, "ekonomi", { c: "tb dark" })}${T(266, 100, "mengurus")}${T(266, 114, "rumah tangga")}</g>`,
    a: [...pop("h", .04, .14), ...fadeIn("pl", .16, .22), ...pop("sc", .22, .32), ...fadeIn("eq", .36, .42), ...pop("rs", .44, .56)] };

  const RN = [["Yunani kuno", "rumah"], ["1615", "negara"], ["1890", "economics"], ["1932", "memilih"]];
  S.rumahnegara = { d: 6, cap: "Dari mengurus rumah tangga, ilmu ini meluas jadi mengurus negara, lalu jadi ilmu tentang memilih di tengah kelangkaan.", svg: () => `
    ${I("house", 28, 14, 36)}${T(46, 66, "Rumah tangga", { c: "tb" })}${I("landmark", 256, 14, 36, { id: "lm" })}${T(274, 66, "Negara", { c: "tb" })}
    <path data-a="ar" class="lm" ${DR} d="M76 32H246"/>
    <path class="lm" d="M40 104H280"/>
    ${RN.map(([y, l], n) => `<g data-a="d${n}"><circle cx="${40 + n * 80}" cy="104" r="5" class="${n === 3 ? "fa" : "dot"}"/>${T(40 + n * 80, 124, y, { c: "tb" })}${T(40 + n * 80, 138, l)}</g>`).join("")}`,
    a: [...draw("ar", .08, .5), ...pop("lm", .46, .56), ...RN.flatMap((_, n) => pop("d" + n, .1 + n * .16, .2 + n * .16))] };

  S.temu = { d: 5, cap: "Harga pasar terbentuk di titik temu: jumlah yang ingin dibeli sama dengan jumlah yang ingin dijual.", svg: () => `
    <path class="lm" d="M40 14V124H292"/>${T(46, 14, "Harga", { a: "start" })}${T(166, 142, "Jumlah barang")}
    <path data-a="dd" class="ln lacc" ${DR} d="M60 30 260 116"/><path data-a="ss" class="ln" ${DR} d="M60 116 260 30"/>
    ${T(264, 120, "Demand", { a: "start" })}${T(264, 32, "Supply", { a: "start" })}
    <path data-a="gd" class="lm dash" d="M40 73H160V124"/>
    <g data-a="pt"><circle cx="160" cy="73" r="7" class="ring"/><circle cx="160" cy="73" r="3" class="dot"/></g>
    ${T(160, 46, "titik temu", { id: "lb", c: "tb" })}`,
    a: [...draw("dd", .05, .45), ...draw("ss", .05, .45), ...fadeIn("gd", .5, .6), ...pop("pt", .52, .62), ...pop("lb", .6, .7)] };

  S.koinmenipis = { d: 6, cap: "Tahun 301: logam koin dikurangi, harga dipatok. Pedagang menyembunyikan barang dan pasar gelap tumbuh.", svg: () => `
    ${T(160, 18, "Romawi, tahun 301", { c: "tb" })}
    <g data-a="cn" style="transform:scale(.6)">${coin(60, 62, 22)}</g>${T(60, 112, "Logam koin")}${T(60, 126, "dikurangi")}
    <rect x="114" y="46" width="92" height="30" rx="10" class="tagb"/>${T(160, 66, "harga maks", { c: "tb" })}${I("lock", 196, 32, 20, { id: "lk", c: "cd" })}
    ${T(160, 112, "Harga dipatok")}${T(160, 126, "1.000+ barang")}
    <rect x="228" y="34" width="70" height="60" rx="8" class="fc"/>
    ${I("package", 236, 40, 22, { id: "p0", c: "ca", st: "opacity:0" })}${I("package", 266, 40, 22, { id: "p1", c: "ca", st: "opacity:0" })}${I("package", 236, 66, 22, { id: "p2", c: "ca", st: "opacity:0" })}${I("package", 266, 66, 22, { id: "p3", c: "ca", st: "opacity:0" })}
    ${I("eye-off", 251, 52, 22, { id: "ey", c: "cd" })}${T(263, 112, "Barang")}${T(263, 126, "disembunyikan")}`,
    a: [K("cn", "transform", [[.06, "scale(1)"], [.32, "scale(.6)"]]), ...pop("lk", .34, .44), ...[0, 1, 2, 3].flatMap(n => fadeOut("p" + n, .5 + n * .05, .56 + n * .05)), ...pop("ey", .76, .86)] };

  S.mengalir = { d: 6, cap: "Harga dunia melonjak, harga dalam negeri dipatok: minyak goreng mengalir ke tempat yang mau membayar lebih mahal.", svg: () => `
    ${I("factory", 14, 50, 40)}${T(34, 108, "Produsen", { c: "tb" })}
    <path class="lm dash" d="M60 62C120 62 160 30 226 30M60 80C120 80 160 110 226 110"/>
    ${I("ship", 232, 12, 32)}${T(248, 60, "Ekspor: harga dunia")}
    ${I("store", 232, 92, 32)}${T(248, 140, "Dalam negeri: dipatok")}${T(290, 112, "HABIS", { id: "hb", c: "tb td" })}
    ${[0, 1, 2].map(n => `<g data-a="o${n}">${I("droplets", 274 + (n % 2) * 18, 6 + Math.floor(n / 2) * 18, 16, { c: "ca" })}</g>`).join("")}`,
    a: [...[0, 1, 2].flatMap(n => [K("o" + n, "transform", [[.06 + n * .14, `translate(${-216 - (n % 2) * 18}px,${58 - Math.floor(n / 2) * 18}px)`], [.14 + n * .14, `translate(${-130 - (n % 2) * 18}px,${30 - Math.floor(n / 2) * 18}px)`], [.24 + n * .14, "translate(0px,0px)"]]), ...fadeIn("o" + n, .06 + n * .14, .1 + n * .14)]), ...pop("hb", .7, .8)] };

  S.pala = { d: 6, cap: "VOC menguasai Banda dan menjadi satu-satunya penjual pala. Pasokan bisa ditahan, harga di Eropa tetap tinggi.", svg: () => `
    ${I("sprout", 24, 36, 40, { c: "cu" })}${T(44, 100, "Pala Banda", { c: "tb" })}
    <path class="lm dash" d="M72 56H130M190 56H244"/>
    ${I("crown", 140, 34, 40, { id: "cr", c: "ca" })}${T(160, 100, "Hanya VOC", { c: "tb" })}${I("lock", 170, 22, 20, { id: "lk", c: "cd" })}
    <g data-a="pr" style="transform-origin:bottom"><rect x="252" y="40" width="34" height="80" rx="4" class="fa"/></g>${T(269, 140, "Harga di Eropa")}
    ${I("trending-up", 290, 14, 20, { id: "up", c: "cu" })}${ground(120)}`,
    a: [...pop("cr", .12, .24), ...pop("lk", .3, .4), K("pr", "transform", [[.4, "scaleY(.3)"], [.72, "scaleY(1)"]]), ...pop("up", .74, .84)] };

  S.elastis = { d: 6, cap: "Harga sama-sama naik. Barang kebutuhan tetap dibeli (inelastis); barang yang bisa ditunda ditinggal pembeli (elastis).", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    ${I("wheat", 22, 14, 24, { c: "ca" })}${T(52, 31, "Beras, obat", { a: "start", c: "tb" })}${T(80, 52, "harga +20%", { id: "h1", c: "tb td" })}
    ${[0, 1, 2, 3].map(n => I("user", 22 + n * 30, 64, 24)).join("")}
    ${T(80, 112, "Inelastis", { c: "tb" })}${T(80, 128, "tetap dibeli")}
    ${I("party-popper", 178, 14, 24, { c: "ca" })}${T(208, 31, "Tiket konser", { a: "start", c: "tb" })}${T(240, 52, "harga +20%", { id: "h2", c: "tb td" })}
    ${[0, 1, 2, 3].map(n => I("user", 180 + n * 30, 64, 24, { id: n ? "e" + n : "", st: n ? "opacity:.15" : "" })).join("")}
    ${T(240, 112, "Elastis", { c: "tb" })}${T(240, 128, "banyak pembeli mundur")}`,
    a: [...pop("h1", .1, .2), ...pop("h2", .1, .2), ...[1, 2, 3].flatMap(n => fadeOut("e" + n, .3 + (3 - n) * .1, .4 + (3 - n) * .1, .15))] };

  S.zoom = { d: 5, cap: "Mikro melihat dari dekat: satu warung, satu keputusan. Makro melihat gambaran besar satu negara.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    ${I("store", 48, 34, 40)}${I("search", 76, 20, 30, { id: "sr", c: "ca" })}
    ${T(70, 100, "Mikro", { c: "tb" })}${T(70, 116, "dari dekat:")}${T(70, 130, "harga di warung")}
    ${I("earth", 216, 24, 48, { id: "gl", c: "ca" })}
    ${T(240, 100, "Makro", { c: "tb" })}${T(240, 116, "satu negara:")}${T(240, 130, "PDB, inflasi, bunga")}`,
    a: [K("sr", "transform", [[.06, "translate(50px,-16px)"], [.34, "translate(0px,0px)"]]), ...fadeIn("sr", .06, .14), ...pop("gl", .44, .58)] };

  const MB = [90, 70, 54, 40, 28, 18];
  S.marjinal = { d: 6, cap: "Tiap tambahan memberi manfaat makin kecil. Berhenti saat manfaat tambahan sudah lebih kecil dari biaya tambahannya.", svg: () => `
    ${T(40, 16, "Manfaat tiap jam tambahan", { a: "start", c: "tb" })}
    ${MB.map((h, n) => `<g data-a="b${n}" style="transform-origin:bottom"><rect x="${40 + n * 40}" y="${124 - h}" width="26" height="${h}" rx="4" class="${n < 3 ? "fa" : "fm"}"/></g>${T(53 + n * 40, 140, `jam ${n + 1}`)}`).join("")}
    <path data-a="cl" class="lbad dash" d="M30 79H292"/>${T(292, 72, "biaya tambahan", { a: "end", c: "td" })}
    ${T(173, 60, "berhenti", { id: "st", c: "tb" })}${ground(124)}`,
    a: [...MB.flatMap((_, n) => [K("b" + n, "transform", [[.04 + n * .07, "scaleY(0)"], [.14 + n * .07, "scaleY(1)"]])]), ...fadeIn("cl", .56, .66), ...pop("st", .72, .82)] };

  S.sunk = { d: 5, cap: "Uang tiket sudah hilang apa pun pilihanmu. Yang masih bisa diputuskan: dua jam ke depan dipakai untuk apa.", svg: () => `
    <g data-a="tk" style="opacity:.45"><rect x="20" y="40" width="80" height="40" rx="6" class="tagb"/>${T(60, 58, "Tiket", { c: "tb" })}${T(60, 72, "bioskop")}</g>
    ${I("circle-x", 88, 28, 22, { id: "cx", c: "cd" })}${T(60, 108, "Sudah keluar,")}${T(60, 122, "tak bisa kembali")}
    ${I("hourglass", 130, 40, 32)}${T(146, 108, "2 jam")}${T(146, 122, "ke depan")}
    ${I("frown", 198, 30, 22)}${T(226, 46, "nonton terus", { a: "start" })}
    ${I("smile", 198, 74, 22, { c: "cu" })}${T(226, 90, "pakai untuk", { a: "start" })}${T(226, 104, "hal lain", { a: "start" })}
    <rect data-a="rg" x="186" y="66" width="130" height="46" rx="10" class="ring"/>`,
    a: [K("tk", "opacity", [[.14, 1], [.32, .45]]), ...pop("cx", .26, .36), ...pop("rg", .62, .74)] };

  S.biaya = { d: 6, cap: "Biaya tetap dibayar berapa pun yang terjual. Biaya variabel ikut naik setiap kali produksi bertambah.", svg: () => `
    <rect x="30" y="8" width="12" height="12" rx="2" class="fm"/>${T(48, 18, "Biaya tetap: sewa, cicilan", { a: "start" })}
    <rect x="30" y="26" width="12" height="12" rx="2" class="fa"/>${T(48, 36, "Biaya variabel: bahan", { a: "start" })}
    ${[0, 1, 2, 3, 4].map(n => `<rect x="${60 + n * 44}" y="86" width="28" height="34" class="fm"/><g data-a="v${n}" style="transform-origin:bottom"><rect x="${60 + n * 44}" y="${86 - 12 * (n + 1)}" width="28" height="${12 * (n + 1)}" class="fa"/></g>`).join("")}
    ${T(160, 140, "makin banyak yang dibuat →")}${ground(120)}`,
    a: [0, 1, 2, 3, 4].map(n => K("v" + n, "transform", [[.12 + n * .1, "scaleY(0)"], [.24 + n * .1, "scaleY(1)"]])) };

  S.impas = { d: 6, cap: "Setiap gelas menyumbang Rp12.000 untuk menutup sewa Rp9 juta. Setelah 750 gelas, sisanya barulah untung.", svg: () => `
    ${T(160, 22, "Tiap gelas menyumbang Rp12.000", { c: "tb" })}
    <rect x="30" y="44" width="220" height="30" rx="6" class="fc"/>
    <g data-a="fl" style="transform-origin:left"><rect x="30" y="44" width="220" height="30" rx="6" class="fa"/></g>
    <g data-a="pf" style="transform-origin:left"><rect x="252" y="44" width="40" height="30" rx="6" class="fu"/></g>
    ${T(140, 92, "menutup biaya tetap Rp9 juta")}${T(272, 92, "untung", { id: "un", c: "tb tu" })}
    ${T(140, 124, "0 gelas", { id: "g0", c: "tb", st: "opacity:0" })}${T(140, 124, "375 gelas", { id: "g1", c: "tb", st: "opacity:0" })}${T(140, 124, "750 gelas = titik impas", { id: "g2", c: "tb" })}
    ${T(140, 140, "sekitar 25 gelas sehari", { id: "sh" })}`,
    a: [K("fl", "transform", [[.06, "scaleX(0)"], [.62, "scaleX(1)"]], "linear"), ...swap(["g0", "g1", "g2"], [.3, .6]), ...fadeIn("sh", .62, .7), K("pf", "transform", [[.66, "scaleX(0)"], [.82, "scaleX(1)"]]), ...pop("un", .76, .86)] };

  S.oligopoli = { d: 6, cap: "Makin sedikit penjual, makin besar kekuatan mereka atas harga. Kalau tinggal satu, itulah monopoli.", svg: () => `
    <g data-a="g0" style="opacity:0">${[0, 1, 2, 3, 4, 5, 6, 7].map(n => `<rect x="${30 + n * 33}" y="46" width="30" height="34" rx="4" class="${n % 2 ? "fm" : "fa"}"/>`).join("")}</g>
    <g data-a="g1" style="opacity:0"><rect x="30" y="46" width="118" height="34" rx="4" class="fa"/><rect x="151" y="46" width="84" height="34" rx="4" class="fm"/><rect x="238" y="46" width="54" height="34" rx="4" class="fa"/></g>
    <g data-a="g2"><rect x="30" y="46" width="262" height="34" rx="4" class="fa"/>${I("crown", 148, 14, 24, { c: "ca" })}</g>
    ${T(160, 102, "Banyak penjual", { id: "l0", c: "tb", st: "opacity:0" })}${T(160, 102, "Oligopoli: segelintir", { id: "l1", c: "tb", st: "opacity:0" })}${T(160, 102, "Monopoli: satu penjual", { id: "l2", c: "tb" })}
    ${T(30, 134, "kuasa atas harga", { a: "start" })}<rect x="130" y="125" width="162" height="12" rx="6" class="fc"/>
    <g data-a="pw" style="transform-origin:left"><rect x="130" y="125" width="162" height="12" rx="6" class="fd"/></g>`,
    a: [...swap(["g0", "g1", "g2"], [.33, .66]), ...swap(["l0", "l1", "l2"], [.33, .66]), K("pw", "transform", [[.06, "scaleX(.15)"], [.33, "scaleX(.15)"], [.42, "scaleX(.5)"], [.66, "scaleX(.5)"], [.75, "scaleX(1)"]])] };

  S.wasit = { d: 5, cap: "Kartel harga dan penyalahgunaan posisi dominan bisa dihukum denda. Di Indonesia, wasitnya KPPU.", svg: () => `
    ${I("building-2", 20, 46, 40)}${T(40, 106, "Perusahaan A")}${I("building-2", 260, 46, 40)}${T(280, 106, "Perusahaan B")}
    <path class="lm dash" d="M66 66H130M190 66H254"/>
    ${I("handshake", 140, 46, 40)}${T(160, 106, "harga disepakati", { id: "hs" })}
    ${I("circle-x", 168, 70, 22, { id: "cx", c: "cd" })}
    <g data-a="gv" style="transform-origin:right bottom">${I("gavel", 180, 8, 30, { c: "ca" })}</g>
    ${T(160, 136, "KPPU menjatuhkan denda", { id: "dn", c: "tb td" })}`,
    a: [...fadeIn("hs", .08, .18), K("gv", "transform", [[.34, "rotate(-35deg)"], [.5, "rotate(0deg)"]], BOUNCE), ...fadeIn("gv", .3, .36), ...pop("cx", .5, .6), ...pop("dn", .6, .7)] };

  S.lemon = { d: 6, cap: "Pembeli tak bisa membedakan mobil bagus dan buruk, jadi hanya mau membayar harga rata-rata. Pemilik mobil bagus mundur.", svg: () => `
    <rect x="14" y="20" width="186" height="96" rx="12" class="fc"/>${T(107, 136, "Pasar mobil bekas", { c: "tb" })}
    ${[0, 1, 2].map(n => I("truck", 32 + n * 60, 72, 28, { c: "cd" })).join("")}
    ${[0, 1, 2].map(n => I("truck", 224 + n * 28, 72, 24, { id: "g" + n, c: "cu", st: "opacity:.55" })).join("")}
    <rect x="208" y="20" width="106" height="28" rx="8" class="tagb"/>${T(261, 39, "harga rata-rata", { c: "tb" })}
    ${T(266, 116, "mobil bagus", { id: "l1" })}${T(266, 130, "ditarik penjual", { id: "l2" })}`,
    a: [...[0, 1, 2].flatMap(n => [K("g" + n, "transform", [[.3 + n * .08, `translate(${32 + n * 60 - 224 - n * 28}px,-44px)`], [.46 + n * .08, "translate(0px,0px)"]]), K("g" + n, "opacity", [[.3 + n * .08, 1], [.46 + n * .08, .55]])]), ...fadeIn("l1", .66, .74), ...fadeIn("l2", .7, .78)] };

  S.saling = { d: 6, cap: "Harga terbaik untuk tokomu bergantung pada harga toko sebelah, dan sebaliknya. Itulah yang dipelajari teori permainan.", svg: () => `
    <rect x="30" y="12" width="64" height="26" rx="8" class="tagb"/>${T(62, 30, "Rp10rb", { id: "a0", c: "tb", st: "opacity:0" })}${T(62, 30, "Rp9rb", { id: "a1", c: "tb" })}
    ${I("store", 40, 46, 44)}${T(62, 110, "Tokomu", { c: "tb" })}
    <rect x="226" y="12" width="64" height="26" rx="8" class="tagb"/>${T(258, 30, "Rp10rb", { id: "b0", c: "tb", st: "opacity:0" })}${T(258, 30, "Rp9rb", { id: "b1", c: "tb" })}
    ${I("store", 236, 46, 44)}${T(258, 110, "Toko sebelah", { c: "tb" })}
    <path class="lm dash" d="M98 60H140M180 76H222"/>${I("eye", 148, 56, 24, { id: "ey", c: "ca" })}
    ${T(160, 136, "Saling mengamati, saling menyesuaikan")}`,
    a: [...pop("ey", .06, .16), ...swap(["a0", "a1"], [.3]), ...swap(["b0", "b1"], [.56])] };

  const PD = [["1 th, 1 th", "tu"], ["10 th, bebas", ""], ["bebas, 10 th", ""], ["5 th, 5 th", "td"]];
  S.tahanan = { d: 6, cap: "Apa pun pilihan temannya, mengaku selalu lebih untung bagi diri sendiri. Akhirnya keduanya dihukum 5 tahun, padahal bisa cuma 1.", svg: () => `
    ${T(14, 16, "Hukuman (A, B)", { a: "start", c: "tb" })}${T(155, 28, "B diam")}${T(245, 28, "B mengaku")}
    ${T(102, 64, "A diam", { a: "end" })}${T(102, 109, "A mengaku", { a: "end" })}
    ${PD.map(([s, c], n) => `<g data-a="c${n}"><rect x="${112 + (n % 2) * 90}" y="${36 + Math.floor(n / 2) * 45}" width="86" height="41" rx="6" class="fc"/>${T(155 + (n % 2) * 90, 61 + Math.floor(n / 2) * 45, s, { c: "tb " + c })}</g>`).join("")}
    <rect data-a="rg" x="200" y="79" width="90" height="45" rx="8" class="ring" style="stroke-width:3"/>
    ${T(14, 142, "Akhirnya keduanya mengaku", { id: "lb", a: "start", c: "tb td" })}`,
    a: [...[0, 1, 2, 3].flatMap(n => pop("c" + n, .06 + n * .1, .16 + n * .1)), ...pop("rg", .62, .72), ...fadeIn("lb", .7, .8)] };

  const KH = [62, 58, 66, 60];
  S.kartel = { d: 6, cap: "Kartel sepakat membatasi produksi supaya harga naik. Tiap anggota tergoda memproduksi lebih diam-diam, lalu harga anjlok.", svg: () => `
    ${KH.map((h, n) => `<g data-a="k${n}" style="transform-origin:bottom"><rect x="${30 + n * 52}" y="${120 - h}" width="30" height="${h}" rx="4" class="fa"/></g>`).join("")}
    <path class="lm dash" d="M22 80H210"/>${T(220, 84, "kuota", { a: "start" })}${I("eye-off", 35, 28, 20, { id: "ey", c: "cd" })}
    ${T(115, 140, "Produksi anggota")}
    <g data-a="pr" style="transform-origin:bottom"><rect x="262" y="90" width="34" height="30" rx="4" class="fd"/></g>${T(279, 140, "Harga")}
    ${I("trending-down", 268, 58, 22, { id: "dn", c: "cd" })}${ground(120)}`,
    a: [...KH.flatMap((h, n) => [K("k" + n, "transform", [[n ? .46 + n * .05 : .26, `scaleY(${(40 / h).toFixed(3)})`], [n ? .6 + n * .05 : .38, "scaleY(1)"]])]), ...pop("ey", .24, .34),
      K("pr", "transform", [[.5, "scaleY(2.6)"], [.8, "scaleY(1)"]]), ...pop("dn", .8, .9)] };

  S.terima = { d: 6, cap: "Bahan selembar uang itu murah. Ia berharga karena kita yakin warung, tukang ojek, dan kantor pajak besok tetap mau menerimanya.", svg: () => `
    <path class="lm dash" d="M114 64 70 38M114 84 70 110M206 74H256"/>
    <g data-a="bl"><rect x="114" y="54" width="92" height="40" rx="6" class="bill"/>${T(160, 79, "Rp100.000", { c: "tb dark" })}</g>
    ${I("store", 30, 12, 32)}${T(46, 58, "Warung")}${I("circle-check", 56, 6, 18, { id: "k0", c: "cu" })}
    ${I("user", 30, 90, 32)}${T(46, 136, "Tukang ojek")}${I("circle-check", 56, 84, 18, { id: "k1", c: "cu" })}
    ${I("landmark", 258, 52, 32)}${T(274, 98, "Kantor pajak")}${I("circle-check", 284, 46, 18, { id: "k2", c: "cu" })}`,
    a: [...pop("bl", .04, .16), ...pop("k0", .3, .4), ...pop("k1", .44, .54), ...pop("k2", .58, .68)] };

  S.tuas = { d: 6, cap: "Suku bunga acuan adalah tuas bank sentral: dinaikkan untuk meredam inflasi, diturunkan untuk menghidupkan ekonomi.", svg: () => `
    <rect x="50" y="20" width="12" height="100" rx="6" class="fc"/>
    <g data-a="kn" style="transform:translateY(-36px)"><circle cx="56" cy="70" r="11" class="fa"/></g>${T(56, 140, "Suku bunga", { c: "tb" })}
    <g data-a="r1">${I("trending-up", 88, 26, 22, { c: "cd" })}${T(118, 40, "Inflasi tinggi: bunga naik", { a: "start", c: "tb" })}${T(118, 55, "pinjaman mahal, belanja tertahan", { a: "start" })}</g>
    <g data-a="r2" style="opacity:.35">${I("trending-down", 88, 84, 22, { c: "cu" })}${T(118, 98, "Ekonomi lesu: bunga turun", { a: "start", c: "tb" })}${T(118, 113, "orang mau meminjam lagi", { a: "start" })}</g>`,
    a: [K("kn", "transform", [[.06, "translateY(0px)"], [.2, "translateY(-36px)"], [.46, "translateY(-36px)"], [.6, "translateY(36px)"], [.76, "translateY(36px)"], [.9, "translateY(-36px)"]]),
      K("r1", "opacity", [[.06, .35], [.18, 1], [.5, 1], [.58, .35], [.8, .35], [.88, 1]]), K("r2", "opacity", [[.5, .35], [.58, 1], [.8, 1], [.88, .35]])] };

  S.ketuk = { d: 5, cap: "Saat tidak memegang uang tunai, membayar terasa ringan, dan orang cenderung belanja lebih banyak.", svg: () => `
    ${I("wallet", 40, 16, 36)}${T(58, 66, "Tunai", { c: "tb" })}
    ${I("smartphone", 226, 16, 36)}${T(244, 66, "Satu ketukan", { c: "tb" })}
    <circle data-a="rp" cx="244" cy="34" r="16" class="ring" style="opacity:0"/>
    <g data-a="ba" style="transform-origin:bottom"><rect x="44" y="100" width="28" height="28" rx="4" class="fa"/></g>
    <g data-a="bb" style="transform-origin:bottom"><rect x="230" y="80" width="28" height="48" rx="4" class="fa"/></g>
    ${T(160, 112, "belanja sebulan")}${ground(128)}`,
    a: [K("rp", "opacity", [[.1, .9], [.22, 0], [.26, .9], [.38, 0], [.42, .9], [.54, 0]]), K("rp", "transform", [[.1, "scale(.6)"], [.22, "scale(1.5)"], [.26, "scale(.6)"], [.38, "scale(1.5)"], [.42, "scale(.6)"], [.54, "scale(1.5)"]]),
      K("ba", "transform", [[.1, "scaleY(0)"], [.5, "scaleY(1)"]]), K("bb", "transform", [[.1, "scaleY(0)"], [.6, "scaleY(1)"]])] };

  const LG = [[40, 30], [160, 14], [280, 30], [64, 86], [256, 86]];
  S.ledger = { d: 6, cap: "Blockchain: satu buku besar semua transaksi, disalin ribuan komputer. Transaksi baru ditambahkan ke semua salinan sekaligus.", svg: () => `
    <path class="lm dash" d="M52 42 148 26M172 26 268 42M52 54 64 86M268 54 256 86M76 98H244"/>
    ${LG.map(([x, y], n) => `${I("cpu", x - 12, y - 12, 24)}<circle data-a="f${n}" cx="${x}" cy="${y}" r="17" class="ring" style="opacity:0"/>`).join("")}
    ${[0, 1, 2, 3].map(n => `<rect${n === 3 ? ' data-a="nb"' : ""} x="${106 + n * 28}" y="110" width="24" height="16" rx="3" class="${n === 3 ? "fa" : "fm"}"/>`).join("")}
    <path class="lm" d="M130 118H134M158 118H162M186 118H190"/>
    ${T(160, 144, "Buku besar yang sama, disalin di banyak komputer")}`,
    a: [...pop("nb", .3, .42), ...LG.map((_, n) => K("f" + n, "opacity", [[.42 + n * .04, 0], [.46 + n * .04, 1], [.62 + n * .04, 0]]))] };

  S.asetbukan = { d: 5, cap: "Di Indonesia kripto boleh diperdagangkan sebagai aset, tapi tidak boleh dipakai membayar. Alat bayar yang sah hanya rupiah.", svg: () => `
    ${I("bitcoin", 20, 18, 28, { c: "ca" })}<path class="lm dash" d="M56 32H120"/>${I("store", 126, 18, 28)}${I("circle-x", 150, 8, 20, { id: "x", c: "cd" })}
    ${T(190, 30, "Alat bayar", { a: "start", c: "tb" })}${T(190, 45, "tidak boleh", { a: "start", c: "td" })}
    ${I("bitcoin", 20, 78, 28, { c: "ca" })}<path class="lm dash" d="M56 92H120"/>${I("chart-line", 126, 78, 28)}${I("circle-check", 150, 68, 20, { id: "v", c: "cu" })}
    ${T(190, 90, "Aset", { a: "start", c: "tb" })}${T(190, 105, "boleh, di pedagang", { a: "start", c: "tu" })}${T(190, 119, "yang berizin", { a: "start", c: "tu" })}
    ${T(160, 144, "Alat pembayaran yang sah: rupiah", { c: "tb" })}`,
    a: [...pop("x", .2, .3), ...pop("v", .44, .54)] };

  S.cbdc = { d: 6, cap: "Bank sentral menyiapkan uang digitalnya sendiri. Rupiah digital dimulai antarbank, baru mungkin ke masyarakat.", svg: () => `
    ${T(160, 18, "Rupiah digital: Proyek Garuda", { c: "tb" })}
    ${I("landmark", 20, 40, 44)}${T(42, 106, "Bank Indonesia")}
    ${I("building-2", 140, 44, 40)}${T(160, 106, "Antarbank")}
    ${I("users", 262, 46, 38, { st: "opacity:.5" })}${T(281, 106, "Masyarakat")}${T(281, 120, "kemungkinan")}
    <path class="lm" d="M72 64H132"/><path class="lm dash" d="M190 64H254"/>
    ${coin(124, 64, 9, { id: "c1" })}${coin(246, 64, 9, { id: "c2", st: "opacity:.5" })}`,
    a: [K("c1", "transform", [[.1, "translateX(-52px)"], [.36, "translateX(0px)"]]), ...fadeIn("c1", .1, .16), K("c2", "transform", [[.48, "translateX(-56px)"], [.76, "translateX(0px)"]]), K("c2", "opacity", [[.48, 0], [.54, .5]])] };

  S.qe = { d: 6, cap: "Quantitative easing: bank sentral menciptakan uang baru untuk membeli obligasi, supaya bunga jangka panjang turun.", svg: () => `
    ${I("landmark", 16, 26, 40)}${T(36, 84, "The Fed", { c: "tb" })}${T(36, 98, "akhir 2008")}
    ${I("building-2", 136, 28, 36)}${T(154, 84, "Pasar", { c: "tb" })}
    <path class="lm dash" d="M62 40H128M128 60H62"/>
    ${bill(98, 30, { id: "bl" })}<g data-a="ob">${I("receipt", 60, 48, 22, { c: "ca" })}</g>
    ${T(104, 126, "uang baru membeli obligasi")}
    <g data-a="br" style="transform-origin:bottom"><rect x="256" y="72" width="34" height="48" rx="4" class="fa"/></g>${T(273, 140, "Bunga")}
    ${I("trending-down", 262, 40, 22, { id: "dn", c: "cd" })}<path class="lm" d="M240 120H304"/>`,
    a: [K("bl", "transform", [[.08, "translateX(-44px)"], [.34, "translateX(0px)"]]), ...fadeIn("bl", .08, .14), K("ob", "transform", [[.2, "translateX(76px)"], [.46, "translateX(0px)"]]), ...fadeIn("ob", .2, .26),
      K("br", "transform", [[.46, "scaleY(1.9)"], [.76, "scaleY(1)"]]), ...pop("dn", .76, .86)] };

  S.blbi = { d: 6, cap: "Saat krisis 1997–1998 BI mengucurkan bantuan ratusan triliun rupiah ke bank-bank. Banyak yang tidak pernah kembali.", svg: () => `
    ${T(160, 18, "1997–1998: bantuan likuiditas", { c: "tb" })}
    ${I("landmark", 18, 40, 44)}${T(40, 104, "Bank Indonesia")}
    ${I("building-2", 236, 34, 28)}${I("building-2", 266, 34, 28)}${I("building-2", 251, 66, 28)}${T(266, 112, "Bank-bank")}
    <path class="lm" d="M70 50H226"/><path class="lm dash" d="M226 92H70"/>
    ${[0, 1, 2].map(n => coin(206 - n * 18, 50, 7, { id: "c" + n })).join("")}
    ${I("circle-x", 136, 80, 24, { id: "cx", c: "cd" })}${T(148, 126, "banyak tidak pernah kembali", { id: "lb", c: "td" })}`,
    a: [...[0, 1, 2].flatMap(n => [K("c" + n, "transform", [[.06 + n * .08, `translateX(${-128 + n * 18}px)`], [.26 + n * .08, "translateX(0px)"]]), ...fadeIn("c" + n, .06 + n * .08, .1 + n * .08)]), ...pop("cx", .58, .68), ...fadeIn("lb", .66, .76)] };

  const gr = r => Array.from({ length: 11 }, (_, n) => { const t = n * 3; return `${40 + t * 7.5} ${(124 - (10 * Math.pow(1 + r, t) - 10) * 96 / 66).toFixed(1)}`; }).join(" L");
  S.biayakecil = { d: 6, cap: "Rp10 juta selama 30 tahun: tumbuh 7% setahun jadi ≈Rp76 juta. Dipotong biaya 2% setahun, hanya ≈Rp43 juta.", svg: () => `
    <path class="lm" d="M40 14V124H268"/>${T(40, 140, "tahun 0", { a: "start" })}${T(265, 140, "30")}
    <path class="lacc" style="stroke-width:2" d="M46 22H62"/>${T(68, 26, "7% setahun", { a: "start" })}<path class="lbad" style="stroke-width:2" d="M46 40H62"/>${T(68, 44, "5% (setelah biaya 2%)", { a: "start" })}
    <path data-a="l7" class="ln lacc" ${DR} d="M${gr(.07)}"/><path data-a="l5" class="ln lbad" ${DR} d="M${gr(.05)}"/>
    ${T(270, 32, "Rp76 jt", { id: "t7", a: "start", c: "tb tu" })}${T(270, 80, "Rp43 jt", { id: "t5", a: "start", c: "tb td" })}
    <g data-a="gp">${T(270, 98, "selisih", { a: "start" })}${T(270, 112, "≈Rp33 jt", { a: "start", c: "td" })}</g>`,
    a: [...draw("l7", .04, .66), ...draw("l5", .04, .66), ...pop("t7", .66, .74), ...pop("t5", .7, .78), ...fadeIn("gp", .78, .86)] };

  const PZ = [[148], [124, 172], [88, 128, 168, 208]];
  S.ponzi2 = { d: 6, cap: "Hasil investor lama dibayar dari setoran investor baru. Begitu uang baru berhenti masuk, skemanya runtuh.", svg: () => `
    ${PZ.map((r, y) => r.map(x => I("user", x, 14 + y * 34, 24)).join("")).join("")}
    ${[0, 1, 2, 3, 4, 5].map(n => `<circle cx="${76 + n * 34}" cy="${124}" r="10" class="ghost"/>`).join("")}
    <path class="lm dash" d="M50 120V30"/>${coin(50, 30, 8, { id: "c0" })}
    ${T(236, 30, "investor lama", { a: "start" })}${T(236, 98, "investor baru", { a: "start" })}
    ${I("heart-crack", 278, 112, 24, { id: "hc", c: "cd" })}${T(160, 147, "uang baru berhenti: skema runtuh", { id: "lb", c: "tb td" })}`,
    a: [K("c0", "transform", [[.06, "translateY(90px)"], [.26, "translateY(0px)"], [.3, "translateY(90px)"], [.5, "translateY(0px)"]]), K("c0", "opacity", [[.04, 0], [.08, 1], [.26, 1], [.29, 0], [.32, 1]]), ...pop("hc", .66, .76), ...fadeIn("lb", .7, .8)] };

  S.nama = { d: 5, cap: "Merek terkenal dan pendukung ternama tidak membuktikan uangmu aman.", svg: () => `
    <rect x="18" y="14" width="132" height="122" rx="12" class="fc"/><rect x="170" y="14" width="132" height="122" rx="12" class="fc"/>
    ${I("landmark", 64, 24, 40)}${I("badge-check", 104, 20, 18, { id: "b0", c: "cu" })}${T(84, 84, "Jiwasraya", { c: "tb" })}${T(84, 100, "milik negara")}${T(84, 124, "gagal bayar 2018", { id: "o0", c: "tb td" })}
    ${I("bitcoin", 216, 24, 40, { c: "ca" })}${I("badge-check", 256, 20, 18, { id: "b1", c: "cu" })}${T(236, 84, "FTX", { c: "tb" })}${T(236, 100, "sponsor terkenal")}${T(236, 124, "bangkrut 2022", { id: "o1", c: "tb td" })}`,
    a: [...pop("b0", .08, .18), ...pop("b1", .14, .24), ...pop("o0", .5, .6), ...pop("o1", .6, .7)] };

  S.drawdown = { d: 5, cap: "Drawdown: jatuh dari titik tertinggi ke titik terendah. Saat Black Monday 1987, indeks saham Amerika turun 22,6% dalam sehari.", svg: () => `
    <path class="lm" d="M24 124H296"/>
    <path data-a="ln" class="ln lacc" ${DR} d="M30 104 60 92 90 96 120 74 150 64 175 44 190 32 196 82 220 96 250 90 290 80"/>
    <g data-a="br"><path class="lm dash" d="M190 32H240M196 82H240"/><path class="ln" d="M236 36V78M232 40 236 34 240 40M232 74 236 80 240 74"/></g>
    ${T(190, 22, "puncak")}${T(246, 52, "−22,6%", { id: "lb", a: "start", c: "tb td" })}${T(246, 66, "sehari", { id: "l2", a: "start" })}
    ${T(160, 142, "Black Monday, 19 Oktober 1987")}`,
    a: [...draw("ln", .04, .6), ...fadeIn("br", .6, .7), ...pop("lb", .68, .78), ...fadeIn("l2", .72, .8)] };

  const WR = [[55, 44], [27, 11], [20, 3], [14, -2]];
  S.waktu = { d: 6, cap: "Dalam setahun, hasil saham bisa untung atau rugi besar. Makin lama ditahan, rentangnya makin sempit dan cenderung positif.", svg: () => `
    ${T(160, 14, "Kisaran hasil rata-rata per tahun", { c: "tb" })}
    <path class="lm" d="M40 84H290"/>${T(34, 88, "0", { a: "end" })}
    ${WR.map(([up, dn], n) => { const x = 66 + n * 60, top = 84 - up, bot = 84 + dn; return `<g data-a="u${n}" style="transform-origin:bottom"><rect x="${x}" y="${top}" width="30" height="${(dn < 0 ? bot - top : 84 - top).toFixed(1)}" rx="3" class="fu"/></g>${dn > 0 ? `<g data-a="d${n}" style="transform-origin:top"><rect x="${x}" y="84" width="30" height="${(bot - 84).toFixed(1)}" rx="3" class="fd"/></g>` : ""}${T(x + 15, 142, ["1 tahun", "5 tahun", "10 tahun", "20 tahun"][n], { c: "tb" })}`; }).join("")}`,
    a: WR.flatMap((w, n) => [K("u" + n, "transform", [[.06 + n * .15, "scaleY(0)"], [.18 + n * .15, "scaleY(1)"]]), ...(w[1] > 0 ? [K("d" + n, "transform", [[.06 + n * .15, "scaleY(0)"], [.18 + n * .15, "scaleY(1)"]])] : [])]) };

  const KR = Array.from({ length: 9 }, (_, n) => [30 + n * 26, 88 - n * 3, n % 2 ? -24 : 24]);
  S.korelasi = { d: 6, cap: "Aset yang naik-turunnya tidak searah saling meredam. Gabungannya jauh lebih tenang daripada masing-masing.", svg: () => `
    <path data-a="la" class="ln lacc" ${DR} d="M${KR.map(([x, y, d]) => `${x} ${y - d}`).join(" L")}"/>
    <path data-a="lb" class="ln lmuted" ${DR} d="M${KR.map(([x, y, d]) => `${x} ${y + d}`).join(" L")}"/>
    <path data-a="lc" class="ln thick" ${DR} d="M${KR.map(([x, y]) => `${x} ${y}`).join(" L")}"/>
    ${T(244, 42, "Saham", { a: "start" })}${T(244, 92, "Obligasi", { a: "start" })}${T(244, 66, "Gabungan", { id: "gb", a: "start", c: "tb" })}
    ${T(140, 142, "Waktu")}`,
    a: [...draw("la", .04, .42), ...draw("lb", .04, .42), ...draw("lc", .48, .8), ...pop("gb", .8, .9)] };

  const AL = [["Saham", 50, "var(--flame)"], ["Obligasi", 30, "var(--ok)"], ["Emas", 10, "#f59e0b"], ["Kas", 10, "var(--line3)"]];
  S.alokasi = { d: 6, cap: "Asset allocation: membagi uang ke saham, obligasi, emas, dan kas. Pembagiannya sering lebih menentukan daripada memilih saham.", svg: () => { let o = 0; return `
    ${AL.map(([l, p, c], n) => { const s = `<circle data-a="s${n}" cx="90" cy="72" r="42" pathLength="100" fill="none" style="stroke:${c};stroke-width:22;stroke-dasharray:${p - 1} ${101 - p};stroke-dashoffset:${-o};transform:rotate(-90deg);transform-box:view-box;transform-origin:90px 72px"/>`; o += p; return s; }).join("")}
    ${AL.map(([l, p, c], n) => `<g data-a="t${n}"><rect x="170" y="${28 + n * 26}" width="12" height="12" rx="2" style="fill:${c}"/>${T(190, 38 + n * 26, `${l} ${p}%`, { a: "start", c: "tb" })}</g>`).join("")}
    ${T(90, 142, "contoh pembagian")}`; },
    a: AL.flatMap((_, n) => [...fadeIn("s" + n, .06 + n * .14, .18 + n * .14), ...fadeIn("t" + n, .1 + n * .14, .2 + n * .14)]) };

  S.rebalance = { d: 6, cap: "Saham naik membuat porsinya membengkak jadi 75%, risikomu diam-diam bertambah. Rebalancing mengembalikannya ke 60%.", svg: () => `
    <rect x="30" y="30" width="12" height="12" rx="2" class="fa"/>${T(48, 40, "Saham", { a: "start" })}<rect x="30" y="52" width="12" height="12" rx="2" class="fm"/>${T(48, 62, "Obligasi", { a: "start" })}
    <rect x="130" y="20" width="60" height="104" rx="4" class="fm"/>
    <g data-a="sh" style="transform-origin:bottom;transform:scaleY(.6)"><rect x="130" y="20" width="60" height="104" rx="4" class="fa"/></g>
    ${T(204, 56, "Rencana: 60%", { id: "r0", a: "start", c: "tb", st: "opacity:0" })}${T(204, 56, "Saham naik: 75%", { id: "r1", a: "start", c: "tb td", st: "opacity:0" })}${T(204, 56, "Kembali 60%", { id: "r2", a: "start", c: "tb tu" })}
    ${T(204, 72, "porsi saham", { a: "start" })}
    <g data-a="ac">${T(204, 100, "jual sebagian saham,", { a: "start" })}${T(204, 114, "tambah obligasi", { a: "start" })}</g>${ground(124)}`,
    a: [K("sh", "transform", [[.1, "scaleY(.6)"], [.3, "scaleY(.75)"], [.6, "scaleY(.75)"], [.76, "scaleY(.6)"]]), ...swap(["r0", "r1", "r2"], [.3, .66]), ...fadeIn("ac", .6, .68)] };

  S.bursa = { d: 6, cap: "Bursa mempertemukan penjual dan pembeli saham di satu tempat. Sejak saham VOC tahun 1602, prinsipnya sama.", svg: () => `
    ${I("user", 20, 40, 30)}${T(35, 96, "Penjual", { c: "tb" })}${I("user", 270, 40, 30)}${T(285, 96, "Pembeli", { c: "tb" })}
    ${I("landmark", 136, 30, 48)}${T(160, 96, "Bursa", { c: "tb" })}
    <path class="lm dash" d="M58 50H130M190 50H262M262 70H190M130 70H58"/>
    <g data-a="pp">${I("file-text", 240, 38, 20, { c: "ca" })}</g>${coin(66, 70, 8, { id: "cn" })}
    ${T(160, 130, "saham berpindah, uang berpindah")}`,
    a: [K("pp", "transform", [[.08, "translateX(-180px)"], [.32, "translateX(-90px)"], [.4, "translateX(-90px)"], [.62, "translateX(0px)"]]), ...fadeIn("pp", .08, .14),
      K("cn", "transform", [[.12, "translateX(196px)"], [.36, "translateX(98px)"], [.44, "translateX(98px)"], [.66, "translateX(0px)"]]), ...fadeIn("cn", .12, .18)] };

  S.crash = { d: 5, cap: "Harga saham bisa jatuh sangat cepat: −22,6% dalam sehari pada 1987, dan bursa Indonesia sempat dihentikan tiga hari pada 2008.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    <path data-a="a" class="ln lbad" ${DR} d="M24 50 60 46 90 40 110 36 118 96 140 100"/>${T(82, 124, "Black Monday 1987", { c: "tb" })}${T(82, 138, "−22,6% sehari", { c: "td" })}
    <path data-a="b" class="ln lbad" ${DR} d="M180 40 210 50 230 60 250 80 270 104 296 110"/>${T(238, 124, "2008", { c: "tb" })}${T(238, 138, "BEI dihentikan 3 hari", { c: "td" })}
    ${I("pause", 272, 30, 24, { id: "ps", c: "cd" })}`,
    a: [...draw("a", .06, .44), ...draw("b", .4, .78), ...pop("ps", .78, .88)] };

  const DH = [40, 62, 30, 74, 52, 46, 80, 36, 58, 44, 68, 50];
  S.indeks = { d: 6, cap: "Tahun 1896 Charles Dow merata-ratakan harga 12 saham besar. Satu angka itu menggambarkan seluruh pasar.", svg: () => `
    <g data-a="bs" style="opacity:.35">${DH.map((h, n) => `<rect data-a="h${n}" x="${34 + n * 21}" y="${120 - h}" width="15" height="${h}" rx="3" class="fm" style="transform-origin:bottom"/>`).join("")}</g>
    <path data-a="av" class="ln lacc thick" ${DR} d="M28 67H290"/>
    ${T(160, 26, "Rata-rata 12 saham = indeks", { id: "lb", c: "tb" })}${T(160, 140, "12 saham besar, 1896")}${ground(120)}`,
    a: [...DH.map((_, n) => K("h" + n, "transform", [[.04 + n * .025, "scaleY(0)"], [.12 + n * .025, "scaleY(1)"]])), K("bs", "opacity", [[.44, 1], [.56, .35]]), ...draw("av", .5, .7), ...pop("lb", .7, .8)] };

  // ---------- Go Deeper: investasi, perilaku, pasar privat ----------
  const VN = [["ship", "1172", "Venesia:", "pinjaman wajib"], ["landmark", "1751", "Inggris:", "consol"], ["receipt", "Kini", "obligasi negara", "masih dipakai"]];
  S.venesia = { d: 6, cap: "Obligasi negara punya leluhur tua: pinjaman wajib Venesia tahun 1172, lalu consol Inggris tahun 1751 yang bunganya dibayar selamanya.", svg: () => `
    <path data-a="ln" class="lm" ${DR} d="M54 74H266"/>
    ${VN.map(([ic, y, a, b], n) => `<g data-a="v${n}">${I(ic, 37 + n * 106, 16, 34, { c: n === 2 ? "ca" : "" })}<circle cx="${54 + n * 106}" cy="74" r="5" class="${n === 2 ? "fa" : "dot"}"/>${T(54 + n * 106, 98, y, { c: "tb" })}${T(54 + n * 106, 114, a)}${T(54 + n * 106, 128, b)}</g>`).join("")}`,
    a: [...draw("ln", .04, .7), ...VN.flatMap((_, n) => pop("v" + n, .06 + n * .28, .18 + n * .28))] };

  S.pasaruang = { d: 6, cap: "1971: reksa dana pasar uang pertama mengumpulkan uang kecil banyak orang, supaya ikut menikmati bunga money market.", svg: () => `
    ${T(160, 16, "1971", { c: "tb" })}
    ${[0, 1, 2].map(n => I("user", 18, 26 + n * 34, 24)).join("")}${T(30, 140, "orang biasa")}
    <path class="lm dash" d="M46 38 110 62M46 72H110M46 106 110 82"/>
    <rect x="113" y="48" width="106" height="48" rx="12" class="fa"/>${T(166, 68, "Reksa dana", { c: "tb dark" })}${T(166, 84, "pasar uang", { c: "dark" })}
    ${T(166, 118, "1 unit dijaga $1", { c: "tb" })}
    <path class="lm dash" d="M221 72H250"/>${I("landmark", 254, 46, 40)}${T(274, 104, "bunga")}${T(274, 118, "money market")}
    ${[0, 1, 2].map(n => coin(101, 62 + (n - 1) * 0, 6, { id: "c" + n })).join("")}${I("percent", 280, 26, 18, { id: "pc", c: "cu" })}`,
    a: [...[0, 1, 2].flatMap(n => [K("c" + n, "transform", [[.06 + n * .1, `translate(-59px,${-24 + n * 34 - 0}px)`], [.2 + n * .1, "translate(0px,0px)"], [.24 + n * .1, "translate(0px,0px)"]]), K("c" + n, "opacity", [[.04 + n * .1, 0], [.08 + n * .1, 1], [.22 + n * .1, 1], [.26 + n * .1, 0]])]), ...pop("pc", .6, .7)] };

  S.jangkar = { d: 5, cap: "Anchoring: terpaku pada harga beli. Rp3.000 terasa murah kalau kamu dulu membeli Rp5.000, padahal pasar tidak peduli harga belimu.", svg: () => `
    <path class="lbad dash" style="stroke-width:2" d="M44 34H292"/>${I("map-pin", 22, 22, 22, { c: "cd" })}${T(48, 26, "harga belimu Rp5.000", { a: "start", c: "td" })}
    <path data-a="ln" class="ln lacc" ${DR} d="M44 34 80 52 120 44 160 78 200 70 250 96 290 102"/><circle data-a="dt" cx="290" cy="102" r="5" class="dot"/>
    ${T(290, 124, "kini Rp3.000", { a: "end", c: "tb", id: "p" })}${T(290, 140, "murah? belum tentu", { a: "end", id: "q" })}
    ${I("circle-help", 138, 125, 20, { id: "h", c: "ca" })}`,
    a: [...draw("ln", .06, .56), ...pop("dt", .56, .62), ...pop("p", .6, .68), ...fadeIn("q", .66, .74), ...pop("h", .72, .82)] };

  S.pede = { d: 5, cap: "Kebanyakan investor merasa lebih jago dari rata-rata, padahal paling banyak separuh yang bisa di atas rata-rata.", svg: () => `
    ${Array.from({ length: 10 }, (_, n) => `${I("user", 18 + n * 29, 40, 22)}${n < 8 ? I("sparkles", 30 + n * 29, 24, 12, { id: "s" + n, c: "ca" }) : ""}`).join("")}
    <path class="lm dash" d="M159 16V78"/>${T(159, 94, "rata-rata")}
    ${T(160, 118, "Kebanyakan merasa di atas rata-rata", { c: "tb", id: "l1" })}${T(160, 134, "padahal paling banyak separuh yang bisa", { id: "l2" })}`,
    a: [...Array.from({ length: 8 }, (_, n) => pop("s" + n, .06 + n * .05, .14 + n * .05)).flat(), ...fadeIn("l1", .5, .58), ...fadeIn("l2", .64, .72)] };

  const FP = [[30, 104, 4], [70, 100, 6], [110, 92, 8], [150, 76, 12], [190, 52, 20], [230, 24, 30], [260, 50, 22], [290, 72, 14]];
  S.fomo = { d: 6, cap: "FOMO biasanya paling kuat saat harga sudah naik tinggi: pembeli baru paling ramai justru di dekat puncak.", svg: () => `
    <path data-a="ln" class="ln lacc" ${DR} d="M${FP.map(([x, y]) => `${x} ${y}`).join(" L")}"/>
    ${FP.map(([x, , h], n) => `<g data-a="v${n}" style="transform-origin:bottom"><rect x="${x - 8}" y="${140 - h}" width="16" height="${h}" rx="3" class="fa"/></g>`).join("")}
    ${T(222, 14, "paling ramai di puncak", { id: "lb", c: "tb" })}${T(20, 122, "pembeli baru", { a: "start" })}`,
    a: [...draw("ln", .04, .6), ...FP.map((_, n) => K("v" + n, "transform", [[.06 + n * .07, "scaleY(0)"], [.14 + n * .07, "scaleY(1)"]])), ...pop("lb", .5, .6)] };

  S.kontra = { d: 6, cap: "Takutlah saat orang lain serakah, dan beranilah saat orang lain takut. Harga terbaik sering muncul saat dunia panik.", svg: () => `
    <path data-a="ln" class="ln lacc" ${DR} d="M28 40C70 40 100 112 150 112S240 46 292 34"/>
    ${T(28, 24, "Semua serakah: waspada", { a: "start", c: "tb td", id: "a" })}
    <g data-a="b"><circle cx="150" cy="112" r="8" class="ring"/><circle cx="150" cy="112" r="3" class="dot"/></g>
    ${T(150, 138, "Semua panik: berani membeli", { c: "tb tu", id: "c" })}
    ${I("smile", 72, 92, 20, { id: "f1", c: "cu" })}${I("frown", 206, 92, 20, { id: "f2", c: "cd" })}`,
    a: [...fadeIn("a", .04, .14), ...draw("ln", .08, .7), ...pop("f1", .3, .38), ...pop("f2", .34, .42), ...pop("b", .44, .54), ...pop("c", .5, .6)] };

  const CK = ["Alasanmu membeli", "Porsi maksimal", "Kapan kamu menjual"];
  S.checklist = { d: 6, cap: "Tulis aturanmu sebelum membeli. Saat emosi naik, kamu tinggal membaca aturan sendiri.", svg: () => `
    <rect x="56" y="12" width="208" height="126" rx="10" class="fc"/>${T(160, 34, "Sebelum membeli", { c: "tb" })}
    ${CK.map((l, n) => `<rect x="74" y="${50 + n * 28}" width="16" height="16" rx="4" class="fc"/><path data-a="k${n}" class="lacc" ${DR} d="M77 ${58 + n * 28}l4 4 7-8"/>${T(100, 63 + n * 28, `${n + 1}. ${l}`, { a: "start", c: "tb" })}`).join("")}
    <g data-a="pn">${I("pencil-line", 270, 100, 24, { c: "ca" })}</g>`,
    a: [...CK.flatMap((_, n) => draw("k" + n, .12 + n * .2, .22 + n * .2)), K("pn", "transform", [[.06, "translateY(-56px)"], [.22, "translateY(-56px)"], [.3, "translateY(-28px)"], [.42, "translateY(-28px)"], [.5, "translateY(0px)"]])] };

  S.neraca = { d: 6, cap: "Neraca selalu seimbang: aset (apa yang dimiliki) = liabilitas (utang) + ekuitas (modal pemilik).", svg: () => `
    ${T(160, 18, "Aset = Liabilitas + Ekuitas", { c: "tb" })}
    ${ground(128)}<path class="fc" d="M150 128 160 108 170 128Z"/>
    <g data-a="bm" style="transform-box:view-box;transform-origin:160px 108px">
      <path class="ln" d="M44 108H276"/>
      <rect x="58" y="62" width="74" height="46" rx="6" class="fa"/>${T(95, 90, "Aset", { c: "tb dark" })}
      <g data-a="rt"><rect x="188" y="86" width="74" height="22" rx="5" class="fm"/>${T(225, 101, "Utang", { c: "tb" })}<rect x="188" y="62" width="74" height="22" rx="5" class="fu"/>${T(225, 77, "Ekuitas", { c: "tb dark" })}</g>
    </g>
    ${T(95, 146, "yang dimiliki")}${T(225, 146, "dari mana uangnya")}`,
    a: [K("bm", "transform", [[.06, "rotate(-9deg)"], [.4, "rotate(-9deg)"], [.62, "rotate(0deg)"]]), ...pop("rt", .3, .46)] };

  S.kas = { d: 6, cap: "Laba dicatat saat barang terjual, tapi pembeli baru membayar nanti. Perusahaan bisa untung di atas kertas dan tetap kehabisan uang tunai.", svg: () => `
    ${T(160, 16, "Pembeli baru membayar 3 bulan lagi", { c: "tb" })}
    <g data-a="lb" style="transform-origin:bottom"><rect x="40" y="44" width="34" height="68" rx="4" class="fu"/></g>${T(57, 128, "Laba", { c: "tb" })}${T(57, 142, "di atas kertas")}
    <g data-a="kb" style="transform-origin:bottom;transform:scaleY(.08)"><rect x="143" y="44" width="34" height="68" rx="4" class="fa"/></g>${T(160, 128, "Kas", { c: "tb" })}${T(160, 142, "uang tunai")}
    ${I("users", 250, 60, 34)}${I("triangle-alert", 278, 40, 20, { id: "al", c: "cd" })}${T(267, 128, "Gaji karyawan", { c: "tb" })}${T(267, 142, "belum bisa dibayar", { c: "td", id: "gl" })}${ground(112)}`,
    a: [K("lb", "transform", [[.06, "scaleY(0)"], [.36, "scaleY(1)"]]), K("kb", "transform", [[.06, "scaleY(.7)"], [.36, "scaleY(.7)"], [.62, "scaleY(.08)"]]), ...pop("al", .66, .76), ...fadeIn("gl", .7, .8)] };

  S.pe = { d: 6, cap: "EPS = laba ÷ jumlah saham = Rp100. Harga Rp1.500 setara 15 kali laba itu: P/E 15, seperti membayar 15 tahun laba di muka.", svg: () => `
    ${T(160, 20, "EPS: Rp1 triliun ÷ 10 miliar lembar = Rp100", { c: "tb" })}
    <path class="lm" d="M22 50V44H302V50"/>${T(162, 38, "harga saham Rp1.500", { id: "hp" })}
    ${Array.from({ length: 15 }, (_, n) => `<rect data-a="e${n}" x="${22 + n * 18.8}" y="56" width="15" height="30" rx="3" class="fa"/>`).join("")}
    ${T(31, 102, "Rp100")}${T(160, 122, "P/E = 1.500 ÷ 100 = 15", { c: "tb", id: "pe" })}${T(160, 138, "harga setara 15 tahun laba saat ini", { id: "s" })}`,
    a: [...Array.from({ length: 15 }, (_, n) => pop("e" + n, .06 + n * .035, .1 + n * .035)).flat(), ...pop("pe", .66, .76), ...fadeIn("s", .74, .82)] };

  S.hedge = { d: 6, cap: "Hedged fund: membeli saham yang dianggap bagus dan short selling yang dianggap jelek. Saat pasar jatuh, rugi satu sisi tertutup untung sisi lain.", svg: () => `
    ${T(150, 16, "Saat pasar jatuh", { c: "tb" })}${I("trending-down", 222, 3, 18, { c: "cd" })}
    <path class="lm" d="M24 76H296"/>
    <g data-a="a" style="transform-origin:top"><rect x="40" y="76" width="44" height="36" rx="4" class="fd"/></g>${T(62, 132, "Beli: rugi", { c: "tb" })}
    <g data-a="b" style="transform-origin:bottom"><rect x="138" y="44" width="44" height="32" rx="4" class="fu"/></g>${T(160, 132, "Short: untung", { c: "tb" })}
    <g data-a="c" style="transform-origin:top"><rect x="236" y="76" width="44" height="6" rx="2" class="fm"/></g>${T(258, 132, "Total: kecil", { c: "tb", id: "t" })}
    ${I("shield-check", 246, 40, 24, { id: "sh", c: "cu" })}`,
    a: [K("a", "transform", [[.1, "scaleY(0)"], [.34, "scaleY(1)"]]), K("b", "transform", [[.3, "scaleY(0)"], [.54, "scaleY(1)"]]), K("c", "transform", [[.56, "scaleY(0)"], [.66, "scaleY(1)"]]), ...fadeIn("t", .56, .66), ...pop("sh", .7, .8)] };

  S.gerbang = { d: 6, cap: "Hedge fund hanya menerima investor terakreditasi. Karena itu aturannya lebih longgar: boleh berutang besar, memakai derivatif, masuk pasar mana pun.", svg: () => `
    ${I("user", 34, 20, 30)}${I("circle-x", 58, 14, 18, { id: "x", c: "cd" })}${T(49, 66, "orang biasa")}
    <g data-a="bc">${I("briefcase", 190, 28, 28, { c: "ca" })}</g>${T(49, 128, "investor")}${T(49, 142, "terakreditasi")}
    <rect x="156" y="16" width="8" height="98" rx="4" class="fm"/>${I("lock", 148, 54, 24, { c: "cd" })}
    ${I("landmark", 252, 18, 40)}${T(272, 74, "Hedge fund", { c: "tb" })}
    ${I("hand-coins", 226, 88, 20)}${I("layers", 256, 88, 20)}${I("earth", 286, 88, 20)}${T(266, 128, "aturan lebih longgar", { id: "lg" })}`,
    a: [...pop("x", .1, .2), K("bc", "transform", [[.24, "translate(-156px,64px)"], [.4, "translate(-156px,64px)"], [.62, "translate(0px,0px)"]]), ...fadeIn("lg", .66, .76)] };

  S.angel = { d: 6, cap: "Angel investor menanam uang pribadinya di usaha yang baru mulai. Kalau usahanya berhasil, hasilnya bisa berlipat.", svg: () => `
    ${T(160, 16, "Contoh: 1998, 100 ribu dolar untuk Google", { c: "tb" })}
    ${I("user", 24, 40, 36)}${I("sparkles", 54, 32, 16, { c: "ca" })}${T(42, 100, "Angel investor", { c: "tb" })}${T(42, 114, "uang pribadi")}
    <path class="lm dash" d="M70 60H136M184 60H246"/>
    <g data-a="sp" style="transform-origin:bottom">${I("sprout", 142, 38, 36, { c: "cu" })}</g>${T(160, 100, "Usaha baru", { c: "tb" })}${T(160, 114, "masih kecil")}
    ${I("rocket", 252, 38, 36, { id: "rk", c: "ca" })}${T(270, 100, "Kalau berhasil", { c: "tb" })}${T(270, 114, "nilainya berlipat")}
    ${coin(128, 60, 7, { id: "cn" })}`,
    a: [K("cn", "transform", [[.06, "translateX(-56px)"], [.3, "translateX(0px)"]]), K("cn", "opacity", [[.04, 0], [.08, 1], [.3, 1], [.36, 0]]), K("sp", "transform", [[.3, "scale(.5)"], [.52, "scale(1)"]], BOUNCE), ...pop("rk", .62, .74)] };

  const TP = [["user", "Pendiri", 20], ["sprout", "Seed", 40], ["rocket", "Seri A–C", 64], ["landmark", "IPO", 90]];
  S.tahap = { d: 6, cap: "Startup naik bertahap: uang pendiri, seed dari angel, seri A–C dari venture capital, lalu IPO atau dibeli perusahaan lain.", svg: () => `
    ${TP.map(([ic, l, h], n) => `<g data-a="t${n}" style="transform-origin:bottom"><rect x="${24 + n * 74}" y="${124 - h}" width="60" height="${h}" rx="5" class="${n === 3 ? "fa" : "fm"}"/></g>${I(ic, 42 + n * 74, 92 - h, 24, { id: "i" + n, c: n === 3 ? "ca" : "" })}${T(54 + n * 74, 142, l, { c: "tb" })}`).join("")}${ground(124)}`,
    a: TP.flatMap((_, n) => [K("t" + n, "transform", [[.06 + n * .18, "scaleY(0)"], [.18 + n * .18, "scaleY(1)"]]), ...pop("i" + n, .16 + n * .18, .24 + n * .18)]) };

  const TR = [["user", "Settlor", "pemilik harta"], ["landmark", "Trustee", "pengelola"], ["users", "Beneficiary", "penerima manfaat"]];
  S.trust = { d: 6, cap: "Trust: pemilik menitipkan harta ke pengelola, lalu manfaatnya diterima orang lain, misalnya cucu menerima uang bulanan.", svg: () => `
    ${TR.map(([ic, a, b], n) => `${I(ic, 32 + n * 110, 30, 36)}${T(50 + n * 110, 92, a, { c: "tb" })}${T(50 + n * 110, 108, b)}`).join("")}
    <path class="lm dash" d="M78 48H138M188 48H248"/>
    <g data-a="hr">${I("package", 126, 6, 22, { c: "ca" })}</g>
    ${[0, 1, 2].map(n => coin(238, 48, 6, { id: "c" + n })).join("")}${T(214, 132, "tiap bulan", { id: "lb" })}`,
    a: [K("hr", "transform", [[.06, "translateX(-90px)"], [.3, "translateX(0px)"]]), ...fadeIn("hr", .06, .12),
      ...[0, 1, 2].flatMap(n => [K("c" + n, "transform", [[.36 + n * .14, "translateX(-50px)"], [.48 + n * .14, "translateX(0px)"]]), K("c" + n, "opacity", [[.36 + n * .14, 0], [.4 + n * .14, 1], [.48 + n * .14, 1], [.52 + n * .14, n === 2 ? 1 : 0]])]), ...fadeIn("lb", .4, .5)] };

  S.gplp = { d: 6, cap: "LP (dana pensiun, asuransi, orang kaya) menyetor uang. GP mengelola dan membeli perusahaan. Uang LP terkunci bertahun-tahun.", svg: () => `
    ${I("piggy-bank", 18, 34, 40)}${T(38, 96, "LP", { c: "tb" })}${T(38, 110, "pemilik uang")}
    ${I("briefcase", 140, 34, 40, { c: "ca" })}${T(160, 96, "GP", { c: "tb" })}${T(160, 110, "pengelola")}
    ${I("factory", 248, 18, 30)}${I("factory", 276, 44, 30)}${T(276, 96, "perusahaan")}${T(276, 110, "yang dibeli")}
    <path class="lm dash" d="M64 54H134M186 54H244"/>
    ${coin(120, 54, 7, { id: "c1" })}${coin(232, 54, 7, { id: "c2" })}
    ${I("lock", 88, 22, 20, { id: "lk", c: "cd" })}${T(98, 138, "terkunci bertahun-tahun", { id: "lt", c: "td" })}`,
    a: [K("c1", "transform", [[.06, "translateX(-56px)"], [.28, "translateX(0px)"]]), ...fadeIn("c1", .06, .12), K("c2", "transform", [[.32, "translateX(-46px)"], [.52, "translateX(0px)"]]), ...fadeIn("c2", .32, .38), ...pop("lk", .58, .68), ...fadeIn("lt", .64, .74)] };

  S.duapuluh = { d: 6, cap: "Skema 2 and 20: pengelola memungut 2% dana setiap tahun, untung atau rugi, ditambah 20% dari keuntungannya.", svg: () => `
    ${I("briefcase", 146, 8, 28, { c: "ca" })}${T(160, 50, "Pengelola", { c: "tb" })}
    <rect x="40" y="40" width="70" height="80" rx="6" class="fa"/>${T(75, 84, "Dana", { c: "tb dark" })}${T(75, 136, "2% tiap tahun", { c: "tb" })}
    <rect data-a="s" x="40" y="32" width="70" height="6" rx="2" class="fd" style="opacity:0"/>
    <rect x="210" y="64" width="70" height="56" rx="6" class="fu"/>${T(245, 100, "Untung", { c: "tb dark" })}${T(245, 136, "20% untung", { c: "tb" })}
    <rect x="210" y="64" width="70" height="12" rx="3" class="ghost"/>
    <rect data-a="p" x="210" y="64" width="70" height="12" rx="3" class="fd" style="opacity:0"/>
    ${T(160, 96, "untung atau rugi", { id: "ur" })}`,
    a: [K("s", "transform", [[.06, "translate(0px,0px)"], [.2, "translate(106px,-12px)"], [.22, "translate(0px,0px)"], [.36, "translate(106px,-12px)"], [.38, "translate(0px,0px)"], [.52, "translate(106px,-12px)"]]),
      K("s", "opacity", [[.04, 0], [.06, 1], [.2, 1], [.21, 0], [.22, 1], [.36, 1], [.37, 0], [.38, 1], [.52, 1], [.56, 0]]), ...fadeIn("ur", .1, .2),
      K("p", "transform", [[.56, "translate(0px,0px)"], [.76, "translate(-64px,-40px)"]]), K("p", "opacity", [[.54, 1], [.74, 1], [.8, 0]])] };

  S.lelang = { d: 6, cap: "1988: perang tawaran untuk RJR Nabisco. KKR menang dengan nilai 25 miliar dolar, LBO terbesar di zamannya.", svg: () => `
    ${I("users", 18, 50, 34)}${T(35, 104, "Penawar lain")}
    ${I("building-2", 136, 48, 48)}${T(160, 116, "RJR Nabisco", { c: "tb" })}${T(160, 130, "rokok dan biskuit")}
    ${I("briefcase", 268, 50, 34, { c: "ca" })}${T(285, 104, "KKR", { c: "tb" })}${I("crown", 274, 26, 22, { id: "cr", c: "ca" })}
    <rect x="98" y="10" width="124" height="28" rx="10" class="tagb"/>
    ${T(160, 29, "tawaran", { id: "t0", c: "tb", st: "opacity:0" })}${T(160, 29, "tawaran naik", { id: "t1", c: "tb", st: "opacity:0" })}${T(160, 29, "25 miliar dolar", { id: "t2", c: "tb" })}
    ${I("gavel", 228, 8, 22, { id: "gv" })}`,
    a: [...swap(["t0", "t1", "t2"], [.28, .56]), ...pop("gv", .58, .66), ...pop("cr", .66, .76)] };

  const PM = [["piggy-bank", "Dana pensiun"], ["shield-check", "Asuransi"], ["landmark", "Sovereign wealth fund"]];
  S.pemilik = { d: 6, cap: "Uang private equity banyak berasal dari dana pensiun, asuransi, dan dana kekayaan negara. Tabungan pensiun pekerja ikut tertanam di sana.", svg: () => `
    ${PM.map(([ic, l], n) => `${I(ic, 16, 10 + n * 42, 26)}${T(48, 28 + n * 42, l, { a: "start" })}`).join("")}
    <path class="lm dash" d="M176 23 226 60M176 65H226M176 107 226 70"/>
    ${I("briefcase", 232, 44, 40, { c: "ca" })}${T(252, 104, "Private equity", { c: "tb" })}
    ${[0, 1, 2].map(n => coin(222, 64, 6, { id: "c" + n })).join("")}`,
    a: [0, 1, 2].flatMap(n => [K("c" + n, "transform", [[.1 + n * .16, `translate(-46px,${(n - 1) * 42}px)`], [.26 + n * .16, "translate(0px,0px)"]]), K("c" + n, "opacity", [[.08 + n * .16, 0], [.12 + n * .16, 1], [.26 + n * .16, 1], [.3 + n * .16, n === 2 ? 1 : 0]])]) };

  S.panikmenyebar = { d: 6, cap: "November 1997: 16 bank ditutup tanpa jaminan simpanan. Nasabah bank lain ikut panik dan menarik uang, krisis membesar.", svg: () => `
    ${T(160, 18, "November 1997: 16 bank ditutup", { c: "tb" })}
    ${[0, 1, 2, 3, 4, 5].map(n => `${I("building-2", 18 + n * 50, 34, 34, { st: n < 2 ? "opacity:.4" : "" })}${n < 2 ? I("circle-x", 40 + n * 50, 28, 18, { id: "x" + n, c: "cd" }) : I("user", 26 + n * 50, 80, 20, { id: "u" + n })}`).join("")}
    ${T(160, 134, "Tanpa jaminan simpanan, panik menular", { c: "tb td", id: "lb" })}`,
    a: [...pop("x0", .06, .16), ...pop("x1", .14, .24), ...[2, 3, 4, 5].flatMap(n => [K("u" + n, "transform", [[.3 + (n - 2) * .08, "translateY(-30px)"], [.4 + (n - 2) * .08, "translateY(0px)"]]), ...fadeIn("u" + n, .3 + (n - 2) * .08, .36 + (n - 2) * .08)]), ...fadeIn("lb", .72, .8)] };

  S.awas = { d: 6, cap: "OJK mengawasi bank, asuransi, sampai pinjaman online. Cek dulu lembaganya terdaftar sebelum menaruh uang.", svg: () => `
    <g data-a="ey">${I("eye", 148, 8, 24, { c: "ca" })}</g>${T(160, 46, "OJK", { c: "tb" })}
    ${[["landmark", "Bank"], ["shield-check", "Asuransi"], ["smartphone", "Pinjaman online"]].map(([ic, l], n) => `${I(ic, 42 + n * 100, 62, 32)}${T(58 + n * 100, 116, l)}${I("circle-check", 66 + n * 100, 56, 16, { id: "k" + n, c: "cu" })}`).join("")}
    ${T(160, 140, "cek: terdaftar dan diawasi?", { c: "tb", id: "lb" })}`,
    a: [K("ey", "transform", [[.06, "translateX(-100px)"], [.3, "translateX(100px)"], [.5, "translateX(0px)"]]), ...[0, 1, 2].flatMap(n => pop("k" + n, .14 + n * .12, .22 + n * .12)), ...fadeIn("lb", .56, .66)] };

  const MNM = [80, 78, 77, 75, 74, 72, 71, 69];
  S.minimum = { d: 6, cap: "Bayar minimum saja: sisa tagihan terus dibungakan, jadi utangnya turun sangat pelan dan total yang dibayar membengkak.", svg: () => `
    ${I("credit-card", 20, 12, 26)}${T(54, 30, "Sisa tagihan kalau hanya bayar minimum", { a: "start", c: "tb" })}
    ${MNM.map((h, n) => `<g data-a="b${n}" style="transform-origin:bottom"><rect x="${36 + n * 32}" y="${124 - h}" width="22" height="${h}" rx="4" class="fd"/></g>`).join("")}
    ${T(36, 142, "bulan 1", { a: "start" })}${T(282, 142, "bulan 8", { a: "end" })}${I("hourglass", 148, 128, 18, { id: "hg", c: "ca" })}${ground(124)}`,
    a: [...MNM.map((_, n) => K("b" + n, "transform", [[.04 + n * .08, "scaleY(0)"], [.12 + n * .08, "scaleY(1)"]])), ...pop("hg", .72, .82)] };

  S.numpuk = { d: 6, cap: "Cicilan paylater terasa kecil, tapi mudah menumpuk di banyak aplikasi. Tunggakan tercatat di SLIK OJK.", svg: () => `
    ${[0, 1, 2].map(n => I("smartphone", 20, 12 + n * 40, 28)).join("")}${T(52, 140, "banyak aplikasi")}
    <path class="lm dash" d="M54 26 196 46M54 66 196 76M54 106 196 106"/>
    ${[0, 1, 2, 3, 4].map(n => `<rect data-a="k${n}" x="200" y="${110 - n * 16}" width="64" height="14" rx="3" class="${n % 2 ? "fm" : "fa"}"/>`).join("")}
    ${T(232, 18, "Total cicilan", { c: "tb", id: "tt" })}${ground(124)}
    ${I("file-text", 139, 96, 22, { id: "sl", c: "cd" })}${T(152, 140, "tercatat di SLIK", { id: "sk" })}`,
    a: [...[0, 1, 2, 3, 4].flatMap(n => [K("k" + n, "transform", [[.06 + n * .1, "translateY(-60px)"], [.14 + n * .1, "translateY(0px)"]], BOUNCE), ...fadeIn("k" + n, .06 + n * .1, .1 + n * .1)]), ...pop("tt", .56, .64), ...pop("sl", .68, .78), ...fadeIn("sk", .72, .8)] };

  const FE = Array.from({ length: 12 }, (_, n) => [40 + n * 21.8, (124 - 84 * (12 - n) / 12).toFixed(1)]);
  S.flat = { d: 6, cap: "Bunga flat dihitung dari pokok awal, jadi tetap Rp120.000 tiap bulan. Bunga efektif dihitung dari sisa pokok, jadi makin kecil.", svg: () => `
    <path class="lm" d="M40 20V124H284"/>${T(40, 140, "bulan 1", { a: "start" })}${T(280, 140, "bulan 12", { a: "end" })}
    <path data-a="ar" class="rec" d="M40 40H280L${FE.map(([x, y]) => `${x} ${y}`).reverse().join(" L")}Z" style="opacity:1"/>
    <path data-a="fl" class="lbad" ${DR} d="M40 40H280"/>${T(44, 30, "flat: tetap Rp120rb/bulan", { a: "start", c: "td tb" })}
    <path data-a="ef" class="lacc" ${DR} d="M${FE.map(([x, y]) => `${x} ${y}`).join(" L")}"/>${T(48, 116, "efektif: dari sisa pokok", { a: "start", c: "tu tb" })}
    ${T(222, 64, "kelebihan bayar", { id: "lb", c: "td" })}`,
    a: [...draw("fl", .06, .4), ...draw("ef", .2, .56), ...fadeIn("ar", .58, .7), ...fadeIn("lb", .66, .76)] };

  S.legal = { d: 6, cap: "Pinjol legal terdaftar dan diawasi OJK. Yang ilegal meminta akses ke seluruh kontak, lalu meneror keluarga dan teman.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    ${I("smartphone", 52, 30, 44)}${I("badge-check", 86, 20, 22, { id: "ok", c: "cu" })}${T(74, 104, "Legal", { c: "tb tu" })}${T(74, 120, "terdaftar di OJK")}
    ${I("smartphone", 220, 30, 44)}${I("triangle-alert", 254, 20, 22, { id: "al", c: "cd" })}${T(242, 104, "Ilegal", { c: "tb td" })}${T(242, 120, "sedot kontak, teror")}
    ${[0, 1, 2].map(n => `<g data-a="u${n}">${I("user", 284, 30 + n * 22, 16)}</g>`).join("")}`,
    a: [...pop("ok", .08, .18), ...pop("al", .3, .4), ...[0, 1, 2].flatMap(n => [K("u" + n, "transform", [[.42 + n * .08, "translateX(0px)"], [.54 + n * .08, `translate(-48px,${(1 - n) * 22}px)`]]), K("u" + n, "opacity", [[.52 + n * .08, 1], [.56 + n * .08, 0]])])] };

  const DF = [["Meksiko", "1982"], ["Brasil", ""], ["Argentina", ""], ["dan lainnya", ""]];
  S.default = { d: 6, cap: "1982 Meksiko tak sanggup bayar utang, lalu banyak negara Amerika Latin menyusul. Tahun 1980-an disebut dekade yang hilang.", svg: () => `
    ${DF.map(([a, b], n) => `${I("landmark", 26 + n * 74, 26, 36)}${I("circle-x", 52 + n * 74, 18, 18, { id: "x" + n, c: "cd" })}${T(44 + n * 74, 84, a, { c: "tb" })}${b ? T(44 + n * 74, 98, b) : ""}`).join("")}
    ${T(160, 132, "1980-an: dekade yang hilang", { c: "tb td", id: "lb" })}`,
    a: [...DF.flatMap((_, n) => pop("x" + n, .08 + n * .14, .16 + n * .14)), ...fadeIn("lb", .7, .8)] };

  S.evergrande = { d: 6, cap: "Evergrande terus berutang untuk membangun. Saat Beijing membatasi utang pengembang tahun 2020, ia jatuh, dan permintaan nikel serta batu bara Indonesia ikut tertekan.", svg: () => `
    ${[0, 1, 2, 3, 4, 5].map(n => `<rect data-a="f${n}" x="40" y="${108 - n * 16}" width="60" height="14" rx="2" class="${n % 2 ? "fm" : "fa"}"/>`).join("")}${T(70, 140, "Evergrande", { c: "tb" })}
    ${I("heart-crack", 104, 14, 22, { id: "hc", c: "cd" })}
    ${I("gavel", 146, 44, 30, { id: "gv" })}${T(161, 96, "2020: utang")}${T(161, 110, "dibatasi")}
    ${I("pickaxe", 236, 40, 32)}${I("trending-down", 270, 26, 20, { id: "dn", c: "cd" })}${T(252, 96, "nikel, batu bara")}${T(252, 110, "Indonesia")}${ground(122)}`,
    a: [...[0, 1, 2, 3, 4, 5].flatMap(n => [K("f" + n, "transform", [[.04 + n * .06, "translateY(-20px)"], [.1 + n * .06, "translateY(0px)"]]), ...fadeIn("f" + n, .04 + n * .06, .08 + n * .06)]), ...pop("gv", .44, .54), ...pop("hc", .56, .64), ...pop("dn", .7, .8)] };

  S.lunas = { d: 6, cap: "Utang juga soal kendali. Tahun 2006 Indonesia melunasi sisa utang IMF sekitar 3,2 miliar dolar, empat tahun lebih cepat dari jadwal.", svg: () => `
    ${T(160, 18, "Sisa utang IMF", { c: "tb" })}
    <path class="lm" d="M40 100H284"/><path class="lm dash" d="M40 40 280 100"/>
    <path data-a="ln" class="ln lacc thick" ${DR} d="M40 40 206 100"/>
    ${T(40, 120, "1997", { a: "start" })}${T(206, 120, "2006: lunas", { c: "tb tu", id: "l1" })}${T(282, 120, "2010", { a: "end" })}${T(282, 134, "jadwal", { a: "end" })}
    ${I("circle-check", 196, 70, 20, { id: "ck", c: "cu" })}${T(120, 140, "4 tahun lebih cepat", { id: "l2", c: "tb" })}`,
    a: [...draw("ln", .06, .56), ...pop("ck", .56, .66), ...pop("l1", .6, .7), ...fadeIn("l2", .7, .8)] };

  S.guncang = { d: 6, cap: "1997 belum ada penjaminan simpanan, nasabah berebut menarik uang. 2008 sudah ada LPS, jadi nasabah lebih tenang.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    ${I("landmark", 18, 30, 40)}${[0, 1, 2].map(n => I("user", 66 + n * 26, 46, 22, { id: "r" + n })).join("")}${T(80, 104, "1997", { c: "tb" })}${T(80, 120, "tanpa jaminan: rush")}
    ${I("landmark", 186, 30, 40)}${I("shield-check", 216, 22, 22, { id: "sh", c: "cu" })}${[0, 1].map(n => I("user", 248 + n * 26, 46, 22)).join("")}${T(240, 104, "2008", { c: "tb" })}${T(240, 120, "ada LPS: lebih tenang")}`,
    a: [...[0, 1, 2].flatMap(n => [K("r" + n, "transform", [[.06 + n * .06, "translateX(80px)"], [.24 + n * .06, "translateX(0px)"]]), ...fadeIn("r" + n, .06 + n * .06, .12 + n * .06)]), ...pop("sh", .5, .6)] };

  S.lockdown = { d: 6, cap: "Maret 2020: toko, kantor, dan perjalanan berhenti hampir bersamaan. Krisisnya bukan dari bank, tapi dari kegiatan yang mendadak berhenti.", svg: () => `
    ${[["store", "Toko"], ["building-2", "Kantor"], ["plane", "Perjalanan"]].map(([ic, l], n) => `${I(ic, 44 + n * 92, 10, 30)}${I("pause", 66 + n * 92, 4, 16, { id: "p" + n, c: "cd" })}${T(59 + n * 92, 54, l)}`).join("")}
    <path data-a="ln" class="ln lacc" ${DR} d="M24 88 150 84 172 128 210 112 296 96"/>${T(178, 144, "2020", { c: "tb" })}${T(24, 80, "kegiatan ekonomi", { a: "start" })}`,
    a: [...[0, 1, 2].flatMap(n => pop("p" + n, .08 + n * .08, .16 + n * .08)), ...draw("ln", .3, .86)] };

  S.subsidi = { d: 6, cap: "Subsidi membuat BBM murah untuk pembeli, tapi mahal untuk APBN: lebih dari Rp500 triliun untuk energi tahun 2022, lalu harga Pertalite dinaikkan.", svg: () => `
    ${I("landmark", 34, 26, 40)}${T(54, 84, "APBN", { c: "tb" })}${T(54, 98, "subsidi energi")}${T(54, 112, "Rp500 triliun+", { c: "td tb" })}
    <path class="lm dash" d="M80 46H200"/>${[0, 1, 2].map(n => coin(190, 46, 7, { id: "c" + n })).join("")}
    ${I("fuel", 210, 24, 40)}${T(230, 84, "Pertalite 2022", { c: "tb" })}
    <rect x="175" y="94" width="110" height="26" rx="8" class="tagb"/>${T(230, 112, "Rp7.650/liter", { id: "p0", c: "tb", st: "opacity:0" })}${T(230, 112, "Rp10.000/liter", { id: "p1", c: "tb td" })}
    ${I("trending-up", 291, 97, 20, { id: "up", c: "cd" })}`,
    a: [...[0, 1, 2].flatMap(n => [K("c" + n, "transform", [[.06 + n * .1, "translateX(-110px)"], [.24 + n * .1, "translateX(0px)"]]), K("c" + n, "opacity", [[.04 + n * .1, 0], [.08 + n * .1, 1], [.24 + n * .1, 1], [.28 + n * .1, n === 2 ? 1 : 0]])]), ...swap(["p0", "p1"], [.62]), ...pop("up", .66, .76)] };

  S.talangan = { d: 6, cap: "Saat utang tak bisa dibayar, negara yang menanggung, dan ujungnya dibayar dari pajak, seperti utang Pertamina 1975 dan obligasi rekap 1999.", svg: () => `
    ${I("receipt", 146, 6, 28)}${T(160, 48, "Pajak", { c: "tb" })}
    <path class="lm dash" d="M136 46 86 76M184 46 234 76"/>
    ${I("fuel", 54, 80, 30)}${T(70, 126, "Pertamina 1975", { c: "tb" })}${T(70, 140, "±10,5 miliar dolar")}
    ${I("landmark", 226, 80, 30)}${T(242, 126, "Obligasi rekap 1999", { c: "tb" })}${T(242, 140, "±Rp430 triliun")}
    ${coin(84, 74, 7, { id: "a" })}${coin(236, 74, 7, { id: "b" })}`,
    a: [K("a", "transform", [[.1, "translate(52px,-30px)"], [.34, "translate(0px,0px)"]]), ...fadeIn("a", .1, .16), K("b", "transform", [[.4, "translate(-52px,-30px)"], [.64, "translate(0px,0px)"]]), ...fadeIn("b", .4, .46)] };

  S.bonanza = { d: 6, cap: "Embargo minyak 1973 membuat harga minyak naik sekitar empat kali lipat. Indonesia, saat itu pengekspor minyak, mendadak kaya.", svg: () => `
    ${I("fuel", 28, 28, 36)}${T(46, 84, "Harga minyak", { c: "tb" })}
    <g data-a="pb" style="transform-origin:bottom"><rect x="96" y="30" width="34" height="92" rx="4" class="fa"/></g><rect x="96" y="99" width="34" height="23" rx="4" class="ghost"/>${T(113, 140, "±4 kali", { c: "tb", id: "x4" })}${T(113, 22, "1973", { c: "tb" })}
    <path class="lm dash" d="M140 70H186"/>
    ${I("coins", 192, 48, 32, { id: "cn" })}${I("school", 250, 48, 32, { id: "sc", c: "ca" })}${T(240, 100, "sekolah Inpres", { c: "tb" })}${T(240, 114, "dan puskesmas")}${ground(122)}`,
    a: [K("pb", "transform", [[.06, "scaleY(.25)"], [.4, "scaleY(1)"]]), ...pop("x4", .4, .5), ...pop("cn", .5, .6), ...pop("sc", .66, .76)] };

  S.komoditas = { d: 6, cap: "1986 harga minyak jatuh di bawah 10 dolar per barel. Penerimaan negara, yang sekitar 70% dari migas, ikut terpukul.", svg: () => `
    <path data-a="ln" class="ln lbad" ${DR} d="M24 36 80 40 120 46 150 110 190 116"/>${T(24, 24, "Harga minyak", { a: "start", c: "tb" })}${T(150, 132, "1986: < $10", { c: "td tb" })}
    <rect x="228" y="30" width="56" height="90" rx="4" class="fm"/>
    <g data-a="mg" style="transform-origin:bottom;transform:scaleY(.4)"><rect x="228" y="57" width="56" height="63" rx="4" class="fa"/></g>
    ${T(256, 20, "Penerimaan", { c: "tb" })}${T(256, 136, "porsi migas")}${ground(120)}`,
    a: [...draw("ln", .06, .5), K("mg", "transform", [[.36, "scaleY(1)"], [.66, "scaleY(.4)"]])] };

  S.ptkp = { d: 6, cap: "Tidak semua gaji kena pajak. Biaya jabatan, iuran pensiun, dan PTKP dikurangi dulu; hanya sisanya yang dikenai tarif.", svg: () => `
    ${T(24, 22, "Penghasilan setahun", { a: "start", c: "tb" })}
    <rect x="24" y="36" width="272" height="36" rx="6" class="fc"/>
    <rect data-a="s0" x="24" y="36" width="26" height="36" rx="4" class="fm"/>
    <rect data-a="s1" x="52" y="36" width="108" height="36" rx="4" class="fu"/>${T(106, 58, "PTKP", { c: "tb dark", id: "t1" })}
    <rect data-a="s2" x="162" y="36" width="134" height="36" rx="4" class="fa"/>${T(229, 58, "kena pajak", { c: "tb dark", id: "t2" })}
    ${T(37, 92, "biaya", { id: "l0" })}${T(37, 104, "jabatan", { id: "l0b" })}${T(106, 92, "lajang: Rp54 juta", { id: "l1" })}${T(106, 106, "bebas pajak", { id: "l1b" })}${T(229, 92, "baru dikenai tarif", { id: "l2" })}`,
    a: [...fadeIn("s0", .08, .18), ...fadeIn("l0", .12, .2), ...fadeIn("l0b", .12, .2), ...fadeIn("s1", .26, .38), ...fadeIn("t1", .3, .4), ...fadeIn("l1", .32, .42), ...fadeIn("l1b", .36, .46), ...fadeIn("s2", .52, .64), ...fadeIn("t2", .56, .66), ...fadeIn("l2", .6, .7)] };

  S.omzet = { d: 5, cap: "Pajak usaha kecil dihitung dari omzet: 0,5% dari semua penjualan. Tiap Rp1 juta penjualan, pajaknya Rp5.000.", svg: () => `
    ${I("store", 24, 38, 40)}${T(44, 98, "Warung", { c: "tb" })}
    <rect x="88" y="36" width="116" height="44" rx="10" class="fc"/>${T(146, 54, "Penjualan")}${T(146, 71, "Rp1 juta", { c: "tb" })}${T(146, 98, "× 0,5%", { id: "x" })}
    <path class="lm dash" d="M212 58H246"/>${coin(229, 58, 8, { id: "k" })}
    ${I("landmark", 254, 38, 40)}${T(274, 98, "Negara", { c: "tb" })}${T(274, 114, "+ Rp5.000", { id: "r", c: "tu" })}`,
    a: [...pop("x", .2, .3), K("k", "transform", [[.4, "translateX(-14px)"], [.66, "translateX(0px)"]]), ...fadeIn("k", .4, .46), ...pop("r", .68, .78)] };
  S.emas = { d: 6, cap: "Sejak 1944 mata uang dunia dipatok ke dolar, dan dolar dipatok ke emas. Tahun 1971 ikatan dolar ke emas diputus, lalu kurs mengambang.", svg: () => `
    ${I("banknote", 28, 36, 40)}${T(48, 98, "Mata uang", { c: "tb" })}${T(48, 114, "negara lain")}
    ${I("circle-dollar-sign", 140, 36, 40)}${T(160, 98, "Dolar", { c: "tb" })}
    ${I("coins", 252, 36, 40)}${T(272, 98, "Emas", { c: "tb" })}${T(272, 114, "35 dolar per ons")}
    <path data-a="p1" class="lacc" ${DR} d="M80 56H128"/><path class="lm dash" d="M192 56H240"/><path data-a="p2" class="lacc" ${DR} style="opacity:0" d="M192 56H240"/>
    ${I("circle-x", 204, 44, 24, { id: "x", c: "cd" })}${T(216, 26, "diputus 1971", { id: "l", c: "td tb" })}`,
    a: [...draw("p2", .08, .2), K("p2", "opacity", [[.07, 0], [.08, 1], [.56, 1], [.64, 0]]), ...draw("p1", .24, .38), ...pop("x", .58, .68), ...fadeIn("l", .64, .72)] };
  S.umkm500 = { d: 6, cap: "Omzet Rp800 juta setahun: Rp500 juta pertama bebas. Hanya Rp300 juta di atasnya yang kena 0,5%, yaitu Rp1,5 juta.", svg: () => `
    ${T(24, 22, "Omzet Rp800 juta setahun", { a: "start", c: "tb" })}
    <rect x="24" y="36" width="272" height="36" rx="6" class="fc"/>
    <g data-a="a" style="transform-origin:left"><rect x="24" y="36" width="168" height="36" rx="4" class="fu"/></g>${T(108, 58, "Rp500 juta: bebas", { c: "tb dark", id: "ta" })}
    <g data-a="b" style="transform-origin:left"><rect x="194" y="36" width="102" height="36" rx="4" class="fa"/></g>${T(245, 58, "Rp300 juta", { c: "tb dark", id: "tb" })}
    ${T(245, 94, "× 0,5%", { id: "x" })}${T(245, 114, "= Rp1,5 juta", { c: "tb", id: "r" })}`,
    a: [K("a", "transform", [[.06, "scaleX(0)"], [.36, "scaleX(1)"]], "linear"), ...fadeIn("ta", .3, .38), K("b", "transform", [[.38, "scaleX(0)"], [.56, "scaleX(1)"]], "linear"), ...fadeIn("tb", .54, .6), ...fadeIn("x", .6, .68), ...pop("r", .68, .78)] };

  // ---------- Go Deeper: pajak, sistem, global, pertumbuhan, pemikir ----------
  // garis waktu 3–4 titik: [ikon, label tebal, baris 1, baris 2]
  const tline = (cap, items) => {
    const n = items.length, x0 = n === 4 ? 44 : 54, st = n === 4 ? 77.3 : 106;
    return { d: 6, cap, svg: () => `<path data-a="ln" class="lm" ${DR} d="M${x0} 74H${x0 + st * (n - 1)}"/>
      ${items.map(([ic, y, a, b], i) => { const x = x0 + i * st; return `<g data-a="v${i}">${I(ic, x - 16, 18, 32, { c: i === n - 1 ? "ca" : "" })}<circle cx="${x}" cy="74" r="5" class="${i === n - 1 ? "fa" : "dot"}"/>${T(x, 98, y, { c: "tb" })}${T(x, 114, a)}${T(x, 128, b)}</g>`; }).join("")}`,
      a: [...draw("ln", .04, .7), ...items.flatMap((_, i) => pop("v" + i, .06 + i * (.78 / n), .16 + i * (.78 / n)))] };
  };

  // adegan asal-usul (asal.js): tempat dan tahun di atas, lalu tiga gambar berurutan: masalahnya, idenya, hasilnya.
  // solo: labelnya sudah menjelaskan, jadi keterangan panjang hanya untuk pembaca layar.
  // pic: [ikon (boleh beberapa, dipisah spasi), label tebal, label kecil, "bad" kalau itu masalahnya]
  const asal = (when, pic) => {
    const X = [56, 160, 264], half = ic => { const n = ic.split(" ").length; return n === 1 ? 19 : n === 2 ? 27 : 30; };
    const row = (ic, x, c) => { const a = ic.split(" "), z = a.length === 1 ? 38 : a.length === 2 ? 28 : 24, st = a.length === 3 ? 18 : z - 2, x0 = x - (st * (a.length - 1) + z) / 2; return a.map((k, i) => I(k, x0 + i * st, 73 - z / 2, z, { c })).join(""); };
    return { d: 6, solo: true, cap: `${when}. ${pic.map(q => `${q[1]}, ${q[2]}`).join(" → ")}.`, svg: () => `
      ${T(160, 32, when, { c: "tb", id: "w" })}
      ${pic.map(([ic, b, t, bad], i) => `<g data-a="p${i}">${row(ic, X[i], bad ? "cd" : i === 2 ? "cu" : "ca")}</g>${T(X[i], 113, b, { c: "tb", id: "b" + i })}${T(X[i], 129, t, { id: "t" + i })}`).join("")}
      ${[0, 1].map(i => { const a = X[i] + half(pic[i][0]) + 9, z = X[i + 1] - half(pic[i + 1][0]) - 9; return `<path data-a="g${i}" class="ln" ${DR} d="M${a} 73H${z}"/><path data-a="h${i}" class="ln" d="M${z - 5} 68l5 5-5 5"/>`; }).join("")}`,
      a: [...fadeIn("w", .02, .08), ...[0, 1, 2].flatMap(i => [...pop("p" + i, .06 + i * .26, .16 + i * .26), ...fadeIn("b" + i, .12 + i * .26, .18 + i * .26), ...fadeIn("t" + i, .14 + i * .26, .2 + i * .26)]),
        ...[0, 1].flatMap(i => [...draw("g" + i, .22 + i * .26, .3 + i * .26), ...fadeIn("h" + i, .28 + i * .26, .31 + i * .26)])] };
  };

  S.teh = { d: 6, cap: "16 Desember 1773: penduduk koloni Amerika membuang teh ke pelabuhan Boston, menolak dipajaki parlemen yang tidak mewakili mereka.", svg: () => `
    ${I("ship", 30, 30, 48)}
    <path class="lwater" d="M14 112q12-8 24 0t24 0 24 0 24 0 24 0"/>
    ${[0, 1, 2].map(n => `<g data-a="k${n}">${I("package", 40 + n * 22, 96, 18, { c: "ca" })}</g>`).join("")}
    ${T(222, 34, "Boston, 1773", { c: "tb" })}${T(222, 50, "teh dibuang ke laut")}
    ${I("vote", 206, 66, 30, { id: "vt", c: "ca" })}${T(222, 116, "Pajak harus disetujui", { c: "tb", id: "l1" })}${T(222, 132, "wakil rakyat", { id: "l2" })}`,
    a: [...[0, 1, 2].flatMap(n => [K("k" + n, "transform", [[.06 + n * .1, "translate(0px,-62px)"], [.2 + n * .1, "translate(0px,0px)"]]), ...fadeIn("k" + n, .06 + n * .1, .1 + n * .1)]), ...pop("vt", .56, .66), ...fadeIn("l1", .62, .7), ...fadeIn("l2", .66, .74)] };

  S.duakas = { d: 6, cap: "Pajak dipungut dua tingkat: pajak pusat masuk APBN, pajak daerah masuk APBD untuk jalan daerah, puskesmas, dan sekolah.", svg: () => `
    ${I("receipt", 64, 8, 28)}${T(78, 52, "PPh, PPN, cukai")}${I("receipt", 228, 8, 28)}${T(242, 52, "pajak kendaraan, PBB")}
    <path class="lm dash" d="M78 58V80M242 58V80"/>
    ${I("landmark", 60, 82, 36)}${T(78, 136, "APBN: pusat", { c: "tb" })}${I("map", 224, 82, 36)}${T(242, 136, "APBD: daerah", { c: "tb" })}
    ${coin(78, 72, 7, { id: "a" })}${coin(242, 72, 7, { id: "b" })}
    <path class="lm dash" d="M160 14V136"/>`,
    a: [K("a", "transform", [[.1, "translateY(-10px)"], [.34, "translateY(0px)"]]), ...fadeIn("a", .1, .16), K("b", "transform", [[.4, "translateY(-10px)"], [.64, "translateY(0px)"]]), ...fadeIn("b", .4, .46)] };

  S.hindar = { d: 6, cap: "Tax avoidance memanfaatkan celah aturan: legal, tapi sering dianggap tidak etis. Tax evasion menyembunyikan penghasilan: tindak pidana.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    <rect x="70" y="30" width="10" height="54" rx="3" class="fm"/><path data-a="pa" class="ln lacc" ${DR} d="M24 80C40 80 50 18 75 18S110 80 130 80"/>
    ${T(76, 104, "Tax avoidance", { c: "tb" })}${T(76, 118, "lewat celah aturan")}${T(76, 132, "legal, tapi tak etis", { id: "l1" })}
    ${I("eye-off", 196, 28, 30)}${coin(246, 50, 9)}${I("gavel", 258, 14, 26, { id: "gv", c: "cd" })}
    ${T(240, 104, "Tax evasion", { c: "tb" })}${T(240, 118, "menutupi penghasilan")}${T(240, 132, "tindak pidana", { id: "l2", c: "td tb" })}`,
    a: [...draw("pa", .06, .4), ...fadeIn("l1", .4, .48), ...pop("gv", .58, .68), ...pop("l2", .66, .76)] };

  S.pindahlaba = { d: 6, cap: "Anak usaha di negara bertarif tinggi membayar mahal ke anak usaha di negara bertarif rendah. Labanya seolah pindah ke sana.", svg: () => `
    ${I("building-2", 30, 14, 34)}${T(47, 62, "Pajak tinggi", { c: "tb" })}${I("building-2", 256, 14, 34)}${T(273, 62, "Pajak rendah", { c: "tb" })}
    <path class="lm dash" d="M72 30H250"/>${T(160, 24, "bayar merek, paten: mahal", { id: "iv" })}
    <g data-a="h1" style="transform-origin:bottom;transform:scaleY(.2)"><rect x="30" y="74" width="34" height="50" rx="4" class="fa"/></g>
    <g data-a="h2" style="transform-origin:bottom"><rect x="256" y="74" width="34" height="50" rx="4" class="fa"/></g>
    ${T(47, 140, "laba tercatat")}${T(273, 140, "laba tercatat")}${ground(124)}
    ${[0, 1].map(n => coin(240, 44, 7, { id: "c" + n })).join("")}`,
    a: [...fadeIn("iv", .04, .12), ...[0, 1].flatMap(n => [K("c" + n, "transform", [[.12 + n * .14, "translateX(-160px)"], [.3 + n * .14, "translateX(0px)"]]), K("c" + n, "opacity", [[.1 + n * .14, 0], [.14 + n * .14, 1], [.3 + n * .14, 1], [.34 + n * .14, 0]])]),
      K("h1", "transform", [[.2, "scaleY(1)"], [.6, "scaleY(.2)"]]), K("h2", "transform", [[.2, "scaleY(.2)"], [.6, "scaleY(1)"]])] };

  const BL = [80, 70, 84, 66, 76];
  S.balapan = { d: 6, cap: "Negara-negara berlomba menurunkan pajak perusahaan untuk menarik investasi. Kalau semua ikut memotong, penerimaan semuanya menyusut.", svg: () => `
    ${T(160, 16, "Tarif pajak perusahaan", { c: "tb" })}
    ${BL.map((h, n) => `<g data-a="b${n}" style="transform-origin:bottom;transform:scaleY(.4)"><rect x="${40 + n * 50}" y="${124 - h}" width="34" height="${h}" rx="4" class="fa"/></g>${I("flag", 47 + n * 50, 128, 18)}`).join("")}
    ${I("trending-down", 284, 30, 22, { id: "dn", c: "cd" })}${ground(124)}`,
    a: [...BL.map((_, n) => K("b" + n, "transform", [[.08 + n * .1, "scaleY(1)"], [.24 + n * .1, "scaleY(.4)"]])), ...pop("dn", .7, .8)] };

  const EM = [["history", "Tradisional", "adat"], ["building-2", "Komando", "negara"], ["store", "Pasar", "harga"], ["combine", "Campuran", "pasar", "+ negara"]];
  S.empat = { d: 6, cap: "Siapa yang memutuskan apa yang dibuat? Adat, negara, harga di pasar, atau gabungan pasar dan negara.", svg: () => `
    ${T(160, 18, "Siapa yang memutuskan?", { c: "tb" })}
    ${EM.map(([ic, a, b, b2], n) => `<g data-a="e${n}"><rect x="${8 + n * 77}" y="32" width="73" height="104" rx="10" class="fc"/>${I(ic, 30.5 + n * 77, 44, 28, { c: n === 3 ? "ca" : "" })}${T(44.5 + n * 77, 97, a, { c: "tb", st: "font-size:11.5px" })}${T(44.5 + n * 77, 113, b)}${b2 ? T(44.5 + n * 77, 126, b2) : ""}</g>`).join("")}`,
    a: EM.flatMap((_, n) => pop("e" + n, .08 + n * .16, .2 + n * .16)) };

  S.informasi = { d: 6, cap: "Perencana pusat harus tahu kebutuhan semua orang, hampir mustahil. Di pasar, harga yang naik memberi tahu produsen bahwa barang kurang.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    ${I("building-2", 56, 62, 40)}${[0, 1, 2, 3].map(n => I("circle-help", 20 + n * 30, 22, 18, { id: "q" + n, c: "cd" })).join("")}
    ${T(76, 120, "Komando", { c: "tb" })}${T(76, 134, "harus menebak semuanya")}
    <rect x="186" y="24" width="56" height="26" rx="8" class="tagb"/>${T(214, 42, "harga", { c: "tb" })}${I("trending-up", 246, 26, 20, { id: "up", c: "cu" })}
    <path class="lm dash" d="M214 54V66"/>${I("factory", 196, 68, 36, { id: "fc", c: "ca" })}
    ${T(240, 120, "Pasar", { c: "tb" })}${T(240, 134, "harga memberi sinyal")}`,
    a: [...[0, 1, 2, 3].flatMap(n => pop("q" + n, .06 + n * .06, .14 + n * .06)), ...pop("up", .44, .54), ...pop("fc", .58, .7)] };

  S.manifesto = tline("Dari buku tipis ke negara raksasa: Manifesto Komunis 1848, Bolshevik berkuasa 1917, lalu negara memiliki hampir semua usaha.", [["scroll-text", "1848", "Manifesto", "Komunis"], ["flag", "1917", "Bolshevik", "berkuasa"], ["building-2", "Lalu", "negara memiliki", "hampir semua usaha"]]);

  S.kotaksuara = { d: 6, cap: "Tidak semua sosialis ingin revolusi. Inggris 1945 lewat pemilu; negara Nordik memakai pasar bebas dengan pajak dan jaminan sosial besar.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    ${I("vote", 26, 30, 36)}<path class="lm dash" d="M68 48H94"/>${I("hospital", 100, 30, 36, { id: "hs", c: "ca" })}
    ${T(80, 96, "Inggris 1945", { c: "tb" })}${T(80, 112, "menang pemilu,")}${T(80, 126, "layanan kesehatan NHS")}
    ${I("store", 179, 30, 36)}${T(197, 80, "pasar bebas")}${I("shield-check", 256, 30, 36, { id: "sh", c: "ca" })}${T(276, 80, "jaminan sosial")}
    ${T(240, 112, "Swedia dan Nordik", { c: "tb" })}${T(240, 126, "pajak besar")}`,
    a: [...pop("hs", .2, .32), ...pop("sh", .52, .64)] };

  S.dengxiao = tline("Partai komunis tetap berkuasa, tapi pasar dibuka: Tiongkok sejak 1978, Vietnam sejak 1986. Negara tetap memegang bank dan perusahaan raksasa.", [["flag", "1978", "Tiongkok", "membuka pasar"], ["flag", "1986", "Vietnam", "Đổi Mới"], ["landmark", "Kini", "negara tetap", "pegang bank besar"]]);

  const P33 = [["handshake", "Usaha bersama", "kekeluargaan"], ["building-2", "Dikuasai negara", "cabang penting"], ["mountain", "Untuk rakyat", "kekayaan alam"]];
  S.pasal33 = { d: 6, cap: "UUD 1945 Pasal 33: ekonomi sebagai usaha bersama, cabang produksi penting dikuasai negara, kekayaan alam untuk kemakmuran rakyat.", svg: () => `
    ${T(160, 18, "UUD 1945, Pasal 33", { c: "tb" })}
    ${P33.map(([ic, a, b], n) => `<g data-a="p${n}"><rect x="${8 + n * 102.5}" y="32" width="99" height="104" rx="10" class="fc"/>${I(ic, 41.5 + n * 102.5, 44, 32, { c: "ca" })}${T(57.5 + n * 102.5, 100, a, { st: "font-size:10.5px;font-weight:700;fill:var(--ink)" })}${T(57.5 + n * 102.5, 116, b)}</g>`).join("")}`,
    a: P33.flatMap((_, n) => pop("p" + n, .08 + n * .2, .2 + n * .2)) };

  S.tafsir = tline("Pasal 33 tidak berubah, tapi tiap era membacanya berbeda: dari ekonomi terpimpin sampai BUMN dikelola Danantara.", [["building-2", "Sukarno", "ekonomi", "terpimpin"], ["factory", "Orde Baru", "teknokrat", "dan BUMN"], ["store", "Reformasi", "pasar", "dibuka"], ["landmark", "Kini", "Danantara", "kelola BUMN"]]);

  S.jungkatkurs = { d: 6, cap: "Rupiah melemah dari Rp15.000 ke Rp17.000 per dolar: barang impor makin mahal, tapi eksportir menerima lebih banyak rupiah.", svg: () => `
    <rect x="98" y="8" width="124" height="28" rx="10" class="tagb"/>${T(160, 27, "$1 = Rp15.000", { id: "k0", c: "tb", st: "opacity:0" })}${T(160, 27, "$1 = Rp17.000", { id: "k1", c: "tb td" })}
    ${I("shopping-cart", 40, 52, 34)}${I("frown", 78, 46, 20, { id: "f", c: "cd" })}${T(58, 108, "Pembeli impor", { c: "tb" })}${T(58, 124, "harga naik")}
    ${I("ship", 242, 52, 34)}${I("smile", 280, 46, 20, { id: "s", c: "cu" })}${T(262, 108, "Eksportir", { c: "tb" })}${T(262, 124, "dapat rupiah lebih")}`,
    a: [...swap(["k0", "k1"], [.3]), ...pop("f", .4, .5), ...pop("s", .52, .62)] };

  S.devaluasi = { d: 6, cap: "Devaluasi 1983: pemerintah menggeser kurs dari Rp702 ke Rp970 per dolar. Nilai rupiah turun sekitar 28%, supaya ekspor nonmigas lebih laku.", svg: () => `
    ${T(160, 18, "Devaluasi 1983: rupiah per dolar", { c: "tb" })}
    <rect x="70" y="68" width="50" height="56" rx="4" class="fm"/>${T(95, 60, "Rp702")}${T(95, 140, "sebelum")}
    <g data-a="b" style="transform-origin:bottom"><rect x="200" y="47" width="50" height="77" rx="4" class="fd"/></g>${T(225, 40, "Rp970", { id: "v", c: "tb td" })}${T(225, 140, "sesudah")}
    ${T(160, 84, "−28%", { id: "p", c: "tb td" })}${T(160, 98, "nilai rupiah", { id: "p2" })}${ground(124)}`,
    a: [K("b", "transform", [[.14, "scaleY(.72)"], [.46, "scaleY(1)"]]), ...pop("v", .46, .56), ...pop("p", .56, .66), ...fadeIn("p2", .6, .7)] };

  S.perangdagang = { d: 6, cap: "Saat Amerika dan Tiongkok saling membalas tarif, negara lain ikut terseret. Indonesia sempat dikenai 32%, lalu lewat perundingan jadi 19%.", svg: () => `
    ${I("flag", 26, 20, 32)}${T(42, 66, "Amerika", { c: "tb" })}${I("flag", 262, 20, 32)}${T(278, 66, "Tiongkok", { c: "tb" })}
    <path class="lm dash" d="M66 36H254"/>${I("swords", 146, 22, 28, { id: "sw", c: "cd" })}
    ${I("flag", 146, 84, 26)}${T(160, 128, "Indonesia ikut terseret", { c: "tb" })}
    <rect x="191" y="88" width="80" height="26" rx="8" class="tagb"/>${T(231, 106, "tarif 32%", { id: "t0", c: "tb td", st: "opacity:0" })}${T(231, 106, "tarif 19%", { id: "t1", c: "tb" })}`,
    a: [...pop("sw", .08, .2), ...swap(["t0", "t1"], [.62])] };

  const RT = [["pencil-line", "Amerika", "desain"], ["cpu", "Taiwan", "chip"], ["smartphone", "Korea", "layar"], ["factory", "Tiongkok", "dirakit"], ["store", "Indonesia", "dijual"]];
  S.rantai = { d: 6, cap: "Satu ponsel bisa melewati banyak negara sebelum sampai ke tanganmu. Satu gangguan di rantai ini bisa membuat semuanya macet.", svg: () => `
    <path class="lm dash" d="M34 70H286"/>
    ${RT.map(([ic, a, b], n) => `<g data-a="r${n}">${I(ic, 20 + n * 63, 24, 28, { c: n === 4 ? "ca" : "" })}<circle cx="${34 + n * 63}" cy="70" r="4" class="dot"/>${T(34 + n * 63, 96, a, { c: "tb", st: "font-size:10.6px" })}${T(34 + n * 63, 112, b)}</g>`).join("")}
    <circle data-a="pk" cx="286" cy="70" r="7" class="fa"/>`,
    a: [...RT.flatMap((_, n) => pop("r" + n, .04 + n * .14, .12 + n * .14)), K("pk", "transform", [[.06, "translateX(-252px)"], [.66, "translateX(0px)"]], "linear"), ...fadeIn("pk", .04, .08)] };

  S.pabrikdunia = { d: 6, cap: "Tiongkok masuk WTO tahun 2001 dan pabrik dunia berbondong-bondong pindah ke sana. Sepuluh tahun kemudian ia menyalip Jepang sebagai ekonomi nomor dua.", svg: () => `
    ${[0, 1, 2].map(n => `<g data-a="f${n}">${I("factory", 196 + n * 30, 54, 26)}</g>`).join("")}
    <rect x="186" y="40" width="114" height="54" rx="12" class="ghost"/>${T(243, 112, "Tiongkok, WTO 2001", { c: "tb" })}
    ${I("earth", 24, 44, 40)}${T(44, 112, "seluruh dunia")}
    ${I("trophy", 232, 8, 24, { id: "tr", c: "ca" })}${T(243, 136, "2010: ekonomi no. 2", { id: "l2", c: "tu tb" })}`,
    a: [...[0, 1, 2].flatMap(n => [K("f" + n, "transform", [[.06 + n * .1, `translateX(${-160 - n * 30}px)`], [.26 + n * .1, "translateX(0px)"]]), ...fadeIn("f" + n, .06 + n * .1, .12 + n * .1)]), ...pop("tr", .62, .72), ...fadeIn("l2", .68, .78)] };

  const SW = [["droplets", "Minyak goreng"], ["sparkles", "Sabun"], ["package", "Margarin"], ["fuel", "Bahan bakar"]];
  S.sawit = { d: 6, cap: "Indonesia dan Malaysia menghasilkan sebagian besar minyak sawit dunia. Minyak sawit mentah (CPO) diolah jadi banyak barang.", svg: () => `
    ${I("leaf", 22, 46, 40, { c: "cu" })}${T(42, 108, "Sawit", { c: "tb" })}
    <rect x="94" y="48" width="56" height="36" rx="10" class="fa"/>${T(122, 71, "CPO", { c: "tb dark" })}
    <path class="lm dash" d="M68 66H90M150 66 196 22M150 66 196 52M150 66 196 82M150 66 196 112"/>
    ${SW.map(([ic, l], n) => `<g data-a="s${n}">${I(ic, 200, 10 + n * 30, 22, { c: "ca" })}${T(228, 26 + n * 30, l, { a: "start" })}</g>`).join("")}`,
    a: SW.flatMap((_, n) => pop("s" + n, .2 + n * .14, .3 + n * .14)) };

  S.biodiesel = { d: 6, cap: "Sejak 2020 solar wajib dicampur biodiesel sawit, dan porsinya terus naik: B30, B40, lalu B50. Tujuannya menghemat impor solar.", svg: () => `
    ${I("fuel", 24, 34, 44)}${T(46, 104, "Solar")}
    <rect x="110" y="40" width="180" height="34" rx="8" class="fc"/>
    <g data-a="fl" style="transform-origin:left;transform:scaleX(.5)"><rect x="110" y="40" width="180" height="34" rx="8" class="fu"/></g>
    ${T(200, 30, "porsi biodiesel sawit")}
    ${T(200, 100, "B30 (2020)", { id: "b0", c: "tb", st: "opacity:0" })}${T(200, 100, "B40 (2025)", { id: "b1", c: "tb", st: "opacity:0" })}${T(200, 100, "B50 (2026)", { id: "b2", c: "tb" })}
    ${T(166, 124, "makin banyak sawit, makin sedikit impor solar")}`,
    a: [K("fl", "transform", [[.06, "scaleX(0)"], [.2, "scaleX(.3)"], [.44, "scaleX(.3)"], [.52, "scaleX(.4)"], [.7, "scaleX(.4)"], [.78, "scaleX(.5)"]]), ...swap(["b0", "b1", "b2"], [.46, .74])] };

  const GD = [["Konsumsi rumah tangga", 150, "fa"], ["Investasi", 72, "fu"], ["Pemerintah", 26, "fm"], ["Ekspor − impor", 24, "fm"]];
  S.cigx = { d: 6, cap: "PDB dihitung dari belanja semua pihak. Di Indonesia, konsumsi rumah tangga lebih dari separuhnya, jadi daya beli sangat menentukan.", svg: () => { let x = 24; return `
    ${T(24, 22, "PDB = jumlah semua belanja", { a: "start", c: "tb" })}
    ${GD.map(([l, w, c], n) => { const s = `<g data-a="g${n}"><rect x="${x}" y="38" width="${w - 2}" height="34" rx="4" class="${c}"/></g>`; x += w; return s; }).join("")}
    ${T(94, 92, "Konsumsi rumah tangga", { c: "tb" })}${T(94, 106, "lebih dari separuh")}${T(209, 92, "Investasi")}${T(270, 92, "Pemerintah,")}${T(270, 106, "ekspor − impor")}`; },
    a: GD.flatMap((_, n) => [K("g" + n, "transform", [[.06 + n * .16, "translateY(-40px)"], [.18 + n * .16, "translateY(0px)"]], BOUNCE), ...fadeIn("g" + n, .06 + n * .16, .1 + n * .16)]) };

  S.kapita = { d: 6, cap: "PDB total Indonesia besar karena penduduknya banyak. Dibagi jumlah penduduk, PDB per kapita 2024 sekitar 5.000 dolar per orang per tahun.", svg: () => `
    ${[0, 1, 2, 3, 4].map(n => coin(42, 112 - n * 14, 14)).join("")}${T(42, 140, "PDB total", { c: "tb" })}
    ${T(96, 80, "÷", { c: "big" })}
    ${[0, 1, 2, 3, 4, 5].map(n => I("user", 120 + (n % 3) * 26, 34 + Math.floor(n / 3) * 34, 22)).join("")}${T(158, 120, "penduduk", { c: "tb" })}
    ${T(214, 80, "=", { c: "big", id: "eq" })}
    <g data-a="r">${I("user", 250, 50, 30)}${coin(296, 76, 10)}${T(270, 120, "±5.000 dolar", { c: "tb" })}${T(270, 134, "per orang, 2024")}</g>`,
    a: [...fadeIn("eq", .4, .5), ...pop("r", .5, .64)] };

  S.riil = { d: 6, cap: "Harga naik 5% dan PDB nominal naik 5%: barangnya tidak bertambah. PDB riil sudah dikurangi efek inflasi, jadi pertumbuhannya nol.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    <rect x="40" y="62" width="34" height="62" rx="4" class="fm"/><g data-a="n" style="transform-origin:bottom"><rect x="86" y="58" width="34" height="66" rx="4" class="fa"/></g>
    ${I("tag", 92, 32, 20, { id: "tg", c: "cd" })}${T(80, 140, "Nominal: +5%", { c: "tb" })}
    ${[0, 1, 2].map(n => I("package", 186, 98 - n * 24, 22, { c: "ca" })).join("")}${[0, 1, 2].map(n => I("package", 244, 98 - n * 24, 22, { c: "ca" })).join("")}
    <path class="lm" d="M216 88H236"/>${T(240, 140, "Riil: 0%", { c: "tb", id: "rl" })}${ground(124)}`,
    a: [K("n", "transform", [[.1, "scaleY(.94)"], [.36, "scaleY(1)"]]), ...pop("tg", .3, .4), ...pop("rl", .6, .7)] };

  S.nganggur = { d: 6, cap: "Pengangguran terbuka: angkatan kerja yang tidak bekerja tapi sedang mencari kerja. Mahasiswa dan ibu rumah tangga tidak dihitung.", svg: () => `
    <rect x="112" y="16" width="196" height="96" rx="14" class="fc"/>${T(210, 132, "Angkatan kerja", { c: "tb" })}
    ${[0, 1, 2, 3].map(n => I("user", 126 + n * 30, 30, 24)).join("")}${T(180, 72, "bekerja")}
    <g data-a="sk">${I("user", 246, 30, 24, { c: "cd" })}${I("search", 272, 22, 16, { c: "cd" })}${T(256, 72, "mencari kerja", { c: "td" })}${T(256, 86, "= menganggur", { c: "td tb" })}</g>
    ${I("graduation-cap", 22, 26, 26, { st: "opacity:.5" })}${I("house", 62, 26, 26, { st: "opacity:.5" })}${T(56, 72, "mahasiswa,")}${T(56, 86, "ibu rumah tangga")}${T(56, 104, "tidak dihitung", { id: "nd" })}`,
    a: [...pop("sk", .2, .34), ...fadeIn("nd", .5, .6)] };

  S.informal = { d: 6, cap: "Banyak orang tetap bekerja apa saja: ojek, dagang kecil, buruh harian. Mereka bekerja, tapi tanpa kontrak, gaji tetap, atau jaminan sosial.", svg: () => `
    ${[["route", "ojek"], ["store", "dagang kecil"], ["hammer", "buruh harian"]].map(([ic, l], n) => `${I(ic, 36 + n * 96, 28, 36)}${T(54 + n * 96, 84, l, { c: "tb" })}${I("shield-check", 64 + n * 96, 20, 18, { st: "opacity:.35" })}<path data-a="x${n}" class="lbad" ${DR} d="M${64 + n * 96} ${20}l18 18"/>`).join("")}
    ${T(160, 116, "bekerja, tapi tanpa jaminan", { c: "tb" })}${T(160, 132, "lebih dari separuh pekerja Indonesia")}`,
    a: [0, 1, 2].flatMap(n => draw("x" + n, .2 + n * .14, .3 + n * .14)) };

  S.kantor = { d: 6, cap: "Robot pabrik menggantikan kerja fisik berulang. AI generatif menyentuh pekerjaan kantor: menulis, menerjemahkan, menyusun kode.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    ${I("factory", 24, 34, 40)}${I("bot", 80, 40, 30)}${T(76, 100, "Robot pabrik", { c: "tb" })}${T(76, 116, "kerja fisik berulang")}
    ${I("bot", 184, 40, 30, { c: "ca" })}<rect x="224" y="28" width="66" height="54" rx="6" class="fc"/>
    ${[0, 1, 2].map(n => `<path data-a="w${n}" class="lm" ${DR} d="M232 ${42 + n * 12}H${282 - n * 12}"/>`).join("")}
    ${T(240, 100, "AI generatif", { c: "tb" })}${T(240, 116, "pekerjaan kantor")}`,
    a: [0, 1, 2].flatMap(n => draw("w" + n, .2 + n * .16, .34 + n * .16)) };

  S.halusinasi = { d: 6, cap: "AI generatif bisa terdengar yakin padahal salah, misalnya mengarang sumber atau angka. Memeriksa fakta jadi makin penting.", svg: () => `
    ${I("bot", 20, 40, 36, { c: "ca" })}
    <rect x="70" y="20" width="160" height="52" rx="12" class="bub"/>${T(150, 42, "“Menurut penelitian X,", { c: "tb" })}${T(150, 58, "angkanya 73%.”")}
    <g data-a="sr">${I("search", 240, 70, 28)}</g>
    ${I("circle-x", 210, 8, 24, { id: "x", c: "cd" })}${T(150, 104, "sumbernya tidak ada", { id: "l", c: "td tb" })}${T(150, 122, "cek dulu sebelum percaya", { id: "l2" })}`,
    a: [K("sr", "transform", [[.2, "translateX(0px)"], [.46, "translateX(-140px)"], [.6, "translateX(0px)"]]), ...pop("x", .5, .6), ...pop("l", .58, .68), ...fadeIn("l2", .66, .76)] };

  S.seumur = { d: 6, cap: "Dulu: belajar sekali lalu bekerja 40 tahun dengan keahlian yang sama. Kini keahlian bisa usang dalam beberapa tahun, jadi belajar terus.", svg: () => `
    ${T(24, 30, "Dulu", { a: "start", c: "tb" })}${I("graduation-cap", 78, 16, 22)}<path class="lm" d="M108 26H300"/>${T(204, 48, "40 tahun, keahlian yang sama")}
    ${T(24, 96, "Kini", { a: "start", c: "tb" })}<path class="lm" d="M78 86H300"/>
    ${[0, 1, 2, 3, 4].map(n => I("graduation-cap", 78 + n * 50, 76, 22, { id: "g" + n, c: "ca" })).join("")}${T(189, 124, "belajar lagi berkali-kali", { id: "l" })}`,
    a: [...[0, 1, 2, 3, 4].flatMap(n => pop("g" + n, .1 + n * .12, .18 + n * .12)), ...fadeIn("l", .7, .8)] };

  const GK = [30, 40, 46, 62, 70, 82, 96, 44];
  S.garis = { d: 5, cap: "Garis kemiskinan dihitung dari pengeluaran minimum untuk makan dan kebutuhan dasar. Yang pengeluarannya di bawah garis dihitung miskin.", svg: () => `
    ${T(160, 16, "Pengeluaran sebulan per orang", { c: "tb" })}
    ${GK.map((h, n) => `<g data-a="b${n}" style="transform-origin:bottom"><rect x="${32 + n * 34}" y="${124 - h}" width="24" height="${h}" rx="4" class="${h < 50 ? "fd" : "fa"}"/></g>`).join("")}
    <path data-a="gl" class="ln dash" d="M24 74H296"/>${T(24, 68, "garis kemiskinan", { a: "start", id: "lb", st: "font-weight:700;fill:var(--ink)" })}${ground(124)}
    ${T(160, 142, "di bawah garis = dihitung miskin", { c: "td", id: "l2" })}`,
    a: [...GK.map((_, n) => K("b" + n, "transform", [[.04 + n * .05, "scaleY(0)"], [.14 + n * .05, "scaleY(1)"]])), ...fadeIn("gl", .54, .62), ...fadeIn("lb", .56, .64), ...fadeIn("l2", .66, .74)] };

  const PV = [[1984, 74, "≈74% (1984)"], [1996, 51, "51% (1996)"], [1998, 69, "69%: krisis 1998"], [2021, 3.5, "≈3,5% (2021)"]];
  const pvx = y => 34 + (y - 1984) * 6.6, pvy = p => 124 - p * 1.2;
  S.turun = { d: 6, cap: "Kemiskinan ekstrem di Indonesia (di bawah $2,15 sehari, data Bank Dunia): sekitar 74% pada 1984, naik lagi saat krisis 1998, lalu sekitar 3,5% pada 2021.", svg: () => `
    <path class="lm" d="M24 124H296"/>
    <path data-a="ln" class="ln lacc" ${DR} d="M${PV.map(([y, p]) => `${pvx(y)} ${pvy(p)}`).join(" L")}"/>
    ${PV.map(([y, p, l], n) => `<g data-a="p${n}"><circle cx="${pvx(y)}" cy="${pvy(p)}" r="4" class="${n === 2 ? "fd" : "dot"}"/>${T(n === 1 ? pvx(y) : n === 3 ? 310 : pvx(y) + 6, n === 1 ? pvy(p) + 20 : n === 3 ? 88 : pvy(p) - 8, l, { a: n === 3 ? "end" : n === 1 ? "middle" : "start", c: n === 2 ? "tb td" : "tb" })}${n === 0 || n === 3 ? T(pvx(y), 140, y) : ""}</g>`).join("")}`,
    a: [...draw("ln", .06, .8), ...PV.flatMap((_, n) => pop("p" + n, .06 + n * .24, .14 + n * .24))] };

  S.kuznets = { d: 6, cap: "Dugaan Kuznets: ketimpangan naik saat industrialisasi lalu turun saat negara makin kaya. Sejak 1980-an, di banyak negara kaya ketimpangan justru naik lagi.", svg: () => `
    <path class="lm" d="M34 14V124H292"/>${T(40, 14, "Ketimpangan", { a: "start" })}${T(170, 142, "Makin kaya")}
    <path data-a="du" class="ln lmuted" ${DR} d="M40 110C100 110 120 30 160 30S220 96 290 104"/>
    <path data-a="ny" class="lbad" ${DR} d="M220 78C240 68 260 50 290 36"/>
    ${T(160, 22, "dugaan", { id: "a" })}${T(286, 30, "sejak 1980-an", { a: "end", id: "b", c: "td tb" })}`,
    a: [...draw("du", .04, .5), ...fadeIn("a", .3, .4), ...draw("ny", .58, .84), ...pop("b", .78, .88)] };

  S.institusi = { d: 6, cap: "Hukum yang adil, hak milik yang aman, dan pemerintahan yang tidak korup membuat orang berani menabung, berinvestasi, dan berinovasi.", svg: () => `
    <path class="lm" d="M40 52H280L160 18Z"/>
    ${[["gavel", "Hukum adil"], ["lock", "Hak milik aman"], ["shield-check", "Tidak korup"]].map(([ic, l], n) => `<g data-a="c${n}" style="transform-origin:bottom"><rect x="${56 + n * 90}" y="56" width="28" height="56" rx="4" class="fm"/></g>${I(ic, 58 + n * 90, 70, 24, { id: "i" + n, c: "ca" })}${T(70 + n * 90, 130, l, { c: "tb" })}`).join("")}
    <g data-a="sp" style="transform-origin:bottom">${I("sprout", 148, 0, 18, { c: "cu" })}</g>${ground(112)}`,
    a: [...[0, 1, 2].flatMap(n => [K("c" + n, "transform", [[.06 + n * .14, "scaleY(0)"], [.18 + n * .14, "scaleY(1)"]]), ...pop("i" + n, .16 + n * .14, .24 + n * .14)]), K("sp", "transform", [[.6, "scale(0)"], [.76, "scale(1)"]], BOUNCE)] };

  S.kutukan = { d: 6, cap: "Kekayaan alam tidak otomatis membuat negara kaya. Yang terlalu bergantung pada tambang sering lengah membangun industri lain. Norwegia menyimpan hasil minyaknya di dana abadi.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    <g data-a="oil" style="transform-origin:bottom"><rect x="30" y="30" width="34" height="90" rx="4" class="fa"/></g>${I("pickaxe", 36, 2, 22)}
    <rect x="76" y="108" width="22" height="12" rx="3" class="fm"/><rect x="108" y="112" width="22" height="8" rx="3" class="fm"/>
    ${T(96, 136, "industri lain kecil")}
    ${I("fuel", 182, 40, 32)}<path class="lm dash" d="M218 56H240"/>${I("piggy-bank", 244, 36, 40, { id: "pg", c: "cu" })}${T(240, 104, "Norwegia", { c: "tb" })}${T(240, 120, "dana abadi")}${T(240, 134, "untuk generasi nanti")}<path class="lm" d="M24 120H148"/>`,
    a: [K("oil", "transform", [[.06, "scaleY(.2)"], [.36, "scaleY(1)"]]), ...pop("pg", .56, .68)] };

  S.demografi = { d: 6, cap: "Bonus demografi: sebagian besar penduduk di usia kerja, anak dan lansia relatif sedikit. Kalau produktif, ekonomi melesat; kalau tidak, kesempatannya lewat.", svg: () => `
    ${[["Lansia", 50], ["Usia kerja", 160], ["Anak", 70]].map(([l, w], n) => `<g data-a="b${n}" style="transform-origin:center"><rect x="${120 - w / 2}" y="${20 + n * 34}" width="${w}" height="28" rx="6" class="${n === 1 ? "fa" : "fm"}"/></g>${T(214, 38 + n * 34, l, { a: "start", c: n === 1 ? "tb" : "" })}`).join("")}
    ${I("rocket", 270, 4, 26, { id: "rk", c: "cu" })}${T(160, 140, "kesempatan yang hanya datang sekali", { id: "l", c: "tb" })}`,
    a: [K("b1", "transform", [[.06, "scaleX(.4)"], [.4, "scaleX(1)"]]), ...pop("rk", .5, .6), ...fadeIn("l", .6, .7)] };

  S.jebakan = { d: 6, cap: "Banyak negara tumbuh cepat lalu tertahan di pendapatan menengah karena produktivitasnya tidak ikut naik. Korea Selatan dan Taiwan lolos lewat teknologi dan pendidikan.", svg: () => `
    <rect x="24" y="58" width="272" height="30" class="rec"/>${T(30, 74, "pendapatan menengah", { a: "start" })}
    <path data-a="a" class="ln lacc" ${DR} d="M30 120C90 116 140 90 170 66S240 20 292 14"/>
    <path data-a="b" class="lbad" ${DR} d="M30 124C90 120 140 96 170 76S240 72 292 72"/>
    ${T(218, 22, "lolos", { a: "end", c: "tu tb", id: "la" })}${T(292, 104, "tertahan", { a: "end", c: "td tb", id: "lb" })}${T(160, 142, "Waktu")}`,
    a: [...draw("a", .04, .66), ...draw("b", .04, .66), ...pop("la", .66, .74), ...pop("lb", .7, .78)] };

  S.pigou = { d: 6, cap: "Pajak Pigou: pencemar membayar setara kerusakan yang ditimbulkannya, supaya biaya itu masuk ke harga dan polusinya berkurang.", svg: () => `
    ${I("factory", 30, 56, 48)}
    ${[0, 1, 2].map(n => `<circle data-a="s${n}" cx="${48 + n * 14}" cy="${42 - n * 12}" r="${7 + n * 2}" class="smoke" style="opacity:.35"/>`).join("")}
    <rect x="150" y="34" width="140" height="30" rx="10" class="tagb"/>${T(220, 54, "harga barang", { id: "p0", c: "tb", st: "opacity:0" })}${T(220, 54, "harga + pajak polusi", { id: "p1", c: "tb" })}
    ${T(220, 92, "biaya kerusakan", { c: "tb" })}${T(220, 108, "ikut masuk ke harga")}${T(54, 130, "polusi berkurang", { id: "l", c: "tu" })}`,
    a: [...[0, 1, 2].map(n => K("s" + n, "opacity", [[.06, 1], [.5, 1], [.7, .35]])), ...swap(["p0", "p1"], [.4]), ...fadeIn("l", .7, .8)] };

  S.paris = { d: 6, cap: "Paris 2015: hampir semua negara sepakat menahan kenaikan suhu bumi jauh di bawah 2°C dibanding masa pra-industri.", svg: () => `
    <rect x="60" y="16" width="20" height="100" rx="10" class="fc"/><circle cx="70" cy="122" r="14" class="fd"/>
    <g data-a="tm" style="transform-origin:bottom"><rect x="64" y="70" width="12" height="52" rx="6" class="fd"/></g>
    <path class="lbad dash" style="stroke-width:2" d="M50 40H130"/>${T(136, 44, "batas 2°C", { a: "start", c: "td tb" })}
    ${I("earth", 210, 50, 48, { c: "ca" })}${T(234, 120, "Paris 2015", { c: "tb" })}${T(234, 136, "hampir semua negara")}`,
    a: [K("tm", "transform", [[.06, "scaleY(.3)"], [.5, "scaleY(1)"]]), ...fadeIn("tm", .04, .08)] };

  S.batubara = { d: 6, cap: "Sebagian besar listrik Indonesia dari PLTU batu bara. Transisinya ke panas bumi dan matahari butuh biaya besar, jadi berjalan bertahap.", svg: () => `
    ${ground(128)}<path class="fc" d="M150 128 160 108 170 128Z"/>
    <g data-a="bm" style="transform-box:view-box;transform-origin:160px 108px;transform:rotate(-6deg)">
      <path class="ln" d="M44 108H276"/>${I("factory", 60, 66, 40)}${I("zap", 92, 50, 18, { c: "ca" })}${I("sun", 220, 66, 40, { c: "ca" })}${I("mountain", 252, 74, 30)}
    </g>
    ${T(80, 146, "PLTU batu bara")}${T(240, 146, "panas bumi, matahari")}`,
    a: [K("bm", "transform", [[.1, "rotate(14deg)"], [.7, "rotate(-6deg)"]])] };

  S.esg = { d: 6, cap: "Investor ESG tidak hanya melihat laba, tapi juga lingkungan (E), perlakuan pada pekerja dan masyarakat (S), dan tata kelola (G).", svg: () => `
    ${I("building-2", 17, 40, 44)}${T(39, 108, "Perusahaan", { c: "tb" })}
    ${[["leaf", "E", "lingkungan"], ["users", "S", "sosial"], ["shield-check", "G", "tata kelola"]].map(([ic, l, s], n) => `<g data-a="e${n}"><rect x="${83 + n * 78}" y="30" width="74" height="86" rx="10" class="fc"/>${I(ic, 108 + n * 78, 40, 24, { c: "ca" })}${T(120 + n * 78, 86, l, { c: "tb" })}${T(120 + n * 78, 102, s, { st: "font-size:10.2px" })}</g>`).join("")}`,
    a: [0, 1, 2].flatMap(n => pop("e" + n, .1 + n * .18, .22 + n * .18)) };

  S.gap = { d: 6, cap: "Output gap: selisih produksi nyata dengan kemampuannya. Negatif: pabrik menganggur. Positif: ekonomi terlalu panas dan harga cenderung naik.", svg: () => `
    <path class="lm dash" d="M24 96 296 40"/>${T(28, 84, "potensial", { a: "start" })}
    <path data-a="ac" class="ln lacc" ${DR} d="M24 96C70 110 100 110 130 96S190 40 230 40 280 60 296 44"/>
    ${T(96, 126, "negatif: menganggur", { id: "n", c: "td" })}${T(212, 26, "positif: panas", { id: "p", c: "tb" })}${T(160, 142, "Waktu")}`,
    a: [...draw("ac", .04, .7), ...fadeIn("n", .3, .4), ...fadeIn("p", .6, .7)] };

  S.stabil = { d: 6, cap: "Stabilisator otomatis: saat resesi pajak turun dan bantuan naik dengan sendirinya. Crowding out: pemerintah meminjam terlalu banyak, swasta batal berinvestasi.", svg: () => `
    <path class="lm dash" d="M160 14V136"/>
    ${T(80, 18, "Saat resesi", { c: "tb" })}
    <g data-a="tx" style="transform-origin:bottom;transform:scaleY(.6)"><rect x="40" y="40" width="30" height="70" rx="4" class="fm"/></g><g data-a="bs" style="transform-origin:bottom"><rect x="90" y="40" width="30" height="70" rx="4" class="fu"/></g>
    ${T(55, 126, "pajak")}${T(105, 126, "bantuan")}
    ${T(240, 18, "Crowding out", { c: "tb" })}
    ${I("landmark", 180, 30, 30)}${I("percent", 214, 30, 22, { id: "pc", c: "cd" })}<g data-a="iv" style="transform-origin:bottom;transform:scaleY(.3)"><rect x="252" y="40" width="30" height="70" rx="4" class="fa"/></g>
    ${T(196, 84, "pinjam")}${T(196, 98, "banyak")}${T(267, 126, "investasi swasta")}<path class="lm" d="M24 110H296"/>`,
    a: [K("tx", "transform", [[.06, "scaleY(1)"], [.3, "scaleY(.6)"]]), K("bs", "transform", [[.06, "scaleY(.6)"], [.3, "scaleY(1)"]]), ...pop("pc", .46, .56), K("iv", "transform", [[.5, "scaleY(1)"], [.74, "scaleY(.3)"]])] };

  const PH = [[50, 30], [80, 44], [104, 58], [130, 70], [160, 80], [196, 90], [236, 98], [276, 104]];
  S.phillips = { d: 6, cap: "1958, A. W. Phillips: saat pengangguran rendah, upah naik cepat; saat pengangguran tinggi, upah naik pelan. Ekonom lalu membacanya sebagai menu pilihan.", svg: () => `
    <path class="lm" d="M34 14V124H292"/>${T(40, 14, "Upah naik", { a: "start" })}${T(170, 142, "Pengangguran")}
    ${PH.map(([x, y], n) => `<circle data-a="d${n}" cx="${x + (n % 2 ? 4 : -4)}" cy="${y + (n % 3) * 4 - 4}" r="3.5" class="fm"/>`).join("")}
    <path data-a="cv" class="ln lacc" ${DR} d="M46 26C90 50 140 76 200 90S260 102 286 104"/>
    ${T(290, 76, "kurva Phillips", { a: "end", id: "l", c: "tb" })}`,
    a: [...PH.flatMap((_, n) => pop("d" + n, .04 + n * .05, .1 + n * .05)), ...draw("cv", .48, .78), ...fadeIn("l", .78, .86)] };

  S.stagflasi = { d: 6, cap: "Friedman dan Phelps: pekerja menyesuaikan diri, jadi menu itu palsu. Tahun 1970-an inflasi dan pengangguran naik bersamaan: stagflasi.", svg: () => `
    <path class="lm" d="M34 14V124H292"/>${T(40, 14, "Inflasi", { a: "start" })}${T(170, 142, "Pengangguran")}
    <path class="ln lmuted" d="M46 30C90 56 140 80 200 92S260 102 286 106"/>${T(286, 120, "menu lama", { a: "end" })}
    <g data-a="pt"><circle cx="230" cy="34" r="7" class="fd"/></g>
    ${T(214, 38, "1970-an: stagflasi", { a: "end", id: "l", c: "td tb" })}`,
    a: [K("pt", "transform", [[.08, "translate(-130px,40px)"], [.3, "translate(-130px,40px)"], [.7, "translate(0px,0px)"]]), ...fadeIn("l", .7, .8)] };

  const DM = [40, 64, 78, 86, 90];
  S.menyusut = { d: 6, cap: "Traktor pertama melipatgandakan panen; traktor kesepuluh menambah jauh lebih sedikit. Tanpa teknologi baru, tambahan modal makin kecil hasilnya.", svg: () => `
    ${T(24, 18, "Total panen", { a: "start", c: "tb" })}
    ${DM.map((h, n) => `<g data-a="b${n}" style="transform-origin:bottom"><rect x="${40 + n * 52}" y="${118 - h}" width="34" height="${h}" rx="4" class="fa"/></g>${I("tractor", 45 + n * 52, 122, 22, { st: "opacity:.7" })}${n ? T(57 + n * 52, 110 - h, `+${h - DM[n - 1]}`, { id: "t" + n, c: n > 2 ? "td" : "tb" }) : ""}`).join("")}
    <path class="lm" d="M24 118H296"/>`,
    a: DM.flatMap((_, n) => [K("b" + n, "transform", [[.06 + n * .15, "scaleY(0)"], [.18 + n * .15, "scaleY(1)"]]), ...(n ? fadeIn("t" + n, .16 + n * .15, .22 + n * .15) : [])]) };

  S.kejar = { d: 6, cap: "Di negara miskin, tambahan modal masih sangat produktif, jadi bisa tumbuh lebih cepat dan mengejar. Korea Selatan dan Tiongkok melakukannya.", svg: () => `
    <path class="lm" d="M34 14V124H292"/>${T(40, 14, "Pendapatan per orang", { a: "start" })}${T(170, 142, "Waktu")}
    <path data-a="a" class="ln lmuted" ${DR} d="M40 50C120 44 200 38 290 32"/>${T(290, 24, "negara maju", { a: "end", id: "la" })}
    <path data-a="b" class="ln lacc" ${DR} d="M40 114C120 106 200 72 290 44"/>${T(290, 88, "mengejar", { a: "end", c: "tb", id: "lb" })}`,
    a: [...draw("a", .04, .7), ...draw("b", .04, .7), ...fadeIn("la", .66, .74), ...pop("lb", .7, .8)] };

  S.neracabayar = { d: 6, cap: "Neraca pembayaran mencatat uang masuk dan keluar sebuah negara: transaksi berjalan (ekspor-impor, kiriman pekerja) dan neraca modal (investasi, pinjaman).", svg: () => `
    ${I("ship", 20, 20, 30)}${T(60, 30, "Transaksi berjalan", { a: "start", c: "tb" })}${T(60, 44, "ekspor-impor, kiriman pekerja", { a: "start" })}
    ${I("landmark", 20, 80, 30)}${T(60, 90, "Neraca modal dan finansial", { a: "start", c: "tb" })}${T(60, 104, "pabrik, saham, obligasi, pinjaman", { a: "start" })}
    ${coin(292, 30, 7, { id: "a" })}${coin(292, 90, 7, { id: "b" })}${I("arrow-left-right", 250, 120, 20, { c: "ca" })}`,
    a: [K("a", "transform", [[.06, "translateX(-40px)"], [.3, "translateX(0px)"], [.4, "translateX(0px)"], [.6, "translateX(-40px)"], [.7, "translateX(0px)"]]), K("b", "transform", [[.2, "translateX(-40px)"], [.44, "translateX(0px)"], [.56, "translateX(0px)"], [.76, "translateX(-40px)"], [.86, "translateX(0px)"]])] };

  S.trilema = { d: 7, cap: "Trilema: kurs stabil, modal bebas, dan bunga yang diatur sendiri tidak bisa didapat sekaligus. Hong Kong memilih kurs dan modal; Indonesia memilih modal dan bunga.", svg: () => `
    <path class="lm" d="M160 32 70 116H250Z"/>
    ${I("lock", 148, 4, 24)}${T(180, 21, "kurs stabil", { a: "start", c: "tb" })}${I("plane", 40, 104, 24)}${T(52, 142, "modal bebas", { c: "tb" })}${I("percent", 256, 104, 24)}${T(268, 142, "bunga sendiri", { c: "tb" })}
    <path data-a="hk" class="lacc thick" style="opacity:0" d="M156 40 76 112"/>${T(80, 60, "Hong Kong", { id: "th", a: "end", c: "tb", st: "opacity:0" })}
    <path data-a="id" class="lacc thick" d="M82 116H238"/>${T(160, 106, "Indonesia", { id: "ti", c: "tb" })}`,
    a: [K("hk", "opacity", [[.08, 0], [.16, 1], [.46, 1], [.52, 0]]), K("th", "opacity", [[.08, 0], [.16, 1], [.46, 1], [.52, 0]]), K("id", "opacity", [[.52, 0], [.6, 1]]), K("ti", "opacity", [[.52, 0], [.6, 1]])] };

  S.kutipan = { d: 6, cap: "Kutipan “bunga majemuk keajaiban dunia kedelapan” sering dikaitkan ke Einstein tanpa bukti. Periksa sumber sebelum percaya, terutama di media sosial.", svg: () => `
    <rect x="20" y="16" width="200" height="60" rx="12" class="bub"/>${T(120, 40, "“Bunga majemuk adalah", { c: "tb" })}${T(120, 56, "keajaiban dunia ke-8”")}
    ${T(120, 96, "— katanya Einstein", { id: "at" })}
    <g data-a="sr">${I("search", 240, 30, 32)}</g>${I("circle-x", 196, 84, 24, { id: "x", c: "cd" })}
    ${T(160, 132, "tidak ada bukti ia mengatakannya", { id: "l", c: "td tb" })}`,
    a: [...fadeIn("at", .1, .2), K("sr", "transform", [[.26, "translateX(0px)"], [.46, "translateX(-120px)"], [.6, "translateX(0px)"]]), ...pop("x", .56, .66), ...pop("l", .64, .74)] };

  S.mrmarket = { d: 6, cap: "Mr. Market: saat senang ia menawar sangat mahal, saat sedih ia menjual sangat murah. Kamu tidak wajib menanggapinya; manfaatkan suasana hatinya.", svg: () => `
    ${I("smile", 36, 30, 44, { id: "f0", c: "cu", st: "opacity:0" })}${I("frown", 36, 30, 44, { id: "f1", c: "cd" })}${T(58, 100, "Mr. Market", { c: "tb" })}
    <rect x="110" y="40" width="96" height="30" rx="10" class="tagb"/>${T(158, 60, "sangat mahal", { id: "p0", c: "tb td", st: "opacity:0" })}${T(158, 60, "sangat murah", { id: "p1", c: "tb tu" })}
    ${I("user", 246, 34, 36)}${T(264, 100, "Kamu", { c: "tb" })}${T(264, 114, "tetap tenang")}
    ${T(158, 134, "kesempatan membeli", { id: "l", c: "tu" })}`,
    a: [...swap(["f0", "f1"], [.5]), ...swap(["p0", "p1"], [.5]), ...fadeIn("l", .6, .7)] };

  S.lingkaran = { d: 6, cap: "Circle of competence: berinvestasi hanya di bisnis yang kamu pahami. Ukuran lingkarannya tidak penting; yang penting tahu batasnya.", svg: () => `
    <circle data-a="cc" cx="110" cy="66" r="54" class="ring" style="stroke-width:3"/>
    ${I("store", 80, 40, 26)}${I("factory", 112, 66, 26)}${T(110, 140, "yang kamu pahami", { c: "tb" })}
    ${I("cpu", 214, 26, 26, { st: "opacity:.45" })}${I("bitcoin", 254, 66, 26, { st: "opacity:.45" })}${I("circle-x", 236, 14, 16, { id: "x0", c: "cd" })}${I("circle-x", 276, 56, 16, { id: "x1", c: "cd" })}
    ${T(250, 122, "di luar lingkaran:", { id: "l1" })}${T(250, 136, "jangan bertaruh besar", { id: "l2", c: "td" })}`,
    a: [K("cc", "transform", [[.06, "scale(0)"], [.3, "scale(1)"]], BOUNCE), ...pop("x0", .44, .52), ...pop("x1", .5, .58), ...fadeIn("l1", .6, .68), ...fadeIn("l2", .64, .72)] };

  const BK = [["hand-coins", "Utang berlebihan"], ["umbrella", "Tanpa dana darurat"], ["circle-help", "Beli yang tak dipahami"], ["users-round", "Panik saat turun"]];
  S.balik = { d: 7, cap: "Invert, always invert: daripada bertanya cara sukses, tanya apa yang pasti membuat gagal, lalu hindari semuanya.", svg: () => `
    ${T(160, 18, "Bagaimana supaya sukses?", { id: "q0", c: "tb", st: "opacity:0" })}${T(160, 18, "Apa yang pasti membuatku gagal?", { id: "q1", c: "tb" })}
    ${BK.map(([ic, l], n) => `${I(ic, 14 + (n % 2) * 160, 38 + Math.floor(n / 2) * 46, 24, { c: "cd" })}${T(50 + (n % 2) * 160, 54 + Math.floor(n / 2) * 46, l, { a: "start" })}${I("circle-x", 30 + (n % 2) * 160, 30 + Math.floor(n / 2) * 46, 14, { id: "x" + n, c: "cd" })}`).join("")}
    ${T(160, 142, "hindari semua, peluang suksesmu membesar", { id: "l", c: "tu" })}`,
    a: [...swap(["q0", "q1"], [.2]), ...[0, 1, 2, 3].flatMap(n => pop("x" + n, .32 + n * .1, .4 + n * .1)), ...fadeIn("l", .74, .82)] };

  S.tikus = { d: 6, cap: "Hanoi, 1902: hadiah per ekor tikus. Warga memotong ekornya lalu melepas tikusnya. Ekor yang diserahkan melonjak, tikusnya tidak berkurang.", svg: () => `
    ${coin(30, 26, 10)}${T(48, 30, "hadiah per ekor tikus", { a: "start", c: "tb" })}
    <path class="lm" d="M24 124H296"/>
    <path data-a="ek" class="ln lacc" ${DR} d="M30 116C110 110 190 70 290 30"/>${T(304, 76, "ekor diserahkan", { a: "end", c: "tb", id: "a" })}
    <path data-a="tk" class="lbad" ${DR} d="M30 90C110 88 190 92 290 88"/>${T(304, 110, "jumlah tikus", { a: "end", c: "td tb", id: "b" })}${T(160, 142, "Waktu")}`,
    a: [...draw("ek", .06, .7), ...draw("tk", .06, .7), ...fadeIn("a", .66, .74), ...fadeIn("b", .7, .78)] };

  S.merkantil = { d: 6, cap: "Merkantilisme: negara dianggap kaya kalau emas dan peraknya menumpuk. Caranya ekspor sebanyak-banyaknya, impor sesedikit mungkin, dan kuasai koloni.", svg: () => `
    ${I("ship", 18, 24, 32)}<path class="lm dash" d="M56 40H120"/>${T(34, 74, "ekspor", { c: "tu" })}
    ${I("ship", 270, 24, 32, { st: "opacity:.45" })}<path class="lm dash" d="M200 40H264"/>${I("lock", 220, 26, 22, { id: "lk", c: "cd" })}${T(286, 74, "impor", { c: "td" })}
    ${I("crown", 140, 4, 40, { c: "ca" })}
    ${[0, 1, 2, 3, 4].map(n => coin(160, 116 - n * 12, 12, { id: "c" + n })).join("")}${T(160, 144, "emas menumpuk", { c: "tb" })}`,
    a: [...pop("lk", .08, .18), ...[0, 1, 2, 3, 4].flatMap(n => [K("c" + n, "transform", [[.2 + n * .1, "translateY(-50px)"], [.3 + n * .1, "translateY(0px)"]], BOUNCE), ...fadeIn("c" + n, .2 + n * .1, .24 + n * .1)])] };

  const FZ = [["wheat", "Petani", 160, 22], ["castle", "Pemilik tanah", 262, 104], ["hammer", "Pengrajin", 58, 104]];
  S.fisiokrat = { d: 6, cap: "Quesnay menggambar ekonomi sebagai aliran yang berputar antara petani, pemilik tanah, dan pengrajin. Menurut kaum fisiokrat, hanya pertanian yang menghasilkan surplus.", svg: () => `
    <circle cx="160" cy="80" r="50" class="ghost"/>
    ${FZ.map(([ic, l, x, y], n) => `${I(ic, x - 14, y - 14, 28, { c: n ? "" : "cu" })}${T(x, y + 30, l, { c: "tb" })}`).join("")}
    <g data-a="rot" style="transform-box:view-box;transform-origin:160px 80px;transform:rotate(60deg)">${coin(160, 30, 7)}</g>`,
    a: [K("rot", "transform", [[.04, "rotate(60deg)"], [.9, "rotate(780deg)"]], "linear")] };

  S.pin = { d: 6, cap: "Adam Smith: kekayaan bangsa adalah barang dan jasa yang diproduksi rakyatnya. Dengan pembagian kerja, hasil tiap orang berlipat.", svg: () => `
    ${I("user", 20, 24, 30)}${T(35, 70, "sendirian")}${I("package", 70, 30, 20, { c: "ca" })}
    <path class="lm dash" d="M160 14V136"/>
    ${[0, 1, 2].map(n => I("user", 176 + n * 30, 24, 26)).join("")}<path class="lm" d="M202 38H206M232 38H236"/>${T(220, 70, "pembagian kerja")}
    ${Array.from({ length: 8 }, (_, n) => I("package", 180 + (n % 4) * 28, 80 + Math.floor(n / 4) * 24, 20, { id: "p" + n, c: "ca" })).join("")}`,
    a: Array.from({ length: 8 }, (_, n) => pop("p" + n, .1 + n * .07, .18 + n * .07)).flat() };

  S.surplus = { d: 6, cap: "Marx: sebagian hari kerja buruh membayar upahnya sendiri, sisanya menjadi untung pemilik pabrik. Ia menyebutnya surplus value.", svg: () => `
    ${T(24, 22, "Satu hari kerja buruh", { a: "start", c: "tb" })}
    <rect x="24" y="36" width="272" height="34" rx="6" class="fc"/>
    <g data-a="a" style="transform-origin:left"><rect x="24" y="36" width="130" height="34" rx="4" class="fu"/></g>${T(89, 58, "upah buruh", { c: "tb dark", id: "ta" })}
    <g data-a="b" style="transform-origin:left"><rect x="156" y="36" width="140" height="34" rx="4" class="fa"/></g>${T(226, 58, "surplus value", { c: "tb dark", id: "tb" })}
    ${I("user", 76, 84, 26)}${I("factory", 212, 82, 30)}${T(226, 132, "untung pemilik")}${T(89, 132, "dibayar ke buruh")}`,
    a: [K("a", "transform", [[.06, "scaleX(0)"], [.34, "scaleX(1)"]], "linear"), ...fadeIn("ta", .3, .38), K("b", "transform", [[.4, "scaleX(0)"], [.7, "scaleX(1)"]], "linear"), ...fadeIn("tb", .66, .74)] };

  S.keynes = { d: 6, cap: "Keynes: saat semua orang berhenti belanja, ekonomi bisa lesu lama. Pemerintah belanja sendiri untuk menambal permintaan yang hilang, meski harus berutang.", svg: () => `
    ${T(160, 18, "Permintaan dalam ekonomi", { c: "tb" })}
    <rect x="42" y="40" width="236" height="34" rx="6" class="fc"/><rect x="42" y="40" width="124" height="34" rx="6" class="fa"/>${T(104, 62, "belanja swasta", { c: "tb dark" })}
    <g data-a="g" style="transform-origin:left"><rect x="168" y="40" width="110" height="34" rx="6" class="fu"/></g>${T(223, 62, "pemerintah", { c: "tb dark", id: "tg" })}
    ${I("landmark", 208, 92, 30)}${T(223, 140, "belanja, walau berutang")}${T(104, 96, "orang berhenti belanja")}`,
    a: [K("g", "transform", [[.3, "scaleX(0)"], [.66, "scaleX(1)"]]), ...fadeIn("tg", .6, .7)] };

  S.bertahan = { d: 6, cap: "Beberapa keluarga menjaga hartanya lintas generasi lewat trust, yayasan, dan holding, ditambah mendidik anak-anaknya bekerja.", svg: () => `
    ${[["Rockefeller", "lock"], ["Wallenberg", "landmark"], ["Tata", "building-2"]].map(([l, ic], r) => `${T(20, 34 + r * 44, l, { a: "start", c: "tb" })}${I(ic, 104, 18 + r * 44, 22, { c: "ca" })}${[0, 1, 2, 3].map(g => I("user", 150 + g * 40, 18 + r * 44, 22, { id: `u${r}${g}` })).join("")}`).join("")}
    ${T(214, 146, "generasi demi generasi →")}`,
    a: [0, 1, 2].flatMap(r => [0, 1, 2, 3].flatMap(g => pop(`u${r}${g}`, .06 + g * .18 + r * .03, .14 + g * .18 + r * .03))) };

  S.superblok = { d: 6, cap: "Superblok: mal dikelilingi apartemen, kantor, dan perumahan, jadi pengunjungnya datang dari sekeliling.", svg: () => `
    ${I("store", 140, 50, 40, { c: "ca" })}${T(160, 108, "Mal", { c: "tb" })}
    ${I("building-2", 30, 14, 30)}${T(45, 58, "apartemen")}${I("briefcase", 260, 14, 30)}${T(275, 58, "kantor")}${I("house", 30, 90, 30)}${T(45, 134, "perumahan")}${I("school", 260, 90, 30)}${T(275, 134, "sekolah")}
    <path class="lm dash" d="M66 32 136 60M254 32 184 60M66 104 136 80M254 104 184 80"/>
    ${[[66, 32], [254, 32], [66, 104], [254, 104]].map(([x, y], n) => `<circle data-a="u${n}" cx="160" cy="70" r="4" class="fa"/>`).join("")}`,
    a: [[66, 32], [254, 32], [66, 104], [254, 104]].map(([x, y], n) => K("u" + n, "transform", [[.06 + n * .12, `translate(${x - 160}px,${y - 70}px)`], [.3 + n * .12, "translate(0px,0px)"]])) };

  const PF = [["landmark", "Deposito", "20%"], ["chart-line", "Jual saham", "0,1%"], ["receipt", "Kupon SBN", "10%"], ["coins", "Dividen", "10%*"]];
  S.final = { d: 6, cap: "Pajak final dipotong langsung saat penghasilan diterima dan dianggap selesai. Dividen bisa bebas kalau diinvestasikan kembali di Indonesia sesuai syarat.", svg: () => `
    ${T(160, 18, "Dipotong langsung, selesai", { c: "tb" })}
    ${PF.map(([ic, l, r], n) => `<g data-a="f${n}"><rect x="${5 + n * 78.5}" y="30" width="74.5" height="104" rx="10" class="fc"/>${I(ic, 30.25 + n * 78.5, 42, 24, { c: "ca" })}${T(42.25 + n * 78.5, 88, l, { st: "font-size:10.2px" })}${T(42.25 + n * 78.5, 114, r, { c: "tb td" })}</g>`).join("")}`,
    a: PF.flatMap((_, n) => pop("f" + n, .08 + n * .16, .2 + n * .16)) };

  S.lbo = { d: 6, cap: "Beli perusahaan Rp800 miliar: Rp320 miliar uang sendiri, Rp480 miliar utang. Dijual Rp1.000 miliar dan sisa utang Rp400 miliar dilunasi: uang sendiri jadi Rp600 miliar.", svg: () => `
    <rect x="53" y="44" width="74" height="48" class="fm"/>${T(90, 72, "utang 480")}<rect x="53" y="92" width="74" height="32" class="fa"/>${T(90, 112, "320", { c: "tb dark" })}
    ${T(90, 34, "Beli Rp800 M", { c: "tb" })}${T(90, 140, "uang sendiri")}
    <path class="lm dash" d="M136 84H184"/>
    <g data-a="sl" style="transform-origin:bottom"><rect x="193" y="24" width="74" height="40" class="fm"/>${T(230, 48, "utang 400")}<rect x="193" y="64" width="74" height="60" class="fu"/>${T(230, 98, "600", { c: "tb dark" })}</g>
    ${T(230, 16, "Jual Rp1.000 M", { c: "tb", id: "j" })}${T(230, 140, "hampir 2 kali lipat", { c: "tu tb", id: "r" })}${ground(124)}`,
    a: [K("sl", "transform", [[.2, "scaleY(0)"], [.5, "scaleY(1)"]]), ...fadeIn("j", .2, .3), ...pop("r", .6, .7)] };

  const VB = [100, 84, 56, 30, 12];
  S.vanderbilt = { d: 6, cap: "1877 Cornelius Vanderbilt wafat sebagai orang terkaya Amerika. Beberapa dekade kemudian, tak ada lagi Vanderbilt di daftar orang terkaya.", svg: () => `
    ${VB.map((h, n) => `<g data-a="b${n}" style="transform-origin:bottom"><rect x="${40 + n * 52}" y="${124 - h}" width="34" height="${h}" rx="4" class="${n ? "fm" : "fa"}"/></g>`).join("")}
    ${I("crown", 45, 0, 24, { c: "ca" })}${T(296, 18, "harta keluarga", { a: "end", c: "tb" })}${T(57, 140, "1877", { c: "tb" })}${T(161, 140, "keturunannya")}${T(265, 140, "kemudian", { c: "td tb" })}${ground(124)}
    ${I("trending-down", 268, 70, 22, { id: "dn", c: "cd" })}`,
    a: [...VB.map((_, n) => K("b" + n, "transform", [[.06 + n * .14, "scaleY(0)"], [.18 + n * .14, "scaleY(1)"]])), ...pop("dn", .74, .84)] };

  // ---------- Go Deeper: 8 kartu terakhir ----------
  const KD = [[60, "shopping-cart", "bahan", "−Rp40 jt"], [160, "users", "gaji, sewa", "−Rp45 jt"], [260, "landmark", "bunga, pajak", "−Rp5 jt"]];
  const kdTo = n => n < 8 ? 0 : n < 17 ? 1 : n < 18 ? 2 : -1;
  const kdT = n => n < 8 ? .08 + n * .025 : n < 17 ? .32 + (n - 8) * .025 : .58;
  S.kedai = { d: 7, cap: "Kedai kopi setahun: penjualan Rp100 juta. Bahan Rp40 juta, gaji dan sewa Rp45 juta, bunga dan pajak Rp5 juta. Sisa laba bersih Rp10 juta, margin 10 persen.", svg: () => `
    ${T(20, 16, "Penjualan Rp100 juta · 1 koin = Rp5 juta", { a: "start", c: "tb" })}
    ${Array.from({ length: 20 }, (_, n) => coin(30 + (n % 10) * 20, 34 + Math.floor(n / 10) * 18, 7, { id: "c" + n, st: kdTo(n) < 0 ? "" : "opacity:0" })).join("")}
    <g data-a="lb">${T(236, 38, "laba bersih", { a: "start", c: "tu tb" })}${T(236, 54, "Rp10 jt = 10%", { a: "start", c: "tu tb" })}</g>
    ${KD.map(([x, ic, l, v]) => `${I(ic, x - 12, 82, 24)}${T(x, 124, l, { c: "tb" })}${T(x, 139, v, { c: "td" })}`).join("")}`,
    a: [...Array.from({ length: 20 }, (_, n) => n).filter(n => kdTo(n) >= 0).flatMap(n => { const t = kdT(n), x0 = 30 + (n % 10) * 20, y0 = 34 + Math.floor(n / 10) * 18, [x] = KD[kdTo(n)]; return [K("c" + n, "transform", [[t, "translate(0px,0px)"], [t + .1, `translate(${x - x0}px,${94 - y0}px)`]]), K("c" + n, "opacity", [[t + .07, 1], [t + .11, 0]])]; }), ...pop("lb", .74, .84)] };

  S.statuta = tline("Bangsawan menitipkan tanah ke orang lain supaya lolos dari pungutan raja. 1536 Henry VIII membatasinya lewat Statute of Uses, para pengacara mencari celah, dan dari situ trust modern berkembang.", [
    ["castle", "Zaman feodal", "tanah dititipkan", "lolos pungutan"], ["crown", "1536", "Henry VIII", "Statute of Uses"], ["scroll-text", "Sesudahnya", "celah dicari", "trust modern"]]);

  S.reagan = { d: 6, cap: "1981 Reagan memangkas tarif pajak penghasilan tertinggi Amerika dari 70 jadi 50 persen. Ekonomi memang tumbuh, tapi defisit anggaran ikut membengkak: perdebatannya belum selesai.", svg: () => `
    ${T(84, 18, "Tarif pajak tertinggi", { c: "tb" })}
    <rect x="34" y="40" width="40" height="84" rx="4" class="fm"/>${T(54, 34, "70%", { c: "tb" })}${T(54, 140, "sebelum")}
    <g data-a="b2" style="transform-origin:bottom"><rect x="96" y="64" width="40" height="60" rx="4" class="fa"/></g>${T(116, 58, "50%", { c: "tb", id: "p2" })}${T(116, 140, "1981", { c: "tb" })}<path class="ln" d="M22 124H150"/>
    <g data-a="g1">${I("trending-up", 166, 34, 24, { c: "cu" })}${T(196, 51, "ekonomi tumbuh", { a: "start", c: "tu tb" })}</g>
    <g data-a="g2">${I("trending-down", 166, 74, 24, { c: "cd" })}${T(196, 85, "defisit", { a: "start", c: "td tb" })}${T(196, 99, "ikut membengkak", { a: "start" })}</g>
    ${T(236, 134, "siapa bayar berapa?", { id: "q", c: "tb" })}`,
    a: [K("b2", "transform", [[.1, "scaleY(1.4)"], [.36, "scaleY(1)"]]), ...fadeIn("p2", .3, .38), ...pop("g1", .46, .56), ...pop("g2", .6, .7), ...fadeIn("q", .76, .86)] };

  S.coretax = { d: 6, cap: "Sejak pertengahan 2024 NIK di KTP dipakai sebagai NPWP. Karyawan yang sudah dipotong PPh 21 oleh kantor tetap lapor SPT tahunan, mulai 2025 lewat Coretax.", svg: () => `
    <rect x="22" y="26" width="64" height="42" rx="6" class="fc"/>${I("user", 28, 35, 22)}<path class="lm" d="M56 40H78M56 50H74M56 60H70"/>
    ${T(54, 92, "NIK", { c: "tb", id: "n1", st: "opacity:0" })}${T(54, 92, "NIK = NPWP", { c: "tb", id: "n2" })}${T(54, 108, "sejak 2024")}
    <g data-a="dc">${I("file-text", 144, 26, 32)}</g>${T(160, 92, "SPT tahunan", { c: "tb" })}${T(160, 108, "tetap lapor")}
    <rect x="248" y="18" width="36" height="58" rx="7" class="fc"/>${I("smartphone", 254, 30, 24, { c: "ca" })}${T(266, 92, "Coretax", { c: "tb" })}${T(266, 108, "mulai 2025")}
    <path class="lm dash" d="M96 47H134M186 47H240"/>${I("circle-check", 278, 8, 20, { id: "ok", c: "cu" })}
    ${T(160, 136, "Aturan bisa berubah: cek pajak.go.id")}`,
    a: [...fadeOut("n1", .2, .28), ...fadeIn("n2", .26, .34), K("dc", "transform", [[.42, "translate(0px,0px)"], [.6, "translate(106px,0px)"], [.61, "translate(0px,0px)"]]), K("dc", "opacity", [[.56, 1], [.6, 0], [.64, 0], [.7, 1]]), ...pop("ok", .62, .72)] };

  S.umkmmasuk = { d: 6, cap: "UMKM menyerap sebagian besar tenaga kerja Indonesia. Pajak yang ringan dan sederhana mengajak mereka masuk sistem, lalu pintu kredit bank dan pengadaan ikut terbuka.", svg: () => `
    ${T(16, 26, "aturan ringan", { a: "start", c: "tb" })}${T(16, 40, "dan sederhana", { a: "start" })}
    <rect x="125" y="20" width="191" height="110" rx="14" class="ghost"/>${T(220, 38, "sistem pajak", { c: "tb" })}
    <g data-a="st">${I("store", 144, 54, 36, { c: "ca" })}${T(162, 106, "UMKM", { c: "tb", st: "font-size:11.5px" })}</g>
    <g data-a="b1">${I("landmark", 202, 52, 20, { c: "cu" })}${T(228, 66, "kredit bank", { a: "start" })}</g>
    <g data-a="b2">${I("handshake", 202, 84, 20, { c: "cu" })}${T(227, 98, "ikut pengadaan", { a: "start" })}</g>`,
    a: [K("st", "transform", [[.1, "translate(-132px,0px)"], [.42, "translate(0px,0px)"]]), ...pop("b1", .5, .6), ...pop("b2", .64, .74)] };

  S.samuelson = { d: 6, cap: "1948 Paul Samuelson menerbitkan buku teks Economics: ilmunya dibagi jadi mikro dan makro, dengan gagasan Keynes soal permintaan agregat. Hampir semua buku pengantar sesudahnya mengikuti susunan ini.", svg: () => `
    ${I("book-open", 136, 18, 48, { c: "ca" })}${T(160, 84, "Economics, 1948", { c: "tb" })}
    <g data-a="mi"><rect x="22" y="30" width="86" height="30" rx="15" class="fc"/>${T(65, 50, "Mikro", { c: "tb" })}</g>
    <g data-a="ma"><rect x="212" y="30" width="86" height="30" rx="15" class="fc"/>${T(255, 50, "Makro", { c: "tb" })}</g>
    <path class="lm dash" d="M110 45H130M190 45H210"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(n => I(n % 2 ? "notebook-text" : "book-marked", 77 + n * 24, 96, 18, { id: "k" + n })).join("")}
    ${T(160, 136, "hampir semua buku pengantar ikut susunannya")}`,
    a: [K("mi", "transform", [[.12, "translateX(70px)"], [.34, "translateX(0px)"]]), ...fadeIn("mi", .2, .3), K("ma", "transform", [[.12, "translateX(-70px)"], [.34, "translateX(0px)"]]), ...fadeIn("ma", .2, .3), ...[0, 1, 2, 3, 4, 5, 6].flatMap(n => pop("k" + n, .44 + n * .05, .52 + n * .05))] };

  S.graham = { d: 6, cap: "Perkirakan nilai perusahaan, lalu beli hanya jauh di bawahnya. Kalau perkiraanmu terlalu optimis, selisih itu masih melindungi: margin of safety. (Angka contoh.)", svg: () => `
    <path class="ln" d="M24 80H296"/>
    <g data-a="bd" style="transform-origin:left"><rect x="150" y="74" width="40" height="12" rx="3" class="fu"/></g>
    <circle cx="230" cy="80" r="6" class="ghost" data-a="gh"/>
    <circle cx="150" cy="80" r="6" class="fa"/>${I("tag", 140, 92, 20)}${T(150, 128, "harga beli Rp60", { c: "tb" })}
    <g data-a="es"><path class="lm" d="M190 52V80"/><circle cx="190" cy="80" r="6" class="dot"/>
      ${T(190, 44, "perkiraan Rp100", { c: "tb", id: "e1", st: "opacity:0" })}${T(190, 44, "ternyata Rp80", { c: "tb", id: "e2" })}</g>
    ${I("calculator", 22, 26, 22)}${T(50, 42, "contoh", { a: "start" })}
    <g data-a="sh">${I("shield-check", 240, 94, 24, { c: "cu" })}${T(252, 136, "masih aman", { c: "tu tb" })}</g>`,
    a: [K("es", "transform", [[.36, "translate(40px,0px)"], [.56, "translate(0px,0px)"]]), ...fadeOut("e1", .34, .42), ...fadeIn("e2", .48, .56), K("bd", "transform", [[.36, "scaleX(2)"], [.56, "scaleX(1)"]]), ...fadeIn("gh", .4, .5), ...pop("sh", .64, .74)] };

  S.rajagagal = { d: 7, cap: "Raja tidak bisa digugat. Medici merugi 51.533 florin di London karena pinjaman ke Edward IV, lalu tamat 1494. Philip II dari Spanyol gagal bayar ke Fugger tahun 1557, 1560, dan 1575.", svg: () => `
    ${I("landmark", 18, 20, 30)}${T(33, 66, "Medici", { c: "tb" })}${I("crown", 104, 20, 30, { c: "ca" })}${T(119, 66, "Edward IV")}
    <path class="lm dash" d="M54 35H98"/>${coin(88, 35, 7, { id: "m0", st: "opacity:0" })}
    <g data-a="ml">${T(74, 92, "rugi 51.533 florin", { c: "td tb" })}${T(74, 108, "1494: bank tamat", { c: "td" })}</g>
    <path class="lm" d="M160 14V136"/>
    ${I("coins", 178, 20, 30)}${T(193, 66, "Fugger", { c: "tb" })}${I("crown", 268, 20, 30, { c: "ca" })}${T(283, 66, "Philip II")}
    <path class="lm dash" d="M214 35H262"/>${coin(250, 35, 7, { id: "f0", st: "opacity:0" })}
    ${["1557", "1560", "1575"].map((y, n) => `<g data-a="f${n + 1}">${I("circle-x", 182 + n * 40, 82, 18, { c: "cd" })}${T(191 + n * 40, 116, y, { c: "td tb" })}</g>`).join("")}${T(238, 134, "gagal bayar")}`,
    a: [K("m0", "transform", [[.06, "translateX(-30px)"], [.24, "translateX(0px)"]]), K("m0", "opacity", [[.06, 1], [.22, 1], [.26, 0]]), ...pop("ml", .28, .38),
      K("f0", "transform", [[.4, "translateX(-32px)"], [.54, "translateX(0px)"]]), K("f0", "opacity", [[.4, 1], [.52, 1], [.56, 0]]), ...[1, 2, 3].flatMap(n => pop("f" + n, .56 + (n - 1) * .1, .64 + (n - 1) * .1))] };

  // ---------- Soal: price floor dan DCA ----------
  S.lantai = { d: 6, cap: "Harga minimum ditahan di atas harga pasar: penjual ingin menjual lebih banyak daripada yang ingin dibeli, jadi barang menumpuk. Karena itu negara biasanya ikut membeli, misalnya lewat Bulog.", svg: () => `
    ${[0, 1, 2, 3, 4, 5].map(n => I("package", 30, 104 - n * 18, 18, { id: "s" + n, c: n > 2 ? "cd" : "" })).join("")}${T(39, 140, "ingin dijual")}
    ${[0, 1, 2].map(n => I("package", 100, 104 - n * 18, 18, { id: "d" + n })).join("")}${T(109, 140, "ingin dibeli")}
    <g data-a="sp"><path class="lm" d="M54 16H60V66H54"/>${T(100, 44, "menumpuk", { c: "td tb" })}</g>
    ${T(176, 26, "harga minimum gabah", { a: "start", c: "tb" })}${T(176, 41, "di atas harga pasar", { a: "start" })}
    <path data-a="ar" class="lm" ${DR} d="M138 56C168 60 186 70 200 84"/>
    <g data-a="wh">${I("warehouse", 204, 68, 36, { c: "ca" })}${T(176, 124, "dibeli negara,", { a: "start", c: "tb" })}${T(176, 139, "misalnya Bulog", { a: "start" })}</g>`,
    a: [...[0, 1, 2, 3, 4, 5].flatMap(n => pop("s" + n, .04 + n * .07, .1 + n * .07)), ...[0, 1, 2].flatMap(n => pop("d" + n, .06 + n * .07, .12 + n * .07)), ...fadeIn("sp", .48, .56), ...draw("ar", .58, .7), ...pop("wh", .68, .78)] };

  const DC = [[100, 5], [50, 10], [125, 4], [100, 5]];
  S.dca = { d: 7, cap: "DCA: Rp500 ribu tiap bulan, apa pun kondisi pasar. Saat harga per unit turun ke Rp50 ribu, uang yang sama dapat 10 unit; saat naik ke Rp125 ribu, hanya 4. (Angka contoh.)", svg: () => `
    ${T(16, 16, "Rp500 ribu tiap bulan", { a: "start", c: "tb" })}
    <path data-a="ln" class="lm" ${DR} d="${DC.map(([p], n) => `${n ? "L" : "M"}${66 + n * 66} ${70 - p * .3}`).join(" ")}"/>
    ${DC.map(([p, u], n) => { const x = 66 + n * 66, y = 70 - p * .3; return `<g data-a="p${n}"><circle cx="${x}" cy="${y}" r="4" class="dot"/>${T(x, y - 8, "Rp" + p + "rb", { c: p < 100 ? "tu tb" : "" })}</g>
      ${Array.from({ length: u }, (_, j) => `<rect data-a="u${n}_${j}" x="${x - 8 + (j % 2) * 9}" y="${112 - Math.floor(j / 2) * 9}" width="7" height="7" rx="1.5" class="${p < 100 ? "fu" : "fa"}"/>`).join("")}
      ${T(x, 136, u + " unit", { c: p < 100 ? "tu tb" : "tb", id: "l" + n })}`; }).join("")}`,
    a: [...draw("ln", .04, .76), ...DC.flatMap(([, u], n) => [...pop("p" + n, .04 + n * .22, .1 + n * .22), ...Array.from({ length: u }, (_, j) => fadeIn(`u${n}_${j}`, .08 + n * .22 + j * .012, .1 + n * .22 + j * .012)).flat(), ...fadeIn("l" + n, .16 + n * .22, .2 + n * .22)])] };

  S.karbon = { d: 6, cap: "Dua cara memberi harga pada karbon. Pajak karbon: tarif tetap per ton emisi. Cap and trade: total emisi dibatasi, dan pabrik yang bisa memangkas dengan murah menjual izinnya ke yang kesulitan.", svg: () => `
    ${T(56, 18, "Pajak karbon", { c: "tb" })}${I("factory", 38, 36, 36)}
    <g data-a="rc">${I("receipt", 45, 84, 22, { c: "ca" })}</g>${T(56, 126, "tarif tetap", { c: "tb", id: "l1" })}${T(56, 140, "per ton emisi", { id: "l2" })}
    <path class="lm" d="M112 10V142"/>
    ${T(126, 18, "Cap and trade", { a: "start", c: "tb" })}${T(308, 18, "batas total", { a: "end", c: "td" })}
    <path data-a="cp" class="lbad" ${DR} d="M124 28H308"/>
    ${I("factory", 151, 40, 34, { c: "cu" })}${I("factory", 251, 40, 34)}${T(168, 92, "A: mudah pangkas")}${T(268, 92, "B: sulit pangkas")}
    <g data-a="iz"><rect x="241" y="100" width="54" height="18" rx="4" class="fa"/>${T(268, 113, "izin", { c: "dark" })}</g>
    ${coin(168, 109, 7, { id: "cn" })}
    ${T(214, 140, "izin emisi bisa dijual-beli", { c: "tb", id: "l3" })}`,
    a: [...pop("rc", .08, .18), ...fadeIn("l1", .14, .22), ...fadeIn("l2", .18, .26), ...draw("cp", .26, .4), K("iz", "transform", [[.44, "translate(-100px,0px)"], [.62, "translate(0px,0px)"]]), K("cn", "transform", [[.5, "translate(100px,0px)"], [.68, "translate(0px,0px)"]]), ...fadeIn("cn", .5, .54), ...fadeIn("l3", .7, .8)] };

  // ---------- Kartu yang sebelumnya hanya kena tebakan aturan ----------
  S.ricardo = { d: 6, cap: "Ricardo, 1817: walau satu pihak lebih jago membuat segalanya, keduanya tetap untung kalau masing-masing fokus pada yang relatif paling efisien. Dokter yang juga jago mengetik lebih untung fokus memeriksa pasien.", svg: () => `
    ${I("user", 40, 26, 36, { c: "ca" })}${T(58, 80, "Dokter", { c: "tb" })}
    <rect x="12" y="92" width="92" height="20" rx="10" class="fc"/>${T(58, 106, "periksa pasien")}
    ${I("user", 232, 26, 36)}${T(250, 80, "Asisten", { c: "tb" })}
    <g data-a="tp"><rect x="204" y="92" width="92" height="20" rx="10" class="fc"/>${T(250, 106, "mengetik")}</g>
    ${[0, 1, 2].map(n => I("users", 100 + n * 26, 36, 20, { id: "p" + n, c: "cu" })).join("")}${T(146, 72, "lebih banyak pasien", { c: "tu", id: "pl" })}
    ${T(160, 146, "padahal dokternya juga lebih cepat mengetik")}`,
    a: [K("tp", "transform", [[.12, "translate(-192px,24px)"], [.42, "translate(0px,0px)"]]), ...[0, 1, 2].flatMap(n => pop("p" + n, .48 + n * .08, .56 + n * .08)), ...fadeIn("pl", .7, .8)] };

  S.ekspim = { d: 5, cap: "Neraca dagang = ekspor − impor. Ekspor lebih besar: surplus. Impor lebih besar: defisit. Indonesia beberapa tahun terakhir surplus, terutama berkat batu bara, CPO, dan nikel.", svg: () => `
    ${I("ship", 75, 4, 20)}<g data-a="e" style="transform-origin:bottom"><rect x="60" y="30" width="50" height="94" rx="4" class="fu"/></g>${T(85, 140, "ekspor", { c: "tb" })}
    ${I("ship", 165, 30, 20)}<g data-a="i" style="transform-origin:bottom"><rect x="150" y="56" width="50" height="68" rx="4" class="fm"/></g>${T(175, 140, "impor", { c: "tb" })}
    <path class="ln" d="M40 124H228"/>
    <g data-a="br"><path class="lm" d="M206 30H214V56H206"/>${T(222, 42, "surplus", { a: "start", c: "tu tb" })}${T(222, 58, "= ekspor − impor", { a: "start" })}</g>
    ${T(236, 96, "kalau impor", { a: "start", id: "d1" })}${T(236, 110, "lebih besar:", { a: "start", id: "d2" })}${T(236, 124, "defisit", { a: "start", c: "td tb", id: "d3" })}`,
    a: [K("e", "transform", [[.06, "scaleY(0)"], [.3, "scaleY(1)"]]), K("i", "transform", [[.2, "scaleY(0)"], [.44, "scaleY(1)"]]), ...fadeIn("br", .5, .6), ...fadeIn("d1", .66, .74), ...fadeIn("d2", .68, .76), ...fadeIn("d3", .72, .8)] };

  S.nikel = { d: 6, cap: "Indonesia punya cadangan nikel terbesar dunia. Ekspor bijih dilarang penuh mulai 2020, smelter dibangun investor (kebanyakan dari Tiongkok), dan ekspor nikel olahan naik dari ≈3 miliar dolar (2019) ke lebih dari 30 miliar dolar per tahun.", svg: () => `
    ${I("pickaxe", 18, 20, 28)}${T(32, 62, "bijih", { c: "tb" })}<path data-a="ar" class="lm" ${DR} d="M52 34H76"/>
    <g data-a="sm">${I("factory", 80, 16, 32, { c: "ca" })}${T(96, 62, "smelter", { c: "tb" })}</g>
    <g data-a="bl">${I("circle-x", 18, 76, 16, { c: "cd" })}${T(40, 88, "ekspor bijih", { a: "start" })}${T(40, 102, "dilarang 2020", { a: "start", c: "td" })}</g>
    ${T(18, 128, "smelter dibangun investor,", { a: "start" })}${T(18, 142, "kebanyakan dari Tiongkok", { a: "start" })}
    ${T(170, 16, "ekspor nikel olahan", { a: "start", c: "tb" })}${T(170, 30, "miliar dolar per tahun", { a: "start" })}
    <rect x="184" y="115" width="40" height="9" rx="2" class="fm"/>${T(204, 108, "≈3", { c: "tb" })}
    <g data-a="b2" style="transform-origin:bottom"><rect x="254" y="38" width="40" height="86" rx="4" class="fu"/></g>${T(274, 60, "> 30", { c: "tb dark", id: "v2" })}
    <path class="ln" d="M170 124H306"/>${T(204, 140, "2019")}${T(274, 140, "sesudah smelter")}`,
    a: [...draw("ar", .06, .18), ...pop("sm", .16, .26), ...pop("bl", .3, .4), K("b2", "transform", [[.46, "scaleY(.1)"], [.76, "scaleY(1)"]]), ...fadeIn("v2", .74, .82)] };

  const VCX = n => 160 + (n % 4) * 38, VCY = n => 16 + Math.floor(n / 4) * 42;
  S.vc = { d: 6, cap: "Venture capital mengelola uang dana pensiun dan orang kaya, lalu menyebarnya ke banyak startup: banyak taruhan, hanya sedikit yang melonjak. 1957: ARD menanam 70 ribu dolar di Digital Equipment Corporation.", svg: () => `
    ${I("landmark", 16, 22, 22)}${I("users", 44, 22, 22)}${T(44, 62, "pemilik dana")}
    <path class="lm dash" d="M74 33H98"/>${I("briefcase", 102, 18, 30, { c: "ca" })}${T(117, 62, "VC", { c: "tb" })}
    <path data-a="fn" class="lm" ${DR} d="${[0, 1, 2, 3, 4, 5, 6, 7].map(n => `M136 33L${VCX(n)} ${VCY(n) + 10}`).join("")}"/>
    <g data-a="dm" style="opacity:.35">${[0, 1, 2, 3, 4, 6, 7].map(n => I("rocket", VCX(n), VCY(n), 20, { id: "r" + n })).join("")}</g>
    <g data-a="w">${I("rocket", VCX(5) - 4, VCY(5) - 4, 28, { c: "cu" })}</g>
    ${T(160, 118, "banyak taruhan, hanya sedikit yang melonjak", { c: "tb", id: "t1" })}${T(160, 138, "1957: ARD menanam 70 ribu dolar di DEC", { id: "t2" })}`,
    a: [...draw("fn", .1, .3), ...[0, 1, 2, 3, 4, 6, 7].flatMap((n, j) => pop("r" + n, .2 + j * .03, .28 + j * .03)), ...fadeIn("w", .36, .42), K("dm", "opacity", [[.5, 1], [.6, .35]]), K("w", "transform", [[.36, "scale(0)"], [.46, "scale(1)"], [.56, "scale(1)"], [.66, "scale(1.25)"], [.72, "scale(1)"]]), ...fadeIn("t1", .6, .7), ...fadeIn("t2", .7, .8)] };

  S.privcredit = { d: 6, cap: "Saat bank mundur, dana private credit meminjami perusahaan langsung. IMF memperkirakan pasarnya sedikit di atas 2 triliun dolar pada 2024. Karena tidak diperdagangkan di bursa, nilainya sulit diketahui saat krisis.", svg: () => `
    ${I("landmark", 16, 22, 30, { id: "bk", st: "opacity:.4" })}${T(31, 70, "bank")}
    ${I("briefcase", 84, 22, 30, { c: "ca" })}${T(99, 70, "dana kredit", { c: "tb" })}<path class="lm dash" d="M120 37H150"/>
    ${coin(140, 37, 6, { id: "cn", st: "opacity:0" })}${I("building-2", 156, 22, 30)}${T(171, 70, "perusahaan")}
    <g data-a="sz">${T(264, 34, "> 2 triliun", { c: "tb" })}${T(264, 50, "dolar (2024)")}${T(264, 66, "perkiraan IMF")}</g>
    <g data-a="q">${I("circle-help", 18, 92, 22, { c: "cd" })}${T(50, 106, "tidak diperdagangkan di bursa:", { a: "start" })}${T(50, 122, "nilainya sulit diketahui saat krisis", { a: "start", c: "td" })}</g>`,
    a: [K("bk", "opacity", [[.06, 1], [.22, .4]]), K("cn", "transform", [[.26, "translateX(-22px)"], [.42, "translateX(0px)"]]), K("cn", "opacity", [[.26, 1], [.4, 1], [.44, 0]]), ...pop("sz", .48, .58), ...pop("q", .66, .76)] };

  S.amnesti = { d: 6, cap: "Tax amnesty 2016: harta yang selama ini disembunyikan boleh dilaporkan dengan uang tebusan ringan, dan sanksinya dihapus. Pendukung: basis pajak cepat meluas. Pengkritik: orang jadi menunggu amnesti berikutnya.", svg: () => `
    ${I("eye-off", 41, 18, 30, { id: "h1", st: "opacity:0" })}${I("eye", 41, 18, 30, { id: "h2", c: "ca" })}${T(56, 66, "harta dilaporkan")}
    <path class="lm dash" d="M80 33H218"/>${T(150, 24, "tebusan ringan")}${coin(208, 33, 7, { id: "cn" })}
    ${I("landmark", 226, 18, 30)}${T(241, 66, "sanksi dihapus")}
    <g data-a="s1">${I("smile", 16, 84, 22, { c: "cu" })}${T(44, 92, "pendukung: basis", { a: "start" })}${T(44, 106, "pajak cepat meluas", { a: "start" })}</g>
    <g data-a="s2">${I("frown", 168, 84, 22, { c: "cd" })}${T(196, 92, "pengkritik: orang", { a: "start" })}${T(196, 106, "menunggu amnesti", { a: "start" })}</g>
    ${T(160, 138, "Tax amnesty Indonesia, 2016", { c: "tb" })}`,
    a: [...fadeOut("h1", .1, .18), ...fadeIn("h2", .14, .22), K("cn", "transform", [[.24, "translateX(-118px)"], [.46, "translateX(0px)"]]), ...pop("s1", .56, .66), ...pop("s2", .7, .8)] };

  const MT = [25, 9, 20, 5, 12];
  S.min15 = { d: 6, cap: "8 Oktober 2021: 137 negara sepakat pajak minimum global 15 persen untuk multinasional besar. Kalau laba dipajaki di bawah 15 persen di suatu negara, negara lain boleh memungut kekurangannya. (Tarif per negara contoh.)", svg: () => `
    ${T(160, 16, "137 negara sepakat, 8 Oktober 2021", { c: "tb" })}
    ${MT.map((r, n) => `<g data-a="b${n}" style="transform-origin:bottom"><rect x="${40 + n * 44}" y="${124 - r * 3.2}" width="30" height="${r * 3.2}" rx="3" class="fm"/></g>${r < 15 ? `<g data-a="u${n}" style="transform-origin:bottom"><rect x="${40 + n * 44}" y="76" width="30" height="${(15 - r) * 3.2}" class="fu"/></g>` : ""}`).join("")}
    <path class="ln" d="M30 124H262"/><path data-a="fl" class="lbad" ${DR} d="M30 76H262"/>${T(268, 80, "15%", { a: "start", c: "tb", id: "fp" })}
    ${T(160, 142, "selisih ke 15% boleh dipungut negara lain", { id: "tx" })}`,
    a: [...MT.map((_, n) => K("b" + n, "transform", [[.04 + n * .05, "scaleY(0)"], [.16 + n * .05, "scaleY(1)"]])), ...draw("fl", .36, .48), ...fadeIn("fp", .44, .5), ...MT.map((r, n) => r < 15 ? K("u" + n, "transform", [[.56 + n * .03, "scaleY(0)"], [.68 + n * .03, "scaleY(1)"]]) : null).filter(Boolean), ...fadeIn("tx", .74, .84)] };

  S.gorengan = { d: 6, cap: "Saham gorengan (pump and dump): saham kecil yang sepi diborong sampai melonjak, diramaikan di media sosial, pembeli baru berdatangan, lalu semuanya dijual. Pembeli yang terlambat menanggung kejatuhannya.", svg: () => `
    <path data-a="ln" class="lacc thick" ${DR} d="M20 110 70 108 110 104 150 60 190 30 210 28 240 96 300 112"/>
    ${T(118, 128, "pump: diborong", { c: "tu tb", id: "pu" })}
    <g data-a="mg">${I("megaphone", 20, 14, 20)}${T(46, 28, "diramaikan di medsos", { a: "start" })}</g>
    ${I("users", 156, 70, 20, { id: "us", c: "cu" })}
    <g data-a="du">${T(270, 56, "dump", { c: "td tb" })}${T(270, 70, "dijual semua", { c: "td" })}</g>
    ${T(262, 140, "pembeli telat rugi", { c: "td", id: "lt" })}`,
    a: [...draw("ln", .04, .7), ...fadeIn("pu", .2, .3), ...pop("mg", .3, .4), ...pop("us", .4, .5), ...pop("du", .6, .7), ...fadeIn("lt", .74, .84)] };

  const RS = [[56, "book-open", "PBV", "harga saham", "nilai buku", "mahal atau murah", "dibanding asetnya"], [160, "gauge", "ROE", "laba bersih", "ekuitas", "seberapa pintar", "memutar modal"], [264, "coins", "Dividend yield", "dividen", "harga saham", "mirip bunga", "tahunan saham"]];
  S.rasio = { d: 6, cap: "Tiga rasio lain: PBV = harga saham ÷ nilai buku per lembar. ROE = laba bersih ÷ ekuitas. Dividend yield = dividen per lembar ÷ harga saham, mirip bunga tahunan dari saham.", svg: () => RS.map(([x, ic, t, a, b, m1, m2], n) => `<g data-a="c${n}">
    ${I(ic, x - 10, 6, 20, { c: "ca" })}${T(x, 40, t, { c: "tb" })}${T(x, 62, a)}<path class="ln" d="M${x - 40} 70H${x + 40}"/>${T(x, 86, b)}
    ${T(x, 116, m1)}${T(x, 130, m2)}</g>`).join(""),
    a: RS.flatMap((_, n) => pop("c" + n, .08 + n * .22, .2 + n * .22)) };

  S.bungkus = { d: 7, cap: "Krisis 2008: kredit rumah untuk orang yang sulit membayar (subprime) dikemas jadi surat berharga dan dijual ke seluruh dunia. Harga rumah turun, nilainya tak jelas, dan September 2008 Lehman Brothers bangkrut.", svg: () => `
    ${[0, 1, 2, 3].map(n => I("house", 16 + (n % 2) * 26, 20 + Math.floor(n / 2) * 28, 22)).join("")}${T(40, 86, "kredit rumah")}${T(40, 100, "subprime", { c: "td" })}
    <path data-a="ar" class="lm" ${DR} d="M72 45H110"/>
    <g data-a="pt">${I("package", 196, 30, 26, { id: "pp", c: "ca" })}</g>${I("circle-help", 218, 22, 14, { id: "qm", c: "cd" })}
    ${I("earth", 236, 24, 36)}${T(254, 74, "dijual ke dunia")}
    <g data-a="dn">${I("trending-down", 16, 112, 18, { c: "cd" })}${T(40, 125, "harga rumah turun", { a: "start", c: "td" })}</g>
    <g data-a="lb">${I("landmark", 166, 104, 24)}${I("circle-x", 182, 98, 14, { c: "cd" })}${T(202, 116, "Lehman bangkrut", { a: "start", c: "td tb" })}${T(202, 130, "September 2008", { a: "start" })}</g>`,
    a: [...draw("ar", .04, .16), ...pop("pp", .12, .22), K("pt", "transform", [[.26, "translateX(-80px)"], [.46, "translateX(0px)"]]), ...pop("dn", .54, .62), ...pop("qm", .6, .68), ...pop("lb", .74, .84)] };

  S.qrisbtc = { d: 6, cap: "QRIS (2019) diluncurkan Bank Indonesia: satu kode QR untuk aplikasi apa pun, dibayar dalam rupiah. Bitcoin (2009) dicatat ribuan komputer tanpa bank, jumlahnya dibatasi 21 juta keping, harganya naik-turun tajam. Di Indonesia bitcoin aset, bukan alat bayar.", svg: () => `
    ${I("qr-code", 38, 22, 40, { c: "ca" })}${I("circle-check", 76, 16, 16, { id: "ok", c: "cu" })}
    ${T(58, 82, "QRIS (2019)", { c: "tb" })}${T(58, 98, "bayar dalam rupiah")}${T(58, 114, "dari Bank Indonesia")}
    <path class="lm" d="M118 12V138"/>
    ${I("bitcoin", 132, 16, 24)}${T(162, 32, "Bitcoin (2009)", { a: "start", c: "tb" })}
    <path data-a="pl" class="lacc" ${DR} d="M134 88 154 70 172 82 192 52 210 74 228 46 246 92 264 64 284 98 306 72"/>
    ${T(220, 122, "aset, bukan alat bayar", { c: "tb", id: "t1" })}${T(220, 138, "di Indonesia", { id: "t2" })}`,
    a: [...pop("ok", .1, .2), ...draw("pl", .26, .7), ...fadeIn("t1", .72, .8), ...fadeIn("t2", .76, .84)] };

  const AV = [["Rp5 jt", "bunga 24%"], ["Rp1 jt", "bunga 12%"], ["Rp3 jt", "bunga 18%"]];
  S.avalanche = { d: 6, cap: "Bayar minimum semua utang dulu, lalu uang lebihnya ke satu utang. Avalanche: bunga tertinggi dulu, paling hemat. Snowball: saldo terkecil dulu, kemenangan cepat bikin tetap semangat. (Angka contoh.)", svg: () => `
    ${AV.map(([s, b], n) => `<g data-a="c${n}"><rect x="${14 + n * 102}" y="22" width="88" height="56" rx="10" class="fc"/>${T(58 + n * 102, 46, s, { c: "tb" })}${T(58 + n * 102, 64, b)}</g>`).join("")}
    <g data-a="av"><rect x="10" y="18" width="96" height="64" rx="13" class="ring"/>${I("mountain", 18, 90, 18, { c: "ca" })}${T(40, 104, "avalanche", { a: "start", c: "tb" })}</g>
    <g data-a="sb"><rect x="112" y="18" width="96" height="64" rx="13" class="ring"/>${I("snowflake", 122, 90, 18, { c: "ca" })}${T(144, 104, "snowball", { a: "start", c: "tb" })}</g>
    ${T(160, 138, "bayar minimum semua dulu, sisanya ke satu utang", { id: "bt" })}`,
    a: [...AV.flatMap((_, n) => pop("c" + n, .04 + n * .08, .12 + n * .08)), ...pop("av", .36, .46), ...pop("sb", .56, .66), ...fadeIn("bt", .72, .82)] };

  S.barengan = { d: 6, cap: "Krisis datang bersamaan: saat orang kehilangan pekerjaan, harga saham biasanya juga sedang jatuh, seperti 2020. Karena itu dana darurat disimpan di tempat aman dan mudah dicairkan, seperti tabungan atau deposito yang dijamin LPS.", svg: () => `
    ${T(16, 18, "2020", { a: "start", c: "tb" })}
    <g data-a="r1">${I("briefcase", 16, 28, 22, { c: "cd" })}${T(46, 44, "pekerjaan hilang", { a: "start", c: "td" })}</g>
    <g data-a="r2">${I("chart-line", 16, 62, 22, { c: "cd" })}${T(46, 78, "saham anjlok", { a: "start", c: "td" })}</g>
    <g data-a="br"><path class="lm" d="M146 32H152V78H146"/>${T(158, 60, "bersamaan", { a: "start", c: "tb" })}</g>
    <g data-a="um">${I("umbrella", 256, 26, 36, { c: "ca" })}${T(274, 80, "dana darurat", { c: "tb" })}</g>
    ${T(160, 112, "simpan di tempat aman dan mudah dicairkan", { id: "b1" })}${T(160, 130, "tabungan atau deposito dijamin LPS", { c: "tb", id: "b2" })}`,
    a: [...pop("r1", .06, .16), ...pop("r2", .16, .26), ...fadeIn("br", .3, .4), ...pop("um", .48, .58), ...fadeIn("b1", .62, .7), ...fadeIn("b2", .68, .76)] };

  S.dmo = { d: 7, cap: "Akhir 2021 harga batu bara dunia melambung. Penambang lebih suka mengekspor daripada menjual ke PLN dengan harga patokan, dan stok pembangkit menipis. Januari 2022 ekspor dilarang sebulan sampai pasokan dalam negeri dipenuhi.", svg: () => `
    ${T(16, 16, "Akhir 2021: harga batu bara dunia melambung", { a: "start", c: "tb" })}
    ${I("pickaxe", 20, 56, 30)}${T(35, 104, "penambang")}
    <path class="lm dash" d="M50 64L196 45M50 78L196 100"/>
    ${I("ship", 200, 30, 30)}${T(238, 40, "ekspor", { a: "start", c: "tb" })}${T(238, 54, "harga dunia", { a: "start" })}
    ${I("zap", 200, 86, 28, { c: "ca" })}${T(238, 96, "PLN", { a: "start", c: "tb" })}${T(238, 110, "harga patokan", { a: "start" })}
    <rect x="238" y="118" width="60" height="8" rx="4" class="fm"/><g data-a="sk" style="transform-origin:left;transform:scaleX(.9)"><rect x="238" y="118" width="60" height="8" rx="4" class="fa"/></g>
    ${T(238, 140, "stok menipis", { a: "start", c: "td", id: "s1", st: "opacity:0" })}${T(238, 140, "stok pulih", { a: "start", c: "tu", id: "s2" })}
    ${[0, 1, 2, 3].map(n => `<circle data-a="t${n}" cx="52" cy="64" r="4" class="dot" style="opacity:0"/>`).join("")}${[0, 1, 2, 3].map(n => `<circle data-a="b${n}" cx="52" cy="78" r="4" class="dot" style="opacity:0"/>`).join("")}
    <g data-a="lk">${I("lock", 112, 42, 20, { c: "cd" })}${T(116, 142, "Januari 2022: ekspor dilarang sebulan", { c: "td" })}</g>`,
    a: [...[0, 1, 2, 3].flatMap(n => { const t = .08 + n * .07; return [K("t" + n, "transform", [[t, "translate(0px,0px)"], [t + .14, "translate(142px,-19px)"]], "linear"), K("t" + n, "opacity", [[t, 1], [t + .12, 1], [t + .15, 0]])]; }),
      ...[0, 1, 2].flatMap(n => { const t = .66 + n * .06; return [K("b" + (n + 1), "transform", [[t, "translate(0px,0px)"], [t + .14, "translate(142px,22px)"]], "linear"), K("b" + (n + 1), "opacity", [[t, 1], [t + .12, 1], [t + .15, 0]])]; }),
      K("b0", "transform", [[.2, "translate(0px,0px)"], [.34, "translate(142px,22px)"]], "linear"), K("b0", "opacity", [[.2, 1], [.32, 1], [.35, 0]]),
      K("sk", "transform", [[.1, "scaleX(.9)"], [.44, "scaleX(.2)"], [.7, "scaleX(.2)"], [.92, "scaleX(.9)"]]), ...fadeIn("s1", .3, .38), ...fadeOut("s1", .8, .86), ...fadeIn("s2", .84, .9), ...pop("lk", .52, .62)] };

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
    "Pajak dari omzet": "omzet", "Dulu dipatok ke emas": "emas",
    "Keinginan vs sumber daya": "pilihan", "Harga tersembunyi setiap pilihan": "lepas", "Setiap pilihan ada harganya": "lepas", "Langka berarti mahal": "tarik",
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
    "Ingat lagi: sepotong perusahaan": "saham", "Meminjamkan, bukan memiliki": "duluan", "Harga dan yield bergerak berlawanan": "jungkat", "Junk bond": "rapor",
    "Tidak ada makan siang gratis": "risiko", "Telur dan keranjang": "diversif", "Beli seluruh pasar": "diversif",
    "Rugi lebih sakit": "bias", "Tulip sampai GameStop": "bubble",
    "Dari penjualan ke laba": "laba", "Utang yang terlalu besar": "kaca", "Murah karena alasan": "aman",
    "Para jenius yang terlalu yakin": "ltcm", "Trust yang jadi monopoli": "monopoli",
    "Leveraged buyout": "kaca",
    "Makin besar, makin murah": "skala", "Dari ramai ke sendirian": "monopoli", "Pasar tidak selalu benar": "polusi", "Penumpang gelap": "publik",
    "Satu angka untuk seluruh ekonomi": "pdb", "Siklus bisnis": "siklus",
    "Harga sebuah mata uang": "kurs", "Utang dolar, pendapatan rupiah": "utangdolar",
    "Ekspor dan impor": "tukar", "Ada yang menang, ada yang kalah": "tutup", "Tarif dibayar siapa?": "dagang", "Naik kelas lewat hilirisasi": "hilir",
    "APBN": "apbn", "Catatan utang antar teman": "iou", "Kenapa obligasi diciptakan?": "pecah", "Kenapa namanya bond?": "ikat", "Pokok, kupon, jatuh tempo": "tempo", "Negara juga berutang": "obligasi",
    "Satu negara, satu pasar raksasa": "tarik", "Dua pedal": "rem", "Efek berantai": "riak", "Tiga bahan pertumbuhan": "bahan",
    "Pajak penghasilan untuk perang": "menetap", "Tiga bentuk beban": "lapis",
    "Utang dalam mata uang asing": "utangdolar", "Utang membuat cepat besar": "kaca", "Jungkat-jungkit": "jungkat",
    "Utang dolar, kurs dipatok": "utangdolar", "Dari kurs ke bank": "rush", "Resesi pertama sejak 1998": "siklus",
    "Penolong terakhir": "rush", "Satu angka, banyak efek": "rem", "Obat yang pahit": "obat", "Kurs juga ikut": "modal", "Kenapa harus independen": "cetak",
    "Jangan jual mentah": "hilir", "Sisi gelapnya": "polusi", "Eksternalitas": "polusi",
    "Rasio Gini": "timpang", "Kaya dalam satu generasi": "bahan", "Target 2045": "jalan",
    "Takut pada mesin": "luddite", "Hilang dan lahir": "mesin", "Produktivitas dan upah": "produktif", "ChatGPT dan setelahnya": "cepat", "Siapa yang menikmati hasilnya": "timpang",
    "Monetarisme": "cetak", "Behavioral economics": "bias",
    "Jembatan yang terlalu kuat": "aman", "Tikus di Hanoi, 1902": "tikus",
    "Uang membeli kekuasaan": "raja", "Pepatah yang sama di mana-mana": "generasi", "Terlalu besar untuk dibiarkan": "monopoli", "Satu orang menyelamatkan sistem": "rush", "Menjual ramai, bukan barang": "mall",
    "Bola salju": "bunga", "Empat kata paling mahal": "bubble", "Irama yang sama": "siklus",
    "Keunggulan komparatif": "ricardo", "Surplus dan defisit": "ekspim", "Larangan ekspor dan smelter": "nikel", "Venture capital: uang orang lain, banyak taruhan": "vc", "Dua triliun dolar": "privcredit", "Pengampunan pajak": "amnesti", "Lantai pajak global": "min15", "Saham gorengan": "gorengan", "PBV, ROE, dan dividend yield": "rasio", "Kredit rumah yang dibungkus": "bungkus", "QRIS dan bitcoin": "qrisbtc", "Avalanche dan snowball": "avalanche", "Kenapa tidak di saham?": "barengan", "Supply-side": "reagan", "Bank sentral pertama": "raja", "Ekspor dulu atau PLN dulu?": "dmo", "Defisit yang perlu ditambal": "modal", "Silicon Valley Bank": "rush", "Di luar saham": "darurat",
    "Pajak atau perdagangan": "karbon",
    "DCA": "dca",
    "Contoh kedai kopi": "kedai", "Lahir dari menghindari pungutan": "statuta", "Pajak dan politik": "reagan", "NPWP, SPT, Coretax": "coretax", "Kenapa UMKM penting dipajaki dengan ringan": "umkmmasuk", "Buku yang mengajari dunia": "samuelson", "Versi investasi Graham": "graham", "Nasabah yang tak bisa digugat": "rajagagal",
    "Kenapa utang melipatgandakan hasil": "lbo", "Vanderbilt: dari terkaya ke biasa": "vanderbilt",
    "No taxation without representation": "teh", "Dua kasir negara": "duakas", "Menghindar vs menggelapkan": "hindar", "Kenapa ada kasus pajak": "pindahlaba", "Laba yang berpindah": "pindahlaba", "Balapan ke bawah": "balapan", "Empat jawaban besar": "empat", "Masalah informasi": "informasi", "Dari Manifesto ke Uni Soviet": "manifesto", "Sosialis lewat kotak suara": "kotaksuara", "Komunis tapi pakai pasar": "dengxiao", "Pasal 33": "pasal33", "Satu pasal, banyak tafsir": "tafsir", "Melemah atau menguat": "jungkatkurs", "Devaluasi": "devaluasi", "Perang dagang": "perangdagang", "Satu barang, banyak negara": "rantai", "Pabrik dunia": "pabrikdunia", "Produsen terbesar dunia": "sawit", "Sawit jadi solar": "biodiesel", "Menghitung dari belanja": "cigx", "Per kapita": "kapita", "Riil, bukan nominal": "riil", "Siapa yang disebut menganggur": "nganggur", "Bekerja tapi rentan": "informal", "Giliran pekerjaan kantor": "kantor", "Halusinasi": "halusinasi", "Belajar seumur hidup": "seumur", "Garis kemiskinan": "garis", "Empat puluh tahun yang mengubah hidup": "turun", "Kurva Kuznets": "kuznets", "Institusi": "institusi", "Kutukan sumber daya": "kutukan", "Bonus demografi": "demografi", "Jebakan pendapatan menengah": "jebakan", "Pencemar membayar": "pigou", "Paris 2015": "paris", "Dilema batu bara": "batubara", "E, S, G": "esg", "Output gap": "gap", "Stabilisator otomatis dan crowding out": "stabil", "Kurva yang terkenal": "phillips", "Menu yang ternyata palsu": "stagflasi", "Hasil yang makin menyusut": "menyusut", "Mengejar ketertinggalan": "kejar", "Buku kas sebuah negara": "neracabayar", "Trilema": "trilema", "Kutipan palsu, pelajaran asli": "kutipan", "Rekan bisnis yang moody": "mrmarket", "Lingkaran yang kamu pahami": "lingkaran", "Balik masalahnya": "balik", "Lalu apa?": "patok", "Merkantilisme": "merkantil", "Fisiokrat: kekayaan dari tanah": "fisiokrat", "Adam Smith: kekayaan dari kerja": "pin", "Marx dan surplus value": "surplus", "Keynes: pemerintah harus turun tangan": "keynes", "Yang bertahan": "bertahan", "Superblok": "superblok", "Pajak final investasi": "final",
    "Seumur hampir 900 tahun": "venesia", "Money market untuk orang biasa": "pasaruang", "Anchoring": "jangkar", "Terlalu percaya diri": "pede", "FOMO": "fomo", "Takut saat orang lain serakah": "kontra", "Aturan sebelum membeli": "checklist", "Neraca: foto satu hari": "neraca", "Untung tapi kehabisan uang": "kas", "EPS dan P/E": "pe", "Dana yang dilindungi": "hedge", "Siapa yang boleh ikut": "gerbang", "Angel: uang pribadi, paling awal": "angel", "Tahap-tahap pendanaan": "tahap", "Wadah, bukan jenis investasi": "trust", "GP dan LP": "gplp", "Skema 2 and 20": "duapuluh", "Barbarians at the Gate": "lelang", "Siapa pemilik uangnya": "pemilik", "Pelajaran dari 1992 dan 1997": "panikmenyebar", "OJK mengawasi": "awas", "Jebakan bayar minimum": "minimum", "Paylater: kecil tapi banyak": "numpuk", "Flat dan efektif": "flat", "Legal dan ilegal": "legal", "Negara juga bisa tak sanggup bayar": "default", "Evergrande": "evergrande", "Melunasi lebih cepat": "lunas", "Indonesia ikut terguncang": "guncang", "Ekonomi direm mendadak": "lockdown", "Resesi 2020": "lockdown", "Subsidi": "subsidi", "Saat utang jadi masalah": "talangan", "Bonanza minyak": "bonanza", "Naik-turun bersama harga": "komoditas", "PTKP: bagian yang dibebaskan": "ptkp", "Rp500 juta pertama bebas": "umkm500",
    "Jadi harus memilih": "udara", "Paradoks air dan berlian": "langka", "Pulau Run atau Manhattan?": "runmanhattan", "Oikos + nomos": "oikos", "Dari rumah ke negara": "rumahnegara", "Titik temu": "temu", "Dekret Diocletianus": "koinmenipis", "Minyak goreng langka di negeri sawit": "mengalir", "Monopoli pala VOC": "pala", "Elastis atau tidak": "elastis", "Mikro dan makro": "zoom", "Satu langkah lagi": "marjinal", "Jebakan sunk cost": "sunk", "Dua jenis biaya": "biaya", "Titik impas": "impas", "Sedikit pemain, satu pemain": "oligopoli", "Wasit persaingan": "wasit", "Pasar mobil bekas": "lemon", "Keputusan yang saling bergantung": "saling", "Dilema tahanan": "tahanan", "Kenapa kartel rapuh": "kartel", "Kenapa kertas bisa berharga?": "terima", "Suku bunga acuan": "tuas", "Uang yang tidak terasa": "ketuk", "Buku besar bersama": "ledger", "Aturan di Indonesia": "asetbukan", "Yuan digital dan rupiah digital": "cbdc", "Saat bunga sudah nol": "qe", "Pelajaran BLBI": "blbi", "Biaya kecil, efek besar": "biayakecil", "Murah dan sabar": "biayakecil", "Skema Ponzi": "ponzi2", "Nama besar bukan jaminan": "nama", "Drawdown": "drawdown", "Waktu meredam risiko": "waktu", "Markowitz dan matematika keranjang": "korelasi", "Asset allocation": "alokasi", "Rebalancing": "rebalance", "Bursa": "bursa", "Dari VOC ke Wall Street": "bursa", "Crash": "crash", "Indeks: satu angka untuk seluruh pasar": "indeks"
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
  // soal yang lebih cocok dengan adegan lain daripada kartu tepat sebelumnya
  const QK = {
    "Kejadian sejarah di tab History adalah contoh dari ide-ide yang sama, bukan hafalan yang berdiri sendiri.": "koran",
    "Pasangkan kejadian dengan arah harganya | Gagal panen karena kemarau": "tarik",
    "Mana yang BUKAN sumber daya yang terbatas?": "pilihan",
    "Ilmu ekonomi lahir dari masalah ___: keinginan banyak, sumber daya sedikit.": "pilihan",
    "Mencetak uang lebih banyak tanpa menambah barang biasanya membuat…": "cetak",
    "Price floor, misalnya harga minimum gabah, bisa membuat barang menumpuk karena penjual ingin menjual lebih banyak dari yang ingin dibeli.": "lantai",
    "Penjual monopoli cenderung menawarkan harga lebih murah daripada pasar yang bersaing.": "monopoli",
    "Di pasar persaingan sempurna, satu petani bisa menaikkan harga cabai sesukanya.": "monopoli",
    "Pajak karbon adalah cara memasukkan biaya polusi ke dalam harga.": "polusi",
    "Dalam keseimbangan Nash, hasilnya selalu yang terbaik untuk semua pemain.": "saling",
    "Dari harga marginal sampai teori permainan. Urutkan dari yang paling lama": "saling",
    "Apa yang membuat rupiah bernilai?": "percaya",
    "Saldo di aplikasi bank juga uang, walaupun tidak berbentuk kertas.": "digital",
    "Inti dari uang adalah ___.": "percaya",
    "Siapa yang paling dirugikan inflasi tinggi?": "penabung",
    "Inflasi yang rendah dan stabil memudahkan keluarga dan usaha membuat rencana.": "penabung",
    "Kalau pemerintah mencetak uang kertas terlalu banyak, nilainya bisa jatuh.": "cetak",
    "Dari koin ke uang kertas. Urutkan dari yang paling lama": "percaya",
    "Inflasi menurunkan ___ uang.": "inflasi",
    "Pasangkan negara dengan ceritanya | Jerman 1923": "lari",
    "Para penjaga nilai uang. Urutkan dari yang paling lama": "rem",
    "Apa manfaat utama QRIS bagi pedagang kecil?": "digital",
    "Dari uang kertas sampai uang digital. Urutkan dari yang paling lama": "digital",
    "Lahirnya bank sentral. Urutkan dari yang paling lama": "rem",
    "Begitu suku bunga dinaikkan, inflasi langsung turun keesokan harinya.": "rem",
    "Pasangkan keputusan dengan efek yang diharapkan | Bunga naik": "rem",
    "Bank sentral yang mudah disuruh mencetak uang untuk pemerintah cenderung memicu inflasi tinggi.": "cetak",
    "Bunga adalah bayaran untuk ___.": "tunggu",
    "Investasi yang menjanjikan untung tinggi dan pasti tanpa risiko patut dicurigai.": "ponzi",
    "Pasangkan dengan sifatnya | Deposito yang dijamin LPS": "risiko",
    "Kenapa harga saham cenderung turun saat bunga naik?": "rem",
    "Menaikkan suku bunga bisa menurunkan inflasi tanpa efek samping apa pun.": "rem",
    "Menurut aturan 72, inflasi 9 persen membuat harga jadi dua kali lipat dalam sekitar ___ tahun.": "r72",
    "Pasangkan kasus dengan pelajarannya | Terra-LUNA": "ponzi",
    "Penurunan dari titik tertinggi ke titik terendah disebut ___.": "drawdown",
    "Membeli sepuluh saham yang semuanya perusahaan batu bara sudah merupakan diversifikasi yang baik.": "diversif",
    "Pasangkan istilah dengan artinya | Saham": "saham",
    "Membeli saham artinya kamu…": "saham",
    "Saham di Bursa Efek Indonesia bisa dijual di hari bursa mana pun.": "bursa",
    "Lahirnya pasar saham. Urutkan dari yang paling lama": "bursa",
    "Bunga rutin yang dibayarkan obligasi disebut ___.": "obligasi",
    "Reksa dana pasar uang tidak mungkin rugi sama sekali.": "pasaruang",
    "Untuk dana darurat, mana yang paling cocok?": "pasaruang",
    "Pasangkan bias dengan contohnya | Loss aversion": "jangkar",
    "Harga beli sebuah saham ikut menentukan nilai wajar saham itu hari ini.": "jangkar",
    "Ikut-ikutan dari masa ke masa. Urutkan dari yang paling lama": "bubble",
    "Investor yang sengaja melawan arus pasar disebut ___.": "kontra",
    "Pendapatan Rp200 juta, biaya pokok Rp120 juta. Berapa laba kotornya?": "laba",
    "Pasangkan baris laporan dengan artinya | Revenue": "laba",
    "Hedge fund bisa dibeli siapa saja lewat aplikasi seperti reksa dana.": "gerbang",
    "Pasangkan pemodal dengan cirinya | Angel investor": "tahap",
    "Angel investor menanam uang ___, biasanya saat usahanya baru mulai.": "angel",
    "Kenapa keluarga kaya memakai trust fund?": "trust",
    "Hukum Indonesia mengenal trust persis seperti di Inggris dan Amerika.": "statuta",
    "Dalam LBO, utang untuk membeli perusahaan biasanya dibayar dari…": "lbo",
    "Investasi di private markets bisa dicairkan kapan saja seperti saham di bursa.": "gplp",
    "Empat krisis bank, iramanya sama. Urutkan dari yang paling lama": "siklus",
    "Biaya krisis bank hanya ditanggung oleh bank yang bermasalah.": "talangan",
    "Kalau bunga tabunganmu melebihi bunga penjaminan LPS, simpananmu bisa ___ .": "jamin",
    "Pasangkan istilah dengan artinya | Bank": "jamin",
    "Bunga yang dihitung dari utang plus bunga sebelumnya disebut bunga ___.": "bunga",
    "Cicilan yang kecil sudah cukup untuk menilai sebuah pinjaman murah.": "flat",
    "Kenapa utang dolar berbahaya bagi perusahaan yang pendapatannya rupiah?": "utangdolar",
    "Perusahaan yang untung di atas kertas tetap bisa bangkrut kalau tak punya uang tunai untuk membayar utang yang jatuh tempo.": "kas",
    "Obligasi pemerintah Amerika aman dari gagal bayar, jadi harganya tidak mungkin turun.": "jungkat",
    "Apa sumber terbesar pendapatan negara Indonesia?": "pajak",
    "Pengawas seperti OJK dan KPPU ada untuk melindungi konsumen dari penipuan dan monopoli.": "publik",
    "Pasangkan lembaga dengan tugasnya | LPS": "publik",
    "Pemerintah menutup defisit dengan menyuruh bank sentral mencetak uang. Efek sesudahnya yang paling mungkin?": "cetak",
    "Orang yang tidak punya gaji tetap tidak membayar pajak sama sekali.": "pajak",
    "Bagian penghasilan yang tidak kena pajak disebut ___.": "ptkp",
    "Prinsip 'no taxation without representation' berarti pajak harus disetujui wakil rakyat.": "teh",
    "Pajak yang mengubah sejarah. Urutkan dari yang paling lama": "menetap",
    "Pajak pusat atau pajak daerah? | PPh dari gaji": "duakas",
    "Pajak kendaraan bermotor masuk ke APBN pemerintah pusat.": "duakas",
    "PPh final UMKM dihitung dari ___, bukan dari laba.": "umkm500",
    "Memindahkan laba ke negara bertarif rendah lewat celah aturan disebut penggelapan pajak.": "hindar",
    "Kenapa perusahaan multinasional menaruh hak paten di anak usaha di negara bertarif pajak rendah?": "pindahlaba",
    "Pasangkan sistem dengan pemilik alat produksinya | Kapitalisme": "sistem",
    "Apa yang membuat sebuah sistem disebut komunis dalam praktik abad ke-20?": "manifesto",
    "Perjalanan komunisme Soviet. Urutkan dari yang paling lama": "manifesto",
    "Menurut Pasal 33, bumi, air, dan kekayaan alam dikuasai negara untuk sebesar-besarnya kemakmuran rakyat.": "pasal33",
    "Negara memilih sistem ekonominya. Urutkan dari yang paling lama": "dengxiao",
    "Harga satu mata uang dalam mata uang lain disebut ___.": "kurs",
    "Tiga krisis saat uang asing kabur. Urutkan dari yang paling lama": "modal",
    "Saat bunga Amerika naik tajam, rupiah biasanya ___.": "modal",
    "Kenapa krisis 1998 menghancurkan banyak perusahaan Indonesia?": "utangdolar",
    "Apa kelemahan rantai pasok global?": "rantai",
    "Jalan menuju hilirisasi. Urutkan dari yang paling lama": "hilir",
    "Dalam sejarah, teknologi baru lebih sering menggeser pekerjaan daripada menghapus pekerjaan sama sekali.": "luddite",
    "Mana yang TIDAK dihitung langsung sebagai PDB?": "pdb",
    "PDB nominal naik 6 persen dan inflasi 6 persen berarti ekonomi tumbuh riil 6 persen.": "riil",
    "Pasangkan fase dengan cirinya | Ekspansi": "siklus",
    "Pasangkan orangnya dengan statusnya | Melamar kerja tiap minggu": "nganggur",
    "Pasangkan teknologi dengan pekerjaan yang paling disentuhnya | Mesin tenun abad ke-19": "kantor",
    "Negara yang penduduknya rata-rata kaya (pendapatan per orangnya tinggi) pasti punya rasio Gini rendah.": "timpang",
    "Korea Selatan pernah lebih miskin dari banyak negara berkembang lain sebelum menjadi negara maju.": "bahan",
    "Bonus demografi otomatis membuat negara kaya tanpa perlu kebijakan apa pun.": "demografi",
    "Pasangkan istilah dengan artinya | Bonus demografi": "demografi",
    "Kalau biaya polusi tidak masuk ke harga, barang yang mencemari cenderung diproduksi terlalu banyak.": "polusi",
    "Biaya yang ditanggung orang lain, bukan pembuatnya, disebut ___.": "polusi",
    "Pajak karbon membuat barang yang emisinya tinggi jadi lebih mahal dibanding alternatif yang lebih bersih.": "pigou",
    "Pasangkan kebijakan dengan caranya | Pajak karbon": "karbon",
    "Pasangkan dengan komponen permintaan agregat | Keluarga membeli motor baru": "cigx",
    "Inflasi Amerika menembus belasan persen di akhir 1970-an. Pedal apa yang diinjak Paul Volcker?": "rem",
    "Menurunkan suku bunga adalah contoh kebijakan fiskal.": "rem",
    "Inflasi tinggi yang terjadi bersamaan dengan ekonomi lesu disebut ___.": "stagflasi",
    "Menambah mesin terus-menerus tanpa teknologi baru akan membuat pertumbuhan naik tanpa batas.": "menyusut",
    "Hasil per pekerja atau per jam kerja disebut ___.": "produktif",
    "Compounding juga bekerja ke arah sebaliknya, misalnya utang kartu kredit yang bunganya terus berbunga.": "bunga",
    "Pasangkan hal yang tumbuh secara majemuk dengan contohnya | Uang": "bunga",
    "Bahan terpenting compounding adalah ___.": "bunga",
    "Harga saham hari ini selalu sama dengan nilai sebenarnya perusahaan.": "mrmarket",
    "Perumpamaan pasar yang moody dari Benjamin Graham disebut Mr. ___.": "mrmarket",
    "Pasangkan situasi dengan margin of safety-nya | Investasi saham": "aman",
    "Graham menyebut ___ sebagai konsep paling penting dalam investasi.": "graham",
    "Aturan yang niatnya baik selalu memberi hasil baik.": "riak",
    "Pasangkan mazhab dengan sumber kekayaannya | Merkantilisme": "fisiokrat",
    "Dari merkantilis ke ekonomi klasik. Urutkan dari yang paling lama": "fisiokrat",
    "Pasangkan mazhab dengan resepnya saat ekonomi bermasalah | Keynesian": "cetak",
    "Mazhab yang bergantian berpengaruh. Urutkan dari yang paling lama": "keynes",
    "Bankir para raja. Urutkan dari yang paling lama": "rajagagal",
    "Setelah Standard Oil dipecah, kekayaan Rockefeller menyusut drastis.": "monopoli",
    "Pengembang mal selalu menyimpan malnya selamanya supaya terus dapat sewa.": "mall",
    "Pasangkan mal dengan grup di baliknya | Grand Indonesia": "superblok",
    "Toko besar yang mendatangkan pengunjung ke mal disebut penyewa ___.": "mall",
    "\"Takutlah saat orang lain ___, dan serakahlah saat orang lain takut.\"": "kontra",
    "Para pemikir makro. Urutkan dari yang paling lama": "samuelson",
    "Campur tangan negara selalu buruk bagi ekonomi.": "publik",
    "Saat menilai kebijakan pemerintah, tanyakan: siapa yang kena, dan apa yang terjadi ___?": "riak",
    "Kenapa cukai rokok dibuat tinggi?": "pigou"
  };
  const qid = q => q.q + (q.pairs ? " | " + q.pairs[0][0] : "");
  const keyForQ = (q, steps) => {
    if (q.anim) return S[q.anim] ? q.anim : null; // "none": sengaja tanpa adegan
    const qk = QK[qid(q)]; if (qk && S[qk]) return qk;
    if (steps) { const i = steps.indexOf(q); for (let j = i - 1; j >= 0; j--) if (steps[j].t === "card") { const k = keyFor(steps[j]); if (k) return k; } }
    const t = [q.q, q.why, ...(q.pairs || []).flat()].join(" ");
    for (const [re, k] of RULES) if (re.test(t)) return k;
    return null;
  };

  // kalimat inti singkat di bawah tiap adegan (besar dan tebal), caption lengkap di bawahnya
  const TL = {
    tarik: "Pembeli rebutan, harga naik",
    patok: "Harga ditahan murah, barang malah hilang",
    cetak: "Uang berlipat, barang tetap: harga ikut berlipat",
    percaya: "Uang berharga karena semua mau menerimanya",
    barter: "Uang menggantikan barter yang ribet",
    inflasi: "Uang sama, barang yang terbeli makin sedikit",
    bunga: "Bunga ikut berbunga: makin lama makin cepat",
    r72: "72 ÷ bunga = tahun sampai uang jadi 2x",
    risiko: "Hasil lebih tinggi, naik-turun lebih liar",
    rem: "Bunga naik: belanja melambat, harga tenang",
    kaca: "Utang memperbesar untung, juga rugi",
    bank: "Tabunganmu sebagian besar dipinjamkan lagi",
    rush: "Semua tarik bersamaan, bank sehat pun kosong",
    siklus: "Optimis, utang menumpuk, lalu krisis",
    apbn: "Pajak masuk kas negara, keluar jadi layanan",
    kurs: "Dolar dicari banyak orang, rupiah melemah",
    modal: "Bunga Amerika naik, uang pergi, rupiah melemah",
    dagang: "Dagang bikin murah, tarif bikin mahal",
    produktif: "Alat lebih baik, hasil kerja berlipat",
    mesin: "Mesin menghapus kerja lama, memunculkan yang baru",
    peta: "Tujuh ide, satu pertanyaan: siapa yang kena?",
    riak: "Satu keputusan, dampaknya menjalar",
    diversif: "Jangan taruh semua di satu saham",
    bubble: "Harga naik karena orang ikut-ikutan, lalu pecah",
    jerat: "Utang lama membesar sendiri",
    pajak: "Tiap belanja, sebagian jadi pajak",
    saham: "Saham = sepotong kecil perusahaan",
    obligasi: "Obligasi = meminjamkan uang, dapat bunga",
    iou: "Catatan utang antar teman",
    pecah: "Satu utang besar dibagi ke banyak orang",
    ikat: "Bond = peminjam terikat janji",
    tempo: "Pinjamkan, terima kupon, lalu uangmu kembali",
    duluan: "Pemegang obligasi dibayar lebih dulu", rapor: "Rapor jelek, bunganya harus lebih besar",
    ponzi: "Untung lama dibayar uang anggota baru",
    darurat: "Dana darurat: payung sebelum hujan",
    pilihan: "Memilih satu berarti melepas yang lain", rak: "Mainannya lima, uangnya cukup untuk satu", udara: "Udara gratis, barang lain terbatas", matahari: "Matahari gratis, mainan terbatas", lepas: "Pilih main, upahnya kamu lepas",
    digital: "Uang digital: angka pindah antar-rekening",
    polusi: "Murah karena biayanya ditanggung orang lain",
    timpang: "Ekonomi tumbuh, tapi tak semua ikut naik",
    pdb: "PDB = nilai semua yang dibuat setahun",
    koran: "Berita rumit = beberapa ide yang sama",
    lari: "Tak percaya uangnya, orang buru-buru menukar",
    panggil: "Harga tinggi memanggil penjual, lalu turun",
    duasisi: "Harga naik: ada yang untung, ada yang menanggung",
    nol: "Nol dihapus, harga tetap melonjak",
    tunggu: "Yang rela menunggu dibayar bunga",
    penabung: "Inflasi menggerus tabungan yang diam",
    obat: "Bunga tinggi mematahkan inflasi, tapi ada resesi",
    jamin: "Simpanan dijamin, nasabah tak perlu panik",
    publik: "Yang dipakai semua orang biasanya diurus negara",
    blt: "Subsidi dipangkas, sebagian dikirim ke warga miskin",
    menetap: "Pajak darurat perang yang akhirnya menetap",
    dolar: "Lebih banyak yang butuh dolar, dolar naik",
    tukar: "Fokus pada keunggulan, lalu bertukar",
    tutup: "Impor murah untuk pembeli, pabrik lokal bisa tutup",
    bahan: "Alat, ilmu, dan aturan: bahan bakar pertumbuhan",
    luddite: "Kain jadi murah, penenun lama kehilangan kerja",
    ford: "Ban berjalan: mobil murah, upah naik",
    cepat: "Teknologi baru menyebar makin cepat",
    jalan: "Produktivitas menentukan arah jangka panjang",
    menular: "Krisis Thailand 1997 menjalar ke tetangga",
    ltcm: "Utang berlipat: guncangan kecil menghapus modal",
    monopoli: "Penjual tinggal satu, harga bebas dinaikkan",
    skala: "Makin banyak dibuat, makin murah per barang",
    laba: "Laba = penjualan dikurangi semua biaya",
    bias: "Rugi terasa dua kali lebih berat dari untung",
    sistem: "Siapa yang memutuskan apa yang dibuat?",
    generasi: "Pepatah: harta habis dalam tiga generasi",
    mall: "Pemilik mal untung dari sewa, bukan jualan",
    raja: "Meminjami raja: dapat kuasa, susah ditagih",
    aman: "Beli jauh di bawah nilainya: ada ruang aman",
    lapis: "Tarif tinggi hanya untuk lapisan teratas",
    jungkat: "Bunga naik, harga obligasi lama turun",
    utangdolar: "Utang dolar membengkak saat rupiah ambruk",
    hilir: "Olah di sini, nilai tambahnya tinggal di sini",
    langka: "Yang langka mahal, walau tak lebih penting",
    runmanhattan: "Nilai bisa berubah: pala dulu, Manhattan kini",
    palalangka: "Yang langka jadi mahal",
    pulaumanhattan: "Dulu dipilih karena palanya mahal",
    oikos: "Ekonomi asalnya: mengurus rumah tangga",
    rumahnegara: "Dari rumah tangga ke negara, lalu ke pilihan",
    temu: "Harga pasar = titik temu beli dan jual",
    koinmenipis: "Koin dikurangi, harga dipatok, pasar gelap tumbuh",
    mengalir: "Barang mengalir ke yang mau bayar lebih mahal",
    pala: "Satu-satunya penjual bisa menahan harga tinggi",
    elastis: "Kebutuhan tetap dibeli, yang lain ditinggal",
    zoom: "Mikro dari dekat, makro dari jauh",
    marjinal: "Berhenti saat tambahan manfaat < tambahan biaya",
    sunk: "Yang sudah hilang jangan ikut menentukan",
    biaya: "Biaya tetap vs biaya yang ikut produksi",
    impas: "Untung baru mulai setelah titik impas",
    oligopoli: "Makin sedikit penjual, makin kuat atas harga",
    wasit: "Kartel bisa didenda: wasitnya KPPU",
    lemon: "Pembeli ragu, barang bagus malah mundur",
    saling: "Harga terbaikmu tergantung harga tetangga",
    tahanan: "Pilihan terbaik sendiri, hasil buruk bersama",
    kartel: "Kartel tergoda curang, harga akhirnya anjlok",
    terima: "Kertasnya murah, kepercayaannya yang mahal",
    tuas: "Suku bunga: tuas utama bank sentral",
    ketuk: "Tanpa uang tunai, belanja terasa ringan",
    ledger: "Blockchain: satu buku besar, ribuan salinan",
    asetbukan: "Kripto boleh jadi aset, bukan alat bayar",
    cbdc: "Bank sentral menyiapkan rupiah digital",
    qe: "Cetak uang untuk beli obligasi, bunga turun",
    blbi: "Bantuan krisis ratusan triliun, banyak tak kembali",
    biayakecil: "Biaya 2% setahun memakan hampir separuh hasil",
    ponzi2: "Uang baru berhenti, skemanya runtuh",
    nama: "Nama besar bukan jaminan uangmu aman",
    drawdown: "Drawdown: jatuh dari puncak ke dasar",
    waktu: "Makin lama ditahan, hasil saham makin stabil",
    korelasi: "Aset yang tak searah saling meredam",
    alokasi: "Cara membagi uang lebih menentukan",
    rebalance: "Rebalancing mengembalikan risiko ke rencana",
    bursa: "Bursa mempertemukan penjual dan pembeli saham",
    crash: "Harga saham bisa jatuh sangat cepat",
    indeks: "Satu angka untuk menggambarkan seluruh pasar",
    venesia: "Obligasi negara sudah ada sejak 1172",
    pasaruang: "Uang kecil bersama ikut menikmati bunga",
    jangkar: "Pasar tak peduli harga belimu",
    pede: "Kebanyakan merasa di atas rata-rata",
    fomo: "FOMO paling ramai di dekat puncak",
    kontra: "Berani saat orang lain takut",
    checklist: "Tulis aturanmu sebelum emosi naik",
    neraca: "Aset = utang + modal pemilik",
    kas: "Untung di kertas, bisa kehabisan uang tunai",
    pe: "P/E 15: bayar 15 tahun laba di muka",
    hedge: "Beli yang bagus, short yang jelek",
    gerbang: "Hedge fund hanya untuk investor terakreditasi",
    angel: "Angel menanam uang pribadi di usaha baru",
    tahap: "Startup didanai bertahap sampai IPO",
    trust: "Trust: harta dititipkan, manfaat untuk orang lain",
    gplp: "LP setor uang, GP mengelola, uang terkunci",
    duapuluh: "2 and 20: biaya tetap plus bagian untung",
    lelang: "RJR Nabisco: LBO terbesar di zamannya",
    pemilik: "Tabungan pensiun ikut tertanam di private equity",
    panikmenyebar: "16 bank ditutup, panik menyebar ke bank lain",
    awas: "Cek dulu terdaftar di OJK",
    minimum: "Bayar minimum: utang turun sangat pelan",
    numpuk: "Cicilan kecil mudah menumpuk",
    flat: "Bunga flat lebih mahal dari kelihatannya",
    legal: "Pinjol legal diawasi OJK, yang ilegal meneror",
    default: "Meksiko gagal bayar, Amerika Latin menyusul",
    evergrande: "Utang Evergrande runtuh, Indonesia ikut kena",
    lunas: "Utang IMF lunas empat tahun lebih cepat",
    guncang: "Ada penjaminan simpanan, nasabah lebih tenang",
    lockdown: "2020: krisis karena kegiatan berhenti mendadak",
    subsidi: "BBM murah untuk pembeli, mahal untuk APBN",
    talangan: "Utang yang ditalangi negara dibayar dari pajak",
    bonanza: "Harga minyak naik 4x, Indonesia mendadak kaya",
    komoditas: "Harga minyak jatuh, penerimaan negara terpukul",
    ptkp: "Tidak semua gaji kena pajak",
    umkm500: "Omzet Rp500 juta pertama bebas pajak", omzet: "Pajaknya 0,5% dari semua penjualan", emas: "Ikatan dolar ke emas diputus tahun 1971",
    teh: "Menolak pajak tanpa wakil: Boston 1773",
    duakas: "Pajak pusat ke APBN, pajak daerah ke APBD",
    hindar: "Menghindar itu legal, menggelapkan itu pidana",
    pindahlaba: "Laba seolah pindah ke negara pajak rendah",
    balapan: "Semua memotong pajak, semua kehilangan",
    empat: "Adat, negara, pasar, atau gabungan",
    informasi: "Harga memberi tahu barang apa yang kurang",
    manifesto: "Dari Manifesto 1848 ke negara komunis",
    kotaksuara: "Sosialisme lewat pemilu, bukan revolusi",
    dengxiao: "Partai tetap berkuasa, pasar dibuka",
    pasal33: "Pasal 33: kekayaan alam untuk kemakmuran rakyat",
    tafsir: "Pasal 33 tetap, tafsirnya berganti",
    jungkatkurs: "Rupiah melemah: impor mahal, eksportir untung",
    devaluasi: "Devaluasi 1983: rupiah diturunkan sekitar 28%",
    perangdagang: "Perang tarif menyeret negara lain",
    rantai: "Satu gangguan bisa memacetkan seluruh rantai",
    pabrikdunia: "Masuk WTO, Tiongkok jadi pabrik dunia",
    sawit: "Indonesia raksasa minyak sawit dunia",
    biodiesel: "Solar dicampur sawit untuk hemat impor",
    cigx: "Konsumsi rumah tangga: separuh lebih PDB",
    kapita: "PDB besar, tapi per orang sekitar 5.000 dolar",
    riil: "PDB riil: pertumbuhan setelah dikurangi inflasi",
    nganggur: "Penganggur = tidak bekerja dan sedang mencari",
    informal: "Bekerja, tapi tanpa kontrak dan jaminan",
    kantor: "AI menyentuh pekerjaan kantor",
    halusinasi: "AI bisa yakin padahal salah: cek fakta",
    seumur: "Keahlian cepat usang: belajar terus",
    garis: "Di bawah garis kemiskinan dihitung miskin",
    turun: "Kemiskinan ekstrem: ≈74% (1984), ≈3,5% (2021)",
    kuznets: "Ketimpangan tidak selalu turun saat negara kaya",
    institusi: "Aturan yang adil bikin orang berani berinvestasi",
    kutukan: "Kaya tambang tidak otomatis kaya",
    demografi: "Bonus demografi hanya sekali, bisa terlewat",
    jebakan: "Tertahan di pendapatan menengah",
    pigou: "Pencemar membayar kerusakannya",
    paris: "Paris 2015: tahan kenaikan suhu di bawah 2°C",
    batubara: "Lepas dari batu bara mahal, jadi bertahap",
    esg: "Investor ESG tak hanya melihat laba",
    gap: "Selisih antara produksi nyata dan kemampuannya",
    stabil: "Saat resesi, pajak turun dan bantuan naik sendiri",
    phillips: "Pengangguran rendah, upah naik cepat",
    stagflasi: "Stagflasi: inflasi dan pengangguran naik bareng",
    menyusut: "Tambahan modal makin kecil hasilnya",
    kejar: "Negara miskin bisa tumbuh lebih cepat",
    neracabayar: "Catatan uang masuk dan keluar negara",
    trilema: "Tiga tujuan, hanya bisa dapat dua",
    kutipan: "Kutipan terkenal belum tentu asli: cek sumber",
    mrmarket: "Mr. Market moody: manfaatkan, jangan ikuti",
    lingkaran: "Investasi hanya yang kamu pahami",
    balik: "Cari cara pasti gagal, lalu hindari",
    tikus: "Insentif salah: ekor dipotong, tikus dilepas",
    merkantil: "Merkantilis: kaya = menumpuk emas",
    fisiokrat: "Fisiokrat: kekayaan datang dari tanah",
    pin: "Pembagian kerja melipatgandakan hasil",
    surplus: "Marx: sisa kerja buruh jadi untung pemilik",
    keynes: "Saat semua berhenti belanja, negara belanja",
    bertahan: "Harta bertahan lewat aturan dan didikan",
    superblok: "Mal dikelilingi tempat tinggal dan kantor",
    final: "Pajak final: dipotong sekali, selesai",
    lbo: "Beli pakai utang: modal sendiri hampir 2x",
    vanderbilt: "Terkaya di Amerika, lalu hilang dari daftar",
    kedai: "Dari Rp100 juta penjualan, laba bersih Rp10 juta",
    statuta: "Trust lahir dari menghindari pungutan raja",
    reagan: "Pajak dipangkas: ekonomi tumbuh, defisit bengkak",
    coretax: "NIK jadi NPWP, SPT tetap dilaporkan",
    umkmmasuk: "Pajak ringan mengajak UMKM masuk sistem",
    samuelson: "Satu buku membagi ekonomi jadi mikro dan makro",
    graham: "Selisih aman melindungi dari salah hitung",
    rajagagal: "Kreditor raja, korban terbesar gagal bayar",
    lantai: "Harga minimum: barang menumpuk",
    dca: "Harga turun, unit yang didapat lebih banyak",
    karbon: "Pajak karbon atur harga, cap and trade atur jumlah",
    ricardo: "Fokus pada yang paling efisien, lalu bertukar",
    ekspim: "Ekspor lebih besar dari impor: surplus",
    nikel: "Bijih dilarang ekspor, ekspor olahan melonjak",
    vc: "Banyak taruhan, hanya sedikit yang melonjak",
    privcredit: "Pinjaman di luar bank, nilainya sulit dilihat",
    amnesti: "Harta tersembunyi dilaporkan, sanksi dihapus",
    min15: "Pajak minimum global 15%",
    gorengan: "Didorong naik, lalu dijual: yang telat rugi",
    rasio: "Tiga rasio cepat menilai saham",
    bungkus: "Kredit rumah dibungkus, krisis menyebar ke dunia",
    qrisbtc: "QRIS alat bayar, bitcoin hanya aset",
    avalanche: "Dua cara melunasi banyak utang",
    barengan: "Kehilangan kerja dan saham anjlok datang bersamaan",
    dmo: "Ekspor lebih menarik, pasokan PLN menipis"
  };
  const esc = v => String(v).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const RM = matchMedia("(prefers-reduced-motion: reduce)");
  // Geseran tegak tiap adegan supaya ruang kosong di atas dan di bawah isinya sama besar (dihitung dari bingkai akhir kedua bahasa;
  // gerakannya tetap di dalam gambar). Adegan baru boleh tanpa angka: scripts/qa/scenes.mjs memberi tahu kalau isinya timpang.
  const GY = {
    emas: -9, tarik: 4, patok: 9, cetak: 7, percaya: -2, inflasi: 15, r72: 10, risiko: 6, rem: -6, bank: -6, rush: -15, apbn: 3, kurs: 6, modal: -12,
    dagang: 2, produktif: 3, peta: -3, riak: -5, diversif: 2, bubble: -3, jerat: 2, saham: 9, pecah: 2, ikat: -7, tempo: -2, duluan: -12, pilihan: 2,
    lepas: 4, polusi: 3, timpang: 8, pdb: -7, panggil: 2, duasisi: 2, nol: 3, obat: 4, jamin: 9, publik: 6, blt: 5, menetap: 1, dolar: -3, tukar: -9,
    tutup: 13, luddite: -4, ford: -11, jalan: 6, monopoli: -5, laba: 6, bias: 7, sistem: -4, generasi: -1, mall: 8, raja: -2, aman: 7, lapis: -5, jungkat: -3,
    utangdolar: -2, langka: 3, rumahnegara: -8, koinmenipis: -6, pala: 6, sunk: 2, impas: 3, oligopoli: -7, lemon: 3, kartel: 4, terima: -2, tuas: 6,
    asetbukan: 3, cbdc: -9, qe: 5, blbi: -6, biayakecil: 3, ponzi2: 8, drawdown: 4, korelasi: 13, alokasi: 11, rebalance: -3, bursa: -9, crash: 2, indeks: 5,
    jangkar: 6, fomo: -3, kontra: 3, neraca: 4, hedge: -10, gerbang: 4, angel: -13, tahap: -2, trust: -4, gplp: 6, lelang: -4, pemilik: -9, panikmenyebar: -2,
    awas: 3, minimum: 6, flat: 5, default: 2, evergrande: 5, bonanza: -4, ptkp: -14, umkm500: -10, teh: 5, pindahlaba: -7, empat: -3, pasal33: -3,
    jungkatkurs: -8, perangdagang: -11, rantai: -17, sawit: -9, cigx: -14, kapita: 6, riil: 2, informal: 2, halusinasi: -8, seumur: -11, turun: 4,
    institusi: -8, kutukan: -12, jebakan: 3, pigou: -5, paris: 2, batubara: 28, esg: -2, gap: 5, stabil: -3, neracabayar: 4, mrmarket: 10, lingkaran: 2,
    balik: 2, tikus: 4, fisiokrat: -12, final: -4, vanderbilt: -5, umkmmasuk: -2, samuelson: -3, graham: 2, lantai: 4, dca: -3, ricardo: 2, vc: 4, amnesti: 3,
    gorengan: 4, rasio: -13, bungkus: 2, avalanche: 4, barengan: -4, obligasi: -12, iou: -8, darurat: 6, digital: -17, lari: -6, bahan: -8, skala: -5,
    oikos: -18, venesia: -15, duapuluh: -10, subsidi: -16, omzet: -12, hindar: -11, manifesto: -13, kotaksuara: -6, dengxiao: -12, tafsir: -13,
    biodiesel: -11, demografi: -6, menyusut: 7, trilema: -2, superblok: -11, statuta: -13, rajagagal: -5, ekspim: -7, privcredit: -12
  };
  // sama, tapi ke samping: hanya adegan yang isinya jelas berat sebelah
  const GX = { saham: 17, ponzi: 26, ponzi2: 14, nol: 14, checklist: 14, halusinasi: -16, kutipan: -16, lingkaran: 14, pin: -13, temu: 14, biayakecil: 16, ekspim: 16 };
  // ukuran gambar per adegan: [berapa kali lebih besar, membesar dari sisi mana]. Diukur supaya tidak menabrak tulisan, kotak, dan tepi di dua bahasa
  const BS = {
    cetak: [1.7, .5], inflasi: [1.2, 1], bunga: [1.9, 1], rem: [1.9, 1], bank: [1.3, .5], rush: [1.4, .25], kurs: [1.9, 1], modal: [1.9, 1], dagang: [1.8, 1], produktif: [1.4, 1], mesin: [1.9,
    .75], peta: [1.5, .5], riak: [1.3, 1], pajak: [1.7, .25], saham: [1.9, 1], obligasi: [1.7, 1], iou: [1.9, 1], ikat: [1.9, 1], rapor: [1.1, 1], duluan: [1.6, 1], ponzi: [1.6, 1], pilihan:
    [1.2, 1], lepas: [1.2, 1], digital: [1.6, 1], polusi: [1.5, .75], pdb: [1.7, 1], koran: [1.4, .5], lari: [1.4, 1], duasisi: [1.9, 1], nol: [1.3, 1], tunggu: [1.4, 1], penabung: [1.9, .5],
    publik: [1.5, .75], blt: [1.3, .5], menetap: [1.9, 1], dolar: [1.2, 1], tukar: [1.3, 1], bahan: [1.9, .75], luddite: [1.3, 1], cepat: [1.5, .75], jalan: [1.1, 1], menular: [1.9, 1], ltcm:
    [1.9, .5], monopoli: [1.4, .5], skala: [1.9, 1], bias: [1.9, 1], generasi: [1.2, 1], mall: [1.3, 1], raja: [1.6, 1], jungkat: [1.9, 1], hilir: [1.3, 1], langka: [1.4, 1], runmanhattan: [1.4,
    .5], oikos: [1.9, 1], rumahnegara: [1.7, 1], elastis: [1.4, 1], sunk: [1.3, 1], oligopoli: [1.9, 1], lemon: [1.1, 1], saling: [1.5, .75], kartel: [1.9, 1], tuas: [1.8, 1], ledger: [1.3, .5],
    cbdc: [1.4, 1], qe: [1.3, 1], blbi: [1.2, 1], ponzi2: [1.3, 1], bursa: [1.8, 1], crash: [1.9, 1], venesia: [1.9, 1], pasaruang: [1.2, .25], jangkar: [1.5, 0], pede: [1.3, 0], kontra: [1.9,
    1], checklist: [1.9, 1], kas: [1.4, 0], hedge: [1.9, 1], tahap: [1.1, .75], trust: [1.3, 0], gplp: [1.1, 1], duapuluh: [1.8, 1], lelang: [1.2, .5], pemilik: [1.2, 1], minimum: [1.5, .5],
    numpuk: [1.5, 1], evergrande: [1.3, 0], lunas: [1.9, 1], subsidi: [1.8, 1], talangan: [1.1, .75], bonanza: [1.9, 1], omzet: [1.9, 1], emas: [1.5, .5], teh: [1.3, 1], duakas: [1.3, .5],
    hindar: [1.9, 1], pindahlaba: [1.7, 1], balapan: [1.9, .5], empat: [1.9, .5], informasi: [1.6, 1], manifesto: [1.9, 1], kotaksuara: [1.9, 1], dengxiao: [1.9, 1], pasal33: [1.8, .5], tafsir:
    [1.9, 1], jungkatkurs: [1.2, .5], perangdagang: [1.9, 1], rantai: [1.9, 1], pabrikdunia: [1.2, 1], sawit: [1.3, 1], biodiesel: [1.9, 1], kapita: [1.7, 1], riil: [1.2, 1], nganggur: [1.2, 1],
    kantor: [1.5, 1], halusinasi: [1.4, 1], seumur: [1.9, 1], kutukan: [1.9, 1], demografi: [1.9, .5], pigou: [1.8, .5], paris: [1.6, 1], esg: [1.6, .5], stabil: [1.2, .5], menyusut: [1.9, .25],
    neracabayar: [1.5, 1], trilema: [1.3, 1], kutipan: [1.9, .5], merkantil: [1.3, .75], fisiokrat: [1.7, 1], pin: [1.3, 1], surplus: [1.8, .75], keynes: [1.9, .75], bertahan: [1.9, 1],
    superblok: [1.9, 1], final: [1.9, .5], vanderbilt: [1.3, .75], kedai: [1.9, 1], statuta: [1.9, 1], reagan: [1.5, 1], coretax: [1.2, 1], umkmmasuk: [1.1, 1], samuelson: [1.6, .75], graham:
    [1.6, .75], rajagagal: [1.7, 1], karbon: [1.6, .75], ricardo: [1.7, 1], ekspim: [1.9, 1], nikel: [1.5, 1], vc: [1.2, 1], privcredit: [1.8, 1], gorengan: [1.4, 1], rasio: [1.9, 1], barengan:
    [1.5, .75], dmo: [1.3, 1], "asal-u43l1": [1.4, 1], "asal-u2l1": [1.7, .75], "asal-u54l1": [1.7, .75], "asal-u54l2": [1.9, .75], "asal-u26l2": [1.7, .75], "asal-u50l1": [1.8, .75],
    "asal-u50l2": [1.8, .75], "asal-u5l1": [1.8, 1], "asal-u52l3": [1.9, .75], "asal-u19l1": [1.9, 1], "asal-u19l2": [1.9, .75], "asal-u53l1": [1.7, .75], "asal-u53l3": [1.7, .75], "asal-u53l4":
    [1.8, .75], "asal-u55l1": [1.8, .75], "asal-u55l3": [1.8, .75], "asal-u60l1": [1.8, .75], "asal-u60l3": [1.9, .75], "asal-u23l1": [1.9, .75], "asal-u23l3": [1.8, .75], "asal-u57l1": [1.8,
    .75], "asal-u57l3": [1.7, .75], "asal-u56l1": [1.7, .75], "asal-u61l1": [1.7, .75], "asal-u61l3": [1.9, .75]
  };
  const html = (key, label = "") => {
    const sc = S[key]; if (!sc) return "";
    const en = window.TL_LANG === "en" && (window.SCENE_EN || {})[key] || {}, cap = en.$c || sc.cap, big = en.$t || TL[key];
    sym = symFor(key); org = 0; bs = window.__BS || BS[key] || [1, 1];
    const art = sc.svg().replace(/>([^<>]+)</g, (m, t) => en[t] ? `>${en[t]}<` : m);
    return `<figure class="sc-fig" data-sc="${key}">${label ? `<b>${esc(label)}</b>` : ""}<svg class="sc" viewBox="${GX[key] || 0} ${GY[key] || 0} 320 150" role="img" aria-label="${esc(cap)}"><g class="sc-stage">${art}</g></svg>
      <figcaption><div class="sc-txt">${big ? `<strong>${esc(big)}</strong>` : ""}${sc.solo ? "" : `<span>${esc(cap)}</span>`}</div><button type="button" class="sc-btn" data-sc-btn aria-label="Jeda animasi">${window.ic ? window.ic("pause") : ""}</button></figcaption></figure>`;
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
  // label yang melewati tepi gambar digeser masuk. Panjang teks berubah setelah diterjemahkan, jadi diukur di halaman,
  // sesudah terjemahan (i18n.js) dan font siap, sebelum animasinya mulai.
  const EDGE = 6;
  const fit = fig => {
    const s = [...fig.querySelectorAll("svg")].find(x => x.querySelector("text")), m = s && s.getScreenCTM(); if (!m) return;
    const inv = m.inverse(), L = s.viewBox.baseVal.x + EDGE, R = L + s.viewBox.baseVal.width - EDGE * 2;
    for (const t of s.querySelectorAll("text[x]")) {
      if (t.closest("svg") !== s) continue;
      const q = t.getBBox(), k = inv.multiply(t.getScreenCTM()); if (!q.width || k.b || k.a <= 0) continue;
      const a = k.a * q.x + k.e, z = k.a * (q.x + q.width) + k.e, d = a < L ? L - a : z > R ? R - z : 0;
      if (d) t.setAttribute("x", +t.getAttribute("x") + d / k.a);
    }
  };
  const fitSoon = fig => {
    const go = () => requestAnimationFrame(() => { if (fig.isConnected && !fig._anims) fit(fig); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  };
  let io = null;
  const mount = root => {
    const figs = [...root.querySelectorAll(".sc-fig:not([data-m])")];
    for (const fig of figs) {
      fig.dataset.m = "1"; fitSoon(fig);
      if (RM.matches || !fig.animate) { fig.classList.add("still"); continue; }
      setBtn(fig, "done");
      fig.querySelector("[data-sc-btn]").addEventListener("click", e => { e.stopPropagation(); toggle(fig); });
      if ("IntersectionObserver" in window) {
        io = io || new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); play(e.target); } }, { threshold: .5 });
        io.observe(fig);
      } else play(fig);
    }
  };
  // adegan dari file lain (asal.js): kunci, kalimat besarnya, lalu adegannya
  const add = (k, head, sc) => { S[k] = sc; TL[k] = head; };
  window.SCENE = { keyFor, keyForQ, html, mount, add, asal, get list() { return Object.keys(S); }, scenes: S, N };
})();
