// Today's Read: satu berita ekonomi nyata per hari, dibedah pakai tujuh ide dan satu pertanyaan tetap
// ("siapa yang kena, dan apa yang terjadi sesudahnya?"), lalu disambungkan ke kejadian sejarah di Timeline.
// Berita bertanda by: "ai" disiapkan pipeline (scripts/daily/draft.mjs, Senin/Rabu/Jumat) lalu dicek manusia lewat
// pull request sebelum tayang; sisanya ditulis manual. Satu draf dipakai semua pengguna, jadi biayanya tidak bertambah per orang.
// card = dua kalimat pendek untuk gambar "Jelasin ke temen" (share.js). Setelah mengubah judul, lead, atau foto, jalankan
// node scripts/daily/pages.mjs supaya halaman link di baca/ dan read/ ikut baru.
// Dimuat setelah app.js (memakai window.TL, window.IDEAS, window.SCENE); share.js dimuat sendiri saat berita dibuka.
window.DAILY = [
  {
    id: "d20261225-diskon-tiket", date: "2026-12-25", by: "ai", min: 2,
    photo: { src: "images/daily-diskon-tiket.jpg", alt: "Kapal feri bersandar di Pelabuhan Merak, dilihat dari dek kapal lain", artist: "Apundung", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Pelabuhan_Merak2017.jpg" },
    title: "Tiket kereta, kapal, dan pesawat didiskon sampai awal Januari",
    lead: "Ongkos liburan jadi lebih ringan, dan sebagian besar selisihnya dibayar negara.",
    card: { what: "Kereta ekonomi komersial dan kapal Pelni 30%, pesawat sekitar 11 sampai 12%. Sebagian besar selisihnya dibayar negara.", next: "Diskon kereta berakhir 4 Januari, yang lain 10 Januari. Sesudah itu harga kembali seperti biasa." },
    ideas: [5, 1],
    what: [
      "Selama libur Natal 2026 dan Tahun Baru 2027, pemerintah memberi diskon untuk empat angkutan: kereta, kapal Pelni, kapal penyeberangan, dan pesawat dalam negeri. Dana yang disiapkan sekitar Rp883 miliar.",
      "Kereta ekonomi komersial (bukan kereta yang tarifnya sudah disubsidi) didiskon 30% untuk perjalanan 22 Desember sampai 4 Januari. Kapal Pelni kelas ekonomi juga 30% dari tarif dasar, untuk perjalanan 17 Desember sampai 10 Januari.",
      "Untuk perjalanan 22 Desember sampai 10 Januari, harga tiket pesawat kelas ekonomi diperkirakan turun sekitar 11 sampai 12%. Di 7 lintasan penyeberangan, biaya pelabuhan digratiskan, jadi tiketnya turun sekitar 21%."
    ],
    why: {
      h: "Kalau tiketnya lebih murah, siapa yang membayar selisihnya?",
      t: "Sebagian besar negara, lewat anggaran yang uangnya terutama dari pajak. Tiket pesawat biasanya sudah termasuk PPN, yaitu pajak yang ikut dibayar pembeli. Selama masa diskon, pajak itu ditanggung pemerintah. Dari sekitar Rp883 miliar, Rp722 miliar disiapkan untuk pesawat, sisanya untuk kereta dan kapal. Menurut pemerintah, tujuannya menjaga daya beli (kemampuan orang membeli barang dan jasa) dan mendorong ekonomi daerah.",
      scene: "apbn"
    },
    who: {
      win: [
        ["ticket-percent", "Orang yang bepergian saat libur", "Ongkosnya lebih ringan, paling terasa di kereta dan kapal Pelni yang diskonnya 30%."],
        ["store", "Warung dan penginapan di kota tujuan", "Kalau lebih banyak orang datang, pembelinya bisa ikut bertambah. Ini yang diharapkan pemerintah."]
      ],
      lose: [
        ["landmark", "Anggaran negara", "Uang yang dipakai untuk diskon tidak bisa dipakai untuk keperluan lain."],
        ["users", "Orang yang tidak bepergian", "Mereka juga membayar pajak, tapi tidak ikut merasakan diskonnya."]
      ]
    },
    next: [
      ["ticket", "Tiket yang lebih murah membuat lebih banyak orang mau bepergian, jadi kursi di tanggal ramai bisa lebih cepat habis.", "key"],
      ["shopping-cart", "Ongkos yang dihemat bisa dibelanjakan di tempat tujuan. Seberapa besar dampaknya belum diketahui."],
      ["calendar-days", "Diskon kereta berakhir 4 Januari, yang lain 10 Januari. Sesudah itu harga tiket kembali seperti biasa."]
    ],
    rhyme: {
      ev: "Insentif PPN mobil listrik",
      same: "Pemerintah menanggung sebagian pajak supaya harganya turun dan lebih banyak orang mau membeli.",
      diff: "Insentif mobil listrik berlaku berbulan-bulan dan bertujuan menumbuhkan industri baterai. Diskon tiket hanya beberapa minggu, selama musim libur."
    },
    q: {
      q: "Selama libur ini harga tiket pesawat diperkirakan turun sekitar 11 sampai 12%. Apa penyebab utamanya?",
      opts: ["Ongkos menerbangkan pesawat sedang turun", "Pajak tiketnya ditanggung pemerintah", "Peminat tiket pesawat sedang sedikit"],
      ok: 1,
      why: "Ongkos penerbangannya tidak berubah. Yang berubah adalah siapa yang membayar: pajak yang biasanya dibayar penumpang sekarang ditanggung negara."
    },
    src: [
      ["Kementerian Perhubungan: diskon tarif Nataru 2026/2027", "https://kemenhub.go.id/post/read/menhub-dudy-ajak-masyarakat-manfaatkan-diskon-tarif-transportasi-pada-masa-nataru-2026-2027"],
      ["Ditjen Perhubungan Udara: tiket pesawat turun 11 sampai 12%", "https://hubud.kemenhub.go.id/upbu/sultan-muhammad-kaharuddin/kategori/semua-berita/berita/pemerintah-berikan-stimulus-angkutan-udara-nataru-20262027-harga-tiket-pesawat-berpotensi-turun-11-12-persen-pwsra"],
      ["ANTARA: dana Rp883,37 miliar", "https://www.antaranews.com/berita/5905467/menhub-stimulus-nataru-rp88337-miliar-ringankan-pergerakan-warga"],
      ["Kontan: Rp722 miliar untuk tiket pesawat", "https://industri.kontan.co.id/news/pemerintah-gelontorkan-rp-722-miliar-untuk-diskon-tiket-pesawat-nataru-20262027"]
    ]
  },
  {
    "id": "d20261223-harga-cabai",
    "photo": {"src": "images/daily-harga-cabai.jpg", "alt": "Kios cabai di Pasar Induk Pare, Kediri", "artist": "Indonesiagood", "license": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Kios_Cabai_di_Pasar_Induk_Pare_Kediri.jpg"},
    "date": "2026-12-23",
    "by": "ai",
    "min": 2,
    "title": "Harga cabai dan beras naik jelang Natal, pemerintah bilang stok pangan cukup",
    "lead": "Cabai dan beras masuk belanja dapur sehari-hari, jadi kenaikan harganya menjelang libur Natal langsung terasa di dompet.",
    "card": { "what": "Cabai merah besar naik 5,49% dari Jumat ke Senin. Stok cukup berarti barangnya ada, belum tentu harganya diam.", "next": "Pemerintah menyebutnya siklus musiman. Belum jelas sampai kapan harganya akan naik." },
    "ideas": [
      1,
      5
    ],
    "what": [
      "Dalam berita detikFinance yang terbit 21 Desember 2026, Menteri Koordinator Bidang Pangan Zulkifli Hasan menyatakan stok pangan untuk Natal dan Tahun Baru aman dan cukup. Ia juga mengakui ada sedikit kenaikan harga beras dan cabai. Ia menyampaikannya usai rapat terbatas di Hambalang, Bogor.",
      "Menurut data harga SP2KP Kementerian Perdagangan, pada Senin 21 Desember cabai merah besar naik 5,49% dari Jumat 18 Desember jadi Rp75.518 per kg. Cabai merah keriting naik 2,69% jadi Rp81.812 per kg, dan beras medium naik 0,04% jadi Rp14.060 per kg.",
      "Data PIHPS Bank Indonesia (pusat informasi harga pangan milik BI) yang dikutip Kontan mencatat angka lebih tinggi. Pada 22 Desember, cabai merah keriting Rp97.250 per kg, naik Rp600 dari sehari sebelumnya. Kedua sumber tidak menjelaskan cara mengumpulkan datanya, jadi belum jelas angka mana yang lebih mewakili harga di pasar."
    ],
    "why": {
      "h": "Kalau stok pangan cukup, kenapa harga cabai dan beras tetap bisa naik?",
      "t": "Stok cukup artinya barangnya diperkirakan ada, belum tentu harganya diam. Menurut Zulkifli Hasan, harga yang naik menjelang Natal, Tahun Baru, dan Lebaran adalah siklus musiman yang biasa terjadi. Angka stok juga masih perkiraan untuk tingkat nasional. Stok beras akhir tahun diperkirakan 13,85 juta ton, cukup untuk lebih dari lima bulan. Untuk cabai, perkiraannya 30 ribu ton cabai besar dan 33 ribu ton cabai rawit, tanpa keterangan cukup untuk berapa lama. Kedua sumber tidak menyebut penyebab lain, misalnya cuaca atau biaya kirim."
    },
    "who": {
      "win": [
        [
          "arrow-down",
          "Pembeli cabai rawit merah",
          "Menurut SP2KP, harganya turun 1,88% jadi Rp79.920 per kg pada 21 Desember. PIHPS juga mencatat turun Rp50 jadi Rp105.300 per kg pada 22 Desember."
        ]
      ],
      "lose": [
        [
          "shopping-cart",
          "Rumah tangga yang belanja dapur",
          "Cabai merah besar naik 5,49% dari Jumat ke Senin menurut SP2KP. PIHPS juga mencatat bawang merah, telur, dan daging ayam ras naik pada 22 Desember."
        ],
        [
          "store",
          "Warung dan usaha makanan",
          "Menurut PIHPS, pada 22 Desember bawang merah naik Rp450 jadi Rp42.950 per kg dan daging ayam ras naik Rp300 jadi Rp41.550 per kg."
        ]
      ]
    },
    "next": [
      [
        "calendar-days",
        "Libur Natal dan Tahun Baru berjalan. Zulkifli Hasan menyebut kenaikan ini siklus musiman, tapi sumber tidak menyebut sampai kapan harga akan naik.",
        "key"
      ],
      [
        "search",
        "Sumber juga belum menyebut apakah ada langkah pemerintah untuk menahan harga, selain jaminan bahwa stok beras, telur, dan ikan tersedia."
      ],
      [
        "chart-column",
        "Angka ini perubahan harga harian, bukan angka inflasi resmi BPS. Inflasi adalah kenaikan harga barang secara umum. Sumber belum menyebut dampaknya ke inflasi Desember."
      ]
    ],
    "q": {
      "q": "Pemerintah menyatakan stok pangan untuk Natal dan Tahun Baru cukup. Apa artinya bagi harga di pasar?",
      "opts": [
        "Barangnya diperkirakan tersedia, tapi harga tetap bisa naik, seperti cabai merah menjelang Natal",
        "Harga semua bahan pangan pasti tidak berubah sampai Tahun Baru",
        "Pemerintah sudah menetapkan harga cabai dan beras supaya tidak bisa naik"
      ],
      "ok": 0,
      "why": "Stok cukup berarti barangnya ada. Tapi data SP2KP dan PIHPS tetap mencatat kenaikan harga cabai dan beras, dan Zulkifli Hasan sendiri mengakuinya."
    },
    "src": [
      [
        "detikFinance, 21 Des 2026",
        "https://finance.detik.com/berita-ekonomi-bisnis/d-8808338/pemerintah-jamin-pangan-nataru-aman-akui-harga-cabai-beras-naik"
      ],
      [
        "Kontan/Momsmoney, 22 Des 2026 (data PIHPS Bank Indonesia)",
        "https://momsmoney.kontan.co.id/news/di-hari-ibu-ini-harga-harga-komoditas-pangan-malah-masih-tinggi-moms"
      ]
    ]
  },
  {
    "id": "d20261222-harga-bbm",
    "photo": {"src": "images/daily-harga-bbm.jpg", "alt": "Pompa Pertamax, Pertalite, dan Solar di sebuah SPBU Pertamina", "artist": "Henri Aja", "license": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:SPBU_Pertamina_2022.jpg"},
    "date": "2026-12-22",
    "by": "ai",
    "min": 2,
    "title": "Harga Pertalite dan Solar ditahan sampai akhir 2026, harga 2027 belum diputuskan",
    "lead": "Hampir semua orang yang naik motor, mobil, atau angkutan umum ikut kena kalau harga BBM subsidi berubah tahun depan.",
    "card": { "what": "Pertalite tetap Rp10.000 per liter di Jakarta. Selisih dengan biaya aslinya ditanggung negara.", "next": "Pemerintah masih menghitung kemampuan anggaran. Keputusan harga 2027 ada di tangan Presiden." },
    "ideas": [
      1,
      5
    ],
    "what": [
      "Pada 18 Desember 2026, Menteri ESDM Bahlil Lahadalia mengumumkan pemerintah menjaga harga BBM subsidi tidak naik sampai 31 Desember 2026. Untuk 2027, ia minta waktu karena Kementerian ESDM masih menghitung kemampuan keuangan negara bersama Kementerian Keuangan.",
      "Menurut CNBC Indonesia, harga di SPBU Pertamina wilayah DKI Jakarta tidak berubah sejak 1 Desember 2026 dan masih berlaku per 22 Desember: Pertalite Rp10.000 per liter dan Solar subsidi Rp6.800. Pertamax, yang tidak disubsidi, Rp15.950.",
      "Pada 22 Desember 2026, anggota Dewan Energi Nasional (DEN) Saleh Abdurrahman menyatakan belum ada kepastian Pertalite naik pada 2027. Menurutnya, keputusan ada di tangan Presiden."
    ],
    "ctx": "Harga BBM subsidi naik 2022",
    "why": {
      "h": "Kenapa beban negara makin berat kalau harga di SPBU tidak berubah?",
      "t": "Menurut Bahlil, harga minyak dunia naik sejak Maret 2026 karena konflik di Timur Tengah. Harga patokan minyak mentah Indonesia (ICP) rata-rata US$95 per barel, padahal APBN 2026 menghitung US$70. Kalau harga di SPBU ditahan, selisih dengan biaya sebenarnya ditanggung negara lewat subsidi dan kompensasi. Bahlil menyebut bebannya naik lebih dari 100%. Pemerintah tetap menahan harga untuk menjaga daya beli, yaitu kemampuan orang membeli kebutuhannya.",
      "scene": "subsidi"
    },
    "who": {
      "win": [
        [
          "fuel",
          "Pengguna motor, mobil, dan angkutan umum",
          "Harga Pertalite dan Solar subsidi tidak naik sampai 31 Desember 2026, pas di masa libur Natal dan Tahun Baru."
        ],
        [
          "truck",
          "Sopir dan usaha angkutan",
          "Solar subsidi masih Rp6.800 per liter, jadi ongkos bahan bakar tidak bertambah sampai akhir tahun."
        ]
      ],
      "lose": [
        [
          "landmark",
          "Anggaran negara",
          "Menurut CNBC, sampai November 2026 pemerintah sudah membayar subsidi dan kompensasi energi Rp388 triliun. Uang itu tidak bisa dipakai untuk keperluan lain."
        ],
        [
          "hourglass",
          "Rumah tangga dan usaha yang menyusun rencana 2027",
          "Belum ada angka resmi harga BBM mulai 1 Januari 2027, jadi ongkos tahun depan masih sulit dihitung."
        ]
      ]
    },
    "next": [
      [
        "calculator",
        "Kementerian ESDM dan Kementerian Keuangan menyelesaikan hitungan, lalu dirapatkan. Menurut DEN, keputusan akhir ada di Presiden. Belum jelas apakah LPG 3 kg ikut dikaji.",
        "key"
      ],
      [
        "hand-heart",
        "Kalau harga BBM subsidi diubah, Wakil Menteri Keuangan Luky Alfirman menyebut kebijakannya akan sepaket dengan bantuan perlindungan sosial untuk meredam inflasi, yaitu kenaikan harga barang secara umum."
      ],
      [
        "arrow-left-right",
        "Kalau harga ditahan, selisih Pertamax dan Pertalite tetap Rp5.950 per liter. Menurut CNBC, selisih yang makin lebar bisa membuat orang pindah ke BBM subsidi, sehingga beban subsidi bertambah.",
        "bad"
      ]
    ],
    "rhyme": {
      "ev": "Harga BBM naik 2005 dan BLT",
      "same": "Harga minyak dunia naik dan beban subsidi BBM membengkak. Pilihan yang dibicarakan pemerintah adalah mengubah harga sambil memberi bantuan kepada warga.",
      "diff": "Pada 2005 harga BBM benar-benar dinaikkan dan disertai BLT. Sekarang harga baru ditahan sampai akhir 2026, dan keputusan untuk 2027 belum ada."
    },
    "q": {
      "q": "Kenapa harga minyak dunia yang naik bisa membuat beban APBN membengkak, padahal harga Pertalite di SPBU tidak berubah?",
      "opts": [
        "Negara menanggung selisih antara biaya BBM yang sebenarnya dan harga jual di SPBU",
        "Pemerintah harus membeli BBM jauh lebih banyak karena semua orang tiba-tiba lebih sering berkendara",
        "Pertamina membayar pajak lebih kecil ke negara setiap kali harga minyak naik"
      ],
      "ok": 0,
      "why": "Harga di SPBU ditahan, tapi biaya minyaknya naik. Selisihnya dibayar negara lewat subsidi dan kompensasi, jadi beban APBN ikut naik."
    },
    "src": [
      [
        "Kontan, 18 Des 2026",
        "https://industri.kontan.co.id/news/bahlil-pastikan-harga-bbm-subsidi-dan-nonsubsidi-tak-naik-hingga-akhir-2026"
      ],
      [
        "CNBC Indonesia, 18 Des 2026",
        "https://www.cnbcindonesia.com/news/20261218152915-4-795435/bahlil-buka-suara-soal-isu-kenaikan-harga-bbm-pertalite-di-2027"
      ],
      [
        "CNBC Indonesia, 22 Des 2026 (harga BBM)",
        "https://www.cnbcindonesia.com/news/20261222081626-4-796198/resmi-harga-bbm-di-spbu-pertamina-bp-shell-berlaku-22-desember-2026"
      ],
      [
        "CNBC Indonesia, 22 Des 2026 (Dewan Energi Nasional)",
        "https://www.cnbcindonesia.com/news/20261222093626-4-796225/harga-bbm-naik-di-2027-ini-kata-dewan-energi-nasional"
      ]
    ]
  },
  {
    id: "d20261216-birate", date: "2026-12-16", min: 2,
    photo: { src: "images/daily-bi-rate.jpg", alt: "Gedung Bank Indonesia di Jalan M.H. Thamrin, Jakarta", artist: "Medelam", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Gedung_Bank_Indonesia_di_Jakarta_(2026)_01.jpg" },
    title: "BI menaikkan suku bunga acuan jadi 6,25%",
    lead: "Bunga kredit dan tabungan bisa ikut naik dalam beberapa bulan ke depan.",
    card: { what: "Bank Indonesia menaikkannya dari 6,00% untuk memperkuat rupiah dan menjaga harga tetap terkendali.", next: "Bank biasanya ikut menaikkan bunga secara bertahap, jadi meminjam uang lebih mahal." },
    ideas: [3, 6],
    what: [
      "Rapat Dewan Gubernur Bank Indonesia pada 15–16 Desember 2026 menaikkan BI-Rate 0,25 poin persen, dari 6,00% menjadi 6,25%.",
      "Alasan yang disebut BI: memperkuat rupiah di tengah ketidakpastian global, dan berjaga-jaga agar inflasi 2027 tetap di sasaran 2,5±1%."
    ],
    ctx: "Rupiah tembus Rp18.000",
    why: {
      h: "Kenapa bunga dinaikkan demi rupiah?",
      t: "Bunga di Amerika diperkirakan tetap tinggi dan dolar sedang kuat. Uang investor cenderung pindah ke tempat yang bunganya lebih menarik, dan rupiah ikut tertekan. Dengan bunga yang lebih tinggi, menyimpan uang dalam rupiah jadi lebih menarik.",
      scene: "modal"
    },
    who: {
      win: [
        ["piggy-bank", "Penabung", "Bunga tabungan dan deposito bisa ikut naik."],
        ["package", "Pembeli barang impor", "Rupiah yang lebih stabil membantu menahan harga HP, obat, dan bahan baku impor."]
      ],
      lose: [
        ["house", "Pemilik KPR bunga mengambang", "Cicilan bisa naik saat bank menyesuaikan bunganya."],
        ["store", "Pengusaha yang mau meminjam", "Modal untuk membuka atau memperluas usaha jadi lebih mahal."]
      ]
    },
    next: [
      ["landmark", "Bank menyesuaikan bunga kredit dan simpanan, biasanya bertahap, tidak langsung besok.", "key"],
      ["shopping-cart", "Pinjaman jadi lebih mahal, jadi sebagian orang dan perusahaan menunda belanja besar."],
      ["scale", "Harga lebih tertahan, tapi pertumbuhan ekonomi bisa sedikit melambat. Itu harga yang dibayar.", "bad"]
    ],
    rhyme: {
      ev: "Volcker menaikkan suku bunga",
      same: "Bank sentral menaikkan bunga untuk menahan harga dan menjaga kepercayaan pada mata uangnya.",
      diff: "Volcker menaikkan bunga sampai mendekati 20% untuk mematahkan inflasi dua digit. BI menaikkan 0,25 poin sebagai langkah berjaga-jaga."
    },
    q: {
      q: "Kenapa menaikkan suku bunga bisa membantu rupiah?",
      opts: ["Menyimpan uang dalam rupiah jadi lebih menarik, jadi uang tidak buru-buru pindah ke luar negeri", "Bank Indonesia jadi bisa mencetak rupiah lebih banyak", "Harga semua barang impor langsung turun"],
      ok: 0,
      why: "Uang mengalir ke tempat yang imbal hasilnya menarik. Bunga rupiah yang lebih tinggi membuat orang lebih betah memegang rupiah."
    },
    src: [["Bank Indonesia, siaran pers 16 Des 2026", "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827126.aspx"]]
  },
  {
    id: "d20261216-qris", date: "2026-12-16", min: 2,
    photo: { src: "images/daily-qris.jpg", alt: "Gerobak makanan dengan kode QRIS di jendelanya", artist: "VulcanSphere", license: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Food_cart_with_QRIS_on_window.jpg" },
    title: "QRIS mulai bisa dipakai untuk bayar di Hong Kong",
    lead: "Bayar pakai aplikasi di luar negeri, tanpa harus menukar uang tunai dulu.",
    card: { what: "Cukup bayar pakai aplikasi di HP, tanpa harus menukar uang tunai dulu.", next: "Uzbekistan menyusul awal 2027. Kalau rupiah melemah, belanja di luar negeri tetap lebih mahal." },
    ideas: [6, 2],
    what: [
      "Dalam pengumuman yang sama, Bank Indonesia menyebut pembayaran QRIS antarnegara dengan Hong Kong mulai berlaku pada minggu ketiga Desember 2026. Uzbekistan menyusul pada triwulan pertama 2027."
    ],
    ctx: "QRIS diluncurkan",
    why: {
      h: "Kursnya tetap berlaku",
      t: "Kamu membayar dari saldo rupiah, tapi pedagangnya menerima dolar Hong Kong. Nilainya dikonversi dengan kurs saat transaksi, jadi kalau rupiah melemah, belanja yang sama terasa lebih mahal.",
      scene: "kurs"
    },
    who: {
      win: [
        ["plane", "Wisatawan", "Tidak perlu membawa banyak uang tunai atau mampir ke money changer."],
        ["smartphone", "Pengguna dompet digital", "Aplikasi yang sama dipakai di dalam dan di luar negeri."]
      ],
      lose: [
        ["banknote", "Usaha penukaran uang", "Makin sedikit orang yang perlu menukar uang tunai sebelum bepergian."]
      ]
    },
    next: [
      ["globe", "Makin banyak negara tersambung, bertransaksi lintas negara makin mudah.", "good"],
      ["trending-down", "Tapi kalau rupiah melemah, belanja di luar negeri tetap lebih mahal, dibayar pakai apa pun.", "bad"]
    ],
    q: {
      q: "Kamu membayar pakai QRIS di Hong Kong. Kenapa nilai rupiah tetap penting?",
      opts: ["Pedagangnya menerima dolar Hong Kong, jadi saldo rupiahmu dikonversi dengan kurs", "QRIS membuat kurs tidak berlaku lagi", "Harga di Hong Kong ditulis dalam rupiah"],
      ok: 0,
      why: "QRIS memudahkan cara membayar, tapi tidak menghapus kurs. Yang berpindah tetap nilai rupiah ke dolar Hong Kong."
    },
    src: [["Bank Indonesia, siaran pers 16 Des 2026", "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827126.aspx"]]
  },
  {
    id: "d20261201-inflasi", date: "2026-12-01", min: 2,
    photo: { src: "images/daily-sambal.jpg", alt: "Sambal dan lauk dijual di lapak pasar", artist: "Goosmurf", license: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:Sambal_on_Indonesian_Market.jpeg" },
    title: "Inflasi November 3,01%, tapi bulan ini harga sedikit turun",
    lead: "Dua angka, dua pertanyaan: dibanding tahun lalu, dan dibanding bulan lalu.",
    card: { what: "Dibanding setahun lalu, harga naik 3,01%. Dibanding Oktober, turun 0,04%, terutama karena daging ayam lebih murah.", next: "Harga sering naik menjelang Natal dan tahun baru. Angka Desember dirilis BPS awal Januari." },
    ideas: [2, 1],
    what: [
      "BPS mencatat harga-harga rata-rata naik 3,01% dibanding November 2025, sedikit lebih rendah dari Oktober yang 3,23%.",
      "Dibanding Oktober 2026, harga justru turun 0,04% (deflasi), terutama karena daging ayam ras lebih murah."
    ],
    why: {
      h: "Kok bisa naik dan turun sekaligus?",
      t: "Inflasi tahunan membandingkan dengan setahun lalu, jadi kenaikan harga beras, cabai rawit, dan ongkos transportasi sepanjang tahun masih terhitung. Angka bulanan hanya membandingkan dengan bulan lalu, saat harga ayam sedang turun.",
      scene: "inflasi"
    },
    who: {
      win: [
        ["briefcase", "Yang gajinya naik lebih dari 3%", "Daya belinya tetap bertambah."],
        ["shopping-cart", "Pembeli ayam", "Bulan ini lauk ayam sedikit lebih murah."]
      ],
      lose: [
        ["wallet", "Yang gajinya tidak naik", "Dengan uang yang sama, belanjaan tahun ini sedikit lebih sedikit."],
        ["tractor", "Peternak ayam", "Harga jual yang turun bisa menekan pendapatan mereka."]
      ]
    },
    next: [
      ["target", "3,01% masih di dalam sasaran 2,5±1%, yaitu antara 1,5% dan 3,5%.", "good"],
      ["landmark", "Meski begitu, BI tetap menaikkan bunga pada pertengahan Desember untuk berjaga-jaga soal rupiah dan inflasi 2027.", "key"],
      ["calendar", "Harga sering naik menjelang Natal dan tahun baru. Angka Desember dirilis BPS awal Januari."]
    ],
    rhyme: {
      ev: "Redenominasi rupiah 1965",
      same: "Harga naik dari tahun ke tahun, dan uang yang sama membeli lebih sedikit.",
      diff: "Tahun 1960-an inflasi mencapai ratusan persen karena uang dicetak untuk membiayai belanja negara. Sekarang sekitar 3% setahun, di dalam sasaran yang dijaga BI."
    },
    q: {
      q: "Inflasi tahunan 3,01% artinya…",
      opts: ["Rata-rata harga naik sekitar 3% dibanding November tahun lalu", "Setiap barang naik tepat 3%", "Harga naik 3% dibanding bulan lalu"],
      ok: 0,
      why: "Itu rata-rata dari ratusan barang. Ada yang naik jauh lebih tinggi, ada juga yang turun, seperti ayam bulan ini."
    },
    src: [
      ["Bisnis.com: BPS, inflasi tahunan 3,01%", "https://ekonomi.bisnis.com/read/20261201/9/2025817/bps-inflasi-tahunan-ri-301-november-2026"],
      ["Bisnis.com: daging ayam ras pendorong deflasi", "https://ekonomi.bisnis.com/read/20261201/9/2025802/daging-ayam-ras-jadi-pendorong-utama-deflasi-november"],
      ["Katadata: pemicunya harga pangan", "https://katadata.co.id/finansial/makro/6b0e571947a22/inflasi-tahunan-november-2026-naik-jadi-3-01-harga-pangan-jadi-pemicunya"]
    ]
  }
];

(() => {
  // versi Inggris: teks dari bagian "en" di berita, atau dari daily.en.js. Berita yang belum punya terjemahan tidak ditampilkan.
  const english = d => {
    const e = d.en || (window.DAILY_EN || {})[d.id]; if (!e) return null;
    const who = side => d.who[side].map(([ic], i) => [ic, ...e.who[side][i]]);
    return { ...d, title: e.title, lead: e.lead, card: e.card, what: e.what, why: { ...d.why, ...e.why }, who: { win: who("win"), lose: who("lose") },
      next: d.next.map(([ic, , tone], i) => [ic, e.next[i], tone]), rhyme: d.rhyme && e.rhyme ? { ...d.rhyme, ...e.rhyme } : null,
      q: { ...d.q, ...e.q }, src: d.src.map(([n, u], i) => [(e.src || [])[i] || n, u]), photo: d.photo && { ...d.photo, alt: e.alt || "" } };
  };
  const all = window.DAILY || [], tr = window.TL_LANG === "en" ? all.map(english).filter(Boolean) : all;
  const TL = window.TL, D = tr, root = document.getElementById("harian");
  if (!TL || !root || !D || !D.length) return;
  const { esc, IC, store, jumpTo, evByTitle, goPane } = TL;
  const IDL = (window.IDEAS && window.IDEAS.list) || [];
  const BLN = window.TL_MON;
  const fmt = d => { const [y, m, dd] = d.split("-").map(Number); return LL(`${dd} ${BLN[m - 1]} ${y}`, `${BLN[m - 1]} ${dd}, ${y}`); };
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
  const done = () => { const v = store.get("daily", {}); return v && typeof v === "object" ? v : {}; };
  // ikon Berita di jalur Learn: titik merah sampai berita terbarunya dibuka; berita yang sudah lewat sebulan tidak ditawarkan lagi
  window.TL_NEWS = () => (Date.now() - Date.parse(D[0].date) > 30 * 864e5 ? null : { title: D[0].title, read: store.get("news", "") === D[0].id });
  addEventListener("tl:pane", e => { if (e.detail === "harian") store.set("news", D[0].id); });
  let cur = 0, picked = null, open = false;
  const VER = (document.currentScript && document.currentScript.src.match(/\?v=\d+/) || [""])[0];

  const evBtn = (title, lab) => {
    const it = evByTitle.get(title); if (!it) return "";
    const ph = it.photo ? `<i class="dl-evph"><img src="${esc(it.photo.src)}" alt="" loading="lazy"${TL.bingkai(it.photo)}></i>` : "";
    return `<button type="button" class="dl-ev${ph ? " ph" : ""}" data-goto="${esc(it.id)}">${ph}<span>${esc(lab)}</span><b>${esc(it.title)}</b><em>${esc(String(it.date.y))}</em>${IC("arrow-right")}</button>`;
  };
  const sceneHtml = k => (window.SCENE && k ? window.SCENE.html(k) : "");
  const who = (list, cls, lab, ic) => `<div class="dl-wcol ${cls}"><p class="dl-wh">${IC(ic)}${lab}</p><ul>${list.map(([i, b, t]) =>
    `<li><span class="dl-wic" aria-hidden="true">${IC(i)}</span><div><b>${esc(b)}</b><p>${esc(t)}</p></div></li>`).join("")}</ul></div>`;

  const quiz = d => {
    const ans = done()[d.id], sel = picked != null ? picked : ans ? ans.pick : null, shown = sel != null;
    return `<div class="dl-q"><p class="dl-lab">${IC("circle-help")}${LL("Cek pemahaman", "Check yourself")}</p><p class="dl-qq">${esc(d.q.q)}</p>
      <div class="dl-opts">${d.q.opts.map((o, i) => {
        const st = !shown ? "" : i === d.q.ok ? " ok" : i === sel ? " bad" : " dim";
        return `<button type="button" class="dl-opt${st}" data-dopt="${i}"${shown ? " disabled" : ""}>${esc(o)}</button>`;
      }).join("")}</div>
      ${shown ? `<p class="dl-why ${sel === d.q.ok ? "ok" : "bad"}">${IC(sel === d.q.ok ? "circle-check" : "info")}<span><b>${sel === d.q.ok ? LL("Tepat.", "Correct.") : LL("Belum tepat.", "Not quite.")}</b> ${esc(d.q.why)}</span></p>` : ""}
    </div>`;
  };

  // share.js (pembuat gambar) dimuat saat sebuah berita dibuka, supaya Home tetap ringan
  let shareP = null;
  const loadShare = () => shareP ||= new Promise((ok, no) => {
    const s = document.createElement("script"); s.src = "share.js" + VER;
    s.onload = () => ok(window.DAILY_SHARE); s.onerror = () => { shareP = null; s.remove(); no(new Error("share.js")); };
    document.head.appendChild(s);
  });
  const talk = () => window.VOICE.auto(() => root.querySelector(".dl-card"), 320);
  const render = () => {
    if (open) loadShare().catch(() => {});
    const d = D[cur], dn = done();
    const chips = d.ideas.map(n => IDL.find(x => x.n === n)).filter(Boolean)
      .map(x => `<a class="idechip dl-idea ia${x.n}" href="#belajar" data-didea="${x.id}">${IC(x.icon)}Idea ${x.n} · ${esc(x.title)}</a>`).join("");
    root.querySelector("#dlbody").innerHTML = `
      <article class="dl-card${open ? " open" : ""}${d.photo ? " has-ph" : ""}" aria-labelledby="dl-t" data-vo="main" data-say="${dn[d.id] ? "daily2" : "daily1"}" data-vk="${esc(d.id)}">
        ${d.photo ? `<figure class="dl-ph"><img src="${esc(d.photo.src)}" alt="${esc(d.photo.alt)}" loading="lazy"><figcaption>${LL("Foto", "Photo")}: <a href="${esc(d.photo.page)}" target="_blank" rel="noopener noreferrer">${esc(d.photo.artist)}</a>, ${esc(d.photo.license)}, Wikimedia Commons, ${LL("dipotong", "cropped")}</figcaption></figure>` : ""}
        <div class="dl-body">
        <p class="dl-meta"><span>${IC("newspaper")}${esc(fmt(d.date))}</span><span>${IC("clock")}${d.min} ${LL("menit", "min")}</span>${dn[d.id] ? `<span class="dl-read">${IC("circle-check")}${LL("Sudah dibaca", "Already read")}</span>` : ""}${TL.WZB(dn[d.id] ? "love" : "hi", "wz-g", 64)}</p>
        <h3 id="dl-t">${esc(d.title)}</h3>
        <p class="dl-lead">${esc(d.lead)}</p>
        <div class="dl-chips">${chips}</div>
        ${open ? `<div class="dl-full">` : `<button type="button" class="pill flame dl-open" data-dopen>${IC("book-open")}${LL(`Baca, ${d.min} menit`, `Read, ${d.min} min`)}</button>`}
        ${open ? `

        <section class="dl-sec"><p class="dl-lab">${IC("info")}${LL("Apa yang terjadi", "What happened")}</p>${d.what.map(p => `<p>${esc(p)}</p>`).join("")}
          ${d.ctx ? evBtn(d.ctx, LL("Latar belakangnya", "The background")) : ""}</section>

        <section class="dl-sec"><p class="dl-lab">${IC("lightbulb")}<span>${esc(d.why.h)}</span></p><p>${esc(d.why.t)}</p>${sceneHtml(d.why.scene)}</section>

        <section class="dl-sec"><p class="dl-lab">${IC("users")}${LL("Siapa yang kena?", "Who is affected?")}</p>
          <div class="dl-who">${who(d.who.win, "win", LL("Diuntungkan", "Better off"), "trending-up")}${who(d.who.lose, "lose", LL("Dirugikan", "Worse off"), "trending-down")}</div></section>

        <section class="dl-sec"><p class="dl-lab">${IC("arrow-right")}${LL("Apa sesudahnya?", "What happens next?")}</p>
          <div class="le-blk le-flow"><ol>${d.next.map(([ic, t, tone], n) => `<li class="${tone || ""}" style="--i:${n}"><span class="le-fic" aria-hidden="true">${IC(ic)}</span><p>${esc(t)}</p></li>`).join("")}</ol></div></section>

        ${d.rhyme ? `<section class="dl-sec"><p class="dl-lab">${IC("repeat")}${LL("Pernah terjadi", "It happened before")}</p>${evBtn(d.rhyme.ev, LL("Rimanya", "The rhyme"))}
          <div class="dl-rh"><div><b>${LL("Yang sama", "What's the same")}</b><p>${esc(d.rhyme.same)}</p></div><div><b>${LL("Bedanya", "What's different")}</b><p>${esc(d.rhyme.diff)}</p></div></div></section>` : ""}

        ${quiz(d)}

        <div class="dl-tell">${window.VOICE.svg("wink", "", 64)}<p>${LL("Udah ngerti ceritanya?", "Does it make sense now?")}</p>
          <button type="button" class="pill flame" data-dshare>${IC("share-2")}${LL("Jelasin ke temen", "Explain it to a friend")}</button></div>
        </div>` : ""}

        <footer class="dl-foot">
          <p class="dl-src">${IC("badge-check")}<span>${LL("Sumber", "Sources")}: ${d.src.map(([lab, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" title="${esc(host(u))}">${esc(lab)}</a>`).join(" · ")}</span></p>
          <p class="dl-demo">${IC(d.by === "ai" ? "sparkles" : "pencil-line")}<span>${d.by === "ai" ? LL("Drafnya disiapkan AI dari sumber di atas, lalu dicek manusia sebelum tayang.", "Drafted by AI from the sources above, then checked by a person before publishing.") : LL("Ditulis dan dicek manual dari sumber di atas.", "Written and checked by hand from the sources above.")}</span></p>
        </footer>
        </div>
      </article>`;
    root.querySelectorAll("[data-dday]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.dday === cur)));
    const nRead = D.filter(x => dn[x.id]).length;
    root.querySelector("#dlcount").textContent = LL(`${nRead} dari ${D.length} dibaca`, `${nRead} of ${D.length} read`);
    if (window.SCENE) window.SCENE.mount(root);
  };

  root.innerHTML = `<div class="wrap">
      <div class="dhead">
        <h2 class="sec" id="dl-h">Today's Read</h2>
        <p class="dsub" id="dlcount"></p>
      </div>
      <p class="intro">${LL("Satu berita ekonomi dalam dua menit: apa yang terjadi, siapa yang kena, dan apa sesudahnya.", "One economic story in two minutes: what happened, who is affected, and what comes next.")}</p>
      <div class="hs"><div class="dl-days" role="group" aria-label="${LL("Pilih berita", "Choose a story")}">${D.map((d, i) => `<button type="button" class="chip" data-dday="${i}" aria-pressed="${i === cur}">${i ? esc(fmt(d.date)) : LL("Terbaru", "Latest")}<span>${esc(d.title.length > 34 ? d.title.slice(0, 32) + "…" : d.title)}</span></button>`).join("")}</div>
        <button type="button" class="hs-b l" data-hs="-1" tabindex="-1" aria-hidden="true">${IC("chevron-left")}</button><button type="button" class="hs-b r" data-hs="1" tabindex="-1" aria-hidden="true">${IC("chevron-right")}</button></div>
      <div id="dlbody"></div>
    </div>`;
  root.querySelectorAll("[data-ic]").forEach(el => { el.outerHTML = IC(el.dataset.ic); });
  render();
  // panah deretan tanggal (hanya untuk tetikus): tampil di sisi yang masih ada isinya
  const days = root.querySelector(".dl-days"), hs = days.parentElement;
  const arrows = () => { hs.classList.toggle("l", days.scrollLeft > 4); hs.classList.toggle("r", days.scrollLeft + days.clientWidth < days.scrollWidth - 4); };
  hs.addEventListener("click", ev => { const b = ev.target.closest("[data-hs]"); if (b) days.scrollBy({ left: +b.dataset.hs * days.clientWidth * .8, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); });
  days.addEventListener("scroll", arrows, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(arrows).observe(days); else { arrows(); window.addEventListener("resize", arrows); }

  // link ke satu berita: #baca-<id>. Dari halaman kecil di baca/ dan read/ yang dibagikan ke teman.
  const fromLink = () => {
    const m = /^#baca-(d\d{8}-[a-z0-9-]+)$/.exec(location.hash); if (!m) return;
    const i = D.findIndex(d => d.id === m[1]); if (i < 0) return;
    if (window.__stat) window.__stat("buka-berita-dari-link", true);
    cur = i; picked = null; open = true; render();
    const box = root.querySelector(".dl-days"), chip = box.children[i];
    if (chip) box.scrollLeft = chip.offsetLeft - box.offsetLeft - (box.clientWidth - chip.offsetWidth) / 2;
  };
  fromLink(); window.addEventListener("hashchange", fromLink);

  root.addEventListener("click", ev => {
    const sh = ev.target.closest("[data-dshare]"); if (sh) {
      const d = D[cur];
      loadShare().then(s => s.open(d, sh)).catch(() => TL.toast(LL("Belum bisa dibuka. Cek koneksimu, lalu coba lagi.", "Can't open this yet. Check your connection and try again.")));
      return;
    }
    const day = ev.target.closest("[data-dday]");
    if (day) {
      cur = +day.dataset.dday; picked = null; open = false;
      if (location.hash.startsWith("#baca-")) history.replaceState(null, "", `#baca-${D[cur].id}`);
      render(); root.querySelector(".dl-card")?.scrollIntoView({ block: "nearest" }); return;
    }
    if (ev.target.closest("[data-dopen]")) { open = true; render(); talk(); return; }
    const o = ev.target.closest("[data-dopt]");
    if (o && !o.disabled) {
      const d = D[cur], v = done(); picked = +o.dataset.dopt;
      v[d.id] = { pick: picked, ok: picked === d.q.ok, at: new Date().toISOString().slice(0, 10) };
      store.set("daily", v);
      if (TL.sfx) TL.sfx(picked === d.q.ok ? "ok" : "bad");
      render(); root.querySelector(".dl-q")?.scrollIntoView({ block: "nearest" }); talk(); return;
    }
    const g = ev.target.closest("[data-goto]"); if (g) { jumpTo(g.dataset.goto); return; }
    const idea = ev.target.closest("[data-didea]");
    if (idea) {
      ev.preventDefault(); window.TL_SHOW?.idea(idea.dataset.didea);
    }
  });
})();
