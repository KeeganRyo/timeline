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
      goal: "Menjelaskan bagaimana demand dan supply bertemu membentuk harga.",
      recap: ["Demand: makin murah, makin banyak yang mau membeli.", "Supply: makin mahal, makin banyak yang mau menjual.", "Harga keseimbangan adalah titik temu keduanya, dan bergeser saat salah satunya berubah."],
      steps: [
        { t: "card", title: "Demand: sisi pembeli", lead: "Demand adalah berapa banyak barang yang ingin dibeli orang.", art: "users", text: ["Demand atau permintaan adalah berapa banyak barang yang ingin dibeli orang pada tiap tingkat harga. Polanya hampir selalu sama:"], list: [["trending-down", "Harga turun", "Orang membeli lebih banyak."], ["trending-up", "Harga naik", "Orang mengurangi atau mencari pengganti."]], ex: "Harga bakso naik dari Rp15 ribu jadi Rp25 ribu. Sebagian pelanggan beralih ke mi ayam." },
        { t: "card", title: "Supply: sisi penjual", lead: "Supply adalah berapa banyak barang yang mau dijual produsen.", art: "factory", text: ["Supply atau penawaran adalah berapa banyak barang yang mau dijual produsen pada tiap tingkat harga. Polanya kebalikan demand:"], list: [["trending-up", "Harga naik", "Lebih banyak petani dan pabrik tertarik memproduksi, karena untungnya lebih besar."], ["trending-down", "Harga turun", "Produsen mengurangi produksi."]] },
        { t: "pick", q: "Harga cabai melonjak. Menurut hukum supply, apa yang cenderung dilakukan petani?", opts: ["Menanam lebih banyak cabai untuk musim berikutnya", "Berhenti menanam cabai", "Menurunkan harga cabai"], why: "Harga tinggi adalah sinyal bahwa cabai sedang langka dan menguntungkan, jadi lebih banyak petani menanamnya. Itulah sebabnya lonjakan harga cabai biasanya tidak bertahan lama." },
        { t: "card", title: "Titik temu", lead: "Harga pasar terbentuk saat jumlah yang dibeli sama dengan yang dijual.", text: ["Harga pasar terbentuk di titik di mana jumlah yang ingin dibeli sama dengan jumlah yang ingin dijual. Ekonom menyebutnya equilibrium atau keseimbangan."], list: [["wheat", "Gagal panen", "Supply turun, harga naik."], ["calendar", "Menjelang Lebaran", "Demand melonjak, harga juga naik."]], tip: "Tidak ada yang mengatur, tapi harga bergerak sendiri.", see: "Adam Smith menerbitkan The Wealth of Nations" },
        { t: "tf", q: "Menjelang Lebaran harga daging naik karena demand melonjak, walaupun supply tidak berubah.", a: true, why: "Kalau lebih banyak orang ingin membeli sementara barangnya sama, harga naik sampai sebagian pembeli mundur." },
        { t: "match", q: "Pasangkan kejadian dengan pergeseran yang terjadi", pairs: [["Gagal panen karena kemarau", "Supply turun, harga naik"], ["Musim hujan panen raya", "Supply naik, harga turun"], ["Menjelang Lebaran", "Demand naik, harga naik"], ["Tren minuman baru sudah lewat", "Demand turun, harga turun"]], why: "Supply adalah jumlah barang, demand adalah jumlah peminat. Supply turun atau demand naik membuat harga naik." },
        { t: "blank", q: "Titik temu antara demand dan supply disebut ___.", opts: ["equilibrium", "inflasi", "monopoli"], why: "Di titik equilibrium tidak ada antrean pembeli dan tidak ada barang yang menumpuk tak terjual." }
      ] },
    { id: "u15l2", title: "Harga dipatok, barang hilang", icon: "tag",
      goal: "Menjelaskan kenapa harga yang dipatok terlalu rendah bisa membuat barang langka.",
      recap: ["Price ceiling di bawah harga pasar membuat demand melebihi supply: barang langka dan antrean panjang.", "Price floor di atas harga pasar membuat barang menumpuk.", "Pemerintah sering memakai subsidi atau operasi pasar sebagai ganti mematok harga."],
      steps: [
        { t: "card", title: "Price ceiling", lead: "Price ceiling adalah batas harga tertinggi dari pemerintah.", art: "lock", text: ["Price ceiling adalah batas harga tertinggi yang ditetapkan pemerintah, biasanya supaya barang pokok tetap terjangkau."], flow: { h: "Kalau batasnya di bawah harga pasar", s: [["lock", "Harga dipatok di bawah harga pasar.", "key"], ["frown", "Penjual merugi dan enggan menjual.", "bad"], ["users", "Pembeli justru makin banyak.", "bad"], ["package", "Barang hilang dari rak.", "bad"]] } },
        { t: "card", title: "Dekret Diocletianus", lead: "Tahun 301, Diocletianus mematok harga sambil terus mengurangi logam koinnya.", text: ["Tahun 301 Kaisar Romawi Diocletianus menetapkan harga maksimum untuk lebih dari seribu barang dan upah, sambil terus menurunkan kadar logam koinnya."], flow: { h: "Hasilnya", s: [["eye-off", "Pedagang menyembunyikan barang.", "bad"], ["moon", "Pasar gelap tumbuh.", "bad"], ["x", "Aturan itu akhirnya diabaikan.", "bad"]] }, see: "Dekret harga Diocletianus" },
        { t: "pick", q: "Kalau harga beras dipatok jauh di bawah harga pasar, apa yang paling mungkin terjadi?", opts: ["Beras langka dan muncul pasar gelap", "Petani menanam lebih banyak beras", "Harga beras di pasar gelap ikut turun"], why: "Penjual tidak mau rugi, jadi barangnya ditahan atau dijual diam-diam dengan harga lebih tinggi." },
        { t: "card", title: "Minyak goreng 2022", anim: "mengalir", text: ["Contoh price ceiling dari Indonesia sendiri."], flow: { s: [["trending-up", "Awal 2022 harga CPO dunia melonjak.", "key"], ["lock", "Pemerintah menetapkan harga eceran tertinggi minyak goreng."], ["package", "Minyak goreng justru sempat langka di rak toko.", "bad"], ["ship", "Pemerintah lalu sempat melarang ekspor minyak goreng dan CPO untuk menambah pasokan dalam negeri."]] }, see: "Larangan ekspor minyak goreng dan CPO" },
        { t: "tf", q: "Price floor, misalnya harga minimum gabah, bisa membuat barang menumpuk karena penjual ingin menjual lebih banyak dari yang ingin dibeli.", a: true, why: "Itulah kebalikan price ceiling. Karena itu harga minimum biasanya disertai pembelian oleh negara, misalnya lewat Bulog." },
        { t: "blank", q: "Batas harga tertinggi dari pemerintah disebut price ___.", opts: ["ceiling", "floor", "index"], why: "Ceiling artinya langit-langit: harga tidak boleh naik melewatinya." }
      ] },
    { id: "u15l3", title: "Monopoli dan persaingan", icon: "crown",
      goal: "Membedakan pasar bersaing, oligopoli, dan monopoli, serta efeknya pada harga.",
      recap: ["Makin banyak penjual yang bersaing, makin murah dan bagus barangnya.", "Monopoli dan kartel bisa menaikkan harga dan menurunkan mutu.", "Barang kebutuhan pokok punya demand yang inelastis: harganya naik pun orang tetap membeli."],
      steps: [
        { t: "card", title: "Banyak penjual, satu penjual", lead: "Kalau penjualnya banyak, tidak ada yang bisa seenaknya menaikkan harga.", art: "store", text: ["Di pasar yang bersaing, banyak penjual berebut pembeli, jadi tidak ada yang bisa seenaknya menaikkan harga. Kalau penjualnya sedikit, ceritanya lain:"], list: [["crown", "Monopoli", "Pasar dengan satu penjual."], ["users", "Oligopoli", "Sedikit penjual besar, seperti operator seluler."], ["handshake", "Kartel", "Beberapa penjual yang sepakat mengatur harga bersama."]] },
        { t: "card", title: "Monopoli pala VOC", art: "crown", text: ["VOC ingin menjadi satu-satunya penjual pala di dunia."], flow: { s: [["swords", "Tahun 1621 Banda ditaklukkan dengan kejam.", "bad"], ["lock", "Tidak ada lagi yang bisa menjual pala ke pedagang lain."], ["package", "VOC bisa menahan pasokan.", "key"], ["trending-up", "Harga pala di Eropa tetap tinggi."]] }, see: "Pembantaian Banda dan monopoli pala" },
        { t: "match", q: "Pasangkan jenis pasar dengan contohnya", pairs: [["Persaingan banyak penjual", "Warung makan di satu jalan"], ["Oligopoli", "Beberapa operator seluler besar"], ["Monopoli", "VOC dan pala Banda"], ["Kartel", "Negara OPEC sepakat membatasi produksi minyak"]], why: "Makin sedikit penjualnya, makin besar kuasa mereka atas harga." },
        { t: "card", title: "Elastis atau tidak", art: "sliders-horizontal", text: ["Elasticity menunjukkan seberapa besar pembeli bereaksi saat harga berubah."], vs: { a: ["lock", "Inelastis", "Beras, obat, dan bensin. Harganya naik pun orang tetap membeli karena butuh."], b: ["sliders-horizontal", "Elastis", "Tiket konser dan baju bermerek. Harga naik sedikit, banyak pembeli mundur."] }, ex: "Karena demand rokok inelastis, cukai rokok jadi sumber pendapatan negara yang besar." },
        { t: "pick", q: "Barang mana yang demand-nya paling inelastis?", opts: ["Beras", "Tiket konser", "Sepatu bermerek"], why: "Orang tetap butuh makan, jadi pembelian beras tidak banyak berubah walaupun harganya naik." },
        { t: "tf", q: "Penjual monopoli cenderung menawarkan harga lebih murah daripada pasar yang bersaing.", a: false, why: "Tanpa pesaing, penjual tidak perlu berebut pembeli, jadi bisa memasang harga tinggi. Karena itu banyak negara punya lembaga pengawas persaingan, di Indonesia namanya KPPU." }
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
        { t: "match", q: "Pasangkan sistem dengan siapa yang memutuskan", pairs: [["Ekonomi tradisional", "Adat dan kebiasaan"], ["Ekonomi komando", "Perencana negara"], ["Ekonomi pasar", "Harga dari pembeli dan penjual"], ["Ekonomi campuran", "Pasar ditambah aturan dan peran negara"]], why: "Bedanya ada pada siapa yang memutuskan apa yang diproduksi dan berapa harganya." },
        { t: "card", title: "Masalah informasi", art: "brain", text: ["Siapa yang bisa tahu kebutuhan semua orang?"], vs: { a: ["building-2", "Ekonomi komando", "Perencana harus tahu berapa sepatu ukuran 42 yang dibutuhkan di setiap kota. Hampir mustahil."], b: ["tag", "Ekonomi pasar", "Harga yang naik memberi tahu produsen bahwa barang itu kurang, tanpa ada yang perlu menghitung semuanya."] }, post: ["Uni Soviet menyusun rencana lima tahun, tapi antrean dan barang langka jadi ciri khasnya."], see: "Rencana Lima Tahun pertama Uni Soviet" },
        { t: "pick", q: "Kelemahan terbesar ekonomi komando adalah...", opts: ["Perencana sulit tahu apa yang sebenarnya dibutuhkan orang", "Tidak ada pemerintah", "Harga berubah terlalu cepat"], why: "Tanpa harga pasar sebagai sinyal, perencana sering membuat terlalu banyak barang yang tidak dicari dan terlalu sedikit yang dibutuhkan." },
        { t: "tf", q: "Indonesia adalah contoh ekonomi pasar murni tanpa peran negara.", a: false, why: "Indonesia ekonomi campuran: kebanyakan usaha swasta, tapi negara memiliki BUMN besar, mengatur harga BBM bersubsidi, dan memberi bantuan sosial." }
      ] },
    { id: "u16l2", title: "Kapitalis, sosialis, komunis", icon: "split",
      goal: "Membedakan kapitalisme, sosialisme, dan komunisme dari siapa pemilik alat produksi.",
      recap: ["Kapitalisme: alat produksi milik pribadi, harga dari pasar.", "Sosialisme: alat produksi penting milik bersama atau negara, bisa lewat pemilu.", "Komunisme dalam praktik: partai tunggal dan negara memiliki hampir semuanya; model Nordik bukan komunis, melainkan kapitalis dengan negara kesejahteraan besar."],
      steps: [
        { t: "card", title: "Kuncinya: siapa pemilik pabrik", art: "factory", text: ["Perbedaan utama ketiganya ada pada pemilik alat produksi: pabrik, tanah, tambang, dan bank."], list: [["briefcase", "Kapitalisme", "Milik pribadi, dan untungnya untuk pemilik."], ["users", "Sosialisme", "Yang penting dimiliki bersama atau negara supaya hasilnya dibagi lebih rata."], ["flag", "Komunisme", "Dalam teori, masyarakat tanpa kelas dan tanpa milik pribadi."]], see: "Adam Smith menerbitkan The Wealth of Nations" },
        { t: "card", title: "Dari Manifesto ke Uni Soviet", art: "scroll-text", text: ["Dari sebuah buku tipis ke sebuah negara raksasa."], flow: { s: [["scroll-text", "1848: Marx dan Engels menerbitkan Manifesto Komunis. Sejarah adalah perjuangan kelas, dan buruh akan merebut alat produksi."], ["flag", "1917: kaum Bolshevik merebut kekuasaan di Rusia.", "key"], ["building-2", "Dalam praktik, negara komunis berarti satu partai berkuasa dan negara memiliki hampir semua usaha."]] }, see: "Manifesto Komunis terbit" },
        { t: "match", q: "Pasangkan sistem dengan pemilik alat produksinya", pairs: [["Kapitalisme", "Pribadi dan perusahaan swasta"], ["Sosialisme", "Masyarakat atau negara untuk sektor penting"], ["Komunisme (praktik)", "Negara di bawah satu partai"]], why: "Bedanya ada pada siapa yang memiliki pabrik, tanah, dan alat produksi lainnya." },
        { t: "card", title: "Sosialis lewat kotak suara", art: "vote", text: ["Tidak semua sosialis ingin revolusi."], list: [["vote", "Inggris 1945", "Partai Buruh menang pemilu lalu menasionalisasi batu bara dan kereta, dan membuat layanan kesehatan gratis NHS."], ["snowflake", "Swedia dan negara Nordik", "Sering disebut sosialis, padahal perusahaannya swasta dan pasarnya bebas. Yang besar adalah pajak dan jaminan sosialnya."]], see: "Model Rehn-Meidner di Swedia" },
        { t: "tf", q: "Swedia adalah negara komunis karena pajaknya tinggi.", a: false, why: "Swedia kapitalis: perusahaan swasta, pasar bebas, dan pemilu bebas. Pajak tinggi membiayai negara kesejahteraan, bukan kepemilikan negara atas semua usaha." },
        { t: "pick", q: "Apa yang membuat sebuah sistem disebut komunis dalam praktik abad ke-20?", opts: ["Satu partai berkuasa dan negara memiliki hampir semua usaha", "Ada pajak penghasilan", "Ada sekolah negeri gratis"], why: "Pajak dan sekolah negeri ada di hampir semua negara kapitalis. Ciri negara komunis adalah kepemilikan negara yang hampir total dan perencanaan pusat." },
        { t: "order", q: "Perjalanan komunisme Soviet. Urutkan dari yang paling lama", items: ["Manifesto Komunis terbit", "Revolusi Bolshevik di Rusia", "Rencana Lima Tahun pertama Uni Soviet", "Runtuhnya Uni Soviet"], why: "Manifesto 1848, revolusi 1917, Rencana Lima Tahun 1928, runtuh 1991. Dari gagasan di atas kertas sampai runtuhnya negara yang mencobanya, butuh hampir 150 tahun." }
      ] },
    { id: "u16l3", title: "Jalan tengah dan jalan Indonesia", icon: "flag",
      goal: "Menjelaskan kapitalisme negara Tiongkok dan dasar sistem ekonomi Indonesia di Pasal 33.",
      recap: ["Tiongkok dan Vietnam memakai pasar tapi tetap dipimpin partai komunis: kapitalisme negara.", "Pasal 33 UUD 1945: usaha bersama, sektor penting dikuasai negara, kekayaan alam untuk kemakmuran rakyat.", "Tafsiran Pasal 33 berubah tiap era, dari ekonomi terpimpin sampai Danantara."],
      steps: [
        { t: "card", title: "Komunis tapi pakai pasar", art: "combine", text: ["Partai komunis tetap berkuasa, tapi pasar dibuka."], flow: { s: [["flag", "1978: Deng Xiaoping membuka Tiongkok. Petani boleh menjual sisa panen, investasi asing masuk, pabrik swasta tumbuh.", "key"], ["flag", "1986: Vietnam menyusul lewat Đổi Mới."]] }, post: ["Negara tetap memegang bank serta perusahaan raksasa. Ekonom menyebutnya kapitalisme negara."], see: "Deng Xiaoping membuka ekonomi Tiongkok" },
        { t: "pick", q: "Kapitalisme negara seperti di Tiongkok artinya...", opts: ["Pasar dan swasta tumbuh, tapi negara memegang perusahaan dan bank besar", "Semua usaha milik negara tanpa pasar", "Negara sama sekali tidak ikut campur"], why: "Tiongkok memakai mesin pasar untuk tumbuh, sambil menjaga kendali negara atas sektor strategis." },
        { t: "card", title: "Pasal 33", art: "scroll-text", text: ["Sehari setelah merdeka, UUD 1945 disahkan. Pasal 33 menyebut tiga hal:"], list: [["handshake", "Usaha bersama", "Perekonomian disusun sebagai usaha bersama atas asas kekeluargaan."], ["building-2", "Dikuasai negara", "Cabang produksi yang penting."], ["mountain", "Untuk rakyat", "Kekayaan alam untuk sebesar-besarnya kemakmuran rakyat."]], post: ["Hatta membayangkan koperasi sebagai tulang punggungnya."], see: "UUD 1945 disahkan dengan Pasal 33" },
        { t: "card", title: "Satu pasal, banyak tafsir", art: "flag", text: ["Pasal 33 tidak berubah, tapi tiap era membacanya berbeda."], flow: { s: [["building-2", "Sukarno, ekonomi terpimpin: perusahaan Belanda dinasionalisasi dan negara mengatur banyak hal, sampai inflasi meledak di atas 600 persen tahun 1966.", "bad"], ["factory", "Orde Baru: teknokrat dan rencana pembangunan lima tahun, dengan BUMN dan konglomerat."], ["store", "Reformasi: pasar dibuka lebih lebar."], ["landmark", "Kini Danantara mengelola BUMN-BUMN besar.", "key"]] }, see: "Dekret Presiden 5 Juli 1959" },
        { t: "tf", q: "Menurut Pasal 33, bumi, air, dan kekayaan alam dikuasai negara untuk sebesar-besarnya kemakmuran rakyat.", a: true, why: "Ayat inilah yang menjadi dasar negara menguasai tambang, minyak, dan gas lewat BUMN atau kontrak bagi hasil." },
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
      goal: "Menjelaskan apa yang diukur PDB dan cara membaca PDB per kapita.",
      recap: ["PDB adalah nilai semua barang dan jasa akhir yang diproduksi di sebuah negara dalam setahun.", "PDB bisa dihitung dari belanja: konsumsi + investasi + belanja pemerintah + ekspor bersih.", "PDB per kapita adalah PDB dibagi jumlah penduduk."],
      steps: [
        { t: "card", title: "Satu angka untuk seluruh ekonomi", lead: "PDB adalah nilai semua barang dan jasa akhir yang diproduksi sebuah negara.", art: "chart-column", text: ["PDB (Produk Domestik Bruto, dalam bahasa Inggris GDP) adalah nilai semua barang dan jasa akhir yang diproduksi di sebuah negara dalam satu periode."], post: ["Angka ini lahir saat Great Depression, ketika Kongres Amerika ingin tahu seberapa parah ekonomi menyusut. Simon Kuznets menghitungnya tahun 1934."], see: "Kuznets menghitung pendapatan nasional Amerika" },
        { t: "card", title: "Menghitung dari belanja", art: "shopping-cart", text: ["Cara paling umum: jumlahkan belanja semua pihak."], list: [["users", "Konsumsi rumah tangga", "Di Indonesia lebih dari separuh PDB."], ["factory", "Investasi perusahaan"], ["building-2", "Belanja pemerintah"], ["ship", "Ekspor dikurangi impor"]], tip: "Karena konsumsi rumah tangga bagian terbesar, daya beli masyarakat sangat menentukan ekonomi Indonesia." },
        { t: "pick", q: "Mana yang TIDAK dihitung langsung sebagai PDB?", opts: ["Membeli saham bekas di bursa", "Belanja rumah tangga di pasar", "Pemerintah membangun jalan tol"], why: "Membeli saham bekas hanya memindahkan kepemilikan, tidak menghasilkan barang atau jasa baru." },
        { t: "card", title: "Per kapita", art: "users", text: ["PDB Indonesia termasuk yang terbesar di dunia karena penduduknya banyak. Untuk melihat rata-rata kemakmuran, PDB dibagi jumlah penduduk: PDB per kapita."], post: ["Tahun 2024, PDB per kapita Indonesia sekitar 5.000 dolar per tahun, jauh di bawah Singapura dan Korea Selatan."] },
        { t: "blank", q: "PDB dibagi jumlah penduduk disebut PDB per ___.", opts: ["kapita", "tahun", "provinsi"], why: "Kapita dari bahasa Latin caput, kepala. Per kapita artinya per kepala." },
        { t: "tf", q: "Negara dengan PDB besar pasti penduduknya rata-rata lebih kaya.", a: false, why: "PDB besar bisa karena penduduknya banyak. Kemakmuran rata-rata dilihat dari PDB per kapita." }
      ] },
    { id: "u17l2", title: "Tumbuh, lesu, resesi", icon: "trending-down",
      goal: "Membaca angka pertumbuhan ekonomi dan mengenali resesi.",
      recap: ["Pertumbuhan ekonomi adalah kenaikan PDB riil, setelah dikurangi efek inflasi.", "Resesi teknis: PDB menyusut dua kuartal berturut-turut.", "Ekonomi bergerak dalam siklus: tumbuh, memuncak, melambat, lalu pulih."],
      steps: [
        { t: "card", title: "Riil, bukan nominal", lead: "Kalau PDB naik hanya karena harga naik, barangnya tidak bertambah.", art: "scale", text: ["Kalau harga naik 5 persen dan PDB nominal juga naik 5 persen, sebenarnya tidak ada tambahan barang."], vs: { a: ["tag", "PDB nominal", "Ikut menggelembung saat harga naik."], b: ["package", "PDB riil", "Sudah dikurangi efek inflasi. Inilah yang dipakai mengukur pertumbuhan."] }, post: ["Selama bertahun-tahun ekonomi Indonesia tumbuh sekitar 5 persen per tahun."] },
        { t: "card", title: "Siklus bisnis", art: "repeat", text: ["Ekonomi tidak tumbuh lurus. Ia berputar:"], flow: { s: [["trending-up", "Ekspansi: usaha ramai.", "good"], ["mountain", "Puncak."], ["trending-down", "Kontraksi: penjualan lesu dan PHK bertambah.", "bad"], ["sprout", "Pulih lagi.", "good"]] }, post: ["Kontraksi yang dalam dan lama disebut depresi, seperti Great Depression 1930-an."], see: "Crash Wall Street dan awal Great Depression" },
        { t: "card", title: "Resesi 2020", art: "trending-down", text: ["Pandemi membuat toko, kantor, dan pabrik tutup."], flow: { s: [["lock", "Toko, kantor, dan pabrik tutup.", "bad"], ["trending-down", "PDB menyusut pada kuartal kedua dan ketiga 2020.", "bad"], ["calendar", "Indonesia masuk resesi untuk pertama kalinya sejak krisis 1998.", "key"]] }, post: ["Sepanjang 2020 ekonomi Indonesia menyusut sekitar 2 persen."], see: "WHO menyatakan pandemi COVID-19" },
        { t: "blank", q: "Resesi teknis terjadi kalau PDB menyusut ___ kuartal berturut-turut.", opts: ["dua", "satu", "delapan"], why: "Patokan ini sederhana dan sering dipakai media, walaupun ekonom juga melihat pengangguran dan penjualan." },
        { t: "tf", q: "PDB nominal naik 6 persen dan inflasi 6 persen berarti ekonomi tumbuh riil 6 persen.", a: false, why: "Kenaikannya habis dimakan inflasi. Pertumbuhan riilnya sekitar nol." },
        { t: "match", q: "Pasangkan fase dengan cirinya", pairs: [["Ekspansi", "Penjualan naik, lowongan kerja bertambah"], ["Puncak", "Pertumbuhan paling tinggi, mulai melambat"], ["Kontraksi", "Penjualan lesu, PHK bertambah"], ["Pemulihan", "Ekonomi mulai tumbuh lagi"]], why: "Ekonomi naik-turun seperti gelombang. Setiap fase punya tandanya sendiri." }
      ] },
    { id: "u17l3", title: "Pengangguran dan yang tak terlihat", icon: "users",
      goal: "Membaca angka pengangguran dan mengenali batas PDB sebagai ukuran kesejahteraan.",
      recap: ["Tingkat pengangguran terbuka menghitung angkatan kerja yang sedang mencari kerja.", "Banyak orang Indonesia bekerja di sektor informal: bekerja, tapi tanpa kontrak dan jaminan.", "PDB tidak menghitung kerja rumah tangga, kerusakan lingkungan, atau pemerataan."],
      steps: [
        { t: "card", title: "Siapa yang disebut menganggur", lead: "Penganggur terbuka: angkatan kerja yang tidak bekerja dan sedang mencari kerja.", art: "users", text: ["BPS menghitung tingkat pengangguran terbuka: persentase angkatan kerja yang tidak bekerja tapi sedang mencari kerja."], vs: { a: ["search", "Dihitung menganggur", "Tidak bekerja dan sedang mencari kerja."], b: ["graduation-cap", "Tidak dihitung", "Mahasiswa yang tidak mencari kerja dan ibu rumah tangga, karena tidak masuk angkatan kerja."] } },
        { t: "pick", q: "Siapa yang dihitung sebagai pengangguran terbuka?", opts: ["Lulusan SMA yang sedang melamar kerja", "Mahasiswa yang fokus kuliah", "Pensiunan yang tidak mencari kerja"], why: "Pengangguran terbuka hanya menghitung yang tidak bekerja dan sedang mencari kerja." },
        { t: "card", title: "Bekerja tapi rentan", lead: "Pengangguran Indonesia tampak rendah karena banyak orang bekerja apa saja.", art: "users-round", text: ["Angka pengangguran Indonesia terlihat rendah karena banyak orang tetap bekerja apa saja: ojek, berdagang kecil, buruh harian."], tip: "Mereka disebut pekerja informal: bekerja, tapi tanpa kontrak, gaji tetap, atau jaminan sosial. Lebih dari separuh pekerja Indonesia ada di sektor ini." },
        { t: "card", title: "Yang tidak dihitung PDB", art: "eye-off", text: ["PDB punya titik buta:"], list: [["house", "Kerja di rumah tidak dihitung", "Memasak dan mengasuh anak, karena tidak dibayar."], ["leaf", "Kerusakan tidak dikurangkan", "PDB justru naik saat hutan ditebang."]], post: ["Kuznets sendiri mengingatkan bahwa kesejahteraan bangsa sulit disimpulkan dari pendapatan nasional saja."], see: "Kuznets menghitung pendapatan nasional Amerika" },
        { t: "tf", q: "Memasak untuk keluarga sendiri tanpa dibayar ikut dihitung dalam PDB.", a: false, why: "PDB hanya menghitung barang dan jasa yang diperjualbelikan atau dibayar. Kerja rumah tangga yang tidak dibayar tidak masuk, walaupun nilainya besar." },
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
      goal: "Menjelaskan keunggulan komparatif dan kenapa perdagangan menguntungkan kedua pihak.",
      recap: ["Ekspor adalah menjual ke luar negeri, impor adalah membeli dari luar negeri.", "Keunggulan komparatif: tiap negara sebaiknya fokus pada yang paling murah dibuatnya dibanding pilihan lain.", "Perdagangan bisa menguntungkan kedua pihak, walau ada kelompok yang dirugikan."],
      steps: [
        { t: "card", title: "Ekspor dan impor", art: "ship", text: ["Tidak ada negara yang bisa membuat semuanya sendiri dengan murah."], vs: { a: ["ship", "Indonesia mengekspor", "Batu bara, CPO, nikel, dan pakaian."], b: ["package", "Indonesia mengimpor", "Mesin, minyak, gandum, dan ponsel."] }, ex: "Gandum untuk mi instan hampir seluruhnya diimpor." },
        { t: "card", title: "Keunggulan komparatif", lead: "Ricardo: dua negara sama-sama untung kalau fokus pada keunggulan relatifnya lalu berdagang.", art: "scale", text: ["Tahun 1817 David Ricardo menunjukkan sesuatu yang mengejutkan: walaupun satu negara lebih jago membuat segalanya, kedua negara tetap untung kalau masing-masing fokus pada yang relatif paling efisien lalu berdagang."], ex: "Dokter yang juga jago mengetik lebih untung fokus memeriksa pasien dan membayar orang lain untuk mengetik.", see: "Ricardo menjelaskan keunggulan komparatif" },
        { t: "pick", q: "Menurut keunggulan komparatif, sebuah negara sebaiknya...", opts: ["Fokus pada yang relatif paling efisien dibuatnya, lalu berdagang", "Membuat semua barang sendiri", "Hanya mengimpor dan tidak mengekspor"], why: "Spesialisasi dan perdagangan membuat total barang yang tersedia lebih banyak bagi kedua negara." },
        { t: "tf", q: "Kalau sebuah negara lebih efisien membuat semua barang, ia tidak akan mendapat untung dari berdagang.", a: false, why: "Itulah temuan Ricardo: tetap untung, asalkan fokus pada yang keunggulan relatifnya paling besar." },
        { t: "card", title: "Ada yang menang, ada yang kalah", art: "split", text: ["Perdagangan menguntungkan negara secara total, tapi tidak semua orang."], list: [["shopping-cart", "Konsumen", "Dapat barang murah."], ["ship", "Eksportir", "Dapat pasar luas."], ["factory", "Pabrik yang kalah bersaing", "Dengan impor, bisa tutup."]], tip: "Karena itu isu dagang selalu panas secara politik." },
        { t: "blank", q: "Menjual barang ke luar negeri disebut ___.", opts: ["ekspor", "impor", "subsidi"], why: "Ekspor mendatangkan devisa; impor memakai devisa." }
      ] },
    { id: "u18l2", title: "Neraca dagang dan tarif", icon: "scale",
      goal: "Membaca neraca dagang dan menjelaskan siapa yang sebenarnya membayar tarif.",
      recap: ["Neraca dagang surplus kalau ekspor lebih besar dari impor, defisit kalau sebaliknya.", "Tarif adalah pajak atas barang impor, dan sebagian besar bebannya biasanya ditanggung pembeli di negara pengimpor.", "Perang dagang membuat kedua pihak saling membalas tarif."],
      steps: [
        { t: "card", title: "Surplus dan defisit", art: "scale", text: ["Neraca dagang adalah selisih ekspor dan impor barang."], vs: { a: ["trending-up", "Surplus", "Ekspor lebih besar dari impor."], b: ["trending-down", "Defisit", "Impor lebih besar dari ekspor."] }, post: ["Indonesia beberapa tahun terakhir mencatat surplus, terutama berkat harga batu bara, CPO, dan nikel."] },
        { t: "card", title: "Tarif dibayar siapa?", art: "receipt", text: ["Tarif adalah pajak atas barang impor. Tujuannya melindungi industri dalam negeri atau menekan negara lain."], flow: { h: "Siapa yang sebenarnya membayar", s: [["ship", "Barang impor masuk."], ["receipt", "Importir di negara itu sendiri menyetor tarif ke negara.", "key"], ["shopping-cart", "Biasanya diteruskan ke pembeli lewat harga yang lebih mahal.", "bad"]] } },
        { t: "pick", q: "Amerika memasang tarif atas sepatu dari Indonesia. Siapa yang pertama kali menyetor tarif itu ke pemerintah Amerika?", opts: ["Importir di Amerika", "Pabrik sepatu di Indonesia", "Pemerintah Indonesia"], why: "Tarif dipungut di pelabuhan negara pengimpor. Pabrik Indonesia terkena dampak tidak langsung karena pesanannya bisa berkurang." },
        { t: "card", title: "Perang dagang", lead: "Saat dua raksasa saling membalas tarif, negara lain ikut terseret.", art: "swords", text: ["Saat dua raksasa saling membalas, negara lain ikut terseret lewat harga komoditas dan rantai pasok."], flow: { s: [["ship", "2018: Amerika menaikkan tarif atas barang Tiongkok, dan Tiongkok membalas.", "bad"], ["megaphone", "April 2025: Presiden Trump mengumumkan tarif untuk hampir semua negara. Indonesia awalnya dikenai 32 persen.", "bad"], ["handshake", "Lewat perundingan, tarif untuk Indonesia menjadi 19 persen."]] }, see: "Tarif 'Liberation Day' Trump" },
        { t: "tf", q: "Tarif impor yang tinggi bisa membuat barang di dalam negeri lebih mahal bagi konsumen.", a: true, why: "Importir meneruskan biaya tarif ke harga jual, dan produsen lokal pun bisa ikut menaikkan harga karena pesaingnya jadi mahal." },
        { t: "order", q: "Dari teori dagang sampai perang tarif. Urutkan dari yang paling lama", items: ["Ricardo menjelaskan keunggulan komparatif", "WTO berdiri", "Perang dagang Amerika–Tiongkok", "Tarif 'Liberation Day' Trump"], why: "Ricardo 1817, WTO 1995, perang dagang Amerika–Tiongkok 2018, tarif Liberation Day 2025." }
      ] },
    { id: "u18l3", title: "Rantai pasok global", icon: "container",
      goal: "Menjelaskan globalisasi, rantai pasok, dan posisi Indonesia di dalamnya.",
      recap: ["Satu ponsel dirakit dari komponen banyak negara: itulah rantai pasok global.", "Masuknya Tiongkok ke WTO tahun 2001 menjadikannya pabrik dunia.", "Indonesia berusaha naik kelas lewat hilirisasi: mengolah nikel di dalam negeri, bukan menjual bijihnya."],
      steps: [
        { t: "card", title: "Satu barang, banyak negara", art: "smartphone", text: ["Sebuah ponsel bisa melewati banyak negara sebelum sampai ke tanganmu."], flow: { h: "Perjalanan sebuah ponsel", s: [["pencil-line", "Dirancang di Amerika."], ["cpu", "Chip-nya dibuat di Taiwan."], ["smartphone", "Layarnya di Korea."], ["factory", "Dirakit di Tiongkok atau Vietnam."], ["store", "Dijual di Indonesia.", "key"]] }, tip: "Rantai pasok global membuat barang lebih murah, tapi satu gangguan, seperti pandemi, bisa membuat semuanya macet." },
        { t: "card", title: "Pabrik dunia", art: "factory", text: ["WTO berdiri tahun 1995 untuk mengatur perdagangan antarnegara."], flow: { s: [["earth", "2001: Tiongkok masuk WTO.", "key"], ["factory", "Pabrik-pabrik dunia berbondong-bondong pindah ke sana."], ["trophy", "Sepuluh tahun kemudian Tiongkok menyalip Jepang sebagai ekonomi terbesar kedua dunia.", "good"]] }, see: "Tiongkok masuk WTO" },
        { t: "pick", q: "Apa kelemahan rantai pasok global?", opts: ["Gangguan di satu negara bisa menghambat produksi di banyak negara", "Barang jadi lebih mahal", "Negara tidak bisa berdagang"], why: "Saat pandemi, pabrik chip yang tutup sempat menghentikan produksi mobil di seluruh dunia." },
        { t: "card", title: "Naik kelas lewat hilirisasi", art: "pickaxe", text: ["Hilirisasi artinya mengolah bahan mentah di dalam negeri sebelum dijual."], vs: { a: ["pickaxe", "Dulu", "Indonesia menjual bijih nikel mentah dengan harga murah."], b: ["factory", "Sejak awal 2020", "Ekspor bijih nikel dilarang, supaya diolah dulu di smelter dalam negeri."] }, tip: "Tujuannya naik ke rantai pasok yang lebih bernilai, seperti bahan baterai mobil listrik.", see: "Larangan ekspor bijih nikel" },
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
        { t: "card", title: "Dari penjualan ke laba", lead: "Laporan laba rugi: berapa yang dijual, berapa biayanya, berapa sisanya.", art: "receipt", text: ["Income statement atau laporan laba rugi menceritakan satu periode: berapa yang dijual, berapa biayanya, dan berapa yang tersisa."], flow: { h: "Urutannya, dari atas ke bawah", s: [["store", "Revenue atau pendapatan: semua hasil penjualan.", "key"], ["package", "Dikurangi biaya pokok penjualan, hasilnya laba kotor."], ["users", "Dikurangi biaya operasional seperti gaji dan sewa, hasilnya laba usaha."], ["receipt", "Dikurangi bunga dan pajak, hasilnya laba bersih.", "good"]] } },
        { t: "card", title: "Contoh kedai kopi", art: "store", text: ["Satu tahun kedai kopi, dari pendapatan sampai laba bersih:"], calc: { h: "Kedai kopi setahun", rows: [["Penjualan", "Rp100 juta"], ["Biji kopi, susu, dan gelas", "−Rp40 juta", "down"], ["Laba kotor", "Rp60 juta", "sum"], ["Gaji barista dan sewa", "−Rp45 juta", "down"], ["Bunga pinjaman dan pajak", "−Rp5 juta", "down"], ["Laba bersih", "Rp10 juta", "sum good"]], note: "Margin bersih = laba bersih dibagi pendapatan: Rp10 juta / Rp100 juta = 10 persen." } },
        { t: "pick", q: "Pendapatan Rp200 juta, biaya pokok Rp120 juta. Berapa laba kotornya?", opts: ["Rp80 juta", "Rp320 juta", "Rp120 juta"], why: "Laba kotor = pendapatan dikurangi biaya pokok penjualan: 200 dikurangi 120." },
        { t: "match", q: "Pasangkan baris laporan dengan artinya", pairs: [["Revenue", "Total penjualan"], ["Laba kotor", "Penjualan dikurangi biaya bahan"], ["Laba usaha", "Setelah gaji, sewa, dan biaya operasional"], ["Laba bersih", "Sisa akhir setelah bunga dan pajak"]], why: "Dari atas ke bawah, setiap baris memotong satu jenis biaya sampai tersisa laba bersih." },
        { t: "tf", q: "Pendapatan yang naik pasti membuat laba bersih ikut naik.", a: false, why: "Kalau biaya naik lebih cepat, misalnya karena diskon besar-besaran, laba bisa turun bahkan rugi walau penjualan naik." },
        { t: "blank", q: "Laba bersih dibagi pendapatan disebut ___ bersih.", opts: ["margin", "dividen", "modal"], why: "Margin menunjukkan efisiensi: dari tiap Rp100 penjualan, berapa yang jadi laba." }
      ] },
    { id: "u19l2", title: "Neraca dan arus kas", icon: "scale",
      goal: "Membaca neraca dan menjelaskan kenapa perusahaan untung bisa kehabisan kas.",
      recap: ["Neraca: aset = liabilitas + ekuitas.", "Laporan arus kas mencatat uang tunai yang benar-benar masuk dan keluar.", "Laba di atas kertas tidak sama dengan kas di tangan; banyak usaha bangkrut karena kehabisan kas."],
      steps: [
        { t: "card", title: "Neraca: foto satu hari", art: "scale", text: ["Balance sheet atau neraca seperti foto pada satu tanggal."], vs: { a: ["package", "Aset", "Apa yang dimiliki perusahaan."], b: ["hand-coins", "Liabilitas + ekuitas", "Dari mana uangnya: utang atau modal pemilik."] }, tip: "Rumusnya selalu seimbang: aset = liabilitas + ekuitas. Karena itu namanya neraca, seperti timbangan." },
        { t: "pick", q: "Perusahaan punya aset Rp500 miliar dan utang Rp300 miliar. Berapa ekuitasnya?", opts: ["Rp200 miliar", "Rp800 miliar", "Rp300 miliar"], why: "Ekuitas = aset dikurangi liabilitas. Itulah bagian milik pemegang saham." },
        { t: "card", title: "Untung tapi kehabisan uang", art: "wallet", text: ["Laba dihitung saat barang terjual, walau pembeli baru membayar tiga bulan lagi. Perusahaan bisa untung di atas kertas tapi tidak punya uang tunai untuk menggaji karyawan.", "Karena itu ada cash flow statement atau laporan arus kas: uang tunai yang benar-benar masuk dan keluar, dari tiga sumber:"], list: [["store", "Operasi"], ["factory", "Investasi"], ["landmark", "Pendanaan"]] },
        { t: "tf", q: "Perusahaan yang mencatat laba tidak mungkin kehabisan uang tunai.", a: false, why: "Kalau pelanggan belum membayar atau uangnya habis untuk stok dan ekspansi, kas bisa habis walau labanya positif." },
        { t: "match", q: "Pasangkan laporan dengan pertanyaannya", pairs: [["Laporan laba rugi", "Untung atau rugi tahun ini?"], ["Neraca", "Apa yang dimiliki dan berapa utangnya?"], ["Laporan arus kas", "Berapa uang tunai yang benar-benar masuk?"]], why: "Tiga laporan, tiga pertanyaan. Perusahaan bisa untung di laporan laba rugi tapi kehabisan uang tunai." },
        { t: "card", title: "Utang yang terlalu besar", art: "hand-coins", text: ["Di neraca, bandingkan utang dengan ekuitas."], vs: { a: ["trending-up", "Saat bisnis lancar", "Utang besar mempercepat pertumbuhan."], b: ["trending-down", "Saat penjualan turun atau bunga naik", "Utang besar mencekik."] }, post: ["Banyak konglomerat Indonesia tumbang tahun 1998 karena utang dolarnya membengkak saat rupiah ambruk."], see: "Krisis Asia dimulai di Thailand" }
      ] },
    { id: "u19l3", title: "Mahal atau murah?", icon: "calculator",
      goal: "Menghitung EPS, P/E ratio, PBV, ROE, dan dividend yield.",
      recap: ["EPS = laba bersih per lembar saham; P/E = harga saham dibagi EPS.", "PBV membandingkan harga dengan nilai buku; ROE menunjukkan seberapa efisien modal menghasilkan laba.", "Saham murah belum tentu bagus: cek dulu kenapa murah."],
      steps: [
        { t: "card", title: "EPS dan P/E", art: "calculator", text: ["EPS (earnings per share) adalah laba bersih dibagi jumlah lembar saham. P/E ratio adalah harga saham dibagi EPS: berapa tahun laba yang kamu bayar di muka."], calc: { h: "Contoh", rows: [["Laba bersih", "Rp1 triliun"], ["Jumlah saham", "10 miliar lembar"], ["EPS", "Rp100", "sum"], ["Harga saham", "Rp1.500"], ["P/E = 1.500 ÷ 100", "15", "sum"]], note: "P/E 15 artinya harga saham setara 15 tahun laba saat ini." } },
        { t: "pick", q: "Harga saham Rp2.000 dan EPS Rp200. Berapa P/E-nya?", opts: ["10", "400", "0,1"], why: "P/E = harga dibagi EPS: 2.000 dibagi 200 = 10." },
        { t: "card", title: "PBV, ROE, dan dividend yield", art: "percent", text: ["Tiga angka lain yang sering dipakai:"], list: [["book-open", "PBV (price to book value)", "Harga saham dibanding nilai buku ekuitas per lembar."], ["gauge", "ROE (return on equity)", "Laba bersih dibagi ekuitas: seberapa pintar perusahaan memutar modal pemiliknya."], ["coins", "Dividend yield", "Dividen per lembar dibagi harga saham, mirip bunga tahunan dari saham."]] },
        { t: "match", q: "Pasangkan rasio dengan artinya", pairs: [["P/E ratio", "Harga dibanding laba per lembar"], ["PBV", "Harga dibanding nilai buku"], ["ROE", "Laba dibanding modal pemilik"], ["Dividend yield", "Dividen dibanding harga saham"]], why: "Setiap rasio membandingkan dua angka, supaya perusahaan besar dan kecil bisa dibandingkan." },
        { t: "card", title: "Murah karena alasan", art: "triangle-alert", text: ["Benjamin Graham mengajarkan membeli saham di bawah nilai sebenarnya, dengan margin of safety. Tapi P/E rendah bisa juga tanda bahaya:"], list: [["trending-down", "Labanya akan anjlok"], ["hand-coins", "Utangnya menumpuk"], ["heart-crack", "Bisnisnya sedang mati"]], post: ["Saham yang murah karena alasan seperti ini disebut value trap."], see: "Graham dan Dodd menerbitkan Security Analysis" },
        { t: "tf", q: "Saham dengan P/E paling rendah selalu pilihan terbaik.", a: false, why: "P/E rendah bisa berarti pasar melihat masalah yang belum tampak di laporan. Selalu cek kenapa sebuah saham murah." }
      ] }
  ]
});

