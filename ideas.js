// Tujuh ide inti: peta "gambaran besar" yang dipakai di seluruh app.
// Janji app: bikin pemula ngerti gambaran besar ekonomi tanpa pusing.
// Kriteria satu ide inti: menjelaskan banyak kejadian, terasa di hidup sehari-hari, bisa dijelaskan dalam
// satu kalimat tanpa jargon, disepakati hampir semua ekonom, dan tidak tumpang tindih dengan ide lain.
// Setiap ide punya satu unit inti (tiga pelajaran pendek: sehari-hari, sejarah, lalu "siapa yang kena").
// Unit lama menjadi bahan "lebih dalam" di bab ide yang paling cocok.
// Dimuat setelah learn3.js dan sebelum app.js.
window.IDEAS = {
  lens: "Siapa yang kena, dan apa yang terjadi sesudahnya?",
  lensNote: "Pertanyaan ini mengikuti semangat Henry Hazlitt dalam Economics in One Lesson (1946): kebijakan ekonomi dinilai dari efek jangka panjangnya dan dampaknya pada semua kelompok, bukan hanya efek langsungnya pada satu kelompok.",
  list: [
    { n: 1, id: "i1", title: "Prices", name: "Harga", icon: "shopping-cart", unit: "u41",
      line: "Harga adalah tarik-menarik antara yang mau beli dan yang mau jual.",
      ask: "Kenapa cabai bisa tiba-tiba mahal?" },
    { n: 2, id: "i2", title: "Money", name: "Uang", icon: "coins", unit: "u42",
      line: "Uang bernilai karena dipercaya dan jumlahnya dijaga.",
      ask: "Kenapa harga naik terus tiap tahun?" },
    { n: 3, id: "i3", title: "Interest & Risk", name: "Bunga dan risiko", icon: "percent", unit: "u43",
      line: "Imbal hasil adalah bayaran untuk menunggu dan menanggung risiko.",
      ask: "Kenapa janji untung besar itu mencurigakan?" },
    { n: 4, id: "i4", title: "Debt & Trust", name: "Utang dan kepercayaan", icon: "landmark", unit: "u44",
      line: "Utang memperbesar untung dan rugi; bank berdiri di atas kepercayaan.",
      ask: "Kenapa bank bisa runtuh dalam sehari?" },
    { n: 5, id: "i5", title: "Government", name: "Negara", icon: "building-2", unit: "u45",
      line: "Negara memungut pajak, belanja, dan membuat aturan: bisa menolong, bisa juga keliru.",
      ask: "Kenapa harga BBM diatur pemerintah?" },
    { n: 6, id: "i6", title: "A Connected World", name: "Dunia terhubung", icon: "ship", unit: "u46",
      line: "Barang dan uang keluar-masuk antarnegara; keputusan di negara lain terasa sampai warung.",
      ask: "Kenapa rupiah bisa melemah?" },
    { n: 7, id: "i7", title: "Productivity", name: "Produktivitas", icon: "factory", unit: "u47",
      line: "Kemakmuran jangka panjang datang dari menghasilkan lebih banyak dengan usaha yang sama.",
      ask: "Kenapa ada negara kaya dan negara miskin?" }
  ]
};

