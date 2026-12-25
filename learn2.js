// Unit tambahan untuk "Belajar". Formatnya sama dengan learn.js; tiap pelajaran boleh membawa
// goal dan recap sendiri, yang dipindahkan ke LEARN.meta saat digabung (lihat bagian paling bawah).
// Angka resmi (pajak, PDB) ditulis sesuai sumber; aturan bisa berubah, jadi pelajarannya juga mengajak cek sumber resmi.
window.LEARN2 = [];

// ---------------------------------------------------------------- Supply & Demand
window.LEARN2.push({
  id: "u15", title: "Supply & Demand", icon: "shopping-cart",
  desc: "Dari mana harga datang: tarik-menarik pembeli dan penjual, harga yang dipatok, dan monopoli.",
  lessons: [
    { id: "u15l1", title: "Tarik-menarik harga", icon: "scale",
      goal: "Tahu apa itu demand dan supply, dan kenapa harga bergerak.",
      recap: ["Demand: makin murah, makin banyak yang mau membeli.", "Supply: makin mahal, makin banyak yang mau menjual.", "Harga berhenti di titik temu keduanya. Titik itu bergeser kalau salah satunya berubah."],
      steps: [
        { t: "card", title: "Demand: yang mau membeli", lead: "Demand artinya berapa banyak barang yang mau dibeli orang. Bahasa Indonesianya permintaan.", art: "users", text: ["Harganya berubah, keinginannya ikut berubah:"], list: [["trending-down", "Harga turun", "Lebih banyak yang mau membeli."], ["trending-up", "Harga naik", "Orang membeli lebih sedikit, atau mencari gantinya."]], ex: "Bakso naik dari Rp15 ribu jadi Rp25 ribu. Sebagian orang pindah ke mi ayam.", anim: "tarik" },
        { t: "card", title: "Supply: yang mau menjual", lead: "Supply artinya berapa banyak barang yang mau dijual orang. Bahasa Indonesianya penawaran.", art: "factory", text: ["Arahnya kebalikan dari demand:"], list: [["trending-up", "Harga naik", "Untungnya lebih besar, jadi lebih banyak yang mau membuatnya."], ["trending-down", "Harga turun", "Untungnya kecil, jadi yang dibuat lebih sedikit."]], anim: "panggil" },
        { t: "pick", q: "Harga cabai melonjak. Apa yang biasanya dilakukan petani?", opts: ["Menanam lebih banyak cabai", "Berhenti menanam cabai", "Menjual cabai lebih murah"], why: "Harga tinggi memberi tahu petani: cabai sedang dicari. Makin banyak yang menanam, harganya pelan-pelan turun lagi." },
        { t: "card", title: "Titik temu", lead: "Harga berhenti bergerak saat yang mau dibeli pas dengan yang mau dijual.", text: ["Titik temu ini namanya equilibrium, artinya seimbang. Kalau salah satunya berubah, harganya ikut bergeser:"], list: [["wheat", "Gagal panen", "Barangnya berkurang, harga naik."], ["calendar", "Menjelang Lebaran", "Yang mau membeli bertambah, harga juga naik."]], tip: "Tidak ada bos yang mengatur. Harganya bergerak sendiri.", see: "Adam Smith menerbitkan The Wealth of Nations", anim: "temu" },
        { t: "tf", q: "Menjelang Lebaran harga daging naik karena demand melonjak, walaupun supply tidak berubah.", a: true, why: "Kalau lebih banyak orang ingin membeli sementara barangnya sama, harga naik sampai sebagian pembeli mundur." },
        { t: "match", q: "Pasangkan kejadian dengan akibatnya", pairs: [["Gagal panen karena kurang hujan", "Supply turun, harga naik"], ["Panen sangat banyak", "Supply naik, harga turun"], ["Menjelang Lebaran", "Demand naik, harga naik"], ["Minuman yang dulu ramai sudah tidak dicari", "Demand turun, harga turun"]], why: "Supply itu jumlah barangnya. Demand itu jumlah yang mau membeli." },
        { t: "blank", q: "Harga tempat pembeli dan penjual bertemu disebut ___.", opts: ["equilibrium", "inflasi", "monopoli"], why: "Di harga itu, jumlah yang mau dibeli pas dengan jumlah yang dijual." }
      ] },
    { id: "u15l2", title: "Harga dipatok, barang hilang", icon: "tag",
      goal: "Tahu kenapa harga yang dikunci terlalu rendah bisa membuat barang susah dicari.",
      recap: ["Price ceiling adalah batas harga paling tinggi.", "Kalau batasnya terlalu rendah, penjual malas menjual dan raknya kosong.", "Jual belinya bisa pindah ke pasar gelap."],
      steps: [
        { t: "card", title: "Harga yang dikasih atap", lead: "Ceiling artinya langit-langit. Harganya tidak boleh naik melewati batas itu, supaya semua orang sanggup membeli.", art: "lock", flow: { h: "Kalau atapnya terlalu rendah", s: [["lock", "Harganya dikunci di bawah harga biasanya.", "key"], ["frown", "Penjual rugi, jadi malas menjual.", "bad"], ["users", "Pembelinya malah makin banyak, karena murah.", "bad"], ["package", "Raknya kosong.", "bad"]] }, anim: "patok", text: [] },
        { t: "card", title: "Kaisar yang mengunci harga", lead: "Tahun 301, Kaisar Diocletianus di Romawi menentukan harga tertinggi untuk lebih dari seribu barang dan upah.", text: ["Yang melanggar dihukum berat. Hasilnya bukan seperti yang ia mau:"], flow: { s: [["eye-off", "Pedagang menyembunyikan barangnya.", "bad"], ["moon", "Orang jual beli diam-diam. Namanya pasar gelap.", "bad"], ["x", "Lama-lama aturannya tidak dipatuhi lagi.", "bad"]] }, see: "Dekret harga Diocletianus", anim: "koinmenipis" },
        { t: "pick", q: "Kalau harga beras dipatok jauh di bawah harga pasar, apa yang paling mungkin terjadi?", opts: ["Beras langka dan muncul pasar gelap", "Petani menanam lebih banyak beras", "Harga beras di pasar gelap ikut turun"], why: "Penjual tidak mau rugi, jadi barangnya ditahan atau dijual diam-diam dengan harga lebih tinggi." },
        { t: "card", title: "Minyak goreng 2022", anim: "mengalir", text: ["Di Indonesia pernah terjadi juga."], flow: { s: [["trending-up", "Awal 2022, harga sawit dunia melonjak. Minyak goreng dibuat dari sawit.", "key"], ["lock", "Pemerintah memasang harga tertinggi supaya tetap murah."], ["package", "Minyak goreng malah sempat susah dicari di toko.", "bad"], ["ship", "Pemerintah lalu sempat melarang penjualan ke luar negeri, supaya di sini cukup."]] }, see: "Larangan ekspor minyak goreng dan CPO" },
        { t: "tf", q: "Batas harga dari Kaisar Diocletianus berhasil membuat semua barang murah.", a: false, why: "Pedagang menyembunyikan barangnya. Akhirnya aturan itu ditinggalkan." },
        { t: "blank", q: "Batas harga tertinggi dari pemerintah disebut price ___.", opts: ["ceiling", "door", "window"], why: "Ceiling artinya langit-langit: harga tidak boleh naik melewatinya." }
      ] },
    { id: "u15l3", title: "Satu penjual atau banyak?", icon: "crown",
      goal: "Mengerti kenapa jumlah penjual memengaruhi harga.",
      recap: ["Monopoli artinya penjualnya cuma satu.", "Banyak penjual membuat harga lebih murah untuk pembeli.", "Kartel: beberapa penjual diam-diam sepakat memasang harga mahal."],
      steps: [
        { t: "card", title: "Berapa banyak penjualnya?", lead: "Kalau penjualnya banyak, tidak ada yang bisa seenaknya menaikkan harga.", art: "store", text: ["Kalau penjualnya sedikit, ceritanya lain:"], list: [["crown", "Monopoli", "Penjualnya cuma satu."], ["handshake", "Kartel", "Beberapa penjual sepakat supaya harganya tetap mahal."]], anim: "monopoli" },
        { t: "card", title: "Satu-satunya penjual pala", art: "crown", text: ["Masih ingat pala dari Banda? VOC ingin jadi satu-satunya penjual pala di dunia."], flow: { s: [["swords", "1621: VOC merebut Kepulauan Banda dengan kejam.", "bad"], ["lock", "Tidak ada lagi yang boleh menjual pala ke pedagang lain."], ["package", "VOC menentukan berapa banyak pala yang dijual.", "key"], ["trending-up", "Harga pala di Eropa tetap mahal."]] }, see: "Pembantaian Banda dan monopoli pala", anim: "pala" },
        { t: "match", q: "Pasangkan dengan contohnya", pairs: [["Banyak penjual", "Warung makan di satu jalan"], ["Monopoli", "VOC dan pala Banda"], ["Kartel", "Semua penjual es sepakat menaikkan harga"]], why: "Makin sedikit penjualnya, makin bebas mereka memasang harga." },
        { t: "card", title: "Saingan itu bagus untuk pembeli", art: "sliders-horizontal", text: ["Bayangkan kantin sekolahmu:"], vs: { a: ["lock", "Kantinnya cuma satu", "Harganya terserah penjual. Kamu tidak punya pilihan."], b: ["users", "Ada sepuluh penjual", "Mereka berlomba supaya kamu membeli: lebih murah atau lebih enak."] }, tip: "Di Indonesia ada KPPU, pengawas yang menjaga supaya penjual bersaing dengan jujur.", anim: "monopoli" },
        { t: "pick", q: "Kapan harga bakso di jalanmu paling murah?", opts: ["Saat ada banyak penjual bakso", "Saat penjualnya cuma satu", "Saat semua penjual sepakat harga mahal"], why: "Penjual yang bersaing berlomba memberi harga dan rasa yang lebih baik." },
        { t: "tf", q: "Kalau penjualnya cuma satu, harganya biasanya lebih murah.", a: false, why: "Tidak ada saingan, jadi ia tidak perlu menurunkan harga." }
      ] }
  ]
});

// ---------------------------------------------------------------- Economic Systems
window.LEARN2.push({
  id: "u16", title: "Economic Systems", icon: "globe",
  desc: "Kapitalisme, sosialisme, komunisme, dan jalan tengah: siapa yang memutuskan apa yang dibuat dan untuk siapa.",
  lessons: [
    { id: "u16l1", title: "Tiga pertanyaan dasar", icon: "circle-help",
      goal: "Menjelaskan tiga pertanyaan dasar ekonomi dan empat cara besar menjawabnya.",
      recap: ["Setiap masyarakat harus menjawab: apa yang dibuat, bagaimana caranya, dan untuk siapa.", "Ekonomi tradisional menjawab dengan adat, ekonomi komando dengan perencana negara, ekonomi pasar dengan harga.", "Hampir semua negara hari ini adalah ekonomi campuran."],
      steps: [
        { t: "card", title: "Apa, bagaimana, untuk siapa", text: ["Karena sumber daya langka, setiap masyarakat harus memutuskan tiga hal:"], list: [["package", "Apa", "Barang apa yang dibuat."], ["wrench", "Bagaimana", "Cara membuatnya."], ["users", "Untuk siapa", "Siapa yang menikmati hasilnya."]], num: true, tip: "Sistem ekonomi adalah cara sebuah masyarakat menjawab tiga pertanyaan itu." },
        { t: "card", title: "Empat jawaban besar", art: "split", text: ["Siapa yang memutuskan? Ada empat jawaban besar:"], list: [["history", "Ekonomi tradisional", "Adat yang menentukan. Anak petani jadi petani."], ["building-2", "Ekonomi komando", "Negara yang menentukan lewat rencana pusat."], ["store", "Ekonomi pasar", "Jutaan pembeli dan penjual yang menentukan lewat harga."], ["combine", "Ekonomi campuran", "Pasar ditambah peran negara."]] },
        { t: "match", q: "Siapa yang memutuskan? Pasangkan", pairs: [["Ekonomi tradisional", "Kebiasaan turun-temurun"], ["Ekonomi komando", "Rencana dari negara"], ["Ekonomi pasar", "Pembeli dan penjual"], ["Ekonomi campuran", "Pasar, ditambah aturan negara"]], why: "Semua sistem menjawab pertanyaan yang sama: apa, bagaimana, dan untuk siapa." },
        { t: "card", title: "Masalah informasi", art: "brain", text: ["Siapa yang bisa tahu kebutuhan semua orang?"], vs: { a: ["building-2", "Ekonomi komando", "Perencana harus tahu berapa sepatu ukuran 42 yang dibutuhkan di setiap kota. Hampir mustahil."], b: ["tag", "Ekonomi pasar", "Harga yang naik memberi tahu produsen bahwa barang itu kurang, tanpa ada yang perlu menghitung semuanya."] }, post: ["Uni Soviet menyusun rencana lima tahun, tapi antrean dan barang langka jadi ciri khasnya."], see: "Rencana Lima Tahun pertama Uni Soviet" },
        { t: "pick", q: "Apa kelemahan terbesar ekonomi komando?", opts: ["Sulit tahu apa yang dibutuhkan semua orang", "Tidak ada pemerintahnya", "Harganya berubah terlalu cepat"], why: "Tanpa harga yang naik turun, tidak ada tanda barang mana yang kurang." },
        { t: "tf", q: "Di Indonesia semuanya diserahkan ke pasar, tanpa peran negara.", a: false, why: "Indonesia ekonomi campuran: banyak usaha milik swasta, tapi negara punya BUMN dan memberi subsidi." }
      ] },
    { id: "u16l2", title: "Kapitalis, sosialis, komunis", icon: "split",
      goal: "Membedakan kapitalisme, sosialisme, dan komunisme dari siapa pemilik alat produksi.",
      recap: ["Kapitalisme: alat produksi milik pribadi, harga dari pasar.", "Sosialisme: alat produksi penting milik bersama atau negara, bisa lewat pemilu.", "Komunisme dalam praktik: partai tunggal dan negara memiliki hampir semuanya; model Nordik bukan komunis, melainkan kapitalis dengan negara kesejahteraan besar."],
      steps: [
        { t: "card", title: "Kuncinya: siapa pemilik pabrik", art: "factory", text: ["Perbedaan utama ketiganya ada pada pemilik alat produksi: pabrik, tanah, tambang, dan bank."], list: [["briefcase", "Kapitalisme", "Milik pribadi, dan untungnya untuk pemilik."], ["users", "Sosialisme", "Yang penting dimiliki bersama atau negara supaya hasilnya dibagi lebih rata."], ["flag", "Komunisme", "Dalam teori, masyarakat tanpa kelas dan tanpa milik pribadi."]], see: "Adam Smith menerbitkan The Wealth of Nations" },
        { t: "card", title: "Dari Manifesto ke Uni Soviet", art: "scroll-text", text: ["Dari sebuah buku tipis ke sebuah negara raksasa."], flow: { s: [["scroll-text", "1848: Marx dan Engels menerbitkan Manifesto Komunis. Sejarah adalah perjuangan kelas, dan buruh akan merebut alat produksi."], ["flag", "1917: kaum Bolshevik merebut kekuasaan di Rusia.", "key"], ["building-2", "Dalam praktik, negara komunis berarti satu partai berkuasa dan negara memiliki hampir semua usaha."]] }, see: "Manifesto Komunis terbit" },
        { t: "match", q: "Siapa pemilik pabriknya? Pasangkan", pairs: [["Kapitalisme", "Orang dan perusahaan swasta"], ["Sosialisme", "Yang penting milik bersama atau negara"], ["Komunisme dalam kenyataan", "Negara, dengan satu partai berkuasa"]], why: "Kuncinya bukan besar pajaknya, tapi siapa pemilik pabriknya." },
        { t: "card", title: "Sosialis lewat kotak suara", art: "vote", text: ["Tidak semua sosialis ingin revolusi."], list: [["vote", "Inggris 1945", "Partai Buruh menang pemilu lalu menasionalisasi batu bara dan kereta, dan membuat layanan kesehatan gratis NHS."], ["snowflake", "Swedia dan negara Nordik", "Sering disebut sosialis, padahal perusahaannya swasta dan pasarnya bebas. Yang besar adalah pajak dan jaminan sosialnya."]], see: "Model Rehn-Meidner di Swedia" },
        { t: "tf", q: "Swedia negara komunis karena pajaknya tinggi.", a: false, why: "Perusahaannya milik swasta dan pemilunya bebas. Pajaknya dipakai untuk sekolah, rumah sakit, dan bantuan." },
        { t: "pick", q: "Apa ciri negara komunis di abad ke-20?", opts: ["Satu partai berkuasa, hampir semua usaha milik negara", "Ada pajak penghasilan", "Ada sekolah gratis"], why: "Pajak dan sekolah gratis ada di banyak negara, juga yang kapitalis." },
        { t: "order", q: "Perjalanan komunisme Soviet. Urutkan dari yang paling lama", items: ["Manifesto Komunis terbit", "Revolusi Bolshevik di Rusia", "Rencana Lima Tahun pertama Uni Soviet", "Runtuhnya Uni Soviet"], why: "Manifesto 1848, revolusi 1917, Rencana Lima Tahun 1928, runtuh 1991. Dari gagasan di atas kertas sampai runtuhnya negara yang mencobanya, butuh hampir 150 tahun." }
      ] },
    { id: "u16l3", title: "Jalan tengah dan jalan Indonesia", icon: "flag",
      goal: "Menjelaskan kapitalisme negara Tiongkok dan dasar sistem ekonomi Indonesia di Pasal 33.",
      recap: ["Tiongkok dan Vietnam memakai pasar tapi tetap dipimpin partai komunis: kapitalisme negara.", "Pasal 33 UUD 1945: usaha bersama, sektor penting dikuasai negara, kekayaan alam untuk kemakmuran rakyat.", "Tafsiran Pasal 33 berubah tiap era, dari ekonomi terpimpin sampai Danantara."],
      steps: [
        { t: "card", title: "Komunis tapi pakai pasar", art: "combine", text: ["Partai komunis tetap berkuasa, tapi pasar dibuka."], flow: { s: [["flag", "1978: Deng Xiaoping membuka Tiongkok. Petani boleh menjual sisa panen, investasi asing masuk, pabrik swasta tumbuh.", "key"], ["flag", "1986: Vietnam menyusul lewat Đổi Mới."]] }, post: ["Negara tetap memegang bank serta perusahaan raksasa. Ekonom menyebutnya kapitalisme negara."], see: "Deng Xiaoping membuka ekonomi Tiongkok" },
        { t: "pick", q: "Apa artinya kapitalisme negara, seperti di Tiongkok?", opts: ["Orang boleh berusaha, tapi negara memegang bank dan perusahaan besar", "Semua usaha milik negara, tanpa pasar", "Negara tidak ikut campur sama sekali"], why: "Pasarnya dipakai supaya tumbuh, kendalinya tetap dipegang." },
        { t: "card", title: "Pasal 33", art: "scroll-text", text: ["Sehari setelah merdeka, UUD 1945 disahkan. Pasal 33 menyebut tiga hal:"], list: [["handshake", "Usaha bersama", "Perekonomian disusun sebagai usaha bersama atas asas kekeluargaan."], ["building-2", "Dikuasai negara", "Cabang produksi yang penting."], ["mountain", "Untuk rakyat", "Kekayaan alam untuk sebesar-besarnya kemakmuran rakyat."]], post: ["Hatta membayangkan koperasi sebagai tulang punggungnya."], see: "UUD 1945 disahkan dengan Pasal 33" },
        { t: "card", title: "Satu pasal, banyak tafsir", art: "flag", text: ["Pasal 33 tidak berubah, tapi tiap era membacanya berbeda."], flow: { s: [["building-2", "Sukarno, ekonomi terpimpin: perusahaan Belanda dinasionalisasi dan negara mengatur banyak hal, sampai inflasi meledak di atas 600 persen tahun 1966.", "bad"], ["factory", "Orde Baru: teknokrat dan rencana pembangunan lima tahun, dengan BUMN dan konglomerat."], ["store", "Reformasi: pasar dibuka lebih lebar."], ["landmark", "Kini Danantara mengelola BUMN-BUMN besar.", "key"]] }, see: "Dekret Presiden 5 Juli 1959" },
        { t: "tf", q: "Menurut Pasal 33, bumi, air, dan kekayaan alam dikuasai negara untuk kemakmuran rakyat.", a: true, why: "Karena itu negara ikut mengatur tambang dan minyak, lewat BUMN atau perjanjian bagi hasil." },
        { t: "order", q: "Negara memilih sistem ekonominya. Urutkan dari yang paling lama", items: ["UUD 1945 disahkan dengan Pasal 33", "Dekret Presiden 5 Juli 1959", "Deng Xiaoping membuka ekonomi Tiongkok", "Doi Moi: Vietnam membuka ekonomi"], why: "Pasal 33 tahun 1945, Dekret Presiden 1959, Deng Xiaoping 1978, Doi Moi 1986. Tiongkok dan Vietnam sama-sama membuka pasar tanpa melepas kendali partai." }
      ] }
  ]
});

