// Mazhab pemikiran ekonomi: dari merkantilisme sampai MMT.
// from/to: tahun mulai dan (kalau sudah lewat) tahun berakhirnya pengaruh besar. to kosong = masih hidup.
// a: jawaban singkat tiap mazhab untuk pertanyaan di SCHOOL_QS. events: judul kejadian di data.js.
window.SCHOOL_QS = [
  ["kaya", "Dari mana kekayaan?"],
  ["harga", "Kenapa harga naik?"],
  ["krisis", "Saat ekonomi lesu, harus apa?"],
  ["negara", "Seberapa besar peran negara?"]
];
window.SCHOOLS = [
  { id: "merkantilisme", name: "Mercantilism", idn: "Merkantilisme", ic: "ship", era: "Abad ke-16 sampai 18", from: 1550, to: 1776,
    who: ["Thomas Mun", "Jean-Baptiste Colbert"],
    idea: "Negara kaya kalau emas dan peraknya menumpuk. Caranya: ekspor sebanyak-banyaknya, impor sesedikit mungkin, dan kuasai koloni sebagai sumber bahan mentah murah.",
    a: { kaya: "Emas dan perak yang masuk lewat surplus dagang.", harga: "Bukan perhatian utama. Emas yang masuk dianggap kekuatan, bukan pemicu harga naik.", krisis: "Lindungi industri dalam negeri dengan tarif dan larangan impor.", negara: "Besar: tarif, monopoli dagang, dan koloni." },
    legacy: "Ditinggalkan para ekonom setelah Adam Smith, tapi semangatnya hidup lagi tiap kali negara berlomba menaikkan tarif.",
    events: ["VOC didirikan", "Buku Thomas Mun, pegangan kaum merkantilis, terbit", "Pembantaian Banda dan monopoli pala"],
    src: "https://en.wikipedia.org/wiki/Mercantilism" },
  { id: "fisiokrat", name: "Physiocrats", idn: "Fisiokrat", ic: "sprout", era: "Prancis, 1750-an sampai 1780-an", from: 1756, to: 1790,
    who: ["François Quesnay", "Anne Robert Jacques Turgot"],
    idea: "Kekayaan sejati lahir dari tanah. Hanya pertanian yang menghasilkan lebih dari yang dipakai; pabrik dan pedagang cuma mengubah bentuk dan memindahkan barang.",
    a: { kaya: "Tanah dan hasil pertanian.", harga: "Aturan dagang yang berbelit membuat harga hasil panen tidak wajar.", krisis: "Bebaskan perdagangan gandum dan sederhanakan pajak.", negara: "Kecil. Semboyan laissez-faire (biarkan saja) lahir dari lingkaran mereka." },
    legacy: "Model aliran ekonomi pertama, Tableau économique, dan gagasan pasar bebas yang kemudian diambil Adam Smith.",
    events: ["Quesnay menggambar Tableau économique"],
    src: "https://en.wikipedia.org/wiki/Physiocracy" },
  { id: "klasik", name: "Classical Economics", idn: "Ekonomi klasik", ic: "landmark", era: "1776 sampai sekitar 1870", from: 1776, to: 1871,
    who: ["Adam Smith", "David Ricardo", "Jean-Baptiste Say", "Thomas Malthus", "John Stuart Mill"],
    idea: "Kekayaan bangsa adalah barang dan jasa yang diproduksi rakyatnya. Pembagian kerja, perdagangan bebas, dan kepentingan pribadi yang bersaing di pasar, seolah dituntun invisible hand, membuat semua orang lebih makmur.",
    a: { kaya: "Kerja manusia, pembagian kerja, dan perdagangan.", harga: "Jumlah uang yang bertambah lebih cepat dari barang.", krisis: "Pasar akan pulih sendiri. Hukum Say: penawaran menciptakan permintaannya sendiri.", negara: "Kecil: pertahanan, hukum, dan prasarana umum." },
    legacy: "Fondasi ilmu ekonomi. Keunggulan komparatif Ricardo masih jadi dasar argumen perdagangan bebas.",
    events: ["Adam Smith menerbitkan The Wealth of Nations", "Ricardo menjelaskan keunggulan komparatif"],
    src: "https://en.wikipedia.org/wiki/Classical_economics" },
  { id: "marxian", name: "Marxian Economics", ic: "factory", era: "Sejak 1867", from: 1867,
    who: ["Karl Marx", "Friedrich Engels"],
    idea: "Nilai barang berasal dari kerja. Untung pemilik modal adalah surplus value: bagian kerja buruh yang tidak dibayar. Karena itu kapitalisme penuh pertentangan kelas dan krisis yang berulang.",
    a: { kaya: "Kerja buruh. Pemilik modal mengambil nilai lebihnya.", harga: "Bukan fokus utama. Yang dipersoalkan siapa yang menikmati hasil kerja.", krisis: "Krisis adalah bawaan kapitalisme. Jalan keluarnya mengubah siapa yang memiliki alat produksi.", negara: "Pada negara-negara komunis, negara menguasai pabrik, tanah, dan perencanaan." },
    legacy: "Dasar ideologi negara komunis abad ke-20. Kritiknya soal ketimpangan dan krisis tetap dibaca sampai sekarang.",
    events: ["Marx menerbitkan Das Kapital"],
    src: "https://en.wikipedia.org/wiki/Marxian_economics" },
  { id: "neoklasik", name: "Neoclassical Economics", idn: "Neoklasik", ic: "scale", era: "Sejak 1871", from: 1871,
    who: ["William Stanley Jevons", "Carl Menger", "Léon Walras", "Alfred Marshall"],
    idea: "Harga ditentukan oleh guna marginal, yaitu guna satu unit tambahan, dan bertemunya permintaan dengan penawaran. Ekonomi mulai dihitung dengan matematika dan grafik.",
    a: { kaya: "Pilihan orang yang saling menukar barang sesuai kebutuhannya.", harga: "Permintaan lebih besar dari penawaran, atau uang beredar bertambah.", krisis: "Biasanya pasar menyesuaikan diri; negara cukup memperbaiki kegagalan pasar.", negara: "Terbatas: mengatur monopoli, polusi, dan barang publik." },
    legacy: "Isi hampir semua buku pelajaran ekonomi mikro sekarang, termasuk kurva permintaan dan penawaran.",
    events: ["Revolusi marginal: Menger dan Jevons", "Alfred Marshall menerbitkan Principles of Economics", "Lionel Robbins mendefinisikan ekonomi sebagai ilmu kelangkaan"],
    src: "https://en.wikipedia.org/wiki/Neoclassical_economics" },
  { id: "austria", name: "Austrian School", ic: "mountain", era: "Sejak 1871, Wina", from: 1871,
    who: ["Carl Menger", "Ludwig von Mises", "Friedrich Hayek"],
    idea: "Pasar adalah cara terbaik mengumpulkan pengetahuan jutaan orang lewat harga. Kredit murah dari bank sentral memancing investasi yang keliru, membentuk bubble, lalu krisis.",
    a: { kaya: "Wirausaha yang berani menanggung risiko dan memenuhi kebutuhan orang.", harga: "Bank sentral dan bank yang menciptakan terlalu banyak uang dan kredit.", krisis: "Biarkan investasi yang keliru bangkrut. Menolong hanya menunda masalah.", negara: "Sekecil mungkin. Perencanaan terpusat mengancam kebebasan." },
    legacy: "Hayek meraih Nobel 1974. Gagasannya populer lagi di kalangan pendukung pasar bebas dan penggemar Bitcoin.",
    events: ["Hayek menerbitkan The Road to Serfdom", "Revolusi marginal: Menger dan Jevons"],
    src: "https://en.wikipedia.org/wiki/Austrian_school_of_economics" },
  { id: "keynesian", name: "Keynesian", ic: "building-2", era: "Sejak 1936, berjaya sampai awal 1970-an", from: 1936,
    who: ["John Maynard Keynes", "Paul Samuelson"],
    idea: "Saat orang dan perusahaan serentak berhenti belanja, ekonomi bisa terjebak lesu lama. Pemerintah harus menambal permintaan yang hilang dengan belanja sendiri, meski harus berutang.",
    a: { kaya: "Permintaan yang cukup supaya pabrik bekerja dan orang punya pekerjaan.", harga: "Permintaan melebihi kemampuan ekonomi memproduksi barang.", krisis: "Pemerintah belanja lebih banyak atau memotong pajak; bank sentral menurunkan suku bunga.", negara: "Aktif, terutama saat krisis." },
    legacy: "Melahirkan makroekonomi. Dipakai lagi saat krisis 2008 dan pandemi, tapi sempat runtuh pamornya karena stagflasi 1970-an.",
    events: ["Keynes menerbitkan The General Theory", "Konferensi Bretton Woods", "Embargo minyak 1973"],
    src: "https://en.wikipedia.org/wiki/Keynesian_economics" },
  { id: "monetarisme", name: "Monetarism", idn: "Monetarisme", ic: "banknote", era: "Sejak 1960-an, puncaknya 1970-an sampai 1980-an", from: 1963,
    who: ["Milton Friedman", "Anna Schwartz"],
    idea: "Inflasi selalu dan di mana pun adalah fenomena moneter. Yang paling menentukan naik-turunnya ekonomi adalah jumlah uang beredar, jadi bank sentral cukup menjaganya tumbuh pelan dan stabil.",
    a: { kaya: "Pasar bebas dengan uang yang stabil.", harga: "Terlalu banyak uang dicetak.", krisis: "Jangan biarkan jumlah uang menyusut seperti tahun 1930-an. Selebihnya, ikuti aturan yang tetap.", negara: "Kecil. Bank sentral sebaiknya mengikuti aturan, bukan selera." },
    legacy: "Menjelaskan inflasi 1970-an yang tidak bisa dijawab Keynesian, dan mengilhami Volcker mengerem uang.",
    events: ["Friedman dan Schwartz menerbitkan A Monetary History", "Volcker menaikkan suku bunga"],
    src: "https://en.wikipedia.org/wiki/Monetarism" },
  { id: "ekspektasi", name: "Rational Expectations", ic: "brain", era: "Sejak 1961, berkembang 1970-an", from: 1961,
    who: ["John Muth", "Robert Lucas", "Thomas Sargent"],
    idea: "Orang tidak bodoh: mereka belajar dan memperhitungkan kebijakan pemerintah. Stimulus yang sudah bisa ditebak efeknya akan pudar, karena orang menyesuaikan diri lebih dulu.",
    a: { kaya: "Keputusan orang yang menimbang semua informasi yang ada.", harga: "Orang memperkirakan inflasi naik, lalu ikut menaikkan harga dan upah lebih dulu.", krisis: "Kebijakan harus kredibel dan bisa dipegang, bukan kejutan.", negara: "Terbatas. Bank sentral perlu independen supaya dipercaya." },
    legacy: "Alasan di balik bank sentral yang independen dan target inflasi yang diumumkan terbuka.",
    events: ["Volcker menaikkan suku bunga"],
    src: "https://en.wikipedia.org/wiki/Rational_expectations" },
  { id: "penawaran", name: "Supply-Side Economics", ic: "percent", era: "Sejak 1970-an", from: 1974,
    who: ["Arthur Laffer", "Robert Mundell"],
    idea: "Ekonomi tumbuh paling cepat kalau produsen didorong: pajak diturunkan dan aturan dikurangi, supaya orang lebih semangat bekerja, menabung, dan berinvestasi.",
    a: { kaya: "Produksi, kerja, dan investasi yang tidak dibebani pajak tinggi.", harga: "Barang terlalu sedikit dibanding uang. Tambah produksinya.", krisis: "Potong pajak dan aturan supaya usaha bergerak lagi.", negara: "Kecil, dengan pajak rendah." },
    legacy: "Dasar pemotongan pajak Reagan 1981 dan banyak pemotongan pajak sesudahnya. Dampaknya pada defisit masih diperdebatkan.",
    events: ["Reagan memangkas pajak besar-besaran"],
    src: "https://en.wikipedia.org/wiki/Supply-side_economics" },
  { id: "perilaku", name: "Behavioral Economics", ic: "lightbulb", era: "Sejak 1979", from: 1979,
    who: ["Daniel Kahneman", "Amos Tversky", "Richard Thaler"],
    idea: "Manusia tidak sepenuhnya rasional. Kita lebih takut rugi daripada senang untung, mudah terpengaruh cara pilihan disajikan, dan sering menunda yang penting.",
    a: { kaya: "Keputusan yang lebih baik, dibantu desain pilihan yang tepat.", harga: "Selain uang, juga perkiraan dan perasaan orang tentang harga.", krisis: "Pahami kepanikan dan ikut-ikutan yang memperparah bubble dan krisis.", negara: "Boleh menyenggol (nudge), misalnya pilihan bawaan menabung pensiun, tanpa memaksa." },
    legacy: "Nobel untuk Kahneman (2002) dan Thaler (2017). Dipakai luas dalam desain kebijakan dan aplikasi keuangan.",
    events: ["Kahneman dan Tversky menerbitkan teori prospek"],
    src: "https://en.wikipedia.org/wiki/Behavioral_economics" },
  { id: "kbaru", name: "New Keynesian", ic: "sliders-horizontal", era: "Sejak 1980-an", from: 1980,
    who: ["Gregory Mankiw", "Olivier Blanchard"],
    idea: "Gabungan dua kubu: orang memang rasional, tapi harga dan upah lengket, tidak bisa langsung turun. Karena itu bank sentral tetap bisa membantu ekonomi lewat suku bunga dalam jangka pendek.",
    a: { kaya: "Pasar, dengan bantuan kebijakan saat terguncang.", harga: "Permintaan berlebih dan perkiraan inflasi orang.", krisis: "Bank sentral menurunkan suku bunga; kalau sudah mentok di nol, pemerintah ikut belanja.", negara: "Menengah: bank sentral independen yang aktif menjaga inflasi." },
    legacy: "Cara kerja kebanyakan bank sentral sekarang: target inflasi dan suku bunga acuan.",
    events: ["Lehman Brothers bangkrut"],
    src: "https://en.wikipedia.org/wiki/New_Keynesian_economics" },
  { id: "mmt", name: "MMT", ic: "coins", era: "Sejak 1990-an, ramai 2020", from: 1993,
    who: ["Warren Mosler", "L. Randall Wray", "Stephanie Kelton"],
    idea: "Negara yang mencetak mata uangnya sendiri tidak bisa bangkrut dalam mata uang itu. Batas belanja pemerintah bukan utang, tapi inflasi. Pajak berfungsi menarik uang kembali supaya harga tidak naik.",
    a: { kaya: "Belanja pemerintah yang memakai tenaga kerja dan sumber daya yang menganggur.", harga: "Belanja melebihi kapasitas ekonomi. Rem dengan pajak.", krisis: "Pemerintah belanja, misalnya menjamin lapangan kerja, tanpa takut defisit.", negara: "Besar. Banyak ekonom menentang karena risiko inflasi." },
    legacy: "Buku Kelton, The Deficit Myth, jadi laris tahun 2020 saat negara-negara berutang besar untuk pandemi.",
    events: [],
    src: "https://en.wikipedia.org/wiki/Modern_monetary_theory" }
];

