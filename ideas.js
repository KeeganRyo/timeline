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
      { id: "u40l1", title: "Tujuh ide, satu peta", icon: "map",
        goal: "Mengenal tujuh ide yang dipakai di seluruh app, dan satu pertanyaan yang selalu diajukan.",
        recap: ["Sebagian besar kejadian ekonomi bisa dijelaskan dengan tujuh ide: harga, uang, bunga dan risiko, utang dan kepercayaan, negara, dunia terhubung, dan produktivitas.", "Kejadian sejarah adalah contoh dari ide-ide itu, bukan hafalan yang berdiri sendiri.", "Setiap membaca berita ekonomi, tanyakan: siapa yang kena, dan apa yang terjadi sesudahnya?"],
        steps: [
          { t: "card", title: "Tidak serumit kelihatannya", art: "newspaper", text: ["Berita ekonomi penuh istilah: inflasi, suku bunga, kurs, defisit. Kedengarannya rumit.", "Padahal sebagian besar kejadian, dari harga cabai sampai krisis 1998, bisa dijelaskan dengan tujuh ide sederhana. Di app ini, tujuh ide itu adalah petamu."] },
          { t: "card", title: "Tujuh ide", art: "map", text: ["Ini petanya. Tidak perlu dihafal sekarang: setiap ide punya babnya sendiri."], num: true, list: [["shopping-cart", "Harga", "Tarik-menarik pembeli dan penjual."], ["coins", "Uang", "Bernilai karena dipercaya dan jumlahnya dijaga."], ["percent", "Bunga dan risiko", "Bayaran untuk menunggu dan menanggung risiko."], ["landmark", "Utang dan kepercayaan", "Utang memperbesar untung dan rugi."], ["building-2", "Negara", "Pajak, belanja, dan aturan main."], ["ship", "Dunia terhubung", "Keputusan di negara lain terasa sampai warung."], ["factory", "Produktivitas", "Sumber kemakmuran jangka panjang."]] },
          { t: "match", q: "Pasangkan pertanyaan dengan ide yang menjawabnya", pairs: [["Kenapa cabai mahal saat gagal panen?", "Harga", "Tarik-menarik pembeli dan penjual."], ["Kenapa uang kehilangan nilai kalau dicetak kebanyakan?", "Uang", "Bernilai karena dipercaya dan jumlahnya dijaga."], ["Kenapa tabungan di bank aman, tapi bunganya kecil?", "Bunga dan risiko", "Bayaran untuk menunggu dan menanggung risiko."], ["Kenapa keputusan Amerika bisa membuat rupiah melemah?", "Dunia terhubung", "Keputusan di negara lain terasa sampai warung."]], why: "Cukup tebak dari arti singkatnya dulu. Setiap pertanyaan ini dijawab tuntas di bab idenya masing-masing." },
          { t: "card", title: "Satu pertanyaan sakti", lead: "Kesalahan paling umum: hanya melihat efek langsung pada satu kelompok.", art: "circle-help", text: ["Begitu kata ekonom Henry Hazlitt.", "Karena itu, di setiap bab kita bertanya: siapa yang kena, dan apa yang terjadi sesudahnya?"], flow: { h: "Contoh: harga BBM dibuat murah", s: [["fuel", "Harga BBM ditahan murah lewat subsidi.", "key"], ["smile", "Efek langsung: pengendara senang.", "good"], ["receipt", "Sesudahnya: anggaran negara tersedot untuk subsidi.", "bad"], ["school", "Uang untuk sekolah atau jalan jadi berkurang.", "bad"]] } },
          { t: "pick", q: "Pemerintah mematok harga beras jauh di bawah harga pasar. Pertanyaan apa yang paling penting diajukan?", opts: ["Siapa yang kena, dan apa yang terjadi sesudahnya?", "Berapa banyak orang yang senang hari ini?", "Apakah harganya mudah diingat?"], why: "Pembeli senang hari ini, tapi petani dan pedagang bisa rugi lalu berhenti menjual. Efek sesudahnya sering lebih besar dari efek pertamanya." },
          { t: "tf", q: "Kejadian sejarah di tab History adalah contoh dari ide-ide yang sama, bukan hafalan yang berdiri sendiri.", a: true, why: "Krisis 1998, hiperinflasi Jerman, dan runtuhnya Silicon Valley Bank terlihat berbeda, tapi bisa dijelaskan dengan ide yang sama. Itu yang membuat sejarah ekonomi terasa berima." }
        ] }
    ] },

  // ---------------------------------------------------------------- 1. Harga
  { id: "u41", title: "Prices: The Essentials", icon: "shopping-cart",
    desc: "Kenapa harga naik dan turun, dan apa yang terjadi kalau harga dipaksa.",
    lessons: [
      { id: "u41l1", title: "Kenapa cabai bisa mahal", icon: "shopping-cart",
        goal: "Menjelaskan harga sebagai tarik-menarik antara pembeli dan penjual.",
        recap: ["Barang yang langka dibanding peminatnya jadi mahal.", "Kalau barangnya berkurang atau peminatnya bertambah, harga naik.", "Harga tinggi mengundang penjual baru, sehingga lonjakan harga biasanya tidak bertahan selamanya."],
        steps: [
          { t: "card", title: "Tarik-menarik", art: "scale", text: ["Harga terbentuk dari tarik-menarik dua pihak: yang mau membeli dan yang mau menjual."], vs: { a: ["users", "Pembeli banyak, barang sedikit", "Pembeli berebut. Harga naik."], b: ["package", "Barang melimpah, pembeli sedikit", "Penjual berebut pembeli. Harga turun."] }, ex: "Musim hujan merusak banyak tanaman cabai. Cabai di pasar berkurang, padahal orang tetap butuh sambal. Harganya melonjak." },
          { t: "pick", q: "Menjelang Lebaran harga daging naik. Penyebab utamanya?", opts: ["Lebih banyak orang ingin membeli, sementara dagingnya tidak bertambah secepat itu", "Pedagang sepakat menaikkan harga setiap tahun", "Uang dicetak khusus untuk Lebaran"], why: "Peminat melonjak sementara pasokan terbatas. Pembeli berebut, harga naik." },
          { t: "card", title: "Harga tinggi memanggil penjual", art: "megaphone", text: ["Harga tinggi adalah sinyal: barang ini sedang dicari. Tidak ada yang memerintah, tapi harga mengatur sendiri."], flow: { h: "Siklus harga cabai", s: [["trending-up", "Harga cabai melonjak.", "key"], ["sprout", "Petani tergoda menanam lebih banyak."], ["truck", "Pedagang mendatangkan cabai dari daerah lain."], ["trending-down", "Beberapa bulan kemudian harganya turun lagi.", "good"]] } },
          { t: "tf", q: "Kalau harga suatu barang naik tinggi, biasanya akan ada lebih banyak orang yang mencoba menjualnya.", a: true, why: "Untungnya lebih besar, jadi lebih banyak yang tertarik memproduksi atau menjual. Itu yang pelan-pelan menurunkan harga lagi." },
          { t: "match", q: "Pasangkan kejadian dengan arah harganya", pairs: [["Gagal panen karena kemarau", "Barang berkurang, harga naik"], ["Panen raya", "Barang melimpah, harga turun"], ["Minuman baru sedang viral", "Peminat naik, harga naik"], ["Trennya sudah lewat", "Peminat turun, harga turun"]], why: "Harga digerakkan dua hal: jumlah barang dan jumlah peminat. Barang berkurang atau peminat bertambah, harga naik. Kebalikannya, harga turun." },
          { t: "blank", q: "Barang yang ___ dibanding peminatnya cenderung mahal.", opts: ["langka", "berlimpah", "baru"], why: "Kelangkaan adalah inti harga. Udara melimpah, jadi gratis. Air bersih di daerah kering bisa mahal." }
        ] },
      { id: "u41l2", title: "Kalau harga dipaksa", icon: "lock",
        goal: "Memahami kenapa harga yang dipatok terlalu rendah bisa membuat barang hilang.",
        recap: ["Harga yang dipatok di bawah harga pasar membuat penjual enggan menjual, sementara pembeli bertambah.", "Akibatnya barang langka, antrean panjang, dan muncul pasar gelap.", "Cara yang lebih aman biasanya menambah pasokan atau membantu pembeli secara langsung."],
        steps: [
          { t: "card", title: "Niatnya baik", lead: "Saat harga naik, pemerintah sering mematok harga tertinggi. Niatnya baik.", art: "hand-heart", text: ["Tujuannya supaya rakyat tetap mampu membeli. Masalahnya ada di efek sesudahnya."], flow: { h: "Kalau harga dipatok di bawah harga pasar", s: [["lock", "Harga dipatok lebih rendah dari harga pasar.", "key"], ["frown", "Penjual rugi kalau tetap menjual.", "bad"], ["package", "Barang ditahan, dijual ke tempat lain, atau berhenti diproduksi.", "bad"], ["users-round", "Rak kosong dan antrean panjang.", "bad"]] } },
          { t: "card", title: "Minyak goreng 2022", text: ["Awal 2022 harga sawit dunia melonjak. Pemerintah menetapkan harga eceran tertinggi minyak goreng, dan minyak goreng justru langka di rak toko.", "Pemerintah sampai melarang ekspor minyak goreng dan bahan bakunya selama hampir sebulan, dan kejaksaan kemudian membongkar korupsi izin ekspornya."], see: "Larangan ekspor minyak goreng dan CPO" },
          { t: "pick", q: "Kenapa minyak goreng bisa langka padahal Indonesia produsen sawit terbesar dunia?", opts: ["Harga di luar negeri jauh lebih menarik, jadi minyaknya lebih untung dijual ke luar", "Semua pabrik sawit tutup", "Orang berhenti memakai minyak goreng"], why: "Penjual mengikuti harga terbaik. Kalau harga dalam negeri dipaksa rendah sementara harga dunia tinggi, barang mengalir ke luar." },
          { t: "card", title: "Pelajaran sejak Romawi", lead: "Tahun 301, Kaisar Diocletianus mematok harga lebih dari seribu barang.", art: "scroll-text", text: ["Aturannya juga mencakup upah, dengan ancaman hukuman mati.", "Hasilnya sama: barang disembunyikan, pasar gelap tumbuh, dan aturannya akhirnya diabaikan. Hukuman berat pun tidak bisa menggantikan barang yang tidak ada."], see: "Dekret harga Diocletianus" },
          { t: "tf", q: "Mematok harga jauh di bawah harga pasar biasanya membuat barang lebih mudah didapat.", a: false, why: "Justru sebaliknya: penjual enggan menjual sementara pembeli bertambah, jadi barang makin sulit didapat." },
          { t: "pick", q: "Cara mana yang biasanya lebih aman untuk menolong warga saat harga pangan naik?", opts: ["Menambah pasokan atau memberi bantuan langsung ke warga yang membutuhkan", "Mengancam pedagang yang menjual di atas harga tertentu", "Melarang orang membeli lebih dari kebutuhannya"], why: "Menambah pasokan menurunkan harga secara alami. Bantuan langsung menolong yang butuh tanpa membuat penjual berhenti menjual." }
        ] },
      { id: "u41l3", title: "Siapa yang kena?", icon: "users",
        goal: "Menyebut siapa yang rugi, siapa yang untung, dan apa yang terjadi sesudah harga berubah.",
        recap: ["Setiap perubahan harga punya pihak yang untung dan pihak yang rugi.", "Efek sesudahnya sering lebih besar dari efek langsungnya.", "Harga yang naik juga punya fungsi: memberi tahu semua orang bahwa barang sedang langka."],
        steps: [
          { t: "card", title: "Dua sisi harga", art: "scale", text: ["Harga cabai naik. Siapa yang kena?"], vs: { a: ["frown", "Yang rugi", "Ibu rumah tangga dan warung makan: sambal jadi mahal."], b: ["smile", "Yang untung", "Petani cabai yang panennya selamat: hasilnya dihargai tinggi."] }, tip: "Hampir setiap perubahan harga punya dua sisi. Melihat keduanya adalah langkah pertama berpikir seperti ekonom." },
          { t: "match", q: "Harga beras naik. Pasangkan pihak dengan dampaknya", pairs: [["Keluarga di kota", "Pengeluaran makan naik"], ["Petani yang punya gabah", "Pendapatan naik"], ["Warung makan", "Untungnya tergerus"], ["Pemerintah", "Didesak menstabilkan harga"]], why: "Satu kenaikan harga, nasib yang berbeda-beda. Petani yang punya gabah untung, sementara keluarga dan warung makan menanggung biayanya." },
          { t: "card", title: "Efek sesudahnya", art: "eye", text: ["Efek pertama mudah dilihat. Efek sesudahnya sering tersembunyi."], flow: { h: "Harga minyak goreng dipatok", s: [["smile", "Efek pertama: pembeli lega.", "good"], ["package", "Sesudahnya: minyak menghilang dari rak.", "bad"], ["users-round", "Antrean panjang di mana-mana.", "bad"], ["store", "Pedagang kecil yang tidak kebagian barang kehilangan penghasilan.", "bad"]] } },
          { t: "pick", q: "Misalkan tarif ojek online dipaksa sangat rendah oleh aturan. Efek sesudahnya yang paling mungkin?", opts: ["Sebagian pengemudi berhenti atau hanya narik di jam tertentu, sehingga penumpang lebih lama menunggu", "Lebih banyak pengemudi bergabung", "Tidak ada efek apa pun"], why: "Penghasilan yang terlalu kecil membuat sebagian pengemudi mundur. Penumpang mendapat harga murah, tapi tumpangannya jadi lebih sulit didapat." },
          { t: "tf", q: "Harga yang naik selalu buruk bagi semua orang.", a: false, why: "Harga naik merugikan pembeli, tapi menguntungkan penjual dan memberi sinyal agar pasokan ditambah. Tanpa sinyal itu, kelangkaan bisa berlangsung lebih lama." },
          { t: "blank", q: "Pertanyaan inti ekonomi: siapa yang kena, dan apa yang terjadi ___?", opts: ["sesudahnya", "kemarin", "di luar negeri"], why: "Kebijakan dinilai dari seluruh akibatnya, bukan hanya dari efek pertamanya." }
        ] }
    ] },

  // ---------------------------------------------------------------- 2. Uang
  { id: "u42", title: "Money: The Essentials", icon: "coins",
    desc: "Kenapa selembar kertas bisa membeli makanan, dan kenapa harga naik tiap tahun.",
    lessons: [
      { id: "u42l1", title: "Uang itu kesepakatan", icon: "handshake",
        goal: "Memahami bahwa uang bernilai karena dipercaya.",
        recap: ["Uang memudahkan tukar-menukar: tidak perlu mencari orang yang butuh barangmu.", "Rupiah bernilai karena semua orang mau menerimanya dan pajak dibayar dengannya.", "Bentuk uang berubah, dari koin sampai QRIS, tapi intinya tetap kepercayaan."],
        steps: [
          { t: "card", title: "Kenapa kertas bisa membeli nasi", art: "banknote", text: ["Selembar uang Rp50.000 sebenarnya hanya kertas. Tapi penjual nasi mau menukarnya dengan makanan, karena ia yakin orang lain juga mau menerimanya.", "Negara ikut menguatkan keyakinan itu: pajak wajib dibayar dalam rupiah, jadi semua orang butuh rupiah."], tip: "Uang adalah kesepakatan bersama. Selama semua orang percaya, uang bekerja." },
          { t: "card", title: "Lebih praktis dari barter", art: "arrow-left-right", text: ["Tanpa uang, kamu harus barter. Repotnya: kamu harus menemukan orang yang kebetulan butuh barangmu."], vs: { a: ["arrow-left-right", "Barter", "Punya beras, butuh ikan, lalu mencari nelayan yang kebetulan butuh beras."], b: ["banknote", "Pakai uang", "Jual beras ke siapa saja, lalu beli ikan dari nelayan mana saja."] }, tip: "Uang memberi semua barang satu satuan harga yang sama, dan nilainya bisa disimpan untuk dipakai nanti." },
          { t: "pick", q: "Apa yang membuat rupiah bernilai?", opts: ["Orang percaya rupiah diterima di mana-mana, dan pajak dibayar dengannya", "Setiap lembar rupiah dijamin satu gram emas", "Kertasnya sangat mahal"], why: "Uang modern tidak lagi dijamin emas. Nilainya berasal dari kepercayaan dan dari kewajiban membayar pajak dalam rupiah." },
          { t: "tf", q: "Saldo di aplikasi bank juga uang, walaupun tidak berbentuk kertas.", a: true, why: "Sebagian besar uang sekarang hanyalah angka di catatan bank. Transfer dan QRIS hanya mengubah angka itu." },
          { t: "card", title: "Saat kepercayaan hilang", lead: "Kalau orang tak lagi percaya pada uang, mereka buru-buru melepasnya.", art: "heart-crack", text: ["Uangnya ditukar dengan barang, emas, atau mata uang asing.", "Itu terjadi di Jerman tahun 1923, di Indonesia tahun 1960-an, dan di Zimbabwe tahun 2008. Uangnya masih ada, tapi hampir tidak ada yang mau menyimpannya."], see: "Hiperinflasi Zimbabwe" },
          { t: "blank", q: "Inti dari uang adalah ___.", opts: ["kepercayaan", "emas", "kertas"], why: "Bentuknya bisa koin, kertas, atau angka di aplikasi. Yang membuatnya bekerja tetap kepercayaan." }
        ] },
      { id: "u42l2", title: "Kalau uang dicetak kebanyakan", icon: "trending-up",
        goal: "Menjelaskan kenapa terlalu banyak uang membuat harga naik.",
        recap: ["Inflasi adalah kenaikan harga secara umum, sehingga uang yang sama membeli lebih sedikit.", "Kalau uang bertambah jauh lebih cepat dari barang, harga naik.", "Indonesia pernah mengalaminya parah: tahun 1965 Rp1.000 lama ditukar Rp1 baru, dan harga tetap melonjak."],
        steps: [
          { t: "card", title: "Inflasi", art: "trending-up", text: ["Inflasi adalah kenaikan harga barang secara umum dari waktu ke waktu. Uang yang dulu cukup untuk sepiring nasi lengkap, sekarang mungkin hanya cukup untuk nasi dan satu lauk."], tip: "Inflasi kecil itu normal. Yang berbahaya adalah inflasi tinggi yang tak terkendali." },
          { t: "card", title: "Uang bertambah, barang tetap", art: "printer", text: ["Bayangkan sebuah pulau dengan 100 karung beras. Lalu uangnya dicetak dua kali lipat, tapi berasnya tetap 100 karung."], calc: { h: "Harga sekarung beras, kira-kira", rows: [["Sebelum", "Rp10.000", "", "Rp1 juta ÷ 100 karung"], ["Sesudah", "Rp20.000", "sum up bad", "Rp2 juta ÷ 100 karung"]], note: "Uangnya dua kali lipat, berasnya sama. Harganya ikut naik kira-kira dua kali lipat." } },
          { t: "pick", q: "Pemerintah mencetak uang dua kali lipat tanpa menambah barang. Apa yang paling mungkin terjadi?", opts: ["Harga-harga naik", "Semua orang jadi dua kali lebih kaya", "Barang jadi dua kali lebih banyak"], why: "Jumlah barang tetap. Uang tambahan hanya membuat orang berebut barang yang sama, sehingga harga naik." },
          { t: "card", title: "Rupiah 1965", art: "printer", text: [], flow: { s: [["printer", "Awal 1960-an: proyek mercusuar dan konfrontasi dengan Malaysia dibiayai dengan mencetak uang.", "key"], ["trending-up", "Inflasi melonjak.", "bad"], ["banknote", "Desember 1965: uang Rp1.000 lama ditukar Rp1 rupiah baru."], ["trending-up", "Harga tetap melonjak. Inflasi 1966 diperkirakan sekitar 600 persen.", "bad"]] }, tip: "Mencoret nol tidak menolong kalau mesin cetaknya tetap jalan.", see: "Redenominasi rupiah 1965" },
          { t: "order", q: "Tiga kali uang kehilangan nilai. Urutkan dari yang paling lama", items: ["Hiperinflasi Jerman", "Redenominasi rupiah 1965", "Hiperinflasi Zimbabwe"], why: "Jerman 1923, Indonesia 1965, Zimbabwe 2008. Berjarak puluhan tahun, polanya sama: belanja negara ditutup dengan mencetak uang." },
          { t: "tf", q: "Mencoret nol dari uang, tanpa berhenti mencetak uang, cukup untuk menghentikan inflasi.", a: false, why: "Indonesia 1965 dan Venezuela menunjukkan sebaliknya. Inflasi baru berhenti kalau penyebabnya, defisit yang ditutup dengan mencetak uang, dihentikan." }
        ] },
      { id: "u42l3", title: "Siapa yang kena inflasi?", icon: "users",
        goal: "Melihat siapa yang dirugikan dan diuntungkan inflasi, dan siapa yang menjaganya.",
        recap: ["Inflasi merugikan yang menyimpan uang tunai dan yang gajinya tetap.", "Yang berutang dengan bunga tetap justru diuntungkan, karena utangnya terasa makin kecil.", "Di Indonesia, menjaga nilai rupiah, termasuk menjaga inflasi tetap rendah, adalah tugas Bank Indonesia."],
        steps: [
          { t: "card", title: "Penabung vs peminjam", art: "scale", text: ["Inflasi 5 persen setahun. Siapa yang rugi, siapa yang untung?"], vs: { a: ["piggy-bank", "Penabung", "Rp10 juta di bawah kasur. Tahun depan daya belinya tinggal sekitar Rp9,5 juta."], b: ["hand-coins", "Peminjam", "Utang Rp10 juta berbunga tetap. Nilai utangnya menyusut, gajinya biasanya ikut naik."] } },
          { t: "match", q: "Inflasi tinggi. Pasangkan pihak dengan dampaknya", pairs: [["Penabung uang tunai", "Daya beli tabungannya turun"], ["Peminjam dengan bunga tetap", "Utangnya terasa lebih ringan"], ["Pekerja bergaji tetap", "Gajinya membeli lebih sedikit"], ["Pemilik rumah atau emas", "Nilai asetnya ikut naik"]], why: "Inflasi diam-diam memindahkan kekayaan. Yang memegang uang tunai atau bergaji tetap rugi; yang berutang dengan bunga tetap atau memegang barang nyata lebih terlindungi." },
          { t: "card", title: "Penjaga rupiah", art: "landmark", text: ["Di Indonesia, tugas menjaga nilai rupiah, termasuk menjaga inflasi tetap rendah, dipegang Bank Indonesia. Alat utamanya suku bunga."], flow: { h: "Kalau inflasi naik terlalu cepat", s: [["landmark", "BI menaikkan suku bunga.", "key"], ["hand-coins", "Meminjam jadi lebih mahal."], ["shopping-cart", "Orang mengerem belanja dan pinjaman."], ["trending-down", "Kenaikan harga melambat.", "good"]] }, post: ["Ide ini muncul lagi di bab bunga dan risiko."] },
          { t: "pick", q: "Siapa yang paling dirugikan inflasi tinggi?", opts: ["Orang yang menyimpan seluruh tabungannya dalam bentuk uang tunai", "Orang yang punya utang dengan bunga tetap", "Pemilik tanah"], why: "Uang tunai tidak bertambah, sementara harga naik. Daya belinya terus menyusut." },
          { t: "tf", q: "Inflasi yang rendah dan stabil memudahkan keluarga dan usaha membuat rencana.", a: true, why: "Dengan inflasi yang stabil, orang bisa merencanakan gaji, harga jual, dan tabungan tanpa takut nilai uangnya tiba-tiba anjlok." },
          { t: "blank", q: "Lembaga yang bertugas menjaga nilai rupiah adalah Bank ___.", opts: ["Indonesia", "Dunia", "swasta"], why: "Bank Indonesia adalah bank sentral. Ia bukan tempat orang biasa menabung, tapi penjaga nilai rupiah dan sistem pembayaran." }
        ] }
    ] },

  // ---------------------------------------------------------------- 3. Bunga dan risiko
  { id: "u43", title: "Interest & Risk: The Essentials", icon: "percent",
    desc: "Kenapa uang hari ini lebih berharga dari uang besok, dan kenapa untung besar selalu berisiko.",
    lessons: [
      { id: "u43l1", title: "Bunga: harga menunggu", icon: "hourglass",
        goal: "Memahami bunga sebagai bayaran untuk menunggu, dan kekuatan bunga berbunga.",
        recap: ["Bunga adalah bayaran untuk meminjamkan uang atau menunggu.", "Peminjam membayar bunga; penabung menerima bunga.", "Bunga berbunga membuat uang tumbuh makin cepat seiring waktu, begitu juga utang yang dibiarkan."],
        steps: [
          { t: "card", title: "Sekarang atau nanti", art: "hourglass", text: ["Pilih mana?"], vs: { a: ["banknote", "Rp1 juta hari ini", "Bisa langsung dipakai, sebelum harga sempat naik."], b: ["hourglass", "Rp1 juta tahun depan", "Harus menunggu, dan harga bisa sudah naik."] }, post: ["Hampir semua orang memilih hari ini. Karena itu orang yang meminjamkan uang, atau rela menunggu, meminta bayaran."], tip: "Bayaran untuk menunggu itu disebut bunga." },
          { t: "pick", q: "Kenapa bank membayar bunga untuk tabunganmu?", opts: ["Bank meminjamkan uangmu ke orang lain dan membagi sebagian bayarannya", "Bunga adalah hadiah dari pemerintah", "Supaya uangmu tidak hilang"], why: "Bank meminjamkan uang penabung kepada peminjam dengan bunga lebih tinggi. Selisihnya menjadi keuntungan bank." },
          { t: "card", title: "Bunga berbunga", art: "sprout", text: ["Kalau bunga tidak diambil dan ikut dibungakan, uang tumbuh makin cepat. Ini disebut bunga berbunga atau compounding."], calc: { h: "Rp10 juta, tumbuh 6 persen setahun", rows: [["Hari ini", "Rp10 juta"], ["Setelah 12 tahun", "± Rp20 juta", "up good"], ["Setelah 24 tahun", "± Rp40 juta", "sum up good"]], note: "Yang paling menentukan adalah waktu." }, post: ["Perhatikan: dengan 6 persen setahun, uang jadi dua kali lipat dalam sekitar 12 tahun. Ada cara cepat untuk menebak angka itu tanpa kalkulator."] },
          { t: "tf", q: "Bunga berbunga juga berlaku pada utang yang tidak dibayar, sehingga utang bisa membengkak cepat.", a: true, why: "Itulah kenapa tunggakan kartu kredit dan pinjol bisa membengkak jauh melebihi pinjaman awalnya." },
          { t: "card", title: "Aturan 72", art: "calculator", text: ["Cara cepat menebak berapa lama uang menjadi dua kali lipat. Namanya Aturan 72."], flow: { h: "Tiga langkah", s: [["calculator", "Ambil angka 72.", "key"], ["percent", "Bagi dengan persen bunga per tahun."], ["calendar", "Hasilnya kira-kira jumlah tahun sampai uangmu menjadi dua kali lipat.", "good"]] }, calc: { h: "Contoh", rows: [["Bunga 6 persen", "72 : 6 = 12 tahun"], ["Bunga 12 persen", "72 : 12 = 6 tahun"]], note: "Cocok dengan tabel tadi: 6 persen butuh sekitar 12 tahun." }, tip: "Ini hanya perkiraan, tapi cukup dekat untuk bunga yang wajar. Berlaku juga untuk utang: utang berbunga 24 persen setahun bisa berlipat dua dalam sekitar 3 tahun." },
          { t: "pick", q: "Pakai Aturan 72. Dengan bunga 8 persen setahun, kira-kira berapa tahun sampai uang menjadi dua kali lipat?", opts: ["Sekitar 9 tahun", "Sekitar 2 tahun", "Sekitar 30 tahun"], why: "72 dibagi 8 sama dengan 9. Jadi sekitar 9 tahun. Aturan 72 hanya perkiraan kasar, tapi cukup dekat untuk bunga yang wajar." },
          { t: "blank", q: "Bunga adalah bayaran untuk ___.", opts: ["menunggu", "berbelanja", "lembur"], why: "Penabung menunggu untuk memakai uangnya; peminjam membayar supaya bisa memakai uang lebih awal." }
        ] },
      { id: "u43l2", title: "Untung besar, risiko besar", icon: "triangle-alert",
        goal: "Memahami bahwa imbal hasil tinggi selalu datang bersama risiko, dan mengenali janji yang terlalu bagus.",
        recap: ["Imbal hasil adalah bayaran untuk menunggu ditambah bayaran untuk menanggung risiko.", "Deposito yang dijamin LPS memberi hasil kecil tapi aman; saham bisa memberi hasil besar tapi bisa juga rugi.", "Janji untung besar yang 'pasti' adalah tanda bahaya."],
        steps: [
          { t: "card", title: "Dua bayaran", art: "hand-coins", text: ["Saat menaruh uang, kamu meminta bayaran untuk dua hal: menunggu, dan menanggung kemungkinan rugi."], vs: { a: ["shield-check", "Deposito", "Tabungan berjangka di bank, dijamin negara lewat LPS. Hampir tanpa risiko, bayarannya kecil."], b: ["chart-line", "Saham", "Ikut memiliki perusahaan. Bisa naik tinggi, bisa turun jauh, jadi bayarannya harus lebih besar."] }, post: ["Di antara keduanya ada surat utang pemerintah: kamu meminjamkan uang ke negara dan dibayar bunga tetap. Risikonya rendah, hasilnya biasanya sedikit di atas deposito."] },
          { t: "pick", q: "Mana yang biasanya punya risiko paling tinggi?", opts: ["Saham perusahaan rintisan (startup) yang baru berdiri", "Deposito di bank yang dijamin LPS", "Surat utang pemerintah"], why: "Saham memang paling naik-turun di antara ketiganya, apalagi saham perusahaan rintisan (startup). Perusahaan rintisan bisa tumbuh berlipat, tapi juga bisa bangkrut dan sahamnya menjadi nol." },
          { t: "card", title: "Kalau terlalu bagus", lead: "Untung tinggi dan pasti? Tanyakan: kalau semudah itu, kenapa ia butuh uangmu?", art: "triangle-alert", text: ["Contohnya janji 10 persen sebulan tanpa risiko. Kalau memang semudah itu, ia tidak perlu mengajakmu."], flow: { h: "Cara kerja banyak investasi bodong", s: [["megaphone", "Menjanjikan untung tinggi dan pasti.", "key"], ["users", "'Untung' anggota lama dibayar dari uang anggota baru."], ["users-round", "Butuh anggota baru terus-menerus."], ["circle-x", "Begitu anggota baru berhenti datang, semuanya runtuh.", "bad"]] } },
          { t: "card", title: "Terra-LUNA", lead: "Tahun 2022, stablecoin UST menjanjikan hasil sekitar 20 persen setahun.", art: "trending-down", text: ["Hasil itu ditawarkan lewat platform Anchor. Nilai UST dijaga lewat token buatan sendiri, bukan cadangan dolar.", "Saat kepercayaan goyah, UST dan LUNA hancur dalam beberapa hari. Puluhan miliar dolar nilai pasar lenyap dalam sekitar seminggu."], see: "Terra-LUNA runtuh" },
          { t: "tf", q: "Investasi yang menjanjikan untung tinggi dan pasti tanpa risiko patut dicurigai.", a: true, why: "Untung tinggi selalu berarti risiko tinggi. Yang menjanjikan keduanya sekaligus biasanya menyembunyikan risikonya, atau menipu." },
          { t: "match", q: "Pasangkan dengan sifatnya", pairs: [["Deposito yang dijamin LPS", "Hasil kecil, sangat aman"], ["Saham", "Bisa naik tinggi, bisa turun jauh"], ["Janji untung 10 persen sebulan, pasti", "Tanda bahaya"], ["Surat utang pemerintah", "Hasil sedang, risiko rendah"]], why: "Makin tinggi hasil yang ditawarkan, makin besar risikonya. Yang menjanjikan hasil tinggi sekaligus pasti melanggar aturan itu, jadi patut dicurigai." },
        ] },
      { id: "u43l3", title: "Saat bunga naik", icon: "users",
        goal: "Melihat siapa yang kena saat suku bunga naik, dan apa yang terjadi sesudahnya.",
        recap: ["Bunga naik: penabung senang, peminjam terbebani.", "Harga saham dan aset lain cenderung turun karena menyimpan uang jadi lebih menarik.", "Bank sentral menaikkan bunga untuk mengerem inflasi, dengan risiko ekonomi melambat."],
        steps: [
          { t: "card", title: "Rem ekonomi", art: "gauge", text: ["Bank sentral memakai suku bunga seperti rem. Kalau inflasi terlalu tinggi, bunga dinaikkan: meminjam jadi mahal, orang mengurangi belanja, dan kenaikan harga melambat."], tip: "Remnya ampuh, tapi ada efek sampingnya: usaha yang hidup dari pinjaman ikut tertekan." },
          { t: "card", title: "Obat pahit Volcker", art: "thermometer", text: ["Akhir 1970-an harga di Amerika naik lebih dari 10 persen setahun. Paul Volcker, ketua bank sentralnya (The Fed), menaikkan bunga sampai sempat mendekati 20 persen pada 1981.", "Inflasi patah, tapi ekonomi Amerika menyusut (resesi), dan negara berkembang yang berutang dolar ikut terjepit."], see: "Volcker menaikkan suku bunga" },
          { t: "match", q: "Bunga naik tajam. Pasangkan pihak dengan dampaknya", pairs: [["Penabung deposito", "Bunga simpanan naik"], ["Yang mencicil rumah dengan bunga yang bisa berubah", "Cicilan naik"], ["Startup yang hidup dari dana investor", "Lebih sulit mendapat dana"], ["Pemilik saham", "Harga saham cenderung turun"]], why: "Penabung diuntungkan, peminjam terjepit. Saat bank memberi hasil aman yang lebih tinggi, uang juga enggan masuk ke saham dan startup." },
          { t: "card", title: "2022: terasa sampai Jakarta", art: "network", text: ["Tahun 2022 The Fed, bank sentral Amerika, menaikkan bunga tercepat dalam 40 tahun."], flow: { s: [["landmark", "Bunga The Fed naik dari hampir nol ke 5,25–5,5 persen dalam 16 bulan.", "key"], ["circle-dollar-sign", "Dolar menguat, rupiah melemah.", "bad"], ["landmark", "Bank Indonesia ikut menaikkan bunga."], ["trending-down", "Saham GoTo dan Bukalapak jatuh jauh di bawah harga saat pertama dijual ke publik (IPO).", "bad"]] }, see: "The Fed menaikkan bunga tercepat dalam 40 tahun" },
          { t: "pick", q: "Kenapa harga saham cenderung turun saat bunga naik?", opts: ["Menyimpan uang di bank jadi lebih menarik, dan perusahaan membayar bunga utang lebih mahal", "Perusahaan dilarang berjualan", "Bursa saham ditutup"], why: "Saat deposito memberi hasil lebih tinggi, sebagian orang memindahkan uangnya dari saham. Laba perusahaan juga tertekan biaya bunga." },
          { t: "tf", q: "Menaikkan suku bunga bisa menurunkan inflasi tanpa efek samping apa pun.", a: false, why: "Efek sampingnya nyata: pinjaman mahal, usaha melambat, kadang sampai resesi. Bank sentral selalu menimbang keduanya." }
        ] }
    ] },

  // ---------------------------------------------------------------- 4. Utang dan kepercayaan
  { id: "u44", title: "Debt & Trust: The Essentials", icon: "landmark",
    desc: "Kenapa utang bisa membuat kaya atau bangkrut, dan kenapa bank bisa runtuh dalam sehari.",
    lessons: [
      { id: "u44l1", title: "Utang itu kaca pembesar", icon: "scale",
        goal: "Memahami bagaimana utang memperbesar untung dan rugi.",
        recap: ["Membeli dengan uang pinjaman membuat kenaikan harga kecil menjadi untung besar bagi modalmu.", "Tapi penurunan harga kecil juga bisa menghapus seluruh modalmu.", "Makin besar utang dibanding modal, makin rapuh posisimu."],
        steps: [
          { t: "card", title: "Rumah dengan uang muka", art: "house", nm: null, text: ["Kamu membeli rumah: sebagian uang sendiri, sisanya KPR, kredit rumah dari bank. Lalu harga rumah naik 10 persen."], calc: { h: "Rumah naik 10 persen", rows: [["Harga rumah", "Rp500 juta"], ["Utang KPR", "Rp400 juta"], ["Modalmu sendiri", "Rp100 juta"], ["Harga rumah jadi", "Rp550 juta", "up"], ["Modalmu jadi", "Rp150 juta", "sum up good"]], note: "Rumahnya hanya naik 10 persen, tapi modalmu naik 50 persen." } },
          { t: "card", title: "Sisi sebaliknya", art: "search", text: ["Sekarang kebalikannya: harga rumah turun 20 persen."], calc: { h: "Rumah turun 20 persen", rows: [["Harga rumah jadi", "Rp400 juta", "down"], ["Utang KPR tetap", "Rp400 juta"], ["Modalmu jadi", "Rp0", "sum down bad"]], note: "Harga hanya turun seperlima, tapi modal Rp100 juta lenyap." }, tip: "Utang bekerja seperti kaca pembesar: untung dan rugi sama-sama diperbesar. Di dunia keuangan ini disebut leverage." },
          { t: "pick", q: "Kamu membeli aset Rp100 juta: Rp20 juta modal sendiri, Rp80 juta pinjaman. Harga aset turun 20 persen. Berapa sisa modalmu?", opts: ["Nol", "Rp16 juta", "Rp20 juta"], why: "Aset tinggal Rp80 juta, persis sama dengan utangmu. Modal Rp20 juta habis." },
          { t: "tf", q: "Utang bisa memperbesar untung, tapi juga memperbesar rugi.", a: true, why: "Itu sifat dasar leverage. Selama harga naik, utang terlihat cerdas. Saat harga turun, utang yang sama bisa membuat bangkrut." },
          { t: "card", title: "Pintar pun tidak kebal", lead: "Tahun 1998, LTCM, dana investasi yang diisi peraih Nobel, bertaruh dengan utang raksasa.", art: "brain", nm: null, text: ["Ada dua peraih Nobel ekonomi di dalamnya, dan taruhannya dianggap hampir pasti. Krisis Rusia membuatnya rugi 4,6 miliar dolar dalam kurang dari empat bulan.", "Kepintaran tidak melindungi dari utang yang terlalu besar."], see: "LTCM runtuh dan diselamatkan 14 bank" },
          { t: "blank", q: "Memakai utang untuk memperbesar hasil investasi disebut ___.", opts: ["leverage", "diversifikasi", "inflasi"], why: "Lever artinya tuas: tenaga kecil, efek besar. Ke dua arah." }
        ] },
      { id: "u44l2", title: "Bank hidup dari kepercayaan", icon: "landmark",
        goal: "Memahami kenapa bank yang sehat pun bisa runtuh kalau nasabah panik.",
        recap: ["Bank hanya menyimpan sebagian kecil uang nasabah; sisanya dipinjamkan.", "Kalau semua nasabah menarik uang bersamaan, bank mana pun kehabisan uang tunai. Ini disebut rush.", "Penjamin simpanan seperti LPS dibuat supaya nasabah tidak perlu berebut."],
        steps: [
          { t: "card", title: "Uangmu tidak diam di brankas", art: "piggy-bank", text: ["Saat kamu menabung, bank tidak menyimpan uangmu utuh di brankas."], flow: { h: "Perjalanan tabunganmu", s: [["piggy-bank", "Kamu menabung di bank."], ["landmark", "Bank menyimpan sebagian sebagai cadangan."], ["house", "Sebagian besar dipinjamkan, misalnya untuk KPR atau modal usaha."], ["users-round", "Aman, selama nasabah tidak menarik uangnya bersamaan.", "key"]] }, tip: "Mochtar Riady, bankir yang membesarkan BCA dan mendirikan Lippo, menyebut bisnis bank pada dasarnya bisnis kepercayaan." },
          { t: "pick", q: "Kenapa bank tidak bisa membayar semua nasabah sekaligus?", opts: ["Sebagian besar uang nasabah sedang dipinjamkan ke orang lain", "Bank menyembunyikan uangnya", "Uang nasabah sudah dibelanjakan pegawai bank"], why: "Pinjaman kembali bertahap. Uang tunai di bank cukup untuk penarikan sehari-hari, bukan untuk semua nasabah sekaligus." },
          { t: "card", title: "Rush BCA 1998", lead: "Mei 1998, nasabah ramai-ramai menarik dana dari BCA.", art: "users-round", text: ["Saat itu sedang terjadi kerusuhan. BCA adalah bank swasta terbesar, dan dianggap milik keluarga Cendana dan Salim.", "Negara akhirnya mengambil alih BCA. Bank terbesar pun goyah begitu kepercayaan hilang."], see: "Kerusuhan Mei 1998 dan BCA diambil alih negara" },
          { t: "tf", q: "Rush bisa menumbangkan bank yang sebenarnya sehat.", a: true, why: "Saat panik, menarik uang lebih dulu terasa paling aman bagi tiap nasabah. Kalau semua melakukannya, bank sehat pun kehabisan uang tunai." },
          { t: "card", title: "Penjaga baru", art: "shield-check", text: ["Setiap rush besar melahirkan penjaga baru."], list: [["landmark", "FDIC, Amerika", "Dibentuk tahun 1933, setelah gelombang rush bank."], ["shield-check", "LPS, Indonesia", "Mulai menjamin simpanan tahun 2005, setelah krisis 1998."]], tip: "Simpananmu di bank dijamin LPS sampai Rp2 miliar per nasabah per bank, selama bunganya tidak melebihi bunga penjaminan LPS.", see: "LPS mulai menjamin simpanan" },
          { t: "blank", q: "Kepanikan saat banyak nasabah menarik uang bersamaan disebut ___.", opts: ["rush", "resesi", "inflasi"], why: "Bank run atau rush. Tahun 2023 rush terjadi lewat aplikasi: nasabah Silicon Valley Bank menarik 42 miliar dolar dalam sehari." }
        ] },
      { id: "u44l3", title: "Saat kepercayaan runtuh", icon: "users",
        goal: "Melihat bagaimana utang dan kepanikan berantai menjadi krisis, dan siapa yang menanggungnya.",
        recap: ["Krisis besar biasanya dimulai dari utang yang menumpuk saat semua terlihat baik.", "Saat kepercayaan runtuh, kepanikan menjalar dari satu lembaga ke lembaga lain.", "Tagihannya sering ditanggung orang yang tidak ikut berutang: penabung dan pembayar pajak."],
        steps: [
          { t: "card", title: "Irama yang berulang", art: "repeat", text: ["Hampir semua krisis besar mengikuti irama yang sama."], flow: { s: [["sun", "Ekonomi bagus. Orang berani berutang, bank meminjamkan lebih longgar.", "good"], ["trending-up", "Harga rumah dan saham naik. Semua terlihat cerdas."], ["zap", "Lalu datang guncangan kecil.", "key"], ["trending-down", "Yang berutang terlalu banyak terpaksa menjual. Harga turun.", "bad"], ["users-round", "Yang lain ikut panik, dan penurunannya makin dalam.", "bad"]] }, post: ["Irama ini terdengar berulang kali: bank Overend Gurney di London (1866), 16 bank di Indonesia (1997), Lehman Brothers di New York (2008), dan Silicon Valley Bank di California (2023)."] },
          { t: "card", title: "November 1997", art: "landmark", text: ["Di tengah krisis, pemerintah menutup 16 bank sebagai syarat pinjaman dari IMF, lembaga dunia yang menolong negara saat krisis. Saat itu belum ada penjaminan simpanan.", "Nasabah bank lain ikut panik dan menarik uang. Bank Indonesia mengucurkan pinjaman darurat (BLBI) sekitar Rp144,5 triliun ke 48 bank, dan banyak yang disalahgunakan pemilik bank."], see: "16 bank dilikuidasi" },
          { t: "order", q: "Empat krisis bank, iramanya sama. Urutkan dari yang paling lama", why: "London 1866, Jakarta 1997, New York 2008, California 2023. Caranya berubah, dari antre di loket sampai menarik lewat aplikasi, tapi kepanikannya sama.", items: ["Bank Overend Gurney runtuh", "16 bank dilikuidasi", "Lehman Brothers bangkrut", "Silicon Valley Bank runtuh"] },
          { t: "match", q: "Krisis bank. Pasangkan pihak dengan yang ditanggungnya", pairs: [["Nasabah tanpa jaminan simpanan", "Tabungan terancam hilang"], ["Pembayar pajak", "Menanggung biaya penyelamatan"], ["Pemilik bank", "Kehilangan banknya"], ["Usaha kecil", "Sulit mendapat kredit"]], why: "Krisis bank jarang berhenti di bank itu sendiri. Karena itu negara membuat penjamin simpanan dan pengawas bank." },
          { t: "pick", q: "Kenapa menutup 16 bank tahun 1997 justru memperparah kepanikan?", opts: ["Simpanan tidak dijamin, jadi nasabah bank lain takut mengalami nasib yang sama", "Bank yang ditutup langsung dibuka lagi", "Nasabah senang banknya ditutup"], why: "Tanpa jaminan, langkah paling masuk akal bagi tiap nasabah adalah menarik uang lebih dulu. Itu yang menyebarkan rush." },
          { t: "tf", q: "Biaya krisis bank hanya ditanggung oleh bank yang bermasalah.", a: false, why: "Biaya penyelamatan sering ditanggung negara, artinya pembayar pajak, dan ekonomi yang melambat memukul banyak orang yang tidak ikut berutang." }
        ] }
    ] },

  // ---------------------------------------------------------------- 5. Negara
  { id: "u45", title: "Government: The Essentials", icon: "building-2",
    desc: "Dari mana uang negara, ke mana perginya, dan kapan negara malah membuat masalah baru.",
    lessons: [
      { id: "u45l1", title: "Dari mana uang negara", icon: "receipt",
        goal: "Mengenal sumber dan kegunaan uang negara.",
        recap: ["Sumber terbesar uang negara adalah pajak, ditambah hasil sumber daya alam, laba BUMN, dan utang.", "Uang itu dipakai untuk gaji, sekolah, jalan, kesehatan, bantuan sosial, subsidi, dan bunga utang.", "Rencananya dicatat dalam APBN setiap tahun."],
        steps: [
          { t: "card", title: "Kamu ikut membayar", art: "receipt", text: ["Pajak adalah sumber terbesar pendapatan negara Indonesia. Kamu ikut membayarnya, sering tanpa sadar."], list: [["shopping-cart", "PPN", "Umumnya sudah termasuk dalam harga barang di toko modern."], ["wallet", "Pajak penghasilan", "Dipotong dari gaji."], ["pickaxe", "Di luar pajak", "Hasil sumber daya alam dan laba perusahaan negara (BUMN)."], ["hand-coins", "Kalau masih kurang", "Negara meminjam. Kekurangan ini disebut defisit."]] },
          { t: "card", title: "Ke mana perginya", art: "route", text: ["Uang itu dipakai untuk banyak hal, di antaranya:"], list: [["school", "Guru dan sekolah", ""], ["shield-check", "Tentara", ""], ["route", "Jalan", ""], ["hospital", "Rumah sakit", ""], ["hand-helping", "Bantuan sosial", ""], ["fuel", "Subsidi energi", ""], ["hand-coins", "Bunga utang", ""]], post: ["Subsidi artinya negara menanggung sebagian harga, misalnya BBM dan listrik, supaya warga membayar lebih murah."], tip: "Rencananya dicatat dalam APBN, Anggaran Pendapatan dan Belanja Negara, yang disusun pemerintah dan disetujui DPR setiap tahun." },
          { t: "pick", q: "Apa sumber terbesar pendapatan negara Indonesia?", opts: ["Pajak", "Mencetak uang", "Hadiah dari negara lain"], why: "Pajak menyumbang bagian terbesar. Negara yang membiayai belanjanya dengan mencetak uang biasanya berakhir dengan inflasi tinggi." },
          { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["APBN", "Rencana pendapatan dan belanja negara setahun"], ["PPN", "Pajak yang ikut dibayar saat belanja"], ["Defisit", "Belanja lebih besar dari pendapatan"], ["Subsidi", "Negara menanggung sebagian harga"]], why: "Empat istilah ini muncul hampir setiap kali berita membahas uang negara. Kalau lupa, ketuk istilahnya di kartu untuk melihat artinya." },
          { t: "tf", q: "Kalau belanja negara lebih besar dari pendapatannya, selisihnya biasanya ditutup dengan utang.", a: true, why: "Selisih itu disebut defisit. Di Indonesia, undang-undang membatasi defisit paling tinggi 3 persen dari PDB, yaitu nilai semua barang dan jasa yang dihasilkan negara dalam setahun. Batas ini sempat dilonggarkan saat pandemi." },
          { t: "blank", q: "Rencana pendapatan dan belanja negara setiap tahun disebut ___.", opts: ["APBN", "IHSG", "BI rate"], why: "APBN disusun pemerintah dan disetujui DPR. Di sana terlihat prioritas negara: apa yang dibiayai dan dari mana uangnya." }
        ] },
      { id: "u45l2", title: "Negara bisa menolong", icon: "shield-check",
        goal: "Melihat kapan campur tangan negara membantu.",
        recap: ["Negara mengurus hal yang sulit diurus pasar sendirian: jalan umum, keamanan, aturan main, dan jaminan simpanan.", "Bantuan langsung ke keluarga yang membutuhkan bisa menolong tanpa merusak harga.", "Pengawas mencegah penipuan dan monopoli."],
        steps: [
          { t: "card", title: "Yang sulit diurus sendiri", art: "building-2", text: ["Ada hal yang sulit diurus pasar sendirian:"], list: [["route", "Jalan umum", "Dipakai semua orang, sulit ditagih satu per satu."], ["shield-check", "Keamanan", "Polisi, tentara, dan pengadilan."], ["gavel", "Aturan main", "OJK mengawasi bank, asuransi, dan investasi. KPPU menjaga persaingan usaha."], ["landmark", "Penjaminan simpanan bank", "LPS, dibuat setelah krisis 1998 supaya nasabah tidak perlu berebut menarik uang."]] },
          { t: "card", title: "BLT 2005", art: "hand-helping", text: ["Tahun 2005 subsidi BBM menghabiskan anggaran. Pemerintah menaikkan harga bensin, lalu menolong yang paling terdampak secara langsung."], calc: { h: "Harga BBM naik, 2005", rows: [["Bensin premium", "Rp2.400", "", "per liter, sebelum"], ["Bensin premium", "Rp4.500", "up bad", "per liter, sesudah"], ["BLT", "Rp100 ribu", "good", "per bulan, per rumah tangga miskin"], ["Penerima BLT", "± 15,5 juta", "", "rumah tangga"]] }, tip: "Pola ini dipakai lagi setiap kali harga BBM naik: harga dinaikkan, lalu warga miskin dibantu langsung.", see: "Harga BBM naik 2005 dan BLT" },
          { t: "pick", q: "Kenapa bantuan tunai langsung sering dianggap lebih tepat sasaran daripada subsidi harga BBM?", opts: ["Subsidi BBM paling banyak dinikmati yang memakai banyak bensin, termasuk orang mampu", "Bantuan tunai tidak memakai anggaran", "Subsidi BBM dilarang undang-undang"], why: "Makin banyak bensin yang dipakai, makin besar subsidi yang dinikmati. Bantuan langsung bisa diarahkan ke keluarga yang paling membutuhkan." },
          { t: "tf", q: "Pengawas seperti OJK dan KPPU ada untuk melindungi konsumen dari penipuan dan monopoli.", a: true, why: "OJK mengawasi lembaga keuangan; KPPU mengawasi persaingan usaha. Pasar bekerja lebih baik kalau aturan mainnya ditegakkan." },
          { t: "match", q: "Pasangkan lembaga dengan tugasnya", pairs: [["LPS", "Menjamin simpanan di bank"], ["Bank Indonesia", "Menjaga nilai rupiah"], ["OJK", "Mengawasi bank, asuransi, dan investasi"], ["KPPU", "Mengawasi persaingan usaha"]], why: "LPS menjamin tabungan, BI menjaga rupiah, OJK mengawasi lembaga keuangan, KPPU menjaga persaingan. Sebelum berinvestasi, cek dulu izinnya di OJK." },
          { t: "blank", q: "Bantuan uang langsung untuk keluarga miskin saat harga BBM naik tahun 2005 disebut ___.", opts: ["BLT", "KPR", "IPO"], why: "Bantuan Langsung Tunai. Polanya kemudian dipakai lagi dalam berbagai bentuk bantuan sosial." }
        ] },
      { id: "u45l3", title: "Tapi bisa juga keliru", icon: "triangle-alert",
        goal: "Melihat kapan campur tangan negara menimbulkan masalah baru, dan siapa yang menanggungnya.",
        recap: ["Negara bisa keliru: mencetak uang untuk menutup defisit, mematok harga, atau memberi subsidi yang tidak tepat sasaran.", "Pajak dan utang 'sementara' sering menetap lama.", "Pertanyaannya tetap sama: siapa yang kena, dan apa yang terjadi sesudahnya?"],
        steps: [
          { t: "card", title: "Godaan jalan pintas", art: "zap", text: ["Menaikkan pajak tidak populer, memotong belanja juga tidak. Maka jalan pintas jadi menggoda:"], list: [["printer", "Mencetak uang", ""], ["lock", "Mematok harga", ""], ["hand-coins", "Berutang tanpa batas", ""]], ex: "Indonesia pernah merasakannya tahun 1960-an: belanja dibiayai mesin cetak, inflasi ratusan persen, dan rupiah kehilangan kepercayaan." },
          { t: "card", title: "Pajak yang menetap", art: "receipt", text: [], flow: { h: "Pajak penghasilan Inggris", s: [["swords", "1799: dipungut untuk membiayai perang melawan Prancis.", "key"], ["circle-x", "1816: dihapus."], ["receipt", "1842: dipungut lagi, dan bertahan sampai sekarang."]] }, tip: "Banyak pajak dan utang lahir untuk keadaan darurat, lalu menetap jauh setelah daruratnya selesai.", see: "Pitt memperkenalkan pajak penghasilan" },
          { t: "pick", q: "Pemerintah menutup defisit dengan menyuruh bank sentral mencetak uang. Efek sesudahnya yang paling mungkin?", opts: ["Inflasi naik dan tabungan warga menyusut nilainya", "Semua utang negara lunas tanpa akibat", "Harga barang turun"], why: "Uang bertambah tanpa barang bertambah. Yang menanggung adalah pemegang rupiah, lewat harga yang naik. Karena itu undang-undang membatasi Bank Indonesia membiayai pemerintah." },
          { t: "match", q: "Pasangkan kebijakan dengan efek sesudahnya", pairs: [["Mematok harga di bawah pasar", "Barang langka dan pasar gelap"], ["Mencetak uang untuk menutup defisit", "Inflasi tinggi"], ["Subsidi BBM yang membengkak", "Anggaran lain terpotong"], ["Pajak darurat perang", "Sering menetap setelah perang"]], why: "Keempatnya terlihat masuk akal di awal. Biayanya baru terasa sesudahnya, dan sering ditanggung orang yang tidak ikut memutuskan." },
          { t: "tf", q: "Campur tangan negara selalu buruk bagi ekonomi.", a: false, why: "Tidak selalu. Penjaminan simpanan dan bantuan langsung terbukti menolong. Yang penting menilai setiap kebijakan dari seluruh akibatnya." },
          { t: "blank", q: "Saat menilai kebijakan pemerintah, tanyakan: siapa yang kena, dan apa yang terjadi ___?", opts: ["sesudahnya", "hari ini saja", "di ibu kota"], why: "Kebijakan yang menyenangkan hari ini bisa mahal sesudahnya, dan sebaliknya." }
        ] }
    ] },

  // ---------------------------------------------------------------- 6. Dunia terhubung
  { id: "u46", title: "A Connected World: The Essentials", icon: "ship",
    desc: "Kenapa rupiah naik-turun, dan bagaimana keputusan di negara lain terasa sampai warung.",
    lessons: [
      { id: "u46l1", title: "Kurs: harga rupiah", icon: "banknote",
        goal: "Memahami kurs sebagai harga satu mata uang dalam mata uang lain.",
        recap: ["Kurs adalah harga rupiah dalam mata uang lain, misalnya dolar.", "Kurs naik-turun mengikuti tarik-menarik permintaan dan penawaran dolar.", "Rupiah melemah membuat barang impor mahal, tapi membantu eksportir."],
        steps: [
          { t: "card", title: "Rupiah juga punya harga", art: "circle-dollar-sign", text: ["Kurs adalah harga satu mata uang dalam mata uang lain. Kalau satu dolar setara Rp16.000, kamu perlu Rp16.000 untuk membeli satu dolar."], tip: "Sama seperti cabai: harga dolar naik kalau banyak yang mencarinya, dan turun kalau dolar melimpah." },
          { t: "card", title: "Siapa yang mencari dolar", art: "arrow-left-right", text: ["Harga dolar ditentukan oleh siapa yang butuh dolar dan siapa yang membawa dolar masuk."], vs: { a: ["shopping-cart", "Butuh dolar", "Importir gandum, kedelai, minyak, dan HP. Perusahaan yang punya utang dolar."], b: ["ship", "Membawa dolar", "Eksportir batu bara, sawit, dan nikel. Wisatawan dan investor asing."] }, tip: "Makin banyak yang butuh dolar dibanding yang membawanya, makin lemah rupiah." },
          { t: "pick", q: "Kalau rupiah melemah terhadap dolar, siapa yang diuntungkan?", opts: ["Eksportir yang menjual barangnya dalam dolar", "Importir HP", "Mahasiswa yang kuliah di Amerika"], why: "Eksportir menerima dolar yang kini bernilai lebih banyak rupiah. Importir dan yang membayar dalam dolar justru terbebani." },
          { t: "match", q: "Pasangkan kejadian dengan efeknya pada rupiah", pairs: [["Ekspor batu bara melonjak", "Dolar masuk, rupiah cenderung menguat"], ["Investor asing menjual saham dan keluar", "Dolar keluar, rupiah cenderung melemah"], ["Impor minyak naik", "Butuh lebih banyak dolar, rupiah tertekan"], ["Wisatawan asing ramai datang", "Dolar masuk, rupiah terbantu"]], why: "Yang membawa dolar masuk menguatkan rupiah. Yang butuh dolar, atau membawa dolar keluar, melemahkannya." },
          { t: "tf", q: "Rupiah yang melemah bisa membuat harga mi instan ikut naik, walaupun pabriknya ada di Indonesia.", a: true, why: "Indonesia mengimpor hampir semua gandumnya. Kalau dolar mahal, bahan baku mi instan ikut mahal." },
          { t: "blank", q: "Harga satu mata uang dalam mata uang lain disebut ___.", opts: ["kurs", "inflasi", "bunga"], why: "Kurs rupiah dipantau setiap hari karena memengaruhi harga barang impor, utang dolar, dan bahan bakar." }
        ] },
      { id: "u46l2", title: "Satu keputusan, terasa di warung", icon: "network",
        goal: "Melihat bagaimana kejadian di negara lain menjalar ke Indonesia.",
        recap: ["Saat bunga Amerika naik, uang cenderung keluar dari negara berkembang dan rupiah tertekan.", "Krisis di satu negara bisa menular ke tetangganya dalam hitungan bulan.", "Harga komoditas dunia ikut menentukan penerimaan ekspor dan anggaran Indonesia."],
        steps: [
          { t: "card", title: "Uang mencari tempat terbaik", lead: "Investor dunia memindahkan uang ke tempat dengan hasil terbaik.", art: "globe", text: ["Yang dicari: hasil terbaik dengan risiko yang masih bisa diterima."], flow: { h: "Kalau bunga Amerika naik", s: [["percent", "Menyimpan uang dalam dolar jadi lebih menarik.", "key"], ["plane", "Sebagian uang investor keluar dari Indonesia."], ["circle-dollar-sign", "Dolar dicari."], ["trending-down", "Rupiah melemah.", "bad"]] }, post: ["Pola ini berulang: Amerika Latin (1982), Asia (1997), dan Turki (2018) sama-sama terpukul saat uang asing berbalik keluar dan utang dolar membengkak."] },
          { t: "card", title: "Dari Bangkok ke Jakarta", art: "plane", text: [], flow: { s: [["flag", "Juli 1997: Thailand kehabisan simpanan dolar (cadangan devisa) dan melepas patokan baht.", "key"], ["users-round", "Investor panik menarik uang dari negara tetangga yang terlihat mirip."], ["globe", "Dalam hitungan bulan krisis menjalar ke Indonesia, Malaysia, Filipina, dan Korea Selatan.", "bad"], ["hand-coins", "Banyak perusahaan Indonesia berutang dolar. Rupiah jatuh, utangnya membengkak.", "bad"]] }, see: "Krisis Asia dimulai di Thailand" },
          { t: "pick", q: "Kenapa rupiah yang anjlok tahun 1998 menghancurkan banyak perusahaan Indonesia?", opts: ["Mereka berutang dalam dolar tapi berpenghasilan rupiah", "Mereka dilarang berjualan", "Harga barang di dalam negeri turun"], why: "Utang dolar yang sama bisa membengkak berkali lipat saat dihitung dalam rupiah, sementara pendapatannya tetap dalam rupiah." },
          { t: "order", q: "Tiga krisis saat uang asing kabur. Urutkan dari yang paling lama", why: "Amerika Latin 1982, Asia 1997, Turki 2018. Ketiganya punya banyak utang dolar saat uang asing berbalik keluar.", items: ["Krisis utang Amerika Latin", "Krisis Asia dimulai di Thailand", "Krisis lira Turki"] },
          { t: "tf", q: "Indonesia ikut terkena dampak ketika harga batu bara atau sawit dunia naik-turun.", a: true, why: "Keduanya ekspor andalan Indonesia. Harga tinggi menambah dolar dan penerimaan negara; harga jatuh mengurangi keduanya." },
          { t: "blank", q: "Saat bunga Amerika naik tajam, rupiah biasanya ___.", opts: ["tertekan", "menguat tajam", "tidak berubah"], why: "Dolar jadi lebih menarik, uang keluar, dan permintaan dolar naik. Itu yang terjadi tahun 2022." }
        ] },
      { id: "u46l3", title: "Dagang: saling untung, ada yang kalah", icon: "ship",
        goal: "Memahami kenapa negara berdagang, dan siapa yang kena saat tarif dipasang.",
        recap: ["Negara berdagang karena masing-masing lebih efisien membuat barang tertentu.", "Perdagangan membuat barang lebih murah secara keseluruhan, tapi ada industri yang kalah bersaing.", "Biaya tarif sebagian besar biasanya ditanggung importir dan konsumen di negara yang memasangnya, dan tarif sering dibalas negara lain."],
        steps: [
          { t: "card", title: "Kenapa berdagang", art: "ship", text: ["Setiap negara punya keunggulan sendiri."], vs: { a: ["pickaxe", "Indonesia", "Punya sawit, batu bara, dan nikel dalam jumlah besar."], b: ["plane", "Negara lain", "Lebih efisien membuat pesawat atau chip."] }, tip: "Kalau masing-masing fokus pada yang paling efisien lalu saling bertukar, semua pihak bisa mendapat lebih banyak barang dengan biaya lebih murah." },
          { t: "card", title: "Tapi ada yang kalah", art: "factory", text: ["Perdagangan menguntungkan secara keseluruhan, tapi tidak untuk semua orang. Pabrik yang kalah bersaing dengan barang impor bisa tutup, dan pekerjanya harus mencari pekerjaan baru."], tip: "Karena itu tarif impor selalu menggoda: terlihat melindungi pekerja dalam negeri." },
          { t: "card", title: "Liberation Day 2025", art: "ship", text: ["April 2025 Presiden Trump mengumumkan tarif impor untuk hampir semua negara."], calc: { h: "Tarif untuk barang Indonesia", rows: [["April 2025, diumumkan", "32 persen", "bad"], ["Juli 2025, setelah negosiasi", "19 persen", "down good"]], note: "Bursa dunia anjlok dua hari berturut-turut, dan IHSG sempat dihentikan perdagangannya saat dibuka setelah libur Lebaran." }, see: "Tarif 'Liberation Day' Trump" },
          { t: "match", q: "Amerika memasang tarif tinggi untuk barang impor. Pasangkan pihak dengan dampaknya", pairs: [["Konsumen Amerika", "Harga barang naik"], ["Pabrik Amerika yang bersaing dengan impor", "Terlindungi"], ["Eksportir Indonesia", "Pesanan bisa turun"], ["Negara yang membalas", "Memasang tarif balasan"]], why: "Tarif melindungi sebagian pabrik dalam negeri, tapi konsumennya membayar lebih mahal dan negara lain bisa membalas." },
          { t: "pick", q: "Siapa yang biasanya menanggung sebagian besar biaya tarif impor?", opts: ["Importir dan konsumen di negara yang memasang tarif", "Pemerintah negara pengekspor", "Tidak ada, tarif itu gratis"], why: "Tarif dibayar importir saat barang masuk, lalu sebagian besar diteruskan ke harga jual." },
          { t: "tf", q: "Kalau satu negara memasang tarif tinggi lalu negara lain membalas, perdagangan dunia bisa merosot tajam.", a: true, why: "Itu pernah terjadi tahun 1930. Amerika menaikkan tarif impor besar-besaran (dikenal sebagai tarif Smoot-Hawley), negara lain membalas, dan perdagangan dunia merosot tajam di tengah krisis besar yang disebut Depresi Besar. Setelah Perang Dunia II, negara-negara sepakat membuat aturan dagang bersama, yang sekarang dijaga WTO, Organisasi Perdagangan Dunia." }
        ] }
    ] },

  // ---------------------------------------------------------------- 7. Produktivitas
  { id: "u47", title: "Productivity: The Essentials", icon: "factory",
    desc: "Dari mana kemakmuran jangka panjang datang, dan bagaimana teknologi menggeser pekerjaan.",
    lessons: [
      { id: "u47l1", title: "Kenapa ada negara kaya", icon: "sprout",
        goal: "Memahami produktivitas sebagai sumber kemakmuran jangka panjang.",
        recap: ["Produktivitas adalah seberapa banyak yang dihasilkan dari satu jam kerja.", "Alat, infrastruktur, keterampilan, dan aturan main yang baik membuat produktivitas naik.", "Dalam jangka panjang, gaji dan kemakmuran mengikuti produktivitas."],
        steps: [
          { t: "card", title: "Satu jam kerja", art: "tractor", text: ["Dua petani sama-sama bekerja keras seharian. Hasilnya beda jauh."], vs: { a: ["sprout", "Petani dengan cangkul", "Mungkin menggarap sepetak sawah sehari."], b: ["tractor", "Petani dengan traktor", "Bisa menggarap berkali lipat."] }, tip: "Seberapa banyak yang dihasilkan dari satu jam kerja disebut produktivitas. Inilah yang paling menentukan kenapa ada negara kaya dan negara miskin." },
          { t: "card", title: "Bahan bakar produktivitas", art: "rocket", text: ["Apa yang membuat satu jam kerja menghasilkan lebih banyak?"], list: [["wrench", "Alat dan mesin", "Dari traktor sampai komputer."], ["route", "Infrastruktur", "Jalan, listrik, dan internet."], ["graduation-cap", "Keterampilan dan pendidikan", "Orang yang tahu cara memakai alatnya."], ["gavel", "Aturan main yang baik", "Hukum yang adil dan kontrak yang ditepati."]], ex: "Korea Selatan tahun 1960-an termasuk negara miskin. Dengan pendidikan, pabrik, dan ekspor, puluhan tahun kemudian ia menjadi negara maju." },
          { t: "pick", q: "Mana yang paling menentukan kemakmuran sebuah negara dalam jangka panjang?", opts: ["Produktivitas pekerjanya", "Jumlah uang yang dicetak", "Tingginya harga barang"], why: "Mencetak uang tidak menambah barang. Kemakmuran datang dari kemampuan menghasilkan lebih banyak barang dan jasa." },
          { t: "tf", q: "Dalam jangka panjang, gaji cenderung naik kalau produktivitas naik.", a: true, why: "Pekerja yang menghasilkan lebih banyak per jam lebih berharga bagi pemberi kerja. Dalam jangka panjang, gaji mengikuti." },
          { t: "match", q: "Pasangkan dengan bahan bakar produktivitasnya", pairs: [["Traktor dan mesin pabrik", "Alat"], ["Jalan tol dan internet", "Infrastruktur"], ["Sekolah dan pelatihan", "Keterampilan"], ["Hukum yang adil dan kontrak yang ditepati", "Aturan main"]], why: "Keempatnya saling melengkapi. Mesin canggih tidak banyak berguna tanpa orang terampil, jalan untuk mengirim hasilnya, dan aturan yang melindungi usaha." },
          { t: "blank", q: "Seberapa banyak yang dihasilkan dari satu jam kerja disebut ___.", opts: ["produktivitas", "inflasi", "defisit"], why: "Produktivitas naik saat orang bekerja dengan cara atau alat yang lebih baik, bukan semata bekerja lebih lama." }
        ] },
      { id: "u47l2", title: "Mesin menggeser pekerjaan", icon: "factory",
        goal: "Memahami bagaimana teknologi menghapus sebagian pekerjaan dan menciptakan yang baru.",
        recap: ["Teknologi baru membuat barang lebih murah, tapi menggeser pekerja yang keahliannya digantikan.", "Kerugiannya cepat dan terkumpul pada kelompok tertentu; manfaatnya lambat dan tersebar.", "AI mulai menyentuh pekerjaan berpikir, dan menyebar jauh lebih cepat dari mesin uap."],
        steps: [
          { t: "card", title: "Luddite", art: "hammer", text: ["Awal 1800-an mesin tenun membuat penenun terampil di Inggris kehilangan pekerjaan dan upah. Sebagian dari mereka, dikenal sebagai Luddite, menghancurkan mesin di malam hari.", "Pabrik tetap tumbuh dan kain menjadi jauh lebih murah. Tapi penenun lama tidak ikut menikmatinya."], see: "Kaum Luddite merusak mesin tenun" },
          { t: "card", title: "Ford: berbagi hasil", art: "factory", text: ["Tahun 1913 Ford memasang ban berjalan, dan waktu merakit satu mobil turun drastis. Pekerjaannya membosankan dan banyak buruh keluar.", "Awal 1914 Ford menggandakan upah menjadi lima dolar sehari. Buruh bertahan, produktivitas naik, dan mereka sanggup membeli mobil buatan mereka sendiri."], see: "Ford menggaji lima dolar sehari" },
          { t: "tf", q: "Dalam sejarah, teknologi baru lebih sering menggeser pekerjaan daripada menghapus pekerjaan sama sekali.", a: true, why: "Pekerjaan lama hilang, tapi pekerjaan baru muncul: di pabrik, kereta api, lalu kantor dan internet. Masalahnya, yang kehilangan pekerjaan belum tentu yang mendapat pekerjaan baru." },
          { t: "card", title: "Giliran AI", art: "cpu", text: ["Teknologi baru menyebar makin cepat."], vs: { a: ["factory", "Mesin uap", "Dipatenkan James Watt tahun 1769, lalu butuh puluhan tahun untuk menyebar."], b: ["cpu", "ChatGPT", "Sekitar 100 juta pengguna dalam dua bulan setelah dirilis akhir 2022."] }, post: ["Bedanya lagi, AI menyentuh pekerjaan berpikir: menulis, menganalisis, membuat kode. Babak akhirnya belum tertulis."], see: "ChatGPT dirilis" },
          { t: "order", q: "Dari mesin uap sampai AI. Urutkan dari yang paling lama", why: "Mesin uap Watt 1769, Luddite 1811, ban berjalan Ford 1913, ChatGPT 2022. Jarak antar-gelombang teknologi makin pendek.", items: ["James Watt mematenkan mesin uap baru", "Kaum Luddite merusak mesin tenun", "Ban berjalan pertama di pabrik Ford", "ChatGPT dirilis"] },
          { t: "pick", q: "Keahlian mana yang biasanya paling tahan lama saat teknologi baru datang?", opts: ["Memakai teknologi baru itu untuk pekerjaan yang lebih bernilai", "Mengerjakan persis hal yang sekarang dikerjakan mesin", "Menolak memakai teknologi baru"], why: "Dari mesin uap sampai AI, pekerja yang paling diuntungkan biasanya yang memakai alat baru, bukan yang bersaing langsung dengannya." }
        ] },
      { id: "u47l3", title: "Menyatukan tujuh ide", icon: "map",
        goal: "Menyatukan tujuh ide menjadi satu gambaran besar.",
        recap: ["Produktivitas menentukan arah jangka panjang; enam ide lain menjelaskan naik-turunnya di sepanjang jalan.", "Kejadian besar hampir selalu melibatkan beberapa ide sekaligus.", "Setiap berita ekonomi bisa dibaca dengan satu pertanyaan: siapa yang kena, dan apa yang terjadi sesudahnya?"],
        steps: [
          { t: "card", title: "Jalan dan guncangannya", art: "mountain", text: ["Bayangkan ekonomi sebagai jalan menanjak. Kemiringannya ditentukan produktivitas: makin produktif, makin cepat naik.", "Enam ide lainnya menjelaskan guncangan di sepanjang jalan:"], list: [["shopping-cart", "Harga melonjak", ""], ["coins", "Uang dicetak", ""], ["percent", "Bunga naik", ""], ["landmark", "Utang dan panik", ""], ["building-2", "Kebijakan negara", ""], ["ship", "Kejadian di luar negeri", ""]] },
          { t: "card", title: "Krisis 1998, dibaca dengan tujuh ide", art: "map", text: ["Satu krisis, banyak ide yang bekerja bersamaan:"], list: [["percent", "Bunga dan risiko", "Perusahaan berutang dolar karena bunganya lebih murah."], ["ship", "Dunia terhubung", "Rupiah dilepas saat modal kabur."], ["landmark", "Utang dan kepercayaan", "Utang membengkak dan nasabah panik menarik uang."], ["building-2", "Negara", "Pemerintah menutup bank dan mengucurkan BLBI."], ["coins", "Uang dan harga", "Harga barang melonjak."], ["factory", "Produktivitas", "Butuh bertahun-tahun sampai ekonomi pulih dan tumbuh lagi."]] },
          { t: "match", q: "Pasangkan kejadian dengan ide utamanya", pairs: [["Minyak goreng langka 2022", "Harga", "Tarik-menarik pembeli dan penjual."], ["Rp1.000 menjadi Rp1 tahun 1965", "Uang", "Bernilai karena dipercaya dan jumlahnya dijaga."], ["Rush BCA 1998", "Utang dan kepercayaan", "Utang memperbesar untung dan rugi; bank hidup dari kepercayaan."], ["Tarif Liberation Day 2025", "Dunia terhubung", "Keputusan di negara lain terasa sampai warung."]], why: "Setiap kejadian punya satu ide yang paling menonjol, walaupun ide lain ikut bekerja di belakangnya." },
          { t: "pick", q: "Berita: 'Harga BBM subsidi naik, pemerintah menyiapkan bantuan sosial.' Pertanyaan pertama yang paling berguna?", opts: ["Siapa yang kena kenaikan ini, dan apa yang terjadi sesudahnya?", "Berapa harga BBM tahun 1970?", "Siapa nama menterinya?"], why: "Pertanyaan ini membawamu ke inti: pengendara dan usaha angkutan terbebani, harga barang bisa ikut naik, anggaran negara lebih longgar, dan bantuan sosial menolong sebagian keluarga." },
          { t: "tf", q: "Kejadian ekonomi besar biasanya cukup dijelaskan dengan satu ide saja.", a: false, why: "Hampir selalu beberapa ide bekerja bersama. Itulah gunanya peta tujuh ide: kamu bisa melihat bagian mana yang sedang bergerak." },
          { t: "card", title: "Langkah berikutnya", art: "rocket", text: ["Kamu sudah memegang peta gambaran besarnya. Setiap bab punya unit lanjutan kalau ingin lebih dalam, dan History Rhymes menunjukkan ide yang sama berulang sepanjang sejarah."], tip: "Tidak perlu menghafal semuanya. Cukup bawa pertanyaannya ke setiap berita yang kamu baca." }
        ] }
    ] }
];

