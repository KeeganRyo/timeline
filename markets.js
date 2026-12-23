// Peta jenis investasi: apa bedanya saham, obligasi, money market, reksa dana, hedge fund, private equity,
// venture capital, angel investor, dan trust fund. m = skor 1..5 untuk risiko, mudah dicairkan, dan keterbukaan.
window.MARKET_QS = [
  ["beli", "Apa yang kamu miliki?"],
  ["siapa", "Siapa yang bisa ikut?"],
  ["cair", "Kapan bisa dicairkan?"],
  ["untung", "Untungnya dari mana?"]
];
window.MARKETS = [
  { id: "obligasi", name: "Bonds", idn: "Obligasi", ic: "receipt", era: "Sejak abad ke-12 (Venesia)", from: 1172,
    who: ["SBN ritel seperti ORI dan SBR", "obligasi perusahaan", "surat utang negara Amerika"],
    idea: "Kamu meminjamkan uang ke negara atau perusahaan. Gantinya, kamu menerima bunga rutin (kupon), dan uang pokoknya dikembalikan saat jatuh tempo. Kalau penerbitnya bangkrut, uangnya bisa tidak kembali.",
    m: { risk: 2, liq: 3, open: 4 },
    a: { beli: "Surat utang: hak menerima bunga dan uang pokok.", siapa: "Siapa saja. SBN ritel bisa dibeli dengan modal kecil lewat bank atau aplikasi.", cair: "Saat jatuh tempo, atau dijual lebih dulu di pasar dengan harga yang bisa naik atau turun. Sebagian SBN ritel tidak bisa diperjualbelikan.", untung: "Kupon rutin, ditambah selisih harga kalau dijual lebih mahal." },
    legacy: "Negara rutin menerbitkan SBN ritel seperti ORI, SBR, dan sukuk ritel. Krisis 1998 juga melahirkan obligasi rekap untuk menyelamatkan bank.",
    events: ["Venesia menerbitkan prestiti, cikal bakal obligasi negara", "Bank of England didirikan", "Inggris menerbitkan consol, obligasi tanpa jatuh tempo", "Drexel Burnham Lambert bangkrut, akhir era junk bond", "Obligasi rekap perbankan diterbitkan"],
    src: "https://en.wikipedia.org/wiki/Bond_(finance)" },
  { id: "trust", name: "Trust Fund", ic: "lock", era: "Akar abad pertengahan, diatur sejak 1536", from: 1536,
    who: ["trust keluarga untuk ahli waris", "trust amal", "wali amanat obligasi"],
    idea: "Bukan jenis investasi, melainkan wadah hukum. Pemilik harta (settlor) menitipkannya ke pengelola (trustee) untuk dikelola demi orang lain (beneficiary). Isinya bisa saham, obligasi, properti, apa saja.",
    m: { risk: 2, liq: 1, open: 1 },
    a: { beli: "Kamu tidak memegang hartanya langsung, tapi berhak atas hasilnya sesuai aturan trust.", siapa: "Biasanya keluarga kaya yang ingin hartanya diwariskan dengan tertib dan terlindung.", cair: "Sesuai aturan pendirinya: misalnya uang bulanan, atau baru boleh diambil saat ahli waris berumur 25 tahun.", untung: "Hasil investasi harta di dalamnya, dibagikan oleh trustee." },
    legacy: "Hukum Indonesia tidak mengenal trust seperti di Inggris dan Amerika. Keluarga kaya biasanya memakai perusahaan induk (holding), wasiat, atau mendirikan trust di negara lain.",
    events: ["Statute of Uses: Henry VIII menertibkan cikal bakal trust", "Standard Oil Trust dibentuk", "Standard Oil dipecah"],
    src: "https://en.wikipedia.org/wiki/Trust_law" },
  { id: "saham", name: "Stock Market", idn: "Saham", ic: "trending-up", era: "Sejak 1602 (saham VOC di Amsterdam)", from: 1602,
    who: ["Bursa Efek Indonesia", "Bursa New York (NYSE)", "Nasdaq"],
    idea: "Kamu membeli sepotong kecil kepemilikan perusahaan yang tercatat di bursa. Kalau perusahaannya tumbuh, harga saham naik dan kamu bisa dapat dividen. Kalau merugi, harganya bisa jatuh dalam.",
    m: { risk: 4, liq: 5, open: 5 },
    a: { beli: "Sebagian kecil kepemilikan perusahaan.", siapa: "Siapa saja yang punya rekening efek. Di Bursa Efek Indonesia, pembelian minimal 1 lot atau 100 lembar.", cair: "Bisa dijual di hari bursa mana pun; uangnya masuk dua hari bursa kemudian.", untung: "Kenaikan harga saham dan dividen." },
    legacy: "Bursa pertama di Hindia dibuka di Batavia tahun 1912. Sekarang Bursa Efek Indonesia, dengan IHSG sebagai indeks utamanya.",
    events: ["VOC didirikan", "Kesepakatan Buttonwood, cikal bakal Bursa New York", "Indeks Dow Jones pertama diterbitkan", "Bursa efek pertama dibuka di Batavia", "Crash Wall Street dan awal Great Depression", "Black Monday", "BEJ dan BES bergabung menjadi BEI"],
    src: "https://en.wikipedia.org/wiki/Stock_market" },
  { id: "reksadana", name: "Mutual Funds", idn: "Reksa dana", ic: "layers", era: "Sejak sekitar 1774 (Amsterdam)", from: 1774,
    who: ["reksa dana pasar uang", "reksa dana saham", "index fund"],
    idea: "Patungan. Uang banyak orang dikumpulkan lalu dikelola manajer investasi ke saham, obligasi, atau money market. Investor kecil jadi bisa menyebar risiko tanpa harus memilih sendiri.",
    m: { risk: 3, liq: 4, open: 5 },
    a: { beli: "Unit penyertaan dari sekumpulan investasi.", siapa: "Siapa saja, mulai puluhan ribu rupiah lewat aplikasi.", cair: "Bisa dijual kembali kapan saja; uangnya biasanya masuk dalam beberapa hari kerja.", untung: "Kenaikan nilai unit dari isi portofolionya, dikurangi management fee." },
    legacy: "Diawasi OJK dan jadi pintu masuk paling umum bagi investor pemula. Risikonya tergantung isinya: money market paling rendah, saham paling tinggi.",
    events: ["Van Ketwich membuat dana investasi pertama", "Bogle meluncurkan index fund pertama", "Reserve Fund, reksa dana pasar uang pertama"],
    src: "https://en.wikipedia.org/wiki/Mutual_fund" },
  { id: "pasaruang", name: "Money Market", ic: "wallet", era: "Bentuk modernnya sejak abad ke-19", from: 1869,
    who: ["deposito", "SPN dan Treasury bill", "commercial paper", "reksa dana pasar uang"],
    idea: "Tempat pinjam-meminjam jangka pendek, kurang dari setahun. Bank, perusahaan, dan negara memakainya untuk menyimpan atau meminjam uang yang akan dipakai dalam waktu dekat.",
    m: { risk: 1, liq: 5, open: 5 },
    a: { beli: "Surat utang atau simpanan yang jangka waktunya pendek.", siapa: "Bank dan lembaga besar secara langsung; orang biasa lewat deposito atau reksa dana pasar uang.", cair: "Cepat: dari harian sampai beberapa bulan.", untung: "Bunga, biasanya sedikit di atas tabungan." },
    legacy: "Deposito dan reksa dana pasar uang jadi tempat parkir dana darurat. Bank Indonesia mengarahkan bunga money market lewat suku bunga acuannya.",
    events: ["Goldman Sachs didirikan", "Amerika mulai melelang Treasury bills", "Reserve Fund, reksa dana pasar uang pertama", "Reserve Primary Fund jatuh di bawah 1 dolar"],
    src: "https://en.wikipedia.org/wiki/Money_market" },
  { id: "ventura", name: "Venture Capital", ic: "rocket", era: "Sejak 1946", from: 1946,
    who: ["Sequoia", "East Ventures", "Kleiner Perkins"],
    idea: "Dana yang menanam uang di startup muda yang berisiko tinggi, dengan imbalan saham. Kebanyakan startupnya gagal, tapi satu yang sukses besar bisa menutup semua kerugian.",
    m: { risk: 5, liq: 1, open: 1 },
    a: { beli: "Saham startup yang belum melantai di bursa.", siapa: "Dana pensiun, dana abadi, dan orang kaya sebagai pemilik uang; startup sebagai penerima dana.", cair: "Terkunci bertahun-tahun, sampai startupnya IPO atau dibeli perusahaan lain.", untung: "Satu atau dua startup yang tumbuh puluhan sampai ratusan kali lipat." },
    legacy: "Ledakan startup Indonesia, dari Tokopedia sampai Gojek, dibiayai venture capital lokal dan asing sebelum akhirnya melantai di bursa.",
    events: ["ARD, firma venture capital pertama, berdiri", "Tokopedia didirikan", "Gojek didirikan", "IPO GoTo"],
    src: "https://en.wikipedia.org/wiki/Venture_capital" },
  { id: "hedge", name: "Hedge Fund", ic: "shield-check", era: "Sejak 1949", from: 1949,
    who: ["Quantum Fund (Soros)", "Bridgewater (Dalio)", "Renaissance (Simons)"],
    idea: "Dana untuk orang kaya dan lembaga yang boleh memakai hampir semua cara: short selling, utang, dan derivatif, di pasar mana pun. Tujuannya untung saat pasar naik maupun turun.",
    m: { risk: 4, liq: 2, open: 1 },
    a: { beli: "Bagian dari dana yang strateginya bebas.", siapa: "Investor terakreditasi: orang kaya dan lembaga.", cair: "Terbatas: biasanya hanya bisa ditarik pada waktu tertentu dan dengan pemberitahuan lebih dulu.", untung: "Taruhan naik dan turun di pasar apa pun, sering diperbesar dengan utang. Pengelola biasanya memungut skema 2 and 20." },
    legacy: "Belum umum untuk investor ritel di Indonesia. Namanya paling dikenal lewat Soros dan krisis 1997 sampai 1998.",
    events: ["Alfred Winslow Jones membuat hedge fund pertama", "Soros dan Rogers mendirikan Quantum Fund", "Black Wednesday: Soros mengalahkan Bank of England", "LTCM runtuh dan diselamatkan 14 bank", "Buffett memenangi taruhan melawan hedge fund", "Archegos runtuh"],
    src: "https://en.wikipedia.org/wiki/Hedge_fund" },
  { id: "pe", name: "Private Equity", ic: "briefcase", era: "Sejak 1955 (LBO pertama)", from: 1955,
    who: ["KKR", "Blackstone", "Carlyle"],
    idea: "Dana yang membeli perusahaan, sering dengan banyak utang, memperbaikinya selama beberapa tahun, lalu menjualnya lagi.",
    m: { risk: 4, liq: 1, open: 1 },
    a: { beli: "Sebagian atau seluruh perusahaan yang tidak tercatat di bursa.", siapa: "Dana pensiun, asuransi, sovereign wealth fund, dan orang kaya sebagai LP.", cair: "Terkunci sekitar 10 tahun, sampai perusahaan yang dibeli dijual lagi.", untung: "Laba perusahaan, pelunasan utang, dan menjualnya lebih mahal saat exit." },
    legacy: "Firma private equity dunia dan regional ikut membeli saham perusahaan Indonesia, biasanya yang belum melantai di bursa. Coba simulasinya di Explore › Buyout.",
    events: ["McLean Industries melakukan leveraged buyout pertama", "KKR didirikan", "Blackstone didirikan", "KKR mengambil alih RJR Nabisco", "Blackstone melantai di bursa"],
    src: "https://en.wikipedia.org/wiki/Private_equity" },
  { id: "angel", name: "Angel Investor", ic: "sparkles", era: "Istilahnya dipakai sejak 1978", from: 1978,
    who: ["Andy Bechtolsheim di Google", "Peter Thiel di Facebook"],
    idea: "Orang kaya yang menanam uang pribadinya di usaha yang baru mulai, sering hanya berbekal ide dan kepercayaan pada pendirinya. Biasanya masuk sebelum venture capital.",
    m: { risk: 5, liq: 1, open: 2 },
    a: { beli: "Saham paling awal sebuah startup, biasanya dengan harga sangat murah.", siapa: "Orang kaya, sering mantan pendiri startup yang sukses.", cair: "Bisa lebih dari 10 tahun, itu pun kalau startupnya bertahan.", untung: "Kalau startupnya jadi raksasa, investasi kecil bisa bernilai ribuan kali lipat. Kalau gagal, uangnya hilang." },
    legacy: "Banyak pendiri startup yang sudah sukses kini ikut jadi angel bagi startup Indonesia generasi berikutnya.",
    events: ["Istilah angel investor dipakai untuk pemodal startup", "Bechtolsheim memberi cek 100 ribu dolar untuk Google", "Peter Thiel menjadi investor luar pertama Facebook"],
    src: "https://en.wikipedia.org/wiki/Angel_investor" },
  { id: "emas", name: "Gold", idn: "Emas", ic: "coins", era: "Dipakai sebagai uang sejak ribuan tahun lalu", from: -600,
    who: ["emas batangan", "tabungan emas", "ETF emas"],
    idea: "Logam yang dipercaya menyimpan nilai selama ribuan tahun. Emas tidak menghasilkan bunga atau dividen; untungnya hanya dari kenaikan harga, yang biasanya melonjak saat krisis dan inflasi tinggi.",
    m: { risk: 3, liq: 4, open: 5 },
    a: { beli: "Logam fisik, atau catatan kepemilikan emas di lembaga penyimpan.", siapa: "Siapa saja, mulai dari pecahan setengah gram atau tabungan emas.", cair: "Bisa dijual kapan saja, tapi ada selisih harga beli dan jual.", untung: "Kenaikan harga, terutama saat krisis, inflasi, dan rupiah melemah." },
    legacy: "Emas batangan, tabungan emas di Pegadaian, dan sejak 2025 layanan bank emas. Emas sering jadi pilihan menjaga nilai saat rupiah melemah.",
    events: ["Koin pertama dicetak di Lydia", "Fixing harga emas London dimulai", "Roosevelt melarang warga menyimpan emas", "Nixon menghentikan konversi dolar ke emas", "Bank emas Pegadaian dan BSI diresmikan", "Harga emas menembus 4.000 dolar"],
    src: "https://en.wikipedia.org/wiki/Gold_as_an_investment" },
  { id: "asuransi", name: "Insurance & Unit-Linked", idn: "Asuransi dan unit link", ic: "umbrella", era: "Sejak abad ke-17 (Lloyd's, London)", from: 1688,
    who: ["asuransi jiwa", "asuransi kesehatan", "unit link"],
    idea: "Asuransi adalah perlindungan: kamu membayar premi supaya kalau musibah datang, ada ganti rugi besar. Unit link menggabungkan asuransi dan investasi dalam satu produk, dengan biaya yang biasanya tinggi di tahun-tahun awal.",
    m: { risk: 3, liq: 2, open: 5 },
    a: { beli: "Janji perlindungan dari perusahaan asuransi; pada unit link, ditambah unit investasi.", siapa: "Siapa saja yang membayar premi.", cair: "Asuransi murni tidak untuk dicairkan. Unit link bisa ditarik, tapi menariknya di awal sering kena biaya besar.", untung: "Asuransi murni bukan untuk untung, melainkan mencegah rugi besar. Unit link: hasil investasi dikurangi biaya asuransi dan pengelolaan." },
    legacy: "Banyak keluhan nasabah unit link membuat OJK memperketat aturannya. Kasus Jiwasraya dan Asabri menunjukkan dana asuransi bisa salah kelola. Banyak perencana keuangan menyarankan asuransi dan investasi dipisah.",
    events: ["Lloyd's: asuransi kapal lahir di kedai kopi", "Jiwasraya gagal bayar polis", "Kasus korupsi Asabri"],
    src: "https://en.wikipedia.org/wiki/Unit-linked_insurance_plan" },
  { id: "derivatif", name: "Derivatives", idn: "Derivatif", ic: "sliders-horizontal", era: "Sejak sekitar 1710 (beras Dojima, Osaka)", from: 1710,
    who: ["futures", "options", "kontrak forex dengan margin"],
    idea: "Kontrak yang nilainya bergantung pada harga barang lain: beras, minyak, saham, atau mata uang. Bisa dipakai untuk melindungi diri dari perubahan harga, atau untuk bertaruh dengan modal kecil tapi taruhan besar.",
    m: { risk: 5, liq: 4, open: 3 },
    a: { beli: "Kontrak: hak atau kewajiban membeli atau menjual sesuatu di harga tertentu pada waktu tertentu.", siapa: "Perusahaan yang ingin melindungi harga, pedagang profesional, dan investor yang paham risikonya.", cair: "Bisa ditutup kapan saja selama pasar buka, tapi kontrak punya tanggal kedaluwarsa.", untung: "Selisih harga. Karena memakai margin, untung dan rugi bisa berlipat jauh melebihi modal." },
    legacy: "Futures komoditas diawasi Bappebti. Banyak penipuan trading forex dan robot trading memakai istilah derivatif untuk menjanjikan untung cepat.",
    events: ["Pasar beras Dojima memperdagangkan beras masa depan", "Chicago Board of Trade didirikan", "CBOE membuka perdagangan stock options", "Barings, bank tertua Inggris, runtuh karena satu pedagang", "Archegos runtuh"],
    src: "https://en.wikipedia.org/wiki/Derivative_(finance)" },
  { id: "pensiun", name: "Pension Funds", idn: "Dana pensiun", ic: "hourglass", era: "Pensiun negara sejak 1889 (Jerman)", from: 1889,
    who: ["BPJS Ketenagakerjaan", "Taspen", "DPLK", "401(k)"],
    idea: "Tabungan wajib atau sukarela untuk masa tua. Iuran dipotong dari gaji selama bekerja, dikelola dan diinvestasikan, lalu dibayarkan setelah pensiun.",
    m: { risk: 2, liq: 1, open: 5 },
    a: { beli: "Hak atas tabungan dan hasil investasinya, atau janji uang bulanan di masa tua.", siapa: "Pekerja lewat kantornya, atau perorangan lewat dana pensiun sukarela.", cair: "Umumnya saat pensiun, berhenti bekerja, atau keadaan tertentu sesuai aturan.", untung: "Hasil investasi iuran selama puluhan tahun, ditambah iuran dari pemberi kerja." },
    legacy: "BPJS Ketenagakerjaan mengelola Jaminan Hari Tua dan Jaminan Pensiun untuk pekerja; Taspen untuk pegawai negeri, Asabri untuk TNI dan Polri.",
    events: ["Bismarck memperkenalkan pensiun negara", "401(k) lahir, pensiun yang ditabung sendiri", "BPJS Ketenagakerjaan beroperasi penuh", "Kasus korupsi Asabri"],
    src: "https://en.wikipedia.org/wiki/Pension" },
  { id: "properti", name: "Real Estate & REITs", idn: "Properti dan REIT", ic: "house", era: "REIT sejak 1960", from: 1960,
    who: ["rumah dan tanah", "apartemen sewa", "REIT dan DIRE"],
    idea: "Membeli rumah, tanah, atau gedung untuk disewakan atau dijual lebih mahal. REIT memecah kepemilikan banyak gedung menjadi saham, sehingga orang biasa bisa ikut dengan modal kecil.",
    m: { risk: 3, liq: 2, open: 3 },
    a: { beli: "Tanah atau bangunan; pada REIT, saham perusahaan pemilik banyak properti.", siapa: "Properti fisik butuh modal besar atau KPR. REIT bisa dibeli siapa saja di bursa.", cair: "Properti fisik bisa berbulan-bulan untuk terjual. REIT bisa dijual di bursa kapan saja.", untung: "Uang sewa dan kenaikan harga. Pada REIT, sewa dibagikan rutin sebagai dividen." },
    legacy: "Kebanyakan orang berinvestasi properti dengan membeli rumah atau tanah lewat KPR. DIRE, versi REIT di Indonesia, ada di bursa tapi kurang populer karena beban pajaknya.",
    events: ["Amerika melahirkan REIT, saham properti untuk semua", "Bubble ekonomi Jepang pecah", "Lehman Brothers bangkrut", "Evergrande gagal bayar"],
    src: "https://en.wikipedia.org/wiki/Real_estate_investment_trust" },
  { id: "syariah", name: "Islamic Finance", idn: "Investasi syariah", ic: "badge-check", era: "Bank syariah modern sejak 1963", from: 1963,
    who: ["sukuk", "saham syariah", "reksa dana syariah", "bank syariah"],
    idea: "Investasi yang mengikuti prinsip Islam: tanpa bunga (riba), berbagi untung dan rugi, terikat pada aset atau usaha nyata, dan hanya untuk usaha yang halal. Sukuk adalah versi syariah dari obligasi.",
    m: { risk: 3, liq: 4, open: 5 },
    a: { beli: "Tergantung jenisnya: bagian aset atau proyek (sukuk), saham perusahaan yang lolos saringan syariah, atau unit reksa dana syariah.", siapa: "Siapa saja, Muslim maupun bukan.", cair: "Sama seperti versi biasanya: saham dan reksa dana kapan saja; sukuk saat jatuh tempo atau dijual di pasar.", untung: "Bagi hasil, sewa (ijarah), margin jual beli, atau kenaikan harga, bukan bunga." },
    legacy: "Ada sukuk negara ritel (SR dan ST), saham yang masuk Daftar Efek Syariah, reksa dana syariah, dan bank syariah seperti Bank Muamalat dan BSI.",
    events: ["Mit Ghamr, bank syariah modern pertama", "Bank Muamalat, bank syariah pertama Indonesia, berdiri", "Bank Syariah Indonesia lahir dari merger", "Dinar emas Abdul Malik"],
    src: "https://en.wikipedia.org/wiki/Islamic_banking_and_finance" },
  { id: "p2p", name: "P2P Lending & Crowdfunding", ic: "handshake", era: "Sejak 2005 (Zopa, Inggris)", from: 2005,
    who: ["P2P lending berizin OJK", "crowdfunding saham (securities crowdfunding)", "Kickstarter"],
    idea: "Lewat aplikasi, orang biasa meminjamkan uang langsung ke orang atau usaha lain (P2P lending), atau ikut patungan modal usaha kecil (crowdfunding). Bunganya tinggi karena risikonya juga tinggi, dan tidak dijamin LPS.",
    m: { risk: 4, liq: 1, open: 5 },
    a: { beli: "Piutang ke peminjam (P2P), atau saham dan surat utang usaha kecil (crowdfunding).", siapa: "Siapa saja, dengan modal kecil.", cair: "Saat pinjaman lunas atau usahanya membagi hasil. Biasanya tidak bisa ditarik di tengah jalan.", untung: "Bunga dari peminjam atau bagi hasil usaha, dikurangi kerugian dari yang gagal bayar." },
    legacy: "Diatur OJK sejak 2016. Cek dulu apakah platformnya berizin: pinjol ilegal marak, dan beberapa platform berizin pun pernah gagal mengembalikan dana pemberi pinjaman.",
    events: ["Zopa, pinjaman P2P pertama", "Kickstarter diluncurkan", "JOBS Act membuka crowdfunding saham", "OJK mulai mengatur pinjaman P2P"],
    src: "https://en.wikipedia.org/wiki/Peer-to-peer_lending" },
  { id: "kripto", name: "Crypto", idn: "Kripto", ic: "zap", era: "Sejak 2009 (Bitcoin)", from: 2009,
    who: ["Bitcoin", "Ethereum", "stablecoin"],
    idea: "Aset digital yang dicatat di jaringan komputer tanpa bank sentral. Tidak menghasilkan bunga atau laba usaha; harganya ditentukan seberapa banyak orang mau membeli, sehingga naik-turunnya sangat tajam.",
    m: { risk: 5, liq: 4, open: 5 },
    a: { beli: "Token digital yang tercatat atas namamu di jaringan blockchain atau di bursa kripto.", siapa: "Siapa saja lewat bursa kripto berizin.", cair: "Bisa dijual 24 jam, kecuali bursanya bermasalah seperti FTX.", untung: "Kenaikan harga. Sebagian token menawarkan yield, yang sering kali justru sumber risiko besar." },
    legacy: "Boleh diperdagangkan sebagai aset, bukan alat pembayaran. Pengawasannya pindah dari Bappebti ke OJK mulai 2025.",
    events: ["Bitcoin lahir", "Bitcoin dipakai membeli pizza", "El Salvador menjadikan bitcoin alat bayar sah", "Terra-LUNA runtuh", "FTX bangkrut", "ETF Bitcoin disetujui di Amerika"],
    src: "https://en.wikipedia.org/wiki/Cryptocurrency" }
];

