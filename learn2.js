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
        { t: "card", title: "Demand: sisi pembeli", text: ["Demand atau permintaan adalah berapa banyak barang yang ingin dibeli orang pada tiap tingkat harga.", "Polanya hampir selalu sama: kalau harga turun, orang membeli lebih banyak. Kalau harga naik, orang mengurangi atau mencari pengganti."], ex: "Harga bakso naik dari Rp15 ribu jadi Rp25 ribu. Sebagian pelanggan beralih ke mi ayam." },
        { t: "card", title: "Supply: sisi penjual", text: ["Supply atau penawaran adalah berapa banyak barang yang mau dijual produsen pada tiap tingkat harga.", "Polanya kebalikan demand: kalau harga naik, lebih banyak petani dan pabrik tertarik memproduksi, karena untungnya lebih besar."] },
        { t: "pick", q: "Harga cabai melonjak. Menurut hukum supply, apa yang cenderung dilakukan petani?", opts: ["Menanam lebih banyak cabai untuk musim berikutnya", "Berhenti menanam cabai", "Menurunkan harga cabai"], why: "Harga tinggi adalah sinyal bahwa cabai sedang langka dan menguntungkan, jadi lebih banyak petani menanamnya. Itulah sebabnya lonjakan harga cabai biasanya tidak bertahan lama." },
        { t: "card", title: "Titik temu", text: ["Harga pasar terbentuk di titik di mana jumlah yang ingin dibeli sama dengan jumlah yang ingin dijual. Ekonom menyebutnya equilibrium atau keseimbangan.", "Kalau gagal panen membuat supply turun, harga naik. Kalau menjelang Lebaran demand melonjak, harga juga naik. Tidak ada yang mengatur, tapi harga bergerak sendiri."], see: "Adam Smith menerbitkan The Wealth of Nations" },
        { t: "tf", q: "Menjelang Lebaran harga daging naik karena demand melonjak, walaupun supply tidak berubah.", a: true, why: "Kalau lebih banyak orang ingin membeli sementara barangnya sama, harga naik sampai sebagian pembeli mundur." },
        { t: "match", q: "Pasangkan kejadian dengan pergeseran yang terjadi", pairs: [["Gagal panen karena kemarau", "Supply turun, harga naik"], ["Musim hujan panen raya", "Supply naik, harga turun"], ["Menjelang Lebaran", "Demand naik, harga naik"], ["Tren minuman baru sudah lewat", "Demand turun, harga turun"]] },
        { t: "blank", q: "Titik temu antara demand dan supply disebut ___.", opts: ["equilibrium", "inflasi", "monopoli"], why: "Di titik equilibrium tidak ada antrean pembeli dan tidak ada barang yang menumpuk tak terjual." }
      ] },
    { id: "u15l2", title: "Harga dipatok, barang hilang", icon: "tag",
      goal: "Menjelaskan kenapa harga yang dipatok terlalu rendah bisa membuat barang langka.",
      recap: ["Price ceiling di bawah harga pasar membuat demand melebihi supply: barang langka dan antrean panjang.", "Price floor di atas harga pasar membuat barang menumpuk.", "Pemerintah sering memakai subsidi atau operasi pasar sebagai ganti mematok harga."],
      steps: [
        { t: "card", title: "Price ceiling", text: ["Price ceiling adalah batas harga tertinggi yang ditetapkan pemerintah, biasanya supaya barang pokok tetap terjangkau.", "Masalahnya, kalau batasnya di bawah harga pasar, penjual merugi dan enggan menjual, sementara pembeli justru makin banyak. Barang pun hilang dari rak."] },
        { t: "card", title: "Dekret Diocletianus", text: ["Tahun 301 Kaisar Romawi Diocletianus menetapkan harga maksimum untuk lebih dari seribu barang dan upah, sambil terus menurunkan kadar logam koinnya.", "Hasilnya: pedagang menyembunyikan barang, pasar gelap tumbuh, dan aturan itu akhirnya diabaikan."], see: "Dekret harga Diocletianus" },
        { t: "pick", q: "Kalau harga beras dipatok jauh di bawah harga pasar, apa yang paling mungkin terjadi?", opts: ["Beras langka dan muncul pasar gelap", "Petani menanam lebih banyak beras", "Harga beras di pasar gelap ikut turun"], why: "Penjual tidak mau rugi, jadi barangnya ditahan atau dijual diam-diam dengan harga lebih tinggi." },
        { t: "card", title: "Minyak goreng 2022", text: ["Awal 2022 harga CPO dunia melonjak. Pemerintah menetapkan harga eceran tertinggi minyak goreng, dan minyak goreng justru sempat langka di rak toko.", "Pemerintah lalu sempat melarang ekspor minyak goreng dan CPO untuk menambah pasokan dalam negeri."], see: "Larangan ekspor minyak goreng dan CPO" },
        { t: "tf", q: "Price floor, misalnya harga minimum gabah, bisa membuat barang menumpuk karena penjual ingin menjual lebih banyak dari yang ingin dibeli.", a: true, why: "Itulah kebalikan price ceiling. Karena itu harga minimum biasanya disertai pembelian oleh negara, misalnya lewat Bulog." },
        { t: "blank", q: "Batas harga tertinggi dari pemerintah disebut price ___.", opts: ["ceiling", "floor", "index"], why: "Ceiling artinya langit-langit: harga tidak boleh naik melewatinya." }
      ] },
    { id: "u15l3", title: "Monopoli dan persaingan", icon: "crown",
      goal: "Membedakan pasar bersaing, oligopoli, dan monopoli, serta efeknya pada harga.",
      recap: ["Makin banyak penjual yang bersaing, makin murah dan bagus barangnya.", "Monopoli dan kartel bisa menaikkan harga dan menurunkan mutu.", "Barang kebutuhan pokok punya demand yang inelastis: harganya naik pun orang tetap membeli."],
      steps: [
        { t: "card", title: "Banyak penjual, satu penjual", text: ["Di pasar yang bersaing, banyak penjual berebut pembeli, jadi tidak ada yang bisa seenaknya menaikkan harga.", "Monopoli adalah pasar dengan satu penjual. Oligopoli adalah pasar dengan sedikit penjual besar, seperti operator seluler. Kartel adalah beberapa penjual yang sepakat mengatur harga bersama."] },
        { t: "card", title: "Monopoli pala VOC", text: ["VOC ingin menjadi satu-satunya penjual pala di dunia. Tahun 1621 Banda ditaklukkan dengan kejam supaya tidak ada lagi yang bisa menjual pala ke pedagang lain.", "Dengan monopoli, VOC bisa menahan pasokan supaya harga di Eropa tetap tinggi."], see: "Pembantaian Banda dan monopoli pala" },
        { t: "match", q: "Pasangkan jenis pasar dengan contohnya", pairs: [["Persaingan banyak penjual", "Warung makan di satu jalan"], ["Oligopoli", "Beberapa operator seluler besar"], ["Monopoli", "VOC dan pala Banda"], ["Kartel", "Negara OPEC sepakat membatasi produksi minyak"]] },
        { t: "card", title: "Elastis atau tidak", text: ["Elasticity menunjukkan seberapa besar pembeli bereaksi saat harga berubah.", "Beras, obat, dan bensin inelastis: harganya naik pun orang tetap membeli karena butuh. Tiket konser dan baju bermerek elastis: harga naik sedikit, banyak pembeli mundur."], ex: "Karena demand rokok inelastis, cukai rokok jadi sumber pendapatan negara yang besar." },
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
        { t: "card", title: "Apa, bagaimana, untuk siapa", text: ["Karena sumber daya langka, setiap masyarakat harus memutuskan tiga hal: barang apa yang dibuat, bagaimana membuatnya, dan untuk siapa hasilnya.", "Sistem ekonomi adalah cara sebuah masyarakat menjawab tiga pertanyaan itu."] },
        { t: "card", title: "Empat jawaban besar", text: ["Ekonomi tradisional: adat yang menentukan. Anak petani jadi petani.", "Ekonomi komando: negara yang menentukan lewat rencana pusat. Ekonomi pasar: jutaan pembeli dan penjual yang menentukan lewat harga. Ekonomi campuran: pasar ditambah peran negara."] },
        { t: "match", q: "Pasangkan sistem dengan siapa yang memutuskan", pairs: [["Ekonomi tradisional", "Adat dan kebiasaan"], ["Ekonomi komando", "Perencana negara"], ["Ekonomi pasar", "Harga dari pembeli dan penjual"], ["Ekonomi campuran", "Pasar ditambah aturan dan peran negara"]] },
        { t: "card", title: "Masalah informasi", text: ["Di ekonomi komando, perencana harus tahu berapa sepatu ukuran 42 yang dibutuhkan di setiap kota. Hampir mustahil.", "Di ekonomi pasar, harga yang naik memberi tahu produsen bahwa barang itu kurang, tanpa ada yang perlu menghitung semuanya. Uni Soviet menyusun rencana lima tahun, tapi antrean dan barang langka jadi ciri khasnya."], see: "Rencana Lima Tahun pertama Uni Soviet" },
        { t: "pick", q: "Kelemahan terbesar ekonomi komando adalah...", opts: ["Perencana sulit tahu apa yang sebenarnya dibutuhkan orang", "Tidak ada pemerintah", "Harga berubah terlalu cepat"], why: "Tanpa harga pasar sebagai sinyal, perencana sering membuat terlalu banyak barang yang tidak dicari dan terlalu sedikit yang dibutuhkan." },
        { t: "tf", q: "Indonesia adalah contoh ekonomi pasar murni tanpa peran negara.", a: false, why: "Indonesia ekonomi campuran: kebanyakan usaha swasta, tapi negara memiliki BUMN besar, mengatur harga BBM bersubsidi, dan memberi bantuan sosial." }
      ] },
    { id: "u16l2", title: "Kapitalis, sosialis, komunis", icon: "split",
      goal: "Membedakan kapitalisme, sosialisme, dan komunisme dari siapa pemilik alat produksi.",
      recap: ["Kapitalisme: alat produksi milik pribadi, harga dari pasar.", "Sosialisme: alat produksi penting milik bersama atau negara, bisa lewat pemilu.", "Komunisme dalam praktik: partai tunggal dan negara memiliki hampir semuanya; model Nordik bukan komunis, melainkan kapitalis dengan negara kesejahteraan besar."],
      steps: [
        { t: "card", title: "Kuncinya: siapa pemilik pabrik", text: ["Perbedaan utama ketiganya ada pada pemilik alat produksi: pabrik, tanah, tambang, dan bank.", "Kapitalisme: milik pribadi, dan untungnya untuk pemilik. Sosialisme: yang penting dimiliki bersama atau negara supaya hasilnya dibagi lebih rata. Komunisme: dalam teori, masyarakat tanpa kelas dan tanpa milik pribadi."], see: "Adam Smith menerbitkan The Wealth of Nations" },
        { t: "card", title: "Dari Manifesto ke Uni Soviet", text: ["Tahun 1848 Marx dan Engels menerbitkan Manifesto Komunis: sejarah adalah perjuangan kelas, dan buruh akan merebut alat produksi.", "Tahun 1917 kaum Bolshevik merebut kekuasaan di Rusia. Dalam praktik, negara komunis berarti satu partai berkuasa dan negara memiliki hampir semua usaha."], see: "Manifesto Komunis terbit" },
        { t: "match", q: "Pasangkan sistem dengan pemilik alat produksinya", pairs: [["Kapitalisme", "Pribadi dan perusahaan swasta"], ["Sosialisme", "Masyarakat atau negara untuk sektor penting"], ["Komunisme (praktik)", "Negara di bawah satu partai"]] },
        { t: "card", title: "Sosialis lewat kotak suara", text: ["Tidak semua sosialis ingin revolusi. Partai Buruh Inggris menang pemilu 1945 lalu menasionalisasi batu bara dan kereta, dan membuat layanan kesehatan gratis NHS.", "Swedia dan negara Nordik sering disebut sosialis, padahal perusahaannya swasta dan pasarnya bebas. Yang besar adalah pajak dan jaminan sosialnya."], see: "Model Rehn-Meidner di Swedia" },
        { t: "tf", q: "Swedia adalah negara komunis karena pajaknya tinggi.", a: false, why: "Swedia kapitalis: perusahaan swasta, pasar bebas, dan pemilu bebas. Pajak tinggi membiayai negara kesejahteraan, bukan kepemilikan negara atas semua usaha." },
        { t: "pick", q: "Apa yang membuat sebuah sistem disebut komunis dalam praktik abad ke-20?", opts: ["Satu partai berkuasa dan negara memiliki hampir semua usaha", "Ada pajak penghasilan", "Ada sekolah negeri gratis"], why: "Pajak dan sekolah negeri ada di hampir semua negara kapitalis. Ciri negara komunis adalah kepemilikan negara yang hampir total dan perencanaan pusat." },
        { t: "order", q: "Urutkan dari yang paling lama", items: ["Manifesto Komunis terbit", "Revolusi Bolshevik di Rusia", "Rencana Lima Tahun pertama Uni Soviet", "Runtuhnya Uni Soviet"] }
      ] },
    { id: "u16l3", title: "Jalan tengah dan jalan Indonesia", icon: "flag",
      goal: "Menjelaskan kapitalisme negara Tiongkok dan dasar sistem ekonomi Indonesia di Pasal 33.",
      recap: ["Tiongkok dan Vietnam memakai pasar tapi tetap dipimpin partai komunis: kapitalisme negara.", "Pasal 33 UUD 1945: usaha bersama, sektor penting dikuasai negara, kekayaan alam untuk kemakmuran rakyat.", "Tafsiran Pasal 33 berubah tiap era, dari ekonomi terpimpin sampai Danantara."],
      steps: [
        { t: "card", title: "Komunis tapi pakai pasar", text: ["Tahun 1978 Deng Xiaoping membuka Tiongkok: petani boleh menjual sisa panen, investasi asing masuk, pabrik swasta tumbuh. Tahun 1986 Vietnam menyusul lewat Đổi Mới.", "Partai komunis tetap berkuasa dan negara memegang bank serta perusahaan raksasa. Ekonom menyebutnya kapitalisme negara."], see: "Deng Xiaoping membuka ekonomi Tiongkok" },
        { t: "pick", q: "Kapitalisme negara seperti di Tiongkok artinya...", opts: ["Pasar dan swasta tumbuh, tapi negara memegang perusahaan dan bank besar", "Semua usaha milik negara tanpa pasar", "Negara sama sekali tidak ikut campur"], why: "Tiongkok memakai mesin pasar untuk tumbuh, sambil menjaga kendali negara atas sektor strategis." },
        { t: "card", title: "Pasal 33", text: ["Sehari setelah merdeka, UUD 1945 disahkan. Pasal 33 menyebut perekonomian disusun sebagai usaha bersama atas asas kekeluargaan, cabang produksi penting dikuasai negara, dan kekayaan alam untuk sebesar-besarnya kemakmuran rakyat.", "Hatta membayangkan koperasi sebagai tulang punggungnya."], see: "UUD 1945 disahkan dengan Pasal 33" },
        { t: "card", title: "Satu pasal, banyak tafsir", text: ["Era Sukarno memilih ekonomi terpimpin: perusahaan Belanda dinasionalisasi dan negara mengatur banyak hal, sampai inflasi meledak di atas 600 persen tahun 1966.", "Orde Baru memakai teknokrat dan rencana pembangunan lima tahun, dengan BUMN dan konglomerat. Reformasi membuka pasar lebih lebar. Kini Danantara mengelola BUMN-BUMN besar."], see: "Dekret Presiden 5 Juli 1959" },
        { t: "tf", q: "Menurut Pasal 33, bumi, air, dan kekayaan alam dikuasai negara untuk sebesar-besarnya kemakmuran rakyat.", a: true, why: "Ayat inilah yang menjadi dasar negara menguasai tambang, minyak, dan gas lewat BUMN atau kontrak bagi hasil." },
        { t: "order", q: "Urutkan dari yang paling lama", items: ["UUD 1945 disahkan dengan Pasal 33", "Dekret Presiden 5 Juli 1959", "Deng Xiaoping membuka ekonomi Tiongkok", "Doi Moi: Vietnam membuka ekonomi"] }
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
        { t: "card", title: "Satu angka untuk seluruh ekonomi", text: ["PDB (Produk Domestik Bruto, dalam bahasa Inggris GDP) adalah nilai semua barang dan jasa akhir yang diproduksi di sebuah negara dalam satu periode.", "Angka ini lahir saat Great Depression, ketika Kongres Amerika ingin tahu seberapa parah ekonomi menyusut. Simon Kuznets menghitungnya tahun 1934."], see: "Kuznets menghitung pendapatan nasional Amerika" },
        { t: "card", title: "Menghitung dari belanja", text: ["Cara paling umum: jumlahkan belanja semua pihak. Konsumsi rumah tangga, investasi perusahaan, belanja pemerintah, ditambah ekspor dikurangi impor.", "Di Indonesia, konsumsi rumah tangga adalah bagian terbesar, lebih dari separuh PDB. Karena itu daya beli masyarakat sangat menentukan."] },
        { t: "pick", q: "Mana yang TIDAK dihitung langsung sebagai PDB?", opts: ["Membeli saham bekas di bursa", "Belanja rumah tangga di pasar", "Pemerintah membangun jalan tol"], why: "Membeli saham bekas hanya memindahkan kepemilikan, tidak menghasilkan barang atau jasa baru." },
        { t: "card", title: "Per kapita", text: ["PDB Indonesia termasuk yang terbesar di dunia karena penduduknya banyak. Untuk melihat rata-rata kemakmuran, PDB dibagi jumlah penduduk: PDB per kapita.", "Tahun 2024, PDB per kapita Indonesia sekitar 5.000 dolar per tahun, jauh di bawah Singapura dan Korea Selatan."] },
        { t: "blank", q: "PDB dibagi jumlah penduduk disebut PDB per ___.", opts: ["kapita", "tahun", "provinsi"], why: "Kapita dari bahasa Latin caput, kepala. Per kapita artinya per kepala." },
        { t: "tf", q: "Negara dengan PDB besar pasti penduduknya rata-rata lebih kaya.", a: false, why: "PDB besar bisa karena penduduknya banyak. Kemakmuran rata-rata dilihat dari PDB per kapita." }
      ] },
    { id: "u17l2", title: "Tumbuh, lesu, resesi", icon: "trending-down",
      goal: "Membaca angka pertumbuhan ekonomi dan mengenali resesi.",
      recap: ["Pertumbuhan ekonomi adalah kenaikan PDB riil, setelah dikurangi efek inflasi.", "Resesi teknis: PDB menyusut dua kuartal berturut-turut.", "Ekonomi bergerak dalam siklus: tumbuh, memuncak, melambat, lalu pulih."],
      steps: [
        { t: "card", title: "Riil, bukan nominal", text: ["Kalau harga naik 5 persen dan PDB nominal juga naik 5 persen, sebenarnya tidak ada tambahan barang. Karena itu pertumbuhan diukur dengan PDB riil, yang sudah dikurangi efek inflasi.", "Selama bertahun-tahun ekonomi Indonesia tumbuh sekitar 5 persen per tahun."] },
        { t: "card", title: "Siklus bisnis", text: ["Ekonomi tidak tumbuh lurus. Ada masa ekspansi saat usaha ramai, puncak, lalu kontraksi saat penjualan lesu dan PHK bertambah, sebelum pulih lagi.", "Kontraksi yang dalam dan lama disebut depresi, seperti Great Depression 1930-an."], see: "Crash Wall Street dan awal Great Depression" },
        { t: "card", title: "Resesi 2020", text: ["Pandemi membuat toko, kantor, dan pabrik tutup. PDB Indonesia menyusut pada kuartal kedua dan ketiga 2020, sehingga Indonesia masuk resesi untuk pertama kalinya sejak krisis 1998.", "Sepanjang 2020 ekonomi Indonesia menyusut sekitar 2 persen."], see: "WHO menyatakan pandemi COVID-19" },
        { t: "blank", q: "Resesi teknis terjadi kalau PDB menyusut ___ kuartal berturut-turut.", opts: ["dua", "satu", "delapan"], why: "Patokan ini sederhana dan sering dipakai media, walaupun ekonom juga melihat pengangguran dan penjualan." },
        { t: "tf", q: "PDB nominal naik 6 persen dan inflasi 6 persen berarti ekonomi tumbuh riil 6 persen.", a: false, why: "Kenaikannya habis dimakan inflasi. Pertumbuhan riilnya sekitar nol." },
        { t: "match", q: "Pasangkan fase dengan cirinya", pairs: [["Ekspansi", "Penjualan naik, lowongan kerja bertambah"], ["Puncak", "Pertumbuhan paling tinggi, mulai melambat"], ["Kontraksi", "Penjualan lesu, PHK bertambah"], ["Pemulihan", "Ekonomi mulai tumbuh lagi"]] }
      ] },
    { id: "u17l3", title: "Pengangguran dan yang tak terlihat", icon: "users",
      goal: "Membaca angka pengangguran dan mengenali batas PDB sebagai ukuran kesejahteraan.",
      recap: ["Tingkat pengangguran terbuka menghitung angkatan kerja yang sedang mencari kerja.", "Banyak orang Indonesia bekerja di sektor informal: bekerja, tapi tanpa kontrak dan jaminan.", "PDB tidak menghitung kerja rumah tangga, kerusakan lingkungan, atau pemerataan."],
      steps: [
        { t: "card", title: "Siapa yang disebut menganggur", text: ["BPS menghitung tingkat pengangguran terbuka: persentase angkatan kerja yang tidak bekerja tapi sedang mencari kerja.", "Mahasiswa yang tidak mencari kerja dan ibu rumah tangga tidak masuk angkatan kerja, jadi tidak dihitung menganggur."] },
        { t: "pick", q: "Siapa yang dihitung sebagai pengangguran terbuka?", opts: ["Lulusan SMA yang sedang melamar kerja", "Mahasiswa yang fokus kuliah", "Pensiunan yang tidak mencari kerja"], why: "Pengangguran terbuka hanya menghitung yang tidak bekerja dan sedang mencari kerja." },
        { t: "card", title: "Bekerja tapi rentan", text: ["Angka pengangguran Indonesia terlihat rendah karena banyak orang tetap bekerja apa saja: ojek, berdagang kecil, buruh harian.", "Mereka disebut pekerja informal: bekerja, tapi tanpa kontrak, gaji tetap, atau jaminan sosial. Lebih dari separuh pekerja Indonesia ada di sektor ini."] },
        { t: "card", title: "Yang tidak dihitung PDB", text: ["PDB tidak menghitung memasak dan mengasuh anak di rumah, karena tidak dibayar. PDB justru naik saat hutan ditebang, walaupun kerusakannya tidak dikurangkan.", "Kuznets sendiri mengingatkan bahwa kesejahteraan bangsa sulit disimpulkan dari pendapatan nasional saja."], see: "Kuznets menghitung pendapatan nasional Amerika" },
        { t: "tf", q: "Memasak untuk keluarga sendiri tanpa dibayar ikut dihitung dalam PDB.", a: false, why: "PDB hanya menghitung barang dan jasa yang diperjualbelikan atau dibayar. Kerja rumah tangga yang tidak dibayar tidak masuk, walaupun nilainya besar." },
        { t: "match", q: "Pasangkan orangnya dengan statusnya", pairs: [["Melamar kerja tiap minggu", "Pengangguran terbuka"], ["Pengemudi ojek daring tanpa kontrak", "Pekerja informal"], ["Pegawai dengan kontrak dan BPJS", "Pekerja formal"], ["Mahasiswa yang fokus kuliah", "Bukan angkatan kerja"]] }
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
        { t: "card", title: "Ekspor dan impor", text: ["Indonesia mengekspor batu bara, CPO, nikel, dan pakaian, lalu mengimpor mesin, minyak, gandum, dan ponsel.", "Tidak ada negara yang bisa membuat semuanya sendiri dengan murah. Gandum untuk mi instan, misalnya, hampir seluruhnya diimpor."] },
        { t: "card", title: "Keunggulan komparatif", text: ["Tahun 1817 David Ricardo menunjukkan sesuatu yang mengejutkan: walaupun satu negara lebih jago membuat segalanya, kedua negara tetap untung kalau masing-masing fokus pada yang relatif paling efisien lalu berdagang.", "Mirip dokter yang juga jago mengetik: lebih untung ia fokus memeriksa pasien dan membayar orang lain untuk mengetik."], see: "Ricardo menjelaskan keunggulan komparatif" },
        { t: "pick", q: "Menurut keunggulan komparatif, sebuah negara sebaiknya...", opts: ["Fokus pada yang relatif paling efisien dibuatnya, lalu berdagang", "Membuat semua barang sendiri", "Hanya mengimpor dan tidak mengekspor"], why: "Spesialisasi dan perdagangan membuat total barang yang tersedia lebih banyak bagi kedua negara." },
        { t: "tf", q: "Kalau sebuah negara lebih efisien membuat semua barang, ia tidak akan mendapat untung dari berdagang.", a: false, why: "Itulah temuan Ricardo: tetap untung, asalkan fokus pada yang keunggulan relatifnya paling besar." },
        { t: "card", title: "Ada yang menang, ada yang kalah", text: ["Perdagangan menguntungkan negara secara total, tapi tidak semua orang. Konsumen dapat barang murah, eksportir dapat pasar luas, sementara pabrik yang kalah bersaing dengan impor bisa tutup.", "Karena itu isu dagang selalu panas secara politik."] },
        { t: "blank", q: "Menjual barang ke luar negeri disebut ___.", opts: ["ekspor", "impor", "subsidi"], why: "Ekspor mendatangkan devisa; impor memakai devisa." }
      ] },
    { id: "u18l2", title: "Neraca dagang dan tarif", icon: "scale",
      goal: "Membaca neraca dagang dan menjelaskan siapa yang sebenarnya membayar tarif.",
      recap: ["Neraca dagang surplus kalau ekspor lebih besar dari impor, defisit kalau sebaliknya.", "Tarif adalah pajak atas barang impor, dan sebagian besar bebannya biasanya ditanggung pembeli di negara pengimpor.", "Perang dagang membuat kedua pihak saling membalas tarif."],
      steps: [
        { t: "card", title: "Surplus dan defisit", text: ["Neraca dagang adalah selisih ekspor dan impor barang. Kalau ekspor lebih besar, surplus. Kalau impor lebih besar, defisit.", "Indonesia beberapa tahun terakhir mencatat surplus, terutama berkat harga batu bara, CPO, dan nikel."] },
        { t: "card", title: "Tarif dibayar siapa?", text: ["Tarif adalah pajak atas barang impor. Yang menyetor ke negara adalah importir di negara itu sendiri, lalu biasanya diteruskan ke pembeli lewat harga yang lebih mahal.", "Tujuannya melindungi industri dalam negeri atau menekan negara lain."] },
        { t: "pick", q: "Amerika memasang tarif atas sepatu dari Indonesia. Siapa yang pertama kali menyetor tarif itu ke pemerintah Amerika?", opts: ["Importir di Amerika", "Pabrik sepatu di Indonesia", "Pemerintah Indonesia"], why: "Tarif dipungut di pelabuhan negara pengimpor. Pabrik Indonesia terkena dampak tidak langsung karena pesanannya bisa berkurang." },
        { t: "card", title: "Perang dagang", text: ["Tahun 2018 Amerika menaikkan tarif atas barang Tiongkok, dan Tiongkok membalas. April 2025 Presiden Trump mengumumkan tarif untuk hampir semua negara; Indonesia awalnya dikenai 32 persen, lalu lewat perundingan menjadi 19 persen.", "Saat dua raksasa saling membalas, negara lain ikut terseret lewat harga komoditas dan rantai pasok."], see: "Tarif 'Liberation Day' Trump" },
        { t: "tf", q: "Tarif impor yang tinggi bisa membuat barang di dalam negeri lebih mahal bagi konsumen.", a: true, why: "Importir meneruskan biaya tarif ke harga jual, dan produsen lokal pun bisa ikut menaikkan harga karena pesaingnya jadi mahal." },
        { t: "order", q: "Urutkan dari yang paling lama", items: ["Ricardo menjelaskan keunggulan komparatif", "WTO berdiri", "Perang dagang Amerika–Tiongkok", "Tarif 'Liberation Day' Trump"] }
      ] },
    { id: "u18l3", title: "Rantai pasok global", icon: "container",
      goal: "Menjelaskan globalisasi, rantai pasok, dan posisi Indonesia di dalamnya.",
      recap: ["Satu ponsel dirakit dari komponen banyak negara: itulah rantai pasok global.", "Masuknya Tiongkok ke WTO tahun 2001 menjadikannya pabrik dunia.", "Indonesia berusaha naik kelas lewat hilirisasi: mengolah nikel di dalam negeri, bukan menjual bijihnya."],
      steps: [
        { t: "card", title: "Satu barang, banyak negara", text: ["Sebuah ponsel bisa dirancang di Amerika, chip-nya dibuat di Taiwan, layarnya di Korea, dirakit di Tiongkok atau Vietnam, lalu dijual di Indonesia.", "Rantai seperti ini disebut rantai pasok global. Hasilnya barang lebih murah, tapi satu gangguan, seperti pandemi, bisa membuat semuanya macet."] },
        { t: "card", title: "Pabrik dunia", text: ["WTO berdiri tahun 1995 untuk mengatur perdagangan antarnegara. Tahun 2001 Tiongkok masuk WTO, dan pabrik-pabrik dunia berbondong-bondong pindah ke sana.", "Sepuluh tahun kemudian Tiongkok menyalip Jepang sebagai ekonomi terbesar kedua dunia."], see: "Tiongkok masuk WTO" },
        { t: "pick", q: "Apa kelemahan rantai pasok global?", opts: ["Gangguan di satu negara bisa menghambat produksi di banyak negara", "Barang jadi lebih mahal", "Negara tidak bisa berdagang"], why: "Saat pandemi, pabrik chip yang tutup sempat menghentikan produksi mobil di seluruh dunia." },
        { t: "card", title: "Naik kelas lewat hilirisasi", text: ["Indonesia dulu menjual bijih nikel mentah dengan harga murah. Sejak awal 2020 ekspor bijih nikel dilarang, supaya diolah dulu di smelter dalam negeri.", "Tujuannya naik ke rantai pasok yang lebih bernilai, seperti bahan baterai mobil listrik."], see: "Larangan ekspor bijih nikel" },
        { t: "tf", q: "Hilirisasi artinya mengolah bahan mentah di dalam negeri sebelum diekspor.", a: true, why: "Hilir artinya ke arah muara: mendekati produk jadi yang harganya lebih tinggi." },
        { t: "order", q: "Urutkan dari yang paling lama", items: ["WTO berdiri", "Tiongkok masuk WTO", "Smelter nikel Morowali diresmikan", "Larangan ekspor bijih nikel"] }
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
        { t: "card", title: "Dari penjualan ke laba", text: ["Income statement atau laporan laba rugi menceritakan satu periode: berapa yang dijual, berapa biayanya, dan berapa yang tersisa.", "Urutannya: revenue (pendapatan) dikurangi biaya pokok penjualan = laba kotor. Dikurangi biaya operasional seperti gaji dan sewa = laba usaha. Dikurangi bunga dan pajak = laba bersih."] },
        { t: "card", title: "Contoh kedai kopi", text: ["Kedai kopi menjual Rp100 juta setahun. Biji kopi, susu, dan gelas Rp40 juta. Laba kotornya Rp60 juta.", "Gaji barista dan sewa tempat Rp45 juta, bunga pinjaman dan pajak Rp5 juta. Laba bersihnya Rp10 juta, atau margin bersih 10 persen."], ex: "Margin bersih = laba bersih dibagi pendapatan: Rp10 juta / Rp100 juta = 10 persen." },
        { t: "pick", q: "Pendapatan Rp200 juta, biaya pokok Rp120 juta. Berapa laba kotornya?", opts: ["Rp80 juta", "Rp320 juta", "Rp120 juta"], why: "Laba kotor = pendapatan dikurangi biaya pokok penjualan: 200 dikurangi 120." },
        { t: "match", q: "Pasangkan baris laporan dengan artinya", pairs: [["Revenue", "Total penjualan"], ["Laba kotor", "Penjualan dikurangi biaya bahan"], ["Laba usaha", "Setelah gaji, sewa, dan biaya operasional"], ["Laba bersih", "Sisa akhir setelah bunga dan pajak"]] },
        { t: "tf", q: "Pendapatan yang naik pasti membuat laba bersih ikut naik.", a: false, why: "Kalau biaya naik lebih cepat, misalnya karena diskon besar-besaran, laba bisa turun bahkan rugi walau penjualan naik." },
        { t: "blank", q: "Laba bersih dibagi pendapatan disebut ___ bersih.", opts: ["margin", "dividen", "modal"], why: "Margin menunjukkan efisiensi: dari tiap Rp100 penjualan, berapa yang jadi laba." }
      ] },
    { id: "u19l2", title: "Neraca dan arus kas", icon: "scale",
      goal: "Membaca neraca dan menjelaskan kenapa perusahaan untung bisa kehabisan kas.",
      recap: ["Neraca: aset = liabilitas + ekuitas.", "Laporan arus kas mencatat uang tunai yang benar-benar masuk dan keluar.", "Laba di atas kertas tidak sama dengan kas di tangan; banyak usaha bangkrut karena kehabisan kas."],
      steps: [
        { t: "card", title: "Neraca: foto satu hari", text: ["Balance sheet atau neraca seperti foto pada satu tanggal: apa yang dimiliki perusahaan (aset) dan dari mana uangnya (utang atau modal pemilik).", "Rumusnya selalu seimbang: aset = liabilitas + ekuitas. Karena itu namanya neraca, seperti timbangan."] },
        { t: "pick", q: "Perusahaan punya aset Rp500 miliar dan utang Rp300 miliar. Berapa ekuitasnya?", opts: ["Rp200 miliar", "Rp800 miliar", "Rp300 miliar"], why: "Ekuitas = aset dikurangi liabilitas. Itulah bagian milik pemegang saham." },
        { t: "card", title: "Untung tapi kehabisan uang", text: ["Laba dihitung saat barang terjual, walau pembeli baru membayar tiga bulan lagi. Akibatnya perusahaan bisa untung di atas kertas tapi tidak punya uang tunai untuk menggaji karyawan.", "Cash flow statement atau laporan arus kas menunjukkan uang tunai yang benar-benar masuk dan keluar: dari operasi, investasi, dan pendanaan."] },
        { t: "tf", q: "Perusahaan yang mencatat laba tidak mungkin kehabisan uang tunai.", a: false, why: "Kalau pelanggan belum membayar atau uangnya habis untuk stok dan ekspansi, kas bisa habis walau labanya positif." },
        { t: "match", q: "Pasangkan laporan dengan pertanyaannya", pairs: [["Laporan laba rugi", "Untung atau rugi tahun ini?"], ["Neraca", "Apa yang dimiliki dan berapa utangnya?"], ["Laporan arus kas", "Berapa uang tunai yang benar-benar masuk?"]] },
        { t: "card", title: "Utang yang terlalu besar", text: ["Di neraca, bandingkan utang dengan ekuitas. Utang besar mempercepat pertumbuhan saat bisnis lancar, tapi mencekik saat penjualan turun atau bunga naik.", "Banyak konglomerat Indonesia tumbang tahun 1998 karena utang dolarnya membengkak saat rupiah ambruk."], see: "Krisis Asia dimulai di Thailand" }
      ] },
    { id: "u19l3", title: "Mahal atau murah?", icon: "calculator",
      goal: "Menghitung EPS, P/E ratio, PBV, ROE, dan dividend yield.",
      recap: ["EPS = laba bersih per lembar saham; P/E = harga saham dibagi EPS.", "PBV membandingkan harga dengan nilai buku; ROE menunjukkan seberapa efisien modal menghasilkan laba.", "Saham murah belum tentu bagus: cek dulu kenapa murah."],
      steps: [
        { t: "card", title: "EPS dan P/E", text: ["EPS (earnings per share) adalah laba bersih dibagi jumlah lembar saham.", "P/E ratio adalah harga saham dibagi EPS: berapa tahun laba yang kamu bayar di muka. P/E 10 artinya harga saham setara 10 tahun laba saat ini."], ex: "Laba Rp1 triliun, saham 10 miliar lembar: EPS Rp100. Harga saham Rp1.500, maka P/E = 15." },
        { t: "pick", q: "Harga saham Rp2.000 dan EPS Rp200. Berapa P/E-nya?", opts: ["10", "400", "0,1"], why: "P/E = harga dibagi EPS: 2.000 dibagi 200 = 10." },
        { t: "card", title: "PBV, ROE, dan dividend yield", text: ["PBV (price to book value) membandingkan harga saham dengan nilai buku ekuitas per lembar. ROE (return on equity) adalah laba bersih dibagi ekuitas: seberapa pintar perusahaan memutar modal pemiliknya.", "Dividend yield adalah dividen per lembar dibagi harga saham, mirip bunga tahunan dari saham."] },
        { t: "match", q: "Pasangkan rasio dengan artinya", pairs: [["P/E ratio", "Harga dibanding laba per lembar"], ["PBV", "Harga dibanding nilai buku"], ["ROE", "Laba dibanding modal pemilik"], ["Dividend yield", "Dividen dibanding harga saham"]] },
        { t: "card", title: "Murah karena alasan", text: ["Benjamin Graham mengajarkan membeli saham di bawah nilai sebenarnya, dengan margin of safety.", "Tapi P/E rendah bisa juga tanda bahaya: labanya akan anjlok, utangnya menumpuk, atau bisnisnya sedang mati. Ini disebut value trap."], see: "Graham dan Dodd menerbitkan Security Analysis" },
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
        { t: "card", title: "Tidak ada makan siang gratis", text: ["Deposito memberi bunga kecil tapi hampir pasti. Saham bisa memberi hasil jauh lebih besar dalam jangka panjang, tapi bisa turun 30 persen atau lebih dalam setahun.", "Investor mau menanggung naik-turun itu hanya kalau dibayar dengan potensi hasil yang lebih tinggi. Itulah hubungan risk dan return."] },
        { t: "pick", q: "Mana yang biasanya punya risiko dan potensi hasil paling tinggi?", opts: ["Saham perusahaan rintisan", "Deposito bank", "SBN ritel"], why: "Perusahaan rintisan bisa tumbuh berlipat, tapi juga bisa bangkrut dan sahamnya jadi nol." },
        { t: "card", title: "Drawdown", text: ["Drawdown adalah penurunan dari titik tertinggi ke titik terendah. Saat Black Monday 1987, indeks saham Amerika jatuh lebih dari 20 persen dalam sehari.", "Pertanyaan pentingnya bukan hanya berapa hasilnya, tapi sanggupkah kamu menahan diri saat nilainya jatuh sedalam itu."], see: "Black Monday" },
        { t: "card", title: "Waktu meredam risiko", text: ["Dalam setahun, saham bisa untung atau rugi besar. Dalam 15 sampai 20 tahun, naik-turunnya cenderung tertutup oleh pertumbuhan perusahaan.", "Karena itu uang untuk DP rumah tahun depan cocok di deposito atau reksa dana pasar uang, sementara dana pensiun 30 tahun lagi bisa lebih banyak di saham."] },
        { t: "tf", q: "Uang yang dibutuhkan enam bulan lagi sebaiknya ditaruh di saham supaya hasilnya maksimal.", a: false, why: "Dalam enam bulan, saham bisa saja sedang turun tepat saat uangnya dibutuhkan. Jangka pendek butuh aset yang stabil." },
        { t: "blank", q: "Penurunan dari titik tertinggi ke titik terendah disebut ___.", opts: ["drawdown", "dividen", "rebalancing"], why: "Drawdown mengukur rasa sakit terburuk yang harus ditahan seorang investor." }
      ] },
    { id: "u20l2", title: "Jangan satu keranjang", icon: "chart-pie",
      goal: "Menjelaskan diversifikasi dan alokasi aset.",
      recap: ["Diversification: menyebar uang ke banyak aset yang naik-turunnya tidak searah.", "Markowitz menunjukkan risiko total portofolio bisa turun tanpa banyak mengorbankan hasil.", "Asset allocation, pembagian antara saham, obligasi, dan kas, menentukan sebagian besar hasil dan risiko."],
      steps: [
        { t: "card", title: "Telur dan keranjang", text: ["Kalau semua uang ada di satu saham dan perusahaannya bangkrut, habislah semuanya. Kalau tersebar di 30 perusahaan dari berbagai sektor, satu kebangkrutan hanya melukai sedikit.", "Inilah diversification: menyebar uang supaya satu kejadian buruk tidak menghancurkan semuanya."] },
        { t: "card", title: "Markowitz dan matematika keranjang", text: ["Tahun 1952 Harry Markowitz menunjukkan bahwa yang penting adalah risiko seluruh portofolio, bukan risiko tiap aset.", "Aset yang naik-turunnya tidak searah saling meredam. Saat saham jatuh, obligasi pemerintah atau emas sering bertahan atau naik."], see: "Markowitz menerbitkan Portfolio Selection" },
        { t: "pick", q: "Diversifikasi paling efektif kalau aset-asetnya...", opts: ["Naik-turunnya tidak searah", "Semuanya saham dari sektor yang sama", "Semuanya dibeli di hari yang sama"], why: "Sepuluh saham batu bara tetap jatuh bersama saat harga batu bara anjlok. Yang meredam adalah aset yang bergerak berbeda." },
        { t: "card", title: "Asset allocation", text: ["Asset allocation adalah pembagian uang antara saham, obligasi, emas, dan kas. Keputusan ini sering lebih penting daripada memilih saham mana.", "Patokan kasar yang sering dipakai: makin muda dan makin panjang tujuannya, makin besar porsi saham. Kuis profil risiko di bagian Investments bisa membantu."] },
        { t: "tf", q: "Membeli sepuluh saham yang semuanya perusahaan batu bara sudah merupakan diversifikasi yang baik.", a: false, why: "Semua saham itu dipengaruhi hal yang sama, yaitu harga batu bara. Diversifikasi butuh sektor dan jenis aset yang berbeda." },
        { t: "match", q: "Pasangkan tujuan dengan pilihan yang cocok", pairs: [["Dana darurat", "Tabungan atau reksa dana pasar uang"], ["DP rumah 2 tahun lagi", "Deposito atau obligasi jangka pendek"], ["Pensiun 30 tahun lagi", "Porsi saham yang besar"]] }
      ] },
    { id: "u20l3", title: "Index fund, DCA, rebalancing", icon: "repeat",
      goal: "Menjelaskan index fund, dollar cost averaging, dan rebalancing.",
      recap: ["Index fund membeli seluruh pasar dengan biaya rendah.", "DCA: menyetor jumlah yang sama secara rutin, tanpa menebak waktu terbaik.", "Rebalancing: mengembalikan porsi aset ke rencana awal secara berkala."],
      steps: [
        { t: "card", title: "Beli seluruh pasar", text: ["Kebanyakan manajer investasi gagal mengalahkan indeks pasar setelah dipotong biaya. John Bogle menarik kesimpulan sederhana: beli saja seluruh pasar dengan biaya serendah mungkin.", "Tahun 1976 ia meluncurkan index fund pertama untuk investor biasa."], see: "Bogle meluncurkan index fund pertama" },
        { t: "card", title: "DCA", text: ["Dollar cost averaging atau DCA artinya menyetor jumlah yang sama secara rutin, misalnya Rp500 ribu tiap bulan, apa pun kondisi pasar.", "Saat harga turun, uangmu otomatis membeli lebih banyak unit. Kamu tidak perlu menebak kapan waktu terbaik, sesuatu yang bahkan profesional sering keliru."] },
        { t: "pick", q: "Dengan DCA, saat harga reksa dana sedang turun, setoran bulananmu...", opts: ["Membeli lebih banyak unit", "Membeli lebih sedikit unit", "Dihentikan otomatis"], why: "Uang yang sama dibagi harga yang lebih rendah menghasilkan unit lebih banyak." },
        { t: "card", title: "Rebalancing", text: ["Rencanamu 60 persen saham dan 40 persen obligasi. Setelah saham naik tajam, porsinya jadi 75 persen. Risikomu diam-diam bertambah.", "Rebalancing berarti menjual sebagian yang sudah naik dan menambah yang tertinggal, misalnya setahun sekali. Hasilnya, kamu otomatis menjual saat mahal dan membeli saat murah."] },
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
        { t: "card", title: "Rugi lebih sakit", text: ["Tahun 1979 Daniel Kahneman dan Amos Tversky menunjukkan bahwa manusia tidak menilai untung dan rugi secara seimbang. Kehilangan Rp1 juta terasa kira-kira dua kali lebih menyakitkan daripada senangnya mendapat Rp1 juta.", "Ini disebut loss aversion. Akibatnya, investor sering menahan saham yang terus jatuh karena tidak mau mengakui rugi."], see: "Kahneman dan Tversky menerbitkan teori prospek" },
        { t: "pick", q: "Investor tetap menahan saham yang terus turun karena 'belum rugi kalau belum dijual'. Bias apa ini?", opts: ["Loss aversion", "Diversifikasi", "Compound interest"], why: "Rasa sakit mengakui rugi membuat orang menunda, padahal nilai uangnya sudah berkurang." },
        { t: "card", title: "Anchoring", text: ["Anchoring adalah terpaku pada angka pertama yang kita lihat. Investor yang membeli di Rp5.000 merasa saham itu 'murah' di Rp3.000, padahal yang menentukan adalah prospek perusahaannya, bukan harga belimu.", "Pasar tidak tahu dan tidak peduli berapa harga belimu."] },
        { t: "card", title: "Terlalu percaya diri", text: ["Kebanyakan pengemudi merasa lebih jago dari rata-rata, dan kebanyakan investor juga begitu. Overconfidence membuat orang terlalu sering bertransaksi dan menaruh terlalu banyak di satu saham.", "Penelitian berulang kali menunjukkan bahwa makin sering investor ritel bertransaksi, makin rendah hasil rata-ratanya, antara lain karena biaya."] },
        { t: "match", q: "Pasangkan bias dengan contohnya", pairs: [["Loss aversion", "Tidak mau jual saham yang terus jatuh"], ["Anchoring", "Menilai murah karena di bawah harga beli"], ["Overconfidence", "Yakin bisa menebak pasar tiap minggu"]] },
        { t: "tf", q: "Harga beli sebuah saham ikut menentukan nilai wajar saham itu hari ini.", a: false, why: "Nilai wajar ditentukan laba dan prospek perusahaan. Harga belimu hanya penting untukmu, bukan untuk pasar." }
      ] },
    { id: "u21l2", title: "FOMO dan ikut-ikutan", icon: "users",
      goal: "Mengenali herd behavior, FOMO, dan pola pump and dump.",
      recap: ["Herd behavior: membeli karena semua orang membeli.", "FOMO membuat orang membeli di dekat puncak.", "Pump and dump: harga digoreng naik, lalu bandar menjual ke pembeli yang terlambat."],
      steps: [
        { t: "card", title: "Tulip sampai GameStop", text: ["Tahun 1637 harga umbi tulip di Belanda melambung karena semua orang ikut membeli, lalu ambruk dalam hitungan minggu.", "Tahun 2021 investor ritel di forum Reddit beramai-ramai membeli saham GameStop. Yang masuk awal untung besar; yang membeli di puncak karena takut ketinggalan rugi dalam."], see: "GameStop short squeeze" },
        { t: "card", title: "FOMO", text: ["FOMO (fear of missing out) adalah takut ketinggalan saat orang lain tampak untung. Biasanya FOMO paling kuat justru saat harga sudah naik tinggi.", "Kalau alasan membelimu hanya 'semua orang beli', itu tanda bahaya."] },
        { t: "pick", q: "Kapan FOMO biasanya paling kuat?", opts: ["Saat harga sudah naik tinggi dan ramai dibicarakan", "Saat harga sedang turun dan sepi", "Saat perusahaan baru merilis laporan keuangan"], why: "Cerita orang yang sudah untung paling banyak beredar setelah harga naik tinggi, justru saat risikonya paling besar." },
        { t: "card", title: "Saham gorengan", text: ["Pump and dump: sekelompok orang membeli saham kecil yang sepi supaya harganya melonjak (pump), lalu meramaikannya di media sosial. Setelah pembeli baru masuk, mereka menjual semuanya (dump).", "Pembeli yang terlambat menanggung kejatuhannya. Di Indonesia dikenal dengan sebutan saham gorengan."] },
        { t: "tf", q: "Saham yang naik ratusan persen dalam seminggu tanpa berita kinerja adalah tanda kemungkinan saham gorengan.", a: true, why: "Kenaikan sebesar itu tanpa perubahan bisnis yang jelas biasanya digerakkan permainan harga, bukan nilai perusahaan." },
        { t: "order", q: "Urutkan dari yang paling lama", items: ["Tulip mania pecah di Belanda", "Black Monday", "Howard Marks menulis memo bubble.com", "GameStop short squeeze"] }
      ] },
    { id: "u21l3", title: "Disiplin mengalahkan emosi", icon: "shield-check",
      goal: "Menyusun kebiasaan yang melindungi keputusan investasi dari emosi.",
      recap: ["Buat aturan sebelum membeli: alasan, porsi maksimal, dan kapan menjual.", "Investor kontrarian membeli saat orang lain takut.", "Otomatiskan: DCA dan rebalancing mengurangi keputusan yang didorong emosi."],
      steps: [
        { t: "card", title: "Takut saat orang lain serakah", text: ["Buffett menulis: bersikaplah takut saat orang lain serakah, dan serakah saat orang lain takut.", "Tahun 1939, saat Eropa memasuki perang, John Templeton meminjam uang dan membeli saham setiap perusahaan Amerika yang harganya di bawah 1 dolar. Banyak yang kemudian naik berlipat."], see: "Templeton membeli semua saham di bawah 1 dolar" },
        { t: "pick", q: "Investor kontrarian cenderung membeli saat...", opts: ["Pasar sedang panik dan harga jatuh", "Semua orang sedang euforia", "Harga sedang di puncak"], why: "Kontrarian berarti melawan arus. Tapi tetap butuh analisis: tidak semua yang jatuh layak dibeli." },
        { t: "card", title: "Aturan sebelum membeli", text: ["Tulis alasanmu membeli, berapa porsi maksimal dari portofolio, dan kondisi apa yang membuatmu menjual. Saat emosi naik, kamu tinggal membaca aturanmu sendiri.", "Jurnal investasi juga membantu: kamu bisa melihat pola kesalahanmu sendiri."] },
        { t: "tf", q: "Membuat aturan investasi tertulis sebelum membeli membantu mengurangi keputusan karena emosi.", a: true, why: "Keputusan yang diambil dengan kepala dingin melindungimu dari dirimu sendiri saat pasar panik atau euforia." },
        { t: "match", q: "Pasangkan kebiasaan dengan bias yang dilawannya", pairs: [["DCA otomatis", "Menebak waktu terbaik"], ["Batas porsi per saham", "Overconfidence"], ["Aturan kapan menjual", "Loss aversion"], ["Cek laporan keuangan dulu", "FOMO"]] },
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
        { t: "card", title: "Harga peradaban", text: ["Sebagian besar pendapatan negara Indonesia di APBN berasal dari pajak. Uang itulah yang membiayai jalan, sekolah, rumah sakit, tentara, dan subsidi energi.", "Pajak juga punya tugas lain: meratakan pendapatan dan mengatur perilaku. Cukai rokok sengaja dibuat tinggi supaya orang mengurangi rokok."] },
        { t: "card", title: "Langsung dan tidak langsung", text: ["Pajak langsung dibayar dari penghasilan atau harta orang yang bersangkutan, misalnya PPh (pajak penghasilan) dan PBB (pajak bumi dan bangunan).", "Pajak tidak langsung ikut dalam harga barang, jadi kamu membayarnya setiap berbelanja. Contoh terbesarnya PPN (pajak pertambahan nilai)."] },
        { t: "match", q: "Pasangkan pajak dengan jenisnya", pairs: [["PPh dari gaji", "Pajak langsung"], ["PPN di struk belanja", "Pajak tidak langsung"], ["PBB rumah", "Pajak langsung"], ["Cukai rokok", "Pajak tidak langsung"]] },
        { t: "pick", q: "Kenapa cukai rokok dibuat tinggi?", opts: ["Untuk mengurangi konsumsi sekaligus menambah pendapatan negara", "Supaya pabrik rokok untung lebih besar", "Karena rokok barang pokok"], why: "Cukai dipakai untuk barang yang konsumsinya ingin dikendalikan. Karena demand rokok inelastis, pendapatannya tetap besar." },
        { t: "card", title: "Pajak dan politik", text: ["Pajak selalu jadi perdebatan politik. Tahun 1981 Reagan memangkas tarif pajak tertinggi Amerika secara besar-besaran dengan janji ekonomi akan tumbuh lebih cepat.", "Pertanyaan abadinya: siapa yang membayar berapa, dan untuk apa."], see: "Reagan memangkas pajak besar-besaran" },
        { t: "tf", q: "Orang yang tidak punya gaji tetap tidak membayar pajak sama sekali.", a: false, why: "Setiap kali berbelanja barang kena PPN, semua orang ikut membayar pajak lewat harga barang." }
      ] },
    { id: "u23l2", title: "Pajak dari gajimu", icon: "wallet",
      goal: "Menghitung kasar PPh 21 dengan PTKP dan tarif progresif.",
      recap: ["PTKP adalah bagian penghasilan yang tidak kena pajak; untuk lajang Rp54 juta setahun.", "Tarif progresif: makin tinggi penghasilan, makin tinggi tarif untuk lapisan berikutnya, bukan untuk seluruh penghasilan.", "Sejak 2024 NIK dipakai sebagai NPWP, dan SPT tahunan wajib dilaporkan."],
      steps: [
        { t: "card", title: "PTKP: bagian yang dibebaskan", text: ["Tidak semua gaji kena pajak. Ada PTKP (penghasilan tidak kena pajak): untuk lajang tanpa tanggungan Rp54 juta setahun, atau Rp4,5 juta sebulan. Menikah dan punya anak menambah PTKP.", "Yang kena pajak adalah penghasilan setahun dikurangi biaya jabatan, iuran pensiun, dan PTKP. Hasilnya disebut penghasilan kena pajak."] },
        { t: "card", title: "Tarif berlapis", text: ["Menurut UU HPP, tarif PPh orang pribadi: 5 persen untuk Rp60 juta pertama, 15 persen sampai Rp250 juta, 25 persen sampai Rp500 juta, 30 persen sampai Rp5 miliar, dan 35 persen di atasnya.", "Ini disebut tarif progresif. Tarif yang lebih tinggi hanya berlaku untuk lapisan di atas batasnya, bukan untuk seluruh penghasilan."], ex: "Penghasilan kena pajak Rp100 juta: 5% x 60 juta = Rp3 juta, ditambah 15% x 40 juta = Rp6 juta. Totalnya Rp9 juta, bukan 15% x 100 juta." },
        { t: "pick", q: "Penghasilan kena pajak Rp80 juta setahun. Berapa PPh-nya?", opts: ["Rp6 juta", "Rp12 juta", "Rp4 juta"], why: "5% x 60 juta = Rp3 juta, ditambah 15% x 20 juta = Rp3 juta. Totalnya Rp6 juta." },
        { t: "tf", q: "Naik gaji sampai masuk lapisan 15 persen membuat seluruh gajimu kena tarif 15 persen.", a: false, why: "Hanya bagian di atas Rp60 juta yang kena 15 persen. Karena itu naik gaji tidak pernah membuat penghasilan bersihmu turun." },
        { t: "card", title: "NPWP, SPT, Coretax", text: ["Sejak pertengahan 2024 NIK di KTP dipakai sebagai NPWP. Karyawan biasanya dipotong PPh 21 oleh kantor, tapi tetap wajib melaporkan SPT tahunan.", "Mulai 2025 pelaporan pindah ke sistem Coretax milik Direktorat Jenderal Pajak. Aturan dan angka bisa berubah, jadi selalu cek pajak.go.id."] },
        { t: "blank", q: "Bagian penghasilan yang tidak kena pajak disebut ___.", opts: ["PTKP", "PPN", "SPT"], why: "PTKP melindungi penghasilan dasar supaya orang berpenghasilan rendah tidak terbebani pajak penghasilan." }
      ] },
    { id: "u23l3", title: "PPN dan pajak investasi", icon: "percent",
      goal: "Mengenali PPN dan pajak final atas bunga, saham, dividen, dan SBN.",
      recap: ["PPN dibayar konsumen lewat harga barang; tarif 12 persen berlaku untuk barang mewah sejak 2025.", "Banyak penghasilan investasi kena pajak final: dipotong langsung dan selesai.", "Membandingkan investasi sebaiknya memakai hasil setelah pajak."],
      steps: [
        { t: "card", title: "PPN di setiap struk", text: ["PPN dipungut setiap kali barang atau jasa berpindah tangan dan nilainya bertambah, tapi bebannya akhirnya ditanggung pembeli terakhir.", "Mulai 1 Januari 2025 tarif 12 persen diterapkan untuk barang mewah, sementara barang lain secara efektif tetap setara 11 persen. Kebutuhan pokok seperti beras dibebaskan."], see: "PPN 12 persen untuk barang mewah" },
        { t: "card", title: "Pajak final investasi", text: ["Pajak final dipotong langsung saat penghasilan diterima dan dianggap selesai.", "Bunga deposito dan tabungan di atas batas tertentu: 20 persen. Penjualan saham di bursa: 0,1 persen dari nilai jual. Kupon SBN: 10 persen. Dividen: 10 persen, atau dibebaskan kalau diinvestasikan kembali di Indonesia sesuai syarat."] },
        { t: "match", q: "Pasangkan penghasilan dengan pajak finalnya", pairs: [["Bunga deposito", "20 persen"], ["Kupon SBN ritel", "10 persen"], ["Menjual saham di bursa", "0,1 persen dari nilai jual"]] },
        { t: "pick", q: "Deposito berbunga 5 persen per tahun. Kira-kira berapa hasil bersihnya setelah pajak final 20 persen?", opts: ["4 persen", "5 persen", "1 persen"], why: "20 persen dari bunga 5 persen adalah 1 persen, jadi yang kamu terima sekitar 4 persen." },
        { t: "tf", q: "Membandingkan deposito dan SBN sebaiknya memakai hasil setelah pajak.", a: true, why: "Pajak deposito 20 persen, sedangkan kupon SBN 10 persen. Bunga yang terlihat sama bisa menghasilkan uang bersih yang berbeda." },
        { t: "card", title: "Kenapa ada kasus pajak", text: ["Perusahaan besar kadang memindahkan laba ke negara berpajak rendah atau memanipulasi harga transaksi antar-anak usaha.", "Di Indonesia, kasus Asian Agri berakhir dengan Mahkamah Agung menghukum perusahaan membayar pajak terutang dan denda sekitar Rp2,5 triliun."], see: "Kasus pajak Asian Agri" }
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
        { t: "card", title: "Bank sentral pertama", text: ["Riksbank Swedia yang berdiri tahun 1668 sering disebut bank sentral tertua. Tahun 1694 Bank of England didirikan untuk meminjamkan uang kepada raja yang sedang berperang.", "Lama-lama bank-bank ini mendapat hak tunggal mencetak uang kertas dan menjadi bank bagi bank-bank lain."], see: "Bank of England didirikan" },
        { t: "card", title: "Penolong terakhir", text: ["Saat orang panik dan menarik uang dari bank, bank yang sehat pun bisa kolaps karena uangnya sedang dipinjamkan. Bank sentral bisa meminjamkan uang darurat agar kepanikan berhenti.", "Peran ini disebut lender of last resort. Kepanikan bank 1907 di Amerika mendorong lahirnya The Fed tahun 1913."], see: "Bank sentral Amerika (The Fed) dibentuk" },
        { t: "match", q: "Pasangkan tugas bank sentral dengan contohnya", pairs: [["Menjaga nilai uang", "Mengendalikan inflasi lewat suku bunga"], ["Sistem pembayaran", "Mengatur QRIS dan transfer antarbank"], ["Lender of last resort", "Pinjaman darurat saat bank kekurangan uang"]] },
        { t: "card", title: "Bank Indonesia", text: ["Tahun 1953 De Javasche Bank, bank sirkulasi zaman Belanda, dinasionalisasi menjadi Bank Indonesia.", "Tugas BI kini dirumuskan dalam undang-undang: menjaga stabilitas nilai rupiah, termasuk inflasi dan kurs, menjaga sistem pembayaran, dan ikut menjaga stabilitas sistem keuangan."], see: "Bank Indonesia berdiri" },
        { t: "tf", q: "Bank sentral juga melayani tabungan masyarakat seperti bank biasa.", a: false, why: "Nasabah bank sentral adalah pemerintah dan bank-bank, bukan perorangan." },
        { t: "order", q: "Urutkan dari yang paling lama", items: ["Bank of England didirikan", "Bank sentral Amerika (The Fed) dibentuk", "Bank Indonesia berdiri", "Bank Indonesia menjadi independen"] }
      ] },
    { id: "u22l2", title: "BI rate dan alat-alatnya", icon: "gauge",
      goal: "Menjelaskan bagaimana suku bunga acuan menjalar ke ekonomi.",
      recap: ["Suku bunga acuan menjalar ke bunga deposito, kredit, dan kurs.", "Bunga naik mendinginkan inflasi; bunga turun mendorong kredit dan pertumbuhan.", "Efeknya butuh waktu berbulan-bulan, jadi bank sentral harus melihat ke depan."],
      steps: [
        { t: "card", title: "Satu angka, banyak efek", text: ["BI menetapkan suku bunga acuan, BI-Rate. Angka ini menjalar ke bunga antarbank, lalu ke bunga deposito dan bunga kredit di bank-bank.", "Kalau bunga kredit naik, orang dan perusahaan menunda berutang dan belanja. Permintaan turun, dan inflasi mendingin."] },
        { t: "pick", q: "Inflasi sedang tinggi. Apa yang biasanya dilakukan bank sentral?", opts: ["Menaikkan suku bunga acuan", "Menurunkan suku bunga acuan", "Membagikan uang tunai"], why: "Bunga tinggi membuat kredit mahal dan menabung lebih menarik, sehingga belanja melambat." },
        { t: "card", title: "Obat yang pahit", text: ["Akhir 1970-an inflasi Amerika mencapai dua digit. Paul Volcker menaikkan suku bunga sampai sekitar 20 persen. Inflasi jinak, tapi Amerika sempat resesi dan pengangguran melonjak.", "Tahun 2022 The Fed menaikkan bunga paling cepat dalam 40 tahun untuk melawan inflasi pascapandemi."], see: "Volcker menaikkan suku bunga" },
        { t: "card", title: "Kurs juga ikut", text: ["Bunga di Amerika yang naik menarik uang investor keluar dari negara berkembang, termasuk Indonesia. Rupiah pun melemah.", "Karena itu BI sering ikut menaikkan bunga saat The Fed naik, untuk menjaga rupiah, walaupun ekonomi dalam negeri sebenarnya butuh bunga rendah."], see: "The Fed menaikkan bunga tercepat dalam 40 tahun" },
        { t: "tf", q: "Begitu suku bunga dinaikkan, inflasi langsung turun keesokan harinya.", a: false, why: "Efek bunga butuh berbulan-bulan sampai lebih dari setahun. Bank sentral harus memutuskan berdasarkan perkiraan ke depan." },
        { t: "match", q: "Pasangkan keputusan dengan efek yang diharapkan", pairs: [["Bunga naik", "Inflasi mendingin, rupiah lebih kuat"], ["Bunga turun", "Kredit dan belanja terdorong"], ["Menjual valas cadangan", "Menahan rupiah yang melemah"]] }
      ] },
    { id: "u22l3", title: "QE dan independensi", icon: "printer",
      goal: "Menjelaskan quantitative easing dan kenapa bank sentral harus independen.",
      recap: ["QE: bank sentral membeli obligasi dalam jumlah besar untuk menurunkan bunga jangka panjang.", "Bank sentral yang dipaksa membiayai pemerintah cenderung memicu inflasi tinggi.", "Independensi BI diatur undang-undang sejak 1999, setelah pelajaran pahit BLBI."],
      steps: [
        { t: "card", title: "Saat bunga sudah nol", text: ["Setelah Lehman bangkrut, The Fed memangkas bunga hampir ke nol, tapi ekonomi tetap lesu. Akhir 2008 The Fed mulai membeli obligasi dan surat berharga perumahan dalam jumlah raksasa.", "Ini disebut quantitative easing atau QE: bank sentral menciptakan uang baru untuk membeli aset, menurunkan bunga jangka panjang, dan mendorong kredit."], see: "The Fed memulai quantitative easing" },
        { t: "pick", q: "Dalam QE, bank sentral membeli...", opts: ["Obligasi dan surat berharga dalam jumlah besar", "Saham semua perusahaan", "Emas dari masyarakat"], why: "Pembelian obligasi menaikkan harganya dan menurunkan imbal hasilnya, sehingga bunga jangka panjang turun." },
        { t: "card", title: "Kenapa harus independen", text: ["Politisi suka uang murah menjelang pemilu. Kalau bank sentral bisa disuruh mencetak uang untuk menutup defisit, inflasi hampir pasti meledak, seperti Indonesia tahun 1960-an atau Zimbabwe tahun 2000-an.", "Karena itu banyak negara memberi bank sentral independensi: pemerintah tidak boleh memerintahkan kebijakannya."] },
        { t: "card", title: "Pelajaran BLBI", text: ["Saat krisis 1997-1998, BI mengucurkan bantuan likuiditas ratusan triliun rupiah ke bank-bank, banyak yang tidak pernah kembali. Kasusnya masih ditagih negara sampai puluhan tahun kemudian.", "Tahun 1999 undang-undang baru menjadikan BI independen dan melarangnya membiayai defisit pemerintah secara langsung, dengan pengecualian darurat."], see: "Bank Indonesia mengucurkan BLBI" },
        { t: "tf", q: "Bank sentral yang mudah disuruh mencetak uang untuk pemerintah cenderung memicu inflasi tinggi.", a: true, why: "Uang yang terus bertambah tanpa tambahan barang membuat harga naik, dan kepercayaan pada uang runtuh." },
        { t: "order", q: "Urutkan dari yang paling lama", items: ["Volcker menaikkan suku bunga", "Bank Indonesia mengucurkan BLBI", "Bank Indonesia menjadi independen", "The Fed memulai quantitative easing"] }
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
        { t: "card", title: "Eksternalitas", text: ["Pabrik membuang limbah ke sungai. Biaya pembersihan dan penyakit warga tidak masuk ke harga barang pabrik itu, melainkan ditanggung orang lain.", "Ekonom menyebutnya eksternalitas negatif. Karena biayanya tidak tercatat, barang yang mencemari terlihat lebih murah dari biaya sebenarnya, dan diproduksi terlalu banyak."] },
        { t: "pick", q: "Mana contoh eksternalitas negatif?", opts: ["Asap pabrik membuat warga sekitar sakit", "Kamu membeli kopi seharga Rp20 ribu", "Perusahaan membayar gaji karyawan"], why: "Warga menanggung biaya yang tidak pernah mereka setujui dan tidak dibayar oleh pabrik." },
        { t: "card", title: "Pencemar membayar", text: ["Tahun 1920 ekonom Arthur Pigou mengusulkan pajak setara kerusakan yang ditimbulkan, supaya biaya itu masuk ke harga. Pajak seperti ini disebut pajak Pigou.", "Gas rumah kaca adalah eksternalitas terbesar: emisi di satu negara menghangatkan seluruh bumi."] },
        { t: "tf", q: "Kalau biaya polusi tidak masuk ke harga, barang yang mencemari cenderung diproduksi terlalu banyak.", a: true, why: "Harga yang terlalu murah membuat permintaan lebih tinggi daripada kalau biaya sebenarnya dihitung." },
        { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Eksternalitas negatif", "Biaya yang ditanggung pihak lain"], ["Pajak Pigou", "Pajak setara kerusakan"], ["Eksternalitas positif", "Manfaat bagi pihak lain, seperti vaksin"]] },
        { t: "blank", q: "Biaya yang ditanggung orang lain, bukan pembuatnya, disebut ___.", opts: ["eksternalitas", "dividen", "inflasi"], why: "Disebut eksternal karena berada di luar transaksi antara penjual dan pembeli." }
      ] },
    { id: "u24l2", title: "Harga untuk karbon", icon: "thermometer",
      goal: "Membandingkan pajak karbon dan perdagangan karbon, serta tantangan transisi energi Indonesia.",
      recap: ["Perjanjian Paris 2015: hampir semua negara berjanji menahan pemanasan global.", "Pajak karbon menetapkan harga; perdagangan karbon menetapkan batas emisi lalu membiarkan izinnya diperjualbelikan.", "Indonesia masih sangat bergantung pada batu bara, sehingga transisinya mahal dan pelan."],
      steps: [
        { t: "card", title: "Paris 2015", text: ["Di Paris, hampir semua negara di dunia sepakat menahan kenaikan suhu bumi jauh di bawah 2 derajat Celsius dibanding masa pra-industri.", "Tiap negara menyusun target pengurangan emisinya sendiri. Indonesia ikut meratifikasinya."], see: "Perjanjian Paris disepakati" },
        { t: "card", title: "Pajak atau perdagangan", text: ["Ada dua cara memberi harga pada karbon. Pajak karbon: setiap ton emisi dikenai tarif tetap. Perdagangan karbon atau cap and trade: pemerintah membatasi total emisi, lalu izin emisinya boleh diperjualbelikan.", "Perusahaan yang bisa memangkas emisi dengan murah menjual izinnya ke yang kesulitan. Indonesia sudah membuka bursa karbon."] },
        { t: "pick", q: "Dalam sistem cap and trade, apa yang dibatasi pemerintah?", opts: ["Total emisi yang boleh dikeluarkan", "Harga listrik", "Jumlah pabrik"], why: "Batasnya pada total emisi. Harga izin emisi ditentukan pasar." },
        { t: "card", title: "Dilema batu bara", text: ["Sebagian besar listrik Indonesia berasal dari PLTU batu bara, dan batu bara juga salah satu ekspor terbesar.", "Menutup PLTU berarti biaya besar dan risiko listrik mahal. Di sisi lain, Indonesia punya panas bumi, matahari, dan nikel untuk baterai. Program biodiesel B30 dan insentif mobil listrik adalah bagian dari transisi itu."], see: "Mandatori biodiesel B30" },
        { t: "tf", q: "Pajak karbon membuat barang yang emisinya tinggi jadi lebih mahal dibanding alternatif yang lebih bersih.", a: true, why: "Itulah tujuannya: mengubah harga relatif supaya pilihan bersih lebih menarik." },
        { t: "match", q: "Pasangkan kebijakan dengan caranya", pairs: [["Pajak karbon", "Tarif tetap per ton emisi"], ["Cap and trade", "Batas emisi dan izin yang bisa dijual"], ["Insentif mobil listrik", "Membuat pilihan bersih lebih murah"]] }
      ] },
    { id: "u24l3", title: "ESG dan greenwashing", icon: "leaf",
      goal: "Menjelaskan ESG dalam investasi dan cara mengenali greenwashing.",
      recap: ["ESG menilai perusahaan dari sisi lingkungan, sosial, dan tata kelola.", "Risiko iklim bisa menjadi risiko keuangan: aset terdampar, bencana, dan aturan baru.", "Greenwashing: mengaku hijau tanpa bukti yang terukur."],
      steps: [
        { t: "card", title: "E, S, G", text: ["ESG adalah singkatan Environmental, Social, Governance. Investor ESG tidak hanya melihat laba, tapi juga emisi dan limbah (E), perlakuan pada pekerja dan masyarakat (S), serta kejujuran dan pengawasan manajemen (G).", "Di bursa Indonesia ada indeks khusus untuk perusahaan dengan skor ESG yang lebih baik."] },
        { t: "match", q: "Pasangkan masalah dengan huruf ESG-nya", pairs: [["Limbah tambang mencemari sungai", "E (lingkungan)"], ["Pekerja anak di pemasok", "S (sosial)"], ["Direksi memanipulasi laporan keuangan", "G (tata kelola)"]] },
        { t: "card", title: "Risiko iklim adalah risiko uang", text: ["Tambang batu bara yang hari ini menguntungkan bisa menjadi stranded asset atau aset terdampar kalau dunia beralih dari batu bara.", "Banjir, kekeringan, dan aturan emisi baru juga bisa menggerus laba. Karena itu investor besar mulai menghitung risiko iklim."] },
        { t: "pick", q: "Apa yang dimaksud stranded asset?", opts: ["Aset yang nilainya anjlok karena perubahan aturan atau teknologi", "Aset yang disimpan di luar negeri", "Aset yang dijamin pemerintah"], why: "Contohnya cadangan batu bara yang tidak bisa lagi ditambang atau dijual karena dunia berpindah ke energi bersih." },
        { t: "card", title: "Greenwashing", text: ["Greenwashing adalah klaim ramah lingkungan yang tidak didukung bukti: logo daun di kemasan, kata 'hijau' di nama produk, tanpa data emisi atau target yang terukur.", "Pertanyaan pengujinya sederhana: berapa angkanya, siapa yang mengaudit, dan kapan targetnya?"] },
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
        { t: "card", title: "Uang orang lain", text: ["Kartu kredit massal pertama lahir tahun 1958 ketika Bank of America mengirim 65.000 kartu ke warga Fresno, California, tanpa diminta. Banyak yang menunggak.", "Kartu kredit dan paylater pada dasarnya sama: bank atau aplikasi membayari belanjamu, lalu kamu membayar kembali, dengan bunga kalau tidak lunas tepat waktu."], see: "BankAmericard, kartu kredit massal pertama" },
        { t: "card", title: "Jebakan bayar minimum", text: ["Tagihan kartu kredit menawarkan pembayaran minimum, biasanya sebagian kecil dari total tagihan. Sisanya dikenai bunga, dan bunga itu ikut dibungakan bulan berikutnya.", "Kalau hanya membayar minimum, utang kecil bisa butuh bertahun-tahun untuk lunas, dan total yang dibayar jauh di atas harga barangnya."] },
        { t: "pick", q: "Cara paling aman memakai kartu kredit adalah...", opts: ["Melunasi seluruh tagihan setiap bulan", "Membayar minimum setiap bulan", "Memakai limit sampai habis"], why: "Kalau tagihan dilunasi penuh sebelum jatuh tempo, umumnya tidak ada bunga belanja." },
        { t: "card", title: "Paylater: kecil tapi banyak", text: ["Paylater terasa ringan karena cicilannya kecil dan prosesnya satu klik. Bahayanya: mudah menumpuk di banyak aplikasi, dan denda keterlambatannya bisa besar.", "Riwayat tunggakan paylater tercatat di SLIK OJK dan bisa membuat pengajuan KPR atau kredit lain ditolak bertahun-tahun kemudian."] },
        { t: "tf", q: "Tunggakan paylater bisa memengaruhi pengajuan KPR di masa depan.", a: true, why: "Penyedia paylater yang diawasi OJK melaporkan riwayat pembayaran ke SLIK, yang diperiksa bank saat menilai kredit." },
        { t: "blank", q: "Bunga yang dihitung dari utang plus bunga sebelumnya disebut bunga ___.", opts: ["majemuk", "tetap", "nol"], why: "Bunga majemuk bekerja untukmu saat menabung, dan melawanmu saat berutang." }
      ] },
    { id: "u25l2", title: "Pinjol dan bunga flat", icon: "smartphone",
      goal: "Membandingkan bunga flat dan efektif serta mengenali pinjol ilegal.",
      recap: ["Bunga flat dihitung dari pokok awal, sehingga bunga efektifnya hampir dua kali lipat.", "Pinjaman daring legal terdaftar dan diawasi OJK; yang ilegal sering memakai teror dan data kontak.", "Bandingkan pinjaman dari total biaya, bukan hanya besar cicilan."],
      steps: [
        { t: "card", title: "Flat dan efektif", text: ["Bunga flat dihitung dari pokok awal sepanjang masa pinjaman, walaupun pokoknya sudah kamu cicil. Bunga efektif dihitung dari sisa pokok, jadi makin lama makin kecil.", "Karena itu bunga flat 1 persen sebulan sebenarnya setara bunga efektif hampir 2 persen sebulan untuk tenor setahun. Kalkulator di bagian Loans menunjukkan selisihnya."], ex: "Pinjam Rp12 juta selama 12 bulan dengan bunga flat 1% per bulan: bunganya Rp120 ribu setiap bulan, walaupun di bulan terakhir sisa utangmu tinggal Rp1 juta." },
        { t: "pick", q: "Bunga flat 1 persen sebulan dan bunga efektif 1 persen sebulan. Mana yang lebih mahal?", opts: ["Bunga flat", "Bunga efektif", "Sama saja"], why: "Bunga flat tetap dihitung dari pokok awal, padahal utangmu terus berkurang." },
        { t: "card", title: "Legal dan ilegal", text: ["Pinjaman daring atau fintech lending yang legal terdaftar dan diawasi OJK, dengan batas bunga dan aturan penagihan.", "Pinjol ilegal tidak terdaftar, meminta akses ke seluruh kontak dan galeri, mengenakan bunga dan denda berlipat, lalu meneror keluarga dan teman. Cek status penyedia di situs OJK atau kontak OJK 157 sebelum meminjam."], see: "OJK mulai mengatur pinjaman P2P" },
        { t: "match", q: "Pasangkan ciri dengan kemungkinannya", pairs: [["Terdaftar di daftar OJK", "Pinjaman daring legal"], ["Minta akses semua kontak di ponsel", "Tanda bahaya pinjol ilegal"], ["Menawarkan pinjaman lewat SMS tanpa diminta", "Tanda bahaya pinjol ilegal"]] },
        { t: "tf", q: "Cicilan yang kecil sudah cukup untuk menilai sebuah pinjaman murah.", a: false, why: "Cicilan kecil bisa berarti tenor panjang dan total bunga besar. Bandingkan total yang harus dibayar." },
        { t: "card", title: "Gali lubang tutup lubang", text: ["Jebakan paling berbahaya adalah meminjam dari satu aplikasi untuk membayar aplikasi lain. Utangnya tidak berkurang, hanya bunganya yang bertambah.", "Kalau sudah terjebak, berhenti meminjam baru, susun daftar semua utang, lalu hubungi pemberi pinjaman untuk restrukturisasi."] }
      ] },
    { id: "u25l3", title: "Keluar dari jerat utang", icon: "life-buoy",
      goal: "Menyusun strategi melunasi utang: avalanche, snowball, dan rasio cicilan sehat.",
      recap: ["Total cicilan sebaiknya tidak lebih dari sekitar sepertiga penghasilan.", "Avalanche: lunasi bunga tertinggi dulu. Snowball: lunasi saldo terkecil dulu.", "Dana darurat mencegah utang baru saat ada kejadian tak terduga."],
      steps: [
        { t: "card", title: "Berapa yang sehat", text: ["Patokan umum di perbankan: total cicilan semua utang sebaiknya tidak lebih dari sekitar 30 sampai 35 persen penghasilan bulanan.", "Utang untuk aset yang bernilai, seperti rumah atau pendidikan, berbeda dengan utang konsumtif untuk gaya hidup yang nilainya langsung hilang."] },
        { t: "pick", q: "Gaji Rp10 juta sebulan. Berapa kira-kira batas total cicilan yang masih sehat?", opts: ["Sekitar Rp3 juta", "Sekitar Rp7 juta", "Rp10 juta"], why: "Sekitar 30 persen dari Rp10 juta adalah Rp3 juta. Sisanya untuk kebutuhan, tabungan, dan kejadian tak terduga." },
        { t: "card", title: "Avalanche dan snowball", text: ["Metode avalanche: bayar minimum semua utang, lalu semua uang lebih dipakai melunasi utang berbunga paling tinggi. Secara matematika paling hemat.", "Metode snowball: lunasi dulu utang dengan saldo terkecil. Lebih mahal sedikit, tapi kemenangan cepat membantu orang tetap semangat."] },
        { t: "match", q: "Pasangkan metode dengan urutannya", pairs: [["Avalanche", "Bunga tertinggi dulu"], ["Snowball", "Saldo terkecil dulu"], ["Gali lubang tutup lubang", "Utang baru untuk bayar utang lama"]] },
        { t: "card", title: "Krisis yang dimulai dari utang", text: ["Krisis 2008 berawal dari jutaan kredit rumah yang diberikan pada orang yang tidak sanggup membayar, lalu dibungkus menjadi surat berharga.", "Utang yang terlalu besar berbahaya bagi siapa pun: keluarga, perusahaan, sampai negara."], see: "Lehman Brothers bangkrut" },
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
        { t: "card", title: "Satu kode untuk semua", text: ["Dulu tiap dompet digital punya kode QR sendiri, sehingga warung harus memajang banyak kode. Tahun 2019 BI meluncurkan QRIS: satu standar kode QR untuk semua aplikasi.", "QRIS wajib dipakai sejak 1 Januari 2020, dan kini juga bisa dipakai di beberapa negara tetangga."], see: "QRIS diluncurkan" },
        { t: "card", title: "Dompet digital dan bank digital", text: ["Dompet digital seperti GoPay, OVO, DANA, dan ShopeePay menyimpan uang elektronik yang diatur BI. Ada batas saldonya, dan saldonya bukan simpanan bank.", "Bank digital adalah bank sungguhan berizin OJK yang beroperasi lewat aplikasi. Simpanannya bisa dijamin LPS selama memenuhi syarat."], see: "Gojek didirikan" },
        { t: "match", q: "Pasangkan produk dengan pengawasnya", pairs: [["Saldo dompet digital", "Uang elektronik, diatur BI"], ["Tabungan di bank digital", "Simpanan bank, diawasi OJK dan dijamin LPS"], ["Standar kode QR pembayaran", "QRIS dari BI"]] },
        { t: "pick", q: "Apa manfaat utama QRIS bagi pedagang kecil?", opts: ["Satu kode QR bisa menerima pembayaran dari banyak aplikasi", "Pedagang tidak perlu membayar pajak", "Harga barang otomatis turun"], why: "Sebelum QRIS, pedagang harus mendaftar dan memajang kode dari banyak aplikasi berbeda." },
        { t: "tf", q: "Saldo dompet digital dijamin LPS seperti tabungan bank.", a: false, why: "LPS menjamin simpanan di bank. Dompet digital adalah uang elektronik dengan aturan perlindungan sendiri dari BI." },
        { t: "card", title: "Uang yang tidak terasa", text: ["Membayar dengan satu ketukan memang praktis, tapi penelitian menunjukkan orang cenderung belanja lebih banyak saat tidak memegang uang tunai.", "Cek riwayat transaksi dompet digitalmu tiap bulan seperti kamu memeriksa rekening bank."] }
      ] },
    { id: "u26l2", title: "Kripto: janji dan risiko", icon: "bitcoin",
      goal: "Menjelaskan blockchain, bitcoin, stablecoin, dan risikonya.",
      recap: ["Bitcoin lahir tahun 2009 sebagai uang digital tanpa bank sentral.", "Harga kripto sangat bergejolak; stablecoin pun bisa runtuh.", "Di Indonesia kripto boleh diperdagangkan sebagai aset, tapi bukan alat pembayaran."],
      steps: [
        { t: "card", title: "Buku besar bersama", text: ["Tahun 2009 seseorang bernama samaran Satoshi Nakamoto meluncurkan bitcoin: uang digital tanpa bank sentral. Semua transaksi dicatat di blockchain, buku besar yang disalin ribuan komputer di seluruh dunia.", "Jumlah bitcoin dibatasi 21 juta, sehingga penggemarnya menyebutnya emas digital."], see: "Bitcoin lahir" },
        { t: "card", title: "Naik-turun yang ekstrem", text: ["Harga bitcoin pernah naik puluhan ribu persen, tapi juga beberapa kali jatuh lebih dari 70 persen.", "Tahun 2022 stablecoin TerraUSD, yang dijanjikan selalu bernilai 1 dolar, runtuh dalam beberapa hari. Bursa kripto FTX bangkrut setelah ketahuan memakai dana nasabah."], see: "Terra-LUNA runtuh" },
        { t: "pick", q: "Apa pelajaran dari runtuhnya FTX?", opts: ["Aset di bursa kripto bisa hilang kalau bursanya bangkrut atau curang", "Kripto dijamin pemerintah", "Stablecoin tidak pernah turun"], why: "Selama aset dititipkan ke bursa, kamu bergantung pada kejujuran dan kesehatan bursa itu." },
        { t: "card", title: "Aturan di Indonesia", text: ["Di Indonesia, kripto tidak boleh dipakai sebagai alat pembayaran; alat pembayaran yang sah hanya rupiah.", "Kripto boleh diperdagangkan sebagai aset di pedagang yang berizin. Sejak 2025 pengawasannya pindah dari Bappebti ke OJK."] },
        { t: "tf", q: "Di Indonesia, bitcoin sah dipakai untuk membayar belanja di toko.", a: false, why: "Undang-undang menetapkan rupiah sebagai satu-satunya alat pembayaran yang sah di Indonesia. El Salvador sempat menjadikan bitcoin alat bayar sah, tapi Indonesia tidak." },
        { t: "order", q: "Urutkan dari yang paling lama", items: ["Bitcoin lahir", "Bitcoin dipakai membeli pizza", "El Salvador menjadikan bitcoin alat bayar sah", "FTX bangkrut"] }
      ] },
    { id: "u26l3", title: "Uang digital bank sentral", icon: "landmark",
      goal: "Membedakan CBDC dari kripto dan uang elektronik swasta.",
      recap: ["CBDC adalah uang digital yang diterbitkan bank sentral sendiri.", "Tiongkok sudah menguji yuan digital; BI menyiapkan rupiah digital lewat Proyek Garuda.", "Bedanya dengan kripto: CBDC adalah kewajiban bank sentral dan nilainya sama dengan uang tunai."],
      steps: [
        { t: "card", title: "CBDC", text: ["CBDC (central bank digital currency) adalah uang digital yang diterbitkan langsung oleh bank sentral, setara dengan uang kertas tapi berbentuk digital.", "Berbeda dengan saldo dompet digital, yang merupakan janji perusahaan swasta, CBDC adalah kewajiban bank sentral sendiri."] },
        { t: "card", title: "Yuan digital dan rupiah digital", text: ["Tiongkok termasuk yang paling cepat menguji yuan digital dalam skala besar.", "BI menyiapkan rupiah digital lewat Proyek Garuda, dimulai dari penggunaan antarbank sebelum kemungkinan dipakai masyarakat."], see: "Proyek Garuda: rupiah digital" },
        { t: "match", q: "Pasangkan uang dengan penerbitnya", pairs: [["Rupiah digital", "Bank Indonesia"], ["Saldo dompet digital", "Perusahaan uang elektronik"], ["Bitcoin", "Tidak ada penerbit pusat"]] },
        { t: "pick", q: "Apa beda utama rupiah digital dengan bitcoin?", opts: ["Rupiah digital diterbitkan BI dan nilainya sama dengan rupiah tunai", "Rupiah digital jumlahnya dibatasi 21 juta", "Bitcoin dijamin BI"], why: "Rupiah digital tetaplah rupiah; hanya bentuknya yang digital." },
        { t: "tf", q: "CBDC memunculkan kekhawatiran soal privasi, karena bank sentral bisa melihat transaksi.", a: true, why: "Karena itu desain CBDC banyak diperdebatkan: berapa banyak data transaksi yang boleh dilihat negara." },
        { t: "order", q: "Urutkan dari yang paling lama", items: ["Kubilai Khan menerbitkan uang kertas chao", "Stockholms Banco menerbitkan uang kertas pertama Eropa", "Bitcoin lahir", "QRIS diluncurkan"] }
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
        { t: "card", title: "Rasio Gini", text: ["Rasio Gini mengukur seberapa timpang pembagian pendapatan atau pengeluaran. Angka 0 berarti semua orang sama persis; angka 1 berarti satu orang memiliki semuanya.", "Gini Indonesia sekitar 0,38 menurut BPS. Negara Nordik sekitar 0,25 sampai 0,28; Afrika Selatan di atas 0,6."] },
        { t: "pick", q: "Negara dengan rasio Gini 0,6 dibanding negara dengan 0,3...", opts: ["Lebih timpang", "Lebih merata", "Lebih kaya"], why: "Makin mendekati 1, makin timpang. Gini tidak mengukur seberapa kaya sebuah negara, hanya seberapa rata." },
        { t: "card", title: "Garis kemiskinan", text: ["BPS menghitung garis kemiskinan dari pengeluaran minimum untuk makanan dan kebutuhan dasar. Orang yang pengeluarannya di bawah garis itu dihitung miskin.", "Bank Dunia juga memakai garis kemiskinan internasional dalam dolar. Karena garisnya berbeda, angka kemiskinan Indonesia versi BPS dan Bank Dunia bisa sangat berbeda."] },
        { t: "card", title: "Kurva Kuznets", text: ["Simon Kuznets menduga ketimpangan naik saat negara mulai industrialisasi, lalu turun saat negara makin kaya.", "Sejak 1980-an ketimpangan di banyak negara kaya justru naik lagi, sehingga dugaan itu ternyata tidak otomatis berlaku."], see: "Kuznets menghitung pendapatan nasional Amerika" },
        { t: "tf", q: "Negara dengan PDB per kapita tinggi pasti punya rasio Gini rendah.", a: false, why: "Amerika kaya tapi cukup timpang. Kemakmuran rata-rata dan pemerataan adalah dua hal berbeda." },
        { t: "blank", q: "Ukuran ketimpangan dari 0 sampai 1 disebut rasio ___.", opts: ["Gini", "P/E", "utang"], why: "Dinamai dari ahli statistik Italia, Corrado Gini." }
      ] },
    { id: "u27l2", title: "Kenapa ada negara kaya", icon: "earth",
      goal: "Menjelaskan faktor yang membuat negara tumbuh kaya.",
      recap: ["Institusi yang menjamin hak milik dan hukum yang adil mendorong orang berinvestasi.", "Pendidikan, kesehatan, dan infrastruktur menaikkan produktivitas.", "Korea Selatan dan Singapura melompat dalam satu generasi lewat ekspor, industri, dan pendidikan."],
      steps: [
        { t: "card", title: "Kaya dalam satu generasi", text: ["Tahun 1960 Korea Selatan lebih miskin dari banyak negara Afrika. Dalam satu generasi ia menjadi negara maju lewat industri ekspor, pendidikan massal, dan investasi besar.", "Singapura melakukan hal serupa: menarik pabrik asing, membangun pelabuhan, dan menjaga pemerintahan yang bersih."], see: "Economic Development Board Singapura dibentuk" },
        { t: "card", title: "Institusi", text: ["Banyak ekonom percaya kunci jangka panjangnya adalah institusi: hukum yang adil, hak milik yang aman, dan pemerintahan yang tidak korup.", "Kalau usaha bisa dirampas penguasa kapan saja, orang enggan menabung, berinvestasi, dan berinovasi."] },
        { t: "match", q: "Pasangkan faktor dengan contohnya", pairs: [["Institusi", "Pengadilan yang adil dan hak milik aman"], ["Sumber daya manusia", "Pendidikan dan kesehatan yang baik"], ["Infrastruktur", "Pelabuhan, jalan, dan listrik"], ["Industri ekspor", "Pabrik yang menjual ke pasar dunia"]] },
        { t: "card", title: "Kutukan sumber daya", text: ["Kekayaan alam tidak otomatis membuat negara kaya. Negara yang terlalu bergantung pada minyak atau tambang sering lengah membangun industri lain, dan rawan korupsi.", "Ekonom menyebutnya resource curse. Norwegia menghindarinya dengan menyimpan hasil minyak di dana abadi untuk generasi berikutnya."] },
        { t: "pick", q: "Apa yang dimaksud kutukan sumber daya?", opts: ["Negara kaya tambang justru tumbuh lambat atau rawan korupsi", "Tambang selalu habis dalam sepuluh tahun", "Negara tanpa tambang pasti miskin"], why: "Uang mudah dari tambang bisa melemahkan dorongan membangun industri dan institusi yang baik." },
        { t: "tf", q: "Korea Selatan pernah lebih miskin dari banyak negara berkembang lain sebelum menjadi negara maju.", a: true, why: "Setelah Perang Korea, Korea Selatan termasuk negara termiskin di Asia." }
      ] },
    { id: "u27l3", title: "Indonesia Emas 2045?", icon: "flag",
      goal: "Menjelaskan bonus demografi dan middle-income trap bagi Indonesia.",
      recap: ["Bonus demografi: porsi penduduk usia kerja sedang besar, jendela yang tidak terbuka selamanya.", "Middle-income trap: negara tertahan di pendapatan menengah karena gagal naik ke industri bernilai tinggi.", "Kuncinya produktivitas: pendidikan, industri, dan institusi."],
      steps: [
        { t: "card", title: "Bonus demografi", text: ["Saat ini sebagian besar penduduk Indonesia ada di usia kerja, sementara jumlah anak dan lansia relatif sedikit. Ini disebut bonus demografi.", "Bonus ini hanya terjadi sekali. Kalau usia kerja itu produktif, ekonomi melesat. Kalau banyak yang menganggur atau bekerja dengan produktivitas rendah, kesempatannya lewat."] },
        { t: "card", title: "Jebakan pendapatan menengah", text: ["Banyak negara tumbuh cepat dari miskin ke menengah dengan upah murah, lalu tertahan karena upah naik tapi produktivitas tidak.", "Ini disebut middle-income trap. Brasil dan Argentina sering jadi contoh. Korea Selatan dan Taiwan berhasil lolos lewat teknologi dan pendidikan."] },
        { t: "pick", q: "Apa yang paling dibutuhkan untuk lolos dari middle-income trap?", opts: ["Produktivitas tinggi lewat pendidikan, teknologi, dan industri bernilai tinggi", "Upah yang terus ditekan murah", "Mengekspor bahan mentah lebih banyak"], why: "Upah murah hanya membawa negara sampai level menengah. Untuk naik lagi, pekerja harus menghasilkan nilai lebih tinggi per jam." },
        { t: "card", title: "Target 2045", text: ["Pemerintah menargetkan Indonesia menjadi negara maju pada 2045, seratus tahun kemerdekaan. Hilirisasi nikel, pembangunan infrastruktur, dan peningkatan sekolah adalah bagian dari strateginya.", "Untuk mencapainya, ekonomi perlu tumbuh jauh lebih cepat dari sekitar 5 persen per tahun selama dua dekade."], see: "Smelter nikel Morowali diresmikan" },
        { t: "tf", q: "Bonus demografi otomatis membuat negara kaya tanpa perlu kebijakan apa pun.", a: false, why: "Bonus demografi adalah peluang, bukan jaminan. Tanpa lapangan kerja dan pendidikan yang baik, peluang itu terbuang." },
        { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Bonus demografi", "Porsi usia kerja sedang besar"], ["Middle-income trap", "Tertahan di pendapatan menengah"], ["Hilirisasi", "Mengolah bahan mentah di dalam negeri"]] }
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
        { t: "card", title: "Takut pada mesin", text: ["Awal abad ke-19 para penenun di Inggris, dikenal sebagai Luddite, menghancurkan mesin tenun karena takut kehilangan pekerjaan.", "Dalam jangka pendek ketakutan mereka beralasan: banyak penenun memang jatuh miskin. Dalam jangka panjang, kain jadi jauh lebih murah dan pekerjaan baru muncul di pabrik, transportasi, dan perdagangan."] },
        { t: "card", title: "Hilang dan lahir", text: ["Tahun 1900 sebagian besar orang Amerika bekerja di pertanian. Kini hanya sekitar satu persen, tapi tidak berarti sisanya menganggur.", "Pekerjaan seperti pengembang aplikasi, pengemudi ojek daring, dan pembuat konten belum ada 30 tahun lalu."], see: "Gojek didirikan" },
        { t: "pick", q: "Apa pola umum dari revolusi teknologi sebelumnya?", opts: ["Sebagian pekerjaan hilang, pekerjaan baru muncul, tapi transisinya berat bagi yang tergantikan", "Semua pekerjaan langsung hilang selamanya", "Tidak ada pekerjaan yang berubah"], why: "Secara total ekonomi tumbuh, tapi pekerja yang tergantikan sering butuh bertahun-tahun untuk pulih." },
        { t: "card", title: "Produktivitas dan upah", text: ["Pekerja yang dibantu mesin bisa menghasilkan lebih banyak per jam. Dalam jangka panjang, produktivitas yang lebih tinggi adalah sumber utama kenaikan upah dan standar hidup.", "Pertanyaannya selalu sama: siapa yang menikmati hasil produktivitas itu, pekerja atau pemilik mesin?"] },
        { t: "tf", q: "Sejarah menunjukkan teknologi baru selalu membuat pengangguran naik permanen.", a: false, why: "Pengangguran naik di sektor tertentu, tapi dalam jangka panjang pekerjaan baru bermunculan. Yang permanen adalah perubahan jenis pekerjaannya." },
        { t: "blank", q: "Hasil kerja per jam per pekerja disebut ___.", opts: ["produktivitas", "inflasi", "likuiditas"], why: "Kenaikan produktivitas adalah sumber utama kenaikan standar hidup dalam jangka panjang." }
      ] },
    { id: "u28l2", title: "AI generatif", icon: "bot",
      goal: "Menjelaskan apa yang berbeda dari AI generatif dan pekerjaan mana yang terdampak.",
      recap: ["AI generatif bisa menulis, merangkum, menerjemahkan, dan membuat gambar.", "Berbeda dari otomasi sebelumnya, AI menyentuh pekerjaan kantor dan berpendidikan tinggi.", "Banyak pekerjaan tidak hilang seluruhnya, tapi sebagian tugasnya berubah."],
      steps: [
        { t: "card", title: "ChatGPT dan setelahnya", text: ["Akhir November 2022 ChatGPT dirilis dan dalam beberapa bulan dipakai ratusan juta orang. Untuk pertama kalinya, mesin bisa menulis esai, kode, dan email dengan bahasa yang lancar.", "Teknologi ini disebut AI generatif: model yang belajar dari teks dan gambar dalam jumlah raksasa lalu menghasilkan konten baru."], see: "ChatGPT dirilis" },
        { t: "card", title: "Giliran pekerjaan kantor", text: ["Robot pabrik menggantikan pekerjaan fisik yang berulang. AI generatif justru menyentuh pekerjaan kantor: menulis laporan, menerjemahkan, layanan pelanggan, menyusun kode, dan menganalisis dokumen.", "Banyak pekerjaan tidak hilang seluruhnya. Yang berubah adalah sebagian tugasnya, misalnya draf pertama dikerjakan AI lalu diperiksa manusia."] },
        { t: "pick", q: "Pekerjaan mana yang tugas-tugasnya paling banyak tersentuh AI generatif?", opts: ["Penerjemah dan penulis laporan", "Tukang ledeng", "Perawat yang merawat pasien langsung"], why: "Tugas yang berbasis teks di depan layar paling mudah dibantu AI. Pekerjaan fisik dan tatap muka lebih sulit diotomasi." },
        { t: "card", title: "Halusinasi", text: ["AI generatif bisa terdengar yakin padahal salah: mengarang sumber, angka, atau kutipan. Ini disebut halusinasi.", "Karena itu kemampuan memeriksa fakta dan menilai hasil AI justru makin penting."] },
        { t: "tf", q: "Jawaban AI generatif selalu benar karena dilatih dengan banyak data.", a: false, why: "AI bisa berhalusinasi. Selalu periksa angka, nama, dan sumber penting." },
        { t: "match", q: "Pasangkan teknologi dengan pekerjaan yang paling disentuhnya", pairs: [["Mesin tenun abad ke-19", "Penenun tangan"], ["Robot pabrik", "Pekerjaan perakitan berulang"], ["AI generatif", "Pekerjaan kantor berbasis teks"]] }
      ] },
    { id: "u28l3", title: "Bersiap untuk AI", icon: "rocket",
      goal: "Menyusun cara menyiapkan diri dan memahami dampak AI pada ekonomi.",
      recap: ["Gunakan AI sebagai alat, sambil menguasai keahlian yang sulit digantikan.", "Manfaat AI bisa terkonsentrasi pada pemilik teknologi; kebijakan menentukan pemerataannya.", "Belajar terus-menerus menjadi kebiasaan wajib."],
      steps: [
        { t: "card", title: "Alat, bukan lawan", text: ["Orang yang paling terancam bukan yang bersaing dengan AI, melainkan yang bersaing dengan orang lain yang memakai AI dengan baik.", "Keahlian yang sulit digantikan: menilai dan memeriksa, berkomunikasi dengan manusia, memahami konteks lokal, dan mengambil tanggung jawab atas keputusan."] },
        { t: "pick", q: "Keahlian mana yang paling tahan terhadap otomasi AI?", opts: ["Menilai hasil, memahami konteks, dan bertanggung jawab atas keputusan", "Mengetik ulang dokumen", "Menyalin data dari satu tabel ke tabel lain"], why: "Tugas rutin berbasis teks mudah dikerjakan AI. Penilaian dan tanggung jawab tetap butuh manusia." },
        { t: "card", title: "Siapa yang menikmati hasilnya", text: ["Membangun model AI butuh chip, pusat data, dan modal raksasa, sehingga hanya segelintir perusahaan yang mampu. Keuntungan awal AI pun terkonsentrasi di sana.", "Seperti revolusi industri, apakah manfaatnya menyebar luas sangat bergantung pada pendidikan, persaingan, dan kebijakan pajak."] },
        { t: "tf", q: "Kalau keuntungan AI hanya dinikmati segelintir perusahaan, ketimpangan bisa meningkat.", a: true, why: "Pemilik teknologi dan modal mendapat bagian besar, sementara pekerja yang tergantikan kehilangan penghasilan, kecuali ada kebijakan yang menyeimbangkan." },
        { t: "card", title: "Belajar seumur hidup", text: ["Dulu orang belajar sekali di sekolah lalu bekerja 40 tahun dengan keahlian yang sama. Kini keahlian bisa usang dalam beberapa tahun.", "Kebiasaan belajar terus, seperti yang sedang kamu lakukan sekarang, adalah investasi dengan bunga majemuk yang paling aman."] },
        { t: "order", q: "Urutkan dari yang paling lama", items: ["Adam Smith menerbitkan The Wealth of Nations", "Bitcoin lahir", "Gojek didirikan", "ChatGPT dirilis"] }
      ] }
  ]
});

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
  const ord = ["u0", "u15", "u16", "u1", "u2", "u3", "u17", "u4", "u18", "u5", "u19", "u13", "u20", "u21", "u6", "u23", "u7", "u8", "u22", "u9", "u24", "u10", "u25", "u26", "u14", "u12", "u11", "u27", "u28"];
  const by = Object.fromEntries(L.units.map(u => [u.id, u]));
  L.units = ord.filter(id => by[id]).map(id => by[id]).concat(L.units.filter(u => !ord.includes(u.id)));
})();
