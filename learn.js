// Materi "Belajar": unit dan pelajaran pendek ala aplikasi belajar bahasa.
// Jenis langkah:
//   card  : penjelasan (title, text[], ex = contoh, see = judul kejadian di linimasa)
//   pick  : pilihan ganda, jawaban benar SELALU ditulis pertama (urutan diacak saat tampil)
//   tf    : benar atau salah (a: true/false)
//   blank : isi titik-titik "___" (jawaban benar ditulis pertama)
//   match : pasangkan kiri dengan kanan
//   order : urutkan kejadian dari yang paling lama (judul harus ada di data.js)
// "why" adalah penjelasan yang muncul setelah menjawab.
window.LEARN = {
  goal: 20,
  units: [
    {
      id: "u0", title: "Why Economics?", icon: "scale",
      desc: "Keinginan tak terbatas, sumber daya terbatas. Dari situ lahir pilihan, harga, dan nama 'ekonomi'.",
      lessons: [
        {
          id: "u0l1", title: "Semuanya terbatas", icon: "hourglass",
          steps: [
            { t: "card", title: "Mau banyak, punya sedikit", text: ["Semua orang mengalami ini:"], vs: { a: ["sparkles", "Yang kamu mau", "Tidak ada habisnya. Sudah punya sepeda, ingin motor."], b: ["hourglass", "Yang kamu punya", "Ada batasnya: uang, waktu, dan tenaga."] }, post: ["Kalau yang mau lebih banyak daripada barangnya, barang itu disebut langka."], ex: "Uang jajanmu Rp100 ribu, tapi yang ingin kamu beli totalnya Rp500 ribu.", anim: "pilihan" },
            { t: "pick", q: "Ada tiga kue, tapi sepuluh anak mau. Kuenya…", opts: ["Langka", "Gratis", "Kebanyakan"], why: "Yang mau lebih banyak daripada kuenya. Itulah langka. Waktu juga langka: sehari cuma 24 jam." },
            { t: "card", title: "Jadi harus memilih", text: ["Karena tidak bisa punya semuanya, kita harus memilih.", "Kalau semuanya sebanyak udara, tidak ada yang perlu memilih. Udara ada di mana-mana, jadi gratis."], tip: "Ekonomi adalah ilmu tentang memilih.", anim: "langka" },
            { t: "tf", q: "Udara yang kamu hirup gratis karena jumlahnya sangat banyak.", a: true, why: "Barang yang ada di mana-mana tidak perlu direbut, jadi tidak ada yang mau membayarnya." },
            { t: "pick", q: "Mana yang tidak pernah habis?", opts: ["Hal baru yang kita mau", "Waktu dalam sehari", "Uang jajan"], why: "Selalu ada hal baru yang kita mau. Uang dan waktu ada batasnya." },
            { t: "blank", q: "Karena uang dan waktu terbatas, kita harus ___.", opts: ["memilih", "menyerah", "pindah"], why: "Orang kaya pun harus memilih, karena waktunya juga cuma 24 jam sehari." }
          ]
        },
        {
          id: "u0l2", title: "Harga yang tidak kelihatan", icon: "scale",
          steps: [
            { t: "card", title: "Setiap pilihan ada harganya", text: ["Saat memilih satu hal, kamu melepas hal lain. Hal terbaik yang kamu lepas namanya opportunity cost."], vs: { a: ["briefcase", "Bantu jaga toko", "Sabtu ini kamu dapat Rp50 ribu."], b: ["users", "Main dengan teman", "Seru, tapi Rp50 ribu itu tidak jadi kamu dapat."] }, tip: "Main itu tidak salah. Cukup tahu saja apa yang kamu lepas.", anim: "pilihan" },
            { t: "pick", q: "Kamu memilih main, jadi tidak dapat upah Rp50 ribu. Apa harga yang tidak kelihatan?", opts: ["Upah yang tidak jadi kamu dapat", "Harga mainanmu", "Tidak ada"], why: "Uangmu tidak berkurang, tapi ada kesempatan yang hilang. Itulah opportunity cost." },
            { t: "card", title: "Langka berarti mahal", text: ["Harga memberi tahu kita apakah sebuah barang langka."], vs: { a: ["trending-up", "Banyak yang mau, barangnya sedikit", "Harganya naik."], b: ["trending-down", "Barangnya banyak sekali", "Harganya turun."] }, ex: "Dulu pala hanya tumbuh di Kepulauan Banda, di Maluku. Di Eropa harganya luar biasa mahal. VOC, perusahaan dagang Belanda, merebut Banda dengan kejam demi pala.", see: "Pembantaian Banda dan monopoli pala", anim: "tarik" },
            { t: "tf", q: "Kalau penjualnya cuma satu di seluruh kota, ia bisa menjual mahal.", a: true, why: "Pembeli tidak punya pilihan lain. Itu yang diinginkan VOC: jadi satu-satunya penjual pala." },
            { t: "card", title: "Pulau Run atau Manhattan?", art: "map-pin", text: ["Tahun 1667, Belanda memilih memegang Pulau Run dan membiarkan Inggris memegang Manhattan."], vs: { a: ["sprout", "Pulau Run", "Pulau kecil penuh pala di Banda. Saat itu sangat berharga."], b: ["building-2", "Manhattan", "Sekarang pusat kota New York."] }, tip: "Berharga atau tidaknya sesuatu tergantung seberapa langka saat itu. Itu bisa berubah.", see: "Perjanjian Breda: Pulau Run ditukar Manhattan", anim: "runmanhattan" },
            { t: "pick", q: "Kenapa dulu Belanda lebih memilih Pulau Run daripada Manhattan?", opts: ["Palanya sangat langka dan mahal", "Pulaunya lebih besar", "Pantainya lebih bagus"], why: "Pala waktu itu lebih berharga. Sekarang pala bisa dibeli di warung." }
          ]
        },
        {
          id: "u0l3", title: "Asal kata ekonomi", icon: "book-open",
          steps: [
            { t: "card", title: "Dua kata dari Yunani", text: ["Kata ekonomi dibuat dari dua kata Yunani:"], list: [["house", "oikos", "rumah"], ["scroll-text", "nomos", "aturan"]], post: ["Jadi artinya mengurus rumah: membagi makanan, uang, dan tenaga supaya cukup. Sekitar 2.400 tahun lalu, seorang Yunani bernama Xenophon menulis buku tentang itu."], see: "Xenophon menulis Oeconomicus", anim: "oikos" },
            { t: "pick", q: "Apa arti pertama kata ekonomi?", opts: ["Mengurus rumah", "Mencari emas", "Berdagang jauh"], why: "Oikos artinya rumah, nomos artinya aturan." },
            { t: "card", title: "Dari rumah ke negara", art: "history", text: ["Lama-lama yang diurus bukan cuma rumah, tapi satu negara."], flow: { h: "Perjalanan sebuah kata", s: [["scroll-text", "1615: seorang Prancis, Montchrestien, memakainya untuk mengurus negara."], ["book-open", "1776: Adam Smith menulis buku tentang cara sebuah negara menjadi kaya."], ["scale", "1932: Lionel Robbins berkata, ekonomi adalah ilmu tentang memilih.", "key"]] }, see: "Montchrestien memperkenalkan istilah ekonomi politik", anim: "rumahnegara" },
            { t: "tf", q: "Kata 'ekonomis' yang berarti hemat berasal dari akar yang sama.", a: true, why: "Mengurus rumah dengan baik berarti tidak boros. Karena itu ada juga 'kelas ekonomi' di pesawat." },
            { t: "match", q: "Pasangkan kata dengan artinya", pairs: [["Oikos", "Rumah"], ["Nomos", "Aturan"], ["Ekonomi zaman dulu", "Mengurus rumah"], ["Ekonomi sekarang", "Ilmu tentang memilih"]], why: "Dari mengurus satu rumah sampai mengurus satu negara, masalahnya sama: semuanya terbatas." },
            { t: "order", q: "Dari Xenophon sampai Robbins. Urutkan dari yang paling lama", items: ["Xenophon menulis Oeconomicus", "Montchrestien memperkenalkan istilah ekonomi politik", "Adam Smith menerbitkan The Wealth of Nations", "Alfred Marshall menerbitkan Principles of Economics", "Lionel Robbins mendefinisikan ekonomi sebagai ilmu kelangkaan"], why: "Xenophon sekitar 370 SM, Montchrestien 1615, Adam Smith 1776, Marshall 1890, Robbins 1932. Arti ekonomi bergeser dari mengurus rumah tangga menjadi ilmu tentang pilihan saat sumber daya terbatas." }
          ]
        }
      ]
    },
    {
      id: "u1", title: "What Is Money?", icon: "coins",
      desc: "Dari tukar beras dengan ikan sampai bayar pakai QRIS.",
      lessons: [
        {
          id: "u1l1", title: "Sebelum ada uang", icon: "coins",
          steps: [
            { t: "card", title: "Repotnya tukar barang", text: ["Dulu orang menukar barang dengan barang. Namanya barter."], vs: { a: ["wheat", "Kamu", "Punya beras, ingin ikan."], b: ["ship", "Nelayan", "Punya ikan, tapi belum tentu ingin beras."] }, post: ["Barter baru jadi kalau dua orang saling mau barang lawannya, di saat yang sama. Itu jarang."], ex: "Petani butuh sandal. Ia harus mencari tukang sandal yang sedang butuh beras.", anim: "barter" },
            { t: "pick", q: "Kamu punya apel dan ingin roti. Kenapa barter bisa gagal?", opts: ["Penjual roti tidak mau apel", "Apelnya terlalu merah", "Barter dilarang polisi"], why: "Dua-duanya harus saling mau. Kalau tidak, barternya batal." },
            { t: "card", title: "Koin pertama", lead: "Sekitar 2.600 tahun lalu, kerajaan Lydia mulai membuat koin logam dengan cap raja.", art: "coins", text: ["Lydia sekarang bagian dari negara Turki. Koinnya dari campuran emas dan perak."], tip: "Cap itu janji dari raja: berat logamnya sudah pas. Jadi tidak perlu ditimbang lagi.", see: "Koin pertama dicetak di Lydia", anim: "percaya" },
            { t: "tf", q: "Koin pertama di dunia dibuat dari kertas.", a: false, why: "Koin pertama dari logam: campuran emas dan perak. Uang kertas baru ada jauh sesudahnya." },
            { t: "blank", q: "Cap raja di koin adalah ___ bahwa beratnya sudah pas.", opts: ["janji", "hiasan", "rahasia"], why: "Karena percaya pada cap itu, orang tidak perlu menimbang koinnya lagi." },
            { t: "pick", q: "Kenapa uang lebih mudah daripada barter?", opts: ["Semua orang mau menerima uang", "Uang selalu terbuat dari emas", "Uang tidak bisa hilang"], why: "Penjual roti mungkin tidak mau apelmu, tapi pasti mau uangmu." }
          ]
        },
        {
          id: "u1l2", title: "Dari koin ke kertas", icon: "banknote",
          steps: [
            { t: "card", title: "Kertas tanda titipan", art: "scroll-text", text: ["Di Tiongkok dulu, koin besi terlalu berat untuk dibawa jauh."], flow: { h: "Lahirnya uang kertas", s: [["coins", "Pedagang menitipkan koinnya di toko."], ["scroll-text", "Mereka membawa kertas tanda titipannya saja."], ["landmark", "1024: pemerintah membuat kertas itu sendiri. Namanya jiaozi, salah satu uang kertas pertama di dunia.", "key"]] }, see: "Uang kertas jiaozi di Tiongkok", anim: "percaya" },
            { t: "card", title: "Kenapa kertas bisa berharga?", art: "banknote", text: ["Kertas Rp100.000 itu murah membuatnya. Ia berharga karena warung, tukang ojek, dan semua orang mau menerimanya."], tip: "Uang kertas berharga karena dipercaya, bukan karena kertasnya.", ex: "Kalau besok semua orang menolak rupiah, uang di dompetmu tinggal kertas biasa.", anim: "terima" },
            { t: "pick", q: "Kenapa uang kertas Rp100.000 berharga?", opts: ["Semua orang mau menerimanya", "Kertasnya sangat mahal", "Ada emas di dalamnya"], why: "Dulu uang memang bisa ditukar dengan emas. Sekarang tidak lagi. Yang membuatnya berharga adalah kepercayaan." },
            { t: "tf", q: "Orang Tiongkok membuat uang kertas karena koin besi terlalu berat dibawa.", a: true, why: "Selembar kertas jauh lebih ringan daripada sekarung koin." },
            { t: "match", q: "Pasangkan dengan artinya", pairs: [["Barter", "Tukar barang dengan barang"], ["Koin", "Logam dengan cap raja"], ["Jiaozi", "Uang kertas pertama di Tiongkok"]], why: "Bentuk uang terus berubah: dari barang, ke logam, lalu ke kertas." },
            { t: "order", q: "Dari koin ke uang kertas. Urutkan dari yang paling lama", items: ["Koin pertama dicetak di Lydia", "Uang kertas jiaozi di Tiongkok", "Oeang Republik Indonesia (ORI) diterbitkan"], why: "Koin Lydia sekitar 600 SM, jiaozi Tiongkok 1024, lalu Oeang Republik Indonesia (ORI) tahun 1946, uang pertama Indonesia merdeka." }
          ]
        },
        {
          id: "u1l3", title: "Uang jadi angka", icon: "zap",
          steps: [
            { t: "card", title: "Hanya angka yang pindah", art: "smartphone", text: ["Sebagian besar uang sekarang berupa catatan di komputer bank. Saat kamu mengirim uang, tidak ada kertas yang pindah."], calc: { h: "Kirim Rp100 ribu ke temanmu", rows: [["Uangmu di bank", "−Rp100.000", "down"], ["Uang temanmu di bank", "+Rp100.000", "up"]], note: "Bank mengurangi angkamu dan menambah angka temanmu." }, anim: "digital" },
            { t: "pick", q: "Kamu mengirim Rp50.000 lewat HP. Apa yang terjadi?", opts: ["Bank mengubah angkamu dan angka temanmu", "Kurir mengantar uang kertas", "Bank membuat uang baru"], why: "Yang pindah cuma angkanya. Karena itu uangnya sampai dalam hitungan detik." },
            { t: "card", title: "QRIS dan bitcoin", art: "qr-code", text: ["Dua-duanya memakai HP, tapi sangat berbeda."], vs: { a: ["qr-code", "QRIS (2019)", "Kode kotak-kotak di kasir. Satu kode bisa dibayar dari aplikasi apa saja, dengan rupiah."], b: ["bitcoin", "Bitcoin (2009)", "Uang buatan orang di internet, tanpa bank. Dicatat bersama oleh ribuan komputer."] }, post: ["Di Indonesia, bitcoin boleh dijual beli, tapi tidak boleh dipakai untuk membayar di toko."], see: "QRIS diluncurkan", anim: "qrisbtc" },
            { t: "pick", q: "Apa enaknya QRIS untuk warung?", opts: ["Satu kode untuk semua aplikasi", "Barangnya jadi gratis", "Warung bisa membuat uang sendiri"], why: "Dulu warung harus menempel banyak kode. Sekarang cukup satu." },
            { t: "tf", q: "Di Indonesia, kamu boleh membayar bakso dengan bitcoin.", a: false, why: "Uang yang sah untuk membayar di Indonesia hanya rupiah." },
            { t: "pick", q: "Apa bedanya bitcoin dengan rupiah?", opts: ["Tidak ada bank atau negara yang menjaganya", "Bitcoin terbuat dari emas", "Bitcoin berbentuk koin sungguhan"], why: "Rupiah dijaga oleh Bank Indonesia. Bitcoin hanya catatan di banyak komputer." },
            { t: "order", q: "Bentuk uang terus berubah. Urutkan dari yang paling lama", items: ["Uang kertas jiaozi di Tiongkok", "Bitcoin lahir", "QRIS diluncurkan"], why: "Jiaozi 1024, Bitcoin 2009, QRIS 2019. Hampir seribu tahun memisahkan uang kertas pertama dan uang digital, tapi intinya tetap kepercayaan." }
          ]
        }
      ]
    },
    {
      id: "u2", title: "Banks & Interest", icon: "landmark",
      desc: "Ke mana uang tabunganmu pergi, dan kenapa bank bisa panik.",
      lessons: [
        {
          id: "u2l1", title: "Bank itu apa?", icon: "landmark",
          steps: [
            { t: "card", title: "Titip di sini, pinjam di sini", art: "landmark", text: ["Uang yang kamu titipkan di bank dipakai orang lain dulu."], flow: { s: [["piggy-bank", "Kamu menitipkan uang di bank. Itu namanya menabung."], ["landmark", "Bank meminjamkan sebagian besarnya ke orang yang butuh.", "key"], ["house", "Orang itu memakainya untuk membeli rumah atau membuka toko."]] }, anim: "bank" },
            { t: "pick", q: "Ke mana perginya uang yang kamu tabung di bank?", opts: ["Sebagian besar dipinjamkan ke orang lain", "Semuanya disimpan di lemari besi", "Dikirim ke luar negeri"], why: "Bank hanya menyimpan sebagian kecil. Sisanya dipinjamkan, dan nanti dikembalikan." },
            { t: "card", title: "Bunga itu seperti sewa", art: "percent", text: ["Yang meminjam uang harus mengembalikan lebih banyak. Lebihnya itu namanya bunga."], calc: { h: "Meminjam Rp100 ribu selama setahun", rows: [["Uang yang dipinjam", "Rp100.000"], ["Bunganya", "+Rp10.000", "up"], ["Yang dikembalikan", "Rp110.000", "sum"]] }, post: ["Penabung juga dapat bunga dari bank, tapi lebih kecil. Selisihnya jadi untung bank."], anim: "tunggu" },
            { t: "pick", q: "Kamu meminjam Rp100 ribu. Bunganya Rp10 ribu. Berapa yang kamu kembalikan?", opts: ["Rp110 ribu", "Rp100 ribu", "Rp10 ribu"], why: "Uang yang dipinjam ditambah bunganya: Rp100 ribu + Rp10 ribu." },
            { t: "tf", q: "Bunga yang dibayar peminjam lebih besar daripada bunga yang diterima penabung.", a: true, why: "Selisihnya jadi untung bank. Dari situ bank membayar pegawai dan gedungnya." },
            { t: "pick", q: "Kata bank berasal dari kata Italia. Artinya apa?", opts: ["Bangku", "Emas", "Kapal"], why: "Dulu penukar uang bekerja di belakang bangku. Bangku itu namanya banco." }
          ]
        },
        {
          id: "u2l2", title: "Rush: saat semua panik", icon: "users",
          steps: [
            { t: "card", title: "Kenapa bank bisa kehabisan uang", art: "users-round", text: ["Bank meminjamkan sebagian besar tabungan orang. Jadi uang tunainya tidak pernah cukup untuk semua orang sekaligus."], flow: { s: [["megaphone", "Ada kabar buruk, atau cuma gosip.", "key"], ["users-round", "Orang panik dan mengambil tabungannya bersamaan.", "bad"], ["landmark", "Uang tunai di bank habis.", "bad"], ["trending-down", "Banknya jatuh, walaupun tadinya sehat.", "bad"]] }, post: ["Ini namanya rush."], anim: "rush" },
            { t: "pick", q: "Apa itu rush?", opts: ["Orang ramai-ramai mengambil uang dari bank karena panik", "Bank membuka banyak cabang baru", "Bunga bank naik tiba-tiba"], why: "Mulainya dari takut. Anehnya, rasa takut itu sendiri yang bisa membuat bank jatuh." },
            { t: "tf", q: "Bank yang sehat pun bisa kesulitan kalau semua nasabah menarik uang bersamaan.", a: true, why: "Uangnya sedang dipinjamkan dalam bentuk kredit rumah dan usaha, jadi tidak bisa ditarik seketika." },
            { t: "card", title: "Dua cerita dari Indonesia", art: "landmark", text: ["Dua kali bank ditutup, dan dua-duanya memberi pelajaran."], list: [["building-2", "Bank Summa, 1992", "Terlalu banyak meminjamkan ke perusahaan sekelompoknya sendiri untuk membangun gedung. Pinjamannya tidak kembali."], ["users-round", "16 bank, November 1997", "Ditutup tanpa ada yang menjamin tabungan. Orang di bank lain ikut takut, dan krisisnya makin besar."]], see: "16 bank dilikuidasi", anim: "panikmenyebar" },
            { t: "pick", q: "Kenapa penutupan 16 bank pada 1997 membuat krisis makin parah?", opts: ["Tidak ada yang menjamin tabungan, jadi orang di bank lain ikut panik", "Bunga bank langsung turun", "Bank-bank itu dijual ke luar negeri"], why: "Orang berpikir 'bank saya mungkin berikutnya', lalu ramai-ramai mengambil uang." },
            { t: "pick", q: "Bank Summa ditutup tahun 1992 karena...", opts: ["Kredit ke grupnya sendiri untuk properti macet", "Nasabahnya pindah ke luar negeri", "Pemerintah melarang bank swasta"], why: "Meminjamkan ke grup sendiri itu berisiko: kalau grupnya goyah, banknya ikut jatuh." },
            { t: "order", q: "Dari bank jatuh sampai penjaminan simpanan. Urutkan dari yang paling lama", items: ["Bank Summa dilikuidasi", "16 bank dilikuidasi", "LPS mulai menjamin simpanan"], why: "Bank Summa 1992, 16 bank ditutup 1997, LPS 2005. Penjaminan simpanan baru lahir setelah dua kali kepanikan." }
          ]
        },
        {
          id: "u2l3", title: "Penjaga tabungan", icon: "shield-check",
          steps: [
            { t: "card", title: "LPS mengganti tabunganmu", art: "shield-check", text: ["Kalau bankmu tutup, LPS mengganti uangmu."], list: [["wallet", "Sampai Rp2 miliar", "Untuk setiap orang, di setiap bank."], ["percent", "Ada syaratnya", "Bunga dari bankmu tidak boleh lebih tinggi dari batas LPS."]], see: "LPS mulai menjamin simpanan", anim: "jamin" },
            { t: "pick", q: "Apa tugas LPS?", opts: ["Mengganti tabungan kalau bank tutup", "Mencetak uang kertas", "Membagikan uang jajan"], why: "Batasnya Rp2 miliar untuk setiap orang di setiap bank." },
            { t: "tf", q: "Karena ada LPS, orang tidak perlu berebut mengambil uang saat ada kabar buruk.", a: true, why: "Rush lahir dari rasa takut. Kalau uangnya aman, tidak ada yang perlu ditakuti." },
            { t: "card", title: "OJK mengawasi", art: "eye", text: ["OJK adalah pengawas dari negara. Ia memeriksa bank, dan juga aplikasi yang meminjamkan uang."], tip: "Sebelum menitipkan uang di mana pun, cek dulu: diawasi OJK atau tidak?", anim: "awas" },
            { t: "pick", q: "Ada aplikasi baru yang mau menyimpan uangmu. Apa yang dicek dulu?", opts: ["Apakah diawasi OJK", "Apakah warnanya bagus", "Apakah temanmu suka logonya"], why: "Tampilan bisa dibuat bagus oleh siapa saja. Daftar OJK lebih bisa dipercaya." },
            { t: "blank", q: "Bank yang memberi bunga jauh lebih tinggi dari bank lain sebaiknya ___ dulu.", opts: ["dicurigai", "dirayakan", "difoto"], why: "Kalau bunganya di atas batas LPS, uangmu bisa tidak diganti saat bank itu tutup." },
            { t: "match", q: "Pasangkan dengan tugasnya", pairs: [["Bank", "Menerima tabungan, memberi pinjaman"], ["LPS", "Mengganti tabungan kalau bank tutup"], ["OJK", "Mengawasi bank dan aplikasi pinjaman"], ["Bank Indonesia", "Menjaga nilai rupiah"]], why: "Empat nama ini sering muncul di berita. Sekarang kamu sudah kenal semuanya." }
          ]
        }
      ]
    },
    {
      id: "u3", title: "Inflation", icon: "trending-up",
      desc: "Kenapa harga bakso naik terus, dan siapa yang menjaganya.",
      lessons: [
        {
          id: "u3l1", title: "Inflasi itu apa?", icon: "trending-up",
          steps: [
            { t: "card", title: "Harga naik, uang mengecil", text: ["Masih ingat? Inflasi artinya harga-harga naik terus dari waktu ke waktu."], calc: { h: "Rp10.000 untuk bakso", rows: [["Dulu dapat", "2 mangkuk"], ["Sekarang dapat", "1 mangkuk", "down"]], note: "Yang turun namanya daya beli: seberapa banyak barang yang bisa kamu bawa pulang." }, anim: "inflasi" },
            { t: "pick", q: "Inflasi 10 persen setahun. Belanjaan Rp100.000 tahun ini, tahun depan kira-kira jadi...", opts: ["Rp110.000", "Rp90.000", "Rp100.000"], why: "Harga naik 10 persen: Rp100.000 ditambah Rp10.000." },
            { t: "tf", q: "Saat inflasi, angka yang tercetak di uang kertas ikut berubah.", a: false, why: "Lembarannya tetap Rp10.000. Yang berubah adalah berapa banyak barang yang bisa dibeli dengannya." },
            { t: "card", title: "Penyebab yang paling sering", art: "printer", post: ["Ada penyebab lain: bensin atau listrik jadi mahal. Membuat barang apa pun ikut mahal."], ex: "Sepuluh anak berebut satu mainan. Kalau uang semua anak jadi dua kali lipat, mainannya tetap satu. Harganya yang naik.", anim: "cetak", text: ["Uangnya bertambah cepat, barangnya tidak. Jadi tiap lembar uang nilainya turun."] },
            { t: "pick", q: "Apa yang terjadi kalau uang dicetak jauh lebih cepat daripada barang yang diproduksi?", opts: ["Harga-harga naik", "Harga-harga turun", "Tidak ada pengaruh"], why: "Lebih banyak uang mengejar barang yang sama banyaknya, jadi harga terdorong naik." },
            { t: "blank", q: "Inflasi menurunkan ___ uang.", opts: ["daya beli", "jumlah", "berat"], why: "Daya beli adalah seberapa banyak barang yang bisa kamu beli dengan uang yang sama." }
          ]
        },
        {
          id: "u3l2", title: "Saat harga naik tiap hari", icon: "flame",
          steps: [
            { t: "card", title: "Harga naik gila-gilaan", art: "flame", text: ["Kalau harga naik gila-gilaan, namanya hiperinflasi. Penyebabnya hampir selalu sama: pemerintah mencetak uang terus-menerus."], list: [["banknote", "Jerman, 1923", "Satu dolar Amerika sama dengan 4,2 triliun uang Jerman."], ["banknote", "Zimbabwe, 2008", "Ada uang kertas bertuliskan 100 triliun."]], see: "Hiperinflasi Jerman", anim: "lari" },
            { t: "pick", q: "Kenapa harga bisa naik gila-gilaan?", opts: ["Uang dicetak terus-menerus", "Panennya terlalu bagus", "Orang terlalu rajin menabung"], why: "Mencetak uang terasa gampang. Tapi semua orang yang membayarnya, lewat harga yang naik." },
            { t: "card", title: "Indonesia pernah mengalaminya", art: "flag", text: ["Tahun 1960-an, harga di Indonesia naik luar biasa cepat."], flow: { s: [["printer", "Pemerintah mencetak uang untuk membayar belanjanya.", "key"], ["banknote", "1965: uang Rp1.000 lama diganti Rp1 baru."], ["receipt", "Tapi uang tetap dicetak.", "bad"], ["trending-up", "1966: barang yang tadinya Rp1.000 jadi sekitar Rp7.000 dalam setahun.", "bad"]] }, see: "Redenominasi rupiah 1965", anim: "nol" },
            { t: "tf", q: "Kalau angka nol di uang dihapus, harga otomatis berhenti naik.", a: false, why: "Yang berubah cuma angkanya. Selama uang terus dicetak, harga tetap naik." },
            { t: "match", q: "Pasangkan negara dengan ceritanya", pairs: [["Jerman, 1923", "Satu dolar jadi 4,2 triliun"], ["Zimbabwe, 2008", "Uang kertas 100 triliun"], ["Indonesia, 1965", "Uang Rp1.000 diganti Rp1"]], why: "Angkanya aneh-aneh, penyebabnya sama: mesin cetak uang yang tidak berhenti." },
            { t: "order", q: "Tiga kali uang kehilangan nilai. Urutkan dari yang paling lama", items: ["Hiperinflasi Jerman", "Redenominasi rupiah 1965", "Hiperinflasi Zimbabwe"], why: "Jerman 1923, Indonesia 1965, Zimbabwe 2008. Berjarak puluhan tahun, polanya sama: belanja negara ditutup dengan mencetak uang." }
          ]
        },
        {
          id: "u3l3", title: "Senjata bank sentral", icon: "target",
          steps: [
            { t: "card", title: "Bank untuk para bank", art: "landmark", text: ["Di Indonesia namanya Bank Indonesia, berdiri tahun 1953. Tugasnya menjaga nilai rupiah."], list: [["shield-check", "Tidak bisa disuruh", "Sejak 1999, presiden tidak boleh memerintahnya."], ["lock", "Bukan mesin uang negara", "Tidak boleh mencetak uang untuk menutup kekurangan belanja negara."]], see: "Bank Indonesia menjadi independen", anim: "rem" },
            { t: "tf", q: "Sejak 1999, Bank Indonesia bebas mencetak uang untuk menutup kekurangan uang negara.", a: false, why: "Itu dilarang, supaya kejadian 1960-an tidak terulang. Saat pandemi 2020 pernah ada pengecualian." },
            { t: "card", title: "Alat utamanya: suku bunga", art: "percent", text: ["Kalau bank sentral menaikkan bunganya, bunga di bank lain ikut naik."], vs: { a: ["trending-up", "Harga naik cepat? Bunga naik", "Meminjam jadi mahal. Orang menahan belanja, harga jadi lebih tenang."], b: ["trending-down", "Ekonomi lesu? Bunga turun", "Meminjam jadi murah. Orang mau belanja dan buka usaha lagi."] }, ex: "Bunga cicilan motor naik? Banyak orang menunda membelinya.", anim: "tuas" },
            { t: "pick", q: "Harga-harga naik terlalu cepat. Apa yang biasanya dilakukan bank sentral?", opts: ["Menaikkan suku bunga", "Menurunkan suku bunga", "Mencetak uang lebih banyak"], why: "Meminjam jadi mahal, orang belanja lebih sedikit, dan harga naik lebih pelan." },
            { t: "pick", q: "Kenapa bunga tinggi bisa membuat harga naik lebih pelan?", opts: ["Meminjam jadi mahal, jadi orang menahan belanja", "Barangnya langsung bertambah", "Uang kertasnya jadi lebih tebal"], why: "Kalau pembelinya berkurang, penjual tidak berani menaikkan harga." },
            { t: "order", q: "Para penjaga nilai uang. Urutkan dari yang paling lama", items: ["Bank Indonesia berdiri", "Volcker menaikkan suku bunga", "Bank Indonesia menjadi independen"], why: "BI berdiri 1953, Volcker menaikkan bunga 1979, BI independen 1999. Pengalaman 1960-an dan 1998 membuat BI dijauhkan dari tekanan untuk mencetak uang bagi pemerintah." }
          ]
        }
      ]
    },
    {
      id: "u4", title: "Exchange Rates & the Rupiah", icon: "banknote",
      desc: "Kenapa harga dolar naik-turun, dan apa yang terjadi tahun 1998.",
      lessons: [
        {
          id: "u4l1", title: "Kurs itu harga", icon: "scale",
          steps: [
            { t: "card", title: "Uang pun punya harga", art: "circle-dollar-sign", text: ["Uang yang dipakai sebuah negara disebut mata uang. Mata uang Indonesia rupiah, mata uang Amerika dolar.", "Rp16.000 per dolar artinya: satu dolar harganya Rp16.000. Harga itu namanya kurs."], tip: "Naik turunnya seperti harga cabai: tergantung berapa banyak yang mau membeli dan yang mau menjual.", anim: "kurs" },
            { t: "blank", q: "Kurs ditentukan oleh permintaan dan ___ .", opts: ["penawaran", "cuaca", "undang-undang"], why: "Kalau banyak yang butuh dolar (permintaan naik), harga dolar dalam rupiah ikut naik." },
            { t: "card", title: "Melemah atau menguat?", lead: "Tadinya satu dolar Rp15.000, sekarang Rp17.000. Rupiahnya melemah.", art: "trending-down", text: ["Untuk satu dolar yang sama, kamu harus membayar lebih banyak rupiah."], vs: { a: ["frown", "Yang susah", "Yang membeli barang dari luar negeri. Harganya jadi mahal."], b: ["smile", "Yang senang", "Eksportir, yang menjual ke luar negeri. Dolarnya jadi lebih banyak rupiah."] }, anim: "jungkatkurs" },
            { t: "pick", q: "Kurs berubah dari Rp15.000 ke Rp17.000 per dolar. Artinya rupiah...", opts: ["Melemah", "Menguat", "Tetap"], why: "Angka yang lebih besar berarti rupiah yang dibutuhkan lebih banyak. Rupiah melemah." },
            { t: "pick", q: "Siapa yang biasanya diuntungkan saat rupiah melemah?", opts: ["Eksportir yang dibayar dalam dolar", "Orang yang mau liburan ke luar negeri", "Pabrik yang membeli bahan baku impor"], why: "Satu dolar hasil ekspor kini bisa ditukar dengan lebih banyak rupiah." },
            { t: "tf", q: "Saat rupiah melemah, ponsel dan bahan baku impor cenderung lebih mahal.", a: true, why: "Harganya ditetapkan dalam dolar. Kalau dolar makin mahal, harga dalam rupiah ikut naik." }
          ]
        },
        {
          id: "u4l2", title: "Dipatok atau mengambang", icon: "git-commit-vertical",
          steps: [
            { t: "card", title: "Dulu diikat ke emas", art: "coins", lead: "Kurs bisa dijaga di satu angka, namanya dipatok. Bisa juga dibiarkan naik turun, namanya mengambang.", text: ["Dulu hampir semua negara memilih dipatok:"], flow: { s: [["handshake", "1944, kesepakatan Bretton Woods: uang tiap negara dipatok ke dolar, dan dolar dipatok ke emas."], ["lock", "1971: Presiden Nixon berhenti menukar dolar dengan emas.", "key"], ["trending-up-down", "Sejak itu, uang negara-negara besar mengambang."]] }, see: "Nixon menghentikan konversi dolar ke emas", anim: "emas" },
            { t: "pick", q: "Dalam sistem Bretton Woods, dolar dipatok ke...", opts: ["Emas", "Perak", "Minyak"], why: "35 dolar setara satu ons emas, dan bank sentral negara lain boleh menukarnya." },
            { t: "tf", q: "Sejak 1971, bank sentral negara lain masih bisa menukar dolar dengan emas.", a: false, why: "Nixon menutup 'jendela emas' itu. Sejak itu nilai uang bergantung pada kepercayaan." },
            { t: "card", title: "Sengaja dilemahkan", art: "trending-down", text: ["Waktu kurs masih diatur pemerintah, rupiah bisa sengaja dilemahkan. Namanya devaluasi."], calc: { h: "Rupiah, 1983", rows: [["Sebelum", "Rp702 per dolar"], ["Sesudah", "Rp970 per dolar", "down"], ["Nilai rupiah turun", "sekitar 28 persen", "sum"]], note: "Tujuannya supaya barang Indonesia terasa murah bagi pembeli di luar negeri." }, post: ["Sejak Agustus 1997, rupiah dibiarkan mengambang."], see: "Devaluasi rupiah 1983", anim: "devaluasi" },
            { t: "pick", q: "Apa arti devaluasi?", opts: ["Pemerintah sengaja melemahkan nilai mata uangnya", "Bank sentral menaikkan suku bunga", "Uang lama ditukar dengan uang baru"], why: "Devaluasi membuat ekspor lebih murah di mata pembeli asing, tapi impor jadi lebih mahal." },
            { t: "order", q: "Dari patokan emas ke kurs mengambang. Urutkan dari yang paling lama", items: ["Konferensi Bretton Woods", "Nixon menghentikan konversi dolar ke emas", "Devaluasi rupiah 1983", "Rupiah dilepas mengambang"], why: "Bretton Woods 1944, Nixon memutus dolar dari emas 1971, devaluasi rupiah 1983, rupiah mengambang 1997." }
          ]
        },
        {
          id: "u4l3", title: "Saat rupiah ambruk", icon: "trending-down",
          steps: [
            { t: "card", title: "Utangnya dolar, dapatnya rupiah", art: "circle-dollar-sign", text: ["Sebelum 1997, banyak perusahaan meminjam dolar karena bunganya murah. Padahal mereka berjualan dalam rupiah."], calc: { h: "Harga satu dolar", rows: [["Sebelum Juli 1997", "≈ Rp2.400"], ["Juni 1998", "> Rp16.000", "down bad"]], note: "Utang 1 juta dolar, tadinya Rp2,4 miliar, jadi lebih dari Rp16 miliar." }, post: ["Krisisnya mulai di Thailand, Juli 1997, lalu menular ke sini."], see: "Rupiah dilepas mengambang", anim: "utangdolar" },
            { t: "pick", q: "Utang 1 juta dolar. Kurs naik dari Rp2.400 ke Rp16.000. Utang itu dalam rupiah jadi...", opts: ["Rp16 miliar", "Rp2,4 miliar", "Rp1 miliar"], why: "Utang dolarnya tetap, tapi dalam rupiah jadi hampir tujuh kali lipat." },
            { t: "tf", q: "Krisis Asia tahun 1997 dimulai di Thailand.", a: true, why: "Thailand kehabisan dolar untuk menjaga nilai uangnya. Lalu kepanikan menyebar ke Indonesia, Korea, dan Malaysia." },
            { t: "card", title: "Satu jatuh, semua ikut", art: "trending-down", text: ["Rupiah yang jatuh terasa sampai ke mana-mana."], flow: { s: [["building-2", "Perusahaan bangkrut, bank jatuh, harga melonjak.", "bad"], ["scroll-text", "Januari 1998: Presiden Soeharto membuat kesepakatan dengan IMF, lembaga yang meminjami negara yang sedang susah."], ["flag", "Mei 1998: Soeharto turun dari jabatannya.", "key"]] }, tip: "Hati-hati berutang dalam uang yang tidak kamu hasilkan.", see: "Soeharto menandatangani kesepakatan IMF", anim: "riak" },
            { t: "pick", q: "Kenapa krisis 1998 menghancurkan banyak perusahaan Indonesia?", opts: ["Mereka berutang dolar tapi pendapatannya rupiah", "Mereka sama sekali tidak punya utang", "Harga ekspor mereka terlalu tinggi"], why: "Pendapatannya tetap dalam rupiah, sementara cicilan utangnya dalam rupiah melonjak berlipat-lipat." },
            { t: "order", q: "Krisis 1997–98 dan sesudahnya. Urutkan dari yang paling lama", items: ["Krisis Asia dimulai di Thailand", "Rupiah dilepas mengambang", "Soeharto menandatangani kesepakatan IMF", "Indonesia melunasi utang IMF"], why: "Thailand Juli 1997, rupiah dilepas Agustus 1997, Soeharto menandatangani kesepakatan IMF Januari 1998, utang IMF lunas 2006." }
          ]
        }
      ]
    },
    {
      id: "u5", title: "Stocks & Investing", icon: "chart-line",
      desc: "Ikut memiliki perusahaan, dan cara berpikir investor legendaris.",
      lessons: [
        {
          id: "u5l1", title: "Saham itu apa?", icon: "building-2",
          steps: [
            { t: "card", title: "Ikut punya perusahaan", art: "chart-pie", text: ["Saham adalah potongan kecil dari sebuah perusahaan. Kalau punya sahamnya, kamu ikut memiliki perusahaan itu.", "Pemilik saham bisa untung dari dua hal:"], vs: { a: ["coins", "Bagi untung", "Kalau perusahaan untung, sebagian bisa dibagikan. Namanya dividen."], b: ["trending-up", "Harganya naik", "Tapi harganya juga bisa turun, dan kamu rugi."] }, anim: "saham" },
            { t: "pick", q: "Kamu punya saham perusahaan es krim. Artinya apa?", opts: ["Kamu ikut memiliki sedikit perusahaannya", "Kamu dapat es krim gratis", "Kamu bekerja di sana"], why: "Orang yang punya saham adalah salah satu pemiliknya, walaupun bagiannya kecil." },
            { t: "pick", q: "Apa itu dividen?", opts: ["Untung perusahaan yang dibagikan ke pemilik saham", "Denda karena telat", "Nama es krim"], why: "Tidak semua perusahaan membagikan dividen. Kalau sedang rugi, biasanya tidak ada." },
            { t: "card", title: "Pasar untuk saham", art: "landmark", text: ["Tempat jual beli saham namanya bursa."], flow: { s: [["ship", "Sesudah 1602, saham VOC dijual beli di Amsterdam. Dari situ bursa lahir."], ["landmark", "1912: bursa pertama di Indonesia dibuka di Batavia, sekarang Jakarta."], ["chart-line", "Sekarang namanya Bursa Efek Indonesia.", "key"]] }, see: "Bursa efek pertama dibuka di Batavia", anim: "bursa" },
            { t: "tf", q: "Harga saham bisa naik dan bisa turun.", a: true, why: "Seperti harga cabai: kalau banyak yang mau, harganya naik. Kalau banyak yang menjual, harganya turun." },
            { t: "match", q: "Pasangkan dengan artinya", pairs: [["Saham", "Potongan kecil sebuah perusahaan"], ["Dividen", "Untung yang dibagikan"], ["Bursa", "Pasar tempat jual beli saham"]], why: "Tiga kata ini sering muncul di berita." },
            { t: "order", q: "Sejarah bursa saham di Indonesia. Urutkan dari yang paling lama", items: ["VOC didirikan", "Bursa efek pertama dibuka di Batavia", "Bursa Efek Jakarta diaktifkan kembali"], why: "VOC 1602, salah satu perusahaan pertama yang sahamnya diperjualbelikan. Bursa pertama di Batavia 1912, lalu Bursa Efek Jakarta diaktifkan kembali 1977." }
          ]
        },
        {
          id: "u5l2", title: "Bubble dan crash", icon: "sparkles",
          steps: [
            { t: "card", title: "Bubble: harga yang menggelembung", art: "sparkles", text: ["Harga yang naik cuma karena semua orang ikut-ikutan namanya bubble, artinya gelembung."], flow: { h: "Demam tulip, Belanda, 1637", s: [["sprout", "Orang berebut umbi tulip langka, bakal bunganya."], ["trending-up", "Satu umbi sempat semahal rumah.", "key"], ["trending-down", "Dalam beberapa minggu, harganya ambruk.", "bad"]] }, tip: "Yang paling akhir membeli biasanya paling rugi.", see: "Tulip mania pecah di Belanda", anim: "bubble" },
            { t: "pick", q: "Apa ciri sebuah bubble?", opts: ["Harga naik karena ikut-ikutan, bukan karena nilai sebenarnya", "Harga naik karena perusahaannya makin untung", "Harga tetap sama bertahun-tahun"], why: "Kenaikan yang sehat datang dari usaha yang memang makin bagus. Bubble datang dari rasa takut ketinggalan." },
            { t: "pick", q: "Temanmu bilang: 'Beli sekarang, semua orang lagi beli, pasti naik!' Ini tanda...", opts: ["Kemungkinan bubble, perlu hati-hati", "Investasi yang pasti aman", "Saran resmi dari OJK"], why: "Kata 'pasti naik' dan 'semua orang lagi beli' adalah tanda klasik bubble." },
            { t: "card", title: "Crash: jatuh tiba-tiba", art: "trending-down", text: ["Naiknya bisa bertahun-tahun, jatuhnya bisa dalam sehari. Itu namanya crash."], list: [["trending-down", "Amerika, 1987", "Harga saham turun 22,6 persen dalam sehari, di hari yang dijuluki Black Monday."], ["landmark", "Seluruh dunia, 2008", "Bank besar Lehman Brothers bangkrut dan semua panik. Bursa di Jakarta sempat berhenti tiga hari."]], see: "Black Monday", anim: "crash" },
            { t: "tf", q: "Saat Black Monday 1987, bursa Amerika jatuh sekitar 22 persen dalam sehari.", a: true, why: "Sampai sekarang itu rekor penurunan harian terbesar Dow Jones." },
            { t: "order", q: "Saat pasar jatuh. Urutkan dari yang paling lama", items: ["Tulip mania pecah di Belanda", "Black Monday", "Lehman Brothers bangkrut"], why: "Tulip 1637, Black Monday 1987, Lehman Brothers 2008. Ketiganya didahului harga yang naik jauh lebih cepat dari nilainya." }
          ]
        },
        {
          id: "u5l3", title: "Cara investor legendaris berpikir", icon: "trophy",
          steps: [
            { t: "card", title: "Beli di bawah nilainya", art: "scale", text: ["Tahun 1934, Benjamin Graham menulis buku tentang cara memilih saham. Caranya cuma dua langkah:"], list: [["calculator", "Hitung nilainya", "Berapa harga yang pantas untuk perusahaan ini?"], ["tag", "Beli jauh di bawahnya", "Kalau belum murah, tunggu."]], num: true, tip: "Jarak antara nilai dan harga namanya margin keamanan. Seperti bantal, kalau hitunganmu ternyata salah.", see: "Graham dan Dodd menerbitkan Security Analysis", anim: "aman" },
            { t: "pick", q: "Apa itu margin keamanan?", opts: ["Membeli jauh lebih murah dari nilai sebenarnya", "Menyimpan uang di bawah kasur", "Membeli saham yang naiknya paling cepat"], why: "Kalau hitunganmu sedikit salah, kamu belum tentu rugi." },
            { t: "card", title: "Hasilnya ditanam lagi", art: "sprout", text: ["Masih ingat bunga berbunga? Nama Inggrisnya compound interest. Hasil yang tidak diambil ikut menghasilkan."], calc: { h: "Rp10 juta tumbuh 10 persen setahun", rows: [["Awal", "Rp10 juta"], ["Setelah 10 tahun", "± Rp26 juta", "up"], ["Setelah 20 tahun", "± Rp67 juta", "up good"]], note: "Sepuluh tahun kedua menambah jauh lebih banyak. Yang bekerja adalah waktu." }, anim: "bunga" },
            { t: "pick", q: "Rp10 juta tumbuh 10 persen setahun dan hasilnya selalu ditanam lagi. Setelah 20 tahun kira-kira jadi...", opts: ["Rp67 juta", "Rp30 juta", "Rp20 juta"], why: "Tanpa compound interest hanya Rp30 juta. Dengan hasil yang ditanam lagi, jadi sekitar Rp67 juta." },
            { t: "card", title: "Murah dan sabar", art: "hourglass", text: ["Dua cerita yang terkenal:"], list: [["chart-pie", "John Bogle, 1976", "Ia membuat dana yang membeli ratusan saham besar sekaligus, biayanya sangat murah. Namanya index fund."], ["trophy", "Taruhan Warren Buffett", "Ia bertaruh index fund akan mengalahkan dana ahli yang mahal selama 10 tahun. Ia menang."]], see: "Buffett memenangi taruhan melawan hedge fund", anim: "biayakecil" },
            { t: "tf", q: "Dalam taruhan sepuluh tahun itu, index fund yang murah kalah.", a: false, why: "Index fund-nya menang jauh. Biaya yang mahal memakan hasil lawannya dari tahun ke tahun." },
            { t: "blank", q: "\"Takutlah saat orang lain ___, dan serakahlah saat orang lain takut.\"", opts: ["serakah", "tidur", "menabung"], why: "Kata Buffett. Artinya: hati-hati saat semua orang terlalu senang, dan lihat baik-baik saat semua orang panik." },
            { t: "order", q: "Cara investor legendaris berpikir. Urutkan dari yang paling lama", items: ["Graham dan Dodd menerbitkan Security Analysis", "Bogle meluncurkan index fund pertama", "Buffett memenangi taruhan melawan hedge fund"], why: "Security Analysis 1934, index fund pertama 1976, taruhan Buffett selesai 2017. Ketiganya mengajarkan hal serupa: beli murah, biaya rendah, dan sabar." }
          ]
        }
      ]
    },
    {
      id: "u6", title: "Public Finance", icon: "wallet",
      desc: "Dari mana negara dapat uang, ke mana uangnya pergi, dan kenapa minyak penting.",
      lessons: [
        {
          id: "u6l1", title: "APBN dan subsidi", icon: "receipt",
          steps: [
            { t: "card", title: "Buku catatan uang negara", art: "receipt", text: ["Tiap tahun negara membuat rencana uang masuk dan uang keluar. Namanya APBN."], vs: { a: ["trending-up", "Uang masuk", "Paling banyak dari pajak."], b: ["trending-down", "Uang keluar", "Gaji guru dan pegawai, sekolah, jalan, subsidi, bunga utang."] }, tip: "Kalau yang keluar lebih banyak, namanya defisit. Kurangnya ditutup dengan utang.", anim: "apbn" },
            { t: "pick", q: "Sumber pemasukan terbesar APBN adalah...", opts: ["Pajak", "Pinjaman dari IMF", "Mencetak uang"], why: "Sebagian besar pemasukan negara berasal dari pajak yang dibayar warga dan perusahaan." },
            { t: "pick", q: "Belanja negara lebih besar daripada pemasukannya disebut...", opts: ["Defisit", "Surplus", "Inflasi"], why: "Surplus kebalikannya: pemasukan lebih besar dari belanja." },
            { t: "card", title: "Subsidi: negara ikut membayar", art: "fuel", text: ["Bensin bisa murah karena negara membayar sebagian harganya. Namanya subsidi. Murah untukmu, tapi mahal untuk negara."], calc: { h: "Tahun 2022", rows: [["Dibayar negara untuk bensin dan listrik", "lebih dari Rp500 triliun", "bad"], ["Harga Pertalite, bensin yang disubsidi", "Rp7.650 per liter"], ["Sesudah dinaikkan", "Rp10.000 per liter", "up"]] }, see: "Harga BBM subsidi naik 2022", anim: "subsidi" },
            { t: "tf", q: "Subsidi membuat bensin lebih murah, tapi uang negara yang dipakai jadi banyak.", a: true, why: "Selisih harganya dibayar negara, dan sebagian besar uang negara berasal dari pajak." },
            { t: "blank", q: "Pada September 2022, Pertalite naik dari Rp7.650 menjadi Rp___ per liter.", opts: ["10.000", "8.000", "15.000"], why: "Kenaikan itu ikut mendorong inflasi Indonesia ke sekitar 6 persen." }
          ]
        },
        {
          id: "u6l4", title: "Obligasi: catatan utang", icon: "file-text",
          steps: [
            { t: "card", title: "Catatan utang antar teman", art: "file-text", lead: "Saat teman meminjam uang, kamu bisa minta catatan: aku utang kepadamu.", text: [], flow: { h: "Temanmu pinjam Rp50.000", s: [["banknote", "Kamu memberi Rp50.000."], ["file-text", "Temanmu menulis: aku utang Rp50.000, kubayar bulan depan.", "key"], ["circle-check", "Bulan depan uangmu kembali.", "good"]] }, anim: "iou" },
            { t: "pick", q: "Temanmu menulis: aku utang kepadamu. Siapa yang harus membayar?", opts: ["Temanmu, yang menulis", "Kamu, yang memegang catatannya", "Tidak ada"], why: "Yang menulis yang berutang. Kamu yang memegang catatannya akan dibayar." },
            { t: "card", title: "Negara juga meminjam", art: "landmark", lead: "Kadang negara butuh uang yang terlalu besar untuk dipinjam dari satu orang.", text: [], flow: { h: "Negara butuh Rp1 triliun", s: [["user", "Satu orang tidak sanggup meminjamkan semuanya."], ["file-text", "Utangnya dibagi jadi 1 juta catatan. Satu catatan Rp1 juta.", "key"], ["users", "Banyak orang bisa ikut meminjamkan sedikit.", "good"]] }, tip: "Catatan utang seperti itu namanya obligasi.", anim: "pecah" },
            { t: "pick", q: "Kenapa utang negara dibagi jadi banyak catatan kecil?", opts: ["Supaya banyak orang bisa ikut meminjamkan", "Supaya utangnya tidak perlu dibayar", "Supaya kertasnya habis"], why: "Rp1 triliun terlalu berat untuk satu orang. Dibagi ke banyak orang, jadi ringan." },
            { t: "card", title: "Kenapa namanya begitu?", art: "link", lead: "Karena yang berutang terikat janji untuk membayar.", text: [], list: [["link", "Bond", "Kata Inggris yang artinya ikatan."], ["file-text", "Obligasi", "Dari kata Latin yang artinya mengikat."]], anim: "ikat" },
            { t: "blank", q: "Orang yang berutang ___ janji untuk membayar.", opts: ["terikat", "lupa", "bosan"], why: "Karena itu namanya bond, artinya ikatan." },
            { t: "card", title: "Tiga hal di setiap obligasi", art: "calendar", lead: "Contoh: kamu meminjamkan Rp1 juta ke negara selama 3 tahun.", text: [], calc: { h: "Obligasi Rp1 juta, 3 tahun", rows: [["Uang yang kamu pinjamkan (pokok)", "Rp1 juta"], ["Bunga tiap tahun (kupon)", "Rp60.000", "good"], ["Hari uangmu kembali (jatuh tempo)", "akhir tahun ke-3", "sum"]] }, tip: "Dulu kupon benar-benar kertas yang digunting, lalu ditukar dengan uang.", anim: "tempo" },
            { t: "match", q: "Pasangkan dengan artinya", pairs: [["Obligasi", "Catatan utang negara atau perusahaan"], ["Pokok", "Uang yang kamu pinjamkan"], ["Kupon", "Bunga yang kamu terima"], ["Jatuh tempo", "Hari uangmu kembali"]], why: "Kamu meminjamkan pokoknya, menerima kupon, lalu pokoknya kembali." }
          ]
        },
        {
          id: "u6l2", title: "Saat negara berutang", icon: "hand-coins",
          steps: [
            { t: "card", title: "Negara juga berutang", art: "landmark", lead: "Belanja negara kadang lebih besar dari uang yang masuk. Kurangnya ditutup dengan utang.", text: [], flow: { s: [["trending-down", "Uangnya kurang. Ini disebut defisit."], ["file-text", "Negara menjual obligasi. Di Indonesia namanya SBN, Surat Berharga Negara.", "key"], ["users", "Yang membeli: bank, perusahaan, dan warga biasa."], ["repeat", "Negara membayar bunganya rutin, namanya kupon. Lalu uangnya dikembalikan.", "good"]] }, anim: "obligasi" },
            { t: "pick", q: "Membeli obligasi negara artinya...", opts: ["Meminjamkan uang ke negara", "Memiliki sebagian negara", "Membayar pajak lebih awal"], why: "Negara berutang kepadamu, dan membayar bunganya." },
            { t: "card", title: "Kalau tidak sanggup membayar", art: "triangle-alert", text: ["Itu namanya gagal bayar. Dua cerita dari Indonesia:"], list: [["fuel", "Pertamina, 1975", "Perusahaan minyak negara ini berutang sekitar 10,5 miliar dolar. Karena tidak sanggup, negara yang menanggung."], ["landmark", "Menolong bank, 1999", "Negara berutang sekitar Rp430 triliun untuk menyelamatkan bank. Bunganya dibayar dari pajak selama puluhan tahun."]], see: "Krisis utang Pertamina", anim: "talangan" },
            { t: "tf", q: "Utang untuk menolong bank tahun 1999 dibayar dari pajak selama puluhan tahun.", a: true, why: "Bebannya diperkirakan terasa sampai 2033, walaupun bank-banknya sudah lama dijual." },
            { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Defisit", "Belanja lebih besar dari pemasukan"], ["SBN", "Obligasi negara Indonesia"], ["Kupon", "Bunga yang dibayar rutin"], ["Gagal bayar", "Utang tidak sanggup dibayar"]], why: "Defisit ditutup dengan menjual SBN. Selama kupon dan pokoknya sanggup dibayar, utang belum jadi masalah." },
            { t: "order", q: "Saat utang menjadi masalah. Urutkan dari yang paling lama", items: ["Krisis utang Pertamina", "Obligasi rekap perbankan diterbitkan", "Krisis utang Yunani"], why: "Krisis utang Pertamina 1975, obligasi rekap 1999, krisis utang Yunani 2010." }
          ]
        },
        {
          id: "u6l3", title: "Hidup dari hasil bumi", icon: "fuel",
          steps: [
            { t: "card", title: "Tiba-tiba banyak uang", art: "fuel", text: ["Tahun 1973, negara-negara Arab berhenti menjual minyak ke Amerika dan sekutunya. Ini disebut embargo."], flow: { s: [["fuel", "Minyak jadi langka.", "key"], ["trending-up", "Harganya naik sekitar empat kali lipat."], ["coins", "Waktu itu Indonesia banyak menjual minyak. Uangnya mendadak banyak.", "good"], ["school", "Uangnya dipakai membangun sekolah dan puskesmas.", "good"]] }, see: "Embargo minyak 1973", anim: "bonanza" },
            { t: "pick", q: "Kenapa embargo minyak 1973 menguntungkan Indonesia?", opts: ["Indonesia pengekspor minyak, jadi harga tinggi menambah pemasukan", "Indonesia bisa membeli minyak dengan murah", "Indonesia ikut melakukan embargo"], why: "Penjual diuntungkan saat harga naik, dan Indonesia waktu itu penjual minyak." },
            { t: "card", title: "Lalu harganya jatuh", art: "trending-down", text: [], flow: { s: [["trending-down", "1986: harga minyak jatuh ke bawah 10 dolar per barel, sekitar 159 liter.", "bad"], ["receipt", "Sekitar 70 persen uang negara datang dari minyak dan gas. Langsung terasa.", "bad"], ["ship", "Sejak itu Indonesia menjual barang lain juga, seperti baju dan sepatu.", "key"]] }, tip: "Kalau hidup dari satu barang saja, kamu ikut naik turun bersama harganya.", see: "Harga minyak anjlok 1986", anim: "komoditas" },
            { t: "tf", q: "Tahun 1986 harga minyak jatuh, dan uang negara Indonesia ikut terpukul.", a: true, why: "Saat itu sekitar 70 persen uang negara datang dari minyak dan gas." },
            { t: "pick", q: "Sebuah negara hidup dari satu barang saja, misalnya minyak. Apa risikonya?", opts: ["Saat harganya jatuh, seluruh negara ikut susah", "Tidak ada risikonya", "Harga-harga di sana tidak pernah naik"], why: "Saat harganya tinggi negara makmur. Saat jatuh, uang negara langsung berkurang." },
            { t: "order", q: "Indonesia dan minyak. Urutkan dari yang paling lama", items: ["Sumur minyak Telaga Said", "Embargo minyak 1973", "Harga minyak anjlok 1986", "Harga BBM subsidi naik 2022"], why: "Sumur Telaga Said di Sumatra Utara 1885, embargo minyak 1973, harga minyak anjlok 1986, harga BBM subsidi naik 2022. Harga minyak dunia selalu ikut menentukan anggaran Indonesia." }
          ]
        }
      ]
    },
    {
      id: "u7", title: "Crises", icon: "siren",
      desc: "Tiga krisis besar yang dirasakan Indonesia: 1998, 2008, dan Covid. Pemicunya beda, polanya mirip.",
      lessons: [
        {
          id: "u7l1", title: "Krisis 1998", icon: "flame",
          steps: [
            { t: "card", title: "Utang yang terasa aman", lead: "Sebelum 1997, bunga pinjaman dolar lebih murah daripada rupiah. Harga dolar dijaga hampir tetap, jadi terasa aman.", art: "circle-dollar-sign", text: [], flow: { s: [["landmark", "Juli 1997: Thailand kehabisan dolar. Uangnya, baht, jatuh.", "key"], ["users-round", "Orang yang menaruh uang di Asia jadi takut.", "bad"], ["plane", "Mereka menarik uangnya, dari Indonesia juga.", "bad"]] }, see: "Krisis Asia dimulai di Thailand", anim: "utangdolar" },
            { t: "pick", q: "Kenapa utang dolar jadi bom waktu saat rupiah jatuh?", opts: ["Cicilannya dalam rupiah membengkak berlipat-lipat", "Bunganya otomatis jadi nol", "Utangnya dihapus oleh bank"], why: "Utang 1 juta dolar setara Rp2,4 miliar saat kurs Rp2.400, tapi jadi Rp16 miliar saat kurs Rp16.000." },
            { t: "card", title: "Dari dolar ke bank", art: "landmark", text: [], flow: { s: [["trending-down", "Agustus 1997: rupiah tidak dijaga lagi. Satu dolar, dari sekitar Rp2.400, akhirnya di atas Rp16.000.", "bad"], ["lock", "November 1997: 16 bank ditutup.", "bad"], ["users-round", "Belum ada yang menjamin tabungan. Orang di bank lain ikut panik.", "bad"], ["landmark", "Bank Indonesia memberi pinjaman darurat sekitar Rp144,5 triliun, bernama BLBI.", "key"]] }, see: "16 bank dilikuidasi", anim: "rush" },
            { t: "tf", q: "Penutupan 16 bank pada 1997 menenangkan nasabah.", a: false, why: "Sebaliknya. Tabungan belum ada yang menjamin, jadi orang takut banknya ditutup berikutnya." },
            { t: "blank", q: "Pinjaman darurat Bank Indonesia untuk bank yang kehabisan uang saat krisis disebut ___.", opts: ["BLBI", "QRIS", "LPS"], why: "Jumlahnya sekitar Rp144,5 triliun. Banyak yang dipakai pemilik bank untuk usahanya sendiri." },
            { t: "order", q: "Krisis 1997–98, bulan demi bulan. Urutkan dari yang paling lama", items: ["Krisis Asia dimulai di Thailand", "Rupiah dilepas mengambang", "16 bank dilikuidasi", "Soeharto menandatangani kesepakatan IMF"], why: "Thailand Juli 1997, rupiah dilepas Agustus, 16 bank ditutup November, kesepakatan IMF Januari 1998. Semuanya terjadi dalam tujuh bulan." }
          ]
        },
        {
          id: "u7l2", title: "Krisis 2008", icon: "heart-crack",
          steps: [
            { t: "card", title: "Pinjaman rumah yang dibungkus", art: "house", text: [], flow: { s: [["house", "Bank di Amerika meminjami orang yang susah membayar. Pinjaman ini disebut subprime.", "key"], ["package", "Ribuan pinjaman dibungkus jadi surat berharga, lalu dijual ke bank di seluruh dunia."], ["trending-down", "Harga rumah turun, banyak yang berhenti membayar. Bungkusannya jatuh nilainya.", "bad"], ["landmark", "September 2008: bank besar Lehman Brothers bangkrut. Bank takut saling meminjami.", "bad"]] }, see: "Lehman Brothers bangkrut", anim: "bungkus" },
            { t: "pick", q: "Apa pemicu utama krisis 2008?", opts: ["Kredit rumah berisiko tinggi di Amerika", "Harga minyak naik", "Perang dagang"], why: "Kreditnya dikemas jadi surat berharga sehingga kerugiannya menyebar ke bank-bank di banyak negara." },
            { t: "card", title: "Indonesia ikut goyah", lead: "Oktober 2008, jual beli saham di Jakarta sampai dihentikan tiga hari.", art: "flag", text: ["Tapi kali ini orang tidak berebut mengambil tabungan. Kenapa?"], vs: { a: ["users-round", "1997", "Tabungan belum ada yang menjamin."], b: ["shield-check", "2008", "Sudah ada LPS yang menjamin."] }, post: ["Satu bank, Bank Century, tetap harus diselamatkan negara. Biayanya membengkak dan jadi ribut bertahun-tahun."], see: "Bank Century diselamatkan", anim: "guncang" },
            { t: "tf", q: "Saat krisis 2008, simpanan di bank Indonesia sudah dijamin LPS.", a: true, why: "LPS mulai menjamin simpanan pada 2005, pelajaran langsung dari krisis 1998." },
            { t: "match", q: "Pasangkan krisis dengan pemicunya", pairs: [["1998", "Utang dolar dan kurs yang jebol"], ["2008", "Kredit rumah subprime di Amerika"], ["2020", "Pandemi dan pembatasan sosial"]], why: "Pemicunya berbeda, tapi polanya sama: guncangan menyebar lewat utang dan kepanikan." },
            { t: "order", q: "Indonesia di sekitar krisis 2008. Urutkan dari yang paling lama", items: ["LPS mulai menjamin simpanan", "Lehman Brothers bangkrut", "Bank Century diselamatkan"], why: "LPS 2005, Lehman Brothers September 2008, Bank Century diselamatkan November 2008." }
          ]
        },
        {
          id: "u7l3", title: "Krisis Covid", icon: "triangle-alert",
          steps: [
            { t: "card", title: "Tiba-tiba direm", art: "triangle-alert", text: ["Maret 2020, WHO, badan kesehatan dunia, menyatakan pandemi. Toko, kantor, dan perjalanan berhenti hampir bersamaan."], tip: "Krisis 1998 dan 2008 mulai dari utang dan bank. Yang ini mulai dari orang yang harus tinggal di rumah.", see: "WHO menyatakan pandemi COVID-19", anim: "lockdown" },
            { t: "pick", q: "Apa yang membedakan krisis Covid dari krisis 1998 dan 2008?", opts: ["Pemicunya bukan sistem keuangan, tapi kegiatan yang berhenti", "Tidak ada yang kehilangan pekerjaan", "Hanya terjadi di Indonesia"], why: "Bank relatif sehat. Yang berhenti adalah belanja, kerja, dan perjalanan." },
            { t: "card", title: "Ekonomi mengecil", art: "trending-down", text: ["Dua kuartal mengecil berturut-turut namanya resesi. Di Indonesia, ini yang pertama sejak 1998."], calc: { h: "Indonesia, 2020", rows: [["April sampai Juni", "−5,32%", "down bad"], ["Juli sampai September", "−3,49%", "down bad"]], note: "Dibandingkan bulan yang sama setahun sebelumnya." }, post: ["Negara menambah belanja untuk menolong orang. Bank Indonesia menurunkan bunga supaya meminjam lebih murah."], see: "Indonesia resmi resesi", anim: "siklus" },
            { t: "blank", q: "Ekonomi yang menyusut dua kuartal berturut-turut disebut ___.", opts: ["resesi", "inflasi", "devaluasi"], why: "Itu definisi yang paling sering dipakai. Indonesia resmi resesi pada November 2020." },
            { t: "tf", q: "Saat krisis, bank sentral biasanya memangkas suku bunga supaya pinjaman lebih murah.", a: true, why: "Bunga murah mendorong orang dan perusahaan tetap meminjam dan berbelanja." },
            { t: "pick", q: "Apa yang sama dari ketiga krisis: 1998, 2008, dan 2020?", opts: ["Rasa takut menyebar sangat cepat", "Harga-harga turun selamanya", "Hanya orang kaya yang kena"], why: "Begitu takut, orang menarik uang atau berhenti belanja bersamaan. Keadaannya jadi lebih buruk." }
          ]
        }
      ]
    },
    {
      id: "u8", title: "Debt & Default", icon: "scale",
      desc: "Kenapa negara dan perusahaan bisa gagal bayar, dan apa hubungannya dengan suku bunga.",
      lessons: [
        {
          id: "u8l1", title: "Negara yang gagal bayar", icon: "landmark",
          steps: [
            { t: "card", title: "Negara pun bisa kehabisan uang", art: "landmark", text: ["Kalau uang yang masuk anjlok atau bunganya melonjak, negara bisa berhenti membayar utangnya. Ini namanya gagal bayar, atau default."], flow: { s: [["flag", "1982: Meksiko mengumumkan tidak sanggup membayar.", "bad"], ["flag", "Brasil, Argentina, dan banyak negara lain menyusul.", "bad"], ["hourglass", "Sepuluh tahun itu begitu susah, sampai disebut \"dekade yang hilang\" di Amerika Latin.", "key"]] }, see: "Krisis utang Amerika Latin", anim: "default" },
            { t: "pick", q: "Gagal bayar artinya...", opts: ["Peminjam berhenti membayar utang sesuai janji", "Utang dibayar lebih cepat", "Bunga dipotong setengah"], why: "Pemberi pinjaman tidak menerima bunga atau pokok sesuai jadwal." },
            { t: "card", title: "Kalau utangnya dolar", art: "circle-dollar-sign", text: ["Negara bisa mencetak uangnya sendiri, tapi tidak bisa mencetak dolar."], flow: { h: "Argentina", s: [["lock", "Uangnya dijaga tetap: 1 peso sama dengan 1 dolar.", "key"], ["heart-crack", "Akhir 2001: gagal bayar sekitar 93 miliar dolar, terbesar saat itu.", "bad"], ["trending-down", "Tidak lama kemudian, uangnya tidak bisa dijaga lagi.", "bad"]] }, post: ["Rusia berhenti membayar tahun 1998, saat harga minyaknya jatuh. Yunani kesulitan sejak 2010, sesudah ketahuan kekurangan uangnya jauh lebih besar dari laporannya."], see: "Argentina gagal bayar utang", anim: "utangdolar" },
            { t: "tf", q: "Yunani, negara di Eropa, juga pernah kesulitan membayar utangnya.", a: true, why: "Tahun 2010 Yunani butuh pinjaman darurat 110 miliar euro. Tahun 2015 sempat telat membayar ke IMF." },
            { t: "match", q: "Pasangkan negara dengan ceritanya", pairs: [["Meksiko", "Memulai krisis utang tahun 1982"], ["Rusia", "Berhenti membayar tahun 1998 saat harga minyak jatuh"], ["Argentina", "Uangnya tidak bisa lagi dijaga 1 banding 1 dengan dolar"], ["Yunani", "Kekurangan uangnya jauh lebih besar dari laporannya"]], why: "Sebabnya beda-beda, akhirnya sama: tidak sanggup membayar." },
            { t: "order", q: "Negara yang gagal bayar. Urutkan dari yang paling lama", items: ["Krisis utang Amerika Latin", "Rusia gagal bayar utang", "Argentina gagal bayar utang", "Krisis utang Yunani"], why: "Amerika Latin 1982, Rusia 1998, Argentina 2001, Yunani 2010." }
          ]
        },
        {
          id: "u8l2", title: "Perusahaan yang kebanyakan utang", icon: "building-2",
          steps: [
            { t: "card", title: "Cepat besar karena utang", lead: "Dengan uang sendiri, membangun pabrik bisa lama sekali. Dengan utang, bisa sekarang.", art: "hand-coins", text: [], flow: { h: "Asia Pulp & Paper (APP)", s: [["factory", "Perusahaan kertas milik Grup Sinar Mas ini membangun pabrik raksasa dengan utang dolar.", "key"], ["trending-down", "Krisis 1998 datang.", "bad"], ["heart-crack", "APP berhenti membayar utang sekitar 13,9 miliar dolar.", "bad"]] }, see: "Asia Pulp & Paper berhenti membayar utang", anim: "kaca" },
            { t: "pick", q: "Kenapa utang dolar berbahaya bagi perusahaan yang pendapatannya rupiah?", opts: ["Kalau rupiah jatuh, cicilannya membengkak sementara pendapatannya tetap", "Karena bunga dolar selalu lebih tinggi", "Karena dolar dilarang di Indonesia"], why: "Pendapatan dalam rupiah, kewajiban dalam dolar. Kurs jatuh berarti beban naik tanpa pendapatan ikut naik." },
            { t: "card", title: "Jatuhnya Evergrande", art: "building-2", text: ["Evergrande dulu salah satu pembangun rumah terbesar di Tiongkok."], flow: { s: [["building-2", "Utang lama dibayar dengan utang baru.", "key"], ["gavel", "2020: pemerintah membatasi utang para pembangun rumah."], ["heart-crack", "Evergrande tidak bisa meminjam lagi, lalu jatuh. Utangnya sekitar 300 miliar dolar.", "bad"], ["pickaxe", "Rumah baru berkurang. Nikel dan batu bara dari Indonesia ikut kurang laku.", "bad"]] }, see: "Evergrande gagal bayar", anim: "evergrande" },
            { t: "tf", q: "Perusahaan yang untung di atas kertas tetap bisa bangkrut kalau tidak punya uang tunai untuk membayar utangnya.", a: true, why: "Banyak perusahaan bangkrut karena kehabisan uang tunai, bukan cuma karena rugi." },
            { t: "blank", q: "Saat Pertamina gagal membayar utangnya pada 1975, yang akhirnya menanggung adalah ___.", opts: ["negara", "bank asing", "karyawannya"], why: "Utangnya sekitar 10,5 miliar dolar, dan pemerintah mengambil alih pembayarannya." },
            { t: "order", q: "Perusahaan yang terlilit utang. Urutkan dari yang paling lama", items: ["Krisis utang Pertamina", "Asia Pulp & Paper berhenti membayar utang", "Evergrande gagal bayar"], why: "Pertamina 1975, Asia Pulp & Paper 2001, Evergrande 2021. Ketiganya tumbuh cepat dengan utang besar." }
          ]
        },
        {
          id: "u8l3", title: "Bunga naik, obligasi turun", icon: "percent",
          steps: [
            { t: "card", title: "Jungkat-jungkit", art: "arrow-up-down", text: ["Kamu punya obligasi berbunga 3 persen. Lalu bunga di mana-mana naik:"], vs: { a: ["receipt", "Obligasimu", "Bunganya tetap 3 persen."], b: ["sparkles", "Obligasi baru", "Bunganya 5 persen."] }, post: ["Siapa yang mau membeli punyamu dengan harga penuh? Harganya harus turun."], tip: "Bunga naik, harga obligasi lama turun. Bunga turun, harganya naik.", anim: "jungkat" },
            { t: "pick", q: "Suku bunga naik tajam. Apa yang terjadi pada harga obligasi lama?", opts: ["Turun", "Naik", "Tidak berubah"], why: "Obligasi lama kalah menarik dibanding obligasi baru yang bunganya lebih tinggi." },
            { t: "card", title: "Silicon Valley Bank", art: "landmark", text: ["Bank di Amerika ini jatuh bukan karena peminjamnya nakal, tapi karena bunga naik."], flow: { s: [["receipt", "Saat bunga hampir nol, bank ini membeli banyak obligasi jangka panjang."], ["percent", "2022: bunga naik cepat sekali.", "key"], ["trending-down", "Harga obligasinya turun.", "bad"], ["smartphone", "2023: kabar ruginya menyebar lewat HP. Nasabah menarik 42 miliar dolar dalam sehari, dan banknya jatuh.", "bad"]] }, see: "Silicon Valley Bank runtuh", anim: "rush" },
            { t: "tf", q: "Obligasi pemerintah Amerika aman dari gagal bayar, jadi harganya tidak mungkin turun.", a: false, why: "Gagal bayar dan turun harga adalah dua risiko berbeda. Obligasi yang aman pun turun harganya saat bunga naik." },
            { t: "card", title: "Lunas lebih cepat", art: "badge-check", text: ["Ada lembaga yang meminjami negara yang sedang susah. Namanya IMF. Tapi pinjamannya datang dengan syarat."], post: ["Tahun 2006, Indonesia melunasi sisa utangnya sekitar 3,2 miliar dolar. Empat tahun lebih cepat dari jadwal."], see: "Indonesia melunasi utang IMF", anim: "lunas" },
            { t: "order", q: "Dari IMF sampai SVB. Urutkan dari yang paling lama", items: ["Soeharto menandatangani kesepakatan IMF", "Indonesia melunasi utang IMF", "The Fed menaikkan bunga tercepat dalam 40 tahun", "Silicon Valley Bank runtuh"], why: "Kesepakatan IMF 1998, utang IMF lunas 2006, The Fed menaikkan bunga 2022, Silicon Valley Bank runtuh 2023." }
          ]
        }
      ]
    },
    {
      id: "u9", title: "Commodities", icon: "pickaxe",
      desc: "Sawit, batu bara, dan nikel: kekayaan alam Indonesia dan rebutan untungnya.",
      lessons: [
        {
          id: "u9l1", title: "Sawit", icon: "droplets",
          steps: [
            { t: "card", title: "Penghasil terbesar di dunia", art: "droplets", text: ["Sebagian besar minyak sawit dunia dibuat di Indonesia dan Malaysia. Minyak mentahnya disebut CPO. Diolah jadi:"], list: [["droplets", "Minyak goreng"], ["sparkles", "Sabun"], ["package", "Margarin"], ["fuel", "Bahan bakar"]], post: ["Penjual minyak sawit terbesar di dunia adalah Wilmar. Didirikan tahun 1991 oleh Martua Sitorus dan Kuok Khoon Hong."], see: "Wilmar didirikan", anim: "sawit" },
            { t: "pick", q: "CPO adalah...", opts: ["Minyak sawit mentah", "Merek minyak goreng", "Kantor pengawas sawit"], why: "CPO singkatan dari crude palm oil: minyak sawit yang belum diolah." },
            { t: "card", title: "Kok bisa langka?", art: "droplets", text: [], flow: { s: [["trending-up", "2022: perang di Ukraina. Harga minyak sawit dunia melonjak.", "key"], ["ship", "Menjual ke luar negeri jadi lebih untung.", "bad"], ["package", "Di sini, minyak goreng langka dan mahal.", "bad"], ["lock", "Pemerintah melarang ekspornya hampir sebulan."], ["gavel", "Belakangan terbukti ada korupsi izin ekspor. Beberapa perusahaan dihukum membayar triliunan rupiah."]] }, see: "Larangan ekspor minyak goreng dan CPO", anim: "mengalir" },
            { t: "tf", q: "Karena Indonesia penghasil sawit terbesar di dunia, harga minyak goreng di sini tidak ikut harga dunia.", a: false, why: "Penjual bisa memilih menjual ke luar negeri. Jadi harga di sini ikut tertarik ke harga dunia." },
            { t: "card", title: "Sawit untuk truk", art: "fuel", text: ["Truk dan bus memakai solar. Sejak 2020, solar di Indonesia wajib dicampur bahan bakar dari sawit, namanya biodiesel. Campurannya makin banyak:"], list: [["fuel", "B30", "30 persen dari sawit, sejak 2020."], ["fuel", "B40", "40 persen, sejak 2025."], ["fuel", "B50", "Separuhnya dari sawit, sejak Juli 2026."]], tip: "Tujuannya supaya tidak terlalu banyak membeli solar dari luar negeri.", see: "Mandatori biodiesel B30", anim: "biodiesel" },
            { t: "blank", q: "Solar yang dicampur 30 persen biodiesel sawit disebut ___.", opts: ["B30", "CPO30", "Pertalite"], why: "Angka di belakang B menunjukkan persentase biodieselnya." }
          ]
        },
        {
          id: "u9l2", title: "Batu bara", icon: "factory",
          steps: [
            { t: "card", title: "Asia butuh listrik", art: "factory", text: ["Pabrik dan pembangkit listrik di Tiongkok dan India butuh batu bara banyak sekali. Indonesia salah satu penjual terbesarnya."], post: ["Tahun 2003, Grup Bakrie membeli tambang Kaltim Prima Coal di Kalimantan dari dua perusahaan asing."], see: "Bakrie membeli Kaltim Prima Coal", anim: "tarik" },
            { t: "pick", q: "Siapa pembeli utama batu bara Indonesia?", opts: ["Negara-negara Asia seperti Tiongkok dan India", "Negara-negara Eropa Utara", "Amerika Selatan"], why: "Pertumbuhan pabrik dan pembangkit listrik di Asia yang membuat permintaan melonjak." },
            { t: "card", title: "Waktunya pas", art: "landmark", text: ["Kapan kamu menjual sangat menentukan."], flow: { s: [["trending-up", "Juli 2008: harga batu bara sedang tinggi. Adaro menjual sahamnya untuk pertama kali dan dapat sekitar Rp12,3 triliun. Waktu itu IPO terbesar di Indonesia.", "good"], ["trending-down", "Dua bulan kemudian krisis besar datang, dan harga batu bara ikut jatuh.", "bad"]] }, see: "IPO Adaro Energy", anim: "saham" },
            { t: "card", title: "Dijual ke luar atau ke PLN?", art: "zap", text: ["PLN, perusahaan listrik negara, membeli batu bara dengan harga yang dibatasi. Di luar negeri bisa lebih mahal."], flow: { s: [["trending-up", "Akhir 2021: harga batu bara dunia melonjak.", "key"], ["ship", "Perusahaan tambang lebih suka menjual ke luar.", "bad"], ["zap", "Persediaan untuk listrik di sini menipis.", "bad"], ["lock", "Januari 2022: ekspornya dilarang sebulan."]] }, see: "Larangan ekspor batu bara sebulan", tip: "Sebagian batu bara memang wajib dijual di dalam negeri. Aturannya bernama DMO.", anim: "dmo" },
            { t: "tf", q: "Kewajiban pasokan dalam negeri (DMO) mengharuskan penambang menjual sebagian batu bara ke dalam negeri.", a: true, why: "Tujuannya agar pembangkit listrik dalam negeri tidak kekurangan saat harga dunia sedang tinggi." },
            { t: "order", q: "Batu bara Indonesia. Urutkan dari yang paling lama", items: ["Bakrie membeli Kaltim Prima Coal", "IPO Adaro Energy", "Larangan ekspor batu bara sebulan"], why: "Bakrie membeli Kaltim Prima Coal 2003, IPO Adaro 2008, larangan ekspor batu bara sebulan 2022." }
          ]
        },
        {
          id: "u9l3", title: "Nikel dan hilirisasi", icon: "ship",
          steps: [
            { t: "card", title: "Jangan dijual mentah", art: "pickaxe", text: ["Batu tambang yang mentah harganya murah. Sesudah diolah, harganya bisa berkali-kali lipat.", "Jadi tahun 2009 dibuat undang-undang: hasil tambang harus diolah di dalam negeri."], tip: "Mengolah dulu baru menjual, namanya hilirisasi.", see: "UU Minerba 2009", anim: "hilir" },
            { t: "pick", q: "Hilirisasi artinya...", opts: ["Mengolah bahan mentah di dalam negeri sebelum dijual", "Menjual semua tambang ke asing", "Mengurangi produksi tambang"], why: "Dari bijih menjadi logam atau bahan baterai, sehingga nilai tambahnya tinggal di dalam negeri." },
            { t: "card", title: "Nikel dilarang keluar mentah", art: "factory", text: ["Simpanan nikel terbesar di dunia ada di Indonesia. Sejak 2020, menjualnya mentah ke luar negeri dilarang penuh."], calc: { h: "Hasil jual nikel olahan per tahun", rows: [["2019", "≈ 3 miliar dolar"], ["Setelah pabriknya berdiri", "> 30 miliar dolar", "up good"]], note: "Pabrik pengolahnya disebut smelter. Kebanyakan dibangun investor dari Tiongkok, misalnya di Morowali." }, see: "Larangan ekspor bijih nikel", anim: "nikel" },
            { t: "tf", q: "Setelah diolah di dalam negeri, hasil penjualan nikel Indonesia naik jauh.", a: true, why: "Dari sekitar 3 miliar dolar setahun jadi lebih dari 30 miliar. Uni Eropa keberatan dan membawa larangan ekspornya ke WTO." },
            { t: "card", title: "Sisi buruknya", art: "triangle-alert", text: ["Tambang menghasilkan uang, tapi bisa merusak hutan dan sungai. Uangnya yang banyak juga mengundang korupsi."], ex: "Dalam kasus timah di Bangka Belitung, kerugian negara disebut Rp300 triliun. Sebagian besar dari alam yang rusak.", see: "Kasus korupsi tata niaga timah", anim: "polusi" },
            { t: "order", q: "Jalan menuju hilirisasi. Urutkan dari yang paling lama", items: ["UU Minerba 2009", "Larangan ekspor mineral mentah 2014", "Smelter nikel Morowali diresmikan", "Larangan ekspor bijih nikel"], why: "UU Minerba 2009, larangan ekspor mineral mentah 2014, smelter Morowali 2015, larangan ekspor bijih nikel 2020." }
          ]
        }
      ]
    },
    {
      id: "u10", title: "Personal Finance", icon: "piggy-bank",
      desc: "Pelajaran sejarah yang bisa langsung dipakai: dana darurat, kekuatan waktu, dan mengenali penipuan.",
      lessons: [
        {
          id: "u10l1", title: "Uang jaga-jaga", icon: "umbrella",
          steps: [
            { t: "card", title: "Payung sebelum hujan", text: ["Dana darurat adalah uang yang disimpan khusus untuk kejadian tidak terduga, misalnya:"], list: [["hospital", "Sakit"], ["wrench", "Motor atau HP rusak"], ["briefcase", "Kehilangan pekerjaan"]], tip: "Orang dewasa biasanya menyimpan cukup untuk hidup 3 sampai 6 bulan.", anim: "darurat" },
            { t: "pick", q: "Dana darurat dipakai untuk apa?", opts: ["Kejadian yang tidak terduga", "Membeli mainan baru", "Jajan setiap hari"], why: "Karena uangnya sudah siap, kamu tidak perlu berutang saat ada masalah." },
            { t: "card", title: "Harus siap kapan saja", art: "chart-line", text: ["Dana darurat dipakai justru saat keadaan sedang susah. Jadi jangan ditaruh di barang yang harganya naik turun."], ex: "Uangnya dibelikan kartu koleksi. Saat kamu sakit, harga kartunya sedang turun dan tidak ada yang mau beli.", anim: "barengan" },
            { t: "tf", q: "Uang jaga-jaga sebaiknya dibelikan barang yang harganya naik turun.", a: false, why: "Kalau harganya sedang turun saat kamu butuh, uangnya tidak cukup. Yang penting aman dan gampang diambil." },
            { t: "card", title: "Di rumah atau di bank?", art: "shield-check", text: [], anim: "bank", vs: { a: ["house", "Di rumah", "Bisa hilang, dicuri, atau terpakai untuk jajan."], b: ["landmark", "Di bank", "Lebih aman, dan bisa diambil kapan saja."] } },
            { t: "blank", q: "Uang jaga-jaga paling cocok disimpan di ___.", opts: ["bank", "saku celana", "laci sekolah"], why: "Aman, dan gampang diambil saat butuh." }
          ]
        },
        {
          id: "u10l2", title: "Waktu dan inflasi", icon: "hourglass",
          steps: [
            { t: "card", title: "Masih ingat angka 72?", lead: "72 dibagi persen setahun. Hasilnya kira-kira berapa tahun sampai uangmu jadi dua kali lipat.", art: "calculator", calc: { h: "Contoh: tumbuh 8 persen setahun", rows: [["72 : 8", "9"], ["Jadi dua kali lipat dalam", "sekitar 9 tahun", "sum"]] }, anim: "r72", text: [] },
            { t: "pick", q: "Uangmu tumbuh 6 persen setahun. Kira-kira berapa lama jadi dua kali lipat?", opts: ["12 tahun", "6 tahun", "36 tahun"], why: "72 dibagi 6 = 12 tahun." },
            { t: "card", title: "Harga barang juga begitu", art: "trending-up", text: ["Triknya bukan cuma untuk tabungan. Harga barang juga bisa dihitung."], calc: { h: "Harga naik 6 persen setahun", rows: [["72 : 6", "12"], ["Harganya dua kali lipat dalam", "sekitar 12 tahun", "sum bad"]] }, post: ["Jadi uang yang cuma disimpan di celengan, 12 tahun lagi hanya bisa membeli separuhnya."], anim: "inflasi" },
            { t: "tf", q: "Harga naik 4 persen, bunga tabunganmu 2 persen. Uangmu sekarang bisa membeli lebih sedikit.", a: true, why: "Uangmu bertambah 2 persen, tapi harga naik 4 persen. Harganya lari lebih cepat." },
            { t: "card", title: "Biaya kecil, akibatnya besar", art: "receipt", text: ["Kalau uangmu diurus orang lain, biasanya ada biayanya. 2 persen setahun kedengarannya sedikit. Lihat hasilnya:"], calc: { h: "Rp10 juta selama 30 tahun", rows: [["Tumbuh 7 persen setahun", "± Rp76 juta", "good"], ["Dipotong biaya, jadi tumbuh 5 persen", "± Rp43 juta", "bad"]], note: "Rp33 juta hilang untuk biaya." }, post: ["Karena itu John Bogle membuat reksa dana yang biayanya sangat murah, tahun 1970-an."], see: "Bogle meluncurkan index fund pertama", anim: "biayakecil" },
            { t: "blank", q: "Menurut aturan 72, inflasi 9 persen membuat harga jadi dua kali lipat dalam sekitar ___ tahun.", opts: ["8", "9", "72"], why: "72 dibagi 9 = 8 tahun." }
          ]
        },
        {
          id: "u10l3", title: "Mengenali penipu", icon: "shield-check",
          steps: [
            { t: "card", title: "Tiga kata penipu", art: "triangle-alert", text: ["Hampir semua penipuan uang menjanjikan tiga hal ini sekaligus:"], list: [["trending-up", "Untung besar"], ["badge-check", "Pasti"], ["shield-check", "Tanpa risiko"]], post: ["Kamu sudah tahu: untung besar selalu ada risikonya. Jadi janji itu tidak mungkin benar."], anim: "ponzi" },
            { t: "pick", q: "Mana kalimat yang paling mirip penipu?", opts: ["'Titip uang ke saya, pasti untung besar!'", "'Bunganya kecil, tapi aman.'", "'Usaha ini bisa rugi, pikir dulu ya.'"], why: "Orang jujur mau bilang bahwa kamu bisa rugi. Penipu bilang pasti untung." },
            { t: "card", title: "Skema Ponzi", lead: "Penipuan ini membayar orang lama pakai uang orang baru. Usahanya sendiri tidak ada.", art: "triangle-alert", text: ["Namanya dari Charles Ponzi, yang melakukannya di Amerika tahun 1920."], flow: { s: [["users", "Orang baru menyetor uang."], ["hand-coins", "Uangnya diberikan ke orang lama sebagai 'untung'.", "key"], ["trending-down", "Lama-lama tidak ada lagi orang baru.", "bad"], ["heart-crack", "Uangnya habis. Yang terakhir ikut kehilangan semuanya.", "bad"]] }, anim: "ponzi2" },
            { t: "tf", q: "Skema Ponzi bisa terlihat berhasil di awal.", a: true, why: "Orang pertama memang dibayar, jadi mereka bercerita ke teman-temannya. Itu yang membuat korbannya bertambah." },
            { t: "card", title: "Terkenal belum tentu aman", art: "badge-check", text: ["Nama besar pun bisa bermasalah:"], list: [["landmark", "Jiwasraya, 2018", "Perusahaan asuransi milik negara. Tetap saja tidak sanggup membayar janjinya tepat waktu."], ["bitcoin", "FTX, 2022", "Tempat jual beli uang digital yang dipuji orang terkenal. Ternyata uang pelanggannya dipakai diam-diam."]], see: "Jiwasraya gagal bayar polis", anim: "nama" },
            { t: "match", q: "Pasangkan dengan pelajarannya", pairs: [["Skema Ponzi", "Orang lama dibayar pakai uang orang baru"], ["FTX", "Uang pelanggan dipakai diam-diam"], ["Jiwasraya", "Nama besar pun bisa tidak sanggup membayar"]], why: "Ceritanya beda-beda, tapi pertanyaannya sama: uangku sebenarnya dipakai untuk apa?" },
            { t: "pick", q: "Ada yang mengajakmu menaruh uang. Apa yang dicek dulu?", opts: ["Apakah diawasi OJK", "Apakah iklannya lucu", "Apakah temanmu sudah ikut"], why: "Diawasi OJK belum tentu untung. Tapi kalau tidak diawasi, itu tanda bahaya besar." }
          ]
        }
      ]
    },
    {
      id: "u11", title: "Schools of Thought", icon: "library",
      desc: "Ratusan tahun perdebatan: dari mana kekayaan, kenapa harga naik, dan apa yang harus dilakukan saat krisis.",
      lessons: [
        {
          id: "u11l1", title: "Emas, tanah, atau kerja?", icon: "ship",
          steps: [
            { t: "card", title: "Jawaban 1: emas", lead: "Di zaman VOC, raja-raja Eropa berlomba menumpuk emas dan perak.", art: "coins", text: ["Pikiran ini namanya merkantilisme. Caranya:"], list: [["ship", "Jual sebanyak-banyaknya ke luar negeri"], ["lock", "Beli sesedikit mungkin dari luar"], ["flag", "Kuasai negeri lain", "Untuk mendapat bahan mentah yang murah."]], see: "Buku Thomas Mun, pegangan kaum merkantilis, terbit", anim: "merkantil" },
            { t: "pick", q: "Di zaman VOC, raja-raja Eropa mengira negara kaya kalau...", opts: ["Emas dan peraknya menumpuk", "Rakyatnya bebas berdagang", "Pajaknya rendah"], why: "Karena itu mereka mau menjual banyak, membeli sedikit, dan menguasai negeri lain. Namanya merkantilisme." },
            { t: "card", title: "Jawaban 2: tanah", art: "wheat", text: ["Di Prancis, dokter raja bernama François Quesnay berpikir lain. Ia menggambar uang yang berputar di antara tiga kelompok:"], flow: { s: [["wheat", "Petani.", "key"], ["castle", "Pemilik tanah."], ["hammer", "Pengrajin."]] }, tip: "Menurutnya cuma pertanian yang menghasilkan lebih dari yang dipakai. Kelompoknya disebut fisiokrat.", see: "Quesnay menggambar Tableau économique", anim: "fisiokrat" },
            { t: "card", title: "Jawaban 3: kerja", art: "book-open", text: ["Adam Smith tidak setuju dengan keduanya. Menurutnya, negara kaya kalau rakyatnya bisa membuat banyak barang dan jasa."], tip: "Caranya: berbagi tugas dan bebas berdagang. Tiap orang mengejar untungnya sendiri, tapi semua ikut kebagian. Ia menyebutnya invisible hand, tangan yang tak terlihat.", see: "Adam Smith menerbitkan The Wealth of Nations", anim: "pin" },
            { t: "match", q: "Dari mana kekayaan sebuah negara? Pasangkan jawabannya", pairs: [["Merkantilisme", "Emas yang dikumpulkan"], ["Fisiokrat", "Tanah dan pertanian"], ["Adam Smith", "Orang yang bekerja dan berbagi tugas"]], why: "Pertanyaannya sama, jawabannya berubah dari zaman ke zaman." },
            { t: "order", q: "Dari merkantilis ke ekonomi klasik. Urutkan dari yang paling lama", items: ["Buku Thomas Mun, pegangan kaum merkantilis, terbit", "Quesnay menggambar Tableau économique", "Adam Smith menerbitkan The Wealth of Nations", "Ricardo menjelaskan keunggulan komparatif"], why: "Buku Thomas Mun 1664, Tableau économique Quesnay 1759, Adam Smith 1776, Ricardo 1817." }
          ]
        },
        {
          id: "u11l2", title: "Marx, marginal, dan Keynes", icon: "factory",
          steps: [
            { t: "card", title: "Marx: ke mana sisanya?", lead: "Buruh membuat barang yang nilainya lebih besar dari upahnya.", art: "factory", text: ["Selisihnya jadi untung pemilik pabrik. Karl Marx menyebutnya surplus value, nilai lebih."], post: ["Menurutnya sistem seperti ini akan terus dilanda krisis. Idenya lalu dipakai negara-negara komunis."], see: "Marx menerbitkan Das Kapital", anim: "surplus" },
            { t: "card", title: "Kenapa air lebih murah dari berlian?", art: "droplets", text: ["Yang penting justru murah. Aneh, kan?"], vs: { a: ["droplets", "Air", "Kamu tidak bisa hidup tanpanya."], b: ["sparkles", "Berlian", "Kamu bisa hidup tanpanya."] }, post: ["Tahun 1871 Carl Menger dan William Stanley Jevons punya jawaban: harga mengikuti guna satu tambahan lagi. Air ada banyak, jadi satu gelas lagi hampir tidak ada artinya."], ex: "Waktu haus, gelas pertama sangat berharga. Gelas kelima hampir tidak.", see: "Revolusi marginal: Menger dan Jevons", anim: "langka" },
            { t: "blank", q: "Kenapa segelas air murah? Karena harga mengikuti guna satu gelas ___.", opts: ["tambahan", "pertama", "kosong"], why: "Gelas pertama sangat berarti saat haus. Karena air banyak, satu gelas lagi hampir tidak ada harganya." },
            { t: "card", title: "Keynes: mulai belanja dulu", art: "building-2", text: ["Tahun 1930-an ekonomi dunia lesu bertahun-tahun. Kata John Maynard Keynes, kalau semua orang berhenti belanja, ekonomi bisa tersangkut di sana."], post: ["Friedrich Hayek tidak setuju. Menurutnya, kalau negara mengatur seluruh ekonomi, kebebasan orang bisa hilang."], tip: "Jalan keluarnya: pemerintah belanja dulu, walaupun harus berutang.", see: "Keynes menerbitkan The General Theory", anim: "keynes" },
            { t: "tf", q: "Menurut Keynes, saat semua orang berhenti belanja, pemerintah sebaiknya ikut berhemat.", a: false, why: "Justru sebaliknya. Harus ada yang mulai belanja supaya orang kembali bekerja." },
            { t: "pick", q: "Siapa yang khawatir kebebasan orang hilang kalau negara mengatur seluruh ekonomi?", opts: ["Friedrich Hayek", "John Maynard Keynes", "Karl Marx"], why: "Ia menulisnya di The Road to Serfdom tahun 1944. Hayek adalah saingan terbesar Keynes." }
          ]
        },
        {
          id: "u11l3", title: "Harga, pajak, dan perasaan", icon: "brain",
          steps: [
            { t: "card", title: "Terlalu banyak uang", art: "printer", lead: "Tahun 1970-an harga naik terus, padahal ekonomi lesu. Resep Keynes tidak mempan.", text: ["Milton Friedman punya jawaban: harga naik terus karena uang yang beredar terlalu banyak. Idenya disebut monetarisme."], tip: "Bank sentral Amerika lalu mengerem jumlah uang. Harga tenang, tapi ekonominya sempat jatuh dulu.", see: "Friedman dan Schwartz menerbitkan A Monetary History", anim: "cetak" },
            { t: "blank", q: "Menurut Friedman, harga terus naik karena terlalu banyak ___.", opts: ["uang", "barang", "hujan"], why: "Uangnya bertambah lebih cepat dari barangnya." },
            { t: "card", title: "Turunkan pajaknya", art: "receipt", text: ["Ide berikutnya: kalau pajaknya kecil, orang lebih semangat bekerja dan membuka usaha. Namanya supply-side."], calc: { h: "Amerika di masa Presiden Reagan", rows: [["Pajak gaji tertinggi sebelumnya", "70%"], ["Sesudahnya", "50%", "down"]], note: "Ekonominya tumbuh, tapi uang negara makin kurang." }, see: "Reagan memangkas pajak besar-besaran", anim: "reagan" },
            { t: "card", title: "Manusia bukan robot", art: "brain", text: ["Daniel Kahneman dan Amos Tversky menguji bagaimana orang memilih. Ternyata perasaan ikut menentukan."], vs: { a: ["smile", "Dapat Rp100 ribu", "Senang."], b: ["frown", "Hilang Rp100 ribu", "Sakitnya lebih besar."] }, post: ["Ini namanya loss aversion, takut rugi. Ilmu yang mempelajarinya disebut behavioral economics."], see: "Kahneman dan Tversky menerbitkan teori prospek", anim: "bias" },
            { t: "match", q: "Ekonomi sedang bermasalah. Siapa mengusulkan apa?", pairs: [["Keynes", "Pemerintah belanja lebih banyak"], ["Friedman", "Jaga jumlah uang yang beredar"], ["Supply-side", "Turunkan pajak"]], why: "Tiap ide lahir dari krisis yang berbeda, jadi obatnya juga berbeda." },
            { t: "order", q: "Mazhab yang bergantian berpengaruh. Urutkan dari yang paling lama", items: ["Marx menerbitkan Das Kapital", "Keynes menerbitkan The General Theory", "Friedman dan Schwartz menerbitkan A Monetary History", "Reagan memangkas pajak besar-besaran"], why: "Das Kapital 1867, The General Theory 1936, A Monetary History 1963, potongan pajak Reagan 1981." }
          ]
        }
      ]
    },
    {
      id: "u12", title: "Private Markets", icon: "briefcase",
      desc: "Private equity, leveraged buyout, dan private credit: uang besar yang bekerja di luar bursa.",
      lessons: [
        {
          id: "u12l1", title: "Apa itu private equity?", icon: "handshake",
          steps: [
            { t: "card", title: "Tidak ada di bursa", art: "briefcase", text: ["Saham BCA bisa dibeli siapa saja di bursa. Tapi kebanyakan perusahaan tidak dijual di sana. Ada dana khusus yang membelinya, namanya private equity."], flow: { h: "Cara kerjanya", s: [["briefcase", "Membeli sebuah perusahaan.", "key"], ["wrench", "Memperbaikinya beberapa tahun."], ["tag", "Menjualnya lagi, semoga lebih mahal. Tahap ini disebut exit.", "good"]] }, anim: "saham" },
            { t: "pick", q: "Bagaimana private equity mencari untung?", opts: ["Membeli perusahaan, memperbaikinya, lalu menjualnya lagi", "Menyimpan uang di bank", "Membeli saham sedikit-sedikit tiap bulan"], why: "Untungnya baru terasa saat perusahaannya dijual lagi." },
            { t: "card", title: "Yang punya dan yang mengurus", art: "handshake", text: ["Dana ini punya dua pihak:"], vs: { a: ["briefcase", "GP (general partner)", "Yang mengurus uangnya, seperti KKR dan Blackstone."], b: ["landmark", "LP (limited partner)", "Yang punya uangnya: dana pensiun, asuransi, dan orang kaya."] }, post: ["Uang LP terkunci bertahun-tahun, sampai perusahaannya dijual."], anim: "gplp" },
            { t: "card", title: "Dibayar dua kali", art: "percent", text: ["Cara bayarnya disebut 2 and 20:"], list: [["calendar", "2 persen setahun", "Dari uang yang dikelola, untung atau rugi."], ["trophy", "20 persen dari untungnya", "Namanya carried interest."]], post: ["Konon istilahnya dari kapten kapal zaman dulu. Mereka mendapat 20 persen untung dari barang yang diangkut."], anim: "duapuluh" },
            { t: "blank", q: "Dalam skema 2 and 20, pengelola mendapat ___ persen dari untungnya.", opts: ["20", "2", "50"], why: "Yang 2 persen dibayar tiap tahun, untung atau rugi." },
            { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["GP", "Yang mengelola uangnya"], ["LP", "Yang punya uangnya"], ["Carried interest", "Bagian untung untuk pengelola"], ["Exit", "Saat perusahaannya dijual lagi"]], why: "GP bekerja, LP menyetor uang. Untungnya dibagi saat exit." }
          ]
        },
        {
          id: "u12l2", title: "Membeli pakai utang", icon: "landmark",
          steps: [
            { t: "card", title: "Membeli dengan pinjaman", art: "hand-coins", text: ["Leveraged buyout, disingkat LBO, artinya membeli perusahaan dengan uang yang sebagian besar pinjaman."], flow: { s: [["hand-coins", "Pembeli meminjam sebagian besar uangnya.", "key"], ["building-2", "Utang itu dibebankan ke perusahaan yang dibeli."], ["receipt", "Perusahaan itu mencicilnya dari untungnya sendiri."]] }, post: ["LBO pertama yang tercatat terjadi tahun 1955. Belakangan ada perusahaan yang khusus melakukannya, seperti KKR dan Blackstone."], see: "McLean Industries melakukan leveraged buyout pertama", anim: "kaca" },
            { t: "card", title: "Kenapa utang melipatgandakan hasil", art: "calculator", text: ["Perusahaannya cuma naik 25 persen, tapi uang pemiliknya hampir dua kali lipat. Lihat hitungannya:"], calc: { h: "Membeli perusahaan Rp800 miliar", rows: [["Uang sendiri (equity)", "Rp320 miliar"], ["Utang", "Rp480 miliar"], ["Dijual beberapa tahun kemudian", "Rp1.000 miliar", "up"], ["Sisa utang dilunasi", "−Rp400 miliar", "down"], ["Uang sendiri sekarang", "Rp600 miliar", "sum good"]], note: "Kalau harganya turun, ruginya juga berlipat. Coba sendiri di Explore › Buyout." }, anim: "lbo" },
            { t: "tf", q: "Utang hanya memperbesar untung, tidak pernah memperbesar rugi.", a: false, why: "Kalau perusahaannya jatuh, yang meminjamkan dibayar dulu. Uang pemiliknya bisa habis semua." },
            { t: "card", title: "Rebutan perusahaan raksasa", lead: "Tahun 1988 KKR membeli RJR Nabisco seharga 25 miliar dolar.", art: "swords", text: ["RJR Nabisco membuat rokok dan biskuit. Beberapa pihak berebut membelinya, dan harganya naik terus."], post: ["Itu LBO terbesar di zamannya. Kisahnya jadi buku dan film, Barbarians at the Gate."], see: "KKR mengambil alih RJR Nabisco", anim: "lelang" },
            { t: "pick", q: "Dalam LBO, utang untuk membeli perusahaan dibayar pakai apa?", opts: ["Untung perusahaan yang dibeli", "Pajak negara", "Tabungan karyawannya"], why: "Karena itu perusahaan yang dibeli dengan cara ini sering menghemat habis-habisan." },
            { t: "order", q: "Dari LBO pertama sampai Blackstone masuk bursa. Urutkan dari yang paling lama", items: ["McLean Industries melakukan leveraged buyout pertama", "KKR didirikan", "Blackstone didirikan", "KKR mengambil alih RJR Nabisco", "Blackstone melantai di bursa"], why: "McLean 1955, KKR berdiri 1976, Blackstone berdiri 1985, RJR Nabisco 1988, Blackstone melantai di bursa 2007." }
          ]
        },
        {
          id: "u12l3", title: "Private credit", icon: "coins",
          steps: [
            { t: "card", title: "Waktu bank mundur", art: "landmark", text: ["Setelah krisis 2008, bank jadi lebih hati-hati."], flow: { s: [["gavel", "Aturan bank diperketat."], ["trending-down", "Bank mengurangi pinjaman ke perusahaan yang berisiko.", "bad"], ["coins", "Dana investasi mengambil tempatnya dan meminjamkan langsung. Namanya private credit.", "key"]] }, see: "Lehman Brothers bangkrut", anim: "bank" },
            { t: "pick", q: "Siapa yang memberi pinjaman dalam private credit?", opts: ["Dana investasi, bukan bank", "Bank sentral", "Pemerintah daerah"], why: "Bunganya lebih tinggi daripada di bank, tapi yang mengawasi lebih sedikit." },
            { t: "card", title: "Besar, tapi susah dilihat", lead: "Menurut IMF, jumlahnya sudah di atas 2 triliun dolar.", art: "triangle-alert", text: ["IMF adalah lembaga yang mengawasi keuangan dunia. Mereka minta pengawasannya diperketat."], tip: "Pinjaman ini tidak dijual di bursa. Jadi susah tahu nilainya, dan uangnya tidak bisa diambil kapan saja.", see: "IMF: private credit tembus 2 triliun dolar", anim: "privcredit" },
            { t: "tf", q: "Uang di private credit bisa diambil kapan saja, seperti menjual saham di bursa.", a: false, why: "Biasanya terkunci bertahun-tahun. Karena itu investornya meminta hasil yang lebih besar." },
            { t: "card", title: "Uang siapa itu?", art: "users", text: ["Yang menanam uang di sini:"], list: [["piggy-bank", "Dana pensiun"], ["shield-check", "Perusahaan asuransi"], ["landmark", "Dana milik negara", "Namanya sovereign wealth fund."]], tip: "Jadi tabungan pensiun banyak pekerja ikut dipinjamkan ke perusahaan-perusahaan ini.", anim: "pemilik" },
            { t: "match", q: "Pasangkan dengan cirinya", pairs: [["Pinjaman bank", "Diawasi ketat, bunganya lebih rendah"], ["Private credit", "Pengawasannya longgar, bunganya lebih tinggi"], ["Pemilik uangnya", "Banyak pekerja yang menabung untuk pensiun"]], why: "Jadi kalau pinjaman ini macet, pekerja biasa juga bisa ikut kena." }
          ]
        }
      ]
    },
    {
      id: "u13", title: "Stocks, Bonds & Money Markets", icon: "trending-up",
      desc: "Tiga pasar yang bisa dimasuki siapa saja: apa bedanya, bagaimana untungnya, dan dari mana asalnya.",
      lessons: [
        {
          id: "u13l1", title: "Stock market", icon: "trending-up",
          steps: [
            { t: "card", title: "Masih ingat saham?", art: "chart-pie", text: ["Punya saham artinya ikut memiliki sedikit dari sebuah perusahaan."], vs: { a: ["trending-up", "Perusahaannya tumbuh", "Harga sahamnya cenderung naik. Kadang dapat bagian untung juga."], b: ["trending-down", "Perusahaannya rugi", "Harga sahamnya bisa jatuh. Kalau bangkrut, pemilik saham dibayar paling akhir."] }, anim: "saham" },
            { t: "card", title: "Dari Amsterdam ke New York", art: "landmark", text: ["Yang mau menjual saham perlu bertemu yang mau membeli. Tempat bertemunya disebut bursa."], flow: { s: [["ship", "1602: saham VOC, perusahaan dagang Belanda, mulai dijual beli di Amsterdam."], ["handshake", "1792: 24 pedagang saham menandatangani kesepakatan di Wall Street, New York.", "key"], ["building-2", "Kesepakatan itu tumbuh jadi Bursa New York."]] }, see: "Kesepakatan Buttonwood, cikal bakal Bursa New York", anim: "bursa" },
            { t: "pick", q: "Membeli saham artinya kamu...", opts: ["Memiliki sebagian kecil perusahaan", "Meminjamkan uang ke perusahaan", "Menitipkan uang di bank"], why: "Yang meminjamkan uang itu pembeli obligasi. Pembeli saham ikut memiliki." },
            { t: "card", title: "Satu angka untuk banyak saham", art: "chart-line", text: ["Sahamnya banyak sekali. Bagaimana cara cepat tahu keadaannya?", "Tahun 1896, Charles Dow menghitung rata-rata harga 12 saham besar. Satu angka seperti itu namanya indeks."], tip: "Di Indonesia, indeks yang paling sering disebut adalah IHSG.", see: "Indeks Dow Jones pertama diterbitkan", anim: "indeks" },
            { t: "tf", q: "Kalau indeks naik, berarti semua saham ikut naik.", a: false, why: "Indeks itu seperti nilai rata-rata satu kelas. Rata-ratanya bisa naik walaupun ada yang turun." },
            { t: "order", q: "Lahirnya pasar saham. Urutkan dari yang paling lama", items: ["VOC didirikan", "Kesepakatan Buttonwood, cikal bakal Bursa New York", "Indeks Dow Jones pertama diterbitkan", "Bursa efek pertama dibuka di Batavia"], why: "VOC 1602, Kesepakatan Buttonwood 1792, indeks Dow Jones 1896, bursa Batavia 1912." }
          ]
        },
        {
          id: "u13l2", title: "Harga dan risiko obligasi", icon: "receipt",
          steps: [
            { t: "card", title: "Meminjamkan, bukan memiliki", art: "receipt", lead: "Dua-duanya memberi uang ke perusahaan, tapi caranya beda.", text: [], vs: { a: ["receipt", "Pemegang obligasi", "Meminjamkan uang. Bunganya, namanya kupon, sudah dijanjikan. Dibayar duluan."], b: ["chart-pie", "Pemilik saham", "Ikut memiliki. Hasilnya tergantung untung. Dibayar belakangan."] }, tip: "Obligasi tetap ada risikonya: yang berutang bisa gagal bayar.", anim: "duluan" },
            { t: "card", title: "Umurnya hampir 900 tahun", art: "history", text: ["Negara yang meminjam dari warganya itu cerita lama."], flow: { s: [["ship", "1172: kota Venesia mewajibkan warga kaya meminjamkan uang, lalu membayar bunganya."], ["landmark", "1751: Inggris menjual obligasi tanpa tanggal lunas. Bunganya dibayar terus. Namanya consol.", "key"]] }, see: "Venesia menerbitkan prestiti, cikal bakal obligasi negara", anim: "venesia" },
            { t: "blank", q: "Bunga rutin yang dibayarkan obligasi disebut ___.", opts: ["kupon", "dividen", "pokok"], why: "Dividen itu untung yang dibagi ke pemilik saham. Pokok itu uang yang kamu pinjamkan." },
            { t: "card", title: "Harganya turun, hasilnya naik", art: "arrow-up-down", lead: "Obligasi bisa dijual lagi, jadi harganya naik turun. Bunga setahun dibanding harga belinya disebut yield.", flow: { h: "Kalau suku bunga naik", s: [["percent", "Obligasi baru memberi bunga lebih besar.", "key"], ["trending-down", "Yang lama kurang laku, jadi harganya turun.", "bad"]] }, calc: { h: "Obligasi yang membayar Rp60.000 setahun", rows: [["Dibeli seharga Rp1 juta", "yield 6 persen"], ["Dibeli seharga Rp900 ribu", "yield 6,7 persen", "good"]] }, anim: "jungkat", text: [] },
            { t: "tf", q: "Kalau harga obligasi turun, yield-nya untuk pembeli baru ikut turun.", a: false, why: "Berlawanan: harga turun membuat yield naik, karena kupon yang sama didapat dengan harga lebih murah." },
            { t: "card", title: "Junk bond: obligasi sampah", art: "triangle-alert", post: ["Tahun 1980-an, Michael Milken di bank Drexel memakainya untuk membiayai pembelian banyak perusahaan. Tahun 1990, Drexel bangkrut."], see: "Drexel Burnham Lambert bangkrut, akhir era junk bond", anim: "rapor", text: ["Ada peminjam yang dinilai berisiko. Supaya ada yang mau meminjamkan, bunganya harus tinggi."] },
            { t: "pick", q: "Kenapa junk bond membayar bunga lebih tinggi?", opts: ["Karena risiko gagal bayarnya lebih tinggi", "Karena dijamin negara", "Karena jatuh temponya lebih pendek"], why: "Bunga tinggi adalah imbalan atas risiko. Makin rendah peringkat kredit, makin tinggi bunga yang diminta pembeli." }
          ]
        },
        {
          id: "u13l3", title: "Money market", icon: "wallet",
          steps: [
            { t: "card", title: "Meminjamkan sebentar saja", art: "clock", list: [["landmark", "Deposito", "Kamu meminjamkan ke bank."], ["receipt", "Treasury bill atau SPN", "Kamu meminjamkan ke negara."], ["file-text", "Commercial paper", "Kamu meminjamkan ke perusahaan besar."]], lead: "Ada yang butuh pinjaman kurang dari setahun. Tempatnya disebut money market, atau pasar uang.", anim: "bank", text: [], tip: "Risikonya rendah dan uangnya cepat kembali. Tapi hasilnya kecil." },
            { t: "match", q: "Pasangkan alat money market dengan penerbitnya", pairs: [["Deposito", "Bank"], ["Treasury bill atau SPN", "Negara"], ["Commercial paper", "Perusahaan besar"]], why: "Ketiganya pinjaman jangka pendek. Bedanya ada pada siapa yang berutang." },
            { t: "card", title: "Dibuka untuk semua orang", art: "wallet", text: ["Dulu pasar ini cuma untuk yang uangnya banyak. Tahun 1971, Bruce Bent dan Henry Brown mengumpulkan uang banyak orang supaya bisa ikut."], post: ["Namanya reksa dana pasar uang. Harganya dijaga tetap 1 dolar, jadi rasanya seaman tabungan."], see: "Reserve Fund, reksa dana pasar uang pertama", anim: "pasaruang" },
            { t: "card", title: "Aman, tapi tidak pasti", art: "triangle-alert", text: ["Rasanya seaman tabungan. Lalu datang September 2008."], flow: { s: [["landmark", "Bank besar Lehman Brothers bangkrut.", "bad"], ["trending-down", "Sebuah reksa dana memegang catatan utang Lehman. Harganya turun dari 1 dolar jadi 97 sen.", "bad"], ["users-round", "Orang panik, lalu menarik uang dari reksa dana lain juga.", "bad"], ["shield-check", "Pemerintah Amerika terpaksa turun tangan menjaminnya.", "key"]] }, see: "Reserve Primary Fund jatuh di bawah 1 dolar", anim: "risiko" },
            { t: "tf", q: "Reksa dana pasar uang tidak mungkin rugi sama sekali.", a: false, why: "Risikonya rendah, tapi kalau surat utang di dalamnya gagal bayar, nilainya bisa turun, seperti tahun 2008." },
            { t: "pick", q: "Uang jaga-jaga paling cocok ditaruh di mana?", opts: ["Deposito atau reksa dana pasar uang", "Saham satu perusahaan", "Usaha teman yang baru dibuka"], why: "Uang jaga-jaga harus aman dan cepat diambil, justru saat keadaan sedang buruk." }
          ]
        }
      ]
    },
    {
      id: "u14", title: "Hedge Funds, VC & Trusts", icon: "compass",
      desc: "Investasi yang biasanya hanya untuk orang kaya: hedge fund, venture capital, angel investor, dan trust fund.",
      lessons: [
        {
          id: "u14l1", title: "Hedge fund", icon: "shield-check",
          steps: [
            { t: "card", title: "Untung saat naik dan turun", art: "shield-check", lead: "Kata \"hedge\" artinya pagar. Dana ini mulanya dibuat untuk memagari risiko.", text: ["Tahun 1949 Alfred Winslow Jones memasang dua taruhan sekaligus:"], vs: { a: ["trending-up", "Long", "Membeli saham yang ia kira akan naik."], b: ["trending-down", "Short", "Bertaruh saham lain akan turun."] }, post: ["Kalau pasar jatuh, rugi di satu sisi ditutup untung di sisi lain. Biayanya mahal: 2 persen setahun, ditambah 20 persen dari untungnya."], see: "Alfred Winslow Jones membuat hedge fund pertama", anim: "hedge" },
            { t: "pick", q: "Membeli saham yang dikira akan naik, sekaligus bertaruh saham lain akan turun. Namanya apa?", opts: ["Long-short", "IPO", "DCA"], why: "Long artinya membeli. Short artinya menjual saham pinjaman, lalu berharap membelinya lagi lebih murah." },
            { t: "card", title: "Siapa yang boleh ikut", art: "lock", text: ["Yang boleh ikut cuma orang kaya dan lembaga yang dianggap paham risikonya. Jadi aturannya lebih longgar. Hedge fund boleh memakai:"], list: [["hand-coins", "Utang yang besar"], ["layers", "Derivatif", "Kontrak yang nilainya mengikuti harga barang lain."], ["earth", "Pasar mana saja di dunia"]], anim: "gerbang" },
            { t: "card", title: "Orang jenius yang terlalu yakin", art: "brain", text: ["LTCM adalah hedge fund yang dijalankan bintang Wall Street dan dua pemenang Nobel."], flow: { s: [["hand-coins", "Mereka meminjam sangat banyak untuk taruhan yang dianggap pasti menang.", "key"], ["trending-down", "1998: Rusia gagal bayar utang, dan taruhannya berbalik.", "bad"], ["heart-crack", "LTCM rugi 4,6 miliar dolar.", "bad"], ["landmark", "14 bank patungan menolongnya, supaya yang lain tidak ikut jatuh."]] }, post: ["Ada juga yang menang besar. Tahun 1992 dana milik George Soros untung sekitar 1 miliar dolar karena bertaruh uang Inggris akan jatuh."], see: "LTCM runtuh dan diselamatkan 14 bank", anim: "ltcm" },
            { t: "tf", q: "Siapa saja bisa membeli hedge fund lewat aplikasi, seperti reksa dana.", a: false, why: "Hanya untuk orang yang sangat kaya dan lembaga besar, karena risikonya tinggi dan aturannya longgar." },
            { t: "order", q: "Kisah hedge fund. Urutkan dari yang paling lama", items: ["Alfred Winslow Jones membuat hedge fund pertama", "Soros dan Rogers mendirikan Quantum Fund", "Black Wednesday: Soros mengalahkan Bank of England", "LTCM runtuh dan diselamatkan 14 bank", "Archegos runtuh"], why: "Hedge fund pertama 1949, Quantum Fund 1973, Black Wednesday 1992, LTCM 1998, Archegos 2021. Utang besar bisa membawa untung raksasa, dan juga keruntuhan." }
          ]
        },
        {
          id: "u14l2", title: "Venture capital dan angel", icon: "rocket",
          steps: [
            { t: "card", title: "Angel: yang paling awal", art: "sparkles", text: ["Angel investor adalah orang kaya yang memberi uang pribadinya ke usaha yang baru mulai. Sebutannya dari teater di New York. Dulu ada orang yang menyelamatkan pertunjukan yang hampir batal."], ex: "Tahun 1998 Andy Bechtolsheim memberi 100 ribu dolar untuk Google, waktu masih dikerjakan dua mahasiswa.", see: "Bechtolsheim memberi cek 100 ribu dolar untuk Google", anim: "angel" },
            { t: "card", title: "Venture capital: banyak taruhan", lead: "Venture capital mengumpulkan uang orang banyak, lalu menyebarnya ke banyak startup.", art: "rocket", text: ["Uangnya dari dana pensiun dan orang kaya. Kebanyakan startup-nya gagal, tapi satu yang sukses besar bisa menutup semuanya."], ex: "Tahun 1957 firma bernama ARD menanam 70 ribu dolar di perusahaan komputer kecil, DEC. Nilainya naik berlipat-lipat.", see: "ARD, firma venture capital pertama, berdiri", anim: "vc" },
            { t: "match", q: "Pasangkan sumber uang dengan cirinya", pairs: [["Angel investor", "Uang pribadinya, paling awal"], ["Venture capital", "Uang banyak orang, disebar ke banyak startup"], ["Bootstrapping", "Uang pendirinya sendiri"]], why: "Makin awal masuk, makin besar risikonya. Kalau berhasil, hasilnya juga paling besar." },
            { t: "card", title: "Dari kecil sampai besar", art: "route", text: ["Startup biasanya mendapat uang secara bertahap:"], flow: { s: [["user", "Bootstrapping: uang pendirinya sendiri."], ["sprout", "Seed, artinya benih: uang dari angel."], ["rocket", "Seri A, B, C: uang yang makin besar dari venture capital."], ["landmark", "Akhirnya IPO, yaitu menjual saham di bursa, atau dibeli perusahaan lain.", "good"]] }, ex: "Gojek dan Tokopedia melewati banyak tahap ini, lalu bergabung jadi GoTo dan IPO.", anim: "tahap" },
            { t: "tf", q: "Kebanyakan startup yang didanai venture capital akhirnya sukses besar.", a: false, why: "Kebanyakan gagal. Satu atau dua yang berhasil menutup kerugian semuanya." },
            { t: "blank", q: "Angel investor memakai uang ___.", opts: ["pribadinya", "temannya", "pemerintah"], why: "Contohnya Peter Thiel. Tahun 2004 ia menanam 500 ribu dolar untuk sekitar 10 persen saham Facebook." }
          ]
        },
        {
          id: "u14l3", title: "Trust fund", icon: "lock",
          steps: [
            { t: "card", title: "Menitipkan harta", art: "lock", text: ["Trust adalah cara resmi untuk menitipkan harta. Isinya bisa saham, rumah, atau uang. Ada tiga pihak:"], list: [["user", "Settlor", "Yang menitipkan."], ["landmark", "Trustee", "Yang mengurus."], ["users", "Beneficiary", "Yang menikmati hasilnya."]], ex: "Kakek menitipkan saham ke bank. Cucunya menerima uang tiap bulan sampai umur 25 tahun.", post: ["Di Indonesia belum ada trust yang persis seperti di Inggris dan Amerika."], anim: "trust" },
            { t: "match", q: "Siapa melakukan apa dalam trust?", pairs: [["Settlor", "Menitipkan hartanya"], ["Trustee", "Mengurus harta itu"], ["Beneficiary", "Menikmati hasilnya"]], why: "Seperti kakek yang menitipkan celengan ke orang tepercaya untuk cucunya." },
            { t: "card", title: "Akal bangsawan Inggris", art: "castle", text: ["Dulu di Inggris, tanah yang diwariskan kena pungutan raja."], flow: { s: [["castle", "Bangsawan menitipkan tanahnya ke teman, supaya tidak ditagih."], ["crown", "1536: Raja Henry VIII membatasi akal ini lewat aturan baru.", "key"], ["scroll-text", "Para pengacara mencari celahnya. Dari situ trust modern tumbuh."]] }, see: "Statute of Uses: Henry VIII menertibkan cikal bakal trust", anim: "statuta" },
            { t: "card", title: "Dari trust ke antitrust", art: "crown", text: ["Tahun 1882 Rockefeller menyatukan puluhan perusahaan minyak dalam satu trust, Standard Oil Trust. Beberapa orang saja yang mengurus semuanya."], tip: "Sejak itu di Amerika kata \"trust\" berarti penguasa pasar. Aturan untuk melawannya disebut antitrust.", see: "Standard Oil Trust dibentuk", anim: "monopoli" },
            { t: "pick", q: "Kenapa keluarga kaya menitipkan hartanya di trust?", opts: ["Supaya dipakai sesuai aturan pendirinya, lama setelah ia tiada", "Supaya bisa diambil kapan saja", "Supaya untungnya dijamin pemerintah"], why: "Trust justru membatasi kapan hartanya boleh diambil, supaya tidak cepat habis." },
            { t: "tf", q: "Indonesia punya trust yang sama persis dengan Inggris dan Amerika.", a: false, why: "Trust lahir dari hukum Inggris. Di Indonesia keluarga kaya biasanya memakai perusahaan keluarga atau surat wasiat." }
          ]
        }
      ]
    }
  ]
};