// alasan "kenapa ini penting buatmu", tampil di beranda dan jalur belajar
window.LEARN_IDEAS_WHY = {
  u40l1: "Tiga menit untuk melihat peta lengkapnya dulu. Setelah itu setiap pelajaran, berita, dan kejadian sejarah punya tempatnya sendiri.",
  u41l1: "Harga cabai, tiket konser, dan kos-kosan naik turun setiap saat. Kalau paham tarik-menariknya, kamu bisa menebak kenapa.",
  u41l2: "Pemerintah sering mematok harga barang pokok. Pelajaran ini menjelaskan kenapa niat baik itu kadang malah membuat barang hilang dari rak.",
  u41l3: "Saat harga cabai naik, ada yang rugi, tapi ada juga yang untung. Di sini kamu belajar melihat keduanya, sampai ke akibat sesudahnya.",
  u42l1: "Kamu memakai uang setiap hari. Tahu dari mana nilainya membuatmu paham kenapa uang bisa kehilangan nilai.",
  u42l2: "Gajimu terasa makin kecil dari tahun ke tahun. Pelajaran ini menjelaskan penyebab terbesarnya.",
  u42l3: "Inflasi tidak merugikan semua orang secara sama. Tahu posisimu membantumu memutuskan cara menyimpan uang.",
  u43l1: "Tabungan, cicilan, dan pinjol semuanya soal bunga. Waktu adalah teman terbaik penabung dan musuh terbesar penunggak utang.",
  u43l2: "Investasi bodong terus muncul dengan nama baru. Satu prinsip ini cukup untuk menghindari sebagian besar di antaranya.",
  u43l3: "Setiap kali BI atau The Fed mengubah bunga, cicilan, tabungan, dan harga saham ikut bergerak. Kamu akan tahu kenapa.",
  u44l1: "KPR, paylater, dan trading dengan pinjaman memakai prinsip yang sama. Ini yang membuat orang cepat kaya, dan cepat bangkrut.",
  u44l2: "Uangmu ada di bank. Pelajaran ini menjelaskan kenapa bank bisa goyah, dan apa yang melindungi tabunganmu.",
  u44l3: "Krisis berikutnya pasti datang. Kalau kenal iramanya, kamu tidak ikut panik di saat yang salah.",
  u45l1: "Kamu membayar pajak setiap kali belanja. Wajar kalau ingin tahu ke mana uangnya pergi.",
  u45l2: "Bantuan sosial, LPS, dan pengawas keuangan menyentuh hidupmu, walau jarang terasa.",
  u45l3: "Kebijakan yang terdengar baik bisa berakibat buruk, dan sebaliknya. Pelajaran ini melatih cara menilainya.",
  u46l1: "Kurs rupiah menentukan harga HP, BBM, sampai mi instan. Ini cara membacanya.",
  u46l2: "Berita dari Washington atau Bangkok bisa terasa sampai dompetmu. Pelajaran ini menunjukkan jalurnya.",
  u46l3: "Perang dagang dan tarif sering masuk berita. Kamu akan tahu siapa yang sebenarnya membayar.",
  u47l1: "Kenapa gaji di satu negara bisa berkali lipat negara lain? Jawabannya bukan uang, tapi produktivitas.",
  u47l2: "AI sedang mengubah pekerjaan kantor. Sejarah mesin uap dan pabrik Ford memberi petunjuk apa yang mungkin terjadi.",
  u47l3: "Penutup gambaran besar: tujuh ide disatukan, lalu dipakai membaca krisis 1998 dan berita hari ini."
};