window.LEARN_IDEAS = [
  // ---------------------------------------------------------------- prolog
  { id: "u40", title: "The Big Picture", icon: "map",
    desc: "Peta tujuh ide yang menjelaskan sebagian besar berita ekonomi, dan satu pertanyaan yang selalu dibawa.",
    lessons: [
      { id: "u40l1", title: "Tujuh ide dalam satu peta", icon: "map",
        goal: "Mengingat lagi semua yang sudah dipelajari, dalam tujuh ide.",
        recap: ["Tujuh ide: harga, uang, bunga dan risiko, utang, negara, dunia, dan produktivitas.", "Satu pertanyaan: siapa yang kena, dan apa yang terjadi sesudahnya?", "Kejadian sejarah adalah contoh dari ide yang sama."],
        steps: [
          { t: "card", title: "Lihat ke belakang", art: "newspaper", text: ["Waktu mulai, kata seperti inflasi, bunga, dan kurs mungkin terdengar aneh. Sekarang kamu sudah tahu artinya.", "Mari rapikan semuanya jadi satu peta."], anim: "koran" },
          { t: "card", title: "Tujuh ide", art: "map", text: ["Semua yang sudah kamu pelajari masuk ke salah satu dari tujuh ide ini:"], num: true, list: [["shopping-cart", "Harga", "Tarik-menarik pembeli dan penjual."], ["coins", "Uang", "Berharga karena semua orang percaya."], ["percent", "Bunga dan risiko", "Bayaran untuk menunggu, dan untuk berani rugi."], ["landmark", "Utang dan kepercayaan", "Utang memperbesar untung dan rugi."], ["building-2", "Negara", "Pajak, belanja, dan aturan."], ["ship", "Dunia terhubung", "Kejadian jauh di sana terasa di sini."], ["factory", "Produktivitas", "Membuat lebih banyak dalam waktu yang sama."]], anim: "peta" },
          { t: "match", q: "Pertanyaan ini masuk ide yang mana?", pairs: [["Kenapa cabai mahal saat gagal panen?", "Harga", "Tarik-menarik pembeli dan penjual."], ["Kenapa uang kertas bisa membeli nasi?", "Uang", "Berharga karena semua orang percaya."], ["Kenapa bank memberi bunga ke penabung?", "Bunga dan risiko", "Bayaran untuk menunggu."], ["Kenapa bunga di Amerika membuat rupiah melemah?", "Dunia terhubung", "Kejadian jauh di sana terasa di sini."]], why: "Kalau kamu bisa menjawab ini, kamu sudah bisa membaca banyak berita ekonomi." },
          { t: "card", title: "Satu pertanyaan sakti", lead: "Siapa yang kena, dan apa yang terjadi sesudahnya?", art: "circle-help", text: ["Pertanyaan ini bisa dipakai untuk berita apa saja."], flow: { h: "Contoh: bensin dibuat murah", s: [["fuel", "Negara ikut membayar supaya bensin murah.", "key"], ["smile", "Awalnya: yang punya motor senang.", "good"], ["receipt", "Sesudahnya: uang negara banyak terpakai.", "bad"], ["school", "Uang untuk sekolah atau jalan jadi berkurang.", "bad"]] }, anim: "riak" },
          { t: "pick", q: "Beras dipaksa dijual sangat murah. Pertanyaan apa yang paling penting?", opts: ["Siapa yang kena, dan apa yang terjadi sesudahnya?", "Berapa orang yang senang hari ini?", "Berasnya warna apa?"], why: "Hari ini pembeli senang. Tapi petani bisa rugi dan berhenti menanam, lalu berasnya hilang." },
          { t: "tf", q: "Kejadian di tab History adalah contoh dari ide-ide yang sudah kamu pelajari.", a: true, why: "Kejadiannya beda-beda, idenya sama. Coba buka History, dan tebak idenya." }
        ] }
    ] },

  // ---------------------------------------------------------------- 1. Harga
  { id: "u41", title: "Prices: The Essentials", icon: "shopping-cart",
    desc: "Kenapa harga naik dan turun, dan apa yang terjadi kalau harga dipaksa.",
    lessons: [
      { id: "u41l1", title: "Kenapa cabai bisa mahal", icon: "shopping-cart",
        goal: "Mengerti kenapa harga naik dan turun.",
        recap: ["Banyak yang mau tapi barangnya sedikit: harga naik.", "Barangnya banyak tapi sedikit yang mau: harga turun.", "Harga tinggi mengundang penjual baru, lalu harganya turun lagi."],
        steps: [
          { t: "card", title: "Tarik-menarik", art: "scale", text: ["Harga lahir dari tarik-menarik antara pembeli dan penjual."], vs: { a: ["users", "Pembeli banyak, barang sedikit", "Pembeli berebut. Harga naik."], b: ["package", "Barang banyak, pembeli sedikit", "Penjual berebut pembeli. Harga turun."] }, ex: "Hujan terus-menerus merusak tanaman cabai. Cabai di pasar tinggal sedikit, padahal orang tetap ingin sambal. Harganya melonjak.", anim: "tarik" },
          { t: "pick", q: "Menjelang Lebaran, harga daging naik. Kenapa?", opts: ["Lebih banyak orang ingin membeli daging", "Sapinya jadi lebih besar", "Orang berhenti makan daging"], why: "Yang mau membeli bertambah banyak, dagingnya tidak. Pembeli berebut, harga naik." },
          { t: "card", title: "Harga tinggi memanggil penjual", art: "megaphone", text: ["Harga tinggi itu seperti pengumuman: barang ini sedang dicari!"], flow: { h: "Naik turunnya harga cabai", s: [["trending-up", "Harga cabai melonjak.", "key"], ["sprout", "Petani jadi ingin menanam lebih banyak cabai."], ["truck", "Pedagang membawa cabai dari daerah lain."], ["trending-down", "Beberapa bulan kemudian harganya turun lagi.", "good"]] }, anim: "panggil" },
          { t: "tf", q: "Kalau harga sebuah barang naik tinggi, biasanya makin banyak orang yang ikut menjualnya.", a: true, why: "Menjualnya jadi lebih untung. Makin banyak penjual, pelan-pelan harganya turun lagi." },
          { t: "match", q: "Apa yang terjadi pada harganya?", pairs: [["Panen cabai gagal", "Barangnya sedikit, harga naik"], ["Semua petani panen bersamaan", "Barangnya banyak, harga turun"], ["Minuman baru sedang viral", "Banyak yang mau, harga naik"], ["Minuman itu sudah tidak viral", "Sedikit yang mau, harga turun"]], why: "Cukup lihat dua hal: berapa banyak barangnya, dan berapa banyak yang mau." },
          { t: "blank", q: "Barang yang ___ biasanya mahal.", opts: ["langka", "banyak", "baru"], why: "Udara ada di mana-mana, jadi gratis. Air bersih di gurun bisa mahal sekali." }
        ] },
      { id: "u41l2", title: "Kalau harga dipaksa murah", icon: "lock",
        goal: "Mengerti kenapa harga yang dipaksa terlalu murah bisa membuat barang hilang.",
        recap: ["Mematok harga artinya membuat aturan: tidak boleh lebih mahal dari sekian.", "Kalau batasnya terlalu murah, penjual rugi dan berhenti menjual.", "Menambah barang atau membantu orangnya langsung biasanya lebih menolong."],
        steps: [
          { t: "card", title: "Niatnya baik", lead: "Saat harga naik, pemerintah kadang membuat aturan: tidak boleh dijual lebih mahal dari sekian. Ini namanya mematok harga.", art: "hand-heart", text: ["Tujuannya supaya semua orang sanggup membeli. Tapi lihat apa yang terjadi sesudahnya."], flow: { h: "Kalau batasnya terlalu murah", s: [["lock", "Penjual tidak boleh menaikkan harga.", "key"], ["frown", "Tiap kali menjual, ia rugi.", "bad"], ["package", "Barangnya disimpan, atau tidak dibuat lagi.", "bad"], ["users-round", "Rak toko kosong dan antrean panjang.", "bad"]] }, anim: "patok" },
          { t: "card", title: "Minyak goreng 2022", text: ["Awal 2022, minyak dari kelapa sawit jadi mahal di seluruh dunia. Pemerintah Indonesia mematok harga minyak goreng supaya tetap murah.", "Hasilnya, minyak goreng malah susah dicari di toko. Orang mengantre berjam-jam."], see: "Larangan ekspor minyak goreng dan CPO", anim: "patok" },
          { t: "pick", q: "Di Indonesia minyak goreng harus dijual murah, di luar negeri harganya mahal. Apa yang dilakukan penjual?", opts: ["Menjualnya ke luar negeri", "Membagikannya gratis", "Memakainya untuk mandi"], why: "Penjual mencari harga terbaik. Minyaknya pergi ke luar negeri, dan di sini jadi langka." },
          { t: "card", title: "Kaisar Romawi juga pernah", lead: "Tahun 301, Kaisar Romawi Diocletianus mematok harga lebih dari seribu barang.", art: "scroll-text", text: ["Yang melanggar bisa dihukum mati. Tetap saja penjual menyembunyikan barangnya dan menjualnya diam-diam. Akhirnya aturan itu tidak dipakai lagi."], see: "Dekret harga Diocletianus", anim: "none" },
          { t: "tf", q: "Kalau harga dipaksa sangat murah, barangnya jadi lebih gampang dicari.", a: false, why: "Kebalikannya. Pembeli bertambah, tapi penjual tidak mau rugi. Barangnya malah hilang." },
          { t: "pick", q: "Harga beras naik. Cara mana yang menolong tanpa membuat beras hilang?", opts: ["Memberi uang ke keluarga yang susah", "Menghukum penjual beras", "Melarang orang makan nasi"], why: "Keluarga yang susah tertolong, dan penjual tetap mau menjual beras." }
        ] },
      { id: "u41l3", title: "Siapa yang kena?", icon: "users",
        goal: "Melihat siapa yang rugi, siapa yang untung, dan apa yang terjadi sesudahnya.",
        recap: ["Harga naik: pembeli rugi, penjual untung.", "Akibat yang datang belakangan sering tidak kelihatan.", "Selalu tanya: siapa yang kena, dan apa yang terjadi sesudahnya?"],
        steps: [
          { t: "card", title: "Satu harga, dua perasaan", art: "scale", text: ["Harga cabai naik. Siapa yang kena?"], vs: { a: ["frown", "Yang rugi", "Ibu di rumah dan warung makan. Sambal jadi mahal."], b: ["smile", "Yang untung", "Petani yang panen cabainya bagus. Bayarannya lebih banyak."] }, tip: "Hampir setiap harga yang berubah punya dua sisi. Coba cari dua-duanya.", anim: "duasisi" },
          { t: "match", q: "Harga beras naik. Siapa merasakan apa?", pairs: [["Keluarga di kota", "Uang makannya jadi lebih banyak"], ["Petani padi", "Dibayar lebih mahal"], ["Penjual nasi goreng", "Untungnya jadi lebih sedikit"]], why: "Satu kejadian, tiga orang, tiga perasaan yang berbeda." },
          { t: "card", title: "Lalu, apa yang terjadi?", art: "eye", text: ["Akibat pertama gampang dilihat. Akibat berikutnya sering tersembunyi."], flow: { h: "Minyak goreng dipaksa murah", s: [["smile", "Awalnya: pembeli senang.", "good"], ["package", "Lalu: minyaknya hilang dari toko.", "bad"], ["users-round", "Antrean panjang di mana-mana.", "bad"], ["store", "Penjual gorengan tidak bisa berjualan.", "bad"]] }, anim: "riak" },
          { t: "pick", q: "Ongkos ojek dipaksa sangat murah. Apa yang bisa terjadi sesudahnya?", opts: ["Ojeknya jadi susah dicari", "Ojeknya jadi lebih banyak", "Motornya jadi lebih cepat"], why: "Bayarannya terlalu kecil, jadi sebagian pengemudi berhenti. Penumpang menunggu lebih lama." },
          { t: "tf", q: "Kalau harga naik, semua orang pasti rugi.", a: false, why: "Pembeli rugi, tapi penjual untung. Harga yang naik juga mengajak orang membuat lebih banyak barang." },
          { t: "blank", q: "Selalu tanya: siapa yang kena, dan apa yang terjadi ___?", opts: ["sesudahnya", "kemarin", "di bulan"], why: "Yang terlihat bagus hari ini bisa merepotkan besok." }
        ] }
    ] },

  // ---------------------------------------------------------------- 2. Uang
  { id: "u42", title: "Money: The Essentials", icon: "coins",
    desc: "Kenapa selembar kertas bisa membeli makanan, dan kenapa harga naik tiap tahun.",
    lessons: [
      { id: "u42l1", title: "Uang itu janji bersama", icon: "handshake",
        goal: "Mengerti bahwa uang berharga karena semua orang percaya.",
        recap: ["Uang berharga karena semua orang mau menerimanya.", "Bentuknya bisa koin, kertas, atau angka di HP.", "Kalau kepercayaan hilang, uang jadi tidak berharga."],
        steps: [
          { t: "card", title: "Kenapa kertas bisa membeli nasi", art: "banknote", text: ["Penjual nasi mau menukar makanannya dengan kertas Rp50.000, karena ia yakin orang lain juga mau menerima kertas itu.", "Negara ikut menguatkannya: di Indonesia, belanja dan pajak dibayar dengan rupiah."], tip: "Uang adalah janji bersama. Selama semua orang percaya, uang bekerja.", anim: "percaya" },
          { t: "card", title: "Tiga gunanya uang", art: "arrow-left-right", text: ["Uang menolong kita dengan tiga cara:"], list: [["arrow-left-right", "Untuk membayar", "Tidak perlu tukar barang lagi."], ["tag", "Untuk memberi harga", "Semua barang bisa dibandingkan: buku Rp20 ribu, bakso Rp15 ribu."], ["piggy-bank", "Untuk disimpan", "Dipakai nanti saat butuh."]], anim: "barter" },
          { t: "pick", q: "Apa yang membuat uang rupiah berharga?", opts: ["Orang percaya dan mau menerimanya", "Gambarnya bagus", "Kertasnya dari emas"], why: "Uang bekerja karena semua orang percaya orang lain juga akan menerimanya." },
          { t: "tf", q: "Angka saldo di aplikasi bank juga uang, walaupun bukan kertas.", a: true, why: "Angka itu bisa dipakai membayar, sama seperti kertas. Sekarang sebagian besar uang berbentuk angka." },
          { t: "card", title: "Kalau kepercayaan hilang", lead: "Kalau orang tidak percaya lagi pada uangnya, mereka cepat-cepat menukarnya dengan barang.", art: "heart-crack", text: ["Ini pernah terjadi di Jerman tahun 1923, di Indonesia tahun 1960-an, dan di Zimbabwe, Afrika, tahun 2008. Uangnya ada, tapi hampir tidak ada yang mau menyimpannya."], see: "Hiperinflasi Zimbabwe", anim: "lari" },
          { t: "blank", q: "Uang bekerja karena ada ___.", opts: ["kepercayaan", "emas", "kertas"], why: "Bentuknya boleh koin, kertas, atau angka. Yang penting semua orang percaya." }
        ] },
      { id: "u42l2", title: "Kenapa harga naik terus?", icon: "trending-up",
        goal: "Tahu apa itu inflasi, dan kenapa mencetak terlalu banyak uang membuat harga naik.",
        recap: ["Inflasi artinya harga barang-barang naik terus.", "Uang yang sama jadi membeli lebih sedikit.", "Kalau uang ditambah tapi barangnya tidak, harga naik."],
        steps: [
          { t: "card", title: "Inflasi", art: "trending-up", text: ["Inflasi artinya harga barang-barang naik dari waktu ke waktu. Bukan cuma satu barang, tapi hampir semuanya."], tip: "Inflasi yang kecil itu biasa. Yang berbahaya kalau naiknya cepat sekali.", anim: "inflasi" },
          { t: "card", title: "Uangnya bertambah, berasnya tidak", art: "printer", text: ["Bayangkan sebuah pulau dengan 100 karung beras. Lalu semua orang diberi uang dua kali lipat. Berasnya tetap 100 karung."], calc: { h: "Harga sekarung beras", rows: [["Sebelum", "Rp10.000", "", "uang di pulau: Rp1 juta"], ["Sesudah", "Rp20.000", "sum up bad", "uang di pulau: Rp2 juta"]], note: "Uangnya dua kali lipat, berasnya sama. Harganya ikut naik kira-kira dua kali lipat." }, anim: "cetak" },
          { t: "pick", q: "Pemerintah mencetak banyak uang, tapi barangnya tidak bertambah. Apa yang terjadi?", opts: ["Harga-harga naik", "Semua orang jadi kaya", "Barangnya ikut bertambah"], why: "Semua orang punya lebih banyak uang, tapi berebut barang yang sama." },
          { t: "card", title: "Indonesia, 1965", art: "printer", text: [], flow: { s: [["printer", "Awal 1960-an: pemerintah kekurangan uang, lalu mencetak uang baru.", "key"], ["trending-up", "Harga-harga melonjak.", "bad"], ["banknote", "Desember 1965: uang Rp1.000 lama ditukar dengan Rp1 baru."], ["trending-up", "Harga tetap melonjak, karena uangnya terus dicetak.", "bad"]] }, tip: "Mengganti uangnya tidak menolong kalau mesin cetaknya tetap jalan.", see: "Redenominasi rupiah 1965", anim: "nol" },
          { t: "order", q: "Tiga kali uang kehilangan nilai. Urutkan dari yang paling lama", items: ["Hiperinflasi Jerman", "Redenominasi rupiah 1965", "Hiperinflasi Zimbabwe"], why: "Jerman 1923, Indonesia 1965, Zimbabwe 2008. Berjarak puluhan tahun, polanya sama: belanja negara ditutup dengan mencetak uang." },
          { t: "tf", q: "Uang lama diganti uang baru, tapi mesin cetaknya jalan terus. Harga pasti berhenti naik.", a: false, why: "Penyebabnya masih ada: uang terus ditambah. Itu yang terjadi di Indonesia tahun 1965." }
        ] },
      { id: "u42l3", title: "Siapa yang rugi saat harga naik?", icon: "users",
        goal: "Tahu siapa yang rugi karena inflasi, dan siapa yang menjaga supaya harga tidak naik terlalu cepat.",
        recap: ["Yang rugi: orang yang menyimpan uang di celengan.", "Yang lebih ringan: orang yang punya utang.", "Bank Indonesia bertugas menjaga harga supaya tidak naik terlalu cepat."],
        steps: [
          { t: "card", title: "Celengan dan utang", art: "scale", text: ["Harga-harga naik. Siapa yang rugi, siapa yang terbantu?"], vs: { a: ["piggy-bank", "Uang di celengan", "Dulu cukup untuk sepuluh bakso, sekarang cuma delapan."], b: ["hand-coins", "Orang yang berutang", "Utangnya tetap Rp100 ribu, padahal gajinya biasanya ikut naik."] }, anim: "penabung" },
          { t: "match", q: "Harga-harga naik cepat. Siapa merasakan apa?", pairs: [["Yang menyimpan uang di celengan", "Uangnya membeli lebih sedikit"], ["Yang punya utang", "Utangnya terasa lebih ringan"], ["Yang punya rumah", "Harga rumahnya ikut naik"]], why: "Barang ikut naik harganya, uang di celengan tidak." },
          { t: "card", title: "Penjaga rupiah", art: "landmark", text: ["Di Indonesia, yang menjaga nilai uang adalah Bank Indonesia. Ini bank khusus, bukan tempat kita menabung."], flow: { h: "Kalau harga naik terlalu cepat", s: [["landmark", "Bank Indonesia membuat biaya meminjam uang jadi lebih mahal.", "key"], ["hand-coins", "Orang jadi menunda meminjam."], ["shopping-cart", "Belanja berkurang."], ["trending-down", "Harga naik lebih pelan.", "good"]] }, anim: "rem" },
          { t: "pick", q: "Siapa yang paling rugi saat harga naik cepat?", opts: ["Yang menyimpan semua uangnya di celengan", "Yang punya utang", "Yang punya tanah"], why: "Uang di celengan tidak bertambah, padahal semua harga naik." },
          { t: "tf", q: "Kalau harga naiknya pelan, orang lebih gampang membuat rencana.", a: true, why: "Kamu bisa menebak berapa uang yang perlu ditabung. Kalau harga melonjak tiap hari, itu sulit." },
          { t: "blank", q: "Yang menjaga nilai rupiah adalah Bank ___.", opts: ["Indonesia", "sekolah", "sampah"], why: "Namanya Bank Indonesia. Hampir setiap negara punya bank khusus seperti ini." }
        ] }
    ] },

  // ---------------------------------------------------------------- 3. Bunga dan risiko
  { id: "u43", title: "Interest & Risk: The Essentials", icon: "percent",
    desc: "Kenapa uang hari ini lebih berharga dari uang besok, dan kenapa untung besar selalu berisiko.",
    lessons: [
      { id: "u43l1", title: "Bunga: bayaran untuk menunggu", icon: "hourglass",
        goal: "Mengerti kenapa bunga ada, dan kenapa uang bisa tumbuh makin cepat.",
        recap: ["Bunga adalah bayaran untuk menunggu.", "Kalau bunganya dibiarkan, bunga itu ikut berbunga.", "Utang yang dibiarkan juga membesar dengan cara yang sama."],
        steps: [
          { t: "card", title: "Sekarang atau nanti?", art: "hourglass", text: ["Pilih mana?"], vs: { a: ["banknote", "Rp100 ribu hari ini", "Bisa langsung dipakai."], b: ["hourglass", "Rp100 ribu tahun depan", "Harus menunggu dulu."] }, post: ["Hampir semua orang memilih hari ini. Jadi orang yang mau menunggu minta sedikit bayaran."], tip: "Bayaran untuk menunggu itu namanya bunga.", anim: "tunggu" },
          { t: "pick", q: "Kenapa bank memberi bunga ke orang yang menabung?", opts: ["Karena uangnya sedang dipinjamkan ke orang lain", "Karena itu hadiah ulang tahun", "Karena uangnya terlalu berat"], why: "Kamu menunggu sementara uangmu dipakai orang lain. Bunga adalah bayarannya." },
          { t: "card", title: "Bunganya ikut berbunga", art: "sprout", text: ["Kalau bunganya tidak kamu ambil, bunga itu ikut dapat bunga. Ini namanya bunga berbunga."], calc: { h: "Rp10 juta, bunga 6 persen setahun", rows: [["Hari ini", "Rp10 juta"], ["Setelah 12 tahun", "± Rp20 juta", "up good"], ["Setelah 24 tahun", "± Rp40 juta", "sum up good"]], note: "6 persen artinya Rp6 untuk setiap Rp100." }, post: ["Yang paling menolong adalah waktu."], anim: "bunga" },
          { t: "tf", q: "Utang yang tidak dibayar juga bisa membesar seperti bola salju.", a: true, why: "Bunganya ditambahkan ke utang, lalu kena bunga lagi. Jadi utang sebaiknya cepat dibayar." },
          { t: "card", title: "Trik angka 72", art: "calculator", text: ["Mau menebak berapa lama uangmu jadi dua kali lipat? Ada trik cepat."], flow: { h: "Caranya", s: [["calculator", "Ambil angka 72.", "key"], ["percent", "Bagi dengan bunga setahun."], ["calendar", "Hasilnya kira-kira berapa tahun.", "good"]] }, calc: { h: "Contoh", rows: [["Bunga 6 persen", "72 : 6 = 12 tahun"], ["Bunga 12 persen", "72 : 12 = 6 tahun"]] }, tip: "Ini cuma tebakan cepat, tapi cukup dekat.", anim: "r72" },
          { t: "pick", q: "Bunganya 8 persen setahun. 72 dibagi 8, jadi uangmu dua kali lipat dalam…", opts: ["Sekitar 9 tahun", "Sekitar 2 tahun", "Sekitar 30 tahun"], why: "72 : 8 = 9. Trik ini cuma perkiraan, tapi cukup dekat." },
          { t: "blank", q: "Bunga adalah bayaran untuk ___.", opts: ["menunggu", "tidur", "berlari"], why: "Yang menabung menunggu. Yang meminjam membayar supaya bisa memakai uangnya lebih cepat." }
        ] },
      { id: "u43l2", title: "Untung besar, risiko besar", icon: "triangle-alert",
        goal: "Mengerti bahwa untung besar selalu datang dengan risiko.",
        recap: ["Risiko artinya mungkin rugi.", "Makin besar untung yang mungkin, makin besar risikonya.", "Janji untung besar yang pasti adalah tanda bahaya."],
        steps: [
          { t: "card", title: "Aman tapi kecil, besar tapi berisiko", art: "hand-coins", text: ["Risiko artinya mungkin rugi. Bandingkan dua cara memakai uang:"], vs: { a: ["shield-check", "Menabung di bank", "Hampir tidak ada risikonya. Bunganya kecil."], b: ["store", "Membuka toko", "Bisa untung besar, bisa juga tutup dan rugi."] }, post: ["Kalau untungnya sama-sama kecil, tidak ada yang mau ambil risiko."], anim: "risiko" },
          { t: "pick", q: "Mana yang paling berisiko?", opts: ["Memakai semua uangmu untuk membuka toko", "Menabung di bank", "Membeli beras untuk dimakan"], why: "Toko bisa ramai, bisa juga sepi lalu tutup. Tabungan di bank dijaga LPS." },
          { t: "card", title: "Kalau terlalu bagus", lead: "Ada yang janji uangmu pasti jadi dua kali lipat? Tanya: kalau benar semudah itu, kenapa ia butuh uangmu?", art: "triangle-alert", text: [], flow: { h: "Cara kerja banyak penipuan", s: [["megaphone", "Penipu menjanjikan untung besar yang pasti.", "key"], ["users", "Orang pertama dibayar pakai uang orang berikutnya."], ["users-round", "Jadi harus selalu ada orang baru."], ["circle-x", "Kalau tidak ada orang baru, uangnya habis.", "bad"]] }, anim: "ponzi" },
          { t: "card", title: "Uang digital yang hancur", lead: "Tahun 2022, sebuah uang digital bernama UST menjanjikan bunga sekitar 20 persen setahun.", art: "trending-down", text: ["Itu jauh lebih tinggi dari bunga bank. Begitu orang mulai ragu, semua buru-buru menjual. Dalam sekitar seminggu nilainya hampir habis."], see: "Terra-LUNA runtuh", anim: "bubble" },
          { t: "tf", q: "Kalau ada yang menjanjikan untung besar dan pasti, kita perlu curiga.", a: true, why: "Untung besar selalu ada risikonya. Yang bilang tidak ada risikonya sedang menyembunyikan sesuatu." },
          { t: "match", q: "Pasangkan dengan sifatnya", pairs: [["Menabung di bank", "Aman, bunganya kecil"], ["Membuka toko", "Bisa untung, bisa rugi"], ["Janji uang pasti jadi dua kali lipat", "Tanda bahaya"]], why: "Makin besar untung yang mungkin, makin besar risikonya. Yang besar dan pasti itu tidak ada." },
        ] },
      { id: "u43l3", title: "Saat bunga naik", icon: "users",
        goal: "Tahu siapa yang kena saat bunga naik, dan apa yang terjadi sesudahnya.",
        recap: ["Bunga naik: yang menabung senang, yang berutang berat.", "Harga saham cenderung turun, karena menabung jadi lebih menarik.", "Bunga dinaikkan untuk mengerem harga. Efek sampingnya, usaha bisa melambat."],
        steps: [
          { t: "card", title: "Rem ekonomi", art: "gauge", text: ["Kalau harga naik terlalu cepat, bank sentral menaikkan bunga. Meminjam jadi mahal, orang belanja lebih pelan, dan harga ikut melambat."], tip: "Remnya manjur, tapi ada akibatnya. Usaha yang hidup dari pinjaman ikut susah.", anim: "rem" },
          { t: "card", title: "Obat yang pahit", art: "thermometer", text: ["Akhir 1970-an, harga di Amerika naik lebih dari 10 persen setahun. Paul Volcker, ketua bank sentral Amerika, menaikkan bunga sampai mendekati 20 persen.", "Harga berhenti berlari. Tapi ekonomi Amerika mengecil, namanya resesi. Negara yang berutang dolar ikut susah."], see: "Volcker menaikkan suku bunga", tip: "Bank sentral Amerika namanya The Fed.", anim: "obat" },
          { t: "match", q: "Bunga naik tajam. Siapa merasakan apa?", pairs: [["Yang menabung di bank", "Bunganya naik"], ["Yang mencicil rumah dengan bunga berubah", "Cicilannya naik"], ["Usaha baru yang hidup dari uang investor", "Lebih sulit mendapat uang"], ["Pemilik saham", "Harganya cenderung turun"]], why: "Penabung senang, peminjam terjepit. Satu keputusan, banyak akibat." },
          { t: "card", title: "2022: terasa sampai Jakarta", art: "network", text: ["Tahun 2022, harga di Amerika naik cepat lagi. The Fed menaikkan bunga paling cepat dalam 40 tahun."], flow: { s: [["landmark", "Bunganya dari hampir nol ke atas 5 persen, dalam 16 bulan.", "key"], ["circle-dollar-sign", "Uang pindah ke Amerika. Dolar naik, rupiah melemah.", "bad"], ["landmark", "Bank Indonesia ikut menaikkan bunga."], ["trending-down", "Saham GoTo dan Bukalapak jatuh jauh di bawah harga pertamanya.", "bad"]] }, see: "The Fed menaikkan bunga tercepat dalam 40 tahun", anim: "modal" },
          { t: "pick", q: "Kenapa harga saham cenderung turun saat bunga naik?", opts: ["Menyimpan uang di bank jadi lebih menarik", "Perusahaan dilarang berjualan", "Bursa sahamnya ditutup"], why: "Sebagian orang memindahkan uangnya ke bank. Perusahaan juga membayar bunga utang yang lebih mahal." },
          { t: "tf", q: "Menaikkan suku bunga bisa menurunkan inflasi tanpa efek samping apa pun.", a: false, why: "Ada efek sampingnya: pinjaman jadi mahal dan usaha melambat. Bank sentral selalu menimbang keduanya." }
        ] }
    ] },

  // ---------------------------------------------------------------- 4. Utang dan kepercayaan
  { id: "u44", title: "Debt & Trust: The Essentials", icon: "landmark",
    desc: "Kenapa utang bisa membuat kaya atau bangkrut, dan kenapa bank bisa runtuh dalam sehari.",
    lessons: [
      { id: "u44l1", title: "Utang itu kaca pembesar", icon: "scale",
        goal: "Mengerti kenapa utang membuat untung dan rugi sama-sama lebih besar.",
        recap: ["Utang memperbesar untung, dan juga memperbesar rugi.", "Harga turun sedikit saja bisa menghabiskan uangmu sendiri.", "Orang yang sangat pintar pun bisa jatuh karena utang yang terlalu besar."],
        steps: [
          { t: "card", title: "Saat harga naik", art: "house", text: ["Kamu membeli rumah Rp500 juta. Uangmu sendiri Rp100 juta, sisanya pinjam dari bank. Lalu harga rumahnya naik sedikit."], calc: { h: "Rumah naik 10 persen", rows: [["Harga rumah sekarang", "Rp550 juta", "up"], ["Utang ke bank", "Rp400 juta"], ["Sisanya untukmu", "Rp150 juta", "sum up good"]], note: "Rumahnya cuma naik sedikit, tapi uangmu dari Rp100 juta jadi Rp150 juta." }, anim: "kaca" },
          { t: "card", title: "Saat harga turun", art: "search", text: ["Sekarang kebalikannya: harga rumahnya turun. Utangnya tidak ikut turun."], calc: { h: "Rumah turun 20 persen", rows: [["Harga rumah sekarang", "Rp400 juta", "down"], ["Utang ke bank", "Rp400 juta"], ["Sisanya untukmu", "Rp0", "sum down bad"]], note: "Rumahnya masih ada harganya, tapi semua uangmu sendiri sudah habis." }, tip: "Memakai utang supaya untungnya lebih besar disebut leverage.", anim: "kaca" },
          { t: "pick", q: "Kamu membeli gerobak Rp10 juta: Rp2 juta uangmu, Rp8 juta pinjaman. Harganya turun jadi Rp8 juta. Uangmu tinggal berapa?", opts: ["Habis, nol", "Rp2 juta", "Rp10 juta"], why: "Gerobaknya laku Rp8 juta, dan semuanya untuk membayar utang." },
          { t: "tf", q: "Utang bisa membuat untung lebih besar, tapi juga membuat rugi lebih besar.", a: true, why: "Seperti kaca pembesar: apa pun yang dilihat jadi besar, yang bagus dan yang jelek." },
          { t: "card", title: "Orang pintar pun bisa jatuh", lead: "Tahun 1998, sebuah perusahaan Amerika bernama LTCM berutang sangat besar untuk mencari untung.", art: "brain", text: ["Dua orang di dalamnya pemenang Hadiah Nobel. Tetap saja, mereka rugi 4,6 miliar dolar dalam beberapa bulan."], see: "LTCM runtuh dan diselamatkan 14 bank", anim: "ltcm" },
          { t: "blank", q: "Memakai utang supaya untungnya lebih besar disebut ___.", opts: ["leverage", "barter", "inflasi"], why: "Lever artinya tuas: tenaga kecil, gerakannya besar. Bisa ke atas, bisa ke bawah." }
        ] },
      { id: "u44l2", title: "Bank hidup dari kepercayaan", icon: "landmark",
        goal: "Mengerti kenapa bank yang baik-baik saja bisa jatuh karena orang panik.",
        recap: ["Bank hanya menyimpan sebagian kecil uang kita.", "Kalau semua orang mengambil uang bersamaan, itu namanya rush.", "Sekarang ada LPS yang menjaga tabungan kita."],
        steps: [
          { t: "card", title: "Uangnya sedang berkeliling", art: "piggy-bank", text: ["Kamu sudah tahu: uang tabungan dipinjamkan ke orang lain."], flow: { s: [["piggy-bank", "Kamu menabung di bank."], ["landmark", "Bank menyisakan sedikit untuk yang mau mengambil uang."], ["house", "Sebagian besar dipinjamkan."], ["users-round", "Semua aman, asal tidak semua orang mengambil uangnya di hari yang sama.", "key"]] }, tip: "Mochtar Riady, salah satu bankir besar Indonesia, bilang bank itu bisnis kepercayaan.", anim: "bank" },
          { t: "pick", q: "Kenapa bank tidak bisa membayar semua orang di hari yang sama?", opts: ["Uangnya sedang dipinjamkan ke orang lain", "Bank menyembunyikan uangnya", "Banknya sedang libur"], why: "Pinjaman dikembalikan sedikit demi sedikit, jadi uangnya belum semua kembali." },
          { t: "card", title: "BCA, Mei 1998", lead: "Mei 1998 terjadi kerusuhan. Orang takut, lalu ramai-ramai mengambil uangnya dari BCA.", art: "users-round", text: ["Padahal BCA bank milik swasta terbesar saat itu. Akhirnya negara turun tangan dan mengambil alih BCA."], see: "Kerusuhan Mei 1998 dan BCA diambil alih negara", tip: "Orang ramai-ramai mengambil uang dari bank karena takut: itu namanya rush.", anim: "rush" },
          { t: "tf", q: "Bank yang baik-baik saja pun bisa jatuh kalau semua orang panik.", a: true, why: "Uangnya sedang dipinjamkan. Kalau semua orang mengambil bersamaan, uang di bank habis." },
          { t: "card", title: "Lalu dibuatlah penjaga", art: "shield-check", text: ["Sesudah banyak rush, negara membuat penjaga tabungan. Kalau sebuah bank tutup, uang penabung diganti sampai batas tertentu."], list: [["landmark", "Amerika, 1933: FDIC", ""], ["shield-check", "Indonesia, 2005: LPS", "Lembaga Penjamin Simpanan."]], tip: "Kalau orang tahu uangnya aman, mereka tidak perlu panik.", see: "LPS mulai menjamin simpanan", anim: "jamin" },
          { t: "blank", q: "Orang ramai-ramai mengambil uang dari bank karena takut disebut ___.", opts: ["rush", "pesta", "libur"], why: "Sekarang rush bisa terjadi lewat HP. Tahun 2023, penabung sebuah bank di Amerika menarik 42 miliar dolar dalam sehari." }
        ] },
      { id: "u44l3", title: "Kenapa ada krisis?", icon: "users",
        goal: "Mengenali urutan sebuah krisis.",
        recap: ["Krisis biasanya dimulai saat semua orang berani berutang banyak.", "Kejutan kecil membuat orang panik.", "Yang ikut menanggung sering orang yang tidak bersalah."],
        steps: [
          { t: "card", title: "Cerita yang berulang", art: "repeat", text: ["Krisis artinya ekonomi tiba-tiba jatuh. Hampir semuanya punya urutan yang sama."], flow: { s: [["sun", "Keadaan sedang bagus. Orang berani berutang banyak.", "good"], ["trending-up", "Harga rumah dan saham naik. Semua orang merasa pintar."], ["zap", "Lalu datang kejutan kecil.", "key"], ["trending-down", "Yang utangnya besar terpaksa menjual. Harga turun.", "bad"], ["users-round", "Yang lain ikut panik.", "bad"]] }, anim: "siklus" },
          { t: "card", title: "Indonesia, 1997", art: "landmark", text: ["November 1997, pemerintah menutup 16 bank sekaligus. Waktu itu belum ada LPS.", "Orang di bank lain takut uangnya hilang juga, lalu ramai-ramai mengambilnya. Kamu sudah tahu namanya: rush."], see: "16 bank dilikuidasi", anim: "rush" },
          { t: "order", q: "Empat krisis bank, iramanya sama. Urutkan dari yang paling lama", why: "London 1866, Jakarta 1997, New York 2008, California 2023. Caranya berubah, dari antre di loket sampai menarik lewat aplikasi, tapi kepanikannya sama.", items: ["Bank Overend Gurney runtuh", "16 bank dilikuidasi", "Lehman Brothers bangkrut", "Silicon Valley Bank runtuh"] },
          { t: "match", q: "Banyak bank jatuh. Siapa menanggung apa?", pairs: [["Penabung yang tidak dijaga LPS", "Tabungannya bisa hilang"], ["Semua yang membayar pajak", "Ikut membayar biaya penyelamatan"], ["Usaha kecil", "Sulit meminjam uang"]], why: "Karena itu negara membuat LPS dan OJK: supaya krisisnya tidak menyebar." },
          { t: "pick", q: "Tahun 1997, 16 bank ditutup. Kenapa orang di bank lain ikut panik?", opts: ["Belum ada yang menjaga tabungan mereka", "Mereka ingin membeli es krim", "Bank lain sedang libur"], why: "Kalau tabungan tidak dijaga, semua orang ingin mengambil uangnya duluan." },
          { t: "tf", q: "Kalau bank jatuh, cuma pemilik banknya yang rugi.", a: false, why: "Negara sering ikut menolong pakai uang pajak. Jadi orang yang tidak ikut berutang pun ikut membayar." }
        ] }
    ] },

  // ---------------------------------------------------------------- 5. Negara
  { id: "u45", title: "Government: The Essentials", icon: "building-2",
    desc: "Dari mana uang negara, ke mana perginya, dan kapan negara malah membuat masalah baru.",
    lessons: [
      { id: "u45l1", title: "Dari mana uang negara?", icon: "receipt",
        goal: "Tahu dari mana uang negara, dan dipakai untuk apa.",
        recap: ["Uang negara paling banyak datang dari pajak.", "Dipakai untuk sekolah, jalan, rumah sakit, dan banyak lagi.", "Kalau uangnya kurang, namanya defisit. Biasanya negara meminjam."],
        steps: [
          { t: "card", title: "Kamu ikut membayar", art: "receipt", text: ["Pajak adalah uang yang dibayar semua orang untuk negara. Di Indonesia, ini sumber uang negara yang paling besar."], list: [["shopping-cart", "Saat belanja", "Harga barang di toko sudah termasuk pajak."], ["wallet", "Saat gajian", "Sebagian gaji orang dewasa dibayarkan sebagai pajak."], ["pickaxe", "Dari hasil bumi", "Negara juga dapat uang dari minyak dan tambang."], ["hand-coins", "Kalau masih kurang", "Negara meminjam. Kekurangannya disebut defisit."]], anim: "pajak" },
          { t: "card", title: "Dipakai untuk apa?", art: "route", text: ["Untuk banyak hal, misalnya:"], list: [["school", "Guru dan sekolah"], ["route", "Jalan dan jembatan"], ["hospital", "Rumah sakit"], ["shield-check", "Polisi dan tentara"], ["hand-helping", "Menolong keluarga miskin"], ["fuel", "Subsidi: membuat bensin dan listrik lebih murah"]], post: ["Subsidi artinya negara ikut membayar sebagian harganya, jadi kamu membayar lebih murah."], tip: "Daftar rencana uang negara untuk setahun namanya APBN.", anim: "apbn" },
          { t: "pick", q: "Dari mana uang negara paling banyak datang?", opts: ["Dari pajak", "Dari hadiah negara lain", "Dari menang undian"], why: "Kamu ikut membayar pajak setiap belanja di toko." },
          { t: "match", q: "Pasangkan dengan artinya", pairs: [["Pajak", "Uang yang dibayar semua orang untuk negara"], ["Subsidi", "Negara ikut membayar sebagian harga"], ["Defisit", "Belanja lebih besar dari uangnya"], ["APBN", "Rencana uang negara setahun"]], why: "Empat kata ini sering muncul di berita tentang negara." },
          { t: "tf", q: "Kalau belanja negara lebih besar dari uangnya, negara biasanya meminjam.", a: true, why: "Kekurangannya disebut defisit. Meminjamnya bisa dengan menjual obligasi." },
          { t: "blank", q: "Kalau belanja lebih besar dari uangnya, itu namanya ___.", opts: ["defisit", "untung", "tabungan"], why: "Orang juga bisa defisit: uang jajan Rp50 ribu, belanjanya Rp70 ribu." }
        ] },
      { id: "u45l2", title: "Saat negara menolong", icon: "shield-check",
        goal: "Tahu kapan negara bisa menolong, dan bagaimana caranya.",
        recap: ["Negara mengerjakan hal yang sulit dikerjakan sendirian, seperti jalan.", "Bantuan uang langsung ke keluarga miskin namanya BLT.", "Pengawas seperti OJK melindungi kita dari penipu."],
        steps: [
          { t: "card", title: "Susah kalau sendirian", art: "building-2", text: ["Beberapa hal lebih mudah kalau negara yang mengurus:"], list: [["route", "Jalan", "Dipakai semua orang."], ["shield-check", "Keamanan", "Polisi dan tentara."], ["gavel", "Aturan main", "OJK mengawasi bank. KPPU menjaga supaya penjual bersaing dengan jujur."], ["landmark", "Tabungan", "LPS mengganti uangmu kalau bank tutup."]], anim: "publik" },
          { t: "card", title: "Bantuan langsung, 2005", art: "hand-helping", text: ["Dulu negara membayar sebagian harga bensin supaya murah. Lama-lama biayanya terlalu besar."], calc: { h: "Harga bensin naik, 2005", rows: [["Seliter, sebelumnya", "Rp2.400"], ["Seliter, sesudahnya", "Rp4.500", "up bad"], ["Bantuan untuk keluarga miskin", "Rp100.000", "good", "setiap bulan"]] }, tip: "Bantuan uang langsung ini namanya BLT.", see: "Harga BBM naik 2005 dan BLT", anim: "blt" },
          { t: "pick", q: "Kenapa bantuan uang langsung lebih tepat daripada membuat bensin murah untuk semua?", opts: ["Uangnya sampai ke keluarga yang susah", "Karena bensin itu bau", "Karena uangnya tidak pernah habis"], why: "Kalau bensin murah untuk semua, yang punya banyak mobil malah dapat paling banyak." },
          { t: "tf", q: "OJK dan KPPU bertugas melindungi pembeli dan penabung.", a: true, why: "OJK mengawasi bank, KPPU mengawasi penjual. Kalau ada yang curang, mereka bertindak." },
          { t: "match", q: "Pasangkan dengan tugasnya", pairs: [["LPS", "Mengganti tabungan kalau bank tutup"], ["Bank Indonesia", "Menjaga nilai rupiah"], ["OJK", "Mengawasi bank"], ["KPPU", "Menjaga penjual bersaing dengan jujur"]], why: "Empat penjaga ini bekerja setiap hari, walaupun jarang kelihatan." },
          { t: "blank", q: "Bantuan uang langsung untuk keluarga miskin disebut ___.", opts: ["BLT", "LPS", "KPPU"], why: "Singkatan dari Bantuan Langsung Tunai." }
        ] },
      { id: "u45l3", title: "Saat negara keliru", icon: "triangle-alert",
        goal: "Melihat kapan keputusan negara membuat masalah baru.",
        recap: ["Mencetak uang dan mematok harga terasa gampang, tapi ada akibatnya.", "Yang menanggung akibatnya sering orang lain.", "Selalu tanya: apa yang terjadi sesudahnya?"],
        steps: [
          { t: "card", title: "Jalan pintas", art: "zap", text: ["Kalau uang negara kurang, menaikkan pajak tidak disukai orang. Jadi jalan pintas terasa menarik:"], list: [["printer", "Mencetak uang", "Akibatnya harga-harga naik."], ["lock", "Mematok harga", "Akibatnya barang hilang dari toko."], ["hand-coins", "Berutang terus", "Akibatnya utang dan bunganya menumpuk."]], ex: "Indonesia pernah mencobanya tahun 1960-an. Uang dicetak terus, dan harga naik gila-gilaan.", anim: "cetak" },
          { t: "card", title: "Pajak yang tidak jadi pergi", art: "receipt", text: [], flow: { h: "Pajak gaji di Inggris", s: [["swords", "1799: dibuat untuk membayar perang.", "key"], ["circle-x", "1816: perangnya selesai, pajaknya dihapus."], ["receipt", "1842: dipungut lagi, dan masih ada sampai sekarang."]] }, tip: "Yang katanya cuma sementara, kadang jadi selamanya.", see: "Pitt memperkenalkan pajak penghasilan", anim: "menetap" },
          { t: "pick", q: "Negara mencetak banyak uang untuk menutup defisit. Apa yang terjadi sesudahnya?", opts: ["Harga-harga naik", "Semua utang hilang begitu saja", "Barang jadi lebih murah"], why: "Uangnya bertambah, barangnya tidak. Semua orang ikut menanggung, lewat harga yang naik." },
          { t: "match", q: "Apa akibat sesudahnya?", pairs: [["Harga dipaksa terlalu murah", "Barang hilang dari toko"], ["Uang dicetak terlalu banyak", "Harga-harga naik"], ["Berutang terus-menerus", "Utang dan bunganya menumpuk"]], why: "Semuanya terasa enak di awal. Akibatnya datang belakangan." },
          { t: "tf", q: "Semua yang dilakukan negara itu buruk.", a: false, why: "Menjaga tabungan dan memberi bantuan tunai menolong banyak orang. Jadi lihat akibatnya satu-satu." },
          { t: "blank", q: "Saat mendengar aturan baru, tanya: siapa yang kena, dan apa yang terjadi ___?", opts: ["sesudahnya", "kemarin", "di mimpi"], why: "Yang enak hari ini bisa mahal sesudahnya. Yang berat hari ini bisa bagus sesudahnya." }
        ] }
    ] },

  // ---------------------------------------------------------------- 6. Dunia terhubung
  { id: "u46", title: "A Connected World: The Essentials", icon: "ship",
    desc: "Kenapa rupiah naik-turun, dan bagaimana keputusan di negara lain terasa sampai warung.",
    lessons: [
      { id: "u46l1", title: "Uang juga punya harga", icon: "banknote",
        goal: "Mengerti apa itu kurs, dan apa akibatnya kalau rupiah melemah.",
        recap: ["Kurs adalah harga uang satu negara dalam uang negara lain.", "Rupiah melemah artinya dolar jadi lebih mahal.", "Barang dari luar negeri ikut jadi mahal."],
        steps: [
          { t: "card", title: "Harga satu dolar", art: "circle-dollar-sign", text: ["Uang negara lain bisa dibeli, seperti cabai. Harganya disebut kurs.", "Misalnya satu dolar Amerika harganya Rp16.000."], tip: "Kalau dolar makin mahal, orang bilang rupiah melemah. Kalau dolar makin murah, rupiah menguat.", anim: "kurs" },
          { t: "card", title: "Siapa yang butuh dolar?", art: "arrow-left-right", text: ["Harganya naik turun karena tarik-menarik, sama seperti cabai:"], vs: { a: ["shopping-cart", "Yang butuh dolar", "Orang yang membeli barang dari luar negeri: gandum, minyak, HP."], b: ["ship", "Yang membawa dolar", "Orang yang menjual ke luar negeri: kopi, sawit. Juga turis asing."] }, tip: "Kalau lebih banyak yang butuh, dolar jadi mahal dan rupiah melemah.", anim: "dolar" },
          { t: "pick", q: "Rupiah melemah. Siapa yang senang?", opts: ["Penjual kopi ke luar negeri", "Penjual HP dari luar negeri", "Orang yang mau liburan ke Amerika"], why: "Ia dibayar pakai dolar. Dolarnya sekarang bisa ditukar dengan rupiah lebih banyak." },
          { t: "match", q: "Apa yang terjadi pada dolar di Indonesia?", pairs: [["Banyak turis asing datang", "Dolar masuk"], ["Kita membeli minyak dari luar negeri", "Dolar keluar"]], why: "Dolar yang masuk membuat rupiah menguat. Dolar yang keluar membuat rupiah melemah." },
          { t: "tf", q: "Mi instan dibuat di Indonesia, jadi harganya tidak terpengaruh dolar.", a: false, why: "Mi dibuat dari gandum, dan hampir semua gandumnya dibeli dari luar negeri pakai dolar." },
          { t: "blank", q: "Harga satu dolar dalam rupiah disebut ___.", opts: ["kurs", "pajak", "bunga"], why: "Kurs berubah setiap hari, seperti harga di pasar." }
        ] },
      { id: "u46l2", title: "Jauh di sana, terasa di sini", icon: "network",
        goal: "Melihat bagaimana kejadian di negara lain sampai ke sini.",
        recap: ["Uang berpindah ke negara yang memberi bunga lebih tinggi.", "Kalau uang pergi dari Indonesia, rupiah melemah.", "Rasa takut bisa menular dari satu negara ke negara lain."],
        steps: [
          { t: "card", title: "Uang suka berpindah", lead: "Orang kaya dan perusahaan besar menaruh uangnya di negara yang memberi hasil lebih baik.", art: "globe", text: [], flow: { h: "Kalau bunga di Amerika naik", s: [["percent", "Menyimpan uang di Amerika jadi lebih menarik.", "key"], ["plane", "Sebagian uang pergi dari Indonesia."], ["circle-dollar-sign", "Banyak orang mencari dolar."], ["trending-down", "Rupiah melemah.", "bad"]] }, anim: "modal" },
          { t: "card", title: "Takut bisa menular", art: "plane", text: [], flow: { h: "Asia, 1997", s: [["flag", "Juli 1997: uang Thailand tiba-tiba jatuh nilainya.", "key"], ["users-round", "Orang takut negara tetangganya akan sama, lalu buru-buru menarik uangnya."], ["globe", "Indonesia, Malaysia, dan Korea Selatan ikut kena.", "bad"], ["hand-coins", "Banyak perusahaan Indonesia punya utang dolar. Rupiah jatuh, utangnya jadi raksasa.", "bad"]] }, see: "Krisis Asia dimulai di Thailand", anim: "menular" },
          { t: "pick", q: "Sebuah perusahaan Indonesia berutang 1 juta dolar. Rupiah jatuh. Apa yang terjadi?", opts: ["Butuh lebih banyak rupiah untuk melunasinya", "Utangnya hilang", "Utangnya jadi lebih ringan"], why: "Utangnya tetap 1 juta dolar. Tapi satu dolar sekarang jauh lebih mahal." },
          { t: "order", q: "Tiga krisis saat uang asing kabur. Urutkan dari yang paling lama", why: "Amerika Latin 1982, Asia 1997, Turki 2018. Ketiganya punya banyak utang dolar saat uang asing berbalik keluar.", items: ["Krisis utang Amerika Latin", "Krisis Asia dimulai di Thailand", "Krisis lira Turki"] },
          { t: "tf", q: "Masalah di satu negara bisa menular ke negara tetangganya.", a: true, why: "Itu yang terjadi tahun 1997. Dimulai di Thailand, lalu sampai ke Indonesia." },
          { t: "blank", q: "Kalau bunga di Amerika naik tinggi, rupiah biasanya ___.", opts: ["melemah", "menguat", "hilang"], why: "Uang pergi mencari bunga yang lebih tinggi. Ini terjadi lagi tahun 2022." }
        ] },
      { id: "u46l3", title: "Kenapa negara berdagang?", icon: "ship",
        goal: "Mengerti kenapa negara saling berdagang, dan siapa yang membayar tarif.",
        recap: ["Tiap negara membuat yang paling ia kuasai, lalu bertukar.", "Barang jadi lebih murah, tapi ada pekerja yang rugi.", "Tarif adalah pajak untuk barang dari luar negeri. Sebagian besar dibayar pembelinya sendiri."],
        steps: [
          { t: "card", title: "Tiap negara punya keahlian", art: "ship", text: ["Tidak ada negara yang bisa membuat semuanya dengan mudah."], vs: { a: ["pickaxe", "Indonesia", "Punya banyak sawit, kopi, dan batu bara."], b: ["plane", "Negara lain", "Lebih pandai membuat pesawat atau mobil."] }, tip: "Menjual ke luar negeri namanya ekspor. Membeli dari luar negeri namanya impor.", anim: "tukar" },
          { t: "card", title: "Tapi ada yang rugi", art: "factory", text: ["Barang dari luar negeri sering lebih murah. Pembeli senang.", "Tapi pabrik di dalam negeri yang kalah bersaing bisa tutup, dan pekerjanya harus mencari pekerjaan baru."], tip: "Karena itu ada negara yang memasang tarif: pajak untuk barang dari luar negeri.", anim: "tutup" },
          { t: "card", title: "Tarif Amerika, 2025", art: "ship", text: ["April 2025, Presiden Trump mengumumkan tarif untuk barang dari hampir semua negara."], calc: { h: "Tarif untuk barang Indonesia", rows: [["April 2025, diumumkan", "32 persen", "bad"], ["Juli 2025, sesudah berunding", "19 persen", "down good"]], note: "Harga saham di seluruh dunia sempat jatuh. Tahun 2026, pengadilan tertinggi Amerika membatalkan tarif ini." }, see: "Tarif 'Liberation Day' Trump", anim: "dagang" },
          { t: "match", q: "Amerika memasang tarif untuk sepatu dari luar negeri. Siapa merasakan apa?", pairs: [["Pembeli di Amerika", "Harga sepatunya naik"], ["Pabrik sepatu di Amerika", "Saingannya berkurang"], ["Pabrik sepatu di Indonesia", "Pesanannya bisa berkurang"]], why: "Satu tarif, tiga akibat yang berbeda." },
          { t: "pick", q: "Siapa yang akhirnya membayar sebagian besar tarif?", opts: ["Pembeli di negara yang memasang tarif", "Negara yang menjual barangnya", "Tidak ada yang membayar"], why: "Tarif dibayar saat barang masuk. Lalu harganya di toko ikut naik." },
          { t: "tf", q: "Kalau semua negara saling memasang tarif tinggi, perdagangan dunia bisa turun tajam.", a: true, why: "Ini terjadi tahun 1930-an. Amerika memasang tarif tinggi, negara lain membalas, dan semua ikut rugi." }
        ] }
    ] },

  // ---------------------------------------------------------------- 7. Produktivitas
  { id: "u47", title: "Productivity: The Essentials", icon: "factory",
    desc: "Dari mana kemakmuran jangka panjang datang, dan bagaimana teknologi menggeser pekerjaan.",
    lessons: [
      { id: "u47l1", title: "Kenapa ada negara kaya?", icon: "sprout",
        goal: "Mengerti kenapa ada negara yang lebih kaya.",
        recap: ["Negara jadi kaya kalau orangnya bisa membuat lebih banyak dalam waktu yang sama.", "Itu namanya produktivitas.", "Yang menolong: alat, jalan, sekolah, dan aturan yang adil."],
        steps: [
          { t: "card", title: "Dua petani, satu jam", art: "tractor", text: ["Dua petani sama-sama rajin. Hasilnya beda jauh."], vs: { a: ["sprout", "Pakai cangkul", "Selesai sepetak kecil."], b: ["tractor", "Pakai traktor", "Selesai berkali-kali lipat."] }, tip: "Seberapa banyak yang bisa dibuat dalam satu jam disebut produktivitas.", anim: "produktif" },
          { t: "card", title: "Apa yang menolong?", art: "rocket", text: ["Orang bisa menghasilkan lebih banyak kalau punya:"], list: [["wrench", "Alat yang bagus", "Dari traktor sampai komputer."], ["route", "Jalan dan listrik", "Supaya barang cepat sampai dan mesin bisa menyala."], ["graduation-cap", "Sekolah", "Supaya tahu cara memakai alatnya."], ["gavel", "Aturan yang adil", "Supaya orang berani membuka usaha."]], ex: "Tahun 1960-an Korea Selatan termasuk negara miskin. Sekarang mobil dan HP buatannya dipakai di seluruh dunia.", anim: "bahan" },
          { t: "pick", q: "Apa yang membuat sebuah negara jadi kaya dalam waktu lama?", opts: ["Orangnya bisa membuat lebih banyak dalam waktu yang sama", "Mencetak uang sebanyak-banyaknya", "Harga barangnya mahal"], why: "Mencetak uang tidak menambah barang. Yang menambah barang adalah alat, sekolah, dan kerja yang pintar." },
          { t: "tf", q: "Kalau pekerja bisa membuat lebih banyak dalam satu jam, lama-lama gajinya cenderung naik.", a: true, why: "Tukang roti yang bisa membuat 100 roti sehari lebih berharga daripada yang cuma bisa membuat 10." },
          { t: "match", q: "Pasangkan dengan contohnya", pairs: [["Alat yang bagus", "Traktor"], ["Jalan dan listrik", "Jalan tol"], ["Sekolah", "Belajar jadi tukang las"], ["Aturan yang adil", "Janji dagang harus ditepati"]], why: "Keempatnya saling membutuhkan. Mesin bagus tidak berguna kalau tidak ada yang bisa memakainya." },
          { t: "blank", q: "Seberapa banyak yang bisa dibuat dalam satu jam disebut ___.", opts: ["produktivitas", "inflasi", "pajak"], why: "Bukan soal bekerja lebih lama, tapi bekerja dengan cara yang lebih baik." }
        ] },
      { id: "u47l2", title: "Mesin mengganti pekerjaan", icon: "factory",
        goal: "Melihat apa yang terjadi pada pekerjaan saat mesin baru datang.",
        recap: ["Mesin baru membuat barang lebih murah.", "Ada pekerjaan yang hilang, ada pekerjaan baru yang muncul.", "Yang mau belajar alat baru biasanya lebih siap."],
        steps: [
          { t: "card", title: "Mesin tenun", art: "hammer", text: ["Sekitar 200 tahun lalu di Inggris, mesin mulai menenun kain. Mesinnya jauh lebih cepat, jadi banyak penenun kehilangan pekerjaan.", "Sebagian penenun marah dan merusak mesin di malam hari. Mereka disebut Luddite."], see: "Kaum Luddite merusak mesin tenun", tip: "Kain jadi jauh lebih murah. Tapi para penenun tidak ikut senang.", anim: "luddite" },
          { t: "card", title: "Pabrik mobil Ford", art: "factory", text: ["Tahun 1913, pabrik Ford membuat mobilnya bergerak melewati para pekerja. Tiap orang mengerjakan satu bagian saja. Jadi jauh lebih cepat!", "Tapi pekerjaannya membosankan dan banyak yang berhenti. Tahun 1914 Ford menaikkan gaji sekitar dua kali lipat, dan mereka bertahan."], see: "Ford menggaji lima dolar sehari", anim: "ford" },
          { t: "tf", q: "Saat mesin baru datang, ada pekerjaan yang hilang dan ada pekerjaan baru yang muncul.", a: true, why: "Dulu tidak ada sopir truk atau pembuat aplikasi. Tapi yang kehilangan pekerjaan belum tentu yang mendapat pekerjaan baru." },
          { t: "card", title: "Sekarang giliran AI", art: "cpu", text: ["Mesin baru menyebar makin cepat."], vs: { a: ["factory", "Mesin uap", "Butuh puluhan tahun untuk menyebar."], b: ["cpu", "ChatGPT", "Dipakai sekitar 100 juta orang dalam dua bulan."] }, post: ["Dulu mesin membantu otot. AI membantu pekerjaan berpikir, seperti menulis dan menghitung. Akhir ceritanya belum ada yang tahu."], see: "ChatGPT dirilis", anim: "cepat" },
          { t: "order", q: "Dari mesin uap sampai AI. Urutkan dari yang paling lama", why: "Mesin uap Watt 1769, Luddite 1811, ban berjalan Ford 1913, ChatGPT 2022. Jarak antar-gelombang teknologi makin pendek.", items: ["James Watt mematenkan mesin uap baru", "Kaum Luddite merusak mesin tenun", "Ban berjalan pertama di pabrik Ford", "ChatGPT dirilis"] },
          { t: "pick", q: "Mesin baru datang. Siapa yang biasanya paling siap?", opts: ["Yang belajar memakainya", "Yang pura-pura tidak tahu", "Yang merusaknya"], why: "Dari dulu sampai sekarang, yang mau belajar alat baru biasanya lebih mudah menemukan pekerjaan." }
        ] },
      { id: "u47l3", title: "Membaca krisis 1998", icon: "map",
        goal: "Memakai tujuh ide untuk mengerti satu kejadian besar.",
        recap: ["Kejadian besar biasanya melibatkan banyak ide sekaligus.", "Yang menentukan jalan panjangnya adalah produktivitas.", "Bawa pertanyaannya ke setiap berita: siapa yang kena, lalu apa?"],
        steps: [
          { t: "card", title: "Jalan menanjak", art: "mountain", text: ["Ekonomi itu seperti bersepeda di jalan menanjak. Makin pandai kita membuat barang, makin tinggi kita naik.", "Tapi di jalan ada lubang yang mengguncang:"], list: [["shopping-cart", "Harga melonjak"], ["coins", "Uang dicetak terlalu banyak"], ["percent", "Bunga naik"], ["landmark", "Utang dan panik"], ["building-2", "Aturan negara yang keliru"], ["ship", "Kejadian di negara lain"]], anim: "jalan" },
          { t: "card", title: "Krisis 1998", art: "map", text: ["Tahun 1998 Indonesia kena banyak lubang sekaligus:"], list: [["percent", "Bunga dan risiko", "Perusahaan meminjam dolar karena bunganya lebih murah."], ["ship", "Dunia terhubung", "Rasa takut dari Thailand menular ke sini."], ["landmark", "Utang dan kepercayaan", "Utang dolar membengkak, dan terjadi rush di bank."], ["building-2", "Negara", "Pemerintah menutup 16 bank, dan orang makin panik."], ["coins", "Uang dan harga", "Harga-harga melonjak."], ["factory", "Produktivitas", "Butuh bertahun-tahun sampai bisa tumbuh lagi."]], anim: "peta" },
          { t: "match", q: "Kejadian ini masuk ide yang mana?", pairs: [["Minyak goreng hilang dari toko, 2022", "Harga", "Tarik-menarik pembeli dan penjual."], ["Uang Rp1.000 jadi Rp1, 1965", "Uang", "Berharga karena semua orang percaya."], ["Rush di BCA, 1998", "Utang dan kepercayaan", "Bank hidup dari kepercayaan."], ["Tarif Amerika, 2025", "Dunia terhubung", "Kejadian jauh di sana terasa di sini."]], why: "Kamu sudah mengenal keempat kejadian ini. Sekarang kamu tahu ide di baliknya." },
          { t: "pick", q: "Berita: 'Harga bensin naik minggu depan.' Pertanyaan pertama yang paling berguna?", opts: ["Siapa yang kena, dan apa yang terjadi sesudahnya?", "Siapa yang menulis beritanya?", "Bensin itu warnanya apa?"], why: "Yang punya motor kena duluan. Lalu ongkos angkut naik, dan harga sayur bisa ikut naik." },
          { t: "tf", q: "Kejadian besar biasanya bisa dijelaskan dengan satu ide saja.", a: false, why: "Hampir selalu ada beberapa ide yang bekerja bersama, seperti di krisis 1998." },
          { t: "card", title: "Kamu sudah punya petanya", art: "rocket", text: ["Selamat! Kamu sudah menyelesaikan dasar-dasarnya.", "Pelajaran berikutnya sedikit lebih sulit, tapi semuanya memakai yang sudah kamu pelajari."], tip: "Tidak perlu hafal semuanya. Cukup bawa pertanyaannya ke setiap berita.", anim: "none" }
        ] }
    ] }
];