if (window.TL_SWAP) { window.TL_SWAP(window.MARKETS); window.TL_SWAP(window.MARKET_QS); }
window.mountCompare && window.mountCompare(document.getElementById("investasi"), {
  items: window.MARKETS.slice().sort((a, b) => a.from - b.from), qs: window.MARKET_QS, key: "tl.market", y0: 1150, ticks: [1200, 1400, 1600, 1800, 2000],
  whoIc: "building-2", whoLab: LL("Contoh", "Examples"), legIc: "map-pin", legLab: LL("Di Indonesia", "In Indonesia"),
  meters: [["risk", LL("Risiko", "Risk"), LL("Rendah", "Low"), LL("Tinggi", "High")], ["liq", LL("Mudah dicairkan", "Easy to cash out"), LL("Terkunci lama", "Locked for long"), LL("Kapan saja", "Any time")], ["open", LL("Terbuka untuk umum", "Open to the public"), LL("Khusus orang kaya", "Wealthy only"), LL("Siapa saja", "Anyone")]],
  count: S => `${S.length} ${LL("jenis investasi", "types of investment")}`
});

// ---- kuis profil risiko: 7 pertanyaan, skor 0–19, hasilnya menunjuk ke jenis di Peta investasi
(() => {
  const box = document.getElementById("rq"), TL = window.TL;
  if (!box || !TL || !window.MARKETS) return;
  const body = box.querySelector(".rqbody"), { esc, IC } = TL;
  const M = Object.fromEntries(window.MARKETS.map(m => [m.id, m]));
  const QS = [
    { k: "umur", q: LL("Berapa umurmu?", "How old are you?"), o: [[LL("Di bawah 25", "Under 25"), 3], [LL("25 sampai 40", "25 to 40"), 2], [LL("41 sampai 55", "41 to 55"), 1], [LL("Di atas 55", "Over 55"), 0]] },
    { k: "kapan", q: LL("Kapan uang ini mau dipakai?", "When will you need this money?"), o: [[LL("Kurang dari 1 tahun lagi", "In less than 1 year"), 0], [LL("1 sampai 3 tahun lagi", "In 1 to 3 years"), 1], [LL("3 sampai 5 tahun lagi", "In 3 to 5 years"), 2], [LL("Lebih dari 5 tahun lagi", "In more than 5 years"), 3]] },
    { k: "darurat", q: LL("Sudah punya dana darurat 3 sampai 6 bulan biaya hidup?", "Do you have an emergency fund of 3 to 6 months of living costs?"), o: [[LL("Belum", "Not yet"), 0], [LL("Sebagian", "Partly"), 1], [LL("Sudah", "Yes"), 2]] },
    { k: "turun", q: LL("Investasimu turun 20% dalam sebulan. Kamu…", "Your investment drops 20% in a month. You…"), o: [[LL("Jual semua, takut turun lagi", "Sell it all before it drops more"), 0], [LL("Jual sebagian", "Sell some"), 1], [LL("Diamkan saja", "Leave it alone"), 2], [LL("Beli lagi, mumpung murah", "Buy more while it's cheap"), 3]] },
    { k: "pengalaman", q: LL("Pernah berinvestasi sebelumnya?", "Have you invested before?"), o: [[LL("Belum pernah, baru tabungan", "Never, only a savings account"), 0], [LL("Deposito atau emas", "Time deposits or gold"), 1], [LL("Reksa dana", "Mutual funds"), 2], [LL("Saham atau kripto", "Shares or crypto"), 3]] },
    { k: "tujuan", q: LL("Yang paling kamu cari…", "What matters most to you…"), o: [[LL("Nilainya tidak berkurang", "It doesn't lose value"), 0], [LL("Tumbuh pelan tapi aman", "Slow but safe growth"), 1], [LL("Tumbuh setinggi mungkin, siap naik-turun", "The most growth, and I can take the swings"), 3]] },
    { k: "gaji", q: LL("Penghasilanmu tiap bulan…", "Your monthly income is…"), o: [[LL("Tidak tentu", "Irregular"), 0], [LL("Cukup tetap", "Fairly steady"), 1], [LL("Tetap, dan ada sisa untuk ditabung", "Steady, with some left to save"), 2]] }
  ];
  const PROF = {
    kons: { name: "Conservative", ic: "shield-check", desc: LL("Yang penting uangnya aman dan bisa dipakai saat dibutuhkan. Hasilnya kecil, tetapi tidurmu nyenyak.", "What matters is that the money is safe and there when you need it. Returns are small, but you sleep well."),
      mix: [["pasaruang", 60, LL("Reksa dana pasar uang atau deposito", "Money market fund or time deposit")], ["obligasi", 30, LL("Obligasi negara ritel (SBN)", "Retail government bonds (SBN)")], ["emas", 10, LL("Emas", "Gold")]],
      avoid: ["kripto", "derivatif", "p2p"] },
    mod: { name: "Moderate", ic: "scale", desc: LL("Kamu mau uangnya tumbuh lebih cepat dari inflasi dan siap melihatnya turun sesekali, asal tidak terlalu dalam.", "You want your money to grow faster than inflation, and you can watch it dip now and then, as long as it's not too deep."),
      mix: [["obligasi", 40, LL("Obligasi atau reksa dana fixed income", "Bonds or a fixed income fund")], ["saham", 30, LL("Saham lewat index fund", "Shares through an index fund")], ["pasaruang", 20, "Money market"], ["emas", 10, LL("Emas", "Gold")]],
      avoid: ["derivatif", "kripto"] },
    agr: { name: "Aggressive", ic: "rocket", desc: LL("Waktumu panjang dan kamu tahan melihat nilai turun dalam. Saham jadi mesin utamanya.", "You have plenty of time and can sit through deep drops. Shares are the main engine."),
      mix: [["saham", 65, LL("Saham atau index fund", "Shares or an index fund")], ["obligasi", 20, LL("Obligasi", "Bonds")], ["pasaruang", 15, LL("Money market sebagai cadangan", "Money market as a reserve")]],
      avoid: ["derivatif"] }
  };
  let ans = {};
  try { ans = JSON.parse(localStorage.getItem("tl.risk")) || {}; } catch {}
  const save = () => { try { localStorage.setItem("tl.risk", JSON.stringify(ans)); } catch {} };
  const done = () => QS.every(q => ans[q.k] != null);
  const result = () => {
    const sc = QS.reduce((s, q) => s + q.o[ans[q.k]][1], 0);
    const short = QS[1].o[ans.kapan][1] === 0;
    const key = short || sc <= 7 ? "kons" : sc <= 13 ? "mod" : "agr";
    return { sc, key, P: PROF[key], short, noFund: ans.darurat === 0 };
  };
  const link = id => M[id] ? `<button type="button" class="rqlink" data-cv="${id}" data-mzjump>${IC(M[id].ic)}${esc(M[id].name)}</button>` : "";
  const draw = () => {
    if (!done()) {
      const n = QS.filter(q => ans[q.k] != null).length;
      body.innerHTML = `<div class="rqprog" aria-hidden="true"><i style="width:${n / QS.length * 100}%"></i></div>
        <ol class="rqlist">${QS.map((q, i) => `<li><fieldset><legend><span>${i + 1}</span>${esc(q.q)}</legend><div class="rqopts">${q.o.map(([t], j) => `<button type="button" class="chip" data-rq="${q.k}" data-v="${j}" aria-pressed="${ans[q.k] === j}">${esc(t)}</button>`).join("")}</div></fieldset></li>`).join("")}</ol>
        <p class="rqhint">${LL(`${n} dari ${QS.length} terjawab.`, `${n} of ${QS.length} answered.`)}</p>`;
      return;
    }
    const R = result();
    body.innerHTML = `<div class="rqres">
      <div class="rqtop"><span class="sic">${IC(R.P.ic)}</span><div><p class="rqk">${LL("Profil risikomu", "Your risk profile")}</p><h4>${esc(R.P.name)}</h4><p class="rqsc">${LL(`Skor ${R.sc} dari 19`, `Score ${R.sc} out of 19`)}</p></div></div>
      <p>${esc(R.P.desc)}</p>
      ${R.short ? `<p class="rqwarn">${IC("triangle-alert")}<span>${LL("Uangnya mau dipakai kurang dari setahun lagi, jadi apa pun jawabanmu yang lain, simpan di tempat yang tidak bisa turun nilainya.", "You need this money within a year, so whatever your other answers are, keep it somewhere that can't lose value.")}</span></p>` : ""}
      ${R.noFund ? `<p class="rqwarn">${IC("umbrella")}<span>${LL(`<b>Dana darurat dulu.</b> Sebelum berinvestasi, kumpulkan biaya hidup 3 sampai 6 bulan di tabungan atau money market. Pelajarannya ada di <a href="#belajar">Belajar › Keuangan pribadi › Dana darurat</a>.`, `<b>Emergency fund first.</b> Before you invest, set aside 3 to 6 months of living costs in savings or a money market fund. There's a lesson on it in <a href="#belajar">Learn</a>.`)}</span></p>` : ""}
      <h5>${LL("Contoh pembagian", "Sample split")}</h5>
      <ul class="rqmix">${R.P.mix.map(([id, p, lab]) => `<li><span class="rqlab">${esc(lab)}</span><span class="rqbar"><i style="width:${p}%"></i></span><b>${p}%</b>${link(id)}</li>`).join("")}</ul>
      <h5>${LL("Sebaiknya hindari dulu", "Best avoided for now")}</h5>
      <p class="rqav">${R.P.avoid.map(link).join("")}</p>
      ${R.key === "agr" ? `<p class="rqnote">${LL("Kripto boleh, asal hanya uang yang benar-benar siap hilang semuanya, dan porsinya kecil.", "Crypto is okay, but only a small share, and only money you could lose completely.")}</p>` : ""}
      <h5>${LL("Pelajari dulu", "Learn first")}</h5>
      <p class="rqlearn"><a class="pill sm" href="#belajar">${IC("graduation-cap")}${LL("Saham, obligasi, dan money market", "Shares, bonds and money market")}</a><a class="pill sm" href="#nabung">${IC("piggy-bank")}${LL("Simulasi nabung rutin", "Monthly savings simulator")}</a></p>
      <p class="rqdis">${IC("info")}<span>${LL("Ini latihan, bukan saran keuangan pribadi. Pembagiannya contoh umum untuk belajar. Sebelum membeli produk apa pun, cek izinnya di OJK.", "This is an exercise, not personal financial advice. The split is a general example for learning. Before you buy any product, check that it is licensed. In Indonesia, that means OJK, the financial regulator.")}</span></p>
      <button type="button" class="pill sm" data-rqreset>${IC("rotate-ccw")}${LL("Ulangi kuis", "Retake the quiz")}</button>
    </div>`;
  };
  body.addEventListener("click", ev => {
    const b = ev.target.closest("[data-rq]");
    if (b) {
      const was = done();
      ans[b.dataset.rq] = +b.dataset.v; save(); draw();
      if (done() && !was && window.SFX) window.SFX.play("done");
      if (done()) box.querySelector(".rqres")?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      else { const nx = QS.find(q => ans[q.k] == null); nx && body.querySelector(`[data-rq="${nx.k}"]`)?.focus({ preventScroll: true }); }
      return;
    }
    if (ev.target.closest("[data-rqreset]")) { ans = {}; save(); draw(); body.querySelector("[data-rq]")?.focus(); }
  });
  draw();
})();