// ---------------------------------------------------------------- Measuring the Economy
window.LEARN2.push({
  id: "u17", title: "Measuring the Economy", icon: "chart-column",
  desc: "PDB, pertumbuhan, resesi, dan pengangguran: angka-angka yang paling sering muncul di berita.",
  lessons: [
    { id: "u17l1", title: "PDB itu apa?", icon: "chart-column",
      goal: "Tahu apa yang dihitung PDB, dan apa itu PDB per kapita.",
      recap: ["PDB: nilai semua yang dibuat di sebuah negara dalam setahun.", "Cara menghitungnya: jumlahkan semua belanja.", "PDB per kapita: PDB dibagi jumlah penduduk."],
      steps: [
        { t: "card", title: "Satu angka untuk seluruh negara", lead: "PDB adalah nilai semua barang dan jasa yang dibuat di sebuah negara, biasanya dihitung setahun.", art: "chart-column", text: ["Barang: beras, baju, motor. Jasa: potong rambut, ojek, dokter."], post: ["Angka ini lahir di masa Great Depression, saat ekonomi Amerika sangat susah. Simon Kuznets menghitung seberapa parah jatuhnya, tahun 1934."], see: "Kuznets menghitung pendapatan nasional Amerika", anim: "pdb" },
        { t: "card", title: "Siapa yang belanja?", art: "shopping-cart", text: ["Salah satu cara menghitungnya: jumlahkan belanja semua orang."], list: [["users", "Keluarga", "Lebih dari separuh PDB Indonesia."], ["factory", "Perusahaan", "Membeli mesin, membangun pabrik."], ["building-2", "Pemerintah", "Membangun jalan, membayar guru."], ["ship", "Orang luar negeri", "Yang kita jual ke luar, dikurangi yang kita beli dari luar."]], tip: "Saham bekas atau rumah bekas tidak dihitung, karena tidak ada yang baru dibuat.", anim: "cigx" },
        { t: "pick", q: "Mana yang TIDAK dihitung langsung sebagai PDB?", opts: ["Membeli saham bekas di bursa", "Belanja rumah tangga di pasar", "Pemerintah membangun jalan tol"], why: "Membeli saham bekas hanya memindahkan kepemilikan, tidak menghasilkan barang atau jasa baru." },
        { t: "card", title: "Dibagi jumlah orangnya", art: "users", text: ["PDB Indonesia besar, karena orangnya banyak. Supaya adil, PDB dibagi jumlah penduduk. Namanya PDB per kapita, artinya per kepala."], post: ["Tahun 2024, PDB per kapita Indonesia sekitar 5.000 dolar setahun. Singapura dan Korea Selatan jauh lebih tinggi."], anim: "kapita" },
        { t: "blank", q: "PDB dibagi jumlah penduduk disebut PDB per ___.", opts: ["kapita", "tahun", "provinsi"], why: "Kapita dari bahasa Latin caput, kepala. Per kapita artinya per kepala." },
        { t: "tf", q: "Negara dengan PDB besar pasti penduduknya rata-rata lebih kaya.", a: false, why: "PDB besar bisa karena penduduknya banyak. Kemakmuran rata-rata dilihat dari PDB per kapita." }
      ] },
    { id: "u17l2", title: "Tumbuh, lesu, resesi", icon: "trending-down",
      goal: "Bisa membaca angka pertumbuhan, dan tahu kapan disebut resesi.",
      recap: ["Ekonomi tumbuh kalau barangnya bertambah, bukan cuma harganya.", "Resesi: ekonomi mengecil dua kuartal berturut-turut, atau enam bulan.", "Ekonomi berputar: ramai, melambat, sepi, lalu ramai lagi."],
      steps: [
        { t: "card", title: "Barangnya bertambah, atau cuma harganya?", art: "scale", text: ["Warung menjual 100 piring nasi. Tahun depan tetap 100 piring, tapi harganya naik 5 persen. Uangnya naik 5 persen, nasinya tidak bertambah."], vs: { a: ["tag", "PDB nominal", "Ikut naik kalau harga naik."], b: ["package", "PDB riil", "Kenaikan harga sudah dikeluarkan. Ini yang dipakai untuk mengukur pertumbuhan."] }, post: ["Bertahun-tahun, ekonomi Indonesia tumbuh sekitar 5 persen setahun."], anim: "riil" },
        { t: "card", title: "Ekonomi punya musim", art: "repeat", text: ["Tiap masanya punya nama:"], flow: { s: [["trending-up", "Ekspansi: usaha ramai, banyak lowongan kerja.", "good"], ["mountain", "Puncak: paling ramai, lalu mulai melambat."], ["trending-down", "Kontraksi: jualan sepi, orang kehilangan kerja (PHK).", "bad"], ["sprout", "Pemulihan: pelan-pelan tumbuh lagi.", "good"]] }, post: ["Kalau sepinya sangat dalam dan lama, namanya depresi, seperti tahun 1930-an."], see: "Crash Wall Street dan awal Great Depression", anim: "siklus" },
        { t: "card", title: "Resesi 2020", art: "trending-down", text: ["Ekonomi disebut resesi kalau mengecil dua kuartal berturut-turut. Satu kuartal itu tiga bulan."], flow: { s: [["lock", "Pandemi: toko, kantor, dan pabrik tutup.", "bad"], ["trending-down", "Ekonomi mengecil di kuartal kedua, lalu ketiga.", "bad"], ["calendar", "Indonesia resesi, pertama kali sejak krisis 1998.", "key"]] }, post: ["Sepanjang 2020, ekonomi Indonesia mengecil sekitar 2 persen."], see: "WHO menyatakan pandemi COVID-19", anim: "lockdown" },
        { t: "blank", q: "Satu kuartal itu tiga bulan. Ekonomi disebut resesi kalau mengecil ___ kuartal berturut-turut.", opts: ["dua", "satu", "delapan"], why: "Jadi enam bulan berturut-turut. Ini patokan yang paling sering dipakai di berita." },
        { t: "tf", q: "Harga naik 6 persen dan PDB nominal juga naik 6 persen. Berarti barangnya bertambah 6 persen.", a: false, why: "Yang naik cuma harganya. Jumlah barangnya kira-kira tetap." },
        { t: "match", q: "Pasangkan fase dengan cirinya", pairs: [["Ekspansi", "Penjualan naik, lowongan kerja bertambah"], ["Puncak", "Pertumbuhan paling tinggi, mulai melambat"], ["Kontraksi", "Penjualan lesu, PHK bertambah"], ["Pemulihan", "Ekonomi mulai tumbuh lagi"]], why: "Ekonomi naik-turun seperti gelombang. Setiap fase punya tandanya sendiri." }
      ] },
    { id: "u17l3", title: "Pengangguran dan yang tak terlihat", icon: "users",
      goal: "Tahu siapa yang dihitung menganggur, dan apa yang luput dari angka.",
      recap: ["Pengangguran terbuka: tidak bekerja, dan sedang mencari kerja.", "Pekerja informal bekerja tanpa kontrak dan tanpa jaminan.", "PDB tidak menghitung kerja di rumah dan alam yang rusak."],
      steps: [
        { t: "card", title: "Siapa yang dihitung menganggur?", lead: "Tidak semua orang yang tidak bekerja dihitung. Namanya pengangguran terbuka, dan ada syaratnya.", art: "users", text: ["Orang yang bekerja ditambah orang yang mencari kerja, disebut angkatan kerja."], vs: { a: ["search", "Dihitung", "Tidak bekerja, dan sedang mencari kerja."], b: ["graduation-cap", "Tidak dihitung", "Tidak sedang mencari kerja, misalnya mahasiswa atau ibu rumah tangga."] }, anim: "nganggur" },
        { t: "pick", q: "Siapa yang dihitung sebagai pengangguran terbuka?", opts: ["Lulusan SMA yang sedang melamar kerja", "Mahasiswa yang fokus kuliah", "Pensiunan yang tidak mencari kerja"], why: "Pengangguran terbuka hanya menghitung yang tidak bekerja dan sedang mencari kerja." },
        { t: "card", title: "Bekerja, tapi rapuh", lead: "Pengangguran di Indonesia kelihatan rendah. Sebabnya, banyak orang mengerjakan apa saja supaya bisa makan.", art: "users-round", text: ["Misalnya jadi ojek, jualan gorengan, atau buruh harian."], tip: "Mereka disebut pekerja informal: tanpa kontrak, tanpa gaji tetap. Jumlahnya lebih dari separuh pekerja Indonesia. Yang punya kontrak disebut pekerja formal.", anim: "informal" },
        { t: "card", title: "Yang luput dari PDB", art: "eye-off", text: ["Ada hal penting yang tidak dihitung:"], list: [["house", "Kerja di rumah", "Memasak dan mengasuh anak sendiri, karena tidak ada yang dibayar."], ["leaf", "Alam yang rusak", "Hutan ditebang malah menambah PDB, karena kayunya dijual."]], post: ["Kuznets sendiri sudah mengingatkan: angka ini tidak cukup untuk tahu apakah rakyatnya sejahtera."], see: "Kuznets menghitung pendapatan nasional Amerika", anim: "pdb" },
        { t: "tf", q: "Memasak untuk keluarga sendiri ikut dihitung dalam PDB.", a: false, why: "PDB hanya menghitung yang dibayar atau dijual. Pekerjaan di rumah tidak dibayar, walaupun sangat penting." },
        { t: "match", q: "Pasangkan orangnya dengan statusnya", pairs: [["Melamar kerja tiap minggu", "Pengangguran terbuka"], ["Pengemudi ojek daring tanpa kontrak", "Pekerja informal"], ["Pegawai dengan kontrak dan BPJS", "Pekerja formal"], ["Mahasiswa yang fokus kuliah", "Bukan angkatan kerja"]], why: "Pengangguran hanya menghitung yang sedang mencari kerja. Yang fokus kuliah tidak dihitung, dan yang bekerja tanpa kontrak masuk pekerja informal." }
      ] }
  ]
});

// ---------------------------------------------------------------- Trade & Globalization
window.LEARN2.push({
  id: "u18", title: "Trade & Globalization", icon: "earth",
  desc: "Kenapa negara berdagang, siapa yang membayar tarif, dan bagaimana rantai pasok global bekerja.",
  lessons: [
    { id: "u18l1", title: "Kenapa negara berdagang", icon: "ship",
      goal: "Tahu kenapa berdagang bisa membuat kedua negara untung.",
      recap: ["Ekspor: menjual ke luar negeri. Impor: membeli dari luar negeri.", "Tiap negara membuat yang paling cocok baginya, lalu bertukar.", "Negaranya untung, tapi ada orang yang dirugikan."],
      steps: [
        { t: "card", title: "Menjual dan membeli", art: "ship", text: ["Tidak ada negara yang bisa membuat semuanya sendiri dengan murah."], vs: { a: ["ship", "Ekspor: menjual ke luar", "Dari Indonesia: batu bara, minyak sawit, nikel, pakaian."], b: ["package", "Impor: membeli dari luar", "Ke Indonesia: mesin, minyak, gandum, HP."] }, ex: "Tepung untuk mi instan dibuat dari gandum. Hampir semua gandumnya dari luar negeri.", anim: "tukar" },
        { t: "card", title: "Kerjakan yang paling cocok", lead: "Bagaimana kalau satu negara lebih jago dalam segalanya? Ternyata tetap untung kalau berbagi tugas.", art: "scale", text: ["David Ricardo menunjukkannya tahun 1817. Namanya keunggulan komparatif."], ex: "Seorang dokter juga jago mengetik. Lebih baik ia tetap memeriksa pasien, dan orang lain yang mengetik.", see: "Ricardo menjelaskan keunggulan komparatif", anim: "ricardo" },
        { t: "pick", q: "Menurut Ricardo, sebuah negara sebaiknya...", opts: ["Membuat yang paling cocok baginya, lalu berdagang", "Membuat semua barang sendiri", "Hanya membeli dan tidak menjual"], why: "Kalau tiap negara mengerjakan yang paling cocok, barang untuk semua jadi lebih banyak." },
        { t: "tf", q: "Kalau satu negara lebih jago membuat semua barang, ia tidak akan untung dari berdagang.", a: false, why: "Seperti kakak yang memasak dan adik yang mencuci piring: berbagi tugas tetap menguntungkan keduanya." },
        { t: "card", title: "Ada yang senang, ada yang susah", art: "split", text: ["Kalau dijumlahkan, negaranya untung. Tapi tidak semua orang merasakannya."], list: [["shopping-cart", "Pembeli", "Dapat barang murah."], ["ship", "Yang menjual ke luar", "Pembelinya jadi lebih banyak."], ["factory", "Pabrik yang kalah murah", "Bisa tutup, dan pekerjanya kehilangan kerja."]], tip: "Karena itu urusan dagang sering jadi ribut.", anim: "tutup" },
        { t: "blank", q: "Menjual barang ke luar negeri disebut ___.", opts: ["ekspor", "impor", "menabung"], why: "Ekspor mendatangkan dolar. Impor memakainya." }
      ] },
    { id: "u18l2", title: "Neraca dagang dan tarif", icon: "scale",
      goal: "Tahu apa itu surplus, defisit, dan tarif.",
      recap: ["Surplus: lebih banyak menjual ke luar. Defisit: lebih banyak membeli dari luar.", "Tarif: pajak untuk barang dari luar. Biasanya pembeli yang akhirnya membayar.", "Perang dagang: dua negara saling membalas tarif."],
      steps: [
        { t: "card", title: "Lebih banyak jual atau beli?", art: "scale", text: ["Bandingkan barang yang dijual ke luar negeri dengan yang dibeli dari sana. Selisihnya namanya neraca dagang."], vs: { a: ["trending-up", "Surplus", "Lebih banyak menjual daripada membeli."], b: ["trending-down", "Defisit", "Lebih banyak membeli daripada menjual."] }, post: ["Beberapa tahun terakhir Indonesia surplus, terutama berkat batu bara, minyak sawit, dan nikel."], anim: "ekspim" },
        { t: "card", title: "Tarif dibayar siapa?", art: "receipt", text: ["Tarif adalah pajak untuk barang dari luar negeri. Biasanya untuk melindungi pabrik di dalam negeri."], flow: { s: [["ship", "Barang dari luar negeri datang."], ["receipt", "Yang membayar tarifnya importir, yaitu orang di negara itu yang membeli dari luar.", "key"], ["shopping-cart", "Importir menaikkan harga di toko. Akhirnya pembeli yang membayar.", "bad"]] }, anim: "dagang" },
        { t: "pick", q: "Amerika memasang tarif atas sepatu dari Indonesia. Siapa yang pertama kali menyetor tarif itu ke pemerintah Amerika?", opts: ["Importir di Amerika", "Pabrik sepatu di Indonesia", "Pemerintah Indonesia"], why: "Tarif dipungut di pelabuhan negara pengimpor. Pabrik Indonesia terkena dampak tidak langsung karena pesanannya bisa berkurang." },
        { t: "card", title: "Perang dagang", lead: "Kadang dua negara besar saling membalas tarif. Negara lain ikut kena.", art: "swords", text: [], flow: { s: [["ship", "2018: Amerika menaikkan tarif untuk barang dari Tiongkok. Tiongkok membalas.", "bad"], ["megaphone", "April 2025: Presiden Trump mengumumkan tarif untuk hampir semua negara. Indonesia awalnya kena 32 persen.", "bad"], ["handshake", "Sesudah berunding, tarif untuk Indonesia jadi 19 persen."], ["gavel", "Februari 2026: pengadilan tertinggi Amerika membatalkan tarif itu. Pemerintahnya lalu memakai aturan lain.", "key"]] }, see: "Tarif 'Liberation Day' Trump", anim: "perangdagang" },
        { t: "tf", q: "Tarif impor yang tinggi bisa membuat barang di toko lebih mahal bagi pembeli.", a: true, why: "Importir menaikkan harga untuk menutup tarifnya. Pabrik di dalam negeri pun bisa ikut naik, karena saingannya jadi mahal." },
        { t: "order", q: "Dari teori dagang sampai perang tarif. Urutkan dari yang paling lama", items: ["Ricardo menjelaskan keunggulan komparatif", "WTO berdiri", "Perang dagang Amerika–Tiongkok", "Tarif 'Liberation Day' Trump"], why: "Ricardo 1817, WTO 1995, perang dagang Amerika–Tiongkok 2018, tarif Liberation Day 2025." }
      ] },
    { id: "u18l3", title: "Rantai pasok global", icon: "container",
      goal: "Tahu apa itu rantai pasok, dan bagaimana Indonesia berusaha naik kelas.",
      recap: ["Rantai pasok: satu barang dibuat bersama oleh banyak negara.", "Sejak masuk WTO tahun 2001, Tiongkok jadi pabrik dunia.", "Hilirisasi: mengolah bahan mentah di sini dulu, baru dijual."],
      steps: [
        { t: "card", title: "Satu HP, banyak negara", art: "smartphone", text: ["Barang yang dibuat bersama oleh banyak negara begini punya nama: rantai pasok."], flow: { s: [["pencil-line", "Dirancang di Amerika."], ["cpu", "Chip, otaknya, dibuat di Taiwan."], ["smartphone", "Layarnya dibuat di Korea."], ["factory", "Dirakit di Tiongkok atau Vietnam."], ["store", "Dijual di Indonesia.", "key"]] }, tip: "Barangnya jadi murah. Tapi kalau satu negara terganggu, semuanya bisa macet.", anim: "rantai" },
        { t: "card", title: "Pabrik dunia", art: "factory", text: ["Aturan dagang antarnegara diurus sebuah lembaga bernama WTO, sejak 1995."], flow: { s: [["earth", "2001: Tiongkok bergabung dengan WTO.", "key"], ["factory", "Banyak pabrik dari seluruh dunia pindah ke sana."], ["trophy", "Sekitar sepuluh tahun kemudian, ekonomi Tiongkok jadi terbesar kedua di dunia, menyalip Jepang.", "good"]] }, see: "Tiongkok masuk WTO", anim: "pabrikdunia" },
        { t: "pick", q: "Apa kelemahan rantai pasok global?", opts: ["Gangguan di satu negara bisa menghambat produksi di banyak negara", "Barang jadi lebih mahal", "Negara tidak bisa berdagang"], why: "Saat pandemi, pabrik chip yang tutup sempat menghentikan produksi mobil di seluruh dunia." },
        { t: "card", title: "Diolah dulu, baru dijual", art: "pickaxe", text: ["Bahan mentah harganya murah. Kalau diolah dulu di dalam negeri, harganya naik. Ini namanya hilirisasi."], vs: { a: ["pickaxe", "Dulu", "Indonesia menjual batu nikel mentah dengan harga murah."], b: ["factory", "Sejak 2020", "Nikel mentah dilarang dijual ke luar. Harus diolah dulu di sini, di pabrik yang disebut smelter."] }, tip: "Nikel dipakai antara lain untuk baterai mobil listrik.", see: "Larangan ekspor bijih nikel", anim: "hilir" },
        { t: "tf", q: "Hilirisasi artinya mengolah bahan mentah di dalam negeri sebelum diekspor.", a: true, why: "Hilir artinya ke arah muara: mendekati produk jadi yang harganya lebih tinggi." },
        { t: "order", q: "Dari WTO ke hilirisasi nikel. Urutkan dari yang paling lama", items: ["WTO berdiri", "Tiongkok masuk WTO", "Smelter nikel Morowali diresmikan", "Larangan ekspor bijih nikel"], why: "WTO 1995, Tiongkok masuk WTO 2001, smelter Morowali 2015, larangan ekspor bijih nikel 2020." }
      ] }
  ]
});

// ---------------------------------------------------------------- Reading Financial Statements
window.LEARN2.push({
  id: "u19", title: "Reading Financial Statements", icon: "file-text",
  desc: "Laporan laba rugi, neraca, arus kas, dan rasio valuasi: cara menilai sebuah perusahaan sebelum membeli sahamnya.",
  lessons: [
    { id: "u19l1", title: "Laporan laba rugi", icon: "receipt",
      goal: "Membaca laporan laba rugi dari pendapatan sampai laba bersih.",
      recap: ["Revenue dikurangi biaya pokok penjualan menghasilkan laba kotor.", "Laba kotor dikurangi biaya operasional, bunga, dan pajak menghasilkan laba bersih.", "Margin menunjukkan berapa persen dari penjualan yang jadi laba."],
      steps: [
        { t: "card", title: "Dari penjualan ke laba", lead: "Laporan laba rugi: berapa yang dijual, berapa biayanya, berapa sisanya.", art: "receipt", text: ["Namanya income statement, dan isinya selalu tentang satu periode."], flow: { h: "Urutannya, dari atas ke bawah", s: [["store", "Revenue atau pendapatan: semua hasil penjualan.", "key"], ["package", "Dikurangi biaya pokok penjualan, hasilnya laba kotor."], ["users", "Dikurangi biaya operasional seperti gaji dan sewa, hasilnya laba usaha."], ["receipt", "Dikurangi bunga dan pajak, hasilnya laba bersih.", "good"]] } },
        { t: "card", title: "Contoh kedai kopi", art: "store", text: ["Satu tahun kedai kopi, dari pendapatan sampai laba bersih:"], calc: { h: "Kedai kopi setahun", rows: [["Penjualan", "Rp100 juta"], ["Biji kopi, susu, dan gelas", "−Rp40 juta", "down"], ["Laba kotor", "Rp60 juta", "sum"], ["Gaji barista dan sewa", "−Rp45 juta", "down"], ["Bunga pinjaman dan pajak", "−Rp5 juta", "down"], ["Laba bersih", "Rp10 juta", "sum good"]], note: "Margin bersih = laba bersih dibagi pendapatan: Rp10 juta / Rp100 juta = 10 persen." } },
        { t: "pick", q: "Kedai roti menjual Rp200 juta. Tepung dan bahan lainnya Rp120 juta. Berapa laba kotornya?", opts: ["Rp80 juta", "Rp320 juta", "Rp120 juta"], why: "Laba kotor = penjualan dikurangi biaya bahan: 200 dikurangi 120." },
        { t: "match", q: "Pasangkan baris laporan dengan artinya", pairs: [["Revenue", "Total penjualan"], ["Laba kotor", "Penjualan dikurangi biaya bahan"], ["Laba usaha", "Setelah gaji, sewa, dan biaya operasional"], ["Laba bersih", "Sisa akhir setelah bunga dan pajak"]], why: "Dari atas ke bawah, setiap baris memotong satu jenis biaya sampai tersisa laba bersih." },
        { t: "tf", q: "Kalau penjualan naik, laba bersih pasti ikut naik.", a: false, why: "Biayanya bisa naik lebih cepat, misalnya karena diskon besar. Jualan ramai, tapi tetap rugi." },
        { t: "blank", q: "Laba bersih dibagi penjualan disebut ___ bersih.", opts: ["margin", "dividen", "kupon"], why: "Dari tiap Rp100 penjualan, berapa yang benar-benar jadi untung?" }
      ] },
    { id: "u19l2", title: "Neraca dan arus kas", icon: "scale",
      goal: "Membaca neraca dan menjelaskan kenapa perusahaan untung bisa kehabisan kas.",
      recap: ["Neraca: aset = liabilitas + ekuitas.", "Laporan arus kas mencatat uang tunai yang benar-benar masuk dan keluar.", "Laba di atas kertas tidak sama dengan kas di tangan; banyak usaha bangkrut karena kehabisan kas."],
      steps: [
        { t: "card", title: "Neraca: foto satu hari", art: "scale", text: ["Balance sheet atau neraca seperti foto pada satu tanggal."], vs: { a: ["package", "Aset", "Apa yang dimiliki perusahaan."], b: ["hand-coins", "Liabilitas + ekuitas", "Dari mana uangnya: utang atau modal pemilik."] }, tip: "Rumusnya selalu seimbang: aset = liabilitas + ekuitas. Karena itu namanya neraca, seperti timbangan." },
        { t: "pick", q: "Perusahaan punya barang dan uang senilai Rp500 miliar. Utangnya Rp300 miliar. Berapa ekuitasnya?", opts: ["Rp200 miliar", "Rp800 miliar", "Rp300 miliar"], why: "Ekuitas = yang dimiliki dikurangi utang. Itulah bagian milik para pemiliknya." },
        { t: "card", title: "Untung tapi kehabisan uang", art: "wallet", text: ["Laba dihitung saat barang terjual, walau pembeli baru membayar tiga bulan lagi. Perusahaan bisa untung di atas kertas tapi tidak punya uang tunai untuk menggaji karyawan.", "Karena itu ada cash flow statement atau laporan arus kas: uang tunai yang benar-benar masuk dan keluar, dari tiga sumber:"], list: [["store", "Operasi"], ["factory", "Investasi"], ["landmark", "Pendanaan"]] },
        { t: "tf", q: "Perusahaan yang untung tidak mungkin kehabisan uang tunai.", a: false, why: "Kalau pembelinya belum membayar, uangnya belum ada. Untungnya baru di catatan." },
        { t: "match", q: "Pasangkan laporan dengan pertanyaannya", pairs: [["Laporan laba rugi", "Untung atau rugi tahun ini?"], ["Neraca", "Punya apa, dan utangnya berapa?"], ["Laporan arus kas", "Berapa uang tunai yang benar-benar masuk?"]], why: "Tiga laporan, tiga pertanyaan. Baca ketiganya, jangan cuma satu." },
        { t: "card", title: "Utang yang terlalu besar", art: "hand-coins", text: ["Di neraca, bandingkan utang dengan ekuitas."], vs: { a: ["trending-up", "Saat bisnis lancar", "Utang besar mempercepat pertumbuhan."], b: ["trending-down", "Saat penjualan turun atau bunga naik", "Utang besar mencekik."] }, post: ["Banyak konglomerat Indonesia tumbang tahun 1998 karena utang dolarnya membengkak saat rupiah ambruk."], see: "Krisis Asia dimulai di Thailand" }
      ] },
    { id: "u19l3", title: "Mahal atau murah?", icon: "calculator",
      goal: "Menghitung EPS, P/E ratio, PBV, ROE, dan dividend yield.",
      recap: ["EPS = laba bersih per lembar saham; P/E = harga saham dibagi EPS.", "PBV membandingkan harga dengan nilai buku; ROE menunjukkan seberapa efisien modal menghasilkan laba.", "Saham murah belum tentu bagus: cek dulu kenapa murah."],
      steps: [
        { t: "card", title: "EPS dan P/E", art: "calculator", lead: "P/E menjawab satu hal: berapa tahun laba yang kamu bayar di muka?", text: ["Hitung dulu EPS (earnings per share), yaitu laba bersih untuk tiap lembar saham. Lalu P/E adalah harga saham dibagi EPS."], calc: { h: "Contoh", rows: [["Laba bersih", "Rp1 triliun"], ["Jumlah saham", "10 miliar lembar"], ["EPS", "Rp100", "sum"], ["Harga saham", "Rp1.500"], ["P/E = 1.500 ÷ 100", "15", "sum"]], note: "P/E 15 artinya harga saham setara 15 tahun laba saat ini." } },
        { t: "pick", q: "Harga saham Rp2.000 dan EPS Rp200. Berapa P/E-nya?", opts: ["10", "400", "0,1"], why: "P/E = harga dibagi EPS: 2.000 dibagi 200 = 10." },
        { t: "card", title: "PBV, ROE, dan dividend yield", art: "percent", text: ["Tiga angka lain yang sering dipakai:"], list: [["book-open", "PBV (price to book value)", "Harga saham dibanding nilai buku ekuitas per lembar."], ["gauge", "ROE (return on equity)", "Laba bersih dibagi ekuitas: seberapa pintar perusahaan memutar modal pemiliknya."], ["coins", "Dividend yield", "Dividen per lembar dibagi harga saham, mirip bunga tahunan dari saham."]] },
        { t: "match", q: "Pasangkan angka dengan artinya", pairs: [["P/E", "Harga dibanding laba per lembar"], ["PBV", "Harga dibanding nilai buku"], ["ROE", "Laba dibanding uang pemiliknya"], ["Dividend yield", "Dividen dibanding harga saham"]], why: "Tiap angka membandingkan dua hal, jadi perusahaan besar dan kecil bisa dibandingkan." },
        { t: "card", title: "Murah karena alasan", art: "triangle-alert", text: ["Benjamin Graham mengajarkan membeli saham di bawah nilai sebenarnya, dengan margin of safety. Tapi P/E rendah bisa juga tanda bahaya:"], list: [["trending-down", "Labanya akan anjlok"], ["hand-coins", "Utangnya menumpuk"], ["heart-crack", "Bisnisnya sedang mati"]], post: ["Saham yang murah karena alasan seperti ini disebut value trap."], see: "Graham dan Dodd menerbitkan Security Analysis" },
        { t: "tf", q: "Saham dengan P/E paling rendah selalu pilihan terbaik.", a: false, why: "Seperti pisang yang murah karena hampir busuk. Selalu cari tahu kenapa ia murah." }
      ] }
  ]
});