// alasan "kenapa ini penting buatmu", tampil di beranda dan jalur belajar
window.LEARN_IDEAS_WHY = {
  u40l1: "Kamu sudah belajar banyak. Ternyata semuanya bisa diringkas jadi tujuh ide saja.",
  u41l1: "Harga cabai, tiket konser, dan jajanan naik turun terus. Di sini kamu belajar menebak kenapa.",
  u41l2: "Kadang pemerintah melarang harga naik. Niatnya baik, tapi barangnya malah bisa hilang dari toko.",
  u41l3: "Saat harga naik, ada yang sedih dan ada yang senang. Di sini kamu belajar melihat keduanya.",
  u42l1: "Kamu memakai uang setiap hari. Kalau tahu dari mana nilainya, kamu juga paham kenapa uang bisa jadi tidak berharga.",
  u42l2: "Kakekmu mungkin pernah jajan dengan uang Rp100. Sekarang Rp100 tidak dapat apa-apa. Ini ceritanya.",
  u42l3: "Uang di celengan jumlahnya tetap, tapi bisa membeli lebih sedikit. Siapa lagi yang rugi, dan siapa yang untung?",
  u43l1: "Uang bisa bertambah sendiri kalau kamu sabar. Utang juga bisa bertambah sendiri kalau dibiarkan.",
  u43l2: "Penipu suka menjanjikan untung besar yang pasti. Satu aturan sederhana bisa melindungimu.",
  u43l3: "Satu angka diubah di Jakarta atau Washington, jutaan dompet ikut terasa. Siapa yang senang, siapa yang susah?",
  u44l1: "Dengan utang, orang bisa cepat untung. Dengan utang yang sama, orang bisa kehilangan semuanya.",
  u44l2: "Kalau semua orang mengambil uangnya di hari yang sama, bank mana pun bisa kehabisan. Ini pernah terjadi di Indonesia.",
  u44l3: "Krisis artinya ekonomi tiba-tiba jatuh. Ceritanya hampir selalu mirip, jadi kita bisa belajar mengenalinya.",
  u45l1: "Jalan, sekolah, dan rumah sakit dibayar pakai uang. Ternyata kamu ikut membayarnya.",
  u45l2: "Ada hal yang sulit kita kerjakan sendirian. Di situ negara bisa menolong.",
  u45l3: "Niat baik saja tidak cukup. Aturan yang kedengarannya bagus bisa berakibat buruk.",
  u46l1: "Kalau dolar jadi mahal, HP dan mi instan ikut mahal. Kok bisa?",
  u46l2: "Keputusan di Amerika bisa membuat harga di warungmu naik. Ini jalannya.",
  u46l3: "HP-mu mungkin dirakit di negara lain, dan kopi dari sini diminum di negara lain. Kenapa begitu?",
  u47l1: "Kenapa gaji di satu negara bisa jauh lebih besar daripada di negara lain? Bukan karena uangnya dicetak lebih banyak.",
  u47l2: "Dulu mesin mengganti tukang tenun. Sekarang AI mulai mengerjakan tugas kantor. Ceritanya mirip.",
  u47l3: "Ini ujian kecil untukmu: krisis terbesar di Indonesia, dibaca dengan semua yang sudah kamu pelajari."
};