// ---------------------------------------------------------------- Risk, Return & Diversification
window.LEARN2.push({
  id: "u20", title: "Risk, Return & Diversification", icon: "chart-pie",
  desc: "Kenapa hasil tinggi selalu datang dengan risiko tinggi, dan cara meredamnya tanpa harus menebak pasar.",
  lessons: [
    { id: "u20l1", title: "Risiko dan imbal hasil", icon: "trending-up-down",
      goal: "Menjelaskan hubungan risiko dan imbal hasil serta peran jangka waktu.",
      recap: ["Makin tinggi potensi hasil, makin tinggi risikonya.", "Risiko berarti hasil yang naik-turun dan kemungkinan rugi, terutama dalam jangka pendek.", "Uang yang dibutuhkan dalam waktu dekat jangan ditaruh di aset yang naik-turun tajam."],
      steps: [
        { t: "card", title: "Tidak ada makan siang gratis", art: "trending-up-down", text: ["Setiap tempat menaruh uang punya tukar-tambahnya sendiri."], vs: { a: ["landmark", "Deposito", "Bunganya kecil, tapi hampir pasti."], b: ["chart-line", "Saham", "Bisa memberi hasil jauh lebih besar dalam jangka panjang, tapi bisa turun 30 persen atau lebih dalam setahun."] }, tip: "Investor mau menanggung naik-turun itu hanya kalau dibayar dengan potensi hasil yang lebih tinggi. Itulah hubungan risk dan return." },
        { t: "pick", q: "Mana yang biasanya punya risiko dan potensi hasil paling tinggi?", opts: ["Saham perusahaan rintisan", "Deposito bank", "SBN ritel"], why: "Perusahaan rintisan bisa tumbuh berlipat, tapi juga bisa bangkrut dan sahamnya jadi nol." },
        { t: "card", title: "Drawdown", art: "trending-down", text: ["Drawdown adalah penurunan dari titik tertinggi ke titik terendah. Saat Black Monday 1987, indeks saham Amerika jatuh lebih dari 20 persen dalam sehari."], tip: "Pertanyaan pentingnya bukan hanya berapa hasilnya, tapi sanggupkah kamu menahan diri saat nilainya jatuh sedalam itu.", see: "Black Monday" },
        { t: "card", title: "Waktu meredam risiko", art: "hourglass", text: ["Dalam setahun, saham bisa untung atau rugi besar. Dalam 15 sampai 20 tahun, naik-turunnya cenderung tertutup oleh pertumbuhan perusahaan. Jadi pilih tempat sesuai kapan uangnya dipakai:"], vs: { a: ["house", "DP rumah tahun depan", "Cocok di deposito atau reksa dana pasar uang."], b: ["sprout", "Dana pensiun 30 tahun lagi", "Bisa lebih banyak di saham."] } },
        { t: "tf", q: "Uang yang dibutuhkan enam bulan lagi sebaiknya ditaruh di saham supaya hasilnya maksimal.", a: false, why: "Dalam enam bulan, saham bisa saja sedang turun tepat saat uangnya dibutuhkan. Jangka pendek butuh aset yang stabil." },
        { t: "blank", q: "Penurunan dari titik tertinggi ke titik terendah disebut ___.", opts: ["drawdown", "dividen", "rebalancing"], why: "Drawdown mengukur rasa sakit terburuk yang harus ditahan seorang investor." }
      ] },
    { id: "u20l2", title: "Jangan satu keranjang", icon: "chart-pie",
      goal: "Menjelaskan diversifikasi dan alokasi aset.",
      recap: ["Diversification: menyebar uang ke banyak aset yang naik-turunnya tidak searah.", "Markowitz menunjukkan risiko total portofolio bisa turun tanpa banyak mengorbankan hasil.", "Asset allocation, pembagian antara saham, obligasi, dan kas, menentukan sebagian besar hasil dan risiko."],
      steps: [
        { t: "card", title: "Telur dan keranjang", art: "chart-pie", text: ["Bagaimana kalau satu perusahaan bangkrut?"], vs: { a: ["package", "Semua di satu saham", "Perusahaannya bangkrut, habislah semuanya."], b: ["layers", "Tersebar di 30 perusahaan", "Dari berbagai sektor. Satu kebangkrutan hanya melukai sedikit."] }, tip: "Inilah diversification: menyebar uang supaya satu kejadian buruk tidak menghancurkan semuanya." },
        { t: "card", title: "Markowitz dan matematika keranjang", lead: "Markowitz: yang penting risiko seluruh portofolio, bukan risiko tiap aset.", art: "calculator", text: ["Tahun 1952 Harry Markowitz menunjukkan bahwa yang penting adalah risiko seluruh portofolio, bukan risiko tiap aset."], tip: "Aset yang naik-turunnya tidak searah saling meredam. Saat saham jatuh, obligasi pemerintah atau emas sering bertahan atau naik.", see: "Markowitz menerbitkan Portfolio Selection" },
        { t: "pick", q: "Diversifikasi paling efektif kalau aset-asetnya...", opts: ["Naik-turunnya tidak searah", "Semuanya saham dari sektor yang sama", "Semuanya dibeli di hari yang sama"], why: "Sepuluh saham batu bara tetap jatuh bersama saat harga batu bara anjlok. Yang meredam adalah aset yang bergerak berbeda." },
        { t: "card", title: "Asset allocation", art: "chart-pie", text: ["Asset allocation adalah pembagian uang antara saham, obligasi, emas, dan kas. Keputusan ini sering lebih penting daripada memilih saham mana."], list: [["chart-line", "Saham"], ["receipt", "Obligasi"], ["coins", "Emas"], ["wallet", "Kas"]], post: ["Patokan kasar yang sering dipakai: makin muda dan makin panjang tujuannya, makin besar porsi saham. Kuis profil risiko di bagian Investments bisa membantu."] },
        { t: "tf", q: "Membeli sepuluh saham yang semuanya perusahaan batu bara sudah merupakan diversifikasi yang baik.", a: false, why: "Semua saham itu dipengaruhi hal yang sama, yaitu harga batu bara. Diversifikasi butuh sektor dan jenis aset yang berbeda." },
        { t: "match", q: "Pasangkan tujuan dengan pilihan yang cocok", pairs: [["Dana darurat", "Tabungan atau reksa dana pasar uang"], ["DP rumah 2 tahun lagi", "Deposito atau obligasi jangka pendek"], ["Pensiun 30 tahun lagi", "Porsi saham yang besar"]], why: "Makin dekat waktunya uang dipakai, makin aman tempatnya. Uang jangka panjang punya waktu untuk menunggu saham pulih." }
      ] },
    { id: "u20l3", title: "Index fund, DCA, rebalancing", icon: "repeat",
      goal: "Menjelaskan index fund, dollar cost averaging, dan rebalancing.",
      recap: ["Index fund membeli seluruh pasar dengan biaya rendah.", "DCA: menyetor jumlah yang sama secara rutin, tanpa menebak waktu terbaik.", "Rebalancing: mengembalikan porsi aset ke rencana awal secara berkala."],
      steps: [
        { t: "card", title: "Beli seluruh pasar", art: "chart-pie", text: ["Kebanyakan manajer investasi gagal mengalahkan indeks pasar setelah dipotong biaya."], tip: "Kesimpulan John Bogle sederhana: beli saja seluruh pasar dengan biaya serendah mungkin. Tahun 1976 ia meluncurkan index fund pertama untuk investor biasa.", see: "Bogle meluncurkan index fund pertama" },
        { t: "card", title: "DCA", lead: "DCA artinya menyetor jumlah yang sama secara rutin, apa pun kondisi pasar.", art: "repeat", text: ["Dollar cost averaging atau DCA artinya menyetor jumlah yang sama secara rutin, misalnya Rp500 ribu tiap bulan, apa pun kondisi pasar."], vs: { a: ["trending-up", "Harga naik", "Uangmu membeli lebih sedikit unit."], b: ["trending-down", "Harga turun", "Uangmu otomatis membeli lebih banyak unit."] }, tip: "Kamu tidak perlu menebak kapan waktu terbaik, sesuatu yang bahkan profesional sering keliru." },
        { t: "pick", q: "Dengan DCA, saat harga reksa dana sedang turun, setoran bulananmu...", opts: ["Membeli lebih banyak unit", "Membeli lebih sedikit unit", "Dihentikan otomatis"], why: "Uang yang sama dibagi harga yang lebih rendah menghasilkan unit lebih banyak." },
        { t: "card", title: "Rebalancing", art: "scale", text: ["Rebalancing berarti menjual sebagian yang sudah naik dan menambah yang tertinggal, misalnya setahun sekali."], calc: { h: "Rencana 60 persen saham, 40 persen obligasi", rows: [["Rencana awal", "60% saham"], ["Setelah saham naik tajam", "75% saham", "up bad", "risikomu diam-diam bertambah"], ["Setelah rebalancing", "kembali 60% saham", "sum good"]] }, tip: "Hasilnya, kamu otomatis menjual saat mahal dan membeli saat murah." },
        { t: "tf", q: "Rebalancing membuat investor otomatis menjual sebagian aset yang sudah naik banyak.", a: true, why: "Itulah disiplinnya: kembali ke porsi awal, bukan mengikuti emosi." },
        { t: "blank", q: "Menyetor jumlah yang sama secara rutin tanpa menebak pasar disebut ___.", opts: ["DCA", "IPO", "margin call"], why: "DCA juga melatih kebiasaan menabung, yang dalam jangka panjang sering lebih menentukan daripada pilihan produknya." }
      ] }
  ]
});

