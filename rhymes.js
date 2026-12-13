// History Rhymes: pola yang berulang dalam sejarah ekonomi. Tiap pola menunjuk ke kejadian yang
// sudah ada di Timeline (judulnya harus sama persis), plus catatan singkat kenapa kejadian itu "berima".
// Fakta di catatan mengikuti fakta kejadiannya di data.js; sumbernya ada di kartu kejadian masing-masing.
window.RHYMES = {
  intro: {
    quote: "History doesn't repeat itself, but it often rhymes.",
    note: "Sering dikaitkan dengan Mark Twain, walau tidak ada bukti ia pernah menulis atau mengucapkannya. Yang paling mirip dari Twain ada di novel The Gilded Age (1874), yang ia tulis bersama Charles Dudley Warner: sejarah tidak pernah berulang, tapi masa kini sering tampak tersusun dari pecahan kisah lama."
  },
  patterns: [
    {
      id: "bubble", title: "Speculative Bubbles", icon: "trending-up",
      line: "Cerita baru, uang murah, semua orang ikut beli, lalu harga runtuh.",
      cause: "Ada hal baru yang membuat orang yakin harga akan naik terus: bunga langka, perusahaan dagang, internet, kripto. Uang murah dan pinjaman membuat makin banyak orang ikut, sampai harga lepas jauh dari nilai sebenarnya.",
      events: [
        ["Tulip mania pecah di Belanda", "Umbi tulip langka sempat seharga rumah, lalu ambruk dalam hitungan minggu."],
        ["Mississippi Bubble John Law pecah", "Saham naik sekitar dua puluh kali lipat dalam setahun, ditopang uang kertas yang terus dicetak."],
        ["South Sea Bubble pecah", "Bangsawan sampai rakyat biasa ikut membeli; Isaac Newton pun rugi besar."],
        ["Crash Wall Street dan awal Great Depression", "Banyak saham dibeli dengan uang pinjaman; saat harga turun, penjualan paksa membuat kejatuhannya berantai."],
        ["Bubble ekonomi Jepang pecah", "Kredit murah mengalir ke saham dan tanah; Nikkei butuh 34 tahun untuk kembali ke puncaknya."],
        ["Dot-com bubble pecah", "Saham perusahaan yang belum untung dihargai mahal; Nasdaq kehilangan hampir 80 persen."],
        ["FTX bangkrut", "Bursa kripto raksasa ambruk dalam beberapa hari setelah nasabah berebut menarik dana."]
      ],
      same: [
        "Selalu ada cerita 'kali ini beda' yang terdengar masuk akal.",
        "Banyak pembeli memakai utang, sehingga penurunan kecil memaksa penjualan besar.",
        "Harga naiknya pelan-pelan, jatuhnya cepat sekali."
      ],
      diff: [
        "Kadang yang tersisa tetap berguna: Amazon dan Google bertahan setelah dot-com pecah.",
        "Ada bubble yang hanya merugikan spekulan, seperti tulip, dan ada yang menyeret seluruh ekonomi, seperti 1929 dan Jepang, karena bank ikut terlibat."
      ],
      watch: "Kalau semua orang di sekitarmu membicarakan satu aset dan yang belum ikut merasa ketinggalan, itu tanda yang sama dengan Amsterdam 1637.",
      units: ["u5", "u21"]
    },
    {
      id: "print", title: "Printing Money to Pay the Bills", icon: "printer",
      line: "Pemerintah tak sanggup bayar, mesin cetak uang dinyalakan, harga meledak.",
      cause: "Negara punya belanja besar, entah perang, pampasan, atau proyek, tapi pajak dan pinjamannya tidak cukup. Jalan pintasnya mencetak uang. Uang bertambah jauh lebih cepat dari barang, jadi harga naik, orang buru-buru membelanjakan uangnya, dan harga naik makin cepat.",
      events: [
        ["Continental dollar dicetak untuk perang kemerdekaan", "Kongres tanpa hak memungut pajak membiayai perang dengan uang kertas; lahir ungkapan 'not worth a Continental'."],
        ["Hiperinflasi Jerman", "Uang dicetak untuk pampasan perang dan gaji pekerja yang mogok; satu dolar setara sekitar 4,2 triliun mark."],
        ["Hiperinflasi Hungaria", "Harga naik dua kali lipat sekitar setiap 15 jam, rekor tertinggi yang pernah tercatat."],
        ["Sanering uang 1959", "Defisit ditutup dengan mencetak uang; nilai uang dipotong dalam semalam, tapi inflasi kembali."],
        ["Redenominasi rupiah 1965", "Proyek mercusuar dan konfrontasi dibiayai uang cetakan; inflasi 1966 diperkirakan sekitar 600 persen."],
        ["Hiperinflasi Zimbabwe", "Produksi pangan runtuh dan belanja dibiayai mesin cetak; harga naik dua kali lipat hampir setiap hari."],
        ["Venezuela mencoret lima nol", "Minyak jatuh, harga dikontrol, uang dicetak; lima nol dicoret dari bolivar."]
      ],
      same: [
        "Akar masalahnya anggaran, bukan uangnya. Mengganti uang atau mencoret nol tanpa membereskan defisit hanya menunda.",
        "Yang menabung paling dirugikan; yang punya utang atau barang justru diuntungkan.",
        "Hampir selalu diikuti guncangan politik."
      ],
      diff: [
        "Jerman dan Hungaria berhasil menghentikannya dengan mata uang baru sekaligus anggaran yang dibereskan; sanering 1959 gagal karena defisit jalan terus.",
        "Zimbabwe akhirnya meninggalkan mata uangnya sendiri dan memakai dolar Amerika.",
        "Indonesia mengunci pelajarannya dalam undang-undang: sejak 1999 Bank Indonesia tidak boleh membiayai defisit pemerintah."
      ],
      watch: "Tanda awalnya: bank sentral ditekan untuk membiayai pemerintah, dan inflasi dijawab dengan mematok harga, bukan memperbaiki anggaran.",
      units: ["u3", "u22"]
    },
    {
      id: "dollar", title: "Borrowed in Dollars", icon: "banknote",
      line: "Utang dolar terasa murah, kurs dipatok, lalu modal kabur serentak.",
      cause: "Saat bunga dunia rendah, negara dan perusahaan di negara berkembang meminjam dolar karena lebih murah. Kurs dipatok supaya terasa aman. Begitu bunga Amerika naik atau investor ragu, uang keluar serentak, patokan jebol, dan utang dolar mendadak membengkak dalam mata uang sendiri.",
      events: [
        ["Volcker menaikkan suku bunga", "Bunga Amerika sempat mendekati 20 persen; utang dolar negara berkembang mendadak mahal."],
        ["Krisis utang Amerika Latin", "Meksiko tak sanggup bayar, disusul Brasil, Argentina, dan banyak negara lain; 1980-an jadi 'dekade yang hilang'."],
        ["Krisis Tequila di Meksiko", "Utang jangka pendek dolar dan kurs dipatok; peso kehilangan sekitar separuh nilainya."],
        ["Krisis Asia dimulai di Thailand", "Pola yang sama pindah ke Asia: baht jebol, lalu rupiah, ringgit, dan won menyusul."],
        ["Soeharto menandatangani kesepakatan IMF", "Paket bantuan sekitar 43 miliar dolar dengan syarat membongkar monopoli kroni."],
        ["Rusia gagal bayar utang", "Harga minyak anjlok dan investor menjauh; rubel didevaluasi."],
        ["Argentina gagal bayar utang", "Patokan 1 peso = 1 dolar dilepas; peso kehilangan sekitar 70 persen nilainya."],
        ["Krisis lira Turki", "Perusahaan banyak berutang dolar sementara bunga ditahan rendah; lira kehilangan sekitar 40 persen."],
        ["Indonesia melunasi utang IMF", "Sisa pinjaman dilunasi lebih awal supaya kebijakan ekonomi tak lagi didikte IMF."]
      ],
      same: [
        "Pemicu dari luar sering sama: bunga Amerika yang naik atau harga komoditas yang turun.",
        "Kurs yang dipatok memberi rasa aman palsu sampai cadangan devisa habis.",
        "Yang paling sakit adalah yang berutang dolar tapi berpenghasilan rupiah, peso, atau lira."
      ],
      diff: [
        "Setelah 1998 negara Asia menimbun cadangan devisa dan membiarkan kurs mengambang, sehingga guncangan berikutnya tidak separah 1998.",
        "Malaysia memilih jalan lain: menolak IMF dan mematok ringgit dengan kontrol modal."
      ],
      watch: "Waspadai saat bunga The Fed naik cepat sementara banyak perusahaan punya utang dolar tanpa lindung nilai.",
      units: ["u4", "u7"]
    },
    {
      id: "run", title: "Bank Runs and New Guardians", icon: "landmark",
      line: "Bank goyah, nasabah berebut, lalu lahir penjaga baru.",
      cause: "Bank hanya menyimpan sebagian kecil uang nasabah; sisanya dipinjamkan. Selama orang percaya, itu aman. Begitu ada rumor, menarik uang lebih dulu jadi langkah paling masuk akal bagi tiap nasabah, dan bank yang sehat pun bisa tumbang.",
      events: [
        ["Bank Overend Gurney runtuh", "'Bank para bankir' London berhenti membayar; besoknya rush menjalar ke banyak kota."],
        ["Panik 1907 dan J. P. Morgan", "Belum ada bank sentral, jadi satu bankir harus mengumpulkan bankir lain untuk menalangi."],
        ["Bank sentral Amerika (The Fed) dibentuk", "Penjaga pertama: bank sentral yang bisa meminjamkan uang darurat."],
        ["FDIC dibentuk untuk menjamin simpanan", "Penjaga kedua: simpanan dijamin, supaya nasabah tak perlu berebut."],
        ["16 bank dilikuidasi", "Bank ditutup tanpa penjaminan simpanan; nasabah menyerbu bank-bank lain."],
        ["Bank Indonesia mengucurkan BLBI", "Sekitar Rp144,5 triliun dikucurkan agar sistem tidak runtuh; banyak yang disalahgunakan."],
        ["LPS mulai menjamin simpanan", "Indonesia akhirnya punya penjamin simpanan seperti FDIC, 72 tahun kemudian."],
        ["Silicon Valley Bank runtuh", "Rush versi aplikasi: 42 miliar dolar ditarik dalam sehari."]
      ],
      same: [
        "Kepercayaan hilang lebih cepat daripada bank bisa menjual asetnya.",
        "Hampir setiap rush besar melahirkan lembaga baru: bank sentral, penjamin simpanan, pengawas bank.",
        "Penjaga baru membuat rush lebih jarang, tapi tidak pernah nol."
      ],
      diff: [
        "Kecepatannya berubah: tahun 1866 orang antre di depan bank, tahun 2023 menarik uang lewat HP dalam hitungan jam.",
        "FTX (2022) memperlihatkan rush yang sama di tempat tanpa penjaga: tanpa penjaminan simpanan dan tanpa pengawas."
      ],
      watch: "Simpanan bank dijamin LPS sampai Rp2 miliar per nasabah per bank, selama bunganya tidak melebihi bunga penjaminan. Kripto dan investasi bodong tidak punya penjaga seperti itu.",
      units: ["u2", "u22"]
    },
    {
      id: "cap", title: "Price Controls", icon: "tag",
      line: "Harga dipatok, barangnya menghilang.",
      cause: "Saat harga naik, menetapkan harga tertinggi terasa adil dan cepat. Tapi kalau harga yang dipatok di bawah biaya atau di bawah harga di tempat lain, penjual memilih menahan barang, menjualnya ke luar, atau ke pasar gelap.",
      events: [
        ["Dekret harga Diocletianus", "Lebih dari seribu harga dipatok dengan ancaman hukuman mati; barang disembunyikan dan aturannya diabaikan."],
        ["Nixon menghentikan konversi dolar ke emas", "Di malam yang sama Nixon juga membekukan upah dan harga selama 90 hari untuk menahan inflasi."],
        ["Harga BBM naik 2005 dan BLT", "Harga BBM ditahan dengan subsidi sampai anggaran tak kuat; akhirnya naik hampir dua kali lipat dan diganti bantuan tunai."],
        ["Venezuela mencoret lima nol", "Kontrol harga ditambah pencetakan uang: rak toko kosong dan hiperinflasi."],
        ["Larangan ekspor minyak goreng dan CPO", "Minyak goreng langka di negeri produsen sawit terbesar dunia; ekspor sampai dilarang hampir sebulan."]
      ],
      same: [
        "Gejalanya diobati, penyebabnya dibiarkan: uang beredar, pasokan, atau harga dunia.",
        "Kelangkaan dan antrean muncul, lalu pasar gelap.",
        "Aturannya hampir selalu dilonggarkan atau dicabut."
      ],
      diff: [
        "Bantuan tunai langsung ke yang membutuhkan, seperti BLT 2005, menolong tanpa merusak harga, walau tetap membebani anggaran."
      ],
      watch: "Saat ada harga eceran tertinggi baru, lihat rak toko beberapa minggu kemudian.",
      units: ["u15"]
    },
    {
      id: "tariff", title: "Tariff Wars", icon: "ship",
      line: "Tarif dipasang untuk melindungi, dibalas, perdagangan menyusut.",
      cause: "Defisit dagang dan pabrik yang tutup membuat tarif impor terdengar seperti cara melindungi pekerja dalam negeri. Negara lain jarang diam: mereka membalas, dan eksportir di kedua sisi ikut terpukul.",
      events: [
        ["Tarif Smoot-Hawley disahkan", "Tarif atas lebih dari 20 ribu barang, dibalas Kanada dan Eropa di tengah Depresi."],
        ["Perang dagang Amerika–Tiongkok", "Tarif 25 persen langsung dibalas; sebagian pabrik pindah ke Vietnam, Meksiko, dan Indonesia."],
        ["Tarif 'Liberation Day' Trump", "Tarif untuk hampir semua negara; Indonesia awalnya 32 persen, lalu dinegosiasikan menjadi 19 persen."]
      ],
      same: [
        "Tarif dibayar importir dan konsumen di negara yang memasangnya.",
        "Balasan datang cepat, sering menyasar ekspor pertanian.",
        "Rantai pasok pindah ke negara ketiga, bukan pulang ke negara asal."
      ],
      diff: [
        "Tahun 1930 dunia belum punya aturan dagang bersama. Setelah Perang Dunia II lahir GATT, lalu WTO, sebagai wasit sengketa dagang."
      ],
      watch: "Indonesia bisa diuntungkan saat pabrik pindah, tapi juga terkena saat tarif dipukul rata ke semua negara.",
      units: ["u18"]
    },
    {
      id: "boom", title: "Commodity Booms", icon: "fuel",
      line: "Harga komoditas tinggi bikin boros, harga jatuh memaksa berbenah.",
      cause: "Saat harga minyak, batu bara, atau sawit melonjak, uang mengalir deras ke negara pengekspor. Belanja dan utang ikut membesar seolah harga tinggi selamanya. Begitu harga turun, penerimaan negara terpukul dan reformasi yang tertunda tiba-tiba jadi keharusan.",
      events: [
        ["Embargo minyak 1973", "Harga minyak naik sekitar empat kali lipat; bagi Indonesia ini durian runtuh."],
        ["Krisis utang Pertamina", "Uang minyak dipakai ekspansi dengan utang jangka pendek; utang sekitar 30 persen PDB ditanggung negara."],
        ["Harga minyak anjlok 1986", "Penerimaan negara, sekitar 70 persen dari migas, langsung terpukul."],
        ["Paket Oktober 1988 (Pakto 88)", "Jawabannya deregulasi; jumlah bank melonjak, dan banyak yang ambruk tahun 1998."],
        ["Harga minyak anjlok 2014", "Harga murah dipakai untuk mencabut subsidi Premium; Venezuela yang bergantung pada minyak terpukul paling keras."],
        ["Larangan ekspor bijih nikel", "Pelajaran lama dicoba dengan cara baru: menjual hasil olahan, bukan bahan mentah."]
      ],
      same: [
        "Negara paling sering berbenah justru saat harga jatuh, bukan saat sedang kaya.",
        "Ketergantungan pada satu komoditas membuat anggaran naik-turun mengikuti harga dunia."
      ],
      diff: [
        "Indonesia setelah 1986 bisa beralih ke ekspor non-migas dan manufaktur; Venezuela setelah 2014 tidak punya sandaran lain."
      ],
      watch: "Saat harga batu bara atau nikel sedang tinggi, tanyakan: uangnya dipakai untuk apa, dan apa rencananya kalau harga turun?",
      units: ["u9", "u6"]
    },
    {
      id: "machine", title: "Machines and Jobs", icon: "cpu",
      line: "Mesin baru datang, pekerjaan lama hilang, pekerjaan baru muncul belakangan.",
      cause: "Teknologi baru membuat satu pekerjaan bisa dilakukan lebih cepat dan murah. Untuk ekonomi secara keseluruhan itu kabar baik, tapi bagi orang yang keahliannya digantikan, rasanya seperti kehilangan segalanya.",
      events: [
        ["James Watt mematenkan mesin uap baru", "Mesin uap yang hemat bahan bakar menjadi penggerak pabrik, tambang, kapal, dan kereta."],
        ["Kaum Luddite merusak mesin tenun", "Penenun terampil kehilangan upah karena mesin, lalu menghancurkannya di malam hari."],
        ["ChatGPT dirilis", "Sekitar 100 juta pengguna dalam dua bulan; kini giliran pekerjaan kantor yang bertanya-tanya."]
      ],
      same: [
        "Ketakutannya punya alasan: kelompok tertentu memang kalah, setidaknya untuk satu generasi.",
        "Manfaatnya datang pelan dan tersebar; kerugiannya cepat dan terkumpul di kelompok tertentu.",
        "Pekerjaan lebih banyak bergeser daripada hilang."
      ],
      diff: [
        "Revolusi industri menggantikan tenaga otot; AI mulai menyentuh pekerjaan berpikir seperti menulis, menganalisis, dan membuat kode.",
        "Kecepatannya: mesin uap butuh puluhan tahun untuk menyebar, ChatGPT hanya beberapa bulan."
      ],
      watch: "Keahlian yang paling tahan lama biasanya yang memakai teknologi baru, bukan yang bersaing dengannya.",
      units: ["u28"]
    },
    {
      id: "plague", title: "Plagues and Workers", icon: "biohazard",
      line: "Wabah membuat pekerja dan barang langka, harga dan upah naik, pemerintah mencoba menahannya.",
      cause: "Wabah memukul dua sisi sekaligus: orang tidak bisa bekerja dan barang tidak bisa diproduksi atau dikirim. Saat permintaan pulih lebih cepat dari pasokan, upah dan harga naik.",
      events: [
        ["Black Death melanda Eropa", "Sepertiga sampai lebih dari separuh penduduk Eropa meninggal; upah pekerja yang tersisa naik tajam."],
        ["WHO menyatakan pandemi COVID-19", "Ekonomi dunia menyusut sekitar 3 persen; bank sentral mencetak uang, belanja pindah ke daring."],
        ["The Fed menaikkan bunga tercepat dalam 40 tahun", "Stimulus dan rantai pasok yang macet membuat inflasi Amerika tertinggi sejak 1981."]
      ],
      same: [
        "Guncangan pada tenaga kerja dan pasokan membuat harga dan upah naik.",
        "Pemerintah tergoda menahan upah atau harga.",
        "Wabah mempercepat perubahan yang sebenarnya sudah berjalan."
      ],
      diff: [
        "Black Death merenggut nyawa pekerja; Covid lebih banyak menghentikan kegiatan untuk sementara, lalu ditambal stimulus besar.",
        "Tahun 1351 Inggris menahan upah dengan undang-undang; tahun 2022 bank sentral menahan inflasi dengan menaikkan bunga."
      ],
      watch: "Setelah guncangan besar, perhatikan inflasi satu sampai dua tahun sesudahnya, bukan hanya saat guncangannya terjadi.",
      units: ["u3", "u30"]
    },
    {
      id: "war", title: "Wars and Taxes That Stay", icon: "swords",
      line: "Perang butuh uang, pajak 'sementara' lahir, lalu menetap.",
      cause: "Perang menghabiskan uang dalam jumlah besar dan cepat. Negara memungut pajak baru, berutang, dan kalau masih kurang, mencetak uang. Setelah perang selesai, pajak dan utangnya jarang ikut pergi.",
      events: [
        ["Pitt memperkenalkan pajak penghasilan", "Pajak penghasilan pertama dipungut untuk membiayai perang melawan Prancis."],
        ["Greenback dicetak untuk Perang Saudara Amerika", "Perang dibiayai uang kertas dan pajak penghasilan pertama Amerika; inflasi di Utara sekitar 80 persen."],
        ["Amandemen ke-16: Amerika memungut pajak penghasilan", "Pajak penghasilan Amerika menjadi permanen, setahun sebelum Perang Dunia I pecah."],
        ["Perang Dunia I pecah", "Perang total yang dibiayai pajak, utang, dan mesin cetak; berujung hiperinflasi Jerman."],
        ["Perang Vietnam", "Belanja perang ikut membuat Amerika defisit, sampai dolar tak bisa lagi ditukar emas tahun 1971."]
      ],
      same: [
        "Pajak dan utang 'sementara' untuk perang jarang benar-benar hilang.",
        "Kalau pajak dan pinjaman tidak cukup, mesin cetak uang menyusul, dan inflasi mengikuti."
      ],
      diff: [
        "Inggris dan Amerika membiayai perang dengan pajak dan obligasi yang dipercaya pasar; Jerman setelah 1918 kehilangan kepercayaan itu."
      ],
      watch: "Saat sebuah negara memperbesar belanja perang atau pertahanan, tanyakan dari mana uangnya: pajak, utang, atau bank sentral.",
      units: ["u6", "u31"]
    },
    {
      id: "leverage", title: "Too Much Leverage", icon: "scale",
      line: "Utang membuat untung kecil jadi besar, dan rugi kecil jadi bencana.",
      cause: "Dengan uang pinjaman, kenaikan harga 10 persen bisa jadi untung berlipat. Tapi penurunan kecil juga bisa menghapus seluruh modal, memaksa penjualan, dan menyeret pemberi pinjaman ikut jatuh.",
      events: [
        ["Krisis kredit 1772", "Satu bankir kalah taruhan saham lalu kabur; delapan bank London tumbang dalam dua minggu."],
        ["Barings, bank tertua Inggris, runtuh karena satu pedagang", "Satu pedagang menyembunyikan kerugian futures sampai bank berumur lebih dari dua abad runtuh."],
        ["LTCM runtuh dan diselamatkan 14 bank", "Peraih Nobel, model canggih, dan utang raksasa; diselamatkan 14 bank."],
        ["Lehman Brothers bangkrut", "Kredit rumah berisiko dikemas dan tersebar ke seluruh dunia; bank berumur 158 tahun bangkrut."],
        ["Bank-bank Islandia runtuh", "Aset tiga bank sekitar sepuluh kali PDB negaranya."],
        ["Evergrande gagal bayar", "Pengembang properti terbesar Tiongkok gagal bayar dengan kewajiban sekitar 300 miliar dolar."]
      ],
      same: [
        "Selama harga naik, utang terlihat seperti kecerdasan.",
        "Gelar dan model matematika tidak melindungi dari utang yang terlalu besar.",
        "Yang ikut menanggung sering pemerintah atau bank lain, bukan hanya peminjamnya."
      ],
      diff: [
        "Islandia membiarkan bank-banknya bangkrut dan mengadili bankirnya; Amerika memilih menalangi bank-bank lain setelah Lehman."
      ],
      watch: "Pinjaman untuk membeli saham, kripto dengan leverage, atau paylater untuk investasi: polanya sama, hanya ukurannya kecil.",
      units: ["u8", "u20"]
    }
  ]
};