// ---------------------------------------------------------------- Risk, Return & Diversification
window.LEARN2.push({
  id: "u20", title: "Risk, Return & Diversification", icon: "chart-pie",
  desc: "Kenapa hasil tinggi selalu datang dengan risiko tinggi, dan cara meredamnya tanpa harus menebak pasar.",
  lessons: [
    { id: "u20l1", title: "Risiko dan imbal hasil", icon: "trending-up-down",
      goal: "Tahu seberapa dalam harga bisa jatuh, dan kenapa waktu menolong.",
      recap: ["Makin besar untung yang mungkin, makin besar risikonya.", "Drawdown: turun dari harga tertinggi ke harga terendah.", "Uang yang segera dipakai jangan ditaruh di tempat yang naik turunnya tajam."],
      steps: [
        { t: "card", title: "Semua ada harganya", art: "trending-up-down", text: ["Menaruh uang supaya bertambah namanya investasi."], vs: { a: ["landmark", "Deposito", "Tabungan yang dikunci beberapa bulan. Bunganya kecil, tapi hampir pasti."], b: ["chart-line", "Saham", "Bisa tumbuh jauh lebih besar. Bisa juga turun 30 persen dalam setahun."] }, tip: "Hasil yang diharapkan disebut return. Kemungkinan ruginya disebut risk.", anim: "risiko" },
        { t: "pick", q: "Mana yang bisa memberi hasil paling besar, tapi juga paling berisiko?", opts: ["Saham perusahaan yang baru berdiri", "Tabungan di bank", "Obligasi negara"], why: "Perusahaan baru bisa tumbuh berkali lipat. Bisa juga bangkrut, dan sahamnya jadi nol." },
        { t: "card", title: "Seberapa dalam jatuhnya?", art: "trending-down", text: ["Dari harga paling tinggi sampai harga paling rendah, berapa turunnya? Itu namanya drawdown.", "Oktober 1987, saham Amerika jatuh lebih dari 20 persen dalam satu hari. Hari itu dijuluki Black Monday."], tip: "Tanya dirimu: kalau uangmu turun sedalam itu, kamu bisa sabar atau langsung panik?", see: "Black Monday", anim: "drawdown" },
        { t: "card", title: "Waktu menolong", art: "hourglass", text: ["Dalam setahun, saham bisa untung besar atau rugi besar. Dalam 15 sampai 20 tahun, naik turunnya biasanya tertutup oleh tumbuhnya perusahaan.", "Jadi tanya dulu: kapan uangnya dipakai?"], vs: { a: ["house", "Tahun depan, untuk uang muka rumah", "Taruh di tempat yang tenang, seperti deposito."], b: ["sprout", "30 tahun lagi, untuk masa tua", "Bisa lebih banyak di saham, karena sempat menunggu."] }, anim: "waktu" },
        { t: "tf", q: "Uang yang dibutuhkan enam bulan lagi sebaiknya ditaruh di saham supaya hasilnya paling besar.", a: false, why: "Enam bulan lagi, harga saham bisa saja sedang turun. Uang yang segera dipakai butuh tempat yang tenang." },
        { t: "blank", q: "Turun dari titik tertinggi ke titik terendah disebut ___.", opts: ["drawdown", "dividen", "kupon"], why: "Drawdown menunjukkan seberapa dalam nilainya pernah jatuh." }
      ] },
    { id: "u20l2", title: "Jangan satu keranjang", icon: "chart-pie",
      goal: "Tahu kenapa uang sebaiknya dibagi, dan cara membaginya.",
      recap: ["Diversification: membagi uang ke banyak tempat.", "Isinya harus beda-beda, supaya tidak jatuh bersamaan.", "Asset allocation: berapa untuk saham, obligasi, emas, dan uang tunai."],
      steps: [
        { t: "card", title: "Telur dan keranjang", art: "chart-pie", text: ["Bandingkan dua orang ini."], vs: { a: ["package", "Semua di satu saham", "Perusahaannya bangkrut, uangnya habis."], b: ["layers", "Dibagi ke 30 perusahaan", "Satu bangkrut, 29 masih ada."] }, tip: "Membagi uang seperti ini namanya diversification. Artinya: dibuat beragam.", anim: "diversif" },
        { t: "card", title: "Isinya harus beda-beda", lead: "Dibagi saja belum cukup. Kalau semuanya jatuh bersamaan, percuma.", art: "calculator", text: ["Harry Markowitz menghitungnya tahun 1952: lihat risiko seluruh keranjang, bukan tiap isinya. Keranjang ini namanya portofolio."], tip: "Saat saham jatuh, obligasi negara atau emas sering bertahan. Kadang malah naik.", see: "Markowitz menerbitkan Portfolio Selection", anim: "korelasi" },
        { t: "pick", q: "Kapan menyebar uang ke banyak tempat paling menolong?", opts: ["Saat isinya tidak naik turun bersamaan", "Saat semuanya saham dari jenis usaha yang sama", "Saat semuanya dibeli di hari yang sama"], why: "Sepuluh saham batu bara jatuh bersama saat harga batu bara turun. Yang menolong adalah isi yang geraknya berbeda." },
        { t: "card", title: "Cara membaginya", art: "chart-pie", text: ["Barang bernilai yang kamu punya disebut aset. Menentukan bagian tiap aset namanya asset allocation."], list: [["chart-line", "Saham", "Bisa tumbuh besar, bisa jatuh dalam."], ["receipt", "Obligasi", "Bunganya sudah dijanjikan."], ["coins", "Emas", "Sering dicari saat orang takut."], ["wallet", "Uang tunai", "Siap dipakai kapan saja."]], post: ["Patokannya: makin lama uangnya bisa menunggu, makin besar bagian sahamnya."], anim: "alokasi" },
        { t: "tf", q: "Punya sepuluh saham, semuanya perusahaan batu bara. Itu sudah tersebar dengan baik.", a: false, why: "Semuanya bergantung pada satu hal: harga batu bara. Pilih yang jenis usahanya berbeda-beda." },
        { t: "match", q: "Uangnya dipakai kapan? Pasangkan dengan tempatnya", pairs: [["Kapan saja, untuk keadaan darurat", "Tabungan di bank"], ["Dua tahun lagi, untuk uang muka rumah", "Obligasi negara"], ["Tiga puluh tahun lagi, untuk masa tua", "Bisa lebih banyak di saham"]], why: "Makin cepat uangnya dipakai, makin aman tempatnya." }
      ] },
    { id: "u20l3", title: "Index fund, DCA, rebalancing", icon: "repeat",
      goal: "Tahu tiga kebiasaan sederhana: index fund, DCA, dan rebalancing.",
      recap: ["Index fund: membeli banyak saham sekaligus dengan biaya murah.", "DCA: membeli dengan jumlah uang yang sama, terus-menerus.", "Rebalancing: mengembalikan bagian ke rencana awal."],
      steps: [
        { t: "card", title: "Index fund: beli semuanya", art: "chart-pie", lead: "Index fund membeli semua saham di sebuah indeks. Tidak ada yang dipilih-pilih.", text: ["Kebanyakan ahli yang memilih saham ternyata kalah dari indeks, setelah dipotong biayanya."], tip: "Prinsip John Bogle: beli saja seluruh pasar, dengan biaya semurah mungkin.", see: "Bogle meluncurkan index fund pertama", anim: "diversif" },
        { t: "card", title: "DCA: sedikit tapi rutin", lead: "DCA artinya membeli dengan jumlah uang yang sama terus, misalnya Rp500 ribu tiap bulan.", art: "repeat", text: ["Tidak perlu menebak harga:"], vs: { a: ["trending-up", "Harga sedang naik", "Rp500 ribu dapat lebih sedikit."], b: ["trending-down", "Harga sedang turun", "Rp500 ribu dapat lebih banyak."] }, tip: "Kepanjangannya dollar cost averaging. Menebak waktu terbaik itu susah, ahli pun sering salah.", anim: "dca" },
        { t: "pick", q: "Dengan DCA, saat harga reksa dana sedang turun, setoran bulananmu...", opts: ["Membeli lebih banyak unit", "Membeli lebih sedikit unit", "Dihentikan otomatis"], why: "Uang yang sama dibagi harga yang lebih rendah menghasilkan unit lebih banyak." },
        { t: "card", title: "Rebalancing: kembali ke rencana", art: "scale", text: ["Harga berubah, jadi bagian-bagiannya bisa bergeser sendiri. Sekali setahun, misalnya, kembalikan ke rencana awal."], calc: { h: "Rencana: 60 persen saham, 40 persen obligasi", rows: [["Awalnya", "60% saham"], ["Saham naik tinggi", "75% saham", "up bad", "risikonya diam-diam bertambah"], ["Dikembalikan", "60% saham", "sum good"]] }, tip: "Caranya: jual sebagian yang sudah naik tinggi, tambah yang tertinggal.", anim: "rebalance" },
        { t: "tf", q: "Rebalancing membuat investor otomatis menjual sebagian aset yang sudah naik banyak.", a: true, why: "Itulah disiplinnya: kembali ke porsi awal, bukan mengikuti emosi." },
        { t: "blank", q: "Membeli dengan jumlah uang yang sama secara rutin, tanpa menebak harga, disebut ___.", opts: ["DCA", "IPO", "ETF"], why: "DCA juga melatih kebiasaan menabung." }
      ] }
  ]
});

// ---------------------------------------------------------------- Investor Psychology
window.LEARN2.push({
  id: "u21", title: "Investor Psychology", icon: "brain",
  desc: "Musuh terbesar investor sering dirinya sendiri: takut rugi, FOMO, ikut-ikutan, dan terlalu percaya diri.",
  lessons: [
    { id: "u21l1", title: "Otak yang gampang tertipu", icon: "brain",
      goal: "Kenal tiga jebakan pikiran: loss aversion, anchoring, dan overconfidence.",
      recap: ["Loss aversion: rugi terasa kira-kira dua kali lebih sakit.", "Anchoring: terpaku pada angka pertama yang dilihat.", "Overconfidence: merasa lebih jago daripada kenyataannya."],
      steps: [
        { t: "card", title: "Kehilangan lebih sakit", lead: "Daniel Kahneman dan Amos Tversky menunjukkannya tahun 1979: rugi terasa lebih berat daripada untung yang sama besar.", art: "heart-crack", text: [], vs: { a: ["smile", "Dapat Rp1 juta", "Senang."], b: ["frown", "Hilang Rp1 juta", "Sakitnya kira-kira dua kali lipat."] }, post: ["Namanya loss aversion, artinya takut rugi. Karena itu orang sering menyimpan saham yang terus jatuh. Menjualnya berarti mengaku rugi."], see: "Kahneman dan Tversky menerbitkan teori prospek", anim: "bias" },
        { t: "pick", q: "\"Belum rugi kalau belum dijual,\" kata orang yang sahamnya terus turun. Ini namanya apa?", opts: ["Loss aversion", "Equilibrium", "Compound interest"], why: "Mengaku rugi itu sakit, jadi orang menundanya. Padahal nilainya sudah berkurang." },
        { t: "card", title: "Terpaku pada angka pertama", art: "map-pin", text: ["Angka pertama yang kita lihat menempel di kepala. Namanya anchoring. Anchor artinya jangkar kapal."], tip: "Pasar tidak tahu berapa harga belimu, dan tidak peduli.", ex: "Kamu membeli saham Rp5.000, sekarang Rp3.000. Rasanya murah. Padahal yang penting: bagaimana keadaan perusahaannya sekarang?", anim: "jangkar" },
        { t: "card", title: "Merasa paling jago", art: "sparkles", text: ["Kebanyakan sopir merasa lebih jago daripada sopir lain. Orang yang bermain saham juga begitu. Namanya overconfidence, terlalu percaya diri. Akibatnya:"], list: [["repeat", "Terlalu sering jual beli"], ["package", "Menaruh terlalu banyak di satu saham"]], post: ["Penelitian menemukan: makin sering orang jual beli saham, biasanya makin kecil hasilnya. Salah satunya karena biaya."], anim: "pede" },
        { t: "match", q: "Pasangkan jebakan pikiran dengan contohnya", pairs: [["Loss aversion", "Tidak mau menjual saham yang terus jatuh"], ["Anchoring", "Merasa murah karena lebih rendah dari harga belinya"], ["Overconfidence", "Yakin bisa menebak pasar tiap minggu"]], why: "Kalau kamu tahu namanya, kamu lebih mudah menyadarinya." },
        { t: "tf", q: "Harga beli sebuah saham ikut menentukan nilai wajar saham itu hari ini.", a: false, why: "Nilai wajar ditentukan laba dan prospek perusahaan. Harga belimu hanya penting untukmu, bukan untuk pasar." }
      ] },
    { id: "u21l2", title: "FOMO dan ikut-ikutan", icon: "users",
      goal: "Mengenali FOMO, ikut-ikutan, dan saham gorengan.",
      recap: ["Ikut-ikutan: membeli cuma karena semua orang membeli.", "FOMO: takut ketinggalan. Paling kuat saat harga sudah tinggi.", "Saham gorengan: harganya sengaja dinaikkan, lalu ditinggal."],
      steps: [
        { t: "card", title: "Dari tulip sampai GameStop", art: "users", text: ["Ceritanya berulang selama hampir 400 tahun."], list: [["sprout", "Tulip, Belanda, 1637", "Harga umbinya melambung, lalu ambruk."], ["trending-down", "Bursa Amerika, 1987", "Semua menjual bersamaan. Turun sekitar 22 persen dalam sehari."], ["globe", "Saham internet, 2000", "Howard Marks mengingatkan harganya terlalu mahal. Tidak lama kemudian jatuh."], ["gamepad-2", "GameStop, 2021", "Ramai dibeli lewat ajakan di internet. Yang masuk belakangan rugi besar."]], see: "GameStop short squeeze", anim: "bubble" },
        { t: "card", title: "FOMO: takut ketinggalan", art: "users-round", text: ["FOMO singkatan dari fear of missing out, artinya takut ketinggalan. Kamu melihat orang lain untung, lalu buru-buru ikut.", "Rasa ini paling kuat justru saat harganya sudah tinggi."], tip: "Kalau alasanmu membeli cuma \"semua orang beli\", berhenti dulu.", anim: "fomo" },
        { t: "pick", q: "Kapan FOMO biasanya paling kuat?", opts: ["Saat harga sudah naik tinggi dan ramai dibicarakan", "Saat harga sedang turun dan sepi", "Saat perusahaan baru merilis laporan keuangan"], why: "Cerita orang yang sudah untung paling banyak beredar setelah harga naik tinggi, justru saat risikonya paling besar." },
        { t: "card", title: "Saham gorengan", art: "flame", text: ["Ada yang sengaja menaikkan harga saham supaya kamu ikut membeli. Namanya saham gorengan, atau pump and dump."], flow: { s: [["trending-up", "Beberapa orang memborong saham kecil yang sepi. Harganya melonjak.", "key"], ["megaphone", "Mereka meramaikannya di media sosial."], ["users", "Pembeli baru berdatangan."], ["trending-down", "Mereka menjual semuanya dan pergi. Harganya jatuh, pembeli yang terlambat rugi.", "bad"]] }, anim: "gorengan" },
        { t: "tf", q: "Saham yang naik ratusan persen dalam seminggu tanpa berita kinerja adalah tanda kemungkinan saham gorengan.", a: true, why: "Kenaikan sebesar itu tanpa perubahan bisnis yang jelas biasanya digerakkan permainan harga, bukan nilai perusahaan." },
        { t: "order", q: "Ikut-ikutan dari masa ke masa. Urutkan dari yang paling lama", items: ["Tulip mania pecah di Belanda", "Black Monday", "Howard Marks menulis memo bubble.com", "GameStop short squeeze"], why: "Tulip 1637, Black Monday 1987, memo bubble.com Howard Marks tahun 2000, GameStop 2021. Polanya sama: harga naik karena semua orang ikut membeli." }
      ] },
    { id: "u21l3", title: "Disiplin mengalahkan emosi", icon: "shield-check",
      goal: "Tahu kebiasaan yang membuat keputusan uang lebih tenang.",
      recap: ["Tulis aturanmu sebelum membeli.", "Kontrarian: orang yang sengaja melawan arus.", "Kebiasaan rutin mengurangi keputusan yang diambil saat panik."],
      steps: [
        { t: "card", title: "Saat semua orang takut", art: "shield-check", text: ["Warren Buffett pernah menulis: takutlah saat orang lain serakah, dan serakahlah saat orang lain takut."], ex: "Tahun 1939, perang mulai di Eropa. John Templeton malah meminjam uang, lalu membeli semua saham Amerika yang harganya di bawah 1 dolar. Banyak yang naik berkali-kali lipat.", see: "Templeton membeli semua saham di bawah 1 dolar", tip: "Orang yang melawan arus disebut kontrarian. Ini berisiko: kadang orang banyak memang benar.", anim: "kontra" },
        { t: "pick", q: "Seorang kontrarian cenderung membeli saat...", opts: ["Orang lain panik dan harganya jatuh", "Semua orang sedang sangat senang", "Harganya sedang paling tinggi"], why: "Ia melawan arus. Tapi tetap harus teliti: tidak semua yang jatuh itu bagus." },
        { t: "card", title: "Tulis aturanmu dulu", art: "list-checks", text: ["Sebelum membeli, jawab tiga pertanyaan:"], list: [["pencil-line", "Kenapa aku membeli ini?"], ["chart-pie", "Paling banyak berapa dari uangku?"], ["circle-x", "Kapan aku harus menjual?"]], num: true, tip: "Saat panik, kamu tinggal membaca catatanmu sendiri.", anim: "checklist" },
        { t: "tf", q: "Menulis aturan sebelum membeli membantu supaya kamu tidak ikut-ikutan.", a: true, why: "Aturan yang ditulis saat tenang menolongmu saat semua orang panik atau terlalu senang." },
        { t: "match", q: "Kebiasaan ini melawan apa?", pairs: [["Membeli rutin tiap bulan (DCA)", "Keinginan menebak waktu terbaik"], ["Batas untuk tiap saham", "Overconfidence"], ["Aturan kapan menjual", "Loss aversion"], ["Membaca laporan perusahaannya dulu", "FOMO"]], why: "Aturan yang dibuat saat tenang melindungimu saat panik." },
        { t: "blank", q: "Orang yang sengaja melawan arus pasar disebut ___.", opts: ["kontrarian", "penabung", "kasir"], why: "Templeton dan Lo Kheng Hong sering disebut kontrarian." }
      ] }
  ]
});

// ---------------------------------------------------------------- Taxes for You
window.LEARN2.push({
  id: "u23", title: "Taxes for You", icon: "receipt",
  desc: "PPh 21, PTKP, PPN, dan pajak investasi: pajak yang benar-benar kamu bayar, dan kenapa negara memungutnya.",
  lessons: [
    { id: "u23l1", title: "Kenapa ada pajak?", icon: "landmark",
      goal: "Mengerti gunanya pajak, dan bagaimana pajak dulu.",
      recap: ["Pajak membayar hal yang dipakai bersama.", "Dulu raja yang menentukan pajak. Sekarang harus disetujui wakil rakyat.", "Ada pajak yang dibayar sendiri, ada yang sudah ada di harga barang."],
      steps: [
        { t: "card", title: "Tiga tugas pajak", art: "landmark", text: ["Pajak punya tiga tugas:"], list: [["building-2", "Membayar yang dipakai bersama", "Jalan, sekolah, dan rumah sakit."], ["scale", "Menolong yang kekurangan", "Yang gajinya besar membayar lebih banyak."], ["sliders-horizontal", "Mengajak orang berubah", "Pajak rokok dibuat mahal supaya orang merokok lebih sedikit."]], anim: "apbn" },
        { t: "card", title: "Kelihatan dan tidak kelihatan", art: "receipt", text: ["Ada dua macam pajak:"], vs: { a: ["wallet", "Dibayar sendiri", "Misalnya pajak dari gaji, dan pajak rumah."], b: ["shopping-cart", "Ada di harga barang", "Kamu membayarnya saat belanja, sering tanpa sadar."] }, anim: "pajak" },
        { t: "match", q: "Pajak ini dibayar bagaimana?", pairs: [["Pajak dari gaji", "Dibayar sendiri"], ["Pajak di struk belanja", "Ada di harga barang"]], why: "Coba lihat struk belanja di minimarket. Kadang pajaknya tertulis di bawah." },
        { t: "pick", q: "Kenapa pajak rokok dibuat mahal?", opts: ["Supaya orang merokok lebih sedikit", "Supaya rokok makin laku", "Karena rokok itu makanan"], why: "Rokok merusak badan. Harganya dibuat mahal, dan pajaknya jadi uang negara." },
        { t: "card", title: "Siapa bayar berapa?", art: "vote", text: ["Orang sering berdebat soal pajak. Tahun 1981, Presiden Amerika Ronald Reagan menurunkan pajak orang kaya. Ia berharap ekonomi tumbuh lebih cepat."], tip: "Pertanyaannya selalu sama: siapa membayar berapa, dan untuk apa?", see: "Reagan memangkas pajak besar-besaran", anim: "reagan" },
        { t: "tf", q: "Anak yang belum punya gaji tidak pernah ikut membayar pajak.", a: false, why: "Setiap jajan di minimarket, ada pajak di dalam harganya." }
      ] },
    { id: "u23l2", title: "Pajak dari gajimu", icon: "wallet",
      goal: "Bisa menghitung kasar pajak dari sebuah gaji.",
      recap: ["PTKP: bagian gaji yang tidak kena pajak. Untuk yang belum menikah, Rp54 juta setahun.", "Makin besar gajinya, makin besar persennya. Tapi cuma untuk bagian di atas batas.", "Setahun sekali tetap harus melapor. Laporannya bernama SPT."],
      steps: [
        { t: "card", title: "Bagian yang tidak kena pajak", art: "wallet", text: ["Bagian yang bebas pajak namanya PTKP. Untuk yang belum menikah, Rp54 juta setahun. Kalau punya pasangan dan anak, lebih besar."], calc: { h: "Gaji Rp10 juta sebulan, belum menikah", rows: [["Gaji setahun", "Rp120 juta"], ["Dikurangi biaya jabatan", "Rp6 juta", "down"], ["Dikurangi PTKP", "Rp54 juta", "down"], ["Yang kena pajak", "Rp60 juta", "sum"]], note: "Biaya jabatan: potongan 5 persen untuk pegawai, paling banyak Rp6 juta setahun." }, anim: "ptkp" },
        { t: "card", title: "Pajaknya bertingkat", art: "layers", text: ["Bagian yang kena pajak dibagi jadi beberapa lapis:"], list: [["percent", "5% sampai Rp60 juta"], ["percent", "15% sampai Rp250 juta"], ["percent", "25% sampai Rp500 juta"], ["percent", "30% sampai Rp5 miliar"], ["percent", "35% di atas Rp5 miliar"]], calc: { h: "Kalau yang kena pajak Rp100 juta", rows: [["Rp60 juta pertama, 5 persen", "Rp3 juta"], ["Rp40 juta sisanya, 15 persen", "Rp6 juta"], ["Pajaknya", "Rp9 juta", "sum"]], note: "Bukan 15 persen dari semuanya. Ini namanya tarif progresif." }, anim: "lapis" },
        { t: "pick", q: "Penghasilan kena pajak Rp80 juta setahun. Berapa PPh-nya?", opts: ["Rp6 juta", "Rp12 juta", "Rp4 juta"], why: "5% x 60 juta = Rp3 juta, ditambah 15% x 20 juta = Rp3 juta. Totalnya Rp6 juta." },
        { t: "tf", q: "Naik gaji sampai masuk lapisan 15 persen membuat seluruh gajimu kena tarif 15 persen.", a: false, why: "Hanya bagian di atas Rp60 juta yang kena 15 persen. Karena itu naik gaji tidak pernah membuat penghasilan bersihmu turun." },
        { t: "card", title: "Setahun sekali, melapor", art: "file-text", text: ["Kalau sudah bekerja di Indonesia, ingat tiga hal:"], list: [["user", "Nomor KTP jadi nomor pajak", "Nomor pajak namanya NPWP."], ["file-text", "Tetap harus lapor", "Laporannya bernama SPT."], ["smartphone", "Lewat internet", "Sejak 2025, di situs bernama Coretax."]], tip: "Aturannya bisa berubah, jadi cek dulu di pajak.go.id.", anim: "coretax" },
        { t: "blank", q: "Bagian gaji yang tidak kena pajak disebut ___.", opts: ["PTKP", "NPWP", "SPT"], why: "PTKP dibuat supaya orang yang gajinya kecil tetap cukup untuk hidup." }
      ] },
    { id: "u23l3", title: "PPN dan pajak investasi", icon: "percent",
      goal: "Tahu pajak di harga barang, dan pajak untuk bunga dan saham.",
      recap: ["PPN sudah ada di harga barang. Yang membayar adalah pembeli.", "Pajak final langsung dipotong, lalu selesai.", "Mau membandingkan dua tempat menaruh uang? Hitung sesudah dipotong pajak."],
      steps: [
        { t: "card", title: "Pajak di struk belanja", lead: "PPN adalah pajak di dalam harga barang. Penjual yang menyetorkannya, pembeli yang membayar.", art: "receipt", text: ["Sejak 1 Januari 2025:"], list: [["crown", "Barang mewah", "12 persen."], ["shopping-cart", "Kebanyakan barang lain", "Setara 11 persen."], ["wheat", "Kebutuhan pokok, seperti beras", "Tidak kena."]], see: "PPN 12 persen untuk barang mewah", anim: "pajak" },
        { t: "card", title: "Dipotong langsung, lalu selesai", art: "percent", text: ["Kalau pajaknya langsung dipotong dan urusannya selesai, namanya pajak final."], list: [["landmark", "Bunga tabungan dan deposito", "20 persen, kalau simpanannya cukup besar."], ["chart-line", "Menjual saham di bursa", "0,1 persen dari harga jual."], ["receipt", "Kupon, yaitu bunga obligasi", "10 persen."], ["coins", "Dividen, untung yang dibagi", "10 persen. Bebas kalau ditanam lagi di Indonesia sesuai aturan."]], anim: "final" },
        { t: "match", q: "Pasangkan dengan pajaknya", pairs: [["Bunga deposito", "20 persen"], ["Kupon obligasi negara", "10 persen"], ["Menjual saham di bursa", "0,1 persen dari harga jual"]], why: "Pajak ini langsung dipotong. Kamu tidak perlu menghitungnya sendiri." },
        { t: "pick", q: "Deposito berbunga 5 persen per tahun. Kira-kira berapa hasil bersihnya setelah pajak final 20 persen?", opts: ["4 persen", "5 persen", "1 persen"], why: "20 persen dari bunga 5 persen adalah 1 persen, jadi yang kamu terima sekitar 4 persen." },
        { t: "tf", q: "Sebelum membandingkan dua tempat menaruh uang, hitung dulu pajaknya.", a: true, why: "Bunganya bisa terlihat sama, tapi uang yang kamu terima berbeda karena pajaknya beda." },
        { t: "card", title: "Yang mencoba menghindar", art: "gavel", text: ["Ada perusahaan besar yang mengakali pajak. Caranya:"], list: [["plane", "Memindahkan untung", "Untungnya dicatat di negara yang pajaknya rendah."], ["arrow-left-right", "Main harga", "Menjual terlalu murah ke perusahaan miliknya sendiri."]], post: ["Di Indonesia, Mahkamah Agung menghukum grup Asian Agri membayar pajak yang kurang dan denda sekitar Rp2,5 triliun."], see: "Kasus pajak Asian Agri", anim: "pindahlaba" }
      ] }
  ]
});

