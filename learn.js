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
          id: "u0l1", title: "Serba terbatas", icon: "hourglass",
          steps: [
            { t: "card", title: "Keinginan vs sumber daya", text: ["Masalah dasar ekonomi selalu datang berpasangan:"], vs: { a: ["sparkles", "Keinginan: tak terbatas", "Punya motor ingin mobil, punya rumah ingin yang lebih besar."], b: ["hourglass", "Sumber daya: terbatas", "Tanah, air, tenaga, waktu, dan uang."] }, post: ["Keadaan ini disebut kelangkaan."], ex: "Uang jajanmu Rp100 ribu, tapi yang ingin kamu beli totalnya Rp500 ribu." },
            { t: "pick", q: "Kelangkaan artinya...", opts: ["Yang diinginkan lebih banyak daripada yang tersedia", "Barang yang sudah tidak diproduksi", "Harga yang selalu turun"], why: "Hampir semua hal langka dalam arti ini, bahkan waktu. Sehari cuma 24 jam." },
            { t: "card", title: "Jadi harus memilih", text: ["Karena tidak semua bisa didapat, kita harus memilih.", "Kalau semua serba berlimpah seperti udara, tidak perlu ada ilmu ekonomi. Udara gratis justru karena tidak langka."], tip: "Ilmu ekonomi pada dasarnya ilmu tentang memilih." },
            { t: "tf", q: "Udara yang kita hirup tidak punya harga karena jumlahnya berlimpah.", a: true, why: "Barang yang berlimpah untuk semua orang tidak perlu diperebutkan, jadi tidak ada yang mau membayarnya." },
            { t: "pick", q: "Mana yang BUKAN sumber daya yang terbatas?", opts: ["Keinginan manusia", "Waktu", "Lahan pertanian"], why: "Keinginan justru tak terbatas. Itulah pasangan masalahnya: keinginan tak terbatas, sumber daya terbatas." },
            { t: "blank", q: "Ilmu ekonomi lahir dari masalah ___: keinginan banyak, sumber daya sedikit.", opts: ["kelangkaan", "kemiskinan", "perang"], why: "Orang kaya pun menghadapi kelangkaan, misalnya waktu. Jadi kelangkaan berbeda dengan miskin." }
          ]
        },
        {
          id: "u0l2", title: "Opportunity cost dan harga", icon: "scale",
          steps: [
            { t: "card", title: "Harga tersembunyi setiap pilihan", text: ["Setiap memilih sesuatu, kamu melepas pilihan lain. Pilihan terbaik yang kamu lepas disebut opportunity cost."], vs: { a: ["briefcase", "Kerja sampingan", "Sabtu ini kamu dapat Rp150 ribu."], b: ["users", "Nongkrong", "Biayanya uang jajan, ditambah Rp150 ribu yang tidak jadi kamu dapat."] }, tip: "Rp150 ribu yang dilepas itulah opportunity cost nongkrong." },
            { t: "pick", q: "Kamu memilih kuliah 4 tahun daripada langsung bekerja. Apa biaya peluangnya?", opts: ["Gaji 4 tahun yang tidak kamu dapat", "Hanya uang kuliahnya", "Tidak ada biayanya"], why: "Opportunity cost menghitung kesempatan yang hilang, bukan hanya uang yang keluar." },
            { t: "card", title: "Langka berarti mahal", text: ["Harga adalah sinyal kelangkaan."], vs: { a: ["trending-up", "Pembeli banyak, barang sedikit", "Harga naik."], b: ["trending-down", "Barang berlimpah", "Harga turun."] }, ex: "Pala dulu hanya tumbuh di Kepulauan Banda, sehingga di Eropa harganya luar biasa mahal. Demi menguasainya, VOC membantai orang Banda.", see: "Pembantaian Banda dan monopoli pala" },
            { t: "tf", q: "Monopoli adalah cara membuat barang tetap langka supaya bisa dijual mahal.", a: true, why: "Kalau hanya satu penjual, ia bisa mengatur jumlah barang dan harganya." },
            { t: "card", title: "Pulau Run atau Manhattan?", art: "map-pin", text: ["Tahun 1667 Belanda memilih mempertahankan Pulau Run dan membiarkan Inggris memegang Manhattan."], vs: { a: ["sprout", "Pulau Run", "Pulau pala kecil di Banda. Saat itu pala jauh lebih langka dan berharga."], b: ["building-2", "Manhattan", "Dibiarkan dipegang Inggris."] }, tip: "Pilihan itu masuk akal saat itu. Nilai sesuatu bergantung pada kelangkaannya saat itu, dan bisa berubah.", see: "Perjanjian Breda: Pulau Run ditukar Manhattan" },
            { t: "pick", q: "Mencetak uang lebih banyak tanpa menambah barang biasanya membuat...", opts: ["Harga naik", "Barang jadi berlimpah", "Semua orang lebih kaya"], why: "Barangnya tetap terbatas. Uang yang lebih banyak berebut barang yang sama, jadi harganya yang naik." }
          ]
        },
        {
          id: "u0l3", title: "Asal kata ekonomi", icon: "book-open",
          steps: [
            { t: "card", title: "Oikos + nomos", text: ["Kata ekonomi berasal dari bahasa Yunani oikonomia, gabungan dua kata:"], list: [["house", "oikos", "rumah tangga"], ["scroll-text", "nomos", "aturan atau pengelolaan"]], post: ["Arti aslinya 'mengurus rumah tangga': membagi harta, makanan, dan tenaga yang terbatas supaya cukup. Sekitar 2.400 tahun lalu, Xenophon menulis buku berjudul Oeconomicus tentang hal itu."], see: "Xenophon menulis Oeconomicus", nm: null },
            { t: "pick", q: "Apa arti asli kata Yunani oikonomia?", opts: ["Mengurus rumah tangga", "Mencari untung", "Ilmu tentang uang"], why: "Oikos (rumah tangga) + nomos (aturan). Masalahnya sama dengan ekonomi modern: mengatur yang terbatas." },
            { t: "card", title: "Dari rumah ke negara", art: "history", text: ["Lama-lama yang diurus bukan lagi rumah tangga, tapi negara."], flow: { h: "Perjalanan sebuah nama", s: [["scroll-text", "1615: Antoine de Montchrestien memakai istilah 'ekonomi politik', mengurus rumah tangga sebuah negara."], ["book-open", "Adam Smith pun menyebut bidangnya political economy."], ["graduation-cap", "1890: buku Alfred Marshall ikut mempopulerkan nama economics."], ["scale", "1932: Lionel Robbins mendefinisikannya sebagai ilmu tentang memilih di tengah kelangkaan.", "key"]] }, see: "Montchrestien memperkenalkan istilah ekonomi politik" },
            { t: "tf", q: "Kata 'ekonomis' yang berarti hemat berasal dari akar kata yang sama dengan ilmu ekonomi.", a: true, why: "Mengurus rumah tangga dengan cermat berarti hemat. Arti itu masih hidup di 'ekonomis' dan 'kelas ekonomi'." },
            { t: "match", q: "Pasangkan tokoh dengan sumbangannya", pairs: [["Xenophon", "Menulis Oeconomicus"], ["Montchrestien", "Memakai istilah ekonomi politik"], ["Adam Smith", "The Wealth of Nations"], ["Lionel Robbins", "Ekonomi sebagai ilmu kelangkaan"]], why: "Empat orang, empat langkah: dari mengurus rumah tangga sampai ilmu tentang pilihan saat sumber daya terbatas." },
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
          id: "u1l1", title: "Dari barter ke koin", icon: "coins",
          steps: [
            { t: "card", title: "Repotnya barter", text: ["Bayangkan kamu punya beras dan butuh ikan. Kamu harus menemukan nelayan yang kebetulan juga butuh beras. Tukar barang langsung seperti ini disebut barter."], vs: { a: ["wheat", "Kamu", "Punya beras, butuh ikan."], b: ["ship", "Nelayan", "Punya ikan, tapi harus kebetulan butuh beras juga."] }, post: ["Dua orang harus saling butuh barang satu sama lain pada saat yang sama. Itu jarang terjadi."], ex: "Petani yang butuh sandal harus mencari tukang sandal yang sedang mau beras." },
            { t: "pick", q: "Apa masalah utama barter?", opts: ["Harus menemukan orang yang punya barang yang kamu mau dan juga mau barangmu", "Barang jadi terlalu murah", "Pemerintah melarangnya"], why: "Barter butuh 'kebetulan ganda': kamu mau barangnya, dia mau barangmu. Uang menghapus syarat itu." },
            { t: "card", title: "Lahirnya koin", lead: "Sekitar 600 SM, orang Lydia mulai mencetak koin logam bercap raja.", art: "coins", text: ["Lydia kini termasuk wilayah Turki. Kepingnya dibuat dari logam berharga."], tip: "Cap itu seperti jaminan: isi logamnya sudah ditimbang, jadi orang tidak perlu menimbang lagi setiap kali berdagang.", see: "Koin pertama dicetak di Lydia" },
            { t: "tf", q: "Koin pertama di dunia dibuat dari kertas.", a: false, why: "Koin pertama di Lydia dibuat dari electrum, campuran alami emas dan perak." },
            { t: "blank", q: "Cap raja pada koin berfungsi sebagai ___ bahwa isinya sudah benar.", opts: ["jaminan", "hiasan", "pajak"], why: "Cap penguasa menjamin berat dan kadar logamnya, jadi semua orang langsung percaya." },
            { t: "pick", q: "Kenapa uang bisa menggantikan barter?", opts: ["Semua orang mau menerimanya", "Bentuknya selalu dari emas", "Uang tidak bisa hilang"], why: "Kamu menerima uang karena yakin orang lain juga akan menerimanya. Itu inti dari uang." }
          ]
        },
        {
          id: "u1l2", title: "Uang kertas dan kepercayaan", icon: "banknote",
          steps: [
            { t: "card", title: "Dari surat titipan", art: "scroll-text", text: ["Di Tiongkok, koin besi terlalu berat untuk dibawa jauh."], flow: { s: [["coins", "Pedagang menitipkan koin besinya."], ["scroll-text", "Mereka membawa kertas tanda titipan sebagai gantinya."], ["landmark", "1024: pemerintah menerbitkan kertas itu sendiri. Namanya jiaozi, salah satu uang kertas pertama di dunia.", "key"]] }, see: "Uang kertas jiaozi di Tiongkok" },
            { t: "card", title: "Kenapa kertas bisa berharga?", art: "banknote", text: ["Bahan selembar Rp100.000 itu murah. Ia berharga karena kita yakin besok warung, tukang ojek, dan kantor pajak tetap mau menerimanya."], tip: "Uang seperti ini disebut uang fiat: berharga karena kepercayaan dan aturan negara, bukan karena bahannya.", ex: "Kalau besok semua orang menolak rupiah, lembaran di dompetmu tinggal kertas biasa." },
            { t: "pick", q: "Kenapa uang kertas Rp100.000 berharga?", opts: ["Semua orang percaya dan negara mewajibkannya", "Kertasnya sangat mahal", "Setiap lembar dijamin emas di bank"], why: "Sejak 1971 uang dunia tidak lagi dijamin emas. Nilainya bergantung pada kepercayaan." },
            { t: "tf", q: "Kalau pemerintah mencetak uang kertas terlalu banyak, nilainya bisa jatuh.", a: true, why: "Itu yang terjadi pada jiaozi: Dinasti Song mencetak berlebihan untuk membiayai perang, dan nilainya merosot." },
            { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Barter", "Tukar barang dengan barang"], ["Koin", "Logam bercap penguasa"], ["Uang fiat", "Berharga karena kepercayaan"], ["Jiaozi", "Uang kertas awal Tiongkok"]], why: "Bentuk uang terus berubah, dari barang ke logam ke kertas. Nilainya makin bergantung pada kepercayaan." },
            { t: "order", q: "Dari koin ke uang kertas. Urutkan dari yang paling lama", items: ["Koin pertama dicetak di Lydia", "Uang kertas jiaozi di Tiongkok", "Oeang Republik Indonesia (ORI) diterbitkan"], why: "Koin Lydia sekitar 600 SM, jiaozi Tiongkok 1024, lalu Oeang Republik Indonesia (ORI) tahun 1946, uang pertama Indonesia merdeka." }
          ]
        },
        {
          id: "u1l3", title: "Uang jadi digital", icon: "zap",
          steps: [
            { t: "card", title: "Uang hanyalah angka", art: "smartphone", text: ["Sekarang sebagian besar uang hanyalah catatan di komputer bank. Saat kamu transfer, tidak ada uang kertas yang berpindah."], calc: { h: "Transfer Rp100 ribu ke temanmu", rows: [["Rekeningmu", "−Rp100.000", "down"], ["Rekening temanmu", "+Rp100.000", "up"]], note: "Bank hanya mengurangi angka di satu rekening dan menambah angka di rekening lain." } },
            { t: "pick", q: "Kamu transfer Rp50.000 ke teman. Apa yang sebenarnya terjadi?", opts: ["Bank mengubah angka di dua rekening", "Uang kertas dikirim lewat kurir", "Bank mencetak uang baru"], why: "Transfer hanya memindahkan catatan. Karena itu uang digital bisa bergerak dalam hitungan detik." },
            { t: "card", title: "QRIS dan bitcoin", art: "qr-code", text: ["Dua cara baru membayar, dengan cara kerja yang sangat berbeda."], vs: { a: ["qr-code", "QRIS (2019)", "Diluncurkan Bank Indonesia: satu kode QR yang bisa dibayar dari aplikasi apa pun."], b: ["bitcoin", "Bitcoin (2009)", "Dicatat bersama oleh ribuan komputer tanpa bank, jumlahnya dibatasi 21 juta keping."] }, post: ["Di Indonesia bitcoin boleh diperdagangkan sebagai aset, tapi bukan alat bayar."], see: "QRIS diluncurkan" },
            { t: "pick", q: "Apa keistimewaan QRIS?", opts: ["Satu kode bisa dibayar dari aplikasi apa pun", "Hanya bisa dipakai di bank milik negara", "Bisa dipakai untuk mencetak uang"], why: "Dulu warung harus memajang banyak kode, satu per aplikasi. QRIS menyatukannya." },
            { t: "tf", q: "Di Indonesia, bitcoin sah dipakai sebagai alat pembayaran di warung.", a: false, why: "Kripto boleh diperdagangkan sebagai aset di bawah pengawasan OJK, tapi alat pembayaran yang sah hanya rupiah." },
            { t: "blank", q: "Jumlah bitcoin dibatasi ___ keping.", opts: ["21 juta", "1 miliar", "tak terbatas"], why: "Batas 21 juta keping membuat bitcoin tidak bisa dicetak sesukanya, beda dengan uang biasa." },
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
            { t: "card", title: "Menitip sekaligus meminjamkan", art: "landmark", text: ["Bank adalah perantara: uang tabunganmu tidak diam di brankas. Ia sedang dipakai orang lain."], flow: { s: [["piggy-bank", "Penabung menitipkan uang ke bank."], ["landmark", "Bank meminjamkan sebagian besarnya.", "key"], ["house", "Peminjam memakainya untuk membeli rumah atau membuka usaha."]] } },
            { t: "pick", q: "Uang tabunganmu di bank sebagian besar...", opts: ["Dipinjamkan lagi ke orang lain", "Disimpan utuh di brankas", "Dikirim ke Bank Indonesia"], why: "Bank hanya menyimpan sebagian kecil sebagai uang tunai. Sisanya dipinjamkan dan menghasilkan bunga." },
            { t: "card", title: "Bunga adalah harga sewa uang", art: "percent", text: ["Peminjam membayar bunga ke bank. Bank membayar bunga yang lebih kecil ke penabung. Selisihnya menjadi keuntungan bank."], calc: { h: "Pinjam Rp10 juta, bunga 10 persen setahun", rows: [["Pinjaman", "Rp10.000.000"], ["Bunga setahun", "+Rp1.000.000", "up"], ["Dikembalikan setahun kemudian", "Rp11.000.000", "sum"]] } },
            { t: "pick", q: "Pinjam Rp10 juta dengan bunga 10 persen setahun. Setelah setahun kamu mengembalikan...", opts: ["Rp11 juta", "Rp10 juta", "Rp20 juta"], why: "10 persen dari Rp10 juta adalah Rp1 juta. Pokok Rp10 juta ditambah bunga Rp1 juta jadi Rp11 juta." },
            { t: "tf", q: "Bank biasanya memberi bunga tabungan lebih tinggi daripada bunga pinjaman.", a: false, why: "Kebalikannya. Bunga pinjaman lebih tinggi, dan selisihnya adalah sumber untung bank." },
            { t: "pick", q: "Bank Medici di Italia (1397) terkenal karena...", opts: ["Memindahkan uang antarkota cukup dengan surat", "Menciptakan koin pertama", "Membuka bursa saham pertama"], why: "Surat wesel Medici adalah nenek moyang transfer bank: uang berpindah tanpa membawa koin." }
          ]
        },
        {
          id: "u2l2", title: "Rush: saat semua panik", icon: "users",
          steps: [
            { t: "card", title: "Kenapa bank bisa kehabisan uang", art: "users-round", text: ["Sebagian besar uang di bank sudah dipinjamkan. Uang tunainya tidak cukup kalau semua nasabah datang bersamaan."], flow: { h: "Bagaimana rush terjadi", s: [["megaphone", "Muncul kabar atau desas-desus buruk.", "key"], ["users-round", "Nasabah panik dan menarik tabungan bersamaan.", "bad"], ["landmark", "Uang tunai bank habis.", "bad"], ["trending-down", "Bank tumbang, bahkan bank yang sehat.", "bad"]] }, post: ["Penarikan massal karena panik ini disebut rush."] },
            { t: "pick", q: "Apa itu rush bank?", opts: ["Nasabah ramai-ramai menarik uang karena panik", "Bank membuka banyak cabang baru", "Bunga bank naik tiba-tiba"], why: "Rush terjadi karena takut. Ironisnya, rasa takut itu sendiri bisa membuat bank benar-benar ambruk." },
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
            { t: "card", title: "LPS menjamin simpananmu", art: "shield-check", text: ["Sejak 2005 Lembaga Penjamin Simpanan (LPS) menjamin tabungan. Kalau bank bangkrut, simpananmu tetap diganti."], list: [["wallet", "Sampai Rp2 miliar", "Per nasabah, per bank."], ["percent", "Syaratnya", "Bunga tabunganmu tidak melebihi bunga penjaminan LPS."]], tip: "Karena orang tahu uangnya aman, mereka tidak perlu panik, dan rush bisa dicegah.", see: "LPS mulai menjamin simpanan" },
            { t: "pick", q: "Berapa simpanan yang dijamin LPS per nasabah per bank?", opts: ["Rp2 miliar", "Rp100 juta", "Semuanya tanpa batas"], why: "Batasnya Rp2 miliar per nasabah per bank. Simpanan di atas itu tidak dijamin." },
            { t: "tf", q: "Jaminan LPS membantu mencegah rush bank.", a: true, why: "Rush lahir dari rasa takut kehilangan tabungan. Jaminan menghilangkan alasan untuk takut." },
            { t: "card", title: "OJK mengawasi", art: "eye", text: ["Otoritas Jasa Keuangan (OJK), dibentuk 2011, mengawasi bank, asuransi, sampai pinjaman online."], tip: "Sebelum menaruh uang di mana pun, cek dulu apakah lembaganya terdaftar dan diawasi OJK." },
            { t: "pick", q: "Sebelum ikut investasi atau pinjol, apa yang sebaiknya dicek dulu?", opts: ["Apakah terdaftar dan diawasi OJK", "Berapa banyak pengikut media sosialnya", "Apakah kantornya mewah"], why: "Investasi bodong sering tampil meyakinkan. Daftar resmi OJK jauh lebih bisa dipercaya." },
            { t: "blank", q: "Kalau bunga tabunganmu melebihi bunga penjaminan LPS, simpananmu bisa ___ .", opts: ["tidak dijamin", "dijamin dua kali", "bebas pajak"], why: "Bunga yang terlalu tinggi justru tanda risiko, dan LPS tidak menjaminnya." },
            { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Bank", "Menerima tabungan, memberi pinjaman"], ["Bunga", "Harga sewa uang"], ["Rush", "Penarikan massal karena panik"], ["LPS", "Penjamin simpanan nasabah"]], why: "Empat kata yang membentuk cara kerja bank: menerima tabungan, meminjamkannya, dan menjaga kepercayaan nasabah." }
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
          id: "u3l2", title: "Hiperinflasi", icon: "flame",
          steps: [
            { t: "card", title: "Saat harga naik tiap hari", art: "flame", text: ["Hiperinflasi adalah inflasi yang lepas kendali, sampai puluhan persen sebulan atau lebih. Pemicunya hampir selalu sama: pemerintah mencetak uang untuk menutup belanjanya."], list: [["banknote", "Jerman 1923", "Satu dolar setara 4,2 triliun mark."], ["banknote", "Zimbabwe 2008", "Ada uang kertas 100 triliun dolar."]], see: "Hiperinflasi Jerman" },
            { t: "pick", q: "Apa pemicu hampir semua hiperinflasi?", opts: ["Pemerintah mencetak uang untuk menutup belanja", "Panen yang terlalu melimpah", "Rakyat terlalu rajin menabung"], why: "Mencetak uang memang cara cepat membayar tagihan, tapi harganya dibayar seluruh rakyat lewat harga yang meroket." },
            { t: "card", title: "Indonesia pernah mengalaminya", art: "flag", text: ["Di era Demokrasi Terpimpin, pemerintah mencetak uang untuk proyek dan konfrontasi."], flow: { s: [["printer", "Uang dicetak untuk menutup belanja.", "key"], ["banknote", "1965: redenominasi mengganti Rp1.000 lama menjadi Rp1 baru."], ["receipt", "Anggarannya tidak diperbaiki.", "bad"], ["trending-up", "Inflasi 1966 diperkirakan sekitar 600 persen setahun.", "bad"]] }, tip: "Mengganti angka di uang tidak menolong kalau penyebabnya, pencetakan uang, tidak dihentikan.", see: "Redenominasi rupiah 1965" },
            { t: "tf", q: "Mengganti uang lama dengan uang baru yang nolnya lebih sedikit otomatis menghentikan inflasi.", a: false, why: "Membuang nol hanya mengganti satuan. Selama pemerintah terus mencetak uang, harga tetap naik." },
            { t: "match", q: "Pasangkan negara dengan ceritanya", pairs: [["Jerman 1923", "1 dolar = 4,2 triliun mark"], ["Zimbabwe 2008", "Uang kertas 100 triliun dolar"], ["Indonesia 1966", "Inflasi sekitar 600 persen"]], why: "Angka-angka ini terdengar mustahil, tapi semuanya berawal dari mesin cetak uang yang tidak berhenti." },
            { t: "order", q: "Tiga kali uang kehilangan nilai. Urutkan dari yang paling lama", items: ["Hiperinflasi Jerman", "Redenominasi rupiah 1965", "Hiperinflasi Zimbabwe"], why: "Jerman 1923, Indonesia 1965, Zimbabwe 2008. Berjarak puluhan tahun, polanya sama: belanja negara ditutup dengan mencetak uang." }
          ]
        },
        {
          id: "u3l3", title: "Senjata bank sentral", icon: "target",
          steps: [
            { t: "card", title: "Bank sentral", art: "landmark", text: ["Bank Indonesia (berdiri 1953) adalah 'bank-nya bank'. Tugas utamanya menjaga nilai rupiah."], list: [["shield-check", "Independen sejak 1999", "Tidak boleh diperintah presiden."], ["lock", "Tidak menutup kekurangan uang negara", "Supaya BI tidak lagi dipakai untuk mencetak uang demi penguasa."]], see: "Bank Indonesia menjadi independen" },
            { t: "tf", q: "Sejak 1999, Bank Indonesia boleh membiayai defisit pemerintah.", a: false, why: "Justru dilarang, supaya kejadian 1960-an, saat uang dicetak untuk menutup belanja negara, tidak terulang." },
            { t: "card", title: "Suku bunga acuan", art: "percent", text: ["Suku bunga adalah tuas utama bank sentral."], vs: { a: ["trending-up", "Inflasi tinggi: bunga naik", "Pinjaman jadi mahal, orang menahan belanja dan lebih suka menabung, sehingga harga mereda."], b: ["trending-down", "Ekonomi lesu: bunga turun", "Orang mau meminjam dan belanja lagi."] }, ex: "Tahun 1979 sampai 1981 Paul Volcker di Amerika menaikkan bunga sampai hampir 20 persen untuk mematikan inflasi." },
            { t: "pick", q: "Inflasi sedang tinggi. Apa yang biasanya dilakukan bank sentral?", opts: ["Menaikkan suku bunga", "Menurunkan suku bunga", "Mencetak uang lebih banyak"], why: "Bunga tinggi mengerem belanja dan pinjaman, sehingga tekanan harga mereda." },
            { t: "pick", q: "Kenapa bunga tinggi bisa meredam inflasi?", opts: ["Pinjaman jadi mahal sehingga orang menahan belanja", "Jumlah barang langsung bertambah", "Uang kertas jadi lebih kuat bahannya"], why: "Permintaan yang turun membuat penjual tidak bisa seenaknya menaikkan harga." },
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
            { t: "tf", q: "Krisis moneter Asia 1997 dimulai di Thailand.", a: true, why: "Thailand kehabisan cadangan devisa untuk menjaga baht, lalu kepanikan menjalar ke Indonesia, Korea, dan Malaysia." },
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
            { t: "card", title: "Memiliki sepotong perusahaan", art: "chart-pie", text: ["Saham adalah bukti kepemilikan sebagian kecil perusahaan. Punya satu lembar saham sebuah bank berarti kamu ikut memiliki bank itu, walau sangat sedikit. Untungnya bisa datang dari dua arah:"], vs: { a: ["coins", "Dividen", "Bagian laba yang dibagikan."], b: ["trending-up", "Kenaikan harga", "Harga sahamnya naik."] } },
            { t: "pick", q: "Punya saham sebuah perusahaan artinya...", opts: ["Ikut memiliki sebagian kecil perusahaan itu", "Meminjamkan uang ke perusahaan itu", "Bekerja di perusahaan itu"], why: "Pemegang saham adalah pemilik. Kalau perusahaan untung, pemilik ikut menikmati." },
            { t: "pick", q: "Dua cara mendapat untung dari saham adalah...", opts: ["Dividen dan kenaikan harga", "Bunga dan potongan pajak", "Gaji dan bonus"], why: "Dividen dibayar dari laba, sedangkan kenaikan harga terasa saat kamu menjual sahamnya." },
            { t: "card", title: "Bursa", art: "landmark", text: ["Saham diperjualbelikan di bursa."], flow: { s: [["ship", "Sesudah 1602, saham VOC mulai dijual beli di Amsterdam. Dari situ bursa saham lahir."], ["landmark", "1912: bursa pertama di Indonesia dibuka di Batavia."], ["chart-line", "Sekarang namanya Bursa Efek Indonesia (BEI).", "key"]] }, see: "Bursa efek pertama dibuka di Batavia" },
            { t: "tf", q: "VOC disebut perusahaan pertama yang menjual saham ke publik.", a: true, why: "Pedagang Belanda bergabung dan mengumpulkan modal dari banyak orang lewat saham." },
            { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Saham", "Bukti kepemilikan perusahaan"], ["Dividen", "Bagian laba untuk pemegang saham"], ["Bursa", "Pasar jual-beli saham"], ["Emiten", "Perusahaan yang sahamnya dijual di bursa"]], why: "Empat kata dasar pasar saham. Dengan ini, berita bursa jadi jauh lebih mudah dibaca." },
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
            { t: "pick", q: "Apa itu margin keamanan?", opts: ["Membeli jauh di bawah nilai wajar sebagai bantalan", "Menyimpan uang di bawah kasur", "Membeli saham yang naiknya paling cepat"], why: "Kalau kamu membeli jauh lebih murah dari nilainya, salah hitung sedikit tidak langsung membuatmu rugi." },
            { t: "card", title: "Compound interest", art: "sprout", text: ["Hasil investasi yang ditanam lagi ikut menghasilkan. Hasilnya menumpuk di atas hasil."], calc: { h: "Rp10 juta tumbuh 10 persen setahun", rows: [["Awal", "Rp10 juta"], ["Setelah 10 tahun", "≈ Rp26 juta", "up"], ["Setelah 20 tahun", "≈ Rp67 juta", "up good"]], note: "Sepuluh tahun kedua menambah jauh lebih banyak daripada sepuluh tahun pertama. Bahan bakarnya adalah waktu." } },
            { t: "pick", q: "Rp10 juta tumbuh 10 persen setahun dan hasilnya selalu ditanam lagi. Setelah 20 tahun kira-kira jadi...", opts: ["Rp67 juta", "Rp30 juta", "Rp20 juta"], why: "Tanpa compound interest hanya Rp30 juta. Dengan hasil yang ditanam lagi, jadi sekitar Rp67 juta." },
            { t: "card", title: "Murah dan sabar", art: "hourglass", text: ["Dua bukti bahwa biaya murah dan kesabaran sulit dikalahkan."], list: [["chart-pie", "John Bogle, 1976", "Meluncurkan index fund: beli semua saham di pasar dengan biaya sangat murah."], ["trophy", "Taruhan Warren Buffett", "Ia bertaruh index fund akan mengalahkan hedge fund yang mahal selama 10 tahun, dan ia menang."]], see: "Buffett memenangi taruhan melawan hedge fund" },
            { t: "tf", q: "Buffett kalah dalam taruhan melawan hedge fund.", a: false, why: "Buffett menang telak. Biaya yang tinggi menggerus hasil hedge fund dari tahun ke tahun." },
            { t: "blank", q: "\"Takutlah saat orang lain ___, dan serakahlah saat orang lain takut.\"", opts: ["serakah", "tidur", "menabung"], why: "Kutipan Buffett yang sering diulang Lo Kheng Hong: beli saat orang panik, hati-hati saat orang euforia." },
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
            { t: "tf", q: "Subsidi BBM membuat harga di SPBU lebih murah, tapi membebani anggaran negara.", a: true, why: "Selisih harganya dibayar negara dari APBN, yang sebagian besar berasal dari pajak." },
            { t: "blank", q: "Pada September 2022, Pertalite naik dari Rp7.650 menjadi Rp___ per liter.", opts: ["10.000", "8.000", "15.000"], why: "Kenaikan itu ikut mendorong inflasi Indonesia ke sekitar 6 persen." }
          ]
        },
        {
          id: "u6l4", title: "Obligasi dari nol", icon: "file-text",
          steps: [
            { t: "card", title: "Catatan utang antar teman", art: "file-text", lead: "Saat teman meminjam uang, kamu bisa minta catatan: aku utang kepadamu.", text: [], flow: { h: "Temanmu pinjam Rp50.000", s: [["banknote", "Kamu memberi Rp50.000."], ["file-text", "Temanmu menulis: aku utang Rp50.000, kubayar bulan depan.", "key"], ["circle-check", "Bulan depan uangmu kembali. Catatannya boleh dibuang.", "good"]] }, tip: "Dalam bahasa Inggris catatan ini disebut IOU, dibaca seperti \"I owe you\": aku berutang kepadamu." },
            { t: "pick", q: "Kamu meminjamkan uang ke teman dan menerima catatan utang darinya. Siapa yang harus membayar?", opts: ["Temanmu, yang menulis catatan", "Kamu, yang memegang catatan", "Tidak ada, itu cuma kertas"], why: "Yang menulis catatan berutang. Yang memegangnya berhak menerima uangnya kembali." },
            { t: "card", title: "Kenapa obligasi diciptakan?", art: "landmark", nm: null, lead: "Karena negara kadang butuh uang yang terlalu besar untuk dipinjam dari satu orang.", text: [], flow: { h: "Negara butuh Rp1 triliun", s: [["user", "Satu orang tidak sanggup meminjamkan semuanya."], ["file-text", "Utangnya dibagi jadi 1 juta surat, masing-masing Rp1 juta.", "key"], ["users", "Banyak orang bisa ikut meminjamkan sedikit-sedikit.", "good"]] }, tip: "Tiap surat itu namanya obligasi: catatan utang dari negara atau perusahaan, yang bisa dibeli banyak orang." },
            { t: "pick", q: "Kenapa utang besar dibagi jadi banyak obligasi kecil?", opts: ["Supaya banyak orang bisa ikut meminjamkan", "Supaya utangnya tidak perlu dibayar", "Supaya tidak ada yang tahu negara berutang"], why: "Rp1 triliun terlalu berat untuk satu orang. Dibagi rata ke banyak orang, jadi ringan." },
            { t: "card", title: "Kenapa namanya bond?", art: "link", nm: null, lead: "Bond artinya ikatan: peminjam terikat janji untuk membayar.", text: [], list: [["link", "Bond", "Kata Inggris untuk sesuatu yang mengikat."], ["file-text", "Obligasi", "Dari kata Latin obligare, yang juga berarti mengikat."]] },
            { t: "blank", q: "Bond dan obligasi sama-sama berasal dari kata yang berarti ___.", opts: ["mengikat", "menabung", "memberi"], why: "Yang diikat adalah peminjamnya: ia sudah berjanji membayar, jadi tidak boleh lari dari utangnya." },
            { t: "card", title: "Pokok, kupon, jatuh tempo", art: "calendar", lead: "Setiap obligasi punya tiga hal: pokok, kupon, dan jatuh tempo.", text: [], calc: { h: "Obligasi Rp1 juta, kupon 6 persen, 3 tahun", rows: [["Pokok: uang yang kamu pinjamkan", "Rp1 juta"], ["Kupon: bunga setiap tahun", "Rp60.000", "good"], ["Jatuh tempo: akhir tahun ke-3", "Rp1 juta kembali", "sum"]] }, tip: "Dulu kupon benar-benar kertas. Pemilik obligasi mengguntingnya, lalu menukarnya dengan uang bunga." },
            { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["Pokok", "Uang yang dipinjamkan"], ["Kupon", "Bunga yang dibayar rutin"], ["Jatuh tempo", "Hari pokoknya dikembalikan"], ["Obligasi", "Catatan utang yang bisa dibeli banyak orang"]], why: "Kamu meminjamkan pokok, menerima kupon secara rutin, lalu pokoknya kembali saat jatuh tempo." }
          ]
        },
        {
          id: "u6l2", title: "Saat negara berutang", icon: "hand-coins",
          steps: [
            { t: "card", title: "Negara juga berutang", art: "landmark", lead: "Kalau belanja negara lebih besar dari pemasukannya, kekurangannya ditutup dengan utang.", text: [], flow: { s: [["trending-down", "Belanja lebih besar dari pemasukan. Ini disebut defisit."], ["file-text", "Negara menjual obligasi. Di Indonesia namanya SBN, Surat Berharga Negara.", "key"], ["users", "Bank, perusahaan, dan warga biasa membelinya."], ["repeat", "Negara membayar kupon, lalu mengembalikan pokoknya.", "good"]] } },
            { t: "pick", q: "Membeli obligasi negara artinya...", opts: ["Meminjamkan uang ke negara", "Memiliki sebagian negara", "Membayar pajak lebih awal"], why: "Kamu menjadi kreditur: negara berutang kepadamu dan membayar bunga." },
            { t: "card", title: "Saat utang jadi masalah", art: "triangle-alert", text: ["Utang jadi masalah saat tidak sanggup dibayar, atau gagal bayar. Dua contoh dari Indonesia:"], list: [["fuel", "Pertamina, 1975", "Berutang sekitar 10,5 miliar dolar, setara sekitar 30 persen ekonomi Indonesia saat itu, dan negara yang menanggung."], ["landmark", "Obligasi rekap, 1999", "Sekitar Rp430 triliun untuk menambal bank yang bolong. Bunganya dibayar dari pajak selama puluhan tahun."]], see: "Krisis utang Pertamina" },
            { t: "tf", q: "Bunga obligasi rekap 1999 dibayar dari anggaran negara selama puluhan tahun.", a: true, why: "Bebannya diperkirakan masih terasa sampai 2033, bahkan setelah bank-banknya dijual ke swasta." },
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
            { t: "pick", q: "Apa risiko negara yang bergantung pada satu komoditas?", opts: ["Ekonominya ikut naik-turun mengikuti harga komoditas itu", "Tidak ada risiko sama sekali", "Inflasinya pasti nol"], why: "Saat harga tinggi negara makmur, tapi saat harga jatuh anggarannya ikut ambruk." },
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
            { t: "blank", q: "Dana talangan Bank Indonesia untuk bank-bank yang kehabisan uang saat krisis disebut ___.", opts: ["BLBI", "BLT", "LPS"], why: "Bantuan Likuiditas Bank Indonesia. Banyak yang dipakai pemilik bank untuk kepentingan grupnya sendiri." },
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
            { t: "pick", q: "Pola apa yang muncul di ketiga krisis?", opts: ["Kepanikan menyebar lebih cepat daripada kerugian aslinya", "Harga selalu turun selamanya", "Krisis hanya memukul orang kaya"], why: "Begitu orang takut, semua menarik uang atau berhenti belanja bersamaan, dan itu memperparah keadaan." }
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
            { t: "tf", q: "Yunani, negara maju di zona euro, juga pernah terjerat krisis utang.", a: true, why: "Tahun 2010 Yunani butuh talangan 110 miliar euro, dan tahun 2015 sempat menunggak pembayaran ke IMF." },
            { t: "match", q: "Pasangkan negara dengan ceritanya", pairs: [["Meksiko", "Memicu krisis utang 1982"], ["Rusia", "Gagal bayar 1998 saat harga minyak jatuh"], ["Argentina", "Patokan peso ke dolar jebol"], ["Yunani", "Defisitnya ternyata jauh lebih besar dari laporan"]], why: "Sebabnya berbeda-beda: bunga dolar naik, harga minyak jatuh, patokan kurs jebol, dan angka yang disembunyikan." },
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
            { t: "pick", q: "CPO adalah...", opts: ["Minyak sawit mentah", "Nama pupuk sawit", "Lembaga pengawas sawit"], why: "Crude palm oil, minyak sawit yang belum diolah." },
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
            { t: "tf", q: "Uni Eropa menggugat larangan ekspor nikel Indonesia ke WTO.", a: true, why: "Panel WTO memenangkan Uni Eropa pada 2022, dan Indonesia mengajukan banding." },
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
          id: "u10l1", title: "Dana darurat", icon: "umbrella",
          steps: [
            { t: "card", title: "Payung sebelum hujan", text: ["Dana darurat adalah uang yang disisihkan khusus untuk kejadian tak terduga."], list: [["briefcase", "Kena PHK"], ["hospital", "Sakit"], ["store", "Usaha sepi"]], tip: "Patokan umum: biaya hidup 3 sampai 6 bulan, atau lebih kalau penghasilanmu tidak tetap." },
            { t: "pick", q: "Patokan umum dana darurat adalah...", opts: ["Biaya hidup 3 sampai 6 bulan", "Gaji satu minggu", "Semua tabungan diinvestasikan di saham"], why: "Cukup untuk bertahan sambil mencari pemasukan baru, tanpa harus berutang." },
            { t: "card", title: "Kenapa tidak di saham?", art: "chart-line", text: ["Krisis datang bersamaan: saat orang kehilangan pekerjaan, harga saham biasanya juga sedang jatuh. Tahun 2020 harga saham Indonesia sempat anjlok tajam tepat saat banyak orang dirumahkan."], tip: "Simpan dana darurat di tempat yang aman dan mudah dicairkan, seperti tabungan atau deposito bank yang dijamin LPS.", see: "WHO menyatakan pandemi COVID-19" },
            { t: "tf", q: "Dana darurat sebaiknya disimpan di aset yang harganya naik-turun tajam supaya cepat bertambah.", a: false, why: "Dana darurat harus ada nilainya justru saat keadaan buruk. Yang dikejar aman dan mudah dicairkan, bukan hasil tinggi." },
            { t: "card", title: "Jaminan LPS", art: "shield-check", text: ["Simpanan di bank dijamin LPS, dengan dua batas:"], list: [["wallet", "Sampai Rp2 miliar", "Per nasabah, per bank."], ["percent", "Bunga tidak melebihi bunga penjaminan LPS", "Bunga yang jauh lebih tinggi bisa membuat simpananmu tidak dijamin."]], see: "LPS mulai menjamin simpanan" },
            { t: "blank", q: "LPS menjamin simpanan sampai Rp___ per nasabah per bank.", opts: ["2 miliar", "100 juta", "10 miliar"], why: "Selama bunga simpanannya tidak melebihi bunga penjaminan LPS." }
          ]
        },
        {
          id: "u10l2", title: "Waktu dan inflasi", icon: "hourglass",
          steps: [
            { t: "card", title: "Aturan 72", lead: "Bagi 72 dengan persen pertumbuhan per tahun: itulah lama uang berlipat dua.", art: "calculator", text: ["Contoh: tumbuh 8 persen setahun, uangnya berlipat dua dalam sekitar 9 tahun."], calc: { h: "Tumbuh 8 persen setahun", rows: [["72 ÷ 8", "9"], ["Uangmu jadi dua kali lipat dalam", "sekitar 9 tahun", "sum"]] } },
            { t: "pick", q: "Investasi tumbuh 6 persen setahun. Kira-kira berapa lama uangnya jadi dua kali lipat?", opts: ["12 tahun", "6 tahun", "36 tahun"], why: "72 dibagi 6 = 12 tahun." },
            { t: "card", title: "Inflasi juga memakai aturan 72", art: "trending-up", text: ["Rumus yang sama berlaku terbalik, untuk harga barang."], calc: { h: "Inflasi 6 persen setahun", rows: [["72 ÷ 6", "12"], ["Harga barang jadi dua kali lipat dalam", "sekitar 12 tahun", "sum bad"]] }, post: ["Uang tunai yang didiamkan kehilangan daya belinya. Coba bagian Dulu vs sekarang untuk melihat berapa yang dibutuhkan hari ini agar setara dengan uang tahun lalu."] },
            { t: "tf", q: "Kalau inflasi 4 persen dan bunga tabunganmu 2 persen, daya beli uangmu sebenarnya turun.", a: true, why: "Uangmu bertambah 2 persen, tapi harga naik 4 persen. Hasil riilnya minus sekitar 2 persen." },
            { t: "card", title: "Biaya kecil, efek besar", art: "receipt", text: ["Biaya 2 persen setahun terdengar kecil. Coba lihat efeknya setelah 30 tahun:"], calc: { h: "Rp10 juta selama 30 tahun", rows: [["Tumbuh 7 persen setahun", "≈ Rp76 juta", "good"], ["Dipotong biaya 2 persen, tumbuh 5 persen", "≈ Rp43 juta", "bad"]], note: "Selisihnya sekitar Rp33 juta, hampir setengah hasilnya hilang karena biaya." }, post: ["Karena itu Bogle meluncurkan index fund berbiaya murah, dan banyak investor biasa memakainya."], see: "Bogle meluncurkan index fund pertama" },
            { t: "blank", q: "Menurut aturan 72, inflasi 9 persen membuat harga jadi dua kali lipat dalam sekitar ___ tahun.", opts: ["8", "9", "72"], why: "72 dibagi 9 = 8 tahun." }
          ]
        },
        {
          id: "u10l3", title: "Mengenali penipuan investasi", icon: "shield-check",
          steps: [
            { t: "card", title: "Terlalu bagus untuk jadi kenyataan", art: "triangle-alert", text: ["Hampir semua penipuan investasi menjanjikan hal yang sama:"], list: [["trending-up", "Hasil tinggi"], ["badge-check", "Pasti"], ["shield-check", "Tanpa risiko"]], post: ["Di dunia nyata, hasil tinggi selalu datang dengan risiko tinggi. Terra-LUNA menjanjikan bunga sekitar 20 persen setahun untuk stablecoin UST. Mei 2022 semuanya runtuh dalam seminggu."], see: "Terra-LUNA runtuh" },
            { t: "pick", q: "Tanda bahaya paling umum dari penipuan investasi adalah...", opts: ["Janji hasil tinggi yang pasti dan tanpa risiko", "Laporan keuangan yang diaudit", "Diawasi OJK"], why: "Kalau hasilnya tinggi dan dijamin pasti, tanyakan dari mana uang itu sebenarnya berasal." },
            { t: "card", title: "Skema Ponzi", lead: "Skema Ponzi membayar investor lama dengan uang investor baru.", art: "triangle-alert", text: ["Tidak ada usaha sungguhan di baliknya. Begitu uang baru berhenti masuk, skemanya runtuh."], flow: { s: [["users", "Investor baru menyetor uang."], ["hand-coins", "Uangnya dipakai membayar 'hasil' investor lama. Semuanya tampak lancar.", "key"], ["trending-down", "Uang baru melambat, atau banyak orang menarik dana bersamaan.", "bad"], ["heart-crack", "Skemanya runtuh.", "bad"]] } },
            { t: "tf", q: "Skema Ponzi bisa bertahan lama selama uang dari investor baru terus mengalir.", a: true, why: "Itulah sebabnya skema seperti ini sering terlihat sukses di awal, lalu runtuh mendadak." },
            { t: "card", title: "Nama besar bukan jaminan", art: "badge-check", text: ["Merek terkenal dan pendukung ternama tidak membuktikan uangmu aman."], list: [["landmark", "Jiwasraya", "Asuransi milik negara, produknya dijual lewat bank-bank besar. Tetap saja, Oktober 2018 gagal membayar polis JS Saving Plan yang jatuh tempo."], ["bitcoin", "FTX", "Punya sponsor terkenal dan dipuji banyak orang, tapi ternyata memakai uang nasabah untuk kepentingan perusahaan saudaranya."]], see: "Jiwasraya gagal bayar polis" },
            { t: "match", q: "Pasangkan kasus dengan pelajarannya", pairs: [["Terra-LUNA", "Bunga tinggi yang tak masuk akal"], ["FTX", "Uang nasabah dipakai diam-diam"], ["Jiwasraya", "Nama besar tetap bisa gagal bayar"], ["Mississippi Bubble", "Harga naik karena uang dicetak terus"]], why: "Nama dan zamannya berbeda, tapi tanda bahayanya mirip: hasil yang terlalu bagus, atau uang yang tidak jelas ke mana perginya." },
            { t: "pick", q: "Sebelum berinvestasi di Indonesia, apa yang paling sederhana untuk dicek?", opts: ["Apakah produk dan perusahaannya terdaftar dan diawasi OJK", "Seberapa ramai iklannya di media sosial", "Apakah temanmu sudah untung"], why: "Terdaftar di OJK bukan jaminan untung, tapi tidak terdaftar adalah tanda bahaya besar." }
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
            { t: "pick", q: "Menurut kaum merkantilis, negara kaya kalau...", opts: ["Emas dan peraknya menumpuk lewat surplus dagang", "Rakyatnya bebas berdagang dengan siapa saja", "Pajaknya rendah"], why: "Karena itu mereka menyukai tarif, monopoli dagang, dan koloni." },
            { t: "card", title: "Fisiokrat: kekayaan dari tanah", art: "wheat", text: ["Di Prancis, dokter raja François Quesnay menggambar ekonomi sebagai aliran yang berputar:"], flow: { s: [["wheat", "Petani.", "key"], ["castle", "Pemilik tanah."], ["hammer", "Pengrajin."]] }, tip: "Menurut kaum fisiokrat, hanya pertanian yang benar-benar menghasilkan lebih dari yang dipakai.", see: "Quesnay menggambar Tableau économique" },
            { t: "card", title: "Adam Smith: kekayaan dari kerja", art: "book-open", text: ["Smith membantah keduanya. Kekayaan bangsa adalah barang dan jasa yang diproduksi rakyatnya."], tip: "Pembagian kerja dan perdagangan bebas membuat semua orang lebih makmur, seolah dituntun invisible hand.", see: "Adam Smith menerbitkan The Wealth of Nations" },
            { t: "match", q: "Pasangkan mazhab dengan sumber kekayaannya", pairs: [["Merkantilisme", "Emas dari surplus dagang"], ["Fisiokrat", "Tanah dan pertanian"], ["Klasik", "Kerja dan pembagian kerja"]], why: "Setiap mazhab menjawab pertanyaan yang sama dengan berbeda: dari mana kekayaan sebuah negara?" },
            { t: "order", q: "Dari merkantilis ke ekonomi klasik. Urutkan dari yang paling lama", items: ["Buku Thomas Mun, pegangan kaum merkantilis, terbit", "Quesnay menggambar Tableau économique", "Adam Smith menerbitkan The Wealth of Nations", "Ricardo menjelaskan keunggulan komparatif"], why: "Buku Thomas Mun 1664, Tableau économique Quesnay 1759, Adam Smith 1776, Ricardo 1817." }
          ]
        },
        {
          id: "u11l2", title: "Marx, marginal, dan Keynes", icon: "factory",
          steps: [
            { t: "card", title: "Marx dan surplus value", lead: "Marx: untung pemilik pabrik berasal dari kerja buruh yang tak dibayar penuh.", art: "factory", text: ["Karl Marx menyebut selisih itu surplus value."], post: ["Menurutnya kapitalisme akan terus dilanda krisis. Gagasannya jadi dasar negara-negara komunis abad ke-20."], see: "Marx menerbitkan Das Kapital" },
            { t: "card", title: "Paradoks air dan berlian", art: "droplets", text: ["Kenapa yang penting justru murah?"], vs: { a: ["droplets", "Air", "Sangat penting, tapi murah."], b: ["sparkles", "Berlian", "Tidak penting, tapi mahal."] }, post: ["Tahun 1871 Menger dan Jevons menjawab: harga ditentukan guna satu unit tambahan (marginal). Air berlimpah, jadi segelas lagi nyaris tak berharga."], ex: "Gelas air pertama saat haus sangat berharga; gelas kelima nyaris tidak.", see: "Revolusi marginal: Menger dan Jevons" },
            { t: "blank", q: "Menurut kaum marginalis, harga ditentukan oleh guna satu unit ___.", opts: ["tambahan", "pertama", "rata-rata"], why: "Itulah arti marginal: tambahan satu unit lagi." },
            { t: "card", title: "Keynes: pemerintah harus turun tangan", art: "building-2", text: ["Great Depression tak kunjung pulih. Keynes bilang saat semua orang berhenti belanja, ekonomi bisa terjebak lesu lama."], post: ["Rival terbesarnya, Friedrich Hayek, memperingatkan lewat The Road to Serfdom (1944) bahwa perencanaan ekonomi oleh negara bisa mengikis kebebasan."], tip: "Jalan keluarnya: pemerintah belanja sendiri untuk menambal permintaan yang hilang, meski harus berutang.", see: "Keynes menerbitkan The General Theory" },
            { t: "tf", q: "Menurut Keynes, saat resesi pemerintah sebaiknya ikut menghemat belanja seperti rumah tangga.", a: false, why: "Keynes justru menyarankan pemerintah belanja lebih banyak saat swasta berhenti belanja." },
            { t: "pick", q: "Siapa yang memperingatkan bahwa perencanaan ekonomi oleh negara bisa mengikis kebebasan?", opts: ["Friedrich Hayek", "John Maynard Keynes", "Karl Marx"], why: "Hayek menulis The Road to Serfdom tahun 1944. Ia rival intelektual terbesar Keynes." }
          ]
        },
        {
          id: "u11l3", title: "Inflasi, pajak, dan perasaan", icon: "brain",
          steps: [
            { t: "card", title: "Monetarisme", art: "printer", lead: "Monetarisme percaya inflasi terjadi karena uang yang beredar terlalu banyak.", text: ["Tahun 1970-an harga naik terus padahal ekonomi lesu, atau stagflasi. Resep Keynes, menambah belanja negara, tidak mempan."], tip: "Milton Friedman menjawab: inflasi selalu soal terlalu banyak uang. Volcker kemudian mengerem uang dan inflasi Amerika turun, meski harus lewat resesi.", see: "Friedman dan Schwartz menerbitkan A Monetary History" },
            { t: "blank", q: "Friedman: inflasi selalu dan di mana pun adalah fenomena ___.", opts: ["moneter", "politik", "musiman"], why: "Artinya, inflasi berasal dari jumlah uang yang tumbuh lebih cepat dari barang." },
            { t: "card", title: "Supply-side", art: "receipt", text: ["Pendukungnya bilang turunkan pajak supaya orang lebih semangat bekerja dan berinvestasi."], calc: { h: "Reagan, 1981", rows: [["Pajak penghasilan tertinggi sebelumnya", "70%"], ["Sesudahnya", "50%", "down"]], note: "Ekonominya tumbuh, tapi defisitnya ikut membengkak." }, see: "Reagan memangkas pajak besar-besaran" },
            { t: "card", title: "Behavioral economics", art: "brain", text: ["Kahneman dan Tversky membuktikan manusia tidak serasional anggapan ekonom."], vs: { a: ["smile", "Mendapat Rp100 ribu", "Senang."], b: ["frown", "Kehilangan Rp100 ribu", "Terasa lebih sakit."] }, post: ["Ini disebut loss aversion."], see: "Kahneman dan Tversky menerbitkan teori prospek" },
            { t: "match", q: "Pasangkan mazhab dengan resepnya saat ekonomi bermasalah", pairs: [["Keynesian", "Pemerintah belanja lebih banyak"], ["Monetarisme", "Jaga jumlah uang tetap stabil"], ["Supply-side", "Turunkan pajak"], ["Austrian School", "Biarkan investasi keliru bangkrut"]], why: "Setiap mazhab lahir dari krisis yang berbeda, jadi resepnya pun berbeda." },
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
            { t: "pick", q: "Dana private equity biasanya untung dengan cara...", opts: ["Membeli perusahaan, memperbaikinya, lalu menjualnya lagi", "Menyimpan uang di deposito", "Membeli saham sedikit-sedikit tiap bulan"], why: "Untungnya baru benar-benar didapat saat perusahaan dijual lagi (exit)." },
            { t: "card", title: "GP dan LP", art: "handshake", text: ["Dana private equity punya dua pihak:"], vs: { a: ["briefcase", "GP (general partner)", "Pengelolanya, seperti KKR dan Blackstone."], b: ["landmark", "LP (limited partner)", "Pemilik uangnya: dana pensiun, asuransi, sovereign wealth fund, dan orang kaya."] }, post: ["Uang LP terkunci bertahun-tahun."] },
            { t: "card", title: "Skema 2 and 20", art: "percent", text: ["Pengelola private equity dibayar dengan dua cara:"], list: [["calendar", "2 persen per tahun", "Dari dana yang dikelola, untung atau rugi."], ["trophy", "20 persen keuntungan", "Disebut carried interest."]], post: ["Istilah carried interest berasal dari kapten kapal abad ke-16 yang mendapat 20 persen untung dari barang yang ia angkut."] },
            { t: "blank", q: "Carried interest untuk fund manager biasanya ___ persen dari keuntungan.", opts: ["20", "2", "50"], why: "Ditambah management fee sekitar 2 persen per tahun: skema 2 and 20." },
            { t: "match", q: "Pasangkan istilah dengan artinya", pairs: [["GP", "Firma fund manager"], ["LP", "Pemilik uang di dalam dana"], ["Carried interest", "Bagian untung untuk pengelola"], ["Exit", "Saat perusahaan dijual lagi"]], why: "GP mengelola, LP menyetor uang. Carried interest adalah bagian untung GP, dan exit adalah saat semua menikmati hasilnya." }
          ]
        },
        {
          id: "u12l2", title: "Membeli pakai utang", icon: "landmark",
          steps: [
            { t: "card", title: "Leveraged buyout", art: "hand-coins", text: ["Dalam leveraged buyout (LBO), sebagian besar harga beli dibayar dengan pinjaman."], flow: { s: [["hand-coins", "Pembeli meminjam untuk membayar sebagian besar harganya.", "key"], ["building-2", "Utangnya dibebankan ke perusahaan yang dibeli."], ["receipt", "Cicilannya dibayar dari laba perusahaan itu sendiri."]] }, post: ["LBO pertama yang tercatat dilakukan McLean Industries tahun 1955. Lalu lahir firma khusus LBO: KKR tahun 1976 dan Blackstone tahun 1985. Blackstone sendiri melantai di bursa tahun 2007."], see: "McLean Industries melakukan leveraged buyout pertama" },
            { t: "card", title: "Kenapa utang melipatgandakan hasil", art: "calculator", text: ["Utang membuat kenaikan kecil terasa besar bagi pemiliknya."], calc: { h: "Membeli perusahaan Rp800 miliar", rows: [["Equity (uang pemilik sendiri)", "Rp320 miliar"], ["Utang", "Rp480 miliar"], ["Dijual beberapa tahun kemudian", "Rp1.000 miliar", "up", "nilai perusahaan naik 25 persen"], ["Sisa utang dilunasi", "−Rp400 miliar", "down"], ["Equity sekarang", "Rp600 miliar", "sum good", "hampir dua kali lipat"]], note: "Coba sendiri di Explore › Buyout." } },
            { t: "tf", q: "Utang hanya memperbesar untung, tidak pernah memperbesar rugi.", a: false, why: "Kalau nilai perusahaan jatuh di bawah utangnya, seluruh equity habis. Pemberi pinjaman dibayar lebih dulu." },
            { t: "card", title: "Barbarians at the Gate", lead: "Tahun 1988, KKR membeli RJR Nabisco senilai 25 miliar dolar.", art: "swords", text: ["Kesepakatan itu lahir dari perang tawaran. RJR Nabisco adalah perusahaan rokok dan biskuit raksasa."], post: ["Itu LBO terbesar di zamannya, dan kisahnya jadi buku serta film tentang keserakahan Wall Street."], see: "KKR mengambil alih RJR Nabisco" },
            { t: "pick", q: "Dalam LBO, utang untuk membeli perusahaan biasanya dibayar dari...", opts: ["Laba perusahaan yang dibeli", "Pajak negara", "Tabungan karyawan"], why: "Itu sebabnya perusahaan hasil LBO sering memangkas biaya: labanya harus cukup untuk membayar bunga." },
            { t: "order", q: "Dari LBO pertama sampai Blackstone masuk bursa. Urutkan dari yang paling lama", items: ["McLean Industries melakukan leveraged buyout pertama", "KKR didirikan", "Blackstone didirikan", "KKR mengambil alih RJR Nabisco", "Blackstone melantai di bursa"], why: "McLean 1955, KKR berdiri 1976, Blackstone berdiri 1985, RJR Nabisco 1988, Blackstone melantai di bursa 2007." }
          ]
        },
        {
          id: "u12l3", title: "Private credit", icon: "coins",
          steps: [
            { t: "card", title: "Saat bank mundur", art: "landmark", text: ["Private credit tumbuh mengisi tempat yang ditinggalkan bank."], flow: { s: [["trending-down", "Krisis 2008.", "bad"], ["gavel", "Aturan bank diperketat. Bank mengurangi pinjaman berisiko ke perusahaan."], ["coins", "Dana investasi meminjamkan langsung ke perusahaan. Ini disebut private credit.", "key"]] }, see: "Lehman Brothers bangkrut" },
            { t: "pick", q: "Private credit adalah pinjaman ke perusahaan yang diberikan oleh...", opts: ["Dana investasi, bukan bank", "Bank sentral", "Pemerintah daerah"], why: "Bunganya lebih tinggi daripada pinjaman bank, tapi pengawasannya lebih longgar." },
            { t: "card", title: "Dua triliun dolar", lead: "Menurut IMF, pasar private credit dunia sudah di atas 2 triliun dolar.", art: "triangle-alert", text: ["Perkiraan itu untuk tahun 2024. IMF juga meminta pengawasan lebih ketat."], tip: "Masalahnya, pinjaman ini tidak diperdagangkan di bursa, jadi sulit diketahui nilai sebenarnya saat krisis datang.", see: "IMF: private credit tembus 2 triliun dolar" },
            { t: "tf", q: "Investasi di private markets bisa dicairkan kapan saja seperti saham di bursa.", a: false, why: "Uang di private markets biasanya terkunci bertahun-tahun. Imbalannya, investor berharap hasil yang lebih tinggi." },
            { t: "card", title: "Siapa pemilik uangnya", art: "users", text: ["Investor besar di private markets:"], list: [["piggy-bank", "Dana pensiun"], ["shield-check", "Perusahaan asuransi"], ["landmark", "Sovereign wealth fund"]], tip: "Jadi tabungan pensiun pekerja di banyak negara ikut tertanam di perusahaan yang dibeli private equity." },
            { t: "match", q: "Pasangkan dengan cirinya", pairs: [["Pinjaman bank", "Diawasi ketat, bunganya lebih rendah"], ["Private credit", "Dana investasi meminjamkan langsung, bunganya lebih tinggi"], ["Pemilik uangnya", "Dana pensiun dan perusahaan asuransi"], ["Uang di private markets", "Biasanya terkunci bertahun-tahun"]], why: "Private credit mengisi tempat yang ditinggalkan bank: bunganya lebih tinggi, tapi pengawasannya lebih longgar dan nilainya sulit dicek." }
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
            { t: "tf", q: "Saham di Bursa Efek Indonesia bisa dijual di hari bursa mana pun.", a: true, why: "Itulah kelebihan stock market: mudah dicairkan. Uangnya masuk dua hari bursa setelah transaksi." },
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
            { t: "pick", q: "Untuk dana darurat, mana yang paling cocok?", opts: ["Deposito atau reksa dana pasar uang", "Saham satu perusahaan", "Investasi di startup"], why: "Dana darurat harus aman dan cepat dicairkan, justru saat keadaan buruk." }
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
            { t: "pick", q: "Strategi membeli saham yang diperkirakan naik sekaligus melakukan short selling saham yang diperkirakan turun disebut...", opts: ["Long-short", "Buy and hold", "Dollar cost averaging"], why: "Long artinya membeli, short artinya melakukan short selling: menjual saham pinjaman dan berharap membelinya kembali lebih murah." },
            { t: "card", title: "Siapa yang boleh ikut", art: "lock", text: ["Hedge fund hanya menerima investor terakreditasi: orang kaya dan lembaga yang dianggap paham risiko. Karena itu aturannya lebih longgar dari reksa dana:"], list: [["hand-coins", "Utang besar"], ["layers", "Derivatif", "Kontrak yang nilainya mengikuti harga barang lain."], ["earth", "Pasar mana pun"]] },
            { t: "card", title: "Para jenius yang terlalu yakin", art: "brain", text: ["LTCM dijalankan para bintang Wall Street dan dua peraih Nobel."], flow: { s: [["hand-coins", "Mereka memakai utang raksasa untuk taruhan yang dianggap pasti.", "key"], ["trending-down", "1998: krisis Asia dan Rusia membuat taruhannya berbalik.", "bad"], ["heart-crack", "LTCM rugi 4,6 miliar dolar.", "bad"], ["landmark", "14 bank terpaksa urunan menyelamatkannya."]] }, post: ["LTCM bukan satu-satunya. Quantum Fund, didirikan George Soros dan Jim Rogers tahun 1973, untung sekitar 1 miliar dolar tahun 1992 dengan bertaruh melawan poundsterling. Tahun 2021 Archegos runtuh karena utangnya terlalu besar."], see: "LTCM runtuh dan diselamatkan 14 bank" },
            { t: "tf", q: "Hedge fund bisa dibeli siapa saja lewat aplikasi seperti reksa dana.", a: false, why: "Hedge fund hanya untuk investor terakreditasi. Investor biasa memakai reksa dana yang diawasi OJK." },
            { t: "order", q: "Kisah hedge fund. Urutkan dari yang paling lama", items: ["Alfred Winslow Jones membuat hedge fund pertama", "Soros dan Rogers mendirikan Quantum Fund", "Black Wednesday: Soros mengalahkan Bank of England", "LTCM runtuh dan diselamatkan 14 bank", "Archegos runtuh"], why: "Hedge fund pertama 1949, Quantum Fund 1973, Black Wednesday 1992, LTCM 1998, Archegos 2021. Utang besar bisa membawa untung raksasa, dan juga keruntuhan." }
          ]
        },
        {
          id: "u14l2", title: "Venture capital dan angel", icon: "rocket",
          steps: [
            { t: "card", title: "Angel: uang pribadi, paling awal", art: "sparkles", text: ["Angel investor adalah orang kaya yang menanam uang pribadinya di usaha yang baru mulai. Istilahnya dari teater Broadway, untuk pemodal pertunjukan yang nyaris tutup."], ex: "Tahun 1998 Andy Bechtolsheim memberi 100 ribu dolar untuk Google yang masih dijalankan dua mahasiswa Stanford.", see: "Bechtolsheim memberi cek 100 ribu dolar untuk Google" },
            { t: "card", title: "Venture capital: uang orang lain, banyak taruhan", lead: "Venture capital menyebar uang investor besar ke banyak startup.", art: "rocket", text: ["Uangnya berasal dari dana pensiun dan orang kaya, dikelola oleh firma venture capital."], ex: "Tahun 1957 ARD menanam 70 ribu dolar di Digital Equipment Corporation. Nilainya melonjak berlipat-lipat dan menjadi kisah sukses venture capital pertama.", see: "ARD, firma venture capital pertama, berdiri" },
            { t: "match", q: "Pasangkan pemodal dengan cirinya", pairs: [["Angel investor", "Uang pribadi, masuk paling awal"], ["Venture capital", "Mengelola uang orang lain untuk banyak startup"], ["Private equity", "Membeli perusahaan yang sudah mapan"]], why: "Makin awal masuk, makin besar risikonya, dan makin besar pula potensi hasilnya." },
            { t: "card", title: "Tahap-tahap pendanaan", art: "route", text: ["Startup biasanya melewati beberapa tahap pendanaan:"], flow: { s: [["user", "Bootstrapping: uang pendirinya sendiri."], ["sprout", "Seed: dari angel investor."], ["rocket", "Seri A, B, C: dari venture capital."], ["landmark", "Ujungnya IPO di bursa atau dibeli perusahaan lain. Di situlah para investor awal menikmati hasilnya.", "good"]] }, ex: "Gojek dan Tokopedia melewati banyak putaran pendanaan sebelum bergabung dan IPO sebagai GoTo." },
            { t: "tf", q: "Sebagian besar startup yang didanai venture capital akhirnya sukses besar.", a: false, why: "Kebanyakan gagal. Venture capital bertahan karena satu atau dua yang sukses besar bisa menutup semua kerugian." },
            { t: "blank", q: "Angel investor menanam uang ___, biasanya saat usahanya baru mulai.", opts: ["pribadinya", "nasabah bank", "pemerintah"], why: "Berbeda dengan venture capital yang mengelola uang orang lain. Contohnya Peter Thiel, yang tahun 2004 menanam 500 ribu dolar untuk sekitar 10 persen saham Facebook." }
          ]
        },
        {
          id: "u14l3", title: "Trust fund", icon: "lock",
          steps: [
            { t: "card", title: "Wadah, bukan jenis investasi", art: "lock", text: ["Trust adalah cara hukum menitipkan harta. Isinya bisa saham, obligasi, properti, atau uang tunai. Ada tiga pihak:"], list: [["user", "Settlor", "Pemilik yang menyerahkan harta."], ["landmark", "Trustee", "Pengelola harta itu."], ["users", "Beneficiary", "Orang yang menerima manfaatnya."]], ex: "Kakek menitipkan saham ke bank, dan cucunya menerima uang bulanan sampai umur 25 tahun." },
            { t: "match", q: "Pasangkan pihak dalam trust dengan perannya", pairs: [["Settlor", "Pemilik yang menitipkan harta"], ["Trustee", "Pengelola yang memegang harta"], ["Beneficiary", "Yang menikmati hasilnya"]], why: "Trust memisahkan siapa yang memiliki, siapa yang mengelola, dan siapa yang menikmati." },
            { t: "card", title: "Lahir dari menghindari pungutan", art: "castle", text: ["Trust lahir dari akal-akalan bangsawan Inggris."], flow: { s: [["castle", "Abad pertengahan: bangsawan menitipkan tanah ke orang lain supaya lolos dari pungutan raja."], ["crown", "1536: Henry VIII membatasinya lewat Statute of Uses.", "key"], ["scroll-text", "Para pengacara mencari celah, dan dari situ trust modern berkembang."]] }, see: "Statute of Uses: Henry VIII menertibkan cikal bakal trust" },
            { t: "card", title: "Trust yang jadi monopoli", art: "crown", text: ["Tahun 1882 Rockefeller menyerahkan saham puluhan perusahaan minyak ke satu kelompok trustee: Standard Oil Trust."], tip: "Sejak itu kata trust di Amerika identik dengan monopoli, dan undang-undang untuk melawannya disebut antitrust.", see: "Standard Oil Trust dibentuk" },
            { t: "pick", q: "Kenapa keluarga kaya memakai trust fund?", opts: ["Supaya harta dikelola dan diwariskan sesuai aturan pendirinya", "Supaya hartanya bisa dicairkan kapan saja", "Supaya hasilnya dijamin pemerintah"], why: "Trust justru membatasi kapan dan bagaimana harta diambil, supaya tidak habis dipakai sembarangan oleh ahli waris." },
            { t: "tf", q: "Hukum Indonesia mengenal trust persis seperti di Inggris dan Amerika.", a: false, why: "Trust lahir dari hukum Inggris. Di Indonesia keluarga kaya biasanya memakai perusahaan induk, wasiat, atau trust di negara lain." }
          ]
        }
      ]
    }
  ]
};

// ---- cara mengajar: tiap pelajaran dibuka dengan tujuan ("setelah ini kamu bisa...") dan ditutup dengan intinya.
// Kata-kata kunci tiap pelajaran diambil otomatis dari kamus, lengkap dengan asal-usul namanya.
window.LEARN.meta = {
  u0l1: { goal: "Menjelaskan kenapa ilmu ekonomi ada: karena keinginan tak terbatas, sementara sumber daya terbatas.", recap: ["Keinginan manusia tidak ada habisnya, sumber daya terbatas.", "Karena itu kita selalu harus memilih.", "Ekonomi adalah ilmu tentang memilih dengan sumber daya yang langka."] },
  u0l2: { goal: "Menghitung opportunity cost sebuah pilihan dan membaca harga sebagai sinyal kelangkaan.", recap: ["Opportunity cost adalah pilihan terbaik yang kamu lepas.", "Barang langka yang banyak diminta jadi mahal; yang berlimpah jadi murah.", "Pilihan yang masuk akal hari ini bisa terlihat keliru ratusan tahun kemudian, seperti Pulau Run dan Manhattan."] },
  u0l3: { goal: "Mengetahui asal kata ekonomi dan bagaimana artinya meluas dari rumah tangga ke negara.", recap: ["Oikos artinya rumah tangga, nomos artinya aturan.", "Ekonomi politik berarti mengatur rumah tangga sebuah negara.", "Banyak istilah ekonomi lebih mudah diingat kalau tahu asal katanya."] },
  u1l1: { goal: "Menjelaskan kenapa barter merepotkan dan bagaimana koin memecahkannya.", recap: ["Barter butuh dua orang yang kebetulan saling butuh.", "Uang menjadi perantara yang diterima semua orang.", "Koin pertama dicap raja sebagai jaminan isi logamnya."] },
  u1l2: { goal: "Menjelaskan kenapa selembar kertas murah bisa bernilai Rp100.000.", recap: ["Uang kertas lahir dari surat tanda titipan koin di Tiongkok.", "Uang fiat berharga karena kepercayaan dan ketetapan negara, bukan bahannya.", "Kalau kepercayaan hilang, nilai uang ikut runtuh."] },
  u1l3: { goal: "Memahami bahwa kebanyakan uang sekarang hanyalah angka, dan bedanya QRIS dengan bitcoin.", recap: ["Transfer hanya mengubah angka di catatan bank.", "QRIS adalah cara membayar rupiah; bitcoin adalah aset lain yang dicatat bersama tanpa bank.", "Bentuk uang berubah, tapi intinya tetap kepercayaan."] },
  u2l1: { goal: "Menjelaskan cara bank mencari untung dan kenapa bunga adalah harga sewa uang.", recap: ["Bank menerima titipan lalu meminjamkannya lagi.", "Bunga adalah harga sewa uang.", "Untung bank datang dari selisih bunga pinjaman dan bunga tabungan."] },
  u2l2: { goal: "Menjelaskan kenapa bank bisa kolaps kalau semua nasabah panik bersamaan.", recap: ["Sebagian besar uang tabungan sedang dipinjamkan, bukan disimpan di brankas.", "Rush terjadi saat nasabah menarik uang bersamaan karena takut.", "Penutupan 16 bank tahun 1997 tanpa penjaminan memperparah kepanikan."] },
  u2l3: { goal: "Mengetahui siapa yang menjaga tabunganmu dan cara memeriksanya.", recap: ["LPS menjamin simpanan sampai Rp2 miliar per nasabah per bank.", "Bunga yang terlalu tinggi bisa membuat simpanan tidak dijamin.", "Cek izin OJK sebelum menaruh uang di mana pun."] },
  u3l1: { goal: "Menjelaskan inflasi dengan contoh sehari-hari dan penyebab paling klasiknya.", recap: ["Inflasi adalah naiknya harga-harga secara umum.", "Yang turun adalah daya beli, bukan angka di uangnya.", "Uang yang bertambah jauh lebih cepat dari barang mendorong harga naik."] },
  u3l2: { goal: "Mengenali hiperinflasi dan pemicunya yang hampir selalu sama.", recap: ["Hiperinflasi adalah inflasi yang lepas kendali.", "Pemicunya: pemerintah mencetak uang untuk menutup belanja.", "Indonesia pernah mengalaminya di pertengahan 1960-an."] },
  u3l3: { goal: "Menjelaskan alat utama bank sentral untuk menjinakkan inflasi.", recap: ["Bank Indonesia adalah bank sentral, bank-nya bank.", "Bunga naik membuat pinjaman mahal dan meredam harga.", "Bunga turun membuat pinjaman murah dan mendorong ekonomi."] },
  u4l1: { goal: "Membaca kurs dan tahu artinya saat rupiah melemah atau menguat.", recap: ["Kurs adalah harga satu mata uang dalam mata uang lain.", "Rupiah melemah: butuh lebih banyak rupiah untuk satu dolar.", "Rupiah lemah membuat impor mahal tapi ekspor lebih laku."] },
  u4l2: { goal: "Membedakan kurs yang dipatok dan yang mengambang, serta arti devaluasi.", recap: ["Bretton Woods mematok mata uang ke dolar, dan dolar ke emas, sampai 1971.", "Kurs mengambang dibiarkan bergerak mengikuti pasar.", "Devaluasi adalah pelemahan mata uang yang disengaja pemerintah."] },
  u4l3: { goal: "Menjelaskan bagaimana utang dolar membuat krisis 1998 begitu parah.", recap: ["Utang dalam dolar, pendapatan dalam rupiah: berbahaya saat rupiah jatuh.", "Rupiah jatuh, utang membengkak, perusahaan dan bank ambruk.", "Pelajarannya: cocokkan mata uang utang dengan mata uang pendapatan."] },
  u5l1: { goal: "Menjelaskan apa artinya memiliki saham dan di mana saham diperdagangkan.", recap: ["Saham adalah bukti kepemilikan sebagian perusahaan.", "Untung saham datang dari kenaikan harga dan dividen.", "Saham diperdagangkan di bursa; di Indonesia di Bursa Efek Indonesia."] },
  u5l2: { goal: "Mengenali tanda-tanda bubble dan memahami kenapa crash bisa terjadi sangat cepat.", recap: ["Bubble terbentuk saat harga naik karena ikut-ikutan, bukan karena nilai.", "Crash adalah kejatuhan harga yang cepat dan dalam.", "Hampir setiap bubble dibenarkan dengan kalimat 'kali ini berbeda'."] },
  u5l3: { goal: "Mengenal tiga cara berpikir investor legendaris: nilai, waktu, dan biaya murah.", recap: ["Beli di bawah nilai sebenarnya, dengan margin keamanan.", "Compound interest membuat hasil menumpuk di atas hasil.", "Index fund berbiaya murah sering mengalahkan pengelola yang mahal."] },
  u6l1: { goal: "Membaca APBN seperti dompet keluarga dan memahami harga sebuah subsidi.", recap: ["APBN adalah rencana pemasukan dan belanja negara setahun.", "Pemasukan terbesar dari pajak.", "Subsidi membuat harga murah untuk pembeli, tapi mahal untuk APBN."] },
  u6l4: { goal: "Menjelaskan apa itu obligasi, kenapa diciptakan, dan arti namanya.", recap: ["Obligasi adalah catatan utang yang bisa dibeli banyak orang.", "Utang besar dibagi kecil-kecil supaya banyak orang bisa meminjamkan.", "Bond artinya ikatan: peminjam terikat janji membayar pokok dan kupon."] },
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
  u10l1: { goal: "Menentukan berapa dana darurat yang kamu butuhkan dan di mana menyimpannya.", recap: ["Dana darurat: biaya hidup 3 sampai 6 bulan.", "Simpan di tempat aman dan mudah dicairkan, bukan di saham.", "Pastikan dijamin LPS: bunganya jangan melebihi bunga penjaminan."] },
  u10l2: { goal: "Memakai aturan 72 untuk menghitung efek waktu, inflasi, dan biaya.", recap: ["Aturan 72: 72 dibagi persen per tahun = tahun untuk jadi dua kali lipat.", "Inflasi 6 persen membuat harga dua kali lipat dalam sekitar 12 tahun.", "Biaya 2 persen per tahun bisa memakan sebagian besar hasil jangka panjang."] },
  u10l3: { goal: "Mengenali ciri-ciri penipuan investasi sebelum terlambat.", recap: ["Hasil tinggi, pasti, dan tanpa risiko adalah tanda bahaya.", "Skema Ponzi membayar investor lama dengan uang investor baru.", "Nama besar dan bank penjual bukan jaminan aman."] },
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
