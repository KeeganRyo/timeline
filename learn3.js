// Bab "Wisdom": cara berpikir yang dipakai investor dan pebisnis hebat, pelajaran dari dinasti bisnis,
// dan prinsip yang terus berulang dalam sejarah. Formatnya sama dengan learn2.js (goal dan recap per pelajaran).
// Dimuat setelah learn2.js, jadi file ini menggabungkan dirinya sendiri ke window.LEARN.
window.LEARN3 = [
  {
    id: "u32", title: "Mental Models", icon: "lightbulb",
    desc: "Alat berpikir dari Graham, Buffett, dan Munger: margin of safety, circle of competence, inversion, dan insentif.",
    lessons: [
      { id: "u32l1", title: "Margin of safety", icon: "shield-check",
        goal: "Menjelaskan kenapa investor dan insinyur sama-sama menyisakan ruang untuk salah.",
        recap: ["Margin of safety adalah selisih antara nilai yang kamu perkirakan dan harga yang kamu bayar.", "Tujuannya bukan menebak dengan tepat, tapi tetap selamat saat tebakanmu meleset.", "Prinsip yang sama berlaku untuk dana darurat, cicilan, dan jadwal."],
        steps: [
          { t: "card", title: "Jembatan yang terlalu kuat", art: "shield-check", text: ["Insinyur tidak membangun jembatan yang pas-pasan menahan beban truk terberat. Mereka membangunnya jauh lebih kuat, karena perhitungan bisa salah dan beban bisa lebih berat dari dugaan."], tip: "Selisih kekuatan itu disebut margin of safety: ruang untuk kesalahan yang tidak terlihat." },
          { t: "card", title: "Versi investasi Graham", lead: "Benjamin Graham menyebut margin of safety konsep terpenting dalam investasi.", art: "scale", text: ["Ia menulisnya di bab terakhir The Intelligent Investor."], flow: { s: [["calculator", "Perkirakan nilai sebuah perusahaan.", "key"], ["tag", "Beli hanya kalau harganya jauh di bawah perkiraan itu."], ["shield-check", "Kalau perkiraanmu terlalu optimis, selisihnya masih melindungi.", "good"]] }, see: "The Intelligent Investor terbit" },
          { t: "pick", q: "Menurutmu sebuah saham bernilai Rp1.000. Mana yang memakai margin of safety?", opts: ["Membeli di Rp600", "Membeli di Rp990", "Membeli di Rp1.100 karena sedang naik"], why: "Tebakanmu bisa salah. Kalau nilainya ternyata cuma Rp800, kamu masih aman." },
          { t: "tf", q: "Memakai margin of safety berarti yakin tebakan kita pasti benar.", a: false, why: "Justru sebaliknya. Ruang itu ada karena kita tahu tebakan kita bisa salah." },
          { t: "card", title: "Di luar saham", art: "umbrella", text: ["Margin of safety berlaku di banyak hal:"], list: [["umbrella", "Dana darurat enam bulan", "Untuk hidupmu."], ["wallet", "Cicilan maksimal sepertiga gaji", "Untuk keuanganmu."], ["plane", "Berangkat 30 menit lebih awal", "Ke bandara."]], tip: "Prinsipnya sama: sisakan ruang untuk hal yang tidak terduga." },
          { t: "match", q: "Pasangkan keadaan dengan ruang amannya", pairs: [["Membeli saham", "Beli jauh di bawah nilainya"], ["Uang keluarga", "Dana darurat beberapa bulan"], ["Membangun jembatan", "Jauh lebih kuat dari bebannya"], ["Mengejar pesawat", "Berangkat lebih awal"]], why: "Semuanya sama: sisakan ruang kalau ada yang meleset." },
          { t: "blank", q: "Bagi Graham, hal paling penting saat menanam uang adalah ___.", opts: ["margin of safety", "ikut orang ramai", "utang yang besar"], why: "Utang besar justru menghabiskan ruang amanmu: salah sedikit, ruginya besar." }
        ] },
      { id: "u32l2", title: "Circle of competence dan inversion", icon: "target",
        goal: "Mengenali batas pengetahuan sendiri dan memecahkan masalah dari arah sebaliknya.",
        recap: ["Circle of competence: lebih penting tahu batas pengetahuanmu daripada seberapa luas pengetahuanmu.", "Inversion: tanyakan apa yang pasti membuat gagal, lalu hindari itu.", "Keduanya mengurangi kesalahan besar, bukan mencari kemenangan besar."],
        steps: [
          { t: "card", title: "Lingkaran yang kamu pahami", art: "target", text: ["Warren Buffett dan Charlie Munger hanya berinvestasi di bisnis yang mereka pahami. Mereka menyebutnya circle of competence."], tip: "Ukuran lingkaran itu tidak terlalu penting. Yang penting kamu tahu di mana batasnya, lalu tidak bertaruh besar di luarnya.", ex: "Buffett lama menolak saham teknologi pada akhir 1990-an karena bisnis itu di luar lingkaran yang ia pahami.", see: "Dot-com bubble pecah" },
          { t: "pick", q: "Temanmu mengajakmu menanam uang di usaha yang tidak kamu pahami. Menurut circle of competence, sebaiknya...", opts: ["Pelajari dulu, atau lewatkan", "Ikut saja karena temanmu sudah untung", "Masukkan semua tabunganmu"], why: "Kalau tidak paham, kamu tidak bisa membedakan kesempatan bagus dari jebakan." },
          { t: "card", title: "Balik masalahnya", art: "arrow-up-down", text: ["Munger suka mengutip matematikawan Carl Jacobi: invert, always invert. Daripada bertanya 'bagaimana supaya sukses?', tanyakan 'apa yang pasti membuatku gagal?'"], list: [["hand-coins", "Utang berlebihan"], ["umbrella", "Tidak punya dana darurat"], ["circle-help", "Membeli yang tidak dipahami"], ["users-round", "Panik saat harga turun"]], tip: "Daftar kegagalan biasanya lebih jelas. Hindari semua itu dan peluang suksesmu sudah jauh lebih besar." },
          { t: "tf", q: "Inversion artinya mencari tahu apa yang bisa membuatmu gagal, lalu menghindarinya.", a: true, why: "Menghindari kesalahan besar sering lebih mudah daripada mencari langkah yang hebat." },
          { t: "pick", q: "Kamu mau membuka warung. Mana pertanyaan yang memakai inversion?", opts: ["Apa yang biasanya membuat warung tutup?", "Bagaimana jadi warung terbesar di kota?", "Berapa hasil jualan warung tetangga?"], why: "Uang habis, tempatnya sepi, utang menumpuk. Kalau sudah tahu, semuanya bisa dicegah." },
          { t: "blank", q: "Inversion artinya berpikir secara ___.", opts: ["terbalik", "cepat", "keras"], why: "\"Invert, always invert\" artinya balik, selalu balik. Mulai dari yang tidak kamu inginkan." }
        ] },
      { id: "u32l3", title: "Insentif dan efek lanjutan", icon: "brain",
        goal: "Menebak akibat kedua dari sebuah aturan dengan melihat insentif orang yang terlibat.",
        recap: ["Orang bereaksi terhadap insentif, sering dengan cara yang tidak diduga pembuat aturan.", "Second-order thinking: tanyakan 'lalu apa?' setelah akibat pertama.", "Aturan dengan niat baik bisa memberi hasil sebaliknya kalau insentifnya keliru."],
        steps: [
          { t: "card", title: "Tunjukkan insentifnya", art: "hand-coins", text: ["Munger berkata: tunjukkan insentifnya, akan kutunjukkan hasilnya. Orang cenderung melakukan apa yang dibayar, bukan apa yang diharapkan."], ex: "Tenaga penjual yang dibayar komisi akan mendorong produk berkomisi besar, belum tentu yang terbaik untukmu." },
          { t: "card", title: "Tikus di Hanoi, 1902", art: "triangle-alert", text: ["Pemerintah kolonial Prancis di Hanoi ingin memberantas tikus."], flow: { s: [["coins", "Pemerintah membayar hadiah untuk setiap ekor tikus yang diserahkan.", "key"], ["eye-off", "Warga memotong ekornya saja lalu melepas tikusnya supaya berkembang biak. Ada yang memelihara tikus.", "bad"], ["trending-up", "Jumlah ekor yang diserahkan melonjak, tapi tikusnya tidak berkurang.", "bad"]] } },
          { t: "pick", q: "Apa pelajaran dari hadiah tikus di Hanoi?", opts: ["Yang dibayar ekornya, jadi orang mengejar ekor", "Warga Hanoi tidak suka uang", "Tikus tidak bisa ditangkap"], why: "Orang melakukan yang ada hadiahnya. Ekornya bertambah, tikusnya tidak berkurang." },
          { t: "card", title: "Lalu apa?", art: "route", text: ["Akibat pertama sebuah aturan biasanya terlihat jelas. Second-order thinking bertanya: lalu apa yang terjadi setelahnya?"], flow: { h: "Harga minyak goreng dipatok murah", s: [["smile", "Akibat pertama: konsumen senang.", "good"], ["frown", "Lalu: penjual enggan menjual di harga itu.", "bad"], ["package", "Barang hilang dari rak.", "bad"], ["moon", "Muncul pasar gelap.", "bad"]] }, see: "Larangan ekspor minyak goreng dan CPO" },
          { t: "tf", q: "Aturan yang niatnya baik selalu memberi hasil baik.", a: false, why: "Hasilnya tergantung cara orang menanggapi aturannya, bukan niat pembuatnya." },
          { t: "match", q: "Pasangkan aturan dengan akibat berikutnya", pairs: [["Hadiah untuk tiap ekor tikus", "Orang memelihara tikus"], ["Harga dipatok terlalu murah", "Barangnya hilang dari toko"], ["Penjual dibayar dari tiap barang yang laku", "Mendorong barang yang bayarannya besar"]], why: "Sebelum membuat aturan, tanya dulu: orang akan melakukan apa?" }
        ] }
    ]
  },
  {
    id: "u33", title: "Dynasties & Wealth", icon: "network",
    desc: "Medici, Fugger, Vanderbilt, Rockefeller, Wallenberg, dan Tata: cara kekayaan dibangun, dijaga, dan hilang.",
    lessons: [
      { id: "u33l1", title: "Bankir para raja", icon: "landmark",
        goal: "Menjelaskan kenapa bankir terbesar sejarah justru sering runtuh karena nasabah terbesarnya.",
        recap: ["Medici dan Fugger menjadi kaya dengan meminjamkan uang kepada Paus, raja, dan kaisar.", "Raja tidak bisa digugat; kalau ia gagal bayar, bankirnya yang menanggung.", "Risiko lawan transaksi (counterparty risk) dan konsentrasi debitur adalah pelajaran yang masih berlaku untuk bank modern."],
        steps: [
          { t: "card", title: "Uang membeli kekuasaan", art: "crown", text: ["Bankir para raja bisa ikut menentukan siapa yang berkuasa."], list: [["landmark", "Medici, Firenze", "Didirikan 1397 dan menjadi bankir Paus. Dari uang, Medici mendapat kekuasaan: memimpin Firenze dan melahirkan empat Paus."], ["coins", "Fugger, Augsburg", "Seabad kemudian mengumpulkan lebih dari 500.000 gulden supaya Charles terpilih menjadi Kaisar Karel V."]], see: "Fugger membiayai pemilihan Karel V" },
          { t: "order", q: "Bankir para raja. Urutkan dari yang paling lama", items: ["Bank Medici didirikan", "Medici diusir, Bank Medici runtuh", "Fugger membiayai pemilihan Karel V", "Spanyol gagal bayar, Fugger terpukul"], why: "Medici berdiri 1397 dan runtuh 1494. Fugger membiayai Karel V tahun 1519, lalu terpukul saat Spanyol gagal bayar 1557." },
          { t: "card", title: "Nasabah yang tak bisa digugat", art: "heart-crack", text: ["Meminjamkan ke raja itu berbahaya: raja tidak bisa digugat."], list: [["landmark", "Medici", "Cabang London meminjamkan besar-besaran kepada Raja Edward IV saat Perang Mawar dan merugi 51.533 florin. Tahun 1494 bank itu tamat."], ["coins", "Fugger", "Raja Spanyol Philip II gagal bayar tahun 1557, 1560, dan 1575."]], tip: "Kreditor terbesar raja adalah korban terbesar saat raja menolak bayar.", see: "Spanyol gagal bayar, Fugger terpukul" },
          { t: "pick", q: "Apa yang sama dari jatuhnya Medici dan Fugger?", opts: ["Terlalu banyak meminjami raja yang tidak membayar", "Kalah dari bank digital", "Dilarang berdagang"], why: "Uangnya ditaruh di satu jenis peminjam. Saat peminjam itu ingkar, semuanya ikut jatuh." },
          { t: "tf", q: "Meminjamkan hampir semua uangmu ke satu orang kaya itu aman, karena ia kaya.", a: false, why: "Kalau yang satu itu tidak membayar, habis semua. Karena itu bank sekarang dibatasi untuk satu peminjam." },
          { t: "blank", q: "Counterparty risk artinya risiko orang yang berutang kepadamu tidak ___.", opts: ["membayar", "tersenyum", "belajar"], why: "Tahun 2008 bank-bank saling curiga: siapa yang masih sanggup membayar?" }
        ] },
      { id: "u33l2", title: "Tiga generasi", icon: "hourglass",
        goal: "Membandingkan dinasti yang hartanya habis dengan dinasti yang bertahan lebih dari seabad.",
        recap: ["Banyak budaya punya pepatah bahwa kekayaan jarang bertahan lewat tiga generasi.", "Vanderbilt: harta besar tanpa mesin penghasil dan disiplin habis dalam beberapa dekade.", "Rockefeller, Wallenberg, dan Tata mengunci harta di trust atau yayasan dan memilih pemimpin yang mampu."],
        steps: [
          { t: "card", title: "Pepatah yang sama di mana-mana", art: "hourglass", text: ["Orang Amerika berkata: from shirtsleeves to shirtsleeves in three generations. Dalam bahasa Tionghoa ada pepatah 'kekayaan tidak bertahan lewat tiga generasi'."], flow: { s: [["hammer", "Generasi pertama membangun.", "good"], ["shield-check", "Generasi kedua menjaga."], ["party-popper", "Generasi ketiga sering hanya menikmati, lalu hartanya habis.", "bad"]] } },
          { t: "card", title: "Vanderbilt: dari terkaya ke biasa", art: "trending-down", text: ["Dari keluarga terkaya ke keluarga biasa, dalam beberapa dekade."], flow: { s: [["crown", "1877: Cornelius Vanderbilt wafat sebagai orang terkaya Amerika. Putranya juga, sampai 1885.", "key"], ["house", "Keturunannya membangun rumah-rumah megah di Fifth Avenue dan Newport."], ["trending-down", "Beberapa dekade kemudian rumah-rumah itu dirobohkan atau dijual, dan tidak ada Vanderbilt yang masuk daftar orang terkaya.", "bad"]] }, see: "Grand Central Depot dibuka" },
          { t: "card", title: "Yang bertahan", art: "shield-check", text: ["Beberapa keluarga berhasil menjaga hartanya lintas generasi:"], list: [["lock", "Rockefeller", "Mengunci harta dalam trust keluarga 1934 dan 1952 serta yayasan, dan mendidik anak-anaknya untuk bekerja dan berderma."], ["landmark", "Wallenberg (Swedia)", "Yayasan keluarga mengendalikan perusahaan-perusahaannya lewat holding Investor AB."], ["building-2", "Tata (India)", "Yayasan Tata Trusts memegang sekitar dua pertiga saham Tata Sons."]], tip: "Pemimpinnya dipilih karena mampu, bukan otomatis karena lahir di keluarga itu.", see: "Rockefeller Foundation didirikan" },
          { t: "pick", q: "Apa yang membuat harta sebuah keluarga bertahan sampai cucunya?", opts: ["Ada aturan yang menguncinya, dan anak-anaknya dididik", "Hartanya paling banyak dari awal", "Rumahnya paling megah"], why: "Vanderbilt memulai dengan harta yang sangat besar, tapi habis juga." },
          { t: "tf", q: "Sekitar dua pertiga saham induk Grup Tata di India dimiliki yayasan amal.", a: true, why: "Jadi sebagian untungnya membiayai sekolah dan rumah sakit, dan sahamnya tidak terpecah di antara cucu-cucunya." },
          { t: "match", q: "Pasangkan keluarga dengan cara menjaga hartanya", pairs: [["Rockefeller", "Dikunci dalam trust dan yayasan"], ["Wallenberg", "Yayasannya memegang kendali banyak perusahaan"], ["Tata", "Sebagian besar dimiliki yayasan amal"], ["Vanderbilt", "Dibagi-bagi, lalu habis"]], why: "Yang bertahan mengunci pohonnya. Yang hilang menebangnya." }
        ] },
      { id: "u33l3", title: "Monopoli dan balasannya", icon: "scale",
        goal: "Menjelaskan bagaimana kekuasaan ekonomi yang terlalu besar memancing aturan baru.",
        recap: ["Standard Oil menguasai sekitar 90 persen pengilangan minyak Amerika, lalu dipecah Mahkamah Agung tahun 1911.", "Peran J. P. Morgan sebagai penyelamat Panik 1907 meyakinkan Amerika membentuk The Fed.", "Glass–Steagall memaksa House of Morgan dipecah: kekuasaan yang besar mengundang aturan."],
        steps: [
          { t: "card", title: "Terlalu besar untuk dibiarkan", lead: "Rockefeller membesarkan Standard Oil lewat efisiensi, tarif rahasia, dan membeli pesaing.", art: "crown", text: ["Potongan tarif rahasianya didapat dari perusahaan kereta, dan pesaing yang dibeli adalah yang kalah bersaing."], flow: { s: [["crown", "Puncaknya, Standard Oil menguasai sekitar 90 persen pengilangan minyak Amerika.", "key"], ["gavel", "1911: Mahkamah Agung memerintahkan Standard Oil dipecah."], ["trending-up", "Ironisnya, nilai saham pecahannya naik dan Rockefeller makin kaya."]] }, see: "Standard Oil dipecah" },
          { t: "card", title: "Satu orang menyelamatkan sistem", art: "landmark", text: ["Saat Panik 1907, Amerika belum punya bank sentral."], flow: { s: [["users-round", "Panik 1907: bank-bank goyah.", "bad"], ["library", "J. P. Morgan mengumpulkan para bankir di perpustakaannya dan menalangi bank-bank itu.", "key"], ["landmark", "Publik sadar sistem keuangan tidak boleh bergantung pada satu bankir swasta. Enam tahun kemudian The Fed dibentuk.", "good"]] }, post: ["Setelah krisis 1929, undang-undang Glass–Steagall (1933) memisahkan bank simpanan dari investment banking. Karena itu J.P. Morgan & Co. dipecah, dan Morgan Stanley lahir tahun 1935."], see: "Panik 1907 dan J. P. Morgan" },
          { t: "order", q: "Monopoli, krisis, dan aturan baru. Urutkan dari yang paling lama", items: ["Standard Oil didirikan", "Panik 1907 dan J. P. Morgan", "Standard Oil dipecah", "Bank sentral Amerika (The Fed) dibentuk", "Morgan Stanley lahir dari pemisahan bank"], why: "Standard Oil 1870, Panik 1907, Standard Oil dipecah 1911, The Fed 1913, Morgan Stanley 1935." },
          { t: "pick", q: "Tahun 1907 J. P. Morgan menolong bank-bank. Kenapa sesudahnya Amerika malah membuat bank sentral?", opts: ["Terlalu bahaya kalau bergantung pada satu orang", "Morgan bangkrut setelah menolong", "Morgan masuk penjara"], why: "Bagaimana kalau lain kali ia tidak mau, atau tidak sanggup?" },
          { t: "tf", q: "Setelah Standard Oil dipecah, Rockefeller jadi jauh lebih miskin.", a: false, why: "Harga saham pecahannya malah naik, dan ia punya saham di semuanya." },
          { t: "blank", q: "Tahun 1933 undang-undang Glass-Steagall memisahkan bank tempat menabung dari bank yang menjual ___.", opts: ["saham dan obligasi", "makanan", "minyak"], why: "Karena aturan ini bank milik J. P. Morgan dipecah, dan lahirlah Morgan Stanley tahun 1935." }
        ] },
      { id: "u33l4", title: "Bisnis mal", icon: "store",
        goal: "Menjelaskan dari mana pengembang mal mendapat uang, dan kenapa konglomerat properti suka membangun superblok.",
        recap: ["Pengembang mal mendapat uang terutama dari sewa toko, jadi pemasukannya berulang setiap bulan selama mal ramai.", "Penyewa jangkar seperti department store dan bioskop mendatangkan pengunjung untuk toko-toko kecil.", "Proyek mal butuh utang besar dan waktu lama, sehingga krisis bisa menghentikannya bertahun-tahun; pengembang yang kuat membeli proyek macet itu."],
        steps: [
          { t: "card", title: "Menjual ramai, bukan barang", art: "store", text: ["Pemilik mal jarang menjual barang sendiri. Mereka menyewakan ruang kepada toko, restoran, dan bioskop, lalu menerima sewa setiap bulan. Toko mau membayar mahal karena mal ramai.", "Karena itu mal butuh penyewa jangkar yang menarik pengunjung."], ex: "Metro Department Store membuka toko pertamanya di Pondok Indah Mall tahun 1991, dan Lippo Supermal dibuka dengan Walmart, JC Penney, Matahari, dan Cinema 21.", see: "Pondok Indah Mall dibuka" },
          { t: "pick", q: "Dari mana uang pemilik mal terutama datang?", opts: ["Sewa dari toko dan restoran", "Menjual barang di semua tokonya", "Tiket masuk pengunjung"], why: "Pengunjung masuk gratis. Toko yang membayar, karena malnya ramai." },
          { t: "card", title: "Superblok", art: "building-2", text: ["Mal tidak berdiri sendiri, tapi dikelilingi tempat orang tinggal dan bekerja."], list: [["building-2", "Pakuwon, Surabaya", "Membangun Tunjungan Plaza sejak 1986 dan terus menambah gedung sampai TP6 tahun 2017, dikelilingi hotel, kantor, dan apartemen."], ["house", "Summarecon, Kelapa Gading", "Membangun perumahan, lalu mal di tengahnya."]], post: ["Di Jakarta, mal besar juga punya grup di baliknya. Grup Mulia membuka Mal Taman Anggrek tahun 1996. Tahun 2006 Agung Podomoro membuka Senayan City, dan Djarum membuka Grand Indonesia."], tip: "Penghuni menjadi pengunjung mal, dan mal menaikkan harga rumah di sekitarnya.", see: "Tunjungan Plaza dibuka" },
          { t: "order", q: "Dari toserba pertama sampai mal superblok. Urutkan dari yang paling lama", items: ["Sarinah, toserba pertama Indonesia, dibuka", "Plaza Indonesia dibuka", "Mal Taman Anggrek dibuka", "Grand Indonesia dibuka"], why: "Sarinah 1966, Plaza Indonesia 1990, Mal Taman Anggrek 1996, Grand Indonesia 2006." },
          { t: "card", title: "Krisis dan proyek macet", art: "trending-down", text: ["Krisis 1997 menghentikan banyak proyek."], list: [["building-2", "Plaza Indonesia", "Perluasannya terhenti sembilan tahun."], ["building-2", "Kota Kasablanka", "Proyeknya terbengkalai hampir sepuluh tahun sampai diambil alih Pakuwon."], ["flame", "Lippo Supermal", "Mal terbesar di Indonesia saat dibuka tahun 1995, dijarah dan dibakar pada Mei 1998."]], see: "Kota Kasablanka dibuka" },
          { t: "tf", q: "Pemilik mal tidak pernah menjual malnya.", a: false, why: "Kadang dijual kalau butuh uang tunai. Agung Podomoro menjual 85% Central Park seharga Rp4,53 triliun tahun 2022." },
          { t: "match", q: "Pasangkan mal dengan grup di baliknya", pairs: [["Grand Indonesia", "Djarum"], ["Mal Taman Anggrek", "Grup Mulia"], ["Senayan City", "Agung Podomoro"], ["Mal Kelapa Gading", "Summarecon"]], why: "Mal besar di Jakarta hampir selalu punya grup properti atau konglomerat di baliknya." },
          { t: "blank", q: "Toko besar yang mendatangkan pengunjung ke mal disebut penyewa ___.", opts: ["jangkar", "harian", "gelap"], why: "Seperti jangkar kapal: ia yang membuat semuanya tetap di tempat." }
        ] }
    ]
  },
  {
    id: "u34", title: "Timeless Principles", icon: "history",
    desc: "Prinsip yang terus berulang: compounding, Mr. Market, dan kenapa 'kali ini berbeda' hampir selalu salah.",
    lessons: [
      { id: "u34l1", title: "Compounding di segala hal", icon: "trending-up",
        goal: "Menjelaskan kenapa hasil kecil yang konsisten mengalahkan hasil besar yang sesekali.",
        recap: ["Compounding: hasil ikut menghasilkan, sehingga pertumbuhan makin cepat seiring waktu.", "Waktu adalah bahan terpenting; memulai lebih awal lebih penting daripada memulai dengan banyak uang.", "Compounding juga berlaku untuk ilmu, kebiasaan, reputasi, dan utang."],
        steps: [
          { t: "card", title: "Bola salju", art: "sprout", text: ["Itulah compounding: hasil ikut menghasilkan."], calc: { h: "Rp10 juta tumbuh 10 persen setahun", rows: [["Setelah 10 tahun", "≈ Rp26 juta", "up"], ["Setelah 20 tahun", "≈ Rp67 juta", "up"], ["Setelah 30 tahun", "≈ Rp175 juta", "up good"]], note: "Sepuluh tahun terakhir menambah sekitar Rp108 juta, lebih banyak daripada dua puluh tahun pertama (sekitar Rp57 juta)." }, tip: "Ingat Aturan 72: 72 dibagi persen bunga per tahun kira-kira sama dengan jumlah tahun sampai uang menjadi dua kali lipat." },
          { t: "pick", q: "Uangmu tumbuh 10 persen setahun. Pakai Aturan 72, kira-kira kapan jadi dua kali lipat?", opts: ["Sekitar 7 tahun", "Tepat 10 tahun", "Sekitar 20 tahun"], why: "72 dibagi 10 = 7,2 tahun." },
          { t: "card", title: "Kutipan palsu, pelajaran asli", art: "quote", text: ["Banyak orang mengutip Einstein yang katanya menyebut bunga majemuk keajaiban dunia kedelapan. Tidak ada bukti Einstein pernah mengatakannya."], tip: "Pelajarannya tetap benar, dan ada pelajaran tambahan: periksa sumber sebelum mempercayai kutipan, terutama di media sosial." },
          { t: "tf", q: "Utang kartu kredit juga bisa membesar seperti bola salju.", a: true, why: "Bunga yang tidak dibayar ikut dikenai bunga lagi. Bola saljunya menggelinding ke arahmu." },
          { t: "match", q: "Pasangkan hal dengan cara tumbuhnya", pairs: [["Uang", "Bunganya ikut menghasilkan bunga"], ["Ilmu", "Satu buku membuat buku berikutnya lebih mudah"], ["Kepercayaan orang", "Satu janji ditepati, lebih banyak yang percaya"], ["Utang", "Bunga yang tidak dibayar ikut dikenai bunga"]], why: "Bukan cuma uang. Apa pun yang hasilnya ikut menghasilkan akan tumbuh makin cepat." },
          { t: "blank", q: "Yang paling penting supaya bola salju uangmu jadi besar adalah ___.", opts: ["waktu", "keberuntungan", "keberanian"], why: "Mulai lebih awal dengan sedikit sering mengalahkan mulai terlambat dengan banyak." }
        ] },
      { id: "u34l2", title: "Mr. Market", icon: "brain",
        goal: "Memakai perumpamaan Mr. Market untuk tetap tenang saat harga naik turun.",
        recap: ["Mr. Market adalah perumpamaan Graham untuk pasar yang moody: kadang terlalu optimis, kadang terlalu pesimis.", "Harga hari ini adalah tawaran, bukan perintah; kamu boleh menolak.", "Peluang terbaik sering muncul saat orang lain paling takut."],
        steps: [
          { t: "card", title: "Rekan bisnis yang moody", art: "brain", text: ["Graham membayangkan kamu punya rekan bisnis bernama Mr. Market. Setiap hari ia menawarkan untuk membeli bagianmu atau menjual bagiannya."], vs: { a: ["smile", "Saat senang", "Ia menawar sangat mahal."], b: ["frown", "Saat sedih", "Ia menjual sangat murah."] }, tip: "Kamu tidak wajib menanggapinya. Manfaatkan suasana hatinya, jangan ikut terbawa.", see: "The Intelligent Investor terbit" },
          { t: "pick", q: "Mr. Market panik. Ia menjual saham perusahaan bagus 40 persen lebih murah dari nilainya. Menurut Graham, ini...", opts: ["Kesempatan, bukan alasan ikut panik", "Tanda harus cepat-cepat menjual", "Bukti perusahaannya akan bangkrut"], why: "Harganya turun karena suasana hati, bukan karena perusahaannya memburuk. Itu seperti diskon." },
          { t: "card", title: "Takut saat orang lain serakah", art: "shield-check", text: ["Buffett menulis: takutlah saat orang lain serakah, dan serakahlah saat orang lain takut. Dua contoh orang yang membeli saat dunia panik:"], list: [["swords", "John Templeton, 1939", "Saat Perang Dunia II pecah, meminjam uang untuk membeli saham setiap perusahaan Amerika yang harganya di bawah 1 dolar."], ["landmark", "Warren Buffett, 2008", "Delapan hari setelah Lehman bangkrut, menanam 5 miliar dolar di Goldman Sachs."]], see: "Buffett menanam 5 miliar dolar di Goldman Sachs" },
          { t: "tf", q: "Harga saham hari ini selalu sama dengan nilai perusahaan yang sebenarnya.", a: false, why: "Harga ikut suasana hati orang hari itu. Bisa jauh lebih tinggi atau lebih rendah." },
          { t: "order", q: "Urutkan saat-saat pasar paling takut ini dari yang paling lama", items: ["Templeton membeli semua saham di bawah 1 dolar", "Black Monday", "Buffett menanam 5 miliar dolar di Goldman Sachs"], why: "Templeton 1939, Black Monday 1987, Buffett di Goldman Sachs 2008. Ketiganya membeli saat orang lain panik." },
          { t: "blank", q: "Teman bayangan Graham yang suasana hatinya naik turun bernama Mr. ___.", opts: ["Market", "Money", "Monopoly"], why: "Graham menulisnya di The Intelligent Investor, buku yang mengubah cara pikir Buffett." }
        ] },
      { id: "u34l3", title: "Kali ini berbeda?", icon: "repeat-2",
        goal: "Mengenali pola gelembung yang berulang dari tulip sampai dot-com.",
        recap: ["Setiap gelembung disertai cerita kenapa 'kali ini berbeda'.", "Polanya mirip: hal baru yang nyata, uang mudah, harga naik, semua orang ikut, lalu pecah.", "Sejarah tidak berulang persis, tapi berima: mengenali iramanya membantu tidak ikut terseret."],
        steps: [
          { t: "card", title: "Empat kata paling mahal", lead: "Reinhart dan Rogoff menamai buku sejarah krisis mereka This Time Is Different.", art: "repeat-2", text: ["Bukunya membahas delapan abad krisis keuangan. Judulnya berarti 'kali ini berbeda'."], tip: "Judulnya menyindir: setiap kali gelembung terbentuk, orang yakin aturan lama tidak berlaku lagi." },
          { t: "order", q: "Urutkan gelembung ini dari yang paling lama", items: ["Tulip mania pecah di Belanda", "South Sea Bubble pecah", "Crash Wall Street dan awal Great Depression", "Dot-com bubble pecah"], why: "Tulip 1637, South Sea 1720, crash Wall Street 1929, dot-com 2000. Gelembung berulang setiap beberapa generasi, saat orang lupa pelajaran sebelumnya." },
          { t: "card", title: "Irama yang sama", lead: "Tulip, South Sea, radio, internet: barangnya berbeda, iramanya sama.", art: "audio-waveform", text: ["Tulip di Belanda, saham South Sea di London, saham radio 1920-an, dan saham internet 1990-an: harganya naik gila-gilaan, lalu jatuh."], flow: { s: [["sparkles", "Ada hal baru yang memang menarik.", "key"], ["hand-coins", "Uang pinjaman mudah."], ["trending-up", "Harga naik."], ["users", "Orang yang tadinya ragu ikut masuk karena takut ketinggalan."], ["trending-down", "Harga ambruk lebih cepat daripada naiknya.", "bad"]] }, see: "South Sea Bubble pecah" },
          { t: "pick", q: "Mana tanda gelembung yang paling sering muncul?", opts: ["Orang yang tidak paham ikut membeli karena takut ketinggalan", "Harga naik pelan-pelan", "Banyak orang menabung di bank"], why: "Kalau orang membeli hanya karena harganya naik, harganya jatuh begitu pembeli baru habis." },
          { t: "tf", q: "Internet mengubah dunia, tapi banyak saham internet tahun 1999 tetap jatuh sampai hampir nol.", a: true, why: "Idenya bagus, tapi harganya kemahalan. Dua hal itu berbeda." },
          { t: "blank", q: "Sejarah tidak berulang persis, tapi ___.", opts: ["berima", "berhenti", "menghilang"], why: "Seperti lagu: katanya beda, nadanya mirip. Contohnya ada di tab History, bagian History Rhymes." }
        ] }
    ]
  }
];