// soal "lanjutkan kalimat" ala kartu kata: satu per pelajaran inti, kalimatnya dari ringkasan (Intinya) pelajaran itu.
// fix = jumlah kata awal yang sudah terisi; pemain cukup menyusun sisanya (3-4 kata) dari kartu, ditambah satu kata pengecoh (x).
// Pengecoh dipilih supaya tidak ada kalimat benar lain; alt = urutan lain yang sama benarnya. why = penjelasan sesudah menjawab.
window.LEARN_IDEAS_BUILD = {
  u40l1: { t: "build", q: "Apa pertanyaan sakti saat membaca berita?", a: "Siapa yang kena, dan apa yang terjadi sesudahnya?", fix: 4, x: ["kapan"], why: "Cari dulu siapa yang kena, lalu tebak apa akibat berikutnya." },
  u41l1: { t: "build", q: "Kapan harga sebuah barang naik?", a: "Harga naik kalau banyak yang mau, barangnya sedikit.", fix: 3, x: ["banyaknya"], why: "Pembeli berebut barang yang sedikit, jadi harganya naik." },
  u41l2: { t: "build", q: "Apa akibatnya kalau harga dipaksa terlalu murah?", a: "Harga yang dipaksa terlalu murah membuat barang hilang.", fix: 4, x: ["bertambah"], why: "Penjual tidak mau rugi, jadi barangnya disimpan atau tidak dibuat lagi." },
  u41l3: { t: "build", q: "Harga naik itu tanda apa?", a: "Harga naik adalah tanda barangnya mulai langka.", fix: 3, x: ["banyak"], why: "Harga yang naik memberi tahu penjual untuk membawa lebih banyak barang, dan pembeli untuk berhemat." },
  u42l1: { t: "build", q: "Kenapa rupiah berharga?", a: "Rupiah berharga karena semua orang mau menerimanya.", fix: 3, x: ["emas"], why: "Bukan karena kertasnya atau emasnya, tapi karena semua orang mau menerimanya." },
  u42l2: { t: "build", q: "Apa itu inflasi?", a: "Inflasi membuat uang yang sama membeli lebih sedikit.", fix: 4, x: ["banyak"], why: "Uangnya tetap, harganya naik. Jadi barang yang terbeli lebih sedikit." },
  u42l3: { t: "build", q: "Siapa yang dirugikan inflasi?", a: "Inflasi merugikan orang yang menyimpan uang di celengan.", fix: 4, x: ["meminjam"], why: "Uangnya tidak ikut bertambah saat harga naik." },
  u43l1: { t: "build", q: "Apa hebatnya bunga berbunga?", a: "Bunga berbunga membuat uang tumbuh makin cepat.", fix: 4, x: ["lambat"], why: "Bunganya ikut dapat bunga, jadi makin lama makin cepat.", alt: ["Bunga berbunga membuat uang makin cepat tumbuh."] },
  u43l2: { t: "build", q: "Apa tanda penipuan?", a: "Janji untung besar yang pasti adalah tanda bahaya.", fix: 4, x: ["aman"], why: "Untung besar selalu ada risikonya. Kalau ada yang bilang pasti, hati-hati." },
  u43l3: { t: "build", q: "Kenapa bank sentral menaikkan bunga?", a: "Bank sentral menaikkan bunga untuk mengerem inflasi.", fix: 4, x: ["mempercepat"], why: "Bunga yang lebih tinggi membuat orang lebih suka menabung dan mengurangi pinjaman. Belanja melambat, dan kenaikan harga ikut tertahan." },
  u44l1: { t: "build", q: "Kapan utang jadi berbahaya?", a: "Makin besar utang, makin mudah uangmu habis.", fix: 3, x: ["bertambah"], why: "Kalau utangnya besar, harga turun sedikit saja sudah menghabiskan uangmu sendiri." },
  u44l2: { t: "build", q: "Berapa banyak uang kita yang disimpan bank?", a: "Bank hanya menyimpan sebagian kecil uang kita.", fix: 3, x: ["besar"], why: "Sebagian besar dipinjamkan ke orang lain." },
  u44l3: { t: "build", q: "Biasanya krisis dimulai dari mana?", a: "Krisis biasanya dimulai dari utang yang terlalu besar.", fix: 4, x: ["kecil"], why: "Saat keadaan bagus, orang berani berutang banyak. Kejutan kecil saja sudah menjatuhkan mereka." },
  u45l1: { t: "build", q: "Apa sumber terbesar uang negara?", a: "Sumber terbesar uang negara adalah pajak.", fix: 3, x: ["hadiah"], why: "Selain itu ada hasil bumi, dan pinjaman kalau masih kurang." },
  u45l2: { t: "build", q: "Bantuan seperti apa yang tidak membuat barang hilang?", a: "Bantuan uang langsung menolong tanpa membuat barang hilang.", fix: 3, x: ["mahal"], why: "Harganya tidak dipaksa murah, jadi penjual tetap mau menjual." },
  u45l3: { t: "build", q: "Kapan negara bisa keliru?", a: "Negara bisa keliru kalau mencetak terlalu banyak uang.", fix: 4, x: ["sedikit"], why: "Uangnya bertambah, barangnya tidak, jadi harga naik." },
  u46l1: { t: "build", q: "Apa akibatnya kalau rupiah melemah?", a: "Rupiah melemah membuat barang dari luar negeri mahal.", fix: 4, x: ["murah"], why: "Butuh lebih banyak rupiah untuk membeli satu dolar." },
  u46l2: { t: "build", q: "Apa yang terjadi kalau bunga di Amerika naik?", a: "Kalau bunga di Amerika naik, rupiah biasanya melemah.", fix: 5, x: ["menguat"], why: "Uang pindah ke Amerika, jadi banyak yang mencari dolar." },
  u46l3: { t: "build", q: "Apa gunanya berdagang antarnegara?", a: "Berdagang membuat barang jadi lebih murah dan beragam.", fix: 3, x: ["mahal"], why: "Tiap negara membuat yang paling ia kuasai, lalu saling bertukar." },
  u47l1: { t: "build", q: "Kapan gaji bisa naik terus?", a: "Gaji bisa naik kalau pekerja membuat lebih banyak.", fix: 4, x: ["sedikit"], why: "Makin banyak yang dihasilkan dalam satu jam, makin besar yang bisa dibayarkan." },
  u47l2: { t: "build", q: "Apa akibat mesin baru pada harga barang?", a: "Mesin baru membuat barang jadi lebih murah.", fix: 3, x: ["mahal"], why: "Barang bisa dibuat lebih cepat dan lebih banyak." },
  u47l3: { t: "build", q: "Apa yang membuat ekonomi naik terus dalam waktu lama?", a: "Produktivitas membuat ekonomi naik terus dalam waktu lama.", fix: 4, x: ["sebentar"], why: "Lubang di jalan cuma mengguncang. Yang membuat kita naik adalah makin pandai membuat barang." }
};