// ---------------------------------------------------------------- Central Banking Deep Dive
window.LEARN2.push({
  id: "u22", title: "Central Banking Deep Dive", icon: "landmark",
  desc: "Bagaimana bank sentral menggerakkan bunga, mencetak uang, menyelamatkan bank, dan kenapa ia harus independen.",
  lessons: [
    { id: "u22l1", title: "Dari Stockholm ke Thamrin", icon: "landmark",
      goal: "Menceritakan asal-usul bank sentral dan tugas utamanya.",
      recap: ["Bank sentral lahir untuk membiayai negara dan menstabilkan uang.", "Tugas utamanya: menjaga nilai uang, mengawasi sistem pembayaran, dan menjadi penolong terakhir bank.", "Bank Indonesia berdiri tahun 1953 dari nasionalisasi De Javasche Bank."],
      steps: [
        { t: "card", title: "Bank sentral pertama", art: "landmark", text: ["Bank sentral lahir dari kebutuhan raja dan negara akan uang."], flow: { s: [["landmark", "1668: Riksbank Swedia berdiri, sering disebut bank sentral tertua."], ["crown", "1694: Bank of England didirikan untuk meminjamkan uang kepada raja yang sedang berperang."], ["printer", "Lama-lama bank-bank ini mendapat hak tunggal mencetak uang kertas dan menjadi bank bagi bank-bank lain.", "key"]] }, see: "Bank of England didirikan" },
        { t: "card", title: "Penolong terakhir", lead: "Saat orang panik, bank yang sehat pun bisa kolaps.", art: "life-buoy", text: ["Penyebabnya, uang nasabah sedang dipinjamkan ke orang lain. Bank sentral bisa meminjamkan uang darurat agar kepanikan berhenti."], tip: "Peran ini disebut lender of last resort. Kepanikan bank 1907 di Amerika mendorong lahirnya The Fed tahun 1913.", see: "Bank sentral Amerika (The Fed) dibentuk" },
        { t: "match", q: "Pasangkan tugas bank sentral dengan contohnya", pairs: [["Menjaga nilai uang", "Mengatur suku bunga supaya harga tidak naik cepat"], ["Menjaga pembayaran", "Mengatur QRIS dan transfer antar bank"], ["Lender of last resort", "Meminjami bank yang kehabisan uang tunai"]], why: "Nilai uang, pembayaran, dan menolong bank saat panik." },
        { t: "card", title: "Bank Indonesia", art: "landmark", text: ["Tahun 1953 De Javasche Bank, bank sirkulasi zaman Belanda, dinasionalisasi menjadi Bank Indonesia. Tugasnya kini dirumuskan dalam undang-undang:"], list: [["banknote", "Menjaga stabilitas nilai rupiah", "Termasuk inflasi dan kurs."], ["qr-code", "Menjaga sistem pembayaran"], ["shield-check", "Ikut menjaga stabilitas sistem keuangan"]], see: "Bank Indonesia berdiri" },
        { t: "tf", q: "Kamu bisa membuka tabungan di Bank Indonesia seperti di bank biasa.", a: false, why: "Bank sentral melayani pemerintah dan bank-bank, bukan perorangan." },
        { t: "order", q: "Lahirnya bank sentral. Urutkan dari yang paling lama", items: ["Bank of England didirikan", "Bank sentral Amerika (The Fed) dibentuk", "Bank Indonesia berdiri", "Bank Indonesia menjadi independen"], why: "Bank of England 1694, The Fed 1913, Bank Indonesia 1953, BI independen 1999." }
      ] },
    { id: "u22l2", title: "BI rate dan alat-alatnya", icon: "gauge",
      goal: "Menjelaskan bagaimana suku bunga acuan menjalar ke ekonomi.",
      recap: ["Suku bunga acuan menjalar ke bunga deposito, kredit, dan kurs.", "Bunga naik mendinginkan inflasi; bunga turun mendorong kredit dan pertumbuhan.", "Efeknya butuh waktu berbulan-bulan, jadi bank sentral harus melihat ke depan."],
      steps: [
        { t: "card", title: "Satu angka, banyak efek", art: "gauge", text: ["BI menetapkan suku bunga acuan, BI-Rate. Angka ini menjalar ke mana-mana:"], flow: { s: [["landmark", "BI-Rate naik.", "key"], ["arrow-left-right", "Bunga antarbank ikut naik."], ["percent", "Bunga deposito dan kredit di bank-bank naik."], ["shopping-cart", "Orang dan perusahaan menunda berutang dan belanja."], ["thermometer", "Permintaan turun, inflasi mendingin.", "good"]] } },
        { t: "pick", q: "Harga-harga naik terlalu cepat. Apa yang biasanya dilakukan bank sentral?", opts: ["Menaikkan suku bunga acuan", "Menurunkan suku bunga acuan", "Membagikan uang tunai"], why: "Meminjam jadi mahal dan menabung jadi menarik, jadi orang belanja lebih sedikit." },
        { t: "card", title: "Obat yang pahit", art: "thermometer", text: ["Menaikkan bunga bisa menjinakkan inflasi, tapi ada harganya."], list: [["percent", "Akhir 1970-an", "Inflasi Amerika dua digit. Paul Volcker menaikkan suku bunga sampai sekitar 20 persen. Inflasi jinak, tapi Amerika sempat resesi dan pengangguran melonjak."], ["trending-up", "2022", "The Fed menaikkan bunga paling cepat dalam 40 tahun untuk melawan inflasi pascapandemi."]], see: "Volcker menaikkan suku bunga" },
        { t: "card", title: "Kurs juga ikut", art: "circle-dollar-sign", text: ["Bunga di Amerika ikut menentukan nasib rupiah."], flow: { s: [["percent", "Bunga di Amerika naik.", "key"], ["plane", "Uang investor keluar dari negara berkembang, termasuk Indonesia.", "bad"], ["trending-down", "Rupiah melemah.", "bad"], ["landmark", "BI sering ikut menaikkan bunga untuk menjaga rupiah, walaupun ekonomi dalam negeri sebenarnya butuh bunga rendah."]] }, see: "The Fed menaikkan bunga tercepat dalam 40 tahun" },
        { t: "tf", q: "Begitu suku bunga dinaikkan, harga-harga berhenti naik besoknya.", a: false, why: "Butuh berbulan-bulan, bahkan lebih dari setahun. Karena itu bank sentral harus melihat jauh ke depan." },
        { t: "match", q: "Pasangkan keputusan dengan tujuannya", pairs: [["Menaikkan bunga", "Harga naik lebih pelan, rupiah lebih kuat"], ["Menurunkan bunga", "Orang lebih banyak meminjam dan belanja"], ["Menjual simpanan dolar", "Menahan rupiah supaya tidak jatuh"]], why: "Bunga adalah alat utamanya. Simpanan dolar untuk keadaan darurat." }
      ] },
    { id: "u22l3", title: "QE dan independensi", icon: "printer",
      goal: "Menjelaskan quantitative easing dan kenapa bank sentral harus independen.",
      recap: ["QE: bank sentral membeli obligasi dalam jumlah besar untuk menurunkan bunga jangka panjang.", "Bank sentral yang dipaksa membiayai pemerintah cenderung memicu inflasi tinggi.", "Independensi BI diatur undang-undang sejak 1999, setelah pelajaran pahit BLBI."],
      steps: [
        { t: "card", title: "Saat bunga sudah nol", art: "printer", text: ["Saat krisis 2008, bank sentral Amerika (The Fed) memangkas bunga hampir ke nol, tapi ekonomi tetap lesu. Lalu ia mulai membeli surat utang dalam jumlah raksasa."], tip: "Ini disebut quantitative easing atau QE: bank sentral menciptakan uang baru untuk membeli aset, menurunkan bunga jangka panjang, dan mendorong kredit.", see: "The Fed memulai quantitative easing" },
        { t: "pick", q: "Dalam QE, apa yang dibeli bank sentral?", opts: ["Surat utang, dalam jumlah sangat besar", "Saham semua perusahaan", "Emas milik warga"], why: "Uang baru mengalir lewat pembelian itu, dan bunga untuk pinjaman panjang ikut turun." },
        { t: "card", title: "Kenapa harus independen", art: "shield-check", text: ["Politisi suka uang murah menjelang pemilu."], flow: { h: "Kalau bank sentral bisa disuruh", s: [["vote", "Pemerintah menyuruh bank sentral mencetak uang untuk menutup defisit.", "key"], ["printer", "Uang beredar membanjir.", "bad"], ["flame", "Inflasi hampir pasti meledak, seperti Indonesia tahun 1960-an atau Zimbabwe tahun 2000-an.", "bad"]] }, tip: "Karena itu banyak negara memberi bank sentral independensi: pemerintah tidak boleh memerintahkan kebijakannya." },
        { t: "card", title: "Pelajaran BLBI", lead: "Krisis 1998: BI mengucurkan ratusan triliun ke bank, banyak yang tak kembali.", art: "landmark", text: ["Namanya bantuan likuiditas, diberikan saat krisis 1997-1998. Kasusnya masih ditagih negara sampai puluhan tahun kemudian."], tip: "Tahun 1999 undang-undang baru menjadikan BI independen dan melarangnya membiayai defisit pemerintah secara langsung, dengan pengecualian darurat.", see: "Bank Indonesia mengucurkan BLBI" },
        { t: "tf", q: "Bank sentral yang gampang disuruh mencetak uang cenderung membuat harga naik cepat.", a: true, why: "Uangnya bertambah, barangnya tidak. Harganya yang naik." },
        { t: "order", q: "Bank sentral saat krisis. Urutkan dari yang paling lama", items: ["Volcker menaikkan suku bunga", "Bank Indonesia mengucurkan BLBI", "Bank Indonesia menjadi independen", "The Fed memulai quantitative easing"], why: "Volcker 1979, BLBI 1997, BI independen 1999, quantitative easing 2008." }
      ] }
  ]
});

