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
          { t: "card", title: "Versi investasi Graham", lead: "Benjamin Graham menyebut margin of safety konsep terpenting dalam investasi.", art: "scale", text: ["Benjamin Graham menyebut margin of safety sebagai konsep paling penting dalam investasi, di bab terakhir The Intelligent Investor."], flow: { s: [["calculator", "Perkirakan nilai sebuah perusahaan.", "key"], ["tag", "Beli hanya kalau harganya jauh di bawah perkiraan itu."], ["shield-check", "Kalau perkiraanmu terlalu optimis, selisihnya masih melindungi.", "good"]] }, see: "The Intelligent Investor terbit" },
          { t: "pick", q: "Kamu menaksir nilai sebuah saham Rp1.000. Mana yang paling sesuai prinsip margin of safety?", opts: ["Membeli di Rp600", "Membeli di Rp990 karena sudah di bawah nilai", "Membeli di Rp1.100 karena sedang naik"], why: "Taksiranmu bisa salah. Membeli jauh di bawah nilai memberi ruang kalau ternyata nilainya cuma Rp800." },
          { t: "tf", q: "Margin of safety berarti kita yakin taksiran kita pasti benar.", a: false, why: "Justru sebaliknya: margin of safety ada karena kita mengakui taksiran bisa salah." },
          { t: "card", title: "Di luar saham", art: "umbrella", text: ["Margin of safety berlaku di banyak hal:"], list: [["umbrella", "Dana darurat enam bulan", "Untuk hidupmu."], ["wallet", "Cicilan maksimal sepertiga gaji", "Untuk keuanganmu."], ["plane", "Berangkat 30 menit lebih awal", "Ke bandara."]], tip: "Prinsipnya sama: sisakan ruang untuk hal yang tidak terduga." },
          { t: "match", q: "Pasangkan situasi dengan margin of safety-nya", pairs: [["Investasi saham", "Beli jauh di bawah nilai wajar"], ["Keuangan rumah tangga", "Dana darurat beberapa bulan"], ["Membangun jembatan", "Kekuatan berlipat dari beban"], ["Mengejar pesawat", "Berangkat lebih awal"]], why: "Margin of safety adalah ruang untuk salah. Prinsipnya sama di investasi, keuangan rumah tangga, sampai mengejar pesawat." },
          { t: "blank", q: "Graham menyebut ___ sebagai konsep paling penting dalam investasi.", opts: ["margin of safety", "momentum", "leverage"], why: "Leverage justru memperkecil ruang untuk salah: rugi kecil bisa menjadi besar." }
        ] },
      { id: "u32l2", title: "Circle of competence dan inversion", icon: "target",
        goal: "Mengenali batas pengetahuan sendiri dan memecahkan masalah dari arah sebaliknya.",
        recap: ["Circle of competence: lebih penting tahu batas pengetahuanmu daripada seberapa luas pengetahuanmu.", "Inversion: tanyakan apa yang pasti membuat gagal, lalu hindari itu.", "Keduanya mengurangi kesalahan besar, bukan mencari kemenangan besar."],
        steps: [
          { t: "card", title: "Lingkaran yang kamu pahami", art: "target", text: ["Warren Buffett dan Charlie Munger hanya berinvestasi di bisnis yang mereka pahami. Mereka menyebutnya circle of competence."], tip: "Ukuran lingkaran itu tidak terlalu penting. Yang penting kamu tahu di mana batasnya, lalu tidak bertaruh besar di luarnya.", ex: "Buffett lama menolak saham teknologi pada akhir 1990-an karena bisnis itu di luar lingkaran yang ia pahami.", see: "Dot-com bubble pecah" },
          { t: "pick", q: "Temanmu menawarkan investasi kripto yang tidak kamu pahami cara kerjanya. Menurut prinsip circle of competence, sebaiknya...", opts: ["Pelajari dulu atau lewatkan, jangan bertaruh besar", "Ikut saja karena temanmu sudah untung", "Masukkan semua tabungan supaya untung maksimal"], why: "Di luar lingkaranmu, kamu tidak bisa membedakan peluang bagus dari jebakan." },
          { t: "card", title: "Balik masalahnya", art: "arrow-up-down", text: ["Munger suka mengutip matematikawan Carl Jacobi: invert, always invert. Daripada bertanya 'bagaimana supaya sukses?', tanyakan 'apa yang pasti membuatku gagal?'"], list: [["hand-coins", "Utang berlebihan"], ["umbrella", "Tidak punya dana darurat"], ["circle-help", "Membeli yang tidak dipahami"], ["users-round", "Panik saat harga turun"]], tip: "Daftar kegagalan biasanya lebih jelas. Hindari semua itu dan peluang suksesmu sudah jauh lebih besar." },
          { t: "tf", q: "Inversion berarti memikirkan apa yang bisa membuat gagal, lalu menghindarinya.", a: true, why: "Menghindari kesalahan besar sering lebih mudah daripada mencari langkah jenius." },
          { t: "pick", q: "Mana pertanyaan yang memakai cara berpikir inversion untuk usaha kecil?", opts: ["Apa saja yang biasanya membuat warung tutup dalam setahun?", "Bagaimana caranya jadi warung terbesar di kota?", "Berapa omzet warung tetangga?"], why: "Daftar penyebab gagal (modal habis, lokasi sepi, utang supplier) bisa langsung dicegah satu per satu." },
          { t: "blank", q: "Munger meringkas inversion dengan kutipan Jacobi: invert, always ___.", opts: ["invert", "invest", "improve"], why: "Banyak masalah lebih mudah dipecahkan dari belakang." }
        ] },
      { id: "u32l3", title: "Insentif dan efek lanjutan", icon: "brain",
        goal: "Menebak akibat kedua dari sebuah aturan dengan melihat insentif orang yang terlibat.",
        recap: ["Orang bereaksi terhadap insentif, sering dengan cara yang tidak diduga pembuat aturan.", "Second-order thinking: tanyakan 'lalu apa?' setelah akibat pertama.", "Aturan dengan niat baik bisa memberi hasil sebaliknya kalau insentifnya keliru."],
        steps: [
          { t: "card", title: "Tunjukkan insentifnya", art: "hand-coins", text: ["Munger berkata: tunjukkan insentifnya, akan kutunjukkan hasilnya. Orang cenderung melakukan apa yang dibayar, bukan apa yang diharapkan."], ex: "Tenaga penjual yang dibayar komisi akan mendorong produk berkomisi besar, belum tentu yang terbaik untukmu." },
          { t: "card", title: "Tikus di Hanoi, 1902", art: "triangle-alert", text: ["Pemerintah kolonial Prancis di Hanoi ingin memberantas tikus."], flow: { s: [["coins", "Pemerintah membayar hadiah untuk setiap ekor tikus yang diserahkan.", "key"], ["eye-off", "Warga memotong ekornya saja lalu melepas tikusnya supaya berkembang biak. Ada yang memelihara tikus.", "bad"], ["trending-up", "Jumlah ekor yang diserahkan melonjak, tapi tikusnya tidak berkurang.", "bad"]] } },
          { t: "pick", q: "Apa pelajaran dari hadiah tikus di Hanoi?", opts: ["Yang diukur dan dibayar adalah ekornya, jadi orang mengejar ekor, bukan memberantas tikus", "Warga Hanoi tidak suka uang", "Tikus tidak bisa diberantas"], why: "Insentif menempel pada ukuran yang mudah dicurangi. Hasilnya, ukuran membaik tapi tujuan tidak tercapai." },
          { t: "card", title: "Lalu apa?", art: "route", text: ["Akibat pertama sebuah aturan biasanya terlihat jelas. Second-order thinking bertanya: lalu apa yang terjadi setelahnya?"], flow: { h: "Harga minyak goreng dipatok murah", s: [["smile", "Akibat pertama: konsumen senang.", "good"], ["frown", "Lalu: penjual enggan menjual di harga itu.", "bad"], ["package", "Barang hilang dari rak.", "bad"], ["moon", "Muncul pasar gelap.", "bad"]] }, see: "Larangan ekspor minyak goreng dan CPO" },
          { t: "tf", q: "Aturan yang niatnya baik selalu memberi hasil baik.", a: false, why: "Hasil ditentukan oleh bagaimana orang bereaksi terhadap insentif, bukan oleh niat pembuat aturan." },
          { t: "match", q: "Pasangkan aturan dengan akibat lanjutannya", pairs: [["Hadiah per ekor tikus", "Orang memelihara tikus"], ["Harga dipatok di bawah pasar", "Barang langka, pasar gelap"], ["Penjual dibayar komisi", "Produk berkomisi besar didorong"], ["Bunga tabungan dijamin terlalu tinggi", "Bank berani mengambil risiko besar"]], why: "Insentif mengubah perilaku, sering ke arah yang tidak dimaksud pembuat aturannya." }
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
          { t: "pick", q: "Apa kesamaan runtuhnya Medici dan terpukulnya Fugger?", opts: ["Terlalu banyak meminjamkan kepada penguasa yang akhirnya tidak membayar", "Kalah bersaing dengan bank digital", "Dilarang berdagang oleh Gereja"], why: "Konsentrasi pinjaman pada satu jenis nasabah yang kuat tapi tak bisa ditagih adalah risiko yang mematikan." },
          { t: "tf", q: "Meminjamkan sebagian besar uang kepada satu nasabah besar mengurangi risiko karena nasabahnya kuat.", a: false, why: "Satu nasabah besar berarti satu titik gagal. Bank modern dibatasi aturan batas maksimum pemberian kredit karena alasan ini." },
          { t: "blank", q: "Risiko bahwa pihak yang berutang kepadamu tidak membayar disebut counterparty ___.", opts: ["risk", "return", "rate"], why: "Counterparty risk muncul lagi di krisis 2008, saat bank tak tahu siapa yang masih sanggup membayar." }
        ] },
      { id: "u33l2", title: "Tiga generasi", icon: "hourglass",
        goal: "Membandingkan dinasti yang hartanya habis dengan dinasti yang bertahan lebih dari seabad.",
        recap: ["Banyak budaya punya pepatah bahwa kekayaan jarang bertahan lewat tiga generasi.", "Vanderbilt: harta besar tanpa mesin penghasil dan disiplin habis dalam beberapa dekade.", "Rockefeller, Wallenberg, dan Tata mengunci harta di trust atau yayasan dan memilih pemimpin yang mampu."],
        steps: [
          { t: "card", title: "Pepatah yang sama di mana-mana", art: "hourglass", text: ["Orang Amerika berkata: from shirtsleeves to shirtsleeves in three generations. Dalam bahasa Tionghoa ada pepatah 'kekayaan tidak bertahan lewat tiga generasi'."], flow: { s: [["hammer", "Generasi pertama membangun.", "good"], ["shield-check", "Generasi kedua menjaga."], ["party-popper", "Generasi ketiga sering hanya menikmati, lalu hartanya habis.", "bad"]] } },
          { t: "card", title: "Vanderbilt: dari terkaya ke biasa", art: "trending-down", text: ["Dari keluarga terkaya ke keluarga biasa, dalam beberapa dekade."], flow: { s: [["crown", "1877: Cornelius Vanderbilt wafat sebagai orang terkaya Amerika. Putranya juga, sampai 1885.", "key"], ["house", "Keturunannya membangun rumah-rumah megah di Fifth Avenue dan Newport."], ["trending-down", "Beberapa dekade kemudian rumah-rumah itu dirobohkan atau dijual, dan tidak ada Vanderbilt yang masuk daftar orang terkaya.", "bad"]] }, see: "Grand Central Depot dibuka" },
          { t: "card", title: "Yang bertahan", art: "shield-check", text: ["Beberapa keluarga berhasil menjaga hartanya lintas generasi:"], list: [["lock", "Rockefeller", "Mengunci harta dalam trust keluarga 1934 dan 1952 serta yayasan, dan mendidik anak-anaknya untuk bekerja dan berderma."], ["landmark", "Wallenberg (Swedia)", "Yayasan keluarga mengendalikan perusahaan-perusahaannya lewat holding Investor AB."], ["building-2", "Tata (India)", "Yayasan Tata Trusts memegang sekitar dua pertiga saham Tata Sons."]], tip: "Pemimpinnya dipilih karena mampu, bukan otomatis karena lahir di keluarga itu.", see: "Rockefeller Foundation didirikan" },
          { t: "pick", q: "Apa yang paling membedakan dinasti yang bertahan dengan yang hartanya habis?", opts: ["Harta dikunci dalam struktur (trust, yayasan) dan pewaris dididik serta diseleksi", "Jumlah harta awal yang lebih besar", "Rumah yang lebih megah"], why: "Vanderbilt justru memulai dengan harta sangat besar. Strukturnya dan budaya keluarganya yang menentukan." },
          { t: "tf", q: "Sekitar dua pertiga saham Tata Sons, induk Grup Tata, dimiliki yayasan amal keluarga Tata.", a: true, why: "Karena itu laba Grup Tata ikut membiayai pendidikan dan kesehatan, dan sahamnya tidak terpecah di antara ahli waris." },
          { t: "match", q: "Pasangkan keluarga dengan cara menjaga hartanya", pairs: [["Rockefeller", "Trust keluarga dan yayasan"], ["Wallenberg", "Holding Investor AB"], ["Tata", "Tata Trusts memegang mayoritas Tata Sons"], ["Vanderbilt", "Dibagi lalu dihabiskan"]], why: "Yang bertahan mengunci hartanya dalam struktur. Yang hilang membagi-bagi lalu menghabiskannya." }
        ] },
      { id: "u33l3", title: "Monopoli dan balasannya", icon: "scale",
        goal: "Menjelaskan bagaimana kekuasaan ekonomi yang terlalu besar memancing aturan baru.",
        recap: ["Standard Oil menguasai sekitar 90 persen pengilangan minyak Amerika, lalu dipecah Mahkamah Agung tahun 1911.", "Peran J. P. Morgan sebagai penyelamat Panik 1907 meyakinkan Amerika membentuk The Fed.", "Glass–Steagall memaksa House of Morgan dipecah: kekuasaan yang besar mengundang aturan."],
        steps: [
          { t: "card", title: "Terlalu besar untuk dibiarkan", lead: "Rockefeller membesarkan Standard Oil lewat efisiensi, tarif rahasia, dan membeli pesaing.", art: "crown", text: ["Rockefeller membangun Standard Oil lewat efisiensi, potongan tarif rahasia dengan perusahaan kereta, dan membeli pesaing yang kalah."], flow: { s: [["crown", "Puncaknya, Standard Oil menguasai sekitar 90 persen pengilangan minyak Amerika.", "key"], ["gavel", "1911: Mahkamah Agung memerintahkan Standard Oil dipecah."], ["trending-up", "Ironisnya, nilai saham pecahannya naik dan Rockefeller makin kaya."]] }, see: "Standard Oil dipecah" },
          { t: "card", title: "Satu orang menyelamatkan sistem", art: "landmark", text: ["Saat Panik 1907, Amerika belum punya bank sentral."], flow: { s: [["users-round", "Panik 1907: bank-bank goyah.", "bad"], ["library", "J. P. Morgan mengumpulkan para bankir di perpustakaannya dan menalangi bank-bank itu.", "key"], ["landmark", "Publik sadar sistem keuangan tidak boleh bergantung pada satu bankir swasta. Enam tahun kemudian The Fed dibentuk.", "good"]] }, post: ["Setelah krisis 1929, undang-undang Glass–Steagall (1933) memisahkan bank simpanan dari investment banking. Karena itu J.P. Morgan & Co. dipecah, dan Morgan Stanley lahir tahun 1935."], see: "Panik 1907 dan J. P. Morgan" },
          { t: "order", q: "Monopoli, krisis, dan aturan baru. Urutkan dari yang paling lama", items: ["Standard Oil didirikan", "Panik 1907 dan J. P. Morgan", "Standard Oil dipecah", "Bank sentral Amerika (The Fed) dibentuk", "Morgan Stanley lahir dari pemisahan bank"], why: "Standard Oil 1870, Panik 1907, Standard Oil dipecah 1911, The Fed 1913, Morgan Stanley 1935." },
          { t: "pick", q: "Kenapa Panik 1907 justru melemahkan kekuasaan J. P. Morgan dalam jangka panjang?", opts: ["Publik sadar sistem butuh bank sentral, bukan satu bankir swasta", "Morgan bangkrut setelah menalangi bank", "Morgan dipenjara"], why: "Ketergantungan pada satu orang dianggap terlalu berbahaya, jadi lahir lembaga yang menggantikan perannya." },
          { t: "tf", q: "Setelah Standard Oil dipecah, kekayaan Rockefeller menyusut drastis.", a: false, why: "Saham perusahaan-perusahaan pecahannya justru naik, dan Rockefeller memegang saham di semuanya." },
          { t: "blank", q: "Undang-undang yang memisahkan bank simpanan dan investment banking di Amerika tahun 1933 disebut Glass–___.", opts: ["Steagall", "Sherman", "Dodd"], why: "Karena aturan ini J.P. Morgan & Co. dipecah dan lahirlah Morgan Stanley tahun 1935." }
        ] },
      { id: "u33l4", title: "Bisnis mal", icon: "store",
        goal: "Menjelaskan dari mana pengembang mal mendapat uang, dan kenapa konglomerat properti suka membangun superblok.",
        recap: ["Pengembang mal mendapat uang terutama dari sewa toko, jadi pemasukannya berulang setiap bulan selama mal ramai.", "Penyewa jangkar seperti department store dan bioskop mendatangkan pengunjung untuk toko-toko kecil.", "Proyek mal butuh utang besar dan waktu lama, sehingga krisis bisa menghentikannya bertahun-tahun; pengembang yang kuat membeli proyek macet itu."],
        steps: [
          { t: "card", title: "Menjual ramai, bukan barang", art: "store", text: ["Pemilik mal jarang menjual barang sendiri. Mereka menyewakan ruang kepada toko, restoran, dan bioskop, lalu menerima sewa setiap bulan. Toko mau membayar mahal karena mal ramai.", "Karena itu mal butuh penyewa jangkar yang menarik pengunjung."], ex: "Metro Department Store membuka toko pertamanya di Pondok Indah Mall tahun 1991, dan Lippo Supermal dibuka dengan Walmart, JC Penney, Matahari, dan Cinema 21.", see: "Pondok Indah Mall dibuka" },
          { t: "pick", q: "Dari mana sumber utama pemasukan pemilik mal?", opts: ["Sewa dari toko, restoran, dan bioskop", "Menjual barang di semua toko sendiri", "Tiket masuk pengunjung"], why: "Pemilik mal menjual ruang dan keramaian. Toko membayar sewa, dan pengunjung datang gratis." },
          { t: "card", title: "Superblok", art: "building-2", text: ["Mal tidak berdiri sendiri, tapi dikelilingi tempat orang tinggal dan bekerja."], list: [["building-2", "Pakuwon, Surabaya", "Membangun Tunjungan Plaza sejak 1986 dan terus menambah gedung sampai TP6 tahun 2017, dikelilingi hotel, kantor, dan apartemen."], ["house", "Summarecon, Kelapa Gading", "Membangun perumahan, lalu mal di tengahnya."]], post: ["Di Jakarta, mal besar juga punya grup di baliknya. Grup Mulia membuka Mal Taman Anggrek tahun 1996. Tahun 2006 Agung Podomoro membuka Senayan City, dan Djarum membuka Grand Indonesia."], tip: "Penghuni menjadi pengunjung mal, dan mal menaikkan harga rumah di sekitarnya.", see: "Tunjungan Plaza dibuka" },
          { t: "order", q: "Dari toserba pertama sampai mal superblok. Urutkan dari yang paling lama", items: ["Sarinah, toserba pertama Indonesia, dibuka", "Plaza Indonesia dibuka", "Mal Taman Anggrek dibuka", "Grand Indonesia dibuka"], why: "Sarinah 1966, Plaza Indonesia 1990, Mal Taman Anggrek 1996, Grand Indonesia 2006." },
          { t: "card", title: "Krisis dan proyek macet", art: "trending-down", text: ["Krisis 1997 menghentikan banyak proyek."], list: [["building-2", "Plaza Indonesia", "Perluasannya terhenti sembilan tahun."], ["building-2", "Kota Kasablanka", "Proyeknya terbengkalai hampir sepuluh tahun sampai diambil alih Pakuwon."], ["flame", "Lippo Supermal", "Mal terbesar di Indonesia saat dibuka tahun 1995, dijarah dan dibakar pada Mei 1998."]], see: "Kota Kasablanka dibuka" },
          { t: "tf", q: "Pengembang mal selalu menyimpan malnya selamanya supaya terus dapat sewa.", a: false, why: "Kadang pengembang menjual mal untuk mendapat uang tunai. Agung Podomoro menjual 85% Central Park senilai Rp4,53 triliun tahun 2022." },
          { t: "match", q: "Pasangkan mal dengan grup di baliknya", pairs: [["Grand Indonesia", "Djarum"], ["Mal Taman Anggrek", "Grup Mulia"], ["Senayan City", "Agung Podomoro"], ["Mal Kelapa Gading", "Summarecon"]], why: "Mal besar di Jakarta hampir selalu punya grup properti atau konglomerat di baliknya." },
          { t: "blank", q: "Toko besar yang mendatangkan pengunjung ke mal disebut penyewa ___.", opts: ["jangkar", "utama", "tetap"], why: "Penyewa jangkar (anchor tenant) seperti department store, supermarket, atau bioskop membuat orang datang, lalu ikut mampir ke toko kecil." }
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
          { t: "pick", q: "Pakai Aturan 72. Dengan bunga majemuk 10 persen setahun, kira-kira berapa lama uang menjadi dua kali lipat?", opts: ["Sekitar 7 tahun", "Tepat 10 tahun", "Sekitar 20 tahun"], why: "Aturan 72: 72 dibagi 10 sama dengan 7,2 tahun." },
          { t: "card", title: "Kutipan palsu, pelajaran asli", art: "quote", text: ["Banyak orang mengutip Einstein yang katanya menyebut bunga majemuk keajaiban dunia kedelapan. Tidak ada bukti Einstein pernah mengatakannya."], tip: "Pelajarannya tetap benar, dan ada pelajaran tambahan: periksa sumber sebelum mempercayai kutipan, terutama di media sosial." },
          { t: "tf", q: "Compounding juga bekerja ke arah sebaliknya, misalnya utang kartu kredit yang bunganya terus berbunga.", a: true, why: "Bunga yang tidak dibayar ikut dikenai bunga. Itulah kenapa utang konsumtif cepat membengkak." },
          { t: "match", q: "Pasangkan hal yang tumbuh secara majemuk dengan contohnya", pairs: [["Uang", "Bunga yang ikut berbunga"], ["Ilmu", "Membaca membuat bacaan berikutnya lebih mudah dipahami"], ["Reputasi", "Kepercayaan membawa peluang baru"], ["Utang", "Bunga tak terbayar ikut dikenai bunga"]], why: "Compounding tidak hanya untuk uang. Apa pun yang hasilnya ikut menghasilkan akan tumbuh makin cepat, termasuk utang." },
          { t: "blank", q: "Bahan terpenting compounding adalah ___.", opts: ["waktu", "keberuntungan", "modal besar"], why: "Yang mulai menabung di usia 20 sering mengalahkan yang mulai di usia 40 dengan setoran dua kali lipat." }
        ] },
      { id: "u34l2", title: "Mr. Market", icon: "brain",
        goal: "Memakai perumpamaan Mr. Market untuk tetap tenang saat harga naik turun.",
        recap: ["Mr. Market adalah perumpamaan Graham untuk pasar yang moody: kadang terlalu optimis, kadang terlalu pesimis.", "Harga hari ini adalah tawaran, bukan perintah; kamu boleh menolak.", "Peluang terbaik sering muncul saat orang lain paling takut."],
        steps: [
          { t: "card", title: "Rekan bisnis yang moody", art: "brain", text: ["Graham membayangkan kamu punya rekan bisnis bernama Mr. Market. Setiap hari ia menawarkan untuk membeli bagianmu atau menjual bagiannya."], vs: { a: ["smile", "Saat senang", "Ia menawar sangat mahal."], b: ["frown", "Saat sedih", "Ia menjual sangat murah."] }, tip: "Kamu tidak wajib menanggapinya. Manfaatkan suasana hatinya, jangan ikut terbawa.", see: "The Intelligent Investor terbit" },
          { t: "pick", q: "Mr. Market panik dan menawarkan saham perusahaan bagus 40 persen lebih murah dari nilainya. Menurut Graham, ini...", opts: ["Peluang, bukan alasan ikut panik", "Tanda wajib menjual secepatnya", "Bukti perusahaannya pasti bangkrut"], why: "Harga yang turun karena suasana hati, bukan karena bisnisnya memburuk, adalah diskon." },
          { t: "card", title: "Takut saat orang lain serakah", art: "shield-check", text: ["Buffett menulis: takutlah saat orang lain serakah, dan serakahlah saat orang lain takut. Dua contoh orang yang membeli saat dunia panik:"], list: [["swords", "John Templeton, 1939", "Saat Perang Dunia II pecah, meminjam uang untuk membeli saham setiap perusahaan Amerika yang harganya di bawah 1 dolar."], ["landmark", "Warren Buffett, 2008", "Delapan hari setelah Lehman bangkrut, menanam 5 miliar dolar di Goldman Sachs."]], see: "Buffett menanam 5 miliar dolar di Goldman Sachs" },
          { t: "tf", q: "Harga saham hari ini selalu sama dengan nilai sebenarnya perusahaan.", a: false, why: "Harga mencerminkan suasana hati pembeli dan penjual hari itu, yang bisa jauh dari nilai bisnisnya." },
          { t: "order", q: "Urutkan saat-saat pasar paling takut ini dari yang paling lama", items: ["Templeton membeli semua saham di bawah 1 dolar", "Black Monday", "Buffett menanam 5 miliar dolar di Goldman Sachs"], why: "Templeton 1939, Black Monday 1987, Buffett di Goldman Sachs 2008. Ketiganya membeli saat orang lain panik." },
          { t: "blank", q: "Perumpamaan pasar yang moody dari Benjamin Graham disebut Mr. ___.", opts: ["Market", "Money", "Monopoly"], why: "Graham menulisnya di The Intelligent Investor, buku yang mengubah cara pikir Buffett." }
        ] },
      { id: "u34l3", title: "Kali ini berbeda?", icon: "repeat-2",
        goal: "Mengenali pola gelembung yang berulang dari tulip sampai dot-com.",
        recap: ["Setiap gelembung disertai cerita kenapa 'kali ini berbeda'.", "Polanya mirip: hal baru yang nyata, uang mudah, harga naik, semua orang ikut, lalu pecah.", "Sejarah tidak berulang persis, tapi berima: mengenali iramanya membantu tidak ikut terseret."],
        steps: [
          { t: "card", title: "Empat kata paling mahal", lead: "Reinhart dan Rogoff menamai buku sejarah krisis mereka This Time Is Different.", art: "repeat-2", text: ["Ekonom Carmen Reinhart dan Kenneth Rogoff menamai buku mereka tentang delapan abad krisis keuangan This Time Is Different, kali ini berbeda."], tip: "Judulnya menyindir: setiap kali gelembung terbentuk, orang yakin aturan lama tidak berlaku lagi." },
          { t: "order", q: "Urutkan gelembung ini dari yang paling lama", items: ["Tulip mania pecah di Belanda", "South Sea Bubble pecah", "Crash Wall Street dan awal Great Depression", "Dot-com bubble pecah"], why: "Tulip 1637, South Sea 1720, crash Wall Street 1929, dot-com 2000. Gelembung berulang setiap beberapa generasi, saat orang lupa pelajaran sebelumnya." },
          { t: "card", title: "Irama yang sama", lead: "Tulip, South Sea, radio, internet: barangnya berbeda, iramanya sama.", art: "audio-waveform", text: ["Tulip di Belanda, saham South Sea di London, saham radio 1920-an, saham internet 1990-an: barangnya berbeda, iramanya sama."], flow: { s: [["sparkles", "Ada hal baru yang memang menarik.", "key"], ["hand-coins", "Uang pinjaman mudah."], ["trending-up", "Harga naik."], ["users", "Orang yang tadinya ragu ikut masuk karena takut ketinggalan."], ["trending-down", "Harga ambruk lebih cepat daripada naiknya.", "bad"]] }, see: "South Sea Bubble pecah" },
          { t: "pick", q: "Mana tanda bahaya gelembung yang paling sering muncul?", opts: ["Orang yang tidak paham ikut membeli karena takut ketinggalan", "Harga naik pelan sesuai laba perusahaan", "Banyak orang menabung di deposito"], why: "Saat pembeli baru masuk hanya karena harga naik, harga bergantung pada datangnya pembeli berikutnya." },
          { t: "tf", q: "Internet memang mengubah dunia, tapi banyak saham internet tahun 1999 tetap kehilangan hampir seluruh nilainya.", a: true, why: "Teknologi yang benar tidak menjamin harga sahamnya masuk akal. Itu bedanya cerita dan valuasi." },
          { t: "blank", q: "Sejarah tidak berulang persis, tapi ___.", opts: ["berima", "berhenti", "terhapus"], why: "Pola yang sama muncul dengan pemain dan barang yang berbeda. Lihat juga bagian History Rhymes di Timeline." }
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