// ---------------------------------------------------------------- gabungkan ke LEARN dan susun bab per ide
(function () {
  const L = window.LEARN; if (!L) return;
  // versi Inggris (ideas.en.js): strukturnya sama, jadi cukup ditukar sebelum digabung
  if (window.TL_LANG === "en" && window.LEARN_IDEAS_EN) {
    var ID = window.LEARN_IDEAS;
    // Go Deeper (learn*.js): terjemahan per jalur teks dari learn.en.js
    const TR = window.LEARN_EN || {}, LS = {}, US = {};
    for (const u of L.units || []) { US[u.id] = u; for (const l of u.lessons) LS[l.id] = l; }
    // ilustrasinya dipilih dari teks Indonesia: kunci pilihannya dulu sebelum teksnya ditukar
    // (kartu yang gambarnya diganti di versi Inggris didahulukan, supaya soal-soal sesudahnya ikut memakai gambar yang baru)
    for (const k in TR) { const m = k.match(/^S\/([^/]+)\/(\d+)\/anim$/), s = m && LS[m[1]] && LS[m[1]].steps[+m[2]]; if (s) s.anim = TR[k]; }
    if (window.SCENE) for (const l of Object.values(LS)) {
      const ks = l.steps.map(s => s.anim ? null : (s.t === "card" ? window.SCENE.keyFor(s) : window.SCENE.keyForQ(s, l.steps)) || "none");
      l.steps.forEach((s, k) => { if (ks[k]) s.anim = ks[k]; });
    }
    L.meta = L.meta || {};
    for (const k in TR) {
      const p = k.split("/"), root = p[0], id = p[1];
      let o = root === "U" ? US[id] : root === "L" ? LS[id] : root === "M" ? (L.meta[id] = L.meta[id] || {}) : root === "S" && LS[id] ? LS[id].steps[+p[2]] : null;
      const rest = p.slice(root === "S" ? 3 : 2);
      for (let i = 0; o && i < rest.length - 1; i++) o = o[rest[i]];
      if (o && typeof o === "object") o[rest[rest.length - 1]] = TR[k];
    }
    window.IDEAS = window.IDEAS_EN; window.LEARN_IDEAS = window.LEARN_IDEAS_EN;
    // ilustrasi bergerak dipilih dari judul/teks kartu berbahasa Indonesia: salin pilihannya ke langkah versi Inggris
    const SC = window.SCENE;
    if (SC) window.LEARN_IDEAS.forEach((u, ui) => u.lessons.forEach((l, li) => {
      const idl = (ID[ui] && ID[ui].lessons[li]) || null; if (!idl || idl.id !== l.id) return;
      l.steps.forEach((s, k) => { const o = idl.steps[k]; if (!o || o.t !== s.t || s.anim) return; s.anim = (o.t === "card" ? SC.keyFor(o) : SC.keyForQ(o, idl.steps)) || "none"; });
    }));
    window.LEARN_IDEAS_WHY = window.LEARN_IDEAS_WHY_EN; window.LEARN_IDEAS_BUILD = window.LEARN_IDEAS_BUILD_EN;
  }
  L.meta = L.meta || {};
  for (const u of window.LEARN_IDEAS) {
    for (const l of u.lessons) {
      if (l.goal || l.recap) L.meta[l.id] = { ...(L.meta[l.id] || {}), goal: l.goal, recap: l.recap };
      // soal susun kalimat masuk setelah soal terakhir (sebelum kartu penutup, kalau ada)
      const bq = (window.LEARN_IDEAS_BUILD || {})[l.id];
      if (bq && !l.steps.some(x => x.t === "build")) { let k = l.steps.length; while (k > 0 && l.steps[k - 1].t === "card") k--; l.steps.splice(k, 0, { ...bq }); }
      delete l.goal; delete l.recap;
    }
    u.core = true; u.level = 1;
    if (!L.units.some(x => x.id === u.id)) L.units.push(u);
  }
  for (const [id, w] of Object.entries(window.LEARN_IDEAS_WHY)) (L.meta[id] = L.meta[id] || {}).why = w;
  // unit lama dikelompokkan ke ide yang paling cocok; urutannya dari yang paling ramah pemula
  const DEEP = {
    i1: ["u0", "u15", "u29"],
    i2: ["u1", "u3", "u26", "u22"],
    i3: ["u10", "u20", "u5", "u13", "u21", "u19", "u14", "u12"],
    i4: ["u2", "u25", "u8", "u7"],
    i5: ["u6", "u23", "u31", "u16"],
    i6: ["u4", "u18", "u9"],
    i7: ["u17", "u28", "u27", "u24"]
  };
  const I = window.IDEAS.list;
  L.chapters = [
    { id: "i0", title: "Start Here", icon: "map", after: [], start: true,
      desc: "Peta tujuh ide yang dipakai di seluruh app. Sekitar tiga menit.", units: ["u40"] },
    ...I.map(d => ({ id: d.id, idea: d.n, title: d.title, icon: d.icon, after: [], core: d.unit,
      desc: d.line, units: [d.unit, ...DEEP[d.id]] })),
    { id: "ix", title: "Beyond the Basics", icon: "library", after: [], beyond: true,
      desc: "Setelah gambaran besarnya terbentuk: makroekonomi yang menyatukan semuanya, prinsip yang tak lekang waktu, mental models, mazhab pemikiran, dan dinasti bisnis.",
      units: ["u30", "u34", "u32", "u11", "u33"] }
  ];
  const ord = L.chapters.flatMap(c => c.units);
  const by = Object.fromEntries(L.units.map(u => [u.id, u]));
  L.units = ord.filter(id => by[id]).map(id => by[id]).concat(L.units.filter(u => !ord.includes(u.id)));
})();

