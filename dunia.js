// Indonesia dan negara lain: satu kartu penutup untuk tiap pelajaran inti.
// Satu kalimat Wizlet dan tiga batang angka: Indonesia dulu, lalu dua negara lain. Tidak ada istilah baru di sini.
// Teks "Indonesia¦English"; yang sama di dua bahasa cukup sekali. say = kalimat yang dibaca Wizlet, dengan ekspresi di ujungnya. rows = [negara, keterangan, angka untuk panjang batang, angka yang ditulis].
// max = panjang batang penuh (100 untuk "dari 100"); tanpa max, batang terpanjang yang penuh. src = [nama sumber, alamat]. at = nomor langkah tempat kartu disisipkan; tanpa at, kartunya paling akhir.
(function () {
  const ID = "Indonesia", TH = "Thailand", MY = "Malaysia", PH = "Filipina¦The Philippines", KR = "Korea Selatan¦South Korea",
    JP = "Jepang¦Japan", US = "Amerika¦America", TR = "Turki¦Turkey", SG = "Singapura¦Singapore";
  const WB = kode => ["Bank Dunia¦World Bank", `https://data.worldbank.org/indicator/${kode}`];
  const koin = n => `${String(n).replace(".", ",")} koin¦${n} coins`, kali = n => `${String(n).replace(".", ",")} kali lipat¦${n} times`;
  window.DUNIA = {
    // ---------------------------------------------------------------- uang
    u42l1: {
      max: 100,
      title: "Siapa yang punya rekening?¦Who has an account?",
      say: "Uang bisa berupa angka di rekening. Di Thailand hampir semua orang punya. Di Indonesia, sedikit di atas separuh.¦Money can be a number in an account. In Thailand almost everyone has one. In Indonesia, it's a little over half.¦hi",
      h: "Yang punya rekening, dari 100 orang dewasa¦Adults with an account, out of 100", year: "2024",
      rows: [[ID, "", 56, "56 orang¦56 people"], [MY, "", 89, "89 orang¦89 people"], [TH, "", 92, "92 orang¦92 people"]],
      src: [WB("FX.OWN.TOTL.ZS")]
    },
    u42l2: {
      title: "Setahun kemudian¦One year later",
      say: "Di Argentina, harga barang jadi tiga kali lipat lebih dalam setahun. Di Indonesia, naiknya cuma sedikit.¦In Argentina, prices more than tripled in one year. In Indonesia, they rose only a little.¦wow",
      h: "Barang seharga 100 koin, setahun kemudian jadi¦Something that cost 100 coins, a year later", year: "2023–2024",
      rows: [[ID, "", 102, koin(102)], [TR, "", 159, koin(159)], ["Argentina", "", 320, koin(320)]],
      src: [WB("FP.CPI.TOTL.ZG")]
    },
    u42l3: {
      max: 100,
      title: "Sepuluh tahun di celengan¦Ten years in a piggy bank",
      say: "Koin di celenganmu jumlahnya tetap. Tapi di Turki, setelah sepuluh tahun, yang bisa dibeli tinggal sedikit sekali.¦The coins in your piggy bank stay the same. But after ten years in Turkey, they can buy very little.¦oops",
      h: "100 koin dari 2015 bisa membeli barang senilai¦What 100 coins from 2015 can still buy", year: "2025",
      rows: [[ID, "", 75, koin(75)], [JP, "", 88, koin(88)], [TR, "", 8, koin(8)]],
      src: [WB("FP.CPI.TOTL")]
    },
    // ---------------------------------------------------------------- harga
    u41l1: {
      title: "Cabai, beras, dan telur¦Chilies, rice and eggs",
      say: "Di Indonesia cabai, di Jepang beras, di Amerika telur. Barangnya berkurang, harganya langsung melonjak.¦In Indonesia it was chilies, in Japan rice, in America eggs. There was less to buy, so prices shot up.¦wow",
      h: "Yang tadinya 100 koin jadi¦What used to cost 100 coins became",
      rows: [[ID, "cabai rawit, dalam sebulan¦hot chilies, in one month", 148, "148 koin¦148 coins"], [JP, "beras, dalam setahun¦rice, in one year", 200, "sekitar 200 koin¦about 200 coins"], [US, "telur, dalam setahun¦eggs, in one year", 200, "sekitar 200 koin¦about 200 coins"]],
      year: "2025", src: [["BPS, dikutip Bisnis.com¦BPS, cited by Bisnis.com", "https://ekonomi.bisnis.com/read/20250120/12/1833043/harga-cabai-tembus-rp180000-per-kg-januari-2025-naik-36-secara-bulanan"], ["Japan Times", "https://www.japantimes.co.jp/article/625661"], ["BLS, dikutip Bloomberg¦BLS, cited by Bloomberg", "https://www.bloomberg.com/news/articles/2025-04-10/eggs-hit-record-as-retailers-keep-prices-high-on-supply-fears"]]
    },
    u41l2: {
      title: "Berapa lama harga bisa dipaksa?¦How long can a price be forced?",
      say: "Di Hungaria, harga bensin dipaksa murah setahun lebih. Akhirnya pom bensin kehabisan, dan aturannya dicabut.¦Hungary forced fuel to stay cheap for over a year. In the end, gas stations ran dry and the rule was dropped.¦oops",
      h: "Lamanya aturan harga murah bertahan¦How long the low-price rule lasted",
      rows: [[ID, "minyak goreng, 2022¦cooking oil, 2022", 2, "2 bulan¦2 months"], [PH, "beras, 2023¦rice, 2023", 1, "1 bulan¦1 month"], ["Hungaria¦Hungary", "bensin, 2021–2022¦fuel, 2021–2022", 13, "13 bulan¦13 months"]],
      src: [["The Jakarta Post", "https://www.thejakartapost.com/business/2022/03/18/govt-removes-price-cap-on-cooking-oil.html"], ["PNA", "https://alpha.pna.gov.ph/articles/1211082"], ["Euronews", "https://www.euronews.com/2022/12/07/hungary-scraps-cap-on-fuel-prices-after-shortages-spark-long-queues-at-petrol-stations"]]
    },
    u41l3: {
      max: 100,
      title: "Siapa yang paling terasa?¦Who feels it most?",
      say: "Orang Indonesia memakai separuh uang belanjanya untuk makanan. Kalau harga makanan naik, langsung terasa.¦Indonesians spend about half their money on food. When food prices rise, they feel it right away.¦hmm",
      h: "Yang dipakai untuk makanan, dari 100 koin belanja¦Spent on food, out of 100 coins of spending", year: "2025",
      rows: [[ID, "", 49, koin(49)], [JP, "", 29, koin(29)], [US, "", 13, koin(13)]],
      src: [["BPS, Susenas", "https://www.bps.go.id/id/publication/2025/10/10/755ea866289ba29e5104e58d/pengeluaran-untuk-konsumsi-penduduk-indonesia-maret-2025.html"], ["Nippon.com", "https://www.nippon.com/en/news/yjj2026020601093"], ["BLS", "https://www.bls.gov/news.release/archives/cesan_10292026.htm"]]
    },
    // ---------------------------------------------------------------- bunga dan risiko
    u43l1: {
      title: "Bunga di tiap negara beda¦Interest differs by country",
      say: "Menabung di Indonesia dapat bunga lebih besar daripada di Thailand. Tapi harga barangnya juga naik lebih cepat.¦Savings earn more interest in Indonesia than in Thailand. But prices rise faster there too.¦hmm",
      h: "Bunga setahun untuk 100 koin di bank¦A year's interest on 100 coins in the bank", year: "2025",
      rows: [[ID, "", 5.4, koin(5.4)], [MY, "", 2.4, koin(2.4)], [TH, "", 1.2, koin(1.2)]],
      src: [WB("FR.INR.DPST")]
    },
    u43l2: {
      max: 100,
      title: "Tahun 2008, di banyak negara¦2008, in many countries",
      say: "Tahun 2008, uang yang ditaruh di perusahaan besar menyusut tajam di banyak negara sekaligus. Itulah risiko.¦In 2008, money put into big companies shrank sharply in many countries at once. That's risk.¦oops",
      h: "100 koin di perusahaan besar, setahun kemudian tinggal¦100 coins put into big companies, a year later", year: "2008",
      rows: [[ID, "", 49, koin(49)], [JP, "", 58, koin(58)], [US, "", 62, koin(62)]],
      src: [["detikFinance", "https://finance.detik.com/bursa-dan-valas/d-1061928/20-indeks-saham-terburuk-di-2008"], ["CBS News", "https://www.cbsnews.com/news/market-closes-on-worst-year-since-1931"]]
    },
    u43l3: {
      title: "Seberapa keras remnya?¦How hard did they brake?",
      say: "Tiga bank sentral menginjak rem yang sama. Turki paling keras, karena harga di sana naik paling cepat.¦Three central banks hit the same brake. Turkey pressed the hardest, because prices there were rising fastest.¦wow",
      h: "Bunga tertinggi untuk 100 koin¦The highest interest on 100 coins", year: "2022–2024",
      rows: [[ID, "", 6.25, koin(6.25)], [US, "", 5.5, koin(5.5)], [TR, "", 50, koin(50)]],
      src: [["Bank Indonesia", "https://www.bi.go.id/en/publikasi/ruang-media/news-release/Pages/sp_268024.aspx"], ["Federal Reserve", "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230726a.htm"], ["Euronews", "https://www.euronews.com/2024/03/21/turkey-hikes-interest-rate-to-50-in-surprise-move"]]
    },
    // ---------------------------------------------------------------- utang
    u44l1: {
      max: 100,
      title: "Utang keluarga di tiga negara¦Family debt in three countries",
      say: "Keluarga di Korea Selatan berutang jauh lebih banyak. Utang itu kaca pembesar: untung dan ruginya jadi sama-sama besar.¦Families in South Korea owe far more. Debt works like a magnifying glass: gains and losses both get bigger.¦hmm",
      h: "Utang semua keluarga, untuk tiap 100 koin hasil negara setahun¦What all families owe, per 100 coins the country makes in a year", year: "2025",
      rows: [[ID, "", 16, koin(16)], [TH, "", 87, koin(87)], [KR, "", 89, koin(89)]],
      src: [["BIS", "https://www.theglobaleconomy.com/rankings/household_debt_gdp/"]]
    },
    u44l2: {
      title: "Kalau bank tutup, diganti berapa?¦If a bank closes, how much comes back?",
      say: "Banyak negara punya penjaga tabungan. Batasnya beda, tapi tugasnya sama: supaya orang tidak panik.¦Many countries protect people's savings. The limits differ, but the job is the same: to stop a panic.¦wink",
      h: "Paling banyak diganti, per orang di satu bank¦The most each person gets back, at one bank",
      rows: [[ID, "", 110, "Rp2 miliar¦$110,000"], [US, "", 250, "Rp4,6 miliar¦$250,000"], [TH, "", 30, "Rp560 juta¦$30,000"]],
      note: "Dihitung dengan 1 dolar = Rp18.500 atau 33 baht.¦Converted into US dollars.",
      src: [["LPS", "https://lps.go.id"], ["FDIC", "https://www.fdic.gov/resources/deposit-insurance/brochures/deposits-at-a-glance"], ["Bangkok Bank", "https://www.bangkokbank.com/en/Personal/Tips-and-Insights/Save-and-Invest/Practical-advice-on-deposit-protection"]]
    },
    u44l3: {
      max: 100,
      title: "Tahun 1998 di tiga negara¦1998 in three countries",
      say: "Tahun 1998, ekonomi banyak negara di Asia ikut jatuh. Dari tiga negara ini, Indonesia jatuh paling dalam.¦In 1998, the economies of many Asian countries shrank together. Of these three, Indonesia's shrank the most.¦oops",
      h: "Yang hilang, dari 100 koin hasil negara setahun¦Lost, out of 100 coins the country made in a year", year: "1998",
      rows: [[ID, "", 13, koin(13)], [TH, "", 8, koin(8)], [KR, "", 5, koin(5)]],
      src: [WB("NY.GDP.MKTP.KD.ZG")]
    },
    // ---------------------------------------------------------------- negara
    u45l1: {
      max: 100,
      title: "Seberapa besar pajaknya?¦How big are the taxes?",
      say: "Di Denmark, hampir separuh hasil negaranya jadi pajak. Gantinya, sekolah dan pergi ke dokter di sana gratis.¦In Denmark, almost half of what the country makes goes to taxes. In return, school and doctor visits are free.¦wow",
      h: "Yang jadi pajak, dari 100 koin hasil negara¦Paid as taxes, out of 100 coins the country makes", year: "2024",
      rows: [[ID, "", 12, koin(12)], ["Negara maju¦Rich countries", "rata-rata¦average", 34, koin(34)], ["Denmark", "", 45, koin(45)]],
      src: [["OECD", "https://www.oecd.org/en/publications/revenue-statistics-2025_3a264267-en.html"]]
    },
    u45l2: {
      max: 100,
      title: "Siapa yang membayar dokter?¦Who pays the doctor?",
      say: "Di Thailand, sebagian besar biaya berobat dibayar negara. Di Filipina, hampir separuhnya dibayar sendiri.¦In Thailand, the government pays most medical costs. In the Philippines, people pay almost half themselves.¦hmm",
      h: "Yang dibayar sendiri, dari 100 koin biaya berobat¦Paid by the patients, out of 100 coins of medical costs", year: "2023",
      rows: [[ID, "", 31, koin(31)], [TH, "", 10, koin(10)], [PH, "", 44, koin(44)]],
      src: [WB("SH.XPD.OOPC.CH.ZS")]
    },
    u45l3: {
      title: "Nol yang dihapus dari uang¦Zeros cut from money",
      say: "Kalau uang dicetak terus, angkanya jadi kepanjangan. Zimbabwe sampai menghapus 25 nol dari uangnya.¦Keep printing money, and the numbers get too long. Zimbabwe ended up cutting 25 zeros from its money.¦wow",
      h: "Berapa nol yang dihapus¦How many zeros were cut",
      rows: [[ID, "1965", 3, "3 nol¦3 zeros"], [TR, "2005", 6, "6 nol¦6 zeros"], ["Zimbabwe", "2006–2009", 25, "25 nol¦25 zeros"]],
      src: [["Tempo", "https://en.tempo.co/read/2064420/why-the-rupiah-redenomination-proposal-is-being-pushed-by-bank-indonesia"], ["Wikipedia", "https://en.wikipedia.org/wiki/Redenomination"]]
    },
    // ---------------------------------------------------------------- dunia
    u46l1: {
      title: "Harga satu dolar, dulu dan sekarang¦The price of a dollar, then and now",
      say: "Dalam tiga puluh tahun, harga dolar di Indonesia jadi tujuh kali lipat. Di Thailand, naiknya cuma sedikit.¦In Indonesia, a dollar now costs seven times what it did thirty years ago. In Thailand, it rose only a little.¦hmm",
      h: "Harga satu dolar naik jadi¦The price of one dollar grew", year: "1995–2025",
      rows: [[ID, "", 7.3, kali(7.3)], [PH, "", 2.2, kali(2.2)], [TH, "", 1.3, kali(1.3)]],
      src: [WB("PA.NUS.FCRF")]
    },
    u46l2: {
      title: "Krisis yang menular¦A crisis that spread",
      say: "Tahun 1997 krisisnya mulai di Thailand, lalu menular. Yang paling terpukul justru uang Indonesia.¦In 1997 the crisis began in Thailand, then spread. The money hit hardest was Indonesia's.¦oops",
      h: "Harga satu dolar naik jadi¦The price of one dollar grew", year: "1996–1998",
      rows: [[ID, "", 4.3, kali(4.3)], [KR, "", 1.7, kali(1.7)], [TH, "", 1.6, kali(1.6)]],
      src: [WB("PA.NUS.FCRF")]
    },
    u46l3: {
      max: 100,
      title: "Jagoan tiga negara¦Three countries, three champions",
      say: "Indonesia jagonya nikel, bahan baterai. Brasil jagonya kopi. Chile jagonya tembaga, bahan kabel.¦Indonesia is the champion of nickel, used in batteries. Brazil has coffee. Chile has copper, used in wires.¦yay",
      h: "Dari 100 kilogram di seluruh dunia¦Out of 100 kilograms worldwide", year: "2024–2025",
      rows: [[ID, "nikel¦nickel", 60, "60 kg"], ["Brasil¦Brazil", "kopi¦coffee", 35, "35 kg"], ["Chile", "tembaga¦copper", 24, "24 kg"]],
      src: [["USGS", "https://pubs.usgs.gov/publication/mcs2026"], ["USDA", "https://apps.fas.usda.gov/psdonline/circulars/2026/12/coffee.pdf"]]
    },
    // ---------------------------------------------------------------- produktivitas
    u47l1: {
      title: "Hasil kerja satu orang¦What one worker makes",
      say: "Kalau satu pekerja di Indonesia membuat 10 kue, satu pekerja di Singapura membuat 77. Alat dan keahliannya beda.¦If one worker in Indonesia makes 10 cakes, one in Singapore makes 77. They have different tools and skills.¦wow",
      h: "Hasil satu pekerja setahun, kalau Indonesia 10 kue¦One worker's output in a year, if Indonesia makes 10 cakes", year: "2025",
      rows: [[ID, "", 10, "10 kue¦10 cakes"], [MY, "", 23, "23 kue¦23 cakes"], [SG, "", 77, "77 kue¦77 cakes"]],
      src: [WB("SL.GDP.PCAP.EM.KD")]
    },
    u47l2: {
      max: 100,
      title: "Berapa yang masih bertani?¦How many still farm?",
      say: "Mesin mengerjakan banyak hal di sawah. Di Korea Selatan, dari 100 pekerja tinggal 5 orang yang bertani.¦Machines do much of the work on farms. In South Korea, only 5 out of 100 workers still farm.¦hmm",
      h: "Petani, dari 100 pekerja¦Farmers, out of 100 workers", year: "2025",
      rows: [[ID, "", 27, "27 orang¦27 people"], [KR, "", 5, "5 orang¦5 people"], [US, "", 2, "2 orang¦2 people"]],
      src: [WB("SL.AGR.EMPL.ZS")]
    },
    u40l1: {
      title: "Dari 1967 sampai sekarang¦From 1967 to today",
      say: "Hasil kerja tiap orang Indonesia sekarang delapan kali lipat dibanding dulu. Korea Selatan naik lebih tinggi lagi.¦Each person in Indonesia now makes eight times what they used to. South Korea climbed even higher.¦yay",
      h: "Hasil tiap orang naik jadi¦What each person makes grew", year: "1967–2025",
      rows: [[ID, "", 8, kali(8)], [KR, "", 25, kali(25)], [PH, "", 3.2, kali(3.2)]],
      src: [WB("NY.GDP.PCAP.KD")]
    },
    u47l3: {
      at: 6,
      title: "Berapa lama sampai pulih?¦How long until they recovered?",
      say: "Sesudah krisis itu, Korea Selatan pulih dalam dua tahun. Indonesia perlu delapan tahun. Semuanya bangkit lagi.¦After that crisis, South Korea recovered in two years. Indonesia took eight. They all got back up.¦yay",
      h: "Lamanya sampai hasil tiap orang kembali seperti semula¦Time until each person made as much as before",
      rows: [[ID, "sejak 1997¦from 1997", 8, "8 tahun¦8 years"], [TH, "sejak 1996¦from 1996", 6, "6 tahun¦6 years"], [KR, "sejak 1997¦from 1997", 2, "2 tahun¦2 years"]],
      src: [WB("NY.GDP.PCAP.KD")]
    }
  };

  // ---------------------------------------------------------------- pasang ke LEARN: langkah lama menyimpan nomor lamanya di k, kartu ini memakai k "d"
  const L = window.LEARN, tr = window.L4_TR; if (!L || !tr) return;
  const by = {}; for (const u of L.units) for (const l of u.lessons) by[l.id] = l;
  for (const [id, d] of Object.entries(window.DUNIA)) {
    const l = by[id]; if (!l) continue;
    l.steps.forEach((s, i) => { if (s.k == null) s.k = i; });
    const { at, say, ...isi } = d;
    l.steps.splice(at ?? l.steps.length, 0, { t: "card", k: "d", anim: "none", text: [], say, title: tr(d.title), dunia: tr(isi) });
  }
})();