// ---- cara mengajar: tiap pelajaran dibuka dengan tujuan ("setelah ini kamu bisa...") dan ditutup dengan intinya.
// Kata-kata kunci tiap pelajaran diambil otomatis dari kamus, lengkap dengan asal-usul namanya.
window.LEARN.meta = {
  u0l1: { goal: "Tahu kenapa semua orang harus memilih, dan apa itu barang langka.", recap: ["Yang kita mau tidak ada habisnya, yang kita punya ada batasnya.", "Karena itu kita harus memilih.", "Ekonomi adalah ilmu tentang memilih."] },
  u0l2: { goal: "Melihat apa yang kamu lepas saat memilih, dan kenapa barang langka jadi mahal.", recap: ["Setiap memilih, kamu melepas pilihan lain. Itu opportunity cost.", "Barang yang langka biasanya mahal.", "Yang mahal dulu bisa jadi murah sekarang."] },
  u0l3: { goal: "Tahu arti pertama kata ekonomi, dan kenapa sekarang dipakai untuk mengurus negara.", recap: ["Ekonomi berasal dari kata Yunani oikos (rumah) dan nomos (aturan).", "Awalnya artinya mengurus rumah tangga.", "Sekarang artinya ilmu tentang memilih, karena semuanya terbatas."] },
  u1l1: { goal: "Tahu kenapa tukar barang itu repot, dan bagaimana koin menolong.", recap: ["Barter artinya menukar barang dengan barang.", "Barter repot karena dua orang harus saling mau barang lawannya.", "Koin membuat jual beli jadi mudah: semua orang mau menerimanya."] },
  u1l2: { goal: "Tahu bagaimana uang kertas lahir.", recap: ["Koin terlalu berat dibawa jauh, jadi orang menitipkannya.", "Kertas tanda titipan lalu dipakai untuk membayar.", "Kertas berharga karena orang percaya padanya."] },
  u1l3: { goal: "Tahu apa yang terjadi saat kamu membayar pakai HP.", recap: ["Sekarang sebagian besar uang hanyalah angka di komputer bank.", "QRIS: satu kode untuk semua aplikasi pembayaran.", "Bitcoin dibuat tanpa bank. Di Indonesia tidak boleh dipakai membayar."] },
  u2l1: { goal: "Tahu apa kerja bank, dan apa itu bunga.", recap: ["Bank menerima titipan uang, lalu meminjamkannya.", "Bunga adalah bayaran karena meminjam uang.", "Bank untung dari selisih bunganya."] },
  u2l2: { goal: "Tahu kenapa bank bisa jatuh kalau semua orang mengambil uangnya bersamaan.", recap: ["Sebagian besar tabungan sedang dipinjamkan, bukan disimpan di lemari besi.", "Rush: orang ramai-ramai mengambil uang karena takut.", "Tahun 1997, 16 bank ditutup tanpa jaminan. Orang makin takut."] },
  u2l3: { goal: "Kenal LPS dan OJK, dan tahu tugasnya.", recap: ["LPS mengganti tabunganmu kalau bankmu tutup, sampai Rp2 miliar.", "OJK mengawasi bank dan aplikasi pinjaman.", "Kalau bunganya terlalu tinggi, curigai dulu."] },
  u3l1: { goal: "Bisa menjelaskan inflasi ke teman dengan contoh sehari-hari.", recap: ["Inflasi artinya harga-harga naik terus.", "Angka di uangnya tetap. Yang turun adalah daya belinya.", "Kalau uang bertambah lebih cepat dari barang, harga naik."] },
  u3l2: { goal: "Tahu kenapa harga bisa naik gila-gilaan.", recap: ["Hiperinflasi artinya harga naik gila-gilaan, bisa setiap hari.", "Penyebabnya hampir selalu sama: uang dicetak terus-menerus.", "Indonesia pernah mengalaminya tahun 1960-an."] },
  u3l3: { goal: "Tahu apa itu bank sentral, dan alat utamanya untuk menenangkan harga.", recap: ["Bank sentral adalah bank untuk para bank. Di sini namanya Bank Indonesia.", "Bunga naik: meminjam jadi mahal, harga lebih tenang.", "Bunga turun: meminjam jadi murah, usaha ramai lagi."] },
  u4l1: { goal: "Bisa membaca kurs, dan tahu artinya rupiah melemah atau menguat.", recap: ["Kurs: harga satu mata uang dalam mata uang lain.", "Rupiah melemah: butuh lebih banyak rupiah untuk satu dolar.", "Barang dari luar jadi mahal. Yang menjual ke luar senang."] },
  u4l2: { goal: "Tahu bedanya kurs yang dijaga dan kurs yang bebas, dan apa itu devaluasi.", recap: ["Dulu uang dunia diikat ke dolar, dan dolar diikat ke emas. Sampai 1971.", "Kurs mengambang: naik turun mengikuti pembeli dan penjual.", "Devaluasi: pemerintah sengaja melemahkan uangnya."] },
  u4l3: { goal: "Tahu kenapa utang dolar membuat krisis 1998 begitu parah.", recap: ["Utangnya dolar, penghasilannya rupiah: bahaya saat rupiah jatuh.", "Utang membengkak, lalu perusahaan dan bank jatuh.", "Pelajarannya: berutanglah dalam uang yang kamu hasilkan."] },
  u5l1: { goal: "Mengerti apa artinya punya saham, dan kenapa saham dibuat.", recap: ["Punya saham artinya ikut memiliki sedikit dari sebuah perusahaan.", "Saham dibuat supaya biaya dan risikonya ditanggung bersama.", "Harganya bisa naik, bisa turun."] },
  u5l2: { goal: "Mengenali tanda bubble, dan tahu kenapa harga bisa jatuh tiba-tiba.", recap: ["Bubble: harga naik karena orang ikut-ikutan.", "Crash: harga jatuh cepat dan dalam.", "Tandanya: semua orang bilang \"pasti naik\"."] },
  u5l3: { goal: "Kenal tiga cara berpikir mereka: beli di bawah nilai, beri waktu, pilih biaya murah.", recap: ["Beli jauh di bawah nilainya, supaya ada bantalan.", "Hasil yang ditanam lagi ikut menghasilkan.", "Index fund yang murah sering mengalahkan ahli yang mahal."] },
  u6l1: { goal: "Tahu dari mana uang negara datang, ke mana perginya, dan apa itu subsidi.", recap: ["APBN: rencana uang masuk dan uang keluar negara selama setahun.", "Uang masuk paling banyak dari pajak.", "Subsidi: negara ikut membayar, supaya harganya murah."] },
  u6l4: { goal: "Mengerti apa itu obligasi, dan kenapa namanya begitu.", recap: ["Obligasi adalah catatan utang dari negara atau perusahaan.", "Kamu meminjamkan uang, dapat bunga, lalu uangmu kembali.", "Bond artinya ikatan: janji harus ditepati."] },
  u6l2: { goal: "Tahu cara negara berutang, dan kapan utangnya jadi masalah.", recap: ["Defisit: belanja negara lebih besar dari uang yang masuk.", "Obligasi negara Indonesia namanya SBN.", "Utang jadi masalah kalau tidak sanggup dibayar."] },
  u6l3: { goal: "Tahu enaknya dan bahayanya hidup dari hasil bumi.", recap: ["Tahun 1970-an harga minyak melonjak, dan Indonesia banyak uang.", "Tahun 1986 harganya jatuh, dan uang negara ikut jatuh.", "Sejak itu Indonesia menjual lebih banyak macam barang."] },
  u7l1: { goal: "Bisa menceritakan krisis 1998: dari harga dolar, ke utang, ke bank.", recap: ["Harga dolar dijaga, jadi utang dolar terasa aman.", "Rupiah jatuh, dan utang dolar membengkak.", "Bank ditutup tanpa jaminan, dan orang panik."] },
  u7l2: { goal: "Tahu bagaimana pinjaman rumah di Amerika mengguncang dunia tahun 2008.", recap: ["Pinjaman rumah yang berisiko dibungkus dan dijual ke seluruh dunia.", "Harga rumah turun, bungkusannya jatuh nilainya, dan bank-bank rugi.", "Indonesia ikut terguncang, tapi tabungan sudah dijamin LPS."] },
  u7l3: { goal: "Tahu bedanya krisis Covid dengan krisis lain, dan apa yang dilakukan pemerintah.", recap: ["Krisis Covid datang dari kegiatan yang berhenti, bukan dari bank.", "Ekonomi mengecil dua kuartal berturut-turut: resesi.", "Negara menambah belanja untuk menolong orang dan usaha."] },
  u8l1: { goal: "Tahu bagaimana sebuah negara bisa gagal bayar.", recap: ["Gagal bayar: berhenti membayar utang sesuai janji. Istilah Inggrisnya default.", "Utang dalam uang asing berbahaya, karena tidak bisa dicetak sendiri.", "Sesudah gagal bayar, meminjam lagi jadi susah."] },
  u8l2: { goal: "Tahu enaknya dan bahayanya utang bagi perusahaan.", recap: ["Dengan utang, perusahaan bisa tumbuh lebih cepat.", "Cicilannya harus dibayar, untung atau rugi.", "Contoh yang jatuh karena utang: APP dan Evergrande."] },
  u8l3: { goal: "Bisa menjelaskan kenapa obligasi turun saat bunga naik.", recap: ["Bunga naik, harga obligasi lama turun.", "Silicon Valley Bank jatuh karena obligasinya turun harga.", "Yang meminjamkan uang sering ikut memberi syarat."] },
  u9l1: { goal: "Tahu kenapa minyak goreng bisa langka di negeri penghasil sawit.", recap: ["Indonesia dan Malaysia menghasilkan sebagian besar minyak sawit dunia.", "Harga di luar tinggi, minyaknya dijual ke luar, di sini langka.", "Sawit juga dicampur ke solar, bahan bakar truk dan bus."] },
  u9l2: { goal: "Tahu kenapa usaha batu bara gampang naik dan gampang turun.", recap: ["Pembeli terbesar batu bara kita: Tiongkok dan India.", "Harga tinggi membuat perusahaan batu bara tumbuh cepat.", "Saat harga dunia tinggi, listrik di dalam negeri bisa kekurangan batu bara."] },
  u9l3: { goal: "Tahu apa itu hilirisasi, untungnya, dan sisi buruknya.", recap: ["Hilirisasi: bahan mentah diolah di sini dulu supaya lebih mahal.", "Karena larangan ekspor, pabrik pengolah nikel dibangun di sini.", "Tambang juga bisa merusak alam dan mengundang korupsi."] },
  u10l1: { goal: "Tahu apa itu dana darurat dan di mana menyimpannya.", recap: ["Dana darurat adalah uang untuk kejadian yang tidak terduga.", "Orang dewasa biasanya menyimpan cukup untuk hidup 3 sampai 6 bulan.", "Simpan di tempat yang aman dan gampang diambil."] },
  u10l2: { goal: "Memakai angka 72 untuk tabungan, harga barang, dan biaya.", recap: ["72 dibagi persen setahun = kira-kira berapa tahun jadi dua kali lipat.", "Harga yang naik 6 persen setahun jadi dua kali lipat dalam sekitar 12 tahun.", "Biaya kecil yang dipotong tiap tahun bisa memakan banyak sekali."] },
  u10l3: { goal: "Mengenali tanda-tanda penipuan uang.", recap: ["Untung besar, pasti, tanpa risiko: itu tanda penipuan.", "Skema Ponzi membayar orang lama pakai uang orang baru.", "Selalu cek dulu: diawasi OJK atau tidak."] },
  u11l1: { goal: "Bisa membandingkan tiga jawaban: emas, tanah, dan kerja.", recap: ["Merkantilisme: negara kaya kalau emasnya banyak.", "Fisiokrat: kekayaan datang dari tanah.", "Adam Smith: kekayaan datang dari kerja dan dagang."] },
  u11l2: { goal: "Tahu ide Marx, ide harga dari \"satu lagi\", dan ide Keynes.", recap: ["Marx: untung pemilik datang dari kerja buruh yang tidak dibayar penuh.", "Harga mengikuti guna satu tambahan lagi. Karena itu air murah.", "Keynes: saat semua berhenti belanja, pemerintah harus mulai belanja."] },
  u11l3: { goal: "Tahu tiga ide setelah Keynes: jaga jumlah uang, turunkan pajak, dan perhatikan perasaan.", recap: ["Monetarisme: harga naik terus karena uang terlalu banyak.", "Supply-side: turunkan pajak supaya orang lebih semangat bekerja.", "Behavioral economics: rugi terasa lebih sakit daripada senangnya untung."] },
  u12l1: { goal: "Tahu apa itu private equity, dan bagaimana pengelolanya dibayar.", recap: ["Private equity: membeli perusahaan, memperbaikinya, lalu menjualnya lagi.", "GP mengelola uangnya. LP yang punya uangnya.", "Bayarannya: 2 persen setahun, ditambah 20 persen dari untungnya."] },
  u12l2: { goal: "Bisa menghitung kenapa utang melipatgandakan untung dan rugi.", recap: ["Leveraged buyout: membeli perusahaan dengan banyak utang.", "Utangnya dicicil dari untung perusahaan itu sendiri.", "Kalau nilainya jatuh, uang pemiliknya yang habis duluan."] },
  u12l3: { goal: "Tahu apa itu private credit dan uang siapa yang dipakai.", recap: ["Private credit: pinjaman dari dana investasi, bukan dari bank.", "Nilainya sudah di atas 2 triliun dolar, dan susah diawasi.", "Uangnya banyak dari tabungan pensiun pekerja biasa."] },
  u13l1: { goal: "Tahu dari mana bursa saham berasal, dan apa itu indeks.", recap: ["Bursa adalah tempat jual beli saham.", "Saham VOC mulai dijual beli di Amsterdam tahun 1602.", "Indeks merangkum banyak saham jadi satu angka. Di Indonesia namanya IHSG."] },
  u13l2: { goal: "Tahu kenapa harga obligasi naik turun, dan apa itu yield.", recap: ["Pemegang obligasi dibayar lebih dulu daripada pemilik saham.", "Harga obligasi turun, yield-nya naik. Harganya naik, yield-nya turun.", "Junk bond: peminjamnya berisiko, jadi bunganya tinggi."] },
  u13l3: { goal: "Tahu apa itu money market, dan kenapa aman tidak sama dengan pasti.", recap: ["Money market: meminjamkan uang sebentar, kurang dari setahun.", "Reksa dana pasar uang membuat orang biasa bisa ikut.", "Tahun 2008, salah satunya sempat turun di bawah 1 dolar."] },
  u14l1: { goal: "Tahu cara kerja hedge fund, siapa yang boleh ikut, dan risikonya.", recap: ["Hedge fund bisa bertaruh harga naik dan harga turun.", "Yang boleh ikut cuma orang kaya dan lembaga besar.", "LTCM jatuh karena utangnya terlalu besar, walaupun isinya orang jenius."] },
  u14l2: { goal: "Tahu beda angel investor dan venture capital.", recap: ["Angel: memakai uang pribadinya, paling awal.", "Venture capital: memakai uang banyak orang, disebar ke banyak startup.", "Kebanyakan startup gagal. Satu yang sukses besar menutup sisanya."] },
  u14l3: { goal: "Tahu apa itu trust, dan dari mana kata antitrust.", recap: ["Trust: harta dititipkan ke pengurus, untuk dinikmati orang lain.", "Asalnya dari bangsawan Inggris yang menghindari pungutan raja.", "Standard Oil Trust menguasai pasar minyak. Dari situ muncul kata antitrust."] }
};

// Urutan belajar: dasar dulu, baru yang lanjut. Saham, obligasi, dan money market langsung setelah pengenalan saham;
// hedge fund dan venture capital sebelum private equity; mazhab ekonomi sebagai penutup.
{
  const L = window.LEARN, ord = ["u0", "u1", "u2", "u3", "u4", "u5", "u13", "u6", "u7", "u8", "u9", "u10", "u14", "u12", "u11"];
  L.units = ord.map(id => L.units.find(u => u.id === id)).filter(Boolean).concat(L.units.filter(u => !ord.includes(u.id)));
}