// Tebakan di Home: satu per hari, dijawab sekali ketuk. Isinya diambil dari pelajaran yang sudah dicek.
// q: pertanyaan, o: dua pilihan, ok: indeks yang benar, w: penjelasan satu-dua kalimat, en: versi Inggris
window.TEBAK = [
  {"q": "Uang Rp100.000 disimpan di laci 10 tahun. Nanti bisa beli barang sebanyak sekarang?", "o": ["Masih sama", "Lebih sedikit"], "ok": 1, "w": "Uangnya tetap Rp100.000, tapi harga barang biasanya naik tiap tahun. Itu namanya inflasi.", "en": {"q": "You keep $100 in a drawer for 10 years. Will it buy as much as today?", "o": ["Just as much", "Less"], "w": "It's still $100, but prices usually go up every year. That's called inflation."}},
  {"q": "Harga cabai tiba-tiba naik dua kali lipat. Siapa yang malah senang?", "o": ["Petani yang sedang panen", "Penjual bakso"], "ok": 0, "w": "Pembeli rugi, tapi petani yang punya cabai dibayar lebih mahal. Satu harga, dua sisi.", "en": {"q": "Chili prices suddenly double. Who is actually happy?", "o": ["A farmer with a harvest", "A hot sauce maker"], "w": "Buyers lose out, but farmers who have chilies get paid more. One price, two sides."}},
  {"q": "Semua nasabah menarik uang di hari yang sama. Banknya sanggup membayar semua?", "o": ["Sanggup", "Tidak"], "ok": 1, "w": "Sebagian besar uang nasabah sedang dipinjamkan ke orang lain. Bank berdiri di atas kepercayaan.", "en": {"q": "Every customer withdraws their money on the same day. Can the bank pay everyone?", "o": ["Yes", "No"], "w": "Most of the money is out on loan to other people. Banks run on trust."}},
  {"q": "Rupiah melemah terhadap dolar. Harga mi instan bisa ikut naik?", "o": ["Bisa", "Tidak, kan buatan Indonesia"], "ok": 0, "w": "Pabriknya di sini, tapi hampir semua gandumnya diimpor dan dibayar dengan dolar.", "en": {"q": "Indonesia's money, the rupiah, loses value against the dollar. Can noodles made in Indonesia get pricier?", "o": ["Yes", "No, they're made there"], "w": "The factory is in Indonesia, but almost all of the wheat comes from abroad and is paid for in dollars."}},
  {"q": "Negara bisa mencetak uang. Kalau dicetak dua kali lipat, semua orang jadi kaya?", "o": ["Iya", "Tidak, harga ikut naik"], "ok": 1, "w": "Barangnya tidak bertambah. Uang yang lebih banyak berebut barang yang sama, jadi harganya naik.", "en": {"q": "A country can print money. If it prints twice as much, does everyone get rich?", "o": ["Yes", "No, prices rise too"], "w": "There aren't more goods. More money chases the same things, so prices go up."}},
  {"q": "Ada yang menawarkan untung 10 persen sebulan, pasti, tanpa risiko. Ini tanda apa?", "o": ["Kesempatan langka", "Patut dicurigai"], "ok": 1, "w": "Untung tinggi selalu datang bersama risiko. Yang menjanjikan pasti untung biasanya menyembunyikan sesuatu.", "en": {"q": "Someone offers a guaranteed 10 percent profit a month, no risk. What is this a sign of?", "o": ["A rare chance", "Something fishy"], "w": "High returns always come with risk. Anyone promising a sure profit is usually hiding something."}},
  {"q": "Harga beras dipatok jauh di bawah harga pasar. Berasnya jadi…", "o": ["Makin susah dicari", "Makin gampang dicari"], "ok": 0, "w": "Pembeli bertambah, tapi penjual enggan menjual rugi. Barangnya malah menghilang.", "en": {"q": "The price of rice is fixed far below the market price. Rice becomes…", "o": ["Harder to find", "Easier to find"], "w": "More people want to buy, but sellers don't want to sell at a loss. The rice disappears."}},
  {"q": "Uangmu tumbuh 6 persen setahun. Kira-kira berapa lama jadi dua kali lipat?", "o": ["12 tahun", "17 tahun"], "ok": 0, "w": "Jalan pintasnya Aturan 72: 72 dibagi 6 sama dengan 12. Bunga ikut menghasilkan bunga.", "en": {"q": "Your money grows 6 percent a year. Roughly how long until it doubles?", "o": ["12 years", "17 years"], "w": "The shortcut is the Rule of 72: 72 divided by 6 is 12. Interest earns interest too."}},
  {"q": "Kuliah empat tahun dan uang kuliahnya gratis. Berarti tidak ada biayanya?", "o": ["Benar, nol", "Tetap ada"], "ok": 1, "w": "Ada gaji empat tahun yang tidak kamu dapat. Ekonom menyebutnya biaya peluang.", "en": {"q": "Four years of college with free tuition. So it costs nothing?", "o": ["Right, zero", "There's still a cost"], "w": "You give up four years of pay. Economists call it opportunity cost."}},
  {"q": "Suku bunga bank naik. Harga saham biasanya cenderung…", "o": ["Naik", "Turun"], "ok": 1, "w": "Menabung jadi lebih menarik, dan perusahaan membayar bunga utang lebih mahal.", "en": {"q": "Bank interest rates go up. Stock prices usually tend to…", "o": ["Rise", "Fall"], "w": "Saving becomes more attractive, and companies pay more interest on their debt."}},
  {"q": "Kamu beli aset Rp100 juta, Rp80 juta di antaranya utang. Harganya turun 20 persen. Sisa modalmu?", "o": ["Rp16 juta", "Nol"], "ok": 1, "w": "Asetnya tinggal Rp80 juta, persis sebesar utangmu. Utang membesarkan untung, juga rugi.", "en": {"q": "You buy something for $100,000, and $80,000 of that is borrowed. The price drops 20 percent. What's left of your own money?", "o": ["$16,000", "Nothing"], "w": "It's now worth $80,000, exactly what you owe. Debt magnifies gains, and losses too."}},
  {"q": "Dari mana pendapatan terbesar negara Indonesia?", "o": ["Pajak", "Jual minyak dan gas"], "ok": 0, "w": "Pajak menyumbang bagian terbesar. Kamu ikut membayarnya setiap kali belanja barang yang kena PPN.", "en": {"q": "Where does most of the Indonesian government's money come from?", "o": ["Taxes", "Selling oil and gas"], "w": "Taxes bring in the biggest share. People there pay a little tax almost every time they buy something, like a sales tax."}},
  {"q": "Uang kertas Rp100.000 dijamin dengan emas di bank?", "o": ["Iya", "Tidak"], "ok": 1, "w": "Uang berharga karena orang percaya uang itu diterima di mana-mana, dan pajak dibayar dengannya.", "en": {"q": "Is a $100 bill backed by gold in a bank?", "o": ["Yes", "No"], "w": "Money has value because people trust it will be accepted everywhere, and taxes are paid with it."}},
  {"q": "Naik gaji dan masuk tarif pajak 15 persen. Seluruh gajimu kena 15 persen?", "o": ["Tidak", "Iya"], "ok": 0, "w": "Hanya bagian di atas batasnya yang kena tarif baru. Naik gaji tidak membuat gaji bersihmu turun.", "en": {"q": "You get a raise and move into the 15 percent tax bracket. Is all your pay taxed at 15 percent?", "o": ["No", "Yes"], "w": "Only the part above the threshold gets the new rate. A raise doesn't shrink your take-home pay."}},
  {"q": "Negara A memasang tarif impor tinggi. Siapa yang biasanya paling banyak menanggung biayanya?", "o": ["Penjual di luar negeri", "Importir dan pembeli di negara A"], "ok": 1, "w": "Tarif dibayar importir saat barang masuk, lalu sebagian besar diteruskan ke harga jual.", "en": {"q": "Country A sets a high import tariff. Who usually bears most of the cost?", "o": ["Sellers abroad", "Importers and buyers in country A"], "w": "Importers pay the tariff when goods arrive, and most of it is passed on in the price."}},
  {"q": "Mesin uap, listrik, internet. Teknologi baru lebih sering…", "o": ["Menghapus semua pekerjaan", "Menggeser pekerjaan"], "ok": 1, "w": "Pekerjaan lama hilang, yang baru muncul. Masalahnya, orangnya belum tentu sama.", "en": {"q": "Steam engines, electricity, the internet. New technology more often…", "o": ["Wipes out all jobs", "Shifts jobs"], "w": "Old jobs go, new ones appear. The catch: it isn't always the same people who get them."}},
  {"q": "Cicilan Rp300 ribu sebulan pasti lebih murah daripada Rp500 ribu?", "o": ["Belum tentu", "Pasti"], "ok": 0, "w": "Cicilan kecil bisa berarti lebih lama membayar, dan total bunganya malah lebih besar. Lihat totalnya.", "en": {"q": "Is a $30 monthly payment always cheaper than a $50 one?", "o": ["Not always", "Always"], "w": "A smaller payment can mean paying for longer, with more interest in total. Check the total."}},
  {"q": "Tabungan di bank dijamin LPS sampai berapa, per nasabah per bank?", "o": ["Rp200 juta", "Rp2 miliar"], "ok": 1, "w": "Sampai Rp2 miliar, selama syaratnya dipenuhi. Jaminan ini membuat orang tidak perlu panik.", "en": {"q": "In Indonesia, savings are insured if a bank fails. Up to how much, per person per bank?", "o": ["About $11,000", "About $110,000"], "w": "Up to 2 billion rupiah, about $110,000. The US insures up to $250,000. That way people don't need to panic."}},
  {"q": "Kata 'ekonomi' dari bahasa Yunani. Arti awalnya apa?", "o": ["Mengurus rumah tangga", "Mencari untung"], "ok": 0, "w": "Oikos artinya rumah tangga, nomos artinya aturan. Intinya sama: mengatur yang terbatas.", "en": {"q": "The word 'economy' comes from Greek. What did it first mean?", "o": ["Running a household", "Making a profit"], "w": "Oikos means household, nomos means rule. The core is the same: managing what's limited."}},
  {"q": "Dalam jangka panjang, negara jadi makmur terutama karena…", "o": ["Punya banyak emas", "Pekerjanya makin produktif"], "ok": 1, "w": "Makmur datang dari kemampuan membuat lebih banyak barang dan jasa, bukan dari menumpuk uang.", "en": {"q": "In the long run, countries become prosperous mainly because…", "o": ["They own a lot of gold", "Their workers get more productive"], "w": "Prosperity comes from making more goods and services, not from piling up money."}},
  {"q": "Rupiah melemah terhadap dolar. Siapa yang diuntungkan?", "o": ["Yang mengekspor barang", "Yang mengimpor barang"], "ok": 0, "w": "Eksportir dibayar dolar, dan dolar itu kini bernilai lebih banyak rupiah. Importir sebaliknya.", "en": {"q": "Indonesia's money, the rupiah, loses value against the dollar. Who benefits?", "o": ["Those who sell abroad", "Those who buy from abroad"], "w": "Sellers abroad are paid in dollars, and each dollar is now worth more rupiah. For buyers it's the opposite."}}
];