// Tampilan pembanding yang dipakai ulang: garis waktu per butir, kartu detail, dan "satu pertanyaan, banyak jawaban".
// cfg: { items, qs, key (localStorage), y0, ticks, whoIc, whoLab, legLab, meters: [[k, label, lo, hi]], count(items) }
if (window.TL_SWAP) { window.TL_SWAP(window.SCHOOLS); window.TL_SWAP(window.SCHOOL_QS); }
window.mountCompare = (root, cfg) => {
  const TL = window.TL;
  if (!root || !TL || !cfg.items) return;
  const { esc, IC, gloss, evByTitle, state } = TL;
  const S = cfg.items, QS = cfg.qs;
  const $ = s => root.querySelector(s);
  const NOW = new Date().getFullYear(), Y0 = cfg.y0, Y1 = NOW, ticks = cfg.ticks;
  const pct = y => ((Math.min(Math.max(y, Y0), Y1) - Y0) / (Y1 - Y0) * 100).toFixed(2) + "%";
  const evOK = t => { const it = evByTitle.get(t); return it && (state.personal || !it.personal) ? it : null; };
  const narrow = () => matchMedia("(max-width: 900px)").matches;
  let cur = S[0].id, q = QS[0][0];
  try { const s = localStorage.getItem(cfg.key); if (S.some(x => x.id === s)) cur = s; } catch {}

  // garis waktu: satu baris per butir, batang dari mulai sampai pengaruh besarnya berakhir
  $(".mzrail").innerHTML = `<div class="mzaxis" aria-hidden="true"><span></span><span class="mzticks">${ticks.map(y => `<span style="left:${pct(y)}">${y}</span>`).join("")}</span></div>` +
    S.map(s => `<button type="button" class="mzrow" data-cv="${s.id}" aria-pressed="false">
      <span class="mzname">${IC(s.ic)}<b>${esc(s.name)}</b></span>
      <span class="mztrack">${ticks.map(y => `<s style="left:${pct(y)}"></s>`).join("")}<i class="${s.to ? "" : "live"}" style="left:${pct(s.from)};width:calc(${pct(s.to || Y1)} - ${pct(s.from)})"></i></span>
      <span class="sr">${esc(s.era)}</span>
    </button>`).join("");

  const meter = (lab, v, lo, hi) => `<div class="mzm"><dt>${esc(lab)}</dt><dd><span class="mzdots" role="img" aria-label="${esc(lab)}: ${v} ${LL("dari", "out of")} 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= v ? "on" : ""}"></i>`).join("")}</span><small>${esc(v <= 2 ? lo : v >= 4 ? hi : LL("Sedang", "Medium"))}</small></dd></div>`;
  const draw = () => {
    const s = S.find(x => x.id === cur);
    root.querySelectorAll("[data-cv]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cv === cur)));
    const used = new Set();
    const evs = s.events.map(evOK).filter(Boolean);
    $(".mzcard").innerHTML = `
      <div class="mzhead"><span class="mzic">${IC(s.ic)}</span><div><h3>${esc(s.name)}</h3><p class="mzera">${s.idn ? `${esc(s.idn)} · ` : ""}${esc(s.era)}</p></div></div>
      ${TL.nameBox ? TL.nameBox((window.NAME_KEYS || {})[s.id] || [s.name], "mznm") : ""}
      <p class="mzwho">${IC(cfg.whoIc || "users")}<span>${cfg.whoLab ? `<b>${esc(cfg.whoLab)}:</b> ` : ""}${s.who.map(esc).join(", ")}</span></p>
      <p class="mzidea">${gloss(s.idea, used)}</p>
      ${cfg.meters && s.m ? `<dl class="mzmeters">${cfg.meters.map(([k, lab, lo, hi]) => meter(lab, s.m[k], lo, hi)).join("")}</dl>` : ""}
      <dl class="mzqa">${QS.map(([k, lab]) => `<div><dt>${esc(lab)}</dt><dd>${gloss(s.a[k], used)}</dd></div>`).join("")}</dl>
      <p class="mzleg">${IC(cfg.legIc || "history")}<span><b>${esc(cfg.legLab || LL("Warisannya", "Its legacy"))}:</b> ${gloss(s.legacy, used)}</span></p>
      ${evs.length ? `<div class="mzev"><h4>Related Events</h4><div class="mzchips">${evs.map(it => `<button type="button" class="chip" data-mzgo="${esc(it.id)}">${IC("arrow-up-right")}${esc(it.title)}</button>`).join("")}</div></div>` : ""}
      <a class="mzsrc" href="${esc(s.src)}" target="_blank" rel="noopener">${IC("link")}${LL("Sumber", "Source")}: Wikipedia</a>`;
  };
  const drawCmp = () => {
    $(".mzqs").innerHTML = QS.map(([k, lab]) => `<button type="button" class="chip" data-mzq="${k}" aria-pressed="${k === q}">${esc(lab)}</button>`).join("");
    $(".mzcmp").innerHTML = S.map(s => `<li><button type="button" class="mzans" data-cv="${s.id}" data-mzjump aria-pressed="${s.id === cur}"><span class="mzn">${IC(s.ic)}${esc(s.name)}</span><span class="mzt">${esc(s.a[q])}</span></button></li>`).join("");
  };
  root.addEventListener("click", ev => {
    const g = ev.target.closest("[data-mzgo]"); if (g) { TL.jumpTo(g.dataset.mzgo); return; }
    const k = ev.target.closest("[data-mzq]"); if (k) { q = k.dataset.mzq; drawCmp(); return; }
    const b = ev.target.closest("[data-cv]"); if (!b) return;
    cur = b.dataset.cv; try { localStorage.setItem(cfg.key, cur); } catch {}
    draw();
    if (b.hasAttribute("data-mzjump") || narrow()) $(".mzcard").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  $(".mzcount").textContent = cfg.count(S);
  draw(); drawCmp();
};

window.mountCompare(document.getElementById("mazhab"), {
  items: window.SCHOOLS, qs: window.SCHOOL_QS, key: "tl.school", y0: 1550, ticks: [1600, 1700, 1800, 1900, 2000],
  count: S => LL(`${S.length} mazhab · ${S.reduce((n, s) => n + s.who.length, 0)} pemikir`, `${S.length} schools · ${S.reduce((n, s) => n + s.who.length, 0)} thinkers`)
});