// ---------------------------------------------------------------- Climate & ESG
window.LEARN2.push({
  id: "u24", title: "Climate & ESG", icon: "leaf",
  desc: "Eksternalitas, pajak karbon, transisi energi, dan investasi ESG: ekonomi dari masalah terbesar abad ini.",
  lessons: [
    { id: "u24l1", title: "Biaya yang tidak tercatat", icon: "factory",
      goal: "Menjelaskan eksternalitas dan kenapa pasar gagal menghitung polusi.",
      recap: ["Eksternalitas negatif: biaya yang ditanggung orang lain, bukan pembuatnya.", "Karena biaya polusi tidak masuk harga, barang yang mencemari jadi terlalu murah.", "Pigou mengusulkan pajak supaya pencemar membayar kerusakannya."],
      steps: [
        { t: "card", title: "Eksternalitas", art: "factory", text: ["Ada biaya yang tidak pernah masuk ke harga barang."], flow: { s: [["factory", "Pabrik membuang limbah ke sungai.", "key"], ["hospital", "Biaya pembersihan dan penyakit warga ditanggung orang lain, bukan pabrik.", "bad"], ["tag", "Barang yang mencemari terlihat lebih murah dari biaya sebenarnya.", "bad"], ["package", "Barang itu diproduksi terlalu banyak.", "bad"]] }, post: ["Ekonom menyebutnya eksternalitas negatif."] },
        { t: "pick", q: "Mana contoh eksternalitas negatif?", opts: ["Asap pabrik membuat tetangganya sakit", "Kamu membeli kopi Rp20 ribu", "Perusahaan membayar gaji"], why: "Tetangganya menanggung biaya yang tidak pernah mereka setujui." },
        { t: "card", title: "Pencemar membayar", lead: "Tahun 1920, Pigou mengusulkan pencemar membayar pajak sebesar kerusakannya.", art: "receipt", text: ["Tujuannya supaya biaya kerusakan masuk ke harga. Pajak seperti ini disebut pajak Pigou."], tip: "Gas rumah kaca adalah eksternalitas terbesar: emisi di satu negara menghangatkan seluruh bumi." },
        { t: "tf", q: "Kalau yang mengotori tidak membayar, barang yang mengotori cenderung dibuat terlalu banyak.", a: true, why: "Harganya terlihat murah, jadi yang membeli banyak. Biaya sebenarnya tidak kelihatan." },
        { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Eksternalitas negatif", "Orang lain yang menanggung ruginya"], ["Eksternalitas positif", "Orang lain ikut merasakan manfaatnya"], ["Pajak Pigou", "Yang merusak ikut membayar"]], why: "Contoh yang positif: kamu divaksin, orang di sekitarmu ikut terlindungi." },
        { t: "blank", q: "Biaya yang ditanggung orang lain, bukan pembuatnya, disebut ___.", opts: ["eksternalitas", "dividen", "inflasi"], why: "Eksternal artinya di luar: di luar urusan penjual dan pembeli." }
      ] },
    { id: "u24l2", title: "Harga untuk karbon", icon: "thermometer",
      goal: "Membandingkan pajak karbon dan perdagangan karbon, serta tantangan transisi energi Indonesia.",
      recap: ["Perjanjian Paris 2015: hampir semua negara berjanji menahan pemanasan global.", "Pajak karbon menetapkan harga; perdagangan karbon menetapkan batas emisi lalu membiarkan izinnya diperjualbelikan.", "Indonesia masih sangat bergantung pada batu bara, sehingga transisinya mahal dan pelan."],
      steps: [
        { t: "card", title: "Paris 2015", lead: "Tahun 2015 di Paris, hampir semua negara sepakat menahan pemanasan bumi.", art: "earth", text: ["Targetnya: kenaikan suhu jauh di bawah 2 derajat Celsius dibanding masa pra-industri."], post: ["Tiap negara menyusun target pengurangan emisinya sendiri. Indonesia ikut meratifikasinya."], see: "Perjanjian Paris disepakati" },
        { t: "card", title: "Pajak atau perdagangan", art: "thermometer", text: ["Ada dua cara memberi harga pada karbon:"], vs: { a: ["receipt", "Pajak karbon", "Setiap ton emisi dikenai tarif tetap."], b: ["arrow-left-right", "Cap and trade", "Pemerintah membatasi total emisi, lalu izin emisinya boleh diperjualbelikan."] }, post: ["Perusahaan yang bisa memangkas emisi dengan murah menjual izinnya ke yang kesulitan. Indonesia sudah membuka bursa karbon."] },
        { t: "pick", q: "Dalam cap and trade, apa yang dibatasi pemerintah?", opts: ["Jumlah seluruh asap yang boleh keluar", "Harga listrik", "Jumlah pabrik"], why: "Cap artinya batas. Izinnya boleh dijual, jadi yang bisa mengurangi asap dengan murah akan mengurangi lebih banyak." },
        { t: "card", title: "Dilema batu bara", lead: "Listrik Indonesia sebagian besar dari batu bara, yang juga andalan ekspor.", art: "zap", text: ["Listriknya dari PLTU, dan batu bara juga salah satu ekspor terbesar. Jadi mengurangi batu bara tidak mudah."], vs: { a: ["factory", "Menutup PLTU", "Biaya besar dan risiko listrik mahal."], b: ["sprout", "Modal transisi", "Panas bumi, matahari, dan nikel untuk baterai."] }, post: ["Program biodiesel B30 dan insentif mobil listrik adalah bagian dari transisi itu."], see: "Mandatori biodiesel B30" },
        { t: "tf", q: "Pajak karbon membuat barang yang banyak asapnya jadi lebih mahal dari pilihan yang bersih.", a: true, why: "Memang itu tujuannya: supaya orang lebih tertarik ke pilihan yang bersih." },
        { t: "match", q: "Pasangkan aturan dengan caranya", pairs: [["Pajak karbon", "Bayar untuk tiap ton asap"], ["Cap and trade", "Asapnya dibatasi, izinnya bisa dijual"], ["Potongan harga mobil listrik", "Membuat pilihan bersih lebih murah"]], why: "Yang pertama menentukan harganya. Yang kedua menentukan jumlahnya." }
      ] },
    { id: "u24l3", title: "ESG dan greenwashing", icon: "leaf",
      goal: "Menjelaskan ESG dalam investasi dan cara mengenali greenwashing.",
      recap: ["ESG menilai perusahaan dari sisi lingkungan, sosial, dan tata kelola.", "Risiko iklim bisa menjadi risiko keuangan: aset terdampar, bencana, dan aturan baru.", "Greenwashing: mengaku hijau tanpa bukti yang terukur."],
      steps: [
        { t: "card", title: "E, S, G", art: "leaf", text: ["ESG adalah singkatan Environmental, Social, Governance. Investor ESG tidak hanya melihat laba:"], list: [["leaf", "E: Environmental", "Emisi dan limbah."], ["users", "S: Social", "Perlakuan pada pekerja dan masyarakat."], ["shield-check", "G: Governance", "Kejujuran dan pengawasan manajemen."]], post: ["Di bursa Indonesia ada indeks khusus untuk perusahaan dengan skor ESG yang lebih baik."] },
        { t: "match", q: "Masuk huruf yang mana, E, S, atau G?", pairs: [["Limbah tambang mengotori sungai", "E: alam"], ["Anak kecil disuruh bekerja", "S: manusia"], ["Pimpinan memalsukan laporan", "G: kejujuran"]], why: "E untuk environmental, S untuk social, G untuk governance." },
        { t: "card", title: "Risiko iklim adalah risiko uang", art: "umbrella", text: ["Investor besar mulai menghitung risiko iklim, karena bisa menggerus laba:"], list: [["pickaxe", "Aset terdampar", "Tambang batu bara yang hari ini menguntungkan bisa menjadi stranded asset kalau dunia beralih dari batu bara."], ["droplets", "Cuaca ekstrem", "Banjir dan kekeringan."], ["gavel", "Aturan emisi baru"]] },
        { t: "pick", q: "Apa itu stranded asset?", opts: ["Milik yang nilainya jatuh karena dunia berubah", "Milik yang disimpan di luar negeri", "Milik yang dijamin pemerintah"], why: "Contohnya tambang batu bara, kalau dunia berhenti memakai batu bara." },
        { t: "card", title: "Greenwashing", lead: "Greenwashing adalah klaim ramah lingkungan tanpa bukti.", art: "eye-off", text: ["Contohnya logo daun di kemasan atau kata 'hijau' di nama produk, tanpa data emisi atau target yang terukur. Tiga pertanyaan pengujinya:"], list: [["calculator", "Berapa angkanya?"], ["search", "Siapa yang mengaudit?"], ["calendar", "Kapan targetnya?"]] },
        { t: "tf", q: "Kalau di bungkusnya tertulis \"ramah lingkungan\", berarti pasti benar.", a: false, why: "Siapa pun bisa menulisnya. Tanya angkanya, dan siapa yang memeriksa." }
      ] }
  ]
});

// ---------------------------------------------------------------- Debt Traps
window.LEARN2.push({
  id: "u25", title: "Debt Traps", icon: "triangle-alert",
  desc: "Kartu kredit, paylater, dan pinjol: kenapa utang konsumtif cepat menggulung, dan cara keluar dari jeratnya.",
  lessons: [
    { id: "u25l1", title: "Beli sekarang, bayar nanti", icon: "credit-card",
      goal: "Tahu cara kerja kartu kredit dan paylater, dan jebakannya.",
      recap: ["Kartu kredit dan paylater adalah utang.", "Bayar semuanya tepat waktu, supaya tidak kena bunga.", "Banyak cicilan kecil bisa jadi utang besar."],
      steps: [
        { t: "card", title: "Dibayari dulu", lead: "Kartu kredit dan paylater membayari belanjamu dulu. Artinya kamu berutang.", art: "credit-card", text: ["Tahun 1958 sebuah bank di Amerika mengirim 65.000 kartu kredit ke satu kota, tanpa diminta. Banyak yang akhirnya tidak sanggup membayar."], flow: { h: "Cara kerjanya", s: [["credit-card", "Bank atau aplikasi membayari belanjamu."], ["calendar", "Kamu membayarnya kembali nanti."], ["percent", "Kalau telat, utangnya kena bunga.", "bad"]] }, see: "BankAmericard, kartu kredit massal pertama", anim: "jerat" },
        { t: "card", title: "Jebakan bayar sedikit", art: "credit-card", text: ["Kartu kredit biasanya membolehkan kamu membayar sebagian kecil dulu. Kelihatannya baik hati."], flow: { s: [["receipt", "Kamu cuma membayar sebagian kecil.", "key"], ["percent", "Sisanya kena bunga.", "bad"], ["repeat", "Bulan depan, bunganya ikut kena bunga.", "bad"], ["hourglass", "Utangnya bisa butuh bertahun-tahun untuk lunas.", "bad"]] }, anim: "minimum" },
        { t: "pick", q: "Apa cara paling aman memakai kartu kredit?", opts: ["Membayar semuanya tepat waktu", "Membayar sedikit saja setiap bulan", "Belanja sampai batasnya habis"], why: "Kalau semuanya dibayar tepat waktu, biasanya belanjamu tidak kena bunga." },
        { t: "card", title: "Kecil-kecil jadi besar", art: "smartphone", text: ["Paylater terasa ringan karena dibayar sedikit-sedikit. Bayaran kecil tiap bulan itu namanya cicilan. Tapi hati-hati:"], list: [["layers", "Gampang menumpuk", "Sepuluh cicilan kecil jadi satu utang besar."], ["receipt", "Ada denda", "Kalau telat membayar."], ["file-text", "Dicatat", "Kalau sering telat, nanti bank bisa menolak meminjamkan uang untuk rumah."]], anim: "numpuk" },
        { t: "tf", q: "Sering telat membayar paylater bisa membuatmu sulit meminjam uang untuk rumah nanti.", a: true, why: "Catatannya bisa dilihat bank. Bank lebih suka meminjamkan ke orang yang rajin membayar." },
        { t: "blank", q: "Kartu kredit dan paylater sebenarnya adalah ___.", opts: ["utang", "hadiah", "tabungan"], why: "Uangnya bukan uangmu. Nanti harus dikembalikan." }
      ] },
    { id: "u25l2", title: "Pinjol dan bunga flat", icon: "smartphone",
      goal: "Tahu dua cara menghitung bunga, dan ciri pinjol yang berbahaya.",
      recap: ["Bunga flat dihitung dari utang awal terus, jadi aslinya lebih mahal.", "Pinjol legal diawasi OJK. Yang ilegal suka meneror.", "Lihat total yang harus dibayar, bukan cuma cicilannya."],
      steps: [
        { t: "card", title: "Dua cara menghitung bunga", art: "percent", text: ["Angkanya kelihatan sama, tapi yang dibayar beda jauh."], calc: { h: "Pinjam Rp12 juta setahun, bunga flat 1 persen sebulan", rows: [["Bunga bulan pertama", "Rp120.000"], ["Bunga bulan terakhir", "tetap Rp120.000", "bad", "padahal utangnya tinggal Rp1 juta"], ["Kalau dihitung cara efektif", "hampir 2 persen sebulan", "sum bad"]] }, vs: { a: ["lock", "Bunga flat", "Dihitung dari utang awal terus."], b: ["trending-down", "Bunga efektif", "Dihitung dari sisa utang, jadi ikut turun."] }, anim: "flat" },
        { t: "pick", q: "Bunga flat 1 persen sebulan dan bunga efektif 1 persen sebulan. Mana yang lebih mahal?", opts: ["Bunga flat", "Bunga efektif", "Sama saja"], why: "Bunga flat tetap dihitung dari pokok awal, padahal utangmu terus berkurang." },
        { t: "card", title: "Yang legal dan yang ilegal", art: "shield-check", text: ["Pinjol singkatan dari pinjaman online. Ada yang diawasi, ada yang liar."], vs: { a: ["badge-check", "Legal", "Diawasi OJK. Ada batas bunganya, ada aturan cara menagihnya."], b: ["triangle-alert", "Ilegal", "Tidak ada yang mengawasi. Minta membuka semua kontak di HP-mu, lalu meneror keluarga dan temanmu."] }, tip: "Sebelum meminjam, cek namanya di situs OJK atau telepon 157.", see: "OJK mulai mengatur pinjaman P2P", anim: "legal" },
        { t: "match", q: "Pasangkan dengan artinya", pairs: [["Namanya ada di daftar OJK", "Pinjaman yang legal"], ["Minta melihat semua kontak di HP-mu", "Tanda bahaya"], ["Bunga dihitung dari sisa utang", "Bunga efektif"], ["Bunga dihitung dari utang awal terus", "Bunga flat"]], why: "Cek dulu namanya di OJK, lalu cek cara menghitung bunganya." },
        { t: "tf", q: "Cicilannya kecil. Berarti pinjamannya pasti murah.", a: false, why: "Cicilan kecil bisa berarti kamu membayar jauh lebih lama. Lihat total yang harus dibayar." },
        { t: "card", title: "Gali lubang, tutup lubang", art: "triangle-alert", text: ["Ada yang meminjam di satu aplikasi untuk membayar aplikasi lain. Utangnya tidak hilang, bunganya malah bertambah.", "Kalau sudah terlanjur:"], list: [["circle-x", "Berhenti meminjam lagi"], ["list-checks", "Tulis semua utangmu", "Ke siapa, berapa, dan kapan harus dibayar."], ["handshake", "Hubungi yang meminjamkan", "Minta cicilan yang lebih ringan."]], num: true, anim: "jerat" }
      ] },
    { id: "u25l3", title: "Keluar dari jerat utang", icon: "life-buoy",
      goal: "Tahu berapa cicilan yang masih aman, dan dua cara melunasi utang.",
      recap: ["Semua cicilan digabung sebaiknya tidak lebih dari sepertiga gaji.", "Avalanche: bunga tertinggi dulu. Snowball: utang terkecil dulu.", "Dana darurat mencegah utang baru."],
      steps: [
        { t: "card", title: "Berapa yang masih aman?", lead: "Patokan umumnya: semua cicilan digabung jangan lebih dari sekitar sepertiga gaji.", art: "gauge", text: ["Dan tidak semua utang sama:"], vs: { a: ["house", "Untuk yang tahan lama", "Rumah atau sekolah. Gunanya terasa bertahun-tahun."], b: ["shopping-cart", "Untuk yang cepat habis", "Baju baru atau liburan. Senangnya sebentar, cicilannya lama."] }, ex: "Gaji Rp6 juta sebulan, cicilannya paling banyak sekitar Rp2 juta.", anim: "aman" },
        { t: "pick", q: "Gaji Rp10 juta sebulan. Berapa kira-kira batas total cicilan yang masih sehat?", opts: ["Sekitar Rp3 juta", "Sekitar Rp7 juta", "Rp10 juta"], why: "Sekitar 30 persen dari Rp10 juta adalah Rp3 juta. Sisanya untuk kebutuhan, tabungan, dan kejadian tak terduga." },
        { t: "card", title: "Dua cara melunasi", art: "mountain", text: ["Semua utang tetap dicicil tiap bulan. Kalau ada uang lebih, pilih salah satu:"], vs: { a: ["mountain", "Avalanche", "Artinya longsor. Lunasi dulu yang bunganya paling tinggi. Ini paling hemat."], b: ["snowflake", "Snowball", "Artinya bola salju. Lunasi dulu yang utangnya paling kecil. Cepat ada yang lunas, jadi semangat."] }, anim: "avalanche" },
        { t: "match", q: "Pasangkan metode dengan urutannya", pairs: [["Avalanche", "Bunga tertinggi dulu"], ["Snowball", "Saldo terkecil dulu"], ["Gali lubang tutup lubang", "Utang baru untuk bayar utang lama"]], why: "Avalanche menghemat bunga paling banyak, snowball memberi semangat lewat utang yang cepat lunas. Gali lubang tutup lubang justru memperbesar utang." },
        { t: "card", title: "Satu dunia ikut jatuh", art: "trending-down", text: ["Amerika, 2008. Krisis besar dimulai dari utang rumah keluarga biasa."], flow: { s: [["house", "Jutaan orang diberi pinjaman rumah yang tidak sanggup mereka bayar.", "bad"], ["package", "Bank menjual catatan utang itu ke banyak orang lain."], ["trending-down", "Banyak yang berhenti membayar. Semua yang memegangnya ikut rugi.", "bad"]] }, see: "Lehman Brothers bangkrut", anim: "siklus" },
        { t: "tf", q: "Dana darurat membantu supaya orang tidak berutang saat ada kejadian mendadak.", a: true, why: "Tanpa uang jaga-jaga, orang sering berutang saat sakit atau kehilangan pekerjaan." }
      ] }
  ]
});

// ---------------------------------------------------------------- Fintech & Digital Money
window.LEARN2.push({
  id: "u26", title: "Fintech & Digital Money", icon: "qr-code",
  desc: "QRIS, dompet digital, bank digital, kripto, dan rupiah digital: uang yang makin tidak berwujud.",
  lessons: [
    { id: "u26l1", title: "QRIS dan dompet digital", icon: "qr-code",
      goal: "Tahu bedanya QRIS, dompet digital, dan bank digital.",
      recap: ["QRIS: satu kode untuk semua aplikasi.", "Dompet digital berisi uang elektronik, bukan tabungan bank.", "Bank digital adalah bank sungguhan. Tabungannya bisa dijamin LPS."],
      steps: [
        { t: "card", title: "Satu kode untuk semua", art: "qr-code", text: ["Dulu tiap aplikasi punya kode sendiri. Meja warung penuh kertas kode."], flow: { s: [["qr-code", "2019: Bank Indonesia membuat satu kode untuk semua aplikasi. Namanya QRIS.", "key"], ["calendar-check", "1 Januari 2020: semua kode pembayaran di Indonesia wajib memakainya."], ["plane", "Sekarang bisa dipakai juga di beberapa negara tetangga.", "good"]] }, see: "QRIS diluncurkan", anim: "digital" },
        { t: "card", title: "Dompet digital dan bank digital", art: "smartphone", text: ["Dua-duanya ada di HP, tapi isinya berbeda."], vs: { a: ["wallet", "Dompet digital", "Contohnya GoPay, OVO, DANA. Isinya uang elektronik yang diatur Bank Indonesia. Tidak dijamin LPS."], b: ["landmark", "Bank digital", "Bank sungguhan lewat HP, diawasi OJK. Tabungannya dijamin LPS kalau syaratnya dipenuhi."] }, see: "Gojek didirikan", anim: "bank" },
        { t: "match", q: "Pasangkan dengan penjelasannya", pairs: [["Saldo dompet digital", "Uang elektronik, diatur Bank Indonesia"], ["Tabungan di bank digital", "Diawasi OJK dan dijamin LPS"], ["QRIS", "Satu kode untuk semua aplikasi"]], why: "Dompet digital bukan bank. Bank digital adalah bank sungguhan." },
        { t: "pick", q: "Apa gunanya QRIS untuk pedagang kecil?", opts: ["Satu kode menerima bayaran dari banyak aplikasi", "Tidak perlu membayar pajak", "Harga barang otomatis turun"], why: "Dulu pedagang harus memajang banyak kode. Sekarang cukup satu." },
        { t: "tf", q: "Saldo dompet digital dijamin LPS seperti tabungan bank.", a: false, why: "LPS menjamin simpanan di bank. Dompet digital adalah uang elektronik dengan aturan perlindungan sendiri dari BI." },
        { t: "card", title: "Uang yang tidak terasa", art: "eye-off", tip: "Sebulan sekali, buka riwayat belanja di aplikasimu. Lihat ke mana uangnya pergi.", anim: "ketuk", text: ["Beberapa penelitian menemukan: orang cenderung belanja lebih banyak kalau tidak memegang uangnya."] }
      ] },
    { id: "u26l2", title: "Kripto: janji dan risiko", icon: "bitcoin",
      goal: "Menjelaskan blockchain, bitcoin, stablecoin, dan risikonya.",
      recap: ["Bitcoin lahir tahun 2009 sebagai uang digital tanpa bank sentral.", "Harga kripto sangat bergejolak; stablecoin pun bisa runtuh.", "Di Indonesia kripto boleh diperdagangkan sebagai aset, tapi bukan alat pembayaran."],
      steps: [
        { t: "card", title: "Buku besar bersama", art: "bitcoin", text: ["Tahun 2009 seseorang bernama samaran Satoshi Nakamoto meluncurkan bitcoin: uang digital tanpa bank sentral."], list: [["network", "Blockchain", "Buku besar semua transaksi, disalin ribuan komputer di seluruh dunia."], ["lock", "Dibatasi 21 juta", "Karena itu penggemarnya menyebutnya emas digital."]], see: "Bitcoin lahir" },
        { t: "card", title: "Naik-turun yang ekstrem", lead: "Harga bitcoin bisa melonjak sangat tinggi, lalu jatuh sangat dalam.", art: "trending-up-down", text: ["Harganya pernah naik puluhan ribu persen, tapi juga beberapa kali jatuh lebih dari 70 persen."], list: [["trending-down", "TerraUSD, 2022", "Stablecoin yang dijanjikan selalu bernilai 1 dolar, runtuh dalam beberapa hari."], ["heart-crack", "FTX", "Bursa kripto yang bangkrut setelah ketahuan memakai dana nasabah."]], see: "Terra-LUNA runtuh" },
        { t: "pick", q: "Apa pelajaran dari runtuhnya FTX?", opts: ["Uang yang dititipkan bisa hilang kalau tempatnya bangkrut atau curang", "Kripto dijamin pemerintah", "Harga kripto tidak pernah turun"], why: "Selama kamu menitipkannya, kamu bergantung pada kejujuran tempat itu." },
        { t: "card", title: "Aturan di Indonesia", art: "gavel", text: ["Kripto di Indonesia diperlakukan sebagai aset, bukan uang."], vs: { a: ["x", "Tidak boleh", "Dipakai sebagai alat pembayaran. Alat pembayaran yang sah hanya rupiah."], b: ["check", "Boleh", "Diperdagangkan sebagai aset di pedagang yang berizin."] }, post: ["Sejak 2025 pengawasannya pindah dari Bappebti ke OJK."] },
        { t: "tf", q: "Di Indonesia, belanja di toko boleh dibayar dengan bitcoin.", a: false, why: "Alat bayar yang sah di Indonesia hanya rupiah. Bitcoin boleh dibeli dan dijual, tapi bukan untuk membayar." },
        { t: "order", q: "Perjalanan bitcoin. Urutkan dari yang paling lama", items: ["Bitcoin lahir", "Bitcoin dipakai membeli pizza", "El Salvador menjadikan bitcoin alat bayar sah", "FTX bangkrut"], why: "Bitcoin lahir 2009, dipakai membeli pizza 2010, menjadi alat bayar sah di El Salvador 2021, lalu bursa kripto FTX bangkrut 2022. Naik-turunnya mengikuti kepercayaan." }
      ] },
    { id: "u26l3", title: "Uang digital bank sentral", icon: "landmark",
      goal: "Membedakan CBDC dari kripto dan uang elektronik swasta.",
      recap: ["CBDC adalah uang digital yang diterbitkan bank sentral sendiri.", "Tiongkok sudah menguji yuan digital; BI menyiapkan rupiah digital lewat Proyek Garuda.", "Bedanya dengan kripto: CBDC adalah kewajiban bank sentral dan nilainya sama dengan uang tunai."],
      steps: [
        { t: "card", title: "CBDC", lead: "CBDC adalah uang digital yang diterbitkan langsung oleh bank sentral.", text: ["Singkatan dari central bank digital currency. Nilainya setara uang kertas, hanya bentuknya digital."], vs: { a: ["wallet", "Saldo dompet digital", "Janji perusahaan swasta."], b: ["landmark", "CBDC", "Kewajiban bank sentral sendiri."] } },
        { t: "card", title: "Yuan digital dan rupiah digital", art: "landmark", text: ["Bank sentral di berbagai negara sedang mencobanya."], list: [["flag", "Tiongkok", "Termasuk yang paling cepat menguji yuan digital dalam skala besar."], ["flag", "Indonesia", "BI menyiapkan rupiah digital lewat Proyek Garuda, dimulai dari penggunaan antarbank sebelum kemungkinan dipakai masyarakat."]], see: "Proyek Garuda: rupiah digital" },
        { t: "match", q: "Siapa yang mengeluarkan uang ini?", pairs: [["Rupiah digital", "Bank Indonesia"], ["Saldo dompet digital", "Perusahaan aplikasinya"], ["Bitcoin", "Tidak ada yang memegang kendali"]], why: "Rupiah digital tetap rupiah dari BI. Saldo dompet digital adalah janji perusahaan." },
        { t: "pick", q: "Apa beda utama rupiah digital dan bitcoin?", opts: ["Rupiah digital dikeluarkan BI, nilainya sama dengan uang tunai", "Rupiah digital jumlahnya hanya 21 juta", "Bitcoin dijamin BI"], why: "Rupiah digital tetap rupiah. Hanya bentuknya yang berubah." },
        { t: "tf", q: "Sebagian orang khawatir uang digital bank sentral membuat negara bisa melihat belanjanya.", a: true, why: "Karena itu banyak negara masih berdebat: seberapa banyak yang boleh dilihat?" },
        { t: "order", q: "Dari uang kertas sampai uang digital. Urutkan dari yang paling lama", items: ["Kubilai Khan menerbitkan uang kertas chao", "Stockholms Banco menerbitkan uang kertas pertama Eropa", "Bitcoin lahir", "QRIS diluncurkan"], why: "Uang kertas chao Kubilai Khan 1260, uang kertas pertama Eropa 1661, Bitcoin 2009, QRIS 2019." }
      ] }
  ]
});

// ---------------------------------------------------------------- Inequality & Development
window.LEARN2.push({
  id: "u27", title: "Inequality & Development", icon: "users-round",
  desc: "Kenapa ada negara kaya dan miskin, cara mengukur ketimpangan, dan jalan Indonesia menuju negara maju.",
  lessons: [
    { id: "u27l1", title: "Mengukur ketimpangan", icon: "chart-column",
      goal: "Membaca rasio Gini, garis kemiskinan, dan kurva Kuznets.",
      recap: ["Rasio Gini: 0 berarti semua sama, 1 berarti satu orang memiliki semuanya.", "Garis kemiskinan BPS mengukur pengeluaran minimum untuk kebutuhan dasar.", "Kuznets menduga ketimpangan naik lalu turun selama pembangunan, tapi kenyataannya tidak selalu begitu."],
      steps: [
        { t: "card", title: "Rasio Gini", art: "chart-column", text: ["Rasio Gini mengukur seberapa timpang pembagian pendapatan atau pengeluaran. Angka 0 berarti semua orang sama persis; angka 1 berarti satu orang memiliki semuanya."], calc: { h: "Rasio Gini", rows: [["Negara Nordik", "0,25–0,28", "good"], ["Indonesia (BPS)", "≈ 0,38"], ["Afrika Selatan", "> 0,6", "bad"]] } },
        { t: "pick", q: "Rasio Gini negara A 0,6. Negara B 0,3. Apa artinya?", opts: ["Di A uangnya lebih tidak merata", "Di A uangnya lebih merata", "A lebih kaya"], why: "Makin dekat ke 1, makin tidak merata. Gini tidak memberi tahu negaranya kaya atau miskin." },
        { t: "card", title: "Garis kemiskinan", art: "gauge", text: ["BPS menghitung garis kemiskinan dari pengeluaran minimum untuk makanan dan kebutuhan dasar. Orang yang pengeluarannya di bawah garis itu dihitung miskin."], tip: "Bank Dunia memakai garis kemiskinan internasional dalam dolar. Karena garisnya berbeda, angka kemiskinan Indonesia versi BPS dan Bank Dunia bisa sangat berbeda." },
        { t: "card", title: "Empat puluh tahun yang mengubah hidup", lead: "Kemiskinan ekstrem Indonesia turun dari sekitar 74 persen ke 3,5 persen.", art: "trending-down", text: ["Menurut data Bank Dunia, porsi penduduk Indonesia yang hidup dengan kurang dari $2,15 sehari (disesuaikan dengan daya beli):"], calc: { h: "Kemiskinan ekstrem di Indonesia", rows: [["1984", "≈ 74%"], ["1996", "51%", "down good"], ["1998, krisis", "69%", "up bad"], ["2021", "≈ 3,5%", "down good"]], note: "Lihat grafik Kemiskinan dan Ketimpangan di bagian Charts." }, see: "Krisis Asia dimulai di Thailand" },
        { t: "pick", q: "Apa yang terjadi pada orang yang sangat miskin di Indonesia saat krisis 1998?", opts: ["Jumlahnya melonjak lagi", "Terus berkurang seperti biasa", "Tidak berubah"], why: "Harga melonjak dan banyak yang kehilangan pekerjaan, setelah bertahun-tahun membaik." },
        { t: "card", title: "Kurva Kuznets", art: "chart-line", text: ["Dugaan dan kenyataan tidak selalu sama."], vs: { a: ["lightbulb", "Dugaan Kuznets", "Ketimpangan naik saat negara mulai industrialisasi, lalu turun saat negara makin kaya."], b: ["trending-up", "Sejak 1980-an", "Ketimpangan di banyak negara kaya justru naik lagi. Dugaan itu tidak otomatis berlaku."] }, see: "Kuznets menghitung pendapatan nasional Amerika" },
        { t: "tf", q: "Kalau rata-rata orangnya kaya, uang di negara itu pasti terbagi rata.", a: false, why: "Amerika kaya, tapi jarak antara yang kaya dan miskin cukup lebar. Rata-rata bisa menipu." },
        { t: "blank", q: "Angka dari 0 sampai 1 yang mengukur seberapa rata uang dibagi disebut rasio ___.", opts: ["Gini", "P/E", "utang"], why: "Namanya dari Corrado Gini, ahli statistik Italia." }
      ] },
    { id: "u27l2", title: "Negara yang melesat dan yang tertinggal", icon: "earth",
      goal: "Menjelaskan faktor yang membuat negara tumbuh kaya.",
      recap: ["Institusi yang menjamin hak milik dan hukum yang adil mendorong orang berinvestasi.", "Pendidikan, kesehatan, dan infrastruktur menaikkan produktivitas.", "Korea Selatan dan Singapura melompat dalam satu generasi lewat ekspor, industri, dan pendidikan."],
      steps: [
        { t: "card", title: "Kaya dalam satu generasi", art: "rocket", text: ["Tahun 1960 Korea Selatan lebih miskin dari banyak negara Afrika. Dalam satu generasi keduanya ini melesat:"], list: [["flag", "Korea Selatan", "Industri ekspor, pendidikan massal, dan investasi besar."], ["flag", "Singapura", "Menarik pabrik asing, membangun pelabuhan, dan menjaga pemerintahan yang bersih."]], see: "Economic Development Board Singapura dibentuk" },
        { t: "card", title: "Institusi", art: "landmark", text: ["Banyak ekonom percaya kunci jangka panjangnya adalah institusi:"], list: [["gavel", "Hukum yang adil"], ["lock", "Hak milik yang aman"], ["shield-check", "Pemerintahan yang tidak korup"]], tip: "Kalau usaha bisa dirampas penguasa kapan saja, orang enggan menabung, berinvestasi, dan berinovasi." },
        { t: "match", q: "Apa yang membuat negara maju? Pasangkan contohnya", pairs: [["Aturan yang adil", "Usahamu tidak bisa dirampas begitu saja"], ["Orang yang terampil", "Sekolah dan rumah sakit yang baik"], ["Jalan yang lancar", "Pelabuhan, jalan, dan listrik"], ["Pabrik ekspor", "Menjual barang ke seluruh dunia"]], why: "Semuanya saling butuh. Pabrik sulit tumbuh tanpa listrik, orang terampil, dan aturan yang adil." },
        { t: "card", title: "Kutukan sumber daya", art: "pickaxe", text: ["Kekayaan alam tidak otomatis membuat negara kaya. Negara yang terlalu bergantung pada minyak atau tambang sering lengah membangun industri lain, dan rawan korupsi. Ekonom menyebutnya resource curse."], ex: "Norwegia menghindarinya dengan menyimpan hasil minyak di dana abadi untuk generasi berikutnya." },
        { t: "pick", q: "Apa itu kutukan sumber daya?", opts: ["Negara kaya tambang malah tumbuh lambat", "Tambang selalu habis dalam sepuluh tahun", "Negara tanpa tambang pasti miskin"], why: "Uangnya datang terlalu mudah, jadi lupa membangun pabrik dan sekolah." },
        { t: "tf", q: "Korea Selatan dulu termasuk negara miskin sebelum menjadi negara maju.", a: true, why: "Setelah perang tahun 1950-an, Korea Selatan sangat miskin. Lalu berubah dalam satu generasi." }
      ] },
    { id: "u27l3", title: "Indonesia Emas 2045?", icon: "flag",
      goal: "Menjelaskan bonus demografi dan middle-income trap bagi Indonesia.",
      recap: ["Bonus demografi: porsi penduduk usia kerja sedang besar, jendela yang tidak terbuka selamanya.", "Middle-income trap: negara tertahan di pendapatan menengah karena gagal naik ke industri bernilai tinggi.", "Kuncinya produktivitas: pendidikan, industri, dan institusi."],
      steps: [
        { t: "card", title: "Bonus demografi", lead: "Kini sebagian besar penduduk Indonesia berada di usia kerja.", art: "users", text: ["Jumlah anak dan lansia relatif sedikit. Ini disebut bonus demografi, dan hanya terjadi sekali."], vs: { a: ["rocket", "Kalau produktif", "Ekonomi melesat."], b: ["hourglass", "Kalau banyak menganggur", "Atau bekerja dengan produktivitas rendah, kesempatannya lewat."] } },
        { t: "card", title: "Jebakan pendapatan menengah", lead: "Banyak negara naik ke pendapatan menengah, lalu tertahan di sana.", art: "lock", text: ["Mereka tumbuh dengan upah murah. Lalu upah naik, tapi produktivitas tidak. Ini disebut middle-income trap."], vs: { a: ["lock", "Tertahan", "Brasil dan Argentina sering jadi contoh."], b: ["rocket", "Lolos", "Korea Selatan dan Taiwan, lewat teknologi dan pendidikan."] } },
        { t: "pick", q: "Apa yang paling dibutuhkan untuk lolos dari middle-income trap?", opts: ["Pekerja yang bisa menghasilkan lebih banyak, lewat sekolah dan teknologi", "Gaji yang terus dibuat murah", "Menjual lebih banyak bahan mentah"], why: "Gaji murah hanya membawa negara sampai tengah jalan." },
        { t: "card", title: "Target 2045", art: "flag", text: ["Pemerintah menargetkan Indonesia menjadi negara maju pada 2045, seratus tahun kemerdekaan. Strateginya antara lain:"], list: [["factory", "Hilirisasi nikel"], ["route", "Infrastruktur"], ["school", "Sekolah yang lebih baik"]], tip: "Untuk mencapainya, ekonomi perlu tumbuh jauh lebih cepat dari sekitar 5 persen per tahun selama dua dekade.", see: "Smelter nikel Morowali diresmikan" },
        { t: "tf", q: "Punya banyak orang muda otomatis membuat negara jadi kaya.", a: false, why: "Itu kesempatan, bukan jaminan. Kalau tidak ada pekerjaan dan sekolah yang baik, kesempatannya lewat." },
        { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Bonus demografi", "Banyak orang di usia bekerja"], ["Middle-income trap", "Naik sampai tengah, lalu tersangkut"], ["Hilirisasi", "Mengolah bahan mentah di dalam negeri"]], why: "Tiga hal ini ikut menentukan apakah Indonesia bisa maju sebelum penduduknya menua." }
      ] }
  ]
});

// ---------------------------------------------------------------- AI & the Economy
window.LEARN2.push({
  id: "u28", title: "AI & the Economy", icon: "bot",
  desc: "Mesin yang bisa menulis dan berpikir: pelajaran dari revolusi teknologi sebelumnya, dan apa artinya bagi pekerjaanmu.",
  lessons: [
    { id: "u28l1", title: "Mesin dan pekerjaan", icon: "cpu",
      goal: "Menarik pelajaran dari revolusi teknologi sebelumnya tentang pekerjaan.",
      recap: ["Setiap gelombang teknologi menghilangkan sebagian pekerjaan dan menciptakan pekerjaan baru.", "Masa transisinya bisa menyakitkan bagi pekerja yang tergantikan.", "Teknologi menaikkan produktivitas, sumber utama kenaikan upah jangka panjang."],
      steps: [
        { t: "card", title: "Takut pada mesin", lead: "Awal abad ke-19, penenun Luddite di Inggris menghancurkan mesin tenun.", art: "factory", text: ["Mereka takut kehilangan pekerjaan."], vs: { a: ["frown", "Jangka pendek", "Ketakutan mereka beralasan: banyak penenun memang jatuh miskin."], b: ["smile", "Jangka panjang", "Kain jadi jauh lebih murah, dan pekerjaan baru muncul di pabrik, transportasi, dan perdagangan."] } },
        { t: "card", title: "Hilang dan lahir", art: "repeat", text: ["Tahun 1900 sebagian besar orang Amerika bekerja di pertanian. Kini hanya sekitar satu persen, tapi tidak berarti sisanya menganggur."], post: ["Pekerjaan seperti pengembang aplikasi, pengemudi ojek daring, dan pembuat konten belum ada 30 tahun lalu."], see: "Gojek didirikan" },
        { t: "pick", q: "Apa yang biasanya terjadi saat ada mesin baru yang hebat?", opts: ["Ada pekerjaan yang hilang, ada yang baru muncul", "Semua pekerjaan hilang selamanya", "Tidak ada yang berubah"], why: "Tapi yang kehilangan pekerjaan sering butuh bertahun-tahun untuk pulih." },
        { t: "card", title: "Produktivitas dan upah", art: "trending-up", text: ["Pekerja yang dibantu mesin bisa menghasilkan lebih banyak per jam. Dalam jangka panjang, produktivitas yang lebih tinggi adalah sumber utama kenaikan upah dan standar hidup."], tip: "Pertanyaannya selalu sama: siapa yang menikmati hasil produktivitas itu, pekerja atau pemilik mesin?" },
        { t: "tf", q: "Mesin baru membuat orang menganggur selamanya.", a: false, why: "Sebagian memang kehilangan pekerjaan. Lama-lama pekerjaan baru muncul, tapi jenisnya berbeda." },
        { t: "blank", q: "Banyaknya hasil kerja satu orang dalam satu jam disebut ___.", opts: ["produktivitas", "inflasi", "dividen"], why: "Kalau hasil per jam naik, hidup banyak orang bisa ikut membaik." }
      ] },
    { id: "u28l2", title: "AI generatif", icon: "bot",
      goal: "Menjelaskan apa yang berbeda dari AI generatif dan pekerjaan mana yang terdampak.",
      recap: ["AI generatif bisa menulis, merangkum, menerjemahkan, dan membuat gambar.", "Berbeda dari otomasi sebelumnya, AI menyentuh pekerjaan kantor dan berpendidikan tinggi.", "Banyak pekerjaan tidak hilang seluruhnya, tapi sebagian tugasnya berubah."],
      steps: [
        { t: "card", title: "ChatGPT dan setelahnya", art: "bot", text: ["Akhir November 2022 ChatGPT dirilis dan dalam beberapa bulan dipakai ratusan juta orang. Untuk pertama kalinya, mesin bisa menulis esai, kode, dan email dengan bahasa yang lancar."], tip: "Teknologi ini disebut AI generatif: model yang belajar dari teks dan gambar dalam jumlah raksasa lalu menghasilkan konten baru.", see: "ChatGPT dirilis" },
        { t: "card", title: "Giliran pekerjaan kantor", art: "briefcase", text: ["Gelombang otomatisasi kali ini menyentuh pekerjaan yang berbeda."], vs: { a: ["factory", "Robot pabrik", "Menggantikan pekerjaan fisik yang berulang."], b: ["bot", "AI generatif", "Menyentuh pekerjaan kantor: menulis laporan, menerjemahkan, layanan pelanggan, menyusun kode, menganalisis dokumen."] }, tip: "Banyak pekerjaan tidak hilang seluruhnya. Yang berubah adalah sebagian tugasnya, misalnya draf pertama dikerjakan AI lalu diperiksa manusia." },
        { t: "pick", q: "Pekerjaan mana yang paling banyak tersentuh AI generatif?", opts: ["Penerjemah tulisan", "Tukang pipa air", "Perawat yang mengurus pasien"], why: "AI ini pandai mengolah tulisan. Memperbaiki pipa dan merawat orang masih butuh tangan manusia." },
        { t: "card", title: "Halusinasi", art: "eye-off", text: ["AI generatif bisa terdengar yakin padahal salah: mengarang sumber, angka, atau kutipan. Ini disebut halusinasi."], tip: "Karena itu kemampuan memeriksa fakta dan menilai hasil AI justru makin penting." },
        { t: "tf", q: "Jawaban AI selalu benar karena ia belajar dari banyak data.", a: false, why: "AI bisa mengarang dengan sangat yakin. Selalu periksa angka, nama, dan sumbernya." },
        { t: "match", q: "Pasangkan mesin dengan pekerjaan yang disentuhnya", pairs: [["Mesin tenun", "Menenun kain dengan tangan"], ["Robot pabrik", "Merakit barang berulang-ulang"], ["AI generatif", "Menulis dan menerjemahkan"]], why: "Tiap zaman, pekerjaan yang disentuh berbeda." }
      ] },
    { id: "u28l3", title: "Bersiap untuk AI", icon: "rocket",
      goal: "Menyusun cara menyiapkan diri dan memahami dampak AI pada ekonomi.",
      recap: ["Gunakan AI sebagai alat, sambil menguasai keahlian yang sulit digantikan.", "Manfaat AI bisa terkonsentrasi pada pemilik teknologi; kebijakan menentukan pemerataannya.", "Belajar terus-menerus menjadi kebiasaan wajib."],
      steps: [
        { t: "card", title: "Alat, bukan lawan", lead: "Ancaman terbesarnya bukan AI, tapi orang lain yang pandai memakai AI.", art: "wrench", text: ["Jadi AI lebih tepat dipakai sebagai alat. Keahlian yang sulit digantikan:"], list: [["search", "Menilai dan memeriksa"], ["users", "Berkomunikasi dengan manusia"], ["map-pin", "Memahami konteks lokal"], ["shield-check", "Bertanggung jawab atas keputusan"]] },
        { t: "pick", q: "Keahlian mana yang paling sulit digantikan AI?", opts: ["Menilai dan bertanggung jawab atas keputusan", "Mengetik ulang tulisan", "Menyalin angka ke tabel"], why: "Tugas yang berulang mudah dikerjakan mesin. Tanggung jawab tetap milik manusia." },
        { t: "card", title: "Siapa yang menikmati hasilnya", lead: "Membangun AI butuh modal raksasa, jadi hanya segelintir perusahaan yang mampu.", art: "users", text: ["Model AI butuh chip dan pusat data yang mahal. Keuntungan awal AI pun terkonsentrasi di segelintir perusahaan itu."], tip: "Seperti revolusi industri, apakah manfaatnya menyebar luas sangat bergantung pada pendidikan, persaingan, dan kebijakan pajak." },
        { t: "tf", q: "Kalau untung dari AI hanya untuk segelintir perusahaan, jarak antara kaya dan miskin bisa melebar.", a: true, why: "Pemilik mesinnya makin kaya, sedangkan yang kehilangan pekerjaan makin sulit." },
        { t: "card", title: "Belajar seumur hidup", art: "graduation-cap", text: ["Cara orang belajar dan bekerja sudah berubah."], vs: { a: ["school", "Dulu", "Belajar sekali di sekolah, lalu bekerja 40 tahun dengan keahlian yang sama."], b: ["repeat", "Kini", "Keahlian bisa usang dalam beberapa tahun."] }, tip: "Kebiasaan belajar terus, seperti yang sedang kamu lakukan sekarang, adalah investasi dengan bunga majemuk yang paling aman." },
        { t: "order", q: "Dari buku ekonomi modern sampai AI. Urutkan dari yang paling lama", items: ["Adam Smith menerbitkan The Wealth of Nations", "Bitcoin lahir", "Gojek didirikan", "ChatGPT dirilis"], why: "The Wealth of Nations 1776, Bitcoin 2009, Gojek 2010, ChatGPT 2022." }
      ] }
  ]
});

// ---------------------------------------------------------------- Microeconomics
window.LEARN2.push({
  id: "u29", title: "Microeconomics", icon: "store",
  desc: "Ekonomi dari dekat: keputusan satu orang, satu toko, satu pasar. Biaya, bentuk pasar, kegagalan pasar, dan teori permainan.",
  lessons: [
    { id: "u29l1", title: "Berpikir di margin", icon: "scale",
      goal: "Membedakan mikro dan makro, lalu memakai biaya dan manfaat marginal untuk mengambil keputusan.",
      recap: ["Mikroekonomi melihat orang, perusahaan, dan satu pasar; makroekonomi melihat ekonomi satu negara.", "Keputusan yang baik membandingkan manfaat dan biaya dari satu langkah tambahan.", "Sunk cost sudah hilang dan tidak boleh ikut menentukan keputusan berikutnya."],
      steps: [
        { t: "card", title: "Mikro dan makro", art: "search", lead: "Mikroekonomi melihat dari dekat. Makroekonomi melihat gambaran besarnya.", text: ["Kedua istilah ini diperkenalkan ekonom Norwegia Ragnar Frisch tahun 1933."], vs: { a: ["search", "Mikro: dari dekat", "Kenapa harga cabai naik, berapa harga yang dipasang warung kopi, berapa jam kamu mau lembur."], b: ["globe", "Makro: gambaran besar", "PDB, inflasi, pengangguran, dan suku bunga satu negara."] }, see: "Frisch memperkenalkan istilah mikro dan makroekonomi" },
        { t: "match", q: "Masuk mikro atau makro?", pairs: [["Harga tiket konser naik karena peminatnya banyak", "Mikro"], ["Inflasi Indonesia tahun ini", "Makro"], ["Warung menambah satu karyawan", "Mikro"], ["Bank Indonesia menurunkan BI Rate", "Makro"]], why: "Mikro melihat satu pasar atau satu usaha. Makro melihat seluruh ekonomi." },
        { t: "card", title: "Satu langkah lagi", art: "plus", text: ["Ekonom jarang bertanya 'semua atau tidak sama sekali'. Mereka bertanya: kalau saya menambah satu lagi, apa untung dan ruginya? Inilah berpikir di margin.", "Toko roti akan memanggang satu loyang lagi selama tambahan penjualannya lebih besar dari tambahan biaya tepung, listrik, dan tenaga."], vs: { a: ["smile", "Satu jam belajar tambahan", "Sebelum ujian, manfaatnya besar."], b: ["frown", "Jam ke-10 tanpa tidur", "Manfaatnya kecil, biayanya besar."] }, tip: "Margin yang menentukan kapan berhenti." },
        { t: "pick", q: "Kapan toko roti sebaiknya berhenti menambah roti?", opts: ["Saat biaya satu roti lagi lebih besar dari hasil menjualnya", "Saat ovennya penuh", "Saat mulai untung"], why: "Selama satu roti lagi masih memberi untung, menambah itu masuk akal." },
        { t: "card", title: "Jebakan sunk cost", art: "circle-x", text: ["Sunk cost adalah biaya yang sudah keluar dan tidak bisa kembali, apa pun keputusanmu.", "Tiket bioskop sudah dibeli, tapi filmnya membosankan. Uang tiket tetap hilang entah kamu bertahan atau pulang."], tip: "Yang perlu ditimbang hanya: dua jam ke depan lebih berharga dipakai untuk apa?" },
        { t: "tf", q: "Kita sudah menghabiskan banyak uang di sini, jadi harus lanjut supaya tidak sia-sia.", a: false, why: "Uang yang sudah keluar tidak kembali. Lanjutkan hanya kalau ke depannya memang menguntungkan." }
      ] },
    { id: "u29l2", title: "Biaya dan skala usaha", icon: "factory",
      goal: "Membedakan biaya tetap dan variabel, menghitung titik impas, dan memahami skala ekonomi.",
      recap: ["Biaya tetap tidak berubah walau produksi naik; biaya variabel naik mengikuti produksi.", "Titik impas = biaya tetap dibagi selisih harga dan biaya variabel per unit.", "Skala ekonomi membuat biaya per unit turun saat produksi makin besar."],
      steps: [
        { t: "card", title: "Dua jenis biaya", art: "receipt", text: ["Biaya usaha terbagi dua:"], vs: { a: ["lock", "Biaya tetap", "Dibayar berapa pun yang terjual: sewa tempat, cicilan mesin, gaji tetap."], b: ["sliders-horizontal", "Biaya variabel", "Naik turun mengikuti produksi: bahan baku, kemasan, ongkos kirim per paket."] } },
        { t: "match", q: "Pasangkan biaya kedai kopi dengan jenisnya", pairs: [["Sewa tempat tiap bulan", "Biaya tetap"], ["Biji kopi dan susu", "Biaya variabel"], ["Cicilan mesin kopi", "Biaya tetap"], ["Gelas plastik", "Biaya variabel"]], why: "Sewa tetap dibayar walau sepi. Gelas baru dipakai kalau ada yang membeli." },
        { t: "card", title: "Titik impas", art: "scale", text: ["Setiap gelas yang terjual menyumbang selisih harga jual dan biaya variabelnya. Selisih ini dipakai untuk menutup biaya tetap. Titik impas adalah saat semua biaya tetap sudah tertutup; di atasnya, barulah usaha untung."], calc: { h: "Kedai kopi", rows: [["Sewa dan cicilan sebulan", "Rp9 juta"], ["Harga jual segelas", "Rp20.000"], ["Biaya bahan segelas", "−Rp8.000", "down"], ["Sumbangan tiap gelas", "Rp12.000", "sum"], ["Titik impas: 9 juta ÷ 12 ribu", "750 gelas sebulan", "sum good", "sekitar 25 gelas sehari"]] } },
        { t: "pick", q: "Sewa dan gaji sebulan Rp6 juta. Tiap kue dijual Rp15 ribu, bahannya Rp5 ribu. Berapa kue supaya impas?", opts: ["600 kue", "400 kue", "1.200 kue"], why: "Tiap kue menyumbang 15 - 5 = Rp10 ribu. Rp6 juta dibagi Rp10 ribu = 600 kue." },
        { t: "card", title: "Makin besar, makin murah", lead: "Pabrik besar bisa membuat tiap bungkus mi jauh lebih murah.", art: "factory", text: ["Pabrik yang membuat jutaan bungkus bisa menekan biaya jauh di bawah usaha rumahan:"], list: [["wheat", "Membeli tepung dalam jumlah raksasa", "Dengan harga murah."], ["factory", "Membagi biaya mesin", "Ke banyak sekali bungkus."]], post: ["Inilah skala ekonomi. Ia menjelaskan kenapa banyak industri dikuasai segelintir perusahaan besar. Tapi ada batasnya: perusahaan yang terlalu besar bisa lamban dan boros."] },
        { t: "tf", q: "Makin banyak yang dibuat, biaya tiap barang bisa makin murah.", a: true, why: "Harga mesinnya dibagi ke lebih banyak barang, dan membeli bahan banyak-banyak jadi lebih murah." }
      ] },
    { id: "u29l3", title: "Bentuk pasar", icon: "users",
      goal: "Membedakan persaingan sempurna, persaingan monopolistik, oligopoli, dan monopoli.",
      recap: ["Makin banyak penjual, makin kecil kekuatan tiap penjual atas harga.", "Persaingan monopolistik bersaing lewat merek dan rasa; oligopoli dikuasai sedikit pemain besar.", "Monopoli bisa memasang harga tinggi, karena itu negara punya aturan persaingan usaha."],
      steps: [
        { t: "card", title: "Dari ramai ke sendirian", art: "users", text: ["Bentuk pasar dibedakan dari banyaknya penjual dan seberapa mirip barangnya."], vs: { a: ["wheat", "Persaingan sempurna", "Banyak penjual barang yang sama persis, seperti petani cabai di pasar induk. Tidak ada yang bisa menaikkan harga sendirian."], b: ["store", "Persaingan monopolistik", "Banyak penjual, tapi barangnya dibedakan lewat merek dan rasa, seperti kedai kopi dan warung bakso. Masing-masing punya sedikit kekuatan harga."] } },
        { t: "card", title: "Sedikit pemain, satu pemain", art: "crown", text: ["Makin sedikit penjual, makin besar kekuatan mereka atas harga."], vs: { a: ["users", "Oligopoli", "Segelintir perusahaan besar, seperti operator seluler atau maskapai. Mereka saling mengamati dan kadang tergoda bersekongkol."], b: ["crown", "Monopoli", "Satu penjual. Ia bisa memasang harga lebih tinggi dan produksi lebih sedikit."] }, ex: "Standard Oil milik Rockefeller pernah menguasai sekitar 90 persen kilang minyak Amerika sampai dipecah pengadilan.", see: "Standard Oil dipecah" },
        { t: "match", q: "Pasangkan contoh dengan bentuk pasarnya", pairs: [["Petani cabai di pasar besar", "Persaingan sempurna"], ["Kedai kopi dengan merek masing-masing", "Persaingan monopolistik"], ["Tiga perusahaan seluler besar", "Oligopoli"], ["Satu-satunya penjual listrik di sebuah pulau", "Monopoli"]], why: "Makin sedikit penjualnya, makin bebas mereka menentukan harga." },
        { t: "pick", q: "Kenapa monopoli sering merugikan pembeli?", opts: ["Tidak ada pesaing, jadi harganya bisa dinaikkan", "Barangnya selalu palsu", "Tidak boleh memakai mesin"], why: "Kalau pembeli tidak bisa pindah, tidak ada yang memaksa harga turun atau barangnya jadi lebih baik." },
        { t: "card", title: "Wasit persaingan", art: "gavel", text: ["Di Indonesia, persaingan usaha diawasi KPPU berdasarkan UU Nomor 5 Tahun 1999. Kartel harga dan penyalahgunaan posisi dominan bisa dihukum denda."], tip: "Tidak semua monopoli buruk. Untuk jaringan listrik atau air, satu jaringan lebih efisien daripada dua yang tumpang tindih. Itu disebut monopoli alamiah, dan harganya biasanya diatur negara." },
        { t: "tf", q: "Di pasar dengan ratusan petani cabai, satu petani bisa menaikkan harga sesukanya.", a: false, why: "Pembeli tinggal pindah ke petani sebelah yang menjual cabai yang sama." }
      ] },
    { id: "u29l4", title: "Saat pasar gagal", icon: "triangle-alert",
      goal: "Mengenali kegagalan pasar: eksternalitas, barang publik, dan informasi asimetris.",
      recap: ["Eksternalitas adalah dampak transaksi pada orang yang tidak ikut bertransaksi.", "Barang publik sulit dibiayai pasar karena orang bisa ikut menikmati tanpa membayar (free rider).", "Informasi asimetris bisa merusak pasar, seperti pasar mobil bekas dalam tulisan Akerlof."],
      steps: [
        { t: "card", title: "Pasar tidak selalu benar", art: "triangle-alert", text: ["Pasar bekerja baik kalau harga mencerminkan semua biaya dan manfaat. Kalau tidak, ekonom menyebutnya kegagalan pasar. Contoh paling umum adalah eksternalitas:"], flow: { s: [["factory", "Pabrik membuang limbah ke sungai.", "key"], ["ship", "Nelayan di hilir menanggung kerugiannya, tapi pabrik tidak membayar.", "bad"], ["tag", "Harga barangnya terlalu murah, produksinya terlalu banyak.", "bad"]] } },
        { t: "card", title: "Penumpang gelap", art: "users", text: ["Lampu jalan, mercusuar, dan pertahanan negara dinikmati semua orang, dibayar atau tidak. Ini disebut barang publik."], flow: { s: [["users", "Orang bisa ikut menikmati tanpa membayar. Masalah ini disebut free rider.", "key"], ["store", "Sulit menjualnya lewat pasar.", "bad"], ["receipt", "Karena itu barang publik biasanya dibiayai pajak.", "good"]] } },
        { t: "pick", q: "Mana yang disebut barang publik?", opts: ["Lampu jalan", "Sepiring nasi goreng", "Tiket pesawat"], why: "Semua orang bisa menikmatinya bersama, juga yang tidak ikut membayar." },
        { t: "card", title: "Pasar mobil bekas", art: "truck", text: ["Tahun 1970 George Akerlof menulis The Market for Lemons. Penjual mobil bekas tahu mobilnya bagus atau rusak, pembeli tidak."], flow: { s: [["tag", "Pembeli hanya mau membayar harga rata-rata.", "key"], ["frown", "Pemilik mobil bagus enggan menjual.", "bad"], ["truck", "Yang tersisa di pasar makin banyak mobil buruk. Pasarnya menyusut.", "bad"]] }, tip: "Ini disebut informasi asimetris. Garansi, inspeksi, dan ulasan adalah cara pasar melawannya.", see: "Akerlof menerbitkan The Market for Lemons" },
        { t: "match", q: "Pasangkan masalah dengan namanya", pairs: [["Asap pabrik mengganggu tetangga", "Eksternalitas negatif"], ["Tidak ikut patungan lampu jalan, tapi ikut menikmati", "Free rider"], ["Penjual tahu motornya rusak, pembeli tidak", "Informasi asimetris"]], why: "Di tiga kejadian ini, pasar tidak bisa beres sendiri. Perlu aturan atau cara lain." },
        { t: "tf", q: "Pajak karbon membuat polusi ikut dihitung dalam harga barang.", a: true, why: "Yang mengotori ikut membayar. Sebelumnya, kerugiannya ditanggung orang lain." }
      ] },
    { id: "u29l5", title: "Teori permainan", icon: "puzzle",
      goal: "Memahami dilema tahanan, keseimbangan Nash, dan kenapa kartel sulit bertahan.",
      recap: ["Teori permainan mempelajari keputusan yang hasilnya bergantung pada keputusan orang lain.", "Keseimbangan Nash: tidak ada pemain yang mau mengubah pilihannya sendirian.", "Dilema tahanan menjelaskan perang harga dan kenapa kartel mudah pecah."],
      steps: [
        { t: "card", title: "Keputusan yang saling bergantung", art: "puzzle", text: ["Harga yang tepat untuk tokomu bergantung pada harga toko sebelah. Teori permainan mempelajari keadaan seperti ini."], tip: "Tahun 1950 John Nash menunjukkan bahwa permainan semacam ini selalu punya titik keseimbangan: keadaan ketika tidak ada pemain yang untung kalau mengubah pilihannya sendirian. Itulah keseimbangan Nash.", see: "Nash menerbitkan konsep keseimbangan Nash" },
        { t: "card", title: "Dilema tahanan", art: "lock", text: ["Dua tersangka diperiksa terpisah. Hukumannya bergantung pada pilihan keduanya:"], calc: { h: "Hukuman untuk masing-masing", rows: [["Keduanya diam", "1 tahun", "good"], ["Satu mengaku, satu diam", "bebas / 10 tahun", "", "yang mengaku bebas, yang diam 10 tahun"], ["Keduanya mengaku", "5 tahun", "bad"]] }, post: ["Apa pun pilihan temannya, mengaku selalu lebih menguntungkan bagi diri sendiri. Akhirnya keduanya mengaku dan dihukum 5 tahun, padahal kalau sama-sama diam cukup 1 tahun."] },
        { t: "pick", q: "Dua pom bensin bersebelahan. Harga tinggi menguntungkan keduanya. Tapi yang menurunkan harga sendirian dapat semua pembeli. Apa yang paling mungkin terjadi?", opts: ["Keduanya menurunkan harga, untungnya sama-sama kecil", "Keduanya bertahan di harga tinggi selamanya", "Keduanya tutup"], why: "Ini dilema tahanan. Karena takut kalah, keduanya memilih yang akhirnya merugikan mereka." },
        { t: "card", title: "Kenapa kartel rapuh", art: "handshake", text: ["Kartel adalah kesepakatan para penjual untuk membatasi produksi supaya harga naik."], flow: { s: [["handshake", "Anggota sepakat membatasi produksi. Harga naik.", "key"], ["eye-off", "Setiap anggota tergoda diam-diam memproduksi lebih banyak.", "bad"], ["heart-crack", "Anggota saling curiga, kesepakatan runtuh, harga anjlok.", "bad"]] }, ex: "OPEC berkali-kali menghadapi anggota yang melanggar kuota.", see: "OPEC didirikan" },
        { t: "tf", q: "Keseimbangan Nash selalu hasil yang terbaik untuk semua orang.", a: false, why: "Dua tahanan tadi berakhir di hukuman 5 tahun. Kalau saling percaya, cukup 1 tahun." },
        { t: "order", q: "Dari harga marginal sampai teori permainan. Urutkan dari yang paling lama", items: ["Revolusi marginal: Menger dan Jevons", "Frisch memperkenalkan istilah mikro dan makroekonomi", "Nash menerbitkan konsep keseimbangan Nash", "Akerlof menerbitkan The Market for Lemons"], why: "Revolusi marginal 1871, istilah mikro dan makro dari Ragnar Frisch 1933, keseimbangan Nash 1950, pasar lemon Akerlof 1970." }
      ] }
  ]
});

// ---------------------------------------------------------------- Macroeconomics
window.LEARN2.push({
  id: "u30", title: "Macroeconomics", icon: "globe",
  desc: "Ekonomi dari jauh: permintaan dan penawaran agregat, kebijakan fiskal dan moneter, kurva Phillips, pertumbuhan, dan ekonomi terbuka.",
  lessons: [
    { id: "u30l1", title: "Gambaran besar", icon: "earth",
      goal: "Memahami permintaan agregat, penawaran agregat, dan output gap.",
      recap: ["Permintaan agregat = konsumsi + investasi + belanja pemerintah + ekspor bersih.", "Penawaran agregat adalah kemampuan ekonomi memproduksi barang dan jasa.", "Output gap negatif berarti ekonomi lesu; output gap positif berarti ekonomi kepanasan dan inflasi mengintai."],
      steps: [
        { t: "card", title: "Satu negara, satu pasar raksasa", art: "globe", text: ["Makroekonomi memperlakukan seluruh negara seperti satu pasar raksasa dengan dua sisi:"], vs: { a: ["shopping-cart", "Permintaan agregat", "Total belanja empat pihak: konsumsi rumah tangga, investasi perusahaan, belanja pemerintah, dan ekspor ke pembeli luar negeri."], b: ["factory", "Penawaran agregat", "Berapa banyak barang dan jasa yang bisa diproduksi dengan pekerja, mesin, dan teknologi yang ada."] } },
        { t: "card", title: "Buku yang mengajari dunia", art: "book-open", text: ["Tahun 1948 Paul Samuelson menerbitkan buku teks Economics. Buku ini memperkenalkan generasi mahasiswa pada pembagian mikro dan makro, serta gagasan Keynes tentang permintaan agregat."], post: ["Sampai sekarang hampir semua buku pengantar ekonomi mengikuti susunan yang dipopulerkannya."], see: "Samuelson menerbitkan buku teks Economics" },
        { t: "match", q: "Siapa yang belanja? Pasangkan contohnya", pairs: [["Keluarga membeli motor baru", "Konsumsi"], ["Pabrik membeli mesin baru", "Investasi"], ["Pemerintah membangun jalan", "Belanja pemerintah"], ["Batu bara dijual ke India", "Ekspor"]], why: "Keluarga, perusahaan, pemerintah, dan pembeli dari luar negeri. Jumlah belanja keempatnya itulah permintaan agregat." },
        { t: "card", title: "Output gap", lead: "Output potensial adalah produksi saat pekerja dan mesin dipakai secara wajar.", art: "gauge", text: ["Selisih produksi nyata dengan potensialnya disebut output gap."], vs: { a: ["trending-down", "Negatif", "Banyak pabrik menganggur dan orang sulit mencari kerja."], b: ["flame", "Positif", "Ekonomi bekerja melebihi kemampuannya, harga-harga cenderung naik."] } },
        { t: "pick", q: "Semua orang ingin membeli jauh lebih banyak dari yang bisa dibuat pabrik. Apa risikonya?", opts: ["Harga-harga naik", "Banyak orang kehilangan pekerjaan", "Harga-harga turun"], why: "Uangnya banyak, barangnya terbatas." },
        { t: "tf", q: "Saat resesi, output gap biasanya negatif.", a: true, why: "Pabrik dan pekerja banyak yang menganggur, jadi yang dibuat kurang dari kemampuannya." }
      ] },
    { id: "u30l2", title: "Gas dan rem: fiskal vs moneter", icon: "gauge",
      goal: "Membandingkan kebijakan fiskal dan moneter, serta memahami multiplier dan crowding out.",
      recap: ["Kebijakan fiskal dijalankan pemerintah lewat belanja dan pajak; kebijakan moneter dijalankan bank sentral lewat suku bunga.", "Multiplier: satu rupiah belanja bisa memutar ekonomi lebih dari satu rupiah.", "Crowding out: utang pemerintah yang besar bisa menaikkan bunga dan menyingkirkan investasi swasta."],
      steps: [
        { t: "card", title: "Dua pedal", art: "gauge", text: ["Ekonomi punya dua pedal gas dan rem, dipegang dua pihak berbeda:"], vs: { a: ["building-2", "Kebijakan fiskal", "Pemerintah dan DPR: menaikkan atau menurunkan belanja dan pajak lewat APBN."], b: ["landmark", "Kebijakan moneter", "Bank sentral: suku bunga dan jumlah uang. Di Indonesia, Bank Indonesia lewat BI Rate."] } },
        { t: "match", q: "Fiskal atau moneter?", pairs: [["Bantuan tunai saat pandemi", "Fiskal"], ["BI Rate turun 0,25 persen", "Moneter"], ["Pajak mobil listrik dikurangi", "Fiskal"], ["The Fed menaikkan suku bunga", "Moneter"]], why: "Pajak dan belanja negara: fiskal. Bunga dan jumlah uang: moneter." },
        { t: "card", title: "Efek berantai", art: "repeat", text: ["Satu rupiah belanja awal berputar berkali-kali."], flow: { h: "Membangun jembatan Rp1 miliar", s: [["building-2", "Pemerintah membayar kontraktor.", "key"], ["users", "Kontraktor membayar pekerja."], ["store", "Pekerja belanja di warung."], ["warehouse", "Pemilik warung belanja ke grosir."]] }, tip: "Inilah multiplier yang ditekankan Keynes saat Great Depression: kalau swasta tidak mau belanja, pemerintah bisa memulai putarannya.", see: "Keynes menerbitkan The General Theory" },
        { t: "card", title: "Stabilisator otomatis dan crowding out", art: "scale", text: ["Dua efek samping kebijakan fiskal, satu baik, satu perlu diwaspadai:"], vs: { a: ["shield-check", "Stabilisator otomatis", "Saat resesi, penerimaan pajak turun dan bantuan sosial naik tanpa perlu keputusan baru."], b: ["users-round", "Crowding out", "Pemerintah meminjam sangat banyak, bunga naik, perusahaan swasta batal berinvestasi."] } },
        { t: "pick", q: "Akhir 1970-an harga di Amerika naik sangat cepat. Pedal apa yang diinjak Paul Volcker, kepala bank sentralnya?", opts: ["Rem: suku bunga dinaikkan tajam", "Gas: belanja pemerintah ditambah", "Gas: uang dicetak lebih banyak"], why: "Bunganya sampai sekitar 20 persen. Harga berhenti melonjak, tapi Amerika sempat resesi." },
        { t: "tf", q: "Menurunkan suku bunga adalah kebijakan fiskal.", a: false, why: "Suku bunga diatur bank sentral, jadi itu moneter. Fiskal itu pajak dan belanja pemerintah." }
      ] },
    { id: "u30l3", title: "Pengangguran vs inflasi", icon: "thermometer",
      goal: "Memahami kurva Phillips dan kenapa ia runtuh saat stagflasi.",
      recap: ["Kurva Phillips: pengangguran rendah sering disertai upah dan harga yang naik cepat.", "Hubungan itu tidak stabil; ekspektasi inflasi bisa menggesernya.", "Stagflasi 1970-an menunjukkan inflasi dan pengangguran bisa tinggi bersamaan."],
      steps: [
        { t: "card", title: "Kurva yang terkenal", art: "chart-line", lead: "Saat sedikit orang menganggur, perusahaan berebut pekerja, dan upah naik lebih cepat.", text: ["A. W. Phillips, ekonom Selandia Baru, menemukan pola ini di data Inggris tahun 1958. Namanya kurva Phillips."], vs: { a: ["users", "Pengangguran rendah", "Upah naik cepat."], b: ["users-round", "Pengangguran tinggi", "Upah naik pelan."] }, post: ["Ekonom lain lalu membacanya sebagai menu pilihan: mau pengangguran rendah, terimalah inflasi lebih tinggi."], see: "Kurva Phillips diterbitkan" },
        { t: "pick", q: "Hampir semua orang sudah bekerja. Menurut kurva Phillips, apa yang biasanya terjadi?", opts: ["Gaji dan harga naik lebih cepat", "Harga-harga turun", "Suku bunga jadi nol"], why: "Perusahaan berebut pekerja, jadi gajinya dinaikkan. Biayanya lalu masuk ke harga barang." },
        { t: "card", title: "Menu yang ternyata palsu", art: "circle-x", text: ["Milton Friedman dan Edmund Phelps mengingatkan bahwa pekerja akan menyesuaikan diri."], flow: { s: [["trending-up", "Inflasi terus tinggi.", "key"], ["users", "Pekerja menuntut kenaikan upah lebih besar."], ["repeat", "Pengangguran kembali ke tingkat semula, sementara inflasi tetap tinggi.", "bad"]] }, post: ["Tahun 1970-an membuktikannya. Embargo minyak membuat harga melonjak sementara pengangguran juga naik. Gabungan buruk ini disebut stagflasi."], see: "Embargo minyak 1973" },
        { t: "tf", q: "Stagflasi artinya harga naik cepat dan banyak orang menganggur, dua-duanya sekaligus.", a: true, why: "Stagnasi artinya macet, ditambah inflasi. Kurva Phillips yang lama tidak bisa menjelaskannya." },
        { t: "card", title: "Pelajaran untuk bank sentral", art: "landmark", text: ["Kini bank sentral menjaga ekspektasi inflasi. Kalau masyarakat percaya inflasi akan rendah:"], list: [["store", "Pedagang", "Tidak buru-buru menaikkan harga."], ["users", "Pekerja", "Tidak menuntut kenaikan upah berlebihan."]], tip: "Karena itu Bank Indonesia mengumumkan sasaran inflasi dan berusaha keras agar dipercaya." },
        { t: "blank", q: "Ekonomi lesu dan harga naik cepat, bersamaan. Namanya ___.", opts: ["stagflasi", "subsidi", "monopoli"], why: "Banyak negara mengalaminya di tahun 1970-an." }
      ] },
    { id: "u30l4", title: "Pertumbuhan jangka panjang", icon: "sprout",
      goal: "Memahami model Solow: modal, tenaga kerja, dan teknologi sebagai sumber pertumbuhan.",
      recap: ["Ekonomi tumbuh karena tambahan pekerja, tambahan modal, dan kemajuan teknologi.", "Menambah modal terus-menerus makin lama makin kecil hasil tambahannya.", "Dalam jangka panjang, kenaikan pendapatan per orang terutama datang dari produktivitas dan teknologi."],
      steps: [
        { t: "card", title: "Tiga bahan pertumbuhan", art: "sprout", lead: "Hasil sebuah negara bergantung pada tiga hal: pekerja, alat, dan cara kerja.", text: ["Robert Solow merumuskannya tahun 1956, dan masih diajarkan sampai sekarang."], list: [["users", "Tenaga kerja"], ["factory", "Modal", "Mesin dan jalan."], ["lightbulb", "Teknologi", "Cara kerja yang lebih pintar."]], post: ["Pertanyaannya: mana yang membuat orang makin makmur dalam jangka panjang?"], see: "Solow menerbitkan model pertumbuhan" },
        { t: "card", title: "Hasil yang makin menyusut", art: "tractor", text: ["Menambah modal tanpa ilmu baru makin lama makin kecil hasil tambahannya."], vs: { a: ["tractor", "Traktor pertama di desa", "Melipatgandakan panen."], b: ["tractor", "Traktor kesepuluh", "Menambah jauh lebih sedikit."] }, tip: "Kesimpulan Solow: tabungan dan investasi bisa mempercepat pertumbuhan untuk sementara, tapi kemakmuran yang terus naik hanya datang dari kemajuan teknologi dan produktivitas." },
        { t: "pick", q: "Menurut Solow, apa yang membuat orang makin makmur dalam jangka sangat panjang?", opts: ["Cara kerja yang makin pintar", "Penduduk yang makin banyak", "Uang yang dicetak lebih banyak"], why: "Menambah alat lama-lama tidak banyak membantu. Ide baru selalu bisa ditambah." },
        { t: "card", title: "Mengejar ketertinggalan", lead: "Menurut model Solow, negara miskin bisa tumbuh lebih cepat.", art: "route", text: ["Alasannya, tambahan modal di negara miskin masih sangat produktif. Korea Selatan dan Tiongkok tumbuh pesat sambil mengejar teknologi negara maju."], tip: "Tapi mengejar tidak otomatis. Banyak negara terjebak di pendapatan menengah karena pendidikan, institusi, atau inovasinya tidak ikut naik.", see: "Deng Xiaoping membuka ekonomi Tiongkok" },
        { t: "tf", q: "Kalau mesinnya terus ditambah, ekonomi akan tumbuh tanpa batas walau tidak ada ide baru.", a: false, why: "Oven kesepuluh hampir tidak terpakai. Yang dibutuhkan resep baru." },
        { t: "blank", q: "Banyaknya hasil yang dibuat satu orang dalam satu jam disebut ___.", opts: ["produktivitas", "inflasi", "subsidi"], why: "Kalau hasil per jam naik, gaji bisa naik tanpa membuat harga ikut naik." }
      ] },
    { id: "u30l5", title: "Ekonomi terbuka", icon: "ship",
      goal: "Membaca neraca pembayaran dan memahami trilema kebijakan ekonomi terbuka.",
      recap: ["Neraca pembayaran mencatat semua aliran uang antara satu negara dan dunia.", "Transaksi berjalan mencatat dagang barang, jasa, dan pendapatan; neraca modal dan finansial mencatat investasi dan pinjaman.", "Trilema: kurs tetap, aliran modal bebas, dan suku bunga mandiri tidak bisa didapat ketiganya sekaligus."],
      steps: [
        { t: "card", title: "Buku kas sebuah negara", art: "notebook-text", text: ["Neraca pembayaran mencatat semua uang yang masuk dan keluar dari sebuah negara. Isinya dua bagian:"], vs: { a: ["ship", "Transaksi berjalan", "Ekspor-impor barang dan jasa, bunga dan dividen, serta kiriman uang pekerja migran."], b: ["landmark", "Neraca modal dan finansial", "Investasi pabrik, pembelian saham dan obligasi, serta pinjaman."] } },
        { t: "match", q: "Masuk bagian mana di neraca pembayaran?", pairs: [["Sawit dijual ke India", "Transaksi berjalan"], ["Orang asing membangun pabrik di sini", "Neraca finansial"], ["Pekerja di luar negeri mengirim uang ke rumah", "Transaksi berjalan"], ["Orang asing membeli obligasi negara", "Neraca finansial"]], why: "Jual beli dan kiriman uang masuk transaksi berjalan. Investasi dan pinjaman masuk neraca finansial." },
        { t: "card", title: "Defisit yang perlu ditambal", art: "triangle-alert", text: ["Kalau transaksi berjalan defisit, negara harus menambalnya dengan modal asing yang masuk. Selama investor percaya, tidak masalah."], flow: { h: "Saat modal mendadak pergi", s: [["plane", "1997: modal kabur dari Asia Tenggara.", "bad"], ["trending-down", "Kurs runtuh.", "bad"], ["siren", "Krisis menjalar.", "bad"]] }, see: "Krisis Asia dimulai di Thailand" },
        { t: "card", title: "Trilema", art: "split", text: ["Negara ingin tiga hal, tapi ekonomi terbuka hanya bisa memilih dua:"], list: [["lock", "Kurs yang stabil"], ["plane", "Aliran modal yang bebas"], ["percent", "Suku bunga yang diatur sendiri"]], vs: { a: ["flag", "Hong Kong", "Mematok kurs dan membiarkan modal bebas, jadi bunganya mengikuti Amerika."], b: ["flag", "Indonesia", "Membiarkan rupiah mengambang supaya Bank Indonesia bisa mengatur bunga sendiri."] } },
        { t: "pick", q: "Sebuah negara menjaga uangnya tetap sama terhadap dolar, dan uang bebas keluar masuk. Apa yang harus dilepas?", opts: ["Kebebasan mengatur suku bunganya sendiri", "Menjual barang ke luar negeri", "Memungut pajak"], why: "Kalau bunganya jauh di bawah Amerika, orang memindahkan uangnya. Jadi bunganya harus ikut Amerika." },
        { t: "order", q: "Para pemikir makro. Urutkan dari yang paling lama", items: ["Keynes menerbitkan The General Theory", "Samuelson menerbitkan buku teks Economics", "Solow menerbitkan model pertumbuhan", "Kurva Phillips diterbitkan", "Volcker menaikkan suku bunga"], why: "Keynes 1936, Samuelson 1948, Solow 1956, kurva Phillips 1958, Volcker 1979." }
      ] }
  ]
});

// ---------------------------------------------------------------- Tax System Deep Dive
window.LEARN2.push({
  id: "u31", title: "Tax System Deep Dive", icon: "landmark",
  desc: "Sejarah pajak, pajak pusat dan daerah, pajak UMKM, keadilan pajak, dan perang pajak antarnegara.",
  lessons: [
    { id: "u31l1", title: "Sejarah pajak", icon: "scroll-text",
      goal: "Menelusuri bagaimana pajak membentuk sejarah, dari Boston sampai Hindia Belanda.",
      recap: ["Pajak tanpa persetujuan rakyat memicu perlawanan, seperti Boston Tea Party.", "Pajak penghasilan modern lahir untuk membiayai perang.", "Di Hindia Belanda, pungutan kolonial seperti sewa tanah dan Tanam Paksa menguras rakyat."],
      steps: [
        { t: "card", title: "No taxation without representation", art: "vote", text: ["Penduduk koloni Amerika menolak dipajaki parlemen Inggris yang tidak mewakili mereka."], flow: { s: [["ship", "16 Desember 1773: mereka membuang muatan teh East India Company ke pelabuhan Boston.", "key"], ["flag", "Peristiwa ini menjadi salah satu pemicu Revolusi Amerika."]] }, tip: "Prinsipnya bertahan sampai sekarang: pajak harus disetujui wakil rakyat. Di Indonesia, pajak ditetapkan dengan undang-undang bersama DPR.", see: "Boston Tea Party" },
        { t: "card", title: "Pajak penghasilan untuk perang", art: "swords", text: ["Pajak penghasilan modern lahir dari kebutuhan membiayai perang."], flow: { s: [["swords", "1799: Perdana Menteri Inggris William Pitt the Younger memungutnya untuk membiayai perang melawan Prancis.", "key"], ["scroll-text", "3 Februari 1913: Amandemen ke-16 diratifikasi. Amerika baru bisa memungut pajak penghasilan secara permanen."]] }, see: "Pitt memperkenalkan pajak penghasilan" },
        { t: "pick", q: "Untuk apa Inggris pertama kali memungut pajak penghasilan?", opts: ["Membayar perang melawan Prancis", "Membangun jalan kereta", "Membuat sekolah gratis"], why: "Perang itu mahal, dan pajak yang lama tidak cukup." },
        { t: "card", title: "Pajak di tanah jajahan", art: "wheat", text: ["Dua pungutan yang menguras petani Jawa:"], list: [["landmark", "Sewa tanah (landrente)", "Diperkenalkan Raffles saat Inggris menguasai Jawa. Petani membayar pungutan atas tanah yang dianggap milik penguasa."], ["sprout", "Tanam Paksa", "Di masa Belanda, petani wajib menanam tanaman ekspor untuk pemerintah kolonial. Rakyat terkuras, kas Belanda terisi."]], see: "Tanam Paksa (Cultuurstelsel) dimulai" },
        { t: "tf", q: "\"No taxation without representation\" artinya pajak harus disetujui wakil rakyat.", a: true, why: "Karena itu di Indonesia pajak ditetapkan lewat undang-undang yang dibahas DPR." },
        { t: "order", q: "Pajak yang mengubah sejarah. Urutkan dari yang paling lama", items: ["Boston Tea Party", "Pitt memperkenalkan pajak penghasilan", "Tanam Paksa (Cultuurstelsel) dimulai", "Amandemen ke-16: Amerika memungut pajak penghasilan"], why: "Boston Tea Party 1773, pajak penghasilan Pitt 1799, Tanam Paksa 1830, pajak penghasilan Amerika 1913. Pajak bisa memicu pemberontakan, membiayai perang, dan memeras tanah jajahan." }
      ] },
    { id: "u31l2", title: "Pajak pusat dan daerah", icon: "map",
      goal: "Membedakan pajak yang dipungut pemerintah pusat dan pemerintah daerah.",
      recap: ["Pajak pusat dipungut Direktorat Jenderal Pajak serta Bea dan Cukai: PPh, PPN, PPnBM, bea masuk, cukai.", "Pajak daerah dipungut provinsi dan kabupaten/kota: pajak kendaraan, PBB, BPHTB, pajak restoran dan hotel.", "Pajak pusat masuk APBN; pajak daerah masuk APBD."],
      steps: [
        { t: "card", title: "Dua kasir negara", art: "landmark", text: ["Pajak dipungut dua tingkat pemerintahan, dan masuk ke kas yang berbeda:"], vs: { a: ["landmark", "Pajak pusat → APBN", "Dipungut Kementerian Keuangan, misalnya pajak penghasilan (PPh), PPN, dan cukai rokok."], b: ["map", "Pajak daerah → APBD", "Dipungut provinsi dan kabupaten/kota, untuk jalan daerah, puskesmas, dan sekolah."] } },
        { t: "card", title: "Pajak daerah yang sering kamu temui", art: "map-pin", text: ["Pajak daerah lebih dekat dengan keseharianmu daripada yang kamu kira:"], list: [["truck", "PKB dan bea balik nama kendaraan", "Dipungut provinsi. Itulah yang kamu bayar saat memperpanjang STNK."], ["house", "PBB rumah dan tanah, BPHTB", "Dipungut kabupaten/kota. BPHTB dibayar saat membeli properti."], ["receipt", "Pajak makanan, minuman, dan hotel", "Yang tercantum di struk restoran."]] },
        { t: "match", q: "Pajak pusat atau pajak daerah?", pairs: [["Pajak dari gaji", "Pajak pusat"], ["Pajak motor tiap tahun", "Pajak daerah"], ["Cukai rokok", "Pajak pusat"], ["Pajak rumah dan tanah", "Pajak daerah"]], why: "Pajak daerah dipakai di daerahmu sendiri, misalnya untuk jalan dan puskesmas." },
        { t: "pick", q: "Kamu membeli rumah. Pajak daerah apa yang dibayar pembeli?", opts: ["BPHTB", "PPN", "Cukai"], why: "BPHTB dibayar sekali saat membeli rumah atau tanah, ke kabupaten atau kota." },
        { t: "card", title: "Barang mewah dan barang impor", art: "crown", text: ["Selain PPN, ada pungutan khusus untuk barang tertentu:"], list: [["crown", "PPnBM", "Untuk barang yang dianggap mewah, seperti mobil. Tarifnya bisa diturunkan untuk mendorong industri, misalnya insentif untuk mobil listrik."], ["ship", "Bea masuk", "Untuk barang impor di pelabuhan atau bandara. Melindungi industri dalam negeri sekaligus menambah penerimaan."]], see: "Insentif PPN mobil listrik" },
        { t: "tf", q: "Pajak motor yang kamu bayar masuk ke pemerintah pusat.", a: false, why: "Masuknya ke provinsimu." }
      ] },
    { id: "u31l3", title: "Pajak UMKM", icon: "store",
      goal: "Menghitung pajak final UMKM 0,5 persen dan memahami batas omzetnya.",
      recap: ["UMKM dengan omzet sampai Rp4,8 miliar setahun bisa memakai PPh final 0,5 persen dari omzet.", "Untuk orang pribadi, omzet sampai Rp500 juta setahun tidak kena pajak.", "Tarif final dipakai dalam jangka waktu terbatas; setelah itu wajib memakai pembukuan dan tarif umum."],
      steps: [
        { t: "card", title: "Pajak dari omzet", art: "store", text: ["Usaha kecil boleh membayar pajak dengan cara sederhana: 0,5 persen dari omzet, yaitu semua hasil penjualan. Alasannya, banyak pedagang tidak punya pembukuan rapi untuk menghitung laba. Aturannya PP Nomor 55 Tahun 2022."], list: [["wallet", "Syarat", "Omzet tidak lebih dari Rp4,8 miliar setahun."], ["triangle-alert", "Yang dihitung omzet, bukan laba", "Pajaknya tetap ada walaupun usahanya rugi."]] },
        { t: "card", title: "Rp500 juta pertama bebas", lead: "Pengusaha perorangan tidak kena pajak untuk omzet sampai Rp500 juta setahun.", art: "badge-check", text: ["Aturannya berlaku sejak UU HPP. Yang kena 0,5 persen hanya bagian di atasnya."], calc: { h: "Omzet Rp800 juta setahun", rows: [["Rp500 juta pertama", "bebas", "good"], ["Sisanya", "Rp300 juta"], ["Rp300 juta × 0,5%", "Rp1,5 juta setahun", "sum"]] }, post: ["Tarif final ini ada batas waktunya: 7 tahun untuk orang pribadi, lebih singkat untuk badan usaha seperti PT. Setelah itu usaha harus memakai pembukuan dan tarif umum."] },
        { t: "pick", q: "Hasil jualan seorang pengusaha Rp1 miliar setahun. Berapa pajak UMKM-nya?", opts: ["Rp2,5 juta", "Rp5 juta", "Rp0"], why: "Rp500 juta pertama bebas. Sisanya Rp500 juta x 0,5% = Rp2,5 juta." },
        { t: "tf", q: "Usaha yang sedang rugi tidak perlu membayar pajak UMKM 0,5 persen.", a: false, why: "Yang dihitung hasil jualannya, bukan untungnya. Jadi saat rugi pun tetap bisa kena." },
        { t: "card", title: "Kenapa UMKM penting dipajaki dengan ringan", art: "store", text: ["UMKM menyerap sebagian besar tenaga kerja Indonesia. Aturan yang sederhana dan ringan mengajak mereka masuk sistem pajak, sehingga:"], list: [["landmark", "Lebih mudah mendapat kredit bank"], ["handshake", "Bisa ikut pengadaan"]], tip: "Coba angkamu sendiri di kalkulator pajak bagian Tax, mode UMKM. Aturan bisa berubah, jadi selalu cek pajak.go.id." },
        { t: "blank", q: "PPh final UMKM dihitung dari ___, bukan dari laba.", opts: ["omzet", "aset", "modal"], why: "Omzet atau peredaran bruto adalah total penjualan sebelum dikurangi biaya." }
      ] },
    { id: "u31l4", title: "Adil atau tidak", icon: "scale",
      goal: "Membedakan pajak progresif, proporsional, dan regresif, serta penghindaran dan penggelapan pajak.",
      recap: ["Progresif: tarif naik mengikuti penghasilan. Proporsional: tarif sama. Regresif: beban terasa lebih berat bagi yang miskin.", "Penghindaran pajak memanfaatkan celah legal; penggelapan pajak melanggar hukum.", "Tax amnesty memberi kesempatan melaporkan harta tersembunyi dengan tebusan ringan."],
      steps: [
        { t: "card", title: "Tiga bentuk beban", art: "scale", text: ["Pajak dibedakan dari siapa yang paling merasakan bebannya:"], list: [["trending-up", "Progresif", "Tarif lebih tinggi untuk penghasilan lebih tinggi, seperti PPh orang pribadi."], ["equal", "Proporsional", "Tarif sama untuk semua, seperti PPh final UMKM."], ["trending-down", "Regresif", "Terasa lebih berat bagi yang berpenghasilan rendah. PPN cenderung begitu: orang miskin membelanjakan hampir seluruh penghasilannya, orang kaya menabung sebagian."]] },
        { t: "match", q: "Pasangkan pajak dengan bentuknya", pairs: [["Makin besar gajinya, makin besar persennya", "Progresif"], ["Persennya sama untuk semua", "Proporsional"], ["Terasa paling berat bagi yang miskin", "Regresif"]], why: "Lihat siapa yang paling merasakan bebannya, bukan cuma angkanya." },
        { t: "pick", q: "Kenapa PPN terasa lebih berat bagi orang miskin?", opts: ["Hampir semua uangnya habis untuk belanja", "Orang kaya membayar persen yang lebih kecil", "Hanya orang miskin yang membayarnya"], why: "Persennya sama, tapi hampir seluruh uangnya kena. Karena itu kebutuhan pokok bebas PPN." },
        { t: "card", title: "Menghindar vs menggelapkan", art: "gavel", text: ["Dua istilah yang mirip, tapi akibat hukumnya sangat berbeda."], vs: { a: ["split", "Tax avoidance", "Penghindaran pajak: memanfaatkan celah aturan, misalnya memindahkan laba ke negara bertarif rendah. Legal, tapi sering dianggap tidak etis."], b: ["gavel", "Tax evasion", "Penggelapan pajak: menyembunyikan penghasilan atau memalsukan laporan. Ini tindak pidana."] } },
        { t: "card", title: "Pengampunan pajak", lead: "Tahun 2016, tax amnesty menghapus sanksi harta tersembunyi dengan tebusan ringan.", art: "scale", text: ["Wajib pajak boleh melaporkan harta yang selama ini disembunyikan, membayar uang tebusan, lalu sanksinya dihapus."], vs: { a: ["smile", "Kata pendukungnya", "Cara cepat memperluas basis pajak."], b: ["frown", "Kata pengkritiknya", "Pengampunan berulang mengajari orang untuk menunggu amnesti berikutnya."] }, see: "Tax amnesty Indonesia" },
        { t: "tf", q: "Memindahkan untung ke negara berpajak rendah lewat celah aturan disebut penggelapan pajak.", a: false, why: "Itu penghindaran pajak. Penggelapan artinya berbohong soal penghasilan, dan itu melanggar hukum." }
      ] },
    { id: "u31l5", title: "Perang pajak antarnegara", icon: "globe",
      goal: "Memahami transfer pricing, tax haven, dan pajak minimum global 15 persen.",
      recap: ["Perusahaan multinasional bisa memindahkan laba lewat harga transaksi antar-anak usaha (transfer pricing).", "Negara bersaing menurunkan tarif pajak perusahaan untuk menarik investasi.", "Kesepakatan Oktober 2021 menetapkan pajak minimum global 15 persen untuk perusahaan multinasional besar."],
      steps: [
        { t: "card", title: "Laba yang berpindah", art: "arrow-left-right", text: ["Perusahaan multinasional punya anak usaha di banyak negara."], flow: { s: [["building-2", "Anak usaha di negara bertarif tinggi 'membeli' merek, paten, atau jasa dari anak usaha di negara bertarif rendah, dengan harga mahal.", "key"], ["plane", "Laba seolah-olah muncul di negara bertarif rendah.", "bad"]] }, tip: "Praktik menetapkan harga antar-anak usaha ini disebut transfer pricing, dan otoritas pajak memeriksanya dengan ketat." },
        { t: "card", title: "Balapan ke bawah", art: "trending-down", text: ["Untuk menarik investasi, banyak negara berlomba menurunkan tarif pajak perusahaan. Beberapa wilayah kecil menawarkan pajak nyaris nol dan kerahasiaan, sehingga disebut tax haven."], tip: "Kalau semua negara terus memotong tarif, tidak ada yang menang: penerimaan menyusut, sementara beban pajak bergeser ke pekerja dan konsumen." },
        { t: "pick", q: "Kenapa perusahaan raksasa menaruh mereknya di kantor negara berpajak rendah?", opts: ["Supaya untungnya tercatat di sana", "Karena merek hanya diakui di sana", "Supaya barangnya lebih murah"], why: "Kantor lain harus membayar mahal untuk memakai merek itu. Untungnya pun pindah ke sana." },
        { t: "card", title: "Lantai pajak global", lead: "Tahun 2021, 137 negara sepakat pajak minimum global 15 persen.", art: "earth", text: ["Kesepakatan 8 Oktober 2021 itu dibuat dalam Inclusive Framework OECD/G20, dan berlaku untuk perusahaan multinasional besar."], flow: { s: [["percent", "Laba perusahaan dikenai pajak di bawah 15 persen di suatu negara.", "key"], ["landmark", "Negara lain boleh memungut kekurangannya."], ["shield-check", "Tujuannya menghentikan balapan ke bawah.", "good"]] }, see: "Kesepakatan pajak minimum global 15 persen" },
        { t: "tf", q: "Pajak minimum 15 persen dibuat supaya memindahkan untung ke negara berpajak rendah tidak lagi menarik.", a: true, why: "Kalau di mana pun kena sedikitnya 15 persen, memindahkannya tidak banyak gunanya." },
        { t: "order", q: "Pajak dari abad ke abad. Urutkan dari yang paling lama", items: ["Amandemen ke-16: Amerika memungut pajak penghasilan", "Reagan memangkas pajak besar-besaran", "Tax amnesty Indonesia", "Kesepakatan pajak minimum global 15 persen"], why: "Pajak penghasilan Amerika 1913, potongan pajak Reagan 1981, tax amnesty Indonesia 2016, pajak minimum global 2021." }
      ] }
  ]
});

// ---------------------------------------------------------------- kenapa penting + level unit
// why: satu-dua kalimat yang menjawab "buat apa aku belajar ini?" dengan contoh sehari-hari.
window.LEARN_WHY = {
  u0l1: "Setiap hari kamu memilih: uang jajan dipakai untuk apa, waktu dipakai untuk apa. Ekonomi belajar soal memilih, jadi kita mulai dari sini.",
  u0l2: "Setiap pilihan ada harganya, walau tidak selalu berupa uang. Kalau kamu bisa melihatnya, memilih jadi lebih mudah.",
  u0l3: "Kata ekonomi muncul di berita setiap hari. Ternyata artinya dekat sekali: mengurus rumah.",
  u15l1: "Kamu sudah tahu kenapa cabai bisa mahal. Sekarang kenalan dengan dua pihak yang menarik harganya.",
  u15l2: "Harga murah kedengarannya enak. Tapi kalau dipaksa, barangnya bisa hilang dari rak.",
  u15l3: "Kalau penjualnya cuma satu, ia bebas memasang harga. Itu sebabnya saingan bagus untuk pembeli.",
  u29l1: "Keputusan sehari-hari jarang 'semua atau tidak sama sekali', tapi 'tambah sedikit lagi atau berhenti'. Cara berpikir ini membantumu berhenti di waktu yang tepat, termasuk berhenti mempertahankan kerugian.",
  u29l2: "Mau buka usaha kecil? Kamu perlu tahu berapa yang harus terjual supaya tidak rugi. Pelajaran ini memberi rumus sederhananya.",
  u29l3: "Bentuk pasar menentukan apakah kamu mendapat harga murah atau dipaksa membayar mahal. Ini juga alasan negara punya wasit persaingan usaha.",
  u29l4: "Pasar bebas tidak selalu benar: polusi, jalan rusak, dan barang bekas yang ternyata cacat adalah contohnya. Di sinilah peran negara dan aturan masuk akal.",
  u29l5: "Banyak keputusan bergantung pada apa yang dilakukan orang lain, dari perang harga sampai kerja kelompok. Teori permainan membantumu membaca langkah lawan.",
  u16l1: "Setiap negara harus menjawab pertanyaan yang sama: membuat apa, bagaimana, dan untuk siapa. Jawabannya menentukan hidupmu, dari harga beras sampai siapa yang boleh punya pabrik.",
  u16l2: "Kata kapitalis, sosialis, dan komunis sering dipakai sebagai ejekan politik. Setelah pelajaran ini kamu tahu arti sebenarnya dan bisa menilai sendiri.",
  u16l3: "Indonesia bukan kapitalis murni dan bukan komunis. Memahami Pasal 33 menjelaskan kenapa ada BUMN, subsidi, dan koperasi di sekitarmu.",
  u1l1: "Uang itu buatan manusia. Dulu tidak ada. Kalau tahu kenapa uang dibuat, kamu tahu kenapa uang berharga.",
  u1l2: "Selembar kertas bisa membeli sepiring nasi. Aneh, kan? Ini cerita bagaimana kertas menjadi uang.",
  u1l3: "Sekarang orang membayar pakai HP. Uangnya ke mana? Ternyata cuma angkanya yang pindah.",
  u2l1: "Uang di bank tidak tidur di lemari besi. Kalau tahu ke mana uangnya pergi, kamu tahu kenapa bank ada.",
  u2l2: "Bank bisa jatuh dalam hitungan hari kalau semua orang panik. Kalau tahu sebabnya, kamu bisa tetap tenang.",
  u2l3: "Ada yang menjaga tabunganmu dan ada yang mengawasi bank. Kenalan dulu dengan keduanya.",
  u3l1: "Kenapa bakso makin mahal tiap tahun? Kita ingat lagi inflasi, lalu cari penyebabnya.",
  u3l2: "Pernah ada negara yang uangnya begitu banyak sampai dibawa pakai keranjang untuk membeli roti.",
  u3l3: "Saat Bank Indonesia mengubah bunga, cicilan dan tabungan ikut berubah. Ini sebabnya.",
  u17l1: "\"Ekonomi tumbuh 5 persen.\" Apanya yang tumbuh? Yang dimaksud adalah PDB.",
  u17l2: "Saat resesi, lebih banyak orang kehilangan kerja. Ini cara mengenalinya.",
  u17l3: "Angka penganggurannya rendah, tapi banyak orang tetap susah. Kok bisa?",
  u30l1: "Saat ekonomi lesu atau kepanasan, harga dan lowongan kerja ikut berubah. Gambaran besar ini membantumu memahami berita ekonomi tanpa bingung.",
  u30l2: "Bansos, potongan pajak, dan naik-turunnya bunga KPR adalah hasil dua 'pedal' ekonomi. Kamu jadi tahu siapa memegang pedal yang mana.",
  u30l3: "Kenapa bank sentral rela membuat ekonomi melambat demi menekan inflasi? Jawabannya ada di hubungan pengangguran dan harga.",
  u30l4: "Kenapa sebagian negara jadi kaya dan yang lain tidak? Jawabannya menentukan masa depan gaji generasimu.",
  u30l5: "Rupiah melemah, investor asing kabur, harga barang impor naik: semuanya terhubung. Pelajaran ini menunjukkan benang merahnya.",
  u4l1: "Harga HP, tiket pesawat, dan bensin ikut berubah saat harga dolar berubah.",
  u4l2: "Dulu harga dolar dijaga pemerintah, sekarang bebas bergerak. Bedanya terasa sampai ke dompet.",
  u4l3: "Tahun 1998 harga melonjak, bank tutup, dan presiden turun. Awalnya dari harga dolar.",
  u18l1: "Lihat barang di sekitarmu. Hampir semuanya melibatkan negara lain.",
  u18l2: "Kalau sebuah negara memajaki barang dari luar, siapa yang membayar? Jawabannya sering mengejutkan.",
  u18l3: "HP di tanganmu dibuat oleh banyak negara. Satu saja terganggu, semuanya ikut lambat.",
  u5l1: "Orang sering bicara soal saham. Sebenarnya itu cuma potongan kecil dari sebuah perusahaan.",
  u5l2: "Tiap generasi punya demamnya sendiri: tulip, internet, kripto. Tandanya selalu mirip.",
  u5l3: "Investor paling terkenal ternyata memakai cara yang sederhana. Yang susah adalah sabarnya.",
  u19l1: "Sebelum membeli saham, kamu perlu tahu perusahaannya benar-benar untung atau tidak. Laporan laba rugi adalah tempat jawabannya.",
  u19l2: "Perusahaan yang terlihat untung bisa bangkrut karena kehabisan uang tunai. Neraca dan arus kas menunjukkan kesehatan yang sebenarnya.",
  u19l3: "Saham bagus belum tentu layak dibeli kalau harganya terlalu mahal. Rasio sederhana ini membantumu menilai mahal atau murah.",
  u13l1: "\"IHSG turun\" ada di berita tiap hari. Kita mulai dari asal-usul pasarnya.",
  u13l2: "Obligasi kelihatan tenang. Tapi harganya pun bisa naik turun, dan ada sebabnya.",
  u13l3: "\"Tempat parkir uang yang aman\" sering muncul di iklan. Aman, tapi bukan berarti tidak bisa goyah.",
  u20l1: "Kamu sudah tahu: untung besar, risikonya besar. Sekarang kita ukur seberapa besar.",
  u20l2: "Kalau semua uangmu di satu tempat dan tempat itu jatuh, habis semuanya. Untung ada cara mudah mencegahnya.",
  u20l3: "Ada cara menaruh uang yang murah, sederhana, dan tidak perlu menebak-nebak harga.",
  u21l1: "Otak kita suka menipu, apalagi soal uang. Kalau tahu triknya, kamu lebih susah tertipu.",
  u21l2: "Semua teman beli saham yang sama, dan kamu takut ketinggalan. Rasa itu ada namanya, dan ada yang memanfaatkannya.",
  u21l3: "Rencana sederhana yang ditaati lebih kuat daripada rencana hebat yang ditinggal saat panik.",
  u6l1: "Sekolah, jalan, dan bensin murah dibayar dari satu tempat: uang negara.",
  u6l4: "Negara juga meminjam uang, bahkan dari orang biasa. Caranya mirip meminjam ke teman.",
  u6l2: "Utang negara sering jadi bahan ribut. Padahal yang penting satu: sanggup membayar atau tidak.",
  u6l3: "Punya banyak minyak kedengarannya enak. Tapi bagaimana kalau harganya tiba-tiba jatuh?",
  u23l1: "Tidak ada yang suka membayar pajak. Tapi tanpa pajak, tidak ada jalan dan sekolah umum.",
  u23l2: "Begitu bekerja, sebagian gaji dipotong untuk pajak. Hitungannya tidak seseram kelihatannya.",
  u23l3: "Lihat struk belanjamu: ada pajak di sana. Uang yang kamu simpan pun ada pajaknya.",
  u31l1: "Pajak pernah memicu revolusi dan membiayai perang. Sejarahnya menjelaskan kenapa sekarang pajak harus disetujui wakil rakyat.",
  u31l2: "Pajak kendaraan, PBB rumah, dan pajak restoran dibayar ke pemerintah daerah, bukan pusat. Kamu jadi tahu uangmu masuk ke kas yang mana.",
  u31l3: "Jutaan orang Indonesia punya usaha kecil. Kalau kamu berjualan, aturan pajak UMKM menentukan berapa yang harus disetor.",
  u31l4: "Apakah semua orang membayar pajak secara adil? Pelajaran ini memberi alat untuk menilai sendiri, termasuk beda menghindar dan menggelapkan pajak.",
  u31l5: "Perusahaan raksasa bisa membayar pajak lebih kecil dari warung di dekat rumahmu. Pelajaran ini menjelaskan caranya dan upaya dunia menghentikannya.",
  u7l1: "Orang tuamu mungkin masih ingat tahun 1998: harga melonjak, bank tutup. Ini urutannya.",
  u7l2: "Orang di Amerika tidak sanggup membayar rumahnya, dan bursa di Jakarta ikut berhenti. Kok bisa?",
  u7l3: "Kamu mungkin ingat 2020: sekolah tutup, jalanan sepi. Ekonomi pun ikut berhenti.",
  u8l1: "Negara pun bisa bilang \"maaf, aku tidak bisa bayar utangku\". Yang paling susah biasanya rakyatnya.",
  u8l2: "Dengan utang, usaha bisa cepat besar. Dengan utang juga, usaha bisa cepat jatuh.",
  u8l3: "Obligasi dan bunga itu seperti dua anak di jungkat-jungkit. Satu naik, satu turun.",
  u22l1: "Bank sentral mengatur nilai uang di dompetmu. Sejarahnya menjelaskan kenapa lembaga ini begitu berkuasa.",
  u22l2: "Satu keputusan BI Rate bisa mengubah cicilan rumah, bunga deposito, dan harga saham. Pelajaran ini menelusuri jalurnya.",
  u22l3: "Bank sentral pernah 'mencetak uang' dalam jumlah raksasa. Kamu perlu tahu kenapa, dan kenapa politisi tidak boleh mengendalikannya.",
  u9l1: "Minyak goreng di dapurmu ikut harga dunia. Itu sebabnya bisa tiba-tiba mahal atau hilang dari toko.",
  u9l2: "Batu bara membuat banyak orang kaya, dan juga membuat polusi. Harganya naik turun dengan tajam.",
  u9l3: "Nikel dari Indonesia ada di baterai mobil listrik. Tapi kenapa batunya dilarang dijual mentah?",
  u24l1: "Asap pabrik dan sampah plastik punya biaya yang tidak tercantum di label harga. Pelajaran ini menjelaskan siapa yang akhirnya membayar.",
  u24l2: "Dunia sedang beralih dari batu bara dan minyak. Cara memberi harga pada karbon akan memengaruhi tagihan listrik dan pekerjaanmu.",
  u24l3: "Banyak produk mengaku 'hijau'. Pelajaran ini membantumu membedakan yang sungguhan dari yang sekadar pemasaran.",
  u10l1: "Sakit, HP rusak, atau kehilangan pekerjaan bisa terjadi kapan saja. Uang jaga-jaga membuatmu tetap tenang.",
  u10l2: "Uang bisa tumbuh diam-diam, bisa juga menyusut diam-diam. Satu angka membantumu menghitung keduanya.",
  u10l3: "Setiap tahun banyak orang kehilangan tabungannya karena ditipu. Kalau tahu tandanya, kamu bisa menghindar.",
  u25l1: "Kartu kredit dan paylater membuat belanja terasa ringan. Beratnya datang belakangan.",
  u25l2: "\"Cuma 1 persen sebulan\" kedengarannya murah. Kadang aslinya hampir dua kali lipat.",
  u25l3: "Sudah terlanjur punya utang? Tenang. Ada urutan untuk keluar dari sana.",
  u26l1: "Hampir semua orang sekarang membayar lewat HP. Tapi uang di HP tidak semuanya sama.",
  u26l2: "Kripto bisa membuat orang kaya mendadak atau kehilangan semuanya. Pahami teknologinya sebelum tergoda harganya.",
  u26l3: "Bank sentral di banyak negara sedang menyiapkan uang digital sendiri, termasuk rupiah digital. Ini bisa mengubah cara kamu menyimpan uang.",
  u14l1: "Hedge fund sering disebut di berita krisis. Pelajaran ini menjelaskan siapa mereka dan kenapa tidak cocok untuk sembarang orang.",
  u14l2: "Startup seperti Gojek dan Tokopedia tumbuh dari uang investor awal. Kamu jadi paham cara startup dibiayai, dan kenapa banyak yang gagal.",
  u14l3: "Orang kaya sering menyimpan harta lewat trust. Ini juga asal kata antitrust dalam aturan persaingan usaha.",
  u12l1: "Banyak perusahaan besar dimiliki investor yang tidak terlihat di bursa. Pelajaran ini membuka dunia private equity.",
  u12l2: "Utang bisa melipatgandakan untung, tapi juga rugi. Contoh leveraged buyout menunjukkan pelajaran yang berlaku juga untuk keuangan pribadi.",
  u12l3: "Pinjaman di luar bank tumbuh sangat cepat. Kamu perlu tahu dari mana uangnya dan siapa yang menanggung risikonya.",
  u11l1: "Gagasan para pemikir lama masih memengaruhi kebijakan hari ini. Pelajaran ini menunjukkan dari mana perdebatan ekonomi bermula.",
  u11l2: "Marx, Keynes, dan para ekonom marginal masih dikutip politisi sampai sekarang. Kenali gagasan aslinya supaya tidak mudah dibohongi.",
  u11l3: "Ternyata manusia tidak selalu rasional saat mengatur uang. Temuan ini mengubah cara kita menabung dan berinvestasi.",
  u27l1: "Ekonomi yang tumbuh belum tentu dinikmati semua orang. Angka kemiskinan dan ketimpangan menunjukkan siapa yang tertinggal.",
  u27l2: "Kenapa sebagian negara kaya dan yang lain tidak? Jawabannya menentukan apa yang perlu dilakukan Indonesia.",
  u27l3: "Indonesia punya target menjadi negara maju tahun 2045. Generasimulah yang akan menentukan apakah target itu tercapai.",
  u28l1: "Setiap teknologi baru membuat orang takut kehilangan pekerjaan. Sejarah menunjukkan apa yang biasanya terjadi.",
  u28l2: "AI generatif sudah bisa menulis, menggambar, dan membuat kode. Kamu perlu tahu pekerjaan mana yang paling terdampak.",
  u28l3: "AI akan memengaruhi karier hampir semua orang. Pelajaran ini membantumu menyiapkan diri sejak sekarang."
};
// level unit: 1 = Pemula, 2 = Menengah, 3 = Lanjutan
window.LEARN_LEVEL = {
  u0: 1, u15: 1, u16: 1, u1: 1, u2: 1, u3: 1, u17: 1, u4: 1, u5: 1, u23: 1, u10: 1, u25: 1, u26: 1,
  u29: 2, u30: 2, u18: 2, u19: 2, u13: 2, u20: 2, u21: 2, u6: 2, u31: 2, u7: 2, u8: 2, u9: 2, u24: 2, u11: 2, u27: 2, u28: 2,
  u22: 3, u14: 3, u12: 3
};
// bab: kelompok unit per topik. "after" = bab yang sebaiknya selesai dulu (saran, bukan kunci).
// Urutan di dalam bab disusun supaya tiap unit hanya memakai konsep yang sudah dibahas sebelumnya.
window.LEARN_CHAPTERS = [
  { id: "b1", title: "Foundations", icon: "sprout", after: [],
    desc: "Bahasa dasar ekonomi: kelangkaan, harga, siapa yang memutuskan, uang, bank, dan inflasi. Semua bab lain memakai konsep dari sini.",
    units: ["u0", "u15", "u16", "u1", "u2", "u3"] },
  { id: "b2", title: "Your Money", icon: "wallet", after: ["b1"],
    desc: "Yang langsung kepakai: dana darurat, jebakan utang, dompet digital dan kripto, lalu pajak dari gajimu.",
    units: ["u10", "u25", "u26", "u23"] },
  { id: "b3", title: "Investing", icon: "trending-up", after: ["b1", "b2"],
    desc: "Dari saham pertama sampai private equity: jenis aset, risiko, psikologi, membaca laporan keuangan, lalu dunia investor besar.",
    units: ["u5", "u13", "u20", "u21", "u19", "u14", "u12"] },
  { id: "b4", title: "How the Economy Works", icon: "globe", after: ["b1"],
    desc: "Dari satu toko ke satu negara: mikroekonomi, cara mengukur ekonomi, rupiah, perdagangan, APBN, lalu makroekonomi yang menyatukan semuanya.",
    units: ["u29", "u17", "u4", "u18", "u6", "u30"] },
  { id: "b5", title: "Crises & Policy", icon: "siren", after: ["b3", "b4"],
    desc: "Saat ekonomi goyah dan negara turun tangan: sistem pajak, gagal bayar, tiga krisis besar, dan bank sentral dari dekat.",
    units: ["u31", "u8", "u7", "u22"] },
  { id: "b6", title: "Big Questions", icon: "lightbulb", after: ["b4"],
    desc: "Pertanyaan yang belum selesai diperdebatkan: kekayaan alam, iklim, ketimpangan, AI, dan mazhab-mazhab pemikiran ekonomi.",
    units: ["u9", "u24", "u27", "u28", "u11"] }
];

// ---------------------------------------------------------------- merge ke LEARN
(function () {
  const L = window.LEARN; if (!L || !window.LEARN2) return;
  L.meta = L.meta || {};
  for (const u of window.LEARN2) {
    for (const l of u.lessons) {
      if (l.goal || l.recap) L.meta[l.id] = { goal: l.goal, recap: l.recap };
      delete l.goal; delete l.recap;
    }
    if (!L.units.some(x => x.id === u.id)) L.units.push(u);
  }
  // enam bab per topik; urutan unit di dalam bab mengikuti prasyarat, bab boleh dibuka dalam urutan apa pun
  L.chapters = window.LEARN_CHAPTERS || [];
  const ord = L.chapters.flatMap(c => c.units);
  for (const [id, w] of Object.entries(window.LEARN_WHY || {})) (L.meta[id] = L.meta[id] || {}).why = w;
  for (const u of L.units) if (window.LEARN_LEVEL && window.LEARN_LEVEL[u.id]) u.level = window.LEARN_LEVEL[u.id];
  const by = Object.fromEntries(L.units.map(u => [u.id, u]));
  L.units = ord.filter(id => by[id]).map(id => by[id]).concat(L.units.filter(u => !ord.includes(u.id)));
})();