// ---------------------------------------------------------------- Investor Psychology
window.LEARN2.push({
  id: "u21", title: "Investor Psychology", icon: "brain",
  desc: "Musuh terbesar investor sering dirinya sendiri: takut rugi, FOMO, ikut-ikutan, dan terlalu percaya diri.",
  lessons: [
    { id: "u21l1", title: "Otak yang gampang tertipu", icon: "brain",
      goal: "Mengenali loss aversion, anchoring, dan overconfidence.",
      recap: ["Loss aversion: rugi terasa kira-kira dua kali lebih sakit daripada untung yang sama.", "Anchoring: terpaku pada angka pertama, misalnya harga beli.", "Overconfidence: merasa lebih jago daripada kenyataannya."],
      steps: [
        { t: "card", title: "Rugi lebih sakit", lead: "Kahneman dan Tversky: rugi terasa lebih berat daripada untung yang sama besar.", art: "heart-crack", text: ["Tahun 1979 Daniel Kahneman dan Amos Tversky menunjukkan bahwa manusia tidak menilai untung dan rugi secara seimbang."], vs: { a: ["smile", "Dapat Rp1 juta", "Senang."], b: ["frown", "Kehilangan Rp1 juta", "Sakitnya kira-kira dua kali lipat."] }, post: ["Ini disebut loss aversion. Akibatnya, investor sering menahan saham yang terus jatuh karena tidak mau mengakui rugi."], see: "Kahneman dan Tversky menerbitkan teori prospek" },
        { t: "pick", q: "Investor tetap menahan saham yang terus turun karena 'belum rugi kalau belum dijual'. Bias apa ini?", opts: ["Loss aversion", "Diversifikasi", "Compound interest"], why: "Rasa sakit mengakui rugi membuat orang menunda, padahal nilai uangnya sudah berkurang." },
        { t: "card", title: "Anchoring", art: "map-pin", text: ["Anchoring adalah terpaku pada angka pertama yang kita lihat."], tip: "Pasar tidak tahu dan tidak peduli berapa harga belimu.", ex: "Investor yang membeli di Rp5.000 merasa saham itu 'murah' di Rp3.000, padahal yang menentukan adalah prospek perusahaannya, bukan harga belimu." },
        { t: "card", title: "Terlalu percaya diri", art: "sparkles", text: ["Kebanyakan pengemudi merasa lebih jago dari rata-rata, dan kebanyakan investor juga begitu. Overconfidence membuat orang:"], list: [["repeat", "Terlalu sering bertransaksi"], ["package", "Menaruh terlalu banyak di satu saham"]], post: ["Penelitian berulang kali menunjukkan bahwa makin sering investor ritel bertransaksi, makin rendah hasil rata-ratanya, antara lain karena biaya."] },
        { t: "match", q: "Pasangkan bias dengan contohnya", pairs: [["Loss aversion", "Tidak mau jual saham yang terus jatuh"], ["Anchoring", "Menilai murah karena di bawah harga beli"], ["Overconfidence", "Yakin bisa menebak pasar tiap minggu"]], why: "Bias membuat kita merasa rasional padahal tidak. Mengenali namanya adalah langkah pertama melawannya." },
        { t: "tf", q: "Harga beli sebuah saham ikut menentukan nilai wajar saham itu hari ini.", a: false, why: "Nilai wajar ditentukan laba dan prospek perusahaan. Harga belimu hanya penting untukmu, bukan untuk pasar." }
      ] },
    { id: "u21l2", title: "FOMO dan ikut-ikutan", icon: "users",
      goal: "Mengenali herd behavior, FOMO, dan pola pump and dump.",
      recap: ["Herd behavior: membeli karena semua orang membeli.", "FOMO membuat orang membeli di dekat puncak.", "Pump and dump: harga digoreng naik, lalu bandar menjual ke pembeli yang terlambat."],
      steps: [
        { t: "card", title: "Tulip sampai GameStop", art: "users", text: ["Ikut-ikutan bukan hal baru. Polanya sama, berjarak hampir 400 tahun."], list: [["sprout", "Tulip, Belanda 1637", "Harga umbi tulip melambung karena semua orang ikut membeli, lalu ambruk dalam hitungan minggu."], ["trending-down", "Black Monday, 1987", "Bursa Amerika jatuh sekitar 22 persen dalam sehari."], ["globe", "Dot-com, 2000", "Howard Marks memperingatkan saham internet yang terlalu mahal lewat memo bubble.com, tak lama sebelum gelembungnya pecah."], ["gamepad-2", "GameStop, 2021", "Investor ritel di forum Reddit beramai-ramai membeli. Yang masuk awal untung besar; yang membeli di puncak karena takut ketinggalan rugi dalam."]], see: "GameStop short squeeze" },
        { t: "card", title: "FOMO", art: "users-round", text: ["FOMO (fear of missing out) adalah takut ketinggalan saat orang lain tampak untung. Biasanya FOMO paling kuat justru saat harga sudah naik tinggi."], tip: "Kalau alasan membelimu hanya 'semua orang beli', itu tanda bahaya." },
        { t: "pick", q: "Kapan FOMO biasanya paling kuat?", opts: ["Saat harga sudah naik tinggi dan ramai dibicarakan", "Saat harga sedang turun dan sepi", "Saat perusahaan baru merilis laporan keuangan"], why: "Cerita orang yang sudah untung paling banyak beredar setelah harga naik tinggi, justru saat risikonya paling besar." },
        { t: "card", title: "Saham gorengan", art: "flame", text: ["Di Indonesia dikenal dengan sebutan saham gorengan. Nama resminya pump and dump."], flow: { s: [["trending-up", "Pump: sekelompok orang membeli saham kecil yang sepi supaya harganya melonjak.", "key"], ["megaphone", "Mereka meramaikannya di media sosial."], ["users", "Pembeli baru berdatangan."], ["trending-down", "Dump: mereka menjual semuanya. Pembeli yang terlambat menanggung kejatuhannya.", "bad"]] } },
        { t: "tf", q: "Saham yang naik ratusan persen dalam seminggu tanpa berita kinerja adalah tanda kemungkinan saham gorengan.", a: true, why: "Kenaikan sebesar itu tanpa perubahan bisnis yang jelas biasanya digerakkan permainan harga, bukan nilai perusahaan." },
        { t: "order", q: "Ikut-ikutan dari masa ke masa. Urutkan dari yang paling lama", items: ["Tulip mania pecah di Belanda", "Black Monday", "Howard Marks menulis memo bubble.com", "GameStop short squeeze"], why: "Tulip 1637, Black Monday 1987, memo bubble.com Howard Marks tahun 2000, GameStop 2021. Polanya sama: harga naik karena semua orang ikut membeli." }
      ] },
    { id: "u21l3", title: "Disiplin mengalahkan emosi", icon: "shield-check",
      goal: "Menyusun kebiasaan yang melindungi keputusan investasi dari emosi.",
      recap: ["Buat aturan sebelum membeli: alasan, porsi maksimal, dan kapan menjual.", "Investor kontrarian membeli saat orang lain takut.", "Otomatiskan: DCA dan rebalancing mengurangi keputusan yang didorong emosi."],
      steps: [
        { t: "card", title: "Takut saat orang lain serakah", art: "shield-check", text: ["Buffett menulis: bersikaplah takut saat orang lain serakah, dan serakah saat orang lain takut."], ex: "Tahun 1939, saat Eropa memasuki perang, John Templeton meminjam uang dan membeli saham setiap perusahaan Amerika yang harganya di bawah 1 dolar. Banyak yang kemudian naik berlipat.", see: "Templeton membeli semua saham di bawah 1 dolar" },
        { t: "pick", q: "Investor kontrarian cenderung membeli saat...", opts: ["Pasar sedang panik dan harga jatuh", "Semua orang sedang euforia", "Harga sedang di puncak"], why: "Kontrarian berarti melawan arus. Tapi tetap butuh analisis: tidak semua yang jatuh layak dibeli." },
        { t: "card", title: "Aturan sebelum membeli", art: "list-checks", text: ["Sebelum membeli, tulis tiga hal:"], list: [["pencil-line", "Alasanmu membeli"], ["chart-pie", "Porsi maksimal dari portofolio"], ["circle-x", "Kondisi yang membuatmu menjual"]], num: true, tip: "Saat emosi naik, kamu tinggal membaca aturanmu sendiri. Jurnal investasi juga membantu: kamu bisa melihat pola kesalahanmu sendiri." },
        { t: "tf", q: "Membuat aturan investasi tertulis sebelum membeli membantu mengurangi keputusan karena emosi.", a: true, why: "Keputusan yang diambil dengan kepala dingin melindungimu dari dirimu sendiri saat pasar panik atau euforia." },
        { t: "match", q: "Pasangkan kebiasaan dengan bias yang dilawannya", pairs: [["Menabung saham rutin tiap bulan (DCA)", "Godaan menebak waktu terbaik"], ["Batas porsi per saham", "Overconfidence"], ["Aturan kapan menjual", "Loss aversion"], ["Cek laporan keuangan dulu", "FOMO"]], why: "Aturan yang dibuat dengan kepala dingin melindungimu saat emosi sedang tinggi." },
        { t: "blank", q: "Investor yang sengaja melawan arus pasar disebut ___.", opts: ["kontrarian", "spekulan", "debitur"], why: "Templeton dan Lo Kheng Hong sering disebut kontrarian." }
      ] }
  ]
});