window.LEARN3_WHY = {
  u32l1: "Semua orang pernah salah menaksir: harga, waktu, kemampuan. Margin of safety membuatmu tetap selamat saat taksiranmu meleset.",
  u32l2: "Kerugian terbesar biasanya datang dari hal yang tidak kita pahami. Dua alat ini membantumu tahu kapan harus bilang tidak.",
  u32l3: "Aturan kantor, sekolah, dan pemerintah sering memberi hasil yang aneh. Melihat insentifnya membuatmu bisa menebak hasil itu lebih dulu.",
  u33l1: "Bank, koperasi, dan dirimu sendiri bisa rugi karena satu peminjam besar gagal bayar. Medici dan Fugger mengalaminya lebih dulu.",
  u33l2: "Membangun kekayaan itu sulit, menjaganya lintas generasi lebih sulit lagi. Pelajaran ini menunjukkan apa yang membedakan keluarga yang bertahan.",
  u33l4: "Hampir semua orang Indonesia di kota besar pernah ke mal. Pelajaran ini menunjukkan siapa yang mendapat uang dari kunjunganmu, dan kenapa konglomerat berlomba membangunnya.",
  u33l3: "Perusahaan raksasa hari ini, dari platform digital sampai bank, menghadapi pertanyaan yang sama dengan Standard Oil seabad lalu.",
  u34l1: "Kebiasaan kecil yang konsisten, di uang maupun ilmu, menentukan posisimu 20 tahun lagi lebih dari satu keputusan besar.",
  u34l2: "Harga saham, kripto, dan properti akan naik turun sepanjang hidupmu. Perumpamaan ini membantumu tidak menjual di saat paling buruk.",
  u34l3: "Gelembung berikutnya pasti datang dengan nama baru. Kalau mengenali iramanya, kamu tidak ikut membeli di puncak."
};

(function () {
  const L = window.LEARN; if (!L || !window.LEARN3) return;
  L.meta = L.meta || {};
  for (const u of window.LEARN3) {
    for (const l of u.lessons) {
      if (l.goal || l.recap) L.meta[l.id] = { ...(L.meta[l.id] || {}), goal: l.goal, recap: l.recap };
      delete l.goal; delete l.recap;
    }
    u.level = { u32: 2, u33: 2, u34: 1 }[u.id];
    if (!L.units.some(x => x.id === u.id)) L.units.push(u);
  }
  for (const [id, w] of Object.entries(window.LEARN3_WHY)) (L.meta[id] = L.meta[id] || {}).why = w;
  L.chapters = L.chapters || [];
  if (!L.chapters.some(c => c.id === "b7")) L.chapters.push({ id: "b7", title: "Wisdom", icon: "lightbulb", after: ["b1"],
    desc: "Cara berpikir yang tidak lekang waktu: mental models para investor besar, pelajaran dari dinasti bisnis, dan prinsip yang terus berulang dalam sejarah.",
    units: ["u34", "u32", "u33"] });
})();
