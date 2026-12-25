// History Rhymes: pola yang berulang dalam sejarah ekonomi. Tiap pola menunjuk ke kejadian yang
// sudah ada di Timeline (judulnya harus sama persis).
// Format kejadian: [judul, apa yang terjadi, isi tiap tahap (urut sesuai `stages`, atau null kalau
// kejadian itu bukan bagian dari siklusnya), bedanya dari kejadian lain, nama pendek].
// Fakta di sini mengikuti fakta kejadiannya di data.js; sumbernya ada di kartu kejadian masing-masing.
window.RHYMES = {
  intro: {
    quote: "History doesn't repeat itself, but it often rhymes.",
    note: "Sering dikaitkan dengan Mark Twain, walau tidak ada bukti ia pernah menulis atau mengucapkannya. Yang paling mirip dari Twain ada di novel The Gilded Age (1874), yang ia tulis bersama Charles Dudley Warner: sejarah tidak pernah berulang, tapi masa kini sering tampak tersusun dari pecahan kisah lama."
  },
  patterns: [
    {
      id: "bubble", idea: 3, title: "Speculative Bubbles", icon: "trending-up",
      line: "Cerita baru, uang mudah, semua orang ikut beli, lalu harga runtuh.",
      cause: "Ada hal baru yang membuat orang yakin harga akan naik terus: bunga langka, perusahaan dagang, internet, kripto. Uang murah dan pinjaman membuat makin banyak orang ikut, sampai harga lepas jauh dari nilai sebenarnya.",
      stages: ["Cerita 'kali ini beda'", "Bahan bakarnya", "Yang memecahkan", "Sesudahnya"],
      events: [
        ["Tulip mania pecah di Belanda", "Umbi tulip langka sempat seharga rumah di Amsterdam, lalu ambruk dalam hitungan minggu pada Februari 1637.",
          ["Tulip langka sebagai barang mewah baru", "Uang melimpah dari perdagangan dan kontrak berjangka yang baru lahir", "Pembeli tiba-tiba menghilang pada Februari 1637", "Spekulan rugi, tapi ekonomi Belanda tidak separah legendanya"],
          "Hampir tanpa bank dan utang besar, sehingga kerusakannya tidak menyebar ke seluruh ekonomi.", "Tulip"],
        ["Mississippi Bubble John Law pecah", "Saham Perusahaan Mississippi naik dari sekitar 500 menjadi 10.000 livre dalam setahun, lalu runtuh.",
          ["Kekayaan koloni Louisiana, ditambah tukar utang negara menjadi saham", "Uang kertas Banque Royale yang dicetak untuk menopang harga saham", "Orang mulai menukar uang kertas dan saham ke logam mulia", "Inflasi, dan Prancis lama trauma pada uang kertas"],
          "Pemerintah sendiri yang meniup gelembungnya dengan mesin cetak, jadi pola bubble bertemu pola cetak uang.", "Mississippi"],
        ["South Sea Bubble pecah", "Saham South Sea Company naik sekitar sepuluh kali lipat dalam setahun, lalu runtuh pada musim gugur 1720; Isaac Newton ikut rugi besar.",
          ["Monopoli dagang ke Amerika Selatan, ditambah tukar utang perang menjadi saham", "Demam saham dari bangsawan sampai rakyat biasa", "Harga tak bisa naik lagi; penjual berebut keluar", "Banyak orang bangkrut; Bubble Act membatasi perusahaan saham sampai 1825"],
          "Terjadi di tahun yang sama dengan Mississippi: dua negara berbeda dengan resep yang sama, yaitu utang negara ditukar saham.", "South Sea"],
        ["Crash Wall Street dan awal Great Depression", "Banyak saham dibeli dengan uang pinjaman; Dow Jones turun sekitar 12 persen pada Black Tuesday dan hampir 90 persen dalam tiga tahun.",
          ["Ekonomi 1920-an makmur, saham dianggap selalu naik", "Membeli saham dengan uang pinjaman", "Harga berbalik, penjualan paksa berantai pada Oktober 1929", "Great Depression; pengangguran Amerika sekitar 25 persen"],
          "Kebijakan yang keliru, seperti membiarkan jumlah uang menyusut dan perang tarif, mengubah crash menjadi depresi global.", "Wall Street"],
        ["Bubble ekonomi Jepang pecah", "Kredit murah setelah Plaza Accord mengalir ke saham dan tanah; Nikkei butuh 34 tahun untuk kembali ke puncak 1989.",
          ["Jepang dianggap akan menyalip Amerika, harga tanah dianggap tak pernah turun", "Bunga rendah setelah Plaza Accord dan kredit bank", "Bank of Japan menaikkan bunga", "Kredit macet di bank-bank dan 'dekade yang hilang'"],
          "Yang menggelembung tanah dan saham sekaligus, dan bank memegang tanah sebagai jaminan, jadi pemulihannya makan puluhan tahun.", "Jepang"],
        ["Dot-com bubble pecah", "Saham perusahaan internet yang belum untung dihargai mahal; Nasdaq kehilangan hampir 80 persen sampai Oktober 2002.",
          ["Internet akan mengubah segalanya", "Dana investor dan IPO yang laris", "Bunga naik dan laba yang tak kunjung datang", "Ratusan startup bangkrut; Amazon dan Google bertahan"],
          "Teknologinya memang nyata dan tetap dipakai sampai sekarang; yang salah harganya, bukan ceritanya.", "Dot-com"],
        ["Terra-LUNA runtuh", "Stablecoin UST dijaga satu dolar lewat token LUNA, bukan cadangan dolar; keduanya hancur dalam beberapa hari.",
          ["Uang kripto yang 'stabil' dengan imbal hasil sekitar 20 persen", "Yield tinggi dari platform Anchor menarik dana masuk", "UST lepas dari satu dolar, penjualan panik", "Puluhan miliar dolar lenyap dalam sekitar seminggu"],
          "Jaminannya hanya token buatan sendiri; begitu kepercayaan goyah, tidak ada aset nyata yang menahan harga.", "Terra-LUNA"]
      ],
      same: [
        "Selalu ada cerita 'kali ini beda' yang terdengar masuk akal.",
        "Uang mudah, entah pinjaman, uang cetakan, atau dana investor yang melimpah, menjadi bahan bakarnya.",
        "Harga naiknya pelan-pelan, jatuhnya cepat sekali."
      ],
      diff: [
        "Kadang yang tersisa tetap berguna: Amazon dan Google bertahan setelah dot-com pecah.",
        "Ada bubble yang hanya merugikan spekulan, seperti tulip, dan ada yang menyeret seluruh ekonomi, seperti 1929 dan Jepang, karena bank ikut terlibat."
      ],
      verdict: "Rimanya kuat di urutan kejadiannya: cerita baru, uang mudah, lalu runtuh cepat. Besarnya kerusakan ditentukan oleh utang dan bank. Tulip dan dot-com relatif tidak menyeret bank, sedangkan 1929 dan Jepang menyeret bank lalu seluruh ekonomi.",
      watch: "Kalau semua orang di sekitarmu membicarakan satu aset dan yang belum ikut merasa ketinggalan, itu tanda yang sama dengan Amsterdam 1637.",
      units: ["u43", "u5", "u21"]
    },
    {
      id: "print", idea: 2, title: "Printing Money to Pay the Bills", icon: "printer",
      line: "Pemerintah tak sanggup bayar, mesin cetak uang dinyalakan, harga meledak.",
      cause: "Negara punya belanja besar, entah perang, pampasan, atau proyek, tapi pajak dan pinjamannya tidak cukup. Jalan pintasnya mencetak uang. Uang bertambah jauh lebih cepat dari barang, jadi harga naik, orang buru-buru membelanjakan uangnya, dan harga naik makin cepat.",
      stages: ["Kenapa butuh uang", "Cara menutupnya", "Seberapa parah", "Cara keluarnya"],
      events: [
        ["Continental dollar dicetak untuk perang kemerdekaan", "Kongres tanpa hak memungut pajak membiayai perang dengan uang kertas; lahir ungkapan 'not worth a Continental'.",
          ["Perang kemerdekaan, sementara Kongres tak boleh memungut pajak", "Mencetak sekitar 240 juta dolar Continental", "Sekitar 1780 nilainya tinggal kira-kira seperempat puluh", "Konstitusi baru melarang negara bagian menerbitkan uang kertas"],
          "Musuh ikut merusak uangnya: Inggris sengaja membanjiri koloni dengan Continental palsu.", "Amerika 1775"],
        ["Hiperinflasi Jerman", "Uang dicetak untuk pampasan perang dan gaji pekerja yang mogok di Ruhr; November 1923 satu dolar setara sekitar 4,2 triliun mark.",
          ["Pampasan perang dan gaji pekerja mogok di Ruhr", "Mencetak mark tanpa henti", "Satu dolar setara sekitar 4,2 triliun mark", "Rentenmark baru dan anggaran yang dibereskan"],
          "Tabungan kelas menengah lenyap, dan trauma itu membuat Jerman sampai sekarang sangat anti-inflasi.", "Jerman 1923"],
        ["Hiperinflasi Hungaria", "Pada puncaknya harga naik dua kali lipat sekitar setiap 15 jam, rekor tertinggi yang pernah tercatat.",
          ["Kerusakan dan ganti rugi Perang Dunia II", "Mencetak pengő tanpa henti", "Harga naik dua kali lipat sekitar tiap 15 jam", "Forint baru mulai 1 Agustus 1946"],
          "Rekor dunia: inflasi tercepat yang pernah tercatat, jauh melampaui Jerman 1923.", "Hungaria 1946"],
        ["Sanering uang 1959", "Defisit ditutup dengan mencetak uang; uang Rp500 dan Rp1.000 dipotong nilainya dalam semalam, tapi inflasi kembali.",
          ["Defisit anggaran pemerintah", "Mencetak uang", "Harga terus naik", "Rp500 dan Rp1.000 dipotong menjadi Rp50 dan Rp100"],
          "Contoh jalan keluar yang gagal: uangnya dipotong, tapi defisit dan pencetakan uang jalan terus.", "Indonesia 1959"],
        ["Redenominasi rupiah 1965", "Proyek mercusuar dan konfrontasi dibiayai uang cetakan; Rp1.000 lama ditukar Rp1 baru, dan inflasi 1966 diperkirakan sekitar 600 persen.",
          ["Proyek mercusuar dan konfrontasi dengan Malaysia", "Mencetak uang", "Inflasi 1966 sekitar 600 persen", "Rp1.000 lama menjadi Rp1 baru, tapi harga tetap melonjak"],
          "Krisis uang ikut meruntuhkan pemerintahan; inflasi baru jinak setelah Orde Baru menjalankan anggaran berimbang.", "Indonesia 1965"],
        ["Hiperinflasi Zimbabwe", "Produksi pangan runtuh dan belanja dibiayai mesin cetak; harga naik dua kali lipat kira-kira setiap hari.",
          ["Produksi pangan runtuh setelah penyitaan lahan pertanian", "Mencetak uang untuk belanja pemerintah", "Inflasi bulanan sekitar 79,6 miliar persen", "Meninggalkan mata uang sendiri dan memakai dolar AS (2009)"],
          "Jalan keluarnya bukan mata uang baru, tapi menyerah dan memakai uang negara lain.", "Zimbabwe 2008"],
        ["Venezuela mencoret lima nol", "Minyak jatuh, harga dikontrol, uang dicetak; lima nol dicoret dari bolivar pada 2018 dan enam nol lagi pada 2021.",
          ["Harga minyak jatuh, padahal minyak hampir satu-satunya sumber devisa", "Mencetak uang, ditambah kontrol harga", "Inflasi 2018 diperkirakan puluhan ribu persen", "Mencoret lima nol (2018), lalu enam nol lagi (2021)"],
          "Mencoret nol dua kali tanpa membereskan anggaran, mengulang pelajaran Indonesia 1959 dan 1965.", "Venezuela 2018"]
      ],
      same: [
        "Akar masalahnya anggaran, bukan uangnya. Mengganti uang atau mencoret nol tanpa membereskan defisit hanya menunda.",
        "Yang menabung paling dirugikan; yang punya utang atau barang justru diuntungkan.",
        "Hampir selalu diikuti guncangan politik."
      ],
      diff: [
        "Jerman dan Hungaria berhasil menghentikannya dengan mata uang baru sekaligus anggaran yang dibereskan; sanering 1959 gagal karena defisit jalan terus.",
        "Zimbabwe akhirnya meninggalkan mata uangnya sendiri dan memakai dolar Amerika.",
        "Indonesia mengunci pelajarannya dalam undang-undang: sejak 1999 Bank Indonesia dibuat independen dan dibatasi membiayai pemerintah. Pengecualian sementara dibuat saat pandemi 2020, ketika BI ikut membeli surat utang negara lewat skema berbagi beban."
      ],
      verdict: "Salah satu rima paling setia dalam sejarah ekonomi: tiga tahap pertama hampir selalu sama. Bedanya ada di tahap terakhir. Yang berhasil keluar selalu membereskan anggarannya, bukan sekadar mengganti uang atau mencoret nol.",
      watch: "Tanda awalnya: bank sentral ditekan untuk membiayai pemerintah, dan inflasi dijawab dengan mematok harga, bukan memperbaiki anggaran.",
      units: ["u42", "u3", "u22"]
    },
    {
      id: "dollar", idea: 6, title: "Borrowed in Dollars", icon: "banknote",
      line: "Utang dolar terasa murah, kurs dipatok, lalu modal kabur serentak.",
      cause: "Saat bunga dunia rendah, negara dan perusahaan di negara berkembang meminjam dolar karena lebih murah. Kurs dipatok supaya terasa aman. Begitu bunga Amerika naik atau investor ragu, uang keluar serentak, patokan jebol, dan utang dolar mendadak membengkak dalam mata uang sendiri.",
      stages: ["Siapa yang berutang", "Rasa aman yang palsu", "Pemicu", "Akibatnya"],
      events: [
        ["Volcker menaikkan suku bunga", "Untuk mematahkan inflasi, bunga Amerika sempat mendekati 20 persen; utang dolar negara berkembang mendadak mahal.",
          null,
          "Ini pemicunya, bukan krisisnya: keputusan di Washington yang terasa sampai Meksiko, Brasil, dan Argentina.", "Volcker 1979"],
        ["Krisis utang Amerika Latin", "Meksiko tak sanggup membayar, disusul Brasil, Argentina, dan banyak negara lain; 1980-an menjadi 'dekade yang hilang'.",
          ["Pemerintah meminjam dari bank-bank Barat", "Pinjaman dolar murah di tahun 1970-an", "Bunga Volcker naik dan harga minyak turun", "Meksiko gagal bayar; satu dekade pertumbuhan hilang"],
          "Yang berutang terutama pemerintah, dan penyelesaiannya butuh bertahun-tahun sampai program Brady bonds 1989.", "Amerika Latin 1982"],
        ["Krisis Tequila di Meksiko", "Utang jangka pendek dolar dan kurs dipatok; peso kehilangan sekitar separuh nilainya dalam beberapa minggu.",
          ["Pemerintah lewat obligasi jangka pendek berbasis dolar", "Peso dipatok, Meksiko baru masuk NAFTA", "Gejolak politik membuat investor menarik dana", "Peso kehilangan sekitar separuh nilainya; paket penyelamatan sekitar 50 miliar dolar"],
          "Pratinjau Asia 1997: modal kabur lewat pasar obligasi dalam hitungan minggu, bukan lewat pinjaman bank selama bertahun-tahun.", "Meksiko 1994"],
        ["Krisis Asia dimulai di Thailand", "Setelah cadangan devisanya habis melawan spekulan, Thailand melepas patokan baht; rupiah, ringgit, dan won menyusul.",
          ["Bank dan perusahaan swasta dengan utang dolar jangka pendek", "Baht dipatok ke dolar", "Investor ragu, cadangan devisa terkuras", "Baht anjlok, krisis menjalar ke tetangga"],
          "Yang berutang kebanyakan swasta, bukan pemerintah, dan krisisnya menular ke negara tetangga dalam hitungan bulan.", "Thailand 1997"],
        ["Soeharto menandatangani kesepakatan IMF", "Paket bantuan sekitar 43 miliar dolar dengan syarat membongkar monopoli bisnis keluarga dan kroni.",
          ["Konglomerat dan bank dengan utang dolar tanpa lindung nilai", "Rupiah dijaga dalam rentang tertentu", "Rupiah dilepas Agustus 1997 dan jatuh dalam", "Paket IMF, krisis bank, lalu Orde Baru runtuh"],
          "Di Indonesia krisis kurs berubah menjadi krisis bank dan krisis politik sekaligus.", "Indonesia 1998"],
        ["Rusia gagal bayar utang", "Krisis Asia menurunkan harga minyak dan membuat investor menjauh; Rusia mendevaluasi rubel dan berhenti membayar utang dalam negerinya.",
          ["Pemerintah lewat obligasi berbunga sangat tinggi", "Rubel dijaga dan investor asing berdatangan", "Harga minyak anjlok ke sekitar 11 dolar", "Gagal bayar dan devaluasi rubel"],
          "Yang gagal dibayar justru utang dalam mata uang sendiri, dan guncangannya menjatuhkan hedge fund LTCM di Amerika.", "Rusia 1998"],
        ["Argentina gagal bayar utang", "Patokan 1 peso = 1 dolar dilepas setelah gagal bayar sekitar 93 miliar dolar; peso kehilangan sekitar 70 persen nilainya.",
          ["Pemerintah dengan utang dolar", "1 peso = 1 dolar sejak 1991", "Brasil mendevaluasi mata uangnya (1999), ekspor Argentina kalah saing", "Gagal bayar terbesar saat itu; lima presiden dalam dua minggu"],
          "Patokannya paling kaku, sehingga satu-satunya jalan keluar adalah melepasnya sama sekali.", "Argentina 2001"],
        ["Krisis lira Turki", "Perusahaan banyak berutang dolar sementara bunga ditahan rendah; lira sempat kehilangan sekitar 40 persen nilainya pada 2018.",
          ["Perusahaan swasta dengan utang dolar", "Bunga ditahan rendah atas tekanan presiden", "Amerika menggandakan tarif baja Turki", "Lira jatuh tajam, inflasi melonjak"],
          "Kursnya sudah mengambang; yang membuatnya parah adalah bank sentral yang tidak boleh menaikkan bunga.", "Turki 2018"],
        ["Indonesia melunasi utang IMF", "Sisa pinjaman sekitar 3,2 miliar dolar dilunasi lebih awal supaya kebijakan ekonomi tak lagi didikte IMF.",
          null,
          "Bukan krisis, tapi penutupnya: Indonesia memilih lepas dari syarat IMF dan setelah itu menumpuk cadangan devisa.", "Indonesia 2006"]
      ],
      same: [
        "Pemicu dari luar sering sama: bunga Amerika yang naik atau harga komoditas yang turun.",
        "Kurs yang dipatok memberi rasa aman palsu sampai cadangan devisa habis.",
        "Yang paling sakit adalah yang berutang dolar tapi berpenghasilan rupiah, peso, atau lira."
      ],
      diff: [
        "Setelah 1998 negara Asia menimbun cadangan devisa dan membiarkan kurs mengambang, sehingga guncangan berikutnya tidak separah 1998.",
        "Malaysia memilih jalan lain: menolak IMF dan mematok ringgit dengan kontrol modal."
      ],
      verdict: "Rimanya kuat dan terus kembali: 1982, 1994, 1997, 1998, 2001, 2018. Yang berbeda dari satu krisis ke krisis lain adalah siapa yang berutang, pemerintah atau swasta, dan seberapa kaku kursnya dipatok.",
      watch: "Waspadai saat bunga The Fed naik cepat sementara banyak perusahaan punya utang dolar tanpa lindung nilai.",
      units: ["u46", "u4", "u7"]
    },
    {
      id: "run", idea: 4, title: "Bank Runs and New Guardians", icon: "landmark",
      line: "Bank goyah, nasabah berebut, lalu lahir penjaga baru.",
      cause: "Bank hanya menyimpan sebagian kecil uang nasabah; sisanya dipinjamkan. Selama orang percaya, itu aman. Begitu ada rumor, menarik uang lebih dulu jadi langkah paling masuk akal bagi tiap nasabah, dan bank yang sehat pun bisa tumbang.",
      stages: ["Bank goyah karena", "Pemicu rush", "Siapa yang menolong", "Penjaga yang lahir"],
      events: [
        ["Bank Overend Gurney runtuh", "'Bank para bankir' London berhenti membayar setelah Bank of England menolak menolong; besoknya rush menjalar ke banyak kota.",
          ["Pinjaman berisiko dengan utang sekitar 11 juta pound", "Bank of England menolak menolong", "Tidak ada; bank dibiarkan runtuh", "Buku Lombard Street (1873): kapan bank sentral harus menolong"],
          "Penjaganya lahir sebagai gagasan dulu, berupa buku Walter Bagehot, baru kemudian menjadi kebiasaan bank sentral.", "London 1866"],
        ["Panik 1907 dan J. P. Morgan", "Belum ada bank sentral, jadi bankir J. P. Morgan mengumpulkan bankir lain untuk menalangi lembaga yang goyah.",
          ["Spekulasi gagal atas saham tembaga", "Rush ke bank dan trust di New York", "J. P. Morgan dan para bankir swasta", "Kongres yakin Amerika butuh bank sentral"],
          "Penolongnya satu orang swasta, karena Amerika belum punya bank sentral.", "New York 1907"],
        ["Bank sentral Amerika (The Fed) dibentuk", "Penjaga pertama: bank sentral yang bisa meminjamkan uang darurat.",
          null,
          "Bukan rush, tapi jawabannya. Meski begitu, The Fed tidak mencegah ribuan bank tutup di awal 1930-an.", "The Fed 1913"],
        ["FDIC dibentuk untuk menjamin simpanan", "Penjaga kedua: simpanan dijamin mulai 1934, supaya nasabah tak perlu berebut.",
          ["Ribuan bank kecil tanpa jaminan simpanan", "Satu bank bangkrut memicu rush ke bank lain", "Pemerintah menutup bank sementara dan menata ulang", "Penjaminan simpanan FDIC"],
          "Sekitar 9.000 bank Amerika sudah gagal (1930–1933) sebelum penjaga ini lahir.", "Amerika 1933"],
        ["16 bank dilikuidasi", "Bank ditutup tanpa penjaminan simpanan; nasabah panik dan menyerbu bank-bank lain.",
          ["Kredit macet, utang dolar, dan bank milik grup sendiri", "16 bank ditutup tanpa jaminan simpanan", "Bank Indonesia lewat BLBI", "Penjaminan pemerintah tanpa batas, lalu LPS"],
          "Penutupan bank yang dimaksudkan untuk menenangkan justru memicu kepanikan, karena simpanan tidak dijamin.", "Indonesia 1997"],
        ["Bank Indonesia mengucurkan BLBI", "Sekitar Rp144,5 triliun dikucurkan agar sistem tidak runtuh; banyak yang disalahgunakan pemilik bank.",
          null,
          "Penolongnya ada, tapi pengawasannya lemah: banyak pemilik bank memakai dana BLBI untuk grupnya sendiri atau membeli dolar.", "BLBI 1997"],
        ["LPS mulai menjamin simpanan", "Indonesia akhirnya punya lembaga penjamin simpanan seperti FDIC, 72 tahun kemudian.",
          null,
          "Datang tujuh tahun setelah krisis, sama seperti FDIC yang datang setelah ribuan bank tutup.", "LPS 2005"],
        ["Silicon Valley Bank runtuh", "Rush versi aplikasi: nasabah menarik 42 miliar dolar dalam sehari.",
          ["Dana startup ditanam di obligasi jangka panjang yang rugi saat bunga naik", "Kabar kerugian menyebar cepat di kalangan startup", "Pemerintah menjamin seluruh simpanan SVB, di atas batas biasa", "Perdebatan baru soal pengawasan bank menengah"],
          "Rush tercepat dalam sejarah: puluhan miliar dolar keluar dalam sehari lewat aplikasi.", "SVB 2023"]
      ],
      same: [
        "Kepercayaan hilang lebih cepat daripada bank bisa menjual asetnya.",
        "Hampir setiap rush besar melahirkan lembaga baru: bank sentral, penjamin simpanan, pengawas bank.",
        "Penjaga baru membuat rush lebih jarang, tapi tidak pernah nol."
      ],
      diff: [
        "Kecepatannya berubah: tahun 1866 orang antre di depan bank, tahun 2023 menarik uang lewat HP dalam hitungan jam.",
        "FTX (2022) memperlihatkan rush yang sama di tempat tanpa penjaga: tanpa penjaminan simpanan dan tanpa pengawas."
      ],
      verdict: "Rimanya hampir pasti: setiap rush besar diikuti lembaga penjaga yang baru, dan penjaganya selalu datang terlambat. Yang berubah adalah kecepatan rush dan tempatnya, sekarang bisa lewat aplikasi atau di kripto yang belum punya penjaga.",
      watch: "Simpanan bank dijamin LPS sampai Rp2 miliar per nasabah per bank, selama bunganya tidak melebihi bunga penjaminan. Kripto dan investasi bodong tidak punya penjaga seperti itu.",
      units: ["u44", "u2", "u22"]
    },
    {
      id: "cap", idea: 1, title: "Price Controls", icon: "tag",
      line: "Harga dipatok, barangnya menghilang.",
      cause: "Saat harga naik, menetapkan harga tertinggi terasa adil dan cepat. Tapi kalau harga yang dipatok di bawah biaya atau di bawah harga di tempat lain, penjual memilih menahan barang, menjualnya ke luar, atau ke pasar gelap.",
      stages: ["Harga naik karena", "Yang dipatok", "Yang terjadi", "Akhirnya"],
      events: [
        ["Dekret harga Diocletianus", "Lebih dari seribu harga barang dan upah dipatok dengan ancaman hukuman mati; barang disembunyikan dan aturannya segera diabaikan.",
          ["Kadar perak koin terus dikurangi", "Lebih dari seribu harga barang dan upah", "Barang disembunyikan, pasar gelap tumbuh", "Aturannya diabaikan"],
          "Hukumannya paling keras di antara semuanya, tapi tetap gagal: ancaman tidak bisa menggantikan barang.", "Romawi 301"],
        ["Nixon menghentikan konversi dolar ke emas", "Di malam yang sama Nixon juga membekukan upah dan harga selama 90 hari untuk menahan inflasi.",
          ["Inflasi dan defisit, antara lain akibat Perang Vietnam", "Upah dan harga dibekukan 90 hari", "Inflasi tertahan sebentar", "Inflasi kembali lebih tinggi sepanjang 1970-an"],
          "Dipasang bersamaan dengan pelepasan dolar dari emas, sehingga pembekuan harga hanya menunda.", "Amerika 1971"],
        ["Harga BBM naik 2005 dan BLT", "Harga BBM ditahan dengan subsidi sampai anggaran tak kuat; bensin premium akhirnya naik dari Rp2.400 ke Rp4.500 dan rakyat miskin diberi bantuan tunai.",
          ["Harga minyak dunia naik, subsidi membengkak", "Harga BBM, lewat subsidi", "Anggaran tersedot", "BBM naik, diganti BLT untuk sekitar 15,5 juta rumah tangga miskin"],
          "Yang jebol bukan rak toko, tapi anggaran negara; jalan keluarnya bantuan tunai langsung, bukan mematok harga.", "Indonesia 2005"],
        ["Venezuela mencoret lima nol", "Kontrol harga ditambah pencetakan uang: rak toko kosong dan hiperinflasi.",
          ["Uang terus dicetak", "Harga banyak barang pokok", "Rak toko kosong dan pasar gelap", "Hiperinflasi, dan jutaan warga pindah ke luar negeri"],
          "Kontrol harga dipakai bersamaan dengan mencetak uang, kombinasi yang paling merusak.", "Venezuela"],
        ["Larangan ekspor minyak goreng dan CPO", "Minyak goreng langka di negeri produsen sawit terbesar dunia; ekspor CPO dan minyak goreng sampai dilarang hampir sebulan.",
          ["Harga sawit dunia melonjak setelah perang Ukraina", "Harga eceran tertinggi minyak goreng", "Minyak goreng langka, ekspor dilarang", "Larangan dicabut; korupsi izin ekspor dibongkar"],
          "Barangnya bukan disembunyikan karena uang rusak, tapi lari ke luar negeri karena harga dunia jauh lebih menarik.", "Indonesia 2022"]
      ],
      same: [
        "Gejalanya diobati, penyebabnya dibiarkan: uang beredar, pasokan, atau harga dunia.",
        "Kelangkaan dan antrean muncul, lalu pasar gelap.",
        "Aturannya hampir selalu dilonggarkan atau dicabut."
      ],
      diff: [
        "Bantuan tunai langsung ke yang membutuhkan, seperti BLT 2005, menolong tanpa merusak harga, walau tetap membebani anggaran."
      ],
      verdict: "Rimanya sangat setia: begitu harga dipatok di bawah harga pasar, barangnya hilang atau anggarannya bocor. Yang berbeda hanya cara keluarnya: aturannya dicabut, dilonggarkan, atau diganti bantuan langsung.",
      watch: "Saat ada harga eceran tertinggi baru, lihat rak toko beberapa minggu kemudian.",
      units: ["u41", "u15"]
    },
    {
      id: "tariff", idea: 6, title: "Tariff Wars", icon: "ship",
      line: "Tarif dipasang untuk melindungi, dibalas, perdagangan menyusut.",
      cause: "Defisit dagang dan pabrik yang tutup membuat tarif impor terdengar seperti cara melindungi pekerja dalam negeri. Negara lain jarang diam: mereka membalas, dan eksportir di kedua sisi ikut terpukul.",
      stages: ["Alasannya", "Tarifnya", "Balasannya", "Akibatnya"],
      events: [
        ["Tarif Smoot-Hawley disahkan", "Tarif atas lebih dari 20 ribu jenis barang, dibalas Kanada dan Eropa di tengah Depresi.",
          ["Melindungi petani, lalu daftar barangnya terus bertambah", "Lebih dari 20 ribu jenis barang impor", "Kanada, Eropa, dan lainnya membalas", "Perdagangan dunia merosot tajam"],
          "Belum ada wasit dagang internasional, jadi balas-membalas tidak bisa direm.", "Amerika 1930"],
        ["Perang dagang Amerika–Tiongkok", "Tarif 25 persen atas barang Tiongkok senilai 34 miliar dolar langsung dibalas; sebagian pabrik pindah ke Vietnam, Meksiko, dan Indonesia.",
          ["Tudingan pencurian teknologi dan surplus dagang Tiongkok", "25 persen atas barang senilai 34 miliar dolar, lalu diperluas", "Tiongkok langsung membalas", "Sebagian pabrik pindah ke negara ketiga"],
          "Sasarannya satu negara, sehingga negara ketiga seperti Vietnam bisa ikut untung.", "Amerika–Tiongkok 2018"],
        ["Tarif 'Liberation Day' Trump", "Tarif untuk hampir semua negara; Indonesia awalnya dikenai 32 persen, lalu dinegosiasikan menjadi 19 persen. Februari 2026, Mahkamah Agung Amerika membatalkannya.",
          ["Defisit dagang dianggap kerugian", "Hampir semua negara; Indonesia awalnya 32 persen", "Tiongkok membalas, banyak negara lain memilih bernegosiasi", "Tarif Indonesia turun ke 19 persen (Juli 2025)"],
          "Dipukul rata ke hampir semua negara, termasuk sekutu, dan besarnya dihitung dari defisit dagang tiap negara.", "Amerika 2025"]
      ],
      same: [
        "Sebagian besar beban tarif biasanya ditanggung importir dan konsumen di negara yang memasangnya.",
        "Balasan datang cepat, sering menyasar ekspor pertanian.",
        "Rantai pasok pindah ke negara ketiga, bukan pulang ke negara asal."
      ],
      diff: [
        "Tahun 1930 dunia belum punya aturan dagang bersama. Setelah Perang Dunia II lahir GATT, lalu WTO, sebagai wasit sengketa dagang."
      ],
      verdict: "Rimanya kuat di awal: alasannya mirip dan balasan hampir selalu datang. Akhirnya bisa berbeda: tahun 1930 semua negara saling membalas, sementara pada 2025 banyak negara memilih bernegosiasi.",
      watch: "Indonesia bisa diuntungkan saat pabrik pindah, tapi juga terkena saat tarif dipukul rata ke semua negara.",
      units: ["u46", "u18"]
    },
    {
      id: "boom", idea: 6, title: "Commodity Booms", icon: "fuel",
      line: "Harga komoditas tinggi bikin boros, harga jatuh memaksa berbenah.",
      cause: "Saat harga minyak, batu bara, atau sawit melonjak, uang mengalir deras ke negara pengekspor. Belanja dan utang ikut membesar seolah harga tinggi selamanya. Begitu harga turun, penerimaan negara terpukul dan reformasi yang tertunda tiba-tiba jadi keharusan.",
      stages: ["Pemicunya", "Dampak ke negara", "Responsnya", "Pelajarannya"],
      events: [
        ["Embargo minyak 1973", "Harga minyak naik sekitar empat kali lipat dalam beberapa bulan; bagi Indonesia ini durian runtuh.",
          ["Embargo minyak negara-negara Arab", "Penerimaan minyak Indonesia melonjak", "Uangnya dipakai untuk sekolah Inpres, puskesmas, dan swasembada beras", "Rezeki komoditas bisa diubah menjadi sekolah dan kesehatan"],
          "Satu-satunya kejadian di pola ini yang dimulai dari harga naik dan dipakai dengan cukup baik.", "Minyak 1973"],
        ["Krisis utang Pertamina", "Uang minyak dipakai ekspansi dengan utang jangka pendek; utang sekitar 10,5 miliar dolar, kira-kira 30 persen PDB, ditanggung negara.",
          ["Uang minyak sedang melimpah", "Pertamina ekspansi ke banyak bisnis dengan utang jangka pendek", "Negara menanggung utangnya; Ibnu Sutowo dicopot", "BUMN yang tidak diawasi bisa menghabiskan rezeki boom"],
          "Masalahnya justru muncul saat harga sedang tinggi, bukan saat jatuh.", "Pertamina 1975"],
        ["Harga minyak anjlok 1986", "Harga minyak jatuh dari sekitar 30 dolar menjadi di bawah 10 dolar; penerimaan negara, sekitar 70 persen dari migas, langsung terpukul.",
          ["Arab Saudi berhenti menahan produksi", "Penerimaan negara terpukul", "Devaluasi rupiah dan deregulasi", "Ekspor non-migas digenjot"],
          "Harga jatuh justru memaksa Indonesia berbenah, dan ekspor non-migas tumbuh.", "Minyak 1986"],
        ["Paket Oktober 1988 (Pakto 88)", "Jawabannya deregulasi: jumlah bank umum melonjak dari sekitar 110 menjadi 240 dalam enam tahun, dan banyak yang ambruk tahun 1998.",
          ["Penerimaan minyak masih lemah", "Negara butuh tabungan masyarakat lewat bank", "Bank menjadi sangat mudah didirikan", "Deregulasi tanpa pengawasan menyiapkan krisis 1997–1998"],
          "Contoh obat yang menimbulkan penyakit baru: banyak bank baru milik grup usaha sendiri.", "Pakto 1988"],
        ["Harga minyak anjlok 2014", "Harga minyak jatuh dari sekitar 115 dolar ke bawah 30 dolar; harga murah dipakai untuk mencabut subsidi Premium.",
          ["Produksi shale Amerika melonjak, OPEC tidak memangkas produksi", "Venezuela dan Nigeria terpukul paling keras", "Indonesia mencabut subsidi Premium (Januari 2015)", "Harga murah adalah waktu terbaik membereskan subsidi"],
          "Kali ini Indonesia sudah pengimpor minyak, jadi harga jatuh justru meringankan anggaran.", "Minyak 2014"],
        ["Larangan ekspor bijih nikel", "Pelajaran lama dicoba dengan cara baru: menjual hasil olahan, bukan bahan mentah.",
          ["Nikel dibutuhkan untuk baterai kendaraan listrik", "Ekspor bijih mentah dilarang", "Smelter dibangun, sebagian besar oleh investor Tiongkok", "Menurut pemerintah, ekspor nikel olahan melonjak menjadi lebih dari 30 miliar dolar per tahun"],
          "Bukan menunggu harga naik atau turun, tapi mengubah apa yang dijual.", "Nikel 2020"]
      ],
      same: [
        "Negara paling sering berbenah justru saat harga jatuh, bukan saat sedang kaya.",
        "Ketergantungan pada satu komoditas membuat anggaran naik-turun mengikuti harga dunia."
      ],
      diff: [
        "Indonesia setelah 1986 bisa beralih ke ekspor non-migas dan manufaktur; Venezuela setelah 2014 tidak punya sandaran lain."
      ],
      verdict: "Indonesia mengalami rima ini berkali-kali: minyak 1970-an, batu bara 2022, nikel sekarang. Bedanya dengan negara seperti Venezuela, setelah 1986 Indonesia punya sandaran lain berupa manufaktur dan ekspor non-migas.",
      watch: "Saat harga batu bara atau nikel sedang tinggi, tanyakan: uangnya dipakai untuk apa, dan apa rencananya kalau harga turun?",
      units: ["u46", "u9", "u6"]
    },
    {
      id: "machine", idea: 7, title: "Machines and Jobs", icon: "cpu",
      line: "Mesin baru datang, pekerjaan lama hilang, pekerjaan baru muncul belakangan.",
      cause: "Teknologi baru membuat satu pekerjaan bisa dilakukan lebih cepat dan murah. Untuk ekonomi secara keseluruhan itu kabar baik, tapi bagi orang yang keahliannya digantikan, rasanya seperti kehilangan segalanya.",
      stages: ["Teknologinya", "Yang tergeser", "Reaksinya", "Sesudahnya"],
      events: [
        ["James Watt mematenkan mesin uap baru", "Mesin uap yang hemat bahan bakar menjadi penggerak pabrik, tambang, kapal, dan kereta.",
          ["Mesin uap dengan ruang pengembun terpisah", "Tenaga manusia, hewan, air, dan angin", "Pabrik dan tambang memakai mesin uap", "Pekerjaan baru di pabrik, tambang, dan kereta api"],
          "Dampaknya ke pekerjaan baru terasa puluhan tahun kemudian, saat mesin uap menyebar luas.", "Mesin uap 1769"],
        ["Kaum Luddite merusak mesin tenun", "Penenun terampil kehilangan pekerjaan dan upah karena mesin, lalu menghancurkannya di malam hari.",
          ["Mesin tenun yang bisa dijalankan pekerja murah", "Penenun terampil", "Mesin dihancurkan; pemerintah mengancam hukuman mati", "Pabrik tetap tumbuh, tapi penenun lama tak ikut menikmatinya"],
          "Satu-satunya kejadian di pola ini yang berupa perlawanan langsung terhadap mesinnya.", "Luddite 1811"],
        ["Ban berjalan pertama di pabrik Ford", "Lini perakitan bergerak membawa mobil ke pekerja, dan waktu merakit satu mobil turun drastis.",
          ["Ban berjalan", "Perajin yang merakit mobil dari awal sampai akhir", "Pekerjaannya membosankan, banyak buruh keluar", "Ford menggandakan upah menjadi lima dolar sehari"],
          "Kali ini pemilik pabrik ikut berbagi hasil: upah dinaikkan agar buruh bertahan, dan mereka mampu membeli mobil buatan sendiri.", "Ford 1913"],
        ["ChatGPT dirilis", "Sekitar 100 juta pengguna dalam dua bulan; kini giliran pekerjaan kantor yang bertanya-tanya.",
          ["Model bahasa besar (AI)", "Pekerjaan kantor seperti menulis, menganalisis, dan membuat kode", "Khawatir, tapi juga dipakai sangat cepat", "Masih berlangsung; belum jelas siapa yang paling diuntungkan"],
          "Menyebar dalam hitungan bulan, bukan puluhan tahun, dan menyentuh pekerjaan berpikir, bukan tenaga otot.", "AI 2022"]
      ],
      same: [
        "Ketakutannya punya alasan: kelompok tertentu memang kalah, setidaknya untuk satu generasi.",
        "Manfaatnya datang pelan dan tersebar; kerugiannya cepat dan terkumpul di kelompok tertentu.",
        "Pekerjaan lebih banyak bergeser daripada hilang."
      ],
      diff: [
        "Revolusi industri menggantikan tenaga otot; AI mulai menyentuh pekerjaan berpikir seperti menulis, menganalisis, dan membuat kode.",
        "Kecepatannya: mesin uap butuh puluhan tahun untuk menyebar, ChatGPT hanya beberapa bulan."
      ],
      verdict: "Rimanya ada di reaksi manusia: takut, menolak, lalu menyesuaikan diri. Bedanya, perubahan sekarang jauh lebih cepat, sehingga waktu untuk belajar keahlian baru makin pendek. Untuk AI, babak terakhirnya belum tertulis.",
      watch: "Keahlian yang paling tahan lama biasanya yang memakai teknologi baru, bukan yang bersaing dengannya.",
      units: ["u47", "u28"]
    },
    {
      id: "plague", idea: 1, title: "Plagues and Workers", icon: "biohazard",
      line: "Wabah membuat pekerja dan barang langka, harga dan upah naik, pemerintah mencoba menahannya.",
      cause: "Wabah memukul dua sisi sekaligus: orang tidak bisa bekerja dan barang tidak bisa diproduksi atau dikirim. Saat permintaan pulih lebih cepat dari pasokan, upah dan harga naik.",
      stages: ["Guncangannya", "Ke pekerja dan barang", "Respons penguasa", "Jangka panjangnya"],
      events: [
        ["Black Death melanda Eropa", "Diperkirakan 30 sampai 60 persen penduduk Eropa meninggal; upah pekerja yang tersisa naik tajam.",
          ["Wabah pes, 1347–1351", "Pekerja langka, upah naik tajam", "Statute of Labourers (1351) menahan upah", "Kemarahan meledak dalam Pemberontakan Petani 1381"],
          "Pekerjanya benar-benar berkurang untuk selamanya, sehingga kenaikan upah bertahan lama.", "Black Death"],
        ["WHO menyatakan pandemi COVID-19", "Ekonomi dunia menyusut sekitar 3 persen pada 2020; bank sentral mencetak uang, belanja pindah ke daring.",
          ["Pandemi dan pembatasan sosial", "Kegiatan berhenti, rantai pasok macet", "Bunga dipangkas, stimulus, dan bank sentral membeli surat utang", "Belanja daring dan bank digital melesat"],
          "Sebagian besar pekerja selamat; yang berhenti adalah kegiatannya, lalu ditambal stimulus besar.", "Covid 2020"],
        ["The Fed menaikkan bunga tercepat dalam 40 tahun", "Stimulus, rantai pasok yang macet, dan harga energi membuat inflasi Amerika tertinggi sejak 1981.",
          ["Inflasi setelah pandemi", "Harga dan upah naik", "Bunga naik dari hampir nol ke 5,25–5,5 persen", "Dolar menguat; rupiah dan saham teknologi tertekan"],
          "Penahannya bukan undang-undang upah seperti 1351, tapi suku bunga bank sentral.", "Inflasi 2022"]
      ],
      same: [
        "Guncangan pada tenaga kerja dan pasokan membuat harga dan upah naik.",
        "Penguasa tergoda menahan upah atau harga.",
        "Wabah mempercepat perubahan yang sebenarnya sudah berjalan."
      ],
      diff: [
        "Black Death merenggut nyawa pekerja; Covid lebih banyak menghentikan kegiatan untuk sementara, lalu ditambal stimulus besar.",
        "Tahun 1351 Inggris menahan upah dengan undang-undang; tahun 2022 bank sentral menahan inflasi dengan menaikkan bunga."
      ],
      verdict: "Rimanya terasa di efek sesudahnya: harga dan upah naik, lalu penguasa mencoba menahannya. Penyebabnya berbeda. Setelah Black Death pekerja benar-benar langka, sementara inflasi setelah Covid lebih banyak datang dari stimulus dan rantai pasok yang macet.",
      watch: "Setelah guncangan besar, perhatikan inflasi satu sampai dua tahun sesudahnya, bukan hanya saat guncangannya terjadi.",
      units: ["u41", "u3", "u30"]
    },
    {
      id: "war", idea: 5, title: "Wars and Taxes That Stay", icon: "swords",
      line: "Perang butuh uang, pajak 'sementara' lahir, lalu menetap.",
      cause: "Perang menghabiskan uang dalam jumlah besar dan cepat. Negara memungut pajak baru, berutang, dan kalau masih kurang, mencetak uang. Setelah perang selesai, pajak dan utangnya jarang ikut pergi.",
      stages: ["Perangnya", "Cara membiayai", "Yang tertinggal"],
      events: [
        ["Pitt memperkenalkan pajak penghasilan", "Pajak penghasilan pertama Inggris dipungut tahun 1799 untuk membiayai perang melawan Prancis.",
          ["Perang melawan Prancis revolusioner", "Pajak penghasilan baru", "Sempat dihapus dan dipungut lagi, lalu menjadi permanen"],
          "Contoh paling terkenal pajak 'sementara' yang akhirnya menetap.", "Inggris 1799"],
        ["Greenback dicetak untuk Perang Saudara Amerika", "Perang dibiayai uang kertas dan pajak penghasilan pertama Amerika; inflasi di Utara sekitar 80 persen.",
          ["Perang Saudara Amerika", "Uang kertas greenback dan pajak penghasilan", "Sistem bank nasional; penukaran ke emas baru pulih 1879"],
          "Memakai dua alat sekaligus, pajak baru dan uang kertas, tapi berhasil kembali ke emas setelah perang.", "Amerika 1862"],
        ["Amandemen ke-16: Amerika memungut pajak penghasilan", "Pajak penghasilan federal Amerika menjadi sah dan permanen, setahun sebelum Perang Dunia I pecah.",
          ["Belum ada perang; setahun kemudian Perang Dunia I pecah", "Pajak penghasilan federal yang sah", "Menjadi sumber utama penerimaan pemerintah federal"],
          "Pajaknya lahir sebelum perang, tapi Perang Dunia I yang membuat tarifnya melonjak.", "Amerika 1913"],
        ["Perang Dunia I pecah", "Perang total yang dibiayai pajak, utang, dan mesin cetak; berujung hiperinflasi Jerman.",
          ["Perang total di Eropa", "Pajak, utang, dan mesin cetak", "Utang perang, pampasan, lalu hiperinflasi Jerman 1923"],
          "Skala uangnya belum pernah ada sebelumnya, dan pihak yang kalah tak sanggup menanggung tagihannya.", "Perang Dunia I"],
        ["Perang Vietnam", "Belanja perang ikut membuat Amerika defisit, sampai dolar tak bisa lagi ditukar emas tahun 1971.",
          ["Perang di Vietnam", "Defisit anggaran", "Berakhirnya penukaran dolar ke emas (1971)"],
          "Akibatnya bukan hanya utang Amerika, tapi berakhirnya sistem uang dunia yang berbasis emas.", "Vietnam"]
      ],
      same: [
        "Pajak dan utang 'sementara' untuk perang jarang benar-benar hilang.",
        "Kalau pajak dan pinjaman tidak cukup, mesin cetak uang menyusul, dan inflasi mengikuti."
      ],
      diff: [
        "Inggris dan Amerika membiayai perang dengan pajak dan obligasi yang dipercaya pasar; Jerman setelah 1918 kehilangan kepercayaan itu."
      ],
      verdict: "Rimanya kuat di tahap kedua dan ketiga: perang hampir selalu meninggalkan pajak atau utang yang menetap. Bedanya ada pada kepercayaan. Negara yang dipercaya bisa meminjam, sedangkan yang tidak dipercaya akhirnya mencetak uang.",
      watch: "Saat sebuah negara memperbesar belanja perang atau pertahanan, tanyakan dari mana uangnya: pajak, utang, atau bank sentral.",
      units: ["u45", "u6", "u31"]
    },
    {
      id: "leverage", idea: 4, title: "Too Much Leverage", icon: "scale",
      line: "Utang membuat untung kecil jadi besar, dan rugi kecil jadi bencana.",
      cause: "Dengan uang pinjaman, kenaikan harga 10 persen bisa jadi untung berlipat. Tapi penurunan kecil juga bisa menghapus seluruh modal, memaksa penjualan, dan menyeret pemberi pinjaman ikut jatuh.",
      stages: ["Siapa yang berutang", "Untuk apa", "Yang memicu", "Siapa yang ikut menanggung"],
      events: [
        ["Krisis kredit 1772", "Bankir Alexander Fordyce kalah taruhan saham East India Company lalu kabur; sejumlah bank di London tumbang dan kepanikan menjalar ke Skotlandia dan Amsterdam.",
          ["Bankir Alexander Fordyce", "Bertaruh harga saham East India Company akan turun", "Taruhannya kalah, ia kabur", "Bank-bank London dan Skotlandia, termasuk Bank Ayr"],
          "Gagal bayar satu orang menjalar ke bank lain karena mereka saling meminjamkan.", "London 1772"],
        ["Barings, bank tertua Inggris, runtuh karena satu pedagang", "Nick Leeson menyembunyikan kerugian futures indeks saham Jepang sampai bank berumur lebih dari dua abad runtuh.",
          ["Satu pedagang di Singapura", "Futures indeks saham Jepang", "Gempa Kobe menjatuhkan pasar Jepang", "Barings sendiri; ING membelinya seharga 1 pound"],
          "Bukan strategi perusahaan, tapi satu orang yang menyembunyikan kerugian; masalahnya pengawasan.", "Barings 1995"],
        ["LTCM runtuh dan diselamatkan 14 bank", "Peraih Nobel, model canggih, dan utang raksasa; rugi 4,6 miliar dolar dalam kurang dari empat bulan.",
          ["Hedge fund berisi para jenius dan peraih Nobel", "Taruhan kecil yang dianggap pasti, dilipatgandakan dengan utang", "Krisis Rusia 1998", "14 bank diminta menyuntik 3,6 miliar dolar"],
          "Pelakunya justru ahli risiko; modelnya tidak memperhitungkan krisis yang jarang terjadi.", "LTCM 1998"],
        ["Lehman Brothers bangkrut", "Kredit rumah berisiko dikemas dan tersebar ke seluruh dunia; bank berumur 158 tahun bangkrut.",
          ["Bank investasi dan pembeli rumah", "Kredit rumah berisiko yang dikemas menjadi surat berharga", "Harga rumah Amerika turun", "Pembayar pajak, lewat talangan untuk bank-bank lain"],
          "Utangnya tersebar ke seluruh dunia lewat surat berharga, sehingga kerugiannya ada di mana-mana.", "Lehman 2008"],
        ["Bank-bank Islandia runtuh", "Aset tiga bank terbesar sekitar sepuluh kali PDB Islandia; semuanya ambruk dalam seminggu.",
          ["Tiga bank terbesar Islandia", "Ekspansi agresif ke Eropa dengan pinjaman dan tabungan online", "Krisis 2008 menutup akses pinjaman", "Penabung, termasuk di luar negeri; bankirnya diadili"],
          "Banknya terlalu besar untuk diselamatkan negaranya sendiri, dan memang tidak diselamatkan.", "Islandia 2008"],
        ["Archegos runtuh", "Bill Hwang memegang saham raksasa dengan utang dari banyak bank lewat derivatif tersembunyi; sekitar 20 miliar dolar lenyap dalam dua hari.",
          ["Kantor keluarga milik Bill Hwang", "Posisi saham raksasa lewat derivatif", "Satu sahamnya turun, bank menagih jaminan", "Bank-bank rugi lebih dari 10 miliar dolar; Credit Suisse paling parah"],
          "Utangnya tersebar di banyak bank yang tidak tahu seberapa besar posisi totalnya.", "Archegos 2021"],
        ["Evergrande gagal bayar", "Pengembang properti terbesar Tiongkok gagal bayar dengan kewajiban sekitar 300 miliar dolar.",
          ["Pengembang properti terbesar Tiongkok", "Membangun dan membeli lahan dengan pinjaman", "Beijing membatasi utang pengembang (tiga garis merah)", "Pembeli rumah, pemasok, dan ekonomi Tiongkok"],
          "Yang ikut dirugikan termasuk keluarga biasa yang sudah membayar rumah yang belum selesai dibangun.", "Evergrande 2021"]
      ],
      same: [
        "Selama harga naik, utang terlihat seperti kecerdasan.",
        "Gelar dan model matematika tidak melindungi dari utang yang terlalu besar.",
        "Yang ikut menanggung sering pemerintah atau bank lain, bukan hanya peminjamnya."
      ],
      diff: [
        "Islandia membiarkan bank-banknya bangkrut dan mengadili bankirnya; Amerika memilih menalangi bank-bank lain setelah Lehman."
      ],
      verdict: "Rimanya sama dari 1772 sampai 2021: utang besar, satu guncangan kecil, lalu penjualan paksa. Yang berubah adalah alatnya, dari taruhan saham sampai derivatif yang tersembunyi, dan siapa yang akhirnya menanggung: bank lain, penabung, atau pembayar pajak.",
      watch: "Pinjaman untuk membeli saham, kripto dengan leverage, atau paylater untuk investasi: polanya sama, hanya ukurannya kecil.",
      units: ["u44", "u8", "u20"]
    }
  ]
};