// soal "lanjutkan kalimat" ala kartu kata: satu per pelajaran inti, kalimatnya dari ringkasan (Intinya) pelajaran itu.
// fix = jumlah kata awal yang sudah terisi; pemain cukup menyusun sisanya (3-4 kata) dari kartu, ditambah satu kata pengecoh (x).
// Pengecoh dipilih supaya tidak ada kalimat benar lain; alt = urutan lain yang sama benarnya. why = penjelasan sesudah menjawab.
window.LEARN_IDEAS_BUILD = {
  u40l1: { t: "build", q: "Apa pertanyaan sakti saat membaca berita?", a: "Siapa yang kena, dan apa yang terjadi sesudahnya?", fix: 4, x: ["kapan"], why: "Dua pertanyaan ini dipakai di seluruh Wizi: cari siapa yang kena langsung, lalu apa akibat berikutnya." },
  u41l1: { t: "build", q: "Barang seperti apa yang jadi mahal?", a: "Barang yang langka dibanding peminatnya jadi mahal.", fix: 3, x: ["murah"], why: "Kalau peminatnya lebih banyak dari barang yang ada, pembeli berebut dan harga naik. Contohnya cabai saat panen gagal." },
  u41l2: { t: "build", q: "Apa akibat harga yang dipatok terlalu rendah?", a: "Harga yang dipatok di bawah pasar membuat barang langka.", fix: 5, x: ["melimpah"], why: "Di harga yang terlalu murah, penjual enggan menjual tapi pembeli bertambah. Barang jadi langka, antrean panjang, dan muncul pasar gelap." },
  u41l3: { t: "build", q: "Apa fungsi harga yang naik?", a: "Harga naik memberi tahu bahwa barang sedang langka.", fix: 5, x: ["melimpah"], why: "Harga yang naik adalah sinyal bahwa barangnya sedang langka. Sinyal ini mendorong penjual menambah pasokan dan pembeli berhemat." },
  u42l1: { t: "build", q: "Kenapa rupiah bernilai?", a: "Rupiah bernilai karena semua orang mau menerimanya.", fix: 3, x: ["emas"], why: "Rupiah tidak dijamin emas. Rupiah berharga karena semua orang mau menerimanya sebagai bayaran, dan pajak pun dibayar dengan rupiah." },
  u42l2: { t: "build", q: "Apa artinya inflasi untuk uangmu?", a: "Inflasi membuat uang yang sama membeli lebih sedikit.", fix: 4, x: ["banyak"], why: "Saat harga naik secara umum, uang yang sama membeli lebih sedikit barang dibanding dulu. Itulah inflasi." },
  u42l3: { t: "build", q: "Siapa yang dirugikan inflasi?", a: "Inflasi merugikan orang yang menyimpan uang tunai.", fix: 3, x: ["emas"], why: "Uang tunai tidak ikut naik saat harga naik, jadi daya belinya menyusut. Orang yang gajinya tetap juga kena." },
  u43l1: { t: "build", q: "Apa efek bunga berbunga?", a: "Bunga berbunga membuat uang tumbuh makin cepat.", fix: 4, x: ["lambat"], alt: ["Bunga berbunga membuat uang makin cepat tumbuh."], why: "Bunga yang didapat ikut berbunga di periode berikutnya, jadi makin lama pertumbuhannya makin cepat. Utang yang dibiarkan juga begitu." },
  u43l2: { t: "build", q: "Apa tanda bahaya dalam investasi?", a: "Janji untung besar yang pasti adalah tanda bahaya.", fix: 4, x: ["aman"], why: "Untung besar selalu datang bersama risiko besar. Kalau ada yang menjanjikan untung besar tanpa risiko, itu ciri penipuan." },
  u43l3: { t: "build", q: "Kenapa bank sentral menaikkan bunga?", a: "Bank sentral menaikkan bunga untuk mengerem inflasi.", fix: 4, x: ["mempercepat"], why: "Bunga yang lebih tinggi membuat orang lebih suka menabung dan mengurangi pinjaman. Belanja melambat, dan kenaikan harga ikut tertahan." },
  u44l1: { t: "build", q: "Kapan posisimu makin rapuh?", a: "Makin besar utang dibanding modal, makin rapuh posisimu.", fix: 4, x: ["kuat"], why: "Dengan utang, penurunan harga kecil saja bisa menghapus modalmu. Makin besar utangnya, makin kecil guncangan yang dibutuhkan." },
  u44l2: { t: "build", q: "Berapa banyak uang nasabah yang disimpan bank?", a: "Bank hanya menyimpan sebagian kecil uang nasabah.", fix: 4, x: ["besar"], why: "Sebagian besar uang nasabah dipinjamkan lagi. Karena itu, kalau semua nasabah menarik uang bersamaan, bank mana pun kehabisan uang tunai." },
  u44l3: { t: "build", q: "Biasanya krisis besar dimulai dari mana?", a: "Krisis besar biasanya dimulai dari utang yang menumpuk.", fix: 4, x: ["tabungan"], why: "Saat semua terlihat baik, orang dan perusahaan berani berutang banyak. Begitu ada guncangan, utang yang menumpuk itulah yang membuat krisis meledak." },
  u45l1: { t: "build", q: "Apa sumber terbesar uang negara?", a: "Sumber terbesar uang negara adalah pajak.", fix: 3, x: ["subsidi"], why: "Di APBN, pajak adalah penerimaan terbesar. Sisanya dari sumber daya alam, laba BUMN, dan utang." },
  u45l2: { t: "build", q: "Bantuan seperti apa yang tidak merusak harga?", a: "Bantuan langsung bisa menolong tanpa merusak harga.", fix: 3, x: ["patokan"], why: "Bantuan langsung ke keluarga yang membutuhkan menolong mereka tanpa mematok harga, jadi barang tidak menjadi langka." },
  u45l3: { t: "build", q: "Kapan negara bisa keliru?", a: "Negara bisa keliru saat mencetak uang untuk menutup defisit.", fix: 5, x: ["surplus"], why: "Mencetak uang untuk membayar belanja negara membuat uang bertambah jauh lebih cepat dari barang. Akibatnya inflasi, seperti di Indonesia tahun 1960-an." },
  u46l1: { t: "build", q: "Apa akibat rupiah melemah?", a: "Rupiah melemah membuat barang impor mahal.", fix: 3, x: ["murah"], why: "Saat rupiah melemah, dibutuhkan lebih banyak rupiah untuk membeli satu dolar. Barang yang dibeli dari luar negeri jadi lebih mahal." },
  u46l2: { t: "build", q: "Apa yang terjadi pada rupiah saat bunga Amerika naik?", a: "Saat bunga Amerika naik, rupiah cenderung tertekan.", fix: 4, x: ["menguat"], why: "Bunga yang lebih tinggi di Amerika menarik uang investor ke sana. Uang keluar dari Indonesia, dan rupiah cenderung melemah." },
  u46l3: { t: "build", q: "Apa manfaat perdagangan?", a: "Perdagangan membuat barang lebih murah secara keseluruhan.", fix: 3, x: ["mahal"], why: "Tiap negara membuat yang paling efisien baginya, lalu bertukar. Hasilnya barang lebih murah secara keseluruhan, meski ada industri yang kalah bersaing." },
  u47l1: { t: "build", q: "Dalam jangka panjang, gaji mengikuti apa?", a: "Dalam jangka panjang, gaji mengikuti produktivitas.", fix: 3, x: ["utang"], why: "Pekerja yang menghasilkan lebih banyak per jam bisa dibayar lebih tinggi. Karena itu negara yang produktivitasnya tinggi umumnya bergaji tinggi." },
  u47l2: { t: "build", q: "Apa efek teknologi baru pada harga barang?", a: "Teknologi baru membuat barang lebih murah.", fix: 3, x: ["mahal"], why: "Teknologi baru membuat barang bisa dibuat lebih cepat dan murah. Tapi pekerja yang keahliannya tergantikan ikut tergeser." },
  u47l3: { t: "build", q: "Apa yang menentukan arah jangka panjang?", a: "Produktivitas menentukan arah jangka panjang.", fix: 2, x: ["pendek"], why: "Naik-turunnya ekonomi dijelaskan enam ide lain, tapi arah jangka panjangnya ditentukan seberapa produktif kita bekerja." }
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
  {"q": "Uang Rp100.000 disimpan di laci 10 tahun. Nanti bisa beli barang sebanyak sekarang?", "o": ["Masih sama", "Lebih sedikit"], "ok": 1, "w": "Uangnya tetap Rp100.000, tapi harga barang biasanya naik tiap tahun. Itu namanya inflasi.", "en": {"q": "You keep Rp100,000 in a drawer for 10 years. Will it buy as much as today?", "o": ["Just as much", "Less"], "w": "It's still Rp100,000, but prices usually go up every year. That's called inflation."}},
  {"q": "Harga cabai tiba-tiba naik dua kali lipat. Siapa yang malah senang?", "o": ["Petani yang sedang panen", "Penjual bakso"], "ok": 0, "w": "Pembeli rugi, tapi petani yang punya cabai dibayar lebih mahal. Satu harga, dua sisi.", "en": {"q": "Chili prices suddenly double. Who is actually happy?", "o": ["A farmer with a harvest", "A meatball seller"], "w": "Buyers lose out, but farmers who have chilies get paid more. One price, two sides."}},
  {"q": "Semua nasabah menarik uang di hari yang sama. Banknya sanggup membayar semua?", "o": ["Sanggup", "Tidak"], "ok": 1, "w": "Sebagian besar uang nasabah sedang dipinjamkan ke orang lain. Bank berdiri di atas kepercayaan.", "en": {"q": "Every customer withdraws their money on the same day. Can the bank pay everyone?", "o": ["Yes", "No"], "w": "Most of the money is out on loan to other people. Banks run on trust."}},
  {"q": "Rupiah melemah terhadap dolar. Harga mi instan bisa ikut naik?", "o": ["Bisa", "Tidak, kan buatan Indonesia"], "ok": 0, "w": "Pabriknya di sini, tapi hampir semua gandumnya diimpor dan dibayar dengan dolar.", "en": {"q": "The rupiah weakens against the dollar. Can instant noodles in Indonesia get pricier too?", "o": ["Yes", "No, they're made there"], "w": "The factory is local, but almost all of the wheat is imported and paid for in dollars."}},
  {"q": "Negara bisa mencetak uang. Kalau dicetak dua kali lipat, semua orang jadi kaya?", "o": ["Iya", "Tidak, harga ikut naik"], "ok": 1, "w": "Barangnya tidak bertambah. Uang yang lebih banyak berebut barang yang sama, jadi harganya naik.", "en": {"q": "A country can print money. If it prints twice as much, does everyone get rich?", "o": ["Yes", "No, prices rise too"], "w": "There aren't more goods. More money chases the same things, so prices go up."}},
  {"q": "Ada yang menawarkan untung 10 persen sebulan, pasti, tanpa risiko. Ini tanda apa?", "o": ["Kesempatan langka", "Patut dicurigai"], "ok": 1, "w": "Untung tinggi selalu datang bersama risiko. Yang menjanjikan pasti untung biasanya menyembunyikan sesuatu.", "en": {"q": "Someone offers a guaranteed 10 percent profit a month, no risk. What is this a sign of?", "o": ["A rare chance", "Something fishy"], "w": "High returns always come with risk. Anyone promising a sure profit is usually hiding something."}},
  {"q": "Harga beras dipatok jauh di bawah harga pasar. Berasnya jadi…", "o": ["Makin susah dicari", "Makin gampang dicari"], "ok": 0, "w": "Pembeli bertambah, tapi penjual enggan menjual rugi. Barangnya malah menghilang.", "en": {"q": "The price of rice is fixed far below the market price. Rice becomes…", "o": ["Harder to find", "Easier to find"], "w": "More people want to buy, but sellers don't want to sell at a loss. The rice disappears."}},
  {"q": "Uangmu tumbuh 6 persen setahun. Kira-kira berapa lama jadi dua kali lipat?", "o": ["12 tahun", "17 tahun"], "ok": 0, "w": "Jalan pintasnya Aturan 72: 72 dibagi 6 sama dengan 12. Bunga ikut menghasilkan bunga.", "en": {"q": "Your money grows 6 percent a year. Roughly how long until it doubles?", "o": ["12 years", "17 years"], "w": "The shortcut is the Rule of 72: 72 divided by 6 is 12. Interest earns interest too."}},
  {"q": "Kuliah empat tahun dan uang kuliahnya gratis. Berarti tidak ada biayanya?", "o": ["Benar, nol", "Tetap ada"], "ok": 1, "w": "Ada gaji empat tahun yang tidak kamu dapat. Ekonom menyebutnya biaya peluang.", "en": {"q": "Four years of college with free tuition. So it costs nothing?", "o": ["Right, zero", "There's still a cost"], "w": "You give up four years of pay. Economists call it opportunity cost."}},
  {"q": "Suku bunga bank naik. Harga saham biasanya cenderung…", "o": ["Naik", "Turun"], "ok": 1, "w": "Menabung jadi lebih menarik, dan perusahaan membayar bunga utang lebih mahal.", "en": {"q": "Bank interest rates go up. Stock prices usually tend to…", "o": ["Rise", "Fall"], "w": "Saving becomes more attractive, and companies pay more interest on their debt."}},
  {"q": "Kamu beli aset Rp100 juta, Rp80 juta di antaranya utang. Harganya turun 20 persen. Sisa modalmu?", "o": ["Rp16 juta", "Nol"], "ok": 1, "w": "Asetnya tinggal Rp80 juta, persis sebesar utangmu. Utang membesarkan untung, juga rugi.", "en": {"q": "You buy a Rp100 million asset, Rp80 million of it with debt. The price drops 20 percent. What's left of your own money?", "o": ["Rp16 million", "Nothing"], "w": "The asset is now worth Rp80 million, exactly what you owe. Debt magnifies gains, and losses too."}},
  {"q": "Dari mana pendapatan terbesar negara Indonesia?", "o": ["Pajak", "Jual minyak dan gas"], "ok": 0, "w": "Pajak menyumbang bagian terbesar. Kamu ikut membayarnya setiap kali belanja barang yang kena PPN.", "en": {"q": "Where does most of the Indonesian government's income come from?", "o": ["Taxes", "Selling oil and gas"], "w": "Taxes bring in the biggest share. People there pay some every time they buy something with VAT."}},
  {"q": "Uang kertas Rp100.000 dijamin dengan emas di bank?", "o": ["Iya", "Tidak"], "ok": 1, "w": "Uang berharga karena orang percaya uang itu diterima di mana-mana, dan pajak dibayar dengannya.", "en": {"q": "Is a Rp100,000 banknote backed by gold in a bank?", "o": ["Yes", "No"], "w": "Money has value because people trust it will be accepted everywhere, and taxes are paid with it."}},
  {"q": "Naik gaji dan masuk tarif pajak 15 persen. Seluruh gajimu kena 15 persen?", "o": ["Tidak", "Iya"], "ok": 0, "w": "Hanya bagian di atas batasnya yang kena tarif baru. Naik gaji tidak membuat gaji bersihmu turun.", "en": {"q": "You get a raise and move into the 15 percent tax bracket. Is all your pay taxed at 15 percent?", "o": ["No", "Yes"], "w": "Only the part above the threshold gets the new rate. A raise doesn't shrink your take-home pay."}},
  {"q": "Negara A memasang tarif impor tinggi. Siapa yang biasanya paling banyak menanggung biayanya?", "o": ["Penjual di luar negeri", "Importir dan pembeli di negara A"], "ok": 1, "w": "Tarif dibayar importir saat barang masuk, lalu sebagian besar diteruskan ke harga jual.", "en": {"q": "Country A sets a high import tariff. Who usually bears most of the cost?", "o": ["Sellers abroad", "Importers and buyers in country A"], "w": "Importers pay the tariff when goods arrive, and most of it is passed on in the price."}},
  {"q": "Mesin uap, listrik, internet. Teknologi baru lebih sering…", "o": ["Menghapus semua pekerjaan", "Menggeser pekerjaan"], "ok": 1, "w": "Pekerjaan lama hilang, yang baru muncul. Masalahnya, orangnya belum tentu sama.", "en": {"q": "Steam engines, electricity, the internet. New technology more often…", "o": ["Wipes out all jobs", "Shifts jobs"], "w": "Old jobs go, new ones appear. The catch: it isn't always the same people who get them."}},
  {"q": "Cicilan Rp300 ribu sebulan pasti lebih murah daripada Rp500 ribu?", "o": ["Belum tentu", "Pasti"], "ok": 0, "w": "Cicilan kecil bisa berarti lebih lama membayar, dan total bunganya malah lebih besar. Lihat totalnya.", "en": {"q": "Is a Rp300,000 monthly installment always cheaper than Rp500,000?", "o": ["Not always", "Always"], "w": "A smaller installment can mean paying for longer, with more interest in total. Check the total."}},
  {"q": "Tabungan di bank dijamin LPS sampai berapa, per nasabah per bank?", "o": ["Rp200 juta", "Rp2 miliar"], "ok": 1, "w": "Sampai Rp2 miliar, selama syaratnya dipenuhi. Jaminan ini membuat orang tidak perlu panik.", "en": {"q": "Up to how much does Indonesia's deposit insurer (LPS) cover, per customer per bank?", "o": ["Rp200 million", "Rp2 billion"], "w": "Up to Rp2 billion, as long as the conditions are met. The guarantee means people don't need to panic."}},
  {"q": "Kata 'ekonomi' dari bahasa Yunani. Arti awalnya apa?", "o": ["Mengurus rumah tangga", "Mencari untung"], "ok": 0, "w": "Oikos artinya rumah tangga, nomos artinya aturan. Intinya sama: mengatur yang terbatas.", "en": {"q": "The word 'economy' comes from Greek. What did it first mean?", "o": ["Running a household", "Making a profit"], "w": "Oikos means household, nomos means rule. The core is the same: managing what's limited."}},
  {"q": "Dalam jangka panjang, negara jadi makmur terutama karena…", "o": ["Punya banyak emas", "Pekerjanya makin produktif"], "ok": 1, "w": "Makmur datang dari kemampuan membuat lebih banyak barang dan jasa, bukan dari menumpuk uang.", "en": {"q": "In the long run, countries become prosperous mainly because…", "o": ["They own a lot of gold", "Their workers get more productive"], "w": "Prosperity comes from making more goods and services, not from piling up money."}},
  {"q": "Rupiah melemah terhadap dolar. Siapa yang diuntungkan?", "o": ["Yang mengekspor barang", "Yang mengimpor barang"], "ok": 0, "w": "Eksportir dibayar dolar, dan dolar itu kini bernilai lebih banyak rupiah. Importir sebaliknya.", "en": {"q": "The rupiah weakens against the dollar. Who benefits?", "o": ["Exporters", "Importers"], "w": "Exporters are paid in dollars, which are now worth more rupiah. For importers it's the opposite."}}
];
