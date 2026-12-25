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
            { t: "card", title: "Kenapa bank bisa kehabisan uang", art: "users-round", text: ["Sebagian besar uang di bank sudah dipinjamkan. Uang tunainya tidak cukup kalau semua nasabah datang bersamaan."], flow: { h: "Bagaimana rush terjadi", s: [["megaphone", "Muncul kabar atau desas-desus buruk.", "key"], ["users-round", "Nasabah panik dan menarik tabungan bersamaan.", "bad"], ["landmark", "Uang tunai bank habis.", "bad"], ["trending-down", "Bank tumbang, bahkan bank yang sehat.", "bad"]] }, post: ["Penarikan massal karena panik ini disebut rush."] },
            { t: "pick", q: "Apa itu rush?", opts: ["Orang ramai-ramai mengambil uang dari bank karena panik", "Bank membuka banyak cabang baru", "Bunga bank naik tiba-tiba"], why: "Mulainya dari takut. Anehnya, rasa takut itu sendiri yang bisa membuat bank jatuh." },
            { t: "tf", q: "Bank yang sehat pun bisa kesulitan kalau semua nasabah menarik uang bersamaan.", a: true, why: "Uangnya sedang dipinjamkan dalam bentuk kredit rumah dan usaha, jadi tidak bisa ditarik seketika." },
            { t: "card", title: "Pelajaran dari 1992 dan 1997", art: "landmark", text: ["Dua kejadian yang mengajari Indonesia soal rush."], list: [["building-2", "Bank Summa, 1992", "Ditutup karena terlalu banyak meminjamkan ke grupnya sendiri untuk properti, lalu kreditnya macet."], ["users-round", "16 bank, November 1997", "Ditutup tanpa jaminan simpanan. Nasabah bank lain ikut panik dan menarik uang, sehingga krisis justru membesar."]], see: "16 bank dilikuidasi" },
            { t: "pick", q: "Kenapa penutupan 16 bank pada 1997 membuat krisis makin parah?", opts: ["Tidak ada jaminan simpanan, jadi nasabah bank lain ikut panik", "Bunga bank langsung turun", "Bank-bank itu dijual ke luar negeri"], why: "Tanpa jaminan, orang berpikir 'bank saya mungkin berikutnya', lalu ramai-ramai menarik uang." },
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
            { t: "card", title: "Harga naik, uang mengecil", text: ["Inflasi artinya harga-harga naik terus dari waktu ke waktu."], calc: { h: "Rp10.000 untuk bakso", rows: [["Dulu", "2 porsi"], ["Beberapa tahun kemudian", "1 porsi", "down"]], note: "Angka di uangnya tidak berubah. Yang turun adalah daya belinya." } },
            { t: "pick", q: "Inflasi 10 persen setahun. Belanjaan Rp100.000 tahun ini, tahun depan kira-kira jadi...", opts: ["Rp110.000", "Rp90.000", "Rp100.000"], why: "Harga naik 10 persen: Rp100.000 ditambah Rp10.000." },
            { t: "tf", q: "Saat inflasi, angka yang tercetak di uang kertas ikut berubah.", a: false, why: "Lembarannya tetap Rp10.000. Yang berubah adalah berapa banyak barang yang bisa dibeli dengannya." },
            { t: "card", title: "Penyebab paling klasik", lead: "Uang bertambah lebih cepat dari barang, nilai tiap rupiah turun.", art: "printer", text: ["Setiap rupiah jadi 'lebih murah', jadi harga barang naik."], post: ["Inflasi juga bisa datang dari harga energi yang melonjak."], ex: "Bayangkan lelang: kalau semua peserta tiba-tiba punya uang dua kali lipat, harga barang yang dilelang ikut naik." },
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
            { t: "card", title: "Bank sentral", art: "landmark", text: ["Bank Indonesia (berdiri 1953) adalah 'bank-nya bank'. Tugas utamanya menjaga nilai rupiah."], list: [["shield-check", "Independen sejak 1999", "Tidak boleh diperintah presiden."], ["lock", "Tidak menutup kekurangan uang negara", "Supaya BI tidak lagi dipakai untuk mencetak uang demi penguasa."]], see: "Bank Indonesia menjadi independen" },
            { t: "tf", q: "Sejak 1999, Bank Indonesia bebas mencetak uang untuk menutup kekurangan uang negara.", a: false, why: "Itu dilarang, supaya kejadian 1960-an tidak terulang. Saat pandemi 2020 pernah ada pengecualian." },
            { t: "card", title: "Suku bunga acuan", art: "percent", text: ["Suku bunga adalah tuas utama bank sentral."], vs: { a: ["trending-up", "Inflasi tinggi: bunga naik", "Pinjaman jadi mahal, orang menahan belanja dan lebih suka menabung, sehingga harga mereda."], b: ["trending-down", "Ekonomi lesu: bunga turun", "Orang mau meminjam dan belanja lagi."] }, ex: "Tahun 1979 sampai 1981 Paul Volcker di Amerika menaikkan bunga sampai hampir 20 persen untuk mematikan inflasi." },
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
            { t: "card", title: "Harga sebuah mata uang", art: "circle-dollar-sign", text: ["Kurs adalah harga satu mata uang dalam mata uang lain. 'Rp16.000 per dolar' artinya kamu perlu Rp16.000 untuk mendapat satu dolar Amerika."], tip: "Kurs naik-turun seperti harga cabai di pasar: tergantung seberapa banyak orang yang ingin membeli dan menjual." },
            { t: "blank", q: "Kurs ditentukan oleh permintaan dan ___ .", opts: ["penawaran", "cuaca", "undang-undang"], why: "Kalau banyak yang butuh dolar (permintaan naik), harga dolar dalam rupiah ikut naik." },
            { t: "card", title: "Melemah atau menguat", lead: "Dari Rp15.000 ke Rp17.000 per dolar artinya rupiah melemah.", art: "trending-down", text: ["Artinya butuh lebih banyak rupiah untuk membeli satu dolar."], vs: { a: ["frown", "Yang dirugikan", "Pembeli barang impor: harganya jadi lebih mahal."], b: ["smile", "Yang diuntungkan", "Eksportir: dolar hasil penjualannya bernilai lebih banyak rupiah."] } },
            { t: "pick", q: "Kurs berubah dari Rp15.000 ke Rp17.000 per dolar. Artinya rupiah...", opts: ["Melemah", "Menguat", "Tetap"], why: "Angka yang lebih besar berarti rupiah yang dibutuhkan lebih banyak. Rupiah melemah." },
            { t: "pick", q: "Siapa yang biasanya diuntungkan saat rupiah melemah?", opts: ["Eksportir yang dibayar dalam dolar", "Orang yang mau liburan ke luar negeri", "Pabrik yang membeli bahan baku impor"], why: "Satu dolar hasil ekspor kini bisa ditukar dengan lebih banyak rupiah." },
            { t: "tf", q: "Saat rupiah melemah, ponsel dan bahan baku impor cenderung lebih mahal.", a: true, why: "Harganya ditetapkan dalam dolar. Kalau dolar makin mahal, harga dalam rupiah ikut naik." }
          ]
        },
        {
          id: "u4l2", title: "Dipatok atau mengambang", icon: "git-commit-vertical",
          steps: [
            { t: "card", title: "Dulu dipatok ke emas", art: "coins", lead: "Kurs bisa dipatok di satu angka, atau dibiarkan mengambang mengikuti pasar.", text: ["Selama puluhan tahun, dunia memilih mematok:"], flow: { s: [["handshake", "1944, Bretton Woods: mata uang dipatok ke dolar, dan dolar dipatok ke emas (35 dolar per ons)."], ["lock", "1971: Presiden Nixon menghentikan penukaran dolar ke emas.", "key"], ["trending-up-down", "Sejak itu kurs mata uang utama dunia mengambang."]] }, see: "Nixon menghentikan konversi dolar ke emas" },
            { t: "pick", q: "Dalam sistem Bretton Woods, dolar dipatok ke...", opts: ["Emas", "Perak", "Minyak"], why: "35 dolar setara satu ons emas, dan bank sentral negara lain boleh menukarnya." },
            { t: "tf", q: "Sejak 1971, bank sentral negara lain masih bisa menukar dolar dengan emas.", a: false, why: "Nixon menutup 'jendela emas' itu. Sejak itu nilai uang bergantung pada kepercayaan." },
            { t: "card", title: "Devaluasi", art: "trending-down", text: ["Saat kurs diatur pemerintah, rupiah bisa sengaja dilemahkan. Ini disebut devaluasi."], calc: { h: "Devaluasi 1983", rows: [["Sebelum", "Rp702 per dolar"], ["Sesudah", "Rp970 per dolar", "down"], ["Nilai rupiah turun", "sekitar 28 persen", "sum"]], note: "Tujuannya supaya ekspor nonmigas lebih laku saat harga minyak turun." }, post: ["Agustus 1997, Bank Indonesia melepas rupiah mengambang bebas."], see: "Devaluasi rupiah 1983" },
            { t: "pick", q: "Apa arti devaluasi?", opts: ["Pemerintah sengaja melemahkan nilai mata uangnya", "Bank sentral menaikkan suku bunga", "Uang lama ditukar dengan uang baru"], why: "Devaluasi membuat ekspor lebih murah di mata pembeli asing, tapi impor jadi lebih mahal." },
            { t: "order", q: "Dari patokan emas ke kurs mengambang. Urutkan dari yang paling lama", items: ["Konferensi Bretton Woods", "Nixon menghentikan konversi dolar ke emas", "Devaluasi rupiah 1983", "Rupiah dilepas mengambang"], why: "Bretton Woods 1944, Nixon memutus dolar dari emas 1971, devaluasi rupiah 1983, rupiah mengambang 1997." }
          ]
        },
        {
          id: "u4l3", title: "Saat rupiah ambruk", icon: "trending-down",
          steps: [
            { t: "card", title: "Utang dolar, pendapatan rupiah", art: "circle-dollar-sign", text: ["Sebelum 1997, banyak perusahaan meminjam dolar karena bunganya murah, padahal pendapatan mereka dalam rupiah."], calc: { h: "Kurs rupiah per dolar", rows: [["Sebelum Juli 1997", "≈ Rp2.400"], ["Juni 1998", "> Rp16.000", "down bad"]], note: "Utang 1 juta dolar yang tadinya setara Rp2,4 miliar menjadi lebih dari Rp16 miliar." }, post: ["Krisisnya mulai di Thailand pada Juli 1997 lalu menular."], see: "Rupiah dilepas mengambang" },
            { t: "pick", q: "Utang 1 juta dolar. Kurs naik dari Rp2.400 ke Rp16.000. Utang itu dalam rupiah jadi...", opts: ["Rp16 miliar", "Rp2,4 miliar", "Rp1 miliar"], why: "Utang dolarnya tetap, tapi dalam rupiah membengkak hampir tujuh kali lipat." },
            { t: "tf", q: "Krisis Asia tahun 1997 dimulai di Thailand.", a: true, why: "Thailand kehabisan dolar untuk menjaga nilai uangnya. Lalu kepanikan menyebar ke Indonesia, Korea, dan Malaysia." },
            { t: "card", title: "Dampaknya", art: "trending-down", text: ["Rupiah yang ambruk menjalar ke mana-mana."], flow: { s: [["building-2", "Banyak perusahaan bangkrut, bank kolaps, harga melonjak.", "bad"], ["scroll-text", "Januari 1998: Soeharto meneken kesepakatan IMF."], ["flag", "Mei 1998: Soeharto lengser.", "key"]] }, tip: "Hati-hati berutang dalam mata uang yang tidak kamu hasilkan.", see: "Soeharto menandatangani kesepakatan IMF" },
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
            { t: "card", title: "Bubble", art: "sparkles", text: ["Saat harga naik hanya karena semua orang ikut-ikutan, terbentuklah bubble."], flow: { h: "Tulip mania, Belanda 1637", s: [["sprout", "Orang berebut umbi tulip langka."], ["trending-up", "Satu umbi sempat setara harga rumah.", "key"], ["trending-down", "Harganya ambruk dalam hitungan minggu.", "bad"]] }, tip: "Saat bubble pecah, yang paling akhir ikut membeli biasanya paling rugi.", see: "Tulip mania pecah di Belanda" },
            { t: "pick", q: "Apa ciri sebuah bubble?", opts: ["Harga naik karena ikut-ikutan, bukan karena nilai sebenarnya", "Harga naik karena laba perusahaan naik", "Harga stabil bertahun-tahun"], why: "Kenaikan yang sehat didorong laba dan nilai nyata. Bubble didorong rasa takut ketinggalan." },
            { t: "pick", q: "Temanmu bilang: 'Beli sekarang, semua orang lagi beli, pasti naik!' Ini tanda...", opts: ["Kemungkinan bubble, perlu hati-hati", "Investasi yang pasti aman", "Saran resmi dari OJK"], why: "Kata 'pasti naik' dan 'semua orang lagi beli' adalah tanda klasik bubble." },
            { t: "card", title: "Crash", art: "trending-down", text: ["Harga saham bisa jatuh sangat cepat."], list: [["trending-down", "Black Monday 1987", "Dow Jones turun 22,6 persen dalam sehari."], ["landmark", "2008", "Lehman Brothers bangkrut dan bursa seluruh dunia panik. Perdagangan di Bursa Efek Indonesia sempat dihentikan tiga hari."]], see: "Black Monday" },
            { t: "tf", q: "Saat Black Monday 1987, bursa Amerika jatuh sekitar 22 persen dalam sehari.", a: true, why: "Sampai sekarang itu rekor penurunan harian terbesar Dow Jones." },
            { t: "order", q: "Saat pasar jatuh. Urutkan dari yang paling lama", items: ["Tulip mania pecah di Belanda", "Black Monday", "Lehman Brothers bangkrut"], why: "Tulip 1637, Black Monday 1987, Lehman Brothers 2008. Ketiganya didahului harga yang naik jauh lebih cepat dari nilainya." }
          ]
        },
        {
          id: "u5l3", title: "Cara investor legendaris berpikir", icon: "trophy",
          steps: [
            { t: "card", title: "Investasi nilai", art: "scale", text: ["Benjamin Graham, lewat buku Security Analysis (1934), mengajarkan dua langkah:"], list: [["calculator", "Hitung nilai sebenarnya", "Berapa sebenarnya harga wajar perusahaan itu."], ["tag", "Beli jauh di bawahnya", "Hanya kalau harganya jauh di bawah nilai itu."]], num: true, tip: "Selisih antara nilai dan harga disebut margin keamanan, semacam bantalan kalau hitunganmu meleset.", see: "Graham dan Dodd menerbitkan Security Analysis" },
            { t: "pick", q: "Apa itu margin keamanan?", opts: ["Membeli jauh lebih murah dari nilai sebenarnya", "Menyimpan uang di bawah kasur", "Membeli saham yang naiknya paling cepat"], why: "Kalau hitunganmu sedikit salah, kamu belum tentu rugi." },
            { t: "card", title: "Compound interest", art: "sprout", text: ["Hasil investasi yang ditanam lagi ikut menghasilkan. Hasilnya menumpuk di atas hasil."], calc: { h: "Rp10 juta tumbuh 10 persen setahun", rows: [["Awal", "Rp10 juta"], ["Setelah 10 tahun", "≈ Rp26 juta", "up"], ["Setelah 20 tahun", "≈ Rp67 juta", "up good"]], note: "Sepuluh tahun kedua menambah jauh lebih banyak daripada sepuluh tahun pertama. Bahan bakarnya adalah waktu." } },
            { t: "pick", q: "Rp10 juta tumbuh 10 persen setahun dan hasilnya selalu ditanam lagi. Setelah 20 tahun kira-kira jadi...", opts: ["Rp67 juta", "Rp30 juta", "Rp20 juta"], why: "Tanpa compound interest hanya Rp30 juta. Dengan hasil yang ditanam lagi, jadi sekitar Rp67 juta." },
            { t: "card", title: "Murah dan sabar", art: "hourglass", text: ["Dua bukti bahwa biaya murah dan kesabaran sulit dikalahkan."], list: [["chart-pie", "John Bogle, 1976", "Meluncurkan index fund: beli semua saham di pasar dengan biaya sangat murah."], ["trophy", "Taruhan Warren Buffett", "Ia bertaruh index fund akan mengalahkan hedge fund yang mahal selama 10 tahun, dan ia menang."]], see: "Buffett memenangi taruhan melawan hedge fund" },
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
            { t: "card", title: "APBN", art: "receipt", text: ["APBN adalah rencana pemasukan dan belanja negara selama setahun."], vs: { a: ["trending-up", "Pemasukan", "Terbesar dari pajak."], b: ["trending-down", "Belanja", "Gaji pegawai, sekolah, jalan, subsidi, dan bunga utang."] }, tip: "Kalau belanja lebih besar dari pemasukan, terjadi defisit yang ditutup dengan utang." },
            { t: "pick", q: "Sumber pemasukan terbesar APBN adalah...", opts: ["Pajak", "Pinjaman dari IMF", "Mencetak uang"], why: "Sebagian besar pemasukan negara berasal dari pajak yang dibayar warga dan perusahaan." },
            { t: "pick", q: "Belanja negara lebih besar daripada pemasukannya disebut...", opts: ["Defisit", "Surplus", "Inflasi"], why: "Surplus kebalikannya: pemasukan lebih besar dari belanja." },
            { t: "card", title: "Subsidi", art: "fuel", text: ["Subsidi artinya negara menanggung sebagian harga, misalnya BBM. Murah untuk pembeli, tapi mahal untuk APBN."], calc: { h: "Tahun 2022", rows: [["Subsidi energi", "lebih dari Rp500 triliun", "bad"], ["Pertalite sebelumnya", "Rp7.650 per liter"], ["Pertalite setelah dinaikkan", "Rp10.000 per liter", "up"]] }, see: "Harga BBM subsidi naik 2022" },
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
            { t: "card", title: "Negara juga berutang", art: "landmark", lead: "Kalau belanja negara lebih besar dari pemasukannya, kekurangannya ditutup dengan utang.", text: [], flow: { s: [["trending-down", "Belanja lebih besar dari pemasukan. Ini disebut defisit."], ["file-text", "Negara menjual obligasi. Di Indonesia namanya SBN, Surat Berharga Negara.", "key"], ["users", "Bank, perusahaan, dan warga biasa membelinya."], ["repeat", "Negara membayar kupon, lalu mengembalikan pokoknya.", "good"]] } },
            { t: "pick", q: "Membeli obligasi negara artinya...", opts: ["Meminjamkan uang ke negara", "Memiliki sebagian negara", "Membayar pajak lebih awal"], why: "Negara berutang kepadamu, dan membayar bunganya." },
            { t: "card", title: "Saat utang jadi masalah", art: "triangle-alert", text: ["Utang jadi masalah saat tidak sanggup dibayar, atau gagal bayar. Dua contoh dari Indonesia:"], list: [["fuel", "Pertamina, 1975", "Berutang sekitar 10,5 miliar dolar, setara sekitar 30 persen ekonomi Indonesia saat itu, dan negara yang menanggung."], ["landmark", "Obligasi rekap, 1999", "Sekitar Rp430 triliun untuk menambal bank yang bolong. Bunganya dibayar dari pajak selama puluhan tahun."]], see: "Krisis utang Pertamina" },
            { t: "tf", q: "Utang untuk menolong bank tahun 1999 dibayar dari pajak selama puluhan tahun.", a: true, why: "Bebannya diperkirakan terasa sampai 2033, walaupun bank-banknya sudah lama dijual." },
            { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Defisit", "Belanja lebih besar dari pemasukan"], ["SBN", "Obligasi negara Indonesia"], ["Kupon", "Bunga yang dibayar rutin"], ["Gagal bayar", "Utang tidak sanggup dibayar"]], why: "Defisit ditutup dengan menjual SBN. Selama kupon dan pokoknya sanggup dibayar, utang belum jadi masalah." },
            { t: "order", q: "Saat utang menjadi masalah. Urutkan dari yang paling lama", items: ["Krisis utang Pertamina", "Obligasi rekap perbankan diterbitkan", "Krisis utang Yunani"], why: "Krisis utang Pertamina 1975, obligasi rekap 1999, krisis utang Yunani 2010." }
          ]
        },
        {
          id: "u6l3", title: "Hidup dari hasil bumi", icon: "fuel",
          steps: [
            { t: "card", title: "Bonanza minyak", art: "fuel", text: ["Tahun 1973 negara-negara Arab menghentikan ekspor minyak ke Barat."], flow: { s: [["fuel", "Embargo minyak 1973.", "key"], ["trending-up", "Harga minyak naik sekitar empat kali lipat."], ["coins", "Indonesia, saat itu pengekspor minyak, mendadak kaya.", "good"], ["school", "Uangnya membiayai sekolah Inpres dan puskesmas.", "good"]] }, see: "Embargo minyak 1973" },
            { t: "pick", q: "Kenapa embargo minyak 1973 menguntungkan Indonesia?", opts: ["Indonesia pengekspor minyak, jadi harga tinggi menambah pemasukan", "Indonesia bisa membeli minyak dengan murah", "Indonesia ikut melakukan embargo"], why: "Penjual diuntungkan saat harga naik, dan Indonesia waktu itu penjual minyak." },
            { t: "card", title: "Naik-turun bersama harga", art: "trending-down", text: ["Bonanza tidak bertahan selamanya."], flow: { s: [["trending-down", "1986: harga minyak jatuh ke bawah 10 dolar per barel.", "bad"], ["receipt", "Penerimaan negara, yang sekitar 70 persen dari migas, langsung terpukul.", "bad"], ["ship", "Sejak itu Indonesia mendorong ekspor nonmigas.", "key"]] }, tip: "Negara yang bergantung pada satu komoditas ikut naik-turun bersama harganya.", see: "Harga minyak anjlok 1986" },
            { t: "tf", q: "Tahun 1986 harga minyak anjlok dan penerimaan negara Indonesia ikut terpukul.", a: true, why: "Saat itu sekitar 70 persen penerimaan negara berasal dari minyak dan gas." },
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
            { t: "card", title: "Utang dolar, kurs dipatok", lead: "Sebelum 1997, banyak perusahaan Asia Tenggara meminjam dolar karena bunganya murah.", art: "circle-dollar-sign", text: ["Pinjaman rupiah bunganya lebih mahal. Kurs dijaga stabil, jadi utang dolar terasa aman."], flow: { s: [["landmark", "Juli 1997: Thailand kehabisan simpanan dolar (cadangan devisa), dan nilai baht dilepas ke pasar.", "key"], ["users-round", "Investor ketakutan.", "bad"], ["plane", "Uang ditarik dari seluruh kawasan, termasuk Indonesia.", "bad"]] }, see: "Krisis Asia dimulai di Thailand" },
            { t: "pick", q: "Kenapa utang dolar jadi bom waktu saat rupiah jatuh?", opts: ["Cicilannya dalam rupiah membengkak berlipat-lipat", "Bunganya otomatis jadi nol", "Utangnya dihapus oleh bank"], why: "Utang 1 juta dolar setara Rp2,4 miliar saat kurs Rp2.400, tapi jadi Rp16 miliar saat kurs Rp16.000." },
            { t: "card", title: "Dari kurs ke bank", art: "landmark", text: ["Krisis kurs berubah menjadi krisis bank."], flow: { s: [["trending-down", "Agustus 1997: rupiah dilepas mengambang dan terjun dari sekitar Rp2.400 ke atas Rp16.000 per dolar.", "bad"], ["lock", "November 1997: 16 bank ditutup.", "bad"], ["users-round", "Belum ada penjaminan simpanan. Nasabah panik menarik uang dari bank lain.", "bad"], ["landmark", "Bank Indonesia mengucurkan BLBI sekitar Rp144,5 triliun agar bank tidak ambruk bersamaan.", "key"]] }, see: "16 bank dilikuidasi" },
            { t: "tf", q: "Penutupan 16 bank pada 1997 menenangkan nasabah.", a: false, why: "Sebaliknya. Tanpa penjaminan simpanan, orang takut banknya ditutup berikutnya dan berebut menarik uang." },
            { t: "blank", q: "Pinjaman darurat Bank Indonesia untuk bank yang kehabisan uang saat krisis disebut ___.", opts: ["BLBI", "QRIS", "LPS"], why: "Jumlahnya sekitar Rp144,5 triliun. Banyak yang dipakai pemilik bank untuk usahanya sendiri." },
            { t: "order", q: "Krisis 1997–98, bulan demi bulan. Urutkan dari yang paling lama", items: ["Krisis Asia dimulai di Thailand", "Rupiah dilepas mengambang", "16 bank dilikuidasi", "Soeharto menandatangani kesepakatan IMF"], why: "Thailand Juli 1997, rupiah dilepas Agustus, 16 bank ditutup November, kesepakatan IMF Januari 1998. Semuanya terjadi dalam tujuh bulan." }
          ]
        },
        {
          id: "u7l2", title: "Krisis 2008", icon: "heart-crack",
          steps: [
            { t: "card", title: "Kredit rumah yang dibungkus", art: "house", text: ["Krisis 2008 dimulai dari kredit rumah di Amerika."], flow: { s: [["house", "Bank memberi kredit rumah ke orang yang sebenarnya sulit membayar (subprime).", "key"], ["package", "Kredit itu dikemas jadi surat berharga dan dijual ke seluruh dunia."], ["trending-down", "Harga rumah turun. Nilai surat berharga itu tak jelas.", "bad"], ["landmark", "September 2008: Lehman Brothers bangkrut, dan bank-bank berhenti saling meminjami.", "bad"]] }, see: "Lehman Brothers bangkrut" },
            { t: "pick", q: "Apa pemicu utama krisis 2008?", opts: ["Kredit rumah berisiko tinggi di Amerika", "Harga minyak naik", "Perang dagang"], why: "Kreditnya dikemas jadi surat berharga sehingga kerugiannya menyebar ke bank-bank di banyak negara." },
            { t: "card", title: "Indonesia ikut terguncang", lead: "Oktober 2008, perdagangan di Bursa Efek Indonesia sempat dihentikan tiga hari.", art: "flag", text: ["Saham-saham Grup Bakrie juga anjlok."], vs: { a: ["users-round", "1998", "Belum ada penjaminan simpanan. Nasabah berebut menarik uang."], b: ["shield-check", "2008", "Sudah ada LPS, sehingga nasabah tidak berebut menarik uang."] }, post: ["Bank Century tetap diselamatkan, dan biayanya membengkak jadi skandal politik."], see: "Bank Century diselamatkan" },
            { t: "tf", q: "Saat krisis 2008, simpanan di bank Indonesia sudah dijamin LPS.", a: true, why: "LPS mulai menjamin simpanan pada 2005, pelajaran langsung dari krisis 1998." },
            { t: "match", q: "Pasangkan krisis dengan pemicunya", pairs: [["1998", "Utang dolar dan kurs yang jebol"], ["2008", "Kredit rumah subprime di Amerika"], ["2020", "Pandemi dan pembatasan sosial"]], why: "Pemicunya berbeda, tapi polanya sama: guncangan menyebar lewat utang dan kepanikan." },
            { t: "order", q: "Indonesia di sekitar krisis 2008. Urutkan dari yang paling lama", items: ["LPS mulai menjamin simpanan", "Lehman Brothers bangkrut", "Bank Century diselamatkan"], why: "LPS 2005, Lehman Brothers September 2008, Bank Century diselamatkan November 2008." }
          ]
        },
        {
          id: "u7l3", title: "Krisis Covid", icon: "triangle-alert",
          steps: [
            { t: "card", title: "Ekonomi direm mendadak", art: "triangle-alert", text: ["Maret 2020 WHO menyatakan pandemi. Toko, kantor, dan perjalanan berhenti hampir bersamaan di seluruh dunia."], tip: "Krisis ini bukan berasal dari bank atau utang, tapi dari kegiatan ekonomi yang tiba-tiba berhenti.", see: "WHO menyatakan pandemi COVID-19" },
            { t: "pick", q: "Apa yang membedakan krisis Covid dari krisis 1998 dan 2008?", opts: ["Pemicunya bukan sistem keuangan, tapi kegiatan yang berhenti", "Tidak ada yang kehilangan pekerjaan", "Hanya terjadi di Indonesia"], why: "Bank relatif sehat. Yang berhenti adalah belanja, kerja, dan perjalanan." },
            { t: "card", title: "Resesi pertama sejak 1998", art: "trending-down", text: ["Dua kuartal berturut-turut minus disebut resesi."], calc: { h: "Pertumbuhan ekonomi Indonesia 2020", rows: [["Kuartal II", "−5,32%", "down bad"], ["Kuartal III", "−3,49%", "down bad"]], note: "Dua kuartal minus berturut-turut: resesi pertama sejak 1998." }, post: ["Pemerintah melebarkan defisit, Bank Indonesia memangkas bunga dan ikut membeli surat utang negara."], see: "Indonesia resmi resesi" },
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
            { t: "card", title: "Negara juga bisa tak sanggup bayar", art: "landmark", text: ["Negara meminjam dengan menerbitkan obligasi. Kalau pemasukannya anjlok atau bunganya melonjak, negara bisa berhenti membayar. Itu disebut gagal bayar atau default."], flow: { s: [["flag", "1982: Meksiko mengumumkan tak sanggup bayar.", "bad"], ["flag", "Brasil, Argentina, dan banyak negara lain menyusul.", "bad"], ["hourglass", "Tahun 1980-an disebut dekade yang hilang bagi Amerika Latin.", "key"]] }, see: "Krisis utang Amerika Latin" },
            { t: "pick", q: "Gagal bayar artinya...", opts: ["Peminjam berhenti membayar utang sesuai janji", "Utang dibayar lebih cepat", "Bunga dipotong setengah"], why: "Pemberi pinjaman tidak menerima bunga atau pokok sesuai jadwal." },
            { t: "card", title: "Utang dalam mata uang asing", art: "circle-dollar-sign", text: ["Negara yang berutang dalam dolar tidak bisa mencetak dolar. Kalau mata uangnya jatuh, utangnya membengkak."], flow: { h: "Argentina", s: [["lock", "Peso dipatok 1 banding 1 ke dolar.", "key"], ["heart-crack", "2001: patokan itu jebol.", "bad"], ["trending-down", "Argentina gagal bayar sekitar 93 miliar dolar, terbesar saat itu.", "bad"]] }, post: ["Rusia gagal bayar tahun 1998, saat harga minyak, sumber dolarnya, jatuh. Yunani terjerat tahun 2010 setelah ketahuan defisitnya jauh lebih besar dari yang dilaporkan."], see: "Argentina gagal bayar utang" },
            { t: "tf", q: "Yunani, negara di Eropa, juga pernah kesulitan membayar utangnya.", a: true, why: "Tahun 2010 Yunani butuh pinjaman darurat 110 miliar euro. Tahun 2015 sempat telat membayar ke IMF." },
            { t: "match", q: "Pasangkan negara dengan ceritanya", pairs: [["Meksiko", "Memulai krisis utang tahun 1982"], ["Rusia", "Berhenti membayar tahun 1998 saat harga minyak jatuh"], ["Argentina", "Uangnya tidak bisa lagi dijaga 1 banding 1 dengan dolar"], ["Yunani", "Kekurangan uangnya jauh lebih besar dari laporannya"]], why: "Sebabnya beda-beda, akhirnya sama: tidak sanggup membayar." },
            { t: "order", q: "Negara yang gagal bayar. Urutkan dari yang paling lama", items: ["Krisis utang Amerika Latin", "Rusia gagal bayar utang", "Argentina gagal bayar utang", "Krisis utang Yunani"], why: "Amerika Latin 1982, Rusia 1998, Argentina 2001, Yunani 2010." }
          ]
        },
        {
          id: "u8l2", title: "Perusahaan yang kebanyakan utang", icon: "building-2",
          steps: [
            { t: "card", title: "Utang membuat cepat besar", lead: "Utang bisa membuat perusahaan tumbuh jauh lebih cepat.", art: "hand-coins", text: ["Lebih cepat daripada hanya memakai uang pemiliknya sendiri (equity). Tapi cicilan tetap harus dibayar, untung atau rugi."], flow: { h: "Asia Pulp & Paper", s: [["factory", "Milik Sinar Mas, membangun pabrik kertas raksasa dengan utang dolar.", "key"], ["trending-down", "Krisis 1998 datang.", "bad"], ["heart-crack", "APP gagal bayar sekitar 13,9 miliar dolar.", "bad"]] }, see: "Asia Pulp & Paper berhenti membayar utang" },
            { t: "pick", q: "Kenapa utang dolar berbahaya bagi perusahaan yang pendapatannya rupiah?", opts: ["Kalau rupiah jatuh, cicilannya membengkak sementara pendapatannya tetap", "Karena bunga dolar selalu lebih tinggi", "Karena dolar dilarang di Indonesia"], why: "Pendapatan dalam rupiah, kewajiban dalam dolar. Kurs jatuh berarti beban naik tanpa pendapatan ikut naik." },
            { t: "card", title: "Evergrande", art: "building-2", text: ["Evergrande, pengembang properti terbesar Tiongkok, meminjam besar-besaran untuk terus membangun."], flow: { s: [["building-2", "Evergrande terus berutang untuk membangun.", "key"], ["gavel", "2020: Beijing membatasi utang pengembang."], ["heart-crack", "Evergrande, yang paling berutang, jatuh lebih dulu. Kewajibannya sekitar 300 miliar dolar.", "bad"], ["pickaxe", "Krisis properti Tiongkok ikut menekan permintaan nikel dan batu bara dari Indonesia.", "bad"]] }, see: "Evergrande gagal bayar" },
            { t: "tf", q: "Perusahaan yang untung di atas kertas tetap bisa bangkrut kalau tak punya uang tunai untuk membayar utang yang jatuh tempo.", a: true, why: "Kebangkrutan sering terjadi karena kehabisan uang tunai, bukan semata karena rugi." },
            { t: "blank", q: "Saat Pertamina gagal membayar utangnya pada 1975, yang akhirnya menanggung adalah ___.", opts: ["negara", "bank asing", "karyawannya"], why: "Utangnya sekitar 10,5 miliar dolar, dan pemerintah mengambil alih pembayarannya." },
            { t: "order", q: "Perusahaan yang terlilit utang. Urutkan dari yang paling lama", items: ["Krisis utang Pertamina", "Asia Pulp & Paper berhenti membayar utang", "Evergrande gagal bayar"], why: "Pertamina 1975, Asia Pulp & Paper 2001, Evergrande 2021. Ketiganya tumbuh cepat dengan utang besar." }
          ]
        },
        {
          id: "u8l3", title: "Bunga naik, obligasi turun", icon: "percent",
          steps: [
            { t: "card", title: "Jungkat-jungkit", art: "arrow-up-down", text: ["Kamu memegang obligasi berbunga 3 persen. Lalu bunga naik:"], vs: { a: ["receipt", "Obligasimu", "Bunganya tetap 3 persen."], b: ["sparkles", "Obligasi baru", "Menawarkan 5 persen."] }, post: ["Tidak ada yang mau membeli obligasimu dengan harga penuh, jadi harganya harus turun."], tip: "Saat suku bunga naik, harga obligasi lama turun. Saat bunga turun, harganya naik." },
            { t: "pick", q: "Suku bunga naik tajam. Apa yang terjadi pada harga obligasi lama?", opts: ["Turun", "Naik", "Tidak berubah"], why: "Obligasi lama kalah menarik dibanding obligasi baru yang bunganya lebih tinggi." },
            { t: "card", title: "Silicon Valley Bank", art: "landmark", text: ["Bank bisa runtuh bukan karena kredit macet, tapi karena bunga naik."], flow: { s: [["receipt", "SVB banyak memegang obligasi jangka panjang yang dibeli saat bunga hampir nol."], ["percent", "2022: The Fed menaikkan bunga paling cepat dalam 40 tahun.", "key"], ["trending-down", "Nilai obligasi SVB turun.", "bad"], ["smartphone", "Kabar rugi tersebar. Nasabah menarik 42 miliar dolar dalam sehari lewat aplikasi, dan bank itu runtuh.", "bad"]] }, see: "Silicon Valley Bank runtuh" },
            { t: "tf", q: "Obligasi pemerintah Amerika aman dari gagal bayar, jadi harganya tidak mungkin turun.", a: false, why: "Gagal bayar dan turun harga adalah dua risiko berbeda. Obligasi yang aman pun turun harganya saat bunga naik." },
            { t: "card", title: "Melunasi lebih cepat", art: "badge-check", text: ["Utang bukan hanya soal angka, tapi juga kendali. Pinjaman IMF datang dengan syarat yang mengatur kebijakan negara."], post: ["Tahun 2006 Indonesia melunasi sisa utang IMF sekitar 3,2 miliar dolar, empat tahun lebih cepat dari jadwal."], see: "Indonesia melunasi utang IMF" },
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
            { t: "card", title: "Produsen terbesar dunia", art: "droplets", text: ["Indonesia dan Malaysia menghasilkan sebagian besar minyak sawit dunia. Minyak sawit mentah (CPO) diolah jadi:"], list: [["droplets", "Minyak goreng"], ["sparkles", "Sabun"], ["package", "Margarin"], ["fuel", "Bahan bakar"]], post: ["Wilmar, didirikan Martua Sitorus dan Kuok Khoon Hong pada 1991, tumbuh jadi pedagang sawit terbesar di dunia."], see: "Wilmar didirikan" },
            { t: "pick", q: "CPO adalah...", opts: ["Minyak sawit mentah", "Merek minyak goreng", "Kantor pengawas sawit"], why: "CPO singkatan dari crude palm oil: minyak sawit yang belum diolah." },
            { t: "card", title: "Minyak goreng langka di negeri sawit", art: "droplets", text: ["Penjual mengikuti harga terbaik, termasuk ke luar negeri."], flow: { s: [["trending-up", "2022: harga sawit dunia melonjak setelah perang Ukraina.", "key"], ["ship", "Produsen lebih untung mengekspor.", "bad"], ["package", "Minyak goreng di dalam negeri langka dan mahal.", "bad"], ["lock", "Pemerintah melarang ekspor CPO dan minyak goreng hampir sebulan."], ["gavel", "Belakangan Mahkamah Agung menghukum beberapa grup sawit membayar ganti rugi triliunan rupiah karena korupsi izin ekspor."]] }, see: "Larangan ekspor minyak goreng dan CPO" },
            { t: "tf", q: "Karena Indonesia produsen sawit terbesar dunia, harga minyak goreng di dalam negeri tidak terpengaruh harga dunia.", a: false, why: "Produsen bisa memilih menjual ke luar negeri, jadi harga dalam negeri ikut tertarik ke harga dunia." },
            { t: "card", title: "Sawit jadi solar", art: "fuel", text: ["Sejak 2020 solar wajib dicampur biodiesel dari sawit, dan porsinya terus naik:"], list: [["fuel", "B30", "30 persen biodiesel, sejak 2020."], ["fuel", "B35"], ["fuel", "B40"]], tip: "Tujuannya menghemat impor solar dan menyerap sawit. Selisih harganya dibayar dari pungutan ekspor sawit.", see: "Mandatori biodiesel B30" },
            { t: "blank", q: "Solar yang dicampur 30 persen biodiesel sawit disebut ___.", opts: ["B30", "CPO30", "Pertalite"], why: "Angka di belakang B menunjukkan persentase biodieselnya." }
          ]
        },
        {
          id: "u9l2", title: "Batu bara", icon: "factory",
          steps: [
            { t: "card", title: "Ditarik permintaan Asia", art: "factory", text: ["Pabrik dan pembangkit listrik Tiongkok dan India butuh batu bara dalam jumlah raksasa. Indonesia menjadi salah satu pengekspor terbesar dunia."], post: ["Tahun 2003 Grup Bakrie membeli tambang Kaltim Prima Coal dari BP dan Rio Tinto, cikal bakal Bumi Resources."], see: "Bakrie membeli Kaltim Prima Coal" },
            { t: "pick", q: "Siapa pembeli utama batu bara Indonesia?", opts: ["Negara-negara Asia seperti Tiongkok dan India", "Negara-negara Eropa Utara", "Amerika Selatan"], why: "Pertumbuhan pabrik dan pembangkit listrik di Asia yang membuat permintaan melonjak." },
            { t: "card", title: "Uang dari bursa", art: "landmark", text: ["Waktu masuk menentukan banyak hal."], flow: { s: [["trending-up", "Juli 2008: saat harga batu bara tinggi, Adaro Energy melantai di bursa dan menghimpun sekitar Rp12,3 triliun, IPO terbesar di Indonesia saat itu.", "good"], ["trending-down", "Dua bulan kemudian Lehman bangkrut, dan harga komoditas ikut jatuh.", "bad"]] }, see: "IPO Adaro Energy" },
            { t: "card", title: "Ekspor dulu atau PLN dulu?", art: "zap", text: ["Lagi-lagi, penjual mengikuti harga terbaik."], flow: { s: [["trending-up", "Akhir 2021: harga batu bara dunia melambung.", "key"], ["ship", "Penambang lebih suka mengekspor daripada menjual ke PLN dengan harga patokan.", "bad"], ["zap", "Stok batu bara pembangkit menipis.", "bad"], ["lock", "Januari 2022: pemerintah melarang ekspor sebulan sampai pasokan dalam negeri dipenuhi. Jepang, Korea, dan Filipina memprotes."]] }, see: "Larangan ekspor batu bara sebulan" },
            { t: "tf", q: "Kewajiban pasokan dalam negeri (DMO) mengharuskan penambang menjual sebagian batu bara ke dalam negeri.", a: true, why: "Tujuannya agar pembangkit listrik dalam negeri tidak kekurangan saat harga dunia sedang tinggi." },
            { t: "order", q: "Batu bara Indonesia. Urutkan dari yang paling lama", items: ["Bakrie membeli Kaltim Prima Coal", "IPO Adaro Energy", "Larangan ekspor batu bara sebulan"], why: "Bakrie membeli Kaltim Prima Coal 2003, IPO Adaro 2008, larangan ekspor batu bara sebulan 2022." }
          ]
        },
        {
          id: "u9l3", title: "Nikel dan hilirisasi", icon: "ship",
          steps: [
            { t: "card", title: "Jangan jual mentah", art: "pickaxe", text: ["Bijih mentah dijual murah, padahal setelah diolah nilainya berlipat. UU Minerba 2009 mewajibkan mineral diolah di dalam negeri."], tip: "Kebijakan menaikkan nilai bahan mentah lewat pengolahan ini disebut hilirisasi.", see: "UU Minerba 2009" },
            { t: "pick", q: "Hilirisasi artinya...", opts: ["Mengolah bahan mentah di dalam negeri sebelum dijual", "Menjual semua tambang ke asing", "Mengurangi produksi tambang"], why: "Dari bijih menjadi logam atau bahan baterai, sehingga nilai tambahnya tinggal di dalam negeri." },
            { t: "card", title: "Larangan ekspor dan smelter", art: "factory", text: ["Indonesia punya cadangan nikel terbesar dunia. Ekspor bijih nikel dilarang sejak 2014, sempat dilonggarkan, lalu dilarang penuh mulai 2020."], calc: { h: "Ekspor nikel olahan per tahun", rows: [["2019", "≈ 3 miliar dolar"], ["Setelah smelter berdiri", "> 30 miliar dolar", "up good"]], note: "Smelter-nya dibangun investor, kebanyakan dari Tiongkok, seperti di Morowali." }, see: "Larangan ekspor bijih nikel" },
            { t: "tf", q: "Setelah diolah di dalam negeri, hasil penjualan nikel Indonesia naik jauh.", a: true, why: "Dari sekitar 3 miliar dolar setahun jadi lebih dari 30 miliar. Uni Eropa keberatan dan membawa larangan ekspornya ke WTO." },
            { t: "card", title: "Sisi gelapnya", art: "triangle-alert", text: ["Tambang juga membawa kerusakan lingkungan dan korupsi."], ex: "Dalam kasus tata niaga timah di Bangka Belitung, kerugian negara disebut Rp300 triliun, sebagian besar dari hitungan kerusakan lingkungan.", see: "Kasus korupsi tata niaga timah" },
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
            { t: "card", title: "Aturan 72", lead: "Bagi 72 dengan persen pertumbuhan per tahun: itulah lama uang berlipat dua.", art: "calculator", text: ["Contoh: tumbuh 8 persen setahun, uangnya berlipat dua dalam sekitar 9 tahun."], calc: { h: "Tumbuh 8 persen setahun", rows: [["72 ÷ 8", "9"], ["Uangmu jadi dua kali lipat dalam", "sekitar 9 tahun", "sum"]] } },
            { t: "pick", q: "Uangmu tumbuh 6 persen setahun. Kira-kira berapa lama jadi dua kali lipat?", opts: ["12 tahun", "6 tahun", "36 tahun"], why: "72 dibagi 6 = 12 tahun." },
            { t: "card", title: "Inflasi juga memakai aturan 72", art: "trending-up", text: ["Rumus yang sama berlaku terbalik, untuk harga barang."], calc: { h: "Inflasi 6 persen setahun", rows: [["72 ÷ 6", "12"], ["Harga barang jadi dua kali lipat dalam", "sekitar 12 tahun", "sum bad"]] }, post: ["Uang tunai yang didiamkan kehilangan daya belinya. Coba bagian Dulu vs sekarang untuk melihat berapa yang dibutuhkan hari ini agar setara dengan uang tahun lalu."] },
            { t: "tf", q: "Harga naik 4 persen, bunga tabunganmu 2 persen. Uangmu sekarang bisa membeli lebih sedikit.", a: true, why: "Uangmu bertambah 2 persen, tapi harga naik 4 persen. Harganya lari lebih cepat." },
            { t: "card", title: "Biaya kecil, efek besar", art: "receipt", text: ["Biaya 2 persen setahun terdengar kecil. Coba lihat efeknya setelah 30 tahun:"], calc: { h: "Rp10 juta selama 30 tahun", rows: [["Tumbuh 7 persen setahun", "≈ Rp76 juta", "good"], ["Dipotong biaya 2 persen, tumbuh 5 persen", "≈ Rp43 juta", "bad"]], note: "Selisihnya sekitar Rp33 juta, hampir setengah hasilnya hilang karena biaya." }, post: ["Karena itu Bogle meluncurkan index fund berbiaya murah, dan banyak investor biasa memakainya."], see: "Bogle meluncurkan index fund pertama" },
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
            { t: "card", title: "Merkantilisme", lead: "Di zaman VOC, Eropa percaya negara kaya kalau emasnya menumpuk.", art: "coins", text: ["Yang percaya adalah raja dan pedagang Eropa, dan yang dikumpulkan emas serta perak. Caranya:"], list: [["ship", "Ekspor sebanyak-banyaknya"], ["lock", "Impor sesedikit mungkin"], ["flag", "Kuasai koloni", "Sebagai sumber bahan mentah murah."]], see: "Buku Thomas Mun, pegangan kaum merkantilis, terbit" },
            { t: "pick", q: "Di zaman VOC, raja-raja Eropa mengira negara kaya kalau...", opts: ["Emas dan peraknya menumpuk", "Rakyatnya bebas berdagang", "Pajaknya rendah"], why: "Karena itu mereka mau menjual banyak, membeli sedikit, dan menguasai negeri lain. Namanya merkantilisme." },
            { t: "card", title: "Fisiokrat: kekayaan dari tanah", art: "wheat", text: ["Di Prancis, dokter raja François Quesnay menggambar ekonomi sebagai aliran yang berputar:"], flow: { s: [["wheat", "Petani.", "key"], ["castle", "Pemilik tanah."], ["hammer", "Pengrajin."]] }, tip: "Menurut kaum fisiokrat, hanya pertanian yang benar-benar menghasilkan lebih dari yang dipakai.", see: "Quesnay menggambar Tableau économique" },
            { t: "card", title: "Adam Smith: kekayaan dari kerja", art: "book-open", text: ["Smith membantah keduanya. Kekayaan bangsa adalah barang dan jasa yang diproduksi rakyatnya."], tip: "Pembagian kerja dan perdagangan bebas membuat semua orang lebih makmur, seolah dituntun invisible hand.", see: "Adam Smith menerbitkan The Wealth of Nations" },
            { t: "match", q: "Dari mana kekayaan sebuah negara? Pasangkan jawabannya", pairs: [["Merkantilisme", "Emas yang dikumpulkan"], ["Fisiokrat", "Tanah dan pertanian"], ["Adam Smith", "Orang yang bekerja dan berbagi tugas"]], why: "Pertanyaannya sama, jawabannya berubah dari zaman ke zaman." },
            { t: "order", q: "Dari merkantilis ke ekonomi klasik. Urutkan dari yang paling lama", items: ["Buku Thomas Mun, pegangan kaum merkantilis, terbit", "Quesnay menggambar Tableau économique", "Adam Smith menerbitkan The Wealth of Nations", "Ricardo menjelaskan keunggulan komparatif"], why: "Buku Thomas Mun 1664, Tableau économique Quesnay 1759, Adam Smith 1776, Ricardo 1817." }
          ]
        },
        {
          id: "u11l2", title: "Marx, marginal, dan Keynes", icon: "factory",
          steps: [
            { t: "card", title: "Marx dan surplus value", lead: "Marx: untung pemilik pabrik berasal dari kerja buruh yang tak dibayar penuh.", art: "factory", text: ["Karl Marx menyebut selisih itu surplus value."], post: ["Menurutnya kapitalisme akan terus dilanda krisis. Gagasannya jadi dasar negara-negara komunis abad ke-20."], see: "Marx menerbitkan Das Kapital" },
            { t: "card", title: "Paradoks air dan berlian", art: "droplets", text: ["Kenapa yang penting justru murah?"], vs: { a: ["droplets", "Air", "Sangat penting, tapi murah."], b: ["sparkles", "Berlian", "Tidak penting, tapi mahal."] }, post: ["Tahun 1871 Menger dan Jevons menjawab: harga ditentukan guna satu unit tambahan (marginal). Air berlimpah, jadi segelas lagi nyaris tak berharga."], ex: "Gelas air pertama saat haus sangat berharga; gelas kelima nyaris tidak.", see: "Revolusi marginal: Menger dan Jevons" },
            { t: "blank", q: "Kenapa segelas air murah? Karena harga mengikuti guna satu gelas ___.", opts: ["tambahan", "pertama", "kosong"], why: "Gelas pertama sangat berarti saat haus. Karena air banyak, satu gelas lagi hampir tidak ada harganya." },
            { t: "card", title: "Keynes: pemerintah harus turun tangan", art: "building-2", text: ["Great Depression tak kunjung pulih. Keynes bilang saat semua orang berhenti belanja, ekonomi bisa terjebak lesu lama."], post: ["Rival terbesarnya, Friedrich Hayek, memperingatkan lewat The Road to Serfdom (1944) bahwa perencanaan ekonomi oleh negara bisa mengikis kebebasan."], tip: "Jalan keluarnya: pemerintah belanja sendiri untuk menambal permintaan yang hilang, meski harus berutang.", see: "Keynes menerbitkan The General Theory" },
            { t: "tf", q: "Menurut Keynes, saat semua orang berhenti belanja, pemerintah sebaiknya ikut berhemat.", a: false, why: "Justru sebaliknya. Harus ada yang mulai belanja supaya orang kembali bekerja." },
            { t: "pick", q: "Siapa yang khawatir kebebasan orang hilang kalau negara mengatur seluruh ekonomi?", opts: ["Friedrich Hayek", "John Maynard Keynes", "Karl Marx"], why: "Ia menulisnya di The Road to Serfdom tahun 1944. Hayek adalah saingan terbesar Keynes." }
          ]
        },
        {
          id: "u11l3", title: "Inflasi, pajak, dan perasaan", icon: "brain",
          steps: [
            { t: "card", title: "Monetarisme", art: "printer", lead: "Monetarisme percaya inflasi terjadi karena uang yang beredar terlalu banyak.", text: ["Tahun 1970-an harga naik terus padahal ekonomi lesu, atau stagflasi. Resep Keynes, menambah belanja negara, tidak mempan."], tip: "Milton Friedman menjawab: inflasi selalu soal terlalu banyak uang. Volcker kemudian mengerem uang dan inflasi Amerika turun, meski harus lewat resesi.", see: "Friedman dan Schwartz menerbitkan A Monetary History" },
            { t: "blank", q: "Menurut Friedman, harga terus naik karena terlalu banyak ___.", opts: ["uang", "barang", "hujan"], why: "Uangnya bertambah lebih cepat dari barangnya." },
            { t: "card", title: "Supply-side", art: "receipt", text: ["Pendukungnya bilang turunkan pajak supaya orang lebih semangat bekerja dan berinvestasi."], calc: { h: "Reagan, 1981", rows: [["Pajak penghasilan tertinggi sebelumnya", "70%"], ["Sesudahnya", "50%", "down"]], note: "Ekonominya tumbuh, tapi defisitnya ikut membengkak." }, see: "Reagan memangkas pajak besar-besaran" },
            { t: "card", title: "Behavioral economics", art: "brain", text: ["Kahneman dan Tversky membuktikan manusia tidak serasional anggapan ekonom."], vs: { a: ["smile", "Mendapat Rp100 ribu", "Senang."], b: ["frown", "Kehilangan Rp100 ribu", "Terasa lebih sakit."] }, post: ["Ini disebut loss aversion."], see: "Kahneman dan Tversky menerbitkan teori prospek" },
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
            { t: "card", title: "Di luar bursa", art: "briefcase", text: ["Saham Unilever atau BCA bisa dibeli siapa saja di bursa. Tapi kebanyakan perusahaan di dunia tidak tercatat di bursa."], flow: { h: "Cara kerja private equity", s: [["briefcase", "Membeli saham perusahaan yang tidak tercatat di bursa.", "key"], ["wrench", "Memperbaikinya selama beberapa tahun."], ["tag", "Menjualnya lagi dengan harapan untung.", "good"]] } },
            { t: "pick", q: "Bagaimana private equity mencari untung?", opts: ["Membeli perusahaan, memperbaikinya, lalu menjualnya lagi", "Menyimpan uang di bank", "Membeli saham sedikit-sedikit tiap bulan"], why: "Untungnya baru terasa saat perusahaannya dijual lagi." },
            { t: "card", title: "GP dan LP", art: "handshake", text: ["Dana private equity punya dua pihak:"], vs: { a: ["briefcase", "GP (general partner)", "Pengelolanya, seperti KKR dan Blackstone."], b: ["landmark", "LP (limited partner)", "Pemilik uangnya: dana pensiun, asuransi, sovereign wealth fund, dan orang kaya."] }, post: ["Uang LP terkunci bertahun-tahun."] },
            { t: "card", title: "Skema 2 and 20", art: "percent", text: ["Pengelola private equity dibayar dengan dua cara:"], list: [["calendar", "2 persen per tahun", "Dari dana yang dikelola, untung atau rugi."], ["trophy", "20 persen keuntungan", "Disebut carried interest."]], post: ["Istilah carried interest berasal dari kapten kapal abad ke-16 yang mendapat 20 persen untung dari barang yang ia angkut."] },
            { t: "blank", q: "Dalam skema 2 and 20, pengelola mendapat ___ persen dari untungnya.", opts: ["20", "2", "50"], why: "Yang 2 persen dibayar tiap tahun, untung atau rugi." },
            { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["GP", "Yang mengelola uangnya"], ["LP", "Yang punya uangnya"], ["Carried interest", "Bagian untung untuk pengelola"], ["Exit", "Saat perusahaannya dijual lagi"]], why: "GP bekerja, LP menyetor uang. Untungnya dibagi saat exit." }
          ]
        },
        {
          id: "u12l2", title: "Membeli pakai utang", icon: "landmark",
          steps: [
            { t: "card", title: "Leveraged buyout", art: "hand-coins", text: ["Dalam leveraged buyout (LBO), sebagian besar harga beli dibayar dengan pinjaman."], flow: { s: [["hand-coins", "Pembeli meminjam untuk membayar sebagian besar harganya.", "key"], ["building-2", "Utangnya dibebankan ke perusahaan yang dibeli."], ["receipt", "Cicilannya dibayar dari laba perusahaan itu sendiri."]] }, post: ["LBO pertama yang tercatat dilakukan McLean Industries tahun 1955. Lalu lahir firma khusus LBO: KKR tahun 1976 dan Blackstone tahun 1985. Blackstone sendiri melantai di bursa tahun 2007."], see: "McLean Industries melakukan leveraged buyout pertama" },
            { t: "card", title: "Kenapa utang melipatgandakan hasil", art: "calculator", text: ["Utang membuat kenaikan kecil terasa besar bagi pemiliknya."], calc: { h: "Membeli perusahaan Rp800 miliar", rows: [["Equity (uang pemilik sendiri)", "Rp320 miliar"], ["Utang", "Rp480 miliar"], ["Dijual beberapa tahun kemudian", "Rp1.000 miliar", "up", "nilai perusahaan naik 25 persen"], ["Sisa utang dilunasi", "−Rp400 miliar", "down"], ["Equity sekarang", "Rp600 miliar", "sum good", "hampir dua kali lipat"]], note: "Coba sendiri di Explore › Buyout." } },
            { t: "tf", q: "Utang hanya memperbesar untung, tidak pernah memperbesar rugi.", a: false, why: "Kalau perusahaannya jatuh, yang meminjamkan dibayar dulu. Uang pemiliknya bisa habis semua." },
            { t: "card", title: "Barbarians at the Gate", lead: "Tahun 1988, KKR membeli RJR Nabisco senilai 25 miliar dolar.", art: "swords", text: ["Kesepakatan itu lahir dari perang tawaran. RJR Nabisco adalah perusahaan rokok dan biskuit raksasa."], post: ["Itu LBO terbesar di zamannya, dan kisahnya jadi buku serta film tentang keserakahan Wall Street."], see: "KKR mengambil alih RJR Nabisco" },
            { t: "pick", q: "Dalam LBO, utang untuk membeli perusahaan dibayar pakai apa?", opts: ["Untung perusahaan yang dibeli", "Pajak negara", "Tabungan karyawannya"], why: "Karena itu perusahaan yang dibeli dengan cara ini sering menghemat habis-habisan." },
            { t: "order", q: "Dari LBO pertama sampai Blackstone masuk bursa. Urutkan dari yang paling lama", items: ["McLean Industries melakukan leveraged buyout pertama", "KKR didirikan", "Blackstone didirikan", "KKR mengambil alih RJR Nabisco", "Blackstone melantai di bursa"], why: "McLean 1955, KKR berdiri 1976, Blackstone berdiri 1985, RJR Nabisco 1988, Blackstone melantai di bursa 2007." }
          ]
        },
        {
          id: "u12l3", title: "Private credit", icon: "coins",
          steps: [
            { t: "card", title: "Saat bank mundur", art: "landmark", text: ["Private credit tumbuh mengisi tempat yang ditinggalkan bank."], flow: { s: [["trending-down", "Krisis 2008.", "bad"], ["gavel", "Aturan bank diperketat. Bank mengurangi pinjaman berisiko ke perusahaan."], ["coins", "Dana investasi meminjamkan langsung ke perusahaan. Ini disebut private credit.", "key"]] }, see: "Lehman Brothers bangkrut" },
            { t: "pick", q: "Siapa yang memberi pinjaman dalam private credit?", opts: ["Dana investasi, bukan bank", "Bank sentral", "Pemerintah daerah"], why: "Bunganya lebih tinggi daripada di bank, tapi yang mengawasi lebih sedikit." },
            { t: "card", title: "Dua triliun dolar", lead: "Menurut IMF, pasar private credit dunia sudah di atas 2 triliun dolar.", art: "triangle-alert", text: ["Perkiraan itu untuk tahun 2024. IMF juga meminta pengawasan lebih ketat."], tip: "Masalahnya, pinjaman ini tidak diperdagangkan di bursa, jadi sulit diketahui nilai sebenarnya saat krisis datang.", see: "IMF: private credit tembus 2 triliun dolar" },
            { t: "tf", q: "Uang di private credit bisa diambil kapan saja, seperti menjual saham di bursa.", a: false, why: "Biasanya terkunci bertahun-tahun. Karena itu investornya meminta hasil yang lebih besar." },
            { t: "card", title: "Siapa pemilik uangnya", art: "users", text: ["Investor besar di private markets:"], list: [["piggy-bank", "Dana pensiun"], ["shield-check", "Perusahaan asuransi"], ["landmark", "Sovereign wealth fund"]], tip: "Jadi tabungan pensiun pekerja di banyak negara ikut tertanam di perusahaan yang dibeli private equity." },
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
            { t: "card", title: "Ingat lagi: sepotong perusahaan", art: "chart-pie", text: ["Saham adalah bukti kepemilikan sebagian kecil perusahaan."], vs: { a: ["trending-up", "Perusahaan untung dan tumbuh", "Harga sahamnya naik dan kamu bisa dapat dividen."], b: ["trending-down", "Perusahaan merugi", "Harga sahamnya bisa jatuh dalam. Kalau bangkrut, pemegang saham paling akhir dibayar."] } },
            { t: "card", title: "Dari VOC ke Wall Street", art: "landmark", text: ["Bursa saham lahir dari kebutuhan mempertemukan penjual dan pembeli saham."], flow: { s: [["ship", "1602: saham VOC, perusahaan pertama yang menjual saham ke publik, diperdagangkan di Amsterdam."], ["handshake", "1792: 24 broker menandatangani Kesepakatan Buttonwood di Wall Street.", "key"], ["building-2", "Kesepakatan itu menjadi cikal bakal Bursa New York."]] }, see: "Kesepakatan Buttonwood, cikal bakal Bursa New York" },
            { t: "pick", q: "Membeli saham artinya kamu...", opts: ["Memiliki sebagian kecil perusahaan", "Meminjamkan uang ke perusahaan", "Menitipkan uang di bank"], why: "Yang meminjamkan uang adalah pembeli obligasi. Pemegang saham adalah pemilik." },
            { t: "card", title: "Indeks: satu angka untuk seluruh pasar", art: "chart-line", text: ["Tahun 1896 Charles Dow merata-ratakan harga 12 saham besar. Lahirlah indeks saham pertama yang terkenal."], tip: "Di Indonesia, indeks yang paling sering disebut adalah IHSG.", see: "Indeks Dow Jones pertama diterbitkan" },
            { t: "tf", q: "Kalau indeks naik, berarti semua saham ikut naik.", a: false, why: "Indeks itu seperti nilai rata-rata satu kelas. Rata-ratanya bisa naik walaupun ada yang turun." },
            { t: "order", q: "Lahirnya pasar saham. Urutkan dari yang paling lama", items: ["VOC didirikan", "Kesepakatan Buttonwood, cikal bakal Bursa New York", "Indeks Dow Jones pertama diterbitkan", "Bursa efek pertama dibuka di Batavia"], why: "VOC 1602, Kesepakatan Buttonwood 1792, indeks Dow Jones 1896, bursa Batavia 1912." }
          ]
        },
        {
          id: "u13l2", title: "Harga dan risiko obligasi", icon: "receipt",
          steps: [
            { t: "card", title: "Meminjamkan, bukan memiliki", art: "receipt", lead: "Pemegang obligasi meminjamkan uang. Pemegang saham ikut memiliki.", text: [], vs: { a: ["receipt", "Obligasi", "Kuponnya sudah dijanjikan. Dibayar lebih dulu."], b: ["chart-pie", "Saham", "Hasilnya tergantung laba. Dapat sisanya."] }, tip: "Risikonya: kalau penerbitnya gagal bayar, uangmu bisa tidak kembali utuh." },
            { t: "card", title: "Seumur hampir 900 tahun", art: "history", text: ["Obligasi negara punya leluhur yang sangat tua."], flow: { s: [["ship", "1172: Venesia mewajibkan warga kaya meminjamkan uang ke negara dengan bunga."], ["landmark", "1751: Inggris menerbitkan consol, obligasi yang bunganya dibayar selamanya tanpa tanggal pelunasan.", "key"]] }, see: "Venesia menerbitkan prestiti, cikal bakal obligasi negara" },
            { t: "blank", q: "Bunga rutin yang dibayarkan obligasi disebut ___.", opts: ["kupon", "dividen", "pokok"], why: "Dividen adalah bagian laba untuk pemegang saham. Pokok adalah uang yang kamu pinjamkan." },
            { t: "card", title: "Harga dan yield bergerak berlawanan", art: "arrow-up-down", lead: "Yield adalah hasil setahun dibanding harga yang kamu bayar.", text: ["Obligasi bisa dijual lagi ke orang lain, jadi harganya naik turun. Kenapa turun saat suku bunga naik?"], flow: { s: [["percent", "Suku bunga naik.", "key"], ["receipt", "Obligasi lama yang kuponnya lebih rendah jadi kurang menarik."], ["trending-down", "Harganya turun.", "bad"], ["trending-up", "Bagi pembeli baru, yield-nya justru naik.", "good"]] }, tip: "Contoh: kuponnya Rp60.000. Beli di harga Rp1 juta, yield-nya 6 persen. Beli di harga Rp900.000, yield-nya 6,7 persen." },
            { t: "tf", q: "Kalau harga obligasi turun, yield-nya untuk pembeli baru ikut turun.", a: false, why: "Berlawanan: harga turun membuat yield naik, karena kupon yang sama didapat dengan harga lebih murah." },
            { t: "card", title: "Junk bond", art: "triangle-alert", lead: "Junk bond adalah obligasi dari peminjam berisiko, jadi bunganya tinggi.", text: ["Peminjam diberi peringkat kredit, semacam rapor kesanggupan membayar. Junk bond adalah yang rapornya rendah."], post: ["Tahun 1980-an Michael Milken di bank Drexel memakainya untuk mendanai pembelian banyak perusahaan, sampai Drexel bangkrut tahun 1990."], see: "Drexel Burnham Lambert bangkrut, akhir era junk bond" },
            { t: "pick", q: "Kenapa junk bond membayar bunga lebih tinggi?", opts: ["Karena risiko gagal bayarnya lebih tinggi", "Karena dijamin negara", "Karena jatuh temponya lebih pendek"], why: "Bunga tinggi adalah imbalan atas risiko. Makin rendah peringkat kredit, makin tinggi bunga yang diminta pembeli." }
          ]
        },
        {
          id: "u13l3", title: "Money market", icon: "wallet",
          steps: [
            { t: "card", title: "Pinjaman jangka pendek", art: "clock", text: ["Money market adalah tempat pinjam-meminjam kurang dari setahun:"], list: [["landmark", "Deposito", "Kamu meminjamkan ke bank."], ["receipt", "Treasury bill atau SPN", "Kamu meminjamkan ke negara."], ["file-text", "Commercial paper", "Kamu meminjamkan ke perusahaan besar."]], vs: { a: ["shield-check", "Kelebihannya", "Risikonya rendah dan mudah dicairkan."], b: ["minus", "Kekurangannya", "Hasilnya juga kecil."] } },
            { t: "match", q: "Pasangkan alat money market dengan penerbitnya", pairs: [["Deposito", "Bank"], ["Treasury bill atau SPN", "Negara"], ["Commercial paper", "Perusahaan besar"]], why: "Ketiganya pinjaman jangka pendek. Bedanya ada pada siapa yang berutang." },
            { t: "card", title: "Money market untuk orang biasa", art: "wallet", text: ["Tahun 1971 Bruce Bent dan Henry Brown membuat reksa dana pasar uang pertama. Orang biasa akhirnya bisa ikut menikmati bunga money market."], post: ["Nilai unitnya dijaga tetap 1 dolar, sehingga terasa seaman tabungan."], see: "Reserve Fund, reksa dana pasar uang pertama" },
            { t: "card", title: "Aman, tapi bukan nol risiko", art: "triangle-alert", text: ["Bahkan yang terasa seaman tabungan pun bisa goyah."], flow: { h: "September 2008", s: [["landmark", "Lehman Brothers bangkrut.", "bad"], ["trending-down", "Sehari kemudian, Reserve Primary Fund turun ke 97 sen karena memegang surat utang Lehman.", "bad"], ["users-round", "Investor panik menarik uang dari dana money market lain.", "bad"], ["shield-check", "Pemerintah Amerika terpaksa menjaminnya.", "key"]] }, see: "Reserve Primary Fund jatuh di bawah 1 dolar" },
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
            { t: "card", title: "Dana yang dilindungi", art: "shield-check", lead: "Hedge fund adalah dana investasi yang boleh bertaruh harga naik, juga harga turun.", text: ["Tahun 1949 Alfred Winslow Jones menggabungkan dua taruhan:"], vs: { a: ["trending-up", "Membeli", "Saham yang ia anggap bagus."], b: ["trending-down", "Short selling", "Bertaruh saham yang ia anggap jelek akan turun."] }, post: ["Kalau pasar jatuh, kerugian di satu sisi tertutup untung di sisi lain. Ia menyebutnya hedged fund, dan memungut 2 persen biaya kelola serta 20 persen dari keuntungan."], see: "Alfred Winslow Jones membuat hedge fund pertama" },
            { t: "pick", q: "Membeli saham yang dikira akan naik, sekaligus bertaruh saham lain akan turun. Namanya apa?", opts: ["Long-short", "IPO", "DCA"], why: "Long artinya membeli. Short artinya menjual saham pinjaman, lalu berharap membelinya lagi lebih murah." },
            { t: "card", title: "Siapa yang boleh ikut", art: "lock", text: ["Hedge fund hanya menerima investor terakreditasi: orang kaya dan lembaga yang dianggap paham risiko. Karena itu aturannya lebih longgar dari reksa dana:"], list: [["hand-coins", "Utang besar"], ["layers", "Derivatif", "Kontrak yang nilainya mengikuti harga barang lain."], ["earth", "Pasar mana pun"]] },
            { t: "card", title: "Para jenius yang terlalu yakin", art: "brain", text: ["LTCM dijalankan para bintang Wall Street dan dua peraih Nobel."], flow: { s: [["hand-coins", "Mereka memakai utang raksasa untuk taruhan yang dianggap pasti.", "key"], ["trending-down", "1998: krisis Asia dan Rusia membuat taruhannya berbalik.", "bad"], ["heart-crack", "LTCM rugi 4,6 miliar dolar.", "bad"], ["landmark", "14 bank terpaksa urunan menyelamatkannya."]] }, post: ["LTCM bukan satu-satunya. Quantum Fund, didirikan George Soros dan Jim Rogers tahun 1973, untung sekitar 1 miliar dolar tahun 1992 dengan bertaruh melawan poundsterling. Tahun 2021 Archegos runtuh karena utangnya terlalu besar."], see: "LTCM runtuh dan diselamatkan 14 bank" },
            { t: "tf", q: "Siapa saja bisa membeli hedge fund lewat aplikasi, seperti reksa dana.", a: false, why: "Hanya untuk orang yang sangat kaya dan lembaga besar, karena risikonya tinggi dan aturannya longgar." },
            { t: "order", q: "Kisah hedge fund. Urutkan dari yang paling lama", items: ["Alfred Winslow Jones membuat hedge fund pertama", "Soros dan Rogers mendirikan Quantum Fund", "Black Wednesday: Soros mengalahkan Bank of England", "LTCM runtuh dan diselamatkan 14 bank", "Archegos runtuh"], why: "Hedge fund pertama 1949, Quantum Fund 1973, Black Wednesday 1992, LTCM 1998, Archegos 2021. Utang besar bisa membawa untung raksasa, dan juga keruntuhan." }
          ]
        },
        {
          id: "u14l2", title: "Venture capital dan angel", icon: "rocket",
          steps: [
            { t: "card", title: "Angel: uang pribadi, paling awal", art: "sparkles", text: ["Angel investor adalah orang kaya yang menanam uang pribadinya di usaha yang baru mulai. Istilahnya dari teater Broadway, untuk pemodal pertunjukan yang nyaris tutup."], ex: "Tahun 1998 Andy Bechtolsheim memberi 100 ribu dolar untuk Google yang masih dijalankan dua mahasiswa Stanford.", see: "Bechtolsheim memberi cek 100 ribu dolar untuk Google" },
            { t: "card", title: "Venture capital: uang orang lain, banyak taruhan", lead: "Venture capital menyebar uang investor besar ke banyak startup.", art: "rocket", text: ["Uangnya berasal dari dana pensiun dan orang kaya, dikelola oleh firma venture capital."], ex: "Tahun 1957 ARD menanam 70 ribu dolar di Digital Equipment Corporation. Nilainya melonjak berlipat-lipat dan menjadi kisah sukses venture capital pertama.", see: "ARD, firma venture capital pertama, berdiri" },
            { t: "match", q: "Pasangkan sumber uang dengan cirinya", pairs: [["Angel investor", "Uang pribadinya, paling awal"], ["Venture capital", "Uang banyak orang, disebar ke banyak startup"], ["Bootstrapping", "Uang pendirinya sendiri"]], why: "Makin awal masuk, makin besar risikonya. Kalau berhasil, hasilnya juga paling besar." },
            { t: "card", title: "Tahap-tahap pendanaan", art: "route", text: ["Startup biasanya melewati beberapa tahap pendanaan:"], flow: { s: [["user", "Bootstrapping: uang pendirinya sendiri."], ["sprout", "Seed: dari angel investor."], ["rocket", "Seri A, B, C: dari venture capital."], ["landmark", "Ujungnya IPO di bursa atau dibeli perusahaan lain. Di situlah para investor awal menikmati hasilnya.", "good"]] }, ex: "Gojek dan Tokopedia melewati banyak putaran pendanaan sebelum bergabung dan IPO sebagai GoTo." },
            { t: "tf", q: "Kebanyakan startup yang didanai venture capital akhirnya sukses besar.", a: false, why: "Kebanyakan gagal. Satu atau dua yang berhasil menutup kerugian semuanya." },
            { t: "blank", q: "Angel investor memakai uang ___.", opts: ["pribadinya", "temannya", "pemerintah"], why: "Contohnya Peter Thiel. Tahun 2004 ia menanam 500 ribu dolar untuk sekitar 10 persen saham Facebook." }
          ]
        },
        {
          id: "u14l3", title: "Trust fund", icon: "lock",
          steps: [
            { t: "card", title: "Wadah, bukan jenis investasi", art: "lock", text: ["Trust adalah cara hukum menitipkan harta. Isinya bisa saham, obligasi, properti, atau uang tunai. Ada tiga pihak:"], list: [["user", "Settlor", "Pemilik yang menyerahkan harta."], ["landmark", "Trustee", "Pengelola harta itu."], ["users", "Beneficiary", "Orang yang menerima manfaatnya."]], ex: "Kakek menitipkan saham ke bank, dan cucunya menerima uang bulanan sampai umur 25 tahun." },
            { t: "match", q: "Siapa melakukan apa dalam trust?", pairs: [["Settlor", "Menitipkan hartanya"], ["Trustee", "Mengurus harta itu"], ["Beneficiary", "Menikmati hasilnya"]], why: "Seperti kakek yang menitipkan celengan ke orang tepercaya untuk cucunya." },
            { t: "card", title: "Lahir dari menghindari pungutan", art: "castle", text: ["Trust lahir dari akal-akalan bangsawan Inggris."], flow: { s: [["castle", "Abad pertengahan: bangsawan menitipkan tanah ke orang lain supaya lolos dari pungutan raja."], ["crown", "1536: Henry VIII membatasinya lewat Statute of Uses.", "key"], ["scroll-text", "Para pengacara mencari celah, dan dari situ trust modern berkembang."]] }, see: "Statute of Uses: Henry VIII menertibkan cikal bakal trust" },
            { t: "card", title: "Trust yang jadi monopoli", art: "crown", text: ["Tahun 1882 Rockefeller menyerahkan saham puluhan perusahaan minyak ke satu kelompok trustee: Standard Oil Trust."], tip: "Sejak itu kata trust di Amerika identik dengan monopoli, dan undang-undang untuk melawannya disebut antitrust.", see: "Standard Oil Trust dibentuk" },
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
  u2l2: { goal: "Menjelaskan kenapa bank bisa kolaps kalau semua nasabah panik bersamaan.", recap: ["Sebagian besar uang tabungan sedang dipinjamkan, bukan disimpan di brankas.", "Rush terjadi saat nasabah menarik uang bersamaan karena takut.", "Penutupan 16 bank tahun 1997 tanpa penjaminan memperparah kepanikan."] },
  u2l3: { goal: "Kenal LPS dan OJK, dan tahu tugasnya.", recap: ["LPS mengganti tabunganmu kalau bankmu tutup, sampai Rp2 miliar.", "OJK mengawasi bank dan aplikasi pinjaman.", "Kalau bunganya terlalu tinggi, curigai dulu."] },
  u3l1: { goal: "Menjelaskan inflasi dengan contoh sehari-hari dan penyebab paling klasiknya.", recap: ["Inflasi adalah naiknya harga-harga secara umum.", "Yang turun adalah daya beli, bukan angka di uangnya.", "Uang yang bertambah jauh lebih cepat dari barang mendorong harga naik."] },
  u3l2: { goal: "Tahu kenapa harga bisa naik gila-gilaan.", recap: ["Hiperinflasi artinya harga naik gila-gilaan, bisa setiap hari.", "Penyebabnya hampir selalu sama: uang dicetak terus-menerus.", "Indonesia pernah mengalaminya tahun 1960-an."] },
  u3l3: { goal: "Menjelaskan alat utama bank sentral untuk menjinakkan inflasi.", recap: ["Bank Indonesia adalah bank sentral, bank-nya bank.", "Bunga naik membuat pinjaman mahal dan meredam harga.", "Bunga turun membuat pinjaman murah dan mendorong ekonomi."] },
  u4l1: { goal: "Membaca kurs dan tahu artinya saat rupiah melemah atau menguat.", recap: ["Kurs adalah harga satu mata uang dalam mata uang lain.", "Rupiah melemah: butuh lebih banyak rupiah untuk satu dolar.", "Rupiah lemah membuat impor mahal tapi ekspor lebih laku."] },
  u4l2: { goal: "Membedakan kurs yang dipatok dan yang mengambang, serta arti devaluasi.", recap: ["Bretton Woods mematok mata uang ke dolar, dan dolar ke emas, sampai 1971.", "Kurs mengambang dibiarkan bergerak mengikuti pasar.", "Devaluasi adalah pelemahan mata uang yang disengaja pemerintah."] },
  u4l3: { goal: "Menjelaskan bagaimana utang dolar membuat krisis 1998 begitu parah.", recap: ["Utang dalam dolar, pendapatan dalam rupiah: berbahaya saat rupiah jatuh.", "Rupiah jatuh, utang membengkak, perusahaan dan bank ambruk.", "Pelajarannya: cocokkan mata uang utang dengan mata uang pendapatan."] },
  u5l1: { goal: "Mengerti apa artinya punya saham, dan kenapa saham dibuat.", recap: ["Punya saham artinya ikut memiliki sedikit dari sebuah perusahaan.", "Saham dibuat supaya biaya dan risikonya ditanggung bersama.", "Harganya bisa naik, bisa turun."] },
  u5l2: { goal: "Mengenali tanda-tanda bubble dan memahami kenapa crash bisa terjadi sangat cepat.", recap: ["Bubble terbentuk saat harga naik karena ikut-ikutan, bukan karena nilai.", "Crash adalah kejatuhan harga yang cepat dan dalam.", "Hampir setiap bubble dibenarkan dengan kalimat 'kali ini berbeda'."] },
  u5l3: { goal: "Mengenal tiga cara berpikir investor legendaris: nilai, waktu, dan biaya murah.", recap: ["Beli di bawah nilai sebenarnya, dengan margin keamanan.", "Compound interest membuat hasil menumpuk di atas hasil.", "Index fund berbiaya murah sering mengalahkan pengelola yang mahal."] },
  u6l1: { goal: "Membaca APBN seperti dompet keluarga dan memahami harga sebuah subsidi.", recap: ["APBN adalah rencana pemasukan dan belanja negara setahun.", "Pemasukan terbesar dari pajak.", "Subsidi membuat harga murah untuk pembeli, tapi mahal untuk APBN."] },
  u6l4: { goal: "Mengerti apa itu obligasi, dan kenapa namanya begitu.", recap: ["Obligasi adalah catatan utang dari negara atau perusahaan.", "Kamu meminjamkan uang, dapat bunga, lalu uangmu kembali.", "Bond artinya ikatan: janji harus ditepati."] },
  u6l2: { goal: "Menjelaskan cara negara berutang dan kapan utangnya jadi masalah.", recap: ["Belanja lebih besar dari pemasukan disebut defisit, dan ditutup dengan utang.", "Di Indonesia, obligasi negara disebut SBN.", "Utang bermasalah saat tidak bisa dibayar, seperti Pertamina 1975."] },
  u6l3: { goal: "Menjelaskan untung dan bahaya negara yang hidup dari hasil bumi.", recap: ["Lonjakan harga minyak 1970-an membanjiri kas negara.", "Saat harga jatuh tahun 1986, penerimaan ikut anjlok.", "Karena itu Indonesia mendorong ekspor di luar migas."] },
  u7l1: { goal: "Menceritakan urutan krisis 1998: dari kurs, ke utang, ke bank.", recap: ["Kurs stabil membuat utang dolar terasa aman.", "Rupiah dilepas, jatuh, dan utang dolar membengkak.", "Bank ditutup tanpa penjaminan, kepanikan menyebar."] },
  u7l2: { goal: "Menjelaskan bagaimana kredit rumah di Amerika mengguncang dunia tahun 2008.", recap: ["Kredit rumah ke peminjam lemah (subprime) dikemas jadi surat berharga.", "Saat harga rumah turun, surat berharga itu jatuh dan bank-bank rugi.", "Indonesia terguncang, tapi LPS mencegah rush seperti 1998."] },
  u7l3: { goal: "Membedakan krisis Covid dari krisis keuangan dan memahami arti resesi.", recap: ["Krisis Covid datang dari ekonomi yang direm, bukan dari bank.", "Resesi: dua kuartal berturut-turut ekonomi menyusut.", "Pemerintah melebarkan defisit untuk menolong rakyat dan usaha."] },
  u8l1: { goal: "Menjelaskan bagaimana sebuah negara bisa gagal bayar.", recap: ["Negara berutang lewat obligasi.", "Utang dalam mata uang asing berbahaya karena tidak bisa dicetak sendiri.", "Gagal bayar (default) membuat negara sulit meminjam lagi."] },
  u8l2: { goal: "Menimbang dua sisi utang bagi perusahaan.", recap: ["Utang bisa membuat perusahaan tumbuh jauh lebih cepat.", "Cicilan tetap wajib dibayar, untung atau rugi.", "Evergrande dan APP menunjukkan bahayanya saat bisnis melambat."] },
  u8l3: { goal: "Menjelaskan kenapa harga obligasi turun saat suku bunga naik.", recap: ["Bunga naik, obligasi lama berkupon rendah jadi kurang menarik dan harganya turun.", "SVB ambruk karena memegang banyak obligasi yang nilainya turun.", "Utang juga soal kendali: utang IMF datang dengan syarat."] },
  u9l1: { goal: "Memahami peran sawit dalam ekonomi Indonesia dan dilema ekspor versus dalam negeri.", recap: ["Indonesia dan Malaysia menguasai sebagian besar sawit dunia.", "Harga dunia tinggi bisa membuat minyak goreng langka di dalam negeri.", "Biodiesel (B30 sampai B40) menyerap sawit dan mengurangi impor solar."] },
  u9l2: { goal: "Menjelaskan naik-turunnya bisnis batu bara Indonesia.", recap: ["Permintaan Tiongkok dan India menarik ekspor batu bara.", "Harga tinggi membuat IPO besar seperti Adaro (2008).", "Saat harga dunia melambung, pasokan untuk PLN bisa terancam."] },
  u9l3: { goal: "Menjelaskan apa itu hilirisasi, kenapa nikel jadi contohnya, dan apa sisi gelapnya.", recap: ["Hilirisasi: bahan mentah diolah di dalam negeri supaya nilainya naik.", "Larangan ekspor bijih nikel mendorong pembangunan smelter.", "Tambang juga membawa kerusakan lingkungan dan korupsi."] },
  u10l1: { goal: "Tahu apa itu dana darurat dan di mana menyimpannya.", recap: ["Dana darurat adalah uang untuk kejadian yang tidak terduga.", "Orang dewasa biasanya menyimpan cukup untuk hidup 3 sampai 6 bulan.", "Simpan di tempat yang aman dan gampang diambil."] },
  u10l2: { goal: "Memakai aturan 72 untuk menghitung efek waktu, inflasi, dan biaya.", recap: ["Aturan 72: 72 dibagi persen per tahun = tahun untuk jadi dua kali lipat.", "Inflasi 6 persen membuat harga dua kali lipat dalam sekitar 12 tahun.", "Biaya 2 persen per tahun bisa memakan sebagian besar hasil jangka panjang."] },
  u10l3: { goal: "Mengenali tanda-tanda penipuan uang.", recap: ["Untung besar, pasti, tanpa risiko: itu tanda penipuan.", "Skema Ponzi membayar orang lama pakai uang orang baru.", "Selalu cek dulu: diawasi OJK atau tidak."] },
  u11l1: { goal: "Membandingkan tiga jawaban awal tentang sumber kekayaan: emas, tanah, dan kerja.", recap: ["Merkantilisme: negara kaya kalau emasnya menumpuk.", "Fisiokrat: kekayaan sejati datang dari tanah.", "Adam Smith: kekayaan adalah hasil kerja dan perdagangan."] },
  u11l2: { goal: "Memahami tiga lompatan pemikiran: Marx, revolusi marginal, dan Keynes.", recap: ["Marx: untung pemilik datang dari surplus value hasil kerja buruh.", "Marginalis: harga ditentukan guna satu unit tambahan.", "Keynes: saat semua berhenti belanja, pemerintah harus turun tangan."] },
  u11l3: { goal: "Mengenal jawaban atas stagflasi 1970-an dan temuan bahwa manusia tidak selalu rasional.", recap: ["Monetarisme: inflasi selalu soal terlalu banyak uang.", "Supply-side: turunkan pajak supaya orang lebih semangat bekerja dan berinvestasi.", "Behavioral economics: rugi terasa lebih sakit dari untung yang sama besar."] },
  u12l1: { goal: "Menjelaskan apa itu private equity, siapa pengelolanya, dan bagaimana mereka dibayar.", recap: ["Private equity membeli perusahaan yang tidak ada di bursa.", "GP mengelola, LP menyetor uang.", "Skema 2 and 20: biaya 2 persen per tahun ditambah 20 persen keuntungan."] },
  u12l2: { goal: "Menghitung kenapa utang bisa melipatgandakan untung (dan rugi) dalam leveraged buyout.", recap: ["LBO: membeli perusahaan dengan banyak utang.", "Utang dicicil dari laba perusahaan yang dibeli.", "Kalau nilainya jatuh, equity bisa habis lebih dulu."] },
  u12l3: { goal: "Menjelaskan munculnya private credit dan siapa pemilik uangnya.", recap: ["Setelah 2008, dana investasi mengisi celah pinjaman yang ditinggalkan bank.", "Pasarnya sudah sekitar 2 triliun dolar dan sulit diawasi.", "Uangnya sering berasal dari dana pensiun dan asuransi biasa."] },
  u13l1: { goal: "Menyambung dasar saham ke sejarah bursa dan cara membaca indeks.", recap: ["VOC adalah perusahaan pertama yang sahamnya diperdagangkan publik.", "Kesepakatan Buttonwood 1792 menjadi cikal bakal Bursa New York.", "Indeks seperti IHSG merangkum naik-turunnya banyak saham dalam satu angka."] },
  u13l2: { goal: "Menjelaskan kenapa harga obligasi naik turun, apa itu yield, dan risikonya.", recap: ["Pemegang obligasi dibayar lebih dulu daripada pemegang saham.", "Harga obligasi dan yield bergerak berlawanan.", "Peringkat rendah berarti risiko tinggi dan bunga tinggi: junk bond."] },
  u13l3: { goal: "Menjelaskan money market dan kenapa 'aman' tidak sama dengan 'tanpa risiko'.", recap: ["Money market: pinjaman jangka pendek di bawah setahun.", "Reksa dana pasar uang membuka money market untuk orang biasa.", "Tahun 2008 sebuah dana pasar uang sempat jatuh di bawah 1 dolar."] },
  u14l1: { goal: "Menjelaskan asal nama hedge fund, siapa yang boleh ikut, dan risikonya.", recap: ["Hedge fund awalnya memagari risiko dengan long dan short sekaligus.", "Hanya untuk investor terakreditasi, aturannya lebih longgar.", "LTCM menunjukkan bahaya utang besar walau dijalankan para jenius."] },
  u14l2: { goal: "Membedakan angel investor dan venture capital, serta tahap-tahap pendanaan startup.", recap: ["Angel memakai uang pribadi di tahap paling awal.", "Venture capital memakai uang orang lain dan menyebar ke banyak startup.", "Urutannya: uang pendiri, seed, seri A, B, C, lalu IPO atau dijual."] },
  u14l3: { goal: "Menjelaskan trust sebagai wadah hukum, dan kenapa trust di Amerika identik dengan monopoli.", recap: ["Trust: harta dititipkan ke trustee untuk kepentingan beneficiary.", "Bentuk ini lahir dari bangsawan Inggris yang menghindari pungutan raja.", "Standard Oil Trust membuat kata trust identik dengan monopoli, lalu lahir undang-undang antitrust."] }
};

// Urutan belajar: dasar dulu, baru yang lanjut. Saham, obligasi, dan money market langsung setelah pengenalan saham;
// hedge fund dan venture capital sebelum private equity; mazhab ekonomi sebagai penutup.
{
  const L = window.LEARN, ord = ["u0", "u1", "u2", "u3", "u4", "u5", "u13", "u6", "u7", "u8", "u9", "u10", "u14", "u12", "u11"];
  L.units = ord.map(id => L.units.find(u => u.id === id)).filter(Boolean).concat(L.units.filter(u => !ord.includes(u.id)));
}
