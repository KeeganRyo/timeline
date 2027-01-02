// Bab "Wisdom": cara berpikir yang dipakai investor dan pebisnis hebat, pelajaran dari dinasti bisnis,
// dan prinsip yang terus berulang dalam sejarah. Formatnya sama dengan learn2.js (goal dan recap per pelajaran).
// Dimuat setelah learn2.js, jadi file ini menggabungkan dirinya sendiri ke window.LEARN.
window.LEARN3 = [
  {
    id: "u32", title: "Mental Models", icon: "lightbulb",
    desc: "Alat berpikir dari Graham, Buffett, dan Munger: margin of safety, circle of competence, inversion, dan insentif.",
    lessons: [
      { id: "u32l1", title: "Margin of safety", icon: "shield-check",
        goal: "Tahu kenapa perlu menyisakan ruang untuk salah.",
        recap: ["Margin of safety: beli jauh di bawah nilai perkiraanmu.", "Tujuannya bukan menebak tepat, tapi tetap aman kalau salah.", "Dana darurat dan berangkat lebih awal itu ide yang sama."],
        steps: [
          { t: "card", title: "Jembatan yang terlalu kuat", art: "shield-check", text: ["Jembatan tidak dibuat pas-pasan untuk truk terberat. Dibuatnya jauh lebih kuat, karena hitungan bisa salah dan truk bisa lebih berat dari dugaan."], tip: "Kekuatan yang lebih itu namanya margin of safety: ruang untuk salah.", anim: "aman" },
          { t: "card", title: "Cara Graham memakainya", lead: "Bagi Benjamin Graham, ini ide paling penting dalam menanam uang.", art: "scale", text: [], flow: { s: [["calculator", "Perkirakan perusahaannya bernilai berapa.", "key"], ["tag", "Beli hanya kalau harganya jauh lebih murah."], ["shield-check", "Kalau perkiraanmu ketinggian, kamu masih aman.", "good"]] }, see: "The Intelligent Investor terbit", post: ["Ia menulisnya di bab terakhir bukunya, The Intelligent Investor."], anim: "graham" },
          { t: "pick", q: "Menurutmu sebuah saham bernilai Rp1.000. Mana yang memakai margin of safety?", opts: ["Membeli di Rp600", "Membeli di Rp990", "Membeli di Rp1.100 karena sedang naik"], why: "Tebakanmu bisa salah. Kalau nilainya ternyata cuma Rp800, kamu masih aman." },
          { t: "tf", q: "Memakai margin of safety berarti yakin tebakan kita pasti benar.", a: false, why: "Justru sebaliknya. Ruang itu ada karena kita tahu tebakan kita bisa salah." },
          { t: "card", title: "Bukan cuma untuk saham", art: "umbrella", text: ["Kamu bisa memakainya sehari-hari:"], list: [["umbrella", "Dana darurat enam bulan", "Kalau tiba-tiba kehilangan kerja."], ["wallet", "Cicilan paling banyak sepertiga gaji", "Kalau ada pengeluaran mendadak."], ["plane", "Berangkat 30 menit lebih awal", "Kalau jalanan macet."]], anim: "darurat" },
          { t: "match", q: "Pasangkan keadaan dengan ruang amannya", pairs: [["Membeli saham", "Beli jauh di bawah nilainya"], ["Uang keluarga", "Dana darurat beberapa bulan"], ["Membangun jembatan", "Jauh lebih kuat dari bebannya"], ["Mengejar pesawat", "Berangkat lebih awal"]], why: "Semuanya sama: sisakan ruang kalau ada yang meleset." },
          { t: "blank", q: "Bagi Graham, hal paling penting saat menanam uang adalah ___.", opts: ["margin of safety", "ikut orang ramai", "utang yang besar"], why: "Utang besar justru menghabiskan ruang amanmu: salah sedikit, ruginya besar." }
        ] },
      { id: "u32l2", title: "Circle of competence dan inversion", icon: "target",
        goal: "Tahu batas pengetahuanmu, dan bisa membalik sebuah masalah.",
        recap: ["Circle of competence: hal-hal yang benar-benar kamu pahami. Kenali batasnya.", "Inversion: tanya apa yang bisa membuat gagal, lalu hindari.", "Menghindari salah besar lebih penting dari mengejar menang besar."],
        steps: [
          { t: "card", title: "Lingkaran yang kamu pahami", art: "target", text: ["Warren Buffett dan Charlie Munger cuma membeli usaha yang mereka pahami. Bayangkan sebuah lingkaran: di dalamnya semua yang kamu mengerti. Namanya circle of competence."], tip: "Lingkaran kecil tidak apa-apa. Yang penting tahu di mana batasnya.", ex: "Akhir 1990-an semua orang membeli saham teknologi. Buffett tidak ikut, karena ia tidak memahaminya.", see: "Dot-com bubble pecah", anim: "lingkaran" },
          { t: "pick", q: "Temanmu mengajakmu menanam uang di usaha yang tidak kamu pahami. Menurut circle of competence, sebaiknya…", opts: ["Pelajari dulu, atau lewatkan", "Ikut saja karena temanmu sudah untung", "Masukkan semua tabunganmu"], why: "Kalau tidak paham, kamu tidak bisa membedakan kesempatan bagus dari jebakan." },
          { t: "card", title: "Balik masalahnya", art: "arrow-up-down", text: ["Jangan tanya \"bagaimana supaya berhasil?\". Tanya \"apa yang pasti membuatku gagal?\". Cara membalik begini namanya inversion. Munger sangat suka memakainya."], list: [["hand-coins", "Terlalu banyak utang"], ["umbrella", "Tidak punya dana darurat"], ["circle-help", "Membeli yang tidak dipahami"], ["users-round", "Panik saat harga turun"]], tip: "Hindari empat ini saja, peluangmu sudah jauh lebih baik.", anim: "balik" },
          { t: "tf", q: "Inversion artinya mencari tahu apa yang bisa membuatmu gagal, lalu menghindarinya.", a: true, why: "Menghindari kesalahan besar sering lebih mudah daripada mencari langkah yang hebat." },
          { t: "pick", q: "Kamu mau membuka warung. Mana pertanyaan yang memakai inversion?", opts: ["Apa yang biasanya membuat warung tutup?", "Bagaimana jadi warung terbesar di kota?", "Berapa hasil jualan warung tetangga?"], why: "Uang habis, tempatnya sepi, utang menumpuk. Kalau sudah tahu, semuanya bisa dicegah." },
          { t: "blank", q: "Inversion artinya berpikir secara ___.", opts: ["terbalik", "cepat", "keras"], why: "\"Invert, always invert\" artinya balik, selalu balik. Mulai dari yang tidak kamu inginkan." }
        ] },
      { id: "u32l3", title: "Insentif dan efek lanjutan", icon: "brain",
        goal: "Bisa menebak akibat kedua dari sebuah aturan.",
        recap: ["Insentif adalah hal yang mendorong orang bertindak, seperti hadiah atau denda.", "Setelah akibat pertama, tanya lagi: \"lalu apa?\"", "Niat baik saja tidak cukup kalau hadiahnya salah."],
        steps: [
          { t: "card", title: "Lihat hadiahnya", art: "hand-coins", text: ["Hadiah, bonus, dan denda mendorong orang melakukan sesuatu. Namanya insentif. Orang biasanya melakukan apa yang dibayar, bukan apa yang diharapkan."], ex: "Penjual yang dapat bonus dari barang mahal akan menawarkan barang mahal. Belum tentu itu yang kamu butuhkan.", anim: "riak" },
          { t: "card", title: "Tikus di Hanoi, 1902", art: "triangle-alert", text: ["Hanoi waktu itu dijajah Prancis. Pemerintahnya mau mengurangi tikus."], flow: { s: [["coins", "Tiap ekor tikus yang diserahkan dibayar.", "key"], ["eye-off", "Orang memotong ekornya saja, lalu melepas tikusnya supaya beranak lagi. Ada juga yang beternak tikus.", "bad"], ["trending-up", "Ekor yang masuk makin banyak, tikusnya tidak berkurang.", "bad"]] }, anim: "tikus" },
          { t: "pick", q: "Apa pelajaran dari hadiah tikus di Hanoi?", opts: ["Yang dibayar ekornya, jadi orang mengejar ekor", "Warga Hanoi tidak suka uang", "Tikus tidak bisa ditangkap"], why: "Orang melakukan yang ada hadiahnya. Ekornya bertambah, tikusnya tidak berkurang." },
          { t: "card", title: "Lalu apa?", art: "route", text: ["Akibat pertama sebuah aturan biasanya gampang dilihat. Jadi tanya lagi: \"lalu apa?\""], flow: { h: "Harga minyak goreng ditahan murah", s: [["smile", "Pembeli senang.", "good"], ["frown", "Lalu penjual malas menjual di harga itu.", "bad"], ["package", "Lalu raknya kosong.", "bad"], ["moon", "Lalu ada yang menjual diam-diam, lebih mahal.", "bad"]] }, see: "Larangan ekspor minyak goreng dan CPO", anim: "patok" },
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
        goal: "Tahu kenapa meminjamkan ke satu orang yang sangat berkuasa itu berbahaya.",
        recap: ["Medici dan Fugger kaya karena meminjami Paus dan raja.", "Raja tidak bisa dipaksa membayar.", "Counterparty risk: risiko orang yang berutang kepadamu tidak membayar."],
        steps: [
          { t: "card", title: "Uang membeli kekuasaan", art: "crown", text: ["Yang meminjami raja ikut punya kuasa. Dua keluarga ini contohnya:"], list: [["landmark", "Medici, di Firenze", "Banknya berdiri tahun 1397 dan mengurus uang Paus. Mereka lalu memimpin kotanya, dan empat anggotanya jadi Paus."], ["coins", "Fugger, di Augsburg", "Seabad kemudian mereka membayar supaya Charles V terpilih jadi kaisar."]], see: "Fugger membiayai pemilihan Karel V", anim: "raja" },
          { t: "order", q: "Bankir para raja. Urutkan dari yang paling lama", items: ["Bank Medici didirikan", "Medici diusir, Bank Medici runtuh", "Fugger membiayai pemilihan Karel V", "Spanyol gagal bayar, Fugger terpukul"], why: "Medici berdiri 1397 dan runtuh 1494. Fugger membiayai Karel V tahun 1519, lalu terpukul saat Spanyol gagal bayar 1557." },
          { t: "card", title: "Raja yang tidak mau bayar", art: "heart-crack", text: ["Kalau raja tidak membayar, tidak ada yang bisa memaksanya."], list: [["landmark", "Medici", "Cabang London meminjami Raja Edward IV terlalu banyak. Uangnya tidak kembali. Tahun 1494 banknya tutup."], ["coins", "Fugger", "Raja Spanyol gagal bayar tahun 1557, 1560, dan 1575."]], tip: "Risiko seperti ini namanya counterparty risk: orang yang berutang kepadamu tidak membayar.", see: "Spanyol gagal bayar, Fugger terpukul", anim: "rajagagal" },
          { t: "pick", q: "Medici jatuh. Fugger, keluarga kaya di Jerman, juga jatuh. Apa kesalahan mereka?", opts: ["Terlalu banyak meminjami raja yang tidak membayar", "Kalah dari bank digital", "Dilarang berdagang"], why: "Uangnya ditaruh di satu jenis peminjam. Saat peminjam itu ingkar, semuanya ikut jatuh." },
          { t: "tf", q: "Meminjamkan hampir semua uangmu ke satu orang kaya itu aman, karena ia kaya.", a: false, why: "Kalau yang satu itu tidak membayar, habis semua. Karena itu bank sekarang dibatasi untuk satu peminjam." },
          { t: "blank", q: "Counterparty risk artinya risiko orang yang berutang kepadamu tidak ___.", opts: ["membayar", "tersenyum", "belajar"], why: "Tahun 2008 bank-bank saling curiga: siapa yang masih sanggup membayar?" }
        ] },
      { id: "u33l2", title: "Tiga generasi", icon: "hourglass",
        goal: "Tahu apa yang membuat harta keluarga bertahan atau habis.",
        recap: ["Banyak negara punya pepatah: harta jarang bertahan tiga generasi.", "Vanderbilt habis karena dibagi dan dihamburkan.", "Yang bertahan mengunci hartanya dan mendidik anak-anaknya."],
        steps: [
          { t: "card", title: "Pepatah yang sama di mana-mana", art: "hourglass", text: ["Orang Tionghoa punya pepatah: \"harta tidak bertahan lewat tiga generasi\". Orang Amerika punya pepatah yang mirip."], flow: { s: [["hammer", "Kakek membangun.", "good"], ["shield-check", "Anak menjaga."], ["party-popper", "Cucu menikmati, lalu habis.", "bad"]] }, anim: "generasi" },
          { t: "card", title: "Vanderbilt: dari terkaya ke biasa", art: "trending-down", text: ["Keluarga ini kaya dari kapal dan kereta api."], flow: { s: [["crown", "1877: Cornelius Vanderbilt meninggal sebagai orang terkaya di Amerika.", "key"], ["house", "Keturunannya membangun rumah seperti istana."], ["trending-down", "Beberapa puluh tahun kemudian rumah-rumah itu dijual atau dirobohkan.", "bad"]] }, see: "Grand Central Depot dibuka", anim: "vanderbilt" },
          { t: "card", title: "Yang bertahan", art: "shield-check", text: ["Tiga keluarga ini mengunci hartanya supaya tidak habis dibagi:"], list: [["lock", "Rockefeller (Amerika)", "Disimpan di trust dan yayasan. Anak-anaknya diajari bekerja dan memberi."], ["landmark", "Wallenberg (Swedia)", "Yayasan keluarganya memegang kendali banyak perusahaan."], ["building-2", "Tata (India)", "Yayasan amal memiliki sekitar dua pertiga perusahaan induknya."]], tip: "Pemimpinnya dipilih karena mampu, bukan cuma karena anak pemilik.", see: "Rockefeller Foundation didirikan", anim: "bertahan" },
          { t: "pick", q: "Apa yang membuat harta sebuah keluarga bertahan sampai cucunya?", opts: ["Ada aturan yang menguncinya, dan anak-anaknya dididik", "Hartanya paling banyak dari awal", "Rumahnya paling megah"], why: "Vanderbilt memulai dengan harta yang sangat besar, tapi habis juga." },
          { t: "tf", q: "Sekitar dua pertiga saham induk Grup Tata di India dimiliki yayasan amal.", a: true, why: "Jadi sebagian untungnya membiayai sekolah dan rumah sakit, dan sahamnya tidak terpecah di antara cucu-cucunya." },
          { t: "match", q: "Pasangkan keluarga dengan cara menjaga hartanya", pairs: [["Rockefeller", "Dikunci dalam trust dan yayasan"], ["Wallenberg", "Yayasannya memegang kendali banyak perusahaan"], ["Tata", "Sebagian besar dimiliki yayasan amal"], ["Vanderbilt", "Dibagi-bagi, lalu habis"]], why: "Yang bertahan mengunci pohonnya. Yang hilang menebangnya." }
        ] },
      { id: "u33l3", title: "Monopoli dan balasannya", icon: "scale",
        goal: "Tahu kenapa kekuasaan yang terlalu besar mengundang aturan.",
        recap: ["Standard Oil menguasai sekitar 90 persen kilang minyak Amerika, lalu dipecah tahun 1911.", "Tahun 1907 satu bankir menolong semua bank. Amerika lalu membuat bank sentral.", "Tahun 1933 bank tabungan dipisah dari bank yang menjual saham."],
        steps: [
          { t: "card", title: "Terlalu besar untuk dibiarkan", lead: "Rockefeller membesarkan Standard Oil dengan cara yang pintar, dan kadang licik.", art: "crown", text: ["Ia mendapat harga rahasia dari perusahaan kereta, lalu membeli pesaing yang kalah."], flow: { s: [["crown", "Standard Oil menguasai sekitar 90 persen kilang minyak Amerika.", "key"], ["gavel", "1911: pengadilan memecahnya jadi banyak perusahaan."], ["trending-up", "Anehnya, saham pecahannya naik, dan Rockefeller makin kaya."]] }, see: "Standard Oil dipecah", anim: "monopoli" },
          { t: "card", title: "Satu orang menolong semua bank", art: "landmark", text: ["Tahun 1907 orang ramai-ramai menarik uangnya. Amerika belum punya bank sentral."], flow: { s: [["users-round", "Bank-bank hampir jatuh.", "bad"], ["library", "J. P. Morgan mengumpulkan para bankir di perpustakaannya, lalu mereka menolong bank-bank itu.", "key"], ["landmark", "Orang sadar: jangan bergantung pada satu orang. Tahun 1913 bank sentral dibuat, namanya The Fed.", "good"]] }, post: ["Tahun 1933 aturan lain muncul, namanya Glass-Steagall. Bank tempat menabung dipisah dari bank yang menjual saham dan obligasi. Bank milik Morgan pun dipecah."], see: "Panik 1907 dan J. P. Morgan", anim: "rush" },
          { t: "order", q: "Monopoli, krisis, dan aturan baru. Urutkan dari yang paling lama", items: ["Standard Oil didirikan", "Panik 1907 dan J. P. Morgan", "Standard Oil dipecah", "Bank sentral Amerika (The Fed) dibentuk", "Morgan Stanley lahir dari pemisahan bank"], why: "Standard Oil 1870, Panik 1907, Standard Oil dipecah 1911, The Fed 1913, Morgan Stanley 1935." },
          { t: "pick", q: "Tahun 1907 J. P. Morgan menolong bank-bank. Kenapa sesudahnya Amerika malah membuat bank sentral?", opts: ["Terlalu bahaya kalau bergantung pada satu orang", "Morgan bangkrut setelah menolong", "Morgan masuk penjara"], why: "Bagaimana kalau lain kali ia tidak mau, atau tidak sanggup?" },
          { t: "tf", q: "Setelah perusahaan minyaknya dipecah, Rockefeller jadi jauh lebih miskin.", a: false, why: "Harga saham pecahannya malah naik, dan ia punya saham di semuanya." },
          { t: "blank", q: "Tahun 1933 aturan baru di Amerika memisahkan bank tempat menabung dari bank yang menjual ___.", opts: ["saham dan obligasi", "makanan", "minyak"], why: "Namanya undang-undang Glass-Steagall. Karena itu bank milik J. P. Morgan dipecah, dan lahirlah Morgan Stanley tahun 1935." }
        ] },
      { id: "u33l4", title: "Bisnis mal", icon: "store",
        goal: "Tahu dari mana pemilik mal mendapat uang.",
        recap: ["Uangnya terutama dari sewa toko, tiap bulan.", "Penyewa jangkar: toko besar yang mendatangkan pengunjung.", "Membangun mal butuh utang besar, jadi krisis bisa menghentikannya."],
        steps: [
          { t: "card", title: "Yang dijual keramaian", art: "store", text: ["Pemilik mal menyewakan tempat ke toko, restoran, dan bioskop. Makin ramai malnya, makin mahal sewanya.", "Supaya ramai, mereka mengundang toko besar, kadang dengan sewa murah. Namanya penyewa jangkar."], ex: "Waktu dibuka, Lippo Supermal punya Walmart, JC Penney, Matahari, dan bioskop.", see: "Pondok Indah Mall dibuka", anim: "mall" },
          { t: "pick", q: "Dari mana uang pemilik mal terutama datang?", opts: ["Sewa dari toko dan restoran", "Menjual barang di semua tokonya", "Tiket masuk pengunjung"], why: "Pengunjung masuk gratis. Toko yang membayar, karena malnya ramai." },
          { t: "card", title: "Satu kota kecil", art: "building-2", text: ["Rumah, kantor, hotel, dan mal dibangun berdekatan. Namanya superblok."], list: [["building-2", "Pakuwon, Surabaya", "Membuka Tunjungan Plaza tahun 1986, lalu terus menambah gedung di sekitarnya."], ["house", "Summarecon, Kelapa Gading", "Membangun perumahan dulu, lalu mal di tengahnya."]], post: ["Di Jakarta, di balik mal besar ada konglomerat, yaitu grup yang punya banyak usaha. Grup Mulia membangun Mal Taman Anggrek, Agung Podomoro membangun Senayan City, dan Djarum membangun Grand Indonesia."], tip: "Yang tinggal di sana jadi pengunjung mal. Malnya membuat harga rumah di sekitarnya naik.", see: "Tunjungan Plaza dibuka", anim: "superblok" },
          { t: "order", q: "Dari toserba pertama sampai mal superblok. Urutkan dari yang paling lama", items: ["Sarinah, toserba pertama Indonesia, dibuka", "Plaza Indonesia dibuka", "Mal Taman Anggrek dibuka", "Grand Indonesia dibuka"], why: "Sarinah 1966, Plaza Indonesia 1990, Mal Taman Anggrek 1996, Grand Indonesia 2006." },
          { t: "card", title: "Berhenti di tengah jalan", art: "trending-down", text: ["Mal dibangun bertahun-tahun dengan uang pinjaman. Krisis 1997 menghentikan banyak yang belum jadi:"], list: [["building-2", "Plaza Indonesia", "Bagian barunya terhenti sembilan tahun."], ["building-2", "Kota Kasablanka", "Terbengkalai hampir sepuluh tahun, sampai dibeli Pakuwon."], ["flame", "Lippo Supermal", "Dijarah dan dibakar waktu kerusuhan Mei 1998."]], see: "Kota Kasablanka dibuka", anim: "siklus" },
          { t: "tf", q: "Pemilik mal tidak pernah menjual malnya.", a: false, why: "Kadang dijual kalau butuh uang tunai. Agung Podomoro menjual 85% Central Park seharga Rp4,53 triliun tahun 2022." },
          { t: "match", q: "Pasangkan kata dengan artinya", pairs: [["Penyewa jangkar", "Toko besar yang membuat mal ramai"], ["Superblok", "Rumah, kantor, dan mal berdekatan"], ["Uang sewa", "Dibayar toko ke pemilik mal"]], why: "Mal besar di Jakarta hampir selalu punya grup besar di baliknya. Grand Indonesia, misalnya, milik grup Djarum." },
          { t: "blank", q: "Toko besar yang mendatangkan pengunjung ke mal disebut penyewa ___.", opts: ["jangkar", "harian", "gelap"], why: "Seperti jangkar kapal: ia yang membuat semuanya tetap di tempat." }
        ] }
    ]
  },
  {
    id: "u34", title: "Timeless Principles", icon: "history",
    desc: "Prinsip yang terus berulang: compounding, Mr. Market, dan kenapa 'kali ini berbeda' hampir selalu salah.",
    lessons: [
      { id: "u34l1", title: "Compounding di segala hal", icon: "trending-up",
        goal: "Tahu kenapa hasil kecil yang ajek bisa jadi besar.",
        recap: ["Compounding: hasilnya ikut menghasilkan.", "Bahan utamanya waktu. Mulai lebih awal lebih penting dari modal besar.", "Ilmu, kepercayaan orang, dan utang juga tumbuh begini."],
        steps: [
          { t: "card", title: "Bola salju", art: "sprout", text: ["Uangmu menghasilkan bunga. Tahun depan, bunganya ikut menghasilkan bunga juga. Namanya compounding."], calc: { h: "Rp10 juta tumbuh 10 persen setahun", rows: [["Setelah 10 tahun", "≈ Rp26 juta", "up"], ["Setelah 20 tahun", "≈ Rp67 juta", "up"], ["Setelah 30 tahun", "≈ Rp175 juta", "up good"]], note: "Sepuluh tahun terakhir menambah lebih banyak daripada dua puluh tahun pertama." }, tip: "Ingat Aturan 72: bagi 72 dengan persen bunganya. Hasilnya kira-kira berapa tahun sampai uangmu dua kali lipat.", anim: "bunga" },
          { t: "pick", q: "Uangmu tumbuh 10 persen setahun. Pakai Aturan 72, kira-kira kapan jadi dua kali lipat?", opts: ["Sekitar 7 tahun", "Tepat 10 tahun", "Sekitar 20 tahun"], why: "72 dibagi 10 = 7,2 tahun." },
          { t: "card", title: "Kutipan palsu, pelajaran asli", art: "quote", text: ["Katanya Einstein menyebut bunga berbunga \"keajaiban dunia kedelapan\". Kalimat itu dikutip di mana-mana, tapi tidak ada bukti ia pernah mengucapkannya."], tip: "Pelajarannya tetap benar. Bonusnya: cek dulu asal sebuah kutipan sebelum percaya.", anim: "kutipan" },
          { t: "tf", q: "Utang kartu kredit juga bisa membesar seperti bola salju.", a: true, why: "Bunga yang tidak dibayar ikut dikenai bunga lagi. Bola saljunya menggelinding ke arahmu." },
          { t: "match", q: "Pasangkan hal dengan cara tumbuhnya", pairs: [["Uang", "Bunganya ikut menghasilkan bunga"], ["Ilmu", "Satu buku membuat buku berikutnya lebih mudah"], ["Kepercayaan orang", "Satu janji ditepati, lebih banyak yang percaya"], ["Utang", "Bunga yang tidak dibayar ikut dikenai bunga"]], why: "Bukan cuma uang. Apa pun yang hasilnya ikut menghasilkan akan tumbuh makin cepat." },
          { t: "blank", q: "Yang paling penting supaya bola salju uangmu jadi besar adalah ___.", opts: ["waktu", "keberuntungan", "keberanian"], why: "Mulai lebih awal dengan sedikit sering mengalahkan mulai terlambat dengan banyak." }
        ] },
      { id: "u34l2", title: "Mr. Market", icon: "brain",
        goal: "Bisa melihat harga hari ini sebagai tawaran, bukan perintah.",
        recap: ["Mr. Market itu cerita Graham tentang pasar yang suasana hatinya berubah-ubah.", "Harga hari ini cuma tawaran. Kamu boleh menolak.", "Kesempatan bagus sering muncul saat orang lain takut."],
        steps: [
          { t: "card", title: "Rekan bisnis yang moody", art: "brain", text: ["Benjamin Graham mengarang cerita: kamu punya teman usaha bernama Mr. Market. Tiap hari ia menawar bagianmu, atau menjual bagiannya."], vs: { a: ["smile", "Saat senang", "Ia berani membeli sangat mahal."], b: ["frown", "Saat sedih", "Ia menjual sangat murah."] }, tip: "Kamu tidak harus menjawab. Pakai suasana hatinya, jangan ikut terbawa.", see: "The Intelligent Investor terbit", anim: "mrmarket" },
          { t: "pick", q: "Mr. Market panik. Ia menjual saham perusahaan bagus 40 persen lebih murah dari nilainya. Menurut Graham, ini…", opts: ["Kesempatan, bukan alasan ikut panik", "Tanda harus cepat-cepat menjual", "Bukti perusahaannya akan bangkrut"], why: "Harganya turun karena suasana hati, bukan karena perusahaannya memburuk. Itu seperti diskon." },
          { t: "card", title: "Takut saat orang lain serakah", art: "shield-check", text: ["Warren Buffett pernah menulis: takutlah saat orang lain serakah, dan serakahlah saat orang lain takut. Dua orang ini membeli saat dunia panik:"], list: [["swords", "John Templeton, 1939", "Perang Dunia II baru pecah. Ia meminjam uang dan membeli semua saham Amerika yang harganya di bawah 1 dolar."], ["landmark", "Warren Buffett, 2008", "Bank Lehman baru bangkrut. Delapan hari kemudian ia menanam 5 miliar dolar di bank Goldman Sachs."]], see: "Buffett menanam 5 miliar dolar di Goldman Sachs", anim: "kontra" },
          { t: "tf", q: "Harga saham hari ini selalu sama dengan nilai perusahaan yang sebenarnya.", a: false, why: "Harga ikut suasana hati orang hari itu. Bisa jauh lebih tinggi atau lebih rendah." },
          { t: "order", q: "Urutkan saat-saat pasar paling takut ini dari yang paling lama", items: ["Templeton membeli semua saham di bawah 1 dolar", "Black Monday", "Buffett menanam 5 miliar dolar di Goldman Sachs"], why: "Templeton 1939, Black Monday 1987, Buffett di Goldman Sachs 2008. Ketiganya membeli saat orang lain panik." },
          { t: "blank", q: "Teman bayangan Graham yang suasana hatinya naik turun bernama Mr. ___.", opts: ["Market", "Money", "Monopoly"], why: "Graham menulisnya di The Intelligent Investor, buku yang mengubah cara pikir Buffett." }
        ] },
      { id: "u34l3", title: "Kali ini berbeda?", icon: "repeat-2",
        goal: "Bisa mengenali pola gelembung yang terus berulang.",
        recap: ["Tiap gelembung punya cerita kenapa \"kali ini berbeda\".", "Polanya mirip: barang baru, pinjaman mudah, harga naik, semua ikut, lalu jatuh.", "Sejarah tidak berulang persis, tapi berima."],
        steps: [
          { t: "card", title: "Empat kata paling mahal", lead: "\"Kali ini berbeda\" sering diucapkan tepat sebelum harga jatuh.", art: "repeat-2", text: ["Dua ekonom, Reinhart dan Rogoff, mempelajari krisis keuangan selama delapan ratus tahun. Bukunya diberi judul This Time Is Different, untuk menyindir."], tip: "Tiap kali harga menggila, orang yakin aturan lama sudah tidak berlaku. Biasanya masih berlaku.", anim: "bubble" },
          { t: "order", q: "Urutkan gelembung ini dari yang paling lama", items: ["Tulip mania pecah di Belanda", "South Sea Bubble pecah", "Crash Wall Street dan awal Great Depression", "Dot-com bubble pecah"], why: "Tulip 1637, South Sea 1720, crash Wall Street 1929, dot-com 2000. Gelembung berulang setiap beberapa generasi, saat orang lupa pelajaran sebelumnya." },
          { t: "card", title: "Irama yang sama", lead: "Tulip, radio, internet: barangnya ganti, ceritanya sama.", art: "audio-waveform", text: [], flow: { s: [["sparkles", "Ada barang baru yang memang menarik.", "key"], ["hand-coins", "Meminjam uang sedang mudah."], ["trending-up", "Harganya naik terus."], ["users", "Yang tadinya ragu ikut membeli, karena takut ketinggalan."], ["trending-down", "Harganya jatuh, lebih cepat dari naiknya.", "bad"]] }, see: "South Sea Bubble pecah", post: ["Ini terjadi pada tulip di Belanda, saham South Sea di London, saham radio tahun 1920-an, dan saham internet tahun 1990-an."], anim: "siklus" },
          { t: "pick", q: "Mana tanda gelembung yang paling sering muncul?", opts: ["Orang yang tidak paham ikut membeli karena takut ketinggalan", "Harga naik pelan-pelan", "Banyak orang menabung di bank"], why: "Kalau orang membeli hanya karena harganya naik, harganya jatuh begitu pembeli baru habis." },
          { t: "tf", q: "Internet mengubah dunia, tapi banyak saham internet tahun 1999 tetap jatuh sampai hampir nol.", a: true, why: "Idenya bagus, tapi harganya kemahalan. Dua hal itu berbeda." },
          { t: "blank", q: "Sejarah tidak berulang persis, tapi ___.", opts: ["berima", "berhenti", "menghilang"], why: "Seperti lagu: katanya beda, nadanya mirip. Contohnya ada di tab History, bagian History Rhymes." }
        ] }
    ]
  }
];

window.LEARN3_WHY = {
  u32l1: "Semua orang pernah salah kira. Kebiasaan ini membuatmu tetap aman waktu salah.",
  u32l2: "Orang sering rugi besar di hal yang tidak ia pahami. Dua cara ini membantumu tahu kapan bilang tidak.",
  u32l3: "Aturan sering memberi hasil yang aneh. Kalau tahu hadiahnya apa, kamu bisa menebak hasilnya.",
  u33l1: "Dua keluarga terkaya di Eropa jatuh karena nasabah terbesarnya: raja.",
  u33l2: "Mencari harta itu susah. Menjaganya sampai cucu lebih susah lagi.",
  u33l4: "Kamu pasti pernah ke mal. Siapa yang mendapat uang waktu kamu datang?",
  u33l3: "Kalau satu perusahaan terlalu kuat, biasanya aturan baru muncul.",
  u34l1: "Kebiasaan kecil yang diulang lama bisa mengalahkan satu keputusan besar.",
  u34l2: "Harga saham naik turun terus. Cerita ini membantumu tetap tenang.",
  u34l3: "Demam harga berikutnya pasti punya nama baru. Kalau kenal polanya, kamu tidak ikut terjebak."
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