// ---------------------------------------------------------------- Taxes for You
window.LEARN2.push({
  id: "u23", title: "Taxes for You", icon: "receipt",
  desc: "PPh 21, PTKP, PPN, dan pajak investasi: pajak yang benar-benar kamu bayar, dan kenapa negara memungutnya.",
  lessons: [
    { id: "u23l1", title: "Kenapa ada pajak", icon: "landmark",
      goal: "Menjelaskan fungsi pajak dan perbedaan pajak langsung dan tidak langsung.",
      recap: ["Pajak membiayai jalan, sekolah, rumah sakit, gaji aparat, dan subsidi.", "Pajak langsung dibayar dari penghasilan atau harta; pajak tidak langsung ikut dalam harga barang.", "Pajak juga dipakai untuk mengatur perilaku, misalnya cukai rokok."],
      steps: [
        { t: "card", title: "Harga peradaban", art: "landmark", text: ["Sebagian besar pendapatan negara Indonesia di APBN berasal dari pajak. Pajak punya tiga tugas:"], list: [["building-2", "Membiayai negara", "Jalan, sekolah, rumah sakit, tentara, dan subsidi energi."], ["scale", "Meratakan pendapatan"], ["sliders-horizontal", "Mengatur perilaku", "Cukai rokok sengaja dibuat tinggi supaya orang mengurangi rokok."]] },
        { t: "card", title: "Langsung dan tidak langsung", art: "receipt", text: ["Pajak dibedakan dari cara kamu membayarnya."], vs: { a: ["wallet", "Pajak langsung", "Dibayar dari penghasilan atau harta orang yang bersangkutan, misalnya PPh (pajak penghasilan) dan PBB (pajak bumi dan bangunan)."], b: ["shopping-cart", "Pajak tidak langsung", "Ikut dalam harga barang, jadi kamu membayarnya setiap berbelanja. Contoh terbesarnya PPN (pajak pertambahan nilai)."] } },
        { t: "match", q: "Pasangkan pajak dengan jenisnya", pairs: [["PPh dari gaji", "Pajak langsung"], ["PPN di struk belanja", "Pajak tidak langsung"], ["PBB rumah", "Pajak langsung"], ["Cukai rokok", "Pajak tidak langsung"]], why: "Pajak langsung dibayar sendiri oleh yang dikenai. Pajak tidak langsung dititipkan lewat harga barang." },
        { t: "pick", q: "Kenapa cukai rokok dibuat tinggi?", opts: ["Untuk mengurangi konsumsi sekaligus menambah pendapatan negara", "Supaya pabrik rokok untung lebih besar", "Karena rokok barang pokok"], why: "Cukai dipakai untuk barang yang konsumsinya ingin dikendalikan. Karena demand rokok inelastis, pendapatannya tetap besar." },
        { t: "card", title: "Pajak dan politik", art: "vote", text: ["Pajak selalu jadi perdebatan politik. Tahun 1981 Reagan memangkas tarif pajak tertinggi Amerika secara besar-besaran dengan janji ekonomi akan tumbuh lebih cepat."], tip: "Pertanyaan abadinya: siapa yang membayar berapa, dan untuk apa.", see: "Reagan memangkas pajak besar-besaran" },
        { t: "tf", q: "Orang yang tidak punya gaji tetap tidak membayar pajak sama sekali.", a: false, why: "Setiap kali berbelanja barang kena PPN, semua orang ikut membayar pajak lewat harga barang." }
      ] },
    { id: "u23l2", title: "Pajak dari gajimu", icon: "wallet",
      goal: "Menghitung kasar PPh 21 dengan PTKP dan tarif progresif.",
      recap: ["PTKP adalah bagian penghasilan yang tidak kena pajak; untuk lajang Rp54 juta setahun.", "Tarif progresif: makin tinggi penghasilan, makin tinggi tarif untuk lapisan berikutnya, bukan untuk seluruh penghasilan.", "Sejak 2024 NIK dipakai sebagai NPWP, dan SPT tahunan wajib dilaporkan."],
      steps: [
        { t: "card", title: "PTKP: bagian yang dibebaskan", art: "wallet", text: ["Tidak semua gaji kena pajak. Ada PTKP (penghasilan tidak kena pajak): untuk lajang tanpa tanggungan Rp54 juta setahun, atau Rp4,5 juta sebulan. Menikah dan punya anak menambah PTKP."], calc: { h: "Cara menghitung penghasilan kena pajak", rows: [["Penghasilan setahun", "gaji bruto"], ["Biaya jabatan dan iuran pensiun", "dikurangi", "down"], ["PTKP", "dikurangi", "down"], ["Penghasilan kena pajak", "sisanya", "sum"]] } },
        { t: "card", title: "Tarif berlapis", art: "layers", text: ["Menurut UU HPP, tarif PPh orang pribadi naik per lapisan penghasilan kena pajak:"], list: [["percent", "5% sampai Rp60 juta"], ["percent", "15% sampai Rp250 juta"], ["percent", "25% sampai Rp500 juta"], ["percent", "30% sampai Rp5 miliar"], ["percent", "35% di atas Rp5 miliar"]], calc: { h: "Penghasilan kena pajak Rp100 juta", rows: [["5% × Rp60 juta", "Rp3 juta"], ["15% × Rp40 juta", "Rp6 juta"], ["Total pajak", "Rp9 juta", "sum"]], note: "Bukan 15% × Rp100 juta. Tarif yang lebih tinggi hanya berlaku untuk lapisan di atas batasnya. Ini disebut tarif progresif." } },
        { t: "pick", q: "Penghasilan kena pajak Rp80 juta setahun. Berapa PPh-nya?", opts: ["Rp6 juta", "Rp12 juta", "Rp4 juta"], why: "5% x 60 juta = Rp3 juta, ditambah 15% x 20 juta = Rp3 juta. Totalnya Rp6 juta." },
        { t: "tf", q: "Naik gaji sampai masuk lapisan 15 persen membuat seluruh gajimu kena tarif 15 persen.", a: false, why: "Hanya bagian di atas Rp60 juta yang kena 15 persen. Karena itu naik gaji tidak pernah membuat penghasilan bersihmu turun." },
        { t: "card", title: "NPWP, SPT, Coretax", art: "file-text", text: ["Tiga hal yang perlu diingat karyawan:"], list: [["user", "NIK jadi NPWP", "Sejak pertengahan 2024 NIK di KTP dipakai sebagai NPWP."], ["file-text", "Tetap lapor SPT", "Karyawan biasanya dipotong PPh 21 oleh kantor, tapi tetap wajib melaporkan SPT tahunan."], ["smartphone", "Coretax", "Mulai 2025 pelaporan pindah ke sistem Coretax milik Direktorat Jenderal Pajak."]], tip: "Aturan dan angka bisa berubah, jadi selalu cek pajak.go.id." },
        { t: "blank", q: "Bagian penghasilan yang tidak kena pajak disebut ___.", opts: ["PTKP", "PPN", "SPT"], why: "PTKP melindungi penghasilan dasar supaya orang berpenghasilan rendah tidak terbebani pajak penghasilan." }
      ] },
    { id: "u23l3", title: "PPN dan pajak investasi", icon: "percent",
      goal: "Mengenali PPN dan pajak final atas bunga, saham, dividen, dan SBN.",
      recap: ["PPN dibayar konsumen lewat harga barang; tarif 12 persen berlaku untuk barang mewah sejak 2025.", "Banyak penghasilan investasi kena pajak final: dipotong langsung dan selesai.", "Membandingkan investasi sebaiknya memakai hasil setelah pajak."],
      steps: [
        { t: "card", title: "PPN di setiap struk", lead: "PPN dipungut di tiap tahap, tapi akhirnya ditanggung pembeli terakhir.", art: "receipt", text: ["PPN dipungut setiap kali barang atau jasa berpindah tangan dan nilainya bertambah, tapi bebannya akhirnya ditanggung pembeli terakhir. Sejak 1 Januari 2025:"], list: [["crown", "Barang mewah", "Tarif 12 persen."], ["shopping-cart", "Barang lain", "Secara efektif tetap setara 11 persen."], ["wheat", "Kebutuhan pokok", "Seperti beras, dibebaskan."]], see: "PPN 12 persen untuk barang mewah" },
        { t: "card", title: "Pajak final investasi", art: "percent", text: ["Pajak final dipotong langsung saat penghasilan diterima dan dianggap selesai."], list: [["landmark", "Bunga deposito dan tabungan", "20 persen, untuk saldo di atas batas tertentu."], ["chart-line", "Penjualan saham di bursa", "0,1 persen dari nilai jual."], ["receipt", "Kupon SBN", "10 persen."], ["coins", "Dividen", "10 persen, atau dibebaskan kalau diinvestasikan kembali di Indonesia sesuai syarat."]] },
        { t: "match", q: "Pasangkan penghasilan dengan pajak finalnya", pairs: [["Bunga deposito", "20 persen"], ["Kupon SBN ritel", "10 persen"], ["Menjual saham di bursa", "0,1 persen dari nilai jual"]], why: "Pajak final dipotong langsung saat penghasilan diterima, dengan tarif tetap." },
        { t: "pick", q: "Deposito berbunga 5 persen per tahun. Kira-kira berapa hasil bersihnya setelah pajak final 20 persen?", opts: ["4 persen", "5 persen", "1 persen"], why: "20 persen dari bunga 5 persen adalah 1 persen, jadi yang kamu terima sekitar 4 persen." },
        { t: "tf", q: "Membandingkan deposito dan SBN sebaiknya memakai hasil setelah pajak.", a: true, why: "Pajak deposito 20 persen, sedangkan kupon SBN 10 persen. Bunga yang terlihat sama bisa menghasilkan uang bersih yang berbeda." },
        { t: "card", title: "Kenapa ada kasus pajak", art: "gavel", text: ["Perusahaan besar kadang mengakali pajak dengan dua cara:"], list: [["plane", "Memindahkan laba", "Ke negara berpajak rendah."], ["arrow-left-right", "Memanipulasi harga", "Transaksi antar-anak usaha sendiri."]], post: ["Di Indonesia, kasus Asian Agri berakhir dengan Mahkamah Agung menghukum perusahaan membayar pajak terutang dan denda sekitar Rp2,5 triliun."], see: "Kasus pajak Asian Agri" }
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
        { t: "card", title: "Penolong terakhir", lead: "Saat orang panik, bank yang sehat pun bisa kolaps.", art: "life-buoy", text: ["Saat orang panik dan menarik uang dari bank, bank yang sehat pun bisa kolaps karena uangnya sedang dipinjamkan. Bank sentral bisa meminjamkan uang darurat agar kepanikan berhenti."], tip: "Peran ini disebut lender of last resort. Kepanikan bank 1907 di Amerika mendorong lahirnya The Fed tahun 1913.", see: "Bank sentral Amerika (The Fed) dibentuk" },
        { t: "match", q: "Pasangkan tugas bank sentral dengan contohnya", pairs: [["Menjaga nilai uang", "Mengendalikan inflasi lewat suku bunga"], ["Sistem pembayaran", "Mengatur QRIS dan transfer antarbank"], ["Lender of last resort", "Pinjaman darurat saat bank kekurangan uang"]], why: "Tiga tugas bank sentral: menjaga nilai uang, menjaga pembayaran tetap lancar, dan menolong bank saat panik." },
        { t: "card", title: "Bank Indonesia", art: "landmark", text: ["Tahun 1953 De Javasche Bank, bank sirkulasi zaman Belanda, dinasionalisasi menjadi Bank Indonesia. Tugasnya kini dirumuskan dalam undang-undang:"], list: [["banknote", "Menjaga stabilitas nilai rupiah", "Termasuk inflasi dan kurs."], ["qr-code", "Menjaga sistem pembayaran"], ["shield-check", "Ikut menjaga stabilitas sistem keuangan"]], see: "Bank Indonesia berdiri" },
        { t: "tf", q: "Bank sentral juga melayani tabungan masyarakat seperti bank biasa.", a: false, why: "Nasabah bank sentral adalah pemerintah dan bank-bank, bukan perorangan." },
        { t: "order", q: "Lahirnya bank sentral. Urutkan dari yang paling lama", items: ["Bank of England didirikan", "Bank sentral Amerika (The Fed) dibentuk", "Bank Indonesia berdiri", "Bank Indonesia menjadi independen"], why: "Bank of England 1694, The Fed 1913, Bank Indonesia 1953, BI independen 1999." }
      ] },
    { id: "u22l2", title: "BI rate dan alat-alatnya", icon: "gauge",
      goal: "Menjelaskan bagaimana suku bunga acuan menjalar ke ekonomi.",
      recap: ["Suku bunga acuan menjalar ke bunga deposito, kredit, dan kurs.", "Bunga naik mendinginkan inflasi; bunga turun mendorong kredit dan pertumbuhan.", "Efeknya butuh waktu berbulan-bulan, jadi bank sentral harus melihat ke depan."],
      steps: [
        { t: "card", title: "Satu angka, banyak efek", art: "gauge", text: ["BI menetapkan suku bunga acuan, BI-Rate. Angka ini menjalar ke mana-mana:"], flow: { s: [["landmark", "BI-Rate naik.", "key"], ["arrow-left-right", "Bunga antarbank ikut naik."], ["percent", "Bunga deposito dan kredit di bank-bank naik."], ["shopping-cart", "Orang dan perusahaan menunda berutang dan belanja."], ["thermometer", "Permintaan turun, inflasi mendingin.", "good"]] } },
        { t: "pick", q: "Inflasi sedang tinggi. Apa yang biasanya dilakukan bank sentral?", opts: ["Menaikkan suku bunga acuan", "Menurunkan suku bunga acuan", "Membagikan uang tunai"], why: "Bunga tinggi membuat kredit mahal dan menabung lebih menarik, sehingga belanja melambat." },
        { t: "card", title: "Obat yang pahit", art: "thermometer", text: ["Menaikkan bunga bisa menjinakkan inflasi, tapi ada harganya."], list: [["percent", "Akhir 1970-an", "Inflasi Amerika dua digit. Paul Volcker menaikkan suku bunga sampai sekitar 20 persen. Inflasi jinak, tapi Amerika sempat resesi dan pengangguran melonjak."], ["trending-up", "2022", "The Fed menaikkan bunga paling cepat dalam 40 tahun untuk melawan inflasi pascapandemi."]], see: "Volcker menaikkan suku bunga" },
        { t: "card", title: "Kurs juga ikut", art: "circle-dollar-sign", text: ["Bunga di Amerika ikut menentukan nasib rupiah."], flow: { s: [["percent", "Bunga di Amerika naik.", "key"], ["plane", "Uang investor keluar dari negara berkembang, termasuk Indonesia.", "bad"], ["trending-down", "Rupiah melemah.", "bad"], ["landmark", "BI sering ikut menaikkan bunga untuk menjaga rupiah, walaupun ekonomi dalam negeri sebenarnya butuh bunga rendah."]] }, see: "The Fed menaikkan bunga tercepat dalam 40 tahun" },
        { t: "tf", q: "Begitu suku bunga dinaikkan, inflasi langsung turun keesokan harinya.", a: false, why: "Efek bunga butuh berbulan-bulan sampai lebih dari setahun. Bank sentral harus memutuskan berdasarkan perkiraan ke depan." },
        { t: "match", q: "Pasangkan keputusan dengan efek yang diharapkan", pairs: [["Bunga naik", "Inflasi mendingin, rupiah lebih kuat"], ["Bunga turun", "Kredit dan belanja terdorong"], ["Menjual valas cadangan", "Menahan rupiah yang melemah"]], why: "Suku bunga adalah alat utama bank sentral, dan cadangan devisa adalah bantalan saat rupiah tertekan." }
      ] },
    { id: "u22l3", title: "QE dan independensi", icon: "printer",
      goal: "Menjelaskan quantitative easing dan kenapa bank sentral harus independen.",
      recap: ["QE: bank sentral membeli obligasi dalam jumlah besar untuk menurunkan bunga jangka panjang.", "Bank sentral yang dipaksa membiayai pemerintah cenderung memicu inflasi tinggi.", "Independensi BI diatur undang-undang sejak 1999, setelah pelajaran pahit BLBI."],
      steps: [
        { t: "card", title: "Saat bunga sudah nol", art: "printer", text: ["Setelah Lehman bangkrut, The Fed memangkas bunga hampir ke nol, tapi ekonomi tetap lesu. Akhir 2008 The Fed mulai membeli obligasi dan surat berharga perumahan dalam jumlah raksasa."], tip: "Ini disebut quantitative easing atau QE: bank sentral menciptakan uang baru untuk membeli aset, menurunkan bunga jangka panjang, dan mendorong kredit.", see: "The Fed memulai quantitative easing" },
        { t: "pick", q: "Dalam QE, bank sentral membeli...", opts: ["Obligasi dan surat berharga dalam jumlah besar", "Saham semua perusahaan", "Emas dari masyarakat"], why: "Pembelian obligasi menaikkan harganya dan menurunkan imbal hasilnya, sehingga bunga jangka panjang turun." },
        { t: "card", title: "Kenapa harus independen", art: "shield-check", text: ["Politisi suka uang murah menjelang pemilu."], flow: { h: "Kalau bank sentral bisa disuruh", s: [["vote", "Pemerintah menyuruh bank sentral mencetak uang untuk menutup defisit.", "key"], ["printer", "Uang beredar membanjir.", "bad"], ["flame", "Inflasi hampir pasti meledak, seperti Indonesia tahun 1960-an atau Zimbabwe tahun 2000-an.", "bad"]] }, tip: "Karena itu banyak negara memberi bank sentral independensi: pemerintah tidak boleh memerintahkan kebijakannya." },
        { t: "card", title: "Pelajaran BLBI", lead: "Krisis 1998: BI mengucurkan ratusan triliun ke bank, banyak yang tak kembali.", art: "landmark", text: ["Saat krisis 1997-1998, BI mengucurkan bantuan likuiditas ratusan triliun rupiah ke bank-bank, banyak yang tidak pernah kembali. Kasusnya masih ditagih negara sampai puluhan tahun kemudian."], tip: "Tahun 1999 undang-undang baru menjadikan BI independen dan melarangnya membiayai defisit pemerintah secara langsung, dengan pengecualian darurat.", see: "Bank Indonesia mengucurkan BLBI" },
        { t: "tf", q: "Bank sentral yang mudah disuruh mencetak uang untuk pemerintah cenderung memicu inflasi tinggi.", a: true, why: "Uang yang terus bertambah tanpa tambahan barang membuat harga naik, dan kepercayaan pada uang runtuh." },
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
        { t: "pick", q: "Mana contoh eksternalitas negatif?", opts: ["Asap pabrik membuat warga sekitar sakit", "Kamu membeli kopi seharga Rp20 ribu", "Perusahaan membayar gaji karyawan"], why: "Warga menanggung biaya yang tidak pernah mereka setujui dan tidak dibayar oleh pabrik." },
        { t: "card", title: "Pencemar membayar", lead: "Tahun 1920, Pigou mengusulkan pencemar membayar pajak sebesar kerusakannya.", art: "receipt", text: ["Tahun 1920 ekonom Arthur Pigou mengusulkan pajak setara kerusakan yang ditimbulkan, supaya biaya itu masuk ke harga. Pajak seperti ini disebut pajak Pigou."], tip: "Gas rumah kaca adalah eksternalitas terbesar: emisi di satu negara menghangatkan seluruh bumi." },
        { t: "tf", q: "Kalau biaya polusi tidak masuk ke harga, barang yang mencemari cenderung diproduksi terlalu banyak.", a: true, why: "Harga yang terlalu murah membuat permintaan lebih tinggi daripada kalau biaya sebenarnya dihitung." },
        { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Eksternalitas negatif", "Biaya yang ditanggung pihak lain"], ["Pajak Pigou", "Pajak setara kerusakan"], ["Eksternalitas positif", "Manfaat bagi pihak lain, seperti vaksin"]], why: "Eksternalitas adalah dampak yang dirasakan orang lain. Pajak Pigou membuat pencemar membayar dampak itu." },
        { t: "blank", q: "Biaya yang ditanggung orang lain, bukan pembuatnya, disebut ___.", opts: ["eksternalitas", "dividen", "inflasi"], why: "Disebut eksternal karena berada di luar transaksi antara penjual dan pembeli." }
      ] },
    { id: "u24l2", title: "Harga untuk karbon", icon: "thermometer",
      goal: "Membandingkan pajak karbon dan perdagangan karbon, serta tantangan transisi energi Indonesia.",
      recap: ["Perjanjian Paris 2015: hampir semua negara berjanji menahan pemanasan global.", "Pajak karbon menetapkan harga; perdagangan karbon menetapkan batas emisi lalu membiarkan izinnya diperjualbelikan.", "Indonesia masih sangat bergantung pada batu bara, sehingga transisinya mahal dan pelan."],
      steps: [
        { t: "card", title: "Paris 2015", lead: "Tahun 2015 di Paris, hampir semua negara sepakat menahan pemanasan bumi.", art: "earth", text: ["Di Paris, hampir semua negara di dunia sepakat menahan kenaikan suhu bumi jauh di bawah 2 derajat Celsius dibanding masa pra-industri."], post: ["Tiap negara menyusun target pengurangan emisinya sendiri. Indonesia ikut meratifikasinya."], see: "Perjanjian Paris disepakati" },
        { t: "card", title: "Pajak atau perdagangan", art: "thermometer", text: ["Ada dua cara memberi harga pada karbon:"], vs: { a: ["receipt", "Pajak karbon", "Setiap ton emisi dikenai tarif tetap."], b: ["arrow-left-right", "Cap and trade", "Pemerintah membatasi total emisi, lalu izin emisinya boleh diperjualbelikan."] }, post: ["Perusahaan yang bisa memangkas emisi dengan murah menjual izinnya ke yang kesulitan. Indonesia sudah membuka bursa karbon."] },
        { t: "pick", q: "Dalam sistem cap and trade, apa yang dibatasi pemerintah?", opts: ["Total emisi yang boleh dikeluarkan", "Harga listrik", "Jumlah pabrik"], why: "Batasnya pada total emisi. Harga izin emisi ditentukan pasar." },
        { t: "card", title: "Dilema batu bara", lead: "Listrik Indonesia sebagian besar dari batu bara, yang juga andalan ekspor.", art: "zap", text: ["Sebagian besar listrik Indonesia berasal dari PLTU batu bara, dan batu bara juga salah satu ekspor terbesar."], vs: { a: ["factory", "Menutup PLTU", "Biaya besar dan risiko listrik mahal."], b: ["sprout", "Modal transisi", "Panas bumi, matahari, dan nikel untuk baterai."] }, post: ["Program biodiesel B30 dan insentif mobil listrik adalah bagian dari transisi itu."], see: "Mandatori biodiesel B30" },
        { t: "tf", q: "Pajak karbon membuat barang yang emisinya tinggi jadi lebih mahal dibanding alternatif yang lebih bersih.", a: true, why: "Itulah tujuannya: mengubah harga relatif supaya pilihan bersih lebih menarik." },
        { t: "match", q: "Pasangkan kebijakan dengan caranya", pairs: [["Pajak karbon", "Tarif tetap per ton emisi"], ["Cap and trade", "Batas emisi dan izin yang bisa dijual"], ["Insentif mobil listrik", "Membuat pilihan bersih lebih murah"]], why: "Pajak karbon menetapkan harga, cap and trade menetapkan jumlah. Insentif membuat pilihan bersih lebih murah." }
      ] },
    { id: "u24l3", title: "ESG dan greenwashing", icon: "leaf",
      goal: "Menjelaskan ESG dalam investasi dan cara mengenali greenwashing.",
      recap: ["ESG menilai perusahaan dari sisi lingkungan, sosial, dan tata kelola.", "Risiko iklim bisa menjadi risiko keuangan: aset terdampar, bencana, dan aturan baru.", "Greenwashing: mengaku hijau tanpa bukti yang terukur."],
      steps: [
        { t: "card", title: "E, S, G", art: "leaf", text: ["ESG adalah singkatan Environmental, Social, Governance. Investor ESG tidak hanya melihat laba:"], list: [["leaf", "E: Environmental", "Emisi dan limbah."], ["users", "S: Social", "Perlakuan pada pekerja dan masyarakat."], ["shield-check", "G: Governance", "Kejujuran dan pengawasan manajemen."]], post: ["Di bursa Indonesia ada indeks khusus untuk perusahaan dengan skor ESG yang lebih baik."] },
        { t: "match", q: "Pasangkan masalah dengan huruf ESG-nya", pairs: [["Limbah tambang mencemari sungai", "E (lingkungan)"], ["Pekerja anak di pemasok", "S (sosial)"], ["Direksi memanipulasi laporan keuangan", "G (tata kelola)"]], why: "E soal alam, S soal manusia, G soal kejujuran dan pengawasan manajemen." },
        { t: "card", title: "Risiko iklim adalah risiko uang", art: "umbrella", text: ["Investor besar mulai menghitung risiko iklim, karena bisa menggerus laba:"], list: [["pickaxe", "Aset terdampar", "Tambang batu bara yang hari ini menguntungkan bisa menjadi stranded asset kalau dunia beralih dari batu bara."], ["droplets", "Cuaca ekstrem", "Banjir dan kekeringan."], ["gavel", "Aturan emisi baru"]] },
        { t: "pick", q: "Apa yang dimaksud stranded asset?", opts: ["Aset yang nilainya anjlok karena perubahan aturan atau teknologi", "Aset yang disimpan di luar negeri", "Aset yang dijamin pemerintah"], why: "Contohnya cadangan batu bara yang tidak bisa lagi ditambang atau dijual karena dunia berpindah ke energi bersih." },
        { t: "card", title: "Greenwashing", lead: "Greenwashing adalah klaim ramah lingkungan tanpa bukti.", art: "eye-off", text: ["Greenwashing adalah klaim ramah lingkungan yang tidak didukung bukti: logo daun di kemasan, kata 'hijau' di nama produk, tanpa data emisi atau target yang terukur. Tiga pertanyaan pengujinya:"], list: [["calculator", "Berapa angkanya?"], ["search", "Siapa yang mengaudit?"], ["calendar", "Kapan targetnya?"]] },
        { t: "tf", q: "Produk yang di kemasannya bertuliskan 'eco' pasti lebih ramah lingkungan.", a: false, why: "Tanpa data dan sertifikasi yang bisa diperiksa, klaim seperti itu bisa saja greenwashing." }
      ] }
  ]
});

// ---------------------------------------------------------------- Debt Traps
window.LEARN2.push({
  id: "u25", title: "Debt Traps", icon: "triangle-alert",
  desc: "Kartu kredit, paylater, dan pinjol: kenapa utang konsumtif cepat menggulung, dan cara keluar dari jeratnya.",
  lessons: [
    { id: "u25l1", title: "Kartu kredit dan paylater", icon: "credit-card",
      goal: "Menjelaskan cara kerja kartu kredit, paylater, dan bahaya bayar minimum.",
      recap: ["Kartu kredit dan paylater adalah utang, bukan uang tambahan.", "Membayar minimum membuat bunga berbunga dan utang lunas bertahun-tahun.", "Bayar lunas tagihan setiap bulan, atau jangan pakai."],
      steps: [
        { t: "card", title: "Uang orang lain", lead: "Tahun 1958, Bank of America mengirim 65.000 kartu kredit tanpa diminta.", art: "credit-card", text: ["Kartu kredit massal pertama lahir tahun 1958 ketika Bank of America mengirim 65.000 kartu ke warga Fresno, California, tanpa diminta. Banyak yang menunggak."], flow: { h: "Kartu kredit dan paylater sama-sama begini", s: [["credit-card", "Bank atau aplikasi membayari belanjamu."], ["calendar", "Kamu membayar kembali nanti."], ["percent", "Kalau tidak lunas tepat waktu, kena bunga.", "bad"]] }, see: "BankAmericard, kartu kredit massal pertama" },
        { t: "card", title: "Jebakan bayar minimum", art: "credit-card", text: ["Tagihan kartu kredit menawarkan pembayaran minimum, biasanya sebagian kecil dari total tagihan."], flow: { s: [["receipt", "Kamu hanya membayar minimum.", "key"], ["percent", "Sisanya dikenai bunga.", "bad"], ["repeat", "Bunga itu ikut dibungakan bulan berikutnya. Ini disebut bunga majemuk.", "bad"], ["hourglass", "Utang kecil bisa butuh bertahun-tahun untuk lunas, dan total yang dibayar jauh di atas harga barangnya.", "bad"]] } },
        { t: "pick", q: "Cara paling aman memakai kartu kredit adalah...", opts: ["Melunasi seluruh tagihan setiap bulan", "Membayar minimum setiap bulan", "Memakai limit sampai habis"], why: "Kalau tagihan dilunasi penuh sebelum jatuh tempo, umumnya tidak ada bunga belanja." },
        { t: "card", title: "Paylater: kecil tapi banyak", art: "smartphone", text: ["Paylater terasa ringan karena cicilannya kecil dan prosesnya satu klik."], list: [["layers", "Mudah menumpuk", "Di banyak aplikasi sekaligus."], ["receipt", "Denda keterlambatan", "Bisa besar."], ["file-text", "Tercatat di SLIK OJK", "Riwayat tunggakan bisa membuat pengajuan KPR atau kredit lain ditolak bertahun-tahun kemudian."]] },
        { t: "tf", q: "Tunggakan paylater bisa memengaruhi pengajuan KPR di masa depan.", a: true, why: "Penyedia paylater yang diawasi OJK melaporkan riwayat pembayaran ke SLIK, yang diperiksa bank saat menilai kredit." },
        { t: "blank", q: "Bunga yang dihitung dari utang plus bunga sebelumnya disebut bunga ___.", opts: ["majemuk", "tetap", "nol"], why: "Bunga majemuk bekerja untukmu saat menabung, dan melawanmu saat berutang." }
      ] },
    { id: "u25l2", title: "Pinjol dan bunga flat", icon: "smartphone",
      goal: "Membandingkan bunga flat dan efektif serta mengenali pinjol ilegal.",
      recap: ["Bunga flat dihitung dari pokok awal, sehingga bunga efektifnya hampir dua kali lipat.", "Pinjaman daring legal terdaftar dan diawasi OJK; yang ilegal sering memakai teror dan data kontak.", "Bandingkan pinjaman dari total biaya, bukan hanya besar cicilan."],
      steps: [
        { t: "card", title: "Flat dan efektif", art: "percent", text: ["Dua cara menghitung bunga yang angkanya terlihat mirip, padahal bebannya beda jauh."], calc: { h: "Pinjam Rp12 juta, 12 bulan, flat 1% sebulan", rows: [["Bunga bulan pertama", "Rp120.000"], ["Bunga bulan terakhir", "tetap Rp120.000", "bad", "padahal sisa utang tinggal Rp1 juta"], ["Setara bunga efektif", "hampir 2% sebulan", "sum bad"]], note: "Kalkulator di bagian Loans menunjukkan selisihnya." }, vs: { a: ["lock", "Bunga flat", "Dihitung dari pokok awal sepanjang masa pinjaman, walaupun pokoknya sudah kamu cicil."], b: ["trending-down", "Bunga efektif", "Dihitung dari sisa pokok, jadi makin lama makin kecil."] } },
        { t: "pick", q: "Bunga flat 1 persen sebulan dan bunga efektif 1 persen sebulan. Mana yang lebih mahal?", opts: ["Bunga flat", "Bunga efektif", "Sama saja"], why: "Bunga flat tetap dihitung dari pokok awal, padahal utangmu terus berkurang." },
        { t: "card", title: "Legal dan ilegal", art: "shield-check", text: ["Pinjaman daring atau fintech lending ada yang legal, ada yang ilegal."], vs: { a: ["badge-check", "Legal", "Terdaftar dan diawasi OJK, dengan batas bunga dan aturan penagihan."], b: ["triangle-alert", "Ilegal", "Tidak terdaftar, meminta akses ke seluruh kontak dan galeri, bunga dan denda berlipat, lalu meneror keluarga dan teman."] }, tip: "Cek status penyedia di situs OJK atau kontak OJK 157 sebelum meminjam.", see: "OJK mulai mengatur pinjaman P2P" },
        { t: "match", q: "Pasangkan ciri dengan kemungkinannya", pairs: [["Terdaftar di daftar OJK", "Pinjaman daring legal"], ["Minta akses semua kontak di ponsel", "Tanda bahaya pinjol ilegal"], ["Menawarkan pinjaman lewat SMS tanpa diminta", "Tanda bahaya pinjol ilegal"]], why: "Pinjol legal terdaftar di OJK. Yang meminta akses semua kontak atau menawarkan lewat SMS tanpa diminta hampir pasti ilegal." },
        { t: "tf", q: "Cicilan yang kecil sudah cukup untuk menilai sebuah pinjaman murah.", a: false, why: "Cicilan kecil bisa berarti tenor panjang dan total bunga besar. Bandingkan total yang harus dibayar." },
        { t: "card", title: "Gali lubang tutup lubang", art: "triangle-alert", text: ["Jebakan paling berbahaya adalah meminjam dari satu aplikasi untuk membayar aplikasi lain. Utangnya tidak berkurang, hanya bunganya yang bertambah. Kalau sudah terjebak:"], list: [["circle-x", "Berhenti meminjam baru"], ["list-checks", "Susun daftar semua utang"], ["handshake", "Minta restrukturisasi", "Hubungi pemberi pinjaman."]], num: true }
      ] },
    { id: "u25l3", title: "Keluar dari jerat utang", icon: "life-buoy",
      goal: "Menyusun strategi melunasi utang: avalanche, snowball, dan rasio cicilan sehat.",
      recap: ["Total cicilan sebaiknya tidak lebih dari sekitar sepertiga penghasilan.", "Avalanche: lunasi bunga tertinggi dulu. Snowball: lunasi saldo terkecil dulu.", "Dana darurat mencegah utang baru saat ada kejadian tak terduga."],
      steps: [
        { t: "card", title: "Berapa yang sehat", lead: "Patokan umum: total cicilan maksimal sekitar 30 sampai 35 persen penghasilan.", art: "gauge", text: ["Patokan umum di perbankan: total cicilan semua utang sebaiknya tidak lebih dari sekitar 30 sampai 35 persen penghasilan bulanan."], vs: { a: ["house", "Utang untuk aset", "Rumah atau pendidikan, yang bernilai."], b: ["shopping-cart", "Utang konsumtif", "Untuk gaya hidup, nilainya langsung hilang."] } },
        { t: "pick", q: "Gaji Rp10 juta sebulan. Berapa kira-kira batas total cicilan yang masih sehat?", opts: ["Sekitar Rp3 juta", "Sekitar Rp7 juta", "Rp10 juta"], why: "Sekitar 30 persen dari Rp10 juta adalah Rp3 juta. Sisanya untuk kebutuhan, tabungan, dan kejadian tak terduga." },
        { t: "card", title: "Avalanche dan snowball", art: "mountain", text: ["Bayar minimum semua utang dulu. Lalu uang lebihnya dipakai dengan salah satu cara ini:"], vs: { a: ["mountain", "Avalanche", "Lunasi utang berbunga paling tinggi dulu. Secara matematika paling hemat."], b: ["snowflake", "Snowball", "Lunasi utang dengan saldo terkecil dulu. Lebih mahal sedikit, tapi kemenangan cepat membantu tetap semangat."] } },
        { t: "match", q: "Pasangkan metode dengan urutannya", pairs: [["Avalanche", "Bunga tertinggi dulu"], ["Snowball", "Saldo terkecil dulu"], ["Gali lubang tutup lubang", "Utang baru untuk bayar utang lama"]], why: "Avalanche menghemat bunga paling banyak, snowball memberi semangat lewat utang yang cepat lunas. Gali lubang tutup lubang justru memperbesar utang." },
        { t: "card", title: "Krisis yang dimulai dari utang", art: "trending-down", text: ["Krisis 2008 berawal dari utang rumah tangga."], flow: { s: [["house", "Jutaan kredit rumah diberikan pada orang yang tidak sanggup membayar.", "bad"], ["package", "Kredit itu dibungkus menjadi surat berharga."], ["trending-down", "Gagal bayar menyebar dan memicu krisis.", "bad"]] }, tip: "Utang yang terlalu besar berbahaya bagi siapa pun: keluarga, perusahaan, sampai negara.", see: "Lehman Brothers bangkrut" },
        { t: "tf", q: "Dana darurat membantu mencegah orang terjebak utang baru saat ada kejadian mendadak.", a: true, why: "Tanpa dana darurat, biaya rumah sakit atau PHK sering ditutup dengan kartu kredit atau pinjol." }
      ] }
  ]
});

// ---------------------------------------------------------------- Fintech & Digital Money
window.LEARN2.push({
  id: "u26", title: "Fintech & Digital Money", icon: "qr-code",
  desc: "QRIS, dompet digital, bank digital, kripto, dan rupiah digital: uang yang makin tidak berwujud.",
  lessons: [
    { id: "u26l1", title: "QRIS dan dompet digital", icon: "qr-code",
      goal: "Menjelaskan cara kerja QRIS, dompet digital, dan bank digital.",
      recap: ["QRIS menyatukan semua kode QR pembayaran di Indonesia.", "Saldo dompet digital adalah uang elektronik yang diatur BI.", "Bank digital adalah bank berizin OJK, dan simpanannya bisa dijamin LPS."],
      steps: [
        { t: "card", title: "Satu kode untuk semua", art: "qr-code", text: ["Dulu tiap dompet digital punya kode QR sendiri, sehingga warung harus memajang banyak kode."], flow: { s: [["qr-code", "2019: BI meluncurkan QRIS, satu standar kode QR untuk semua aplikasi.", "key"], ["calendar-check", "Wajib dipakai sejak 1 Januari 2020."], ["plane", "Kini juga bisa dipakai di beberapa negara tetangga.", "good"]] }, see: "QRIS diluncurkan" },
        { t: "card", title: "Dompet digital dan bank digital", art: "smartphone", text: ["Sama-sama di aplikasi, tapi aturannya berbeda."], vs: { a: ["wallet", "Dompet digital", "GoPay, OVO, DANA, ShopeePay. Uang elektronik yang diatur BI, ada batas saldonya, dan bukan simpanan bank."], b: ["landmark", "Bank digital", "Bank sungguhan berizin OJK lewat aplikasi. Simpanannya bisa dijamin LPS selama memenuhi syarat."] }, see: "Gojek didirikan" },
        { t: "match", q: "Pasangkan produk dengan pengawasnya", pairs: [["Saldo dompet digital", "Uang elektronik, diatur BI"], ["Tabungan di bank digital", "Simpanan bank, diawasi OJK dan dijamin LPS"], ["Standar kode QR pembayaran", "QRIS dari BI"]], why: "Uang elektronik diatur BI. Simpanan di bank digital diawasi OJK dan dijamin LPS, sama seperti bank biasa." },
        { t: "pick", q: "Apa manfaat utama QRIS bagi pedagang kecil?", opts: ["Satu kode QR bisa menerima pembayaran dari banyak aplikasi", "Pedagang tidak perlu membayar pajak", "Harga barang otomatis turun"], why: "Sebelum QRIS, pedagang harus mendaftar dan memajang kode dari banyak aplikasi berbeda." },
        { t: "tf", q: "Saldo dompet digital dijamin LPS seperti tabungan bank.", a: false, why: "LPS menjamin simpanan di bank. Dompet digital adalah uang elektronik dengan aturan perlindungan sendiri dari BI." },
        { t: "card", title: "Uang yang tidak terasa", lead: "Bayar tanpa uang tunai membuat orang cenderung belanja lebih banyak.", art: "eye-off", text: ["Membayar dengan satu ketukan memang praktis, tapi penelitian menunjukkan orang cenderung belanja lebih banyak saat tidak memegang uang tunai."], tip: "Cek riwayat transaksi dompet digitalmu tiap bulan seperti kamu memeriksa rekening bank." }
      ] },
    { id: "u26l2", title: "Kripto: janji dan risiko", icon: "bitcoin",
      goal: "Menjelaskan blockchain, bitcoin, stablecoin, dan risikonya.",
      recap: ["Bitcoin lahir tahun 2009 sebagai uang digital tanpa bank sentral.", "Harga kripto sangat bergejolak; stablecoin pun bisa runtuh.", "Di Indonesia kripto boleh diperdagangkan sebagai aset, tapi bukan alat pembayaran."],
      steps: [
        { t: "card", title: "Buku besar bersama", art: "bitcoin", text: ["Tahun 2009 seseorang bernama samaran Satoshi Nakamoto meluncurkan bitcoin: uang digital tanpa bank sentral."], list: [["network", "Blockchain", "Buku besar semua transaksi, disalin ribuan komputer di seluruh dunia."], ["lock", "Dibatasi 21 juta", "Karena itu penggemarnya menyebutnya emas digital."]], see: "Bitcoin lahir" },
        { t: "card", title: "Naik-turun yang ekstrem", lead: "Harga bitcoin bisa melonjak sangat tinggi, lalu jatuh sangat dalam.", art: "trending-up-down", text: ["Harga bitcoin pernah naik puluhan ribu persen, tapi juga beberapa kali jatuh lebih dari 70 persen."], list: [["trending-down", "TerraUSD, 2022", "Stablecoin yang dijanjikan selalu bernilai 1 dolar, runtuh dalam beberapa hari."], ["heart-crack", "FTX", "Bursa kripto yang bangkrut setelah ketahuan memakai dana nasabah."]], see: "Terra-LUNA runtuh" },
        { t: "pick", q: "Apa pelajaran dari runtuhnya FTX?", opts: ["Aset di bursa kripto bisa hilang kalau bursanya bangkrut atau curang", "Kripto dijamin pemerintah", "Stablecoin tidak pernah turun"], why: "Selama aset dititipkan ke bursa, kamu bergantung pada kejujuran dan kesehatan bursa itu." },
        { t: "card", title: "Aturan di Indonesia", art: "gavel", text: ["Kripto di Indonesia diperlakukan sebagai aset, bukan uang."], vs: { a: ["x", "Tidak boleh", "Dipakai sebagai alat pembayaran. Alat pembayaran yang sah hanya rupiah."], b: ["check", "Boleh", "Diperdagangkan sebagai aset di pedagang yang berizin."] }, post: ["Sejak 2025 pengawasannya pindah dari Bappebti ke OJK."] },
        { t: "tf", q: "Di Indonesia, bitcoin sah dipakai untuk membayar belanja di toko.", a: false, why: "Undang-undang menetapkan rupiah sebagai satu-satunya alat pembayaran yang sah di Indonesia. El Salvador sempat menjadikan bitcoin alat bayar sah, tapi Indonesia tidak." },
        { t: "order", q: "Perjalanan bitcoin. Urutkan dari yang paling lama", items: ["Bitcoin lahir", "Bitcoin dipakai membeli pizza", "El Salvador menjadikan bitcoin alat bayar sah", "FTX bangkrut"], why: "Bitcoin lahir 2009, dipakai membeli pizza 2010, menjadi alat bayar sah di El Salvador 2021, lalu bursa kripto FTX bangkrut 2022. Naik-turunnya mengikuti kepercayaan." }
      ] },
    { id: "u26l3", title: "Uang digital bank sentral", icon: "landmark",
      goal: "Membedakan CBDC dari kripto dan uang elektronik swasta.",
      recap: ["CBDC adalah uang digital yang diterbitkan bank sentral sendiri.", "Tiongkok sudah menguji yuan digital; BI menyiapkan rupiah digital lewat Proyek Garuda.", "Bedanya dengan kripto: CBDC adalah kewajiban bank sentral dan nilainya sama dengan uang tunai."],
      steps: [
        { t: "card", title: "CBDC", lead: "CBDC adalah uang digital yang diterbitkan langsung oleh bank sentral.", text: ["CBDC (central bank digital currency) adalah uang digital yang diterbitkan langsung oleh bank sentral, setara dengan uang kertas tapi berbentuk digital."], vs: { a: ["wallet", "Saldo dompet digital", "Janji perusahaan swasta."], b: ["landmark", "CBDC", "Kewajiban bank sentral sendiri."] } },
        { t: "card", title: "Yuan digital dan rupiah digital", art: "landmark", text: ["Bank sentral di berbagai negara sedang mencobanya."], list: [["flag", "Tiongkok", "Termasuk yang paling cepat menguji yuan digital dalam skala besar."], ["flag", "Indonesia", "BI menyiapkan rupiah digital lewat Proyek Garuda, dimulai dari penggunaan antarbank sebelum kemungkinan dipakai masyarakat."]], see: "Proyek Garuda: rupiah digital" },
        { t: "match", q: "Pasangkan uang dengan penerbitnya", pairs: [["Rupiah digital", "Bank Indonesia"], ["Saldo dompet digital", "Perusahaan uang elektronik"], ["Bitcoin", "Tidak ada penerbit pusat"]], why: "Rupiah digital tetaplah rupiah dari BI. Saldo dompet digital adalah janji perusahaan. Bitcoin tidak punya penerbit pusat." },
        { t: "pick", q: "Apa beda utama rupiah digital dengan bitcoin?", opts: ["Rupiah digital diterbitkan BI dan nilainya sama dengan rupiah tunai", "Rupiah digital jumlahnya dibatasi 21 juta", "Bitcoin dijamin BI"], why: "Rupiah digital tetaplah rupiah; hanya bentuknya yang digital." },
        { t: "tf", q: "CBDC memunculkan kekhawatiran soal privasi, karena bank sentral bisa melihat transaksi.", a: true, why: "Karena itu desain CBDC banyak diperdebatkan: berapa banyak data transaksi yang boleh dilihat negara." },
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
        { t: "pick", q: "Negara dengan rasio Gini 0,6 dibanding negara dengan 0,3...", opts: ["Lebih timpang", "Lebih merata", "Lebih kaya"], why: "Makin mendekati 1, makin timpang. Gini tidak mengukur seberapa kaya sebuah negara, hanya seberapa rata." },
        { t: "card", title: "Garis kemiskinan", art: "gauge", text: ["BPS menghitung garis kemiskinan dari pengeluaran minimum untuk makanan dan kebutuhan dasar. Orang yang pengeluarannya di bawah garis itu dihitung miskin."], tip: "Bank Dunia memakai garis kemiskinan internasional dalam dolar. Karena garisnya berbeda, angka kemiskinan Indonesia versi BPS dan Bank Dunia bisa sangat berbeda." },
        { t: "card", title: "Empat puluh tahun yang mengubah hidup", lead: "Kemiskinan ekstrem Indonesia turun dari sekitar 74 persen ke 3,5 persen.", art: "trending-down", text: ["Menurut data Bank Dunia, porsi penduduk Indonesia yang hidup dengan kurang dari $2,15 sehari (disesuaikan dengan daya beli):"], calc: { h: "Kemiskinan ekstrem di Indonesia", rows: [["1984", "≈ 74%"], ["1996", "51%", "down good"], ["1998, krisis", "69%", "up bad"], ["2021", "≈ 3,5%", "down good"]], note: "Lihat grafik Kemiskinan dan Ketimpangan di bagian Charts." }, see: "Krisis Asia dimulai di Thailand" },
        { t: "pick", q: "Apa yang terjadi pada kemiskinan ekstrem Indonesia saat krisis 1998?", opts: ["Melonjak tajam setelah bertahun-tahun turun", "Terus turun seperti biasa", "Tidak berubah"], why: "Harga melonjak dan banyak orang kehilangan pekerjaan, sehingga jutaan orang kembali jatuh miskin." },
        { t: "card", title: "Kurva Kuznets", art: "chart-line", text: ["Dugaan dan kenyataan tidak selalu sama."], vs: { a: ["lightbulb", "Dugaan Kuznets", "Ketimpangan naik saat negara mulai industrialisasi, lalu turun saat negara makin kaya."], b: ["trending-up", "Sejak 1980-an", "Ketimpangan di banyak negara kaya justru naik lagi. Dugaan itu tidak otomatis berlaku."] }, see: "Kuznets menghitung pendapatan nasional Amerika" },
        { t: "tf", q: "Negara yang penduduknya rata-rata kaya (pendapatan per orangnya tinggi) pasti punya rasio Gini rendah.", a: false, why: "Amerika kaya tapi cukup timpang. Kemakmuran rata-rata dan pemerataan adalah dua hal berbeda." },
        { t: "blank", q: "Ukuran ketimpangan dari 0 sampai 1 disebut rasio ___.", opts: ["Gini", "P/E", "utang"], why: "Dinamai dari ahli statistik Italia, Corrado Gini." }
      ] },
    { id: "u27l2", title: "Kenapa ada negara kaya", icon: "earth",
      goal: "Menjelaskan faktor yang membuat negara tumbuh kaya.",
      recap: ["Institusi yang menjamin hak milik dan hukum yang adil mendorong orang berinvestasi.", "Pendidikan, kesehatan, dan infrastruktur menaikkan produktivitas.", "Korea Selatan dan Singapura melompat dalam satu generasi lewat ekspor, industri, dan pendidikan."],
      steps: [
        { t: "card", title: "Kaya dalam satu generasi", art: "rocket", text: ["Tahun 1960 Korea Selatan lebih miskin dari banyak negara Afrika. Dalam satu generasi keduanya ini melesat:"], list: [["flag", "Korea Selatan", "Industri ekspor, pendidikan massal, dan investasi besar."], ["flag", "Singapura", "Menarik pabrik asing, membangun pelabuhan, dan menjaga pemerintahan yang bersih."]], see: "Economic Development Board Singapura dibentuk" },
        { t: "card", title: "Institusi", art: "landmark", text: ["Banyak ekonom percaya kunci jangka panjangnya adalah institusi:"], list: [["gavel", "Hukum yang adil"], ["lock", "Hak milik yang aman"], ["shield-check", "Pemerintahan yang tidak korup"]], tip: "Kalau usaha bisa dirampas penguasa kapan saja, orang enggan menabung, berinvestasi, dan berinovasi." },
        { t: "match", q: "Pasangkan faktor dengan contohnya", pairs: [["Institusi", "Pengadilan yang adil dan hak milik aman"], ["Sumber daya manusia", "Pendidikan dan kesehatan yang baik"], ["Infrastruktur", "Pelabuhan, jalan, dan listrik"], ["Industri ekspor", "Pabrik yang menjual ke pasar dunia"]], why: "Keempatnya saling butuh. Pabrik ekspor sulit tumbuh tanpa pelabuhan, pekerja terampil, dan hukum yang adil." },
        { t: "card", title: "Kutukan sumber daya", art: "pickaxe", text: ["Kekayaan alam tidak otomatis membuat negara kaya. Negara yang terlalu bergantung pada minyak atau tambang sering lengah membangun industri lain, dan rawan korupsi. Ekonom menyebutnya resource curse."], ex: "Norwegia menghindarinya dengan menyimpan hasil minyak di dana abadi untuk generasi berikutnya." },
        { t: "pick", q: "Apa yang dimaksud kutukan sumber daya?", opts: ["Negara kaya tambang justru tumbuh lambat atau rawan korupsi", "Tambang selalu habis dalam sepuluh tahun", "Negara tanpa tambang pasti miskin"], why: "Uang mudah dari tambang bisa melemahkan dorongan membangun industri dan institusi yang baik." },
        { t: "tf", q: "Korea Selatan pernah lebih miskin dari banyak negara berkembang lain sebelum menjadi negara maju.", a: true, why: "Setelah Perang Korea, Korea Selatan termasuk negara termiskin di Asia." }
      ] },
    { id: "u27l3", title: "Indonesia Emas 2045?", icon: "flag",
      goal: "Menjelaskan bonus demografi dan middle-income trap bagi Indonesia.",
      recap: ["Bonus demografi: porsi penduduk usia kerja sedang besar, jendela yang tidak terbuka selamanya.", "Middle-income trap: negara tertahan di pendapatan menengah karena gagal naik ke industri bernilai tinggi.", "Kuncinya produktivitas: pendidikan, industri, dan institusi."],
      steps: [
        { t: "card", title: "Bonus demografi", lead: "Kini sebagian besar penduduk Indonesia berada di usia kerja.", art: "users", text: ["Saat ini sebagian besar penduduk Indonesia ada di usia kerja, sementara jumlah anak dan lansia relatif sedikit. Ini disebut bonus demografi, dan hanya terjadi sekali."], vs: { a: ["rocket", "Kalau produktif", "Ekonomi melesat."], b: ["hourglass", "Kalau banyak menganggur", "Atau bekerja dengan produktivitas rendah, kesempatannya lewat."] } },
        { t: "card", title: "Jebakan pendapatan menengah", lead: "Banyak negara naik ke pendapatan menengah, lalu tertahan di sana.", art: "lock", text: ["Banyak negara tumbuh cepat dari miskin ke menengah dengan upah murah, lalu tertahan karena upah naik tapi produktivitas tidak. Ini disebut middle-income trap."], vs: { a: ["lock", "Tertahan", "Brasil dan Argentina sering jadi contoh."], b: ["rocket", "Lolos", "Korea Selatan dan Taiwan, lewat teknologi dan pendidikan."] } },
        { t: "pick", q: "Apa yang paling dibutuhkan untuk lolos dari middle-income trap?", opts: ["Produktivitas tinggi lewat pendidikan, teknologi, dan industri bernilai tinggi", "Upah yang terus ditekan murah", "Mengekspor bahan mentah lebih banyak"], why: "Upah murah hanya membawa negara sampai level menengah. Untuk naik lagi, pekerja harus menghasilkan nilai lebih tinggi per jam." },
        { t: "card", title: "Target 2045", art: "flag", text: ["Pemerintah menargetkan Indonesia menjadi negara maju pada 2045, seratus tahun kemerdekaan. Strateginya antara lain:"], list: [["factory", "Hilirisasi nikel"], ["route", "Infrastruktur"], ["school", "Sekolah yang lebih baik"]], tip: "Untuk mencapainya, ekonomi perlu tumbuh jauh lebih cepat dari sekitar 5 persen per tahun selama dua dekade.", see: "Smelter nikel Morowali diresmikan" },
        { t: "tf", q: "Bonus demografi otomatis membuat negara kaya tanpa perlu kebijakan apa pun.", a: false, why: "Bonus demografi adalah peluang, bukan jaminan. Tanpa lapangan kerja dan pendidikan yang baik, peluang itu terbuang." },
        { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Bonus demografi", "Porsi usia kerja sedang besar"], ["Middle-income trap", "Tertahan di pendapatan menengah"], ["Hilirisasi", "Mengolah bahan mentah di dalam negeri"]], why: "Tiga istilah ini menentukan apakah Indonesia bisa menjadi negara maju sebelum penduduknya menua." }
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
        { t: "card", title: "Takut pada mesin", lead: "Awal abad ke-19, penenun Luddite di Inggris menghancurkan mesin tenun.", art: "factory", text: ["Awal abad ke-19 para penenun di Inggris, dikenal sebagai Luddite, menghancurkan mesin tenun karena takut kehilangan pekerjaan."], vs: { a: ["frown", "Jangka pendek", "Ketakutan mereka beralasan: banyak penenun memang jatuh miskin."], b: ["smile", "Jangka panjang", "Kain jadi jauh lebih murah, dan pekerjaan baru muncul di pabrik, transportasi, dan perdagangan."] } },
        { t: "card", title: "Hilang dan lahir", art: "repeat", text: ["Tahun 1900 sebagian besar orang Amerika bekerja di pertanian. Kini hanya sekitar satu persen, tapi tidak berarti sisanya menganggur."], post: ["Pekerjaan seperti pengembang aplikasi, pengemudi ojek daring, dan pembuat konten belum ada 30 tahun lalu."], see: "Gojek didirikan" },
        { t: "pick", q: "Apa pola umum dari revolusi teknologi sebelumnya?", opts: ["Sebagian pekerjaan hilang, pekerjaan baru muncul, tapi transisinya berat bagi yang tergantikan", "Semua pekerjaan langsung hilang selamanya", "Tidak ada pekerjaan yang berubah"], why: "Secara total ekonomi tumbuh, tapi pekerja yang tergantikan sering butuh bertahun-tahun untuk pulih." },
        { t: "card", title: "Produktivitas dan upah", art: "trending-up", text: ["Pekerja yang dibantu mesin bisa menghasilkan lebih banyak per jam. Dalam jangka panjang, produktivitas yang lebih tinggi adalah sumber utama kenaikan upah dan standar hidup."], tip: "Pertanyaannya selalu sama: siapa yang menikmati hasil produktivitas itu, pekerja atau pemilik mesin?" },
        { t: "tf", q: "Sejarah menunjukkan teknologi baru selalu membuat pengangguran naik permanen.", a: false, why: "Pengangguran naik di sektor tertentu, tapi dalam jangka panjang pekerjaan baru bermunculan. Yang permanen adalah perubahan jenis pekerjaannya." },
        { t: "blank", q: "Hasil kerja per jam per pekerja disebut ___.", opts: ["produktivitas", "inflasi", "likuiditas"], why: "Kenaikan produktivitas adalah sumber utama kenaikan standar hidup dalam jangka panjang." }
      ] },
    { id: "u28l2", title: "AI generatif", icon: "bot",
      goal: "Menjelaskan apa yang berbeda dari AI generatif dan pekerjaan mana yang terdampak.",
      recap: ["AI generatif bisa menulis, merangkum, menerjemahkan, dan membuat gambar.", "Berbeda dari otomasi sebelumnya, AI menyentuh pekerjaan kantor dan berpendidikan tinggi.", "Banyak pekerjaan tidak hilang seluruhnya, tapi sebagian tugasnya berubah."],
      steps: [
        { t: "card", title: "ChatGPT dan setelahnya", art: "bot", text: ["Akhir November 2022 ChatGPT dirilis dan dalam beberapa bulan dipakai ratusan juta orang. Untuk pertama kalinya, mesin bisa menulis esai, kode, dan email dengan bahasa yang lancar."], tip: "Teknologi ini disebut AI generatif: model yang belajar dari teks dan gambar dalam jumlah raksasa lalu menghasilkan konten baru.", see: "ChatGPT dirilis" },
        { t: "card", title: "Giliran pekerjaan kantor", art: "briefcase", text: ["Gelombang otomatisasi kali ini menyentuh pekerjaan yang berbeda."], vs: { a: ["factory", "Robot pabrik", "Menggantikan pekerjaan fisik yang berulang."], b: ["bot", "AI generatif", "Menyentuh pekerjaan kantor: menulis laporan, menerjemahkan, layanan pelanggan, menyusun kode, menganalisis dokumen."] }, tip: "Banyak pekerjaan tidak hilang seluruhnya. Yang berubah adalah sebagian tugasnya, misalnya draf pertama dikerjakan AI lalu diperiksa manusia." },
        { t: "pick", q: "Pekerjaan mana yang tugas-tugasnya paling banyak tersentuh AI generatif?", opts: ["Penerjemah dan penulis laporan", "Tukang ledeng", "Perawat yang merawat pasien langsung"], why: "Tugas yang berbasis teks di depan layar paling mudah dibantu AI. Pekerjaan fisik dan tatap muka lebih sulit diotomasi." },
        { t: "card", title: "Halusinasi", art: "eye-off", text: ["AI generatif bisa terdengar yakin padahal salah: mengarang sumber, angka, atau kutipan. Ini disebut halusinasi."], tip: "Karena itu kemampuan memeriksa fakta dan menilai hasil AI justru makin penting." },
        { t: "tf", q: "Jawaban AI generatif selalu benar karena dilatih dengan banyak data.", a: false, why: "AI bisa berhalusinasi. Selalu periksa angka, nama, dan sumber penting." },
        { t: "match", q: "Pasangkan teknologi dengan pekerjaan yang paling disentuhnya", pairs: [["Mesin tenun abad ke-19", "Penenun tangan"], ["Robot pabrik", "Pekerjaan perakitan berulang"], ["AI generatif", "Pekerjaan kantor berbasis teks"]], why: "Setiap gelombang teknologi menyentuh pekerjaan yang berbeda. AI generatif menyentuh pekerjaan berbasis teks." }
      ] },
    { id: "u28l3", title: "Bersiap untuk AI", icon: "rocket",
      goal: "Menyusun cara menyiapkan diri dan memahami dampak AI pada ekonomi.",
      recap: ["Gunakan AI sebagai alat, sambil menguasai keahlian yang sulit digantikan.", "Manfaat AI bisa terkonsentrasi pada pemilik teknologi; kebijakan menentukan pemerataannya.", "Belajar terus-menerus menjadi kebiasaan wajib."],
      steps: [
        { t: "card", title: "Alat, bukan lawan", lead: "Ancaman terbesarnya bukan AI, tapi orang lain yang pandai memakai AI.", art: "wrench", text: ["Orang yang paling terancam bukan yang bersaing dengan AI, melainkan yang bersaing dengan orang lain yang memakai AI dengan baik. Keahlian yang sulit digantikan:"], list: [["search", "Menilai dan memeriksa"], ["users", "Berkomunikasi dengan manusia"], ["map-pin", "Memahami konteks lokal"], ["shield-check", "Bertanggung jawab atas keputusan"]] },
        { t: "pick", q: "Keahlian mana yang paling tahan terhadap otomasi AI?", opts: ["Menilai hasil, memahami konteks, dan bertanggung jawab atas keputusan", "Mengetik ulang dokumen", "Menyalin data dari satu tabel ke tabel lain"], why: "Tugas rutin berbasis teks mudah dikerjakan AI. Penilaian dan tanggung jawab tetap butuh manusia." },
        { t: "card", title: "Siapa yang menikmati hasilnya", lead: "Membangun AI butuh modal raksasa, jadi hanya segelintir perusahaan yang mampu.", art: "users", text: ["Membangun model AI butuh chip, pusat data, dan modal raksasa, sehingga hanya segelintir perusahaan yang mampu. Keuntungan awal AI pun terkonsentrasi di sana."], tip: "Seperti revolusi industri, apakah manfaatnya menyebar luas sangat bergantung pada pendidikan, persaingan, dan kebijakan pajak." },
        { t: "tf", q: "Kalau keuntungan AI hanya dinikmati segelintir perusahaan, ketimpangan bisa meningkat.", a: true, why: "Pemilik teknologi dan modal mendapat bagian besar, sementara pekerja yang tergantikan kehilangan penghasilan, kecuali ada kebijakan yang menyeimbangkan." },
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
        { t: "card", title: "Mikro dan makro", art: "search", text: ["Tahun 1933 ekonom Norwegia Ragnar Frisch memperkenalkan istilah mikroekonomi dan makroekonomi."], vs: { a: ["search", "Mikro: dari dekat", "Kenapa harga cabai naik, berapa harga yang dipasang warung kopi, berapa jam kamu mau lembur."], b: ["globe", "Makro: gambaran besar", "PDB, inflasi, pengangguran, dan suku bunga satu negara."] }, see: "Frisch memperkenalkan istilah mikro dan makroekonomi" },
        { t: "match", q: "Masuk mikro atau makro?", pairs: [["Harga tiket konser naik karena peminatnya banyak", "Mikro"], ["Inflasi Indonesia tahun ini", "Makro"], ["Warung menambah satu karyawan", "Mikro"], ["Bank Indonesia menurunkan BI Rate", "Makro"]], why: "Mikro melihat satu pasar atau satu usaha. Makro melihat seluruh ekonomi." },
        { t: "card", title: "Satu langkah lagi", art: "plus", text: ["Ekonom jarang bertanya 'semua atau tidak sama sekali'. Mereka bertanya: kalau saya menambah satu lagi, apa untung dan ruginya? Inilah berpikir di margin.", "Toko roti akan memanggang satu loyang lagi selama tambahan penjualannya lebih besar dari tambahan biaya tepung, listrik, dan tenaga."], vs: { a: ["smile", "Satu jam belajar tambahan", "Sebelum ujian, manfaatnya besar."], b: ["frown", "Jam ke-10 tanpa tidur", "Manfaatnya kecil, biayanya besar."] }, tip: "Margin yang menentukan kapan berhenti." },
        { t: "pick", q: "Kapan perusahaan sebaiknya berhenti menambah produksi?", opts: ["Saat biaya membuat satu unit tambahan sudah melebihi pendapatan dari unit itu", "Saat pabrik penuh", "Saat untung totalnya mulai positif"], why: "Selama satu unit tambahan masih memberi pendapatan lebih besar dari biayanya, menambah produksi menambah untung." },
        { t: "card", title: "Jebakan sunk cost", art: "circle-x", text: ["Sunk cost adalah biaya yang sudah keluar dan tidak bisa kembali, apa pun keputusanmu.", "Tiket bioskop sudah dibeli, tapi filmnya membosankan. Uang tiket tetap hilang entah kamu bertahan atau pulang."], tip: "Yang perlu ditimbang hanya: dua jam ke depan lebih berharga dipakai untuk apa?" },
        { t: "tf", q: "Proyek yang sudah menghabiskan banyak uang harus dilanjutkan supaya uangnya tidak sia-sia.", a: false, why: "Uang yang sudah keluar tetap hilang. Lanjutkan hanya kalau manfaat ke depan lebih besar dari biaya ke depan." }
      ] },
    { id: "u29l2", title: "Biaya dan skala usaha", icon: "factory",
      goal: "Membedakan biaya tetap dan variabel, menghitung titik impas, dan memahami skala ekonomi.",
      recap: ["Biaya tetap tidak berubah walau produksi naik; biaya variabel naik mengikuti produksi.", "Titik impas = biaya tetap dibagi selisih harga dan biaya variabel per unit.", "Skala ekonomi membuat biaya per unit turun saat produksi makin besar."],
      steps: [
        { t: "card", title: "Dua jenis biaya", art: "receipt", text: ["Biaya usaha terbagi dua:"], vs: { a: ["lock", "Biaya tetap", "Dibayar berapa pun yang terjual: sewa tempat, cicilan mesin, gaji tetap."], b: ["sliders-horizontal", "Biaya variabel", "Naik turun mengikuti produksi: bahan baku, kemasan, ongkos kirim per paket."] } },
        { t: "match", q: "Pasangkan biaya warung kopi dengan jenisnya", pairs: [["Sewa ruko per bulan", "Biaya tetap"], ["Biji kopi dan susu", "Biaya variabel"], ["Cicilan mesin espresso", "Biaya tetap"], ["Gelas plastik", "Biaya variabel"]], why: "Biaya tetap dibayar berapa pun yang terjual. Biaya variabel naik-turun mengikuti jumlah produksi." },
        { t: "card", title: "Titik impas", art: "scale", text: ["Setiap gelas yang terjual menyumbang selisih harga jual dan biaya variabelnya. Selisih ini dipakai untuk menutup biaya tetap. Titik impas adalah saat semua biaya tetap sudah tertutup; di atasnya, barulah usaha untung."], calc: { h: "Kedai kopi", rows: [["Sewa dan cicilan sebulan", "Rp9 juta"], ["Harga jual segelas", "Rp20.000"], ["Biaya bahan segelas", "−Rp8.000", "down"], ["Sumbangan tiap gelas", "Rp12.000", "sum"], ["Titik impas: 9 juta ÷ 12 ribu", "750 gelas sebulan", "sum good", "sekitar 25 gelas sehari"]] } },
        { t: "pick", q: "Biaya tetap Rp6 juta, harga Rp15 ribu, biaya variabel Rp5 ribu per unit. Berapa titik impasnya?", opts: ["600 unit", "400 unit", "1.200 unit"], why: "Tiap unit menyumbang 15 - 5 = Rp10 ribu. Rp6 juta dibagi Rp10 ribu = 600 unit." },
        { t: "card", title: "Makin besar, makin murah", lead: "Pabrik besar bisa membuat tiap bungkus mi jauh lebih murah.", art: "factory", text: ["Pabrik mi instan yang membuat jutaan bungkus bisa menekan biaya per bungkus jauh di bawah usaha rumahan:"], list: [["wheat", "Membeli tepung dalam jumlah raksasa", "Dengan harga murah."], ["factory", "Membagi biaya mesin", "Ke banyak sekali bungkus."]], post: ["Inilah skala ekonomi. Ia menjelaskan kenapa banyak industri dikuasai segelintir perusahaan besar. Tapi ada batasnya: perusahaan yang terlalu besar bisa lamban dan boros."] },
        { t: "tf", q: "Skala ekonomi membuat biaya per unit turun ketika produksi bertambah.", a: true, why: "Biaya tetap dibagi ke lebih banyak unit, dan pembelian besar mendapat harga lebih murah." }
      ] },
    { id: "u29l3", title: "Bentuk pasar", icon: "users",
      goal: "Membedakan persaingan sempurna, persaingan monopolistik, oligopoli, dan monopoli.",
      recap: ["Makin banyak penjual, makin kecil kekuatan tiap penjual atas harga.", "Persaingan monopolistik bersaing lewat merek dan rasa; oligopoli dikuasai sedikit pemain besar.", "Monopoli bisa memasang harga tinggi, karena itu negara punya aturan persaingan usaha."],
      steps: [
        { t: "card", title: "Dari ramai ke sendirian", art: "users", text: ["Bentuk pasar dibedakan dari banyaknya penjual dan seberapa mirip barangnya."], vs: { a: ["wheat", "Persaingan sempurna", "Banyak penjual barang yang sama persis, seperti petani cabai di pasar induk. Tidak ada yang bisa menaikkan harga sendirian."], b: ["store", "Persaingan monopolistik", "Banyak penjual, tapi barangnya dibedakan lewat merek dan rasa, seperti kedai kopi dan warung bakso. Masing-masing punya sedikit kekuatan harga."] } },
        { t: "card", title: "Sedikit pemain, satu pemain", art: "crown", text: ["Makin sedikit penjual, makin besar kekuatan mereka atas harga."], vs: { a: ["users", "Oligopoli", "Segelintir perusahaan besar, seperti operator seluler atau maskapai. Mereka saling mengamati dan kadang tergoda bersekongkol."], b: ["crown", "Monopoli", "Satu penjual. Ia bisa memasang harga lebih tinggi dan produksi lebih sedikit."] }, ex: "Standard Oil milik Rockefeller pernah menguasai sekitar 90 persen kilang minyak Amerika sampai dipecah pengadilan.", see: "Standard Oil dipecah" },
        { t: "match", q: "Pasangkan contoh dengan bentuk pasarnya", pairs: [["Petani cabai di pasar induk", "Persaingan sempurna"], ["Kedai kopi dengan merek masing-masing", "Persaingan monopolistik"], ["Tiga operator seluler besar", "Oligopoli"], ["Satu-satunya pemasok listrik di sebuah pulau", "Monopoli"]], why: "Makin sedikit penjualnya dan makin berbeda produknya, makin besar kuasa penjual atas harga." },
        { t: "pick", q: "Kenapa monopoli cenderung merugikan konsumen?", opts: ["Tanpa pesaing, penjual bisa menaikkan harga dan mengurangi produksi", "Karena barangnya selalu palsu", "Karena monopoli dilarang memakai teknologi"], why: "Tanpa ancaman pesaing, tidak ada yang memaksa harga turun atau mutu naik." },
        { t: "card", title: "Wasit persaingan", art: "gavel", text: ["Di Indonesia, persaingan usaha diawasi KPPU berdasarkan UU Nomor 5 Tahun 1999. Kartel harga dan penyalahgunaan posisi dominan bisa dihukum denda."], tip: "Tidak semua monopoli buruk. Untuk jaringan listrik atau air, satu jaringan lebih efisien daripada dua yang tumpang tindih. Itu disebut monopoli alamiah, dan harganya biasanya diatur negara." },
        { t: "tf", q: "Di pasar persaingan sempurna, satu petani bisa menaikkan harga cabai sesukanya.", a: false, why: "Pembeli akan pindah ke ratusan petani lain yang menjual cabai yang sama dengan harga pasar." }
      ] },
    { id: "u29l4", title: "Saat pasar gagal", icon: "triangle-alert",
      goal: "Mengenali kegagalan pasar: eksternalitas, barang publik, dan informasi asimetris.",
      recap: ["Eksternalitas adalah dampak transaksi pada orang yang tidak ikut bertransaksi.", "Barang publik sulit dibiayai pasar karena orang bisa ikut menikmati tanpa membayar (free rider).", "Informasi asimetris bisa merusak pasar, seperti pasar mobil bekas dalam tulisan Akerlof."],
      steps: [
        { t: "card", title: "Pasar tidak selalu benar", art: "triangle-alert", text: ["Pasar bekerja baik kalau harga mencerminkan semua biaya dan manfaat. Kalau tidak, ekonom menyebutnya kegagalan pasar. Contoh paling umum adalah eksternalitas:"], flow: { s: [["factory", "Pabrik membuang limbah ke sungai.", "key"], ["ship", "Nelayan di hilir menanggung kerugiannya, tapi pabrik tidak membayar.", "bad"], ["tag", "Harga barangnya terlalu murah, produksinya terlalu banyak.", "bad"]] } },
        { t: "card", title: "Penumpang gelap", art: "users", text: ["Lampu jalan, mercusuar, dan pertahanan negara dinikmati semua orang, dibayar atau tidak. Ini disebut barang publik."], flow: { s: [["users", "Orang bisa ikut menikmati tanpa membayar. Masalah ini disebut free rider.", "key"], ["store", "Sulit menjualnya lewat pasar.", "bad"], ["receipt", "Karena itu barang publik biasanya dibiayai pajak.", "good"]] } },
        { t: "pick", q: "Mana yang paling tepat disebut barang publik?", opts: ["Lampu penerangan jalan", "Sepiring nasi goreng", "Tiket pesawat"], why: "Satu orang menikmati lampu jalan tidak mengurangi jatah orang lain, dan sulit melarang orang yang tidak membayar untuk ikut menikmatinya." },
        { t: "card", title: "Pasar mobil bekas", art: "truck", text: ["Tahun 1970 George Akerlof menulis The Market for Lemons. Penjual mobil bekas tahu mobilnya bagus atau rusak, pembeli tidak."], flow: { s: [["tag", "Pembeli hanya mau membayar harga rata-rata.", "key"], ["frown", "Pemilik mobil bagus enggan menjual.", "bad"], ["truck", "Yang tersisa di pasar makin banyak mobil buruk. Pasarnya menyusut.", "bad"]] }, tip: "Ini disebut informasi asimetris. Garansi, inspeksi, dan ulasan adalah cara pasar melawannya.", see: "Akerlof menerbitkan The Market for Lemons" },
        { t: "match", q: "Pasangkan masalah dengan jenis kegagalan pasarnya", pairs: [["Asap pabrik mengganggu warga sekitar", "Eksternalitas negatif"], ["Warga enggan iuran ronda tapi tetap merasa aman", "Free rider"], ["Penjual tahu cacat barangnya, pembeli tidak", "Informasi asimetris"]], why: "Pasar gagal saat biaya atau manfaatnya jatuh ke orang lain, atau saat satu pihak tahu jauh lebih banyak." },
        { t: "tf", q: "Pajak karbon adalah cara memasukkan biaya polusi ke dalam harga.", a: true, why: "Pajak membuat pencemar ikut membayar kerugian yang selama ini ditanggung orang lain, sehingga eksternalitasnya masuk ke harga." }
      ] },
    { id: "u29l5", title: "Teori permainan", icon: "puzzle",
      goal: "Memahami dilema tahanan, keseimbangan Nash, dan kenapa kartel sulit bertahan.",
      recap: ["Teori permainan mempelajari keputusan yang hasilnya bergantung pada keputusan orang lain.", "Keseimbangan Nash: tidak ada pemain yang mau mengubah pilihannya sendirian.", "Dilema tahanan menjelaskan perang harga dan kenapa kartel mudah pecah."],
      steps: [
        { t: "card", title: "Keputusan yang saling bergantung", art: "puzzle", text: ["Harga yang tepat untuk tokomu bergantung pada harga toko sebelah. Teori permainan mempelajari keadaan seperti ini."], tip: "Tahun 1950 John Nash menunjukkan bahwa permainan semacam ini selalu punya titik keseimbangan: keadaan ketika tidak ada pemain yang untung kalau mengubah pilihannya sendirian. Itulah keseimbangan Nash.", see: "Nash menerbitkan konsep keseimbangan Nash" },
        { t: "card", title: "Dilema tahanan", art: "lock", text: ["Dua tersangka diperiksa terpisah. Hukumannya bergantung pada pilihan keduanya:"], calc: { h: "Hukuman untuk masing-masing", rows: [["Keduanya diam", "1 tahun", "good"], ["Satu mengaku, satu diam", "bebas / 10 tahun", "", "yang mengaku bebas, yang diam 10 tahun"], ["Keduanya mengaku", "5 tahun", "bad"]] }, post: ["Apa pun pilihan temannya, mengaku selalu lebih menguntungkan bagi diri sendiri. Akhirnya keduanya mengaku dan dihukum 5 tahun, padahal kalau sama-sama diam cukup 1 tahun."] },
        { t: "pick", q: "Dua SPBU bersebelahan. Kalau keduanya pasang harga tinggi, sama-sama untung besar. Tapi yang memotong harga sendirian merebut semua pembeli. Apa yang paling mungkin terjadi?", opts: ["Keduanya memotong harga dan untungnya sama-sama menipis", "Keduanya bertahan di harga tinggi selamanya", "Keduanya tutup"], why: "Ini dilema tahanan. Masing-masing tergoda memotong harga, sehingga keseimbangannya justru perang harga." },
        { t: "card", title: "Kenapa kartel rapuh", art: "handshake", text: ["Kartel adalah kesepakatan para penjual untuk membatasi produksi supaya harga naik."], flow: { s: [["handshake", "Anggota sepakat membatasi produksi. Harga naik.", "key"], ["eye-off", "Setiap anggota tergoda diam-diam memproduksi lebih banyak.", "bad"], ["heart-crack", "Anggota saling curiga, kesepakatan runtuh, harga anjlok.", "bad"]] }, ex: "OPEC berkali-kali menghadapi anggota yang melanggar kuota.", see: "OPEC didirikan" },
        { t: "tf", q: "Dalam keseimbangan Nash, hasilnya selalu yang terbaik untuk semua pemain.", a: false, why: "Dilema tahanan menunjukkan keseimbangan Nash bisa lebih buruk bagi semua pemain dibanding kalau mereka bisa saling percaya." },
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
        { t: "match", q: "Pasangkan dengan komponen permintaan agregat", pairs: [["Keluarga membeli motor baru", "Konsumsi"], ["Pabrik membeli mesin baru", "Investasi"], ["Pemerintah membangun jalan tol", "Belanja pemerintah"], ["Batu bara dijual ke India", "Ekspor"]], why: "Permintaan agregat adalah jumlah belanja empat pihak: rumah tangga, perusahaan, pemerintah, dan pembeli luar negeri." },
        { t: "card", title: "Output gap", lead: "Output potensial adalah produksi saat pekerja dan mesin dipakai secara wajar.", art: "gauge", text: ["Output potensial adalah produksi yang bisa dicapai kalau semua pekerja dan mesin dipakai secara wajar. Selisih produksi nyata dengan potensialnya disebut output gap."], vs: { a: ["trending-down", "Negatif", "Banyak pabrik menganggur dan orang sulit mencari kerja."], b: ["flame", "Positif", "Ekonomi bekerja melebihi kemampuannya, harga-harga cenderung naik."] } },
        { t: "pick", q: "Permintaan melonjak jauh di atas kemampuan produksi. Apa risikonya?", opts: ["Inflasi naik", "Pengangguran melonjak", "Harga-harga turun"], why: "Terlalu banyak uang mengejar barang yang terbatas, sehingga harga naik." },
        { t: "tf", q: "Saat resesi, output gap biasanya negatif.", a: true, why: "Produksi nyata jatuh di bawah kemampuannya: pabrik menganggur dan pekerja kehilangan pekerjaan." }
      ] },
    { id: "u30l2", title: "Gas dan rem: fiskal vs moneter", icon: "gauge",
      goal: "Membandingkan kebijakan fiskal dan moneter, serta memahami multiplier dan crowding out.",
      recap: ["Kebijakan fiskal dijalankan pemerintah lewat belanja dan pajak; kebijakan moneter dijalankan bank sentral lewat suku bunga.", "Multiplier: satu rupiah belanja bisa memutar ekonomi lebih dari satu rupiah.", "Crowding out: utang pemerintah yang besar bisa menaikkan bunga dan menyingkirkan investasi swasta."],
      steps: [
        { t: "card", title: "Dua pedal", art: "gauge", text: ["Ekonomi punya dua pedal gas dan rem, dipegang dua pihak berbeda:"], vs: { a: ["building-2", "Kebijakan fiskal", "Pemerintah dan DPR: menaikkan atau menurunkan belanja dan pajak lewat APBN."], b: ["landmark", "Kebijakan moneter", "Bank sentral: suku bunga dan jumlah uang. Di Indonesia, Bank Indonesia lewat BI Rate."] } },
        { t: "match", q: "Fiskal atau moneter?", pairs: [["Bansos tunai saat pandemi", "Fiskal"], ["BI Rate turun 0,25 persen", "Moneter"], ["Insentif PPN mobil listrik", "Fiskal"], ["The Fed menaikkan suku bunga", "Moneter"]], why: "Fiskal adalah urusan pemerintah: pajak dan belanja. Moneter adalah urusan bank sentral: bunga dan jumlah uang." },
        { t: "card", title: "Efek berantai", art: "repeat", text: ["Satu rupiah belanja awal berputar berkali-kali."], flow: { h: "Membangun jembatan Rp1 miliar", s: [["building-2", "Pemerintah membayar kontraktor.", "key"], ["users", "Kontraktor membayar pekerja."], ["store", "Pekerja belanja di warung."], ["warehouse", "Pemilik warung belanja ke grosir."]] }, tip: "Inilah multiplier yang ditekankan Keynes saat Great Depression: kalau swasta tidak mau belanja, pemerintah bisa memulai putarannya.", see: "Keynes menerbitkan The General Theory" },
        { t: "card", title: "Stabilisator otomatis dan crowding out", art: "scale", text: ["Dua efek samping kebijakan fiskal, satu baik, satu perlu diwaspadai:"], vs: { a: ["shield-check", "Stabilisator otomatis", "Saat resesi, penerimaan pajak turun dan bantuan sosial naik tanpa perlu keputusan baru."], b: ["users-round", "Crowding out", "Pemerintah meminjam sangat banyak, bunga naik, perusahaan swasta batal berinvestasi."] } },
        { t: "pick", q: "Inflasi Amerika menembus belasan persen di akhir 1970-an. Pedal apa yang diinjak Paul Volcker?", opts: ["Rem moneter: suku bunga dinaikkan tajam", "Gas fiskal: belanja pemerintah dinaikkan", "Gas moneter: uang dicetak lebih banyak"], why: "Volcker menaikkan suku bunga sampai sekitar 20 persen. Inflasi turun, tapi Amerika sempat resesi." },
        { t: "tf", q: "Menurunkan suku bunga adalah contoh kebijakan fiskal.", a: false, why: "Suku bunga diatur bank sentral, jadi itu kebijakan moneter. Fiskal menyangkut belanja dan pajak pemerintah." }
      ] },
    { id: "u30l3", title: "Pengangguran vs inflasi", icon: "thermometer",
      goal: "Memahami kurva Phillips dan kenapa ia runtuh saat stagflasi.",
      recap: ["Kurva Phillips: pengangguran rendah sering disertai upah dan harga yang naik cepat.", "Hubungan itu tidak stabil; ekspektasi inflasi bisa menggesernya.", "Stagflasi 1970-an menunjukkan inflasi dan pengangguran bisa tinggi bersamaan."],
      steps: [
        { t: "card", title: "Kurva yang terkenal", art: "chart-line", text: ["Tahun 1958 ekonom Selandia Baru A. W. Phillips menerbitkan data hampir seabad dari Inggris di jurnal Economica. Hubungan yang ia temukan kemudian dikenal sebagai kurva Phillips."], vs: { a: ["users", "Pengangguran rendah", "Upah naik cepat."], b: ["users-round", "Pengangguran tinggi", "Upah naik pelan."] }, post: ["Ekonom lain lalu membacanya sebagai menu pilihan: mau pengangguran rendah, terimalah inflasi lebih tinggi."], see: "Kurva Phillips diterbitkan" },
        { t: "pick", q: "Menurut kurva Phillips versi awal, apa yang biasanya menyertai pengangguran yang sangat rendah?", opts: ["Upah dan harga naik lebih cepat", "Harga-harga turun", "Suku bunga nol"], why: "Pekerja langka, perusahaan berebut pekerja dengan menaikkan upah, lalu biaya itu diteruskan ke harga." },
        { t: "card", title: "Menu yang ternyata palsu", art: "circle-x", text: ["Milton Friedman dan Edmund Phelps mengingatkan bahwa pekerja akan menyesuaikan diri."], flow: { s: [["trending-up", "Inflasi terus tinggi.", "key"], ["users", "Pekerja menuntut kenaikan upah lebih besar."], ["repeat", "Pengangguran kembali ke tingkat semula, sementara inflasi tetap tinggi.", "bad"]] }, post: ["Tahun 1970-an membuktikannya. Embargo minyak membuat harga melonjak sementara pengangguran juga naik. Gabungan buruk ini disebut stagflasi."], see: "Embargo minyak 1973" },
        { t: "tf", q: "Stagflasi berarti inflasi tinggi dan pengangguran tinggi terjadi bersamaan.", a: true, why: "Stagnasi ekonomi ditambah inflasi. Kurva Phillips versi awal tidak bisa menjelaskannya." },
        { t: "card", title: "Pelajaran untuk bank sentral", art: "landmark", text: ["Kini bank sentral menjaga ekspektasi inflasi. Kalau masyarakat percaya inflasi akan rendah:"], list: [["store", "Pedagang", "Tidak buru-buru menaikkan harga."], ["users", "Pekerja", "Tidak menuntut kenaikan upah berlebihan."]], tip: "Karena itu Bank Indonesia mengumumkan sasaran inflasi dan berusaha keras agar dipercaya." },
        { t: "blank", q: "Inflasi tinggi yang terjadi bersamaan dengan ekonomi lesu disebut ___.", opts: ["stagflasi", "deflasi", "hiperinflasi"], why: "Stagflasi gabungan stagnasi dan inflasi, seperti yang dialami banyak negara di era 1970-an." }
      ] },
    { id: "u30l4", title: "Pertumbuhan jangka panjang", icon: "sprout",
      goal: "Memahami model Solow: modal, tenaga kerja, dan teknologi sebagai sumber pertumbuhan.",
      recap: ["Ekonomi tumbuh karena tambahan pekerja, tambahan modal, dan kemajuan teknologi.", "Menambah modal terus-menerus makin lama makin kecil hasil tambahannya.", "Dalam jangka panjang, kenaikan pendapatan per orang terutama datang dari produktivitas dan teknologi."],
      steps: [
        { t: "card", title: "Tiga bahan pertumbuhan", art: "sprout", text: ["Tahun 1956 Robert Solow menerbitkan model pertumbuhan yang masih diajarkan hingga sekarang. Produksi bergantung pada tiga hal:"], list: [["users", "Tenaga kerja"], ["factory", "Modal", "Mesin dan jalan."], ["lightbulb", "Teknologi", "Cara kerja yang lebih pintar."]], post: ["Pertanyaannya: mana yang membuat orang makin makmur dalam jangka panjang?"], see: "Solow menerbitkan model pertumbuhan" },
        { t: "card", title: "Hasil yang makin menyusut", art: "tractor", text: ["Menambah modal tanpa ilmu baru makin lama makin kecil hasil tambahannya."], vs: { a: ["tractor", "Traktor pertama di desa", "Melipatgandakan panen."], b: ["tractor", "Traktor kesepuluh", "Menambah jauh lebih sedikit."] }, tip: "Kesimpulan Solow: tabungan dan investasi bisa mempercepat pertumbuhan untuk sementara, tapi kemakmuran yang terus naik hanya datang dari kemajuan teknologi dan produktivitas." },
        { t: "pick", q: "Menurut model Solow, apa sumber utama kenaikan pendapatan per orang dalam jangka sangat panjang?", opts: ["Kemajuan teknologi dan produktivitas", "Menambah jumlah penduduk", "Mencetak uang lebih banyak"], why: "Tambahan modal hasilnya makin kecil, dan tambahan penduduk tidak menaikkan pendapatan per orang. Yang bisa terus mendorongnya adalah teknologi." },
        { t: "card", title: "Mengejar ketertinggalan", lead: "Menurut model Solow, negara miskin bisa tumbuh lebih cepat.", art: "route", text: ["Model Solow juga meramalkan negara miskin bisa tumbuh lebih cepat, karena tambahan modal di sana masih sangat produktif. Korea Selatan dan Tiongkok tumbuh pesat sambil mengejar teknologi negara maju."], tip: "Tapi mengejar tidak otomatis. Banyak negara terjebak di pendapatan menengah karena pendidikan, institusi, atau inovasinya tidak ikut naik.", see: "Deng Xiaoping membuka ekonomi Tiongkok" },
        { t: "tf", q: "Menambah mesin terus-menerus tanpa teknologi baru akan membuat pertumbuhan naik tanpa batas.", a: false, why: "Hasil tambahan modal makin kecil. Tanpa teknologi baru, pertumbuhan per orang akhirnya melambat." },
        { t: "blank", q: "Hasil per pekerja atau per jam kerja disebut ___.", opts: ["produktivitas", "inflasi", "subsidi"], why: "Produktivitas yang naik memungkinkan upah naik tanpa memicu inflasi." }
      ] },
    { id: "u30l5", title: "Ekonomi terbuka", icon: "ship",
      goal: "Membaca neraca pembayaran dan memahami trilema kebijakan ekonomi terbuka.",
      recap: ["Neraca pembayaran mencatat semua aliran uang antara satu negara dan dunia.", "Transaksi berjalan mencatat dagang barang, jasa, dan pendapatan; neraca modal dan finansial mencatat investasi dan pinjaman.", "Trilema: kurs tetap, aliran modal bebas, dan suku bunga mandiri tidak bisa didapat ketiganya sekaligus."],
      steps: [
        { t: "card", title: "Buku kas sebuah negara", art: "notebook-text", text: ["Neraca pembayaran mencatat semua uang yang masuk dan keluar dari sebuah negara. Isinya dua bagian:"], vs: { a: ["ship", "Transaksi berjalan", "Ekspor-impor barang dan jasa, bunga dan dividen, serta kiriman uang pekerja migran."], b: ["landmark", "Neraca modal dan finansial", "Investasi pabrik, pembelian saham dan obligasi, serta pinjaman."] } },
        { t: "match", q: "Masuk bagian mana di neraca pembayaran?", pairs: [["Ekspor sawit ke India", "Transaksi berjalan"], ["Investor asing membangun pabrik baterai", "Neraca finansial"], ["Kiriman uang pekerja migran ke keluarga", "Transaksi berjalan"], ["Fund asing membeli SBN", "Neraca finansial"]], why: "Transaksi berjalan mencatat jual-beli dan kiriman uang. Neraca finansial mencatat investasi dan pinjaman." },
        { t: "card", title: "Defisit yang perlu ditambal", art: "triangle-alert", text: ["Kalau transaksi berjalan defisit, negara harus menambalnya dengan modal asing yang masuk. Selama investor percaya, tidak masalah."], flow: { h: "Saat modal mendadak pergi", s: [["plane", "1997: modal kabur dari Asia Tenggara.", "bad"], ["trending-down", "Kurs runtuh.", "bad"], ["siren", "Krisis menjalar.", "bad"]] }, see: "Krisis Asia dimulai di Thailand" },
        { t: "card", title: "Trilema", art: "split", text: ["Negara ingin tiga hal, tapi ekonomi terbuka hanya bisa memilih dua:"], list: [["lock", "Kurs yang stabil"], ["plane", "Aliran modal yang bebas"], ["percent", "Suku bunga yang diatur sendiri"]], vs: { a: ["flag", "Hong Kong", "Mematok kurs dan membiarkan modal bebas, jadi bunganya mengikuti Amerika."], b: ["flag", "Indonesia", "Membiarkan rupiah mengambang supaya Bank Indonesia bisa mengatur bunga sendiri."] } },
        { t: "pick", q: "Sebuah negara mematok kursnya ke dolar dan membebaskan aliran modal. Apa yang harus dikorbankan?", opts: ["Kebebasan mengatur suku bunga sendiri", "Ekspor", "Pajak penghasilan"], why: "Kalau bunganya jauh di bawah Amerika, modal kabur dan patokan kurs jebol. Jadi bunganya harus mengikuti Amerika." },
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
        { t: "pick", q: "Untuk apa pajak penghasilan pertama Inggris dipungut?", opts: ["Membiayai perang melawan Prancis", "Membangun jalan kereta api", "Membiayai sekolah gratis"], why: "Pitt membutuhkan uang besar untuk perang melawan Prancis revolusioner, dan pajak lama tidak cukup." },
        { t: "card", title: "Pajak di tanah jajahan", art: "wheat", text: ["Dua pungutan yang menguras petani Jawa:"], list: [["landmark", "Sewa tanah (landrente)", "Diperkenalkan Raffles saat Inggris menguasai Jawa. Petani membayar pungutan atas tanah yang dianggap milik penguasa."], ["sprout", "Tanam Paksa", "Di masa Belanda, petani wajib menanam tanaman ekspor untuk pemerintah kolonial. Rakyat terkuras, kas Belanda terisi."]], see: "Tanam Paksa (Cultuurstelsel) dimulai" },
        { t: "tf", q: "Prinsip 'no taxation without representation' berarti pajak harus disetujui wakil rakyat.", a: true, why: "Karena itu di negara demokrasi pajak ditetapkan lewat undang-undang yang dibahas parlemen." },
        { t: "order", q: "Pajak yang mengubah sejarah. Urutkan dari yang paling lama", items: ["Boston Tea Party", "Pitt memperkenalkan pajak penghasilan", "Tanam Paksa (Cultuurstelsel) dimulai", "Amandemen ke-16: Amerika memungut pajak penghasilan"], why: "Boston Tea Party 1773, pajak penghasilan Pitt 1799, Tanam Paksa 1830, pajak penghasilan Amerika 1913. Pajak bisa memicu pemberontakan, membiayai perang, dan memeras tanah jajahan." }
      ] },
    { id: "u31l2", title: "Pajak pusat dan daerah", icon: "map",
      goal: "Membedakan pajak yang dipungut pemerintah pusat dan pemerintah daerah.",
      recap: ["Pajak pusat dipungut Direktorat Jenderal Pajak serta Bea dan Cukai: PPh, PPN, PPnBM, bea masuk, cukai.", "Pajak daerah dipungut provinsi dan kabupaten/kota: pajak kendaraan, PBB, BPHTB, pajak restoran dan hotel.", "Pajak pusat masuk APBN; pajak daerah masuk APBD."],
      steps: [
        { t: "card", title: "Dua kasir negara", art: "landmark", text: ["Pajak dipungut dua tingkat pemerintahan, dan masuk ke kas yang berbeda:"], vs: { a: ["landmark", "Pajak pusat → APBN", "Dipungut Kementerian Keuangan. PPh, PPN, dan PPnBM oleh Ditjen Pajak; bea masuk dan cukai oleh Ditjen Bea dan Cukai."], b: ["map", "Pajak daerah → APBD", "Dipungut provinsi dan kabupaten/kota, untuk jalan daerah, puskesmas, dan sekolah."] } },
        { t: "card", title: "Pajak daerah yang sering kamu temui", art: "map-pin", text: ["Pajak daerah lebih dekat dengan keseharianmu daripada yang kamu kira:"], list: [["truck", "PKB dan bea balik nama kendaraan", "Dipungut provinsi. Itulah yang kamu bayar saat memperpanjang STNK."], ["house", "PBB rumah dan tanah, BPHTB", "Dipungut kabupaten/kota. BPHTB dibayar saat membeli properti."], ["receipt", "Pajak makanan, minuman, dan hotel", "Yang tercantum di struk restoran."]] },
        { t: "match", q: "Pajak pusat atau pajak daerah?", pairs: [["PPh dari gaji", "Pajak pusat"], ["Pajak kendaraan saat perpanjang STNK", "Pajak daerah"], ["Cukai rokok", "Pajak pusat"], ["PBB rumah", "Pajak daerah"]], why: "Pajak pusat dipungut Ditjen Pajak dan Bea Cukai. Pajak daerah dipungut pemerintah daerah, seperti pajak kendaraan dan PBB." },
        { t: "pick", q: "Kamu membeli rumah. Pajak daerah apa yang biasanya dibayar pembeli?", opts: ["BPHTB", "PPh 21", "Cukai"], why: "BPHTB (bea perolehan hak atas tanah dan bangunan) dibayar pembeli ke pemerintah kabupaten/kota." },
        { t: "card", title: "Barang mewah dan barang impor", art: "crown", text: ["Selain PPN, ada pungutan khusus untuk barang tertentu:"], list: [["crown", "PPnBM", "Untuk barang yang dianggap mewah, seperti mobil. Tarifnya bisa diturunkan untuk mendorong industri, misalnya insentif untuk mobil listrik."], ["ship", "Bea masuk", "Untuk barang impor di pelabuhan atau bandara. Melindungi industri dalam negeri sekaligus menambah penerimaan."]], see: "Insentif PPN mobil listrik" },
        { t: "tf", q: "Pajak kendaraan bermotor masuk ke APBN pemerintah pusat.", a: false, why: "Pajak kendaraan bermotor adalah pajak provinsi, jadi masuk APBD." }
      ] },
    { id: "u31l3", title: "Pajak UMKM", icon: "store",
      goal: "Menghitung pajak final UMKM 0,5 persen dan memahami batas omzetnya.",
      recap: ["UMKM dengan omzet sampai Rp4,8 miliar setahun bisa memakai PPh final 0,5 persen dari omzet.", "Untuk orang pribadi, omzet sampai Rp500 juta setahun tidak kena pajak.", "Tarif final dipakai dalam jangka waktu terbatas; setelah itu wajib memakai pembukuan dan tarif umum."],
      steps: [
        { t: "card", title: "Pajak dari omzet", art: "store", text: ["Pedagang kecil sering tidak punya pembukuan rapi untuk menghitung laba. Karena itu ada jalan sederhana: PPh final 0,5 persen dari omzet (peredaran bruto), menurut PP Nomor 55 Tahun 2022."], list: [["wallet", "Syarat", "Omzet tidak lebih dari Rp4,8 miliar setahun."], ["triangle-alert", "Yang dihitung omzet, bukan laba", "Pajaknya tetap ada walaupun usahanya rugi."]] },
        { t: "card", title: "Rp500 juta pertama bebas", lead: "Pengusaha perorangan tidak kena pajak untuk omzet sampai Rp500 juta setahun.", art: "badge-check", text: ["Sejak UU HPP, pengusaha orang pribadi tidak dikenai pajak untuk omzet sampai Rp500 juta setahun. Yang kena 0,5 persen hanya bagian di atasnya."], calc: { h: "Omzet Rp800 juta setahun", rows: [["Rp500 juta pertama", "bebas", "good"], ["Sisanya", "Rp300 juta"], ["Rp300 juta × 0,5%", "Rp1,5 juta setahun", "sum"]] }, post: ["Tarif final ini ada batas waktunya: 7 tahun untuk orang pribadi, lebih singkat untuk badan usaha seperti PT. Setelah itu usaha harus memakai pembukuan dan tarif umum."] },
        { t: "pick", q: "Pengusaha orang pribadi beromzet Rp1 miliar setahun. Berapa PPh final UMKM-nya?", opts: ["Rp2,5 juta", "Rp5 juta", "Rp0"], why: "Rp500 juta pertama bebas. Sisanya Rp500 juta x 0,5% = Rp2,5 juta." },
        { t: "tf", q: "Usaha yang merugi tidak perlu membayar PPh final UMKM 0,5 persen.", a: false, why: "PPh final dihitung dari omzet, bukan laba. Karena itu usaha dengan margin tipis perlu menimbang apakah pembukuan dan tarif umum lebih menguntungkan." },
        { t: "card", title: "Kenapa UMKM penting dipajaki dengan ringan", art: "store", text: ["UMKM menyerap sebagian besar tenaga kerja Indonesia. Aturan yang sederhana dan ringan mengajak mereka masuk sistem pajak, sehingga:"], list: [["landmark", "Lebih mudah mendapat kredit bank"], ["handshake", "Bisa ikut pengadaan"]], tip: "Coba angkamu sendiri di kalkulator pajak bagian Tax, mode UMKM. Aturan bisa berubah, jadi selalu cek pajak.go.id." },
        { t: "blank", q: "PPh final UMKM dihitung dari ___, bukan dari laba.", opts: ["omzet", "aset", "modal"], why: "Omzet atau peredaran bruto adalah total penjualan sebelum dikurangi biaya." }
      ] },
    { id: "u31l4", title: "Adil atau tidak", icon: "scale",
      goal: "Membedakan pajak progresif, proporsional, dan regresif, serta penghindaran dan penggelapan pajak.",
      recap: ["Progresif: tarif naik mengikuti penghasilan. Proporsional: tarif sama. Regresif: beban terasa lebih berat bagi yang miskin.", "Penghindaran pajak memanfaatkan celah legal; penggelapan pajak melanggar hukum.", "Tax amnesty memberi kesempatan melaporkan harta tersembunyi dengan tebusan ringan."],
      steps: [
        { t: "card", title: "Tiga bentuk beban", art: "scale", text: ["Pajak dibedakan dari siapa yang paling merasakan bebannya:"], list: [["trending-up", "Progresif", "Tarif lebih tinggi untuk penghasilan lebih tinggi, seperti PPh orang pribadi."], ["equal", "Proporsional", "Tarif sama untuk semua, seperti PPh final UMKM."], ["trending-down", "Regresif", "Terasa lebih berat bagi yang berpenghasilan rendah. PPN cenderung begitu: orang miskin membelanjakan hampir seluruh penghasilannya, orang kaya menabung sebagian."]] },
        { t: "match", q: "Pasangkan dengan bentuk pajaknya", pairs: [["PPh orang pribadi 5 sampai 35 persen", "Progresif"], ["PPh final UMKM 0,5 persen dari omzet", "Proporsional"], ["Cukai rokok bagi keluarga miskin", "Regresif"]], why: "Progresif: makin besar penghasilan, makin besar persennya. Proporsional: persennya sama. Regresif: terasa makin berat bagi yang berpenghasilan kecil." },
        { t: "pick", q: "Kenapa PPN dianggap cenderung regresif?", opts: ["Bagian penghasilan yang dipakai belanja lebih besar pada orang miskin", "Karena tarif PPN orang kaya lebih rendah", "Karena PPN hanya dibayar orang miskin"], why: "Tarifnya sama, tapi orang miskin membelanjakan hampir seluruh penghasilannya, jadi porsi PPN terhadap penghasilan lebih besar. Karena itu kebutuhan pokok dibebaskan dari PPN." },
        { t: "card", title: "Menghindar vs menggelapkan", art: "gavel", text: ["Dua istilah yang mirip, tapi akibat hukumnya sangat berbeda."], vs: { a: ["split", "Tax avoidance", "Penghindaran pajak: memanfaatkan celah aturan, misalnya memindahkan laba ke negara bertarif rendah. Legal, tapi sering dianggap tidak etis."], b: ["gavel", "Tax evasion", "Penggelapan pajak: menyembunyikan penghasilan atau memalsukan laporan. Ini tindak pidana."] } },
        { t: "card", title: "Pengampunan pajak", lead: "Tahun 2016, tax amnesty menghapus sanksi harta tersembunyi dengan tebusan ringan.", art: "scale", text: ["Tahun 2016 Indonesia menjalankan tax amnesty: wajib pajak boleh melaporkan harta yang selama ini disembunyikan dengan membayar uang tebusan ringan, dan sanksinya dihapus."], vs: { a: ["smile", "Kata pendukungnya", "Cara cepat memperluas basis pajak."], b: ["frown", "Kata pengkritiknya", "Pengampunan berulang mengajari orang untuk menunggu amnesti berikutnya."] }, see: "Tax amnesty Indonesia" },
        { t: "tf", q: "Memindahkan laba ke negara bertarif rendah lewat celah aturan disebut penggelapan pajak.", a: false, why: "Itu penghindaran pajak. Penggelapan adalah menyembunyikan penghasilan atau memalsukan laporan, dan itu pidana." }
      ] },
    { id: "u31l5", title: "Perang pajak antarnegara", icon: "globe",
      goal: "Memahami transfer pricing, tax haven, dan pajak minimum global 15 persen.",
      recap: ["Perusahaan multinasional bisa memindahkan laba lewat harga transaksi antar-anak usaha (transfer pricing).", "Negara bersaing menurunkan tarif pajak perusahaan untuk menarik investasi.", "Kesepakatan Oktober 2021 menetapkan pajak minimum global 15 persen untuk perusahaan multinasional besar."],
      steps: [
        { t: "card", title: "Laba yang berpindah", art: "arrow-left-right", text: ["Perusahaan multinasional punya anak usaha di banyak negara."], flow: { s: [["building-2", "Anak usaha di negara bertarif tinggi 'membeli' merek, paten, atau jasa dari anak usaha di negara bertarif rendah, dengan harga mahal.", "key"], ["plane", "Laba seolah-olah muncul di negara bertarif rendah.", "bad"]] }, tip: "Praktik menetapkan harga antar-anak usaha ini disebut transfer pricing, dan otoritas pajak memeriksanya dengan ketat." },
        { t: "card", title: "Balapan ke bawah", art: "trending-down", text: ["Untuk menarik investasi, banyak negara berlomba menurunkan tarif pajak perusahaan. Beberapa wilayah kecil menawarkan pajak nyaris nol dan kerahasiaan, sehingga disebut tax haven."], tip: "Kalau semua negara terus memotong tarif, tidak ada yang menang: penerimaan menyusut, sementara beban pajak bergeser ke pekerja dan konsumen." },
        { t: "pick", q: "Kenapa perusahaan multinasional menaruh hak paten di anak usaha di negara bertarif pajak rendah?", opts: ["Supaya laba dari royalti tercatat di negara yang pajaknya rendah", "Karena paten hanya diakui di sana", "Supaya produknya lebih murah"], why: "Anak usaha lain membayar royalti mahal ke pemegang paten, sehingga laba berpindah ke negara bertarif rendah." },
        { t: "card", title: "Lantai pajak global", lead: "Tahun 2021, 137 negara sepakat pajak minimum global 15 persen.", art: "earth", text: ["Pada 8 Oktober 2021, 137 negara dalam Inclusive Framework OECD/G20 menyepakati pajak minimum global 15 persen untuk perusahaan multinasional besar."], flow: { s: [["percent", "Laba perusahaan dikenai pajak di bawah 15 persen di suatu negara.", "key"], ["landmark", "Negara lain boleh memungut kekurangannya."], ["shield-check", "Tujuannya menghentikan balapan ke bawah.", "good"]] }, see: "Kesepakatan pajak minimum global 15 persen" },
        { t: "tf", q: "Pajak minimum global 15 persen dirancang untuk mengurangi insentif memindahkan laba ke tax haven.", a: true, why: "Kalau laba tetap dipajaki minimal 15 persen di mana pun, keuntungan memindahkannya ke negara bertarif nol berkurang." },
        { t: "order", q: "Pajak dari abad ke abad. Urutkan dari yang paling lama", items: ["Amandemen ke-16: Amerika memungut pajak penghasilan", "Reagan memangkas pajak besar-besaran", "Tax amnesty Indonesia", "Kesepakatan pajak minimum global 15 persen"], why: "Pajak penghasilan Amerika 1913, potongan pajak Reagan 1981, tax amnesty Indonesia 2016, pajak minimum global 2021." }
      ] }
  ]
});

// ---------------------------------------------------------------- kenapa penting + level unit
// why: satu-dua kalimat yang menjawab "buat apa aku belajar ini?" dengan contoh sehari-hari.
window.LEARN_WHY = {
  u0l1: "Setiap hari kamu memilih: uang jajan dipakai untuk apa, waktu dipakai untuk apa. Ekonomi adalah ilmu tentang memilih, jadi semua pelajaran lain berangkat dari sini.",
  u0l2: "Setiap pilihan ada harganya, walau tidak selalu berupa uang. Kalau kamu bisa melihat harga tersembunyi itu, keputusanmu soal sekolah, kerja, dan belanja jadi lebih jernih.",
  u0l3: "Kata ekonomi dipakai di berita setiap hari. Tahu asal katanya membuatmu sadar ekonomi sebenarnya urusan dekat: cara mengatur rumah tangga, lalu negara.",
  u15l1: "Harga cabai, tiket konser, dan kos-kosan naik turun bukan karena kebetulan. Kalau paham tarik-menarik permintaan dan penawaran, kamu bisa menebak kenapa harga berubah.",
  u15l2: "Pemerintah sering mematok harga, misalnya minyak goreng atau BBM. Pelajaran ini menjelaskan kenapa niat baik itu kadang malah membuat barang hilang dari rak.",
  u15l3: "Harga yang kamu bayar sangat bergantung pada berapa banyak penjualnya. Ini menjelaskan kenapa tarif ojek online atau harga semen bisa terasa 'diatur'.",
  u29l1: "Keputusan sehari-hari jarang 'semua atau tidak sama sekali', tapi 'tambah sedikit lagi atau berhenti'. Cara berpikir ini membantumu berhenti di waktu yang tepat, termasuk berhenti mempertahankan kerugian.",
  u29l2: "Mau buka usaha kecil? Kamu perlu tahu berapa yang harus terjual supaya tidak rugi. Pelajaran ini memberi rumus sederhananya.",
  u29l3: "Bentuk pasar menentukan apakah kamu mendapat harga murah atau dipaksa membayar mahal. Ini juga alasan negara punya wasit persaingan usaha.",
  u29l4: "Pasar bebas tidak selalu benar: polusi, jalan rusak, dan barang bekas yang ternyata cacat adalah contohnya. Di sinilah peran negara dan aturan masuk akal.",
  u29l5: "Banyak keputusan bergantung pada apa yang dilakukan orang lain, dari perang harga sampai kerja kelompok. Teori permainan membantumu membaca langkah lawan.",
  u16l1: "Setiap negara harus menjawab pertanyaan yang sama: membuat apa, bagaimana, dan untuk siapa. Jawabannya menentukan hidupmu, dari harga beras sampai siapa yang boleh punya pabrik.",
  u16l2: "Kata kapitalis, sosialis, dan komunis sering dipakai sebagai ejekan politik. Setelah pelajaran ini kamu tahu arti sebenarnya dan bisa menilai sendiri.",
  u16l3: "Indonesia bukan kapitalis murni dan bukan komunis. Memahami Pasal 33 menjelaskan kenapa ada BUMN, subsidi, dan koperasi di sekitarmu.",
  u1l1: "Uang begitu biasa sampai kita lupa itu penemuan. Tahu asal-usulnya membantumu paham apa yang sebenarnya membuat uang bernilai.",
  u1l2: "Uang kertas bernilai karena semua orang percaya. Kalau kepercayaan itu hilang, tabunganmu ikut hilang, dan sejarah punya banyak contohnya.",
  u1l3: "Kamu mungkin lebih sering bayar pakai QRIS daripada uang tunai. Pelajaran ini menjelaskan apa yang terjadi di balik layar, dan bedanya dengan kripto.",
  u2l1: "Tabunganmu tidak diam di brankas bank. Tahu cara bank mencari untung membantumu memilih tabungan, deposito, atau pinjaman dengan lebih cerdas.",
  u2l2: "Bank bisa runtuh dalam hitungan hari kalau semua orang panik. Memahami ini membantumu tetap tenang saat ada kabar buruk tentang bank.",
  u2l3: "Ada lembaga yang menjamin tabunganmu, tapi ada syaratnya. Kalau tahu aturannya, uangmu tidak hilang hanya karena bunganya terlalu tinggi.",
  u3l1: "Kenapa harga bakso naik terus dari tahun ke tahun? Inflasi diam-diam mengurangi nilai uangmu, jadi kamu perlu mengenalinya.",
  u3l2: "Di beberapa negara orang pernah membawa uang segerobak untuk membeli roti. Tahu pemicunya membantumu membaca tanda bahaya.",
  u3l3: "Saat BI menaikkan atau menurunkan suku bunga, cicilan dan bunga tabunganmu ikut berubah. Pelajaran ini menjelaskan kenapa.",
  u17l1: "PDB adalah angka yang paling sering muncul di berita ekonomi. Kalau bisa membacanya, kamu bisa menilai sendiri klaim 'ekonomi tumbuh' atau 'ekonomi lesu'.",
  u17l2: "Resesi berarti PHK lebih banyak dan cari kerja lebih susah. Tahu cara membaca angka pertumbuhan membantumu bersiap lebih awal.",
  u17l3: "Pengangguran rendah tidak selalu berarti semua orang hidup layak. Pelajaran ini mengajarimu melihat apa yang tidak tertangkap angka.",
  u30l1: "Saat ekonomi lesu atau kepanasan, harga dan lowongan kerja ikut berubah. Gambaran besar ini membantumu memahami berita ekonomi tanpa bingung.",
  u30l2: "Bansos, potongan pajak, dan naik-turunnya bunga KPR adalah hasil dua 'pedal' ekonomi. Kamu jadi tahu siapa memegang pedal yang mana.",
  u30l3: "Kenapa bank sentral rela membuat ekonomi melambat demi menekan inflasi? Jawabannya ada di hubungan pengangguran dan harga.",
  u30l4: "Kenapa sebagian negara jadi kaya dan yang lain tidak? Jawabannya menentukan masa depan gaji generasimu.",
  u30l5: "Rupiah melemah, investor asing kabur, harga barang impor naik: semuanya terhubung. Pelajaran ini menunjukkan benang merahnya.",
  u4l1: "Harga iPhone, tiket ke luar negeri, dan bensin dipengaruhi kurs. Tahu cara membaca kurs membuatmu paham kenapa harga-harga itu berubah.",
  u4l2: "Indonesia pernah mematok rupiah lalu melepasnya. Pilihan ini menentukan seberapa besar guncangan yang terasa di dompetmu.",
  u4l3: "Krisis 1998 mengubah Indonesia selamanya: harga melonjak, bank tutup, presiden jatuh. Memahaminya membantu mengenali tanda bahaya yang sama.",
  u18l1: "Hampir semua barang di sekitarmu melibatkan negara lain. Pelajaran ini menjelaskan kenapa berdagang membuat kedua pihak untung.",
  u18l2: "Saat negara menaikkan tarif impor, harga barang yang kamu beli bisa ikut naik. Pelajaran ini menjawab siapa yang sebenarnya membayar.",
  u18l3: "Ponselmu dirakit dari komponen puluhan negara. Kalau satu mata rantai putus, harga dan pekerjaan di Indonesia ikut terdampak.",
  u5l1: "Saham bukan judi kalau kamu tahu apa yang dibeli: sepotong kecil kepemilikan sebuah perusahaan. Ini dasar sebelum berinvestasi.",
  u5l2: "Setiap generasi punya gelembung yang membuat banyak orang bangkrut. Mengenali tandanya bisa menyelamatkan tabunganmu.",
  u5l3: "Investor paling sukses ternyata sering memakai cara yang sederhana dan sabar. Kamu bisa meniru cara berpikirnya, bukan saham pilihannya.",
  u19l1: "Sebelum membeli saham, kamu perlu tahu perusahaannya benar-benar untung atau tidak. Laporan laba rugi adalah tempat jawabannya.",
  u19l2: "Perusahaan yang terlihat untung bisa bangkrut karena kehabisan uang tunai. Neraca dan arus kas menunjukkan kesehatan yang sebenarnya.",
  u19l3: "Saham bagus belum tentu layak dibeli kalau harganya terlalu mahal. Rasio sederhana ini membantumu menilai mahal atau murah.",
  u13l1: "IHSG disebut di berita setiap hari. Tahu cara kerja bursa dan indeks membantumu memahami apa artinya saat IHSG naik atau anjlok.",
  u13l2: "Obligasi dan SBN ritel bisa jadi tempat menabung yang lebih tenang dari saham. Kamu perlu tahu cara kerjanya sebelum membeli.",
  u13l3: "Reksa dana pasar uang sering ditawarkan sebagai 'tempat parkir aman'. Pelajaran ini menjelaskan kenapa aman tidak sama dengan tanpa risiko.",
  u20l1: "Tidak ada untung besar tanpa risiko besar. Memahami ini melindungimu dari tawaran yang terdengar terlalu indah.",
  u20l2: "Menaruh semua uang di satu tempat adalah cara tercepat kehilangan semuanya. Diversifikasi adalah sabuk pengamanmu.",
  u20l3: "Ada cara berinvestasi yang murah, sederhana, dan tidak perlu menebak pasar. Ini cocok untuk pemula yang sibuk.",
  u21l1: "Musuh terbesar investor sering adalah otaknya sendiri. Mengenali jebakan pikiran membantumu tidak menjual di harga terendah.",
  u21l2: "Saham yang ramai dibicarakan di media sosial bisa jadi jebakan. Pelajaran ini mengajarimu mengenali FOMO dan permainan bandar.",
  u21l3: "Rencana sederhana yang ditaati lebih ampuh daripada strategi pintar yang ditinggalkan saat panik.",
  u6l1: "APBN membiayai sekolah, jalan, dan subsidi BBM yang kamu nikmati. Kalau bisa membacanya, kamu bisa menilai janji politik dengan kepala dingin.",
  u6l2: "Utang negara sering jadi bahan debat. Pelajaran ini membantumu membedakan utang yang sehat dan yang berbahaya.",
  u6l3: "Indonesia kaya hasil bumi, tapi kekayaan alam bisa jadi berkah atau kutukan. Pelajaran ini menjelaskan bedanya.",
  u23l1: "Kamu membayar pajak setiap kali belanja, bahkan sebelum punya gaji. Tahu fungsinya membantumu menilai ke mana uang itu pergi.",
  u23l2: "Begitu mulai bekerja, gajimu dipotong PPh 21. Kalau tahu cara hitungnya, kamu bisa memeriksa slip gaji dan mengisi SPT dengan benar.",
  u23l3: "Bunga deposito, dividen, dan kupon SBN dipotong pajak yang berbeda. Membandingkan investasi harus memakai hasil setelah pajak.",
  u31l1: "Pajak pernah memicu revolusi dan membiayai perang. Sejarahnya menjelaskan kenapa sekarang pajak harus disetujui wakil rakyat.",
  u31l2: "Pajak kendaraan, PBB rumah, dan pajak restoran dibayar ke pemerintah daerah, bukan pusat. Kamu jadi tahu uangmu masuk ke kas yang mana.",
  u31l3: "Jutaan orang Indonesia punya usaha kecil. Kalau kamu berjualan, aturan pajak UMKM menentukan berapa yang harus disetor.",
  u31l4: "Apakah semua orang membayar pajak secara adil? Pelajaran ini memberi alat untuk menilai sendiri, termasuk beda menghindar dan menggelapkan pajak.",
  u31l5: "Perusahaan raksasa bisa membayar pajak lebih kecil dari warung di dekat rumahmu. Pelajaran ini menjelaskan caranya dan upaya dunia menghentikannya.",
  u7l1: "Orang tuamu mungkin masih ingat harga melonjak dan bank tutup tahun 1998. Memahami urutan kejadiannya membantu mengenali krisis berikutnya.",
  u7l2: "Krisis kredit rumah di Amerika membuat orang di seluruh dunia kehilangan pekerjaan. Ini contoh bagaimana keuangan dunia saling terhubung.",
  u7l3: "Pandemi membuat ekonomi berhenti mendadak. Pelajaran ini menjelaskan kenapa krisis ini berbeda dan bagaimana pemerintah merespons.",
  u8l1: "Negara pun bisa gagal bayar, dan rakyatnya yang paling menderita. Tahu prosesnya membantu memahami berita tentang utang negara.",
  u8l2: "Utang bisa mempercepat pertumbuhan usaha, tapi juga bisa menenggelamkannya. Pelajaran ini menimbang kedua sisinya.",
  u8l3: "Kalau kamu memegang obligasi atau reksa dana pendapatan tetap, naik-turunnya suku bunga langsung memengaruhi nilainya.",
  u22l1: "Bank sentral mengatur nilai uang di dompetmu. Sejarahnya menjelaskan kenapa lembaga ini begitu berkuasa.",
  u22l2: "Satu keputusan BI Rate bisa mengubah cicilan rumah, bunga deposito, dan harga saham. Pelajaran ini menelusuri jalurnya.",
  u22l3: "Bank sentral pernah 'mencetak uang' dalam jumlah raksasa. Kamu perlu tahu kenapa, dan kenapa politisi tidak boleh mengendalikannya.",
  u9l1: "Minyak goreng di dapurmu terhubung dengan harga sawit dunia. Ini menjelaskan kenapa harganya bisa tiba-tiba langka atau mahal.",
  u9l2: "Batu bara membuat banyak orang Indonesia kaya, sekaligus menyumbang polusi. Naik-turunnya mempengaruhi APBN dan rupiah.",
  u9l3: "Nikel Indonesia dipakai di baterai mobil listrik dunia. Pelajaran ini menjelaskan kenapa pemerintah melarang ekspor bijihnya, dan apa harganya.",
  u24l1: "Asap pabrik dan sampah plastik punya biaya yang tidak tercantum di label harga. Pelajaran ini menjelaskan siapa yang akhirnya membayar.",
  u24l2: "Dunia sedang beralih dari batu bara dan minyak. Cara memberi harga pada karbon akan memengaruhi tagihan listrik dan pekerjaanmu.",
  u24l3: "Banyak produk mengaku 'hijau'. Pelajaran ini membantumu membedakan yang sungguhan dari yang sekadar pemasaran.",
  u10l1: "Kehilangan pekerjaan atau sakit bisa terjadi kapan saja. Dana darurat membuatmu tidak perlu berutang saat itu terjadi.",
  u10l2: "Menabung sejak muda punya kekuatan yang luar biasa, dan inflasi diam-diam menggerogotinya. Aturan 72 membuat hitungannya gampang.",
  u10l3: "Setiap tahun banyak orang kehilangan tabungan karena investasi bodong. Mengenali ciri-cirinya adalah perlindungan termurah.",
  u25l1: "Paylater dan kartu kredit membuat belanja terasa ringan sampai tagihannya menumpuk. Kenali cara kerjanya sebelum terjebak.",
  u25l2: "Bunga 'cuma 1 persen sebulan' bisa jauh lebih mahal dari kelihatannya. Pelajaran ini mengajarimu membongkar trik angka bunga.",
  u25l3: "Kalau sudah terlanjur berutang, ada strategi untuk keluar. Pelajaran ini memberi langkah yang bisa langsung dipakai.",
  u26l1: "Hampir semua orang sekarang punya dompet digital. Tahu cara kerjanya membantumu memilih yang aman dan tidak tertipu.",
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
