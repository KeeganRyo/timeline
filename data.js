/*
  Data linimasa. Ini satu-satunya file yang perlu diubah untuk menambah kejadian.

  Format tanggal (teks):
    "1769-08-15"   tanggal lengkap
    "1293"         tahun saja
    "-356-07-20"   tanda minus = Sebelum Masehi (SM)
  Kolom opsional:
    approx: true     tanggal perkiraan (tampil "sekitar ...")
    end: "..."       untuk rentang waktu
    note: "..."      catatan kecil di bawah tanggal
    checked: true    fakta sudah dicek (label "draf" hilang)
    personal: true   hanya tampil kalau "Catatan pribadi" dinyalakan
    photo: "images/x.jpg"  foto sendiri (kalau tidak ada, dicari di images/manifest.js)

  region: "indonesia", "asia", "eropa", "amerika"
  field:  "politik", "bisnis", "perang", "pribadi"

  people: tokoh, otomatis jadi kejadian "lahir" dan "wafat" + batang rentang hidup.
    facts  -> tampil di kartu kelahiran
    death  -> tampil di kartu wafat
  events: kejadian yang bukan kelahiran/kematian.
  families: silsilah. ref = nama tokoh di people (foto & tahun diambil otomatis);
    tanpa ref isi name, years, info sendiri. children = anak, spouse = pasangan.
  sources: ["https://..."]  tautan sumber untuk cek fakta (boleh di people atau events).
  places: lokasi untuk peta, kuncinya judul kejadian ("Soeharto lahir", "Supersemar"):
    [lintang, bujur, "nama tempat"]. Hanya kejadian yang tempatnya pasti (lokasi fisik, kantor lembaga yang memutuskan, atau tempat lahir/wafat yang tercatat). Fenomena yang menyebar (krisis, perang besar, kebijakan nasional) sengaja tidak dipetakan.
  collections: koleksi/tema. people = nama tokoh, events = judul peristiwa,
    atau match = { field, region } untuk mengambil semua yang cocok.
*/
window.TIMELINE = {
  // Baris Notion yang sudah dirapikan di file ini; baris Notion lain otomatis ditambahkan dari notion-data.js.
  knownNotion: [
    "34756fcf7398808d87d2ed10fc2bcb51", "34756fcf7398805a88d7df24b1790c01", "34756fcf739880cc9e25eac110a0d1b3", "34756fcf739880488282e6deb1f1e56d",
    "34756fcf7398807c8139fc37fca69d82", "34756fcf739880fcaef4cc76932198c5", "34756fcf739880188a7cfa80a0aec844", "34756fcf7398808e8b46dfadc5bd877a",
    "34756fcf739880a48374d53da9ab5a68", "34756fcf739880b9b1d7fd23e786ee6d", "34856fcf7398809f95bddb1dea68d103", "34856fcf739880329a0ff3bc02c35433",
    "34856fcf7398801d907ef4b53f386305", "34856fcf739880b298fcebc1ea5387b9", "6dcf7ae26b6e4752a7e0a5c45403aa3b", "bc40c2a8f49d41cb83339f0fe2ad4e6e",
    "d3455642dde742709a605411677285cf", "13c769ad080040658618d2227914e1f2", "34756fcf739880ac99f9ddc366723dca", "34756fcf7398803593a9dd10acd1666f",
    "34756fcf739880ec8c8dca87b9c547ea", "34756fcf7398801eb7c7e6b2434e2695", "34756fcf739880ce932ee3864c02ce29", "bc5a542db04345f998d790ef90a22e86",
    "34756fcf73988037aafef0d388b082c4", "34e701f75d3d4dedb256dee8afda29df", "41776bb5d61040ffb221487d8e113466", "363ed49ec8394bee8e742845d8128300",
    "20f30a6094034d08b310d6b7ab70175a", "34756fcf739880cbb213e90fe4d1621a", "34756fcf73988025a52dd41a7c3595bf", "34756fcf739880d09d2fe347989b2734",
    "34756fcf73988088992ce933c9b5eaf7", "34756fcf73988017af84f7c58095c9ea", "34756fcf739880dfb201ea1932e4b00a", "34756fcf73988030bfc7c1675a4578db",
    "34756fcf739880388212c16395864ac5", "34756fcf7398801396ced28f18a8cd3d", "34756fcf73988022af52f6c651b88934", "34756fcf739880b38edbd602a544275b",
    "34756fcf739880d1907ad35be72c5f60", "34756fcf739880dcaf71f9c812915e29", "34756fcf739880318a02dbcc10d8d0b1", "34756fcf7398809f80ddf4c88113014c"
  ],

  people: [
    {
      name: "Alexander Agung", checked: true, region: "eropa", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Alexander_the_Great"],
      context: "Lahir sebagai putra raja Makedonia di masa negara-kota Yunani saling bersaing. Penaklukannya menyebarkan budaya Yunani sampai India dan membuka jalur dagang Timur–Barat.",
      born: "-356-07-20", died: "-323-06-10",
      note: "Sumber kuno menyebut 20 atau 21 Juli.",
      facts: [
        "Sejak usia 13 tahun dididik langsung oleh filsuf Aristoteles.",
        "Dalam sekitar 11 tahun ia membangun salah satu kekaisaran terbesar dunia kuno, dari Yunani sampai barat laut India.",
        "Mendirikan lebih dari selusin kota bernama Alexandria; yang paling terkenal ada di Mesir."
      ],
      death: [
        "Wafat di Babilonia setelah demam beberapa hari; penyebab pastinya masih diperdebatkan.",
        "Tidak menunjuk pewaris yang jelas, sehingga kekaisarannya pecah di antara para jenderalnya."
      ]
    },
    {
      name: "Julius Caesar", checked: true, region: "eropa", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Julius_Caesar"],
      context: "Hidup di masa Republik Romawi dilanda perang saudara antara para jenderal dan politisi. Kekuasaannya mengakhiri republik dan membuka jalan bagi Kekaisaran Romawi.",
      born: "-100-07-12", died: "-44-03-15",
      note: "Sumber menyebut 12 atau 13 Juli.",
      facts: [
        "Bulan Juli dinamai dari namanya.",
        "Kalender Julian yang ia berlakukan tahun 46 SM menjadi dasar kalender Masehi yang kita pakai sekarang."
      ],
      death: [
        "Dibunuh pada Ides of March oleh sekelompok senator, termasuk Brutus, di Roma.",
        "Kematiannya memicu perang saudara yang berujung pada berdirinya Kekaisaran Romawi di bawah Augustus, anak angkatnya."
      ]
    },
    {
      name: "Genghis Khan", checked: true, region: "asia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Genghis_Khan"],
      context: "Lahir di tengah suku-suku Mongol yang saling berperang di stepa. Ia menyatukan mereka dan membangun kekaisaran darat terbesar sejarah, yang kelak membuat cucunya, Kubilai Khan, menyerang Jawa.",
      born: "1162", approx: true, died: "1227-08-18",
      note: "Tahun lahir perkiraan; sumber menyebut antara 1155 dan 1167.",
      facts: [
        "Nama aslinya Temüjin; gelar Genghis Khan ia terima tahun 1206 setelah menyatukan suku-suku Mongol.",
        "Kekaisaran Mongol kelak menjadi kekaisaran daratan bersambung terbesar dalam sejarah."
      ],
      death: [
        "Makamnya sampai sekarang belum pernah ditemukan.",
        "Cucunya, Kubilai Khan, kelak mengirim pasukan ke Jawa, yang berujung pada berdirinya Majapahit."
      ]
    },
    {
      name: "Napoleon Bonaparte", checked: true, region: "eropa", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Napoleon"],
      context: "Muncul dari kekacauan Revolusi Prancis sebagai jenderal muda yang cemerlang. Perangnya mengubah peta Eropa, termasuk membuat Belanda dikuasai Prancis dan Hindia Belanda diperintah Daendels.",
      born: "1769-08-15", died: "1821-05-05",
      facts: [
        "Lahir di Korsika, setahun setelah pulau itu diserahkan Genoa kepada Prancis.",
        "Code Napoléon (1804) menjadi dasar hukum perdata Belanda, dan lewat Belanda juga dasar KUH Perdata Indonesia.",
        "Daendels, pembangun Jalan Raya Pos Anyer–Panarukan, diangkat menjadi Gubernur Jenderal oleh adik Napoleon, Raja Louis dari Belanda, dan mulai bertugas di Jawa tahun 1808."
      ],
      death: [
        "Wafat dalam pengasingan di Pulau Saint Helena, Samudra Atlantik selatan."
      ]
    },
    {
      name: "John D. Rockefeller Sr.", checked: true, region: "amerika", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/John_D._Rockefeller"],
      context: "Tumbuh di Amerika abad ke-19 saat minyak bumi baru ditemukan dan industri bebas aturan. Standard Oil miliknya menjadi monopoli yang memicu lahirnya undang-undang antimonopoli.",
      born: "1839-07-08", died: "1937-05-23",
      facts: [
        "Mendirikan Standard Oil tahun 1870; pada puncaknya perusahaan ini menguasai sekitar 90% pengilangan minyak di AS.",
        "Sering disebut orang terkaya di zaman modern bila hartanya dibandingkan dengan ukuran ekonomi AS saat itu."
      ],
      death: [
        "Tahun 1911 Mahkamah Agung AS memecah Standard Oil menjadi 34 perusahaan; ExxonMobil dan Chevron adalah keturunannya."
      ]
    },
    {
      name: "John D. Rockefeller Jr.", checked: true, region: "amerika", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/John_D._Rockefeller_Jr."],
      context: "Mewarisi kekayaan terbesar Amerika di saat nama keluarganya dibenci karena praktik monopoli. Ia mengabdikan hidupnya untuk filantropi dan memulihkan citra keluarga.",
      born: "1874-01-29", died: "1960-05-11",
      facts: [
        "Anak laki-laki satu-satunya Rockefeller Sr.",
        "Membangun Rockefeller Center di New York pada masa Great Depression tahun 1930-an."
      ],
      death: [
        "Menyumbangkan tanah di Manhattan senilai US$8,5 juta yang kini menjadi markas besar PBB."
      ]
    },
    {
      name: "Adolf Hitler", checked: true, region: "eropa", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Adolf_Hitler"],
      context: "Naik ke kekuasaan di Jerman yang terpukul kekalahan perang, hiperinflasi 1923, dan Great Depression. Krisis ekonomi itu membuat janji-janji radikalnya didengar jutaan pemilih.",
      born: "1889-04-20", died: "1945-04-30",
      facts: [
        "Lahir di Braunau am Inn, Austria; baru menjadi warga negara Jerman tahun 1932.",
        "Dua kali ditolak masuk Akademi Seni Rupa Wina, tahun 1907 dan 1908."
      ],
      death: [
        "Bunuh diri di bunker Berlin, delapan hari sebelum Jerman menyerah tanpa syarat pada 8 Mei 1945."
      ]
    },
    {
      name: "Mao Zedong", checked: true, region: "asia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Mao_Zedong"],
      context: "Tumbuh saat Tiongkok dilemahkan kekuatan asing dan panglima perang. Ia memimpin revolusi komunis, tapi kebijakan ekonominya seperti Lompatan Jauh ke Depan berujung bencana kelaparan.",
      born: "1893-12-26", died: "1976-09-09",
      facts: [
        "Memimpin Long March (1934–1935) dan memproklamasikan Republik Rakyat Tiongkok pada 1 Oktober 1949.",
        "Program Lompatan Jauh ke Depan (1958–1962) memicu bencana kelaparan dengan korban puluhan juta jiwa."
      ],
      death: [
        "Jenazahnya diawetkan dan masih dipamerkan di mausoleum di Lapangan Tiananmen, Beijing."
      ]
    },
    {
      name: "Sudono Salim", checked: true, photo: "images/own/sudono-salim.jpg", aka: "Liem Sioe Liong", region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Sudono_Salim", "https://www.thejakartapost.com/news/2012/06/11/obituary-liem-sioe-liong-new-order-tycoon-soeharto-crony-dies.html"],
      context: "Merantau dari Fujian ke Jawa di masa kolonial, seperti banyak imigran Tionghoa lain. Kedekatannya dengan Soeharto sejak masa revolusi menjadikannya konglomerat terbesar era Orde Baru.",
      born: "1916-07-16", died: "2012-06-10",
      note: "Sumber berbeda-beda soal tanggal lahirnya.",
      facts: [
        "Lahir di Fuqing, Fujian, lalu merantau ke Kudus, Jawa Tengah, tahun 1936.",
        "Mendirikan Salim Group: Indofood, Bogasari, Indocement, dan dulu juga pemilik BCA.",
        "Dekat dengan Soeharto sejak masa revolusi, saat ia memasok kebutuhan Divisi Diponegoro."
      ],
      death: ["Wafat di Singapura."]
    },
    {
      name: "Eka Tjipta Widjaja", checked: true, photo: "images/own/eka-tjipta-widjaja.jpg", aka: "Oei Ek Tjhong", region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Eka_Tjipta_Widjaja", "https://id.wikipedia.org/wiki/Eka_Tjipta_Widjaja"],
      context: "Datang dari Tiongkok ke Makassar sebagai anak pedagang miskin. Ia membangun Sinar Mas dari dagang kopra dan minyak goreng sampai menjadi raksasa kertas, sawit, properti, dan keuangan.",
      born: "1921-02-27", died: "2019-01-26",
      note: "Sumber berbeda-beda soal tanggal lahirnya.",
      facts: [
        "Lahir di Quanzhou, Fujian, dan pindah ke Makassar saat masih kecil.",
        "Memulai usaha dengan berjualan biskuit keliling, lalu membangun Sinar Mas Group (kertas, sawit, keuangan, properti).",
        "Lahir di tahun yang sama dengan Soeharto."
      ],
      death: []
    },
    {
      name: "Soeharto", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Suharto"],
      context: "Anak petani dari Kemusuk, Yogyakarta, yang meniti karier militer sejak zaman Belanda dan Jepang. Selama 32 tahun berkuasa ia membawa pertumbuhan ekonomi tinggi, sekaligus korupsi dan konglomerasi yang dekat dengan keluarganya.",
      born: "1921-06-08", died: "2008-01-27",
      facts: [
        "Lahir di Kemusuk, Yogyakarta.",
        "Presiden Indonesia terlama, menjabat 1967–1998, dan dijuluki Bapak Pembangunan.",
        "Di masanya Indonesia swasembada beras (1984) dan mendapat penghargaan FAO tahun 1985."
      ],
      death: ["Wafat di Jakarta dan dimakamkan di Astana Giribangun, Karanganyar."]
    },
    {
      name: "Lee Kuan Yew", checked: true, region: "asia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Lee_Kuan_Yew"],
      context: "Pengacara lulusan Cambridge yang memimpin Singapura sejak masih koloni Inggris. Ia mengubah pulau tanpa sumber daya alam menjadi pusat keuangan Asia.",
      born: "1923-09-16", died: "2015-03-23",
      facts: [
        "Perdana Menteri pertama Singapura, menjabat 31 tahun (1959–1990).",
        "Lulusan hukum Universitas Cambridge dengan predikat double first."
      ],
      death: ["Wafat beberapa bulan sebelum Singapura merayakan 50 tahun kemerdekaan (SG50)."]
    },
    {
      name: "Michael Hartono", checked: true, photo: "images/own/michael-hartono.jpg", aka: "Oei Hwie Siang", region: "indonesia", field: "bisnis",
      context: "Bersama adiknya mewarisi pabrik kretek kecil di Kudus setelah kebakaran dan wafatnya sang ayah. Ia ikut membesarkan Djarum dan BCA hingga keluarganya menjadi yang terkaya di Indonesia.",
      born: "1939-10-02", died: "2026-03-19",
      facts: [
        "Bersama adiknya, Budi, memimpin Djarum dan menjadi pemegang saham pengendali BCA.",
        "Bersama Budi, bertahun-tahun tercatat sebagai orang terkaya di Indonesia versi Forbes.",
        "Meraih medali perunggu cabang bridge di Asian Games 2018 Jakarta, di usia 79 tahun.",
        "Lewat SENT Entertainment, Djarum ikut memiliki klub Italia Como 1907 sejak 2019."
      ],
      death: ["Wafat di Singapura pada usia 86 tahun; Bloomberg dan The Jakarta Post menyebutnya pemilik mayoritas bank terbesar Indonesia."],
      sources: ["https://www.thejakartapost.com/business/2026/03/19/djarum-owner-michael-hartono-dies-at-86", "https://www.bloomberg.com/news/articles/2026-03-19/michael-hartono-billionaire-indonesian-bank-owner-has-died", "https://en.wikipedia.org/wiki/Michael_Bambang_Hartono", "https://www.thejakartapost.com/news/2019/10/18/djarum-buys-italys-third-tier-soccer-club.html", "https://www.tatlerasia.com/people/michael-bambang-hartono"]
    },
    {
      name: "Budi Hartono", checked: true, aka: "Oei Hwie Tjhong", region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Robert_Budi_Hartono", "https://en.wikipedia.org/wiki/Polytron_(electronics_company)"],
      context: "Adik Michael Hartono yang menjadi motor bisnis keluarga, dari Djarum sampai pembelian BCA. Dikenal sangat tertutup dan jarang tampil di depan umum.",
      born: "1941-04-28",
      facts: [
        "Tahun 1951 ayahnya, Oei Wie Gwan, membeli pabrik kecil Djarum Gramophon di Kudus dan menamainya Djarum; setelah pabriknya terbakar dan sang ayah wafat (1963), Budi dan Michael membangunnya kembali.",
        "Grup Djarum juga memiliki Polytron dan klub bulu tangkis PB Djarum."
      ]
    },
    {
      name: "Prajogo Pangestu", checked: true, photo: "images/own/prajogo-pangestu.jpg", aka: "Phang Djoen Phen", region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Prajogo_Pangestu", "https://katadata.co.id/syahrizalsidik/finansial/6551a4f8a77be/profil-prajogo-pangestu-orang-terkaya-ri-pernah-jadi-sopir-angkot"],
      context: "Anak pedagang getah karet di Kalimantan Barat yang sempat menjadi sopir angkot. Ia belajar bisnis kayu sebagai karyawan Djajanti Group milik Burhan Uray, lalu membangun Barito dan Chandra Asri.",
      born: "1944-05-13",
      facts: [
        "Lahir di Kalimantan Barat dan pernah menjadi sopir angkot sebelum terjun ke bisnis kayu.",
        "Pendiri Barito Pacific, yang kini menaungi Chandra Asri (petrokimia) dan Barito Renewables."
      ]
    },
    {
      name: "Putera Sampoerna", checked: true, photo: "images/own/putera-sampoerna.jpg", region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Putera_Sampoerna", "https://en.wikipedia.org/wiki/Sampoerna"],
      context: "Generasi ketiga keluarga Sampoerna yang besar di luar negeri. Ia memodernisasi perusahaan kretek keluarganya, lalu menjual saham mayoritasnya ke Philip Morris tahun 2005.",
      born: "1947-10-13",
      facts: [
        "Generasi ketiga keluarga Sampoerna; HM Sampoerna didirikan kakeknya, Liem Seeng Tee, di Surabaya tahun 1913.",
        "Tahun 2005 menjual saham mayoritas Sampoerna ke Philip Morris International, salah satu akuisisi terbesar di Indonesia saat itu."
      ]
    },
    {
      name: "Low Tuck Kwong", checked: true, photo: "images/own/low-tuck-kwong.jpg", region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Low_Tuck_Kwong", "https://id.wikipedia.org/wiki/Low_Tuck_Kwong", "https://katadata.co.id/syahrizalsidik/ekonopedia/63a863dec5ae9/low-tuck-kwong-jadi-orang-terkaya-di-ri-kalahkan-pemilik-djarum", "https://investortrust.id/market/123486/haji-isam-overhauls-bayan-resources-board-as-low-tuck-kwong-steps-aside"],
      context: "Lahir di Singapura dan pindah ke Indonesia sebagai kontraktor pekerjaan tanah. Boom batu bara Asia menjadikan Bayan Resources miliknya salah satu tambang paling menguntungkan di dunia.",
      born: "1948-04-17",
      facts: [
        "Lahir di Singapura dan menjadi WNI tahun 1992.",
        "Pendiri Bayan Resources, perusahaan batu bara di Kalimantan Timur; sempat menjadi orang terkaya di Indonesia pada 2023.",
        "Tahun 2026 menjual 30,25% saham Bayan ke PT Jhonlin Baratama milik Haji Isam; RUPSLB 23 November 2026 lalu menunjuk Ary Bastari menggantikannya sebagai direktur utama."
      ]
    },
    {
      name: "Anthony Salim", checked: true, photo: "images/own/anthony-salim.jpg", region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Anthoni_Salim", "https://id.wikipedia.org/wiki/Anthoni_Salim"],
      context: "Putra bungsu Sudono Salim yang mengambil alih kemudi grup tepat sebelum krisis 1998. Ia harus menyerahkan BCA dan banyak aset ke negara, lalu membangun ulang grup lewat Indofood dan First Pacific.",
      born: "1949-10-25",
      facts: [
        "Putra Sudono Salim yang meneruskan kepemimpinan Salim Group.",
        "Setelah krisis 1998, keluarga Salim menyerahkan BCA dan banyak aset lain kepada negara untuk melunasi utang BLBI; Anthony lalu membangun ulang grupnya lewat Indofood dan First Pacific."
      ]
    },
    {
      name: "Aguan", checked: true, photo: "images/own/aguan.jpg", aka: "Sugianto Kusuma", region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Sugianto_Kusuma", "https://market.bisnis.com/read/20240326/192/1752766/pertalian-aguan-salim-di-psn-pik-2-seluas-1755-ha"],
      context: "Pengusaha properti yang besar bersama Grup Agung Sedayu di Jakarta. Namanya mencuat lewat proyek reklamasi dan Pantai Indah Kapuk 2.",
      born: "1951-01-10",
      note: "Tanggal lahir dari catatan Notion.",
      facts: [
        "Pendiri Agung Sedayu Group, pengembang properti besar di Jakarta.",
        "Bersama Salim Group mengembangkan kawasan Pantai Indah Kapuk 2 (PIK 2)."
      ]
    },
    {
      name: "Prabowo Subianto", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Prabowo_Subianto"],
      context: "Putra ekonom Sumitro Djojohadikusumo dan mantan menantu Soeharto. Setelah karier militer yang kontroversial dan beberapa kali kalah pemilu, ia terpilih menjadi presiden pada 2024.",
      born: "1951-10-17",
      facts: [
        "Putra ekonom Sumitro Djojohadikusumo dan kakak Hashim Djojohadikusumo.",
        "Pernah menjadi menantu Soeharto setelah menikah dengan Titiek Soeharto tahun 1983.",
        "Dilantik sebagai Presiden ke-8 Republik Indonesia pada 20 Oktober 2024."
      ]
    },
    {
      name: "Hashim Djojohadikusumo", checked: true, region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Hashim_Djojohadikusumo", "https://id.wikipedia.org/wiki/Hashim_Djojohadikusumo"],
      context: "Adik Prabowo yang membangun bisnis energi dan tambang, sebagian di luar negeri. Ia dikenal sebagai penyokong dana politik kakaknya sejak Gerindra berdiri, dan mengaku hartanya banyak terkuras untuk kampanye Prabowo.",
      born: "1954-06-05",
      facts: [
        "Adik Prabowo dan pemilik Arsari Group.",
        "Ikut mendirikan Partai Gerindra tahun 2008."
      ]
    },
    {
      name: "Tomy Winata", checked: true, aka: "Oe Suat Hong", region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Tomy_Winata", "https://www.viva.co.id/tokoh/776199-tomy-winata"],
      context: "Tumbuh dari keluarga sederhana di Pontianak dan memulai bisnis dari proyek-proyek untuk militer. Grup Artha Graha miliknya kemudian merambah bank, properti, dan hotel.",
      born: "1958-07-23",
      facts: [
        "Lahir di Pontianak, Kalimantan Barat.",
        "Pendiri Artha Graha Group, yang dikenal lewat Bank Artha Graha dan kawasan SCBD di Jakarta."
      ]
    },
    {
      name: "Oei Tiong Ham", checked: true, region: "indonesia", field: "bisnis",
      context: "Lahir di Semarang dari ayah pendiri Kian Gwan. Ia memegang monopoli candu dan membangun kerajaan gula, menjadi orang terkaya di Asia Tenggara pada awal abad ke-20.",
      born: "1866-11-19", died: "1924-06-06",
      sources: ["https://en.wikipedia.org/wiki/Oei_Tiong_Ham", "https://eresources.nlb.gov.sg/infopedia/articles/SIP_1410_2009-01-06.html", "https://www.cnbcindonesia.com/entrepreneur/20250803114016-25-654567/kisah-raja-gula-dunia-dari-ri-kejayaannya-runtuh-semalam"],
      facts: [
        "Lahir di Semarang; dijuluki raja gula dari Asia, dan sering disebut orang terkaya di Asia Tenggara pada masanya.",
        "Tahun 1893 mengambil alih Kian Gwan, usaha dagang ayahnya, lalu membesarkannya menjadi Oei Tiong Ham Concern (OTHC), yang disebut ekonom Yoshihara Kunio sebagai konglomerat modern pertama di Asia Tenggara.",
        "Menurut sejarawan Onghokham, pada 1911–1912 OTHC mengekspor sekitar 200 ribu ton gula, mengalahkan perusahaan-perusahaan Barat."
      ],
      death: ["Wafat mendadak di Singapura, tempat ia pindah untuk menghindari pajak warisan Hindia Belanda."]
    },
    {
      name: "Achmad Bakrie", checked: true, photo: "images/own/achmad-bakrie.jpg", region: "indonesia", field: "bisnis",
      context: "Pedagang dari Lampung yang memulai usaha di masa Jepang dan revolusi. Ia membangun Bakrie & Brothers, salah satu grup usaha pribumi tertua.",
      born: "1916", died: "1988",
      note: "Tanggal pasti lahir dan wafatnya belum dicek.",
      sources: ["https://bakrie-brothers.com/?p=3380", "https://en.wikipedia.org/wiki/Bakrie_Group"],
      facts: [
        "Mendirikan Bakrie & Brothers tahun 1942 di Telukbetung, Lampung, berawal dari dagang hasil bumi seperti kopi, lada, dan karet.",
        "Usaha keluarganya berkembang menjadi Grup Bakrie: tambang, energi, perkebunan, telekomunikasi, dan media."
      ],
      death: ["Grup Bakrie lalu diteruskan anak-anaknya: Aburizal, Nirwan, dan Indra Bakrie."]
    },
    {
      name: "William Soeryadjaya", checked: true, photo: "images/own/william-soeryadjaya.jpg", aka: "Tjia Kian Liong", region: "indonesia", field: "bisnis",
      context: "Anak Majalengka yang merintis usaha dagang setelah kemerdekaan. Ia membesarkan Astra lewat keagenan Toyota dan Honda, tapi kehilangan Astra karena krisis Bank Summa milik anaknya.",
      born: "1922-12-20", died: "2010-04-02",
      sources: ["https://en.wikipedia.org/wiki/William_Soeryadjaya", "https://www.thejakartapost.com/news/2010/04/04/william-soeryadjaya-a-modest-businessman-dies-87.html", "https://id.wikipedia.org/wiki/William_Soeryadjaya"],
      facts: [
        "Lahir di Majalengka, Jawa Barat; dikenal dengan panggilan Om William.",
        "Mendirikan Astra pada 1957 bersama adiknya, Tjia Kian Tie, berawal dari dagang hasil bumi di Jakarta.",
        "Kehilangan Astra tahun 1992 setelah melepas sahamnya untuk menutup utang Bank Summa milik putra sulungnya, Edward."
      ],
      death: ["Wafat di RS Medistra, Jakarta, di usia 87 tahun dan dimakamkan di San Diego Hills."]
    },
    {
      name: "Surya Wonowidjojo", checked: true, photo: "images/own/surya-wonowidjojo.jpg", aka: "Tjoa Ing Hwie", region: "indonesia", field: "bisnis",
      context: "Lahir di Fujian dan dibawa ke Madura sejak kecil. Ia belajar bisnis kretek di pabrik pamannya, lalu mendirikan Gudang Garam di Kediri.",
      born: "1923", died: "1985-08-28",
      sources: ["https://en.wikipedia.org/wiki/Surya_Wonowidjojo", "https://id.wikipedia.org/wiki/Surya_Wonowidjojo"],
      facts: [
        "Lahir di Fujian, Tiongkok, lalu merantau ke Jawa Timur saat masih kecil.",
        "Pernah bekerja di pabrik rokok milik pamannya sebelum mendirikan Gudang Garam di Kediri tahun 1958.",
        "Tahun 1984 menyerahkan kendali Gudang Garam kepada putranya, Rachman Halim."
      ],
      death: ["Wafat di Auckland, Selandia Baru."]
    },
    {
      name: "Mochtar Riady", checked: true, aka: "Lie Mo Tie", region: "indonesia", field: "bisnis",
      context: "Lahir di Malang dari orang tua imigran Fujian. Ia memulai dari toko kecil dan menjadi bankir legendaris lewat Panin, BCA, lalu Lippo.",
      born: "1929-05-12",
      note: "Ada sumber yang menyebut 9 Mei 1929.",
      sources: ["https://en.wikipedia.org/wiki/Mochtar_Riady", "https://id.wikipedia.org/wiki/Mochtar_Riady"],
      facts: [
        "Lahir di Malang, Jawa Timur; awalnya mengurus toko kecil milik mertuanya di Jember sebelum masuk dunia perbankan.",
        "Pernah menjadi bankir di BCA milik Salim, lalu membangun Lippo Group: bank, properti, rumah sakit Siloam, dan ritel.",
        "Ayah James Riady, dan mertua Dato Sri Tahir."
      ]
    },
    {
      name: "Bob Hasan", checked: true, aka: "The Kiang Seng", region: "indonesia", field: "bisnis",
      context: "Anak angkat Jenderal Gatot Subroto yang dekat dengan Soeharto sejak muda. Ia menguasai bisnis kayu, ketua PASI, dan sempat menjadi menteri sebelum dipenjara karena korupsi.",
      born: "1931-02-24", died: "2020-03-31",
      sources: ["https://en.wikipedia.org/wiki/Bob_Hasan", "https://tirto.id/bob-hasan-si-raja-hutan-kepercayaan-soeharto-sejak-dulu-kala-eJXk", "https://id.wikipedia.org/wiki/Bob_Hasan"],
      facts: [
        "Lahir di Semarang; dijuluki raja hutan karena menguasai hak pengusahaan hutan (HPH) yang sangat luas di era Soeharto.",
        "Sahabat dekat Soeharto sejak lama, dan sempat menjadi Menteri Perindustrian dan Perdagangan di kabinet terakhir Soeharto (1998).",
        "Tahun 2001 dipenjara karena korupsi dan sempat menjalani hukuman di Nusakambangan."
      ],
      death: ["Wafat karena kanker paru di RSPAD Gatot Soebroto, Jakarta, di usia 89 tahun."]
    },
    {
      name: "Ciputra", checked: true, aka: "Tjie Tjin Hoan", region: "indonesia", field: "bisnis",
      context: "Lahir di Parigi, Sulawesi Tengah, dan kehilangan ayahnya saat pendudukan Jepang. Lulusan arsitektur ITB ini membangun Ancol, Pondok Indah, lalu Ciputra Group.",
      born: "1931-08-24", died: "2019-11-27",
      sources: ["https://en.wikipedia.org/wiki/Ciputra", "https://www.thejakartapost.com/news/2019/11/27/property-maestro-ciputra-passes-away-at-88.html"],
      facts: [
        "Lahir di Parigi, Sulawesi Tengah; lulusan arsitektur ITB.",
        "Dijuluki begawan properti: ikut membangun Ancol dan Pondok Indah lewat Jaya dan Metropolitan, lalu mendirikan Ciputra Group.",
        "Gencar mengampanyekan pendidikan kewirausahaan, termasuk lewat Universitas Ciputra."
      ],
      death: ["Wafat di RS Gleneagles, Singapura, di usia 88 tahun; dimakamkan di Jonggol, Jawa Barat."]
    },
    {
      name: "Aburizal Bakrie", checked: true, aka: "Ical", region: "indonesia", field: "bisnis",
      context: "Putra sulung Achmad Bakrie yang membesarkan grup lewat batu bara dan telekomunikasi. Ia juga menteri dan ketua umum Golkar, dan namanya lekat dengan lumpur Lapindo.",
      born: "1946-11-15",
      sources: ["https://en.wikipedia.org/wiki/Aburizal_Bakrie", "https://id.wikipedia.org/wiki/Aburizal_Bakrie"],
      facts: [
        "Putra sulung Achmad Bakrie yang membesarkan Grup Bakrie.",
        "Pernah menjadi Menko Perekonomian, Menko Kesra, dan Ketua Umum Partai Golkar (2009–2014).",
        "Namanya lekat dengan semburan lumpur Lapindo di Sidoarjo tahun 2006."
      ]
    },
    {
      name: "Rachman Halim", checked: true, photo: "images/own/rachman-halim.jpg", aka: "Tjoa To Hing", region: "indonesia", field: "bisnis",
      context: "Putra sulung Surya Wonowidjojo yang memimpin Gudang Garam sejak 1984. Di tangannya Gudang Garam menjadi salah satu produsen kretek terbesar.",
      born: "1947-07-30", died: "2008-07-27",
      sources: ["https://en.wikipedia.org/wiki/Rachman_Halim", "https://id.wikipedia.org/wiki/Rachman_Halim"],
      facts: [
        "Putra Surya Wonowidjojo; memimpin Gudang Garam sejak 1984.",
        "Pernah tercatat sebagai orang terkaya di Indonesia."
      ],
      death: ["Wafat di Singapura karena penyakit jantung; kepemimpinan beralih ke adiknya, Susilo Wonowidjojo."]
    },
    {
      name: "Edwin Soeryadjaya", checked: true, region: "indonesia", field: "bisnis",
      context: "Putra William Soeryadjaya yang ikut kehilangan Astra pada 1992. Ia bangkit lewat Saratoga dan Adaro, menjadi salah satu orang terkaya Indonesia.",
      born: "1949-07-17",
      sources: ["https://en.wikipedia.org/wiki/Edwin_Soeryadjaya"],
      facts: [
        "Putra William Soeryadjaya, pendiri Astra.",
        "Mendirikan Saratoga Investama tahun 1998 bersama Sandiaga Uno, dan ikut membesarkan Adaro Energy."
      ]
    },
    {
      name: "Sukanto Tanoto", checked: true, photo: "images/own/sukanto-tanoto.jpg", region: "indonesia", field: "bisnis",
      context: "Anak imigran dari Fujian di Medan yang putus sekolah karena sekolah Tionghoa ditutup. Ia membangun Royal Golden Eagle dari kayu lapis menjadi raksasa pulp, sawit, dan energi.",
      born: "1949-12-25",
      sources: ["https://en.wikipedia.org/wiki/Sukanto_Tanoto", "https://id.wikipedia.org/wiki/Sukanto_Tanoto"],
      facts: [
        "Lahir di Belawan, Sumatera Utara.",
        "Mendirikan Raja Garuda Mas tahun 1973, yang kini menjadi Royal Golden Eagle (RGE): pulp dan kertas, sawit, serta energi."
      ]
    },
    {
      name: "Dato Sri Tahir", checked: true, aka: "Ang Tjoen Ming", region: "indonesia", field: "bisnis",
      context: "Anak keluarga pembuat becak di Surabaya yang menjadi menantu Mochtar Riady. Ia membangun Mayapada dan dikenal sebagai filantropis besar.",
      born: "1952-03-26",
      note: "Sumber beda soal tanggal lahir: 24 atau 26 Maret 1952.",
      sources: ["https://en.wikipedia.org/wiki/Mayapada", "https://id.wikipedia.org/wiki/Tahir"],
      facts: [
        "Lahir di Surabaya; orang tuanya menghidupi keluarga dengan membuat becak.",
        "Menikah dengan Rosy Riady, putri Mochtar Riady.",
        "Mendirikan Mayapada Group tahun 1986; Bank Mayapada didirikan 1989 dan mulai beroperasi 1990, lalu grup merambah rumah sakit, properti, dan media."
      ]
    },
    {
      name: "Susilo Wonowidjojo", checked: true, photo: "images/own/susilo-wonowidjojo.jpg", region: "indonesia", field: "bisnis",
      context: "Putra Surya Wonowidjojo yang memimpin Gudang Garam setelah kakaknya wafat. Di era rokok makin diatur, ia mendorong Gudang Garam ke bisnis lain seperti bandara di Kediri.",
      born: "1956",
      sources: ["https://en.wikipedia.org/wiki/Susilo_Wonowidjojo", "https://market.bisnis.com/read/20240219/192/1742058/bandara-dhoho-siap-beroperasi-gudang-garam-ggrm-geber-jalan-tol"],
      facts: [
        "Putra Surya Wonowidjojo yang memimpin Gudang Garam setelah kakaknya, Rachman Halim, wafat tahun 2008."
      ]
    },
    {
      name: "James Riady", checked: true, photo: "images/own/james-riady.jpg", region: "indonesia", field: "bisnis",
      context: "Putra Mochtar Riady yang memimpin Lippo generasi kedua. Ia membawa grup ke properti, rumah sakit, ritel, dan pendidikan, termasuk proyek Meikarta.",
      born: "1957-01-07",
      sources: ["https://en.wikipedia.org/wiki/James_Riady", "https://industri.kontan.co.id/news/meikarta-bukan-proyek-gagal-ceo-lippo-group-james-riady-beberkan-fakta-dan-data"],
      facts: [
        "Putra Mochtar Riady yang kini memimpin Lippo Group.",
        "Di Amerika Serikat sempat mendirikan Lippo Bank di Los Angeles."
      ]
    },
    {
      name: "Chairul Tanjung", checked: true, region: "indonesia", field: "bisnis",
      context: "Anak wartawan di Jakarta yang mulai berbisnis sejak kuliah kedokteran gigi. Ia membangun CT Corp dari nol menjadi grup media, bank, dan ritel.",
      born: "1962-06-16",
      sources: ["https://en.wikipedia.org/wiki/Chairul_Tanjung", "https://www.thejakartapost.com/news/2011/12/02/chairul-transforms-business-empire-eyes-expansion.html"],
      facts: [
        "Lahir di Jakarta; mulai berbisnis saat kuliah kedokteran gigi di Universitas Indonesia, dengan berjualan buku dan fotokopi.",
        "Mendirikan Para Group tahun 1987, yang berganti nama menjadi CT Corp tahun 2011: Bank Mega, Trans TV, Trans7, CNN Indonesia, dan Transmart.",
        "Pernah menjadi Menko Perekonomian tahun 2014."
      ]
    },
    {
      name: "Garibaldi Thohir", checked: true, photo: "images/own/garibaldi-thohir.jpg", aka: "Boy Thohir", region: "indonesia", field: "bisnis",
      context: "Putra Teddy Thohir, mitra lama Astra. Ia menjadi motor Adaro Energy dan salah satu orang terkaya Indonesia.",
      born: "1965-05-01",
      sources: ["https://en.wikipedia.org/wiki/Adaro_Energy", "https://www.fortuneidn.com/business/profil-boy-thohir-d7w02-00-fykp7-r08547", "https://finance.detik.com/bursa-dan-valas/d-952622/saham-adaro-dibandrol-rp-1-100"],
      facts: [
        "Lahir di Bandar Lampung; kakak Erick Thohir.",
        "Presiden Direktur Adaro Energy (sejak akhir 2024 bernama PT Alamtri Resources Indonesia), yang IPO-nya tahun 2008 disebut terbesar dalam sejarah pasar modal Indonesia saat itu."
      ]
    },
    {
      name: "Hary Tanoesoedibjo", checked: true, aka: "HT", region: "indonesia", field: "bisnis",
      context: "Anak pengusaha Surabaya yang belajar keuangan di Kanada. Ia membangun MNC Group di pasar modal dan media, lalu terjun ke politik lewat Perindo.",
      born: "1965-09-26",
      sources: ["https://en.wikipedia.org/wiki/Hary_Tanoesoedibjo"],
      facts: [
        "Lahir di Surabaya.",
        "Mendirikan Bhakti Investama tahun 1989, yang kini menjadi MNC Group: RCTI, MNCTV, GTV, dan iNews.",
        "Mendirikan Partai Perindo tahun 2015."
      ]
    },
    {
      name: "Djoko Susanto", checked: true, aka: "Kwok Kwie Fo", region: "indonesia", field: "bisnis",
      context: "Anak pedagang di Jakarta yang mulai dari kios kecil di Pasar Arjuna. Kemitraannya dengan Sampoerna melahirkan Alfamart.",
      born: "1950-02-09",
      sources: ["https://en.wikipedia.org/wiki/Djoko_Susanto", "https://www.fortuneidn.com/business/siapa-pemilik-alfamart-d7w02-00-fykp7-5x21rm"],
      facts: [
        "Lahir di Jakarta; cuma sekolah sampai kelas 1 SD, lalu menjaga kios keluarga di Pasar Arjuna.",
        "Tahun 1989 mendirikan Alfa Toko Gudang Rabat bersama Putera Sampoerna, cikal bakal Alfamart.",
        "Kemitraan dengan Sampoerna berakhir 2005, saat saham Sampoerna di Alfamart ikut dijual ke Philip Morris."
      ]
    },
    {
      name: "Arifin Panigoro", checked: true, region: "indonesia", field: "bisnis",
      context: "Lulusan ITB yang masuk bisnis minyak saat sektor itu masih dikuasai asing dan Pertamina. Medco menjadi perusahaan minyak dan gas swasta nasional terbesar.",
      born: "1945-03-14", died: "2022-02-27",
      note: "Wafat 27 Februari waktu AS (28 Februari dini hari WIB).",
      sources: ["https://market.bisnis.com/read/20220228/192/1505429/pendiri-grup-medco-arifin-panigoro-meninggal-dunia", "https://www.setneg.go.id/baca/index/anggota_wantimpres_arifin_panigoro_telah_berpulang", "https://www.liputan6.com/bisnis/read/4899002/profil-arifin-panigoro-pendiri-medco-energi-yang-wafat-di-as"],
      facts: [
        "Lahir di Bandung; dijuluki raja minyak Indonesia.",
        "Mendirikan Medco (Meta Epsi Drilling Company) sekitar 1980, kini PT Medco Energi Internasional Tbk.",
        "Pernah menjadi anggota Wantimpres; wafat di Mayo Clinic, Rochester, AS, pada usia 76 tahun."
      ]
    },
    {
      name: "Boenjamin Setiawan", checked: true, region: "indonesia", field: "bisnis",
      context: "Dokter dan farmakolog lulusan Universitas Indonesia. Bersama saudara-saudaranya ia mendirikan Kalbe saat obat-obatan langka di Indonesia.",
      born: "1933-09-23", died: "2023-04-04",
      sources: ["https://market.bisnis.com/read/20230404/192/1643726/pendiri-kalbe-farma-klbf-boenjamin-setiawan-meninggal-dunia", "https://tirto.id/profil-boenjamin-setiawan-8-orang-terkaya-versi-majalah-forbes-gEuy", "https://id.wikipedia.org/wiki/Boenjamin_Setiawan", "https://www.klikdokter.com/info-sehat/berita-kesehatan/dr-boenjamin-setiawan-phd"],
      facts: [
        "Lahir di Tegal; seorang dokter yang jadi salah satu orang terkaya Indonesia.",
        "Tahun 1966 mendirikan Kalbe Farma bersama saudara-saudaranya, mulai dari sebuah garasi."
      ]
    },
    {
      name: "Kartini Muljadi", checked: true, region: "indonesia", field: "bisnis",
      context: "Hakim yang kemudian menjadi notaris dan pengacara terkemuka di Indonesia. Ia mengambil alih dan membesarkan Tempo Scan (berdiri 1953), lalu menjadi salah satu perempuan terkaya Indonesia.",
      born: "1930-05-17", died: "2025-10-20",
      sources: ["https://www.thejakartapost.com/business/2025/10/21/tempo-scan-group-founder-kartini-muljadi-passes-away-at-95", "https://en.wikipedia.org/wiki/Kartini_Muljadi", "https://pintarsaham.id/profil-perusahaan-tempo-scan-pacific-tbk-tspc/"],
      facts: [
        "Awalnya hakim di Jakarta, lalu notaris dan pengacara; membuka firma Kartini Muljadi & Rekan tahun 1990.",
        "Pemilik Tempo Scan Group (Bodrex, Hemaviton, Marina); saham Tempo Scan Pacific tercatat di bursa 17 Juni 1994.",
        "Pada daftar Forbes 2019 ia perempuan dengan peringkat tertinggi di antara 50 orang terkaya Indonesia."
      ]
    },
    {
      name: "Eddy Kusnadi Sariaatmadja", checked: true, region: "indonesia", field: "bisnis",
      context: "Pengusaha yang memulai bisnisnya dari distribusi komputer. Emtek miliknya kini memegang SCTV, Indosiar, Vidio, dan saham besar di Bukalapak.",
      born: "1953-08-23",
      sources: ["https://en.wikipedia.org/wiki/Eddy_Kusnadi_Sariaatmadja", "https://finance.detik.com/sosok/d-6436198/kisah-eddy-sariaatmadja-konglomerat-stasiun-tv-yang-dulunya-jualan-komputer"],
      facts: [
        "Lahir di Jakarta; memulai Emtek tahun 1983 sebagai distributor komputer Compaq.",
        "Lewat Emtek mengambil alih SCTV (2005) dan Indosiar (2011), lalu Vidio, Bukalapak, dan dompet digital DANA."
      ]
    },
    {
      name: "Jogi Hendra Atmadja", checked: true, region: "indonesia", field: "bisnis",
      context: "Pengusaha yang memulai produksi biskuit rumahan bersama keluarganya. Mayora miliknya kini mengekspor Kopiko dan Roma ke banyak negara.",
      born: "1946", approx: true,
      sources: ["https://en.wikipedia.org/wiki/Jogi_Hendra_Atmadja", "https://www.cnnindonesia.com/ekonomi/20210723131118-92-671267/jogi-hendra-atmadja-kaya-raya-dari-camilan"],
      facts: [
        "Mulai dari biskuit rumahan, lalu mendirikan PT Mayora Indah 17 Februari 1977 bersama Raden Soedigdo dan Darmawan Kurnia.",
        "Merek Mayora antara lain: Roma, Kopiko, Danisa, Beng-Beng, Energen, Torabika, Le Minerale."
      ]
    },
    {
      name: "Harjo Sutanto", checked: true, aka: "Tan Siek Miauw", region: "indonesia", field: "bisnis",
      context: "Generasi pendiri Wings yang mulai dari berjualan sabun di Surabaya. Bersama keluarga Katuari ia membangun salah satu pesaing lokal terbesar Unilever.",
      born: "1923", approx: true, died: "2025-09-10",
      note: "Tahun lahir dihitung dari usia 102 saat wafat.",
      sources: ["https://market.bisnis.com/read/20250912/192/1910708/harjo-sutanto-tutup-usia-ini-rekam-jejak-sang-pendiri-wings-group", "https://finance.detik.com/berita-ekonomi-bisnis/d-8108590/kabar-duka-pendiri-wings-group-harjo-sutanto-meninggal-dunia"],
      facts: [
        "Tahun 1948 mendirikan Fa Wings di Surabaya bersama Johannes Ferdinand Katuari, berjualan sabun.",
        "Wings kemudian jadi raksasa sabun, deterjen, dan Mie Sedaap."
      ]
    },
    {
      name: "Sjamsul Nursalim", checked: true, region: "indonesia", field: "bisnis",
      context: "Pemilik Gajah Tunggal dan Bank Dagang Nasional Indonesia. Namanya identik dengan BLBI karena utang besar banknya setelah krisis 1998.",
      born: "1942-01-19",
      aka: "Liem Thoen Ho",
      sources: ["https://katadata.co.id/amp/berita/nasional/5e9a51884ab48/gurita-bisnis-sjamsul-nursalim-yang-jadi-tersangka-kpk", "https://kumparan.com/kumparannews/profil-sjamsul-nursalim-tersangka-blbi-yang-jadi-orang-pertama-dapat-sp3-kpk-1vTATRC1tu0", "https://www.hukumonline.com/berita/a/kpk-terbitkan-sp3-perkara-sjamsul-nursalim-dan-istri-lt6065ea3840f4e"],
      facts: [
        "Lahir di Lampung dengan nama Liem Thoen Ho.",
        "Pemilik Gajah Tunggal dan Bank Dagang Nasional Indonesia (BDNI), salah satu penerima BLBI terbesar saat krisis 1998.",
        "Bersama istrinya, Itjih, jadi tersangka KPK 2019; penyidikannya dihentikan (SP3) tahun 2021."
      ]
    },
    {
      name: "Theodore Rachmat", checked: true, region: "indonesia", field: "bisnis",
      context: "Keponakan William Soeryadjaya yang lama menjadi orang kepercayaan di Astra. Setelah pensiun ia membangun Triputra Group dan ikut mendirikan Adaro.",
      born: "1943-12-15",
      aka: "Theodore Permadi Rachmat",
      note: "Sumber beda soal tanggal lahir: 5 atau 15 Desember 1943.",
      sources: ["https://www.tatlerasia.com/people/theodore-permadi-rachmat", "https://investortrust.id/business/87776/laborare-ex-oratione-kerja-adalah-buah-dari-doa-catatan-ulang-tahun-ke-82-theodore-permadi-tp-rachmat", "https://www.thejakartapost.com/news/2013/04/22/teddy-rachmat-says-sky-s-limit.html"],
      facts: [
        "Dikenal sebagai TP Rachmat; lama jadi orang kepercayaan William Soeryadjaya dan pernah memimpin Astra.",
        "Mendirikan Triputra Group (sawit, karet, komponen otomotif) dan ikut memiliki Adaro."
      ]
    },
    {
      name: "Murdaya Poo", checked: true, region: "indonesia", field: "bisnis",
      context: "Pengusaha asal Blitar yang membangun Central Cipta Murdaya bersama istrinya, Siti Hartati. Bisnisnya meliputi elektronik, distribusi sepatu Nike, dan properti Jakarta International Expo.",
      born: "1941-01-12", died: "2025-04-07",
      note: "Sumber beda soal tahun lahir: 1941 atau 1946.",
      sources: ["https://en.wikipedia.org/wiki/Murdaya_Poo", "https://finance.detik.com/sosok/d-7858125/murdaya-poo-pemilik-jiexpo-meninggal-dunia"],
      facts: [
        "Lahir di Blitar; dari tukang koran jadi pendiri Central Cipta Murdaya.",
        "Pemilik JIExpo Kemayoran dan Pondok Indah Mall; menikah dengan Siti Hartati awal 1970-an."
      ]
    },
    {
      name: "Peter Sondakh", checked: true, region: "indonesia", field: "bisnis",
      context: "Pengusaha asal Manado yang membangun Rajawali Corpora. Ia dikenal sebagai investor yang membeli, membesarkan, lalu menjual perusahaan, dari Bentoel sampai hotel dan tambang.",
      born: "1953-07-23",
      note: "Sumber beda soal tempat lahir: Manado atau Surabaya.",
      sources: ["https://en.wikipedia.org/wiki/Rajawali_Corpora", "https://www.cermati.com/artikel/peter-sondakh", "https://en.tempo.co/amp/679878/peter-sondakh-theres-no-science-to-maneuvering"],
      facts: [
        "Mendirikan PT Rajawali Wira Bhakti Utama (kini Rajawali Corpora) tahun 1984.",
        "Ikut mendirikan RCTI; pernah memiliki rokok Bentoel, yang dijual ke British American Tobacco tahun 2009."
      ]
    },
    {
      name: "Sukarno", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Sukarno"],
      context: "Insinyur lulusan Technische Hoogeschool Bandung yang menjadi orator pergerakan dan dibuang Belanda ke Ende dan Bengkulu. Sebagai presiden pertama ia menyatukan bangsa, tapi di era Demokrasi Terpimpin ekonomi ambruk oleh inflasi dan proyek politik.",
      born: "1901-06-06", died: "1970-06-21",
      facts: [
        "Lahir di Surabaya; memproklamasikan kemerdekaan bersama Mohammad Hatta pada 17 Agustus 1945.",
        "Penggagas Pancasila (1 Juni 1945) dan tuan rumah Konferensi Asia-Afrika di Bandung (1955).",
        "Kekuasaannya beralih ke Soeharto setelah Supersemar (1966); dicopot MPRS tahun 1967."
      ],
      death: ["Wafat di Jakarta dalam status tahanan rumah dan dimakamkan di Blitar."]
    },
    {
      name: "Mohammad Hatta", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Mohammad_Hatta"],
      context: "Ekonom lulusan Rotterdam dari Bukittinggi yang memimpin Perhimpunan Indonesia di Belanda. Ia proklamator, wakil presiden pertama, dan bapak koperasi yang memimpin delegasi Indonesia di KMB.",
      born: "1902-08-12", died: "1980-03-14",
      facts: [
        "Lahir di Bukittinggi, Sumatra Barat.",
        "Sebagai perdana menteri, memimpin delegasi Indonesia di Konferensi Meja Bundar (1949).",
        "Mundur sebagai wakil presiden tahun 1956 karena berbeda jalan dengan Sukarno."
      ],
      death: ["Wafat di Jakarta dan dimakamkan di TPU Tanah Kusir."]
    },
    {
      name: "Sumitro Djojohadikusumo", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Sumitro_Djojohadikusumo"],
      context: "Ekonom lulusan Rotterdam yang menjadi menteri di era Sukarno, lalu bergabung dengan pemberontakan PRRI dan hidup di pengasingan. Soeharto memanggilnya pulang menjadi Menteri Perdagangan; anak-anaknya kelak adalah Prabowo dan Hashim.",
      born: "1917-05-29", died: "2001-03-09",
      facts: [
        "Lahir di Kebumen, Jawa Tengah.",
        "Menteri Perdagangan dan Perindustrian (1950–1951), salah satu arsitek Program Benteng, lalu Menteri Keuangan.",
        "Perintis Fakultas Ekonomi UI dan guru para ekonom Orde Baru seperti Widjojo Nitisastro."
      ],
      death: ["Wafat di Jakarta."]
    },
    {
      name: "Widjojo Nitisastro", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Widjojo_Nitisastro"],
      context: "Doktor ekonomi dari Berkeley yang memimpin tim ekonom 'Mafia Berkeley'. Ia merancang stabilisasi setelah hiperinflasi 1965, pembukaan modal asing, dan hubungan dengan para donor IGGI.",
      born: "1927-09-23", died: "2012-03-09",
      facts: [
        "Lahir di Malang, Jawa Timur.",
        "Ketua Bappenas (1967–1983) dan Menko Ekuin (1973–1983).",
        "Tetap menjadi penasihat ekonomi Soeharto sampai akhir Orde Baru, termasuk saat negosiasi dengan IMF 1998."
      ],
      death: ["Wafat di Jakarta."]
    },
    {
      name: "B. J. Habibie", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/B._J._Habibie"],
      context: "Insinyur pesawat lulusan Aachen yang lama bekerja di Jerman sebelum dipanggil Soeharto. Ia menjadi presiden di puncak krisis 1998 dan dalam 17 bulan membuka kebebasan pers, partai politik, dan referendum Timor Timur.",
      born: "1936-06-25", died: "2019-09-11",
      facts: [
        "Lahir di Parepare, Sulawesi Selatan.",
        "Menteri Riset dan Teknologi selama 20 tahun dan perintis industri pesawat IPTN di Bandung.",
        "Presiden ketiga (Mei 1998–Oktober 1999); di masanya rupiah pulih dari di atas Rp15.000 ke sekitar Rp7.000 per dolar."
      ],
      death: ["Wafat di Jakarta dan dimakamkan di TMP Kalibata, di samping istrinya, Ainun."]
    },
    {
      name: "Joko Widodo", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Joko_Widodo"],
      context: "Pengusaha mebel dari Solo yang naik dari wali kota ke gubernur Jakarta lalu presiden, tanpa latar elite politik maupun militer. Dua periodenya ditandai pembangunan infrastruktur, hilirisasi nikel, dan rencana pemindahan ibu kota.",
      born: "1961-06-21",
      facts: [
        "Lahir di Surakarta, Jawa Tengah.",
        "Wali Kota Solo (2005–2012), Gubernur DKI Jakarta (2012–2014), dan Presiden ketujuh (2014–2024).",
        "Putranya, Gibran Rakabuming Raka, menjadi wakil presiden mendampingi Prabowo pada 2024."
      ]
    },
    {
      name: "Kubilai Khan", checked: true, region: "asia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Kublai_Khan"],
      context: "Cucu Genghis Khan yang mendirikan Dinasti Yuan dan memerintah Tiongkok dari Khanbaliq (Beijing). Ia menjadikan uang kertas alat bayar utama kekaisarannya dan mengirim armada ke Jepang, Vietnam, dan Jawa.",
      born: "1215-09-23", died: "1294-02-18",
      facts: [
        "Putra Tolui, anak bungsu Genghis Khan.",
        "Menjadi khan agung tahun 1260 dan memproklamasikan Dinasti Yuan tahun 1271.",
        "Ekspedisinya ke Jawa (1293) malah dimanfaatkan Raden Wijaya untuk mendirikan Majapahit."
      ],
      death: ["Wafat di Khanbaliq dalam usia 78 tahun."]
    },
    {
      name: "Mayer Amschel Rothschild", checked: true, region: "eropa", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Mayer_Amschel_Rothschild"],
      context: "Pedagang koin dari ghetto Yahudi Frankfurt yang menjadi agen keuangan istana Hesse. Ia mengirim lima putranya ke lima kota Eropa dan membangun jaringan bank keluarga lintas negara pertama.",
      born: "1744-02-23", died: "1812-09-19",
      facts: [
        "Lahir di Judengasse, Frankfurt; awalnya disiapkan menjadi rabi sebelum magang di bank Oppenheim di Hannover.",
        "Lima putranya mendirikan cabang di Frankfurt, Wina, London, Napoli, dan Paris.",
        "Keluarganya memakai lambang lima anak panah, simbol lima bersaudara."
      ],
      death: ["Wafat di Frankfurt."]
    },
    {
      name: "Nathan Mayer Rothschild", checked: true, region: "eropa", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Nathan_Mayer_Rothschild"],
      context: "Putra ketiga Mayer Amschel yang pindah ke Inggris sebagai pedagang tekstil di Manchester, lalu menjadi bankir di London. Ia menyalurkan uang perang Inggris melawan Napoleon dan menjadikan N M Rothschild salah satu bank terbesar di masanya.",
      born: "1777-09-16", died: "1836-07-28",
      facts: [
        "Pindah ke Inggris tahun 1798 dan mendirikan N M Rothschild & Sons di London tahun 1809–1811.",
        "Menyalurkan emas untuk pasukan Wellington dan subsidi Inggris untuk sekutu-sekutunya (1814–1815).",
        "Kisah ia meraup untung besar dari kabar Waterloo adalah mitos yang dikarang tahun 1846."
      ],
      death: ["Wafat di Frankfurt saat menghadiri pernikahan putranya, Lionel."]
    },
    {
      name: "J. P. Morgan", checked: true, region: "amerika", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/J._P._Morgan"],
      context: "Bankir paling berkuasa di Amerika pada masanya. Ia mendanai dan menyatukan perusahaan rel kereta, listrik, dan baja, termasuk mendirikan US Steel, dan dua kali menyelamatkan sistem keuangan Amerika sebelum ada bank sentral.",
      born: "1837-04-17", died: "1913-03-31",
      facts: [
        "Lahir di Hartford, Connecticut, dari keluarga bankir.",
        "Mendirikan US Steel (1901), perusahaan pertama di dunia bernilai lebih dari satu miliar dolar.",
        "Menalangi pemerintah Amerika saat krisis emas 1895 dan menghentikan Panik 1907."
      ],
      death: ["Wafat di Roma beberapa bulan sebelum The Fed dibentuk."]
    },
    {
      name: "Nathaniel Rothschild", checked: true, region: "eropa", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Nat_Rothschild"],
      context: "Keturunan cabang London keluarga Rothschild yang menjadi investor dan fund manager. Kongsinya dengan keluarga Bakrie lewat Bumi plc berakhir dengan pertikaian terbuka dan rugi besar.",
      born: "1971-07-12",
      facts: [
        "Putra Jacob Rothschild; menjadi Baron Rothschild ke-5 setelah ayahnya wafat tahun 2024.",
        "Pernah menjadi salah satu pimpinan hedge fund Atticus Capital.",
        "Mendirikan Vallar plc (2010), perusahaan cangkang yang menjadi Bumi plc."
      ]
    },
    {
      name: "Sjafruddin Prawiranegara", checked: true, region: "indonesia", field: "politik",
      context: "Ekonom dan politikus Masyumi yang paling banyak mengurus uang Republik di masa awal: menteri keuangan, pencetus Gunting Sjafruddin, dan gubernur pertama Bank Indonesia. Ia juga memimpin pemerintahan darurat saat Yogyakarta diduduki Belanda.",
      born: "1911-02-28", died: "1989-02-15", sources: ["https://en.wikipedia.org/wiki/Sjafruddin_Prawiranegara"],
      facts: [
        "Memimpin Pemerintahan Darurat Republik Indonesia (PDRI) di Sumatra Barat setelah Sukarno dan Hatta ditawan Belanda pada Desember 1948.",
        "Sebagai menteri keuangan, ia memotong uang kertas menjadi dua pada Maret 1950 untuk mengurangi jumlah uang beredar.",
        "Menjadi Gubernur Bank Indonesia pertama (1953–1958), lalu bergabung dengan PRRI dan menjadi perdana menterinya.",
        "Ditetapkan sebagai Pahlawan Nasional pada 2011."
      ]
    },
    {
      name: "Isaac Newton", checked: true, region: "eropa", field: "ekonomi",
      context: "Ilmuwan yang merumuskan hukum gravitasi ini menghabiskan 30 tahun terakhir hidupnya mengurus uang Inggris di Royal Mint. Patokan harga emas yang ia tetapkan membawa Inggris ke standar emas.",
      born: "1643-01-04", died: "1727-03-31", sources: ["https://en.wikipedia.org/wiki/Isaac_Newton"],
      facts: [
        "Menjadi pengawas Royal Mint pada 1696 dan kepalanya sejak 1699 sampai wafat.",
        "Memimpin pencetakan ulang koin perak Inggris dan memburu pemalsu uang; pemalsu terkenal William Chaloner dihukum gantung pada 1699.",
        "Menetapkan koin emas guinea setara 21 shilling pada 1717.",
        "Konon ia rugi besar dalam South Sea Bubble tahun 1720."
      ]
    },
    {
      name: "John Law", checked: true, region: "eropa", field: "ekonomi",
      context: "Penjudi dan ahli keuangan Skotlandia yang meyakinkan Prancis memakai uang kertas dan menukar utang negara dengan saham Perusahaan Mississippi. Eksperimennya berakhir dengan bubble terbesar abad ke-18.",
      born: "1671-04-21", died: "1729-03-21", sources: ["https://en.wikipedia.org/wiki/John_Law_(economist)"],
      facts: [
        "Kabur dari penjara London setelah membunuh seorang pria dalam duel tahun 1694.",
        "Mendirikan Banque Générale di Paris (1716), yang kemudian menjadi bank kerajaan penerbit uang kertas.",
        "Sempat menjadi pengawas keuangan Prancis pada 1720 sebelum gelembungnya pecah.",
        "Meninggal dalam keadaan miskin di Venesia."
      ]
    },
    {
      name: "Benjamin Graham", checked: true, region: "amerika", field: "bisnis",
      context: "Lahir di London, besar di New York dalam keluarga yang jatuh miskin. Setelah nyaris bangkrut dalam Crash 1929, ia merumuskan cara berinvestasi yang hati-hati: hitung nilai sebenarnya sebuah perusahaan, lalu beli hanya jika harganya jauh di bawah itu.",
      born: "1894-05-09", died: "1976-09-21", sources: ["https://en.wikipedia.org/wiki/Benjamin_Graham"],
      facts: [
        "Disebut 'bapak investasi nilai'; menulis Security Analysis (1934) dan The Intelligent Investor (1949).",
        "Mengajar di Columbia Business School selama hampir 30 tahun; murid paling terkenalnya Warren Buffett.",
        "Memperkenalkan 'Mr. Market', perumpamaan pasar sebagai rekan bisnis yang suasana hatinya naik-turun setiap hari.",
        "Dana kelolaannya, Benjamin Graham Joint Account (cikal bakal Graham-Newman), rugi sekitar 70 persen pada 1929–1932 sebelum bangkit lagi."
      ],
      death: [
        "Wafat di Prancis pada usia 82 tahun; ia menghabiskan masa tua menerjemahkan sastra dan menulis memoar."
      ]
    },
    {
      name: "Warren Buffett", checked: true, region: "amerika", field: "bisnis",
      context: "Anak stockbroker dan anggota Kongres dari Omaha. Setelah membaca buku Benjamin Graham pada usia 19 tahun, ia mengejar Graham ke Columbia, lalu memakai ajarannya untuk mengubah pabrik tekstil Berkshire Hathaway menjadi salah satu perusahaan terbesar dunia.",
      born: "1930-08-30", sources: ["https://en.wikipedia.org/wiki/Warren_Buffett", "https://www.opb.org/article/2026/09/18/warren-buffett-berkshire-hathaway/"],
      facts: [
        "Membeli saham pertamanya pada usia 11 tahun.",
        "Berkshire Hathaway di bawahnya tumbuh rata-rata sekitar 20 persen per tahun selama hampir 60 tahun.",
        "Masih tinggal di rumah Omaha yang dibelinya pada 1958 seharga 31.500 dolar.",
        "Berjanji menyumbangkan lebih dari 99 persen kekayaannya; pensiun sebagai CEO akhir 2025 dan mundur dari kursi ketua pada September 2026."
      ]
    },
    {
      name: "Charlie Munger", checked: true, region: "amerika", field: "bisnis",
      context: "Pengacara asal Omaha yang menjadi tangan kanan Buffett selama 60 tahun. Dialah yang menggeser Buffett dari mencari saham 'murah' ke membeli bisnis hebat dengan harga wajar.",
      born: "1924-01-01", died: "2023-11-28", sources: ["https://en.wikipedia.org/wiki/Charlie_Munger"],
      facts: [
        "Pernah bekerja di toko kelontong kakek Buffett saat remaja, jauh sebelum keduanya bertemu.",
        "Wakil ketua Berkshire Hathaway sejak 1978.",
        "Terkenal dengan 'model mental': meminjam cara berpikir dari banyak ilmu untuk mengambil keputusan.",
        "Menjadi investor dan mentor Li Lu, yang lalu mengenalkannya pada BYD."
      ],
      death: [
        "Wafat sekitar sebulan sebelum ulang tahun ke-100."
      ]
    },
    {
      name: "Philip Fisher", checked: true, region: "amerika", field: "bisnis",
      context: "Fund manager dari San Francisco yang mencari perusahaan bertumbuh dengan manajemen hebat, lalu menyimpannya puluhan tahun. Ia melengkapi Graham: bukan hanya murah, tapi juga bagus.",
      born: "1907-09-08", died: "2004-03-11", sources: ["https://en.wikipedia.org/wiki/Philip_Arthur_Fisher"],
      facts: [
        "Menulis Common Stocks and Uncommon Profits (1958).",
        "Membeli saham Motorola pada 1955 dan menyimpannya sampai wafat.",
        "Buffett pernah menyebut dirinya '85 persen Graham, 15 persen Fisher'.",
        "Putranya, Ken Fisher, mendirikan Fisher Investments."
      ]
    },
    {
      name: "Walter Schloss", checked: true, region: "amerika", field: "bisnis",
      context: "Mulai bekerja di Wall Street pada usia 18 tahun sebagai pesuruh, lalu ikut kelas malam Benjamin Graham. Ia menjalankan dana kecilnya sendiri selama hampir 50 tahun dengan cara Graham yang paling murni.",
      born: "1916-08-28", died: "2012-02-19", sources: ["https://en.wikipedia.org/wiki/Walter_Schloss"],
      facts: [
        "Bekerja di Graham-Newman bersama Buffett pada 1950-an.",
        "Dananya tumbuh sekitar 15 persen setahun setelah biaya selama hampir 50 tahun, jauh di atas pasar.",
        "Buffett menulis tentangnya dalam esai terkenal 'The Superinvestors of Graham-and-Doddsville' (1984).",
        "Kantornya hanya satu ruangan kecil, tanpa analis dan tanpa komputer canggih."
      ]
    },
    {
      name: "John Templeton", checked: true, region: "amerika", field: "bisnis",
      context: "Anak kota kecil di Tennessee yang menjadi pelopor investasi global. Prinsipnya: beli saat orang lain paling pesimis.",
      born: "1912-11-29", died: "2008-07-08", sources: ["https://en.wikipedia.org/wiki/John_Templeton"],
      facts: [
        "Mendirikan Templeton Growth Fund pada 1954 dan menjadi salah satu orang Amerika pertama yang berinvestasi besar di Jepang.",
        "Melepas kewarganegaraan Amerika dan tinggal di Bahama.",
        "Diberi gelar bangsawan oleh Ratu Elizabeth II pada 1987 atas kegiatan filantropinya.",
        "Merekrut Mark Mobius untuk membuka dana emerging market."
      ]
    },
    {
      name: "Mark Mobius", checked: true, region: "asia", field: "bisnis",
      context: "Dijuluki 'bapak emerging market'. Ia keliling dunia, termasuk berkali-kali ke Indonesia, mencari perusahaan di negara yang dianggap terlalu berisiko oleh investor Barat.",
      born: "1936-08-17", died: "2026-04-15", sources: ["https://en.wikipedia.org/wiki/Mark_Mobius", "https://www.bloomberg.com/news/articles/2026-04-15/mark-mobius-tireless-explorer-of-emerging-markets-dies-at-89", "https://www.thinkadvisor.com/2026/04/15/mark-mobius-emerging-markets-investing-pioneer-dies-at-89/"],
      facts: [
        "Dipilih John Templeton pada 1987 untuk memimpin Templeton Emerging Markets Fund.",
        "Dana yang dikelola timnya sempat mencapai puluhan miliar dolar di puluhan negara.",
        "Mendirikan Mobius Capital Partners pada 2018 setelah keluar dari Franklin Templeton.",
        "Terkenal dengan kepala plontosnya dan kebiasaan tinggal di hotel di berbagai negara."
      ],
      death: [
        "Wafat di Singapura pada usia 89 tahun."
      ]
    },
    {
      name: "John Bogle", checked: true, region: "amerika", field: "bisnis",
      context: "Pendiri Vanguard yang menciptakan index fund untuk orang biasa. Gagasannya sederhana: kebanyakan fund manager kalah dari pasar setelah biaya, jadi beli saja seluruh pasar dengan biaya serendah mungkin.",
      born: "1929-05-08", died: "2019-01-16", sources: ["https://en.wikipedia.org/wiki/John_C._Bogle"],
      facts: [
        "Skripsinya di Princeton (1951) tentang reksa dana membuatnya direkrut Walter Morgan, pendiri Wellington Fund.",
        "Mendirikan Vanguard pada 1975 dengan bentuk unik: perusahaannya dimiliki para nasabah reksa dananya.",
        "Index fund pertamanya diejek sebagai 'kebodohan Bogle'.",
        "Buffett menyebutnya orang yang paling banyak berjasa bagi investor kecil Amerika."
      ]
    },
    {
      name: "Peter Lynch", checked: true, region: "amerika", field: "bisnis",
      context: "Kehilangan ayahnya pada usia 10 tahun, ia menjadi caddy golf di klub tempat para petinggi Fidelity bermain. Dari situ ia masuk Fidelity dan menjadi pengelola reksa dana paling sukses di masanya.",
      born: "1944-01-19", sources: ["https://en.wikipedia.org/wiki/Peter_Lynch"],
      facts: [
        "Mengelola Fidelity Magellan 1977–1990 dengan yield rata-rata sekitar 29 persen per tahun.",
        "Aset Magellan tumbuh dari sekitar 18 juta menjadi 14 miliar dolar.",
        "Prinsipnya 'beli yang kamu kenal': ide saham bisa datang dari pusat belanja atau dapur sendiri.",
        "Menulis One Up on Wall Street (1989)."
      ]
    },
    {
      name: "George Soros", checked: true, region: "amerika", field: "bisnis",
      context: "Anak keluarga Yahudi yang selamat dari pendudukan Nazi di Budapest dengan identitas palsu. Belajar filsafat di London di bawah Karl Popper, lalu menjadi spekulan mata uang paling terkenal di dunia.",
      born: "1930-08-12", sources: ["https://en.wikipedia.org/wiki/George_Soros"],
      facts: [
        "Mendirikan Quantum Fund bersama Jim Rogers.",
        "Dikenal sebagai 'orang yang mengalahkan Bank of England' pada Black Wednesday 1992.",
        "Teorinya, 'refleksivitas': harga pasar tidak hanya mencerminkan keadaan, tapi juga mengubah keadaan itu.",
        "Menyumbangkan lebih dari 30 miliar dolar ke Open Society Foundations."
      ]
    },
    {
      name: "Stanley Druckenmiller", checked: true, region: "amerika", field: "bisnis",
      context: "Putus sekolah doktoral ekonomi untuk bekerja di bank Pittsburgh. Ia mengelola Quantum Fund milik Soros dan dialah yang merancang taruhan melawan pound pada 1992.",
      born: "1953-06-14", sources: ["https://en.wikipedia.org/wiki/Stanley_Druckenmiller"],
      facts: [
        "Mendirikan Duquesne Capital pada 1981; tak pernah mencatat tahun rugi selama sekitar 30 tahun.",
        "Mengelola Quantum Fund 1988–2000.",
        "Scott Bessent, kelak Menteri Keuangan Amerika, adalah anak didiknya.",
        "Menutup dana untuk investor luar pada 2010 dan kini hanya mengelola uang keluarganya."
      ]
    },
    {
      name: "Jim Rogers", checked: true, region: "amerika", field: "bisnis",
      context: "Besar di Alabama, kuliah di Yale dan Oxford. Rekan Soros di awal Quantum Fund, lalu pensiun muda dan keliling dunia untuk mencari pasar baru, terutama komoditas.",
      born: "1942-10-19", sources: ["https://en.wikipedia.org/wiki/Jim_Rogers"],
      facts: [
        "Quantum Fund naik sekitar 4.200 persen selama 10 tahun pertama.",
        "Keliling dunia dengan sepeda motor (1990–1992) dan mobil (1999–2002), dua kali masuk Guinness World Records.",
        "Pindah ke Singapura pada 2007 karena yakin abad ke-21 milik Asia.",
        "Meluncurkan indeks komoditas Rogers International Commodity Index pada 1998."
      ]
    },
    {
      name: "Ray Dalio", checked: true, region: "amerika", field: "bisnis",
      context: "Anak pemain jazz dari Queens yang membeli saham pertamanya pada usia 12 tahun. Bridgewater, yang ia mulai dari apartemen dua kamar, menjadi hedge fund terbesar dunia.",
      born: "1949-08-08", sources: ["https://en.wikipedia.org/wiki/Ray_Dalio", "https://www.thejakartapost.com/business/2025/05/28/ray-dalio-says-no-to-danantara-advisory-role-bloomberg-reports.html", "https://www.bloomberg.com/news/articles/2025-06-04/indonesian-wealth-fund-says-ray-dalio-to-be-informal-adviser"],
      facts: [
        "Mendirikan Bridgewater Associates pada 1975.",
        "Menulis Principles (2017) tentang budaya 'transparansi radikal' di kantornya.",
        "Strategi 'All Weather' miliknya dirancang agar tahan di semua keadaan ekonomi.",
        "Diumumkan sebagai penasihat Danantara pada Maret 2025; ia batal duduk di dewan penasihat resmi, lalu disebut menjadi penasihat informal tanpa bayaran (Juni 2025)."
      ]
    },
    {
      name: "Jim Simons", checked: true, region: "amerika", field: "bisnis",
      context: "Ahli matematika dan mantan pemecah sandi untuk militer Amerika. Ia merekrut ilmuwan, bukan broker, untuk mencari pola harga dengan komputer, dan mencatat rekor yield yang belum tertandingi.",
      born: "1938-04-25", died: "2024-05-10", sources: ["https://en.wikipedia.org/wiki/Jim_Simons"],
      facts: [
        "Teori Chern–Simons yang ia kembangkan dipakai dalam fisika teoretis.",
        "Medallion Fund milik Renaissance Technologies menghasilkan rata-rata sekitar 66 persen per tahun sebelum biaya (1988–2018).",
        "Medallion ditutup untuk investor luar; hanya karyawan yang boleh menaruh uang.",
        "Yayasannya mendanai riset matematika dan autisme."
      ],
      death: [
        "Wafat di New York pada usia 86 tahun."
      ]
    },
    {
      name: "Julian Robertson", checked: true, region: "amerika", field: "bisnis",
      context: "Broker asal North Carolina yang mendirikan Tiger Management dan melahirkan generasi fund manager yang dijuluki 'Tiger cubs'.",
      born: "1932-06-25", died: "2022-08-23", sources: ["https://en.wikipedia.org/wiki/Julian_Robertson"],
      facts: [
        "Mendirikan Tiger pada 1980 dengan modal 8 juta dolar; puncaknya sekitar 22 miliar dolar.",
        "Menutup Tiger pada 2000 karena menolak membeli saham teknologi yang ia anggap menggelembung.",
        "Mendanai puluhan mantan anak buahnya; beberapa jadi fund manager terbesar dunia.",
        "Salah satu anak didiknya, Bill Hwang, kelak memicu runtuhnya Archegos."
      ],
      death: [
        "Wafat di New York pada usia 90 tahun."
      ]
    },
    {
      name: "Jesse Livermore", checked: true, region: "amerika", field: "bisnis",
      context: "Kabur dari pertanian ayahnya pada usia 14 tahun dan belajar membaca harga di papan kantor broker Boston. Spekulan legendaris yang kaya dan bangkrut berkali-kali.",
      born: "1877-07-26", died: "1940-11-28", sources: ["https://en.wikipedia.org/wiki/Jesse_Livermore"],
      facts: [
        "Dijuluki 'Boy Plunger' karena berani bertaruh besar sejak muda.",
        "Untung sekitar 3 juta dolar saat Panik 1907 dan sekitar 100 juta dolar saat Crash 1929.",
        "Bangkrut beberapa kali karena utang dan taruhan yang salah.",
        "Kisahnya dalam Reminiscences of a Stock Operator (1923) masih dibaca para trader."
      ],
      death: [
        "Bunuh diri di hotel Sherry-Netherland, New York, pada 1940."
      ]
    },
    {
      name: "John Maynard Keynes", checked: true, region: "eropa", field: "ekonomi",
      context: "Ekonom paling berpengaruh abad ke-20 dan juga investor yang mengelola dana King's College, Cambridge. Ia mengubah cara negara menghadapi resesi: saat swasta berhenti belanja, pemerintah harus turun tangan.",
      born: "1883-06-05", died: "1946-04-21", sources: ["https://en.wikipedia.org/wiki/John_Maynard_Keynes"],
      facts: [
        "Mundur dari delegasi Inggris di Versailles karena menganggap tuntutan ganti rugi kepada Jerman terlalu berat.",
        "Menulis The General Theory of Employment, Interest and Money (1936).",
        "Memimpin delegasi Inggris di Konferensi Bretton Woods (1944).",
        "Sebagai investor, ia beralih dari menebak arah pasar ke membeli sedikit perusahaan bagus dan menyimpannya lama, cara yang mirip Buffett."
      ],
      death: [
        "Wafat karena serangan jantung, dua tahun setelah Bretton Woods."
      ]
    },
    {
      name: "Howard Marks", checked: true, region: "amerika", field: "bisnis",
      context: "Pendiri Oaktree Capital yang terkenal lewat memo-memo panjang kepada nasabahnya tentang risiko dan siklus pasar.",
      born: "1946-04-23", sources: ["https://en.wikipedia.org/wiki/Howard_Marks_(investor)"],
      facts: [
        "Mendirikan Oaktree Capital Management pada 1995, spesialis utang perusahaan bermasalah.",
        "Buffett bilang memo Marks adalah surat pertama yang ia buka.",
        "Memo 'bubble.com' (Januari 2000) memperingatkan bubble saham internet.",
        "Menulis The Most Important Thing (2011)."
      ]
    },
    {
      name: "Michael Burry", checked: true, region: "amerika", field: "bisnis",
      context: "Dokter yang belajar investasi lewat blog dan buku Graham. Ia termasuk yang pertama melihat bubble kredit perumahan Amerika dan bertaruh melawannya.",
      born: "1971-06-19", sources: ["https://en.wikipedia.org/wiki/Michael_Burry"],
      facts: [
        "Kehilangan satu mata karena kanker saat balita.",
        "Mendirikan Scion Capital pada 2000 dengan dana awal sebagian dari Joel Greenblatt.",
        "Kisahnya diangkat dalam buku dan film The Big Short.",
        "Menutup dana untuk investor luar pada 2025."
      ]
    },
    {
      name: "Li Lu", checked: true, region: "asia", field: "bisnis",
      context: "Salah satu pemimpin mahasiswa Tiananmen 1989 yang lari ke Amerika. Setelah mendengar ceramah Buffett di Columbia, ia menjadi investor nilai dan anak didik Charlie Munger.",
      born: "1966-04-06", sources: ["https://en.wikipedia.org/wiki/Li_Lu"],
      facts: [
        "Selamat dari gempa Tangshan 1976 yang menewaskan ratusan ribu orang.",
        "Meraih tiga gelar sekaligus di Columbia: sarjana ekonomi, hukum, dan MBA.",
        "Mendirikan Himalaya Capital pada 1997; Munger menitipkan sebagian uang keluarganya di sana.",
        "Mengenalkan BYD kepada Munger dan Buffett."
      ]
    },
    {
      name: "Scott Bessent", checked: true, region: "amerika", field: "politik",
      context: "Fund manager didikan Soros dan Druckenmiller yang ikut dalam taruhan melawan pound 1992 dan yen 2013. Pada 2025 ia menjadi Menteri Keuangan Amerika di bawah Donald Trump.",
      born: "1962-08-21", sources: ["https://en.wikipedia.org/wiki/Scott_Bessent", "https://home.treasury.gov/about/general-information/officials/scott-bessent"],
      facts: [
        "Bekerja untuk Soros pada 1991–2000 dan kembali sebagai kepala investasi Soros Fund Management 2011–2015.",
        "Mendirikan Key Square Group pada 2015.",
        "Dilantik sebagai Menteri Keuangan ke-79 pada 28 Januari 2025.",
        "Menjadi juru runding utama Amerika dalam perang tarif 2025."
      ]
    },
    {
      name: "Lo Kheng Hong", checked: true, region: "indonesia", field: "bisnis",
      context: "Dijuluki 'Warren Buffett Indonesia'. Ia bekerja sebagai pegawai bank sambil berinvestasi saham, lalu menjadi investor penuh dengan cara yang ia pelajari dari Buffett: beli perusahaan bagus saat harganya sedang dibuang orang.",
      born: "1959-02-20", sources: ["https://www.cnnindonesia.com/ekonomi/20210503095355-92-637804/lo-kheng-hong-", "https://www.fortuneidn.com/market/profil-lo-kheng-hong-00-fykp7-sy26rg", "https://katadata.co.id/finansial/bursa/67e6671b17a8a/profil-lo-kheng-hong-mantan-bankir-dengan-julukan-warren-buffett-asal-indonesia", "https://market.bisnis.com/read/20220424/7/1526407/ihsg-all-time-high-lo-kheng-hong-masih-ada-saham-mercy-harga-bajaj"],
      facts: [
        "Sempat bekerja sebagai pegawai tata usaha di bank, lalu keluar pada 1996 untuk fokus berinvestasi.",
        "Membeli saham United Tractors di harga sekitar Rp250 saat krisis 1998, ketika perusahaannya rugi besar.",
        "Memegang saham dalam jumlah besar di beberapa emiten, sehingga namanya muncul di daftar pemegang saham publik.",
        "Sumber berbeda soal tempat lahirnya: Jakarta atau Pontianak."
      ]
    },
    {
      name: "H.O.S. Tjokroaminoto", checked: true, region: "indonesia", field: "politik",
      context: "Pemimpin Sarekat Islam, organisasi massa pertama yang besar di Hindia Belanda. Rumahnya di Surabaya menjadi 'sekolah' bagi pemuda yang kelak memimpin tiga aliran besar: nasionalis, komunis, dan Islam.",
      born: "1882-08-16", died: "1934-12-17", sources: ["https://en.wikipedia.org/wiki/Oemar_Said_Tjokroaminoto"],
      facts: [
        "Dijuluki 'raja Jawa tanpa mahkota' oleh orang Belanda.",
        "Rumah kosnya di Gang Peneleh, Surabaya, ditinggali Sukarno, Semaoen, Musso, dan Kartosoewirjo.",
        "Sukarno menikahi putrinya, Siti Oetari, pada 1921.",
        "Ditetapkan sebagai Pahlawan Nasional pada 1961."
      ]
    },
    {"name": "Adam Smith", "checked": true, "region": "eropa", "field": "ekonomi", "born": "1723-06-16", "died": "1790-07-17", "note": "Tanggal lahirnya tidak tercatat; ini tanggal pembaptisannya di Kirkcaldy, Skotlandia.", "context": "Profesor filsafat moral dari Skotlandia yang sering disebut bapak ilmu ekonomi. Ia hidup di masa merkantilisme, saat negara mengira kekayaan berarti menimbun emas, dan ia menjawab bahwa kekayaan bangsa berasal dari kerja dan perdagangan.", "sources": ["https://en.wikipedia.org/wiki/Adam_Smith"], "facts": ["Mengajar filsafat moral di Universitas Glasgow; buku pertamanya, The Theory of Moral Sentiments (1759), membahas simpati dan moral, bukan pasar.", "The Wealth of Nations (1776) membuka dengan contoh pabrik peniti: sepuluh pekerja yang membagi tugas bisa membuat puluhan ribu peniti sehari.", "Istilah 'invisible hand' yang terkenal itu hanya muncul sekali di The Wealth of Nations.", "Di akhir hidupnya ia justru bekerja sebagai komisaris bea cukai di Edinburgh."], "death": ["Wafat di Edinburgh tahun 1790. Sebelum meninggal ia meminta sebagian besar naskahnya yang belum terbit dibakar."]},
    {"name": "David Ricardo", "checked": true, "region": "eropa", "field": "ekonomi", "born": "1772-04-18", "died": "1823-09-11", "context": "Pialang saham London yang kaya raya lalu menjadi ekonom paling berpengaruh setelah Adam Smith. Ia menjelaskan kenapa negara tetap untung berdagang walaupun lebih jago dalam segala hal.", "sources": ["https://en.wikipedia.org/wiki/David_Ricardo"], "facts": ["Anak keluarga Yahudi Sefardim asal Belanda; mulai bekerja bersama ayahnya di bursa London umur 14.", "Tertarik ekonomi setelah membaca The Wealth of Nations tahun 1799.", "Principles of Political Economy and Taxation (1817) memakai contoh kain Inggris dan anggur Portugal untuk menjelaskan keunggulan komparatif.", "Menjadi anggota parlemen Inggris sejak 1819 sampai wafat."], "death": ["Wafat tahun 1823 karena infeksi telinga, di usia 51 tahun."]},
    {"name": "Karl Marx", "checked": true, "region": "eropa", "field": "ekonomi", "born": "1818-05-05", "died": "1883-03-14", "context": "Filsuf dan ekonom Jerman yang menyaksikan buruh pabrik bekerja 14 jam sehari di awal Revolusi Industri. Ia meramalkan kapitalisme akan runtuh oleh perjuangan kelas, dan gagasannya kelak dipakai negara-negara komunis.", "sources": ["https://en.wikipedia.org/wiki/Karl_Marx"], "facts": ["Belajar hukum dan filsafat di Bonn dan Berlin, lalu bekerja sebagai jurnalis.", "Diusir dari Prusia, Prancis, dan Belgia, lalu menetap di London sejak 1849.", "Bertahun-tahun meneliti di ruang baca British Museum untuk menulis Das Kapital; jilid pertamanya terbit 1867.", "Hidup sering miskin dan bergantung pada bantuan sahabatnya, Friedrich Engels."], "death": ["Wafat di London tahun 1883 dan dimakamkan di pemakaman Highgate. Jilid kedua dan ketiga Das Kapital disunting Engels setelah ia wafat."]},
    {"name": "Friedrich Engels", "checked": true, "region": "eropa", "field": "ekonomi", "born": "1820-11-28", "died": "1895-08-05", "context": "Anak pemilik pabrik tekstil yang justru menjadi pengkritik kapitalisme paling tajam. Ia sahabat, rekan menulis, dan penyokong dana Karl Marx.", "sources": ["https://en.wikipedia.org/wiki/Friedrich_Engels"], "facts": ["Bekerja di pabrik kapas milik keluarganya di Manchester, kota industri terbesar di dunia saat itu.", "Menulis The Condition of the Working Class in England (1845) dari pengamatan langsung di permukiman buruh.", "Menulis Manifesto Komunis bersama Marx tahun 1848.", "Menyunting dan menerbitkan jilid kedua dan ketiga Das Kapital."], "death": ["Wafat di London tahun 1895 karena kanker. Abunya ditebar di laut dekat Eastbourne."]},
    {"name": "Vladimir Lenin", "checked": true, "region": "eropa", "field": "politik", "born": "1870-04-22", "died": "1924-01-21", "context": "Revolusioner Rusia yang memimpin kaum Bolshevik merebut kekuasaan tahun 1917 dan mendirikan negara komunis pertama di dunia.", "sources": ["https://en.wikipedia.org/wiki/Vladimir_Lenin"], "facts": ["Nama aslinya Vladimir Ilyich Ulyanov; kakaknya, Alexander, dihukum gantung tahun 1887 karena terlibat rencana membunuh Tsar.", "Pernah diasingkan ke Siberia dan bertahun-tahun hidup di pengasingan di Eropa.", "Setelah perang saudara membuat ekonomi ambruk, ia memperkenalkan NEP tahun 1921 yang kembali mengizinkan pasar dan usaha kecil."], "death": ["Wafat tahun 1924 setelah beberapa kali terkena stroke. Jasadnya diawetkan dan dipajang di mausoleum di Lapangan Merah, Moskwa."]},
    {"name": "Friedrich Hayek", "checked": true, "region": "eropa", "field": "ekonomi", "born": "1899-05-08", "died": "1992-03-23", "context": "Ekonom Austria yang memperingatkan bahwa perencanaan ekonomi oleh negara akan menggerus kebebasan. Lawan debat terbesar Keynes dan inspirasi kebijakan pasar bebas tahun 1980-an.", "sources": ["https://en.wikipedia.org/wiki/Friedrich_Hayek"], "facts": ["Bertempur di Perang Dunia I, lalu belajar di Wina dan ikut seminar Ludwig von Mises.", "Pindah ke London School of Economics tahun 1931 dan berdebat sengit dengan Keynes soal penyebab depresi.", "The Road to Serfdom (1944) menjadi buku laris; versi ringkasnya dimuat majalah Reader's Digest.", "Mendirikan Mont Pelerin Society tahun 1947 dan menerima Nobel Ekonomi tahun 1974."], "death": ["Wafat di Freiburg, Jerman, tahun 1992, beberapa bulan setelah Uni Soviet bubar."]},
    {"name": "Milton Friedman", "checked": true, "region": "amerika", "field": "ekonomi", "born": "1912-07-31", "died": "2006-11-16", "context": "Ekonom Universitas Chicago yang menghidupkan kembali kepercayaan pada pasar bebas dan menegaskan bahwa inflasi adalah soal jumlah uang beredar.", "sources": ["https://en.wikipedia.org/wiki/Milton_Friedman"], "facts": ["Anak imigran Yahudi dari Eropa Timur yang lahir di Brooklyn, New York.", "Bersama Anna Schwartz menulis A Monetary History of the United States (1963), yang menyimpulkan The Fed memperparah Great Depression.", "Menerima Nobel Ekonomi tahun 1976.", "Menjelaskan gagasannya ke publik lewat buku dan acara televisi Free to Choose (1980)."], "death": ["Wafat di San Francisco tahun 2006 di usia 94 tahun."]},
    {"name": "Paul Volcker", "checked": true, "region": "amerika", "field": "ekonomi", "born": "1927-09-05", "died": "2019-12-08", "context": "Ketua The Fed yang menjinakkan inflasi dua digit Amerika dengan suku bunga sangat tinggi, walaupun harus menanggung resesi dan amarah publik.", "sources": ["https://en.wikipedia.org/wiki/Paul_Volcker"], "facts": ["Tingginya sekitar dua meter, sehingga dijuluki 'Tall Paul'.", "Ditunjuk Presiden Carter menjadi Ketua The Fed tahun 1979 dan menjabat sampai 1987.", "Menaikkan suku bunga sampai sekitar 20 persen; inflasi Amerika turun dari dua digit menjadi sekitar 3 persen pada 1983.", "Aturan yang melarang bank berspekulasi dengan uangnya sendiri setelah krisis 2008 dinamai Volcker Rule."], "death": ["Wafat di New York tahun 2019 di usia 92 tahun."]},
    {"name": "Margaret Thatcher", "checked": true, "region": "eropa", "field": "politik", "born": "1925-10-13", "died": "2013-04-08", "context": "Perdana menteri perempuan pertama Inggris (1979–1990). Ia menjual banyak perusahaan negara, melawan serikat buruh, dan bersama Reagan memimpin gelombang pasar bebas yang kelak disebut neoliberalisme.", "sources": ["https://en.wikipedia.org/wiki/Margaret_Thatcher"], "facts": ["Anak pemilik toko kelontong di Grantham; belajar kimia di Universitas Oxford.", "Pemerintahannya memprivatisasi British Telecom, British Gas, dan British Airways.", "Bertahan menghadapi mogok besar penambang batu bara tahun 1984–1985.", "Julukan 'Iron Lady' awalnya diberikan media Uni Soviet."], "death": ["Wafat di London tahun 2013 setelah terkena stroke."]},
    {"name": "Deng Xiaoping", "checked": true, "region": "asia", "field": "politik", "born": "1904-08-22", "died": "1997-02-19", "context": "Pemimpin Tiongkok yang membuka ekonomi negaranya setelah kematian Mao. Pembaruannya mengangkat ratusan juta orang dari kemiskinan, sambil mempertahankan kekuasaan partai komunis.", "sources": ["https://en.wikipedia.org/wiki/Deng_Xiaoping"], "facts": ["Tahun 1920-an belajar sambil bekerja di Prancis, tempat ia bergabung dengan gerakan komunis.", "Beberapa kali disingkirkan dari kekuasaan, termasuk saat Revolusi Kebudayaan.", "Mulai 1978 mengizinkan petani menjual sisa panen dan membuka zona ekonomi khusus seperti Shenzhen.", "Dikenal dengan ungkapan: tidak penting kucing hitam atau kucing putih, asalkan bisa menangkap tikus.", "Ia juga yang memerintahkan penumpasan protes Tiananmen tahun 1989."], "death": ["Wafat di Beijing tahun 1997, beberapa bulan sebelum Hong Kong dikembalikan ke Tiongkok."]},
    {"name": "Otto von Bismarck", "checked": true, "region": "eropa", "field": "politik", "born": "1815-04-01", "died": "1898-07-30", "context": "Kanselir Prusia yang menyatukan Jerman lewat tiga perang, lalu membangun jaminan sosial pertama di dunia supaya buruh tidak berpaling ke kaum sosialis.", "sources": ["https://en.wikipedia.org/wiki/Otto_von_Bismarck"], "facts": ["Menyatukan Jerman tahun 1871 setelah perang melawan Denmark, Austria, dan Prancis, lalu menjadi kanselir pertama Kekaisaran Jerman.", "Memperkenalkan asuransi kesehatan (1883), asuransi kecelakaan kerja (1884), dan pensiun hari tua (1889) bagi pekerja.", "Pada saat yang sama ia melarang organisasi dan surat kabar sosialis."], "death": ["Dipecat Kaisar Wilhelm II tahun 1890 dan wafat di Friedrichsruh tahun 1898."]},
    {"name": "Daniel Kahneman", "checked": true, "region": "dunia", "field": "ekonomi", "born": "1934-03-05", "died": "2024-03-27", "context": "Psikolog Israel-Amerika yang menunjukkan bahwa manusia tidak serasional yang diasumsikan buku ekonomi. Ia psikolog, tapi menerima Nobel Ekonomi.", "sources": ["https://en.wikipedia.org/wiki/Daniel_Kahneman"], "facts": ["Melewati masa kecil di Paris saat diduduki Nazi.", "Bertugas di unit psikologi militer Israel, lalu menjadi dosen di Universitas Ibrani Yerusalem.", "Bersama Amos Tversky menerbitkan teori prospek tahun 1979.", "Menerima Nobel Ekonomi tahun 2002 dan menulis buku laris Thinking, Fast and Slow (2011)."], "death": ["Wafat di Swiss tahun 2024 di usia 90 tahun."]},
    {"name": "Amos Tversky", "checked": true, "region": "dunia", "field": "ekonomi", "born": "1937-03-16", "died": "1996-06-02", "context": "Psikolog kognitif Israel, rekan kerja Daniel Kahneman. Bersama-sama mereka memetakan jalan pintas pikiran yang membuat orang salah menilai risiko.", "sources": ["https://en.wikipedia.org/wiki/Amos_Tversky"], "facts": ["Pernah menjadi tentara terjun payung Israel dan menerima penghargaan keberanian.", "Kerja samanya dengan Kahneman dimulai akhir 1960-an di Yerusalem.", "Kemudian mengajar di Universitas Stanford."], "death": ["Wafat tahun 1996 karena kanker kulit, sehingga tidak ikut menerima Nobel tahun 2002, karena hadiah itu tidak diberikan kepada orang yang sudah wafat."]},
    {"name": "Harry Markowitz", "checked": true, "region": "amerika", "field": "ekonomi", "born": "1927-08-24", "died": "2023-06-22", "context": "Ekonom Amerika yang membuktikan secara matematis kenapa diversifikasi bekerja, dan melahirkan teori portofolio modern.", "sources": ["https://en.wikipedia.org/wiki/Harry_Markowitz"], "facts": ["Lahir di Chicago dan belajar di Universitas Chicago.", "Menerbitkan Portfolio Selection di Journal of Finance tahun 1952, lalu bekerja di RAND Corporation.", "Menerima Nobel Ekonomi tahun 1990 bersama Merton Miller dan William Sharpe."], "death": ["Wafat di San Diego tahun 2023 di usia 95 tahun."]},
    {"name": "Simon Kuznets", "checked": true, "region": "amerika", "field": "ekonomi", "born": "1901-04-30", "died": "1985-07-08", "context": "Ekonom kelahiran Kekaisaran Rusia yang merancang cara menghitung pendapatan nasional, cikal bakal PDB yang kini dipakai semua negara.", "sources": ["https://en.wikipedia.org/wiki/Simon_Kuznets"], "facts": ["Lahir di Pinsk (kini Belarus) dan pindah ke Amerika tahun 1922.", "Bekerja di National Bureau of Economic Research dan tahun 1934 menyerahkan perhitungan pendapatan nasional Amerika kepada Kongres.", "Mengingatkan bahwa kesejahteraan bangsa sulit disimpulkan dari pendapatan nasional saja.", "Menerima Nobel Ekonomi tahun 1971."], "death": ["Wafat di Cambridge, Massachusetts, tahun 1985."]},
    {
      name: "Cosimo de' Medici", checked: true,
      region: "eropa",
      field: "bisnis",
      context: "Bankir Firenze yang mewarisi Bank Medici dari ayahnya, Giovanni di Bicci. Ia memakai uang bank untuk membeli pengaruh politik, lalu menjadi penguasa de facto Republik Firenze tanpa pernah bergelar raja.",
      born: "1389-09-27",
      died: "1464-08-01",
      facts: ["Lahir di Firenze, putra Giovanni di Bicci de' Medici, pendiri Bank Medici.", "Memperluas cabang bank ke London, Pisa, Avignon, Bruges, Milan, dan Lübeck. Keuntungan terbesar datang dari mengelola keuangan Paus di Roma.", "Menurut catatan cucunya, Lorenzo, keluarga Medici menghabiskan lebih dari 600.000 florin untuk bangunan, amal, dan pajak antara 1434 dan 1471; patung David karya Donatello diyakini dipesan untuk Cosimo."],
      death: ["Wafat di vila Medici di Careggi, dekat Firenze."],
      sources: ["https://en.wikipedia.org/wiki/Cosimo_de%27_Medici"]
    },
    {
      name: "Lorenzo de' Medici", checked: true,
      region: "eropa",
      field: "politik",
      context: "Cucu Cosimo yang dijuluki il Magnifico. Ia lebih piawai sebagai politikus dan pelindung seniman daripada bankir: di masanya Renaisans Firenze mencapai puncak, tapi cabang-cabang Bank Medici mulai rugi.",
      born: "1449-01-01",
      died: "1492-04-08",
      facts: ["Penguasa de facto Firenze dan pelindung Botticelli serta Michelangelo muda.", "Selamat dari Konspirasi Pazzi tahun 1478; adiknya, Giuliano, terbunuh.", "Putranya, Giovanni, kelak menjadi Paus Leo X."],
      death: ["Wafat di Careggi. Dua tahun kemudian keluarganya diusir dari Firenze dan Bank Medici tutup."],
      sources: ["https://en.wikipedia.org/wiki/Lorenzo_de%27_Medici"]
    },
    {
      name: "Jakob Fugger", checked: true,
      region: "eropa",
      field: "bisnis",
      context: "Pedagang dan bankir Augsburg yang dijuluki 'si Kaya'. Ia menguasai tambang perak dan tembaga Eropa Tengah dan meminjamkan uang kepada dinasti Habsburg, sehingga ikut menentukan siapa yang menjadi kaisar.",
      born: "1459-03-06",
      died: "1525-12-30",
      facts: ["Belajar dagang di Venesia sejak usia 14 tahun.", "Perusahaannya nyaris memonopoli pasar tembaga Eropa lewat tambang di Neusohl (kini Banská Bystrica, Slovakia) dan Tirol.", "Mengumpulkan lebih dari 500.000 gulden supaya para elektor memilih Karel V sebagai Kaisar Romawi Suci (1519).", "Diperkirakan kekayaannya setara sekitar 2 persen PDB Eropa saat itu."],
      death: ["Wafat di Augsburg dan mewariskan aset perusahaan 2.032.652 gulden kepada keponakannya, Anton Fugger."],
      sources: ["https://en.wikipedia.org/wiki/Jakob_Fugger", "https://en.wikipedia.org/wiki/Fugger_family"]
    },
    {
      name: "Cornelius Vanderbilt", checked: true,
      region: "amerika",
      field: "bisnis",
      context: "Dijuluki 'the Commodore'. Mulai dari perahu tambang di pelabuhan New York, ia membangun kerajaan kapal uap lalu rel kereta, dan menjadi orang terkaya Amerika sampai wafat tahun 1877.",
      born: "1794-05-27",
      died: "1877-01-04",
      facts: ["Lahir di Staten Island, New York, dan berhenti sekolah di usia 11 tahun untuk bekerja di perahu ayahnya.", "Menguasai New York Central Railroad dan membangun Grand Central Depot (1871).", "Memberi dana awal 1 juta dolar untuk Vanderbilt University di Nashville."],
      death: ["Wafat di New York. Hampir seluruh hartanya diwariskan kepada putranya, William Henry Vanderbilt."],
      sources: ["https://en.wikipedia.org/wiki/Cornelius_Vanderbilt", "https://en.wikipedia.org/wiki/Vanderbilt_family"]
    },
    {
      name: "Éleuthère Irénée du Pont", checked: true,
      region: "amerika",
      field: "bisnis",
      context: "Kimiawan Prancis yang belajar membuat mesiu dari Lavoisier, lalu pindah ke Amerika setelah Revolusi Prancis. Pabrik mesiunya di Sungai Brandywine menjadi cikal bakal DuPont.",
      born: "1771-06-24",
      died: "1834-10-31",
      facts: ["Lahir di Paris, putra Pierre Samuel du Pont de Nemours.", "Mendirikan pabrik mesiu Eleutherian Mills di Delaware tahun 1802 dengan modal dan mesin dari Prancis."],
      death: ["Wafat di Philadelphia. Keluarganya memimpin perusahaan selama lebih dari satu abad."],
      sources: ["https://en.wikipedia.org/wiki/%C3%89leuth%C3%A8re_Ir%C3%A9n%C3%A9e_du_Pont", "https://en.wikipedia.org/wiki/DuPont_(1802%E2%80%932017)"]
    },
    {
      name: "Alfred Krupp", checked: true,
      region: "eropa",
      field: "bisnis",
      context: "Pengusaha baja dari Essen yang dijuluki 'Raja Meriam'. Ia mengubah bengkel kecil warisan ayahnya menjadi pemasok senjata terbesar di zamannya untuk Prusia dan Kekaisaran Jerman.",
      born: "1812-04-26",
      died: "1887-07-14",
      facts: ["Lahir di Essen, putra Friedrich Krupp yang mendirikan pabrik baja tuang tahun 1811.", "Memamerkan balok baja tuang terbesar saat itu di Great Exhibition London 1851.", "Pendapatan utama awalnya justru dari roda kereta tanpa sambungan untuk rel Amerika, baru kemudian meriam."],
      death: ["Wafat tahun 1887; perusahaan diteruskan putranya, Friedrich Alfred 'Fritz' Krupp."],
      sources: ["https://en.wikipedia.org/wiki/Alfred_Krupp", "https://en.wikipedia.org/wiki/Krupp_family"]
    },
    {
      name: "André Oscar Wallenberg", checked: true,
      region: "eropa",
      field: "bisnis",
      context: "Perwira angkatan laut Swedia yang beralih menjadi bankir. Bank yang ia dirikan menjadi pusat jaringan perusahaan keluarga Wallenberg, yang selama lebih dari satu setengah abad memegang saham pengendali di industri terbesar Swedia.",
      born: "1816-11-19",
      died: "1886-01-12",
      facts: ["Lahir di Linköping, Swedia.", "Mendirikan Stockholms Enskilda Bank tahun 1856, cikal bakal bank SEB."],
      death: ["Wafat di Stockholm."],
      sources: ["https://en.wikipedia.org/wiki/Andr%C3%A9_Oscar_Wallenberg", "https://en.wikipedia.org/wiki/Wallenberg_family"]
    },
    {
      name: "Jamsetji Tata", checked: true,
      region: "asia",
      field: "bisnis",
      context: "Pengusaha Parsi dari India yang disebut salah satu bapak industri India. Ia memulai dari dagang dan pabrik tekstil, lalu merancang pabrik baja, pembangkit listrik, dan institut sains untuk India yang belum merdeka.",
      born: "1839-03-03",
      died: "1904-05-19",
      facts: ["Lahir di Navsari, Gujarat, dari keluarga pendeta Parsi; ayahnya orang pertama di keluarganya yang berdagang.", "Membangun Hotel Taj Mahal di Bombay (1903), hotel pertama di India yang memakai listrik.", "Merintis rencana Tata Steel, Tata Power, dan Indian Institute of Science; kota Jamshedpur dinamai menurut namanya."],
      death: ["Wafat di Bad Nauheim, Jerman, sebelum pabrik bajanya berdiri. Putranya, Dorabji, mewujudkannya tahun 1907."],
      sources: ["https://en.wikipedia.org/wiki/Jamsetji_Tata", "https://en.wikipedia.org/wiki/Tata_family"]
    },
    {
      name: "Henry Ford", checked: true,
      region: "amerika",
      field: "bisnis",
      context: "Pendiri Ford Motor Company. Dengan Model T, ban berjalan, dan upah lima dolar sehari, ia menjadikan mobil barang yang bisa dibeli buruhnya sendiri; cara produksinya kemudian disebut Fordisme.",
      born: "1863-07-30",
      died: "1947-04-07",
      facts: ["Lahir di Springwells Township, Michigan, dari keluarga petani.", "Mendirikan Ford Motor Company tahun 1903 setelah beberapa usaha sebelumnya gagal.", "Model T diluncurkan 1908 seharga 825 dolar dan terus turun harga; tahun 1918 separuh mobil di Amerika adalah Model T.", "Menerbitkan koran The Dearborn Independent yang memuat propaganda antisemit pada 1920-an."],
      death: ["Wafat di Dearborn, Michigan. Keluarganya masih memegang 40 persen hak suara Ford lewat saham kelas B."],
      sources: ["https://en.wikipedia.org/wiki/Henry_Ford", "https://en.wikipedia.org/wiki/Ford_Motor_Company"]
    },
    {
      name: "Andrew Mellon", checked: true,
      region: "amerika",
      field: "bisnis",
      context: "Bankir Pittsburgh yang mendanai Alcoa dan Gulf Oil, lalu menjadi Menteri Keuangan Amerika selama boom 1920-an sampai Crash 1929. Ia memangkas pajak dan utang negara, dan kemudian menyumbangkan koleksi seninya untuk National Gallery of Art.",
      born: "1855-03-24",
      died: "1937-08-26",
      facts: ["Lahir di Pittsburgh, putra Thomas Mellon, pendiri bank T. Mellon & Sons.", "Menteri Keuangan Amerika 9 Maret 1921 sampai 12 Februari 1932, di bawah tiga presiden.", "Keluarganya menjadi pemilik utama Gulf Oil dan Alcoa."],
      death: ["Wafat di Southampton, New York, empat tahun sebelum National Gallery of Art yang ia danai dibuka."],
      sources: ["https://en.wikipedia.org/wiki/Andrew_Mellon", "https://en.wikipedia.org/wiki/Mellon_family"]
    }
  ],

  events: [
    {
      title: "Sarinah, toserba pertama Indonesia, dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1966-08-15",
      note: "perusahaan didirikan 17 Agustus 1962",
      who: ["Sukarno"],
      sources: ["https://id.wikipedia.org/wiki/Sarinah"],
      context: "PT Departemen Store Indonesia \"Sarinah\" didirikan 17 Agustus 1962 atas gagasan Presiden Sukarno setelah melihat toko serba ada di luar negeri. Toserba pertamanya mulai beroperasi di Gedung Sarinah, Jakarta Pusat, yang dibangun Obayashi Corporation dan Adhi Karya dengan dana pampasan perang dari Jepang.",
      facts: ["Nama Sarinah diambil dari pengasuh Sukarno semasa kecil.", "Gedung Sarinah disebut gedung toserba pertama di Indonesia sekaligus pencakar langit pertama di Jakarta.", "Sukarno ingin Sarinah menjadi penstabil harga: \"jika Sarinah menjual blus 10 rupiah, peritel lain tidak akan berani menjual 20 rupiah\". Satu gerai ternyata tak cukup, dan awal 1970-an Sarinah beralih fokus ke kerajinan lokal seperti batik.", "Sejak 1979 namanya PT Sarinah (Persero); kini anak usaha Aviasi Pariwisata Indonesia."]
    },
    {
      title: "Ratu Plaza dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1980-12-12",
      sources: ["https://en.wikipedia.org/wiki/Ratu_Plaza"],
      context: "Ratu Plaza di Jalan Sudirman, Jakarta, dibuka 12 Desember 1980 oleh PT Ratu Sayang Internasional. Tahun 1980-an mal ini menjadi tempat showroom Nike pertama untuk pasar Indonesia, lalu belakangan dikenal sebagai pusat barang teknologi informasi.",
      facts: ["Department store mewah Prancis Printemps sempat berencana membuka toko pertamanya di Indonesia di sini; rencana itu batal karena krisis 1997.", "Mal lima lantai ini kini juga disebut e-Mall Ratu Plaza."]
    },
    {
      title: "Gajah Mada Plaza dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1982-08-15",
      sources: ["https://id.wikipedia.org/wiki/Lippo_Icon_Gajah_Mada"],
      context: "Gajah Mada Plaza di Jalan Gajah Mada, Jakarta Pusat, dikembangkan Grup Harapan lewat Arta Buana Sakti Real Estate. Pusat belanjanya selesai tahun 1982, kantornya menyusul 1984.",
      facts: ["Pada 8 Agustus 1982, sepekan sebelum mal dibuka, kebakaran menghanguskan lantai 6 dan 7 gedung.", "Ekonomi sedang tumbuh: tahun 1991 majalah SWA mencatat 98% ruangnya sudah tersewa.", "Sejak 2007 kawasan ini milik Lippo Group dan dikelola Lippo Malls; namanya kini Lippo Icon Gajah Mada."]
    },
    {
      title: "Pakuwon Jati didirikan", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1982-09-20",
      sources: ["https://id.wikipedia.org/wiki/Pakuwon_Jati", "https://id.wikipedia.org/wiki/Alexander_Tedja", "https://en.wikipedia.org/wiki/Pakuwon_Jati"],
      context: "Alexander Tedja, yang sejak 1972 berbisnis film dan bioskop, mendirikan PT Pakuwon Jati di Surabaya untuk membangun Tunjungan City, kawasan serbaguna pertama di kota itu. Pakuwon kemudian menjadi salah satu pengembang mal terbesar di Indonesia.",
      facts: ["Saham Pakuwon tercatat di Bursa Efek Jakarta dan Surabaya pada 9 Oktober 1989 (kode PWON).", "Pakuwon dikenal dengan konsep superblok: mal, kantor, apartemen, dan hotel dalam satu kawasan.", "Tahun 2020 Pakuwon membeli Hartono Mall Yogyakarta dan Hartono Mall Solo."]
    },
    {
      title: "Tunjungan Plaza dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1986-12-15",
      sources: ["https://en.wikipedia.org/wiki/Tunjungan_Plaza", "https://id.wikipedia.org/wiki/Alexander_Tedja"],
      context: "Mal pertama Pakuwon berdiri di Jalan Basuki Rahmat, Surabaya. Pembangunannya mulai 1985 dan Tunjungan Plaza 1 dibuka 15 Desember 1986. Mal ini terus ditambah sampai enam gedung.",
      facts: ["TP2 dibuka Desember 1991, TP3 tahun 1996, TP4 11 November 2001, TP5 September 2015, dan TP6 23 September 2017.", "Setelah TP6 dibuka, Tunjungan Plaza menjadi mal terbesar kedua di Indonesia.", "Bersama Hotel Sheraton dan kondominium di sekitarnya, kawasan ini menjadi superblok Tunjungan City."]
    },
    {
      title: "Plaza Indonesia dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1990-03-01",
      who: ["Soeharto"],
      sources: ["https://en.wikipedia.org/wiki/Plaza_Indonesia"],
      context: "Mal mewah pertama Jakarta berdiri di bekas Hotel Asoka, di pojok Bundaran HI, dekat Monumen Selamat Datang. Lahannya dibeli tahun 1984 seharga 1.000 dolar AS per meter persegi oleh PT Bimantara Eka Sentosa. Pembangunan mulai 4 Maret 1987.",
      facts: ["Diresmikan Ibu Tien Soeharto 24 November 1990; Grand Hyatt dan seluruh kompleks diresmikan Presiden Soeharto 23 Juli 1991.", "Hotel Asoka semula dibangun tahun 1962 sebagai Wisma Warta untuk wartawan Asian Games IV.", "Perluasan yang mulai dibangun 1997 terhenti sembilan tahun karena krisis, baru dilanjutkan 2006 dan selesai 2009.", "Pemiliknya kini PT Plaza Indonesia Realty Tbk (PLIN), dulu bernama Bimantara Eka Sentosa; konsorsiumnya antara lain Sinar Mas Land dan Hankyu Hanshin Holdings dari Jepang."]
    },
    {
      title: "Mal Kelapa Gading dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1990-03-24",
      sources: ["https://id.wikipedia.org/wiki/Summarecon_Mall_Kelapa_Gading", "https://id.wikipedia.org/wiki/Summarecon_Agung"],
      context: "Summarecon Agung membuka Plaza Kelapa Gading seluas 32.000 m² di kawasan bekas rawa yang dikembangkannya sejak 1976. Dua bulan kemudian, 7 Mei 1990, saham Summarecon tercatat di Bursa Efek Jakarta dan Surabaya.",
      facts: ["Mal Kelapa Gading III dibuka 10 April 2003 dan memperluas mal menjadi 130.000 m², yang menurut Wikipedia Indonesia melampaui Mal Taman Anggrek sebagai mal terbesar di Indonesia saat itu.", "Mal Kelapa Gading 5 diresmikan 12 Mei 2010; luas totalnya sekitar 150.000 m².", "Kini bernama Summarecon Mall Kelapa Gading."]
    },
    {
      title: "Blok M Plaza dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1990-12-12",
      sources: ["https://id.wikipedia.org/wiki/Blok_M_Plaza", "https://id.wikipedia.org/wiki/Pakuwon_Jati", "https://id.wikipedia.org/wiki/Alexander_Tedja"],
      context: "Blok M Plaza di Kebayoran Baru menjadi properti Pakuwon pertama di Jakarta. Proyek ini usaha patungan Pakuwon Jati dengan Sudwikatmono lewat Grup Subentra.",
      facts: ["Diresmikan Ibu Tien Soeharto pada 30 Mei 1991.", "Kini dikelola anak usaha Pakuwon, PT Pakuwon Permai."]
    },
    {
      title: "Pondok Indah Mall dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1991",
      who: ["Murdaya Poo"],
      sources: ["https://en.wikipedia.org/wiki/Pondok_Indah_Mall"],
      context: "Mal Pondok Indah (PIM 1) dibangun di kawasan Pondok Indah, Jakarta Selatan, dengan atap kaca dan rangka baja yang meniru gudang besar zaman Belanda. Pengembang dan pemiliknya PT Metropolitan Kentjana Tbk (MKPI), perusahaan keluarga Murdaya.",
      facts: ["Metro Department Store membuka toko pertamanya di PIM 1, bersama Hero Supermarket dan Cinema XXI.", "PIM 2 sempat tertunda karena krisis 1997 dan baru terwujud setelah pergantian kepemilikan.", "PIM 3 dibuka 8 April 2021; kawasan ini kini menjadi Pondok Indah City Center."]
    },
    {
      title: "Lippo Supermal diresmikan", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1995-11-29",
      sources: ["https://id.wikipedia.org/wiki/Supermal_Karawaci", "https://en.wikipedia.org/wiki/Lippo_Karawaci"],
      context: "Di kota mandiri Lippo Village, Tangerang, Lippo Group meresmikan Lippo Supermal seluas 210.000 m², mal terbesar di Indonesia saat itu. Belanda Rodamco dan GIC Singapura masing-masing memegang 25% saham.",
      facts: ["Penyewa jangkarnya Walmart, JC Penney, ACE Hardware, Galleria (Matahari), Mega-M, Toys \"R\" Us, dan Cinema 21. Hari peresmian dikunjungi sekitar 400.000 orang.", "Pada 17 Mei 1998 mal ini dijarah dan dibakar perusuh. Dibuka lagi 29 September 1999 dengan nama Supermal Karawaci.", "Sejak 1999 mal ini tidak lagi dimiliki Lippo Group."]
    },
    {
      title: "Galaxy Mall Surabaya dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1996-01",
      sources: ["https://en.wikipedia.org/wiki/Galaxy_Mall"],
      context: "Galaxy Mall di Surabaya timur dibuka Januari 1996 oleh PT Sinar Galaxy. Mal ini kemudian diperluas dua kali.",
      facts: ["Galaxy Mall 2 dibuka 2006 dan Galaxy Mall 3 pada 19 April 2019."]
    },
    {
      title: "Plaza Senayan dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1996-04-26",
      sources: ["https://en.wikipedia.org/wiki/Plaza_Senayan"],
      context: "Plaza Senayan di Jalan Asia Afrika, Jakarta, dikembangkan perusahaan konstruksi Jepang Kajima Corporation dan dimiliki PT Senayan Trikarya Sempana.",
      facts: ["Di sini ada Books Kinokuniya, toko buku asing terbesar kedua di Indonesia; tutup 2021 dan buka lagi 2024 dalam ukuran lebih kecil."]
    },
    {
      title: "Pluit Village dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1996-06-08",
      sources: ["https://en.wikipedia.org/wiki/Pluit_Village"],
      context: "Mal di Pluit, Jakarta Utara, ini dibuka dengan nama Megamall Pluit dan kemudian berganti nama menjadi Pluit Village. Pemiliknya Lippo Karawaci, bagian dari Lippo Group.",
      facts: ["Nama awalnya Megamall Pluit."]
    },
    {
      title: "Mal Taman Anggrek dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1996-08-28",
      sources: ["https://en.wikipedia.org/wiki/Mal_Taman_Anggrek", "https://id.wikipedia.org/wiki/Mal_Taman_Anggrek"],
      context: "Grup Mulia membuka Mal Taman Anggrek di Jalan S. Parman, Jakarta Barat, seluas 360.000 m², mal terbesar di Asia Tenggara saat dibuka. Proyeknya usaha patungan tahun 1994 antara Mulialand, PT Sinar Estetika milik Peter Gontha, dan PT Maharani Paramitra milik Siti Hediati (Titiek) Soeharto.",
      facts: ["Gelar terbesar di Asia Tenggara bertahan sampai Berjaya Times Square di Kuala Lumpur dibuka tahun 2003.", "Gelanggang es di dalamnya disebut arena es indoor tertua yang masih beroperasi di Asia Tenggara.", "IKEA membuka toko format kota di sini tahun 2022."]
    },
    {
      title: "Mangga Dua Square dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2005-06-18",
      sources: ["https://id.wikipedia.org/wiki/Mangga_Dua_Square"],
      context: "Agung Podomoro membuka Mangga Dua Square di Jalan Gunung Sahari, Jakarta Utara. Gubernur Sutiyoso meresmikannya bersamaan dengan pembukaan Jakarta Great Sale.",
      facts: ["Mal ini dikembangkan Trade Mall Agung Podomoro.", "Ruang serbaguna JITEC di dalamnya ditutup tahun 2013."]
    },
    {
      title: "Ambarrukmo Plaza dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2006-03-05",
      sources: ["https://en.wikipedia.org/wiki/Ambarrukmo_Plaza"],
      context: "Mal tujuh lantai ini berdiri di atas Sultan Ground, bagian dari Pesanggrahan Ambarrukmo, tempat peristirahatan Kesultanan Yogyakarta di Sleman. Keraton mengumumkan rencananya awal 2004; pengembangnya PT Putera Mataram Mitra Sejahtera, dan lahannya tetap milik keraton.",
      facts: ["Rencana ini ditentang guru dan murid SD Ambarrukmo yang berdiri di lokasi itu, WALHI, dan warga sekitar; pembangunan tetap jalan.", "Dua bangunan pesanggrahan abad ke-19, Bale Kambang dan Gandhok Tengen, masih berdiri di dalam kompleks mal."]
    },
    {
      title: "Margo City dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2006-03",
      who: ["Budi Hartono", "Michael Hartono"],
      sources: ["https://id.wikipedia.org/wiki/Margo_City"],
      context: "Margo City di Jalan Margonda Raya, Depok, diresmikan Maret 2006. Pemiliknya PT Djarum milik keluarga Hartono, lewat pengembang PT Puri Dibya Property.",
      facts: ["Perluasan mal mulai dibuka untuk umum tahun 2021."]
    },
    {
      title: "Senayan City dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2006-06-23",
      sources: ["https://en.wikipedia.org/wiki/Senayan_City"],
      context: "Agung Podomoro Land membangun Senayan City di lahan 48.000 m² milik Pusat Pengelolaan Kompleks Gelora Bung Karno (PPKGBK) lewat anak usahanya, PT Manggala Gelora Perkasa, dengan skema bangun-guna-serah (BOT) 50 tahun sejak 2005. Soft opening 23 Juni, grand opening 21 September 2006.",
      facts: ["Arsiteknya DP Architects dari Singapura. Salah satu menara kantornya menjadi kantor pusat SCTV.", "Dengan BOT, pengembang membangun dan mengelola gedung, lalu menyerahkannya kembali ke negara setelah masa kontrak habis."]
    },
    {
      title: "Grand Indonesia dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2006-09",
      note: "soft opening September 2006",
      who: ["Budi Hartono", "Michael Hartono"],
      sources: ["https://en.wikipedia.org/wiki/Grand_Indonesia", "https://id.wikipedia.org/wiki/Grand_Indonesia"],
      context: "Kompleks Grand Indonesia di Jalan Thamrin, dekat Bundaran HI, mulai soft opening September 2006. Pemiliknya PT Djarum milik keluarga Hartono, dikelola PT Grand Indonesia. Wikipedia Indonesia mencatat kawasan ini dibuka Presiden Susilo Bambang Yudhoyono tahun 2007.",
      facts: ["Sampai 2013 bernama Grand Indonesia Shopping Town; terdiri dari West Mall dan East Mall yang dihubungkan jembatan bertingkat.", "Menjadi mal terbesar keempat di Indonesia; di dalamnya ada Galeri Indonesia Kaya.", "Studio ScreenX di bioskop CGV-nya disebut terbesar kedua di dunia."]
    },
    {
      title: "Pacific Place Jakarta dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2007-11-26",
      sources: ["https://en.wikipedia.org/wiki/Pacific_Place_Jakarta", "https://id.wikipedia.org/wiki/Pacific_Place"],
      context: "Pacific Place di kawasan SCBD, Jakarta, dibangun mulai 2005 dalam proyek senilai 250 juta dolar AS. Pemiliknya PT Artharaya Bintang Semesta, PT Mutiara Mulia Permata, dan PT Panin Investment.",
      facts: ["Saat dibuka, kokpit pesawat Fokker F-28 dipasang di pintu masuk KidZania.", "Department store Prancis Galeries Lafayette membuka toko di sini tahun 2013."]
    },
    {
      title: "Mall of Indonesia dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2008-08-08",
      who: ["Aguan"],
      sources: ["https://en.wikipedia.org/wiki/Mall_of_Indonesia"],
      context: "Agung Sedayu Group membuka Mall of Indonesia di Kelapa Gading, Jakarta Utara.",
      facts: ["Agung Sedayu milik keluarga Sugianto Kusuma (Aguan), pengembang Pantai Indah Kapuk."]
    },
    {
      title: "Emporium Pluit Mall dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2009-01-10",
      sources: ["https://id.wikipedia.org/wiki/Emporium_Pluit_Mall"],
      context: "Agung Podomoro Land membuka Emporium Pluit Mall di Jalan Pluit Selatan Raya, Jakarta Utara.",
      facts: ["Pemiliknya Agung Podomoro Group."]
    },
    {
      title: "Central Park Jakarta dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2009-09-09",
      sources: ["https://id.wikipedia.org/wiki/Central_Park_Jakarta"],
      context: "Presiden Susilo Bambang Yudhoyono membuka Central Park di superblok Podomoro City, Jalan S. Parman, Jakarta Barat. Pengembangnya Agung Podomoro Land.",
      facts: ["H&M dibuka di sini 5 Juni 2016; perluasannya, Neo SOHO, dibuka 8 September 2016.", "September 2022 Agung Podomoro menjual 85% saham mal ini senilai Rp4,53 triliun. Pembelinya CPM Assets Indonesia, terkait Hankyu Hanshin Holdings dari Jepang.", "Menjual mal yang sudah jadi adalah cara pengembang mendapat uang tunai untuk membayar utang atau membangun proyek baru."]
    },
    {
      title: "Gandaria City dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2010-08-05",
      sources: ["https://en.wikipedia.org/wiki/Gandaria_City", "https://id.wikipedia.org/wiki/Gandaria_City", "https://id.wikipedia.org/wiki/Alexander_Tedja"],
      context: "Pakuwon masuk Jakarta Selatan: tahun 2007 Alexander Tedja mengakuisisi 83,3% saham PT Artisan Wahyu, pengembang superblok Gandaria City. Mal, kondominium, dan kantornya selesai 2010.",
      facts: ["Sheraton Grand Jakarta Gandaria City dibuka tahun 2015.", "Gandaria City dikelola PT Pakuwon Permai."]
    },
    {
      title: "Thamrin City dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2010",
      sources: ["https://id.wikipedia.org/wiki/Thamrin_City"],
      context: "Agung Podomoro Land membuka Thamrin City di Kebon Melati, Tanah Abang, Jakarta Pusat, dikembangkan Trade Mall Agung Podomoro.",
      facts: ["Pemiliknya Agung Podomoro Land."]
    },
    {
      title: "Living World Alam Sutera dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2011-02-18",
      sources: ["https://id.wikipedia.org/wiki/Living_World_Alam_Sutera"],
      context: "Kawan Lama Group membuka mal Living World di kawasan Alam Sutera, Serpong Utara, Tangerang Selatan.",
      facts: ["Pemilik mal ini Kawan Lama Group, bukan pengembang kawasan Alam Sutera."]
    },
    {
      title: "Trans Studio Bandung dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2011-06-18",
      who: ["Chairul Tanjung"],
      sources: ["https://id.wikipedia.org/wiki/Trans_Studio_Bandung"],
      context: "CT Corp milik Chairul Tanjung membuka Trans Studio, taman hiburan indoor, di sebelah mal yang dibuka 25 Oktober 2001 sebagai Bandung Supermall (BSM). Mal itu kemudian berganti nama menjadi Trans Studio Mall.",
      facts: ["Kawasannya juga berisi The Trans Luxury Hotel, Ibis, dan menara Bank Mega.", "Pengembangnya Trans Property; pengelolanya Trans Shopping Mall Group."]
    },
    {
      title: "Ciputra World Surabaya diresmikan", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2011-07-22",
      who: ["Ciputra"],
      sources: ["https://id.wikipedia.org/wiki/Ciputra_World_Surabaya"],
      context: "Ciputra Development meresmikan Ciputra World Surabaya, kawasan mal, apartemen, dan hotel di Surabaya.",
      facts: ["Perluasan mal dibuka 30 Maret 2021."]
    },
    {
      title: "Kota Kasablanka dibuka", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2012-07-28",
      sources: ["https://en.wikipedia.org/wiki/Kota_Kasablanka", "https://id.wikipedia.org/wiki/Kota_Kasablanka"],
      context: "Proyek ini dimulai tahun 1996 oleh Anggana Group, anak usaha Bank Danamon, dan direncanakan selesai akhir 1998. Krisis 1997 menghentikannya dan Anggana bangkrut. Setelah terbengkalai hampir sepuluh tahun, proyek diambil alih Pakuwon Group dan dilanjutkan dengan desain dan nama baru.",
      facts: ["Mal mulai beroperasi 28 Juli 2012 dan diresmikan 31 Agustus 2012.", "Dua menara kantor EightyEight@Kasablanka dan empat menara apartemen Casa Grande selesai 2013."]
    },
    {
      title: "Summarecon Agung didirikan", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "1975-11-26",
      sources: ["https://id.wikipedia.org/wiki/Summarecon_Agung", "https://id.wikipedia.org/wiki/Soetjipto_Nagaria"],
      context: "Soetjipto Nagaria, lulusan Teknik Kimia ITB, bersama dua keluarga lain mengembangkan rawa-rawa di Kelapa Gading, Jakarta Utara. Nama Summarecon berasal dari summa (puncak) dan recon (real estate corporation).",
      facts: ["September 1976 Summarecon mulai membangun perumahan di lahan 10 hektare di Kelapa Gading Permai.", "Maret 1991 Summarecon bersama Grup Batik Keris membentuk usaha patungan untuk mengembangkan Gading Serpong seluas 1.500 hektare.", "Pola bisnisnya: bangun kota mandiri dulu, lalu mal di tengahnya (Mal Kelapa Gading, Summarecon Mal Serpong, Summarecon Mal Bekasi)."]
    },
    {
      title: "Agung Podomoro Land didirikan", checked: true,
      region: "indonesia",
      field: "bisnis",
      date: "2004-07-30",
      sources: ["https://id.wikipedia.org/wiki/Agung_Podomoro_Land"],
      context: "Akarnya PT Indofica Housing, yang didirikan Anton Haliman dan memulai proyek perumahan pertama di Simprug tahun 1969, lalu kawasan Sunter seluas 500 hektare. Tahun 1986 kepemimpinan beralih ke Trihatma Kusuma Haliman. Pada 30 Juli 2004 Indofica mendirikan PT Tiara Metropolitan Jaya, yang tahun 2010 berganti nama menjadi Agung Podomoro Land.",
      facts: ["Saham Agung Podomoro Land tercatat di Bursa Efek Indonesia November 2010.", "Proyeknya antara lain Senayan City, Central Park, Thamrin City, Kalibata City, Mangga Dua Square, dan Emporium Pluit."]
    },
    {
      title: "Cosimo de' Medici kembali dari pengasingan", checked: true,
      region: "eropa",
      field: "politik",
      date: "1434",
      who: ["Cosimo de' Medici"],
      sources: ["https://en.wikipedia.org/wiki/Cosimo_de%27_Medici"],
      context: "Tahun 1433 lawan politiknya, keluarga Albizzi, memenjarakan Cosimo lalu mengasingkannya. Cosimo membawa banknya ke Padua dan Venesia dan tetap meminjamkan uang ke mana-mana. Setahun kemudian dewan kota berbalik, memanggilnya pulang, dan sejak itu Medici memimpin Firenze tanpa jabatan resmi.",
      facts: ["Cosimo memilih pengasingan daripada perang jalanan, sehingga pulang dengan reputasi sebagai pihak yang damai.", "Kekuasaannya bertumpu pada utang: banyak keluarga penting Firenze berutang ke Bank Medici."]
    },
    {
      title: "Konspirasi Pazzi", checked: true,
      region: "eropa",
      field: "politik",
      date: "1478-04-26",
      who: ["Lorenzo de' Medici"],
      sources: ["https://en.wikipedia.org/wiki/Pazzi_conspiracy"],
      context: "Keluarga Pazzi, bankir saingan Medici yang didukung Paus Sixtus IV, mencoba membunuh Lorenzo dan adiknya, Giuliano, saat misa di Katedral Firenze. Giuliano tewas, Lorenzo terluka tapi selamat.",
      facts: ["Lebih dari 80 orang yang terlibat dihukum mati, sebagian digantung dari jendela Palazzo della Signoria.", "Paus lalu mengucilkan Lorenzo dan berperang dengan Firenze; persaingan bank sudah berubah menjadi perang politik."]
    },
    {
      title: "Medici diusir, Bank Medici runtuh", checked: true,
      region: "eropa",
      field: "ekonomi",
      date: "1494",
      note: "November 1494",
      who: ["Lorenzo de' Medici"],
      sources: ["https://en.wikipedia.org/wiki/Medici_Bank", "https://en.wikipedia.org/wiki/House_of_Medici"],
      context: "Cabang-cabang Bank Medici sudah lama rugi karena meminjamkan terlalu banyak kepada raja dan bangsawan, misalnya Edward IV dari Inggris saat Perang Mawar. Ketika Raja Prancis Charles VIII menyerbu Italia, Piero de' Medici menuruti semua tuntutannya, rakyat Firenze marah, dan keluarga Medici diusir. Bank yang berdiri sejak 1397 itu ikut tamat.",
      facts: ["Cabang London ditutup tahun 1478 dengan kerugian 51.533 florin emas.", "Pelajaran klasik perbankan: pinjaman besar kepada penguasa yang tak bisa digugat di pengadilan adalah risiko yang sulit ditagih.", "Medici kembali berkuasa tahun 1512, kali ini lewat politik dan Gereja, bukan lewat bank."]
    },
    {
      title: "Giovanni de' Medici menjadi Paus Leo X", checked: true,
      region: "eropa",
      field: "politik",
      date: "1513-03-09",
      sources: ["https://en.wikipedia.org/wiki/Pope_Leo_X"],
      context: "Putra Lorenzo il Magnifico terpilih menjadi Paus. Keluarga bankir kini memegang Gereja, lembaga terkaya di Eropa. Leo X terkenal boros: membiayai seni, perang, dan pembangunan Basilika Santo Petrus.",
      facts: ["Medici melahirkan empat Paus: Leo X, Klemens VII, Pius IV, dan Leo XI.", "Untuk membiayai Santo Petrus, Leo X mengizinkan penjualan indulgensi besar-besaran di Jerman."]
    },
    {
      title: "Fuggerei, perumahan sosial tertua, didirikan", checked: true,
      region: "eropa",
      field: "ekonomi",
      date: "1516",
      who: ["Jakob Fugger"],
      sources: ["https://en.wikipedia.org/wiki/Fuggerei"],
      context: "Jakob Fugger membangun kompleks perumahan berdinding di Augsburg untuk warga miskin yang bekerja. Sampai hari ini kompleks itu masih dihuni dengan sewa satu gulden Rhein per tahun, setara 0,88 euro.",
      facts: ["Tahun 1523 sudah berdiri 52 rumah.", "Akta yayasannya diteken tahun 1521 dan dananya masih membiayai Fuggerei sampai sekarang.", "Syarat tambahan penghuni: berdoa tiga kali sehari untuk keluarga Fugger."]
    },
    {
      title: "Fugger membiayai pemilihan Karel V", checked: true,
      region: "eropa",
      field: "ekonomi",
      date: "1519-06-28",
      who: ["Jakob Fugger"],
      sources: ["https://en.wikipedia.org/wiki/Imperial_election_of_1519", "https://en.wikipedia.org/wiki/Jakob_Fugger"],
      context: "Jabatan Kaisar Romawi Suci dipilih tujuh pangeran elektor, dan suara mereka bisa dibeli. Raja Spanyol Charles bersaing dengan Raja Prancis Francis I. Jakob Fugger mengumpulkan lebih dari 500.000 gulden untuk Charles, yang terpilih di Frankfurt sebagai Karel V.",
      facts: ["Sebagian besar dana kampanye Karel V datang dari Fugger; sisanya dari bankir lain seperti Welser.", "Karel V kemudian menguasai Spanyol, Belanda, sebagian Italia, Austria, dan jajahan Amerika, tapi selalu berutang kepada bankirnya."]
    },
    {
      title: "Luther menulis 95 Dalil", checked: true,
      region: "eropa",
      field: "politik",
      date: "1517-10-31",
      who: ["Jakob Fugger"],
      sources: ["https://en.wikipedia.org/wiki/Ninety-five_Theses", "https://en.wikipedia.org/wiki/Jakob_Fugger"],
      context: "Martin Luther, profesor di Wittenberg, memprotes penjualan indulgensi: surat yang dijanjikan bisa mengurangi hukuman dosa. Uangnya mengalir ke pembangunan Basilika Santo Petrus di bawah Paus Leo X dan ke pelunasan utang Uskup Agung Albrecht kepada Fugger.",
      facts: ["Albrecht meminjam dari Jakob Fugger untuk membayar Roma supaya boleh memegang jabatan uskup agung Mainz; separuh hasil indulgensi di wilayahnya dipakai melunasi pinjaman itu.", "Protes ini dianggap awal Reformasi Protestan, yang memecah Gereja Barat."]
    },
    {
      title: "Spanyol gagal bayar, Fugger terpukul", checked: true,
      region: "eropa",
      field: "ekonomi",
      date: "1557",
      who: ["Jakob Fugger"],
      sources: ["https://en.wikipedia.org/wiki/Fugger_family", "https://en.wikipedia.org/wiki/Jakob_Fugger"],
      context: "Raja Philip II dari Spanyol, putra Karel V, menghentikan pembayaran utang kerajaan. Ia mengulanginya tahun 1560 dan 1575. Fugger yang meminjamkan sebagian besar uangnya kepada Habsburg menderita kerugian besar.",
      facts: ["Perusahaan dagang Fugger akhirnya dibubarkan tahun 1657, walau keluarganya tetap menjadi tuan tanah dan bangsawan.", "Pola yang sama dengan Medici: kreditor terbesar raja adalah korban terbesar ketika raja tak mau bayar."]
    },
    {
      title: "Mitsui membuka toko kain Echigoya di Edo", checked: true,
      region: "asia",
      field: "bisnis",
      date: "1673",
      sources: ["https://en.wikipedia.org/wiki/Mitsui", "https://en.wikipedia.org/wiki/Mitsui_Takatoshi"],
      context: "Mitsui Takatoshi membuka toko kimono di Nihonbashi, Edo (kini Tokyo). Ia membalik kebiasaan zaman itu: kain dijual tunai dengan harga pas di toko, bukan dipesan lewat kunjungan ke rumah pelanggan kaya dengan bayar belakangan.",
      facts: ["Toko ini menjadi department store Mitsukoshi, yang masih berdiri di Nihonbashi.", "Dari kain, Mitsui masuk ke penukaran uang dan menjadi bankir pemerintah Tokugawa."]
    },
    {
      title: "Pakta Keluarga Medici", checked: true,
      region: "eropa",
      field: "politik",
      date: "1737-10-31",
      sources: ["https://en.wikipedia.org/wiki/House_of_Medici"],
      context: "Gian Gastone, Grand Duke terakhir dari Medici, wafat tanpa anak tahun 1737. Kakaknya, Anna Maria Luisa, menyerahkan Toskana kepada keluarga Lorraine dengan satu syarat: seluruh koleksi seni Medici tidak boleh keluar dari Firenze.",
      facts: ["Koleksi itu kini menjadi inti Galeri Uffizi.", "Kekayaan bank sudah lama habis; yang tersisa dari Medici adalah seni dan kotanya."]
    },
    {
      title: "Du Pont membangun pabrik mesiu di Brandywine", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1802",
      who: ["Éleuthère Irénée du Pont"],
      sources: ["https://en.wikipedia.org/wiki/Eleutherian_Mills", "https://en.wikipedia.org/wiki/DuPont_(1802%E2%80%932017)"],
      context: "Éleuthère Irénée du Pont, imigran Prancis, membangun pabrik mesiu Eleutherian Mills di tepi Sungai Brandywine, Delaware. Amerika yang baru merdeka butuh mesiu bermutu, dan du Pont membawa ilmu dan mesin dari Prancis.",
      facts: ["Pabrik ini memproduksi bahan peledak dari 1802 sampai 1921 dan kini menjadi museum Hagley.", "Perusahaan mesiu ini kelak beralih ke kimia: neoprena, nilon, Teflon, dan Kevlar."]
    },
    {
      title: "Friedrich Krupp mendirikan pabrik baja tuang", checked: true,
      region: "eropa",
      field: "bisnis",
      date: "1811",
      sources: ["https://en.wikipedia.org/wiki/Krupp_family"],
      context: "Di masa Perang Napoleon, Friedrich Krupp mendirikan Gussstahlfabrik di Essen untuk membuat baja tuang seperti buatan Inggris yang saat itu diblokade. Usahanya nyaris bangkrut sampai putranya, Alfred, mengambil alih.",
      facts: ["Keluarga Krupp sudah tercatat di Essen sejak 1587 sebagai pedagang.", "Dari pabrik ini lahir salah satu produsen senjata terbesar dunia."]
    },
    {
      title: "Krupp memamerkan baja di Great Exhibition", checked: true,
      region: "eropa",
      field: "bisnis",
      date: "1851",
      who: ["Alfred Krupp"],
      sources: ["https://en.wikipedia.org/wiki/Alfred_Krupp"],
      context: "Di pameran dunia pertama di Crystal Palace, London, Alfred Krupp memajang balok baja tuang seberat sekitar 2 ton, terbesar saat itu. Dunia mulai melirik baja Jerman.",
      facts: ["Tak lama kemudian (1852–1853) Krupp mengembangkan roda kereta tanpa sambungan, yang menjadi sumber pendapatan utamanya dari rel kereta Amerika."]
    },
    {
      title: "Wallenberg mendirikan Stockholms Enskilda Bank", checked: true,
      region: "eropa",
      field: "ekonomi",
      date: "1856",
      who: ["André Oscar Wallenberg"],
      sources: ["https://en.wikipedia.org/wiki/Skandinaviska_Enskilda_Banken", "https://en.wikipedia.org/wiki/Wallenberg_family"],
      context: "André Oscar Wallenberg meninggalkan karier angkatan laut dan mendirikan bank swasta di Stockholm. Bank ini membiayai industrialisasi Swedia dan menjadi pusat jaringan perusahaan keluarga Wallenberg.",
      facts: ["Kini menjadi SEB setelah bergabung dengan Skandinaviska Banken tahun 1972.", "Pada 1970-an perusahaan-perusahaan Wallenberg mempekerjakan sekitar 40 persen tenaga kerja industri Swedia."]
    },
    {
      title: "Thomas Mellon membuka bank di Pittsburgh", checked: true,
      region: "amerika",
      field: "ekonomi",
      date: "1869",
      sources: ["https://en.wikipedia.org/wiki/Mellon_family"],
      context: "Hakim Thomas Mellon membuka bank T. Mellon & Sons di Pittsburgh, kota baja dan batu bara. Putranya, Andrew, menjadikan bank ini pemodal perusahaan aluminium, minyak, dan baja.",
      facts: ["Bank ini kelak menjadi Mellon Bank, kini bagian dari BNY Mellon.", "Keluarga Mellon menjadi pemilik utama Alcoa dan Gulf Oil."]
    },
    {
      title: "Grand Central Depot dibuka", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1871",
      who: ["Cornelius Vanderbilt"],
      sources: ["https://en.wikipedia.org/wiki/Grand_Central_Terminal", "https://en.wikipedia.org/wiki/Cornelius_Vanderbilt"],
      context: "Cornelius Vanderbilt menyatukan tiga jalur kereta ke satu stasiun besar di Manhattan. Ia telah menguasai New York Central Railroad dan kini mengendalikan pintu masuk kereta ke kota terbesar Amerika.",
      facts: ["Stasiun ini kemudian dibangun ulang menjadi Grand Central Terminal yang berdiri sekarang.", "Vanderbilt dijuluki 'robber baron' karena memakai monopoli dan lobi politik."]
    },
    {
      title: "Vanderbilt University didirikan", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1873",
      who: ["Cornelius Vanderbilt"],
      sources: ["https://en.wikipedia.org/wiki/Vanderbilt_University"],
      context: "Cornelius Vanderbilt memberi dana awal 1 juta dolar untuk universitas di Nashville, Tennessee, dengan harapan ikut memulihkan luka Perang Saudara antara Utara dan Selatan.",
      facts: ["Ini sumbangan terbesar Vanderbilt seumur hidupnya; sebagian besar hartanya diwariskan ke satu putra."]
    },
    {
      title: "Mitsui Bank, bank swasta pertama Jepang", checked: true,
      region: "asia",
      field: "ekonomi",
      date: "1876-07-01",
      sources: ["https://en.wikipedia.org/wiki/Mitsui"],
      context: "Setelah Restorasi Meiji, keluarga Mitsui mendirikan bank swasta pertama di Jepang. Bank ini menjadi induk zaibatsu Mitsui, konglomerat yang merambah tambang, dagang, dan industri.",
      facts: ["Kini bagian dari Sumitomo Mitsui Banking Corporation.", "Zaibatsu seperti Mitsui dibubarkan pendudukan Amerika setelah Perang Dunia II, lalu berkumpul lagi sebagai grup usaha yang lebih longgar."]
    },
    {
      title: "Universitas Chicago didirikan dengan dana Rockefeller", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1890",
      who: ["John D. Rockefeller Sr."],
      sources: ["https://en.wikipedia.org/wiki/University_of_Chicago", "https://en.wikipedia.org/wiki/Rockefeller_family"],
      context: "John D. Rockefeller menyumbang dana awal untuk universitas baru di Chicago. Kampus ini kelak melahirkan 'Mazhab Chicago' dalam ilmu ekonomi.",
      facts: ["Rockefeller menyebutnya investasi terbaik yang pernah ia buat.", "Milton Friedman, George Stigler, dan banyak peraih Nobel ekonomi mengajar di sini."]
    },
    {
      title: "US Steel didirikan", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1901",
      note: "Februari 1901",
      who: ["J. P. Morgan"],
      sources: ["https://en.wikipedia.org/wiki/U.S._Steel", "https://en.wikipedia.org/wiki/J._P._Morgan"],
      context: "J. P. Morgan membeli Carnegie Steel dari Andrew Carnegie dan menggabungkannya dengan pabrik baja lain. Hasilnya US Steel, perusahaan pertama di dunia bernilai lebih dari satu miliar dolar.",
      facts: ["Morgan mengonsolidasi industri lewat merger, bukan membangun pabrik dari nol.", "Tahun 2025 US Steel diambil alih Nippon Steel dari Jepang."]
    },
    {
      title: "Hotel Taj Mahal dibuka di Bombay", checked: true,
      region: "asia",
      field: "bisnis",
      date: "1903",
      who: ["Jamsetji Tata"],
      sources: ["https://en.wikipedia.org/wiki/Taj_Mahal_Palace_Hotel", "https://en.wikipedia.org/wiki/Jamsetji_Tata"],
      context: "Jamsetji Tata membuka hotel mewah di samping pelabuhan Bombay. Hotel ini menjadi hotel pertama di India yang memakai listrik.",
      facts: ["Kini dikelola Indian Hotels Company, bagian dari Grup Tata.", "Hotel ini menjadi salah satu sasaran serangan teror Mumbai 2008."]
    },
    {
      title: "Ford Motor Company didirikan", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1903-06-16",
      who: ["Henry Ford"],
      sources: ["https://en.wikipedia.org/wiki/Ford_Motor_Company", "https://en.wikipedia.org/wiki/Henry_Ford"],
      context: "Henry Ford mendirikan perusahaan mobil di Detroit dengan modal 28.000 dolar dari beberapa investor, setelah usaha mobil sebelumnya gagal.",
      facts: ["Keluarga Ford masih mengendalikan 40 persen hak suara lewat saham kelas B, walau kepemilikan sahamnya jauh di bawah separuh."]
    },
    {
      title: "Tata Iron and Steel Company berdiri", checked: true,
      region: "asia",
      field: "bisnis",
      date: "1907-08-26",
      who: ["Jamsetji Tata"],
      sources: ["https://en.wikipedia.org/wiki/Tata_Steel", "https://en.wikipedia.org/wiki/Tata_family"],
      context: "Tiga tahun setelah Jamsetji Tata wafat, putranya, Dorabji, mewujudkan rencananya: pabrik baja pertama milik orang India di Jamshedpur. Modalnya dihimpun dari ribuan investor India.",
      facts: ["Kini Tata Steel, salah satu produsen baja terbesar dunia.", "Sekitar 66 persen saham Tata Sons, induk grup ini, dimiliki yayasan amal keluarga Tata."]
    },
    {
      title: "Model T diluncurkan", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1908-10-01",
      who: ["Henry Ford"],
      sources: ["https://en.wikipedia.org/wiki/Henry_Ford"],
      context: "Ford meluncurkan Model T seharga 825 dolar. Harganya terus turun setiap tahun karena produksi makin efisien.",
      facts: ["Tahun 1918 separuh mobil di Amerika adalah Model T.", "Mobil berubah dari barang mewah menjadi alat transportasi kelas menengah."]
    },
    {
      title: "Rockefeller Foundation didirikan", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1913-05-14",
      who: ["John D. Rockefeller Sr.", "John D. Rockefeller Jr."],
      sources: ["https://en.wikipedia.org/wiki/Rockefeller_Foundation"],
      context: "Rockefeller dan putranya mendirikan yayasan amal untuk kesehatan, sains, dan pendidikan. Filantropi besar ini ikut memperbaiki nama keluarga setelah Standard Oil dicap monopoli kejam.",
      facts: ["Yayasan ini mendanai pemberantasan cacing tambang dan penelitian vaksin demam kuning.", "Tahun yang sama Amerika mulai memungut pajak penghasilan; yayasan menjadi cara orang kaya mengelola harta lintas generasi."]
    },
    {
      title: "Ban berjalan pertama di pabrik Ford", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1913",
      who: ["Henry Ford"],
      sources: ["https://en.wikipedia.org/wiki/Highland_Park_Ford_Plant", "https://en.wikipedia.org/wiki/Henry_Ford"],
      context: "Di pabrik Highland Park, Ford memasang lini perakitan bergerak: mobil yang dibawa ke pekerja, bukan pekerja yang berjalan ke mobil. Waktu merakit satu mobil turun drastis.",
      facts: ["Highland Park menjadi pabrik pertama di dunia yang merakit mobil di ban berjalan.", "Cara kerja ini menyebar ke seluruh industri dan dikenal sebagai Fordisme."]
    },
    {
      title: "Ford menggaji lima dolar sehari", checked: true,
      region: "amerika",
      field: "ekonomi",
      date: "1914-01-05",
      who: ["Henry Ford"],
      sources: ["https://en.wikipedia.org/wiki/Henry_Ford", "https://en.wikipedia.org/wiki/Fordism"],
      context: "Pekerjaan di ban berjalan membosankan dan banyak buruh keluar. Ford menggandakan upah menjadi lima dolar sehari. Turnover anjlok, produktivitas naik, dan buruh Ford sanggup membeli mobil buatan mereka sendiri.",
      facts: ["Ekonom menyebut ini contoh 'efficiency wage': gaji tinggi bisa lebih murah daripada terus melatih pekerja baru."]
    },
    {
      title: "Investor AB didirikan", checked: true,
      region: "eropa",
      field: "ekonomi",
      date: "1916",
      sources: ["https://en.wikipedia.org/wiki/Investor_AB", "https://en.wikipedia.org/wiki/Wallenberg_family"],
      context: "Aturan baru Swedia membatasi bank memegang saham perusahaan, jadi keluarga Wallenberg memindahkan saham industrinya ke perusahaan investasi terpisah. Investor AB menjadi alat keluarga mengendalikan banyak perusahaan sekaligus.",
      facts: ["Kini memegang saham besar di Ericsson, ABB, Atlas Copco, AstraZeneca, dan EQT.", "Investor AB adalah salah satu perusahaan publik paling bernilai di bursa Swedia."]
    },
    {
      title: "Andrew Mellon menjadi Menteri Keuangan", checked: true,
      region: "amerika",
      field: "ekonomi",
      date: "1921-03-09",
      who: ["Andrew Mellon"],
      sources: ["https://en.wikipedia.org/wiki/Andrew_Mellon"],
      context: "Salah satu orang terkaya Amerika diangkat menjadi Menteri Keuangan. Ia memangkas tarif pajak penghasilan dan utang perang, lalu memimpin keuangan negara selama boom 1920-an sampai Crash 1929.",
      facts: ["Menjabat di bawah Presiden Harding, Coolidge, dan Hoover sampai 1932.", "Setelah Crash, Mellon dikenang menyarankan 'likuidasi' saja, walau kutipan itu berasal dari memoar Hoover."]
    },
    {
      title: "DuPont menemukan nilon", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1935",
      sources: ["https://en.wikipedia.org/wiki/Nylon", "https://en.wikipedia.org/wiki/DuPont_(1802%E2%80%932017)"],
      context: "Tim kimiawan Wallace Carothers di laboratorium DuPont menciptakan nilon, serat sintetis pertama yang sukses secara komersial. Perusahaan mesiu keluarga du Pont menjadi raksasa kimia.",
      facts: ["Stoking nilon dijual mulai 1940 dan laku keras.", "DuPont kemudian bergabung dengan Dow tahun 2017 lalu dipecah tiga."]
    },
    {
      title: "Morgan Stanley lahir dari pemisahan bank", checked: true,
      region: "amerika",
      field: "ekonomi",
      date: "1935",
      note: "September 1935",
      sources: ["https://en.wikipedia.org/wiki/Morgan_Stanley", "https://en.wikipedia.org/wiki/Morgan_family"],
      context: "Undang-undang Glass–Steagall (1933) mewajibkan bank memilih: menerima simpanan atau menjamin emisi saham dan obligasi. J.P. Morgan & Co. memilih tetap bank biasa, dan sebagian bankirnya, termasuk cucu J. P. Morgan, Henry S. Morgan, mendirikan Morgan Stanley untuk bisnis investment banking.",
      facts: ["J.P. Morgan & Co. kemudian bergabung dengan Chase Manhattan, bank yang lama dikaitkan dengan keluarga Rockefeller, menjadi JPMorgan Chase (2000).", "Glass–Steagall dicabut tahun 1999, beberapa tahun sebelum krisis 2008."]
    },
    {
      title: "National Gallery of Art dibuka", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "1941-03-17",
      who: ["Andrew Mellon"],
      sources: ["https://en.wikipedia.org/wiki/National_Gallery_of_Art"],
      context: "Museum seni nasional Amerika dibuka di Washington, dibangun dari koleksi dan dana Andrew Mellon. Masuknya gratis untuk umum.",
      facts: ["Didirikan lewat resolusi Kongres tahun 1937, tahun Mellon wafat.", "Anak-anak Mellon, Paul dan Ailsa, ikut menyumbang koleksi."]
    },
    {
      title: "Pengadilan Krupp di Nuremberg", checked: true,
      region: "eropa",
      field: "perang",
      date: "1948",
      note: "vonis Juli 1948",
      sources: ["https://en.wikipedia.org/wiki/Krupp_trial", "https://en.wikipedia.org/wiki/Krupp_family"],
      context: "Alfried Krupp, generasi kelima, dan para direkturnya diadili militer Amerika karena memakai kerja paksa dan menjarah pabrik di wilayah jajahan Nazi. Mereka dihukum karena kejahatan terhadap kemanusiaan.",
      facts: ["Alfried divonis 12 tahun penjara dan harta disita, tapi dibebaskan tahun 1951 dan perusahaannya dikembalikan.", "Dinasti industri bisa bertahan dari kekalahan perang, tapi namanya tercemar."]
    },
    {
      title: "Thyssen dan Krupp bergabung", checked: true,
      region: "eropa",
      field: "bisnis",
      date: "1999",
      sources: ["https://en.wikipedia.org/wiki/ThyssenKrupp"],
      context: "Dua dinasti baja Ruhr bergabung menjadi ThyssenKrupp. Pemegang saham terbesarnya adalah yayasan yang didirikan Alfried Krupp, sehingga keluarga tak lagi memiliki perusahaan secara langsung.",
      facts: ["Kantor pusat operasionalnya di Duisburg dan Essen."]
    },
    {
      title: "Tata membeli Jaguar Land Rover", checked: true,
      region: "asia",
      field: "bisnis",
      date: "2008",
      sources: ["https://en.wikipedia.org/wiki/Jaguar_Land_Rover", "https://en.wikipedia.org/wiki/Tata_family"],
      context: "Tata Motors membeli Jaguar dan Land Rover dari Ford. Perusahaan dari bekas jajahan Inggris kini memiliki merek mobil mewah Inggris.",
      facts: ["Pembelian dipimpin Ratan Tata, ketua Tata Sons 1991–2012.", "JLR kini salah satu pemberi kerja otomotif terbesar di Inggris."]
    },
    {
      title: "Rockefeller Brothers Fund melepas saham energi fosil", checked: true,
      region: "amerika",
      field: "bisnis",
      date: "2014",
      note: "September 2014",
      sources: ["https://en.wikipedia.org/wiki/Rockefeller_Brothers_Fund", "https://en.wikipedia.org/wiki/Rockefeller_family"],
      context: "Yayasan para cucu Rockefeller, yang hartanya berasal dari Standard Oil, mengumumkan akan menjual investasinya di batu bara dan minyak pasir. Belakangan yayasan ini juga mendanai laporan yang menuding ExxonMobil menutupi risiko perubahan iklim.",
      facts: ["ExxonMobil adalah pecahan terbesar Standard Oil, perusahaan yang membuat keluarga ini kaya."]
    },
    {
      title: "Air India kembali ke Tata", checked: true,
      region: "asia",
      field: "bisnis",
      date: "2022-01-27",
      sources: ["https://en.wikipedia.org/wiki/Air_India"],
      context: "Maskapai yang didirikan JRD Tata tahun 1932 sebagai Tata Airlines dan dinasionalisasi tahun 1953 dibeli kembali oleh Grup Tata dari pemerintah India setelah bertahun-tahun merugi.",
      facts: ["Kini dimiliki Grup Tata (74,9%) dan Singapore Airlines (25,1%)."]
    },
    {
      title: "Achilles dan Perang Troya", checked: true, region: "eropa", field: "perang",
      sources: ["https://en.wikipedia.org/wiki/Trojan_War"],
      effects: [["Pertempuran Gaugamela", "Aleksander mengidolakan Achilles dan membawa Iliad ke medan perang; ia ingin menjadi Achilles yang baru."]],
      context: "Perang Troya berada di batas antara mitos dan sejarah. Arkeologi menunjukkan kota Troya memang pernah dihancurkan sekitar abad ke-12 SM, di masa runtuhnya peradaban Zaman Perunggu di Mediterania timur.",
      date: "-1250", end: "-1180", approx: true,
      note: "Kisah legenda; tahunnya perkiraan para sejarawan.",
      facts: [
        "Kisahnya ditulis Homer dalam Iliad sekitar abad ke-8 SM, ratusan tahun setelah perang itu terjadi.",
        "Situs kota Troya diyakini berada di Hisarlik, Turki, dan mulai digali Heinrich Schliemann tahun 1870.",
        "Cerita bahwa titik lemah Achilles ada di tumitnya tidak ada di Iliad; cerita itu baru muncul berabad-abad kemudian."
      ]
    },
    {
      title: "Berdirinya Majapahit", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Majapahit"],
      context: "Majapahit lahir dari kekacauan setelah Singhasari runtuh dan Mongol menyerbu Jawa. Kerajaan ini kemudian menguasai jalur dagang rempah Nusantara dan sering dijadikan rujukan wilayah 'Indonesia' sebelum kolonialisme.",
      date: "1293-11-10",
      note: "Tanggal tradisional penobatan Raden Wijaya.",
      facts: [
        "Raden Wijaya memanfaatkan pasukan Mongol kiriman Kubilai Khan, cucu Genghis Khan, untuk mengalahkan Jayakatwang, lalu berbalik mengusir pasukan Mongol itu.",
        "Namanya diambil dari buah maja yang terasa pahit.",
        "Mencapai puncak kejayaan di bawah Hayam Wuruk dan Mahapatih Gajah Mada, pengucap Sumpah Palapa."
      ]
    },
    {
      title: "Singapura merdeka", checked: true, region: "asia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Proclamation_of_Singapore"],
      effects: [["Temasek didirikan", "Negara kecil yang baru merdeka membangun perusahaan-perusahaan negara, lalu menyatukannya di Temasek."]],
      who: ["Lee Kuan Yew"],
      context: "Singapura bergabung dengan Malaysia untuk keamanan dan pasar, tapi bentrok soal politik ras dengan Kuala Lumpur. Terpaksa berdiri sendiri tanpa sumber daya alam, Singapura memilih jadi pusat dagang dan keuangan, kelak tujuan utama modal konglomerat Indonesia.",
      date: "1965-08-09",
      facts: [
        "Singapura bergabung dengan Malaysia tahun 1963, lalu dikeluarkan dua tahun kemudian.",
        "Lee Kuan Yew menangis dalam siaran televisi saat mengumumkan pemisahan itu."
      ]
    },
    {
      title: "Gerakan 30 September (G30S/PKI)", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/30_September_Movement"],
      who: ["Soeharto", "Sukarno"],
      effects: [["Supersemar", "Kekacauan setelah G30S melemahkan Sukarno dan menaikkan posisi Soeharto."]],
      context: "Di tengah persaingan tajam antara Angkatan Darat dan PKI, ekonomi yang hancur dan inflasi ratusan persen, enam jenderal dibunuh malam itu. Peristiwa ini berujung pembunuhan massal anggota dan simpatisan PKI dan naiknya Soeharto.",
      date: "1965-09-30",
      facts: [
        "Pada malam 30 September menuju 1 Oktober, enam jenderal dan Lettu Pierre Tendean diculik dan dibunuh; jasad mereka ditemukan di Lubang Buaya.",
        "Soeharto, yang saat itu menjabat Panglima Kostrad, mengambil alih kendali keamanan.",
        "Peristiwa ini disusul pembunuhan massal 1965–1966 terhadap orang-orang yang dituduh komunis, dengan korban diperkirakan ratusan ribu jiwa."
      ]
    },
    {
      title: "Supersemar", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Supersemar"],
      who: ["Soeharto", "Sukarno"],
      effects: [["IGGI dibentuk", "Pemerintahan baru yang antikomunis cepat mendapat kepercayaan dan pinjaman negara Barat."], ["Soeharto dilantik sebagai Pejabat Presiden", "Wewenang dari Supersemar dipakai Soeharto untuk menyingkirkan lawan-lawan politiknya."], ["UU Penanaman Modal Asing 1967", "Pemerintahan baru berbalik membuka diri bagi modal Barat."]],
      context: "Setelah G30S, Sukarno masih presiden tapi kekuasaannya melemah. Surat perintah ini menjadi dasar Soeharto membubarkan PKI dan mengambil alih kendali pemerintahan secara bertahap.",
      date: "1966-03-11",
      facts: [
        "Surat Perintah Sebelas Maret dari Presiden Sukarno memberi Soeharto wewenang memulihkan keamanan.",
        "Sehari kemudian Soeharto memakainya untuk membubarkan PKI.",
        "Naskah aslinya tidak pernah ditemukan; Arsip Nasional menyimpan beberapa versi yang isinya berbeda."
      ]
    },
    {
      title: "Soeharto dilantik sebagai Pejabat Presiden", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Transition_to_the_New_Order"],
      who: ["Soeharto"],
      effects: [["Soeharto dilantik sebagai Presiden penuh", "Setahun menjabat, MPRS mengukuhkannya sebagai presiden."]],
      context: "MPRS mencabut mandat Sukarno setelah pidato pertanggungjawabannya ditolak. Soeharto memimpin dengan dukungan militer dan para ekonom yang merancang pemulihan ekonomi.",
      date: "1967-03-12",
      facts: [
        "Sidang Istimewa MPRS mencabut kekuasaan Sukarno dan mengangkat Soeharto sebagai Pejabat Presiden."
      ]
    },
    {
      title: "Soeharto dilantik sebagai Presiden penuh", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Suharto", "https://en.wikipedia.org/wiki/Transition_to_the_New_Order"],
      who: ["Soeharto"],
      effects: [["Pelita I dimulai", "Soeharto mulai menjalankan pembangunan terencana."]],
      context: "Setelah setahun sebagai pejabat presiden, Soeharto resmi berkuasa penuh. Inilah awal Orde Baru yang berlangsung 30 tahun, era tumbuhnya konglomerat yang dekat dengan kekuasaan.",
      date: "1968-03-27",
      facts: [
        "Setelah ini Soeharto dipilih kembali oleh MPR enam kali berturut-turut, hingga tahun 1998."
      ]
    },
    {
      title: "Soeharto lengser", checked: true, region: "indonesia", field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Fall_of_Suharto"],
      who: ["Soeharto", "B. J. Habibie"],
      effects: [["Referendum Timor Timur", "Habibie, pengganti Soeharto, membuka opsi yang tak terbayangkan di era sebelumnya."], ["Bob Hasan divonis korupsi", "Setelah Soeharto jatuh, kroni-kroninya mulai diadili."], ["Pemilu 1999", "Penggantinya, Habibie, mempercepat pemilu dan membebaskan pendirian partai."], ["Bank Indonesia menjadi independen", "Pemerintahan Habibie mengesahkan UU BI yang baru."]],
      context: "Krisis moneter, kenaikan harga BBM, penembakan mahasiswa Trisakti, dan kerusuhan Mei membuat dukungan terhadap Soeharto runtuh. Mundurnya Soeharto mengakhiri Orde Baru dan membuka era Reformasi.",
      date: "1998-05-21",
      facts: [
        "Mundur setelah lebih dari 30 tahun berkuasa, di tengah krisis moneter dan Kerusuhan Mei 1998.",
        "Rupiah anjlok dari sekitar Rp2.400 per dolar AS pada pertengahan 1997 menjadi di atas Rp16.000 pada pertengahan 1998.",
        "Wakil Presiden B.J. Habibie dilantik menjadi presiden pada hari yang sama."
      ]
    },
    {
      title: "HM Sampoerna didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Sampoerna dijual ke Philip Morris", "Setelah tiga generasi, keluarga Sampoerna menjual perusahaannya ke raksasa rokok Amerika."]],
      context: "Awal abad ke-20, kretek, rokok campuran tembakau dan cengkih khas Jawa, sedang naik daun. Liem Seeng Tee, imigran dari Fujian, memulainya dari usaha rumahan di Surabaya dan menjadikannya salah satu merek kretek tertua.",
      date: "1913", sources: ["https://en.wikipedia.org/wiki/Sampoerna"],
      facts: [
        "Didirikan Liem Seeng Tee di Surabaya; produk legendarisnya, Dji Sam Soe, sudah ada sejak awal.",
        "Pabrik dan museumnya kini dikenal sebagai House of Sampoerna."
      ]
    },
    {
      title: "Bakrie & Brothers didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Bakrie membeli Kaltim Prima Coal", "Usaha dagang Achmad Bakrie berkembang menjadi grup yang membeli tambang batu bara terbesar Indonesia."], ["Semburan lumpur Lapindo", "Lapindo Brantas, pemilik sumur di Porong, adalah anak usaha Grup Bakrie."]],
      who: ["Achmad Bakrie"],
      context: "Di masa pendudukan Jepang dan revolusi, pedagang pribumi mulai mengisi celah yang ditinggalkan perusahaan Belanda. Achmad Bakrie memulai dari dagang hasil bumi di Lampung, yang kelak menjadi salah satu grup usaha pribumi terbesar.",
      date: "1942", sources: ["https://bakrie-brothers.com/?p=3380"],
      facts: ["Didirikan Achmad Bakrie di Telukbetung, Lampung, sebagai usaha dagang hasil bumi."]
    },
    {
      title: "Djarum didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Pabrik Djarum terbakar", "Pabrik yang dibangun Oei Wie Gwan terbakar habis, dan pendirinya wafat tak lama kemudian; kedua putranya mengambil alih."], ["Djarum membeli BCA", "Laba puluhan tahun dari kretek membiayai pembelian bank terbesar swasta."]],
      context: "Kudus adalah pusat industri kretek sejak awal abad ke-20. Oei Wie Gwan membeli pabrik kecil yang hampir bangkrut di sana; anak-anaknya, Budi dan Michael Hartono, kelak menjadikannya sumber kekayaan keluarga terkaya Indonesia.",
      date: "1951-04-21", sources: ["https://en.wikipedia.org/wiki/Djarum"],
      facts: [
        "Oei Wie Gwan membeli usaha kecil bernama Djarum Gramophon di Kudus dan mengganti namanya menjadi Djarum.",
        "Awalnya hanya punya 10 karyawan."
      ]
    },
    {
      title: "Astra didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Keluarga Soeryadjaya melepas Astra", "Perusahaan yang dibangun William dari nol terpaksa dilepas untuk menutup utang Bank Summa."]],
      who: ["William Soeryadjaya"],
      context: "Akhir 1950-an Indonesia kekurangan barang dan devisa, sehingga usaha dagang yang dekat dengan izin impor bisa tumbuh cepat. Astra mulai sebagai pedagang hasil bumi sebelum menjadi agen Toyota dan grup otomotif terbesar Indonesia.",
      date: "1957-02-20", sources: ["https://en.wikipedia.org/wiki/Astra_International"],
      facts: [
        "Didirikan William Soeryadjaya dan Tjia Kian Tie di Jakarta sebagai usaha dagang.",
        "Kini menjadi salah satu grup terbesar di Indonesia: otomotif (Toyota, Honda motor), alat berat, sawit, dan keuangan."
      ]
    },
    {
      title: "BCA berdiri", checked: true, region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Bank_Central_Asia"],
      effects: [["Mochtar Riady memimpin BCA", "Salim merekrut bankir Mochtar Riady untuk membesarkan BCA."]],
      who: ["Sudono Salim"],
      context: "Di akhir 1950-an banyak bank kecil didirikan pengusaha Tionghoa untuk melayani komunitas dagangnya. BCA berawal dari usaha rajutan di Semarang, lalu dibesarkan Liem Sioe Liong di Jakarta menjadi bank swasta terbesar.",
      date: "1957-02-21", note: "Tanggal belum dicek.",
      facts: [
        "Berawal dari usaha di Semarang yang kemudian menjadi Bank Central Asia; keluarga Salim pemilik utamanya.",
        "Mochtar Riady pernah memimpinnya sebelum mendirikan Lippo."
      ]
    },
    {
      title: "Gudang Garam didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["IPO Gudang Garam", "Pabrik kretek rumahan di Kediri tumbuh menjadi perusahaan yang melantai di bursa."], ["Bandara Dhoho Kediri beroperasi", "Laba kretek puluhan tahun membiayai bandara swasta di kota asal Gudang Garam."]],
      who: ["Surya Wonowidjojo"],
      context: "Persaingan kretek di Jawa Timur sangat ketat, dan banyak pabrik lahir dari pekerja yang memisahkan diri. Surya Wonowidjojo keluar dari pabrik pamannya, Cap 93, dan mendirikan pabrik sendiri di Kediri.",
      date: "1958-06-26", sources: ["https://en.wikipedia.org/wiki/Gudang_Garam"],
      facts: [
        "Didirikan Surya Wonowidjojo di Kediri, Jawa Timur.",
        "Kediri sampai sekarang tetap menjadi pusat pabriknya."
      ]
    },
    {
      title: "Pabrik Djarum terbakar", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Djarum membeli BCA", "Dibangun ulang dari puing oleh Budi dan Michael Hartono, Djarum tumbuh menjadi raksasa kretek yang labanya kelak membeli BCA."]],
      who: ["Michael Hartono", "Budi Hartono"],
      context: "Kebakaran ini terjadi saat Djarum masih pabrik kecil di Kudus dan pendirinya sakit. Dari reruntuhan itu Budi dan Michael Hartono mengambil alih dan membangun ulang perusahaan.",
      date: "1963", sources: ["https://www.cnbcindonesia.com/entrepreneur/20220301155823-25-319283/raja-rokok-ri-cerita-pabrik-djarum-yang-jarang-orang-tahu"],
      facts: [
        "Kebakaran hampir menghancurkan perusahaan, dan tak lama kemudian Oei Wie Gwan wafat.",
        "Kedua putranya, Michael dan Budi Hartono, membangun Djarum kembali dari nol."
      ]
    },
    {
      title: "Bogasari didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Indomie pertama diproduksi", "Tepung terigu Bogasari yang melimpah memungkinkan industri mi instan tumbuh."]],
      who: ["Sudono Salim"],
      context: "Indonesia menerima bantuan gandum dari Amerika, tapi belum punya pabrik untuk menggilingnya. Hak monopoli penggilingan diberikan kepada Liem Sioe Liong, salah satu pondasi kerajaan bisnis Salim.",
      date: "1971", sources: ["https://en.wikipedia.org/wiki/Salim_Group"],
      facts: [
        "Pabrik tepung terigu milik Salim yang kemudian menjadi produsen terigu terbesar di Indonesia.",
        "Bahan baku utama mi instan Indomie."
      ]
    },
    {
      title: "Raja Garuda Mas didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Kasus pajak Asian Agri", "Asian Agri adalah bisnis sawit kelompok usaha Sukanto Tanoto."]],
      who: ["Sukanto Tanoto"],
      context: "Orde Baru membagikan konsesi hutan luas kepada pengusaha. Sukanto Tanoto, yang mulai dari pemasok suku cadang di Medan, membangun kerajaan kayu lapis, pulp, dan sawit di atasnya.",
      date: "1973", sources: ["https://en.wikipedia.org/wiki/Royal_Golden_Eagle"],
      facts: ["Didirikan Sukanto Tanoto; kini bernama Royal Golden Eagle (RGE), dengan usaha pulp dan kertas, sawit, serta energi."]
    },
    {
      title: "Barito Pacific didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["IPO Barito Renewables (BREN)", "Dari kayu lapis, Barito merambah petrokimia lalu panas bumi, yang kemudian dicatatkan sebagai BREN."]],
      who: ["Prajogo Pangestu"],
      context: "Konsesi hutan di Kalimantan menjadi sumber kekayaan baru di era Orde Baru. Prajogo Pangestu, mantan sopir angkot, membangun Barito dari bisnis kayu sebelum beralih ke petrokimia dan energi terbarukan.",
      date: "1979", sources: ["https://www.bloomberg.com/billionaires/profiles/prajogo-pangestu/"],
      facts: [
        "Didirikan Prajogo Pangestu sebagai perusahaan kayu.",
        "Tahun 2007 mengambil alih mayoritas saham Chandra Asri, perusahaan petrokimia."
      ]
    },
    {
      title: "Para Group didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Trans TV mengudara resmi", "Para Group masuk ke media lewat Trans TV."], ["CT Corp mengambil alih Carrefour Indonesia", "Grup Chairul Tanjung membeli 40 persen Carrefour Indonesia pada 2010, lalu seluruhnya dua tahun kemudian."]],
      who: ["Chairul Tanjung"],
      context: "Chairul Tanjung mulai berbisnis sejak kuliah, dari fotokopi sampai sepatu. Para Group menjadi pondasi CT Corp yang kini mencakup Bank Mega, Trans TV, dan Transmart.",
      date: "1987", sources: ["https://en.wikipedia.org/wiki/CT_Corp"],
      facts: ["Didirikan Chairul Tanjung; resmi berganti nama menjadi CT Corp pada 1 Desember 2011."]
    },
    {
      title: "Bank Mayapada didirikan", checked: true, region: "indonesia", field: "bisnis",
      who: ["Dato Sri Tahir"],
      context: "Pakto 88 membuat banyak pengusaha mendirikan bank. Tahir, menantu Mochtar Riady, membangun Mayapada yang kemudian merambah rumah sakit dan media.",
      date: "1989-09-07", sources: ["https://en.wikipedia.org/wiki/Mayapada"],
      facts: ["Didirikan Dato Sri Tahir di Jakarta dan mulai beroperasi 16 Maret 1990."]
    },
    {
      title: "Bhakti Investama didirikan", checked: true, region: "indonesia", field: "bisnis",
      who: ["Hary Tanoesoedibjo"],
      context: "Akhir 1980-an pasar modal Indonesia mulai ramai setelah deregulasi. Bhakti Investama bermula sebagai perusahaan efek yang didirikan Hary Tanoesoedibjo, lalu menjadi induk MNC Group.",
      date: "1989-11-02", sources: ["https://www.indonesia-investments.com/business/indonesian-companies/mnc-investama/item1216", "https://en.wikipedia.org/wiki/Hary_Tanoesoedibjo"],
      facts: ["Didirikan Hary Tanoesoedibjo di Surabaya sebagai perusahaan efek; tahun 2013 berganti nama menjadi MNC Investama."]
    },
    {
      title: "Indofood didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Indofood membeli Pinehill", "Indofood memperluas pasar Indomie ke Timur Tengah dan Afrika lewat Pinehill."]],
      who: ["Sudono Salim", "Anthony Salim"],
      context: "Salim menggabungkan bisnis mi instan dan makanan olahannya di bawah satu perusahaan. Indofood menjadi salah satu produsen mi instan terbesar di dunia.",
      date: "1990", sources: ["https://en.wikipedia.org/wiki/Sudono_Salim"],
      facts: [
        "Perusahaan makanan Salim; kini pembuat Indomie, salah satu mi instan paling laris di dunia.",
        "Indomie sendiri awalnya dirintis perusahaan lain, Sanmaru, lalu diambil alih Salim."
      ]
    },
    {
      title: "Bank Summa dilikuidasi", checked: true, region: "indonesia", field: "bisnis",
      who: ["William Soeryadjaya"],
      context: "Bank Summa tumbuh cepat dengan kredit properti di era bank-bank baru pasca-Pakto 88. Kejatuhannya jadi peringatan awal soal bank yang meminjamkan ke grupnya sendiri, lima tahun sebelum krisis besar.",
      date: "1992-12-14", sources: ["https://www.viva.co.id/arsip/141400-lepanya-astra-dari-om-willem?page=all"],
      facts: [
        "Bank milik Edward Soeryadjaya, putra sulung William, ambruk karena kredit macet di sektor properti.",
        "Untuk menutup utangnya, William melepas saham Astra kepada kelompok pengusaha termasuk Prajogo Pangestu, dan keluarga Soeryadjaya kehilangan Astra."
      ]
    },
    {
      title: "Skandal Bapindo (Eddy Tansil)", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Bank Mandiri didirikan", "Bapindo yang dibobol menjadi salah satu dari empat bank BUMN bangkrut yang dilebur menjadi Mandiri."], ["Eddy Tansil kabur dari LP Cipinang", "Terpidana kasus Bapindo itu kabur dua tahun setelah divonis."]],
      context: "Bank-bank negara di era Orde Baru sering menyalurkan kredit atas 'katebelece' pejabat. Kredit raksasa ke Eddy Tansil yang dibobol menjadi salah satu skandal perbankan terbesar sebelum krisis.",
      date: "1994", sources: ["https://katadata.co.id/ekonopedia/profil/6a300088c8dfd/profil-eddy-tansil-buronan-negara-sejak-1996"],
      facts: [
        "Eddy Tansil membobol Bank Bapindo sekitar US$430 juta (Rp1,3 triliun saat itu) lewat kredit untuk Golden Key Group.",
        "Divonis 20 tahun penjara."
      ]
    },
    {
      title: "Eddy Tansil kabur dari LP Cipinang", checked: true, region: "indonesia", field: "bisnis",
      context: "Kaburnya terpidana skandal Bapindo memperlihatkan lemahnya penegakan hukum terhadap pengusaha besar. Hingga kini ia tidak pernah tertangkap.",
      date: "1996-05-04", note: "Ada sumber yang menyebut 6 Mei 1996.",
      sources: ["https://tirto.id/pelarian-mulus-eddy-tansil-ke-singapura-efhl"],
      facts: [
        "Puluhan petugas penjara diperiksa karena diduga membantu pelariannya.",
        "Diduga lari ke Singapura lalu Tiongkok; sampai sekarang masih buron."
      ]
    },
    {
      title: "Kerusuhan Mei 1998 dan BCA diambil alih negara", checked: true, region: "indonesia", field: "bisnis",
      who: ["Sudono Salim", "Anthony Salim"],
      context: "Kerusuhan menyasar warga Tionghoa dan rumah Liem Sioe Liong dibakar. Nasabah menyerbu BCA karena dianggap milik keluarga Cendana dan Salim, sehingga negara mengambil alihnya.",
      date: "1998-05-28", sources: ["https://finansial.bisnis.com/read/20250819/90/1903665/jejak-panjang-bca-pernah-diselamatkan-negara-kini-dalam-dekapan-djarum"],
      facts: [
        "Rumah Sudono Salim di Jakarta dijarah dan dibakar dalam kerusuhan Mei 1998, dan nasabah ramai-ramai menarik dana dari BCA.",
        "Pemerintah mengambil alih BCA lewat BPPN; Salim melepas BCA dan banyak aset lain untuk membayar utang BLBI."
      ]
    },
    {
      title: "Asia Pulp & Paper berhenti membayar utang", checked: true, region: "indonesia", field: "bisnis",
      who: ["Eka Tjipta Widjaja"],
      context: "Sinar Mas membangun pabrik kertas raksasa dengan utang dolar besar di 1990-an. Setelah krisis, APP gagal bayar sekitar 14 miliar dolar, salah satu gagal bayar korporasi terbesar di negara berkembang.",
      date: "2001-03-12", sources: ["https://en.wikipedia.org/wiki/Asia_Pulp_%26_Paper"],
      facts: [
        "APP, perusahaan kertas Sinar Mas milik keluarga Eka Tjipta Widjaja, gagal bayar utang sekitar US$13,9 miliar.",
        "Disebut sebagai gagal bayar korporasi terbesar di negara berkembang pada masanya."
      ]
    },
    {
      title: "Djarum membeli BCA", checked: true, region: "indonesia", field: "bisnis",
      who: ["Michael Hartono", "Budi Hartono"],
      effects: [["Ahli waris Michael Hartono menerima saham Dwimuria", "Saham BCA yang dibeli lewat Dwimuria pada 2002 menjadi warisan terbesar keluarga Hartono dua dekade kemudian."], ["Blibli didirikan", "Laba grup yang membesar bersama BCA dipakai merambah e-commerce lewat Blibli."], ["Djarum membeli Como 1907", "Kekayaan Hartono yang melonjak bersama saham BCA dipakai merambah bisnis di luar negeri."]],
      context: "BPPN harus menjual BCA untuk mengembalikan uang negara. Konsorsium Farindo yang dimotori Djarum menang tender, dan BCA menjadi mesin kekayaan utama keluarga Hartono.",
      date: "2002", sources: ["https://www.upi.com/Business_News/2002/03/14/BCA-goes-to-Farallon/30091016135800/", "https://economy.okezone.com/read/2023/09/17/455/2884637/apakah-pemilik-djarum-dan-bca-sama?page=all"],
      facts: [
        "Konsorsium Farindo (Farallon Capital dan Djarum) memenangkan tender 51% saham BCA dari BPPN senilai US$530 juta.",
        "Januari 2007 Djarum membeli bagian Farallon di Farindo, dan keluarga Hartono menjadi pengendali BCA."
      ]
    },
    {
      title: "Sampoerna dijual ke Philip Morris", checked: true, region: "indonesia", field: "bisnis",
      who: ["Putera Sampoerna"],
      context: "Putera Sampoerna melihat bisnis rokok akan makin diatur ketat. Ia menjual perusahaan warisan kakeknya ke Philip Morris dengan harga sangat tinggi, lalu beralih ke investasi lain.",
      date: "2005-03", sources: ["https://en.wikipedia.org/wiki/Sampoerna"],
      facts: ["Nilainya sekitar US$5,2 miliar (Rp48 triliun), transaksi korporasi terbesar di Indonesia tahun itu."]
    },
    {
      title: "Semburan lumpur Lapindo", checked: true, region: "indonesia", field: "bisnis",
      who: ["Aburizal Bakrie"],
      context: "Semburan terjadi di dekat sumur gas milik Lapindo Brantas yang terkait Grup Bakrie. Perdebatan apakah penyebabnya pengeboran atau gempa menentukan siapa yang menanggung ganti rugi ribuan warga.",
      date: "2006-05-29", sources: ["https://en.wikipedia.org/wiki/Lapindo_Brantas", "https://ekonomi.bisnis.com/read/20230621/9/1667790/17-tahun-lumpur-lapindo-dan-utang-rp22-triliun-yang-belum-terselesaikan/1"],
      facts: [
        "Lumpur panas menyembur di dekat sumur Banjarpanji-1 milik Lapindo Brantas, anak usaha Grup Bakrie, di Porong, Sidoarjo.",
        "Belasan desa tenggelam; penyebabnya (pengeboran atau gempa Yogyakarta dua hari sebelumnya) masih diperdebatkan.",
        "Pemerintah meminjamkan dana talangan sekitar Rp773 miliar kepada Lapindo untuk ganti rugi warga; pinjaman itu jatuh tempo Juli 2019 dan per laporan 2023 belum dilunasi."
      ]
    },
    {
      title: "IPO Adaro Energy", checked: true, region: "indonesia", field: "bisnis",
      who: ["Edwin Soeryadjaya", "Garibaldi Thohir"],
      context: "Harga batu bara sedang tinggi berkat permintaan Asia. Adaro, milik konsorsium yang dipimpin Edwin Soeryadjaya, Boy Thohir, dan lainnya, melantai di bursa tepat sebelum krisis global.",
      date: "2008-07-16", sources: ["https://www.thejakartapost.com/news/2018/07/17/adaro-marks-10th-ipo-anniversary.html"],
      facts: ["Menghimpun sekitar Rp12,3 triliun, IPO terbesar dalam sejarah bursa Indonesia saat itu; sahamnya naik 57% di hari pertama."]
    },
    {
      title: "CT Corp mengambil alih Carrefour Indonesia", checked: true, region: "indonesia", field: "bisnis",
      who: ["Chairul Tanjung"],
      context: "Pengecer asing mulai kesulitan bersaing dan menghadapi aturan kepemilikan. Chairul Tanjung membeli Carrefour Indonesia dan kemudian mengubahnya menjadi Transmart.",
      date: "2012-11", sources: ["https://www.thejakartapost.com/news/2012/11/21/ct-corp-completes-carrefour-takeover"],
      facts: ["Chairul Tanjung membeli seluruh saham Carrefour Indonesia; gerainya kemudian berganti nama menjadi Transmart."]
    },
    {
      title: "Sjamsul Nursalim jadi tersangka BLBI", checked: true, region: "indonesia", field: "bisnis",
      who: ["Sjamsul Nursalim"],
      context: "Dua dekade setelah krisis, KPK mengusut surat keterangan lunas yang diberikan BPPN kepada obligor BLBI. Kasusnya kemudian dihentikan setelah putusan bebas mantan Kepala BPPN.",
      date: "2019-06-10", sources: ["https://en.tempo.co/amp/1213519/sjamsul-nursalim-suspect-in-blbi-case-state-loss-up-to-rp4-58tn"],
      facts: [
        "KPK menetapkan pemilik BDNI (dan Gajah Tunggal) itu beserta istrinya sebagai tersangka, dengan kerugian negara Rp4,58 triliun.",
        "Tahun 2021 KPK menghentikan kasusnya; itu SP3 pertama dalam sejarah KPK."
      ]
    },
    {
      title: "Prajogo Pangestu jadi orang terkaya Indonesia", checked: true, region: "indonesia", field: "bisnis",
      who: ["Prajogo Pangestu", "Low Tuck Kwong"],
      context: "Kenaikan tajam saham-saham grup Barito membuat kekayaan Prajogo melonjak. Setelah keluarga Hartono lama di puncak dan sempat disalip Low Tuck Kwong, kini Prajogo yang memimpin daftar orang terkaya.",
      date: "2023-11", sources: ["https://katadata.co.id/amp/ekonopedia/profil/6551a4f8a77be/profil-prajogo-pangestu-orang-terkaya-ri-pernah-jadi-sopir-angkot", "https://databoks.katadata.co.id/en/economics-macro/statistics/2ad2443ad948a0a/salip-low-tuck-kwong-prajogo-pangestu-becomes-indonesias-richest-person"],
      facts: ["Menurut Forbes Real-Time per 12 November 2023, kekayaannya sekitar US$37,4 miliar, di atas Low Tuck Kwong (sekitar US$26,9 miliar)."]
    },
    {
      title: "Bos Texmaco ditangkap saat hendak kabur", checked: true, region: "indonesia", field: "bisnis",
      context: "Texmaco termasuk debitur raksasa pascakrisis yang utangnya ke negara tak kunjung lunas. Satgas BLBI mengejar para obligor dan debitur yang selama puluhan tahun tidak membayar.",
      date: "2024-09", sources: ["https://kabar24.bisnis.com/read/20240910/16/1798328/marimutu-ditangkap-imigrasi-bos-texmaco-ini-utang-blbi-rp92-triliun", "https://ekonomi.bisnis.com/read/20211223/9/1481191/texmaco-sebut-utang-blbi-rp8-triliun-sri-mulyani-tegaskan-totalnya-rp29-triliun"],
      facts: [
        "Marimutu Sinivasan ditahan imigrasi di Entikong saat hendak ke Malaysia.",
        "Satgas BLBI menagih utang grup Texmaco sekitar Rp31,7 triliun plus US$3,9 miliar; ia sendiri mengakui utang Rp8,09 triliun dan membantah itu utang BLBI."
      ]
    },
    {
      title: "VOC didirikan", checked: true, region: "indonesia", field: "bisnis",
      context: "Belanda menyatukan perusahaan-perusahaan dagang yang saling bersaing menjadi satu kongsi agar kuat melawan Portugis dan Inggris di Asia. VOC sering disebut perusahaan pertama yang menjual saham ke publik, dan menjadi cikal bakal penjajahan Belanda di Nusantara.",
      effects: [["Wisselbank Amsterdam didirikan", "Dagang VOC dan saham-sahamnya butuh sistem pembayaran yang andal; Wisselbank berdiri tujuh tahun kemudian."], ["Duit tembaga VOC beredar di Hindia", "VOC tak hanya berdagang, tapi juga mengurus mata uang di wilayah kekuasaannya."], ["Tulip mania pecah di Belanda", "Kekayaan dagang VOC membanjiri Amsterdam dan memicu spekulasi."]],
      date: "1602-03-20", sources: ["https://en.wikipedia.org/wiki/Dutch_East_India_Company"],
      facts: [
        "Kongsi dagang Belanda ini sering disebut perusahaan multinasional pertama dan yang pertama menjual saham ke publik.",
        "Punya hak istimewa dari negara: mencetak uang, membentuk tentara, dan membuat perjanjian dengan raja-raja Nusantara.",
        "Pusatnya di Batavia (Jakarta) sejak 1619."
      ]
    },
    {
      title: "VOC bangkrut dan dibubarkan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Javasche Bank didirikan", "Setelah VOC bubar, pemerintah kolonial harus mengurus sendiri uang dan kredit di Hindia."]],
      context: "Setelah hampir dua abad, VOC tenggelam dalam utang karena korupsi pegawainya, biaya perang, dan persaingan Inggris. Wilayahnya diambil alih negara Belanda, dan sejak itu Nusantara dijajah langsung sebagai Hindia Belanda.",
      date: "1799-12-31", sources: ["https://en.wikipedia.org/wiki/Dutch_East_India_Company"],
      facts: [
        "Bangkrut karena korupsi, utang, dan perang; julukannya diplesetkan menjadi Vergaan Onder Corruptie (runtuh karena korupsi).",
        "Seluruh wilayah dan utangnya diambil alih pemerintah Belanda, awal mula Hindia Belanda."
      ]
    },
    {
      title: "Kian Gwan didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Oei Tiong Ham Concern disita negara", "Kerajaan bisnis yang tumbuh dari Kian Gwan akhirnya disita negara hampir seabad kemudian."]],
      who: ["Oei Tiong Ham"],
      context: "Di abad ke-19 perdagangan Hindia Belanda dikuasai perusahaan Eropa, sementara pedagang Tionghoa menjadi perantara. Kian Gwan di Semarang tumbuh dari perantara menjadi salah satu konglomerat pertama di Asia Tenggara yang menyaingi perusahaan Eropa, terutama lewat gula.",
      date: "1863", sources: ["https://en.wikipedia.org/wiki/Kian_Gwan"],
      facts: [
        "Didirikan Oei Tjie Sien di Semarang, awalnya berdagang karet, kopi, dan gambir.",
        "Di tangan putranya, Oei Tiong Ham, berkembang menjadi konglomerat gula raksasa."
      ]
    },
    {
      title: "Oei Tiong Ham Concern disita negara", checked: true, region: "indonesia", field: "bisnis",
      context: "Setelah nasionalisasi perusahaan Belanda, pemerintah Sukarno juga menyasar konglomerat warisan kolonial. Ahli waris Oei Tiong Ham kalah di pengadilan ekonomi dan asetnya menjadi milik negara, termasuk pabrik gula yang kini dikelola BUMN.",
      date: "1961", sources: ["https://tirto.id/jejak-langkah-sang-raja-gula-dari-semarang-hCQU"],
      facts: [
        "Di tengah gelombang nasionalisasi, seluruh aset OTHC di Indonesia disita lewat putusan pengadilan.",
        "Cabang-cabang Kian Gwan di luar negeri tetap bertahan di bawah keturunan Oei."
      ]
    },
    {
      title: "Indomie pertama diproduksi", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Indofood didirikan", "Setelah mengambil alih Indomie, Salim menyatukan bisnis mi instannya di Indofood."]],
      context: "Mi instan ditemukan di Jepang tahun 1958 dan masuk Indonesia awal 1970-an, saat tepung terigu mulai melimpah dari Bogasari. Indomie dari Sanmaru Food kemudian dibeli Salim dan menjadi merek mi instan terbesar dunia.",
      date: "1972-06", sources: ["https://en.wikipedia.org/wiki/Indomie", "https://tirto.id/berkat-om-liem-kita-semua-jadi-pelahap-indomie-cExq", "https://en.wikipedia.org/wiki/Sarimi"],
      facts: [
        "Dibuat PT Sanmaru Food Manufacturing, bukan Salim; namanya singkatan dari Indonesia mie.",
        "Salim masuk lewat Sarimi (sumber berbeda: 1977 atau 1982), lalu sejak 1984 bermitra dengan pemilik Indomie dan akhirnya mengambil alihnya.",
        "Kini diproduksi miliaran bungkus per tahun dan dijual di lebih dari 100 negara."
      ]
    },
    {
      title: "Krisis utang Pertamina", checked: true, region: "indonesia", field: "bisnis",
      context: "Pertamina di bawah Ibnu Sutowo memakai uang minyak untuk ekspansi ke banyak bisnis di luar minyak dengan pinjaman jangka pendek. Saat tidak sanggup bayar, negara harus menanggung utangnya, menjadi pelajaran besar tentang BUMN yang tak diawasi.",
      effects: [["Harga minyak anjlok 1986", "Ketergantungan anggaran pada minyak membuat Indonesia rentan saat harga jatuh."]],
      date: "1975", sources: ["https://en.wikipedia.org/wiki/Ibnu_Sutowo"],
      facts: [
        "Di bawah Ibnu Sutowo, Pertamina menumpuk utang sekitar US$10,5 miliar, kira-kira 30% PDB Indonesia saat itu.",
        "Negara hampir bangkrut karenanya; Ibnu Sutowo dicopot tahun 1976."
      ]
    },
    {
      title: "Toko Indomaret pertama dibuka", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Alfa Minimart pertama dibuka", "Indomaret membuktikan pasar minimarket di Indonesia; jaringan Alfa menyusul sebagai pesaing utamanya."]],
      context: "Akhir 1980-an orang kota mulai berbelanja di toko modern. Salim membuka Indomaret untuk menyalurkan produk-produk Indofood, lalu menyebarkannya ke seluruh Indonesia.",
      date: "1988-06", sources: ["https://en.wikipedia.org/wiki/Indomaret"],
      facts: [
        "Toko pertamanya di Ancol, Jakarta Utara; awalnya untuk melayani karyawan Grup Salim.",
        "Kini jaringan minimarket terbesar di Indonesia, dengan lebih dari 20 ribu gerai."
      ]
    },
    {
      title: "Paket Oktober 1988 (Pakto 88)", checked: true, region: "indonesia", field: "bisnis",
      context: "Setelah harga minyak jatuh, pemerintah perlu menggerakkan tabungan masyarakat lewat bank. Pakto 88 membuat bank sangat mudah didirikan, memicu ledakan bank milik grup usaha yang banyak di antaranya runtuh pada 1997.",
      effects: [["Skandal valas Bank Duta", "Bank-bank yang tumbuh cepat setelah deregulasi bebas berspekulasi valuta asing."], ["Gebrakan Sumarlin: uang ketat 1991", "Kredit tumbuh terlalu cepat setelah deregulasi dan ekonomi kepanasan."], ["Bank Summa dilikuidasi", "Bank Summa termasuk bank yang tumbuh agresif dengan kredit properti setelah izin dan aturan bank dilonggarkan."], ["Bhakti Investama didirikan", "Deregulasi pasar modal melahirkan banyak perusahaan efek, termasuk Bhakti milik Hary Tanoesoedibjo."], ["Tempo Scan Pacific melantai di bursa", "Pasar modal yang dibuka lebar mendorong perusahaan keluarga mencari dana di bursa."], ["IPO Gudang Garam", "Deregulasi pasar modal dan perbankan memicu gelombang IPO 1989–1990."], ["Lippo Bank lahir", "Izin bank baru dipermudah, Grup Lippo menggabungkan dan membesarkan banknya."], ["Bank Mayapada didirikan", "Cukup dengan modal Rp10 miliar, banyak pengusaha mendirikan bank sendiri."], ["16 bank dilikuidasi", "Bank baru menjamur tanpa pengawasan ketat, banyak yang tumbang saat krisis."]],
      date: "1988-10-27", sources: ["https://infobanknews.com/pakto-88-perbankan-solusi-orde-baru-mendongkrak-perekonomian-ri/"],
      facts: [
        "Deregulasi yang membuat mendirikan bank jadi sangat mudah.",
        "Jumlah bank umum melonjak dari sekitar 110 menjadi 240 dalam enam tahun; banyak di antaranya milik konglomerat dan ambruk saat krisis 1997–1998."
      ]
    },
    {
      title: "Mobil nasional Timor", checked: true, region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Timor_Putra_Nasional"],
      who: ["Soeharto"],
      effects: [["WTO memutus sengketa mobil nasional", "Fasilitas bebas pajak untuk satu merek digugat negara-negara produsen mobil."], ["Soeharto menandatangani kesepakatan IMF", "Fasilitas istimewa Timor menjadi salah satu monopoli yang wajib dicabut dalam kesepakatan IMF."]],
      context: "Soeharto ingin Indonesia punya mobil nasional, tapi proyeknya diberikan kepada putranya, Tommy, dengan pembebasan pajak. Jepang dan Amerika menggugat ke WTO, dan IMF mencabut fasilitas itu saat krisis.",
      date: "1996", note: "Bulan pastinya belum dicek.",
      facts: [
        "Tommy Soeharto mendapat hak membuat mobil nasional bebas bea masuk dan pajak barang mewah lewat PT Timor Putra Nasional.",
        "Mobilnya sebenarnya Kia Sephia dari Korea Selatan; Jepang, AS, dan Uni Eropa menggugatnya ke WTO dan menang."
      ]
    },
    {
      title: "16 bank dilikuidasi", checked: true, region: "indonesia", field: "bisnis",
      context: "Ini langkah pertama program IMF untuk membersihkan bank sakit. Karena tidak ada penjaminan simpanan, nasabah panik menarik uang dari bank lain, dan krisis justru membesar.",
      effects: [["Bank Indonesia mengucurkan BLBI", "Penutupan bank tanpa jaminan memicu rush; bank-bank kehabisan uang tunai dan BI menalanginya."], ["LPS mulai menjamin simpanan", "Rush akibat bank ditutup tanpa penjaminan menjadi alasan lahirnya penjaminan simpanan."], ["Kerusuhan Mei 1998 dan BCA diambil alih negara", "Penutupan bank tanpa penjaminan memicu rush ke bank lain, termasuk BCA."]],
      date: "1997-11-01", sources: ["https://www.asia-pacific-solidarity.net/news/1997-11-01/indonesia-launches-imf-reforms-closes-16-problem-banks.html"],
      facts: [
        "Bagian dari paket IMF; di antaranya Bank Andromeda milik Bambang Trihatmodjo, putra Soeharto.",
        "Penutupan mendadak ini memicu kepanikan nasabah dan rush ke bank-bank lain.",
        "Selama krisis, Bank Indonesia mengucurkan BLBI sekitar Rp144,5 triliun ke 48 bank."
      ]
    },
    {
      title: "Skandal cessie Bank Bali", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Djoko Tjandra ditangkap", "Djoko Tjandra buron sejak 2009 setelah dihukum dalam kasus cessie Bank Bali."]],
      context: "Di tengah penyelamatan bank, tagihan Bank Bali kepada bank yang dikelola BPPN dicairkan lewat perantara yang terkait partai penguasa. Skandal ini mengguncang pemerintahan Habibie menjelang pemilu 1999.",
      date: "1999-01", sources: ["https://nasional.kontan.co.id/news/apa-itu-cessie-yang-sering-disebut-sebut-dalam-kasus-penangkapan-djoko-tjandra"],
      facts: [
        "PT Era Giat Prima milik Djoko Tjandra menagih piutang Bank Bali ke BPPN lewat pengalihan hak tagih (cessie); kerugian negara sekitar Rp904 miliar.",
        "Djoko Tjandra kabur ke luar negeri tahun 2009 setelah divonis Mahkamah Agung."
      ]
    },
    {
      title: "Bank Century diselamatkan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["OJK dibentuk", "Kegagalan pengawasan dalam kasus Century mendorong lahirnya pengawas tunggal."]],
      context: "Di tengah krisis keuangan global, pemerintah khawatir kebangkrutan satu bank memicu kepanikan. Biaya penyelamatan membengkak dan berujung skandal politik yang panjang.",
      date: "2008-11-21", sources: ["https://www.thejakartapost.com/news/2013/12/31/comments-state-lost-rp-7t-bank-century"],
      facts: [
        "Pemerintah menyuntik Bank Century sekitar Rp6,7 triliun, jauh di atas perkiraan awal Rp632 miliar.",
        "Pemiliknya, Robert Tantular, dipenjara; kasus ini jadi skandal politik panjang di DPR."
      ]
    },
    {
      title: "Suap perizinan Meikarta", checked: true, region: "indonesia", field: "bisnis",
      who: ["James Riady"],
      context: "Lippo membangun kota baru Meikarta dengan promosi besar-besaran sebelum izinnya lengkap. Kasus suap ke pejabat Bekasi menyeret petinggi Lippo dan mempertanyakan proyek raksasa itu.",
      date: "2018-10", sources: ["https://katadata.co.id/berita/nasional/5e9a503b396ea/meikarta-case-leading-to-corporate-crime", "https://ekonomi.bisnis.com/read/20260210/47/1951810/pengadaan-lahan-rusun-subsidi-meikarta-tanpa-apbn-maruarar-hibah-dari-lippo", "https://ekonomi.bisnis.com/read/20260223/47/1954982/maruarar-proyek-rusun-subsidi-meikarta-mulai-konstruksi-8-maret"],
      facts: [
        "KPK menangkap Bupati Bekasi dan Direktur Operasional Lippo Group, Billy Sindoro, terkait suap izin kota baru Meikarta milik Lippo.",
        "Proyek yang dipromosikan besar-besaran itu tersendat; tahun 2026 Lippo menghibahkan sebagian lahannya ke negara untuk rusun bersubsidi, yang mulai dibangun Maret 2026."
      ]
    },
    {
      title: "Indonesia ambil alih 51% saham Freeport", checked: true, region: "indonesia", field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Grasberg_mine"],
      who: ["Joko Widodo"],
      context: "Selama puluhan tahun pemerintah hanya memegang saham kecil di tambang Grasberg. Lewat holding BUMN tambang, Inalum, negara akhirnya menjadi pemegang saham mayoritas.",
      date: "2018-12-21", note: "Tanggal belum dicek.",
      facts: [
        "Lewat BUMN tambang Inalum, Indonesia membayar sekitar US$3,85 miliar untuk menjadi pemegang saham mayoritas tambang Grasberg di Papua.",
        "Grasberg adalah salah satu tambang emas dan tembaga terbesar di dunia."
      ]
    },
    {
      title: "Djoko Tjandra ditangkap", checked: true, region: "indonesia", field: "bisnis",
      context: "Buronan kasus cessie Bank Bali itu ternyata bisa keluar-masuk Indonesia dengan bantuan aparat. Penangkapannya membongkar jaringan suap di kepolisian dan kejaksaan.",
      date: "2020-07-30", sources: ["https://kabar24.bisnis.com/read/20200731/16/1273419/kisah-djoko-tjandra-buron-11-tahun-akhirnya-ditangkap-pada-malam-takbir-iduladha"],
      facts: [
        "Ditangkap di Kuala Lumpur pada malam takbir Iduladha, setelah 11 tahun buron.",
        "Kasus pelariannya menyeret seorang jaksa dan dua jenderal polisi."
      ]
    },
    {
      title: "Vonis skandal Jiwasraya", checked: true, region: "indonesia", field: "bisnis",
      context: "Asuransi milik negara itu menginvestasikan dana nasabah ke saham-saham 'gorengan'. Kerugian negara sekitar Rp16,8 triliun membuat para pelaku divonis berat, termasuk hukuman seumur hidup.",
      date: "2020-10", sources: ["https://www.kompas.id/baca/english/2020/10/27/largest-payback-in-corruption-case"],
      facts: [
        "Asuransi milik negara Jiwasraya gagal bayar polis karena investasinya dimainkan di saham-saham gorengan.",
        "Benny Tjokrosaputro dan Heru Hidayat divonis penjara seumur hidup dan diwajibkan membayar ganti rugi Rp6 triliun dan Rp10,7 triliun."
      ]
    },
    {
      title: "Gojek dan Tokopedia merger menjadi GoTo", checked: true, region: "indonesia", field: "bisnis",
      effects: [["IPO GoTo", "Perusahaan hasil merger melantai di BEI kurang dari setahun kemudian."]],
      context: "Dua startup terbesar Indonesia sama-sama butuh skala untuk bersaing dengan Grab dan Shopee dan untuk melantai di bursa. Penggabungan ini melahirkan grup teknologi terbesar di Indonesia.",
      date: "2021-05-17", sources: ["https://techcrunch.com/2021/05/16/gojek-and-tokopedia-merge-to-form-goto-group"],
      facts: [
        "Merger dua decacorn Indonesia, bernilai sekitar US$18 miliar; perusahaan internet terbesar di Indonesia.",
        "Gojek didirikan Nadiem Makarim; Tokopedia didirikan William Tanuwijaya."
      ]
    },
    {
      title: "IPO Bukalapak", checked: true, region: "indonesia", field: "bisnis",
      context: "Startup Indonesia untuk pertama kalinya melantai di bursa dalam negeri dengan nilai jumbo. IPO ini dirayakan sebagai tonggak ekonomi digital, tapi sahamnya kemudian jatuh jauh di bawah harga perdana.",
      date: "2021-08-06", sources: ["https://en.wikipedia.org/wiki/Bukalapak"],
      facts: ["Menghimpun Rp21,9 triliun (US$1,5 miliar), IPO terbesar di Bursa Efek Indonesia saat itu."]
    },
    {
      title: "IPO GoTo", checked: true, region: "indonesia", field: "bisnis",
      context: "IPO terbesar di bursa Indonesia saat itu terjadi tepat ketika suku bunga dunia mulai naik. Investor yang masuk di harga perdana mengalami kerugian besar dalam setahun.",
      date: "2022-04-11", sources: ["https://www.thejakartapost.com/business/2022/04/11/indonesia-tech-giant-goto-soars-on-market-debut"],
      facts: ["Salah satu IPO terbesar di Asia tahun itu; setelahnya harga sahamnya terus anjlok jauh di bawah harga perdana."]
    },
    {
      title: "Sritex dinyatakan pailit", checked: true, region: "indonesia", field: "bisnis",
      context: "Sritex pernah menjadi produsen tekstil terbesar di Asia Tenggara dan pemasok seragam militer dunia. Utang besar, pandemi, dan banjir tekstil impor membuatnya runtuh dan puluhan ribu pekerja kehilangan pekerjaan.",
      date: "2024-10-21", sources: ["https://ekonomi.bisnis.com/read/20250301/257/1843650/perjalanan-sritex-raksasa-tekstil-sejak-orde-baru-yang-kini-pailit"],
      facts: [
        "Pengadilan Niaga Semarang memailitkan raksasa tekstil asal Sukoharjo itu; utangnya sekitar Rp29,8 triliun.",
        "Pabriknya tutup total 1 Maret 2025, dan lebih dari 10 ribu pekerja terkena PHK."
      ]
    },
    {
      title: "Heboh pagar laut Tangerang", checked: true, region: "indonesia", field: "bisnis",
      who: ["Aguan"],
      context: "Pagar bambu sepanjang 30 kilometer muncul di laut utara Tangerang, dekat proyek properti PIK 2. Terungkap ada sertifikat tanah di atas laut, memicu pertanyaan soal mafia tanah dan proyek strategis nasional.",
      date: "2025-01-09", sources: ["https://kabar24.bisnis.com/read/20250131/16/1835780/abraham-samad-cs-laporkan-proyek-pik-2-ke-kpk"],
      facts: [
        "KKP menyegel pagar bambu sepanjang 30 km di laut Tangerang, yang ternyata punya sertifikat HGB dan hak milik.",
        "Kasus ini menyorot proyek PIK 2 milik Agung Sedayu (Aguan) dan Salim; status Proyek Strategis Nasional PIK 2 dicabut pada September 2025."
      ]
    },
    {
      title: "Bursa efek pertama dibuka di Batavia", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Bursa Efek Jakarta diaktifkan kembali", "Bursa kolonial yang tutup karena perang dan nasionalisasi dihidupkan lagi oleh Orde Baru."]],
      context: "Perusahaan perkebunan dan tambang Belanda butuh modal, sementara investor di Hindia ingin memperdagangkan saham tanpa harus ke Amsterdam. Bursa ini sempat tutup karena dua perang dunia dan baru benar-benar hidup lagi pada 1977.",
      date: "1912-12", sources: ["https://en.wikipedia.org/wiki/Indonesia_Stock_Exchange"],
      facts: ["Didirikan pemerintah kolonial Belanda, terutama untuk saham perusahaan perkebunan.", "Sempat tutup saat Perang Dunia dan vakum total 1956 sampai 1977."]
    },
    {
      title: "Kalbe Farma didirikan", checked: true, region: "indonesia", field: "bisnis",
      who: ["Boenjamin Setiawan"],
      context: "Pertengahan 1960-an obat-obatan langka dan mahal karena krisis devisa. Enam bersaudara keluarga Boenjamin Setiawan memulai pabrik obat di garasi rumah di Jakarta.",
      date: "1966", sources: ["https://market.bisnis.com/read/20230404/192/1643767/mengenang-boenjamin-setiawan-dokter-terkaya-pendiri-kalbe-farma-klbf"],
      facts: ["Dimulai dari garasi rumah oleh dr. Boenjamin Setiawan dan saudara-saudaranya; kini perusahaan farmasi terbesar yang tercatat di bursa Indonesia."]
    },
    {
      title: "Bursa Efek Jakarta diaktifkan kembali", checked: true, region: "indonesia", field: "bisnis",
      effects: [["BEJ dan BES bergabung menjadi BEI", "Bursa Jakarta yang makin besar akhirnya menyatu dengan bursa Surabaya."]],
      who: ["Soeharto"],
      context: "Orde Baru ingin perusahaan menarik dana dari publik, bukan hanya dari bank dan pemerintah. Namun selama satu dekade hanya segelintir perusahaan yang melantai, sampai deregulasi 1987–1988.",
      date: "1977-08-10", sources: ["https://market.bisnis.com/read/20240811/192/1789837/jejak-semen-cibinong-smcb-menandai-47-tahun-pasar-modal-indonesia"],
      facts: ["Diresmikan Presiden Soeharto di bawah Bapepam; emiten pertamanya PT Semen Cibinong (SMCB).", "Sepuluh tahun pertama sangat sepi: hanya 24 emiten sampai 1987, sebelum Pakto 88 dan deregulasi."]
    },
    {
      title: "RCTI, TV swasta pertama, diresmikan", checked: true, region: "indonesia", field: "bisnis",
      who: ["Peter Sondakh", "Soeharto"],
      context: "Selama puluhan tahun hanya TVRI milik negara yang boleh siaran. Izin TV swasta pertama jatuh ke perusahaan yang terkait keluarga Cendana, menandai awal industri media komersial di Indonesia.",
      date: "1989-08-24", sources: ["https://en.wikipedia.org/wiki/RCTI", "https://voi.id/en/amp/203778"],
      facts: ["Diresmikan Presiden Soeharto; awalnya siaran berbayar pakai dekoder.", "Pendirinya antara lain Bambang Trihatmodjo (Bimantara) dan Peter Sondakh (Rajawali); kini milik MNC Hary Tanoesoedibjo."]
    },
    {
      title: "Alfa Toko Gudang Rabat berdiri", checked: true, region: "indonesia", field: "bisnis",
      who: ["Djoko Susanto", "Putera Sampoerna"],
      effects: [["Alfa Minimart pertama dibuka", "Jaringan Alfa beralih dari gudang rabat ke minimarket."]],
      context: "Djoko Susanto sudah lama berdagang dan menjadi mitra Sampoerna. Bersama Sampoerna ia mendirikan Alfa, yang kelak berkembang menjadi Alfamart, pesaing utama Indomaret.",
      date: "1989-08-27", sources: ["https://www.fortuneidn.com/business/siapa-pemilik-alfamart-d7w02-00-fykp7-5x21rm"],
      facts: ["Didirikan Djoko Susanto dan Putera Sampoerna; minimarket Alfa muncul 1999 dan berganti nama jadi Alfamart 2002.", "Kini PT Sumber Alfaria Trijaya Tbk (AMRT) dengan lebih dari 20 ribu gerai."]
    },
    {
      title: "Wilmar didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Larangan ekspor minyak goreng dan CPO", "Wilmar termasuk eksportir yang kemudian dihukum dalam kasus izin ekspor CPO."]],
      context: "Pasar minyak sawit dunia tumbuh cepat dan Indonesia serta Malaysia menjadi produsen terbesarnya. Martua Sitorus dan Kuok Khoon Hong mendirikan Wilmar, kelak pedagang sawit terbesar di dunia.",
      date: "1991-04-01", sources: ["https://en.wikipedia.org/wiki/Wilmar_International"],
      facts: ["Didirikan di Singapura oleh Kuok Khoon Hong (keponakan Robert Kuok) dan Martua Sitorus asal Pematangsiantar.", "Nama Wilmar gabungan nama depan pendirinya: WILliam (Kuok) dan MARtua."]
    },
    {
      title: "Indosat dijual ke STT Singapura", checked: true, region: "indonesia", field: "bisnis",
      context: "Pemerintah membutuhkan dana untuk menutup defisit APBN pascakrisis. Penjualan Indosat ke perusahaan milik negara Singapura menuai kritik, dan sahamnya kemudian berpindah lagi ke Qatar.",
      date: "2002-12-15", sources: ["https://www.temasek.com.sg/content/dam/temasek-corporate/news-and-views/news/files/kppu_timeline_09may.pdf"],
      facts: ["Pemerintah menjual 41,94% saham Indosat ke ST Telemedia (anak Temasek) lewat tender dua putaran.", "Divestasi era Megawati ini jadi salah satu privatisasi BUMN paling kontroversial."]
    },
    {
      title: "Tokopedia didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Gojek dan Tokopedia merger menjadi GoTo", "Tokopedia menjadi separuh dari GoTo."]],
      context: "Akses internet mulai meluas, tapi belanja daring masih jarang dan orang tidak percaya transaksi. Tokopedia berdiri sebagai pasar daring yang menjamin pembayaran, didanai awal oleh Indonusa milik Victor Fungkong.",
      date: "2009", sources: ["https://en.wikipedia.org/wiki/Tokopedia"],
      facts: ["Didirikan William Tanuwijaya dan Leontinus Alpha Edison.", "Tanggal 17 Agustus 2017 menerima investasi 1,1 miliar dolar AS dari Alibaba."]
    },
    {
      title: "Gojek didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["QRIS diluncurkan", "Dompet digital seperti GoPay dan OVO menjamur, masing-masing dengan kode QR sendiri."], ["Gojek dan Tokopedia merger menjadi GoTo", "Gojek menjadi separuh dari GoTo."]],
      context: "Ojek pangkalan adalah transportasi andalan kota yang macet tapi sulit dipesan. Gojek mulai dari layanan telepon, lalu meledak setelah meluncurkan aplikasi tahun 2015.",
      date: "2010", sources: ["https://en.wikipedia.org/wiki/GoTo_(Indonesian_company)"],
      facts: ["Dimulai Nadiem Makarim sebagai call center ojek; aplikasinya baru meluncur 2015.", "Nadiem kemudian jadi Mendikbud (2019)."]
    },
    {
      title: "Bukalapak didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["IPO Bukalapak", "Sebelas tahun setelah berdiri, Bukalapak menjadi unicorn pertama yang melantai di BEI."]],
      context: "Akses internet mulai meluas dan pedagang kecil butuh tempat berjualan daring. Bukalapak lahir sebagai pasar daring untuk UMKM dan kelak didukung Emtek.",
      date: "2010", sources: ["https://en.wikipedia.org/wiki/Bukalapak"],
      facts: ["Didirikan Achmad Zaky, Nugroho Heru Cahyono, dan Fajrin Rasyid di sebuah kamar kos, sebagai marketplace untuk UMKM."]
    },
    {
      title: "Traveloka didirikan", checked: true, region: "indonesia", field: "bisnis",
      context: "Pemesanan tiket pesawat saat itu masih lewat agen atau situs maskapai masing-masing. Traveloka menyatukannya dalam satu aplikasi dan menjadi unicorn perjalanan terbesar di Asia Tenggara.",
      date: "2012", sources: ["https://en.wikipedia.org/wiki/Traveloka"],
      facts: ["Didirikan Ferry Unardi bersama dua temannya; menyandang status unicorn sejak Juli 2017."]
    },
    {
      title: "Danantara diluncurkan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Ray Dalio diumumkan sebagai penasihat Danantara", "Dana raksasa baru ini mencari nama besar dunia untuk meyakinkan investor."]],
      who: ["Prabowo Subianto", "Ray Dalio"],
      context: "Presiden Prabowo ingin BUMN dikelola satu holding investasi agar dividennya bisa dipakai untuk proyek besar. Danantara meniru pola Temasek di Singapura dan mengelola aset ratusan miliar dolar.",
      date: "2025-02-24", sources: ["https://setkab.go.id/presiden-prabowo-luncurkan-danantara-wujud-komitmen-pengelolaan-investasi-berkelanjutan/"],
      facts: ["Presiden Prabowo meluncurkan Badan Pengelola Investasi Daya Anagata Nusantara di Istana, didampingi Jokowi dan SBY.", "Sovereign wealth fund yang menyatukan aset BUMN strategis; diatur PP Nomor 10 Tahun 2025."]
    },
    {
      title: "Indocement didirikan", checked: true, region: "indonesia", field: "bisnis",
      who: ["Sudono Salim"],
      context: "Pembangunan besar-besaran era bonanza minyak butuh semen dalam jumlah besar. Salim dan rekan-rekannya membangun pabrik di Citeureup, yang kemudian menjadi produsen semen terbesar di Indonesia.",
      date: "1975", sources: ["https://www.indocement.co.id/media/post/lowres-ebook-hut-50th-indocement-20250728.pdf", "https://en.wikipedia.org/wiki/Gang_of_Four_(Indonesia)"],
      facts: [
        "Dirintis 'Gang of Four': Liem Sioe Liong, Djuhar Sutanto, Sudwikatmono, dan Ibrahim Risjad, awalnya bernama PT Distinct Indonesia Cement Enterprise.",
        "Pabriknya di Citeureup, Bogor, kemudian jadi kompleks semen terbesar di Indonesia."
      ]
    },
    {
      title: "Mochtar Riady memimpin BCA", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Mochtar Riady keluar dari BCA", "Setelah 16 tahun membesarkan BCA, Mochtar memilih fokus ke banknya sendiri."]],
      who: ["Mochtar Riady", "Sudono Salim"],
      context: "Liem Sioe Liong punya bank tapi butuh bankir profesional untuk membesarkannya. Mochtar Riady, yang sudah sukses di Panin, menjadikan BCA bank swasta terbesar dalam 15 tahun.",
      date: "1975", sources: ["https://insight.kontan.co.id/news/mochtar-riady-ada-teman-teman-menantang-saya-1"],
      facts: [
        "Liem Sioe Liong merekrut Mochtar dari Bank Panin; di tangannya BCA tumbuh dari bank kecil jadi bank swasta terbesar.",
        "Mochtar memimpin BCA sampai 1991."
      ]
    },
    {
      title: "First Pacific didirikan di Hong Kong", checked: true, region: "indonesia", field: "bisnis",
      who: ["Sudono Salim", "Anthony Salim"],
      context: "Konglomerat Tionghoa-Indonesia mulai menyebar aset ke luar negeri untuk mengurangi risiko politik di dalam negeri. First Pacific menjadi kendaraan Salim yang terbukti penting saat krisis 1998.",
      date: "1981", sources: ["https://en.wikipedia.org/wiki/First_Pacific", "https://www.encyclopedia.com/books/politics-and-business-magazines/first-pacific-company-limited"],
      facts: [
        "Kendaraan Salim untuk berinvestasi ke luar negeri, dengan Manuel V. Pangilinan dari Filipina sebagai pengelola.",
        "Kini memegang Indofood, PLDT, dan Metro Pacific; Anthony Salim jadi ketuanya sejak 2003."
      ]
    },
    {
      title: "Mochtar Riady membeli Bank Perniagaan Indonesia", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Lippo Bank lahir", "Bank Perniagaan menjadi inti Lippo Bank."]],
      who: ["Mochtar Riady"],
      context: "Sambil memimpin BCA, Mochtar Riady mulai membangun bank miliknya sendiri. Bank ini kemudian digabung menjadi Lippo Bank, cikal bakal Grup Lippo.",
      date: "1981", sources: ["https://insight.kontan.co.id/news/mochtar-riady-ada-teman-teman-menantang-saya-1"],
      facts: [
        "Mochtar membeli 49% saham bank milik Hasjim Ning, sambil tetap memimpin BCA."
      ]
    },
    {
      title: "Lippo Bank lahir", checked: true, region: "indonesia", field: "bisnis",
      effects: [["James Riady mengaku bersalah soal dana kampanye AS", "Grup Lippo yang membesar juga punya bank di Amerika; dari jaringan itu mengalir sumbangan ilegal ke kampanye Partai Demokrat."]],
      who: ["Mochtar Riady", "James Riady"],
      context: "Pakto 88 membuka keran pendirian bank. Mochtar Riady menggabungkan Bank Perniagaan Indonesia dan Bank Umum Asia menjadi Lippo Bank, pusat grup Lippo.",
      date: "1989-03", sources: ["https://en.wikipedia.org/wiki/Lippo_Group", "https://www.merdeka.com/uang/mochtar-riady-sang-penyelamat-bank.html"],
      facts: [
        "Bank Perniagaan Indonesia digabung dengan Bank Umum Asia dan berganti nama menjadi Lippo Bank.",
        "Tahun 2008 Lippo Bank dilebur ke CIMB Niaga."
      ]
    },
    {
      title: "Mochtar Riady keluar dari BCA", checked: true, region: "indonesia", field: "bisnis",
      who: ["Mochtar Riady"],
      context: "Setelah 16 tahun membesarkan BCA, Mochtar Riady memilih fokus pada grupnya sendiri, Lippo. Kepergiannya terjadi di puncak ekspansi perbankan pasca-Pakto 88.",
      date: "1991", sources: ["https://voi.id/en/amp/139552"],
      facts: [
        "Setelah 16 tahun, Mochtar mundur dan fokus membesarkan Lippo Group: bank, properti (Lippo Karawaci), rumah sakit Siloam, sampai ritel."
      ]
    },
    {
      title: "Keluarga Soeryadjaya melepas Astra", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Bank Summa dilikuidasi", "Penjualan saham Astra tak cukup menyelamatkan Bank Summa, yang tetap ditutup pada Desember 1992."], ["Cycle & Carriage menguasai Astra", "Para pemilik baru Astra ikut terpukul krisis 1998, dan saham mereka berakhir di BPPN."]],
      who: ["William Soeryadjaya", "Edwin Soeryadjaya", "Prajogo Pangestu"],
      context: "Bank Summa milik putra William Soeryadjaya terlilit kredit macet. Untuk menanggung utangnya, keluarga itu menjual saham Astra, perusahaan yang mereka bangun.",
      date: "1992", sources: ["https://en.wikipedia.org/wiki/William_Soeryadjaya", "https://www.viva.co.id/arsip/141400-lepanya-astra-dari-om-willem?page=all"],
      facts: [
        "William Soeryadjaya menjual sebagian besar saham keluarga (dulu sekitar 82%) demi menanggung utang Bank Summa milik putranya, Edward.",
        "Astra lalu dipegang konsorsium pengusaha, termasuk Prajogo Pangestu dan Salim."
      ]
    },
    {
      title: "Cycle & Carriage menguasai Astra", checked: true, region: "indonesia", field: "bisnis",
      context: "Astra disita BPPN dari para debitur, lalu dijual untuk menutup biaya krisis. Pembelinya adalah grup Jardine dari Hong Kong lewat Cycle & Carriage, sehingga Astra kini dikendalikan asing.",
      date: "2000-03", sources: ["https://www.avcj.com/avcj/analysis/53642/indonesia-case-study-astra-international", "https://www.scmp.com/article/311966/astra-buy-puts-jardines-back-asia-prowl"],
      note: "Tanggal pasti pengumuman pemenang belum ketemu; sekitar akhir Maret 2000.",
      facts: [
        "Konsorsium pimpinan Cycle & Carriage (grup Jardine) memenangi tender BPPN atas sekitar 40% saham Astra senilai kira-kira 506 juta dolar AS.",
        "Kini Jardine Cycle & Carriage memegang lebih dari 50% Astra."
      ]
    },
    {
      title: "Trans TV mengudara resmi", checked: true, region: "indonesia", field: "bisnis",
      effects: [["CT Corp membeli detik.com", "Setelah televisi, Chairul Tanjung memperluas medianya ke portal berita daring."]],
      who: ["Chairul Tanjung"],
      context: "Era Reformasi membuka izin siaran untuk pemain baru. Chairul Tanjung masuk ke media lewat Trans TV, yang kemudian membesar menjadi Trans Media.",
      date: "2001-12-15", sources: ["https://en.wikipedia.org/wiki/Trans_TV"],
      facts: [
        "Televisi milik Chairul Tanjung (Para Group) mulai siaran nasional pukul 18.30 WIB, setelah uji coba sejak Oktober 2001.",
        "Tahun 2006 Para Group membeli TV7 dari Kompas Gramedia dan mengubahnya jadi Trans7."
      ]
    },
    {
      title: "Bakrie membeli Kaltim Prima Coal", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Bakrie dan Rothschild membentuk Bumi plc", "KPC milik Bumi Resources menjadi aset utama yang ditawarkan kepada Rothschild."]],
      who: ["Aburizal Bakrie"],
      context: "Harga batu bara mulai naik karena permintaan Tiongkok. Grup Bakrie membeli tambang besar di Kalimantan Timur dari BP dan Rio Tinto, yang menjadi pondasi Bumi Resources.",
      date: "2003-07-21", sources: ["https://www.petromindo.com/news/article/press-release-bp-completes-sale-of-kpc-stake-to-bumi-resources"],
      facts: [
        "BP dan Rio Tinto menjual masing-masing 50% saham KPC ke Bumi Resources milik Bakrie, senilai 500 juta dolar AS termasuk utang.",
        "Transaksi rampung Oktober 2003; KPC di Sangatta jadi salah satu tambang batu bara terbesar di dunia."
      ]
    },
    {
      title: "Bakrie dan Rothschild membentuk Bumi plc", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Perseteruan Bakrie–Rothschild di Bumi plc", "Dua tahun setelah kongsi dibentuk, kedua pihak saling tuding."]],
      who: ["Aburizal Bakrie", "Nathaniel Rothschild"],
      context: "Grup Bakrie mencari modal internasional untuk bisnis batu baranya, sementara Nathaniel Rothschild ingin kendaraan investasi tambang. Kongsi ini berakhir dengan pertikaian pahit dan rugi besar.",
      date: "2010-11", sources: ["https://www.gem.wiki/Vallar_plc", "https://finance.detik.com/bursa-dan-valas/d-1764860/bakrie-dan-rothschild-perang-dingin"],
      facts: [
        "Vallar, perusahaan cangkang Nathaniel Rothschild di London, membeli 25% Bumi Resources dan 75% Berau Coal senilai 3 miliar dolar; namanya jadi Bumi plc (rampung April 2011).",
        "Dua tahun kemudian berubah jadi perseteruan sengit: Rothschild menuding penyimpangan dana, dan keluarga Bakrie akhirnya keluar dari Bumi plc."
      ]
    },
    {
      title: "Blibli didirikan", checked: true, region: "indonesia", field: "bisnis",
      context: "Grup Djarum lewat GDP Venture masuk ke ekonomi digital. Blibli mengambil jalan berbeda dari pasar daring lain: menjual barang resmi dari merek dan penjual terpilih.",
      date: "2011", sources: ["https://market.bisnis.com/read/20221018/192/1588711/profil-kusumo-martanto-orang-kepercayaan-djarum-di-blibli-beli", "https://en.wikipedia.org/wiki/Blibli"],
      facts: [
        "Unit e-commerce Djarum dengan modal awal 10 juta dolar AS, dipimpin Kusumo Martanto; Martin Hartono ikut mendirikan.",
        "Kemudian membeli tiket.com (2017) dan Ranch Market, lalu IPO dengan kode BELI pada 2022."
      ]
    },
    {
      title: "CT Corp membeli detik.com", checked: true, region: "indonesia", field: "bisnis",
      who: ["Chairul Tanjung"],
      context: "Media daring mulai menyaingi koran dan TV. Chairul Tanjung membeli portal berita terbesar Indonesia untuk melengkapi kerajaan medianya.",
      date: "2011-08-03", sources: ["https://en.wikipedia.org/wiki/Detik.com", "https://kabar24.bisnis.com/read/20110707/186/36618/budiono-darsono-jadi-miliarder-baru"],
      facts: [
        "Trans Corp milik Chairul Tanjung mengakuisisi PT Agranet Multicitra Siberkom, pengelola detik.com; nilainya disebut sekitar 60 juta dolar AS.",
        "Pendirinya, Budiono Darsono, mendadak jadi miliarder."
      ]
    },
    {
      title: "Djarum membeli Como 1907", checked: true, region: "indonesia", field: "bisnis",
      who: ["Michael Hartono", "Budi Hartono"],
      context: "Keluarga Hartono melebarkan investasi ke luar negeri dan ke olahraga. Klub kecil di tepi Danau Como dibawa naik ke Serie A dan kini dikenal di seluruh dunia.",
      date: "2019-04-04", sources: ["https://www.cnbcindonesia.com/news/20191101180438-4-112093/cerita-orang-terkaya-ri-yang-beli-klub-bola-demi-tanah-air"],
      facts: [
        "Lewat SENT Entertainment di London, keluarga Hartono membeli klub kasta bawah Italia Como 1907.",
        "Como kemudian promosi ke Serie A pada 2024."
      ]
    },
    {
      title: "Indofood membeli Pinehill", checked: true, region: "indonesia", field: "bisnis",
      who: ["Anthony Salim"],
      context: "Indofood ingin tumbuh di luar Indonesia, terutama di Afrika dan Timur Tengah yang gemar mi instan. Pinehill memiliki pabrik Indomie di negara-negara itu.",
      date: "2020-05-22", sources: ["https://www.thejakartapost.com/news/2020/02/13/indofood-cbp-plans-to-acquire-manufacturer-of-indomie-in-middle-east-africa", "https://market.bisnis.com/read/20200523/192/1244093/indofood-pinehill-dan-ambisi-jadi-raja-mi-instan-dunia"],
      facts: [
        "Indofood CBP meneken pembelian Pinehill, produsen Indomie di Timur Tengah dan Afrika, senilai 2,998 miliar dolar AS.",
        "Akuisisi terbesar Grup Salim dalam beberapa dekade; disetujui pemegang saham Agustus 2020."
      ]
    },
    {
      title: "IPO Barito Renewables (BREN)", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Prajogo Pangestu jadi orang terkaya Indonesia", "Harga saham BREN melonjak berlipat-lipat setelah IPO dan mendongkrak kekayaan Prajogo."]],
      who: ["Prajogo Pangestu"],
      context: "Energi panas bumi Indonesia termasuk terbesar dunia. Saham BREN milik Prajogo Pangestu naik berkali lipat setelah IPO, mengantar Prajogo menjadi orang terkaya Indonesia.",
      date: "2023-10-09", sources: ["https://market.bisnis.com/read/20231002/192/1699975/bren-pasang-harga-ipo-rp780-per-saham-potensi-raup-dana-rp31-triliun", "https://www.kompas.id/baca/english/2023/10/09/en-saham-bren-rajai-sektor-energi-terbarukan-di-bursa"],
      facts: [
        "Perusahaan panas bumi Prajogo Pangestu melantai dengan harga Rp780 per saham, meraup Rp3,13 triliun; penawarannya kelebihan permintaan 135 kali.",
        "Sahamnya meroket dan dalam beberapa hari kapitalisasinya tembus Rp200 triliun."
      ]
    },
    {
      title: "Wings didirikan di Surabaya", checked: true, region: "indonesia", field: "bisnis",
      who: ["Harjo Sutanto"],
      context: "Setelah kemerdekaan, barang konsumsi sehari-hari seperti sabun masih banyak diimpor. Wings mulai dari berjualan sabun di Surabaya dan kelak menjadi salah satu pesaing lokal terbesar Unilever di Indonesia.",
      date: "1948-09-21", sources: ["https://en.wikipedia.org/wiki/Wings_(Indonesian_company)", "https://industri.kontan.co.id/news/kisah-sukses-wings-grup-mulai-bisnis-jualan-sabun-dari-rumah-ke-rumah"],
      facts: [
        "Fa Wings didirikan Johannes Ferdinand Katuari dan Harjo Sutanto, berawal dari berjualan sabun.",
        "Kini produsen sabun colek Ekonomi, So Klin, Daia, Nuvo, sampai Mie Sedaap."
      ]
    },
    {
      title: "Gajah Tunggal didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["Sjamsul Nursalim jadi tersangka BLBI", "Gajah Tunggal menjadi inti kerajaan bisnis Sjamsul, yang juga memiliki BDNI, penerima BLBI terbesar."]],
      who: ["Sjamsul Nursalim"],
      context: "Tahun 1950-an pemerintah mendorong industri lokal untuk mengganti barang impor. Gajah Tunggal mulai dari ban sepeda dan becak, sebelum menjadi produsen ban terbesar di Asia Tenggara di bawah Sjamsul Nursalim.",
      date: "1951", sources: ["https://katadata.co.id/amp/berita/nasional/5e9a51884ab48/gurita-bisnis-sjamsul-nursalim-yang-jadi-tersangka-kpk", "https://www.idxchannel.com/inspirator/siapa-pemilik-gt-radial-sebuah-merek-ban-ternama-asal-indonesia"],
      facts: [
        "Berawal sebagai pembuat ban dalam dan ban luar sepeda; kini PT Gajah Tunggal Tbk, produsen ban terbesar di Asia Tenggara (GT Radial)."
      ]
    },
    {
      title: "Mayora didirikan", checked: true, region: "indonesia", field: "bisnis",
      who: ["Jogi Hendra Atmadja"],
      context: "Akhir 1970-an kelas menengah kota tumbuh dan pasar makanan kemasan berkembang. Jogi Hendra Atmadja memulai pabrik biskuit di Tangerang yang kemudian melahirkan Roma, Kopiko, dan Torabika.",
      date: "1977-02-17", sources: ["https://en.wikipedia.org/wiki/Mayora_Indah"],
      facts: [
        "Jogi Hendra Atmadja dan dua rekannya mendirikan PT Mayora Indah dengan pabrik pertama di Tangerang; produk awalnya biskuit Roma.",
        "Permen Kopiko kemudian jadi andalan ekspor, sampai disebut 'permen kopi dari Indonesia' di banyak negara."
      ]
    },
    {
      title: "Emtek didirikan", checked: true, region: "indonesia", field: "bisnis",
      who: ["Eddy Kusnadi Sariaatmadja"],
      context: "Awal 1980-an komputer pribadi mulai masuk Indonesia. Eddy Sariaatmadja memulai Emtek sebagai distributor komputer, yang kelak memiliki SCTV, Indosiar, dan Bukalapak.",
      date: "1983", sources: ["https://en.wikipedia.org/wiki/Emtek"],
      facts: [
        "Elang Mahkota Teknologi dimulai Eddy Kusnadi Sariaatmadja sebagai distributor komputer Compaq.",
        "Kemudian mengambil alih SCTV (2005) dan Indosiar (2011), dan kini dipimpin putranya, Alvin Sariaatmadja."
      ]
    },
    {
      title: "Rajawali didirikan", checked: true, region: "indonesia", field: "bisnis",
      effects: [["RCTI, TV swasta pertama, diresmikan", "Rajawali milik Peter Sondakh termasuk pendiri RCTI."], ["Bentoel dijual ke British American Tobacco", "Rajawali membeli Bentoel yang terpuruk, membenahinya, lalu menjualnya."]],
      who: ["Peter Sondakh"],
      context: "Peter Sondakh membangun Rajawali di era ketika izin dan kedekatan dengan pemerintah menentukan bisnis. Grup ini dikenal lihai membeli perusahaan, membesarkannya, lalu menjual dengan untung, seperti Bentoel.",
      date: "1984", sources: ["https://en.wikipedia.org/wiki/Rajawali_Corpora"],
      facts: [
        "Peter Sondakh mendirikan PT Rajawali Wira Bhakti Utama; portofolionya pernah mencakup RCTI, Bentoel, hotel, dan taksi Express."
      ]
    },
    {
      title: "Bentoel dijual ke British American Tobacco", checked: true, region: "indonesia", field: "bisnis",
      who: ["Peter Sondakh"],
      context: "Rajawali membeli Bentoel saat terpuruk, membenahinya, lalu menjualnya. Perusahaan rokok asing terus masuk ke pasar kretek Indonesia yang sangat besar.",
      date: "2009", sources: ["https://en.wikipedia.org/wiki/Rajawali_Corpora"],
      facts: [
        "Rajawali milik Peter Sondakh melepas mayoritas saham Bentoel, produsen rokok asal Malang, ke BAT."
      ]
    },
    {
      title: "Haji Isam membeli 30% saham Bayan", checked: true, region: "indonesia", field: "bisnis",
      who: ["Low Tuck Kwong"],
      context: "Bayan Resources adalah salah satu penambang batu bara paling menguntungkan di dunia. Pembelian oleh Haji Isam, pengusaha Kalimantan Selatan yang dekat dengan pemerintahan, menggeser peta kepemilikan batu bara Indonesia.",
      date: "2026-10-07", sources: ["https://market.bisnis.com/read/20261012/192/2011969/saham-dibeli-haji-isam-bayan-byan-pastikan-low-tuck-kwong-tetap-pengendali", "https://www.cnnindonesia.com/ekonomi/20260918105540-92-1405347/kronologi-haji-isam-caplok-saham-bayan-milik-low-tuck-kwong"],
      facts: [
        "PT Jhonlin Baratama milik Andi Syamsuddin Arsyad (Haji Isam) menuntaskan pembelian 30,25% saham Bayan dari Low Tuck Kwong dan putrinya, Elaine, senilai sekitar Rp26,1 triliun.",
        "Perjanjian diteken 16 September 2026; Bayan menyatakan pengendalian tidak berubah."
      ]
    },
    {
      title: "Ahli waris Michael Hartono menerima saham Dwimuria", checked: true, region: "indonesia", field: "bisnis",
      who: ["Michael Hartono", "Budi Hartono"],
      context: "Wafatnya Michael Hartono membuka pembagian warisan keluarga terkaya Indonesia. Dwimuria adalah perusahaan induk yang memegang saham pengendali BCA.",
      date: "2026-08-12", sources: ["https://www.bloomberg.com/news/articles/2026-08-12/four-heirs-of-indonesia-s-richest-family-inherit-3-billion-each", "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/08/12/four-heirs-of-indonesias-richest-family-inherit-us3bil-each"],
      facts: [
        "Saham 49% Michael di PT Dwimuria Investama Andalan, pengendali BCA, dibagi rata ke empat anaknya: masing-masing minimal 2,93 miliar dolar AS.",
        "Di saat yang sama, Victor Hartono (putra sulung Budi) resmi jadi CEO PT Djarum."
      ]
    },
    {
      title: "Black Death melanda Eropa", checked: true, region: "eropa", field: "ekonomi",
      context: "Wabah pes terbawa kapal dagang dari Laut Hitam ke pelabuhan Sisilia, lalu menyebar ke seluruh Eropa mengikuti jalur perdagangan dalam beberapa tahun.",
      date: "1347-10", approx: true, sources: ["https://en.wikipedia.org/wiki/Black_Death"],
      facts: [
        "Diperkirakan 30 sampai 60 persen penduduk Eropa meninggal antara 1347 dan 1351.",
        "Pekerja yang tersisa menjadi langka, sehingga upah buruh tani dan tukang naik tajam.",
        "Inggris membuat Statute of Labourers (1351) untuk menahan upah di tingkat sebelum wabah; aturan ini ikut menambah kemarahan yang meledak dalam Pemberontakan Petani 1381."
      ]
    },
    {
      title: "Kaum Luddite merusak mesin tenun", checked: true, region: "eropa", field: "ekonomi",
      context: "Penenun terampil di Inggris tengah dan utara kehilangan pekerjaan dan upah karena mesin yang bisa dijalankan pekerja murah. Di tengah harga pangan yang mahal akibat Perang Napoleon, mereka menghancurkan mesin di malam hari.",
      date: "1811-03", approx: true, sources: ["https://en.wikipedia.org/wiki/Luddite"],
      facts: [
        "Nama gerakan ini diambil dari Ned Ludd, tokoh yang mungkin hanya legenda.",
        "Pemerintah Inggris menjadikan perusakan mesin kejahatan yang bisa dihukum mati (1812) dan mengerahkan ribuan tentara.",
        "Gerakannya padam sekitar 1816, tapi kata 'Luddite' kini dipakai untuk siapa pun yang menolak teknologi baru."
      ]
    },
    {
      title: "Tarif Smoot-Hawley disahkan", checked: true, region: "amerika", field: "ekonomi",
      context: "Awalnya dirancang untuk melindungi petani Amerika, daftar barangnya terus bertambah selama dibahas di Kongres. Undang-undang ini disahkan ketika ekonomi dunia baru mulai jatuh setelah crash 1929.",
      date: "1930-06-17", sources: ["https://en.wikipedia.org/wiki/Smoot%E2%80%93Hawley_Tariff_Act"],
      facts: [
        "Menaikkan tarif atas lebih dari 20 ribu jenis barang impor.",
        "Lebih dari seribu ekonom meminta Presiden Herbert Hoover memvetonya, tapi ia tetap menandatanganinya.",
        "Kanada, negara-negara Eropa, dan lainnya membalas dengan tarif sendiri; perdagangan dunia merosot tajam, walau ekonom masih berdebat seberapa besar peran tarif ini dalam memperparah Depresi."
      ]
    },
    {
      title: "FDIC dibentuk untuk menjamin simpanan", checked: true, region: "amerika", field: "ekonomi",
      context: "Ribuan bank Amerika bangkrut di awal Depresi Besar, dan setiap kebangkrutan memicu rush ke bank lain. Banking Act 1933 membentuk lembaga penjamin simpanan supaya nasabah tidak perlu berebut menarik uang.",
      date: "1933-06-16", sources: ["https://en.wikipedia.org/wiki/Federal_Deposit_Insurance_Corporation"],
      facts: [
        "Sekitar 9.000 bank Amerika gagal antara 1930 dan 1933.",
        "Penjaminan simpanan mulai berlaku 1 Januari 1934.",
        "Gagasan yang sama melahirkan LPS di Indonesia, tapi baru setelah krisis 1998."
      ]
    },
    {
      title: "Tulip mania pecah di Belanda", checked: true, region: "eropa", field: "ekonomi",
      context: "Belanda abad ke-17 adalah negara terkaya di Eropa berkat perdagangan, termasuk dari VOC. Uang yang melimpah dan pasar berjangka yang baru lahir membuat orang berspekulasi pada barang mewah seperti tulip.",
      date: "1637-02", approx: true, sources: ["https://en.wikipedia.org/wiki/Tulip_mania"],
      facts: [
        "Harga satu umbi tulip langka sempat setara rumah di Amsterdam, lalu ambruk dalam hitungan minggu pada Februari 1637.",
        "Sering disebut bubble spekulasi pertama yang tercatat, walau sejarawan kini menilai dampaknya ke ekonomi Belanda tidak separah legendanya.",
        "Terjadi di masa keemasan Belanda, ketika VOC yang didirikan 1602 sedang menguasai perdagangan rempah."
      ]
    },
    {
      title: "South Sea Bubble pecah", checked: true, region: "eropa", field: "ekonomi",
      who: ["Isaac Newton"],
      effects: [["Adam Smith menerbitkan The Wealth of Nations", "Smith mengkritik monopoli dagang dan perusahaan saham gabungan, termasuk South Sea Company."]],
      context: "Inggris ingin mengurangi utang perangnya dengan menukarnya menjadi saham perusahaan dagang. Janji keuntungan dari perdagangan dengan Amerika Selatan memicu demam saham yang melibatkan bangsawan sampai rakyat biasa.",
      date: "1720-09", approx: true, sources: ["https://en.wikipedia.org/wiki/South_Sea_Company"],
      facts: [
        "Saham South Sea Company naik sekitar sepuluh kali lipat dalam setahun, lalu runtuh pada musim gugur 1720.",
        "Isaac Newton ikut rugi besar dan konon berkata ia bisa menghitung gerak benda langit, tapi tidak kegilaan manusia.",
        "Bubble Act, yang disahkan Juni 1720 atas dorongan South Sea Company sendiri, membatasi pendirian perusahaan saham sampai dicabut tahun 1825."
      ]
    },
    {
      title: "Adam Smith menerbitkan The Wealth of Nations", checked: true, "who": ["Adam Smith"], region: "eropa", field: "ekonomi",
      effects: [["Undang-Undang Agraria 1870", "Gagasan pasar bebas ala Smith menjadi pegangan kaum liberal Belanda yang mengakhiri monopoli negara."]],
      context: "Saat itu negara-negara Eropa percaya kekayaan berarti menumpuk emas dan membatasi impor (merkantilisme). Smith berargumen bahwa pasar bebas dan pembagian kerja yang membuat bangsa kaya, gagasan yang menjadi dasar ilmu ekonomi modern.",
      date: "1776-03-09", sources: ["https://en.wikipedia.org/wiki/The_Wealth_of_Nations"],
      facts: [
        "Buku ini memperkenalkan gagasan 'invisible hand' dan pembagian kerja, contoh terkenalnya pabrik peniti.",
        "Smith mengkritik monopoli dagang seperti East India Company; VOC dan perusahaan sejenis jadi contoh buruk di bukunya.",
        "Terbit di tahun yang sama dengan Deklarasi Kemerdekaan Amerika Serikat."
      ]
    },
    {
      title: "Bank sentral Amerika (The Fed) dibentuk", checked: true, region: "amerika", field: "ekonomi",
      effects: [["Crash Wall Street dan awal Great Depression", "The Fed menaikkan bunga pada 1928–1929 lalu gagal menyelamatkan ribuan bank yang runtuh."]],
      context: "Amerika berkali-kali dilanda kepanikan bank karena tidak punya bank sentral yang bisa meminjamkan uang darurat. The Fed dibentuk sebagai 'penolong terakhir', dan kini keputusannya menggerakkan pasar seluruh dunia.",
      date: "1913-12-23", sources: ["https://en.wikipedia.org/wiki/Federal_Reserve_Act"],
      facts: [
        "Federal Reserve Act ditandatangani Presiden Woodrow Wilson setelah Kepanikan 1907, saat J.P. Morgan sendirian harus menalangi bank-bank New York.",
        "Kebijakan suku bunga The Fed sejak itu ikut menggerakkan arus modal dan kurs rupiah."
      ]
    },
    {
      title: "Crash Wall Street dan awal Great Depression", checked: true, region: "amerika", field: "ekonomi",
      who: ["Jesse Livermore", "Benjamin Graham"],
      context: "Tahun 1920-an Amerika makmur, dan banyak orang membeli saham dengan uang pinjaman. Saat harga berbalik turun, penjualan paksa memicu kejatuhan beruntun, lalu kebijakan yang keliru mengubah crash menjadi depresi global.",
      date: "1929-10-29", sources: ["https://en.wikipedia.org/wiki/Wall_Street_crash_of_1929", "https://en.wikipedia.org/wiki/Great_Depression"],
      note: "Black Tuesday",
      facts: [
        "Pada Black Tuesday, Dow Jones turun sekitar 12 persen dalam sehari; dalam tiga tahun indeks itu kehilangan hampir 90 persen nilainya.",
        "Pengangguran di Amerika mencapai sekitar 25 persen pada 1933 dan ribuan bank tutup.",
        "Depresi menjalar ke seluruh dunia lewat jatuhnya harga komoditas dan perang tarif seperti Smoot-Hawley (1930)."
      ],
      effects: [
        ["Graham dan Dodd menerbitkan Security Analysis", "Nyaris bangkrut dalam crash, Graham merumuskan cara berinvestasi yang menomorsatukan keamanan."],
        ["Keynes menerbitkan The General Theory", "Depresi yang tak kunjung pulih membuat Keynes menulis ulang teori ekonomi."],
        ["Roosevelt melarang warga menyimpan emas", "Kepanikan bank selama Depresi membuat warga menimbun emas, sehingga Roosevelt menariknya ke tangan negara."],
        ["Inggris keluar dari standar emas", "Great Depression dan krisis bank di Eropa menguras cadangan emas Inggris."],
        ["Malaise melanda Hindia Belanda", "Harga gula, karet, dan kopi dunia anjlok, ekspor koloni ikut runtuh."],
        ["New Deal Roosevelt", "Depresi memaksa Amerika memakai belanja negara besar-besaran untuk memulihkan ekonomi."],
        ["Konferensi Bretton Woods", "Trauma perang dagang dan devaluasi 1930-an jadi alasan dunia membangun sistem moneter bersama."]
      ]
    },
    {
      title: "Malaise melanda Hindia Belanda", checked: true, region: "indonesia", field: "ekonomi",
      effects: [["Belanda keluar dari standar emas", "Malaise yang berlarut akhirnya memaksa Belanda melepas emas."]],
      context: "Ekonomi Hindia Belanda bergantung pada ekspor komoditas ke Eropa dan Amerika. Saat permintaan dunia runtuh, perkebunan memecat pekerja, upah turun, dan pajak tetap ditagih, memperdalam kemiskinan rakyat dan menyuburkan pergerakan nasional.",
      date: "1930", approx: true, sources: ["https://en.wikipedia.org/wiki/Great_Depression"],
      note: "Zaman meleset",
      facts: [
        "Orang Jawa menyebutnya 'zaman meleset'. Ekspor Hindia Belanda turun lebih dari separuh antara 1929 dan 1933.",
        "Industri gula Jawa, salah satu eksportir gula terbesar dunia, menutup sebagian besar pabriknya.",
        "Pemerintah kolonial bertahan di standar emas sampai 1936, sehingga ekspor makin tidak bersaing dan krisisnya lebih panjang."
      ]
    },
    {
      title: "New Deal Roosevelt", checked: true, region: "amerika", field: "ekonomi",
      context: "Saat Roosevelt dilantik, sistem perbankan Amerika nyaris lumpuh dan seperempat pekerja menganggur. New Deal menandai pergeseran besar: negara ikut aktif mengatur dan menggerakkan ekonomi.",
      date: "1933-03-04", sources: ["https://en.wikipedia.org/wiki/New_Deal"],
      note: "Roosevelt dilantik",
      facts: [
        "Franklin D. Roosevelt dilantik dan dalam '100 hari pertama' meloloskan program bank, pekerjaan umum, dan jaminan sosial.",
        "Amerika melepas standar emas untuk warga pada 1933, langkah yang mempercepat pemulihan.",
        "Lahir pula lembaga penjamin simpanan FDIC, cikal bakal ide yang kelak ditiru LPS di Indonesia (2005)."
      ]
    },
    {
      title: "Konferensi Bretton Woods", checked: true, region: "dunia", field: "ekonomi",
      who: ["John Maynard Keynes"],
      context: "Perang Dunia II hampir usai, dan para pemenang ingin mencegah terulangnya perang dagang dan devaluasi tahun 1930-an. Amerika, yang memegang sebagian besar emas dunia, menjadi pusat sistem baru itu.",
      date: "1944-07-01", end: "1944-07-22", sources: ["https://en.wikipedia.org/wiki/Bretton_Woods_system"],
      facts: [
        "Delegasi 44 negara sekutu bertemu di New Hampshire dan sepakat mematok kurs ke dolar AS, sementara dolar dipatok ke emas (35 dolar per ons).",
        "Konferensi ini melahirkan IMF dan Bank Dunia. Ekonom John Maynard Keynes memimpin delegasi Inggris.",
        "IMF kemudian berperan besar di Indonesia, dari era Orde Baru sampai krisis 1997–1998."
      ],
      effects: [
        ["Franc CFA lahir", "Prancis menciptakan franc CFA pada hari ia meratifikasi Bretton Woods."],
        ["SDR diciptakan IMF", "IMF, lembaga yang lahir di Bretton Woods, menciptakan SDR untuk menambal kelemahan sistem dolar-emas."],
        ["Marshall Plan", "Tatanan Bretton Woods ditopang bantuan Amerika untuk membangun kembali Eropa."],
        ["Nixon menghentikan konversi dolar ke emas", "Patokan dolar–emas dari Bretton Woods akhirnya tidak bisa dipertahankan."],
        ["Soeharto menandatangani kesepakatan IMF", "IMF yang lahir di Bretton Woods menjadi penolong sekaligus pendikte Indonesia saat krisis."]
      ]
    },
    {
      title: "Marshall Plan", checked: true, region: "eropa", field: "ekonomi",
      effects: [["Konferensi Meja Bundar", "Amerika menghentikan bantuan Marshall untuk Hindia Belanda dan memakai ketergantungan Belanda pada dana itu sebagai alat tekan; sejarawan masih berdebat seberapa menentukan."]],
      context: "Eropa hancur setelah perang dan Amerika khawatir rakyat yang miskin beralih ke komunisme. Bantuan ini sekaligus menjadi alat Perang Dingin, dan Amerika memakainya untuk menekan Belanda soal Indonesia.",
      date: "1948-04-03", sources: ["https://en.wikipedia.org/wiki/Marshall_Plan"],
      note: "Ditandatangani Presiden Truman",
      facts: [
        "Amerika menyalurkan sekitar 13 miliar dolar (lebih dari 150 miliar dolar nilai kini) untuk memulihkan Eropa Barat.",
        "Sebagian dana untuk Belanda sempat dipersoalkan karena Belanda sedang berperang melawan Republik Indonesia.",
        "Tekanan Amerika, termasuk ancaman menghentikan bantuan Marshall, ikut mendorong Belanda ke meja perundingan dan pengakuan kedaulatan Indonesia (1949)."
      ]
    },
    {
      title: "Nasionalisasi perusahaan Belanda", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Sukarno"],
      context: "Delapan tahun setelah pengakuan kedaulatan, perusahaan Belanda masih menguasai perkebunan, bank, dan perdagangan Indonesia. Gagalnya PBB membahas Irian Barat memicu pengambilalihan besar-besaran, yang menjadi awal BUMN modern.",
      date: "1957-12", approx: true, sources: ["https://en.wikipedia.org/wiki/Guided_Democracy_in_Indonesia"],
      facts: [
        "Setelah sengketa Irian Barat, buruh dan tentara mengambil alih ratusan perusahaan Belanda, dari perkebunan, bank, sampai perusahaan pelayaran KPM.",
        "Aset itu menjadi cikal bakal banyak BUMN, misalnya perkebunan negara (PTPN) dan bank-bank milik negara.",
        "Banyak manajer Belanda pulang, produksi merosot, dan tentara mulai berperan besar dalam bisnis."
      ],
      effects: [
        ["Shell menjual aset Indonesia ke Permina", "Gelombang nasionalisasi membuat perusahaan Belanda dan Inggris tak lagi aman beroperasi di Indonesia."],
        ["Sanering uang 1959", "Produksi turun dan defisit negara melebar, inflasi terus naik."],
        ["Oei Tiong Ham Concern disita negara", "Semangat nasionalisasi berlanjut ke konglomerat swasta terbesar warisan kolonial."]
      ]
    },
    {
      title: "Sanering uang 1959", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Sukarno"],
      context: "Pemerintah membiayai defisit dengan mencetak uang, sehingga harga terus naik. Pemotongan nilai uang mendadak ini ingin menghapus kelebihan uang beredar, tapi tanpa memperbaiki anggaran, inflasi kembali lagi.",
      date: "1959-08-25", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah"],
      facts: [
        "Uang kertas Rp500 dan Rp1.000 dipotong nilainya menjadi Rp50 dan Rp100 dalam semalam.",
        "Simpanan bank di atas Rp25.000 juga dibekukan sebagian untuk menyedot uang beredar.",
        "Langkah ini gagal menahan inflasi karena pemerintah terus mencetak uang untuk menutup defisit."
      ],
      effects: [
        ["Redenominasi rupiah 1965", "Inflasi tidak terbendung, enam tahun kemudian nol di rupiah dipangkas lagi."]
      ]
    },
    {
      title: "Redenominasi rupiah 1965", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Sukarno"],
      context: "Di akhir era Demokrasi Terpimpin, belanja proyek mercusuar dan konfrontasi dengan Malaysia dibiayai dengan mencetak uang. Inflasi menjadi ratusan persen dan rupiah kehilangan kepercayaan.",
      date: "1965-12-13", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah"],
      facts: [
        "Uang Rp1.000 lama ditukar dengan Rp1 'rupiah baru'.",
        "Harga barang tetap melonjak; inflasi 1966 diperkirakan sekitar 600 persen setahun.",
        "Kekacauan ekonomi ini ikut meruntuhkan wibawa Sukarno setelah peristiwa G30S."
      ],
      effects: [
        ["Redenominasi rupiah masuk rencana pemerintah", "Pengalaman 1965, saat pencoretan nol datang bersama hiperinflasi, membuat rencana redenominasi baru selalu dicurigai."],
        ["IGGI dibentuk", "Hiperinflasi dan utang yang tak terbayar membuat Indonesia butuh pinjaman baru dan penjadwalan utang dari Barat."],
        ["UU Penanaman Modal Asing 1967", "Hiperinflasi membuat pemerintah baru berbalik membuka diri pada modal asing dan bantuan Barat."]
      ]
    },
    {
      title: "UU Penanaman Modal Asing 1967", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Widjojo Nitisastro", "Soeharto"],
      context: "Orde Baru mewarisi ekonomi yang bangkrut: inflasi ratusan persen dan utang luar negeri menumpuk. Para ekonom teknokrat memilih membuka diri pada modal Barat, berbalik total dari kebijakan Sukarno.",
      date: "1967-01-10", sources: ["https://en.wikipedia.org/wiki/Widjojo_Nitisastro"],
      note: "UU No. 1 Tahun 1967",
      facts: [
        "Undang-undang pertama Orde Baru di bidang ekonomi, disusun tim ekonom UI yang dijuluki 'Mafia Berkeley' dipimpin Widjojo Nitisastro.",
        "Sebulan kemudian negara donor membentuk IGGI untuk memberi pinjaman tahunan ke Indonesia.",
        "Kontrak karya pertama yang lahir dari UU ini adalah tambang Freeport di Papua (April 1967)."
      ],
      effects: [
        ["Kontrak Karya Freeport", "Investor asing pertama yang masuk lewat UU baru ini."],
        ["Peristiwa Malari", "Banjir investasi asing, terutama Jepang, memicu kemarahan mahasiswa tujuh tahun kemudian."]
      ]
    },
    {
      title: "Kontrak Karya Freeport", checked: true, region: "indonesia", field: "ekonomi",
      context: "Freeport sudah mengincar gunung tembaga di Papua sejak 1960, sebelum wilayah itu resmi bergabung dengan Indonesia. Kontrak ini diteken dua tahun sebelum Pepera 1969, dan menjadi simbol perdebatan panjang soal kekayaan alam Papua.",
      date: "1967-04-07", sources: ["https://en.wikipedia.org/wiki/Freeport-McMoRan", "https://en.wikipedia.org/wiki/Grasberg_mine"],
      facts: [
        "Freeport Sulphur dari Amerika mendapat hak menambang tembaga Ertsberg di Papua selama 30 tahun.",
        "Tahun 1988 ditemukan cadangan Grasberg, salah satu tambang emas dan tembaga terbesar di dunia.",
        "Lima puluh satu tahun kemudian, lewat Inalum, Indonesia mengambil alih 51 persen sahamnya."
      ],
      effects: [
        ["Pepera di Papua", "Tambang Ertsberg yang dikontrak tahun 1967 menambah taruhan ekonomi Jakarta untuk memastikan Papua tetap di Indonesia."],
        ["UU Minerba 2009", "Kontrak karya warisan 1967 dianggap terlalu menguntungkan perusahaan asing, sehingga rezimnya diganti."],
        ["Indonesia ambil alih 51% saham Freeport", "Kontrak era 1967 akhirnya dinegosiasi ulang dan sahamnya dibeli negara."]
      ]
    },
    {
      title: "OPEC didirikan", checked: true, region: "asia", field: "ekonomi",
      context: "Tahun 1950-an harga minyak ditentukan segelintir perusahaan Barat yang dijuluki 'Tujuh Saudari'. Negara produsen bersatu agar punya suara atas sumber daya mereka sendiri.",
      date: "1960-09-14", sources: ["https://en.wikipedia.org/wiki/OPEC"],
      facts: [
        "Didirikan di Bagdad oleh Irak, Iran, Kuwait, Arab Saudi, dan Venezuela untuk melawan dominasi perusahaan minyak Barat.",
        "Indonesia bergabung tahun 1962, keluar 2009 setelah menjadi importir minyak, sempat kembali 2016 lalu menangguhkan keanggotaannya lagi."
      ],
      effects: [
        ["Embargo minyak 1973", "Kartel minyak yang dibentuk 1960 untuk pertama kali memakai minyak sebagai senjata politik."]
      ]
    },
    {
      title: "Nixon menghentikan konversi dolar ke emas", checked: true, region: "amerika", field: "ekonomi",
      context: "Biaya Perang Vietnam dan defisit membuat jumlah dolar di luar negeri jauh melebihi emas Amerika. Negara lain mulai menukar dolar ke emas, dan Nixon memilih menutup jendela itu.",
      date: "1971-08-15", sources: ["https://en.wikipedia.org/wiki/Nixon_shock"],
      note: "Nixon shock",
      facts: [
        "Presiden Richard Nixon mengumumkan lewat televisi bahwa dolar tidak lagi bisa ditukar emas oleh bank sentral negara lain.",
        "Sistem Bretton Woods berakhir; sejak 1973 kurs mata uang utama dunia mengambang.",
        "Sejak itu nilai uang bergantung pada kepercayaan terhadap negara penerbitnya, bukan pada emas."
      ],
      effects: [
        ["Devaluasi rupiah 1971", "Guncangan dolar membuat Indonesia menyesuaikan kurs rupiah delapan hari kemudian."],
        ["Era kurs mengambang dimulai", "Setelah dolar lepas dari emas, upaya mempertahankan kurs tetap hanya bertahan sebentar."],
        ["Petrodolar: kesepakatan Amerika–Arab Saudi", "Tanpa jaminan emas, dolar ditopang hal lain: minyak dunia yang tetap dijual dalam dolar."],
        ["Embargo minyak 1973", "Dolar yang melemah ikut mendorong negara minyak menaikkan harga."]
      ]
    },
    {
      title: "Embargo minyak 1973", checked: true, region: "asia", field: "ekonomi",
      context: "Negara Arab ingin menekan Barat yang mendukung Israel dalam Perang Yom Kippur. Embargo ini menunjukkan kekuatan OPEC dan mengakhiri era minyak murah.",
      date: "1973-10-17", sources: ["https://en.wikipedia.org/wiki/1973_oil_crisis"],
      facts: [
        "Negara-negara Arab menghentikan ekspor minyak ke Amerika dan sekutunya karena mendukung Israel dalam Perang Yom Kippur.",
        "Harga minyak naik sekitar empat kali lipat dalam beberapa bulan.",
        "Bagi Indonesia ini durian runtuh: pendapatan minyak membiayai sekolah Inpres, puskesmas, dan swasembada beras."
      ],
      effects: [
        ["Petrodolar: kesepakatan Amerika–Arab Saudi", "Harga minyak berlipat empat dan negara Teluk kebanjiran dolar yang harus disimpan di suatu tempat."],
        ["Medco didirikan", "Bonanza minyak membuka peluang bagi kontraktor pengeboran milik orang Indonesia."],
        ["Indonesia swasembada beras", "Uang minyak membiayai irigasi, pupuk bersubsidi, dan program Bimas."],
        ["Krisis utang Pertamina", "Banjir uang minyak membuat Pertamina berutang dan berekspansi tanpa kendali."],
        ["Devaluasi Kenop 15", "Rupiah yang ditopang dolar minyak membuat ekspor non-migas kalah bersaing."],
        ["Volcker menaikkan suku bunga", "Lonjakan harga minyak memicu inflasi tinggi di Amerika sepanjang 1970-an."]
      ]
    },
    {
      title: "Peristiwa Malari", checked: true, region: "indonesia", field: "politik",
      context: "Awal 1970-an modal Jepang membanjiri Indonesia, sementara pengusaha lokal dan mahasiswa merasa tersisih. Kerusuhan ini juga dipengaruhi persaingan di kalangan jenderal, dan menjadi akhir kebebasan pers di awal Orde Baru.",
      date: "1974-01-15", sources: ["https://en.wikipedia.org/wiki/Malari_incident"],
      facts: [
        "Demonstrasi mahasiswa saat kunjungan PM Jepang Kakuei Tanaka berubah menjadi kerusuhan di Jakarta.",
        "Mobil dan gedung terkait Jepang dibakar, sedikitnya 11 orang tewas.",
        "Pemerintah lalu mewajibkan investor asing menggandeng mitra lokal, aturan yang ikut membesarkan konglomerat pribumi dan Tionghoa yang dekat dengan kekuasaan."
      ]
    },
    {
      title: "Deng Xiaoping membuka ekonomi Tiongkok", checked: true, "who": ["Deng Xiaoping"], region: "asia", field: "ekonomi",
      context: "Setelah kekacauan Revolusi Kebudayaan dan wafatnya Mao, Tiongkok sangat miskin. Deng memilih jalan pragmatis: 'tidak penting kucing hitam atau putih, asal bisa menangkap tikus'.",
      date: "1978-12-18", sources: ["https://en.wikipedia.org/wiki/Chinese_economic_reform"],
      facts: [
        "Sidang Pleno Ketiga Komite Sentral Partai Komunis memulai era 'reformasi dan keterbukaan'.",
        "Zona ekonomi khusus Shenzhen dibuka 1980; kota nelayan itu kini berpenduduk lebih dari 17 juta jiwa.",
        "Pengusaha Tionghoa perantauan, termasuk dari Indonesia seperti Liem Sioe Liong dan Mochtar Riady, termasuk investor awal di kampung halaman leluhur mereka."
      ],
      effects: [
        ["Tiongkok masuk WTO", "Dua dekade reformasi membawa Tiongkok ke perdagangan dunia."]
      ]
    },
    {
      title: "Devaluasi Kenop 15", checked: true, region: "indonesia", field: "ekonomi",
      context: "Uang minyak membuat rupiah terlalu kuat, sehingga ekspor lain seperti karet dan kopi tidak laku dan impor membanjir. Pemerintah mendevaluasi untuk menyeimbangkan, langkah yang mengejutkan pasar karena dilakukan saat cadangan devisa masih kuat.",
      date: "1978-11-15", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah"],
      facts: [
        "Rupiah didevaluasi dari Rp415 menjadi Rp625 per dolar AS, sekitar 50 persen.",
        "Tujuannya menyelamatkan ekspor non-migas yang tertekan rupiah mahal di era bonanza minyak.",
        "Disusul devaluasi Maret 1983 (Rp702 ke Rp970) dan September 1986 (Rp1.134 ke Rp1.644)."
      ]
    },
    {
      title: "Volcker menaikkan suku bunga", checked: true, "who": ["Paul Volcker"], region: "amerika", field: "ekonomi",
      context: "Inflasi Amerika di akhir 1970-an mencapai dua digit akibat dua guncangan minyak. Volcker memilih obat pahit: bunga sangat tinggi yang memicu resesi tapi mematahkan inflasi.",
      date: "1979-10-06", sources: ["https://en.wikipedia.org/wiki/Paul_Volcker"],
      facts: [
        "Ketua The Fed Paul Volcker mengubah kebijakan untuk mematikan inflasi; suku bunga acuan sempat mendekati 20 persen pada 1981.",
        "Inflasi Amerika turun, tapi negara berkembang yang berutang dolar terjepit, dari Meksiko (1982) sampai Amerika Latin."
      ],
      effects: [
        ["Krisis utang Amerika Latin", "Bunga utang dolar melonjak, dan negara-negara pengutang tak sanggup membayar."],
        ["Harga minyak anjlok 1986", "Bunga tinggi dan resesi menekan permintaan minyak sepanjang 1980-an."]
      ]
    },
    {
      title: "Plaza Accord", checked: true, region: "dunia", field: "ekonomi",
      context: "Dolar terlalu kuat dan defisit dagang Amerika dengan Jepang membengkak, memicu tekanan proteksionisme. Negara-negara besar sepakat melemahkan dolar bersama-sama, dengan dampak besar ke Asia.",
      date: "1985-09-22", sources: ["https://en.wikipedia.org/wiki/Plaza_Accord"],
      facts: [
        "Lima negara ekonomi besar sepakat melemahkan dolar AS di Hotel Plaza, New York.",
        "Yen menguat hampir dua kali lipat dalam dua tahun; pabrik Jepang pindah besar-besaran ke Asia Tenggara, termasuk Indonesia dan Thailand.",
        "Gelombang investasi Jepang ini ikut membentuk era 'keajaiban Asia' akhir 1980-an."
      ],
      effects: [
        ["Black Monday", "Dolar yang terus melemah setelah Plaza dan ketegangan soal kurs ikut memicu kepanikan pasar."],
        ["Bubble ekonomi Jepang pecah", "Bank Jepang menurunkan bunga untuk meredam yen kuat, memicu bubble aset."],
        ["Paket Oktober 1988 (Pakto 88)", "Masuknya modal dan pabrik Jepang mendorong Indonesia membuka sektor keuangan."]
      ]
    },
    {
      title: "Harga minyak anjlok 1986", checked: true, region: "dunia", field: "ekonomi",
      context: "Harga tinggi tahun 1970-an mendorong produksi baru di Laut Utara dan Alaska serta penghematan energi. Arab Saudi berhenti menahan produksi untuk merebut kembali pangsa pasarnya, dan harga runtuh.",
      date: "1986", approx: true, sources: ["https://en.wikipedia.org/wiki/1980s_oil_glut"],
      facts: [
        "Harga minyak jatuh dari sekitar 30 dolar menjadi di bawah 10 dolar per barel setelah Arab Saudi membanjiri pasar.",
        "Penerimaan negara Indonesia, yang sekitar 70 persen dari migas, langsung terpukul.",
        "Pemerintah berbalik ke deregulasi agar ekspor non-migas dan swasta menjadi penggerak ekonomi."
      ],
      effects: [
        ["Devaluasi rupiah 1986", "Ekspor dan penerimaan negara anjlok, sehingga rupiah didevaluasi."],
        ["Paket Oktober 1988 (Pakto 88)", "Kehilangan uang minyak memaksa deregulasi perbankan agar tabungan swasta bergerak."],
        ["Runtuhnya Uni Soviet", "Ekonomi Soviet yang bergantung pada ekspor minyak kehilangan sumber devisa."]
      ]
    },
    {
      title: "Black Monday", checked: true, region: "amerika", field: "ekonomi",
      effects: [["Buffett membeli saham Coca-Cola", "Harga saham yang jatuh setelah crash memberi Buffett kesempatan membeli merek terbaik dunia."], ["Bubble ekonomi Jepang pecah", "Khawatir mengulang kejatuhan pasar, Bank of Japan menunda menaikkan bunga; bubble saham dan tanah makin besar sebelum pecah."]],
      context: "Stock market naik tajam sejak 1982 di tengah kekhawatiran defisit dan bunga. Program perdagangan otomatis yang menjual saat harga turun mempercepat kejatuhan.",
      date: "1987-10-19", sources: ["https://en.wikipedia.org/wiki/Black_Monday_(1987)"],
      facts: [
        "Dow Jones jatuh 22,6 persen dalam sehari, rekor penurunan harian terbesar sampai sekarang.",
        "Penjualan otomatis oleh program komputer disebut ikut memperparah kejatuhan; bursa kemudian memasang 'circuit breaker'."
      ]
    },
    {
      title: "Bubble ekonomi Jepang pecah", checked: true, region: "asia", field: "ekonomi",
      context: "Setelah Plaza Accord, Bank of Japan menurunkan bunga untuk melawan yen kuat, dan kredit murah mengalir ke saham dan tanah. Ketika bunga dinaikkan, harga aset runtuh dan bank-bank Jepang tertimbun kredit macet.",
      date: "1989-12-29", sources: ["https://en.wikipedia.org/wiki/Japanese_asset_price_bubble"],
      note: "Nikkei di puncak",
      facts: [
        "Indeks Nikkei ditutup di 38.915 pada hari perdagangan terakhir 1989, lalu anjlok; rekor itu baru terlampaui 34 tahun kemudian, Februari 2024.",
        "Pada puncaknya, tanah di sekitar Istana Kaisar Tokyo disebut bernilai lebih mahal dari seluruh tanah California.",
        "Jepang masuk 'dekade yang hilang'; bank-bank Jepang menarik kredit dari Asia, salah satu bahan bakar krisis 1997."
      ],
      effects: [
        ["Berkshire membeli saham lima perusahaan dagang Jepang", "Tiga dekade setelah bubble pecah, saham Jepang murah dan diabaikan, saat Buffett datang membeli."],
        ["Jepang mengakhiri suku bunga negatif", "Puluhan tahun deflasi setelah bubble pecah membuat bunga Jepang ditahan di nol bahkan negatif."],
        ["Krisis Asia dimulai di Thailand", "Bank Jepang yang terluka mulai menarik pinjaman jangka pendek dari Asia Tenggara."]
      ]
    },
    {
      title: "Runtuhnya Uni Soviet", checked: true, region: "eropa", field: "politik",
      context: "Ekonomi komando Soviet sudah lama stagnan, dan jatuhnya harga minyak menghabiskan devisanya. Reformasi Gorbachev membuka kebebasan yang justru mempercepat bubarnya negara itu.",
      date: "1991-12-26", sources: ["https://en.wikipedia.org/wiki/Dissolution_of_the_Soviet_Union"],
      facts: [
        "Uni Soviet resmi bubar sehari setelah Mikhail Gorbachev mundur; 15 negara baru lahir.",
        "Privatisasi kilat melahirkan para oligark Rusia yang menguasai minyak, gas, dan logam.",
        "Ekonomi Rusia menyusut hampir 40 persen sepanjang 1990-an dan berujung gagal bayar 1998."
      ],
      effects: [
        ["Rusia gagal bayar utang", "Transisi yang kacau meninggalkan negara dengan anggaran bolong dan utang menumpuk."]
      ]
    },
    {
      title: "WTO berdiri", checked: true, region: "dunia", field: "ekonomi",
      context: "Setelah putaran perundingan Uruguay selama delapan tahun, negara-negara sepakat membuat lembaga perdagangan dengan mekanisme sengketa yang mengikat. Era globalisasi 1990-an mencapai puncaknya.",
      date: "1995-01-01", sources: ["https://en.wikipedia.org/wiki/World_Trade_Organization"],
      facts: [
        "Organisasi Perdagangan Dunia menggantikan GATT yang berlaku sejak 1948; Indonesia termasuk anggota pendiri.",
        "WTO kelak menjadi arena sengketa larangan ekspor nikel Indonesia dengan Uni Eropa."
      ],
      effects: [
        ["WTO memutus sengketa mobil nasional", "Aturan dan pengadilan dagang WTO yang baru dipakai untuk menggugat kebijakan Indonesia."],
        ["Tiongkok masuk WTO", "Pintu perdagangan global terbuka bagi pabrik terbesar dunia."]
      ]
    },
    {
      title: "Krisis Asia dimulai di Thailand", checked: true, region: "asia", field: "ekonomi",
      who: ["George Soros"],
      context: "Ekonomi Asia Tenggara tumbuh pesat dengan utang dolar jangka pendek, sementara kurs dipatok dan pengawasan bank lemah. Ketika investor ragu, uang mengalir keluar serentak dan patokan kurs runtuh satu per satu.",
      date: "1997-07-02", sources: ["https://en.wikipedia.org/wiki/1997_Asian_financial_crisis"],
      facts: [
        "Setelah cadangan devisanya habis melawan spekulan, Thailand melepas patokan baht ke dolar; baht anjlok sekitar 20 persen hari itu.",
        "Krisis menjalar ke Indonesia, Malaysia, Filipina, dan Korea Selatan dalam hitungan bulan.",
        "Thailand, Indonesia, dan Korea Selatan akhirnya meminta bantuan IMF."
      ],
      effects: [
        ["Mahathir menyalahkan Soros atas krisis", "Saat mata uang Asia berjatuhan, para pemimpin mencari kambing hitam."],
        ["Asia Pulp & Paper berhenti membayar utang", "Utang dolar APP membengkak saat rupiah ambruk."],
        ["Korea Selatan meminta bantuan IMF", "Investor menarik dana dari seluruh Asia, Korea kehabisan devisa."],
        ["Malaysia menolak IMF dan mematok ringgit", "Ringgit ikut anjlok, Mahathir memilih jalan sendiri."],
        ["Rupiah dilepas mengambang", "Investor menarik dolar dari seluruh Asia Tenggara, Bank Indonesia kewalahan menjaga rupiah."],
        ["Rusia gagal bayar utang", "Kepanikan pasar negara berkembang menjalar sampai Moskow."],
        ["G20 dibentuk", "Krisis menunjukkan negara berkembang perlu duduk di meja yang sama dengan negara kaya."]
      ]
    },
    {
      title: "Rupiah dilepas mengambang", checked: true, region: "indonesia", field: "ekonomi",
      context: "Bank Indonesia sebelumnya menjaga rupiah dalam rentang tertentu. Setelah baht jatuh, menahan rupiah menguras cadangan devisa, sehingga rupiah dilepas dan jatuh jauh lebih dalam dari perkiraan siapa pun.",
      date: "1997-08-14", sources: ["https://en.wikipedia.org/wiki/1997_Asian_financial_crisis"],
      facts: [
        "Bank Indonesia menghapus rentang intervensi dan membiarkan rupiah mengambang bebas.",
        "Rupiah yang sekitar Rp2.400 per dolar AS pada pertengahan 1997 jatuh ke atas Rp16.000 pada Juni 1998.",
        "Utang dolar swasta yang tidak dilindungi nilai, banyak milik konglomerat, membengkak berlipat-lipat."
      ],
      effects: [
        ["Lo Kheng Hong memborong saham saat krisis 1998", "Rupiah yang ambruk menjatuhkan harga saham, saat investor nilai berburu barang murah."],
        ["Pecahan Rp100.000 pertama diterbitkan", "Rupiah yang ambruk memicu inflasi 77,6 persen pada 1998, sehingga pecahan terbesar perlu dinaikkan."],
        ["Soeharto melirik currency board", "Setelah rupiah mengambang dan terjun bebas, Soeharto mencari cara mematoknya kembali."],
        ["16 bank dilikuidasi", "Pemerintah meminta IMF turun tangan; syarat pertama adalah menutup bank-bank bermasalah."],
        ["Soeharto menandatangani kesepakatan IMF", "Rupiah terus jatuh, kesepakatan pertama dengan IMF tidak memulihkan kepercayaan."]
      ]
    },
    {
      title: "Soeharto menandatangani kesepakatan IMF", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Soeharto"],
      context: "Kesepakatan pertama dengan IMF (Oktober 1997) gagal karena tidak dijalankan sungguh-sungguh. Kali ini IMF menuntut pembongkaran monopoli bisnis keluarga dan kroni, menyentuh langsung jantung kekuasaan Orde Baru.",
      date: "1998-01-15", sources: ["https://en.wikipedia.org/wiki/1997_Asian_financial_crisis", "https://en.wikipedia.org/wiki/Michel_Camdessus"],
      facts: [
        "Foto Direktur IMF Michel Camdessus bersedekap di samping Soeharto yang menandatangani Letter of Intent menjadi simbol runtuhnya wibawa Orde Baru.",
        "Isinya 50 butir reformasi, antara lain mencabut monopoli cengkih (BPPC), tata niaga Bulog, dan fasilitas mobil nasional Timor milik Tommy Soeharto.",
        "Paket bantuan IMF dan donor lain untuk Indonesia bernilai sekitar 43 miliar dolar AS."
      ],
      effects: [
        ["Bank Mandiri didirikan", "Program IMF mensyaratkan bank-bank BUMN yang bangkrut dibenahi."],
        ["Obligasi rekap perbankan diterbitkan", "Program IMF mensyaratkan bank yang bangkrut direkapitalisasi atau ditutup."],
        ["Indonesia melunasi utang IMF", "Pinjaman IMF era krisis akhirnya dilunasi lebih cepat."],
        ["Bank Indonesia menjadi independen", "Kemandirian bank sentral menjadi salah satu syarat IMF."],
        ["Indosat dijual ke STT Singapura", "Privatisasi BUMN untuk menambal APBN pascakrisis termasuk dalam program IMF."],
        ["BPPN dibentuk", "Program IMF mensyaratkan badan khusus untuk menyehatkan dan menjual aset bank."],
        ["Soeharto lengser", "Kenaikan harga BBM sesuai program IMF (Mei 1998) menyulut demonstrasi yang berujung kejatuhannya."]
      ]
    },
    {
      title: "BPPN dibentuk", checked: true, region: "indonesia", field: "ekonomi",
      context: "Krisis membuat hampir seluruh sistem perbankan bangkrut. Negara harus mengambil alih bank, menyuntik modal ratusan triliun, dan menyita aset pemilik bank sebagai jaminan utang BLBI.",
      date: "1998-01-26", sources: ["https://en.wikipedia.org/wiki/Indonesian_Bank_Restructuring_Agency"],
      facts: [
        "Badan Penyehatan Perbankan Nasional menampung bank-bank sakit dan aset jaminan para obligor BLBI.",
        "BPPN menjual aset-aset besar seperti BCA (ke Djarum lewat Farindo, 2002), Bank Niaga, dan Bank Danamon.",
        "Badan ini dibubarkan Februari 2004; penjualan aset murah dan SKL bagi obligor masih jadi perkara sampai kini."
      ],
      effects: [
        ["Obligasi rekap perbankan diterbitkan", "Bank-bank yang diambil alih BPPN ditambal modalnya dengan obligasi negara."],
        ["Bos Texmaco ditangkap saat hendak kabur", "Utang Texmaco dari era krisis yang ditangani BPPN masih ditagih negara puluhan tahun kemudian."],
        ["Kerusuhan Mei 1998 dan BCA diambil alih negara", "Saat rush menimpa BCA, bank itu diambil alih lewat BPPN."],
        ["Cycle & Carriage menguasai Astra", "BPPN melepas saham Astra yang disita dari para debitur."],
        ["Skandal cessie Bank Bali", "Tagihan Bank Bali ke bank-bank yang dikelola BPPN dicairkan lewat makelar, berujung skandal."],
        ["Djarum membeli BCA", "BPPN melepas 51 persen saham BCA lewat tender."],
        ["Sjamsul Nursalim jadi tersangka BLBI", "Surat lunas (SKL) dari BPPN untuk obligor BLBI kemudian dipersoalkan KPK."]
      ]
    },
    {
      title: "Rusia gagal bayar utang", checked: true, region: "eropa", field: "ekonomi",
      context: "Rusia pasca-Soviet membiayai defisitnya dengan obligasi berbunga sangat tinggi. Krisis Asia menurunkan harga minyak dan membuat investor menjauh, sehingga pemerintah tidak sanggup membayar.",
      effects: [["Argentina gagal bayar utang", "Krisis menjalar ke Brasil yang mendevaluasi real (1999), memukul ekspor Argentina yang peso-nya dipatok ke dolar."]],
      date: "1998-08-17", sources: ["https://en.wikipedia.org/wiki/1998_Russian_financial_crisis"],
      facts: [
        "Rusia mendevaluasi rubel dan menghentikan pembayaran utang dalam negeri.",
        "Hedge fund LTCM di Amerika, yang dikelola dua peraih Nobel ekonomi, nyaris bangkrut dan harus diselamatkan konsorsium bank atas prakarsa The Fed.",
        "Harga minyak yang anjlok ke sekitar 11 dolar per barel memperparah krisis Rusia."
      ]
    },
    {
      title: "G20 dibentuk", checked: true, region: "dunia", field: "ekonomi",
      context: "Krisis Asia dan Rusia menunjukkan bahwa masalah di negara berkembang bisa mengguncang dunia. Negara kaya G7 mengajak ekonomi besar lain, termasuk Indonesia, untuk berkoordinasi.",
      date: "1999-12-15", sources: ["https://en.wikipedia.org/wiki/G20"],
      facts: [
        "Dibentuk September 1999 sebagai forum menteri keuangan dan gubernur bank sentral setelah Krisis Asia; Indonesia salah satu anggotanya.",
        "Naik menjadi pertemuan kepala negara setelah krisis 2008.",
        "Indonesia memegang presidensi G20 tahun 2022, puncaknya KTT di Bali."
      ]
    },
    {
      title: "Euro diluncurkan", checked: true, region: "eropa", field: "ekonomi",
      context: "Setelah dua perang dunia, Eropa ingin mengikat negara-negaranya lewat ekonomi. Mata uang bersama adalah langkah paling ambisius, walau tanpa anggaran dan pengawasan fiskal bersama.",
      date: "1999-01-01", sources: ["https://en.wikipedia.org/wiki/Euro"],
      facts: [
        "Sebelas negara mengunci kurs dan memakai euro untuk transaksi nontunai; uang kertas dan koin baru beredar 1 Januari 2002.",
        "Negara anggota tidak bisa lagi mendevaluasi mata uang sendiri saat krisis, kelemahan yang terbuka di krisis Yunani."
      ],
      effects: [
        ["Uang kertas dan koin euro beredar", "Euro yang lahir di atas kertas pada 1999 muncul sebagai uang tunai tiga tahun kemudian."],
        ["Krisis utang Yunani", "Bunga murah ala Jerman membuat Yunani berutang besar tanpa bisa mendevaluasi mata uang."]
      ]
    },
    {
      title: "Dot-com bubble pecah", checked: true, region: "amerika", field: "ekonomi",
      effects: [["Tiger Management ditutup", "Robertson menolak ikut membeli saham internet, investornya kabur, dan ia menutup Tiger saat bubble mulai pecah."], ["Lehman Brothers bangkrut", "The Fed memangkas bunga setelah dot-com pecah, ikut memicu bubble perumahan."]],
      context: "Internet baru menyebar dan investor membayar mahal saham perusahaan yang bahkan belum untung. Bunga yang naik dan laba yang tak kunjung datang memecahkan bubble itu.",
      date: "2000-03-10", sources: ["https://en.wikipedia.org/wiki/Dot-com_bubble"],
      note: "Nasdaq di puncak",
      facts: [
        "Indeks Nasdaq mencapai 5.048 lalu kehilangan hampir 80 persen nilainya sampai Oktober 2002.",
        "Ratusan startup internet bangkrut, tapi Amazon dan Google bertahan dan menjadi raksasa.",
        "Satu dekade kemudian giliran startup Indonesia seperti Tokopedia dan Gojek tumbuh dengan venture capital."
      ]
    },
    {
      title: "Tiongkok masuk WTO", checked: true, region: "asia", field: "ekonomi",
      context: "Setelah 15 tahun negosiasi, Tiongkok setuju membuka pasarnya dengan imbalan akses ke pasar dunia. Buruh murah dan investasi asing menjadikannya pusat manufaktur global.",
      date: "2001-12-11", sources: ["https://en.wikipedia.org/wiki/China_and_the_World_Trade_Organization"],
      facts: [
        "Ekspor Tiongkok melonjak hampir tujuh kali lipat dalam satu dekade; negara itu menjadi 'pabrik dunia'.",
        "Kebutuhan bahan bakunya memicu 'supercycle' komoditas: batu bara, sawit, nikel, dan karet Indonesia laris.",
        "Di Amerika, ekonom menyebut gelombang impor ini sebagai 'China shock' yang menutup banyak pabrik."
      ],
      effects: [
        ["Harga BBM naik 2005 dan BLT", "Pabrik-pabrik Tiongkok menyedot minyak dunia, sehingga harganya terus naik."],
        ["Bayan Resources melantai di bursa", "Pabrik-pabrik Tiongkok yang melesat menyedot batu bara Indonesia."],
        ["Tiongkok menyalip Jepang", "Satu dekade ekspor besar-besaran menjadikannya ekonomi nomor dua dunia."],
        ["Bakrie membeli Kaltim Prima Coal", "Permintaan batu bara Tiongkok membuat tambang Kalimantan jadi rebutan."],
        ["IPO Adaro Energy", "Boom batu bara mengantar IPO terbesar Bursa Efek Indonesia saat itu."],
        ["Larangan ekspor bijih nikel", "Kebutuhan baja dan baterai Tiongkok mendorong Indonesia menahan nikel agar diolah di dalam negeri."]
      ]
    },
    {
      title: "Lehman Brothers bangkrut", checked: true, region: "amerika", field: "ekonomi",
      context: "Bank-bank Amerika menumpuk surat berharga dari kredit rumah berisiko tinggi. Ketika harga rumah turun, kerugian menyebar dan pemerintah memutuskan tidak menalangi Lehman, memicu kepanikan global.",
      date: "2008-09-15", sources: ["https://en.wikipedia.org/wiki/Bankruptcy_of_Lehman_Brothers"],
      facts: [
        "Bank investasi berumur 158 tahun itu bangkrut dengan aset sekitar 600 miliar dolar, kebangkrutan terbesar dalam sejarah Amerika.",
        "Pemicunya kredit perumahan subprime yang dikemas menjadi surat berharga dan tersebar ke seluruh dunia.",
        "Di Indonesia, saham-saham Grup Bakrie anjlok dan perdagangan Bursa Efek Indonesia dihentikan tiga hari pada Oktober 2008."
      ],
      effects: [
        ["Buffett menanam 5 miliar dolar di Goldman Sachs", "Saat tak ada yang berani memberi pinjaman, Buffett datang membawa uang dengan syarat menguntungkan."],
        ["Berkshire membeli saham BYD", "Di tengah krisis, Berkshire membeli saham pertumbuhan di Tiongkok yang sedang murah."],
        ["Bitcoin lahir", "Krisis dan dana talangan bank menjadi latar lahirnya uang digital tanpa bank."],
        ["Bank-bank Islandia runtuh", "Pasar kredit beku, bank Islandia yang hidup dari pinjaman jangka pendek tidak bisa membayar."],
        ["Bank Century diselamatkan", "Kepanikan krisis global jadi alasan pemerintah menyelamatkan bank kecil agar tidak menular."],
        ["G20 menjadi KTT kepala negara", "Krisis 2008 menaikkan G20 menjadi forum para presiden."],
        ["Krisis utang Yunani", "Resesi global membongkar defisit Yunani yang selama ini disembunyikan."],
        ["Taper tantrum", "The Fed mencetak uang besar-besaran; isyarat menghentikannya kemudian mengguncang pasar."]
      ]
    },
    {
      title: "G20 menjadi KTT kepala negara", checked: true, region: "dunia", field: "ekonomi",
      context: "Krisis 2008 terlalu besar untuk ditangani negara kaya sendirian, dan Tiongkok serta negara berkembang punya cadangan dana besar. G20 menggantikan G8 sebagai forum ekonomi utama dunia.",
      date: "2008-11-15", sources: ["https://en.wikipedia.org/wiki/2008_G20_Washington_summit"],
      facts: [
        "KTT pertama G20 digelar di Washington; Presiden SBY ikut hadir.",
        "Negara anggota sepakat stimulus besar-besaran dan memperkuat IMF."
      ],
      effects: [
        ["KTT G20 Bali", "Forum yang naik kelas setelah 2008 kemudian dipimpin Indonesia."]
      ]
    },
    {
      title: "Krisis utang Yunani", checked: true, region: "eropa", field: "ekonomi",
      effects: [["Draghi berjanji menyelamatkan euro", "Krisis yang menular dari Yunani ke Spanyol dan Italia membuat pasar bertaruh euro akan pecah."], ["Referendum Brexit", "Krisis zona euro memperbesar keraguan warga Inggris terhadap Uni Eropa."]],
      context: "Masuk euro membuat Yunani bisa meminjam semurah Jerman meski ekonominya lemah. Setelah krisis 2008, terungkap angka defisitnya dimanipulasi, dan pasar menolak meminjami lagi.",
      date: "2010-05-02", sources: ["https://en.wikipedia.org/wiki/Greek_government-debt_crisis"],
      facts: [
        "Yunani menerima paket talangan pertama 110 miliar euro dari Uni Eropa dan IMF.",
        "Pemerintah baru mengakui defisit anggaran ternyata jauh lebih besar dari yang dilaporkan.",
        "Tahun 2015 Yunani menjadi negara maju pertama yang menunggak pembayaran ke IMF."
      ]
    },
    {
      title: "Taper tantrum", checked: true, region: "amerika", field: "ekonomi",
      effects: [["Krisis lira Turki", "Turki, seperti Indonesia, masuk kelompok 'Fragile Five' yang paling rentan saat dolar murah ditarik; kerentanannya meledak pada 2018."]],
      context: "Setelah 2008, The Fed membeli obligasi besar-besaran, dan dolar murah mengalir ke negara berkembang termasuk Indonesia. Sekadar isyarat akan berhenti sudah cukup membuat modal itu kabur.",
      date: "2013-05-22", sources: ["https://en.wikipedia.org/wiki/Taper_tantrum"],
      facts: [
        "Ketua The Fed Ben Bernanke mengisyaratkan pengurangan pembelian obligasi; modal asing kabur dari negara berkembang.",
        "Indonesia masuk kelompok 'Fragile Five' bersama Brasil, India, Turki, dan Afrika Selatan.",
        "Rupiah melemah dari sekitar Rp9.700 ke atas Rp12.000 per dolar AS dalam beberapa bulan."
      ]
    },
    {
      title: "Tax amnesty Indonesia", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Joko Widodo"],
      context: "Rasio pajak Indonesia rendah dan banyak harta warga kaya disimpan di luar negeri, terutama Singapura. Menjelang pertukaran data pajak otomatis antarnegara, pemerintah menawarkan pengampunan dengan tebusan kecil.",
      date: "2016-07-01", end: "2017-03-31", sources: ["https://en.wikipedia.org/wiki/Tax_amnesty"],
      facts: [
        "Program pengampunan pajak menjaring deklarasi harta sekitar Rp4.850 triliun, salah satu yang terbesar di dunia.",
        "Banyak konglomerat ikut, sebagian memulangkan dana dari Singapura."
      ]
    },
    {
      title: "Perang dagang Amerika–Tiongkok", checked: true, region: "dunia", field: "ekonomi",
      context: "Amerika menuding Tiongkok mencuri teknologi dan menikmati surplus dagang yang tidak adil. Tarif balas-membalas menandai berakhirnya era globalisasi yang mulus.",
      date: "2018-07-06", sources: ["https://en.wikipedia.org/wiki/China–United_States_trade_war"],
      facts: [
        "Amerika mengenakan tarif 25 persen atas barang Tiongkok senilai 34 miliar dolar, Tiongkok langsung membalas.",
        "Sebagian pabrik pindah dari Tiongkok ke Vietnam, Meksiko, dan Indonesia."
      ],
      effects: [
        ["Tarif 'Liberation Day' Trump", "Babak kedua perang tarif, kali ini menyasar hampir semua negara termasuk Indonesia."]
      ]
    },
    {
      title: "Larangan ekspor bijih nikel", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Joko Widodo"],
      effects: [["Insentif PPN mobil listrik", "Nikel yang ditahan di dalam negeri perlu pasar: baterai dan mobil listrik buatan Indonesia."], ["Pabrik sel baterai Hyundai–LG diresmikan", "Kewajiban mengolah nikel di dalam negeri menarik pabrikan baterai kendaraan listrik."]],
      context: "Nikel adalah bahan penting baja tahan karat dan baterai kendaraan listrik. Indonesia ingin naik kelas dari penjual bahan mentah menjadi pengolah, kebijakan yang disebut hilirisasi, walau sebagian besar smelternya dibangun investor Tiongkok.",
      date: "2020-01-01", sources: ["https://en.wikipedia.org/wiki/Nickel_mining_in_Indonesia"],
      facts: [
        "Indonesia, pemilik cadangan nikel terbesar dunia, melarang ekspor bijih mentah agar diolah di smelter dalam negeri.",
        "Menurut pemerintah, nilai ekspor produk nikel olahan melonjak dari sekitar 3 miliar dolar (2019) menjadi lebih dari 30 miliar dolar per tahun.",
        "Uni Eropa menggugat ke WTO dan menang di tingkat panel (2022); Indonesia banding."
      ]
    },
    {
      title: "WHO menyatakan pandemi COVID-19", checked: true, region: "dunia", field: "ekonomi",
      context: "Virus baru dari Wuhan menyebar ke seluruh dunia dalam hitungan minggu. Penutupan perbatasan dan pembatasan sosial menghentikan sebagian besar kegiatan ekonomi secara bersamaan.",
      date: "2020-03-11", sources: ["https://en.wikipedia.org/wiki/COVID-19_pandemic"],
      facts: [
        "Sembilan hari sebelumnya Indonesia mengumumkan dua kasus pertama.",
        "Ekonomi dunia menyusut sekitar 3 persen pada 2020, resesi terdalam sejak Great Depression.",
        "Bank sentral di seluruh dunia memangkas bunga dan mencetak uang; e-commerce dan bank digital melesat."
      ],
      effects: [
        ["Larangan ekspor batu bara sebulan", "Saat ekonomi pulih dari pandemi, harga batu bara meroket; penambang memilih ekspor ketimbang memasok PLN sehingga stok pembangkit menipis."],
        ["Gojek dan Tokopedia merger menjadi GoTo", "Pandemi mendorong belanja dan pesan antar daring, sekaligus mendorong konsolidasi startup."],
        ["Indonesia resmi resesi", "Pembatasan sosial menghentikan konsumsi dan investasi."],
        ["The Fed menaikkan bunga tercepat dalam 40 tahun", "Stimulus jumbo dan rantai pasok yang putus memicu inflasi."],
        ["Sritex dinyatakan pailit", "Permintaan tekstil runtuh saat pandemi, utang Sritex macet sejak 2021."]
      ]
    },
    {
      title: "Indonesia resmi resesi", checked: true, region: "indonesia", field: "ekonomi",
      context: "Pembatasan sosial berskala besar menekan konsumsi rumah tangga, mesin utama ekonomi Indonesia. Pemerintah melebarkan defisit di atas 3 persen dan Bank Indonesia ikut membeli surat utang negara.",
      date: "2020-11-05", sources: ["https://en.wikipedia.org/wiki/COVID-19_recession"],
      facts: [
        "BPS mengumumkan ekonomi kuartal III 2020 minus 3,49 persen, setelah minus 5,32 persen di kuartal II.",
        "Ini resesi pertama Indonesia sejak krisis 1998.",
        "Sebulan sebelumnya DPR mengesahkan UU Cipta Kerja (5 Oktober 2020) dengan alasan mempercepat pemulihan."
      ]
    },
    {
      title: "Rusia menginvasi Ukraina", checked: true, region: "eropa", field: "perang",
      context: "Rusia dan Ukraina adalah pemasok besar energi, gandum, dan pupuk dunia. Perang ini memicu lonjakan harga yang menguntungkan eksportir komoditas seperti Indonesia, tapi memperparah inflasi global.",
      date: "2022-02-24", sources: ["https://en.wikipedia.org/wiki/Economic_impact_of_the_Russian_invasion_of_Ukraine"],
      facts: [
        "Harga gas Eropa, gandum, dan minyak melonjak; harga batu bara Newcastle sempat di atas 400 dolar per ton.",
        "Penambang batu bara Indonesia mencetak laba rekor; Low Tuck Kwong (Bayan) melesat ke jajaran orang terkaya.",
        "Indonesia sempat melarang ekspor minyak goreng (April–Mei 2022) setelah harga CPO melonjak."
      ],
      effects: [
        ["Aset bank sentral Rusia dibekukan", "Barat membalas invasi dengan sanksi keuangan terberat yang pernah dijatuhkan ke negara besar."],
        ["Larangan ekspor minyak goreng dan CPO", "Pasokan minyak bunga matahari Ukraina terputus dan harga minyak nabati dunia melonjak."],
        ["Harga BBM subsidi naik 2022", "Harga minyak yang melonjak membuat subsidi BBM membengkak."],
        ["The Fed menaikkan bunga tercepat dalam 40 tahun", "Harga energi dan pangan mendorong inflasi Amerika ke 9,1 persen."]
      ]
    },
    {
      title: "The Fed menaikkan bunga tercepat dalam 40 tahun", checked: true, region: "amerika", field: "ekonomi",
      context: "Stimulus pandemi, rantai pasok yang macet, dan harga energi yang melonjak membuat inflasi Amerika tertinggi sejak 1981. The Fed, yang sempat menyebut inflasi 'sementara', harus mengejar ketertinggalan.",
      date: "2022-03-16", sources: ["https://en.wikipedia.org/wiki/2021–2023_inflation_surge"],
      facts: [
        "Suku bunga acuan naik dari hampir nol ke 5,25–5,5 persen dalam 16 bulan.",
        "Dolar menguat; rupiah sempat melemah melewati Rp15.700 per dolar, dan Bank Indonesia ikut menaikkan bunga.",
        "Valuasi startup teknologi anjlok; saham GoTo dan Bukalapak jatuh jauh di bawah harga IPO."
      ],
      effects: [
        ["Silicon Valley Bank runtuh", "Kenaikan bunga memukul nilai obligasi yang dipegang bank."]
      ]
    },
    {
      title: "KTT G20 Bali", checked: true, region: "indonesia", field: "politik",
      context: "Indonesia memimpin G20 di tengah perang Rusia–Ukraina yang membelah anggota. KTT berhasil menghasilkan deklarasi bersama, yang saat itu dianggap capaian diplomasi Indonesia.",
      date: "2022-11-15", end: "2022-11-16", sources: ["https://en.wikipedia.org/wiki/2022_G20_Bali_summit"],
      facts: [
        "Pertama kalinya Indonesia memegang presidensi G20; Presiden Jokowi menjadi tuan rumah.",
        "Diluncurkan Pandemic Fund dan kemitraan transisi energi JETP senilai 20 miliar dolar AS untuk Indonesia."
      ]
    },
    {
      title: "Silicon Valley Bank runtuh", checked: true, region: "amerika", field: "ekonomi",
      effects: [["Credit Suisse diambil alih UBS", "Kepanikan bank Amerika menular ke bank Eropa yang sudah lemah."]],
      context: "SVB menampung dana startup yang melimpah saat bunga nol dan menanamkannya di obligasi jangka panjang. Saat bunga naik, nilai obligasi itu turun, nasabah panik, dan penarikan lewat aplikasi berlangsung sangat cepat.",
      date: "2023-03-10", sources: ["https://en.wikipedia.org/wiki/Collapse_of_Silicon_Valley_Bank"],
      facts: [
        "Nasabah menarik 42 miliar dolar dalam sehari setelah bank rugi dari obligasi; salah satu kebangkrutan bank terbesar dalam sejarah Amerika.",
        "Dua hari kemudian Signature Bank ditutup, dan seminggu kemudian Credit Suisse diambil alih UBS."
      ]
    },
    {
      title: "Indonesia bergabung dengan BRICS", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Prabowo Subianto"],
      context: "BRICS ingin menjadi penyeimbang dominasi Barat dan dolar dalam ekonomi dunia. Indonesia, yang menganut politik bebas aktif, memilih masuk sambil tetap menjalin hubungan dengan Barat.",
      date: "2025-01-06", sources: ["https://en.wikipedia.org/wiki/BRICS"],
      facts: [
        "Indonesia menjadi anggota penuh BRICS, kelompok yang dimotori Brasil, Rusia, India, Tiongkok, dan Afrika Selatan.",
        "Langkah ini diumumkan di awal pemerintahan Presiden Prabowo Subianto."
      ]
    },
    {
      title: "Tarif 'Liberation Day' Trump", checked: true, region: "amerika", field: "ekonomi",
      who: ["Scott Bessent"],
      effects: [["Harga emas menembus 4.000 dolar", "Perang tarif menambah ketidakpastian; investor dan bank sentral lari ke emas."]],
      context: "Trump menganggap defisit dagang Amerika sebagai kerugian dan ingin memindahkan pabrik kembali ke Amerika. Tarif dihitung dari besarnya defisit dengan tiap negara, sehingga Indonesia yang surplus dagang dengan Amerika ikut terkena tinggi.",
      date: "2025-04-02", sources: ["https://en.wikipedia.org/wiki/Liberation_Day_tariffs", "https://ekonomi.bisnis.com/read/20260221/9/1954594/tarif-trump-dinyatakan-ilegal-ri-akan-diskusi-lebih-lanjut-dengan-as"],
      facts: [
        "Presiden Donald Trump mengumumkan tarif impor untuk hampir semua negara; Indonesia awalnya dikenai 32 persen.",
        "Bursa dunia anjlok dua hari berturut-turut, IHSG sempat dihentikan perdagangannya saat dibuka setelah libur Lebaran.",
        "Lewat negosiasi, tarif untuk Indonesia turun menjadi 19 persen pada Juli 2025.",
        "Februari 2026, Mahkamah Agung Amerika membatalkan tarif ini: presiden tidak berwenang memasangnya dengan undang-undang darurat. Pemerintah Amerika lalu memakai aturan lain."
      ]
    },
    {
      title: "Hiperinflasi Jerman", checked: true, region: "eropa", field: "ekonomi",
      who: ["Adolf Hitler"],
      context: "Jerman kalah perang dan dibebani pampasan besar oleh Perjanjian Versailles. Ketika Prancis menduduki Ruhr karena pembayaran tertunda, pemerintah membayar pekerja yang mogok dengan uang cetakan baru.",
      date: "1923-11-15", sources: ["https://en.wikipedia.org/wiki/Hyperinflation_in_the_Weimar_Republic"],
      note: "Rentenmark diterbitkan",
      facts: [
        "Pada November 1923 satu dolar AS setara sekitar 4,2 triliun mark kertas; orang membawa uang gaji dengan gerobak.",
        "Pemicunya pemerintah Weimar mencetak uang untuk membayar pampasan Perang Dunia I dan menggaji pekerja yang mogok di Ruhr.",
        "Rentenmark baru (1 Rentenmark = 1 triliun mark lama) menghentikan inflasi, tapi tabungan kelas menengah sudah lenyap, lahan subur bagi Hitler."
      ],
      effects: [
        ["Mark Jerman lahir dan Blokade Berlin", "Trauma hiperinflasi 1923 membuat Jerman Barat dan Bundesbank sangat menjaga nilai mark."],
        ["Crash Wall Street dan awal Great Depression", "Jerman hidup dari pinjaman Amerika setelah 1924; begitu kredit itu berhenti pada 1929, ekonominya ambruk lagi."]
      ]
    },
    {
      title: "Oeang Republik Indonesia (ORI) diterbitkan", checked: true, region: "indonesia", field: "ekonomi",
      context: "Setahun setelah proklamasi, Indonesia masih memakai uang Jepang dan uang Belanda (NICA). Mencetak uang sendiri adalah pernyataan kedaulatan sekaligus cara membiayai perjuangan.",
      date: "1946-10-30", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah"],
      note: "Kini diperingati sebagai Hari Oeang",
      facts: [
        "Uang pertama Republik Indonesia, ditandatangani Menteri Keuangan A.A. Maramis.",
        "Di Jawa dan Madura, 1 rupiah ORI ditukar dengan 50 rupiah uang Jepang.",
        "Selama revolusi beredar bersamaan dengan uang NICA milik Belanda dan uang daerah (ORIDA), sehingga kurs dan harga kacau."
      ],
      effects: [
        ["ORIDA, uang daerah Republik", "ORI sulit menjangkau daerah yang terputus blokade, sehingga daerah diizinkan mencetak uang sendiri."],
        ["Gunting Sjafruddin", "Banyaknya jenis uang dan uang beredar membuat pemerintah perlu memotong dan menyatukannya."]
      ]
    },
    {
      title: "Gunting Sjafruddin", checked: true, region: "indonesia", field: "ekonomi",
      effects: [["Bank Indonesia berdiri", "Sjafruddin, yang menertibkan uang lewat pengguntingan, kemudian menjadi gubernur pertama Bank Indonesia."]],
      who: ["Mohammad Hatta", "Sjafruddin Prawiranegara"],
      context: "Setelah pengakuan kedaulatan, berbagai jenis uang beredar dan pemerintah kekurangan dana. Memotong uang secara harfiah adalah cara cepat mengurangi uang beredar sekaligus meminjam dari rakyat.",
      date: "1950-03-10", sources: ["https://en.wikipedia.org/wiki/Sjafruddin_Prawiranegara"],
      facts: [
        "Menteri Keuangan Sjafruddin Prawiranegara memerintahkan uang kertas Rp5 ke atas digunting dua.",
        "Bagian kiri tetap berlaku dengan setengah nilai, bagian kanan ditukar dengan obligasi negara.",
        "Tujuannya menyedot uang beredar dan menekan inflasi dalam sekali jalan."
      ]
    },
    {
      title: "Program Benteng", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Sumitro Djojohadikusumo"],
      context: "Ekonomi awal kemerdekaan masih dikuasai perusahaan Belanda dan pedagang Tionghoa. Pemerintah ingin melahirkan kelas pengusaha pribumi lewat perlakuan istimewa, tapi justru melahirkan budaya bisnis yang bergantung pada izin.",
      date: "1950-04", approx: true, sources: ["https://en.wikipedia.org/wiki/Benteng_program"],
      facts: [
        "Pemerintah memberi lisensi impor dan kredit khusus kepada pengusaha pribumi untuk menandingi dominasi perusahaan Belanda dan Tionghoa.",
        "Banyak penerima lisensi hanya meminjamkan nama ke pengusaha Tionghoa, praktik yang dijuluki 'Ali-Baba'.",
        "Program dihentikan 1957; pola bisnis yang bergantung pada izin dan kedekatan dengan pejabat terus hidup di era Orde Baru."
      ],
      effects: [
        ["PP 10/1959 melarang pedagang asing di desa", "Semangat 'ekonomi nasional' Program Benteng berlanjut ke pembatasan pedagang asing."],
        ["Nasionalisasi perusahaan Belanda", "Kegagalan membangun pengusaha nasional lewat lisensi berujung pada pengambilalihan langsung."]
      ]
    },
    {
      title: "Bank Indonesia berdiri", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Sjafruddin Prawiranegara"],
      context: "Republik yang merdeka butuh bank sentral sendiri untuk mengatur uang dan kredit. De Javasche Bank, warisan kolonial, dinasionalisasi dan diubah menjadi Bank Indonesia.",
      date: "1953-07-01", sources: ["https://en.wikipedia.org/wiki/Bank_Indonesia"],
      facts: [
        "Menggantikan De Javasche Bank, bank sirkulasi zaman Belanda yang didirikan 1828 dan dinasionalisasi 1951.",
        "Gubernur pertamanya Sjafruddin Prawiranegara.",
        "Baru menjadi bank sentral yang independen dari pemerintah lewat UU 1999, salah satu syarat IMF."
      ],
      effects: [
        ["Bank Indonesia menjadi independen", "Lima puluh tahun di bawah kendali pemerintah sebelum dipisahkan."]
      ]
    },
    {
      title: "Kudeta Park Chung-hee dan lahirnya chaebol", checked: true, region: "asia", field: "politik",
      context: "Korea Selatan pascaperang sangat miskin dan bergantung bantuan Amerika. Park memilih jalan industrialisasi yang dipimpin negara bersama grup keluarga, model yang mirip dengan hubungan Orde Baru dan konglomerat.",
      date: "1961-05-16", sources: ["https://en.wikipedia.org/wiki/Park_Chung_Hee", "https://en.wikipedia.org/wiki/Chaebol"],
      facts: [
        "Jenderal Park Chung-hee merebut kekuasaan; saat itu Korea Selatan lebih miskin dari banyak negara Afrika.",
        "Negara mengarahkan kredit murah ke grup keluarga seperti Samsung, Hyundai, LG, dan Daewoo dengan target ekspor.",
        "Pendapatan per kapita Korea melonjak puluhan kali lipat dalam tiga dekade, dijuluki 'Keajaiban Sungai Han'."
      ],
      effects: [
        ["Mobil nasional Timor", "Mobil Timor sebenarnya Kia Sephia buatan chaebol Korea yang diimpor utuh dengan bebas bea."],
        ["Korea Selatan meminta bantuan IMF", "Chaebol tumbuh dengan utang besar; saat krisis 1997 banyak yang tidak sanggup bayar."]
      ]
    },
    {
      title: "Temasek didirikan", checked: true, region: "asia", field: "ekonomi",
      who: ["Lee Kuan Yew"],
      context: "Singapura yang baru merdeka membangun banyak perusahaan negara. Pemerintah memisahkan kepemilikan dari pengelolaan lewat Temasek agar perusahaan-perusahaan itu dijalankan secara komersial.",
      date: "1974-06-25", sources: ["https://en.wikipedia.org/wiki/Temasek_Holdings"],
      facts: [
        "Dana investasi milik pemerintah Singapura untuk mengelola saham negara di Singapore Airlines, DBS, SingTel, dan lainnya.",
        "Portofolionya kini sekitar 400 miliar dolar Singapura.",
        "Model Temasek jadi rujukan Malaysia (Khazanah) dan Indonesia (Danantara)."
      ],
      effects: [
        ["Indosat dijual ke STT Singapura", "Anak usaha Temasek, ST Telemedia, membeli 41,94% saham Indosat."],
        ["Danantara diluncurkan", "Danantara dibentuk meniru pola Temasek: BUMN dikelola satu holding investasi."]
      ]
    },
    {
      title: "Revolusi Iran dan guncangan minyak kedua", checked: true, region: "asia", field: "ekonomi",
      context: "Pemogokan dan revolusi menggulingkan Shah Iran, sekutu Amerika. Iran adalah salah satu produsen minyak terbesar, dan kepanikan pasar melipatgandakan harga.",
      date: "1979-01-16", sources: ["https://en.wikipedia.org/wiki/1979_oil_crisis"],
      note: "Shah meninggalkan Iran",
      facts: [
        "Produksi minyak Iran terhenti; harga minyak dunia naik lebih dari dua kali lipat sampai 1980.",
        "Indonesia kembali menikmati bonanza minyak, yang membiayai proyek-proyek industri berat era 1980-an."
      ],
      effects: [
        ["Perang Teluk", "Setelah revolusi, Irak menyerang Iran (1980–1988); utang perang yang menumpuk jadi salah satu alasan Saddam mencaplok Kuwait."],
        ["Volcker menaikkan suku bunga", "Lonjakan harga minyak kedua membuat inflasi Amerika menembus 13 persen."]
      ]
    },
    {
      title: "India membuka ekonominya", checked: true, region: "asia", field: "ekonomi",
      context: "Selama empat dekade India menjalankan ekonomi tertutup yang diatur negara dengan pertumbuhan lambat. Perang Teluk yang menaikkan harga minyak dan runtuhnya Soviet membuat cadangan devisanya habis.",
      date: "1991-07-24", sources: ["https://en.wikipedia.org/wiki/Economic_liberalisation_in_India"],
      note: "Anggaran Manmohan Singh",
      facts: [
        "Cadangan devisa India hanya cukup untuk sekitar tiga minggu impor; 47 ton emas digadaikan ke Bank of England dan Bank of Japan.",
        "Menteri Keuangan Manmohan Singh menghapus sebagian besar 'Licence Raj', izin berlapis yang mengatur industri sejak 1950-an.",
        "India kemudian menjadi salah satu ekonomi besar dengan pertumbuhan tercepat dunia."
      ]
    },
    {
      title: "Krisis Tequila di Meksiko", checked: true, region: "amerika", field: "ekonomi",
      effects: [["Krisis Asia dimulai di Thailand", "Dana talangan besar untuk Meksiko membuat investor yakin negara berkembang akan selalu ditolong, sehingga makin berani meminjamkan dolar jangka pendek ke Asia."]],
      context: "Meksiko baru masuk NAFTA dan menarik banyak modal asing lewat obligasi berbasis dolar. Pemberontakan Zapatista dan pembunuhan calon presiden membuat investor ragu dan menarik dananya.",
      date: "1994-12-20", sources: ["https://en.wikipedia.org/wiki/Mexican_peso_crisis"],
      facts: [
        "Meksiko mendevaluasi peso; dalam beberapa minggu nilainya hilang sekitar separuh.",
        "Amerika dan IMF menyiapkan paket penyelamatan sekitar 50 miliar dolar.",
        "Krisis ini jadi pratinjau pola yang terulang di Asia 1997: utang jangka pendek dolar dan kurs yang dipatok."
      ]
    },
    {
      title: "Korea Selatan meminta bantuan IMF", checked: true, region: "asia", field: "ekonomi",
      context: "Korea Selatan baru saja masuk OECD, klub negara maju. Tapi chaebol berutang jauh melebihi modalnya, dan bank-banknya bergantung pinjaman jangka pendek dari luar negeri.",
      date: "1997-12-03", sources: ["https://en.wikipedia.org/wiki/1997_Asian_financial_crisis"],
      facts: [
        "Paket penyelamatan sekitar 57 miliar dolar, terbesar dalam sejarah IMF saat itu.",
        "Sekitar 3,5 juta warga menyumbangkan perhiasan emas dalam kampanye pengumpulan emas untuk membantu negara membayar utang.",
        "Korea melunasi pinjaman IMF pada Agustus 2001, lebih cepat dari jadwal."
      ],
      effects: [
        ["Daewoo runtuh", "Program IMF menuntut chaebol berutang besar dirombak atau dibiarkan jatuh."]
      ]
    },
    {
      title: "Malaysia menolak IMF dan mematok ringgit", checked: true, region: "asia", field: "ekonomi",
      context: "Mahathir melihat syarat IMF di Indonesia dan Thailand memperparah krisis. Ia memilih menutup arus modal keluar, langkah yang dikecam pasar tapi kemudian dinilai sebagian ekonom ikut menstabilkan Malaysia.",
      date: "1998-09-01", sources: ["https://en.wikipedia.org/wiki/1997_Asian_financial_crisis", "https://en.wikipedia.org/wiki/Mahathir_Mohamad"],
      facts: [
        "Perdana Menteri Mahathir Mohamad memberlakukan kontrol modal dan mematok ringgit di 3,80 per dolar AS.",
        "Sehari kemudian ia memecat wakilnya, Anwar Ibrahim, yang berbeda pendapat soal penanganan krisis.",
        "Patokan ringgit baru dilepas 21 Juli 2005; para ekonom masih memperdebatkan apakah kontrol modal itu berhasil."
      ]
    },
    {
      title: "Bank Indonesia menjadi independen", checked: true, region: "indonesia", field: "ekonomi",
      effects: [["Perry Warjiyo mundur dari Bank Indonesia", "Independensi yang dijamin undang-undang sejak 1999 dipertanyakan lagi setelah revisi UU Bank Indonesia 2026."]],
      who: ["B. J. Habibie"],
      context: "Selama Orde Baru, Bank Indonesia sering dipakai pemerintah untuk menyalurkan kredit murah ke proyek dan kroni. Krisis dan BLBI menunjukkan bahayanya bank sentral yang tunduk pada penguasa.",
      date: "1999-05-17", sources: ["https://en.wikipedia.org/wiki/Bank_Indonesia"],
      note: "UU No. 23 Tahun 1999",
      facts: [
        "Bank Indonesia tidak lagi boleh diperintah presiden dan tidak boleh membiayai defisit pemerintah.",
        "Tugas tunggalnya menjaga kestabilan nilai rupiah.",
        "Pengawasan bank kemudian dipindahkan ke Otoritas Jasa Keuangan (OJK) mulai 2014."
      ]
    },
    {
      title: "Daewoo runtuh", checked: true, region: "asia", field: "ekonomi",
      context: "Daewoo tumbuh dengan prinsip 'terlalu besar untuk gagal', berekspansi lewat utang sampai ke Eropa Timur. Krisis 1997 dan reformasi pascakrisis membuat pemerintah Korea membiarkannya runtuh.",
      date: "1999-08", approx: true, sources: ["https://en.wikipedia.org/wiki/Daewoo"],
      facts: [
        "Grup terbesar kedua Korea Selatan itu bangkrut dengan utang sekitar 80 miliar dolar, kebangkrutan korporasi terbesar di dunia saat itu.",
        "Pendirinya, Kim Woo-choong, kabur ke luar negeri dan baru pulang 2005, lalu dihukum karena penipuan akuntansi.",
        "Divisi otomotifnya dibeli General Motors."
      ]
    },
    {
      title: "Argentina gagal bayar utang", checked: true, region: "amerika", field: "ekonomi",
      context: "Argentina mematok peso ke dolar untuk mematikan hiperinflasi 1980-an. Patokan itu membuat ekspornya mahal, utang menumpuk, dan setelah devaluasi Brasil, ekonominya terjun dalam resesi panjang.",
      date: "2001-12-23", sources: ["https://en.wikipedia.org/wiki/1998–2002_Argentine_great_depression"],
      facts: [
        "Argentina menyatakan gagal bayar sekitar 93 miliar dolar, terbesar dalam sejarah sampai saat itu.",
        "Sebelumnya pemerintah membatasi penarikan tabungan ('corralito'); kerusuhan menjatuhkan lima presiden dalam dua minggu.",
        "Patokan 1 peso = 1 dolar dilepas Januari 2002 dan peso kehilangan sekitar 70 persen nilainya."
      ],
      effects: [
        ["Javier Milei menang pemilu Argentina", "Dua dekade inflasi dan gagal bayar berulang membuat pemilih memilih kandidat paling radikal."]
      ]
    },
    {
      title: "Hiperinflasi Zimbabwe", checked: true, region: "dunia", field: "ekonomi",
      effects: [["Zimbabwe meluncurkan ZiG", "Setelah hiperinflasi, Zimbabwe berkali-kali mencoba menghidupkan mata uang sendiri yang dipercaya."]],
      context: "Penyitaan lahan pertanian komersial meruntuhkan produksi pangan dan ekspor. Pemerintah Mugabe membiayai belanjanya dengan mencetak uang tanpa batas.",
      date: "2008-11", sources: ["https://en.wikipedia.org/wiki/Hyperinflation_in_Zimbabwe"],
      facts: [
        "Inflasi bulanan mencapai sekitar 79,6 miliar persen; harga naik dua kali lipat kira-kira setiap sehari.",
        "Bank sentral mencetak uang kertas 100 triliun dolar Zimbabwe pada Januari 2009.",
        "Bermula dari reformasi tanah 2000 yang meruntuhkan pertanian; April 2009 Zimbabwe meninggalkan mata uangnya sendiri dan memakai dolar AS."
      ]
    },
    {
      title: "Bank-bank Islandia runtuh", checked: true, region: "eropa", field: "ekonomi",
      context: "Setelah privatisasi, tiga bank Islandia berekspansi agresif ke Eropa dengan menarik tabungan online dan pinjaman murah. Negara berpenduduk sekitar 300 ribu jiwa itu tak sanggup menalangi bank yang asetnya berkali lipat ekonominya.",
      date: "2008-10-06", sources: ["https://en.wikipedia.org/wiki/2008–2011_Icelandic_financial_crisis"],
      facts: [
        "Tiga bank terbesar, Glitnir, Landsbanki, dan Kaupthing, ambruk dalam seminggu; asetnya sekitar sepuluh kali PDB Islandia.",
        "Perdana Menteri Geir Haarde menutup pidatonya dengan 'Tuhan memberkati Islandia'.",
        "Islandia membiarkan bank-banknya bangkrut dan mengadili para bankirnya, berbeda dari negara lain yang menalangi."
      ]
    },
    {
      title: "Tiongkok menyalip Jepang", checked: true, region: "asia", field: "ekonomi",
      effects: [["Tiongkok menerapkan 'tiga garis merah'", "Pertumbuhan yang ditopang properti dan utang membuat Beijing mulai mengerem."]],
      context: "Tiga dekade pertumbuhan rata-rata sekitar 10 persen setahun mengubah Tiongkok dari negara miskin menjadi raksasa. Sementara itu Jepang terjebak dalam stagnasi sejak gelembungnya pecah.",
      date: "2010-08-16", sources: ["https://en.wikipedia.org/wiki/Economy_of_China"],
      facts: [
        "Data kuartal II 2010 menunjukkan ekonomi Tiongkok melewati Jepang dan menjadi terbesar kedua di dunia.",
        "Tiongkok menjadi mitra dagang terbesar Indonesia, pembeli utama batu bara, sawit, dan nikel."
      ]
    },
    {
      title: "Evergrande gagal bayar", checked: true, region: "asia", field: "ekonomi",
      context: "Properti menjadi mesin utama ekonomi Tiongkok, dan pengembang meminjam besar-besaran untuk membangun. Pemerintah Beijing membatasi utang pengembang pada 2020, dan Evergrande yang paling berutang jatuh lebih dulu.",
      date: "2021-12-09", sources: ["https://en.wikipedia.org/wiki/Evergrande_Group"],
      facts: [
        "Pengembang properti terbesar Tiongkok itu dinyatakan gagal bayar dengan kewajiban sekitar 300 miliar dolar.",
        "Krisis properti Tiongkok menekan permintaan baja dan bahan bangunan, termasuk nikel dan batu bara dari Indonesia.",
        "Pengadilan Hong Kong memerintahkan likuidasi Evergrande pada Januari 2024."
      ]
    },
    {
      title: "Javier Milei menang pemilu Argentina", checked: true, region: "amerika", field: "politik",
      context: "Argentina sudah sembilan kali gagal bayar utang dan hampir selalu dilanda inflasi tinggi. Pemilih yang frustrasi memilih orang luar yang berjanji membongkar negara dan bahkan bank sentral.",
      date: "2023-11-19", sources: ["https://en.wikipedia.org/wiki/Javier_Milei"],
      facts: [
        "Ekonom libertarian yang berkampanye dengan gergaji mesin itu menjanjikan pemangkasan besar-besaran belanja negara.",
        "Inflasi tahunan Argentina saat itu di atas 140 persen; ia mendevaluasi peso lebih dari 50 persen di bulan pertama."
      ]
    },
    {
      title: "LPS mulai menjamin simpanan", checked: true, region: "indonesia", field: "ekonomi",
      date: "2005-09-22", sources: ["https://en.wikipedia.org/wiki/Indonesia_Deposit_Insurance_Corporation"],
      context: "Saat krisis 1998 Indonesia tidak punya penjaminan simpanan, sehingga penutupan bank memicu rush. Pemerintah sempat menjamin semua simpanan tanpa batas (blanket guarantee), lalu menggantinya dengan lembaga penjamin yang dibatasi.",
      facts: [
        "Lembaga Penjamin Simpanan mengambil alih penjaminan penuh pemerintah yang berlaku sejak 1998.",
        "Batas penjaminan kini Rp2 miliar per nasabah per bank, dengan syarat bunga simpanan tidak melebihi bunga penjaminan LPS."
      ],
      effects: [
        ["UU P2SK disahkan", "Model penjaminan LPS diperluas ke polis asuransi."],
        ["Bank Century diselamatkan", "LPS yang menanggung biaya penyelamatan Century, yang membengkak menjadi Rp6,7 triliun."]
      ]
    },
    {
      title: "Indonesia melunasi utang IMF", checked: true, region: "indonesia", field: "ekonomi",
      date: "2006-10", sources: ["https://en.wikipedia.org/wiki/International_Monetary_Fund"],
      context: "Program IMF sejak 1997 meninggalkan trauma politik dan utang. Pemerintah SBY memutuskan melunasi lebih cepat agar kebijakan ekonomi tidak lagi didikte IMF.",
      facts: [
        "Sisa pinjaman sekitar 3,2 miliar dolar AS dilunasi lebih awal dari jadwal 2010.",
        "Program IMF sendiri sudah berakhir 31 Desember 2003; tahun 2007 forum donor CGI juga dibubarkan."
      ]
    },
    {
      title: "BEJ dan BES bergabung menjadi BEI", checked: true, region: "indonesia", field: "ekonomi",
      date: "2007-12-01", sources: ["https://en.wikipedia.org/wiki/Indonesia_Stock_Exchange"],
      context: "Indonesia punya dua bursa: Bursa Efek Jakarta untuk saham dan Bursa Efek Surabaya untuk obligasi dan derivatif. Penggabungan dilakukan agar pasar modal lebih efisien dan menarik investor.",
      facts: [
        "Bursa Efek Indonesia lahir dari penggabungan keduanya.",
        "Kurang dari setahun kemudian, BEI menghentikan perdagangan tiga hari saat krisis global Oktober 2008."
      ]
    },
    {
      title: "OJK dibentuk", checked: true, region: "indonesia", field: "ekonomi",
      effects: [["Jiwasraya gagal bayar polis", "OJK yang mengawasi asuransi sejak 2013 tidak menghentikan produk bermasalah ini; BPK menilai seharusnya dicabut sejak 2016."]],
      date: "2011-11-22", sources: ["https://en.wikipedia.org/wiki/Financial_Services_Authority_(Indonesia)"],
      note: "UU No. 21 Tahun 2011",
      context: "Kasus Bank Century dan skandal di pasar modal menunjukkan pengawasan keuangan yang terpecah antara Bank Indonesia dan Bapepam-LK. Satu lembaga dibentuk untuk mengawasi bank, pasar modal, asuransi, dan lembaga keuangan lain.",
      facts: [
        "Otoritas Jasa Keuangan mengawasi pasar modal mulai 2013 dan perbankan mulai 2014.",
        "Kini OJK juga mengawasi pinjaman daring (pinjol) dan aset kripto."
      ]
    },
    {
      title: "Larangan ekspor batu bara sebulan", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Joko Widodo"],
      date: "2022-01-01", sources: ["https://en.wikipedia.org/wiki/Coal_in_Indonesia"],
      context: "Harga batu bara dunia melonjak, dan penambang lebih suka mengekspor daripada memasok PLN dengan harga patokan. Stok pembangkit listrik menipis dan jutaan pelanggan terancam padam.",
      facts: [
        "Pemerintah melarang ekspor batu bara selama Januari 2022 sampai kewajiban pasokan dalam negeri (DMO) dipenuhi.",
        "Jepang, Korea Selatan, dan Filipina memprotes karena bergantung pada batu bara Indonesia."
      ]
    },
    {
      title: "Harga BBM subsidi naik 2022", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Joko Widodo"],
      date: "2022-09-03", sources: ["https://en.wikipedia.org/wiki/Economy_of_Indonesia"],
      context: "Harga minyak dunia melonjak setelah perang Ukraina, dan subsidi energi membengkak lebih dari Rp500 triliun. Pemerintah memilih menaikkan harga sambil memberi bantuan tunai.",
      facts: [
        "Pertalite naik dari Rp7.650 menjadi Rp10.000 per liter, Solar dari Rp5.150 menjadi Rp6.800.",
        "Inflasi Indonesia naik ke kisaran 6 persen, tertinggi dalam tujuh tahun."
      ]
    },
    {
      title: "PPN 12 persen untuk barang mewah", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Prabowo Subianto"],
      date: "2025-01-01", sources: ["https://en.wikipedia.org/wiki/Taxation_in_Indonesia"],
      context: "UU Harmonisasi Perpajakan 2021 menjadwalkan kenaikan PPN dari 11 ke 12 persen. Setelah protes luas, pemerintah Prabowo membatasinya hanya untuk barang mewah di malam pergantian tahun.",
      facts: [
        "Pengumuman pembatasan disampaikan Presiden Prabowo pada 31 Desember 2024, beberapa jam sebelum berlaku.",
        "PPN berlaku 10 persen sejak 1985, naik ke 11 persen pada April 2022."
      ]
    },
    {
      title: "Pertempuran Gaugamela", checked: true, region: "asia", field: "perang",
      effects: [["Caesar menyeberangi Sungai Rubicon", "Caesar konon menangis di depan patung Aleksander karena di usia yang sama belum berbuat apa-apa; ia ingin menyamai sang penakluk."]],
      date: "-331-10-01", sources: ["https://en.wikipedia.org/wiki/Battle_of_Gaugamela"],
      who: ["Alexander Agung"],
      context: "Persia adalah kekaisaran terbesar di dunia saat itu. Alexander, raja muda Makedonia, menyeberang ke Asia dengan alasan membalas invasi Persia ke Yunani satu setengah abad sebelumnya.",
      facts: [
        "Pasukan Alexander yang jauh lebih kecil mengalahkan tentara Raja Darius III di dataran dekat Mosul, Irak sekarang.",
        "Darius melarikan diri lalu dibunuh bawahannya; Kekaisaran Akhemeniyah runtuh dan Alexander menguasai Babilonia, Susa, dan Persepolis."
      ]
    },
    {
      title: "Caesar menyeberangi Sungai Rubicon", checked: true, region: "eropa", field: "politik",
      date: "-49-01-10", sources: ["https://en.wikipedia.org/wiki/Crossing_the_Rubicon"],
      who: ["Julius Caesar"],
      context: "Senat Roma memerintahkan Caesar membubarkan pasukannya setelah ia menaklukkan Galia. Membawa tentara melewati Sungai Rubicon ke Italia berarti melanggar hukum dan menyatakan perang saudara.",
      facts: [
        "Ungkapan 'alea iacta est' (dadu sudah dilempar) dikaitkan dengan momen ini.",
        "Caesar memenangi perang saudara melawan Pompeius dan menjadi diktator seumur hidup, sampai dibunuh pada Idus Maret 44 SM."
      ],
      effects: [
        ["Augustus menjadi kaisar pertama Romawi", "Pembunuhan Caesar memicu perang saudara baru yang dimenangi anak angkatnya, Oktavianus."]
      ]
    },
    {
      title: "Augustus menjadi kaisar pertama Romawi", checked: true, region: "eropa", field: "politik",
      date: "-27-01-16", sources: ["https://en.wikipedia.org/wiki/Augustus"],
      context: "Setelah Caesar dibunuh, Roma kembali dilanda perang saudara. Pemenangnya, Oktavianus, mengakhiri republik tanpa pernah menyebut dirinya raja.",
      facts: [
        "Senat memberinya gelar Augustus; ia memerintah sampai wafat tahun 14 M.",
        "Masa damai panjang yang disebut Pax Romana dimulai dan berlangsung sekitar dua abad."
      ]
    },
    {
      title: "Temujin dinobatkan menjadi Genghis Khan", checked: true, region: "asia", field: "politik",
      date: "1206", sources: ["https://en.wikipedia.org/wiki/Genghis_Khan"],
      who: ["Genghis Khan"],
      context: "Suku-suku stepa Mongolia selama berabad-abad saling berperang. Temujin menyatukan mereka lewat aliansi dan penaklukan, lalu memimpin mereka keluar dari stepa.",
      facts: [
        "Kurultai (dewan para kepala suku) di hulu Sungai Onon mengangkatnya sebagai Genghis Khan.",
        "Dari sini lahir Kekaisaran Mongol, kekaisaran darat bersambung terbesar dalam sejarah."
      ],
      effects: [
        ["Kubilai Khan menerbitkan uang kertas chao", "Kekaisaran yang dibangun Genghis diwarisi cucunya, Kubilai, yang menguasai seluruh Tiongkok."],
        ["Pasukan Mongol menyerbu Jawa", "Cucunya, Kubilai Khan, mewarisi ambisi menundukkan negeri-negeri di selatan, termasuk Jawa."]
      ]
    },
    {
      title: "Pasukan Mongol menyerbu Jawa", checked: true, region: "indonesia", field: "perang",
      who: ["Kubilai Khan"],
      date: "1293", sources: ["https://en.wikipedia.org/wiki/Mongol_invasion_of_Java"],
      context: "Kubilai Khan marah karena utusannya dilukai Raja Kertanegara dari Singasari. Ia mengirim armada besar ke Jawa, tapi ketika armada tiba, Kertanegara sudah tewas dibunuh Jayakatwang dari Kediri.",
      facts: [
        "Raden Wijaya, menantu Kertanegara, bersekutu dengan pasukan Mongol untuk menumbangkan Jayakatwang.",
        "Setelah Kediri jatuh, Wijaya berbalik menyerang pasukan Mongol hingga mereka pulang ke Tiongkok."
      ],
      effects: [
        ["Berdirinya Majapahit", "Raden Wijaya memakai kekuatan Mongol untuk mengalahkan Kediri, lalu mendirikan Majapahit."]
      ]
    },
    {
      title: "Revolusi Prancis", checked: true, region: "eropa", field: "politik",
      date: "1789-07-14", sources: ["https://en.wikipedia.org/wiki/French_Revolution"],
      context: "Prancis bangkrut setelah membiayai perang, termasuk membantu kemerdekaan Amerika, sementara rakyat kelaparan karena harga roti melambung. Kemarahan pada raja dan kaum bangsawan meledak di Paris.",
      facts: [
        "Rakyat Paris menyerbu penjara Bastille, simbol kekuasaan raja.",
        "Monarki dihapus dan Raja Louis XVI dipancung (1793); kekacauan sesudahnya membuka jalan bagi Napoleon."
      ],
      effects: [
        ["Assignat, uang kertas Revolusi Prancis", "Negara yang bangkrut menyita tanah Gereja dan menjadikannya jaminan uang kertas baru."],
        ["Napoleon mendirikan Banque de France", "Uang kertas assignat revolusi hancur oleh inflasi; Napoleon butuh bank sentral untuk memulihkan kepercayaan."],
        ["VOC bangkrut dan dibubarkan", "Tentara revolusi menduduki Belanda (1795); Republik Batavia yang pro-Prancis menasionalisasi VOC yang sudah bangkrut."],
        ["Daendels menjadi Gubernur Jenderal Hindia Belanda", "Belanda menjadi negara satelit Prancis, dan Hindia diperintah orang pilihan rezim Bonaparte."]
      ]
    },
    {
      title: "Daendels menjadi Gubernur Jenderal Hindia Belanda", checked: true, region: "indonesia", field: "politik",
      date: "1808-01", sources: ["https://en.wikipedia.org/wiki/Herman_Willem_Daendels"],
      context: "Belanda saat itu diperintah Louis Bonaparte, adik Napoleon. Jawa harus dipertahankan dari serangan Inggris, dan Herman Willem Daendels dikirim untuk memerintah dengan tangan besi.",
      facts: [
        "Daendels tiba di Jawa awal Januari 1808.",
        "Ia membangun Jalan Raya Pos Anyer–Panarukan sepanjang sekitar 1.000 km dengan kerja paksa yang menelan banyak korban.",
        "Untuk mengisi kas, ia menjual tanah-tanah negara kepada swasta, cikal bakal tanah partikelir."
      ],
      effects: [
        ["Inggris merebut Jawa", "Benteng dan jalan Daendels tak mampu menahan Inggris; penggantinya, Janssens, menyerah tiga tahun kemudian."]
      ]
    },
    {
      title: "Inggris merebut Jawa", checked: true, region: "indonesia", field: "perang",
      date: "1811-09-18", sources: ["https://en.wikipedia.org/wiki/Invasion_of_Java_(1811)"],
      context: "Setelah Belanda dicaplok Prancis, Inggris menyerang koloni-koloni Belanda agar tidak dijadikan pangkalan Napoleon di Asia.",
      facts: [
        "Gubernur Jenderal Janssens menyerah di Tuntang, dekat Salatiga.",
        "Thomas Stamford Raffles memerintah Jawa sebagai Letnan Gubernur dan memperkenalkan pajak tanah (landrente)."
      ]
    },
    {
      title: "Pertempuran Waterloo", checked: true, region: "eropa", field: "perang",
      date: "1815-06-18", sources: ["https://en.wikipedia.org/wiki/Battle_of_Waterloo"],
      who: ["Napoleon Bonaparte"],
      context: "Napoleon kabur dari pengasingan di Elba dan kembali berkuasa selama 'Seratus Hari'. Negara-negara Eropa mengerahkan pasukan untuk menghentikannya untuk terakhir kali.",
      facts: [
        "Pasukan Inggris pimpinan Wellington dan Prusia pimpinan Blücher mengalahkan Napoleon di dekat Brussel.",
        "Napoleon dibuang ke Pulau Saint Helena sampai wafat."
      ],
      effects: [
        ["Inggris menerapkan standar emas", "Perang usai, Inggris bisa kembali menukar uang kertasnya dengan emas."],
        ["Hindia Belanda dikembalikan ke Belanda", "Dengan Napoleon kalah, Inggris menyerahkan Jawa kembali agar Belanda kuat sebagai penyangga terhadap Prancis."]
      ]
    },
    {
      title: "Hindia Belanda dikembalikan ke Belanda", checked: true, region: "indonesia", field: "politik",
      date: "1816-08-19", sources: ["https://en.wikipedia.org/wiki/Anglo-Dutch_Treaty_of_1814"],
      context: "Setelah Napoleon kalah, Inggris ingin Belanda kuat sebagai penyangga di Eropa, sehingga koloni-koloninya dikembalikan sesuai Konvensi London 1814.",
      facts: [
        "Raffles digantikan, dan Jawa diserahkan kepada komisaris jenderal Belanda di Batavia.",
        "Belanda kini mengelola Hindia sebagai koloni negara, bukan lewat kongsi dagang seperti VOC."
      ],
      effects: [
        ["Perang Diponegoro", "Pemerintah kolonial yang baru makin mencampuri urusan keraton dan tanah di Jawa tengah-selatan."]
      ]
    },
    {
      title: "Perang Diponegoro", checked: true, region: "indonesia", field: "perang",
      date: "1825-07-20", end: "1830-03-28", sources: ["https://en.wikipedia.org/wiki/Java_War"],
      context: "Pangeran Diponegoro dari Yogyakarta marah pada campur tangan Belanda di keraton, beban pajak yang mencekik petani, dan pembangunan jalan yang melewati makam leluhurnya di Tegalrejo.",
      facts: [
        "Perang lima tahun ini menewaskan sekitar 200 ribu orang Jawa dan sekitar 15 ribu tentara pemerintah kolonial.",
        "Diponegoro ditangkap lewat tipu daya saat berunding di Magelang, lalu dibuang ke Manado dan Makassar."
      ],
      effects: [
        ["Tanam Paksa (Cultuurstelsel) dimulai", "Perang menguras kas Belanda; tanam paksa dirancang untuk mengisinya kembali."]
      ]
    },
    {
      title: "Tanam Paksa (Cultuurstelsel) dimulai", checked: true, region: "indonesia", field: "ekonomi",
      date: "1830", sources: ["https://en.wikipedia.org/wiki/Cultivation_System"],
      context: "Belanda nyaris bangkrut akibat Perang Diponegoro dan lepasnya Belgia. Gubernur Jenderal Van den Bosch mewajibkan desa-desa di Jawa menanam tanaman ekspor untuk pemerintah.",
      facts: [
        "Desa wajib menyisihkan sekitar seperlima tanahnya untuk kopi, gula, nila, dan tanaman ekspor lain, yang dijual ke pemerintah dengan harga yang ditetapkan.",
        "Hasilnya menutup utang Belanda dan membiayai rel kereta di negeri Belanda; di Jawa terjadi kelaparan, seperti di Cirebon (1843) dan Demak–Grobogan (1849–1850)."
      ],
      effects: [
        ["Undang-Undang Agraria 1870", "Kritik atas tanam paksa, seperti novel Max Havelaar (1860), mendorong penghapusannya dan pembukaan Hindia bagi modal swasta."]
      ]
    },
    {
      title: "Undang-Undang Agraria 1870", checked: true, region: "indonesia", field: "ekonomi",
      date: "1870", sources: ["https://en.wikipedia.org/wiki/Liberal_Period_(Dutch_East_Indies)"],
      context: "Kaum liberal di parlemen Belanda ingin mengakhiri monopoli negara dan membuka Hindia bagi pengusaha swasta.",
      facts: [
        "Pengusaha swasta boleh menyewa tanah dari pemerintah sampai 75 tahun (hak erfpacht).",
        "Perkebunan swasta tebu, tembakau Deli, kopi, dan teh tumbuh pesat; di era ini pula kerajaan gula Oei Tiong Ham membesar."
      ],
      effects: [
        ["Koeli Ordonnantie dan poenale sanctie", "Hak sewa tanah jangka panjang membuat perkebunan swasta menjamur dan butuh buruh murah yang bisa diikat kontrak."],
        ["Politik Etis", "Laba besar perkebunan swasta di tengah rakyat yang tetap miskin memicu tuntutan 'utang budi'."]
      ]
    },
    {
      title: "Standard Oil didirikan", checked: true, region: "amerika", field: "bisnis",
      date: "1870-01-10", sources: ["https://en.wikipedia.org/wiki/Standard_Oil"],
      who: ["John D. Rockefeller Sr."],
      context: "Setelah minyak ditemukan di Pennsylvania (1859), ratusan kilang kecil bersaing liar dan harga naik-turun tajam. Rockefeller menggabungkan kilang-kilang dan menekan biaya serendah mungkin.",
      facts: [
        "Didirikan di Cleveland, Ohio, oleh John D. Rockefeller bersama saudaranya William, Henry Flagler, dan rekan lain.",
        "Pada 1880 Standard Oil menguasai sekitar 90 persen penyulingan minyak di Amerika."
      ],
      effects: [
        ["Rothschild masuk ke minyak Baku (Bnito)", "Standard Oil menguasai pasar minyak tanah dunia; minyak Rusia menjadi penantang pertamanya."],
        ["Tragedi Ludlow", "Tambang Colorado Fuel & Iron tempat pembantaian terjadi dikendalikan keluarga Rockefeller, yang kaya dari Standard Oil."],
        ["Sumur minyak Telaga Said", "Minyak tanah Standard Oil membanjiri Asia; perusahaan Belanda berlomba mencari minyak sendiri di Hindia."],
        ["Standard Oil dipecah", "Monopoli yang terlalu besar akhirnya digugat pemerintah Amerika."]
      ]
    },
    {
      title: "Sumur minyak Telaga Said", checked: true, region: "indonesia", field: "bisnis",
      date: "1885-06-15", sources: ["https://en.wikipedia.org/wiki/Royal_Dutch_Petroleum"],
      context: "Permintaan minyak tanah untuk lampu melonjak di seluruh dunia. Aeilko Zijlker, manajer perkebunan tembakau, mencari minyak di Langkat, Sumatra Utara.",
      facts: [
        "Sumur Telaga Tunggal I menjadi sumur minyak komersial pertama di Hindia Belanda.",
        "Konsesi Zijlker menjadi cikal bakal Royal Dutch (1890), yang bergabung dengan Shell pada 1907 untuk melawan Standard Oil."
      ],
      effects: [
        ["Royal Dutch didirikan untuk minyak Sumatra", "Konsesi Zijlker di Langkat menjadi modal awal Royal Dutch."],
        ["Embargo minyak Amerika terhadap Jepang", "Ladang-ladang minyak Hindia yang dibuka sejak 1885 menjadi incaran Jepang saat pasokan minyaknya diputus."]
      ]
    },
    {
      title: "Politik Etis", checked: true, region: "indonesia", field: "politik",
      date: "1901-09-17", sources: ["https://en.wikipedia.org/wiki/Dutch_Ethical_Policy"],
      context: "Kritik bahwa Belanda berutang budi kepada Hindia, dipopulerkan Conrad van Deventer, diterima pemerintah. Ratu Wilhelmina mengumumkan kebijakan 'balas budi' dalam pidato tahunannya.",
      facts: [
        "Tiga programnya: irigasi, edukasi, dan emigrasi (transmigrasi).",
        "Sekolah bagi bumiputra bertambah dan melahirkan kaum terpelajar yang kelak memimpin pergerakan nasional."
      ],
      effects: [
        ["Budi Utomo didirikan", "Pelajar STOVIA, hasil pendidikan era Politik Etis, mendirikan organisasi modern pertama."]
      ]
    },
    {
      title: "Budi Utomo didirikan", checked: true, region: "indonesia", field: "politik",
      date: "1908-05-20", sources: ["https://en.wikipedia.org/wiki/Budi_Utomo"],
      context: "Pelajar sekolah dokter STOVIA ingin memajukan bangsanya lewat pendidikan dan kebudayaan. Tanggal berdirinya kini diperingati sebagai Hari Kebangkitan Nasional.",
      facts: [
        "Didirikan Soetomo dan kawan-kawan di STOVIA, Batavia, terinspirasi dokter Wahidin Sudirohusodo.",
        "Disusul organisasi lain seperti Sarekat Islam dan Indische Partij."
      ],
      effects: [
        ["Sumpah Pemuda", "Organisasi-organisasi pergerakan melahirkan generasi pemuda yang ingin bersatu sebagai satu bangsa."]
      ]
    },
    {
      title: "Standard Oil dipecah", checked: true, region: "amerika", field: "bisnis",
      date: "1911-05-15", sources: ["https://en.wikipedia.org/wiki/Standard_Oil_Co._of_New_Jersey_v._United_States"],
      who: ["John D. Rockefeller Sr."],
      context: "Monopoli Standard Oil memicu kemarahan publik, terutama setelah liputan jurnalis Ida Tarbell. Pemerintah AS menggugatnya dengan Undang-Undang Antimonopoli Sherman.",
      facts: [
        "Mahkamah Agung AS memerintahkan Standard Oil dipecah menjadi 34 perusahaan.",
        "Pecahannya kini antara lain ExxonMobil dan Chevron; nilai saham pecahan itu justru naik dan Rockefeller makin kaya."
      ]
    },
    {
      title: "Perang Dunia I pecah", checked: true, region: "eropa", field: "perang",
      date: "1914-07-28", sources: ["https://en.wikipedia.org/wiki/World_War_I"],
      context: "Pembunuhan pewaris takhta Austria-Hongaria, Franz Ferdinand, di Sarajevo memicu rantai aliansi yang menyeret negara-negara besar Eropa ke dalam perang.",
      facts: [
        "Sekitar 17 juta orang tewas; empat kekaisaran runtuh: Jerman, Austria-Hongaria, Rusia, dan Utsmaniyah.",
        "Belanda netral, tapi perdagangan Hindia terganggu blokade sehingga Hindia mulai membangun industri sendiri."
      ],
      effects: [
        ["Fixing harga emas London dimulai", "Perang membekukan pasar emas; setelahnya London membangun ulang perdagangan emas dengan harga acuan harian."],
        ["Revolusi Bolshevik di Rusia", "Kekalahan, kelaparan, dan korban perang menjatuhkan Tsar dan membuka jalan bagi Lenin."],
        ["Perjanjian Versailles", "Pemenang perang menetapkan syarat damai yang berat bagi Jerman."]
      ]
    },
    {
      title: "Tragedi Ludlow", checked: true, region: "amerika", field: "bisnis",
      effects: [["New Deal Roosevelt", "Kekerasan terhadap buruh tambang jadi latar perjuangan hak berserikat, yang baru dijamin undang-undang lewat Wagner Act 1935 di era New Deal."]],
      date: "1914-04-20", sources: ["https://en.wikipedia.org/wiki/Ludlow_massacre"],
      who: ["John D. Rockefeller Jr."],
      context: "Penambang batu bara di Colorado mogok menuntut upah dan kondisi kerja yang lebih baik di tambang Colorado Fuel & Iron, perusahaan yang dikendalikan keluarga Rockefeller.",
      facts: [
        "Garda nasional dan penjaga tambang menyerang perkemahan pemogok di Ludlow; sekitar 21 orang tewas, termasuk perempuan dan anak-anak.",
        "Rockefeller Jr. dikecam luas, lalu memperkenalkan perwakilan pekerja dan mulai membangun citra filantropis keluarganya."
      ]
    },
    {
      title: "Revolusi Bolshevik di Rusia", checked: true, "who": ["Vladimir Lenin"], region: "eropa", field: "politik",
      date: "1917-11-07", sources: ["https://en.wikipedia.org/wiki/October_Revolution"],
      context: "Rusia kalah dan kelaparan dalam Perang Dunia I, dan Tsar sudah turun takhta pada Februari 1917. Partai Bolshevik pimpinan Lenin merebut kekuasaan dari pemerintahan sementara.",
      facts: [
        "Lenin menarik Rusia dari perang dan menasionalisasi tanah, bank, dan industri.",
        "Uni Soviet dibentuk pada 1922 dan menjadi model ekonomi terencana yang ditiru banyak negara, termasuk Tiongkok di bawah Mao."
      ],
      effects: [
        ["Republik Rakyat Tiongkok berdiri", "Partai Komunis Tiongkok, didirikan 1921 dengan bantuan Komintern, meniru model partai dan ekonomi Soviet."],
        ["Runtuhnya Uni Soviet", "Ekonomi terencana yang lahir dari revolusi ini akhirnya macet dan negaranya bubar 74 tahun kemudian."]
      ]
    },
    {
      title: "Perjanjian Versailles", checked: true, region: "eropa", field: "politik",
      who: ["John Maynard Keynes"],
      date: "1919-06-28", sources: ["https://en.wikipedia.org/wiki/Treaty_of_Versailles"],
      context: "Pemenang perang ingin Jerman membayar seluruh kerugian. Ekonom John Maynard Keynes memperingatkan bahwa beban itu akan menghancurkan ekonomi Jerman dan memicu dendam.",
      facts: [
        "Jerman kehilangan wilayah dan koloni, angkatan bersenjatanya dibatasi, dan wajib membayar pampasan perang (ditetapkan 132 miliar mark emas pada 1921).",
        "Rasa dipermalukan atas perjanjian ini dimanfaatkan Hitler dalam propaganda Nazi."
      ],
      effects: [
        ["Keynes menulis The Economic Consequences of the Peace", "Keynes mundur dari delegasi Inggris karena ganti rugi untuk Jerman dianggap mustahil dibayar."],
        ["Hiperinflasi Jerman", "Beban pampasan mendorong pemerintah Weimar mencetak uang."],
        ["Hitler menjadi Kanselir Jerman", "Dendam atas Versailles menjadi bahan bakar utama propaganda Nazi."]
      ]
    },
    {
      title: "Sumpah Pemuda", checked: true, region: "indonesia", field: "politik",
      date: "1928-10-28", sources: ["https://en.wikipedia.org/wiki/Youth_Pledge"],
      context: "Organisasi pemuda masih terpecah menurut daerah, seperti Jong Java dan Jong Sumatranen Bond. Kongres Pemuda II menyatukan cita-cita satu tanah air, satu bangsa, dan satu bahasa: Indonesia.",
      facts: [
        "Diikrarkan di Batavia pada penutupan Kongres Pemuda II.",
        "Lagu Indonesia Raya karya W.R. Supratman pertama kali diperdengarkan di kongres ini."
      ],
      effects: [
        ["Proklamasi Kemerdekaan Indonesia", "Gagasan satu bangsa Indonesia menjadi dasar negara yang diproklamasikan 17 tahun kemudian."]
      ]
    },
    {
      title: "Hitler menjadi Kanselir Jerman", checked: true, region: "eropa", field: "politik",
      date: "1933-01-30", sources: ["https://en.wikipedia.org/wiki/Adolf_Hitler%27s_rise_to_power"],
      who: ["Adolf Hitler"],
      context: "Great Depression membuat sekitar enam juta orang Jerman menganggur. Partai Nazi menjadi partai terbesar di parlemen, dan para politisi konservatif mengira bisa mengendalikan Hitler.",
      facts: [
        "Presiden Hindenburg mengangkat Hitler sebagai kanselir.",
        "Undang-Undang Pemberian Kuasa (Maret 1933) memberinya kekuasaan diktator; proyek persenjataan dan jalan tol menurunkan pengangguran sambil menyiapkan perang."
      ],
      effects: [
        ["Perang Dunia II pecah di Eropa", "Ambisi wilayah Hitler berujung pada serbuan ke Polandia."]
      ]
    },
    {
      title: "Perang Dunia II pecah di Eropa", checked: true, region: "eropa", field: "perang",
      date: "1939-09-01", sources: ["https://en.wikipedia.org/wiki/World_War_II"],
      who: ["Adolf Hitler"],
      context: "Jerman di bawah Hitler mencaplok Austria dan Cekoslowakia tanpa perlawanan berarti. Saat Jerman menyerbu Polandia, Inggris dan Prancis akhirnya menyatakan perang.",
      facts: [
        "Jerman menyerbu Polandia pada 1 September 1939; Inggris dan Prancis menyatakan perang dua hari kemudian.",
        "Belanda diduduki Jerman pada Mei 1940, sehingga Hindia Belanda terputus dari negeri induknya."
      ],
      effects: [
        ["Templeton membeli semua saham di bawah 1 dolar", "Ketakutan perang menjatuhkan harga saham ke titik terendah, saat Templeton justru membeli."],
        ["Agresi Militer Belanda I", "Belanda yang hancur setelah diduduki Jerman sangat butuh devisa dari ekspor Hindia."],
        ["Jepang menduduki Hindia Belanda", "Dengan Belanda diduduki Jerman, Hindia nyaris sendirian menghadapi Jepang."],
        ["Konferensi Bretton Woods", "Sekutu merancang tatanan ekonomi pascaperang agar kekacauan 1930-an tak terulang."],
        ["Marshall Plan", "Eropa hancur oleh perang dan perlu dibangun kembali."]
      ]
    },
    {
      title: "Embargo minyak Amerika terhadap Jepang", checked: true, region: "amerika", field: "ekonomi",
      date: "1941-08-01", sources: ["https://en.wikipedia.org/wiki/Events_leading_to_the_attack_on_Pearl_Harbor"],
      context: "Jepang menduduki Indocina Prancis. Amerika membalas dengan membekukan aset Jepang dan menghentikan ekspor minyak, padahal sebagian besar minyak Jepang berasal dari Amerika.",
      facts: [
        "Pemerintah Hindia Belanda, yang tunduk pada pemerintah Belanda di pengasingan di London, ikut menolak memenuhi permintaan minyak Jepang.",
        "Tanpa minyak, armada Jepang hanya bertahan sekitar dua tahun, sehingga Jepang memutuskan merebut ladang minyak Hindia Belanda."
      ],
      effects: [
        ["Serangan Pearl Harbor", "Untuk merebut minyak Asia Tenggara, Jepang memutuskan melumpuhkan armada Amerika lebih dulu."],
        ["Jepang menduduki Hindia Belanda", "Minyak Sumatra dan Kalimantan menjadi sasaran utama Jepang."]
      ]
    },
    {
      title: "Serangan Pearl Harbor", checked: true, region: "amerika", field: "perang",
      date: "1941-12-07", sources: ["https://en.wikipedia.org/wiki/Attack_on_Pearl_Harbor"],
      context: "Untuk merebut minyak dan sumber daya Asia Tenggara, Jepang perlu melumpuhkan armada Pasifik Amerika terlebih dahulu.",
      facts: [
        "Pesawat dari kapal induk Jepang menyerang pangkalan Angkatan Laut Amerika di Hawaii; sekitar 2.400 orang Amerika tewas.",
        "Amerika memasuki Perang Dunia II; dalam hitungan jam Jepang juga menyerbu Malaya dan Filipina."
      ],
      effects: [
        ["Jepang menduduki Hindia Belanda", "Dengan armada Amerika lumpuh, Jepang bebas bergerak ke selatan."]
      ]
    },
    {
      title: "Jepang menduduki Hindia Belanda", checked: true, region: "indonesia", field: "perang",
      date: "1942-03-08", sources: ["https://en.wikipedia.org/wiki/Japanese_occupation_of_the_Dutch_East_Indies"],
      context: "Jepang membutuhkan minyak Sumatra dan Kalimantan untuk perangnya. Pertahanan Sekutu di Asia Tenggara runtuh dalam beberapa minggu.",
      facts: [
        "Belanda menyerah tanpa syarat di Kalijati, Subang.",
        "Jepang membebaskan Sukarno dan Hatta untuk menggalang dukungan, membentuk PETA, dan memaksa jutaan orang menjadi romusha."
      ],
      effects: [
        ["Uang pendudukan Jepang beredar", "Jepang membiayai perang dan pendudukan dengan mencetak uang sendiri."],
        ["Proklamasi Kemerdekaan Indonesia", "Pendudukan Jepang menghancurkan kekuasaan Belanda dan melatih para pemuda secara militer."]
      ]
    },
    {
      title: "Bom atom Hiroshima dan Nagasaki", checked: true, region: "asia", field: "perang",
      date: "1945-08-06", sources: ["https://en.wikipedia.org/wiki/Atomic_bombings_of_Hiroshima_and_Nagasaki"],
      context: "Amerika ingin mengakhiri perang tanpa menyerbu daratan Jepang, yang diperkirakan menelan banyak korban di kedua pihak.",
      facts: [
        "Bom atom dijatuhkan di Hiroshima (6 Agustus) dan Nagasaki (9 Agustus); lebih dari 100 ribu orang tewas seketika.",
        "Kaisar Hirohito mengumumkan penyerahan Jepang pada 15 Agustus 1945."
      ],
      effects: [
        ["Proklamasi Kemerdekaan Indonesia", "Kekosongan kekuasaan setelah Jepang menyerah dimanfaatkan para pemuda untuk mendesak proklamasi."]
      ]
    },
    {
      title: "Proklamasi Kemerdekaan Indonesia", checked: true, region: "indonesia", field: "politik",
      who: ["Sukarno", "Mohammad Hatta"],
      date: "1945-08-17", sources: ["https://en.wikipedia.org/wiki/Proclamation_of_Indonesian_Independence"],
      context: "Jepang menyerah dua hari sebelumnya dan pasukan Sekutu belum tiba. Para pemuda membawa Sukarno dan Hatta ke Rengasdengklok agar proklamasi segera dilakukan tanpa menunggu restu Jepang.",
      facts: [
        "Dibacakan Sukarno didampingi Hatta di Jalan Pegangsaan Timur 56, Jakarta.",
        "Sehari kemudian PPKI mengesahkan UUD 1945 dan memilih Sukarno sebagai presiden dan Hatta sebagai wakil presiden."
      ],
      effects: [
        ["BNI didirikan sebagai bank sentral Republik", "Negara baru butuh bank sendiri untuk mengatur dan mengedarkan uangnya."],
        ["Agresi Militer Belanda I", "Belanda tidak mengakui Republik dan ingin merebut kembali perkebunan serta tambang yang menjadi sumber devisanya."],
        ["Oeang Republik Indonesia (ORI) diterbitkan", "Negara baru butuh uangnya sendiri untuk menggantikan uang Jepang dan NICA."],
        ["Konferensi Meja Bundar", "Belanda tidak mengakui proklamasi; perang dan diplomasi berlangsung empat tahun."]
      ]
    },
    {
      title: "Konferensi Meja Bundar", checked: true, region: "indonesia", field: "politik",
      who: ["Mohammad Hatta"],
      date: "1949-11-02", sources: ["https://en.wikipedia.org/wiki/Dutch%E2%80%93Indonesian_Round_Table_Conference"],
      context: "Setelah dua agresi militer Belanda serta tekanan PBB dan Amerika, Belanda bersedia berunding di Den Haag.",
      facts: [
        "Belanda mengakui kedaulatan Republik Indonesia Serikat pada 27 Desember 1949; status Papua Barat ditunda.",
        "Indonesia setuju menanggung utang Hindia Belanda sekitar 4,3 miliar gulden; perusahaan-perusahaan Belanda tetap beroperasi."
      ],
      effects: [
        ["Nasionalisasi De Javasche Bank", "KMB menetapkan DJB milik Belanda tetap menjadi bank sentral Indonesia."],
        ["Operasi Trikora", "Status Papua Barat yang ditunda setahun di KMB tak kunjung diselesaikan."],
        ["Gunting Sjafruddin", "Pemerintah baru menanggung utang besar dengan kas kosong, sehingga uang dipotong untuk menekan defisit."],
        ["Program Benteng", "Ekonomi masih dikuasai perusahaan Belanda, sehingga pemerintah membina pengusaha pribumi."],
        ["Nasionalisasi perusahaan Belanda", "Sengketa Papua Barat yang ditunda di KMB memicu pengambilalihan perusahaan Belanda."]
      ]
    },
    {
      title: "Republik Rakyat Tiongkok berdiri", checked: true, region: "asia", field: "politik",
      date: "1949-10-01", sources: ["https://en.wikipedia.org/wiki/Proclamation_of_the_People%27s_Republic_of_China"],
      who: ["Mao Zedong"],
      context: "Partai Komunis Tiongkok memenangi perang saudara melawan Kuomintang pimpinan Chiang Kai-shek, yang mundur ke Taiwan.",
      facts: [
        "Mao Zedong memproklamasikan RRT di Lapangan Tiananmen, Beijing.",
        "Indonesia termasuk negara pertama yang mengakui RRT (1950); hubungan diplomatik dibekukan pada 1967 dan baru dipulihkan pada 1990."
      ],
      effects: [
        ["Konferensi Asia-Afrika di Bandung", "Zhou Enlai datang ke Bandung; KAA menjadi panggung diplomasi besar pertama RRT di dunia ketiga."],
        ["Lompatan Jauh ke Depan", "Mao ingin membuktikan Tiongkok komunis bisa cepat menyusul negara industri."]
      ]
    },
    {
      title: "Perang Korea", checked: true, region: "asia", field: "perang",
      date: "1950-06-25", end: "1953-07-27", sources: ["https://en.wikipedia.org/wiki/Korean_War"],
      context: "Korea terbelah setelah Perang Dunia II: utara didukung Soviet dan Tiongkok, selatan didukung Amerika. Korea Utara menyerbu ke selatan.",
      facts: [
        "Perang berakhir dengan gencatan senjata, dan Korea tetap terbelah hingga kini.",
        "Permintaan karet dan timah untuk perang melambungkan harga komoditas; Indonesia menikmati 'bonanza Korea' 1950–1951."
      ],
      effects: [
        ["Konferensi Asia-Afrika di Bandung", "Perang Korea memperlihatkan bahaya terseret Perang Dingin; negara-negara yang baru merdeka mencari jalan ketiga."],
        ["Kudeta Park Chung-hee dan lahirnya chaebol", "Korea Selatan yang hancur dan miskin setelah perang menjadi latar kudeta militer."]
      ]
    },
    {
      title: "Konferensi Asia-Afrika di Bandung", checked: true, region: "indonesia", field: "politik",
      who: ["Sukarno"],
      effects: [["PP 10/1959 melarang pedagang asing di desa", "Di sela KAA, Indonesia dan RRT meneken perjanjian dwikewarganegaraan; status warga keturunan Tionghoa yang belum jelas inilah yang kemudian disasar PP 10/1959."], ["Indonesia bergabung dengan BRICS", "Solidaritas negara-negara Selatan yang dirintis di Bandung kembali dijadikan rujukan saat Indonesia masuk BRICS."]],
      date: "1955-04-18", sources: ["https://en.wikipedia.org/wiki/Asian%E2%80%93African_Conference"],
      context: "Banyak negara Asia dan Afrika baru merdeka dan tak ingin terseret persaingan blok Amerika dan Soviet.",
      facts: [
        "Dihadiri 29 negara, antara lain Nehru (India), Zhou Enlai (Tiongkok), dan Nasser (Mesir).",
        "Dasasila Bandung menjadi cikal bakal Gerakan Non-Blok (1961)."
      ]
    },
    {
      title: "Lompatan Jauh ke Depan", checked: true, region: "asia", field: "ekonomi",
      date: "1958", end: "1962", sources: ["https://en.wikipedia.org/wiki/Great_Leap_Forward"],
      who: ["Mao Zedong"],
      context: "Mao ingin Tiongkok menyusul produksi baja Inggris dalam 15 tahun lewat mobilisasi massa. Petani dikumpulkan ke komune rakyat dan dikerahkan melebur besi di tungku halaman.",
      facts: [
        "Laporan panen yang dilebih-lebihkan membuat negara menyita gandum terlalu banyak dari desa.",
        "Kelaparan besar yang menyusul menewaskan sekitar 15 sampai 45 juta orang, menurut berbagai perkiraan."
      ],
      effects: [
        ["Revolusi Kebudayaan", "Dikritik atas kegagalan ini, Mao melancarkan Revolusi Kebudayaan untuk menyingkirkan lawan-lawannya di partai."]
      ]
    },
    {
      title: "Dekret Presiden 5 Juli 1959", checked: true, region: "indonesia", field: "politik",
      who: ["Sukarno"],
      date: "1959-07-05", sources: ["https://en.wikipedia.org/wiki/Guided_Democracy_in_Indonesia"],
      context: "Konstituante gagal menyepakati UUD baru setelah bertahun-tahun bersidang, sementara pemberontakan daerah PRRI/Permesta mengguncang negara.",
      facts: [
        "Sukarno membubarkan Konstituante dan memberlakukan kembali UUD 1945.",
        "Dimulailah Demokrasi Terpimpin dengan kekuasaan besar di tangan presiden."
      ],
      effects: [
        ["Sanering uang 1959", "Di bawah Demokrasi Terpimpin, pemerintah mengambil langkah drastis memotong nilai uang untuk melawan inflasi."],
        ["Konfrontasi Indonesia–Malaysia", "Politik luar negeri Demokrasi Terpimpin makin konfrontatif terhadap Barat."]
      ]
    },
    {
      title: "PP 10/1959 melarang pedagang asing di desa", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Sukarno"],
      date: "1959-11-16", sources: ["https://en.wikipedia.org/wiki/Chinese_Indonesians"],
      context: "Pemerintah ingin perdagangan eceran di pedesaan dikuasai pribumi. Aturan ini terutama mengenai pedagang Tionghoa yang berkewarganegaraan asing.",
      facts: [
        "Peraturan Presiden No. 10 Tahun 1959 melarang usaha eceran oleh orang asing di luar ibu kota daerah.",
        "Sekitar 100 ribu orang Tionghoa pindah ke Tiongkok pada 1960–1961 dengan kapal yang dikirim Beijing; banyak yang lain pindah ke kota-kota besar."
      ]
    },
    {
      title: "Economic Development Board Singapura dibentuk", checked: true, region: "asia", field: "ekonomi",
      date: "1961-08-01", sources: ["https://en.wikipedia.org/wiki/Economic_Development_Board"],
      who: ["Lee Kuan Yew"],
      context: "Singapura punya pengangguran tinggi dan nyaris tanpa sumber daya alam. Pemerintah Lee Kuan Yew memutuskan menarik pabrik-pabrik asing.",
      facts: [
        "Dirancang atas saran misi PBB yang dipimpin ekonom Belanda Albert Winsemius.",
        "EDB menarik perusahaan multinasional ke kawasan industri Jurong; Singapura beralih dari pelabuhan transit menjadi pusat manufaktur."
      ],
      effects: [
        ["Temasek didirikan", "Perusahaan negara yang tumbuh dari industrialisasi ini kemudian dikelola lewat Temasek."]
      ]
    },
    {
      title: "Ciputra mendirikan Pembangunan Jaya", checked: true, region: "indonesia", field: "bisnis",
      date: "1961-09-03", sources: ["https://en.wikipedia.org/wiki/Ciputra"],
      who: ["Ciputra"],
      context: "Jakarta yang baru menjadi ibu kota butuh kawasan-kawasan baru. Ciputra muda meyakinkan Pemerintah DKI untuk bermitra dengan swasta membangun kota.",
      facts: [
        "PT Pembangunan Jaya adalah kongsi Pemerintah DKI Jakarta dan pengusaha swasta; proyek awalnya kawasan Senen.",
        "Grup ini kemudian membangun Taman Impian Jaya Ancol, termasuk Dunia Fantasi."
      ],
      effects: [
        ["Ciputra Development didirikan", "Pengalaman di Jaya menjadi bekal Ciputra membangun grup keluarganya sendiri."]
      ]
    },
    {
      title: "Konfrontasi Indonesia–Malaysia", checked: true, region: "indonesia", field: "politik",
      who: ["Sukarno"],
      date: "1963-01-20", end: "1966-08-11", sources: ["https://en.wikipedia.org/wiki/Indonesia%E2%80%93Malaysia_confrontation"],
      context: "Sukarno menentang pembentukan Federasi Malaysia, yang dianggapnya proyek kolonial Inggris.",
      facts: [
        "Sukarno menyerukan 'Ganyang Malaysia' dan mengirim pasukan dan sukarelawan ke Kalimantan Utara dan Semenanjung.",
        "Biaya militer dan putusnya perdagangan dengan Singapura memperparah defisit dan inflasi; konfrontasi diakhiri pemerintahan Soeharto pada 1966."
      ],
      effects: [
        ["Rupiah khusus Riau dan Irian Barat", "Saat bermusuhan dengan Malaysia, Indonesia tak mau Riau terus memakai dolar Malaya."],
        ["Redenominasi rupiah 1965", "Biaya konfrontasi dibiayai dengan mencetak uang, sehingga inflasi meledak."]
      ]
    },
    {
      title: "Revolusi Kebudayaan", checked: true, region: "asia", field: "politik",
      date: "1966-05-16", end: "1976-10-06", sources: ["https://en.wikipedia.org/wiki/Cultural_Revolution"],
      who: ["Mao Zedong"],
      context: "Mao merasa tersisih setelah kegagalan Lompatan Jauh ke Depan. Ia menggerakkan kaum muda untuk menyerang 'unsur borjuis' di partai dan masyarakat.",
      facts: [
        "Pengawal Merah menyerang guru, intelektual, dan pejabat partai; sekolah dan universitas lumpuh bertahun-tahun.",
        "Berakhir setelah Mao wafat dan 'Komplotan Empat' ditangkap pada Oktober 1976; Deng Xiaoping sendiri sempat dua kali disingkirkan."
      ],
      effects: [
        ["Deng Xiaoping membuka ekonomi Tiongkok", "Kehancuran ekonomi dan trauma Revolusi Kebudayaan mendorong jalan reformasi yang pragmatis."]
      ]
    },
    {
      title: "Pelita I dimulai", checked: true, region: "indonesia", field: "ekonomi",
      date: "1969-04-01", sources: ["https://en.wikipedia.org/wiki/New_Order_(Indonesia)"],
      who: ["Soeharto", "Widjojo Nitisastro"],
      context: "Setelah inflasi 1966 yang di atas 600 persen berhasil ditekan, Orde Baru mulai membangun secara terencana. Rancangannya disusun para ekonom UI yang dijuluki 'Mafia Berkeley', dipimpin Widjojo Nitisastro.",
      facts: [
        "Rencana Pembangunan Lima Tahun pertama memprioritaskan pertanian, pangan, dan infrastruktur.",
        "Dibiayai bantuan negara donor lewat forum IGGI dan, sejak 1974, lonjakan pendapatan minyak."
      ],
      effects: [
        ["Indocement didirikan", "Pembangunan infrastruktur Pelita membuat kebutuhan semen melonjak, dan Salim masuk ke industri semen."],
        ["Indonesia swasembada beras", "Prioritas pertanian Pelita berbuah swasembada lima belas tahun kemudian."]
      ]
    },
    {
      title: "Medco didirikan", checked: true, region: "indonesia", field: "bisnis",
      date: "1980-06-09", sources: ["https://en.wikipedia.org/wiki/MedcoEnergi"],
      who: ["Arifin Panigoro"],
      context: "Era bonanza minyak didominasi kontraktor asing. Arifin Panigoro, insinyur lulusan ITB, mendirikan perusahaan pengeboran milik orang Indonesia.",
      facts: [
        "Berawal sebagai PT Meta Epsi Pribumi Drilling Company, kontraktor pengeboran pertama milik swasta Indonesia.",
        "Kini MedcoEnergi menjadi produsen migas swasta nasional terbesar, dan grupnya juga memiliki saham tambang tembaga-emas Amman Mineral di Sumbawa."
      ]
    },
    {
      title: "Ciputra Development didirikan", checked: true, region: "indonesia", field: "bisnis",
      date: "1981-10-22", sources: ["https://en.wikipedia.org/wiki/Ciputra"],
      who: ["Ciputra"],
      context: "Setelah sukses di Jaya dan Metropolitan Development, Ciputra membangun grup keluarganya sendiri bersama istri dan anak-anaknya.",
      facts: [
        "Berawal dengan nama PT Citra Habitat Indonesia, berganti nama menjadi PT Ciputra Development pada 1990.",
        "Kini mengembangkan kota-kota mandiri seperti CitraLand di banyak kota di Indonesia."
      ]
    },
    {
      title: "Devaluasi rupiah 1983", checked: true, region: "indonesia", field: "ekonomi",
      date: "1983-03-30", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah"],
      context: "Harga minyak mulai turun dan neraca pembayaran memburuk. Pemerintah melemahkan rupiah agar ekspor nonmigas lebih bersaing.",
      facts: [
        "Rupiah didevaluasi sekitar 28 persen, dari Rp702 menjadi Rp970 per dolar AS.",
        "Dua bulan kemudian disusul deregulasi perbankan Paket 1 Juni 1983."
      ],
      effects: [
        ["Paket Juni 1983 (Pakjun 83)", "Saat uang minyak menyusut, pemerintah mencari sumber dana baru dari tabungan masyarakat."]
      ]
    },
    {
      title: "Paket Juni 1983 (Pakjun 83)", checked: true, region: "indonesia", field: "ekonomi",
      date: "1983-06-01", sources: ["https://en.wikipedia.org/wiki/Economy_of_Indonesia"],
      context: "Bank-bank negara bergantung pada kredit likuiditas Bank Indonesia dengan bunga dan pagu yang diatur. Saat uang minyak menyusut, bank perlu menghimpun dana masyarakat sendiri.",
      facts: [
        "Bank boleh menentukan sendiri suku bunga deposito dan kredit, dan pagu kredit dihapus.",
        "Ini paket pertama dari rangkaian deregulasi perbankan yang berpuncak pada Pakto 88."
      ],
      effects: [
        ["Paket Oktober 1988 (Pakto 88)", "Deregulasi bunga 1983 disusul pelonggaran izin bank lima tahun kemudian."]
      ]
    },
    {
      title: "Indonesia swasembada beras", checked: true, region: "indonesia", field: "ekonomi",
      date: "1984", sources: ["https://en.wikipedia.org/wiki/Agriculture_in_Indonesia"],
      who: ["Soeharto"],
      context: "Indonesia pernah menjadi importir beras terbesar dunia pada 1970-an. Uang minyak dipakai untuk irigasi, pupuk bersubsidi, bibit unggul, dan penyuluhan lewat program Bimas.",
      facts: [
        "Produksi beras mencapai sekitar 25,8 juta ton pada 1984 dan Indonesia berhenti mengimpor beras.",
        "Soeharto diundang berpidato di konferensi FAO di Roma pada November 1985."
      ]
    },
    {
      title: "Devaluasi rupiah 1986", checked: true, region: "indonesia", field: "ekonomi",
      date: "1986-09-12", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah"],
      context: "Harga minyak anjlok ke sekitar 10 dolar per barel, padahal minyak dan gas menyumbang sebagian besar ekspor dan penerimaan negara.",
      facts: [
        "Rupiah didevaluasi sekitar 31 persen, dari Rp1.134 menjadi Rp1.644 per dolar AS.",
        "Pemerintah sekaligus mendorong ekspor nonmigas seperti tekstil, kayu lapis, dan sepatu."
      ],
      effects: [
        ["Paket Oktober 1988 (Pakto 88)", "Ketergantungan pada minyak harus diakhiri, sehingga ekonomi dibuka lebih lebar."]
      ]
    },
    {
      title: "Danayasa Arthatama didirikan untuk membangun SCBD", checked: true, region: "indonesia", field: "bisnis",
      date: "1987-04-01", sources: ["https://en.wikipedia.org/wiki/Sudirman_Central_Business_District"],
      who: ["Tomy Winata"],
      context: "Jakarta butuh kawasan bisnis baru di koridor Sudirman. Grup Artha Graha milik Tomy Winata mengembangkan lahan 45 hektare di Senayan.",
      facts: [
        "Pembangunan kawasan Sudirman Central Business District dimulai sekitar 1992.",
        "Gedung Artha Graha (1995) termasuk perkantoran pertama di sana; kini SCBD menjadi pusat keuangan dan gaya hidup Jakarta."
      ]
    },
    {
      title: "Tembok Berlin runtuh", checked: true, region: "eropa", field: "politik",
      date: "1989-11-09", sources: ["https://en.wikipedia.org/wiki/Fall_of_the_Berlin_Wall"],
      context: "Ekonomi blok Timur macet dan Mikhail Gorbachev menolak mengirim tank untuk menyelamatkan rezim-rezim komunis Eropa Timur.",
      facts: [
        "Penjaga perbatasan Jerman Timur membuka pintu setelah pengumuman aturan perjalanan yang keliru; ribuan orang menyeberang ke Berlin Barat malam itu.",
        "Jerman bersatu kembali pada 3 Oktober 1990."
      ],
      effects: [
        ["Black Wednesday: Soros mengalahkan Bank of England", "Biaya reunifikasi membuat Jerman menaikkan bunga, sehingga pound yang dipatok ke mark tertekan."],
        ["Runtuhnya Uni Soviet", "Lepasnya Eropa Timur mempercepat bubarnya Uni Soviet dua tahun kemudian."]
      ]
    },
    {
      title: "IPO Gudang Garam", checked: true, region: "indonesia", field: "bisnis",
      date: "1990-08-27", sources: ["https://en.wikipedia.org/wiki/Gudang_Garam"],
      who: ["Rachman Halim"],
      context: "Deregulasi pasar modal 1987–1988 membuat bursa Jakarta ramai. Perusahaan-perusahaan keluarga besar mulai mencari dana dari publik.",
      facts: [
        "Penawaran umum dilakukan Juli 1990 dengan harga Rp10.250 per saham; saham tercatat di bursa 27 Agustus 1990.",
        "Saingannya, HM Sampoerna, lebih dulu melantai pada 15 Agustus 1990."
      ]
    },
    {
      title: "Bob Hasan menjadi menteri", checked: true, region: "indonesia", field: "politik",
      date: "1998-03-16", sources: ["https://en.wikipedia.org/wiki/Bob_Hasan"],
      who: ["Bob Hasan", "Soeharto"],
      context: "Di tengah krisis, Soeharto membentuk kabinet berisi orang-orang terdekatnya, termasuk putrinya Tutut dan sahabat lamanya, pengusaha kayu Bob Hasan.",
      facts: [
        "Bob Hasan menjadi Menteri Perindustrian dan Perdagangan di Kabinet Pembangunan VII, yang hanya bertahan sekitar dua bulan.",
        "Ia dikenal sebagai 'raja hutan' yang memimpin asosiasi kayu lapis Apkindo dan menguasai konsesi hutan yang sangat luas."
      ],
      effects: [
        ["Soeharto lengser", "Kabinet kroni di tengah krisis memperburuk kepercayaan pasar dan publik."]
      ]
    },
    {
      title: "Tragedi Trisakti", checked: true, region: "indonesia", field: "politik",
      date: "1998-05-12", sources: ["https://en.wikipedia.org/wiki/Trisakti_shootings"],
      context: "Harga-harga melonjak, termasuk BBM yang dinaikkan awal Mei 1998 sesuai program IMF. Mahasiswa di seluruh Indonesia berdemonstrasi menuntut Soeharto mundur.",
      facts: [
        "Empat mahasiswa Universitas Trisakti tewas ditembak saat berdemonstrasi di kampus Grogol, Jakarta.",
        "Sehari kemudian kerusuhan besar meletus di Jakarta dan kota-kota lain."
      ],
      effects: [
        ["Kerusuhan Mei 1998 dan BCA diambil alih negara", "Kematian mahasiswa menyulut kerusuhan besar 13–15 Mei."],
        ["Soeharto lengser", "Gelombang protes setelah Trisakti membuat Soeharto kehilangan dukungan."]
      ]
    },
    {
      title: "Pemilu 1999", checked: true, region: "indonesia", field: "politik",
      who: ["B. J. Habibie"],
      date: "1999-06-07", sources: ["https://en.wikipedia.org/wiki/1999_Indonesian_legislative_election"],
      context: "Pemilu bebas pertama sejak 1955, setelah pembatasan partai era Orde Baru dicabut.",
      facts: [
        "Diikuti 48 partai; PDI Perjuangan pimpinan Megawati meraih suara terbanyak, sekitar 34 persen.",
        "MPR kemudian memilih Abdurrahman Wahid (Gus Dur) sebagai presiden pada Oktober 1999."
      ],
      effects: [
        ["Otonomi daerah berlaku", "Pemerintahan hasil pemilu menyerahkan banyak kewenangan ke daerah."]
      ]
    },
    {
      title: "Alfa Minimart pertama dibuka", checked: true, region: "indonesia", field: "bisnis",
      date: "1999-10-18", sources: ["https://en.wikipedia.org/wiki/Alfamart"],
      who: ["Djoko Susanto"],
      context: "Setelah krisis 1998, minimarket menjadi cara cepat memperluas jaringan ritel. Djoko Susanto dan Sampoerna membawa merek Alfa dari gudang rabat ke minimarket.",
      facts: [
        "Gerai pertamanya di Jalan Beringin Raya, Karawaci, Tangerang.",
        "Namanya menjadi Alfamart sejak 2002–2003; kini bersaing ketat dengan Indomaret dengan lebih dari 20 ribu gerai."
      ]
    },
    {
      title: "Otonomi daerah berlaku", checked: true, region: "indonesia", field: "politik",
      date: "2001-01-01", sources: ["https://en.wikipedia.org/wiki/Regency_(Indonesia)"],
      context: "Setelah sentralisasi Orde Baru, daerah menuntut kewenangan lebih besar dan bagian lebih adil dari kekayaan alamnya.",
      facts: [
        "UU 22/1999 dan UU 25/1999 menyerahkan banyak kewenangan ke kabupaten dan kota, termasuk izin tambang dan perkebunan.",
        "Jumlah kabupaten dan kota bertambah pesat lewat pemekaran, begitu pula izin tambang yang diterbitkan daerah."
      ],
      effects: [
        ["Kasus korupsi tata niaga timah", "Setelah otonomi, tambang timah rakyat di Bangka Belitung menjamur tanpa kendali, dan bijih ilegalnya mengalir ke smelter swasta."],
        ["Hartati Murdaya divonis suap Bupati Buol", "Kewenangan izin di tangan bupati membuka celah suap perizinan perkebunan."]
      ]
    },
    {
      title: "James Riady mengaku bersalah soal dana kampanye AS", checked: true, region: "amerika", field: "bisnis",
      date: "2001-01-11", sources: ["https://en.wikipedia.org/wiki/James_Riady", "https://www.justice.gov/archive/opa/pr/2001/January/017crm.htm"],
      who: ["James Riady"],
      context: "Keluarga Riady dekat dengan Bill Clinton sejak ia Gubernur Arkansas. Penyelidikan dana kampanye 1996 menemukan sumbangan yang dibayar dengan uang perusahaan asing.",
      facts: [
        "Ia mengaku menggunakan dana perusahaan Lippo untuk mengganti uang para penyumbang kampanye Clinton 1992.",
        "Ia didenda 8,6 juta dolar AS, denda terbesar dalam kasus dana kampanye di AS saat itu."
      ]
    },
    {
      title: "Bob Hasan divonis korupsi", checked: true, region: "indonesia", field: "bisnis",
      date: "2001-02", sources: ["https://en.wikipedia.org/wiki/Bob_Hasan", "https://www.hukumonline.com/berita/a/vonis-bob-hasan-dianggap-terlalu-ringan-hol1846/"],
      who: ["Bob Hasan"],
      context: "Setelah Soeharto lengser, kroni-kroninya mulai diadili. Bob Hasan didakwa merugikan negara dalam proyek pemotretan udara hutan yang dibiayai dana reboisasi.",
      facts: [
        "Pengadilan Negeri Jakarta Pusat menjatuhkan vonis dua tahun penjara; jaksa menuntut delapan tahun dan mengajukan banding.",
        "Ia menjadi kroni Soeharto pertama yang dipenjara dan sempat menjalani hukuman di Nusakambangan."
      ]
    },
    {
      title: "Serangan 11 September", checked: true, region: "amerika", field: "politik",
      date: "2001-09-11", sources: ["https://en.wikipedia.org/wiki/September_11_attacks"],
      context: "Al-Qaeda pimpinan Osama bin Laden ingin memukul simbol kekuatan ekonomi dan militer Amerika.",
      facts: [
        "Empat pesawat dibajak; menara kembar World Trade Center runtuh dan hampir 3.000 orang tewas.",
        "Amerika melancarkan 'perang melawan teror' ke Afganistan (2001) dan Irak (2003)."
      ],
      effects: [
        ["Bom Bali", "Jaringan Jemaah Islamiyah yang terkait al-Qaeda menyasar turis Barat di Asia Tenggara."],
        ["Lehman Brothers bangkrut", "The Fed memangkas bunga tajam setelah 2001; kredit murah ikut menggelembungkan pasar perumahan Amerika."]
      ]
    },
    {
      title: "Bom Bali", checked: true, region: "indonesia", field: "politik",
      date: "2002-10-12", sources: ["https://en.wikipedia.org/wiki/2002_Bali_bombings"],
      context: "Jaringan Jemaah Islamiyah, yang terhubung dengan al-Qaeda, menyasar turis asing di kawasan hiburan Kuta.",
      facts: [
        "202 orang tewas, 88 di antaranya warga Australia.",
        "Pariwisata Bali anjlok; Polri membentuk Detasemen Khusus 88 Antiteror pada 2003."
      ]
    },
    {
      title: "KPK dibentuk", checked: true, region: "indonesia", field: "politik",
      date: "2002-12-27", sources: ["https://en.wikipedia.org/wiki/Corruption_Eradication_Commission"],
      context: "Kejaksaan dan kepolisian dinilai gagal memberantas korupsi warisan Orde Baru. Lembaga baru dibentuk dengan kewenangan menyadap dan menuntut sendiri.",
      facts: [
        "UU No. 30 Tahun 2002 disahkan; pimpinan pertamanya dilantik Desember 2003.",
        "Revisi UU KPK tahun 2019 menempatkannya di bawah rumpun eksekutif dan memicu demonstrasi besar #ReformasiDikorupsi."
      ],
      effects: [
        ["Hartati Murdaya divonis suap Bupati Buol", "KPK menangkap Bupati Buol dan menjerat pengusaha penyuapnya."],
        ["Suap perizinan Meikarta", "Operasi tangkap tangan KPK membongkar suap izin Meikarta."],
        ["Sjamsul Nursalim jadi tersangka BLBI", "KPK membuka lagi perkara BLBI yang lama mandek."]
      ]
    },
    {
      title: "SBY dilantik, presiden pilihan langsung pertama", checked: true, region: "indonesia", field: "politik",
      date: "2004-10-20", sources: ["https://en.wikipedia.org/wiki/2004_Indonesian_presidential_election"],
      context: "Amandemen UUD memungkinkan rakyat memilih presiden secara langsung. Susilo Bambang Yudhoyono, mantan menteri koordinator politik dan keamanan, mengalahkan petahana Megawati.",
      facts: [
        "SBY menang di putaran kedua dengan sekitar 61 persen suara.",
        "Di masa SBY, Indonesia melunasi utang IMF, ikut KTT G20, dan tumbuh rata-rata hampir 6 persen per tahun."
      ],
      effects: [
        ["Harga BBM naik 2005 dan BLT", "Pemerintahan baru memilih memotong subsidi BBM yang membebani anggaran."],
        ["Indonesia melunasi utang IMF", "Pemerintah SBY memilih melunasi pinjaman IMF lebih cepat."]
      ]
    },
    {
      title: "Tsunami Aceh", checked: true, region: "indonesia", field: "politik",
      effects: [["Perjanjian damai Helsinki", "Tsunami menewaskan lebih dari 160 ribu orang di Aceh dan memaksa kedua pihak berunding."]],
      date: "2004-12-26", sources: ["https://en.wikipedia.org/wiki/2004_Indian_Ocean_earthquake_and_tsunami"],
      context: "Gempa bermagnitudo 9,1 di lepas pantai barat Sumatra memicu tsunami di seluruh Samudra Hindia.",
      facts: [
        "Sekitar 230 ribu orang tewas di 14 negara, lebih dari 160 ribu di antaranya di Aceh.",
        "Bencana ini mempercepat perundingan damai pemerintah dan GAM, yang ditandatangani di Helsinki pada 15 Agustus 2005."
      ]
    },
    {
      title: "iPhone diluncurkan", checked: true, region: "amerika", field: "bisnis",
      date: "2007-01-09", sources: ["https://en.wikipedia.org/wiki/IPhone_(1st_generation)"],
      context: "Ponsel masih didominasi Nokia dan BlackBerry dengan tombol fisik. Steve Jobs memperkenalkan ponsel layar sentuh penuh dengan internet sebagai pusatnya.",
      facts: [
        "Diperkenalkan di Macworld, San Francisco; toko aplikasi App Store menyusul pada 2008.",
        "Ponsel pintar Android yang lebih murah kemudian membawa internet ke ratusan juta orang Indonesia."
      ],
      effects: [
        ["Gojek dan Tokopedia merger menjadi GoTo", "Ponsel pintar murah membuat aplikasi seperti Gojek dan Tokopedia bisa menjangkau puluhan juta pengguna."]
      ]
    },
    {
      title: "Bayan Resources melantai di bursa", checked: true, region: "indonesia", field: "bisnis",
      date: "2008-08-12", sources: ["https://en.wikipedia.org/wiki/Low_Tuck_Kwong"],
      who: ["Low Tuck Kwong"],
      context: "Harga batu bara mencapai rekor pada pertengahan 2008 karena permintaan Tiongkok dan India. Banyak penambang buru-buru menjual saham ke publik.",
      facts: [
        "Bayan meraup sekitar Rp4,8 triliun, di bawah target awal Rp6,4 triliun, karena pasar mulai goyah.",
        "Setelah IPO, Low Tuck Kwong memegang sekitar 56 persen saham; sebulan kemudian Lehman Brothers bangkrut."
      ],
      effects: [
        ["Haji Isam membeli 30% saham Bayan", "Bayan yang sudah melantai menjadi raksasa batu bara bernilai ratusan triliun rupiah."]
      ]
    },
    {
      title: "Bitcoin lahir", checked: true, region: "dunia", field: "ekonomi",
      effects: [["Bitcoin dipakai membeli pizza", "Setahun setelah lahir, bitcoin pertama kali dipakai membeli barang nyata."], ["ETF Bitcoin disetujui di Amerika", "Lima belas tahun setelah lahir, bitcoin masuk ke produk investasi Wall Street."], ["UU P2SK disahkan", "Aset kripto yang menjamur dipindahkan ke pengawasan OJK."]],
      date: "2009-01-03", sources: ["https://en.wikipedia.org/wiki/Bitcoin"],
      context: "Krisis 2008 menggerus kepercayaan pada bank dan bank sentral. Satoshi Nakamoto, yang identitasnya tak pernah diketahui, merancang uang digital tanpa perantara bank.",
      facts: [
        "Blok pertamanya (genesis block) memuat judul koran The Times tentang dana talangan kedua bagi bank-bank Inggris.",
        "Di Indonesia kripto boleh diperdagangkan sebagai aset, tapi bukan alat pembayaran; pengawasannya pindah dari Bappebti ke OJK pada Januari 2025."
      ]
    },
    {
      title: "Kasus pajak Asian Agri", checked: true, region: "indonesia", field: "bisnis",
      date: "2012-12-18", sources: ["https://mongabay.co.id/2012/12/28/gelapkan-pajak-asian-agri-dihukum-denda-rp25-triliun/"],
      who: ["Sukanto Tanoto"],
      context: "Asian Agri adalah bisnis sawit grup Royal Golden Eagle milik Sukanto Tanoto. Kasus ini menjadi perkara penggelapan pajak terbesar di Indonesia saat itu.",
      facts: [
        "Mahkamah Agung menghukum 14 perusahaan Asian Agri membayar denda sekitar Rp2,5 triliun, dua kali pajak yang digelapkan; mantan manajer pajaknya dihukum percobaan.",
        "Kasus terbongkar setelah mantan pengawas keuangannya, Vincentius Amin Sutanto, membocorkan dokumen pada 2006; denda dilunasi September 2014."
      ],
      effects: [
        ["Tax amnesty Indonesia", "Kasus pengemplangan besar menunjukkan banyak harta wajib pajak belum dilaporkan."]
      ]
    },
    {
      title: "Hartati Murdaya divonis suap Bupati Buol", checked: true, region: "indonesia", field: "bisnis",
      date: "2013-02-04", sources: ["https://nasional.kontan.co.id/news/hartati-murdaya-divonis-2-tahun-8-bulan-penjara"],
      context: "Perusahaan sawit milik Siti Hartati Murdaya, istri Murdaya Poo, mengurus izin hak guna usaha di Buol, Sulawesi Tengah. KPK menangkap Bupati Buol setelah menerima uang.",
      facts: [
        "Pengadilan Tipikor Jakarta memvonisnya 2 tahun 8 bulan penjara karena menyuap Bupati Buol Amran Batalipu Rp3 miliar.",
        "Hartati sebelumnya anggota Dewan Pembina Partai Demokrat; Amran divonis 7,5 tahun."
      ]
    },
    {
      title: "Tiongkok meluncurkan Belt and Road", checked: true, region: "asia", field: "ekonomi",
      date: "2013-09-07", sources: ["https://en.wikipedia.org/wiki/Belt_and_Road_Initiative"],
      context: "Tiongkok punya kelebihan kapasitas baja, semen, dan konstruksi, serta cadangan devisa terbesar dunia. Presiden Xi Jinping menawarkan pinjaman dan proyek infrastruktur ke banyak negara.",
      facts: [
        "Xi mengumumkan jalur darat di Kazakhstan, lalu jalur laut ('Jalur Sutra Maritim') di depan DPR Indonesia pada Oktober 2013.",
        "Proyek terkait di Indonesia antara lain kawasan nikel Morowali dan Kereta Cepat Jakarta–Bandung."
      ],
      effects: [
        ["Smelter nikel Morowali diresmikan", "Investor Tiongkok, terutama Tsingshan, membangun smelter di Morowali."],
        ["Kereta Cepat Whoosh diresmikan", "Proyek kereta cepat dibangun konsorsium Tiongkok dengan pinjaman China Development Bank."]
      ]
    },
    {
      title: "Larangan ekspor mineral mentah 2014", checked: true, region: "indonesia", field: "ekonomi",
      date: "2014-01-12", sources: ["https://en.wikipedia.org/wiki/Mining_in_Indonesia"],
      context: "UU Minerba 2009 mewajibkan mineral diolah di dalam negeri dalam lima tahun. Saat tenggatnya tiba, banyak perusahaan belum membangun smelter.",
      facts: [
        "Ekspor bijih mentah seperti nikel dan bauksit dilarang, sementara konsentrat tembaga Freeport dan Newmont masih diberi kelonggaran.",
        "Larangan bijih nikel sempat dilonggarkan pada 2017, lalu diberlakukan penuh lagi mulai 2020."
      ],
      effects: [
        ["Smelter nikel Morowali diresmikan", "Tanpa boleh ekspor bijih, investor membangun smelter di dekat tambang."],
        ["Larangan ekspor bijih nikel", "Larangan 2014 yang sempat dilonggarkan diberlakukan penuh lagi."]
      ]
    },
    {
      title: "Jokowi dilantik menjadi presiden", checked: true, region: "indonesia", field: "politik",
      who: ["Joko Widodo"],
      date: "2014-10-20", sources: ["https://en.wikipedia.org/wiki/Joko_Widodo"],
      context: "Mantan Wali Kota Solo dan Gubernur DKI ini menjadi presiden pertama yang bukan berasal dari elite militer atau partai lama. Ia mengalahkan Prabowo Subianto dalam Pemilu 2014.",
      facts: [
        "Prioritasnya pembangunan infrastruktur: jalan tol, bendungan, pelabuhan, dan bandara.",
        "Ia memangkas subsidi BBM pada November 2014 dan mengalihkan dananya ke infrastruktur."
      ],
      effects: [
        ["UU Ibu Kota Negara disahkan", "Pemindahan ibu kota menjadi proyek terbesar Jokowi di periode keduanya."],
        ["Tax amnesty Indonesia", "Pemerintahan Jokowi butuh penerimaan pajak untuk membiayai infrastruktur."],
        ["Indonesia ambil alih 51% saham Freeport", "Pemerintah memaksa divestasi lewat izin ekspor konsentrat."],
        ["UU Cipta Kerja disahkan", "Periode kedua Jokowi memprioritaskan kemudahan investasi."]
      ]
    },
    {
      title: "Smelter nikel Morowali diresmikan", checked: true, region: "indonesia", field: "bisnis",
      who: ["Joko Widodo"],
      date: "2015-05-29", sources: ["https://en.wikipedia.org/wiki/Indonesia_Morowali_Industrial_Park"],
      context: "Larangan ekspor bijih membuat investor, terutama dari Tiongkok, membangun pabrik pengolahan di dekat tambang. Kawasan Industri Morowali (IMIP) adalah kongsi Bintang Delapan dan Tsingshan.",
      facts: [
        "Presiden Jokowi meresmikan smelter PT Sulawesi Mining Investment di Desa Fatufia, Bahodopo, Morowali.",
        "Kawasan ini kemudian menjadi pusat baja nirkarat dan bahan baterai dengan puluhan ribu pekerja."
      ],
      effects: [
        ["Larangan ekspor bijih nikel", "Keberhasilan hilirisasi di Morowali mendorong larangan penuh ekspor bijih nikel."]
      ]
    },
    {
      title: "Referendum Brexit", checked: true, region: "eropa", field: "politik",
      date: "2016-06-23", sources: ["https://en.wikipedia.org/wiki/2016_United_Kingdom_European_Union_membership_referendum"],
      context: "Krisis utang zona euro dan gelombang imigrasi memperbesar ketidakpuasan pada Uni Eropa. Perdana Menteri David Cameron menjanjikan referendum untuk meredam sayap kanan partainya.",
      facts: [
        "Sebanyak 51,9 persen pemilih memilih keluar dari Uni Eropa.",
        "Poundsterling anjlok ke titik terendah dalam 31 tahun sehari setelahnya; Inggris resmi keluar 31 Januari 2020."
      ]
    },
    {
      title: "UU Cipta Kerja disahkan", checked: true, region: "indonesia", field: "politik",
      who: ["Joko Widodo"],
      date: "2020-10-05", sources: ["https://en.wikipedia.org/wiki/Omnibus_Law_on_Job_Creation"],
      context: "Pemerintah ingin menarik investasi dengan merombak puluhan undang-undang yang dianggap menghambat izin usaha dan aturan ketenagakerjaan.",
      facts: [
        "DPR mengesahkan omnibus law yang mengubah sekitar 79 undang-undang; demonstrasi besar terjadi di banyak kota.",
        "Mahkamah Konstitusi menyatakannya inkonstitusional bersyarat (November 2021); pemerintah lalu menerbitkan Perppu yang disahkan menjadi undang-undang pada 2023."
      ]
    },
    {
      title: "UU Ibu Kota Negara disahkan", checked: true, region: "indonesia", field: "politik",
      who: ["Joko Widodo"],
      date: "2022-01-18", sources: ["https://en.wikipedia.org/wiki/Nusantara_(city)"],
      context: "Jakarta tenggelam, macet, dan terlalu padat, sementara pembangunan terpusat di Jawa. Pemerintah Jokowi memutuskan memindahkan ibu kota ke Kalimantan Timur.",
      facts: [
        "Ibu kota baru diberi nama Nusantara, di Penajam Paser Utara dan Kutai Kartanegara.",
        "Upacara HUT RI pertama kali digelar di IKN pada 17 Agustus 2024; pembangunannya melambat di bawah pemerintahan berikutnya."
      ]
    },
    {
      title: "Larangan ekspor minyak goreng dan CPO", checked: true, region: "indonesia", field: "ekonomi",
      who: ["Joko Widodo"],
      date: "2022-04-28", end: "2022-05-23", sources: ["https://en.wikipedia.org/wiki/Palm_oil_production_in_Indonesia", "https://www.thejakartapost.com/indonesia/2025/09/27/supreme-court-annuls-palm-oil-giants-corruption-acquittal.html", "https://www.hukumonline.com/berita/a/ini-perbedaan-putusan-ma-hukum-wilmar-cs-di-kasus-cpo-lt68d76d7260760", "https://www.cnbcindonesia.com/news/20251021083921-4-677749/wilmar-bayar-negara-rp11-t-2-produsen-ini-nyicil-wajib-serahkan-kebun"],
      context: "Harga minyak sawit dunia melonjak setelah perang Ukraina, dan minyak goreng langka di dalam negeri meski Indonesia produsen sawit terbesar dunia.",
      facts: [
        "Presiden Jokowi melarang ekspor CPO dan minyak goreng selama hampir sebulan.",
        "Kejaksaan membongkar korupsi izin ekspor; pada September 2025 Mahkamah Agung menghukum grup Wilmar, Musim Mas, dan Permata Hijau membayar ganti rugi sekitar Rp17,7 triliun, sekitar Rp11,9 triliun di antaranya Wilmar."
      ]
    },
    {
      title: "ChatGPT dirilis", checked: true, region: "amerika", field: "bisnis",
      date: "2022-11-30", sources: ["https://en.wikipedia.org/wiki/ChatGPT"],
      context: "Model bahasa besar sudah dikembangkan bertahun-tahun, tapi baru menjadi fenomena saat OpenAI membukanya untuk umum dalam bentuk percakapan.",
      facts: [
        "Mencapai sekitar 100 juta pengguna dalam dua bulan, tercepat untuk aplikasi konsumen saat itu.",
        "Ledakan AI membuat Nvidia, pembuat chip AI, sempat menjadi perusahaan paling bernilai di dunia pada 2024."
      ]
    },
    {
      title: "Kereta Cepat Whoosh diresmikan", checked: true, region: "indonesia", field: "bisnis",
      who: ["Joko Widodo"],
      date: "2023-10-02", sources: ["https://en.wikipedia.org/wiki/Jakarta%E2%80%93Bandung_high-speed_railway"],
      context: "Indonesia memilih tawaran Tiongkok ketimbang Jepang pada 2015, karena dijanjikan tanpa jaminan APBN. Biayanya kemudian membengkak dan proyek terlambat bertahun-tahun.",
      facts: [
        "Jalur Halim (Jakarta)–Tegalluar (Bandung) sepanjang sekitar 142 km, dengan kecepatan hingga 350 km per jam.",
        "Biayanya membengkak menjadi sekitar 7,3 miliar dolar AS; utang kepada China Development Bank menjadi beban KAI dan BUMN lain."
      ],
      effects: [
        ["Danantara diluncurkan", "Utang kereta cepat menjadi salah satu beban BUMN yang kemudian ditangani Danantara."]
      ]
    },
    {
      title: "PIK 2 Tropical Coastland jadi Proyek Strategis Nasional", checked: true, region: "indonesia", field: "bisnis",
      date: "2024-03-18", sources: ["https://finance.detik.com/infrastruktur/d-8158322/pik-2-milik-aguan-dicoret-dari-daftar-proyek-strategis-nasional-prabowo"],
      who: ["Aguan", "Anthony Salim"],
      context: "Pantai Indah Kapuk 2 dikembangkan Agung Sedayu milik Aguan bersama Grup Salim di pesisir utara Kabupaten Tangerang. Status PSN memudahkan pembebasan lahan dan perizinan.",
      facts: [
        "Diputuskan dalam rapat bersama Presiden Jokowi, lalu dicantumkan dalam Permenko Perekonomian No. 12/2024 sebagai proyek ekowisata senilai sekitar Rp65 triliun.",
        "Sebagian besar lahannya disebut berada di kawasan hutan lindung; status PSN-nya dicabut lewat Permenko 16/2025 pada September 2025."
      ],
      effects: [
        ["Heboh pagar laut Tangerang", "Pagar bambu di laut ditemukan di pesisir yang berdekatan dengan kawasan PIK 2."]
      ]
    },
    {
      title: "Prabowo dilantik menjadi presiden", checked: true, region: "indonesia", field: "politik",
      date: "2024-10-20", sources: ["https://en.wikipedia.org/wiki/Prabowo_Subianto"],
      who: ["Prabowo Subianto"],
      context: "Setelah dua kali kalah dari Jokowi (2014, 2019), Prabowo menjadi menteri pertahanannya, lalu menang Pemilu 2024 berpasangan dengan Gibran Rakabuming Raka, putra Jokowi.",
      facts: [
        "Ia menang dalam satu putaran dengan sekitar 58,6 persen suara.",
        "Program unggulannya antara lain Makan Bergizi Gratis dan pembentukan Danantara."
      ],
      effects: [
        ["Danantara diluncurkan", "Danantara adalah janji Prabowo untuk mengonsolidasikan aset BUMN."],
        ["Indonesia bergabung dengan BRICS", "Pemerintahan baru langsung menyatakan minat bergabung dengan BRICS."],
        ["Program Makan Bergizi Gratis dimulai", "Janji kampanye utama Prabowo dimulai kurang dari tiga bulan setelah pelantikan."],
        ["PPN 12 persen untuk barang mewah", "Pemerintahan baru membatasi kenaikan PPN setelah protes luas."]
      ]
    },
    {
      title: "Program Makan Bergizi Gratis dimulai", checked: true, region: "indonesia", field: "ekonomi",
      effects: [["Rupiah tembus Rp18.000", "Ekonom mengaitkan tekanan rupiah dengan beban belanja program besar seperti makan gratis, di samping guncangan harga energi."]],
      date: "2025-01-06", sources: ["https://en.wikipedia.org/wiki/Free_Nutritious_Meals"],
      who: ["Prabowo Subianto"],
      context: "Janji kampanye utama Prabowo untuk mengatasi tengkes (stunting) dan gizi buruk anak. Anggarannya ratusan triliun rupiah per tahun, sehingga menekan ruang fiskal.",
      facts: [
        "Dimulai di sekitar 190 dapur umum (SPPG) di 26 provinsi, dikelola Badan Gizi Nasional.",
        "Anggaran tahun pertama sekitar Rp71 triliun lalu diperbesar; kasus keracunan massal di sejumlah daerah memicu kritik."
      ]
    },
    {
      title: "Tempo Scan Pacific melantai di bursa", checked: true, region: "indonesia", field: "bisnis",
      date: "1994-06-17", sources: ["https://en.wikipedia.org/wiki/Kartini_Muljadi"],
      who: ["Kartini Muljadi"],
      context: "Tempo Scan, pembuat Bodrex, Hemaviton, dan kosmetik Marina, berkembang dari usaha farmasi keluarga. Di bawah Kartini Muljadi, grup ini ikut gelombang IPO pertengahan 1990-an.",
      facts: [
        "Bapepam menyatakan IPO efektif pada 24 Mei 1994, dan saham TSPC tercatat di bursa 17 Juni 1994.",
        "Pada daftar Forbes 2019, Kartini Muljadi adalah perempuan dengan peringkat tertinggi di antara orang terkaya Indonesia."
      ]
    },
    {
      title: "Triputra Group didirikan", checked: true, region: "indonesia", field: "bisnis",
      date: "1998", sources: ["https://market.bisnis.com/read/20251209/7/1935200/cerita-tp-rachmat-perjalanan-panjang-dari-astra-hingga-bangun-triputra-group"],
      who: ["Theodore Rachmat"],
      context: "Setelah 14 tahun memimpin Astra (1984–1998), TP Rachmat membangun usahanya sendiri bersama mantan rekan-rekannya di Astra.",
      facts: [
        "Induknya, PT Triputra Investindo Arya, awalnya memegang Adira Mobil dan Adira Finance.",
        "Rachmat sempat dipanggil kembali memimpin Astra pada 2000–2002 untuk memulihkannya dari krisis; Triputra kini bergerak di karet, sawit, batu bara, dan manufaktur."
      ]
    },
    {
      title: "Partai Gerindra didirikan", checked: true, region: "indonesia", field: "politik",
      date: "2008-02-06", sources: ["https://en.wikipedia.org/wiki/Gerindra_Party"],
      who: ["Prabowo Subianto", "Hashim Djojohadikusumo"],
      context: "Prabowo gagal menjadi calon presiden lewat konvensi Golkar 2004. Adiknya, Hashim, ikut mendorong pendirian partai baru sebagai kendaraan politik dan menjadi salah satu pendukung pendanaannya.",
      facts: [
        "Hashim disebut mengusulkan kata 'Gerakan' dalam nama Gerakan Indonesia Raya dan membiayai iklan televisinya menjelang Pemilu 2009.",
        "Gerindra menjadi kendaraan Prabowo dalam pemilu presiden 2014, 2019, dan 2024."
      ],
      effects: [
        ["Prabowo dilantik menjadi presiden", "Lewat Gerindra, Prabowo maju tiga kali sampai akhirnya menang pada 2024."]
      ]
    },
    {
      title: "Bandara Dhoho Kediri beroperasi", checked: true, region: "indonesia", field: "bisnis",
      date: "2024-04-05", sources: ["https://www.cnbcindonesia.com/news/20240405160453-4-528819/bandara-dhoho-kediri-rp-13-t-milik-gudang-garam-akhirnya-beroperasi", "https://ekonomi.bisnis.com/read/20251025/98/1923321/bandara-dhoho-kediri-beroperasi-kembali-10-november-ini-maskapai-dan-rutenya"],
      who: ["Susilo Wonowidjojo"],
      context: "Di bawah Susilo Wonowidjojo, Gudang Garam mencari bisnis di luar rokok yang makin dibatasi aturan dan cukai. Bandara swasta ini dibangun dekat basis pabriknya di Kediri.",
      facts: [
        "Dibangun Gudang Garam lewat PT Surya Dhoho Investama dengan investasi sekitar Rp13 triliun; penerbangan komersial pertama dari Soekarno-Hatta oleh Citilink.",
        "Bandara ini sempat berhenti melayani penerbangan sekitar empat bulan, lalu kembali beroperasi 10 November 2025."
      ]
    },
    {
      title: "Perang Candu Pertama", checked: true, region: "asia", field: "perang",
      date: "1839-09-04", end: "1842-08-29", sources: ["https://en.wikipedia.org/wiki/First_Opium_War"],
      context: "Inggris menjual opium dari India ke Tiongkok untuk menutup defisit dagang teh. Saat Dinasti Qing menyita dan memusnahkan opium di Kanton, Inggris mengirim kapal perang. Kekalahan ini membuka 'abad penghinaan' Tiongkok dan memiskinkan wilayah selatan.",
      facts: [
        "Berakhir dengan Perjanjian Nanking (1842): Hong Kong diserahkan ke Inggris dan lima pelabuhan dibuka untuk dagang asing.",
        "Tiongkok harus membayar ganti rugi 21 juta dolar perak.",
        "Opium juga jadi sumber uang besar di Hindia Belanda lewat sistem pacht (borongan) opium yang dipegang pengusaha Tionghoa, termasuk Oei Tiong Ham di Semarang."
      ],
      effects: [
        ["Pemberontakan Taiping", "Kekalahan perang dan banjir opium melemahkan Qing dan memiskinkan Tiongkok selatan, lahan subur bagi pemberontakan besar."]
      ]
    },
    {
      title: "Pemberontakan Taiping", checked: true, region: "asia", field: "perang",
      date: "1850-12", end: "1864-07", sources: ["https://en.wikipedia.org/wiki/Taiping_Rebellion", "https://en.wikipedia.org/wiki/Oei_Tjie_Sien"],
      context: "Hong Xiuquan, yang mengaku adik Yesus, memimpin pemberontakan melawan Dinasti Qing dari Tiongkok selatan. Perang saudara ini salah satu yang paling mematikan dalam sejarah, dan mendorong gelombang orang Tionghoa merantau ke Asia Tenggara, termasuk ke Jawa.",
      facts: [
        "Korban tewas diperkirakan 20 sampai 30 juta orang.",
        "Kaum Taiping menjadikan Nanjing ibu kota 'Kerajaan Surgawi' selama 11 tahun.",
        "Oei Tjie Sien, ayah Oei Tiong Ham, ikut dalam pemberontakan ini lalu lari ke Semarang sekitar 1858."
      ],
      effects: [
        ["Kian Gwan didirikan", "Oei Tjie Sien, yang lari dari Tiongkok setelah ikut pemberontakan ini, mendirikan Kian Gwan di Semarang lima tahun kemudian."]
      ]
    },
    {
      title: "Terusan Suez dibuka", checked: true, region: "dunia", field: "ekonomi",
      date: "1869-11-17", sources: ["https://en.wikipedia.org/wiki/Suez_Canal"],
      context: "Sebelum Suez, kapal dari Eropa ke Jawa harus memutari Afrika lewat Tanjung Harapan. Terusan ini memangkas jarak ribuan kilometer, dan bersama kapal uap membuat perjalanan Belanda–Batavia jauh lebih cepat dan murah.",
      facts: [
        "Dibangun perusahaan Prancis pimpinan Ferdinand de Lesseps selama sepuluh tahun.",
        "Waktu tempuh Eropa–Hindia turun dari beberapa bulan menjadi beberapa minggu.",
        "Selat Malaka menjadi jalur dagang dunia yang jauh lebih ramai."
      ],
      effects: [
        ["Inggris membeli saham Terusan Suez dengan pinjaman Rothschild", "Terusan buatan Prancis ini menjadi jalur vital Inggris ke India, dan London ingin ikut mengendalikannya."],
        ["Kapal tanker Murex melewati Suez", "Suez memangkas jarak ke Asia, asalkan kapal tanker lolos aturan keamanan terusan."],
        ["Undang-Undang Agraria 1870", "Ekspor hasil kebun ke Eropa menjadi jauh lebih cepat dan murah, sehingga pemodal swasta makin bernafsu masuk ke Hindia."],
        ["Perang Aceh", "Selat Malaka yang makin ramai membuat Belanda ingin menguasai Aceh di ujungnya; Traktat Sumatra 1871 dengan Inggris memberinya keleluasaan."]
      ]
    },
    {
      title: "Perang Aceh", checked: true, region: "indonesia", field: "perang",
      date: "1873-03-26", end: "1904", sources: ["https://en.wikipedia.org/wiki/Aceh_War"],
      context: "Aceh adalah kesultanan merdeka yang kaya lada dan berdagang langsung dengan Penang dan Timur Tengah. Belanda menyerbu dengan alasan pembajakan, tapi perang berlangsung puluhan tahun dan menjadi perang kolonial termahal Belanda.",
      facts: [
        "Serangan pertama gagal dan jenderalnya, Köhler, tewas di depan Masjid Raya Baiturrahman.",
        "Belanda memakai saran Snouck Hurgronje untuk memecah ulama dan uleebalang.",
        "Teuku Umar, Cut Nyak Dhien, dan Teungku Chik di Tiro melawan dengan gerilya; perlawanan sporadis berlanjut sampai 1910-an."
      ],
      effects: [
        ["Politik Etis", "Biaya perang yang besar membuat kas Hindia defisit menjelang 1900, dan Belanda mulai memikirkan ulang cara mengelola koloninya."],
        ["GAM dideklarasikan", "Hasan di Tiro, keturunan Teungku Chik di Tiro, memakai sejarah perlawanan terhadap Belanda sebagai dasar klaim Aceh merdeka."]
      ]
    },
    {
      title: "Koeli Ordonnantie dan poenale sanctie", checked: true, region: "indonesia", field: "ekonomi",
      date: "1880", sources: ["https://en.wikipedia.org/wiki/Poenale_sanctie", "https://en.wikipedia.org/wiki/Deli_Company"],
      context: "Perkebunan tembakau Deli di Sumatra Timur butuh buruh dalam jumlah besar, didatangkan dari Tiongkok dan Jawa. Peraturan kuli 1880 mengikat mereka dengan kontrak, dan poenale sanctie membolehkan kuli yang kabur dihukum penjara atau kerja paksa.",
      facts: [
        "Tembakau Deli menjadi pembungkus cerutu kelas dunia dan membuat Medan tumbuh pesat.",
        "Penyiksaan kuli dibongkar pamflet 'De millioenen uit Deli' (1902) karya J. van den Brand.",
        "Poenale sanctie baru dihapus bertahap pada 1930-an, antara lain karena Amerika melarang impor barang hasil kerja paksa."
      ],
      effects: [
        ["Politik Etis", "Kekejaman di perkebunan swasta ikut menjadi bahan kritik kaum etis di parlemen Belanda."]
      ]
    },
    {
      title: "Agresi Militer Belanda I", checked: true, region: "indonesia", field: "perang",
      date: "1947-07-21", end: "1947-08-05", sources: ["https://en.wikipedia.org/wiki/Operation_Product"],
      context: "Belanda menyebutnya 'aksi polisionil'. Sasarannya ekonomi: perkebunan, tambang, dan pelabuhan di Jawa dan Sumatra yang dikuasai Republik, karena Belanda yang hancur oleh Perang Dunia II butuh devisa dari ekspor Hindia.",
      facts: [
        "Nama sandinya Operatie Product, merujuk pada hasil bumi yang diincar.",
        "Dewan Keamanan PBB turun tangan dan membentuk Komisi Tiga Negara.",
        "Berujung Perjanjian Renville (Januari 1948) yang mempersempit wilayah Republik."
      ],
      effects: [
        ["Agresi Militer Belanda II", "Renville gagal dijalankan, Belanda menyerang lagi dan merebut ibu kota Yogyakarta."]
      ]
    },
    {
      title: "Agresi Militer Belanda II", checked: true, region: "indonesia", field: "perang",
      date: "1948-12-19", end: "1949-01-05", sources: ["https://en.wikipedia.org/wiki/Operation_Kraai"],
      who: ["Sukarno", "Mohammad Hatta", "Soeharto", "Sjafruddin Prawiranegara"],
      context: "Belanda menyerbu Yogyakarta dan menawan Sukarno, Hatta, dan para menteri. Tapi tentara Republik terus bergerilya, dan serangan ini membuat Belanda dikecam dunia, terutama Amerika.",
      facts: [
        "Sjafruddin Prawiranegara membentuk Pemerintahan Darurat Republik Indonesia (PDRI) di Sumatra Barat.",
        "Serangan Umum 1 Maret 1949, dengan Soeharto sebagai salah satu komandan, menduduki Yogyakarta selama enam jam untuk membuktikan Republik masih ada.",
        "Amerika menghentikan bantuan Marshall Plan untuk Hindia Belanda, dan sebagian senator mengancam bantuan untuk Belanda sendiri."
      ],
      effects: [
        ["Konferensi Meja Bundar", "Tekanan internasional dan perlawanan gerilya memaksa Belanda kembali berunding sampai mengakui kedaulatan."]
      ]
    },
    {
      title: "Pemberontakan PRRI/Permesta", checked: true, region: "indonesia", field: "perang",
      date: "1958-02-15", end: "1961", sources: ["https://en.wikipedia.org/wiki/Revolutionary_Government_of_the_Republic_of_Indonesia", "https://en.wikipedia.org/wiki/Permesta"],
      who: ["Sumitro Djojohadikusumo", "Sjafruddin Prawiranegara"],
      context: "Daerah penghasil ekspor seperti Sumatra dan Sulawesi merasa devisanya disedot Jakarta lewat kurs resmi yang dipatok terlalu tinggi, sementara pembangunan menumpuk di Jawa. Para panglima daerah mulai menyelundupkan karet dan kopra, lalu memproklamasikan pemerintahan tandingan.",
      facts: [
        "Sjafruddin Prawiranegara menjadi perdana menteri PRRI; ekonom Sumitro Djojohadikusumo ikut bergabung.",
        "CIA diam-diam memasok senjata dan pesawat; terbongkar saat pilot Amerika, Allen Pope, ditembak jatuh di Ambon (Mei 1958).",
        "Pemberontakan dipadamkan tentara pusat; banyak pemimpinnya mendapat amnesti tahun 1961."
      ],
      effects: [
        ["Dekret Presiden 5 Juli 1959", "Pemberontakan daerah memperkuat alasan Sukarno dan tentara untuk memusatkan kekuasaan lewat Demokrasi Terpimpin."],
        ["Otonomi daerah berlaku", "Ketegangan pusat–daerah soal pembagian hasil kekayaan alam baru dijawab sungguh-sungguh lewat otonomi daerah empat dekade kemudian."]
      ]
    },
    {
      title: "Operasi Trikora", checked: true, region: "indonesia", field: "perang",
      date: "1961-12-19", end: "1962-08-15", sources: ["https://en.wikipedia.org/wiki/Operation_Trikora"],
      who: ["Sukarno", "Soeharto"],
      context: "KMB menunda status Papua Barat, dan Belanda malah menyiapkannya merdeka sendiri. Sukarno mengumumkan Trikora di Yogyakarta dan membeli senjata besar-besaran dari Uni Soviet dengan utang, menjadikan Indonesia salah satu kekuatan militer terbesar di Asia.",
      facts: [
        "Soeharto ditunjuk memimpin Komando Mandala yang bermarkas di Makassar.",
        "Pertempuran Laut Aru (Januari 1962) menewaskan Komodor Yos Sudarso.",
        "Pembelian kapal perang, pesawat, dan senjata Soviet membebani anggaran dan utang luar negeri."
      ],
      effects: [
        ["Perjanjian New York", "Amerika, khawatir Indonesia condong ke Soviet, menekan Belanda menyerahkan Papua lewat PBB."],
        ["Konfrontasi Indonesia–Malaysia", "Berhasil merebut Papua lewat ancaman militer, Sukarno memakai cara yang sama terhadap pembentukan Malaysia."],
        ["Redenominasi rupiah 1965", "Belanja militer dan utang senjata Soviet ikut membengkakkan defisit yang ditutup dengan mencetak uang."]
      ]
    },
    {
      title: "Perjanjian New York", checked: true, region: "dunia", field: "politik",
      date: "1962-08-15", sources: ["https://en.wikipedia.org/wiki/New_York_Agreement"],
      context: "Ditengahi diplomat Amerika Ellsworth Bunker, Belanda setuju menyerahkan Papua Barat ke pemerintahan sementara PBB, lalu ke Indonesia, dengan syarat rakyat Papua diberi kesempatan menentukan pilihan.",
      facts: [
        "UNTEA, pemerintahan sementara PBB, memerintah Papua dari Oktober 1962 sampai Mei 1963.",
        "Indonesia resmi memerintah Papua mulai 1 Mei 1963.",
        "Perjanjian mensyaratkan 'tindakan pilih bebas' paling lambat 1969."
      ],
      effects: [
        ["Pepera di Papua", "Syarat penentuan pendapat rakyat dalam perjanjian ini dijalankan tujuh tahun kemudian."]
      ]
    },
    {
      title: "Pepera di Papua", checked: true, region: "indonesia", field: "politik",
      date: "1969-07-14", end: "1969-08-02", sources: ["https://en.wikipedia.org/wiki/Act_of_Free_Choice"],
      context: "Alih-alih satu orang satu suara, Indonesia memilih 1.025 wakil yang lalu bermusyawarah dan sepakat bergabung dengan Indonesia. Hasilnya diterima PBB, tapi sampai sekarang dikritik tidak bebas dan menjadi akar konflik Papua.",
      facts: [
        "Diadakan di delapan kabupaten, dari Merauke sampai Jayapura.",
        "Majelis Umum PBB 'mencatat' hasilnya lewat resolusi November 1969.",
        "Kontrak Freeport sudah diteken dua tahun sebelumnya, saat status Papua belum final."
      ]
    },
    {
      title: "Perang Vietnam", checked: true, region: "asia", field: "perang",
      date: "1955-11-01", end: "1975-04-30", sources: ["https://en.wikipedia.org/wiki/Vietnam_War"],
      context: "Perang antara Vietnam Utara yang komunis dan Vietnam Selatan yang didukung Amerika. Washington takut 'efek domino': jika Vietnam jatuh ke komunis, negara Asia Tenggara lain menyusul, termasuk Indonesia.",
      facts: [
        "Lebih dari 58 ribu tentara Amerika dan jutaan orang Vietnam tewas.",
        "Belanja perang ikut membuat anggaran dan neraca Amerika defisit sepanjang 1960-an.",
        "Berakhir dengan jatuhnya Saigon pada 30 April 1975."
      ],
      effects: [
        ["Nixon menghentikan konversi dolar ke emas", "Belanja perang membanjiri dunia dengan dolar sampai cadangan emas Amerika tak cukup menjaminnya."],
        ["IGGI dibentuk", "Di tengah perang melawan komunisme di Vietnam, Amerika dan sekutunya bergegas menopang rezim antikomunis Soeharto dengan pinjaman."],
        ["Operasi Seroja (invasi Timor Timur)", "Setelah Saigon jatuh, Barat takut komunisme menyebar; Presiden Ford dan Kissinger bertemu Soeharto sehari sebelum invasi dan tidak keberatan."]
      ]
    },
    {
      title: "IGGI dibentuk", checked: true, region: "indonesia", field: "ekonomi",
      date: "1967-02", sources: ["https://en.wikipedia.org/wiki/Inter-Governmental_Group_on_Indonesia"],
      who: ["Soeharto", "Widjojo Nitisastro"],
      context: "Orde Baru mewarisi utang dan hiperinflasi. Negara-negara Barat dan Jepang membentuk konsorsium donor yang dipimpin Belanda; tiap tahun IGGI menyepakati pinjaman lunak untuk anggaran pembangunan, dan utang lama era Sukarno dijadwal ulang.",
      facts: [
        "Pertemuan pertamanya digelar di Amsterdam.",
        "Anggotanya antara lain Amerika, Jepang, Belanda, Jerman Barat, Bank Dunia, dan IMF.",
        "Tim ekonom 'Mafia Berkeley' pimpinan Widjojo Nitisastro menjadi wajah Indonesia di depan para donor."
      ],
      effects: [
        ["Pelita I dimulai", "Pinjaman IGGI membiayai sebagian besar anggaran pembangunan Pelita awal."],
        ["Soeharto membubarkan IGGI", "Setelah 25 tahun, hubungan donor dan penerima itu putus karena syarat hak asasi manusia."]
      ]
    },
    {
      title: "Soeharto membubarkan IGGI", checked: true, region: "indonesia", field: "ekonomi",
      date: "1992-03-25", sources: ["https://en.wikipedia.org/wiki/Inter-Governmental_Group_on_Indonesia", "https://en.wikipedia.org/wiki/Consultative_Group_on_Indonesia"],
      who: ["Soeharto"],
      context: "Setelah pembantaian Santa Cruz di Dili (November 1991), Belanda sebagai ketua IGGI mengaitkan bantuan dengan hak asasi manusia. Soeharto menolak bantuan Belanda dan membubarkan IGGI; Bank Dunia lalu memimpin forum pengganti, CGI.",
      facts: [
        "Menteri Kerja Sama Pembangunan Belanda, Jan Pronk, menjadi sasaran kemarahan Jakarta.",
        "Langkah ini dipuji di dalam negeri sebagai sikap berdaulat, tapi pinjaman donor tetap mengalir lewat CGI.",
        "CGI bertahan sampai 2007, saat pemerintah SBY juga membubarkannya."
      ]
    },
    {
      title: "Operasi Seroja (invasi Timor Timur)", checked: true, region: "indonesia", field: "perang",
      date: "1975-12-07", sources: ["https://en.wikipedia.org/wiki/Indonesian_invasion_of_East_Timor", "https://en.wikipedia.org/wiki/Santa_Cruz_massacre"],
      who: ["Soeharto"],
      context: "Portugal meninggalkan Timor Timur setelah Revolusi Anyelir 1974, dan Fretilin yang berhaluan kiri memproklamasikan kemerdekaan. Indonesia menyerbu sembilan hari kemudian dan menjadikannya provinsi ke-27 pada 1976.",
      facts: [
        "Lebih dari 100 ribu orang diperkirakan tewas akibat konflik dan kelaparan selama pendudukan (1975–1999).",
        "PBB tidak pernah mengakui aneksasi ini.",
        "Pembantaian Santa Cruz di Dili (12 November 1991) terekam kamera dan memicu kecaman dunia."
      ],
      effects: [
        ["Soeharto membubarkan IGGI", "Pembantaian Santa Cruz membuat Belanda mengaitkan bantuan dengan HAM; Soeharto membalas dengan membubarkan IGGI."],
        ["Referendum Timor Timur", "Isu Timor Timur terus membebani diplomasi Indonesia sampai akhirnya diselesaikan lewat referendum."]
      ]
    },
    {
      title: "Referendum Timor Timur", checked: true, region: "indonesia", field: "politik",
      date: "1999-08-30", sources: ["https://en.wikipedia.org/wiki/1999_East_Timorese_independence_referendum"],
      who: ["B. J. Habibie"],
      context: "Di tengah krisis dan tekanan dunia, Presiden Habibie menawarkan dua pilihan: otonomi khusus atau merdeka. Sebanyak 78,5 persen pemilih memilih merdeka, disusul kekerasan milisi pro-integrasi yang membakar Dili.",
      facts: [
        "Diselenggarakan misi PBB, UNAMET; partisipasi pemilih sekitar 98 persen.",
        "Pasukan perdamaian INTERFET pimpinan Australia masuk pada September 1999.",
        "Timor Leste resmi merdeka pada 20 Mei 2002."
      ]
    },
    {
      title: "Gas Arun ditemukan", checked: true, region: "indonesia", field: "ekonomi",
      date: "1971-11", note: "akhir 1971", sources: ["https://en.wikipedia.org/wiki/Arun_gas_field"],
      context: "Mobil Oil menemukan ladang gas raksasa di Aceh Utara. Kilang LNG Arun di Lhokseumawe mulai mengekspor ke Jepang tahun 1978 dan menjadikan Indonesia salah satu pengekspor LNG terbesar dunia, tapi sebagian besar hasilnya mengalir ke Jakarta.",
      facts: [
        "Ditemukan Mobil Oil Indonesia lewat kontrak bagi hasil dengan Pertamina.",
        "Pertamina memegang 55 persen kilang LNG Arun, Mobil 30 persen, dan konsorsium pembeli Jepang 15 persen.",
        "Gasnya habis dan kilang berhenti tahun 2014, lalu diubah menjadi terminal impor LNG."
      ],
      effects: [
        ["GAM dideklarasikan", "Ketimpangan antara kekayaan gas dan kemiskinan warga sekitar menjadi bahan bakar utama tuntutan merdeka."]
      ]
    },
    {
      title: "GAM dideklarasikan", checked: true, region: "indonesia", field: "perang",
      date: "1976-12-04", sources: ["https://en.wikipedia.org/wiki/Free_Aceh_Movement", "https://en.wikipedia.org/wiki/Hasan_Tiro"],
      context: "Hasan di Tiro, keturunan pahlawan Perang Aceh yang lama tinggal di Amerika, memproklamasikan Aceh merdeka di perbukitan Pidie. Konflik bersenjata dengan TNI berlangsung hampir 30 tahun.",
      facts: [
        "Aceh menjadi Daerah Operasi Militer (1989–1998) dan berstatus darurat militer pada 2003.",
        "Konflik menewaskan sekitar 15 ribu orang, kebanyakan warga sipil.",
        "Hasan di Tiro memimpin dari pengasingan di Swedia."
      ],
      effects: [
        ["Perjanjian damai Helsinki", "Setelah hampir tiga dekade perang, GAM dan pemerintah akhirnya berunding."]
      ]
    },
    {
      title: "Perjanjian damai Helsinki", checked: true, region: "indonesia", field: "politik",
      date: "2005-08-15", sources: ["https://en.wikipedia.org/wiki/Insurgency_in_Aceh"],
      context: "Tsunami menghancurkan Aceh dan membuka provinsi itu bagi dunia. Dengan mediasi mantan presiden Finlandia Martti Ahtisaari, GAM menyerahkan senjata dan melepas tuntutan merdeka; pemerintah menarik pasukan non-organik dan memberi Aceh otonomi khusus.",
      facts: [
        "Aceh berhak atas 70 persen pendapatan migas dan sumber daya alamnya.",
        "Aceh boleh memiliki partai politik lokal, diatur UU Pemerintahan Aceh 2006.",
        "Ahtisaari menerima Nobel Perdamaian 2008, antara lain atas perannya di Aceh."
      ]
    },
    {
      title: "Perang Yom Kippur", checked: true, region: "asia", field: "perang",
      date: "1973-10-06", end: "1973-10-25", sources: ["https://en.wikipedia.org/wiki/Yom_Kippur_War"],
      context: "Mesir dan Suriah menyerang Israel di hari raya Yom Kippur untuk merebut kembali wilayah yang hilang tahun 1967. Amerika memasok senjata ke Israel lewat jembatan udara, dan negara-negara Arab membalas dengan senjata minyak.",
      facts: [
        "Perang berlangsung sekitar tiga minggu sampai gencatan senjata PBB.",
        "Belanda ikut diembargo karena dianggap pro-Israel.",
        "Perang ini membuka jalan perjanjian damai Mesir–Israel di Camp David (1978)."
      ],
      effects: [
        ["Embargo minyak 1973", "Negara Arab penghasil minyak mengembargo Amerika dan Belanda yang mendukung Israel."]
      ]
    },
    {
      title: "Perang Teluk", checked: true, region: "asia", field: "perang",
      date: "1990-08-02", end: "1991-02-28", sources: ["https://en.wikipedia.org/wiki/Gulf_War"],
      context: "Irak di bawah Saddam Hussein mencaplok Kuwait, antara lain karena utang perang dengan Iran dan sengketa minyak. Koalisi pimpinan Amerika mengusir Irak lewat Operasi Badai Gurun.",
      facts: [
        "Harga minyak melonjak sekitar dua kali lipat dalam beberapa bulan.",
        "Ladang-ladang minyak Kuwait dibakar tentara Irak yang mundur.",
        "Indonesia, saat itu masih pengekspor minyak, ikut mendapat rezeki dari lonjakan harga."
      ],
      effects: [
        ["India membuka ekonominya", "Harga minyak melonjak dan kiriman uang pekerja India di Teluk terhenti; devisa India tinggal cukup untuk beberapa minggu impor."]
      ]
    },
    {
      title: "Gebrakan Sumarlin: uang ketat 1991", checked: true, region: "indonesia", field: "ekonomi",
      date: "1991-03", sources: ["https://en.wikipedia.org/wiki/J._B._Sumarlin", "https://news.ddtc.co.id/deregulasi-ini-untuk-menstimulus-ekonomi-18831"],
      context: "Setelah Pakto 88, kredit tumbuh terlalu cepat dan ekonomi kepanasan; inflasi naik dan dolar mulai dilarikan ke luar negeri. Menteri Keuangan J.B. Sumarlin memerintahkan BUMN memindahkan deposito triliunan rupiah dari bank ke Sertifikat Bank Indonesia, sehingga uang di perbankan tiba-tiba kering.",
      facts: [
        "Dana BUMN sekitar Rp8–9 triliun dialihkan ke SBI, menurut berbagai sumber.",
        "Bunga deposito melonjak sampai 30–40 persen.",
        "Langkah serupa pernah dipakai Sumarlin tahun 1987 untuk menahan spekulasi terhadap rupiah."
      ],
      effects: [
        ["Bank Summa dilikuidasi", "Uang ketat dan bunga tinggi memukul bank yang banyak menyalurkan kredit properti, termasuk Bank Summa."]
      ]
    },
    {
      title: "Bank Indonesia mengucurkan BLBI", checked: true, region: "indonesia", field: "ekonomi",
      date: "1997-12", end: "1999", sources: ["https://en.wikipedia.org/wiki/Indonesian_Bank_Restructuring_Agency", "https://www.hukumonline.com/berita/a/bpk-serahkan-audit-blbi-kepada-kejaksaan-agung-hol302/"],
      context: "Setelah 16 bank ditutup tanpa jaminan simpanan, nasabah menyerbu bank-bank lain. Agar sistem tidak runtuh, Bank Indonesia menyuntikkan pinjaman likuiditas ke puluhan bank. Banyak pemilik bank memakai dana itu untuk membayar utang grupnya sendiri atau membeli dolar.",
      facts: [
        "Total BLBI yang disalurkan sekitar Rp144,5 triliun.",
        "Audit investigasi BPK tahun 2000 menemukan Rp138,4 triliun berpotensi merugikan negara.",
        "Pemilik bank penerima BLBI diminta melunasi lewat penyerahan aset (MSAA/MRNIA), yang nilainya kemudian banyak dipersoalkan."
      ],
      effects: [
        ["BPPN dibentuk", "Bank-bank penerima BLBI dan utang pemiliknya diserahkan ke BPPN untuk ditagih."],
        ["Sjamsul Nursalim jadi tersangka BLBI", "BDNI milik Sjamsul termasuk penerima BLBI terbesar."],
        ["Obligasi rekap perbankan diterbitkan", "Utang BLBI dan modal bank yang bolong akhirnya ditanggung negara lewat obligasi."]
      ]
    },
    {
      title: "Obligasi rekap perbankan diterbitkan", checked: true, region: "indonesia", field: "ekonomi",
      date: "1999", sources: ["https://en.wikipedia.org/wiki/1997_Asian_financial_crisis", "https://kabar24.bisnis.com/read/20210830/16/1435547/beban-menggunung-skandal-blbi-bebani-negara-hingga-2033"],
      context: "Modal bank-bank besar habis dimakan kredit macet. Pemerintah menyuntik bank dengan obligasi negara senilai sekitar Rp430 triliun; bunganya dibayar APBN selama bertahun-tahun, bahkan setelah bank-bank itu dijual ke swasta.",
      facts: [
        "Penerima terbesar termasuk Bank Mandiri (gabungan empat bank BUMN), BNI, BCA, dan BRI.",
        "Beban BLBI dan obligasi rekap diperkirakan masih membebani anggaran negara sampai 2033.",
        "Bank swasta pemegang obligasi rekap ikut menikmati bunga yang dibayar negara."
      ],
      effects: [
        ["Djarum membeli BCA", "BCA yang dijual masih memegang obligasi rekap puluhan triliun yang bunganya dibayar negara, salah satu alasan penjualannya dikritik."]
      ]
    },
    {
      title: "WTO memutus sengketa mobil nasional", checked: true, region: "dunia", field: "ekonomi",
      date: "1998-07-23", sources: ["https://en.wikipedia.org/wiki/Timor_Putra_Nasional"],
      context: "Jepang, Uni Eropa, dan Amerika menggugat Indonesia karena mobil Timor bebas bea masuk dan pajak barang mewah, sementara merek lain tidak. Panel WTO memutuskan Indonesia melanggar aturan perdagangan.",
      facts: [
        "Panel menilai fasilitas itu diskriminatif terhadap mobil impor dan merek lain.",
        "Saat putusan keluar, fasilitas Timor sudah dicabut lewat kesepakatan IMF.",
        "PT Timor Putra Nasional milik Tommy Soeharto kemudian berhenti beroperasi."
      ]
    },
    {
      title: "Insentif PPN mobil listrik", checked: true, region: "indonesia", field: "ekonomi",
      date: "2023-04-01", sources: ["https://fiskal.kemenkeu.go.id/publikasi/siaran-pers-detil/478"],
      who: ["Joko Widodo"],
      context: "Supaya nikel yang ditahan di dalam negeri berakhir di baterai dan mobil buatan Indonesia, pemerintah memberi potongan pajak bagi mobil listrik yang komponen lokalnya cukup tinggi.",
      facts: [
        "Mobil dan bus listrik dengan TKDN minimal 40 persen cukup membayar PPN 1 persen; 10 persen sisanya ditanggung pemerintah.",
        "Awalnya berlaku April–Desember 2023, lalu diperpanjang.",
        "Model pertama yang lolos antara lain Hyundai Ioniq 5 dan Wuling Air EV."
      ],
      effects: [
        ["Pabrik sel baterai Hyundai–LG diresmikan", "Pasar mobil listrik dalam negeri dan pabrik baterai adalah dua sisi strategi yang sama: menyerap nikel olahan lokal."]
      ]
    },
    {
      title: "Pabrik sel baterai Hyundai–LG diresmikan", checked: true, region: "indonesia", field: "bisnis",
      date: "2024-07-03", sources: ["https://setkab.go.id/en/president-jokowi-inaugurates-first-ev-battery-factory-in-indonesia/"],
      who: ["Joko Widodo"],
      context: "Pabrik sel baterai kendaraan listrik pertama di Asia Tenggara, patungan Hyundai, LG Energy Solution, dan BUMN Indonesia Battery Corporation di Karawang. Ini wujud pertama janji hilirisasi: dari bijih nikel sampai baterai.",
      facts: [
        "Kapasitasnya 10 GWh per tahun, cukup untuk sekitar 150 ribu mobil listrik.",
        "Baterainya pertama dipakai Hyundai Kona Electric yang dirakit di Cikarang.",
        "Tahun 2025 LG mundur dari proyek rantai baterai yang lebih besar di Indonesia; pemerintah mencari mitra pengganti dari Tiongkok."
      ]
    },
    {
      title: "UU Minerba 2009", checked: true, region: "indonesia", field: "ekonomi",
      date: "2009-01-12", sources: ["https://en.wikipedia.org/wiki/Mining_in_Indonesia"],
      context: "Undang-undang pertambangan baru mengganti sistem kontrak karya era 1967 dengan izin usaha pertambangan, dan mewajibkan mineral diolah serta dimurnikan di dalam negeri paling lambat lima tahun.",
      facts: [
        "Nomor resminya UU No. 4 Tahun 2009.",
        "Kewenangan izin banyak berada di tangan bupati, sehingga ribuan izin tambang terbit dalam beberapa tahun.",
        "Direvisi lewat UU No. 3 Tahun 2020."
      ],
      effects: [
        ["Larangan ekspor mineral mentah 2014", "Tenggat lima tahun untuk membangun smelter jatuh pada Januari 2014."]
      ]
    },
    {
      title: "Mandatori biodiesel B30", checked: true, region: "indonesia", field: "ekonomi",
      date: "2019-12-23", sources: ["https://en.tempo.co/read/1286895/jokowi-launches-30-biodiesel-program", "https://www.cnbcindonesia.com/news/20260701080925-4-747027/resmi-mandatori-bbm-biodiesel-b50-berlaku-1-juli-2026-ini-aturannya"],
      who: ["Joko Widodo"],
      context: "Solar dicampur 30 persen bahan bakar dari minyak sawit. Tujuannya menghemat impor solar dan menyerap CPO yang ekspornya dihambat Eropa. Selisih harga biodiesel ditutup dana pungutan ekspor sawit yang dikelola BPDPKS.",
      facts: [
        "Diklaim menghemat devisa sekitar Rp63 triliun per tahun.",
        "Penerima terbesar insentif biodiesel adalah produsen sawit besar, termasuk Wilmar.",
        "Dinaikkan menjadi B35 (2023), B40 (2025), lalu B50 mulai 1 Juli 2026."
      ],
      effects: [
        ["Larangan ekspor minyak goreng dan CPO", "Sawit yang tersedot ke biodiesel ikut mengetatkan pasokan minyak goreng saat harga dunia melonjak."]
      ]
    },
    {
      title: "Jiwasraya gagal bayar polis", checked: true, region: "indonesia", field: "bisnis",
      date: "2018-10-10", sources: ["https://finance.detik.com/moneter/d-4864822/terbongkarnya-skandal-gigantik-jiwasraya"],
      context: "Asuransi jiwa BUMN tertua ini menjual produk JS Saving Plan lewat bank-bank dengan janji yield tinggi dan pasti. Dananya diputar di saham gorengan dan reksa dana yang dikendalikan segelintir pengusaha, sehingga saat polis jatuh tempo uangnya tidak ada.",
      facts: [
        "Klaim polis jatuh tempo Rp802 miliar gagal dibayar pada Oktober 2018.",
        "Tunggakan mencapai Rp12,4 triliun pada Desember 2019.",
        "Audit investigatif BPK menghitung kerugian negara Rp16,8 triliun."
      ],
      effects: [
        ["Kasus korupsi Asabri", "Penyidikan Jiwasraya membuka jaringan saham gorengan yang sama di Asabri."],
        ["Vonis skandal Jiwasraya", "Kejaksaan Agung menjerat direksi dan pengusaha pengendali saham gorengan."],
        ["UU P2SK disahkan", "Nasabah asuransi yang gagal bayar ternyata tak punya penjamin seperti nasabah bank."]
      ]
    },
    {
      title: "UU P2SK disahkan", checked: true, region: "indonesia", field: "ekonomi",
      effects: [["Bank emas Pegadaian dan BSI diresmikan", "UU ini membuka izin kegiatan usaha bulion."]],
      date: "2023-01-12", sources: ["https://en.wikipedia.org/wiki/Financial_Services_Authority_(Indonesia)"],
      context: "UU omnibus sektor keuangan yang mengubah belasan undang-undang sekaligus, menjawab rentetan kasus asuransi, koperasi simpan pinjam, dan investasi bodong.",
      facts: [
        "LPS kelak juga menjamin polis asuransi, dijadwalkan mulai 2028.",
        "Pengawasan aset kripto dipindahkan dari Bappebti ke OJK.",
        "Tujuan Bank Indonesia ditambah dengan ikut mendukung pertumbuhan ekonomi berkelanjutan."
      ]
    },
    {
      title: "Kasus korupsi tata niaga timah", checked: true, region: "indonesia", field: "bisnis",
      date: "2024-12-23", sources: ["https://katadata.co.id/berita/nasional/67ad82ad8f7d8/hukuman-harvey-moeis-diperberat-jadi-20-tahun-penjara"],
      context: "Antara 2015 dan 2022, smelter-smelter swasta bekerja sama dengan PT Timah untuk menyewakan peralatan dan menjual bijih yang ternyata ditambang secara ilegal di wilayah izin PT Timah di Bangka Belitung. Kerusakan lingkungan dihitung sebagai bagian dari kerugian negara.",
      facts: [
        "Kerugian negara dalam perkara ini disebut Rp300 triliun, sebagian besar dari hitungan kerusakan lingkungan.",
        "Harvey Moeis, perwakilan PT Refined Bangka Tin, divonis 6,5 tahun (Desember 2024), lalu diperberat menjadi 20 tahun di tingkat banding (Februari 2025).",
        "Ia juga wajib membayar uang pengganti Rp420 miliar."
      ]
    },
    {
      title: "Perang Israel–Hamas pecah", checked: true, region: "asia", field: "perang",
      date: "2023-10-07", sources: ["https://en.wikipedia.org/wiki/Gaza_war"],
      context: "Serangan Hamas ke Israel selatan menewaskan sekitar 1.200 orang dan lebih dari 250 orang disandera. Israel membalas dengan perang di Gaza yang menewaskan puluhan ribu warga Palestina dan menghancurkan sebagian besar wilayahnya.",
      facts: [
        "Indonesia, yang tidak punya hubungan diplomatik dengan Israel, termasuk pengecam paling keras.",
        "Serangan Houthi terhadap kapal di Laut Merah membuat banyak kapal dagang memutari Afrika, ongkos kirim melonjak.",
        "Gencatan senjata disepakati pada Oktober 2025."
      ],
      effects: [
        ["Gelombang boikot produk terafiliasi Israel", "Kemarahan atas perang di Gaza memicu fatwa MUI dan boikot merek-merek Barat."]
      ]
    },
    {
      title: "Gelombang boikot produk terafiliasi Israel", checked: true, region: "indonesia", field: "bisnis",
      date: "2023-11-08", sources: ["https://www.thejakartapost.com/indonesia/2023/11/10/mui-calls-for-israeli-goods-boycott-issues-fatwa-in-support-of-palestine", "https://industri.kontan.co.id/news/menilik-dampak-aksi-boikot-produk-pro-israel-bagi-pelaku-usaha"],
      context: "MUI mengeluarkan fatwa yang mewajibkan dukungan bagi Palestina dan mengharamkan dukungan terhadap Israel. Banyak konsumen meninggalkan merek yang dianggap terafiliasi Israel, seperti KFC, Starbucks, McDonald's, dan produk Unilever, lalu beralih ke merek lokal.",
      facts: [
        "Fatwa MUI Nomor 83 Tahun 2023 terbit 8 November 2023.",
        "Pengelola KFC Indonesia (Fast Food Indonesia), yang sebagian sahamnya dimiliki Grup Salim lewat Indoritel, memangkas target penjualan lalu merugi.",
        "Merek makanan dan minuman lokal ikut kebanjiran pembeli baru."
      ]
    },
    {
      title: "Perang Kongo Kedua", checked: true, region: "dunia", field: "perang",
      date: "1998-08-02", end: "2003-07-18", sources: ["https://en.wikipedia.org/wiki/Second_Congo_War"],
      context: "Perang yang melibatkan sembilan negara Afrika di Republik Demokratik Kongo, sering disebut 'perang dunia Afrika'. Zimbabwe mengirim ribuan tentara untuk membela pemerintah Kabila.",
      facts: [
        "Jutaan orang tewas, sebagian besar karena kelaparan dan penyakit.",
        "Banyak pihak berebut tambang berlian, emas, dan coltan di Kongo timur.",
        "Zimbabwe mengirim lebih dari 10 ribu tentara."
      ],
      effects: [
        ["Hiperinflasi Zimbabwe", "Biaya perang di Kongo, ditambah perampasan lahan pertanian sejak 2000, ditutup Mugabe dengan mencetak uang."]
      ]
    },
    {
      title: "Invasi Amerika ke Irak", checked: true, region: "asia", field: "perang",
      date: "2003-03-20", sources: ["https://en.wikipedia.org/wiki/2003_invasion_of_Iraq"],
      context: "Amerika dan Inggris menyerbu Irak dengan alasan senjata pemusnah massal yang tak pernah ditemukan. Ketidakpastian di Teluk, ditambah permintaan Tiongkok, membuat harga minyak naik terus sampai menembus 140 dolar per barel pada 2008.",
      facts: [
        "Saddam Hussein tertangkap Desember 2003 dan dihukum mati tahun 2006.",
        "Tentara Amerika baru ditarik penuh pada 2011.",
        "Indonesia mulai menjadi pengimpor bersih minyak sekitar 2004, sehingga harga tinggi justru membengkakkan subsidi."
      ],
      effects: [
        ["Harga BBM naik 2005 dan BLT", "Harga minyak dunia terus naik, subsidi BBM Indonesia membengkak sampai pemerintah terpaksa menaikkan harga."]
      ]
    },
    {
      title: "Harga BBM naik 2005 dan BLT", checked: true, region: "indonesia", field: "ekonomi",
      date: "2005-10-01", sources: ["https://finance.detik.com/berita-ekonomi-bisnis/d-439824/harga-bbm-dinaikkan-jelang-puasa"],
      context: "Untuk kedua kalinya dalam setahun, pemerintah SBY menaikkan harga BBM karena subsidinya menghabiskan anggaran. Untuk meredam dampaknya, keluarga miskin diberi Bantuan Langsung Tunai, pola yang kemudian dipakai setiap kali harga BBM naik.",
      facts: [
        "Kenaikan sebelumnya terjadi 1 Maret 2005; kali ini bensin premium naik dari Rp2.400 ke Rp4.500 per liter dan minyak tanah dari Rp700 ke Rp2.000.",
        "BLT Rp100 ribu per bulan, dibayar per tiga bulan, untuk sekitar 15,5 juta rumah tangga miskin.",
        "Inflasi 2005 melonjak menjadi sekitar 17 persen."
      ],
      effects: [
        ["Harga BBM subsidi naik 2022", "Resep yang sama, harga naik plus bantuan tunai, dipakai lagi tujuh belas tahun kemudian."]
      ]
    },
    {
      title: "Tiongkok menerapkan 'tiga garis merah'", checked: true, region: "asia", field: "ekonomi",
      date: "2020-08", sources: ["https://en.wikipedia.org/wiki/Three_red_lines"],
      context: "Sektor properti, mesin pertumbuhan Tiongkok selama dua dekade, dibangun dengan utang. Beijing membatasi utang pengembang lewat tiga rasio keuangan; pengembang yang melanggar tidak boleh menambah pinjaman.",
      facts: [
        "Tiga garis itu: rasio utang terhadap aset, utang bersih terhadap ekuitas, dan kas terhadap utang jangka pendek.",
        "Properti dan industri terkait diperkirakan menyumbang sekitar seperempat ekonomi Tiongkok.",
        "Permintaan baja Tiongkok yang melemah ikut menekan harga bahan baku dunia, termasuk batu bara dan nikel."
      ],
      effects: [
        ["Evergrande gagal bayar", "Tak bisa lagi menambah utang, pengembang paling berutang di dunia itu kehabisan uang."]
      ]
    },
    {
      title: "Koin pertama dicetak di Lydia", checked: true, region: "asia", field: "ekonomi",
      date: "-600", note: "sekitar 600 SM", sources: ["https://en.wikipedia.org/wiki/Coin", "https://en.wikipedia.org/wiki/Croesus"],
      context: "Sebelum ada koin, orang berdagang dengan barter atau menimbang potongan logam di setiap transaksi. Kerajaan Lydia di Anatolia (Turki sekarang) mencetak keping logam dengan cap kerajaan, sehingga nilainya dijamin raja dan tidak perlu ditimbang lagi.",
      facts: [
        "Koin pertama dibuat dari electrum, campuran alami emas dan perak dari Sungai Paktolos.",
        "Raja Kroisos (Croesus) kemudian mencetak koin emas dan perak murni secara terpisah; ungkapan 'sekaya Kroisos' lahir dari sini.",
        "Persia menaklukkan Lydia tahun 546 SM dan meneruskan cara ini dengan koin emas darik."
      ],
      effects: [
        ["Pertempuran Gaugamela", "Koin menyebar ke seluruh Persia; setelah menang di Gaugamela, Aleksander merebut timbunan emas dan perak Persia lalu mencetaknya menjadi koin yang beredar di seluruh kerajaannya."]
      ]
    },
    {
      title: "Uang kertas jiaozi di Tiongkok", checked: true, region: "asia", field: "ekonomi",
      date: "1024", sources: ["https://en.wikipedia.org/wiki/Jiaozi_(currency)"],
      context: "Di Sichuan orang memakai koin besi yang murah dan berat, sehingga belanja besar butuh berkilo-kilo koin. Para pedagang mulai menitipkan koin dan menerima nota tertulis sebagai gantinya. Dinasti Song lalu mengambil alih penerbitannya dan menjadi pemerintah pertama di dunia yang mengeluarkan uang kertas.",
      facts: [
        "Kantor resmi penerbit jiaozi dibuka di Chengdu tahun 1024.",
        "Awalnya tiap nota punya masa berlaku dan jumlahnya dibatasi.",
        "Song kemudian mencetak berlebihan untuk membiayai perang melawan bangsa-bangsa di utara, dan nilainya merosot."
      ],
      effects: [
        ["Kubilai Khan menerbitkan uang kertas chao", "Bangsa Mongol mewarisi kebiasaan uang kertas dari Tiongkok utara dan Song yang mereka taklukkan."]
      ]
    },
    {
      title: "Kubilai Khan menerbitkan uang kertas chao", checked: true, region: "asia", field: "ekonomi",
      date: "1260", sources: ["https://en.wikipedia.org/wiki/Jiaochao", "https://en.wikipedia.org/wiki/Kublai_Khan"],
      who: ["Kubilai Khan"],
      context: "Kubilai, cucu Genghis Khan, menjadikan uang kertas sebagai alat bayar utama di seluruh kekaisarannya. Marco Polo terheran-heran melihat kertas dari kulit pohon murbei bisa dipakai membeli apa saja, dan menyebutnya 'alkimia' sang kaisar.",
      facts: [
        "Uang kertas zhongtong chao mulai diterbitkan tahun 1260, tahun Kubilai naik takhta.",
        "Pedagang asing diwajibkan menukar emas dan peraknya dengan uang kertas.",
        "Membiayai perang dengan mencetak uang membuat inflasi tinggi di akhir Dinasti Yuan."
      ],
      effects: [
        ["Pasukan Mongol menyerbu Jawa", "Ekspedisi ke Jepang, Vietnam, dan Jawa dibiayai kekaisaran yang makin mengandalkan pencetakan uang kertas."],
        ["Dinasti Ming berdiri", "Inflasi uang kertas, banjir, dan wabah di akhir Dinasti Yuan memicu pemberontakan Sorban Merah yang melahirkan Ming."]
      ]
    },
    {
      title: "Marco Polo singgah di Sumatra", checked: true, region: "indonesia", field: "ekonomi",
      date: "1292", sources: ["https://en.wikipedia.org/wiki/Marco_Polo"],
      context: "Dalam perjalanan pulang mengantar seorang putri Mongol ke Persia, armada Marco Polo tertahan sekitar lima bulan di Sumatra menunggu angin muson. Catatannya termasuk kesaksian Eropa tertua tentang Nusantara dan rempah-rempahnya.",
      facts: [
        "Ia menyebut Sumatra 'Jawa Kecil' yang terdiri atas delapan kerajaan, dan mencatat warga kota Perlak sudah memeluk Islam.",
        "Bukunya menggambarkan Jawa sangat kaya lada, pala, dan cengkih, walau ia kemungkinan tak pernah ke Jawa.",
        "Buku perjalanannya kelak dibaca para penjelajah seperti Columbus."
      ],
      effects: [
        ["VOC didirikan", "Kisah kekayaan rempah Asia dari pelancong seperti Marco Polo memacu orang Eropa mencari jalan laut sendiri ke Hindia."]
      ]
    },
    {
      title: "Dinasti Ming berdiri", checked: true, region: "asia", field: "politik",
      date: "1368-01-23", sources: ["https://en.wikipedia.org/wiki/Ming_dynasty", "https://en.wikipedia.org/wiki/Single_whip_law"],
      context: "Zhu Yuanzhang, anak petani miskin yang pernah menjadi biksu, mengusir Mongol dan mendirikan Ming. Ming mencoba uang kertas lagi, tapi mencetaknya tanpa batas sehingga nilainya runtuh, dan rakyat beralih ke perak.",
      facts: [
        "Uang kertas Ming tak bisa ditukar logam; pertengahan 1400-an nilainya sudah hampir nol.",
        "Lewat reformasi 'Satu Cambuk' (1580-an), pajak dipungut dalam perak, sehingga Tiongkok menjadi penyedot perak terbesar di dunia.",
        "Kaisar Yongle mengirim armada Cheng Ho ke Samudra Hindia."
      ],
      effects: [
        ["Ekspedisi Cheng Ho", "Kaisar Yongle ingin memamerkan kekuatan Ming dan menarik upeti dari negeri-negeri seberang laut."],
        ["Galleon Manila mulai berlayar", "Tiongkok yang meninggalkan uang kertas dan memungut pajak dalam perak menjadi pembeli perak terbesar; Spanyol bisa menukar perak Amerika dengan sutra dan porselen di Manila."]
      ]
    },
    {
      title: "Ekspedisi Cheng Ho", checked: true, region: "asia", field: "politik",
      date: "1405-07-11", end: "1433", sources: ["https://en.wikipedia.org/wiki/Zheng_He"],
      context: "Laksamana Muslim Cheng Ho memimpin tujuh pelayaran armada raksasa ke Asia Tenggara, India, Arab, sampai Afrika Timur. Ia singgah di Jawa, Sumatra, dan Malaka, dan namanya masih dikenang di Semarang dan Palembang.",
      facts: [
        "Armada pertama disebut membawa sekitar 27 ribu awak dengan ratusan kapal.",
        "Pasukannya menumpas bajak laut Chen Zuyi di Palembang (1407) dan melindungi Malaka sebagai pelabuhan dagang.",
        "Setelah Yongle wafat pelayaran dihentikan, dan Ming berbalik menutup diri dari laut."
      ]
    },
    {
      title: "Bank Medici didirikan", checked: true, region: "eropa", field: "ekonomi",
      date: "1397", sources: ["https://en.wikipedia.org/wiki/Medici_Bank"],
      context: "Giovanni di Bicci de' Medici mendirikan bank di Firenze dengan cabang di Roma, Venesia, Jenewa, Bruges, dan London. Medici menjadi bankir Paus dan mempopulerkan surat wesel serta pembukuan berpasangan, sehingga uang bisa berpindah antarkota tanpa membawa koin.",
      facts: [
        "Surat wesel juga menjadi cara menghindari larangan bunga Gereja: keuntungan dicatat sebagai selisih kurs.",
        "Kekayaan Medici membiayai seniman Renaisans seperti Brunelleschi, Botticelli, dan Michelangelo.",
        "Bank ini runtuh tahun 1494 setelah pinjaman kepada para penguasa Eropa tak terbayar."
      ],
      effects: [
        ["Wisselbank Amsterdam didirikan", "Wesel, rekening, dan pembukuan ala bankir Italia menjadi dasar bank-bank Belanda dan Inggris."]
      ]
    },
    {
      title: "Perak Potosí ditemukan", checked: true, region: "amerika", field: "ekonomi",
      date: "1545-04", sources: ["https://en.wikipedia.org/wiki/Potosí", "https://en.wikipedia.org/wiki/Spanish_dollar"],
      context: "Spanyol menemukan gunung perak Cerro Rico di Bolivia sekarang. Selama dua abad perak dari sini dicetak menjadi 'dolar Spanyol' (real de a ocho), yang beredar dari Eropa sampai Tiongkok dan Nusantara; inilah mata uang global pertama.",
      facts: [
        "Penambangan memakai kerja paksa mita warga pribumi; banyak buruh tewas.",
        "Potosí sempat menjadi salah satu kota terbesar di dunia.",
        "Banjir perak memicu inflasi panjang di Eropa dan membiayai perang-perang Spanyol, termasuk melawan pemberontakan Belanda."
      ],
      effects: [
        ["Galleon Manila mulai berlayar", "Perak Amerika butuh jalan ke pasar terbesarnya, Tiongkok."],
        ["VOC didirikan", "VOC membawa berpeti-peti real perak Spanyol ke Asia untuk membeli rempah; koin itu menjadi alat bayar dagang di Nusantara."],
        ["Dolar Amerika lahir lewat Coinage Act", "Dolar Spanyol begitu umum di koloni Inggris di Amerika sehingga menjadi dasar dolar AS."]
      ]
    },
    {
      title: "Galleon Manila mulai berlayar", checked: true, region: "asia", field: "ekonomi",
      date: "1565-10-08", sources: ["https://en.wikipedia.org/wiki/Manila_galleon", "https://en.wikipedia.org/wiki/Andrés_de_Urdaneta"],
      context: "Pelaut Andrés de Urdaneta menemukan rute pulang dari Filipina ke Meksiko lewat Pasifik utara. Sejak itu kapal galleon membawa perak Meksiko dan Peru ke Manila untuk ditukar dengan sutra, porselen, dan rempah dari pedagang Tionghoa.",
      facts: [
        "Jalur ini bertahan 250 tahun, sampai 1815.",
        "Spanyol mendirikan Manila tahun 1571 sebagai pelabuhannya.",
        "Sebagian besar perak itu berakhir di Tiongkok."
      ],
      effects: [
        ["Perang Candu Pertama", "Berabad-abad Tiongkok hanya mau dibayar perak untuk teh dan sutranya; Inggris yang kehabisan perak lalu menjual opium supaya perak mengalir balik."]
      ]
    },
    {
      title: "Wisselbank Amsterdam didirikan", checked: true, region: "eropa", field: "ekonomi",
      date: "1609-01-31", sources: ["https://en.wikipedia.org/wiki/Bank_of_Amsterdam"],
      context: "Amsterdam kebanjiran ratusan jenis koin asing, banyak yang dikikis atau palsu. Kota mendirikan bank penukaran: pedagang menyetor koin, menerima saldo 'gulden bank' yang nilainya pasti, lalu saling membayar dengan memindahkan saldo.",
      facts: [
        "Disebut cikal bakal bank sentral dan transfer antarrekening modern.",
        "Berdiri tujuh tahun setelah VOC dan menjadi bank tempat VOC dan pedagangnya bertransaksi.",
        "Rusak setelah diam-diam memberi pinjaman besar ke VOC dan kota Amsterdam; ditutup 1820."
      ],
      effects: [
        ["Bank of England didirikan", "Saat Willem III dari Belanda menjadi raja Inggris, cara-cara keuangan Amsterdam ikut menyeberang ke London."]
      ]
    },
    {
      title: "Bank of England didirikan", checked: true, region: "eropa", field: "ekonomi",
      date: "1694-07-27", sources: ["https://en.wikipedia.org/wiki/Bank_of_England"],
      context: "Raja William III butuh uang untuk berperang melawan Prancis. Sekelompok pedagang meminjamkan £1,2 juta kepada pemerintah dan sebagai imbalannya boleh mendirikan bank yang menerbitkan uang kertas. Sejak itu utang negara dikelola permanen dan bisa diperdagangkan.",
      facts: [
        "Penggagasnya William Paterson, pedagang asal Skotlandia.",
        "Utang negara yang terpercaya membuat Inggris bisa meminjam lebih murah dari Prancis dalam perang-perang abad ke-18.",
        "Baru dinasionalisasi tahun 1946."
      ],
      effects: [
        ["South Sea Bubble pecah", "Model 'utang negara ditukar hak istimewa perusahaan' dipakai lagi oleh South Sea Company, dengan akhir yang kacau."],
        ["Inggris menerapkan standar emas", "Uang kertas Bank of England yang bisa ditukar emas menjadi tulang punggung standar emas Inggris."]
      ]
    },
    {
      title: "Mississippi Bubble John Law pecah", checked: true, region: "eropa", field: "ekonomi",
      who: ["John Law"],
      date: "1720-05", sources: ["https://en.wikipedia.org/wiki/Mississippi_Company"],
      context: "Ekonom Skotlandia John Law meyakinkan Prancis yang bangkrut akibat perang Louis XIV untuk memakai uang kertas dan menukar utang negara dengan saham Perusahaan Mississippi. Harga saham melambung, Law mencetak uang untuk menopangnya, lalu semuanya runtuh.",
      facts: [
        "Saham naik dari sekitar 500 menjadi 10.000 livre dalam setahun; kata 'millionaire' konon populer di masa ini.",
        "Banque Royale milik Law menerbitkan uang kertas berlebihan dan memicu inflasi.",
        "Trauma ini membuat Prancis lama enggan memakai uang kertas dan bank sentral."
      ],
      effects: [
        ["Assignat, uang kertas Revolusi Prancis", "Trauma uang kertas John Law membuat Prancis lama curiga pada uang kertas, sampai revolusi terpaksa mencetaknya lagi."],
        ["Revolusi Prancis", "Tanpa bank dan sistem utang yang dipercaya, Prancis terus kesulitan membiayai perang; krisis utang akhirnya memaksa raja memanggil Estates-General tahun 1789."]
      ]
    },
    {
      title: "Duit tembaga VOC beredar di Hindia", checked: true, region: "indonesia", field: "ekonomi",
      date: "1726", sources: ["https://en.wikipedia.org/wiki/Duit", "https://en.wikipedia.org/wiki/Dutch_East_India_Company_coinage"],
      context: "VOC kekurangan uang receh untuk transaksi sehari-hari di Jawa. Mereka mendatangkan jutaan koin tembaga duit bercap VOC dari Belanda, yang di Hindia dihargai dua kali lipat dibanding di negeri asalnya. Kata 'duit' pun masuk ke bahasa Melayu sebagai sebutan untuk uang.",
      facts: [
        "Di Hindia 4 duit = 1 stuiver, sedangkan di Belanda 8 duit = 1 stuiver.",
        "Koinnya dicetak di Belanda dan dikirim berpeti-peti ke Batavia.",
        "Ungkapan 'nggak punya duit' masih dipakai sampai sekarang."
      ],
      effects: [
        ["Javasche Bank didirikan", "Setelah VOC bubar, Hindia tetap kacau dengan berbagai koin; pemerintah kolonial mendirikan bank sirkulasi untuk menerbitkan gulden Hindia."]
      ]
    },
    {
      title: "Kemerdekaan Amerika Serikat", checked: true, region: "amerika", field: "politik",
      date: "1776-07-04", sources: ["https://en.wikipedia.org/wiki/United_States_Declaration_of_Independence", "https://en.wikipedia.org/wiki/Hessian_(soldier)"],
      context: "Tiga belas koloni Inggris menolak pajak dari London tanpa punya wakil di parlemen, lalu menyatakan merdeka. Perangnya dibiayai uang kertas 'Continental' yang nilainya runtuh, dan dengan bantuan Prancis.",
      facts: [
        "Kongres mencetak Continental begitu banyak sampai muncul ungkapan 'not worth a Continental'.",
        "Inggris menyewa sekitar 30 ribu tentara dari negara-negara Jerman, terutama Hesse, untuk melawan koloni.",
        "Bantuan perang membuat utang Prancis di bawah Louis XVI makin menggunung."
      ],
      effects: [
        ["Revolusi Prancis", "Utang Prancis membengkak setelah membiayai perang kemerdekaan Amerika; krisis fiskal itu memicu revolusi."],
        ["Dolar Amerika lahir lewat Coinage Act", "Negara baru butuh mata uang yang dipercaya setelah uang kertas perang runtuh."]
      ]
    },
    {
      title: "Dolar Amerika lahir lewat Coinage Act", checked: true, region: "amerika", field: "ekonomi",
      date: "1792-04-02", sources: ["https://en.wikipedia.org/wiki/Coinage_Act_of_1792"],
      context: "Kongres menetapkan dolar sebagai mata uang Amerika Serikat, nilainya disamakan dengan dolar perak Spanyol yang sudah lama beredar, dan mendirikan percetakan uang negara di Philadelphia.",
      facts: [
        "Dolar berbasis perak sekaligus emas (bimetal) dengan rasio 15 banding 1.",
        "Pemalsuan dan pengurangan kadar koin diancam hukuman mati.",
        "Koin perak Spanyol tetap sah dipakai di Amerika sampai 1857."
      ],
      effects: [
        ["Greenback dicetak untuk Perang Saudara Amerika", "Dolar logam tak cukup membiayai perang besar; pemerintah beralih ke uang kertas."]
      ]
    },
    {
      title: "Napoleon mendirikan Banque de France", checked: true, region: "eropa", field: "ekonomi",
      date: "1800-01-18", sources: ["https://en.wikipedia.org/wiki/Bank_of_France"],
      who: ["Napoleon Bonaparte"],
      context: "Setelah uang kertas revolusi (assignat) hancur oleh inflasi, Napoleon yang baru berkuasa mendirikan bank sentral untuk memulihkan kepercayaan dan membiayai negaranya.",
      facts: [
        "Franc germinal (1803) dipatok pada emas dan perak dan stabil lebih dari seabad.",
        "Napoleon dan keluarganya ikut menjadi pemegang saham awal.",
        "Banque de France masih menjadi bank sentral Prancis, kini bagian dari sistem euro."
      ]
    },
    {
      title: "Mayer Amschel Rothschild menjadi agen istana Hesse", checked: true, region: "eropa", field: "bisnis",
      date: "1769", sources: ["https://en.wikipedia.org/wiki/Mayer_Amschel_Rothschild", "https://en.wikipedia.org/wiki/Rothschild_family"],
      who: ["Mayer Amschel Rothschild"],
      context: "Mayer Amschel tumbuh di Judengasse, ghetto Yahudi Frankfurt yang sempit dan penuh larangan. Ia memulai dari jual-beli koin langka; salah satu pelanggannya Pangeran Wilhelm dari Hesse, yang lalu memberinya gelar agen istana.",
      facts: [
        "Yahudi di Frankfurt saat itu dibatasi tempat tinggal, pekerjaan, bahkan jumlah pernikahannya.",
        "Wilhelm, salah satu pangeran terkaya Eropa, kaya antara lain dari menyewakan tentara Hesse ke Inggris; setelah ia lari dari Napoleon (1806), keluarga Rothschild ikut mengelola investasinya.",
        "Mayer mengirim lima putranya ke Frankfurt, London, Paris, Wina, dan Napoli, membentuk jaringan bank lintas negara."
      ],
      effects: [
        ["Nathan Rothschild membiayai pasukan Wellington", "Jaringan keluarga lintas negara yang dibangun Mayer memungkinkan Nathan memindahkan emas ke medan perang di daratan Eropa."]
      ]
    },
    {
      title: "Nathan Rothschild membiayai pasukan Wellington", checked: true, region: "eropa", field: "ekonomi",
      date: "1814-01", sources: ["https://www.rothschildarchive.org/business/n_m_rothschild_and_sons_london/nathan_mayer_rothschild_and_the_waterloo_commission", "https://en.wikipedia.org/wiki/Nathan_Mayer_Rothschild"],
      who: ["Nathan Mayer Rothschild"],
      context: "Pasukan Wellington di Prancis selatan butuh koin emas untuk membayar tentara dan pemasok, padahal mengirim uang lewat jalur biasa lambat dan mahal. Pemerintah Inggris menunjuk Nathan, yang bersama saudara-saudaranya di Paris, Frankfurt, dan Amsterdam bisa mengumpulkan dan mengirim koin lintas negara.",
      facts: [
        "Ditunjuk lewat John Charles Herries, kepala logistik keuangan tentara Inggris, pada Januari 1814.",
        "Keluarga ini juga menyalurkan subsidi Inggris kepada sekutu seperti Prusia, Rusia, dan Austria.",
        "Tugas inilah yang membesarkan nama N M Rothschild di London."
      ],
      effects: [
        ["Pertempuran Waterloo", "Uang yang dialirkan Rothschild membiayai Wellington dan sekutu-sekutunya dalam perang melawan Napoleon."],
        ["Mitos Rothschild dan Waterloo lahir", "Peran nyata keluarga ini dalam keuangan perang kemudian dipelintir menjadi cerita karangan."]
      ]
    },
    {
      title: "Inggris menerapkan standar emas", checked: true, region: "eropa", field: "ekonomi",
      date: "1821-05", sources: ["https://en.wikipedia.org/wiki/Gold_standard"],
      context: "Selama perang melawan Napoleon, Bank of England berhenti menukar uang kertas dengan emas (1797). Setelah perang, pound kembali bisa ditukar emas dengan harga tetap. Karena London pusat dagang dan keuangan dunia, standar emas pelan-pelan diikuti negara lain.",
      facts: [
        "Coin Act 1816 menjadikan emas satu-satunya standar; penukaran uang kertas ke emas dipulihkan 1821.",
        "Koin emas sovereign mulai dicetak tahun 1817.",
        "Saat krisis bank 1825, Nathan Rothschild ikut memasok emas ke Bank of England."
      ],
      effects: [
        ["Jerman beralih ke standar emas", "Jerman yang baru bersatu meniru Inggris agar masuk ke sistem keuangan terkuat dunia."],
        ["Inggris keluar dari standar emas", "Lebih dari seabad pound dipatok emas, sampai Great Depression memaksa Inggris melepasnya."]
      ]
    },
    {
      title: "Mitos Rothschild dan Waterloo lahir", checked: true, region: "eropa", field: "politik",
      date: "1846", sources: ["https://en.wikipedia.org/wiki/Mathieu_Georges_Dairnvaell", "https://www.napoleon.org/enseignants/documents/le-coup-de-bourse-des-rothschild-a-waterloo-une-legende-tenace/", "https://www.rothschildarchive.org/business/n_m_rothschild_and_sons_london/nathan_mayer_rothschild_and_the_waterloo_commission"],
      context: "Penulis pamflet Prancis Georges Dairnvaell, dengan nama samaran 'Satan', mengarang kisah bahwa Nathan Rothschild menyaksikan Waterloo, kabur ke London lebih dulu, pura-pura panik menjual obligasi, lalu memborongnya murah dan meraup jutaan. Kisah ini tidak benar, tapi terus diulang dalam teori konspirasi antisemit tentang 'bankir Yahudi yang menguasai dunia'.",
      facts: [
        "Nathan tidak berada di Waterloo; ia di London.",
        "Menurut sejarawan Niall Ferguson dan Arsip Rothschild, kemenangan yang cepat justru merugikan keluarga itu, karena mereka sudah menimbun emas untuk perang yang diperkirakan masih panjang; untung dari obligasi kecil.",
        "Mitos ini dipakai propaganda Nazi, termasuk film Die Rothschilds (1940)."
      ],
      effects: [
        ["Hitler menjadi Kanselir Jerman", "Mitos 'bankir Yahudi' seperti ini menjadi bahan propaganda antisemit yang dipakai Nazi."]
      ]
    },
    {
      title: "Javasche Bank didirikan", checked: true, region: "indonesia", field: "ekonomi",
      date: "1828-01-24", sources: ["https://en.wikipedia.org/wiki/Bank_of_Java", "https://www.bi.go.id/en/tentang-bi/sejarah-bi/default.aspx"],
      context: "Keuangan Hindia kacau setelah VOC bangkrut dan masa pendudukan Inggris. Pemerintah kolonial mendirikan De Javasche Bank di Batavia sebagai bank sirkulasi yang menerbitkan uang kertas gulden Hindia dan memberi kredit dagang.",
      facts: [
        "Disebut bank sirkulasi pertama di Asia.",
        "Dua tahun kemudian Tanam Paksa dimulai, dan bank ini ikut membiayai perdagangan hasil kebunnya.",
        "Gedungnya di Kota Tua Jakarta kini menjadi Museum Bank Indonesia."
      ],
      effects: [
        ["Nasionalisasi De Javasche Bank", "Bank sirkulasi kolonial ini tetap memegang hak cetak uang setelah Indonesia merdeka, sampai dibeli negara."]
      ]
    },
    {
      title: "Jardine Matheson didirikan", checked: true, region: "asia", field: "bisnis",
      date: "1832-07-01", sources: ["https://en.wikipedia.org/wiki/Jardine_Matheson"],
      context: "Dua pedagang Skotlandia, William Jardine dan James Matheson, mendirikan firma dagang di Kanton yang bisnis utamanya membawa opium dari India ke Tiongkok. Saat Qing memberantas opium, Jardine sendiri yang melobi London untuk mengirim kapal perang.",
      facts: [
        "Setelah Perang Candu, kantor pusatnya pindah ke Hong Kong dan menjadi salah satu firma dagang terbesar di Asia.",
        "Matheson & Co., mitra London grup ini, kelak memimpin pembelian tambang Rio Tinto (1873).",
        "Grup Jardine, yang masih dikendalikan keluarga Keswick, kini menguasai Astra lewat Jardine Cycle & Carriage."
      ],
      effects: [
        ["Perang Candu Pertama", "William Jardine melobi Menteri Luar Negeri Palmerston dan memberi rencana penyerangan ke Tiongkok."],
        ["Rio Tinto didirikan", "Matheson & Co. memimpin konsorsium yang membeli tambang Rio Tinto dari Spanyol."],
        ["Cycle & Carriage menguasai Astra", "Cycle & Carriage dikendalikan grup Jardine, sehingga Astra jatuh ke tangan firma yang lahir dari dagang opium di Kanton."]
      ]
    },
    {
      title: "Greenback dicetak untuk Perang Saudara Amerika", checked: true, region: "amerika", field: "ekonomi",
      effects: [["Pidato Salib Emas", "Perdebatan uang kertas dan logam sejak Perang Saudara memuncak dalam pertarungan emas melawan perak."]],
      date: "1862-02-25", sources: ["https://en.wikipedia.org/wiki/United_States_Note"],
      context: "Pemerintah Lincoln kehabisan uang untuk membiayai perang melawan negara-negara Selatan. Kongres mengesahkan uang kertas hijau yang tak bisa ditukar emas dan hanya dijamin pemerintah: 'greenback'.",
      facts: [
        "Inflasi di Utara sekitar 80 persen selama perang; uang Konfederasi di Selatan nyaris tak bernilai.",
        "Perang juga melahirkan sistem bank nasional (1863) dan pajak penghasilan pertama Amerika.",
        "Penukaran greenback ke emas baru dipulihkan tahun 1879."
      ]
    },
    {
      title: "Perang Prancis–Prusia", checked: true, "who": ["Otto von Bismarck"], region: "eropa", field: "perang",
      date: "1870-07-19", end: "1871-05-10", sources: ["https://en.wikipedia.org/wiki/Franco-Prussian_War"],
      context: "Bismarck memancing Prancis di bawah Napoleon III untuk berperang demi menyatukan negara-negara Jerman. Prusia menang telak, Kekaisaran Jerman diproklamasikan di Versailles, dan Prancis dipaksa membayar ganti rugi 5 miliar franc.",
      facts: [
        "Napoleon III ditawan di Sedan.",
        "Prancis melunasi ganti rugi dalam dua tahun lewat obligasi yang laris; bank-bank Rothschild ikut mengaturnya.",
        "Hilangnya Alsace-Lorraine meninggalkan dendam yang berujung Perang Dunia I."
      ],
      effects: [
        ["Jerman beralih ke standar emas", "Ganti rugi Prancis memberi Jerman cadangan untuk membangun mark emas."],
        ["Perang Dunia I pecah", "Dendam Prancis atas Alsace-Lorraine dan Jerman yang tiba-tiba kuat menjadi salah satu akar perang 1914."]
      ]
    },
    {
      title: "Jerman beralih ke standar emas", checked: true, region: "eropa", field: "ekonomi",
      date: "1873-07-09", note: "Undang-undang koin 1871 dan 1873", sources: ["https://en.wikipedia.org/wiki/Gold_standard"],
      context: "Kekaisaran Jerman yang baru mengganti mata uang perak dengan mark emas dan menjual perak dalam jumlah besar. Harga perak dunia jatuh, dan negara-negara lain berbondong-bondong meninggalkan perak.",
      facts: [
        "Amerika berhenti mencetak dolar perak lewat Coinage Act 1873.",
        "Prancis dan sekutunya di Uni Moneter Latin membatasi pencetakan koin perak.",
        "Negara yang tetap memakai perak, seperti Tiongkok dan India, mata uangnya melemah."
      ],
      effects: [
        ["Belanda dan Hindia beralih ke standar emas", "Perak yang anjlok membuat Belanda, yang guldennya berbasis perak, ikut pindah ke emas."]
      ]
    },
    {
      title: "Rio Tinto didirikan", checked: true, region: "eropa", field: "bisnis",
      date: "1873-03-29", sources: ["https://en.wikipedia.org/wiki/Rio_Tinto_Group", "https://en.wikipedia.org/wiki/Hugh_Matheson_(industrialist)"],
      context: "Pemerintah Spanyol yang terlilit utang menjual tambang tembaga kuno Río Tinto di Andalusia. Konsorsium pimpinan Matheson & Co. membelinya dan mendirikan Rio Tinto Company di London.",
      facts: [
        "Konsorsiumnya juga melibatkan Deutsche Bank dan Clark, Punchard.",
        "Tambang ini sudah digali sejak zaman Romawi.",
        "Rio Tinto tumbuh menjadi raksasa tambang dunia dan pernah memegang hak partisipasi 40 persen di tambang Grasberg, Papua."
      ],
      effects: [
        ["Indonesia ambil alih 51% saham Freeport", "Inalum membeli hak partisipasi Rio Tinto di Grasberg sebagai bagian dari divestasi 51 persen."]
      ]
    },
    {
      title: "Belanda dan Hindia beralih ke standar emas", checked: true, region: "indonesia", field: "ekonomi",
      date: "1875", sources: ["https://en.wikipedia.org/wiki/Netherlands_Indies_guilder", "https://en.wikipedia.org/wiki/Gold_standard"],
      context: "Gulden Belanda dipatok ke emas lewat undang-undang koin 1875, dan Hindia Belanda menyusul pada 1877. Sejak itu gulden Hindia ikut naik-turun bersama sistem emas dunia, termasuk saat Great Depression.",
      facts: [
        "Belanda sudah menghentikan pencetakan koin perak sejak 1873 karena harga perak jatuh.",
        "Gulden Hindia tetap setara gulden Belanda.",
        "Di masa Malaise, Belanda bertahan di emas jauh lebih lama dari Inggris."
      ],
      effects: [
        ["Malaise melanda Hindia Belanda", "Terikat pada emas, gulden Hindia tetap mahal saat harga komoditas anjlok, sehingga gula dan karet Hindia makin tak laku."]
      ]
    },
    {
      title: "Inggris membeli saham Terusan Suez dengan pinjaman Rothschild", checked: true, region: "eropa", field: "ekonomi",
      date: "1875-11-25", sources: ["https://en.wikipedia.org/wiki/Lionel_de_Rothschild", "https://en.wikipedia.org/wiki/Suez_Canal"],
      context: "Penguasa Mesir, Khedive Ismail, terlilit utang dan menjual 44 persen saham Terusan Suez. Perdana Menteri Benjamin Disraeli harus bergerak cepat saat parlemen reses; ia meminjam £4 juta dari Lionel de Rothschild, dan Inggris ikut mengendalikan jalur ke India.",
      facts: [
        "Konon Rothschild hanya bertanya 'Apa jaminannya?' dan dijawab 'Pemerintah Inggris'.",
        "Bunga dan komisi pinjaman itu kemudian dipersoalkan di parlemen.",
        "Utang Mesir yang terus menumpuk berujung pendudukan Inggris atas Mesir tahun 1882."
      ]
    },
    {
      title: "Rothschild masuk ke minyak Baku (Bnito)", checked: true, region: "asia", field: "bisnis",
      date: "1883", sources: ["https://en.wikipedia.org/wiki/Bnito", "https://en.wikipedia.org/wiki/Alphonse_James_de_Rothschild"],
      context: "Cabang Paris keluarga Rothschild membiayai rel kereta Baku–Batumi agar minyak Kaspia bisa diekspor lewat Laut Hitam, lalu mendirikan perusahaan minyak Bnito. Minyak tanah Rusia menjadi penantang serius Standard Oil.",
      facts: [
        "Dipimpin Alphonse de Rothschild di Paris.",
        "Bersama Nobel bersaudara, minyak Baku membuat Rusia sempat menyalip Amerika sebagai produsen minyak terbesar sekitar tahun 1900.",
        "Shell membeli Bnito tahun 1912 dan membayarnya dengan saham, sehingga Rothschild menjadi pemegang saham besar Shell."
      ],
      effects: [
        ["Kapal tanker Murex melewati Suez", "Bnito menunjuk Samuel & Co. sebagai agen tunggal di timur Suez (1891); minyak tanah Bnito-lah yang dibawa Murex."],
        ["Royal Dutch dan Shell bergabung", "Bnito dijual ke grup Royal Dutch Shell dan memperbesar pasokan minyaknya."]
      ]
    },
    {
      title: "Royal Dutch didirikan untuk minyak Sumatra", checked: true, region: "indonesia", field: "bisnis",
      date: "1890-06-16", sources: ["https://en.wikipedia.org/wiki/Royal_Dutch_Petroleum", "https://www.shell.com/about-us/our-history/our-beginnings.html"],
      context: "Konsesi minyak Aeilko Zijlker di Langkat diambil alih perusahaan baru di Den Haag yang mendapat gelar 'Koninklijke' (Kerajaan) dari Raja Willem III. Dipimpin J.B.A. Kessler lalu Henri Deterding, perusahaan ini membangun kilang di Pangkalan Brandan.",
      facts: [
        "Zijlker wafat hanya beberapa bulan setelah perusahaan berdiri.",
        "Kilang Pangkalan Brandan mulai berproduksi tahun 1892.",
        "Untuk melawan Standard Oil, Deterding mendorong penggabungan dengan Shell."
      ],
      effects: [
        ["Royal Dutch dan Shell bergabung", "Royal Dutch punya minyak Sumatra tapi butuh kapal dan pasar; Shell punya kapal tapi kurang minyak."]
      ]
    },
    {
      title: "Kapal tanker Murex melewati Suez", checked: true, region: "dunia", field: "bisnis",
      date: "1892-08-24", sources: ["https://en.wikipedia.org/wiki/SS_Murex", "https://en.wikipedia.org/wiki/Marcus_Samuel,_1st_Viscount_Bearsted"],
      context: "Marcus Samuel, pedagang London yang ayahnya berjualan kerang hias, memesan kapal tanker yang memenuhi standar keamanan Terusan Suez. Murex membawa minyak tanah Bnito dari Batumi ke Singapura dan Bangkok, memangkas ongkos dan memukul Standard Oil di Asia.",
      facts: [
        "Sebelumnya minyak tanah dikirim dalam kaleng; tanker curah jauh lebih murah.",
        "Murex menjadi kapal tanker pertama yang melintasi Terusan Suez.",
        "Usaha Samuel menjadi Shell Transport and Trading (1897); nama Shell diambil dari dagang kerang keluarganya."
      ],
      effects: [
        ["Royal Dutch dan Shell bergabung", "Kapal-kapal tanker Shell dan minyak Sumatra Royal Dutch akhirnya disatukan."]
      ]
    },
    {
      title: "Royal Dutch dan Shell bergabung", checked: true, region: "eropa", field: "bisnis",
      date: "1907", sources: ["https://en.wikipedia.org/wiki/Shell_plc", "https://en.wikipedia.org/wiki/Bataafse_Petroleum_Maatschappij"],
      context: "Shell kalah bersaing dan kekurangan pasokan minyak murah, sementara Royal Dutch punya minyak Sumatra. Henri Deterding menyatukan keduanya: Royal Dutch 60 persen, Shell 40 persen, untuk melawan Standard Oil di seluruh dunia.",
      facts: [
        "Bataafsche Petroleum Maatschappij (BPM) menjadi anak usahanya yang mengelola ladang dan kilang di Hindia.",
        "Shell membeli Bnito dari Rothschild tahun 1912.",
        "Kedua induknya baru benar-benar dilebur menjadi satu perusahaan tahun 2005."
      ],
      effects: [
        ["Embargo minyak Amerika terhadap Jepang", "Ladang dan kilang BPM di Sumatra dan Kalimantan menjadi incaran Jepang saat minyaknya diputus Amerika."],
        ["Shell menjual aset Indonesia ke Permina", "Aset BPM-Shell di Indonesia akhirnya dijual ke perusahaan minyak negara."]
      ]
    },
    {
      title: "Cikal bakal BRI berdiri di Purwokerto", checked: true, region: "indonesia", field: "ekonomi",
      date: "1895-12-16", sources: ["https://en.wikipedia.org/wiki/Bank_Rakyat_Indonesia", "https://www.cnnindonesia.com/ekonomi/20251215132927-625-1306907/130-tahun-bri-mengenang-warisan-visioner-raden-bei-aria-wirjaatmadja"],
      context: "Patih Purwokerto, Raden Bei Aria Wirjaatmadja, melihat pegawai dan warga pribumi terjerat rentenir. Ia mendirikan bank simpan pinjam, awalnya memakai uang kas masjid, yang menjadi cikal bakal BRI.",
      facts: [
        "Nama awalnya De Poerwokertosche Hulp- en Spaarbank der Inlandsche Hoofden.",
        "Pejabat Belanda De Wolff van Westerrode memperluasnya menjadi bank kredit untuk petani.",
        "Tahun 1946 resmi menjadi Bank Rakyat Indonesia lewat PP No. 1 Tahun 1946."
      ],
      effects: [
        ["Politik Etis", "Model kredit rakyat dari Purwokerto diperluas pemerintah kolonial menjadi jaringan bank desa dan lumbung di era Politik Etis."]
      ]
    },
    {
      title: "Panik 1907 dan J. P. Morgan", checked: true, region: "amerika", field: "ekonomi",
      date: "1907-10", sources: ["https://en.wikipedia.org/wiki/Panic_of_1907"],
      who: ["J. P. Morgan", "Jesse Livermore"],
      context: "Spekulasi gagal atas saham tembaga memicu rush ke bank dan trust di New York. Amerika belum punya bank sentral, sehingga bankir J. P. Morgan mengumpulkan para bankir di perpustakaannya dan tak membiarkan mereka pulang sebelum sepakat menalangi lembaga yang goyah.",
      facts: [
        "Bursa New York turun hampir 50 persen dari puncaknya setahun sebelumnya.",
        "Morgan juga mengatur pembelian Tennessee Coal & Iron oleh US Steel untuk menyelamatkan sebuah broker.",
        "Krisis ini meyakinkan Kongres bahwa negara tak bisa bergantung pada satu bankir."
      ],
      effects: [
        ["Jesse Livermore bertaruh turun saat Panik 1907", "Saat bank berguguran, spekulan muda melihat peluang bertaruh pada jatuhnya harga."],
        ["Bank sentral Amerika (The Fed) dibentuk", "Kongres membentuk Komisi Moneter Nasional; rapat rahasia di Pulau Jekyll (1910) merancang cikal bakal The Fed."]
      ]
    },
    {
      title: "Fixing harga emas London dimulai", checked: true, region: "eropa", field: "ekonomi",
      date: "1919-09-12", sources: ["https://en.wikipedia.org/wiki/Gold_fixing"],
      context: "Lima bank pedagang emas bertemu di kantor N M Rothschild & Sons di London untuk menetapkan satu harga acuan emas. Selama puluhan tahun, harga emas dunia 'ditetapkan' di ruangan itu setiap hari.",
      facts: [
        "Fixing sore ditambahkan tahun 1968.",
        "Rothschild memimpin rapat fixing sampai keluar dari perdagangan emas tahun 2004.",
        "Diganti lelang elektronik LBMA Gold Price tahun 2015 setelah skandal manipulasi harga oleh bank lain."
      ]
    },
    {
      title: "Inggris keluar dari standar emas", checked: true, region: "eropa", field: "ekonomi",
      date: "1931-09-21", sources: ["https://en.wikipedia.org/wiki/Gold_standard"],
      context: "Great Depression dan krisis bank di Austria dan Jerman memicu pelarian modal dari London. Setelah cadangan emasnya terkuras, Inggris berhenti menukar pound dengan emas. Pound melemah sekitar seperempat, dan ekspornya pulih lebih cepat daripada negara yang bertahan di emas.",
      facts: [
        "Dipicu runtuhnya bank Creditanstalt di Wina pada Mei 1931.",
        "Puluhan negara mengikuti dalam beberapa bulan.",
        "Amerika mendevaluasi dolar terhadap emas menjadi 35 dolar per ons tahun 1934."
      ],
      effects: [
        ["Belanda keluar dari standar emas", "Belanda, Prancis, dan beberapa negara bertahan di 'blok emas', sehingga ekspor mereka, termasuk dari Hindia, makin mahal."],
        ["Konferensi Bretton Woods", "Kekacauan kurs dan devaluasi tahun 1930-an mendorong dunia merancang sistem kurs tetap yang diatur bersama."]
      ]
    },
    {
      title: "Belanda keluar dari standar emas", checked: true, region: "indonesia", field: "ekonomi",
      date: "1936-09-27", sources: ["https://en.wikipedia.org/wiki/Gold_bloc"],
      context: "Belanda di bawah Perdana Menteri Hendrikus Colijn bertahan di emas paling lama demi 'gulden yang sehat'. Akibatnya ekspor Belanda dan Hindia kalah bersaing dan pengangguran tinggi. Setelah Prancis mendevaluasi franc, Belanda akhirnya melepas emas pada malam 26–27 September 1936.",
      facts: [
        "Belanda tergabung dalam 'blok emas' sejak Juli 1933.",
        "Gulden langsung melemah sekitar 20 persen, dan ekspor serta industri mulai pulih; gulden Hindia ikut melemah.",
        "Banyak ekonom menilai keputusan yang terlambat ini memperpanjang Malaise di Belanda dan Hindia."
      ]
    },
    {
      title: "Uang pendudukan Jepang beredar", checked: true, region: "indonesia", field: "ekonomi",
      date: "1942-03-08", note: "Mulai diedarkan sejak awal pendudukan, Maret 1942", sources: ["https://en.wikipedia.org/wiki/Japanese_government–issued_currency_in_the_Dutch_East_Indies", "https://en.wikipedia.org/wiki/Japanese_invasion_money"],
      context: "Setelah menduduki Hindia, Jepang menerbitkan uang kertas 'gulden', lalu 'roepiah' (1944), untuk membiayai perang dan membeli hasil bumi. Uang dicetak tanpa batas sementara beras dan barang disita untuk perang, sehingga harga melonjak dan banyak rakyat kelaparan.",
      facts: [
        "Uang pertamanya bertuliskan 'De Japansche Regeering'.",
        "Penduduk diwajibkan menyerahkan sebagian hasil panen padi untuk tentara Jepang.",
        "Uang ini masih beredar setelah proklamasi dan baru ditukar dengan ORI tahun 1946."
      ],
      effects: [
        ["Uang NICA beredar di Jawa", "Uang Jepang yang terus dicetak setelah perang kehilangan nilai, dan Belanda mencoba menggantinya dengan uang NICA."],
        ["Oeang Republik Indonesia (ORI) diterbitkan", "Republik perlu mengganti uang Jepang yang nilainya terus merosot dengan uang sendiri."]
      ]
    },
    {
      title: "BNI didirikan sebagai bank sentral Republik", checked: true, region: "indonesia", field: "ekonomi",
      date: "1946-07-05", sources: ["https://en.wikipedia.org/wiki/Bank_Negara_Indonesia", "https://bni.co.id/en-us/company/about-bni/history"],
      context: "Republik yang baru merdeka belum punya bank, sementara De Javasche Bank kembali ke tangan Belanda. Margono Djojohadikusumo, ayah Sumitro dan kakek Prabowo, mendirikan Bank Negara Indonesia yang dirancang menjadi bank sentral dan bertugas mengedarkan ORI.",
      facts: [
        "Didirikan di Yogyakarta dan diresmikan Wakil Presiden Mohammad Hatta.",
        "Setelah KMB, Belanda mempertahankan DJB sebagai bank sentral, sehingga BNI menjadi bank pembangunan lalu bank umum.",
        "Angka '46' pada merek BNI merujuk tahun kelahirannya."
      ],
      effects: [
        ["Oeang Republik Indonesia (ORI) diterbitkan", "BNI ditugasi mengedarkan uang pertama Republik."],
        ["Nasionalisasi De Javasche Bank", "Gagal menjadikan BNI bank sentral di KMB, Republik memilih membeli DJB."]
      ]
    },
    {
      title: "Nasionalisasi De Javasche Bank", checked: true, region: "indonesia", field: "ekonomi",
      date: "1951", note: "Panitia nasionalisasi dibentuk 2 Juli 1951", sources: ["https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/Indonesia-Beli-Saham-DJB.aspx", "https://en.wikipedia.org/wiki/Bank_of_Java"],
      context: "Lewat KMB, De Javasche Bank yang sahamnya dimiliki orang Belanda tetap menjadi bank sentral Indonesia. Kabinet Sukiman membentuk panitia nasionalisasi dan membeli hampir seluruh sahamnya; Sjafruddin Prawiranegara menjadi presiden DJB pertama dari Indonesia.",
      facts: [
        "Dasar hukumnya UU No. 24 Tahun 1951.",
        "Pemerintah membeli saham DJB dari para pemegangnya, termasuk lewat bursa Amsterdam.",
        "Dua tahun kemudian DJB diubah menjadi Bank Indonesia."
      ],
      effects: [
        ["Bank Indonesia berdiri", "Bank yang sudah dimiliki negara diberi undang-undang baru dan nama baru."]
      ]
    },
    {
      title: "Shell menjual aset Indonesia ke Permina", checked: true, region: "indonesia", field: "bisnis",
      date: "1965-12", note: "Kesepakatan diteken akhir Desember 1965", sources: ["https://en.wikipedia.org/wiki/Bataafse_Petroleum_Maatschappij", "https://en.wikipedia.org/wiki/Pertamina"],
      context: "Minyak menjadi simbol kedaulatan. Ladang BPM-Shell di Pangkalan Brandan sudah diambil alih tahun 1957 dan menjadi Permina pimpinan Ibnu Sutowo. Di tengah gelombang nasionalisasi dan konfrontasi dengan Barat, Shell akhirnya menjual seluruh asetnya di Indonesia ke Permina.",
      facts: [
        "Aset yang dijual termasuk kilang Balikpapan dan Plaju.",
        "Perusahaan Amerika seperti Caltex dan Stanvac tetap beroperasi.",
        "Lewat kontrak bagi hasil yang dirintis Ibnu Sutowo (1966), perusahaan asing bisa kembali tanpa memiliki ladang minyaknya."
      ],
      effects: [
        ["Pertamina dibentuk", "Aset Shell memperbesar Permina, yang tiga tahun kemudian digabung menjadi Pertamina."]
      ]
    },
    {
      title: "Pertamina dibentuk", checked: true, region: "indonesia", field: "bisnis",
      date: "1968-08-20", sources: ["https://en.wikipedia.org/wiki/Pertamina"],
      who: ["Soeharto"],
      context: "Pemerintah Orde Baru menggabungkan Permina dan Pertamin menjadi satu perusahaan minyak negara di bawah Ibnu Sutowo. Pertamina memegang seluruh hak migas, dan perusahaan asing bekerja lewat kontrak bagi hasil.",
      facts: [
        "Nama lengkap awalnya PN Pertambangan Minyak dan Gas Bumi Nasional; kedudukannya dikukuhkan UU No. 8 Tahun 1971.",
        "Boom minyak 1973 menjadikan Pertamina sumber dana raksasa di luar anggaran negara.",
        "Ibnu Sutowo juga membiayai bisnis di luar minyak, dari hotel sampai baja."
      ],
      effects: [
        ["Krisis utang Pertamina", "Kekuasaan dan dana yang nyaris tanpa pengawasan membuat Ibnu Sutowo berekspansi dengan utang jangka pendek."],
        ["Gas Arun ditemukan", "Mobil Oil menemukan Arun lewat kontrak bagi hasil dengan Pertamina."]
      ]
    },
    {
      title: "Petrodolar: kesepakatan Amerika–Arab Saudi", checked: true, region: "asia", field: "ekonomi",
      date: "1974-06-08", sources: ["https://en.wikipedia.org/wiki/Petrodollar_recycling"],
      context: "Setelah embargo minyak melambungkan harga, negara-negara Teluk kebanjiran dolar. Amerika dan Arab Saudi membentuk komisi kerja sama ekonomi; minyak tetap dijual dalam dolar dan surplus Saudi ditanam di surat utang pemerintah AS. Dolar tetap menjadi mata uang utama dunia walau tak lagi dijamin emas.",
      facts: [
        "Dana minyak juga 'didaur ulang' lewat bank-bank Barat yang meminjamkannya ke negara berkembang.",
        "Pembelian surat utang AS oleh Saudi dirahasiakan bertahun-tahun.",
        "Tidak ada satu perjanjian tertulis yang mewajibkan minyak dijual dalam dolar; yang ada rangkaian kesepakatan dan kebiasaan pasar."
      ],
      effects: [
        ["Krisis utang Amerika Latin", "Petrodolar yang disimpan di bank Barat dipinjamkan besar-besaran ke Meksiko, Brasil, dan Argentina."]
      ]
    },
    {
      title: "Krisis utang Amerika Latin", checked: true, region: "amerika", field: "ekonomi",
      date: "1982-08-12", sources: ["https://en.wikipedia.org/wiki/Latin_American_debt_crisis"],
      context: "Meksiko mengumumkan tak sanggup membayar utang luar negerinya. Suku bunga Volcker yang melambung dan harga minyak yang turun membuat utang dolar murah dari tahun 1970-an menjadi beban; Brasil, Argentina, dan banyak negara lain menyusul.",
      facts: [
        "Tahun 1980-an disebut 'dekade yang hilang' bagi Amerika Latin.",
        "IMF dan Bank Dunia meminjamkan uang dengan syarat penghematan dan liberalisasi.",
        "Diselesaikan lewat program Brady bonds mulai 1989."
      ],
      effects: [
        ["Krisis Tequila di Meksiko", "Setelah pulih, Meksiko kembali bergantung pada dana asing jangka pendek, dan krisis datang lagi tahun 1994."],
        ["Soeharto menandatangani kesepakatan IMF", "Resep IMF untuk negara pengutang (penghematan, bunga tinggi, liberalisasi) terbentuk di krisis Amerika Latin dan diterapkan lagi di Asia."]
      ]
    },
    {
      title: "Skandal valas Bank Duta", checked: true, region: "indonesia", field: "bisnis",
      date: "1990-09-04", sources: ["https://www.scmp.com/article/66018/massive-loan-scandals-rock-indonesian-finance-sector"],
      who: ["Soeharto", "Sudono Salim", "Prajogo Pangestu"],
      context: "Bank Duta, milik tiga yayasan yang diketuai Soeharto, rugi sekitar 420 juta dolar dari spekulasi valuta asing. Bank Indonesia mengganti direksinya, dan Soeharto meminta Liem Sioe Liong dan Prajogo Pangestu menyuntikkan modal agar bank tak runtuh.",
      facts: [
        "Termasuk kerugian valas terbesar di perbankan Indonesia saat itu.",
        "Penyelamatan lewat konglomerat, bukan lewat proses hukum, memperlihatkan dekatnya bisnis dan kekuasaan.",
        "Terjadi dua tahun setelah Pakto 88 membebaskan bank untuk tumbuh dan bermain valas."
      ]
    },
    {
      title: "Bank Mandiri didirikan", checked: true, region: "indonesia", field: "ekonomi",
      date: "1998-10-02", sources: ["https://en.wikipedia.org/wiki/Bank_Mandiri", "https://katadata.co.id/amp/ekonopedia/sejarah-ekonomi/6161924f73857/bank-mandiri-lahir-dari-krisis-1998-dibidani-soeharto-habibie"],
      context: "Empat bank BUMN, yaitu Bank Bumi Daya, Bank Dagang Negara, Bank Exim, dan Bapindo, bangkrut dimakan kredit macet, banyak di antaranya ke grup yang dekat dengan kekuasaan. Pemerintah menggabungkan keempatnya menjadi Bank Mandiri dan menambal modalnya dengan obligasi negara.",
      facts: [
        "Penggabungan rampung 31 Juli 1999.",
        "Bapindo adalah bank yang dibobol Eddy Tansil.",
        "Kini salah satu bank terbesar di Indonesia menurut aset."
      ],
      effects: [
        ["Obligasi rekap perbankan diterbitkan", "Mandiri menjadi penerima obligasi rekap terbesar."]
      ]
    },
    {
      title: "Perseteruan Bakrie–Rothschild di Bumi plc", checked: true, region: "indonesia", field: "bisnis",
      date: "2013-02-21", sources: ["https://en.wikipedia.org/wiki/Asia_Resource_Minerals", "https://en.tempo.co/amp/494302/bakrie-rothschild-power-struggle-between-enemies"],
      who: ["Nathaniel Rothschild", "Aburizal Bakrie"],
      context: "Saham Bumi plc anjlok setelah penyelidikan menemukan dugaan penyimpangan keuangan di anak usahanya di Indonesia. Nathaniel Rothschild mencoba mengganti 12 dari 14 direktur lewat rapat pemegang saham, tapi kalah suara. Kedua pihak lalu berpisah.",
      facts: [
        "Desember 2013 keluarga Bakrie keluar dan mengambil kembali Bumi Resources; saham mereka di Bumi plc dijual ke Samin Tan.",
        "Bumi plc berganti nama menjadi Asia Resource Minerals.",
        "Tahun 2015 perusahaan itu dibeli konsorsium yang didanai Grup Sinar Mas."
      ]
    },
    {
      title: "QRIS diluncurkan", checked: true, region: "indonesia", field: "ekonomi",
      date: "2019-08-17", sources: ["https://www.bi.go.id/en/publikasi/ruang-media/news-release/Pages/SP_216219.aspx", "https://en.wikipedia.org/wiki/QRIS"],
      context: "Pembayaran digital terpecah-pecah: tiap dompet digital dan bank punya kode QR sendiri. Bank Indonesia menyatukannya dalam satu standar, sehingga satu kode di warung bisa dibayar dari aplikasi apa pun.",
      facts: [
        "Diluncurkan bertepatan dengan HUT RI ke-74.",
        "Belakangan bisa dipakai lintas negara, antara lain dengan Thailand, Malaysia, dan Singapura.",
        "Bersama Gerbang Pembayaran Nasional (GPN), QRIS mengurangi peran Visa dan Mastercard dalam transaksi domestik."
      ],
      effects: [
        ["Tarif 'Liberation Day' Trump", "Laporan hambatan dagang AS (Maret 2025) menyebut QRIS dan GPN merugikan perusahaan pembayaran Amerika, dan isunya masuk perundingan tarif."]
      ]
    },
    {
      title: "Kasus korupsi Asabri", checked: true, region: "indonesia", field: "bisnis",
      date: "2021-02-01", sources: ["https://kabar24.bisnis.com/read/20210201/16/1350858/bentjok-heru-hidayat-dan-2-purnawirawan-tni-jadi-tersangka-korupsi-asabri", "https://tirto.id/kasus-korupsi-asabri-bpk-nilai-kerugian-negara-capai-rp2278-t-ggr3"],
      context: "Dana asuransi dan pensiun prajurit TNI, Polri, dan pegawai Kementerian Pertahanan diinvestasikan di saham dan reksa dana yang dikendalikan pihak yang sama dengan kasus Jiwasraya. Kejaksaan Agung menetapkan delapan tersangka, termasuk dua mantan direktur utama serta pengusaha Benny Tjokrosaputro dan Heru Hidayat.",
      facts: [
        "BPK menghitung kerugian negara Rp22,78 triliun, lebih besar dari Jiwasraya.",
        "Dua mantan dirut Asabri divonis 20 tahun penjara.",
        "Heru Hidayat dituntut hukuman mati, tapi divonis 'pidana nihil' karena sudah dihukum seumur hidup di kasus Jiwasraya."
      ],
      effects: [
        ["UU P2SK disahkan", "Kasus Jiwasraya dan Asabri mendorong pembenahan pengawasan asuransi dan dana pensiun."]
      ]
    },
    {
      title: "Aset bank sentral Rusia dibekukan", checked: true, region: "eropa", field: "ekonomi",
      date: "2022-02-28", sources: ["https://en.wikipedia.org/wiki/International_sanctions_during_the_Russo-Ukrainian_war", "https://en.wikipedia.org/wiki/Euroclear"],
      context: "Setelah invasi ke Ukraina, Amerika, Uni Eropa, Inggris, dan Jepang membekukan sekitar 300 miliar dolar cadangan devisa bank sentral Rusia yang disimpan di luar negeri. Bagi banyak negara, ini peringatan bahwa cadangan dalam dolar dan euro bisa dibekukan kapan saja.",
      facts: [
        "Sebagian besar tersimpan di lembaga kliring Euroclear di Belgia.",
        "Sejumlah bank Rusia juga diputus dari jaringan SWIFT.",
        "Keuntungan dari aset beku itu kemudian dipakai untuk membantu Ukraina."
      ],
      effects: [
        ["Rusia meminta gas dibayar rubel", "Tanpa akses ke cadangan dolarnya, Rusia memaksa pembeli energinya memakai rubel."],
        ["Harga emas menembus 4.000 dolar", "Bank-bank sentral, terutama Tiongkok, memborong emas yang tak bisa dibekukan negara lain."],
        ["Indonesia bergabung dengan BRICS", "Gagasan berdagang di luar dolar mendapat dorongan setelah cadangan Rusia dibekukan."]
      ]
    },
    {
      title: "ETF Bitcoin disetujui di Amerika", checked: true, region: "amerika", field: "ekonomi",
      date: "2024-01-10", sources: ["https://www.sec.gov/news/statement/gensler-statement-spot-bitcoin-011023", "https://en.wikipedia.org/wiki/Bitcoin"],
      context: "Setelah bertahun-tahun menolak, regulator pasar modal Amerika (SEC) menyetujui sebelas ETF bitcoin, termasuk milik BlackRock dan Fidelity. Bitcoin, yang lahir sebagai uang 'tanpa bank', kini bisa dibeli lewat rekening saham biasa.",
      facts: [
        "Persetujuan datang setelah Grayscale menang di pengadilan banding melawan SEC tahun 2023.",
        "ETF bitcoin BlackRock menjadi salah satu ETF dengan dana masuk tercepat dalam sejarah.",
        "Harga bitcoin menembus 100 ribu dolar pada Desember 2024."
      ],
      effects: [
        ["UU GENIUS mengatur stablecoin", "Kripto makin masuk arus utama, dan Washington mulai membuat aturan khusus."]
      ]
    },
    {
      title: "Bank emas Pegadaian dan BSI diresmikan", checked: true, region: "indonesia", field: "ekonomi",
      date: "2025-02-26", sources: ["https://www.thejakartapost.com/business/2025/02/26/prabowo-inaugurates-indonesias-first-bullion-bank.html"],
      who: ["Prabowo Subianto"],
      context: "Indonesia menambang banyak emas, tapi sebagian besar disimpan dan diperdagangkan di luar negeri, terutama Singapura. Prabowo meresmikan layanan bank emas Pegadaian dan BSI: masyarakat dan perusahaan bisa menabung, menitipkan, dan meminjam dalam emas di dalam negeri.",
      facts: [
        "Diresmikan di The Gade Tower, Jakarta.",
        "Pemerintah memproyeksikan tambahan PDB sekitar Rp245 triliun.",
        "Dasar hukumnya UU P2SK 2023 yang membuka izin kegiatan usaha bulion."
      ]
    },
    {
      title: "UU GENIUS mengatur stablecoin", checked: true, region: "amerika", field: "ekonomi",
      date: "2025-07-18", sources: ["https://www.whitehouse.gov/fact-sheets/2025/07/fact-sheet-president-donald-j-trump-signs-genius-act/", "https://en.wikipedia.org/wiki/GENIUS_Act"],
      context: "Trump meneken undang-undang pertama Amerika tentang stablecoin, token kripto yang nilainya dipatok ke dolar. Penerbitnya wajib menyimpan cadangan penuh dalam dolar tunai atau surat utang pemerintah AS jangka pendek.",
      facts: [
        "Lolos di DPR Amerika dengan 308 suara banding 122.",
        "Penerbit stablecoin menjadi pembeli besar surat utang AS, memperluas jangkauan dolar ke dunia digital.",
        "Pemegang stablecoin didahulukan bila penerbitnya bangkrut."
      ]
    },
    {
      title: "Demo Agustus 2025", checked: true, region: "indonesia", field: "politik",
      date: "2025-08-25", end: "2025-09-01", sources: ["https://www.detik.com/jabar/berita/d-8088075/lini-masa-demo-agustus-2025-dari-joget-dpr-hingga-rumah-sahroni-dijarah", "https://kabar24.bisnis.com/read/20250910/15/1910010/menagih-janji-prabowo-dan-dpr-penuhi-178-tuntutan-rakyat-bakal-dikabulkan"],
      context: "Kemarahan atas tunjangan perumahan anggota DPR sekitar Rp50 juta per bulan, di tengah PHK dan kenaikan pajak bumi di sejumlah daerah, meledak menjadi demonstrasi besar. Pengemudi ojek daring Affan Kurniawan tewas dilindas kendaraan taktis polisi pada 28 Agustus, dan kerusuhan menyebar ke banyak kota.",
      facts: [
        "Rumah beberapa anggota DPR, termasuk Ahmad Sahroni, serta rumah Menteri Keuangan Sri Mulyani dijarah.",
        "Mahasiswa dan masyarakat sipil merumuskan '17+8 tuntutan rakyat'.",
        "DPR mencabut tunjangan perumahan, dan Prabowo merombak kabinet."
      ],
      effects: [
        ["Purbaya menggantikan Sri Mulyani", "Kemarahan publik membuat Prabowo merombak kabinet, termasuk mengganti menteri keuangan."]
      ]
    },
    {
      title: "Purbaya menggantikan Sri Mulyani", checked: true, region: "indonesia", field: "politik",
      date: "2025-09-08", sources: ["https://en.wikipedia.org/wiki/Purbaya_Yudhi_Sadewa", "https://en.wikipedia.org/wiki/Sri_Mulyani"],
      who: ["Prabowo Subianto"],
      context: "Sri Mulyani, menteri keuangan di era SBY, Jokowi, dan Prabowo, dicopot setelah demo Agustus. Penggantinya, ekonom Purbaya Yudhi Sadewa yang sebelumnya memimpin LPS, menjanjikan pertumbuhan lebih cepat lewat belanja dan likuiditas.",
      facts: [
        "Sri Mulyani pertama menjadi menteri keuangan tahun 2005 dan pernah menjadi direktur pelaksana Bank Dunia (2010–2016).",
        "Komentar awal Purbaya bahwa '17+8 tuntutan' hanya suara sebagian kecil rakyat menuai kritik, dan ia meminta maaf.",
        "IHSG dan rupiah sempat melemah saat pergantian diumumkan."
      ],
      effects: [
        ["Penempatan dana Rp200 triliun di bank Himbara", "Kebijakan besar pertama Purbaya: memindahkan kas negara yang menganggur di BI ke bank-bank BUMN."]
      ]
    },
    {
      title: "Penempatan dana Rp200 triliun di bank Himbara", checked: true, region: "indonesia", field: "ekonomi",
      date: "2025-09-12", sources: ["https://finance.detik.com/moneter/d-8113222/purbaya-guyur-bank-rp-200-t-tak-ada-perang-bunga", "https://ekonomi.bisnis.com/read/20250917/9/1912288/penempatan-dana-negara-ke-himbara-kebijakan-baru-rasa-lama"],
      context: "Purbaya menilai uang negara terlalu banyak mengendap di Bank Indonesia sementara kredit seret. Rp200 triliun dari Saldo Anggaran Lebih dipindahkan ke lima bank BUMN dengan harapan disalurkan sebagai kredit ke sektor riil.",
      facts: [
        "Mandiri, BRI, dan BNI masing-masing mendapat Rp55 triliun, BTN Rp25 triliun, dan BSI Rp10 triliun.",
        "Bank dilarang memakai dana itu untuk membeli dolar.",
        "Pengkritik menilai kebijakan ini mirip langkah lama dan hasilnya bergantung pada permintaan kredit."
      ]
    },
    {
      title: "Harga emas menembus 4.000 dolar", checked: true, region: "dunia", field: "ekonomi",
      date: "2025-10-08", sources: ["https://www.gold.org/goldhub/gold-focus/2025/10/gold-hits-us4000oz-trend-or-turning-point", "https://www.rte.ie/news/business/2025/1008/1537404-gold-breaks-4-000-milestone-for-first-time-in-record-run"],
      context: "Harga emas berlipat dua dalam dua tahun, didorong pembelian bank sentral, dolar yang melemah, harapan suku bunga turun, dan ketidakpastian perang dagang.",
      facts: [
        "Bank sentral Tiongkok menambah emas 11 bulan berturut-turut sampai September 2025.",
        "Bank sentral dunia membeli lebih dari 1.000 ton emas per tahun pada 2022–2024, sekitar dua kali rata-rata dekade sebelumnya.",
        "Di Indonesia, harga emas Antam ikut mencetak rekor."
      ]
    },
    {
      title: "Kerang cowrie dipakai sebagai uang", checked: true, region: "asia", field: "ekonomi",
      date: "-1200", note: "zaman Dinasti Shang, sekitar 1200 SM", sources: ["https://en.wikipedia.org/wiki/Shell_money", "https://en.wikipedia.org/wiki/Cowrie"],
      context: "Jauh sebelum koin, kerang cowrie dari Samudra Hindia menjadi uang di Tiongkok, India, dan Afrika. Kerang ini cocok jadi uang: awet, sulit dipalsukan, mudah dihitung, dan langka di daerah pedalaman yang jauh dari laut.",
      facts: [
        "Dalam aksara Tionghoa, unsur 貝 (kerang) masih ada di huruf untuk 'membeli', 'barang', dan 'kekayaan'.",
        "Sumber utamanya Kepulauan Maladewa, yang mengekspor kerang ke Benggala sampai Afrika Barat.",
        "Tiongkok kemudian membuat kerang tiruan dari perunggu, salah satu uang logam paling awal; di Afrika Barat cowrie masih dipakai sampai abad ke-19."
      ],
      effects: [
        ["Qin Shi Huang menyeragamkan koin", "Uang perunggu tiruan kerang, pisau, dan sekop berkembang menjadi koin cor, yang kemudian diseragamkan Qin."]
      ]
    },
    {
      title: "Perak Laurion membiayai armada Athena", checked: true, region: "eropa", field: "ekonomi",
      date: "-483", note: "483 SM", sources: ["https://en.wikipedia.org/wiki/Laurion", "https://en.wikipedia.org/wiki/Tetradrachm"],
      context: "Penambang menemukan urat perak kaya di Laurion, dekat Athena. Daripada membagi peraknya ke warga, Themistokles membujuk Athena membangun sekitar 200 kapal perang. Tiga tahun kemudian armada itu mengalahkan Persia di Salamis.",
      facts: [
        "Perak Laurion dicetak menjadi tetradrakhma bergambar burung hantu Athena, koin paling dipercaya di Laut Tengah.",
        "Tambangnya dikerjakan ribuan budak dalam kondisi berat.",
        "Koin burung hantu banyak ditiru sampai ke Arab dan Mesir, tanda koin yang dipercaya menjadi alat bayar lintas negeri."
      ],
      effects: [
        ["Pertempuran Gaugamela", "Standar koin perak Yunani dipakai Aleksander untuk mencetak harta rampasan Persia, sehingga drakhma menyebar sampai India."],
        ["Dinar emas Abdul Malik", "Nama dirham berasal dari drakhma Yunani, warisan koin perak dari masa ini."]
      ]
    },
    {
      title: "Qin Shi Huang menyeragamkan koin", checked: true, region: "asia", field: "politik",
      date: "-221", note: "221 SM", sources: ["https://en.wikipedia.org/wiki/Ban_Liang", "https://en.wikipedia.org/wiki/Cash_(Chinese_coin)"],
      context: "Setelah menyatukan Tiongkok, Qin Shi Huang menghapus uang tiap negara bagian, yang berbentuk pisau, sekop, atau kerang. Penggantinya satu koin perunggu bundar berlubang persegi bernama banliang. Satu kerajaan, satu uang.",
      facts: [
        "Lubangnya untuk merangkai koin dengan tali; seuntai biasanya seribu keping.",
        "Bentuk koin bundar berlubang persegi bertahan sekitar 2.000 tahun, sampai akhir Dinasti Qing (1912).",
        "Koin model ini menyebar ke Korea, Jepang, Vietnam, dan Jawa."
      ],
      effects: [
        ["Kepeng Tiongkok jadi uang Jawa", "Koin bundar berlubang ala Tiongkok inilah yang ratusan tahun kemudian membanjiri Jawa sebagai kepeng atau picis."]
      ]
    },
    {
      title: "Denarius Romawi pertama dicetak", checked: true, region: "eropa", field: "ekonomi",
      date: "-211", note: "sekitar 211 SM", sources: ["https://en.wikipedia.org/wiki/Denarius"],
      context: "Di tengah Perang Punisia Kedua melawan Hannibal, Roma merombak uangnya dan mencetak denarius perak. Koin ini menjadi tulang punggung ekonomi Romawi selama hampir 500 tahun.",
      facts: [
        "Kata dinar, dinero (Spanyol), dan denaro (Italia) berasal dari denarius.",
        "Huruf 'd' untuk penny Inggris, dipakai sampai 1971, juga dari denarius.",
        "Koin dalam kisah 'berikan kepada Kaisar apa yang menjadi hak Kaisar' adalah denarius."
      ],
      effects: [
        ["Koin perak Romawi tinggal sepuhan", "Selama berabad-abad kaisar diam-diam mengurangi kadar perak denarius dan penerusnya untuk membayar tentara."],
        ["Sistem pound, shilling, pence Karel Agung", "Denarius Romawi menjadi model penny perak Karel Agung, yang disingkat 'd'."]
      ]
    },
    {
      title: "Koin perak Romawi tinggal sepuhan", checked: true, region: "eropa", field: "ekonomi",
      date: "268", note: "sekitar 268 M", sources: ["https://en.wikipedia.org/wiki/Crisis_of_the_Third_Century", "https://en.wikipedia.org/wiki/Antoninianus"],
      context: "Di abad ke-3 Romawi dilanda perang saudara, wabah, dan serbuan dari luar. Para kaisar butuh uang untuk membayar tentara, jadi kadar perak koin dikurangi terus. Koin antoninianus yang awalnya sekitar separuh perak akhirnya hanya perunggu berlapis tipis perak.",
      facts: [
        "Dalam sekitar 50 tahun (235–284) Romawi berganti lebih dari 20 kaisar.",
        "Harga melonjak, dan negara mulai memungut pajak dalam bentuk barang karena koinnya tak dipercaya.",
        "Orang menyimpan koin lama yang peraknya masih banyak dan membelanjakan koin baru yang buruk, pola yang belakangan disebut hukum Gresham."
      ],
      effects: [
        ["Dekret harga Diocletianus", "Koin yang tak dipercaya membuat harga lepas kendali; Diocletianus mencoba menahannya dengan batas harga."]
      ]
    },
    {
      title: "Dekret harga Diocletianus", checked: true, region: "eropa", field: "politik",
      date: "301", sources: ["https://en.wikipedia.org/wiki/Edict_on_Maximum_Prices"],
      context: "Kaisar Diocletianus menetapkan harga tertinggi untuk lebih dari seribu barang dan upah, dengan ancaman hukuman mati. Hasilnya bukan harga turun: pedagang menyembunyikan barang, pasar gelap tumbuh, dan aturan itu segera diabaikan.",
      facts: [
        "Prasasti dekret ini ditemukan di puluhan kota di bagian timur kekaisaran.",
        "Daftar itu kini menjadi sumber berharga untuk mengetahui harga dan upah zaman Romawi.",
        "Pelajarannya berulang sampai sekarang: menahan harga tanpa membereskan uangnya hanya memindahkan masalah menjadi kelangkaan."
      ],
      effects: [
        ["Solidus emas Konstantinus", "Setelah batas harga gagal, Konstantinus memilih membangun kembali kepercayaan dengan koin emas yang kadarnya dijaga."]
      ]
    },
    {
      title: "Solidus emas Konstantinus", checked: true, region: "eropa", field: "ekonomi",
      date: "309", note: "sekitar 309 M", sources: ["https://en.wikipedia.org/wiki/Solidus_(coin)"],
      context: "Konstantinus Agung mencetak solidus, koin emas sekitar 4,5 gram, 72 keping per pon Romawi. Kekaisaran Bizantium menjaga kadarnya selama sekitar 700 tahun, sehingga solidus disebut 'dolar abad pertengahan'.",
      facts: [
        "Kata soldier (prajurit yang dibayar dengan solidi) dan soldo di Italia berasal dari solidus.",
        "Solidus baru mulai dikurangi kadarnya pada abad ke-11.",
        "Beratnya menjadi patokan dinar emas dunia Islam."
      ],
      effects: [
        ["Dinar emas Abdul Malik", "Dinar Islam awal meniru berat dan kemurnian solidus Bizantium yang sudah dipercaya pedagang."]
      ]
    },
    {
      title: "Dinar emas Abdul Malik", checked: true, region: "asia", field: "ekonomi",
      date: "697", note: "77 H (696–697 M)", sources: ["https://en.wikipedia.org/wiki/Gold_dinar", "https://en.wikipedia.org/wiki/Abd_al-Malik_ibn_Marwan"],
      context: "Khalifah Umayyah Abdul Malik mengganti koin tiruan Bizantium dan Persia dengan dinar emas dan dirham perak yang hanya bertuliskan huruf Arab. Uang menjadi tanda kedaulatan: kekhalifahan tidak lagi memakai gambar kaisar lain.",
      facts: [
        "Dinar emas beratnya sekitar 4,25 gram; dirham perak sekitar 3 gram.",
        "Dirham Islam menyebar lewat jalur dagang sampai Skandinavia; ribuan keping ditemukan di timbunan harta bangsa Viking.",
        "Pedagang Muslim membawa kebiasaan koin dinar dan dirham ke pelabuhan Nusantara."
      ],
      effects: [
        ["Dirham emas Samudra Pasai", "Salah satu kesultanan Islam pertama di Nusantara mencetak dirham emasnya sendiri mengikuti tradisi uang dunia Islam."]
      ]
    },
    {
      title: "Koin emas dan perak Mataram Kuno", checked: true, region: "indonesia", field: "ekonomi",
      date: "850", note: "sekitar abad ke-9", sources: ["https://en.wikipedia.org/wiki/History_of_the_Indonesian_rupiah", "https://en.wikipedia.org/wiki/Sailendra_dynasty"],
      context: "Koin pertama di Nusantara muncul di Jawa pada masa Wangsa Syailendra. Keping emas dan perak kecil bernama masa, tahil, dan kupang dicap huruf 'ma' atau gambar bunga cendana. Prasasti zaman itu mencatat pajak dan denda dalam satuan masa.",
      facts: [
        "Koin semacam ini dibuat sampai sekitar abad ke-12.",
        "Di kepulauan timur, manik-manik mutisalah juga dipakai sebagai alat tukar dan kemudian disimpan sebagai pusaka.",
        "Satuan tahil dan kati bertahan lama sebagai ukuran berat untuk emas dan perak."
      ],
      effects: [
        ["Kepeng Tiongkok jadi uang Jawa", "Seiring ramainya dagang dengan Tiongkok, koin tembaga Tiongkok yang murah dan banyak menggantikan koin emas-perak lokal untuk belanja sehari-hari."]
      ]
    },
    {
      title: "Sistem pound, shilling, pence Karel Agung", checked: true, region: "eropa", field: "ekonomi",
      date: "793", note: "sekitar 793–794", sources: ["https://en.wikipedia.org/wiki/Carolingian_monetary_system"],
      context: "Karel Agung menyeragamkan uang perak di kerajaannya yang luas. Satu pon perak dibagi menjadi 20 solidi dan 240 denarii (penny). Pembagian aneh ini bertahan lebih dari seribu tahun.",
      facts: [
        "Simbol £ berasal dari libra, s dari solidus, dan d dari denarius.",
        "Inggris memakai sistem 240 penny per pound sampai 1971.",
        "Karel Agung dinobatkan sebagai kaisar oleh Paus pada tahun 800."
      ],
      effects: [
        ["Inggris beralih ke mata uang desimal", "Sistem Karel Agung baru benar-benar ditinggalkan Inggris pada Hari Desimal 1971."]
      ]
    },
    {
      title: "Florin emas Firenze", checked: true, region: "eropa", field: "ekonomi",
      date: "1252", sources: ["https://en.wikipedia.org/wiki/Florin"],
      context: "Republik Firenze mencetak florin, koin emas sekitar 3,5 gram yang kadarnya dijaga ketat. Karena bankir dan pedagang Firenze ada di mana-mana, florin menjadi alat bayar standar di seluruh Eropa.",
      facts: [
        "Venesia menyusul dengan dukat emas (1284) yang bertahan sampai Napoleon menaklukkan Venesia pada 1797.",
        "Nama florin menurun ke gulden Belanda (disingkat f atau ƒ) dan forint Hongaria.",
        "Emasnya banyak berasal dari Afrika Barat lewat kafilah melintasi Sahara."
      ],
      effects: [
        ["Bank Medici didirikan", "Medici membangun jaringan banknya di atas florin, mata uang yang dipercaya di semua cabangnya."],
        ["Hiperinflasi Hungaria", "Ketika pengő Hongaria hancur, mata uang baru dinamai forint, meminjam nama florin Firenze."]
      ]
    },
    {
      title: "Mansa Musa naik haji", checked: true, region: "dunia", field: "ekonomi",
      date: "1324", sources: ["https://en.wikipedia.org/wiki/Mansa_Musa"],
      context: "Mansa Musa, penguasa Kekaisaran Mali yang menguasai sebagian besar emas Afrika Barat, melewati Kairo dalam perjalanan haji dengan kafilah raksasa. Ia membagikan begitu banyak emas sampai harga emas di Kairo jatuh selama bertahun-tahun.",
      facts: [
        "Sejarawan al-Umari mencatat nilai emas di Kairo belum pulih belasan tahun kemudian.",
        "Atlas Katalan (1375) menggambarkannya memegang bongkah emas, tanda Eropa tahu kekayaan Mali.",
        "Kisahnya contoh awal guncangan pasokan: kalau 'uang' tiba-tiba melimpah, nilainya turun."
      ],
      effects: [
        ["Perak Potosí ditemukan", "Kabar emas Afrika memancing Portugis dan Spanyol berlayar mencari sumber logam mulia sendiri, perburuan yang berujung pada perak Amerika."]
      ]
    },
    {
      title: "Kepeng Tiongkok jadi uang Jawa", checked: true, region: "indonesia", field: "ekonomi",
      date: "1300", note: "sekitar abad ke-13 sampai ke-15", sources: ["https://en.wikipedia.org/wiki/Chinese_cash_(currency_unit)", "https://en.wikipedia.org/wiki/Majapahit"],
      context: "Pada masa Singasari dan Majapahit, koin tembaga Tiongkok yang disebut kepeng atau picis didatangkan dalam jumlah sangat besar dan menjadi uang sehari-hari di Jawa. Uang negara lain dipakai karena jumlahnya banyak dan dipercaya.",
      facts: [
        "Pemerintah Tiongkok beberapa kali melarang ekspor koin karena tembaganya habis keluar negeri.",
        "Majapahit juga membuat koin gobog yang bergambar wayang, kini lebih dikenal sebagai jimat.",
        "Di Bali, uang kepeng masih dipakai dalam upacara adat sampai sekarang."
      ],
      effects: [
        ["Duit tembaga VOC beredar di Hindia", "Kebiasaan memakai koin tembaga kecil untuk belanja harian membuat VOC mendatangkan duit tembaga dari Belanda untuk menggantikan kepeng."]
      ]
    },
    {
      title: "Dirham emas Samudra Pasai", checked: true, region: "indonesia", field: "ekonomi",
      date: "1300", note: "masa Sultan Muhammad Malik az-Zahir (1297–1326)", sources: ["https://en.wikipedia.org/wiki/Samudera_Pasai_Sultanate"],
      context: "Samudra Pasai di pesisir utara Aceh, salah satu kesultanan Islam pertama di Nusantara, mencetak koin emas kecil bernama dirham (deureuham). Koin bertuliskan nama sultan dalam huruf Arab ini dipakai pedagang di Selat Malaka yang sibuk.",
      facts: [
        "Pasai ramai karena lada dan letaknya di jalur pelayaran India–Tiongkok.",
        "Ibnu Batutah singgah di Pasai pada 1345 dan mencatat sultannya.",
        "Tradisi dirham emas diteruskan Kesultanan Aceh."
      ],
      effects: [
        ["Duit tembaga VOC beredar di Hindia", "Koin emas lokal kemudian bersaing dengan real Spanyol dan duit VOC begitu Eropa menguasai jalur dagang."]
      ]
    },
    {
      title: "Real Spanyol jadi uang dunia", checked: true, region: "amerika", field: "ekonomi",
      date: "1535-05-11", sources: ["https://en.wikipedia.org/wiki/Spanish_dollar", "https://en.wikipedia.org/wiki/Mexican_Mint"],
      context: "Spanyol membuka percetakan uang di Kota Meksiko. Dari perak Meksiko dan kemudian Potosí, Spanyol mencetak real de a ocho (peso, 'piece of eight'), koin perak sekitar 27 gram. Koin ini menjadi mata uang global pertama: dipakai di Amerika, Eropa, Afrika, dan Asia.",
      facts: [
        "Pedagang Tiongkok memberi cap kecil pada koin yang sudah diperiksa keasliannya, sehingga banyak peso Spanyol penuh bekas cap.",
        "Di Nusantara koin ini disebut real atau ringgit; kata ringgit (bergerigi) merujuk pada pinggiran koinnya, dan menjadi nama mata uang Malaysia.",
        "Dolar Amerika dibuat setara peso Spanyol, dan peso Spanyol sah dipakai di Amerika sampai 1857."
      ],
      effects: [
        ["Galleon Manila mulai berlayar", "Peso perak dari Meksiko dibawa galleon ke Manila untuk membeli sutra dan porselen Tiongkok."],
        ["Dolar Amerika lahir lewat Coinage Act", "Amerika yang baru merdeka sudah terbiasa memakai peso Spanyol, jadi dolar pertamanya dibuat setara peso."],
        ["Malaysia menolak IMF dan mematok ringgit", "Nama ringgit adalah warisan real Spanyol yang bergerigi."]
      ]
    },
    {
      title: "Joachimsthaler, cikal bakal nama dolar", checked: true, region: "eropa", field: "ekonomi",
      date: "1520", note: "sekitar 1518–1520", sources: ["https://en.wikipedia.org/wiki/Joachimsthaler", "https://en.wikipedia.org/wiki/Thaler"],
      context: "Tambang perak besar ditemukan di lembah Joachimsthal, Bohemia (kini Ceko). Keluarga bangsawan Schlick mencetak koin perak besar bernama Joachimsthaler, yang disingkat thaler. Koin thaler menjadi standar koin perak besar di Eropa.",
      facts: [
        "Thaler menjadi daalder dalam bahasa Belanda dan dollar dalam bahasa Inggris.",
        "Thaler Maria Theresa (1741) masih dipakai di Etiopia dan Jazirah Arab sampai abad ke-20.",
        "Berabad-abad kemudian, bijih uranium dari Joachimsthal (Jáchymov) dipakai Marie Curie dalam penelitiannya."
      ],
      effects: [
        ["Real Spanyol jadi uang dunia", "Orang Inggris menyebut peso Spanyol yang sebesar thaler sebagai 'Spanish dollar'."],
        ["Dolar Amerika lahir lewat Coinage Act", "Amerika memakai nama dolar, turunan kata thaler, untuk mata uang barunya."]
      ]
    },
    {
      title: "Sher Shah Suri mencetak rupiya perak", checked: true, region: "asia", field: "politik",
      date: "1540", note: "masa pemerintahan 1540–1545", sources: ["https://en.wikipedia.org/wiki/Rupee", "https://en.wikipedia.org/wiki/Sher_Shah_Suri"],
      context: "Sher Shah Suri, penguasa Afghan yang sempat mengusir Kekaisaran Mughal dari India utara, menata ulang pemerintahan dan mencetak koin perak sekitar 11,5 gram bernama rupiya. Mughal yang kembali berkuasa meneruskan koin ini.",
      facts: [
        "Rupiya berasal dari kata Sanskerta rupya, 'perak yang ditempa'.",
        "Rupee kini dipakai India, Pakistan, Sri Lanka, Nepal, dan Mauritius; rupiah Indonesia berasal dari akar kata yang sama.",
        "Sher Shah juga membangun jalan besar Grand Trunk Road yang menghubungkan Bengal dengan wilayah barat laut."
      ],
      effects: [
        ["Uang pendudukan Jepang beredar", "Jepang menamai uang pendudukannya roepiah, kata yang berakar dari rupiya, lalu diwarisi Republik."],
        ["India menarik 86 persen uang tunainya", "Rupee yang berakar dari koin Sher Shah empat abad kemudian mengalami salah satu kebijakan uang tunai paling drastis di dunia."]
      ]
    },
    {
      title: "Henry VIII mengurangi kadar perak koin", checked: true, region: "eropa", field: "politik",
      date: "1544", sources: ["https://en.wikipedia.org/wiki/Great_Debasement", "https://en.wikipedia.org/wiki/Gresham's_law"],
      context: "Untuk membiayai perang melawan Prancis dan Skotlandia, Raja Henry VIII mengurangi kadar perak koin Inggris dari sekitar 92 persen hingga tinggal sepertiga, lalu seperempat. Lapisan perak di hidung potret raja cepat aus sehingga ia dijuluki 'Old Coppernose' (si hidung tembaga).",
      facts: [
        "Penurunan kadar ini, dikenal sebagai Great Debasement (1544–1551), memberi raja untung besar tapi membuat harga naik.",
        "Elizabeth I menarik koin buruk dan mencetak ulang koin bagus pada 1560–1561, atas nasihat pedagang Thomas Gresham.",
        "Dari sinilah dikenal 'hukum Gresham': uang buruk mengusir uang baik, karena orang menyimpan koin bagus dan membelanjakan koin buruk."
      ],
      effects: [
        ["Newton menetapkan harga emas", "Masalah koin bagus yang lenyap dari peredaran terus menghantui Inggris sampai Newton mengurus percetakan uang."]
      ]
    },
    {
      title: "Stockholms Banco menerbitkan uang kertas pertama Eropa", checked: true, region: "eropa", field: "ekonomi",
      date: "1661", sources: ["https://en.wikipedia.org/wiki/Stockholms_Banco", "https://en.wikipedia.org/wiki/Sveriges_Riksbank"],
      context: "Swedia memakai uang tembaga berbentuk pelat yang beratnya bisa belasan kilogram. Bank milik Johan Palmstruch menerbitkan nota kredit sebagai gantinya, uang kertas pertama di Eropa. Bank itu kemudian mencetak terlalu banyak, tak sanggup menukar notanya dengan logam, dan tutup pada 1664.",
      facts: [
        "Palmstruch dijatuhi hukuman mati, yang kemudian diringankan.",
        "Negara mengambil alih dan mendirikan Riksbank (1668), bank sentral tertua yang masih beroperasi.",
        "Riksbank kini mendanai hadiah Nobel ekonomi, yang diberikan sejak 1969."
      ],
      effects: [
        ["Bank of England didirikan", "Swedia menunjukkan uang kertas bank bisa jalan asal jumlahnya dijaga; Inggris membangun bank serupa tiga dekade kemudian."],
        ["Mississippi Bubble John Law pecah", "Pelajaran Stockholm, uang kertas yang dicetak berlebihan pasti runtuh, terulang dalam skala jauh lebih besar di Prancis."]
      ]
    },
    {
      title: "Uang kertas Massachusetts", checked: true, region: "amerika", field: "ekonomi",
      date: "1690-12-10", sources: ["https://en.wikipedia.org/wiki/Early_American_currency"],
      context: "Koloni Massachusetts harus membayar tentara yang pulang dari serangan gagal ke Quebec, tapi tidak punya koin. Ia menerbitkan surat utang yang bisa dipakai membayar pajak, uang kertas pemerintah pertama di dunia Barat.",
      facts: [
        "Koloni-koloni lain segera meniru, dan sebagian mencetak terlalu banyak.",
        "Inggris lewat Currency Act 1751 dan 1764 membatasi uang kertas koloni, yang menambah daftar keluhan rakyat koloni.",
        "Benjamin Franklin pernah mencetak uang kertas untuk Pennsylvania dan menulis pembelaan uang kertas."
      ],
      effects: [
        ["Kemerdekaan Amerika Serikat", "Larangan Inggris atas uang kertas koloni ikut menumbuhkan rasa tidak puas yang berujung pada kemerdekaan."],
        ["Continental dollar dicetak untuk perang kemerdekaan", "Kebiasaan membiayai keadaan darurat dengan mencetak uang kertas berlanjut saat perang kemerdekaan."]
      ]
    },
    {
      title: "Newton menetapkan harga emas", checked: true, region: "eropa", field: "ekonomi",
      date: "1717-12-22", sources: ["https://en.wikipedia.org/wiki/Isaac_Newton", "https://en.wikipedia.org/wiki/Gold_standard"],
      who: ["Isaac Newton"],
      context: "Isaac Newton, ilmuwan besar yang menjadi kepala percetakan uang kerajaan, menetapkan koin emas guinea setara 21 shilling. Harga itu membuat emas sedikit terlalu mahal dibanding perak, sehingga koin perak mengalir keluar dan Inggris tanpa sengaja beralih ke standar emas.",
      facts: [
        "Guinea dinamai menurut Guinea di Afrika Barat, asal sebagian emasnya.",
        "Perak Inggris mengalir ke Asia, terutama Tiongkok dan India, yang menghargai perak lebih tinggi.",
        "Standar emas ini baru disahkan resmi lewat undang-undang 1816."
      ],
      effects: [
        ["Inggris menerapkan standar emas", "Patokan Newton menjadi dasar standar emas resmi Inggris seabad kemudian."]
      ]
    },
    {
      title: "Continental dollar dicetak untuk perang kemerdekaan", checked: true, region: "amerika", field: "perang",
      date: "1775-06-22", sources: ["https://en.wikipedia.org/wiki/Early_American_currency", "https://en.wikipedia.org/wiki/American_Revolutionary_War"],
      context: "Kongres Kontinental tidak punya hak memungut pajak, jadi ia membiayai perang melawan Inggris dengan mencetak uang kertas Continental. Jumlahnya membengkak dan Inggris sengaja memalsukannya, sehingga nilainya runtuh.",
      facts: [
        "Sekitar 240 juta dolar Continental dicetak selama perang.",
        "Sekitar 1780 nilainya tinggal sekitar seperempat puluh, sehingga lahir ungkapan 'not worth a Continental' (tak bernilai sepeser pun).",
        "Konstitusi Amerika kemudian melarang negara bagian menerbitkan uang kertas sendiri."
      ],
      effects: [
        ["Dolar Amerika lahir lewat Coinage Act", "Trauma uang Continental membuat dolar pertama Amerika dibuat dari perak dan emas, bukan kertas."]
      ]
    },
    {
      title: "Assignat, uang kertas Revolusi Prancis", checked: true, region: "eropa", field: "ekonomi",
      date: "1789-12-19", sources: ["https://en.wikipedia.org/wiki/Assignat"],
      context: "Pemerintah revolusi bangkrut, lalu menyita tanah Gereja dan menerbitkan assignat, surat berharga yang dijamin tanah itu. Assignat segera menjadi uang kertas, dicetak terus untuk membiayai perang, dan nilainya jatuh sekitar 99 persen.",
      facts: [
        "Tahun 1793 pemerintah menetapkan batas harga (Hukum Maksimum) dengan ancaman hukuman mati, dan gagal seperti dekret Diocletianus.",
        "Inggris ikut memalsukan assignat untuk melemahkan Prancis.",
        "Assignat dihapus pada 1796, digantikan mandat tanah yang juga cepat gagal."
      ],
      effects: [
        ["Napoleon mendirikan Banque de France", "Setelah kekacauan assignat, Napoleon membangun bank sentral untuk memulihkan kepercayaan pada uang."],
        ["Franc germinal", "Kegagalan uang kertas revolusi membuat Napoleon kembali ke franc logam yang kadarnya tetap."]
      ]
    },
    {
      title: "Franc germinal", checked: true, region: "eropa", field: "ekonomi",
      date: "1803-04-07", sources: ["https://en.wikipedia.org/wiki/French_franc"],
      who: ["Napoleon Bonaparte"],
      context: "Napoleon menetapkan franc setara 5 gram perak berkadar 90 persen, dengan rasio emas-perak tetap. Nilai franc ini bertahan lebih dari seabad, sampai Perang Dunia I.",
      facts: [
        "Nama germinal berasal dari bulan dalam kalender revolusi saat undang-undangnya disahkan.",
        "Belgia, Swiss, dan Italia kemudian memakai franc atau lira dengan standar yang sama.",
        "Nama franc masih dipakai Swiss dan belasan negara Afrika (franc CFA)."
      ],
      effects: [
        ["Uni Moneter Latin", "Standar franc germinal menjadi dasar koin bersama Prancis, Belgia, Italia, dan Swiss."],
        ["Franc CFA lahir", "Franc Prancis dipakai sebagai patokan uang koloni-koloninya di Afrika."]
      ]
    },
    {
      title: "Demam emas California", checked: true, region: "amerika", field: "ekonomi",
      date: "1848-01-24", sources: ["https://en.wikipedia.org/wiki/California_gold_rush"],
      context: "Emas ditemukan di Sutter's Mill, California. Sekitar 300 ribu orang dari seluruh dunia berdatangan. Bersama demam emas Australia (1851), pasokan emas dunia melonjak, cukup untuk membuat banyak negara berani mengikat uangnya ke emas.",
      facts: [
        "San Francisco tumbuh dari sekitar seribu penduduk menjadi puluhan ribu dalam dua tahun.",
        "Pendatang Tiongkok menyebut California 'Gunung Emas'.",
        "Banjir emas baru sempat menaikkan harga barang di Eropa."
      ],
      effects: [
        ["Uni Moneter Latin", "Banjir emas California dan Australia mengacaukan rasio emas-perak, sehingga negara-negara Eropa perlu aturan koin bersama."],
        ["Jerman beralih ke standar emas", "Pasokan emas yang melimpah membuat standar emas menjadi pilihan masuk akal bagi negara besar."]
      ]
    },
    {
      title: "Bank of England memonopoli uang kertas", checked: true, region: "eropa", field: "ekonomi",
      date: "1844-07-19", sources: ["https://en.wikipedia.org/wiki/Bank_Charter_Act_1844"],
      context: "Setelah beberapa kali krisis karena bank-bank daerah mencetak uang kertas berlebihan, Inggris mengesahkan Bank Charter Act. Hanya Bank of England yang boleh menerbitkan uang kertas baru, dan sebagian besar harus dijamin emas.",
      facts: [
        "Hak bank swasta menerbitkan uang kertas di Inggris dan Wales dihapus bertahap; yang terakhir berhenti pada 1921.",
        "Bank-bank di Skotlandia dan Irlandia Utara sampai sekarang masih boleh menerbitkan uang kertas sendiri.",
        "Aturan jaminan emas beberapa kali harus ditangguhkan saat panik bank."
      ],
      effects: [
        ["Bank sentral Amerika (The Fed) dibentuk", "Model bank sentral pemegang monopoli uang kertas ditiru negara-negara lain, termasuk Amerika."]
      ]
    },
    {
      title: "Uni Moneter Latin", checked: true, region: "eropa", field: "ekonomi",
      date: "1865-12-23", sources: ["https://en.wikipedia.org/wiki/Latin_Monetary_Union"],
      context: "Prancis, Belgia, Italia, dan Swiss sepakat mencetak koin emas dan perak dengan berat dan kadar yang sama, sehingga bisa saling dipakai. Yunani bergabung pada 1868. Uni ini sering disebut cikal bakal euro.",
      facts: [
        "Negara Kepausan dan Yunani mencetak koin berkadar lebih rendah, sehingga merusak kepercayaan anggota lain.",
        "Jatuhnya harga perak sejak 1870-an membuat sistem dua logam ini goyah.",
        "Perang Dunia I menghentikan kerja samanya, dan uni ini resmi bubar pada 1927."
      ],
      effects: [
        ["Euro diluncurkan", "Pelajaran Uni Moneter Latin: mata uang bersama tanpa disiplin bersama mudah rusak, sehingga euro dibangun dengan bank sentral tunggal."]
      ]
    },
    {
      title: "Yen lahir", checked: true, region: "asia", field: "ekonomi",
      date: "1871-06-27", sources: ["https://en.wikipedia.org/wiki/Japanese_yen"],
      context: "Pemerintah Meiji mengganti uang-uang kertas milik tiap wilayah feodal dengan satu mata uang desimal bernama yen. Percetakan uang di Osaka dibangun dengan mesin Inggris.",
      facts: [
        "Yen, yuan, dan won berasal dari huruf yang sama yang berarti 'bundar', merujuk pada koin perak dolar Meksiko dan Spanyol.",
        "Bank of Japan didirikan pada 1882.",
        "Jepang masuk standar emas pada 1897, sebagian dibiayai ganti rugi perang dari Tiongkok."
      ],
      effects: [
        ["Uang pendudukan Jepang beredar", "Jepang yang sudah menjadi kekuatan industri mencetak uang pendudukan untuk wilayah taklukannya, termasuk Hindia Belanda."]
      ]
    },
    {
      title: "Pidato Salib Emas", checked: true, region: "amerika", field: "politik",
      date: "1896-07-09", sources: ["https://en.wikipedia.org/wiki/Cross_of_Gold_speech"],
      context: "Petani Amerika yang terjerat utang menderita karena harga terus turun di bawah standar emas. Mereka ingin perak juga dicetak jadi uang agar uang lebih banyak. Calon presiden William Jennings Bryan berseru: 'Kalian tidak boleh menyalibkan umat manusia di atas salib emas.'",
      facts: [
        "Bryan kalah dari William McKinley, dan Amerika resmi mengukuhkan standar emas pada 1900.",
        "Penurunan harga (deflasi) 1870–1890-an membuat utang terasa makin berat bagi petani.",
        "Temuan emas baru di Afrika Selatan dan Alaska kemudian menambah pasokan uang dan meredakan perdebatan."
      ],
      effects: [
        ["Panik 1907 dan J. P. Morgan", "Sistem emas yang kaku tanpa bank sentral membuat Amerika rawan panik bank."]
      ]
    },
    {
      title: "Roosevelt melarang warga menyimpan emas", checked: true, region: "amerika", field: "politik",
      date: "1933-04-05", sources: ["https://en.wikipedia.org/wiki/Executive_Order_6102", "https://en.wikipedia.org/wiki/Gold_Reserve_Act"],
      context: "Di tengah Great Depression, bank-bank ambruk dan orang menimbun emas. Presiden Franklin Roosevelt memerintahkan warga menyerahkan emas ke pemerintah dengan harga 20,67 dolar per ons. Setahun kemudian harga emas dinaikkan menjadi 35 dolar, artinya dolar didevaluasi sekitar 41 persen.",
      facts: [
        "Larangan memiliki emas batangan bagi warga Amerika berlaku sampai 1974.",
        "Emas yang terkumpul disimpan di Fort Knox, yang dibangun pada 1936.",
        "Harga 35 dolar per ons kemudian menjadi patokan sistem Bretton Woods."
      ],
      effects: [
        ["Konferensi Bretton Woods", "Harga emas 35 dolar per ons yang ditetapkan Roosevelt menjadi jangkar seluruh sistem kurs dunia sesudah perang."]
      ]
    },
    {
      title: "Franc CFA lahir", checked: true, region: "dunia", field: "ekonomi",
      date: "1945-12-26", sources: ["https://en.wikipedia.org/wiki/CFA_franc"],
      context: "Saat meratifikasi Bretton Woods, Prancis membuat franc khusus untuk koloni-koloninya di Afrika, franc CFA, yang dipatok ke franc Prancis. Setelah merdeka, belasan negara Afrika tetap memakainya.",
      facts: [
        "Selama puluhan tahun negara anggota wajib menyimpan separuh cadangan devisanya di Kementerian Keuangan Prancis.",
        "Pada 12 Januari 1994 franc CFA didevaluasi 50 persen dalam semalam.",
        "Sejak 1999 franc CFA dipatok ke euro; kritikus menyebutnya sisa penjajahan."
      ],
      effects: [
        ["Euro diluncurkan", "Ketika Prancis beralih ke euro, franc CFA ikut dipatok ke euro."]
      ]
    },
    {
      title: "Hiperinflasi Hungaria", checked: true, region: "eropa", field: "ekonomi",
      date: "1946-07", note: "puncaknya Juli 1946", sources: ["https://en.wikipedia.org/wiki/Hungarian_pengő"],
      context: "Perang Dunia II menghancurkan sebagian besar industri dan jembatan Hongaria, dan negara itu harus membayar ganti rugi perang. Pemerintah mencetak uang pengő tanpa henti. Pada puncaknya harga naik dua kali lipat sekitar setiap 15 jam, hiperinflasi terparah yang pernah tercatat.",
      facts: [
        "Uang kertas terbesarnya bernilai 100 juta triliun (10 pangkat 20) pengő.",
        "Forint diperkenalkan pada 1 Agustus 1946; satu forint setara 4 × 10 pangkat 29 pengő lama, yaitu angka 4 diikuti 29 nol.",
        "Uang kertas lama dibuang ke jalan dan disapu seperti sampah."
      ],
      effects: [
        ["Hiperinflasi Zimbabwe", "Rekor hiperinflasi Hongaria menjadi pembanding ketika Zimbabwe mengalami kehancuran serupa enam dekade kemudian."]
      ]
    },
    {
      title: "Uang NICA beredar di Jawa", checked: true, region: "indonesia", field: "ekonomi",
      date: "1946-03-06", sources: ["https://en.wikipedia.org/wiki/History_of_the_Indonesian_rupiah", "https://en.wikipedia.org/wiki/Netherlands_Indies_Civil_Administration"],
      context: "Setelah Jepang kalah, Sekutu dan Belanda membawa uang NICA (gulden bertanggal 1943) ke wilayah yang mereka kuasai. Sukarno menyatakan uang NICA tidak sah sejak 2 Oktober 1945. Uang menjadi senjata: memakai uang NICA berarti mengakui kekuasaan Belanda.",
      facts: [
        "Uang NICA mulai diedarkan di Papua sejak 1944, lalu di Maluku dan Kalimantan.",
        "Di Jawa, uang NICA resmi diedarkan 6 Maret 1946, dengan uang Jepang ditukar 33 banding 1.",
        "Rakyat di Jawa tetap lebih percaya uang Jepang; Juni 1946 nilai uang NICA di pasar gelap anjlok."
      ],
      effects: [
        ["Oeang Republik Indonesia (ORI) diterbitkan", "Masuknya uang NICA ke Jawa dianggap serangan, sehingga Republik mempercepat pencetakan uangnya sendiri."]
      ]
    },
    {
      title: "ORIDA, uang daerah Republik", checked: true, region: "indonesia", field: "politik",
      date: "1947-08-26", sources: ["https://en.wikipedia.org/wiki/History_of_the_Indonesian_rupiah"],
      context: "Blokade Belanda memutus hubungan antardaerah, sehingga ORI dari Yogyakarta sulit sampai ke Sumatra dan daerah lain. Pemerintah mengizinkan daerah mencetak uang sendiri, disebut ORIDA (Oeang Republik Indonesia Daerah), untuk menggantikan uang Jepang dan menolak uang NICA.",
      facts: [
        "Lebih dari 30 kota dan kabupaten di Sumatra dan sekitar selusin di Jawa mencetak uang sendiri, dimulai dari Banten pada Desember 1947.",
        "Di Bukittinggi, pencetakan uang daerah dikendalikan kalangan militer.",
        "Pencetakan yang longgar membuat jumlah uang membengkak dan harga melonjak."
      ],
      effects: [
        ["Gunting Sjafruddin", "Uang yang terlalu banyak dan bermacam-macam, termasuk ORIDA, harus ditertibkan setelah pengakuan kedaulatan."]
      ]
    },
    {
      title: "Mark Jerman lahir dan Blokade Berlin", checked: true, region: "eropa", field: "ekonomi",
      date: "1948-06-20", sources: ["https://en.wikipedia.org/wiki/Deutsche_Mark", "https://en.wikipedia.org/wiki/Berlin_Blockade"],
      context: "Di Jerman Barat, uang Reichsmark sudah tak bernilai dan rokok menjadi alat tukar. Sekutu Barat menerbitkan Deutsche Mark, dan Ludwig Erhard sekaligus mencabut kontrol harga. Toko-toko yang kosong mendadak penuh barang. Uni Soviet membalas dengan memblokade Berlin Barat.",
      facts: [
        "Blokade dimulai 24 Juni 1948; Sekutu memasok Berlin lewat jembatan udara selama hampir setahun.",
        "Bundesbank (1957) terkenal sangat anti-inflasi, warisan trauma 1923.",
        "Saat euro lahir, satu euro ditetapkan setara 1,95583 mark."
      ],
      effects: [
        ["Euro diluncurkan", "Disiplin mark Jerman menjadi model euro; Jerman mau melepas mark asal bank sentral Eropa sekuat Bundesbank."]
      ]
    },
    {
      title: "Yuan emas Kuomintang runtuh", checked: true, region: "asia", field: "ekonomi",
      date: "1948-08-19", sources: ["https://en.wikipedia.org/wiki/Gold_yuan"],
      context: "Pemerintah Nasionalis (Kuomintang) mengganti uang lama dengan yuan emas, satu banding tiga juta, dan memaksa warga menyerahkan emas, perak, dan dolar. Uang baru itu dicetak jauh melebihi batasnya dan kehilangan hampir seluruh nilainya dalam kurang dari setahun.",
      facts: [
        "Chiang Ching-kuo, putra Chiang Kai-shek, mencoba membekukan harga di Shanghai dengan tangan besi, dan gagal.",
        "Kelas menengah kota yang menukar emasnya kehilangan tabungan, sehingga dukungan pada Kuomintang runtuh.",
        "Kuomintang sempat memindahkan cadangan emas negara ke Taiwan."
      ],
      effects: [
        ["Renminbi diterbitkan", "Runtuhnya yuan emas membuat uang Partai Komunis yang lebih stabil diterima di wilayah yang direbutnya."],
        ["Republik Rakyat Tiongkok berdiri", "Hiperinflasi menghancurkan kepercayaan rakyat kota pada Kuomintang dan mempercepat kemenangan komunis."]
      ]
    },
    {
      title: "Renminbi diterbitkan", checked: true, region: "asia", field: "ekonomi",
      date: "1948-12-01", sources: ["https://en.wikipedia.org/wiki/Renminbi"],
      who: ["Mao Zedong"],
      context: "Bank Rakyat Tiongkok didirikan dan menerbitkan renminbi ('uang rakyat') di wilayah yang dikuasai komunis. Setelah menang, renminbi menjadi mata uang nasional, dengan kontrol ketat atas keluar-masuknya uang.",
      facts: [
        "Satuannya yuan; pada 1955 satu yuan baru setara 10.000 yuan lama.",
        "Sampai sekarang renminbi tidak bebas ditukar untuk investasi lintas negara.",
        "Wajah Mao Zedong menghiasi semua uang kertas seri renminbi sekarang."
      ],
      effects: [
        ["Yuan masuk keranjang SDR IMF", "Tujuh dekade kemudian renminbi diakui IMF sebagai salah satu mata uang cadangan dunia."]
      ]
    },
    {
      title: "Rupiah khusus Riau dan Irian Barat", checked: true, region: "indonesia", field: "ekonomi",
      date: "1963-10-15", sources: ["https://en.wikipedia.org/wiki/Riau_rupiah", "https://en.wikipedia.org/wiki/West_Irian_rupiah"],
      context: "Kepulauan Riau secara ekonomi lebih dekat ke Singapura dan memakai dolar Malaya. Di tengah Konfrontasi, Indonesia menggantinya dengan rupiah Riau. Irian Barat yang baru diserahkan Belanda juga diberi rupiah sendiri menggantikan gulden Belanda.",
      facts: [
        "Rupiah Irian Barat beredar sejak Mei 1963 sampai 1971.",
        "Rupiah Riau dihapus pada 1 Juli 1964 dan ditukar 1 banding 14,7 rupiah biasa.",
        "Nilai rupiah Riau jauh lebih tinggi karena rupiah di daratan sudah digerus inflasi."
      ],
      effects: [
        ["Redenominasi rupiah 1965", "Selisih nilai 14,7 kali menunjukkan parahnya inflasi rupiah di daratan; setahun kemudian tiga nol rupiah dicoret."]
      ]
    },
    {
      title: "SDR diciptakan IMF", checked: true, region: "dunia", field: "ekonomi",
      date: "1969-07-28", sources: ["https://en.wikipedia.org/wiki/Special_drawing_rights"],
      context: "Dunia butuh makin banyak dolar untuk berdagang, tapi makin banyak dolar beredar, makin kecil kemungkinan Amerika sanggup menukarnya dengan emas (dilema Triffin). IMF menciptakan SDR, aset cadangan berupa keranjang mata uang, sebagai tambahan.",
      facts: [
        "Keranjang SDR kini berisi dolar Amerika, euro, yuan, yen, dan pound.",
        "Saat pandemi 2021 IMF membagikan SDR senilai sekitar 650 miliar dolar; Indonesia kebagian sekitar 6,3 miliar dolar.",
        "Hanya pemerintah dan lembaga internasional yang bisa memegang SDR."
      ],
      effects: [
        ["Nixon menghentikan konversi dolar ke emas", "SDR tidak cukup menahan beban dolar; dua tahun kemudian Amerika berhenti menukar dolar dengan emas."],
        ["Yuan masuk keranjang SDR IMF", "Keranjang SDR menjadi tanda pengakuan resmi sebuah mata uang cadangan."]
      ]
    },
    {
      title: "Inggris beralih ke mata uang desimal", checked: true, region: "eropa", field: "ekonomi",
      date: "1971-02-15", sources: ["https://en.wikipedia.org/wiki/Decimal_Day"],
      context: "Pada Hari Desimal, Inggris meninggalkan sistem 240 penny per pound warisan Karel Agung. Sejak itu satu pound sama dengan 100 penny baru.",
      facts: [
        "Sebelumnya satu shilling berisi 12 penny dan satu pound 20 shilling.",
        "Masyarakat diberi masa transisi; koin lama tertentu tetap sah beberapa tahun.",
        "Irlandia juga beralih ke desimal pada hari yang sama."
      ]
    },
    {
      title: "Devaluasi rupiah 1971", checked: true, region: "indonesia", field: "ekonomi",
      date: "1971-08-23", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah"],
      context: "Delapan hari setelah Nixon memutus dolar dari emas, Indonesia menurunkan nilai rupiah dari Rp378 menjadi Rp415 per dolar. Kurs itu dipertahankan tujuh tahun.",
      facts: [
        "Inflasi sudah turun ke satu digit pada 1970 setelah program stabilisasi para ekonom Orde Baru.",
        "Boom minyak setelah 1973 membanjiri Indonesia dengan dolar, sehingga rupiah lama-lama terlalu mahal untuk ekspor nonmigas.",
        "Kurs tetap ini baru diubah lewat Kenop 15 pada 1978."
      ],
      effects: [
        ["Devaluasi Kenop 15", "Kurs Rp415 yang dipertahankan terlalu lama membuat ekspor nonmigas kalah bersaing, sehingga rupiah didevaluasi besar-besaran."]
      ]
    },
    {
      title: "Era kurs mengambang dimulai", checked: true, region: "dunia", field: "ekonomi",
      date: "1973-03", note: "Maret 1973", sources: ["https://en.wikipedia.org/wiki/Smithsonian_Agreement", "https://en.wikipedia.org/wiki/Floating_exchange_rate"],
      context: "Setelah Nixon menutup jendela emas, negara-negara kaya mencoba kurs tetap baru lewat Perjanjian Smithsonian (Desember 1971). Upaya itu gagal. Pada Maret 1973 mata uang utama dunia dibiarkan mengambang, ditentukan pasar.",
      facts: [
        "Kesepakatan Jamaika (1976) meresmikan bahwa tiap negara bebas memilih sistem kursnya.",
        "Perdagangan valuta asing meledak menjadi pasar terbesar di dunia.",
        "Sejak itu, dolar tidak lagi dijamin apa pun kecuali kepercayaan pada Amerika."
      ],
      effects: [
        ["Embargo minyak 1973", "Dolar yang melemah setelah dilepas menggerus pendapatan negara minyak yang dibayar dalam dolar, salah satu latar lonjakan harga minyak."],
        ["Plaza Accord", "Di era kurs mengambang, dolar bisa terlalu kuat, sehingga negara-negara besar sepakat melemahkannya bersama-sama."]
      ]
    },
    {
      title: "Hong Kong mematok dolarnya ke dolar Amerika", checked: true, region: "asia", field: "ekonomi",
      date: "1983-10-17", sources: ["https://en.wikipedia.org/wiki/Hong_Kong_dollar"],
      context: "Perundingan Inggris dan Tiongkok soal masa depan Hong Kong membuat warga panik dan dolar Hong Kong anjlok. Pemerintah memasang currency board: dolar Hong Kong dipatok 7,80 per dolar Amerika dan setiap lembar uang dijamin cadangan dolar.",
      facts: [
        "Pada 'Sabtu Hitam' 24 September 1983 dolar Hong Kong sempat jatuh sampai sekitar 9,6 per dolar Amerika.",
        "Patokan itu bertahan melewati krisis 1997–1998, saat otoritas moneter Hong Kong sampai memborong saham untuk melawan spekulan.",
        "Sejak 2005 kurs dibiarkan bergerak dalam pita 7,75–7,85."
      ],
      effects: [
        ["Argentina mematok peso ke dolar", "Keberhasilan Hong Kong menginspirasi negara lain mencoba currency board untuk mematikan inflasi."],
        ["Soeharto melirik currency board", "Hong Kong menjadi contoh yang diajukan penasihat Soeharto untuk menyelamatkan rupiah."]
      ]
    },
    {
      title: "Argentina mematok peso ke dolar", checked: true, region: "amerika", field: "ekonomi",
      date: "1991-04-01", sources: ["https://en.wikipedia.org/wiki/Convertibility_plan"],
      context: "Setelah hiperinflasi 1989–1990, Menteri Ekonomi Domingo Cavallo mengikat peso satu banding satu dengan dolar, dijamin cadangan devisa. Inflasi turun dari ribuan persen ke satu digit dalam beberapa tahun.",
      facts: [
        "Inflasi Argentina tahun 1989 lebih dari 3.000 persen.",
        "Bank sentral tak boleh lagi mencetak peso tanpa dolar sebagai jaminannya.",
        "Kelemahannya: Argentina tak bisa melemahkan peso saat Brasil mendevaluasi mata uangnya pada 1999."
      ],
      effects: [
        ["Argentina gagal bayar utang", "Patokan yang kaku membuat ekspor mahal dan utang dolar menumpuk, sampai sistemnya jebol pada akhir 2001."]
      ]
    },
    {
      title: "Soeharto melirik currency board", checked: true, region: "indonesia", field: "politik",
      date: "1998-02-10", note: "Februari 1998", sources: ["https://en.wikipedia.org/wiki/Steve_Hanke", "https://en.wikipedia.org/wiki/Currency_board"],
      who: ["Soeharto"],
      context: "Saat rupiah sudah di atas Rp10.000 per dolar, Soeharto mengundang ekonom Amerika Steve Hanke dan mempertimbangkan currency board yang mematok rupiah di kisaran Rp5.000-an. IMF, Amerika, dan negara donor menentang keras dan mengancam menahan bantuan.",
      facts: [
        "Para pengkritik khawatir patokan itu dipakai orang dekat penguasa untuk menukar rupiah ke dolar dengan harga murah sebelum jebol.",
        "Cadangan devisa Indonesia dinilai tidak cukup untuk menjamin seluruh rupiah.",
        "Rencana itu ditinggalkan pada Maret 1998."
      ],
      effects: [
        ["Soeharto lengser", "Perselisihan dengan IMF soal currency board memperdalam krisis kepercayaan beberapa bulan sebelum Soeharto mundur."]
      ]
    },
    {
      title: "Pecahan Rp100.000 pertama diterbitkan", checked: true, region: "indonesia", field: "ekonomi",
      date: "1999", sources: ["https://en.wikipedia.org/wiki/Banknotes_of_the_Indonesian_rupiah"],
      context: "Inflasi 1998 mencapai 77,6 persen, sehingga harga barang naik berlipat dan pecahan terbesar Rp50.000 tak lagi cukup. Bank Indonesia menerbitkan uang Rp100.000 bergambar Sukarno dan Hatta, pertama kali dari bahan plastik (polimer) untuk peredaran umum.",
      facts: [
        "Sebelumnya, Rp50.000 bergambar Soeharto tersenyum (1993) diterbitkan untuk memperingati 25 tahun pembangunan.",
        "Bahan polimer lebih awet dan lebih sulit dipalsukan.",
        "Seri Rp100.000 berikutnya (2004) kembali memakai kertas."
      ]
    },
    {
      title: "Ekuador memakai dolar Amerika", checked: true, region: "amerika", field: "ekonomi",
      date: "2000-01-09", sources: ["https://en.wikipedia.org/wiki/Dollarization", "https://en.wikipedia.org/wiki/Ecuadorian_sucre"],
      context: "Krisis bank 1998–1999 membuat mata uang sucre kehilangan sebagian besar nilainya. Presiden Jamil Mahuad mengumumkan Ekuador akan memakai dolar Amerika, 25.000 sucre per dolar. Ia digulingkan dua minggu kemudian, tapi penggantinya meneruskan dolarisasi.",
      facts: [
        "Inflasi turun drastis setelah dolar dipakai.",
        "El Salvador memakai dolar sejak 2001; Panama sudah sejak 1904.",
        "Harganya: negara tak bisa lagi mencetak uang atau menurunkan bunga sendiri saat krisis."
      ],
      effects: [
        ["El Salvador menjadikan bitcoin alat bayar sah", "Negara yang tak punya mata uang sendiri, seperti El Salvador, paling tergoda mencoba uang alternatif."]
      ]
    },
    {
      title: "Uang kertas dan koin euro beredar", checked: true, region: "eropa", field: "ekonomi",
      date: "2002-01-01", sources: ["https://en.wikipedia.org/wiki/Euro_banknotes"],
      context: "Tiga tahun setelah euro lahir sebagai mata uang di atas kertas, uang kertas dan koinnya mulai beredar di 12 negara. Mark, franc, lira, gulden, dan drakhma hilang dari dompet dalam beberapa minggu, pergantian uang tunai terbesar dalam sejarah.",
      facts: [
        "Drakhma Yunani, nama uang yang dipakai sejak zaman kuno, ikut berakhir.",
        "Jumlah negara pemakai euro bertambah; Bulgaria bergabung pada 2026.",
        "Uang kertas euro sengaja bergambar jembatan dan gerbang khayalan agar tidak memihak negara mana pun."
      ],
      effects: [
        ["Krisis utang Yunani", "Dengan euro, Yunani bisa meminjam semurah Jerman tapi tidak bisa lagi melemahkan mata uangnya sendiri saat krisis."]
      ]
    },
    {
      title: "Bitcoin dipakai membeli pizza", checked: true, region: "amerika", field: "ekonomi",
      date: "2010-05-22", sources: ["https://en.wikipedia.org/wiki/History_of_bitcoin"],
      context: "Programmer Laszlo Hanyecz membayar 10.000 bitcoin untuk dua pizza, pembelian barang nyata pertama yang tercatat dengan bitcoin. Saat itu nilainya sekitar 41 dolar.",
      facts: [
        "Tanggal 22 Mei kini dirayakan komunitas kripto sebagai Bitcoin Pizza Day.",
        "Dengan harga bitcoin 100 ribu dolar, dua pizza itu setara satu miliar dolar.",
        "Kisah ini sering dipakai untuk menjelaskan betapa liarnya naik-turun nilai bitcoin."
      ],
      effects: [
        ["Tether (USDT) lahir", "Harga bitcoin yang naik-turun liar membuat pedagang kripto butuh 'dolar digital' yang nilainya stabil."]
      ]
    },
    {
      title: "UU Mata Uang 2011", checked: true, region: "indonesia", field: "politik",
      date: "2011-06-28", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah"],
      context: "Banyak transaksi di dalam negeri, seperti sewa kantor, tarif pelabuhan, dan hotel, memakai dolar. UU Mata Uang mewajibkan rupiah untuk transaksi di wilayah Indonesia, dengan sejumlah pengecualian seperti perdagangan internasional. Bank Indonesia mempertegasnya pada 2015.",
      facts: [
        "Menolak rupiah yang sah bisa dipidana penjara dan denda.",
        "Peraturan BI 2015 mewajibkan harga barang dan jasa dicantumkan dalam rupiah mulai 1 Juli 2015.",
        "Tujuannya mengurangi permintaan dolar di dalam negeri yang ikut menekan rupiah."
      ],
      effects: [
        ["Indonesia memulai transaksi mata uang lokal", "Setelah membatasi dolar di dalam negeri, Bank Indonesia mengurangi ketergantungan dolar dalam perdagangan dengan negara tetangga."]
      ]
    },
    {
      title: "Draghi berjanji menyelamatkan euro", checked: true, region: "eropa", field: "ekonomi",
      date: "2012-07-26", sources: ["https://en.wikipedia.org/wiki/Mario_Draghi", "https://en.wikipedia.org/wiki/European_debt_crisis"],
      context: "Di puncak krisis utang zona euro, pasar bertaruh euro akan pecah dan bunga utang Spanyol serta Italia melonjak. Presiden Bank Sentral Eropa Mario Draghi berkata di London: 'ECB siap melakukan apa pun yang diperlukan untuk menyelamatkan euro. Percayalah, itu akan cukup.'",
      facts: [
        "Bunga obligasi negara-negara bermasalah turun tajam hanya karena kalimat itu, bahkan sebelum ECB membeli apa pun.",
        "Program pembelian obligasi (OMT) diumumkan September 2012 tapi tak pernah benar-benar dipakai.",
        "Contoh betapa kuatnya kepercayaan pada bank sentral dalam menjaga mata uang."
      ],
      effects: [
        ["Swiss melepas batas kurs franc", "Euro yang terus dilemahkan kebijakan ECB membuat Swiss makin mahal mempertahankan batas kurs francnya."]
      ]
    },
    {
      title: "Tether (USDT) lahir", checked: true, region: "dunia", field: "ekonomi",
      date: "2014", note: "2014", sources: ["https://en.wikipedia.org/wiki/Tether_(cryptocurrency)"],
      context: "Tether meluncurkan token kripto yang diklaim dijamin satu banding satu oleh dolar, stablecoin besar pertama. Pedagang kripto bisa 'memarkir' uang dalam dolar digital tanpa lewat bank.",
      facts: [
        "Tether lama dipersoalkan soal isi cadangannya, dan membayar denda di New York pada 2021.",
        "USDT menjadi stablecoin terbesar, bernilai lebih dari 100 miliar dolar.",
        "Untuk menjamin tokennya, Tether menjadi salah satu pemegang surat utang pemerintah Amerika yang besar."
      ],
      effects: [
        ["Facebook mengumumkan Libra", "Keberhasilan stablecoin mendorong raksasa teknologi ingin membuat uang digitalnya sendiri."],
        ["UU GENIUS mengatur stablecoin", "Stablecoin yang tumbuh tanpa aturan akhirnya diatur Amerika, dengan kewajiban cadangan dolar penuh."]
      ]
    },
    {
      title: "Swiss melepas batas kurs franc", checked: true, region: "eropa", field: "ekonomi",
      date: "2015-01-15", sources: ["https://en.wikipedia.org/wiki/Swiss_franc"],
      context: "Franc Swiss dianggap tempat berlindung saat krisis, sehingga terlalu kuat dan menyusahkan eksportir Swiss. Sejak 2011 bank sentral Swiss menahan franc di 1,20 per euro. Pada 15 Januari 2015 batas itu dicabut mendadak, dan franc melonjak sekitar 30 persen dalam hitungan menit.",
      facts: [
        "Beberapa broker valas langsung bangkrut.",
        "Bank sentral Swiss sudah membeli euro dalam jumlah raksasa untuk mempertahankan batas itu.",
        "Pelajarannya: patokan kurs bisa dicabut kapan saja, dan janji bank sentral ada batasnya."
      ]
    },
    {
      title: "Yuan masuk keranjang SDR IMF", checked: true, region: "asia", field: "ekonomi",
      date: "2016-10-01", sources: ["https://en.wikipedia.org/wiki/Renminbi", "https://en.wikipedia.org/wiki/Special_drawing_rights"],
      context: "Setelah Tiongkok mendevaluasi yuan secara mendadak pada Agustus 2015 dan membuat pasar dunia panik, IMF tetap memasukkan yuan ke keranjang SDR pada Oktober 2016, bersama dolar, euro, yen, dan pound.",
      facts: [
        "Bobot yuan di keranjang SDR sekitar 11 persen.",
        "Meski begitu, porsi yuan dalam cadangan devisa dunia masih hanya beberapa persen; dolar sekitar 58 persen.",
        "Tiongkok membangun sistem pembayaran lintas negara sendiri (CIPS) sejak 2015."
      ],
      effects: [
        ["Tiongkok menguji yuan digital", "Tiongkok terus memperluas peran yuan, kini lewat uang digital bank sentral."],
        ["Indonesia memulai transaksi mata uang lokal", "Yuan yang makin diakui memudahkan Indonesia berdagang dengan Tiongkok tanpa dolar."]
      ]
    },
    {
      title: "India menarik 86 persen uang tunainya", checked: true, region: "asia", field: "politik",
      date: "2016-11-08", sources: ["https://en.wikipedia.org/wiki/2016_Indian_banknote_demonetisation"],
      context: "Perdana Menteri Narendra Modi mengumumkan bahwa uang kertas 500 dan 1.000 rupee tidak berlaku mulai tengah malam. Tujuannya memberantas uang hitam dan uang palsu. Antrean panjang di bank terjadi berminggu-minggu.",
      facts: [
        "Kedua pecahan itu mencakup sekitar 86 persen uang tunai yang beredar.",
        "Menurut bank sentral India, sekitar 99 persen uang yang ditarik kembali masuk ke bank, sehingga klaim membasmi uang hitam dipertanyakan.",
        "Pembayaran digital India (UPI) melonjak setelahnya."
      ]
    },
    {
      title: "Indonesia memulai transaksi mata uang lokal", checked: true, region: "indonesia", field: "ekonomi",
      date: "2018-01-02", sources: ["https://www.bi.go.id/id/fungsi-utama/moneter/local-currency-transaction/default.aspx"],
      context: "Bank Indonesia bersama bank sentral Thailand dan Malaysia memungkinkan perdagangan dibayar langsung dalam rupiah, baht, atau ringgit tanpa lewat dolar. Kerja sama ini kemudian diperluas ke Jepang, Tiongkok, dan Korea Selatan.",
      facts: [
        "Awalnya disebut Local Currency Settlement (LCS), kini Local Currency Transaction (LCT).",
        "Pedagang tak perlu menukar rupiah ke dolar lalu ke mata uang mitra, sehingga ongkos dan risiko kurs berkurang.",
        "Ini bagian dari upaya banyak negara mengurangi ketergantungan pada dolar."
      ],
      effects: [
        ["Indonesia bergabung dengan BRICS", "Upaya mengurangi ketergantungan dolar sejalan dengan agenda BRICS."]
      ]
    },
    {
      title: "Krisis lira Turki", checked: true, region: "asia", field: "ekonomi",
      date: "2018-08-10", sources: ["https://en.wikipedia.org/wiki/Turkish_currency_and_debt_crisis,_2018"],
      context: "Presiden Erdoğan menekan bank sentral agar tidak menaikkan bunga, dengan keyakinan bunga tinggi justru menyebabkan inflasi. Perusahaan Turki punya banyak utang dolar. Saat Amerika menggandakan tarif baja Turki, lira jatuh tajam.",
      facts: [
        "Lira sempat kehilangan sekitar 40 persen nilainya terhadap dolar sepanjang 2018.",
        "Inflasi Turki mencapai sekitar 85 persen pada Oktober 2022.",
        "Turki baru menaikkan bunga besar-besaran setelah pemilu 2023."
      ]
    },
    {
      title: "Venezuela mencoret lima nol", checked: true, region: "amerika", field: "ekonomi",
      date: "2018-08-20", sources: ["https://en.wikipedia.org/wiki/Hyperinflation_in_Venezuela"],
      context: "Harga minyak jatuh sejak 2014, padahal minyak hampir satu-satunya sumber devisa Venezuela. Ditambah kontrol harga dan pencetakan uang, terjadilah hiperinflasi. Pemerintah mencoret lima nol dari bolivar, dan pada 2021 mencoret enam nol lagi.",
      facts: [
        "Inflasi 2018 diperkirakan puluhan ribu persen.",
        "Mata uang kripto 'petro' buatan pemerintah gagal dan dihentikan.",
        "Jutaan warga Venezuela pindah ke luar negeri."
      ]
    },
    {
      title: "Facebook mengumumkan Libra", checked: true, region: "dunia", field: "ekonomi",
      date: "2019-06-18", sources: ["https://en.wikipedia.org/wiki/Diem_(digital_currency)"],
      context: "Facebook mengumumkan rencana stablecoin global bernama Libra untuk miliaran penggunanya. Bank sentral dan regulator di seluruh dunia khawatir perusahaan swasta mengambil alih peran mencetak uang. Mitra-mitranya mundur, dan proyek itu dijual pada 2022.",
      facts: [
        "Libra sempat diganti nama menjadi Diem pada 2020.",
        "Rencana awalnya, Libra dijamin keranjang mata uang dan surat utang pemerintah.",
        "Libra memicu bank-bank sentral mempercepat riset uang digital sendiri."
      ],
      effects: [
        ["Tiongkok menguji yuan digital", "Ancaman uang digital swasta seperti Libra membuat bank sentral, termasuk Tiongkok, mempercepat uang digital resmi."],
        ["UU GENIUS mengatur stablecoin", "Libra menyadarkan pembuat aturan bahwa stablecoin perlu diatur sebelum menjadi terlalu besar."]
      ]
    },
    {
      title: "Pound Lebanon runtuh", checked: true, region: "asia", field: "ekonomi",
      date: "2019-10-17", sources: ["https://en.wikipedia.org/wiki/Lebanese_liquidity_crisis"],
      context: "Selama lebih dari dua dekade pound Lebanon dipatok sekitar 1.500 per dolar. Bank sentral menjaganya dengan menarik simpanan dolar berbunga tinggi, skema yang dikritik mirip Ponzi. Saat dolar baru berhenti masuk, bank membekukan penarikan dolar dan pound runtuh lebih dari 90 persen.",
      facts: [
        "Penabung tak bisa mengambil dolarnya sendiri dari bank.",
        "Lebanon gagal bayar utang pada Maret 2020.",
        "Ledakan pelabuhan Beirut pada Agustus 2020 memperparah krisis."
      ]
    },
    {
      title: "Tiongkok menguji yuan digital", checked: true, region: "asia", field: "ekonomi",
      date: "2020-04", note: "April 2020", sources: ["https://en.wikipedia.org/wiki/Digital_renminbi"],
      context: "Bank sentral Tiongkok mulai menguji e-CNY, yuan digital yang diterbitkan langsung oleh bank sentral, di Shenzhen, Suzhou, Xiong'an, dan Chengdu. Pemerintah ingin menyaingi dominasi Alipay dan WeChat Pay serta mengantisipasi uang digital swasta.",
      facts: [
        "Warga diundi untuk mendapat 'angpau' yuan digital agar mau mencoba.",
        "Pengkritik khawatir uang digital bank sentral memudahkan negara memantau setiap transaksi.",
        "Puluhan bank sentral lain, termasuk Bank Indonesia, kemudian meneliti uang digital serupa."
      ],
      effects: [
        ["Proyek Garuda: rupiah digital", "Langkah Tiongkok mendorong Bank Indonesia menyiapkan rupiah digital sendiri."]
      ]
    },
    {
      title: "Bahama meluncurkan Sand Dollar", checked: true, region: "amerika", field: "ekonomi",
      date: "2020-10-20", sources: ["https://en.wikipedia.org/wiki/Central_bank_digital_currency"],
      context: "Bahama menjadi negara pertama yang meluncurkan uang digital bank sentral (CBDC) untuk seluruh warganya, bernama Sand Dollar. Negara kepulauan ini ingin warga di pulau-pulau terpencil bisa bertransaksi tanpa kantor bank.",
      facts: [
        "Satu Sand Dollar setara satu dolar Bahama, yang dipatok ke dolar Amerika.",
        "Pemakaiannya tumbuh lambat; sebagian besar warga tetap memakai tunai dan kartu.",
        "Nigeria menyusul dengan eNaira pada 2021."
      ],
      effects: [
        ["Proyek Garuda: rupiah digital", "Bahama membuktikan uang digital bank sentral bisa dijalankan, walau peminatnya belum banyak."]
      ]
    },
    {
      title: "El Salvador menjadikan bitcoin alat bayar sah", checked: true, region: "amerika", field: "politik",
      date: "2021-09-07", sources: ["https://en.wikipedia.org/wiki/Bitcoin_in_El_Salvador"],
      context: "Presiden Nayib Bukele menjadikan El Salvador negara pertama yang mewajibkan bitcoin diterima sebagai alat bayar, di samping dolar. Pemerintah membagikan dompet digital Chivo berisi bonus 30 dolar.",
      facts: [
        "Survei menunjukkan sebagian besar warga tidak memahami bitcoin dan menolak kebijakan itu.",
        "Pemakaian bitcoin untuk belanja sehari-hari tetap kecil.",
        "Demi pinjaman IMF, El Salvador mencabut status alat bayar wajib bitcoin pada awal 2025."
      ]
    },
    {
      title: "Terra-LUNA runtuh", checked: true, region: "dunia", field: "ekonomi",
      date: "2022-05-09", sources: ["https://en.wikipedia.org/wiki/Terra_(blockchain)", "https://en.wikipedia.org/wiki/Do_Kwon"],
      context: "UST adalah stablecoin 'algoritmik': nilainya dijaga satu dolar bukan dengan cadangan dolar, tapi lewat pertukaran dengan token LUNA. Saat UST lepas dari satu dolar, penjualan panik menghancurkan keduanya dalam beberapa hari.",
      facts: [
        "Platform Anchor menjanjikan yield sekitar 20 persen untuk simpanan UST, terlalu bagus untuk masuk akal.",
        "Puluhan miliar dolar nilai pasar lenyap dalam sekitar seminggu.",
        "Pendirinya, Do Kwon, ditangkap di Montenegro pada 2023 dan mengaku bersalah di pengadilan Amerika pada 2025."
      ],
      effects: [
        ["FTX bangkrut", "Runtuhnya Terra memicu kerugian beruntun di perusahaan kripto, yang ikut membuka lubang di FTX."],
        ["UU GENIUS mengatur stablecoin", "Kehancuran UST membuat aturan stablecoin mewajibkan cadangan nyata, bukan algoritma."]
      ]
    },
    {
      title: "Rusia meminta gas dibayar rubel", checked: true, region: "eropa", field: "politik",
      date: "2022-03-31", sources: ["https://en.wikipedia.org/wiki/Russian_ruble"],
      context: "Setelah cadangan devisanya dibekukan Barat, rubel anjlok. Rusia menaikkan bunga menjadi 20 persen, mewajibkan eksportir menjual sebagian besar dolarnya, dan menuntut pembeli gas dari negara 'tidak bersahabat' membayar dalam rubel. Dalam beberapa bulan rubel justru menguat tajam.",
      facts: [
        "Rubel sempat jatuh ke lebih dari 120 per dolar pada Maret 2022.",
        "Pada pertengahan 2022 rubel mencapai nilai terkuatnya dalam beberapa tahun, karena kontrol modal dan pendapatan energi yang melonjak.",
        "Contoh bahwa kontrol modal bisa menahan mata uang, dengan ongkos bagi kebebasan ekonomi."
      ]
    },
    {
      title: "FTX bangkrut", checked: true, region: "dunia", field: "ekonomi",
      date: "2022-11-11", sources: ["https://en.wikipedia.org/wiki/Bankruptcy_of_FTX", "https://en.wikipedia.org/wiki/Sam_Bankman-Fried"],
      context: "FTX, salah satu bursa kripto terbesar, ternyata memakai uang nasabah untuk perusahaan dagang saudaranya, Alameda Research. Setelah sebuah laporan membongkar keuangan Alameda, nasabah berebut menarik dana dan FTX ambruk dalam beberapa hari.",
      facts: [
        "Lubang keuangannya sekitar 8 miliar dolar.",
        "Pendirinya, Sam Bankman-Fried, divonis 25 tahun penjara pada 2024.",
        "Polanya sama dengan rush bank biasa, hanya tanpa penjaminan simpanan dan tanpa pengawasan."
      ],
      effects: [
        ["ETF Bitcoin disetujui di Amerika", "Setelah bursa kripto tanpa pengawasan runtuh, investor beralih ke produk bitcoin yang diawasi di bursa resmi."]
      ]
    },
    {
      title: "Proyek Garuda: rupiah digital", checked: true, region: "indonesia", field: "ekonomi",
      date: "2022-11-30", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah"],
      context: "Bank Indonesia menerbitkan buku putih Proyek Garuda tentang rupiah digital, uang digital yang diterbitkan langsung oleh bank sentral. Rencananya dimulai untuk transaksi antarbank, baru kemudian untuk masyarakat umum.",
      facts: [
        "Rupiah digital berbeda dari saldo e-wallet: ia kewajiban langsung Bank Indonesia, seperti uang kertas.",
        "Salah satu alasannya menjaga kedaulatan rupiah dari kripto dan stablecoin asing.",
        "Rupiah digital direncanakan bisa terhubung dengan QRIS dan sistem pembayaran lain."
      ]
    },
    {
      title: "Jepang mengakhiri suku bunga negatif", checked: true, region: "asia", field: "ekonomi",
      date: "2024-03-19", sources: ["https://en.wikipedia.org/wiki/Bank_of_Japan", "https://en.wikipedia.org/wiki/Japanese_yen"],
      context: "Setelah puluhan tahun melawan deflasi sejak gelembungnya pecah, Bank of Japan menaikkan bunga di atas nol untuk pertama kalinya sejak 2007. Selama bertahun-tahun investor meminjam yen murah untuk membeli aset di negara lain (carry trade).",
      facts: [
        "Yen sempat melemah ke sekitar 161 per dolar pada Juli 2024, terlemah sejak 1986.",
        "Kenaikan bunga berikutnya akhir Juli memicu penjualan besar; indeks Nikkei anjlok 12,4 persen pada 5 Agustus 2024.",
        "Guncangan itu ikut menggoyang stock market dan mata uang Asia, termasuk rupiah."
      ]
    },
    {
      title: "Zimbabwe meluncurkan ZiG", checked: true, region: "dunia", field: "ekonomi",
      date: "2024-04-05", sources: ["https://en.wikipedia.org/wiki/Zimbabwe_Gold"],
      context: "Setelah hiperinflasi 2008, Zimbabwe memakai dolar Amerika dan mata uang asing lain. Dolar Zimbabwe yang dihidupkan lagi pada 2019 kembali runtuh, sampai sekitar 30.000 per dolar Amerika. Pemerintah meluncurkan ZiG (Zimbabwe Gold) yang diklaim dijamin emas dan devisa.",
      facts: [
        "Saat itu sekitar empat perlima transaksi di Zimbabwe memakai dolar Amerika.",
        "ZiG didevaluasi sekitar 43 persen pada September 2024.",
        "Mata uang baru sulit dipercaya kalau mata uang sebelumnya berkali-kali gagal."
      ]
    },
    {
      title: "Redenominasi rupiah masuk rencana pemerintah", checked: true, region: "indonesia", field: "politik",
      date: "2025-11-10", note: "November 2025", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah", "https://en.tempo.co/read/2064420/why-the-rupiah-redenomination-proposal-is-being-pushed-by-bank-indonesia"],
      context: "RUU redenominasi, yang akan mencoret tiga nol dari rupiah tanpa mengurangi daya beli, masuk Program Legislasi Nasional 2025–2029. Rencana strategis Kementerian Keuangan menargetkan undang-undangnya rampung pada 2027.",
      facts: [
        "Rencana ini pertama diajukan pemerintah pada 2013 tapi ditunda karena ekonomi sedang tidak stabil.",
        "Bank Indonesia menyebut redenominasi menyederhanakan transaksi dan memperkuat kredibilitas rupiah.",
        "Ekonom mengingatkan risiko kebingungan dan penipuan saat uang lama dan baru beredar bersamaan."
      ]
    },
    {
      title: "Rupiah tembus Rp18.000", checked: true, region: "indonesia", field: "ekonomi",
      date: "2026-06-04", sources: ["https://en.wikipedia.org/wiki/Indonesian_rupiah", "https://www.aljazeera.com/economy/2026/6/4/indonesias-rupiah-falls-to-record-low-against-us-dollar", "https://www.malaymail.com/amp/news/money/2026/06/04/indonesian-rupiah-falls-to-record-low-above-18000-per-us-dollar-as-investors-fret-over-economy-and-central-bank-oversight/222489", "https://ekonomi.republika.co.id/berita/tg35xl423/rupiah-tembus-rp-18-000-per-dolar-as-terlemah-sepanjang-sejarah", "https://finansial.bisnis.com/read/20260605/11/1978586/utak-atik-mandat-bank-indonesia-yang-kian-diperluas-dari-amanat-reformasi", "https://www.cnnindonesia.com/ekonomi/20260618143411-78-1370442/bi-rate-naik-25-bps-lagi-jadi-575-persen-per-18-juni"],
      context: "Setelah melewati Rp17.000 pada April, rupiah menembus Rp18.000 per dolar, rekor terlemah sepanjang sejarah. Pemicunya lonjakan harga energi akibat perang di Timur Tengah yang melibatkan Iran, surplus dagang yang menyusut, kekhawatiran soal belanja negara, dan pada hari yang sama DPR mengesahkan revisi undang-undang yang memperluas pengawasan DPR atas Bank Indonesia.",
      facts: [
        "Bank Indonesia menaikkan bunga tiga kali dalam sebulan (Mei, rapat tambahan 9 Juni, dan 18 Juni) sampai 5,75 persen.",
        "Sejak 2 Juni 2026, pembelian dolar tunai tanpa keperluan jelas dibatasi 25 ribu dolar per orang per bulan."
      ],
      effects: [
        ["Perry Warjiyo mundur dari Bank Indonesia", "Tekanan rupiah dan revisi UU Bank Indonesia menjadi latar mundurnya gubernur bank sentral beberapa minggu kemudian."]
      ]
    },
    {
      title: "Perry Warjiyo mundur dari Bank Indonesia", checked: true, region: "indonesia", field: "politik",
      date: "2026-07-27", sources: ["https://en.antaranews.com/news/424103/bank-indonesia-governor-perry-warjiyo-resigns", "https://setkab.go.id/940t", "https://ekonomi.bisnis.com/read/20260727/9/1991240/destry-damayanti-jadi-pejabat-sementara-gubernur-bi", "https://cnnindonesia.com/ekonomi/20260727083256-78-1385179/kronologi-gubernur-bi-perry-warjiyo-mundur"],
      context: "Gubernur Bank Indonesia sejak 2018, Perry Warjiyo, mengundurkan diri dengan alasan pribadi. Pengunduran diri ini terjadi tujuh minggu setelah DPR mengesahkan revisi undang-undang yang memungkinkan DPR memberi rekomendasi mengikat kepada Bank Indonesia dan memuat ketentuan baru soal pemberhentian anggota dewan gubernur.",
      facts: [
        "Deputi Gubernur Senior Destry Damayanti menjadi pelaksana tugas gubernur.",
        "Pengunduran dirinya berlaku 25 Juli 2026 dan diumumkan Istana dua hari kemudian; pasar mengkhawatirkan independensi bank sentral.",
        "Gubernur baru diusulkan presiden dan harus disetujui DPR."
      ]
    },
    {
      title: "Harga minyak anjlok 2014", checked: true, region: "dunia", field: "ekonomi",
      date: "2014-11-27", sources: ["https://en.wikipedia.org/wiki/2010s_oil_glut"],
      context: "Produksi minyak serpih (shale) Amerika melonjak, sementara permintaan Tiongkok melambat. Pada 27 November 2014 OPEC yang dipimpin Arab Saudi memutuskan tidak memangkas produksi demi mempertahankan pangsa pasar. Harga minyak jatuh dari sekitar 115 dolar per barel pada pertengahan 2014 menjadi di bawah 30 dolar pada awal 2016.",
      facts: [
        "Rubel Rusia anjlok sekitar separuh nilainya pada akhir 2014, diperparah sanksi Barat setelah pencaplokan Krimea.",
        "Pemerintahan Jokowi memanfaatkan harga murah untuk mencabut subsidi bensin Premium mulai 1 Januari 2015.",
        "Negara yang hampir sepenuhnya bergantung pada minyak, seperti Venezuela dan Nigeria, paling terpukul."
      ],
      effects: [
        ["Venezuela mencoret lima nol", "Minyak hampir satu-satunya sumber dolar Venezuela; saat harganya ambruk, pemerintah menutup kekurangan dengan mencetak uang."],
        ["Pound Lebanon runtuh", "Arus dolar dari warga Lebanon di negara-negara Teluk menyusut setelah harga minyak jatuh, sehingga patokan pound makin sulit dijaga."]
      ]
    },
    {
      title: "Tjokroaminoto memimpin Sarekat Islam", checked: true, region: "indonesia", field: "politik",
      date: "1912", sources: ["https://en.wikipedia.org/wiki/Sarekat_Islam", "https://en.wikipedia.org/wiki/Oemar_Said_Tjokroaminoto"],
      who: ["H.O.S. Tjokroaminoto"],
      context: "Sarekat Dagang Islam lahir untuk melindungi pedagang batik pribumi dari saingan pedagang Tionghoa dan tekanan Belanda. Setelah Tjokroaminoto masuk dan memimpinnya, organisasi ini berubah menjadi gerakan massa politik pertama di Hindia, dengan ratusan ribu anggota.",
      facts: [
        "Anggotanya diperkirakan mencapai sekitar dua juta orang pada akhir 1910-an.",
        "Pidato Tjokroaminoto dalam bahasa Melayu dan Jawa menarik rakyat kecil di kota dan desa.",
        "Sarekat Islam kemudian pecah menjadi 'SI Putih' dan 'SI Merah' yang condong ke komunisme."
      ],
      effects: [
        ["Sukarno indekos di rumah Tjokroaminoto", "Rumah pemimpin gerakan terbesar di Hindia menjadi tempat pemuda politik belajar langsung."]
      ]
    },
    {
      title: "Sukarno indekos di rumah Tjokroaminoto", checked: true, region: "indonesia", field: "politik",
      date: "1916", note: "sekitar 1916–1921", sources: ["https://en.wikipedia.org/wiki/Oemar_Said_Tjokroaminoto", "https://en.wikipedia.org/wiki/Sukarno"],
      who: ["H.O.S. Tjokroaminoto", "Sukarno"],
      context: "Saat bersekolah di HBS Surabaya, Sukarno yang berusia 15 tahun dititipkan di rumah Tjokroaminoto di Gang Peneleh. Di rumah yang sama tinggal pemuda lain yang kelak memilih jalan berbeda: Semaoen dan Musso ke komunisme, Kartosoewirjo ke negara Islam.",
      facts: [
        "Sukarno belajar berpidato dengan meniru Tjokroaminoto, konon sambil berlatih di depan cermin.",
        "Ia menyebut Tjokroaminoto sebagai guru politik pertamanya.",
        "Musso memimpin pemberontakan Madiun (1948) dan Kartosoewirjo memproklamasikan Negara Islam Indonesia (1949); keduanya ditumpas pemerintah yang dipimpin Sukarno."
      ],
      effects: [
        ["Proklamasi Kemerdekaan Indonesia", "Dari rumah Peneleh, Sukarno membawa bekal berorganisasi dan berpidato yang membuatnya jadi pemimpin pergerakan."]
      ]
    },
    {
      title: "Jesse Livermore bertaruh turun saat Panik 1907", checked: true, region: "amerika", field: "ekonomi",
      date: "1907-10-24", sources: ["https://en.wikipedia.org/wiki/Jesse_Livermore", "https://en.wikipedia.org/wiki/Panic_of_1907"],
      who: ["Jesse Livermore"],
      context: "Saat bank-bank New York berguguran dan bunga pinjaman melonjak, spekulan berusia 30 tahun ini melakukan short selling pada saham dalam jumlah besar. Menurut kisahnya sendiri, J. P. Morgan mengirim utusan memintanya berhenti agar pasar tidak runtuh total.",
      facts: [
        "Livermore mengaku untung sekitar 3 juta dolar dari kepanikan itu.",
        "Ia lalu membeli kembali saham-saham di harga dasar, membantu menghentikan kejatuhan.",
        "Kisahnya diceritakan dalam Reminiscences of a Stock Operator (1923)."
      ]
    },
    {
      title: "Keynes menulis The Economic Consequences of the Peace", checked: true, region: "eropa", field: "ekonomi",
      date: "1919-12", sources: ["https://en.wikipedia.org/wiki/The_Economic_Consequences_of_the_Peace"],
      who: ["John Maynard Keynes"],
      context: "Keynes mundur dari delegasi Inggris di Versailles karena menganggap ganti rugi yang dibebankan kepada Jerman mustahil dibayar. Buku yang ia tulis dalam dua bulan memperingatkan bahwa perdamaian yang menghukum akan memiskinkan Eropa dan memicu bencana baru.",
      facts: [
        "Buku ini laris dan membuat Keynes terkenal di seluruh dunia.",
        "Ia menyebut perjanjian itu 'perdamaian Kartago', seperti Romawi menghancurkan Kartago.",
        "Ramalannya dianggap terbukti oleh hiperinflasi Jerman dan naiknya Hitler."
      ],
      effects: [
        ["Hiperinflasi Jerman", "Seperti diperingatkan Keynes, beban ganti rugi mendorong Jerman mencetak uang sampai nilainya hancur."]
      ]
    },
    {
      title: "Graham dan Dodd menerbitkan Security Analysis", checked: true, region: "amerika", field: "ekonomi",
      date: "1934", sources: ["https://en.wikipedia.org/wiki/Security_Analysis_(book)"],
      who: ["Benjamin Graham"],
      context: "Setelah Crash 1929 menghapus sebagian besar dana yang ia kelola, Benjamin Graham bersama koleganya di Columbia, David Dodd, menulis buku tentang cara menilai saham dan obligasi dari angka-angka perusahaan, bukan dari kabar dan suasana pasar.",
      facts: [
        "Buku ini dianggap kitab dasar 'investasi nilai'.",
        "Konsep pentingnya: 'margin keamanan', yaitu membeli jauh di bawah nilai wajar agar tetap aman kalau hitungan meleset.",
        "Masih dicetak ulang sampai sekarang; edisi keenam terbit 2008."
      ],
      effects: [
        ["The Intelligent Investor terbit", "Graham menulis versi yang lebih ringan untuk investor biasa."]
      ]
    },
    {
      title: "Keynes menerbitkan The General Theory", checked: true, region: "eropa", field: "ekonomi",
      date: "1936-02-04", sources: ["https://en.wikipedia.org/wiki/The_General_Theory_of_Employment,_Interest_and_Money"],
      who: ["John Maynard Keynes"],
      context: "Di tengah Great Depression, ekonom lama berkata pasar akan pulih sendiri. Keynes menjawab: saat semua orang berhenti belanja, pengangguran bisa bertahan lama, dan pemerintah harus menambal dengan belanja sendiri meski harus berutang.",
      facts: [
        "Melahirkan cabang ilmu makroekonomi modern.",
        "Kalimat terkenalnya: 'Dalam jangka panjang, kita semua mati' berasal dari buku lain (1923), tapi menggambarkan sikapnya.",
        "Gagasannya dipakai banyak negara setelah Perang Dunia II dan lagi saat krisis 2008 dan pandemi."
      ],
      effects: [
        ["Konferensi Bretton Woods", "Keynes membawa gagasannya untuk merancang tata keuangan dunia setelah perang."]
      ]
    },
    {
      title: "Templeton membeli semua saham di bawah 1 dolar", checked: true, region: "amerika", field: "ekonomi",
      date: "1939-09", sources: ["https://en.wikipedia.org/wiki/John_Templeton"],
      who: ["John Templeton"],
      context: "Saat Perang Dunia II pecah dan pasar ketakutan, John Templeton yang berusia 26 tahun meminjam 10.000 dolar dan membeli 100 lembar setiap saham di bursa New York yang harganya di bawah 1 dolar, sekitar 104 perusahaan, termasuk yang hampir bangkrut.",
      facts: [
        "Hanya beberapa perusahaan yang benar-benar bangkrut.",
        "Dalam sekitar empat tahun nilainya naik berlipat, sekitar empat kali lipat.",
        "Inilah contoh klasik prinsipnya: beli saat orang lain paling pesimis."
      ]
    },
    {
      title: "The Intelligent Investor terbit", checked: true, region: "amerika", field: "ekonomi",
      date: "1949", sources: ["https://en.wikipedia.org/wiki/The_Intelligent_Investor"],
      who: ["Benjamin Graham"],
      context: "Graham menulis panduan investasi untuk orang biasa. Ia memperkenalkan Mr. Market, rekan bisnis khayalan yang setiap hari menawarkan harga berbeda tergantung suasana hatinya: kadang terlalu senang, kadang terlalu takut.",
      facts: [
        "Warren Buffett membacanya pada usia 19 tahun dan menyebutnya buku investasi terbaik yang pernah ditulis.",
        "Graham membedakan investor 'defensif' yang mencari aman dan investor 'giat' yang mau repot menganalisis.",
        "Sudah terjual jutaan eksemplar dan diterjemahkan ke banyak bahasa, termasuk bahasa Indonesia."
      ],
      effects: [
        ["Buffett belajar dari Graham di Columbia", "Setelah membaca buku ini, Buffett mendaftar ke Columbia hanya untuk diajar Graham."]
      ]
    },
    {
      title: "Buffett belajar dari Graham di Columbia", checked: true, region: "amerika", field: "ekonomi",
      date: "1950-09", sources: ["https://en.wikipedia.org/wiki/Warren_Buffett", "https://en.wikipedia.org/wiki/Benjamin_Graham"],
      who: ["Warren Buffett", "Benjamin Graham"],
      context: "Ditolak Harvard, Buffett muda mendaftar ke Columbia setelah tahu Graham dan Dodd mengajar di sana. Ia satu-satunya mahasiswa yang mendapat nilai A+ di kelas Graham, lalu menawarkan diri bekerja gratis di firma Graham. Graham menolak, sebelum akhirnya menerimanya pada 1954.",
      facts: [
        "Buffett lulus dengan gelar master ekonomi pada 1951.",
        "Bekerja di Graham-Newman pada 1954–1956, bersama Walter Schloss.",
        "Ia menamai putranya Howard Graham Buffett untuk menghormati gurunya."
      ],
      effects: [
        ["Buffett mendirikan Buffett Partnership", "Saat Graham pensiun dan menutup firmanya, Buffett pulang ke Omaha dan membuka dana sendiri dengan cara Graham."]
      ]
    },
    {
      title: "Buffett mendirikan Buffett Partnership", checked: true, region: "amerika", field: "ekonomi",
      date: "1956-05-01", sources: ["https://en.wikipedia.org/wiki/Warren_Buffett"],
      who: ["Warren Buffett"],
      context: "Dengan modal 105.000 dolar dari keluarga dan kenalan, ditambah 100 dolar uangnya sendiri, Buffett yang berusia 25 tahun membuka kemitraan investasi di Omaha.",
      facts: [
        "Selama 13 tahun, kemitraan ini tumbuh rata-rata hampir 30 persen setahun, tanpa satu tahun pun rugi.",
        "Ia mengambil bagian dari keuntungan di atas 6 persen, bukan biaya tetap.",
        "Ditutup pada 1969 karena Buffett merasa pasar sudah terlalu mahal."
      ],
      effects: [
        ["Buffett mengambil alih Berkshire Hathaway", "Salah satu saham murah yang dibeli kemitraan ini adalah pabrik tekstil Berkshire Hathaway."]
      ]
    },
    {
      title: "Fisher menerbitkan Common Stocks and Uncommon Profits", checked: true, region: "amerika", field: "ekonomi",
      date: "1958", sources: ["https://en.wikipedia.org/wiki/Common_Stocks_and_Uncommon_Profits"],
      who: ["Philip Fisher"],
      context: "Philip Fisher menulis cara menemukan perusahaan yang akan tumbuh lama: produk unggul, riset kuat, manajemen jujur. Ia menyarankan 'scuttlebutt', bertanya ke pelanggan, pemasok, dan pesaing, lalu menyimpan sahamnya bertahun-tahun.",
      facts: [
        "Buku ini memuat 15 pertanyaan untuk menilai perusahaan.",
        "Fisher menganggap waktu terbaik menjual saham bagus adalah 'hampir tidak pernah'.",
        "Menjadi buku investasi pertama yang masuk daftar terlaris New York Times."
      ],
      effects: [
        ["Buffett membeli saham Coca-Cola", "Buffett menggabungkan disiplin harga Graham dengan cara Fisher memilih bisnis unggul untuk disimpan lama."]
      ]
    },
    {
      title: "Buffett bertemu Charlie Munger", checked: true, region: "amerika", field: "ekonomi",
      date: "1959", note: "musim panas 1959", sources: ["https://en.wikipedia.org/wiki/Charlie_Munger"],
      who: ["Warren Buffett", "Charlie Munger"],
      context: "Dua anak Omaha yang sama-sama sedang menapak karier dipertemukan teman dalam makan malam. Mereka langsung cocok dan menjadi mitra selama lebih dari 60 tahun.",
      facts: [
        "Munger saat itu pengacara di Los Angeles yang pulang ke Omaha untuk mengurus warisan ayahnya.",
        "Buffett membujuk Munger bahwa berinvestasi lebih menguntungkan daripada menjadi pengacara.",
        "Keduanya tak pernah menandatangani kontrak kemitraan."
      ],
      effects: [
        ["Berkshire membeli See's Candies", "Munger meyakinkan Buffett bahwa bisnis hebat dengan harga wajar lebih baik daripada bisnis biasa dengan harga murah."]
      ]
    },
    {
      title: "Buffett mengambil alih Berkshire Hathaway", checked: true, region: "amerika", field: "ekonomi",
      date: "1965-05-10", sources: ["https://en.wikipedia.org/wiki/Berkshire_Hathaway"],
      who: ["Warren Buffett"],
      context: "Buffett mulai membeli saham pabrik tekstil Berkshire Hathaway karena harganya murah. Setelah merasa dicurangi pemiliknya dalam tawaran pembelian kembali saham, ia membeli cukup banyak saham untuk mengambil alih dan memecat sang pemilik.",
      facts: [
        "Buffett kemudian menyebut pembelian Berkshire 'kesalahan 200 miliar dolar' karena bisnis tekstilnya terus merugi.",
        "Ia memakai kas Berkshire untuk membeli perusahaan asuransi, mulai dari National Indemnity (1967).",
        "Uang premi asuransi yang belum dibayarkan ('float') menjadi modal investasi Berkshire."
      ],
      effects: [
        ["Berkshire membeli See's Candies", "Berkshire jadi kendaraan Buffett untuk membeli perusahaan utuh, bukan hanya saham."]
      ]
    },
    {
      title: "Berkshire membeli See's Candies", checked: true, region: "amerika", field: "ekonomi",
      date: "1972-01-03", sources: ["https://en.wikipedia.org/wiki/See%27s_Candies"],
      who: ["Warren Buffett", "Charlie Munger"],
      context: "Berkshire membeli produsen cokelat California ini seharga 25 juta dolar, tiga kali nilai bukunya, harga yang 'mahal' menurut Graham. Munger yakin merek yang dicintai pelanggan bisa menaikkan harga tiap tahun tanpa kehilangan pembeli.",
      facts: [
        "See's menghasilkan laba sebelum pajak lebih dari 2 miliar dolar untuk Berkshire dalam beberapa dekade.",
        "Buffett menyebutnya contoh bisnis ideal: butuh sedikit modal, tapi labanya terus mengalir.",
        "Pelajaran dari See's membuat Berkshire berani membeli Coca-Cola."
      ],
      effects: [
        ["Buffett membeli saham Coca-Cola", "Pengalaman See's mengajarkan nilai merek kuat yang bisa menaikkan harga."]
      ]
    },
    {
      title: "Soros dan Rogers mendirikan Quantum Fund", checked: true, region: "amerika", field: "ekonomi",
      date: "1973", note: "berawal sebagai Double Eagle Fund (1969)", sources: ["https://en.wikipedia.org/wiki/Quantum_Group_of_Funds", "https://en.wikipedia.org/wiki/Soros_Fund_Management"],
      who: ["George Soros", "Jim Rogers"],
      context: "George Soros dan Jim Rogers membangun dana yang bertaruh pada apa saja: saham, mata uang, obligasi, dan komoditas di seluruh dunia. Runtuhnya Bretton Woods membuat kurs bebas bergerak, dan itulah lahan baru mereka.",
      facts: [
        "Didaftarkan di Curaçao agar bebas dari banyak aturan Amerika.",
        "Dalam satu dekade nilainya naik sekitar 4.200 persen.",
        "Rogers keluar pada 1980 setelah berselisih soal ukuran dana."
      ],
      effects: [
        ["Druckenmiller bergabung dengan Soros", "Ketika Soros sibuk dengan filantropi, ia mencari pengelola baru untuk Quantum."]
      ]
    },
    {
      title: "Ray Dalio mendirikan Bridgewater", checked: true, region: "amerika", field: "ekonomi",
      date: "1975", sources: ["https://en.wikipedia.org/wiki/Bridgewater_Associates"],
      who: ["Ray Dalio"],
      context: "Setelah dipecat dari pekerjaan di Wall Street, Dalio yang berusia 26 tahun membuka usaha nasihat investasi dari apartemen dua kamar di New York. Bridgewater kemudian menjadi hedge fund terbesar dunia, mengelola dana pensiun dan dana negara.",
      facts: [
        "Pada 1982 Dalio salah meramal depresi dan hampir bangkrut; ia sampai harus meminjam 4.000 dolar dari ayahnya.",
        "Strategi 'Pure Alpha' dan 'All Weather' menjadi andalan Bridgewater.",
        "Dalio mundur dari kendali Bridgewater pada 2022."
      ],
      effects: [
        ["Ray Dalio diumumkan sebagai penasihat Danantara", "Pengalaman Bridgewater mengelola dana negara membuat Dalio dilirik pemerintah Indonesia."]
      ]
    },
    {
      title: "Bogle meluncurkan index fund pertama", checked: true, region: "amerika", field: "ekonomi",
      date: "1976-08-31", sources: ["https://en.wikipedia.org/wiki/Vanguard_500_Index_Fund", "https://en.wikipedia.org/wiki/John_C._Bogle"],
      who: ["John Bogle"],
      context: "Vanguard menawarkan reksa dana yang membeli seluruh saham dalam indeks S&P 500, tanpa memilih-milih, dengan biaya sangat rendah. Para pesaing mengejeknya sebagai 'kebodohan Bogle' dan 'tidak Amerika'.",
      facts: [
        "Penawaran pertamanya hanya mengumpulkan sekitar 11 juta dolar dari target 150 juta.",
        "Kini index fund dan ETF mengelola lebih dari 10 triliun dolar dan menguasai lebih dari separuh dana saham di Amerika.",
        "Biaya rendah membuat jutaan penabung biasa menyimpan lebih banyak hasil investasinya."
      ],
      effects: [
        ["Buffett memenangi taruhan melawan hedge fund", "Buffett bertaruh bahwa index fund murah ala Bogle akan mengalahkan hedge fund mahal."]
      ]
    },
    {
      title: "Julian Robertson mendirikan Tiger Management", checked: true, region: "amerika", field: "ekonomi",
      date: "1980-05", sources: ["https://en.wikipedia.org/wiki/Tiger_Management"],
      who: ["Julian Robertson"],
      context: "Dengan modal 8 juta dolar, Julian Robertson membuka hedge fund yang membeli saham perusahaan bagus dan melakukan short selling pada saham perusahaan buruk. Tiger tumbuh menjadi salah satu dana terbesar dunia di akhir 1990-an.",
      facts: [
        "Imbal hasilnya rata-rata sekitar 30 persen per tahun sampai 1998.",
        "Robertson merekrut anak muda pintar dan menguji mereka dengan pertanyaan tajam.",
        "Lebih dari 30 mantan anak buahnya mendirikan dana sendiri dan dijuluki 'Tiger cubs'."
      ],
      effects: [
        ["Tiger Management ditutup", "Strategi menilai saham dari labanya membuat Robertson menolak saham internet yang tak berlaba."],
        ["Archegos runtuh", "Bill Hwang, salah satu 'Tiger cub', membangun Archegos dengan uang keluarga dan utang besar."]
      ]
    },
    {
      title: "Templeton merekrut Mark Mobius untuk emerging market", checked: true, region: "asia", field: "ekonomi",
      date: "1987-02", sources: ["https://en.wikipedia.org/wiki/Mark_Mobius"],
      who: ["John Templeton", "Mark Mobius"],
      context: "John Templeton menunjuk Mark Mobius untuk mengelola salah satu dana pertama yang khusus membeli saham di negara berkembang. Saat itu banyak bursa di Asia, termasuk Jakarta, baru mulai dibuka untuk investor asing.",
      facts: [
        "Dana awalnya sekitar 100 juta dolar, ditanam di beberapa negara saja.",
        "Mobius keliling pabrik dan kantor di Asia, Amerika Latin, dan Eropa Timur untuk menilai perusahaan langsung.",
        "Indonesia membuka bursanya untuk pembelian saham oleh asing lewat deregulasi pasar modal 1987–1989."
      ],
      effects: [
        ["Krisis Asia dimulai di Thailand", "Dana emerging market seperti milik Mobius ikut membawa uang deras ke Asia Tenggara pada awal 1990-an, dan uang itu kabur saat krisis."]
      ]
    },
    {
      title: "Buffett membeli saham Coca-Cola", checked: true, region: "amerika", field: "ekonomi",
      date: "1988", note: "diumumkan Maret 1989", sources: ["https://en.wikipedia.org/wiki/Berkshire_Hathaway"],
      who: ["Warren Buffett"],
      context: "Setelah Black Monday menurunkan harga saham, Berkshire diam-diam membeli sekitar 7 persen saham Coca-Cola senilai sekitar 1 miliar dolar dalam 1988–1989. Buffett menilai merek ini akan terus dijual di seluruh dunia selama puluhan tahun.",
      facts: [
        "Berkshire tidak menjual satu lembar pun sejak itu.",
        "Dividen tahunan dari Coca-Cola kini lebih dari separuh nilai pembelian awalnya.",
        "Buffett terkenal minum beberapa kaleng Coca-Cola setiap hari."
      ]
    },
    {
      title: "Druckenmiller bergabung dengan Soros", checked: true, region: "amerika", field: "ekonomi",
      date: "1988", sources: ["https://en.wikipedia.org/wiki/Stanley_Druckenmiller"],
      who: ["Stanley Druckenmiller", "George Soros"],
      context: "Soros merekrut Stanley Druckenmiller untuk mengelola Quantum Fund. Soros mengajarinya satu hal penting: kalau sangat yakin, jangan setengah hati, pasang taruhan besar.",
      facts: [
        "Druckenmiller mengelola Quantum sampai 2000.",
        "Di bawahnya bekerja analis muda Scott Bessent.",
        "Ia tetap menjalankan dana sendiri, Duquesne Capital, pada saat yang sama."
      ],
      effects: [
        ["Black Wednesday: Soros mengalahkan Bank of England", "Duet Soros dan Druckenmiller memasang taruhan terbesar mereka melawan pound."]
      ]
    },
    {
      title: "Black Wednesday: Soros mengalahkan Bank of England", checked: true, region: "eropa", field: "ekonomi",
      date: "1992-09-16", sources: ["https://en.wikipedia.org/wiki/Black_Wednesday", "https://www.npr.org/2024/12/04/1216966368/george-soros-british-pound-bessent-johnson-druckenmiller"],
      who: ["George Soros", "Stanley Druckenmiller", "Scott Bessent"],
      context: "Inggris mematok pound ke mark Jerman dalam sistem kurs Eropa (ERM). Setelah reunifikasi, Jerman menaikkan bunga, sementara ekonomi Inggris lesu. Quantum Fund menjual pound sekitar 10 miliar dolar. Bank of England menaikkan bunga dua kali dalam sehari dan membakar cadangan, tapi menyerah malam itu.",
      facts: [
        "Soros diperkirakan untung sekitar 1 miliar dolar dalam sehari.",
        "Inggris keluar dari ERM; ongkos bagi negara diperkirakan sekitar 3 miliar pound.",
        "Ironisnya, pound yang lebih murah membantu ekonomi Inggris pulih setelahnya."
      ],
      effects: [
        ["Euro diluncurkan", "Trauma Black Wednesday membuat Inggris tidak ikut euro, sementara negara lain melihat perlunya mata uang tunggal yang tak bisa diserang."],
        ["Mahathir menyalahkan Soros atas krisis", "Sejak 1992 Soros dikenal sebagai 'penyerang mata uang', sehingga mudah dijadikan kambing hitam."],
        ["Scott Bessent menjadi Menteri Keuangan Amerika", "Bessent, yang ikut dalam taruhan ini, kelak mengurus keuangan negara terbesar dunia."]
      ]
    },
    {
      title: "Mahathir menyalahkan Soros atas krisis", checked: true, region: "asia", field: "politik",
      date: "1997-09-20", sources: ["https://en.wikipedia.org/wiki/1997_Asian_financial_crisis", "https://en.wikipedia.org/wiki/Mahathir_Mohamad"],
      who: ["George Soros"],
      context: "Saat ringgit dan mata uang Asia lain anjlok, Perdana Menteri Malaysia Mahathir Mohamad menuduh spekulan, terutama Soros, sengaja menghancurkan ekonomi Asia. Di pertemuan IMF–Bank Dunia di Hong Kong ia menyebut perdagangan mata uang 'tidak bermoral'; Soros membalas dengan menyebut Mahathir 'ancaman bagi negaranya sendiri'.",
      facts: [
        "Para ekonom umumnya menilai penyebab utama krisis adalah utang dolar jangka pendek dan patokan kurs yang rapuh, bukan satu spekulan.",
        "Soros mengakui dananya bertaruh melawan baht Thailand pada awal 1997.",
        "Perseteruan ini membuat Mahathir memilih jalannya sendiri setahun kemudian."
      ],
      effects: [
        ["Malaysia menolak IMF dan mematok ringgit", "Yakin spekulan adalah musuh, Mahathir menutup aliran modal dan mematok ringgit."]
      ]
    },
    {
      title: "Lo Kheng Hong memborong saham saat krisis 1998", checked: true, region: "indonesia", field: "ekonomi",
      date: "1998", note: "tahun 1998", sources: ["https://www.cnnindonesia.com/ekonomi/20210503095355-92-637804/lo-kheng-hong-", "https://www.cnbcindonesia.com/market/20250316134524-17-619000/lo-kheng-hong-buka-bukaan-kebiasaan-warga-ri-yang-bikin-miskin"],
      who: ["Lo Kheng Hong"],
      context: "Ketika rupiah ambruk dan banyak emiten rugi besar karena utang dolar, harga saham berjatuhan dan orang buru-buru menjual. Lo Kheng Hong melakukan kebalikannya: membeli saham perusahaan yang ia nilai tetap punya bisnis kuat, salah satunya United Tractors di harga sekitar Rp250 per lembar.",
      facts: [
        "Saat itu United Tractors mencatat rugi bersih sekitar Rp1 triliun.",
        "Investasi di saham itu dilaporkan memberinya keuntungan ribuan persen.",
        "Ia sering mengutip Buffett: takutlah saat orang lain serakah, dan serakahlah saat orang lain takut."
      ]
    },
    {
      title: "Howard Marks menulis memo bubble.com", checked: true, region: "amerika", field: "ekonomi",
      date: "2000-01-02", sources: ["https://en.wikipedia.org/wiki/Howard_Marks_(investor)", "https://www.oaktreecapital.com/insights/memo/bubble-com"],
      who: ["Howard Marks"],
      context: "Di puncak demam saham internet, Howard Marks mengirim memo kepada nasabah Oaktree yang menyamakan keadaan itu dengan bubble-bubble dalam sejarah: semua orang yakin 'kali ini berbeda'.",
      facts: [
        "Memonya dikirim tepat di awal tahun 2000.",
        "Ia menunjuk tanda-tanda bubble: harga tanpa laba, pemula yang kaya mendadak, dan rasa takut ketinggalan.",
        "Memo ini membuat Marks terkenal di luar kalangan nasabahnya."
      ],
      effects: [
        ["Dot-com bubble pecah", "Dua bulan kemudian, peringatan Marks terbukti."]
      ]
    },
    {
      title: "Tiger Management ditutup", checked: true, region: "amerika", field: "ekonomi",
      date: "2000-03-30", sources: ["https://en.wikipedia.org/wiki/Tiger_Management"],
      who: ["Julian Robertson"],
      context: "Robertson menolak membeli saham internet yang tak berlaba, dan Tiger tertinggal jauh dari pasar. Investor menarik uangnya, aset turun dari 22 miliar ke sekitar 6 miliar dolar, dan Robertson mengembalikan sisa dana ke investor.",
      facts: [
        "Dalam suratnya ia menulis bahwa pasar saat itu 'tidak masuk akal'.",
        "Penutupan diumumkan hanya beberapa minggu setelah puncak Nasdaq.",
        "Robertson terbukti benar, tapi terlambat untuk menyelamatkan dananya: pelajaran bahwa pasar bisa tidak masuk akal lebih lama dari ketahanan kita."
      ]
    },
    {
      title: "Michael Burry bertaruh melawan kredit perumahan", checked: true, region: "amerika", field: "ekonomi",
      date: "2005", sources: ["https://en.wikipedia.org/wiki/Michael_Burry", "https://en.wikipedia.org/wiki/The_Big_Short_(book)"],
      who: ["Michael Burry"],
      context: "Dengan membaca ribuan halaman dokumen kredit, Burry menyimpulkan bahwa pinjaman rumah untuk orang berisiko tinggi akan macet massal. Ia meminta bank membuatkan kontrak 'asuransi' (credit default swap) yang membayar jika kredit itu gagal.",
      facts: [
        "Selama hampir dua tahun taruhannya merugi dan investornya marah.",
        "Pada 2007–2008 taruhannya menghasilkan untung sekitar 700 juta dolar untuk investor Scion.",
        "Burry kemudian beralih bertaruh pada air bersih dan lahan pertanian."
      ],
      effects: [
        ["Lehman Brothers bangkrut", "Kredit perumahan yang Burry ramalkan macet meruntuhkan bank-bank besar, termasuk Lehman."]
      ]
    },
    {
      title: "Buffett menanam 5 miliar dolar di Goldman Sachs", checked: true, region: "amerika", field: "ekonomi",
      date: "2008-09-23", sources: ["https://en.wikipedia.org/wiki/Goldman_Sachs"],
      who: ["Warren Buffett"],
      context: "Delapan hari setelah Lehman bangkrut, saat tak ada yang berani memberi pinjaman, Berkshire menanam 5 miliar dolar di Goldman Sachs dengan syarat sangat menguntungkan: saham istimewa berbunga 10 persen dan hak membeli saham biasa.",
      facts: [
        "Kepercayaan Buffett ikut menenangkan pasar yang panik.",
        "Bulan berikutnya ia menulis artikel 'Buy American. I Am.' di New York Times.",
        "Berkshire meraup untung sekitar 3 miliar dolar dari investasi ini."
      ]
    },
    {
      title: "Berkshire membeli saham BYD", checked: true, region: "asia", field: "ekonomi",
      date: "2008-09-27", sources: ["https://en.wikipedia.org/wiki/BYD_Company", "https://en.wikipedia.org/wiki/Li_Lu"],
      who: ["Charlie Munger", "Li Lu", "Warren Buffett"],
      context: "Li Lu mengenalkan Munger pada BYD, pembuat baterai ponsel asal Shenzhen yang mulai membuat mobil. Munger menyebut pendirinya, Wang Chuanfu, gabungan Thomas Edison dan Jack Welch. Berkshire membeli sekitar 10 persen saham BYD seharga sekitar 230 juta dolar.",
      facts: [
        "Investasi ini naik puluhan kali lipat saat BYD menjadi raksasa mobil listrik.",
        "Berkshire mulai menjual sahamnya pada 2022 dan melepas sisanya pada 2024–2025.",
        "BYD menyalip Tesla sebagai penjual mobil listrik baterai terbesar dunia."
      ],
      effects: [
        ["BYD masuk pasar Indonesia", "BYD yang tumbuh berkat modal dan nama besar Berkshire kini menyerbu pasar mobil listrik Asia Tenggara."]
      ]
    },
    {
      title: "Buffett memenangi taruhan melawan hedge fund", checked: true, region: "amerika", field: "ekonomi",
      date: "2017-12-31", note: "taruhan berjalan 2008–2017", sources: ["https://en.wikipedia.org/wiki/Warren_Buffett"],
      who: ["Warren Buffett", "John Bogle"],
      context: "Pada 2008 Buffett bertaruh 1 juta dolar bahwa index fund S&P 500 berbiaya murah akan mengalahkan kumpulan hedge fund pilihan pengelola Protégé Partners selama 10 tahun. Indeks naik sekitar 126 persen; rata-rata hedge fund pilihan itu hanya sekitar 36 persen.",
      facts: [
        "Hadiahnya diberikan ke yayasan amal Girls Inc. di Omaha.",
        "Protégé mengakui kalah sebelum masa taruhan berakhir.",
        "Buffett meminta agar sebagian besar warisan untuk istrinya ditanam di index fund."
      ]
    },
    {
      title: "Berkshire membeli saham lima perusahaan dagang Jepang", checked: true, region: "asia", field: "ekonomi",
      date: "2020-08-30", sources: ["https://en.wikipedia.org/wiki/Berkshire_Hathaway"],
      who: ["Warren Buffett"],
      context: "Tepat di ulang tahun ke-90, Buffett mengumumkan Berkshire membeli sekitar 5 persen saham Itochu, Marubeni, Mitsubishi, Mitsui, dan Sumitomo. Tiga puluh tahun setelah bubble Jepang pecah, saham-saham itu murah dan membayar dividen bagus.",
      facts: [
        "Berkshire membiayainya dengan menerbitkan obligasi dalam yen berbunga sangat rendah.",
        "Kepemilikannya kemudian dinaikkan mendekati 10 persen.",
        "Langkah ini ikut memicu minat investor asing pada saham Jepang, yang mencetak rekor tertinggi baru pada 2024."
      ]
    },
    {
      title: "Archegos runtuh", checked: true, region: "amerika", field: "ekonomi",
      date: "2021-03-26", sources: ["https://en.wikipedia.org/wiki/Archegos_Capital_Management"],
      context: "Bill Hwang, mantan anak didik Julian Robertson, memakai utang dari banyak bank untuk memegang saham dalam jumlah raksasa lewat kontrak derivatif yang tersembunyi. Saat harga salah satu sahamnya turun, bank menagih jaminan, Archegos tak sanggup membayar, dan bank menjual paksa saham-saham itu.",
      facts: [
        "Kekayaan keluarga Hwang sekitar 20 miliar dolar lenyap dalam dua hari.",
        "Bank-bank pemberi pinjaman rugi lebih dari 10 miliar dolar; Credit Suisse paling parah.",
        "Hwang divonis 18 tahun penjara pada 2024 atas penipuan."
      ],
      effects: [
        ["Credit Suisse diambil alih UBS", "Kerugian Archegos ikut menggerus kepercayaan pada Credit Suisse."]
      ]
    },
    {
      title: "BYD masuk pasar Indonesia", checked: true, region: "indonesia", field: "ekonomi",
      date: "2024-01-18", sources: ["https://en.wikipedia.org/wiki/BYD_Auto"],
      context: "Produsen mobil listrik Tiongkok ini resmi berjualan di Indonesia dan mengumumkan pabrik di Subang, Jawa Barat, senilai sekitar 1,3 miliar dolar. Kehadirannya menekan harga mobil listrik dan menantang dominasi merek Jepang.",
      facts: [
        "Pabrik Subang direncanakan berkapasitas sekitar 150.000 mobil per tahun.",
        "Insentif pajak pemerintah untuk mobil listrik rakitan lokal ikut menarik BYD.",
        "Dalam setahun, BYD menjadi salah satu merek mobil listrik terlaris di Indonesia."
      ]
    },
    {
      title: "Scott Bessent menjadi Menteri Keuangan Amerika", checked: true, region: "amerika", field: "politik",
      date: "2025-01-28", sources: ["https://home.treasury.gov/about/general-information/officials/scott-bessent", "https://en.wikipedia.org/wiki/Scott_Bessent"],
      who: ["Scott Bessent"],
      context: "Mantan kepala investasi Soros dilantik sebagai Menteri Keuangan Amerika di pemerintahan kedua Donald Trump. Seorang spekulan mata uang kini memegang kebijakan dolar dan utang negara.",
      facts: [
        "Senat menyetujuinya dengan suara 68 berbanding 29.",
        "Ia memimpin perundingan tarif dengan Tiongkok, Jepang, dan negara lain.",
        "Bessent termasuk sedikit orang yang pernah bekerja untuk Soros lalu menjabat di pemerintahan Partai Republik."
      ],
      effects: [
        ["Tarif 'Liberation Day' Trump", "Bessent menjadi juru bicara dan juru runding utama kebijakan tarif."]
      ]
    },
    {
      title: "Ray Dalio diumumkan sebagai penasihat Danantara", checked: true, region: "indonesia", field: "ekonomi",
      date: "2025-03-24", sources: ["https://fortune.com/2025/03/24/ray-dalio-indonesia-sovereign-wealth-fund-danantara/", "https://www.bloomberg.com/news/articles/2025-06-04/indonesian-wealth-fund-says-ray-dalio-to-be-informal-adviser"],
      who: ["Ray Dalio"],
      context: "Danantara, pengelola aset BUMN raksasa yang baru dibentuk, mengumumkan dewan penasihat berisi Ray Dalio, ekonom Jeffrey Sachs, dan mantan perdana menteri Thailand Thaksin Shinawatra. Nama-nama besar itu dipakai untuk menenangkan investor yang khawatir soal tata kelola.",
      facts: [
        "Pada akhir Mei 2025 Dalio dilaporkan memilih tidak duduk di dewan penasihat resmi.",
        "Beberapa hari kemudian Danantara menyatakan Dalio tetap menjadi penasihat informal bagi pimpinannya dan Presiden Prabowo.",
        "Dalio dikenal lama memberi nasihat kepada pemerintah dan dana negara, termasuk di Tiongkok."
      ]
    },
    {
      title: "Buffett mengumumkan pensiun sebagai CEO", checked: true, region: "amerika", field: "ekonomi",
      date: "2025-05-03", sources: ["https://www.pbs.org/newshour/amp/nation/warren-buffett-will-remain-berkshire-hathaway-chairman-after-greg-abel-takes-over-as-ceo-in-2026", "https://en.wikipedia.org/wiki/Greg_Abel"],
      who: ["Warren Buffett"],
      context: "Di akhir rapat tahunan Berkshire di Omaha, Buffett yang berusia 94 tahun mengejutkan 40.000 pemegang saham: ia akan menyerahkan jabatan CEO kepada Greg Abel pada akhir tahun. Abel resmi memimpin sejak 1 Januari 2026.",
      facts: [
        "Abel, asal Kanada, bergabung dengan Berkshire pada 2000 lewat perusahaan listrik MidAmerican.",
        "Berkshire saat itu memegang kas lebih dari 300 miliar dolar, rekor tertinggi.",
        "Buffett berjanji tidak menjual saham Berkshire miliknya."
      ],
      effects: [
        ["Buffett mundur sebagai ketua Berkshire", "Setelah melihat Abel bekerja, Buffett menyelesaikan peralihan kekuasaannya."]
      ]
    },
    {
      title: "Buffett mundur sebagai ketua Berkshire", checked: true, region: "amerika", field: "ekonomi",
      date: "2026-09-18", sources: ["https://www.aljazeera.com/economy/2026/9/18/warren-buffett-steps-down-as-berkshire-hathaway-chairman", "https://www.npr.org/2026/09/18/nx-s1-5973852/warren-buffett-steps-down"],
      who: ["Warren Buffett"],
      context: "Pada usia 96 tahun, Buffett melepas kursi ketua Berkshire Hathaway yang ia pegang sejak 1970 dan menjadi ketua kehormatan. Putranya, Howard Buffett, menjadi ketua dewan, sementara Greg Abel tetap menjalankan perusahaan.",
      facts: [
        "Buffett menulis bahwa Abel telah melampaui harapannya yang sudah 'setinggi langit'.",
        "Howard tidak memegang peran manajemen; tugasnya menjaga budaya Berkshire.",
        "Buffett tetap duduk di dewan direksi."
      ]
    },
    {
      title: "Credit Suisse diambil alih UBS", checked: true, region: "eropa", field: "ekonomi",
      date: "2023-03-19", sources: ["https://en.wikipedia.org/wiki/Acquisition_of_Credit_Suisse_by_UBS"],
      context: "Bank berusia 167 tahun ini sudah goyah karena rentetan skandal dan kerugian, termasuk sekitar 5,5 miliar dolar dari Archegos. Setelah Silicon Valley Bank runtuh dan nasabah panik menarik dana, pemerintah Swiss memaksa UBS membelinya dalam satu akhir pekan.",
      facts: [
        "UBS membayar sekitar 3 miliar franc, jauh di bawah nilai bank itu setahun sebelumnya.",
        "Obligasi khusus Credit Suisse senilai sekitar 17 miliar dolar dihapus, membuat pemegangnya marah.",
        "Penyelamatan bank besar pertama sejak krisis 2008."
      ]
    },
    {
      title: "Konstantinopel jatuh ke Utsmaniyah", checked: true, region: "eropa", field: "perang",
      date: "1453-05-29", sources: ["https://en.wikipedia.org/wiki/Fall_of_Constantinople"],
      context: "Sultan Mehmed II merebut Konstantinopel, ibu kota Bizantium, setelah mengepungnya 53 hari. Kesultanan Utsmaniyah kini menguasai simpul jalur darat dan laut antara Asia dan Eropa, termasuk jalur rempah yang lewat Laut Tengah bagian timur.",
      facts: [
        "Pengepungan dimulai 6 April 1453; meriam raksasa dipakai untuk menggempur tembok kota yang sudah bertahan seribu tahun.",
        "Kota itu menjadi ibu kota Utsmaniyah dan kini bernama Istanbul.",
        "Anggapan bahwa Utsmaniyah 'menutup' jalur rempah sering dibesar-besarkan: dagang tetap jalan, dan Portugis sudah menjelajahi pantai Afrika sejak awal 1400-an. Yang mendorong Eropa berlayar adalah mahalnya rempah setelah melewati banyak perantara."
      ],
      effects: [["Vasco da Gama tiba di India lewat laut", "Rempah yang mahal karena berlapis-lapis perantara mendorong Portugis mencari jalur laut sendiri ke Asia."]]
    },
    {
      title: "Kolumbus tiba di Amerika", checked: true, region: "amerika", field: "bisnis",
      date: "1492-10-12", sources: ["https://en.wikipedia.org/wiki/Voyages_of_Christopher_Columbus"],
      context: "Christopher Columbus, pelaut asal Genoa yang dibiayai Raja dan Ratu Spanyol, berlayar ke barat untuk mencari jalan pintas ke Asia dan pulau-pulau rempah. Ia malah mendarat di Kepulauan Bahama, benua yang belum dikenal orang Eropa.",
      facts: [
        "Ia berangkat dengan tiga kapal: Santa María, Pinta, dan Niña.",
        "Penduduk asli disebutnya 'Indian' karena ia yakin sudah sampai di Hindia (Asia).",
        "Pelayarannya membuka penjajahan Amerika dan pertukaran besar tanaman, hewan, dan penyakit antara dua belahan dunia."
      ],
      effects: [["Perak Potosí ditemukan", "Spanyol menguasai Amerika, lalu menemukan gunung perak yang mengubah uang dunia."]]
    },
    {
      title: "Vasco da Gama tiba di India lewat laut", checked: true, region: "asia", field: "bisnis",
      date: "1498-05-20", sources: ["https://en.wikipedia.org/wiki/Vasco_da_Gama"],
      context: "Armada Portugis pimpinan Vasco da Gama memutari Tanjung Harapan di ujung selatan Afrika, lalu menyeberangi Samudra Hindia sampai Kalikut (Kozhikode), India. Untuk pertama kalinya Eropa punya jalur laut langsung ke sumber lada dan rempah, tanpa perantara pedagang Arab dan Venesia.",
      facts: [
        "Dari Malindi di Kenya, armadanya dibantu pemandu setempat untuk menyeberangi Samudra Hindia.",
        "Konon muatan rempah yang dibawa pulang bernilai berpuluh kali lipat biaya ekspedisinya.",
        "Jalur ini membuka jalan Portugis ke Malaka dan Maluku."
      ],
      effects: [["Portugis merebut Malaka", "Setelah sampai di India, Portugis mengincar pelabuhan yang menguasai jalan ke pulau rempah."]]
    },
    {
      title: "Portugis merebut Malaka", checked: true, region: "asia", field: "perang",
      date: "1511-08-15", sources: ["https://en.wikipedia.org/wiki/Capture_of_Malacca_(1511)"],
      context: "Afonso de Albuquerque menaklukkan Malaka, pelabuhan yang menguasai Selat Malaka, jalur wajib kapal dagang antara Tiongkok dan India. Dari sini Portugis bisa menjangkau Maluku, satu-satunya penghasil cengkih dan pala di dunia saat itu.",
      facts: [
        "Sultan Mahmud Syah menyingkir; keturunannya kemudian mendirikan Kesultanan Johor.",
        "Banyak pedagang Muslim pindah ke pelabuhan lain seperti Aceh, Johor, dan Banten, sehingga pelabuhan-pelabuhan itu ikut tumbuh.",
        "Tak lama kemudian kapal Portugis pertama sampai di Banda dan Maluku."
      ],
      effects: [["Ekspedisi Magellan tiba di Maluku", "Spanyol tak mau kalah dan mencari jalur ke pulau rempah lewat barat."]]
    },
    {
      title: "Ekspedisi Magellan tiba di Maluku", checked: true, region: "indonesia", field: "bisnis",
      date: "1521-11-08", sources: ["https://en.wikipedia.org/wiki/Magellan_expedition"],
      context: "Dua kapal tersisa dari ekspedisi Spanyol yang dipimpin Ferdinand Magellan berlabuh di Tidore, setelah berlayar ke barat melewati ujung Amerika Selatan dan Samudra Pasifik. Mereka memborong cengkih, lalu satu kapal pulang ke Spanyol dan menjadi yang pertama mengelilingi bumi.",
      facts: [
        "Magellan sendiri tewas di Filipina pada April 1521; Juan Sebastián Elcano yang memimpin pulang.",
        "Dari sekitar 270 awak yang berangkat pada 1519, hanya belasan yang tiba kembali di Spanyol pada 1522.",
        "Muatan cengkih kapal Victoria cukup untuk menutup biaya seluruh ekspedisi."
      ]
    },
    {
      title: "Cornelis de Houtman tiba di Banten", checked: true, region: "indonesia", field: "bisnis",
      date: "1596-06", sources: ["https://en.wikipedia.org/wiki/Cornelis_de_Houtman"],
      context: "Empat kapal Belanda pimpinan Cornelis de Houtman sampai di Banten setelah 14 bulan berlayar. Ekspedisinya kacau: banyak awak mati, ia bertengkar dengan penguasa setempat, dan muatannya sedikit. Tapi pelayaran ini membuktikan kapal Belanda bisa mencapai Nusantara tanpa lewat Portugis.",
      facts: [
        "Mereka lewat Selat Sunda atas saran Jan Huyghen van Linschoten, menghindari Selat Malaka yang dijaga Portugis.",
        "Sultan Banten awalnya menyambut mereka dengan perjanjian persahabatan.",
        "Dari sekitar 249 awak yang berangkat, hanya sekitar 87 yang pulang."
      ],
      effects: [["VOC didirikan", "Setelah ekspedisi ini banyak kongsi Belanda berlomba ke Asia sampai saling merugikan, lalu disatukan menjadi VOC."]]
    },
    {
      title: "East India Company Inggris didirikan", checked: true, region: "eropa", field: "bisnis",
      date: "1600-12-31", sources: ["https://en.wikipedia.org/wiki/East_India_Company"],
      context: "Ratu Elizabeth I memberi hak monopoli dagang ke Hindia Timur kepada sekelompok pedagang London. Kongsi ini kelak punya tentara sendiri, menguasai India, dan sering disebut pernah menangani sekitar separuh perdagangan dunia.",
      facts: [
        "Nama resminya 'Governor and Company of Merchants of London Trading into the East-Indies'.",
        "Pada puncaknya pasukannya sekitar 260.000 orang, dua kali lipat tentara Inggris sendiri.",
        "Di Nusantara ia kalah bersaing dengan VOC, lalu memusatkan diri di India."
      ],
      effects: [["Pertempuran Plassey", "Dari kongsi dagang, EIC berubah menjadi penguasa wilayah setelah menang di Bengal."]]
    },
    {
      title: "Batavia didirikan di atas Jayakarta", checked: true, region: "indonesia", field: "politik",
      date: "1619-05-30", sources: ["https://en.wikipedia.org/wiki/Batavia,_Dutch_East_Indies", "https://en.wikipedia.org/wiki/Jan_Pieterszoon_Coen"],
      context: "Jan Pieterszoon Coen merebut Jayakarta dan membakar sebagian besar kotanya, lalu membangun kota dan benteng baru bernama Batavia. Batavia menjadi pusat jaringan dagang VOC di Asia, kemudian ibu kota Hindia Belanda, dan kini Jakarta.",
      facts: [
        "Sebelumnya benteng Belanda sempat dikepung pasukan Jayakarta dan Inggris saat Coen pergi mencari bala bantuan.",
        "Semboyan Coen yang terkenal: 'Dispereert niet', jangan putus asa.",
        "Kota lama Batavia kini kawasan Kota Tua Jakarta."
      ],
      effects: [["Pembantaian Banda dan monopoli pala", "Dari Batavia, Coen melancarkan serangan untuk menguasai pala seutuhnya."]]
    },
    {
      title: "Pembantaian Banda dan monopoli pala", checked: true, region: "indonesia", field: "perang",
      date: "1621", sources: ["https://en.wikipedia.org/wiki/Dutch_conquest_of_the_Banda_Islands"],
      context: "Pala dan bunga pala saat itu hanya tumbuh di Kepulauan Banda. Karena orang Banda tetap berdagang dengan pihak lain, VOC di bawah Coen menyerbu. Penduduknya dibunuh, diusir, atau mati kelaparan, lalu kebun pala dikerjakan budak untuk pemilik kebun Belanda.",
      facts: [
        "Penduduk Banda diperkirakan menyusut dari sekitar 15.000 orang menjadi hanya sekitar seribu.",
        "Ketegangan bermula sejak 1609, saat utusan VOC Pieter Willemsz Verhoeff dibunuh dalam perundingan.",
        "Puluhan tetua Banda yang ditangkap dieksekusi oleh algojo Jepang sewaan VOC."
      ],
      effects: [["Perjanjian Breda: Pulau Run ditukar Manhattan", "Monopoli pala begitu berharga sampai Belanda memilih Pulau Run daripada koloninya di Amerika."]]
    },
    {
      title: "Perjanjian Breda: Pulau Run ditukar Manhattan", checked: true, region: "eropa", field: "politik",
      date: "1667-07-31", sources: ["https://en.wikipedia.org/wiki/Treaty_of_Breda_(1667)"],
      context: "Perang Inggris–Belanda Kedua diakhiri di kota Breda. Masing-masing memegang wilayah yang direbutnya: Belanda menguasai Pulau Run di Banda, kebun pala terakhir di luar kendalinya, dan Suriname, sementara Inggris memegang New Amsterdam, yang kemudian bernama New York.",
      facts: [
        "Saat itu pulau pala kecil di Banda dinilai jauh lebih berharga daripada Manhattan.",
        "Dengan Run, Belanda memonopoli seluruh pala dunia.",
        "Sering diceritakan sebagai 'tukar guling' Run dengan Manhattan, walau di atas kertas isinya saling mengakui wilayah yang sudah direbut."
      ]
    },
    {
      title: "Geger Pacinan di Batavia", checked: true, region: "indonesia", field: "politik",
      date: "1740-10-09", end: "1740-10-22", sources: ["https://en.wikipedia.org/wiki/1740_Batavia_massacre"],
      context: "VOC dan sekutunya membantai warga Tionghoa Batavia selama hampir dua minggu; sedikitnya 10.000 orang tewas. Ketegangan memuncak karena penindasan, rencana deportasi, dan anjloknya harga gula yang membuat banyak buruh pabrik gula Tionghoa menganggur.",
      facts: [
        "Gubernur Jenderal Adriaan Valckenier kemudian ditangkap dan diadili.",
        "Warga Tionghoa yang lolos bergabung dengan pasukan Jawa melawan VOC dalam perang yang berlangsung sampai 1743.",
        "Setelahnya warga Tionghoa diwajibkan tinggal di kawasan khusus di luar tembok kota, cikal bakal Glodok."
      ]
    },
    {
      title: "Pertempuran Plassey", checked: true, region: "asia", field: "perang",
      date: "1757-06-23", sources: ["https://en.wikipedia.org/wiki/Battle_of_Plassey"],
      context: "Pasukan East India Company pimpinan Robert Clive mengalahkan Nawab Bengal, Siraj-ud-Daulah, berkat pengkhianatan panglimanya, Mir Jafar. Kongsi dagang Inggris mulai berubah menjadi penguasa wilayah, dan kekayaan Bengal mengalir ke perusahaan.",
      facts: [
        "Mir Jafar diangkat menjadi nawab sebagai imbalan pengkhianatannya.",
        "Pada 1765 EIC mendapat hak memungut pajak tanah Bengal.",
        "Dalam seratus tahun berikutnya EIC menguasai sebagian besar India dan Burma."
      ],
      effects: [["Krisis kredit 1772", "Saham EIC melonjak karena kekayaan Bengal, lalu jadi bahan spekulasi."], ["Perang Candu Pertama", "Candu dari Bengal yang dikuasai EIC dijual ke Tiongkok sampai Tiongkok melawan."]]
    },
    {
      title: "James Watt mematenkan mesin uap baru", checked: true, region: "eropa", field: "bisnis",
      date: "1769-01-05", sources: ["https://en.wikipedia.org/wiki/Watt_steam_engine"],
      context: "Watt menambahkan ruang pengembun terpisah pada mesin uap sehingga batu bara yang dibutuhkan jauh lebih sedikit. Bersama pengusaha Matthew Boulton ia memproduksinya mulai 1775, dan mesin uap menjadi penggerak pabrik, tambang, kapal, dan kereta api: Revolusi Industri.",
      facts: [
        "Mesin Newcomen sebelumnya memanaskan dan mendinginkan silinder yang sama berulang-ulang, sehingga boros bahan bakar.",
        "Butuh enam tahun dari 14 tahun masa paten sebelum mesinnya siap dijual.",
        "Satuan daya 'watt' dinamai menurut namanya."
      ]
    },
    {
      title: "Krisis kredit 1772", checked: true, region: "eropa", field: "ekonomi",
      date: "1772-06", sources: ["https://en.wikipedia.org/wiki/British_credit_crisis_of_1772%E2%80%931773"],
      context: "Bankir Alexander Fordyce rugi besar karena bertaruh harga saham East India Company akan turun, lalu kabur. Dalam dua minggu sejumlah bank di London tumbang, dan kepanikan menjalar ke Skotlandia dan Amsterdam.",
      facts: [
        "Fordyce rugi sekitar 300.000 pound dari taruhan saham EIC.",
        "Bank Ayr di Skotlandia, yang meminjamkan dengan sangat longgar, ikut runtuh; Adam Smith kemudian membahasnya dalam The Wealth of Nations.",
        "EIC sendiri hampir bangkrut dan ditolong pemerintah lewat Tea Act 1773."
      ],
      effects: [["Kemerdekaan Amerika Serikat", "Tea Act untuk menolong EIC memicu Boston Tea Party dan perlawanan koloni Amerika."], ["Adam Smith menerbitkan The Wealth of Nations", "Smith memakai runtuhnya Bank Ayr sebagai contoh bahaya kredit longgar."]]
    },
    {
      title: "Kongsi Lanfang berdiri di Kalimantan Barat", checked: true, region: "indonesia", field: "bisnis",
      date: "1777", sources: ["https://en.wikipedia.org/wiki/Lanfang_Republic"],
      context: "Luo Fangbo, perantau Hakka, menyatukan para penambang emas Tionghoa di wilayah Kesultanan Sambas ke dalam sebuah kongsi. Kongsi ini mengatur tambang, pajak, pengadilan, dan pertahanannya sendiri seperti negara kecil, sampai dihapus Belanda pada 1884.",
      facts: [
        "'Kongsi' berarti perkumpulan usaha bersama yang dimiliki anggotanya.",
        "Penambang Tionghoa awalnya didatangkan sultan-sultan Melayu setempat untuk menggali emas.",
        "Kadang disebut 'republik' pertama di Asia, walau sejarawan memperdebatkan sebutan itu."
      ]
    },
    {
      title: "Panik 1825 di London", checked: true, region: "eropa", field: "ekonomi",
      date: "1825-12", sources: ["https://en.wikipedia.org/wiki/Panic_of_1825"],
      context: "Bubble investasi di tambang dan obligasi negara-negara baru Amerika Latin pecah. Enam bank di London dan lebih dari 60 bank daerah di Inggris tutup, dan Bank of England nyaris kehabisan emas sampai Banque de France mengirim bantuan.",
      facts: [
        "Disebut krisis ekonomi modern pertama yang bukan akibat perang atau bencana.",
        "Salah satu negara yang obligasinya laku dijual, Poyais, ternyata fiktif, karangan penipu Gregor MacGregor.",
        "Untuk meredam panik, Bank of England akhirnya meminjamkan uang dengan segala cara: contoh awal bank sentral sebagai penolong terakhir."
      ]
    },
    {
      title: "Panik 1837 di Amerika", checked: true, region: "amerika", field: "ekonomi",
      date: "1837-05-10", sources: ["https://en.wikipedia.org/wiki/Panic_of_1837"],
      context: "Bank-bank di New York kehabisan emas dan perak, lalu berhenti menukar uang kertasnya. Spekulasi tanah, jatuhnya harga kapas, dan tidak adanya bank sentral, setelah Presiden Andrew Jackson menolak memperpanjang Second Bank of the United States, menyeret Amerika ke depresi sampai pertengahan 1840-an.",
      facts: [
        "Harga, laba, dan upah turun; banyak bank daerah bangkrut.",
        "Uang kertas bank swasta yang tak bisa lagi ditukar logam mulia kehilangan nilainya.",
        "Amerika baru punya bank sentral lagi pada 1913, yaitu The Fed."
      ]
    },
    {
      title: "Max Havelaar terbit", checked: true, region: "indonesia", field: "politik",
      date: "1860", sources: ["https://en.wikipedia.org/wiki/Max_Havelaar"],
      context: "Eduard Douwes Dekker, mantan pejabat Belanda di Lebak, Banten, menulis novel dengan nama pena Multatuli tentang pemerasan rakyat Jawa oleh bupati dan pejabat kolonial di masa Tanam Paksa. Novel ini mengguncang Belanda dan menguatkan kritik terhadap sistem kolonial.",
      facts: [
        "Kalimat pembukanya terkenal: 'Aku makelar kopi, dan tinggal di Lauriergracht No. 37.'",
        "Kisah Saijah dan Adinda di dalamnya menggambarkan penderitaan petani yang kerbaunya dirampas.",
        "Pramoedya Ananta Toer menyebutnya 'buku yang membunuh kolonialisme'."
      ],
      effects: [["Undang-Undang Agraria 1870", "Kritik terhadap Tanam Paksa membuka jalan bagi perkebunan swasta."], ["Politik Etis", "Rasa bersalah yang dipupuk novel ini ikut melahirkan 'politik balas budi'."]]
    },
    {
      title: "Bank Overend Gurney runtuh", checked: true, region: "eropa", field: "ekonomi",
      date: "1866-05-10", sources: ["https://en.wikipedia.org/wiki/Overend,_Gurney_and_Company"],
      context: "Overend, Gurney and Company, dijuluki 'bank para bankir' London, berhenti membayar setelah Bank of England menolak menolongnya. Keesokan harinya rush terjadi di London, Liverpool, Manchester, dan kota-kota lain.",
      facts: [
        "Utangnya sekitar 11 juta pound saat runtuh, angka raksasa untuk zamannya.",
        "Hari kepanikan itu, Jumat 11 Mei 1866, dikenal di London sebagai 'Black Friday'.",
        "Krisis ini mengilhami Walter Bagehot menulis Lombard Street (1873), buku tentang kapan bank sentral harus menolong bank yang panik."
      ]
    },
    {
      title: "Panik 1873", checked: true, region: "eropa", field: "ekonomi",
      date: "1873-05-09", sources: ["https://en.wikipedia.org/wiki/Panic_of_1873"],
      context: "Bursa Wina ambruk pada Mei, lalu pada September bank Jay Cooke di Amerika bangkrut karena utang proyek rel kereta. Kepanikan menjalar ke Eropa dan Amerika dan membuka masa lesu panjang yang di Inggris disebut Long Depression.",
      facts: [
        "Di Amerika, masa ini disebut 'Great Depression' sampai krisis 1929 merebut nama itu.",
        "Peralihan Jerman dan negara lain ke standar emas ikut menekan harga perak dan memperketat uang.",
        "Bursa New York sampai tutup sepuluh hari pada September 1873."
      ]
    },
    {
      title: "Krisis Baring 1890", checked: true, region: "eropa", field: "ekonomi",
      date: "1890-11", sources: ["https://en.wikipedia.org/wiki/Baring_crisis"],
      context: "Bank Barings di London hampir bangkrut karena terlalu banyak memegang obligasi Argentina yang tak bisa dibayar. Gubernur Bank of England, William Lidderdale, mengumpulkan bank-bank lain untuk menanggung utangnya, sehingga kepanikan besar bisa dicegah.",
      facts: [
        "Ekonomi Argentina menyusut sekitar 11 persen antara 1890 dan 1891.",
        "Bank of England tidak menalangi sendirian: bank-bank London diajak patungan menjamin utang Barings.",
        "Seabad kemudian, pada 1995, Barings runtuh sungguhan karena kerugian satu pedagangnya, Nick Leeson."
      ]
    },
    {
      title: "Xenophon menulis Oeconomicus", checked: true, region: "eropa", field: "ekonomi",
      date: "-370", approx: true, note: "Tahun penulisannya perkiraan.",
      sources: ["https://en.wikipedia.org/wiki/Oeconomicus", "https://en.wikipedia.org/wiki/Economy#Etymology"],
      context: "Xenophon, murid Sokrates, menulis dialog tentang cara mengurus rumah tangga dan pertanian: membagi kerja, menyimpan barang, dan mengatur harta supaya cukup. Judulnya berasal dari kata Yunani oikonomia, gabungan oikos (rumah tangga) dan nomos (aturan, pengelolaan). Dari kata inilah lahir kata 'ekonomi'.",
      facts: [
        "Arti asli oikonomia adalah 'mengurus rumah tangga', yang di Yunani kuno mencakup keluarga, budak, ladang, ternak, dan harta.",
        "Sering disebut salah satu tulisan ekonomi tertua di dunia Barat.",
        "Kata yang sama juga memberi arti 'hemat' yang masih kita pakai: ekonomis, kelas ekonomi, economical."
      ],
      effects: [["Aristoteles memisahkan mengurus rumah tangga dari mengejar uang", "Aristoteles melanjutkan pembahasan oikonomia dan menarik batas antara memenuhi kebutuhan dan menumpuk uang."]]
    },
    {
      title: "Aristoteles memisahkan mengurus rumah tangga dari mengejar uang", checked: true, region: "eropa", field: "ekonomi",
      date: "-350", approx: true, note: "Tahun penulisannya perkiraan.",
      sources: ["https://en.wikipedia.org/wiki/Chrematistics", "https://en.wikipedia.org/wiki/Politics_(Aristotle)"],
      context: "Dalam buku Politika, Aristoteles membedakan oikonomia, mengelola harta untuk memenuhi kebutuhan hidup, dari chrematistike, mencari uang demi uang itu sendiri. Yang pertama ia anggap wajar karena ada batasnya; yang kedua ia curigai karena tak pernah merasa cukup.",
      facts: [
        "Ia juga mengecam meminjamkan uang dengan bunga, karena menurutnya uang tidak seharusnya 'beranak' uang.",
        "Pandangan ini sangat memengaruhi pemikir Abad Pertengahan, termasuk larangan riba di gereja.",
        "Perdebatan 'cukup' versus 'terus menumpuk' masih terasa sampai sekarang."
      ]
    },
    {
      title: "Montchrestien memperkenalkan istilah ekonomi politik", checked: true, region: "eropa", field: "ekonomi",
      date: "1615", sources: ["https://en.wikipedia.org/wiki/Antoine_de_Montchrestien", "https://en.wikipedia.org/wiki/Political_economy"],
      context: "Antoine de Montchrestien, penulis Prancis, menerbitkan Traicté de l'œconomie politique dan memakai istilah 'ekonomi politik' untuk pertama kalinya. Yang diurus bukan lagi rumah tangga keluarga, tapi 'rumah tangga' sebuah negara: perdagangan, industri, dan kekayaan raja serta rakyatnya.",
      facts: [
        "Bukunya dipersembahkan kepada Raja Louis XIII dan ibunya, Marie de' Medici.",
        "Ia mendorong negara melindungi industri dan pedagangnya sendiri, ciri pemikiran merkantilis.",
        "Selama sekitar 250 tahun berikutnya, bidang ini disebut political economy, termasuk oleh Adam Smith."
      ],
      effects: [["Adam Smith menerbitkan The Wealth of Nations", "Smith menulis dalam tradisi ekonomi politik, tapi menolak gagasan merkantilis bahwa negara kaya karena menumpuk emas."]]
    },
    {
      title: "Alfred Marshall menerbitkan Principles of Economics", checked: true, region: "eropa", field: "ekonomi",
      date: "1890", sources: ["https://en.wikipedia.org/wiki/Principles_of_Economics_(Marshall_book)", "https://en.wikipedia.org/wiki/Alfred_Marshall"],
      context: "Profesor Cambridge Alfred Marshall menerbitkan buku teks yang menjadi pegangan ekonom selama puluhan tahun. Bukunya ikut mempopulerkan nama 'economics' menggantikan 'political economy', seiring ilmu ini mulai memakai matematika dan ingin tampil netral seperti physics.",
      facts: [
        "Marshall mempopulerkan grafik permintaan dan penawaran yang masih diajarkan di sekolah sampai sekarang.",
        "Ia mengibaratkan harga seperti gunting: permintaan dan penawaran adalah dua bilahnya, dan tak ada yang bisa memotong sendirian.",
        "Salah satu muridnya adalah John Maynard Keynes."
      ],
      effects: [["Lionel Robbins mendefinisikan ekonomi sebagai ilmu kelangkaan", "Setelah ekonomi jadi ilmu tersendiri, ekonom mulai berdebat apa sebenarnya yang dipelajari ilmu ini."]]
    },
    {
      title: "Lionel Robbins mendefinisikan ekonomi sebagai ilmu kelangkaan", checked: true, region: "eropa", field: "ekonomi",
      date: "1932", sources: ["https://en.wikipedia.org/wiki/An_Essay_on_the_Nature_and_Significance_of_Economic_Science", "https://en.wikipedia.org/wiki/Scarcity"],
      context: "Ekonom London School of Economics Lionel Robbins menulis bahwa ekonomi adalah ilmu yang mempelajari perilaku manusia dalam menghadapi tujuan yang banyak dengan sarana yang langka dan bisa dipakai untuk berbagai keperluan. Definisi ini menjadikan kelangkaan dan pilihan sebagai inti ilmu ekonomi.",
      facts: [
        "Inti definisinya: keinginan tidak terbatas, sumber daya terbatas, jadi orang harus memilih.",
        "Setiap pilihan punya opportunity cost: hal terbaik yang dilepas karena memilih yang lain.",
        "Sampai sekarang definisi ini yang paling sering muncul di halaman pertama buku pelajaran ekonomi."
      ]
    },
    {
      title: "Buku Thomas Mun, pegangan kaum merkantilis, terbit", checked: true, region: "eropa", field: "ekonomi",
      date: "1664", sources: ["https://en.wikipedia.org/wiki/Thomas_Mun", "https://en.wikipedia.org/wiki/Mercantilism"],
      context: "Di zaman VOC dan East India Company, raja dan pedagang Eropa percaya negara kaya kalau emas dan peraknya menumpuk. Thomas Mun, direktur East India Company Inggris, menulis aturannya: jual ke luar negeri lebih banyak daripada yang dibeli, supaya emas mengalir masuk.",
      facts: [
        "Ditulis sekitar 1620 sampai 1630, tapi baru diterbitkan anaknya pada 1664, setelah Mun wafat (1641).",
        "Judulnya: England's Treasure by Forraign Trade. Adam Smith menganggap buku ini contoh paling khas cara berpikir merkantilis.",
        "Merkantilisme mendorong tarif impor, monopoli dagang, dan koloni sebagai sumber bahan mentah murah."
      ],
      effects: [["Adam Smith menerbitkan The Wealth of Nations", "Smith menulis bukunya sebagian untuk membantah merkantilisme: kekayaan bangsa adalah barang yang diproduksi, bukan emas yang ditimbun."]]
    },
    {
      title: "Quesnay menggambar Tableau économique", checked: true, region: "eropa", field: "ekonomi",
      date: "1759", sources: ["https://en.wikipedia.org/wiki/Tableau_%C3%A9conomique", "https://en.wikipedia.org/wiki/Fran%C3%A7ois_Quesnay", "https://en.wikipedia.org/wiki/Physiocracy"],
      context: "François Quesnay, dokter raja di Istana Versailles, menggambar satu tabel yang menunjukkan bagaimana hasil panen mengalir di antara petani, pemilik tanah, dan pengrajin. Kelompoknya, kaum fisiokrat, percaya kekayaan sejati lahir dari tanah, bukan dari emas yang ditimbun.",
      facts: [
        "Ini salah satu model pertama yang menggambarkan ekonomi sebagai aliran yang berputar, mirip darah di tubuh. Wajar, Quesnay memang dokter.",
        "Kaum fisiokrat menentang aturan dagang yang berbelit dan ingin pajak cukup dipungut dari tanah.",
        "Adam Smith bertemu Quesnay di Paris saat berkunjung ke Prancis tahun 1764 sampai 1766, dan memujinya di The Wealth of Nations."
      ],
      effects: [["Adam Smith menerbitkan The Wealth of Nations", "Smith menyerap gagasan fisiokrat bahwa ekonomi berjalan sendiri tanpa perlu banyak diatur."]]
    },
    {
      title: "Ricardo menjelaskan keunggulan komparatif", checked: true, "who": ["David Ricardo"], region: "eropa", field: "ekonomi",
      date: "1817-04-19", sources: ["https://en.wikipedia.org/wiki/On_the_Principles_of_Political_Economy_and_Taxation", "https://en.wikipedia.org/wiki/Comparative_advantage"],
      context: "David Ricardo, stockbroker London yang jadi ekonom, menunjukkan sesuatu yang tidak terduga: dua negara tetap sama-sama untung berdagang walaupun salah satunya lebih jago membuat semua barang. Kuncinya, masing-masing fokus pada barang yang paling efisien ia buat dibanding barang lain.",
      facts: [
        "Bukunya, On the Principles of Political Economy and Taxation, pertama terbit 19 April 1817.",
        "Contohnya terkenal: Inggris membuat kain, Portugal membuat anggur, lalu keduanya saling tukar.",
        "Keunggulan komparatif masih jadi dasar argumen perdagangan bebas sampai sekarang."
      ]
    },
    {
      title: "Marx menerbitkan Das Kapital", checked: true, "who": ["Karl Marx"], region: "eropa", field: "ekonomi",
      date: "1867-09", sources: ["https://en.wikipedia.org/wiki/Das_Kapital", "https://en.wikipedia.org/wiki/Marxian_economics"],
      context: "Di masa pabrik-pabrik Inggris mempekerjakan buruh berjam-jam dengan upah kecil, Karl Marx menulis bahwa untung pemilik modal berasal dari kerja buruh yang tidak dibayar penuh. Menurutnya kapitalisme akan terus dilanda krisis dan akhirnya digantikan sistem lain.",
      facts: [
        "Naskah jilid pertama diserahkan ke penerbit Otto Meissner di Hamburg pada April 1867 dan terbit bulan September.",
        "Hanya jilid pertama terbit semasa Marx hidup. Jilid kedua (1885) dan ketiga (1894) disusun Friedrich Engels dari catatannya.",
        "Gagasannya menjadi dasar ideologi negara-negara komunis abad ke-20."
      ]
    },
    {
      title: "Revolusi marginal: Menger dan Jevons", checked: true, region: "eropa", field: "ekonomi",
      date: "1871", sources: ["https://en.wikipedia.org/wiki/Marginalism", "https://en.wikipedia.org/wiki/Austrian_school_of_economics"],
      context: "Kenapa air yang kita butuhkan untuk hidup murah, sementara berlian yang tidak penting mahal? Tahun 1871 Carl Menger di Wina dan William Stanley Jevons di Inggris, tanpa saling kenal, memberi jawaban yang sama: harga ditentukan oleh guna satu unit tambahan (marginal), bukan guna totalnya.",
      facts: [
        "Air berlimpah, jadi segelas air tambahan nyaris tak berguna. Berlian langka, jadi satu butir tambahan sangat dihargai.",
        "Léon Walras di Swiss sampai ke gagasan serupa beberapa tahun kemudian.",
        "Buku Menger tahun 1871 dianggap awal Austrian School. Sejak saat ini ilmu ekonomi makin banyak memakai matematika."
      ],
      effects: [["Alfred Marshall menerbitkan Principles of Economics", "Marshall menggabungkan pikiran marginal dengan biaya produksi menjadi grafik permintaan dan penawaran."]]
    },
    {
      title: "Hayek menerbitkan The Road to Serfdom", checked: true, "who": ["Friedrich Hayek"], region: "eropa", field: "ekonomi",
      date: "1944-03", sources: ["https://en.wikipedia.org/wiki/The_Road_to_Serfdom", "https://en.wikipedia.org/wiki/Austrian_school_of_economics"],
      context: "Di tengah Perang Dunia II, banyak negara mengatur ekonominya dari pusat. Friedrich Hayek, ekonom Austrian School, memperingatkan: perencanaan ekonomi oleh negara, sebaik apa pun niatnya, pelan-pelan mengikis kebebasan warganya.",
      facts: [
        "Terbit di Inggris oleh Routledge pada Maret 1944 dan langsung laris, padahal kertas sedang dijatah karena perang.",
        "Hayek berbagi Hadiah Nobel Ekonomi 1974 dengan Gunnar Myrdal, yang pandangannya justru berseberangan.",
        "Hayek dan Keynes adalah rival intelektual terbesar abad ke-20: pasar bebas lawan campur tangan pemerintah."
      ]
    },
    {
      title: "Friedman dan Schwartz menerbitkan A Monetary History", checked: true, "who": ["Milton Friedman"], region: "amerika", field: "ekonomi",
      date: "1963", sources: ["https://en.wikipedia.org/wiki/A_Monetary_History_of_the_United_States", "https://en.wikipedia.org/wiki/Monetarism"],
      context: "Milton Friedman dan Anna Schwartz meneliti data uang Amerika dari 1867 sampai 1960. Kesimpulan mereka: Great Depression jadi parah karena bank sentral membiarkan jumlah uang menyusut, dan inflasi selalu soal terlalu banyak uang yang dicetak.",
      facts: [
        "Kalimat paling terkenal aliran ini: inflasi selalu dan di mana pun adalah fenomena moneter.",
        "Mereka mulai menulis akhir 1940-an, lalu terbit lewat Princeton University Press tahun 1963.",
        "Aliran ini disebut monetarisme dan menantang Keynesian yang sedang berjaya."
      ],
      effects: [["Volcker menaikkan suku bunga", "Volcker memakai cara pandang monetaris: rem jumlah uang untuk mematikan inflasi, meski harus ada resesi."]]
    },
    {
      title: "Kahneman dan Tversky menerbitkan teori prospek", checked: true, "who": ["Daniel Kahneman", "Amos Tversky"], region: "amerika", field: "ekonomi",
      date: "1979", sources: ["https://en.wikipedia.org/wiki/Prospect_theory", "https://en.wikipedia.org/wiki/Behavioral_economics"],
      context: "Ekonomi lama menganggap manusia selalu menghitung untung rugi dengan rasional. Dua psikolog, Daniel Kahneman dan Amos Tversky, menunjukkan lewat percobaan bahwa orang jauh lebih takut rugi daripada senang untung, dan keputusannya berubah tergantung cara pilihan disajikan.",
      facts: [
        "Rasa sakit kehilangan Rp100 ribu terasa lebih besar daripada senangnya mendapat Rp100 ribu. Ini disebut loss aversion.",
        "Kahneman meraih Nobel Ekonomi 2002. Tversky sudah wafat sehingga tidak bisa ikut menerima.",
        "Dari sini lahir behavioral economics. Richard Thaler, penulis Nudge, meraih Nobel 2017."
      ]
    },
    {
      title: "Reagan memangkas pajak besar-besaran", checked: true, region: "amerika", field: "ekonomi",
      date: "1981-08-13", sources: ["https://en.wikipedia.org/wiki/Economic_Recovery_Tax_Act_of_1981", "https://en.wikipedia.org/wiki/Supply-side_economics"],
      context: "Setelah satu dekade inflasi dan ekonomi lesu, Presiden Reagan mencoba resep supply-side economics: turunkan pajak supaya orang dan perusahaan lebih semangat bekerja dan berinvestasi. Pendukungnya berharap penerimaan pajak tidak turun karena ekonomi tumbuh lebih cepat.",
      facts: [
        "Tarif pajak penghasilan tertinggi turun dari 70 persen menjadi 50 persen, yang terendah dari 14 menjadi 11 persen.",
        "Gagasannya bersandar pada kurva Laffer: tarif pajak yang terlalu tinggi bisa justru mengurangi penerimaan negara.",
        "Ekonomi memang tumbuh, tapi defisit anggaran Amerika ikut membengkak. Sampai sekarang ekonom masih berdebat soal dampaknya."
      ]
    },
    {
      title: "McLean Industries melakukan leveraged buyout pertama", checked: true, region: "amerika", field: "bisnis",
      date: "1955-01", sources: ["https://en.wikipedia.org/wiki/Leveraged_buyout", "https://en.wikipedia.org/wiki/Malcom_McLean"],
      context: "Malcom McLean, pengusaha truk yang kelak menciptakan kontainer pengiriman modern, membeli perusahaan kapal Pan-Atlantic Steamship lewat McLean Industries. Uangnya sebagian besar pinjaman, dengan aset perusahaan yang dibeli sebagai jaminan. Ini dianggap leveraged buyout (LBO) pertama.",
      facts: [
        "Mei 1955 McLean menyusul membeli Waterman Steamship dengan cara yang sama.",
        "April 1956 kapal Ideal-X milik McLean berlayar dari Newark membawa kontainer. Dari sini perdagangan dunia jadi jauh lebih murah.",
        "Pola ini nanti dipakai firma private equity: beli perusahaan dengan utang, perbaiki, lalu jual."
      ],
      effects: [["KKR didirikan", "Dua puluh tahun kemudian, LBO dijadikan bisnis tersendiri oleh firma khusus."]]
    },
    {
      title: "KKR didirikan", checked: true, region: "amerika", field: "bisnis",
      date: "1976", sources: ["https://en.wikipedia.org/wiki/KKR_%26_Co."],
      context: "Tiga bankir Bear Stearns, Jerome Kohlberg, Henry Kravis, dan George Roberts, keluar setelah kantornya menolak membentuk dana investasi sendiri. Mereka mendirikan firma khusus untuk membeli perusahaan dengan utang: model bisnis private equity modern.",
      facts: [
        "Sasaran awal mereka perusahaan keluarga yang didirikan setelah Perang Dunia II dan pendirinya bingung mencari penerus.",
        "Kini KKR mengelola aset ratusan miliar dolar.",
        "Sekarang KKR juga memberi pinjaman (private credit), membeli infrastruktur, properti, dan perusahaan asuransi."
      ],
      effects: [["KKR mengambil alih RJR Nabisco", "Dua belas tahun kemudian KKR memenangkan pengambilalihan terbesar di zamannya."]]
    },
    {
      title: "Blackstone didirikan", checked: true, region: "amerika", field: "bisnis",
      date: "1985", sources: ["https://en.wikipedia.org/wiki/Blackstone_Inc."],
      context: "Peter Peterson dan Stephen Schwarzman, dua mantan bankir Lehman Brothers, mendirikan Blackstone sebagai firma penasihat merger dan akuisisi. Sejak awal mereka ingin masuk private equity, tapi sulit mengumpulkan dana pertama karena belum pernah memimpin satu pun LBO.",
      facts: [
        "Per September 2025 Blackstone mengelola aset 1,2 triliun dolar, firma investasi alternatif terbesar di dunia.",
        "Bisnisnya kini meliputi private equity, properti, kredit, infrastruktur, dan hedge fund.",
        "Dari 1987 sampai 2007 Blackstone menanam sekitar 20 miliar dolar di 109 transaksi private equity."
      ],
      effects: [["Blackstone melantai di bursa", "Dua puluh dua tahun kemudian, firma yang tadinya privat ini menjual sahamnya ke publik."]]
    },
    {
      title: "KKR mengambil alih RJR Nabisco", checked: true, region: "amerika", field: "bisnis",
      date: "1988-11", sources: ["https://en.wikipedia.org/wiki/RJR_Nabisco", "https://en.wikipedia.org/wiki/Barbarians_at_the_Gate"],
      context: "Pimpinan RJR Nabisco, perusahaan rokok dan biskuit raksasa, mengumumkan ingin membeli sendiri perusahaannya dengan harga 75 dolar per saham. KKR ikut menawar, dan perang tawaran selama Oktober sampai November 1988 berakhir dengan LBO senilai 25 miliar dolar, terbesar saat itu.",
      facts: [
        "Tawaran akhir KKR 109 dolar per saham diterima direksi, walau tawaran manajemen sempat lebih tinggi di atas kertas.",
        "Kisahnya ditulis jadi buku Barbarians at the Gate (1989) dan film HBO (1993).",
        "Transaksi ini menjadi simbol keserakahan era 1980-an: utang menumpuk demi keuntungan segelintir orang."
      ]
    },
    {
      title: "Blackstone melantai di bursa", checked: true, region: "amerika", field: "bisnis",
      date: "2007-06-21", sources: ["https://en.wikipedia.org/wiki/Blackstone_Inc."],
      context: "Di puncak demam buyout, Blackstone menjual 12,3 persen sahamnya ke publik senilai 4,13 miliar dolar, IPO terbesar di Amerika sejak 2002. Di tahun yang sama Blackstone membeli jaringan Hilton seharga 26 miliar dolar, transaksi terbesarnya.",
      facts: [
        "Tahun 2006 dan 2007 adalah masa buyout raksasa karena utang sangat murah.",
        "Setahun kemudian krisis keuangan 2008 datang dan pinjaman untuk LBO nyaris berhenti.",
        "Hilton akhirnya kembali melantai di bursa tahun 2013 dan jadi salah satu transaksi paling untung dalam sejarah private equity."
      ]
    },
    {
      title: "IMF: private credit tembus 2 triliun dolar", checked: true, region: "amerika", field: "ekonomi",
      date: "2024-04", sources: ["https://en.wikipedia.org/wiki/Private_credit"],
      context: "Setelah krisis 2008, aturan bank diperketat dan bank mengurangi pinjaman berisiko. Celahnya diisi dana private credit: pinjaman langsung dari dana investasi ke perusahaan, tanpa lewat bank. IMF memperkirakan pasarnya sudah sedikit di atas 2 triliun dolar dan meminta pengawasan lebih ketat.",
      facts: [
        "Perkiraan ukurannya berbeda-beda: IMF menyebut sedikit di atas 2 triliun dolar, JPMorgan menyebut lebih besar.",
        "Dana private credit kini menjadi salah satu sumber utama pinjaman untuk leveraged buyout, menggeser bank.",
        "Pinjamannya tidak diperdagangkan di bursa, sehingga sulit diketahui berapa nilai sebenarnya saat krisis."
      ]
    },
    {
      title: "Venesia menerbitkan prestiti, cikal bakal obligasi negara", checked: true, region: "eropa", field: "ekonomi",
      date: "1172", sources: ["https://en.wikipedia.org/wiki/Government_bond"],
      context: "Republik Venesia butuh uang untuk perang dan pertahanan. Daripada menaikkan pajak, negara mewajibkan warga kaya meminjamkan uang dan membayar mereka bunga. Pinjaman paksa yang disebut prestiti ini termasuk aset pertama yang mirip obligasi negara.",
      facts: [
        "Prinsipnya sama dengan obligasi sekarang: negara meminjam, pemberi pinjaman menerima bunga rutin.",
        "Bedanya, prestiti diwajibkan. Obligasi modern dibeli secara sukarela.",
        "Negara-kota Italia seperti Venesia, Genoa, dan Florence juga melahirkan perbankan modern."
      ],
      effects: [["Inggris menerbitkan consol, obligasi tanpa jatuh tempo", "Ratusan tahun kemudian, utang negara berubah jadi surat berharga yang diperjualbelikan bebas."]]
    },
    {
      title: "Statute of Uses: Henry VIII menertibkan cikal bakal trust", checked: true, region: "eropa", field: "politik",
      date: "1536", sources: ["https://en.wikipedia.org/wiki/Statute_of_Uses", "https://en.wikipedia.org/wiki/Trust_law"],
      context: "Di Inggris, bangsawan biasa menitipkan tanahnya ke orang lain untuk dikelola bagi keluarganya (disebut use). Akibatnya tanah itu lolos dari pajak dan pungutan raja. Henry VIII yang sedang butuh uang memaksa parlemen membatasi cara ini. Pengacara lalu mencari celah baru, dan dari situlah trust modern berkembang.",
      facts: [
        "Dalam trust ada tiga pihak: settlor (pemilik harta yang menitipkan), trustee (pengelola yang memegang harta secara hukum), dan beneficiary (yang menikmati hasilnya).",
        "Undang-undangnya diajukan 1535 dan disahkan 1536.",
        "Trust fund keluarga kaya sekarang memakai prinsip yang sama: harta dipegang pengelola, hasilnya dibagikan ke ahli waris sesuai aturan pendirinya."
      ]
    },
    {
      title: "Inggris menerbitkan consol, obligasi tanpa jatuh tempo", checked: true, region: "eropa", field: "ekonomi",
      date: "1751", sources: ["https://en.wikipedia.org/wiki/Consol_(bond)", "https://en.wikipedia.org/wiki/Bank_of_England"],
      context: "Pemerintah Inggris menyatukan banyak utang lamanya menjadi satu jenis surat utang lewat Bank of England: consol, singkatan dari consolidated annuities. Uniknya, consol tidak punya tanggal jatuh tempo. Pemegangnya menerima bunga selamanya, kecuali pemerintah memutuskan melunasinya.",
      facts: [
        "Obligasi tanpa jatuh tempo disebut obligasi abadi (perpetual bond).",
        "Consol bisa diperjualbelikan, jadi pemegangnya tidak harus menunggu dilunasi untuk mendapat uangnya kembali.",
        "Semua consol yang tersisa akhirnya sudah dilunasi pemerintah Inggris."
      ]
    },
    {
      title: "Van Ketwich membuat dana investasi pertama", checked: true, region: "eropa", field: "ekonomi",
      date: "1774", approx: true, sources: ["https://en.wikipedia.org/wiki/Mutual_fund"],
      context: "Setelah krisis kredit 1772 sampai 1773 membuat banyak orang rugi, pengusaha Amsterdam Abraham van Ketwich membuat dana bernama Eendragt Maakt Magt, artinya persatuan menciptakan kekuatan. Uang banyak investor kecil dikumpulkan lalu disebar ke banyak investasi supaya risikonya terbagi.",
      facts: [
        "Inilah cikal bakal reksa dana: patungan supaya investor kecil bisa ikut berinvestasi dengan risiko yang tersebar.",
        "Reksa dana terbuka pertama yang unitnya bisa dijual kembali kapan saja lahir di Amerika tahun 1924: Massachusetts Investors Trust.",
        "Di Indonesia, reksa dana sekarang bisa dibeli mulai puluhan ribu rupiah lewat aplikasi."
      ],
      effects: [["Bogle meluncurkan index fund pertama", "Dua abad kemudian, ide patungan ini dibuat semurah mungkin: beli semua saham di indeks."]]
    },
    {
      title: "Kesepakatan Buttonwood, cikal bakal Bursa New York", checked: true, region: "amerika", field: "ekonomi",
      date: "1792-05-17", sources: ["https://en.wikipedia.org/wiki/Buttonwood_Agreement"],
      context: "Dua puluh empat broker terkemuka New York menandatangani kesepakatan di 68 Wall Street: mereka hanya berdagang di antara mereka sendiri, tanpa juru lelang, dengan komisi minimum yang sama. Kelompok inilah yang kemudian menjadi Bursa Saham New York (NYSE).",
      facts: [
        "Dinamai Buttonwood karena para broker biasa berkumpul di bawah pohon buttonwood (sejenis platanus) di Wall Street.",
        "Komisi minimum warisan kesepakatan ini baru dihapus pengawas pasar modal Amerika tahun 1975.",
        "Bursa saham tertua yang modern tetap Amsterdam, yang lahir untuk memperdagangkan saham VOC sejak 1602."
      ]
    },
    {
      title: "Goldman Sachs didirikan", checked: true, region: "amerika", field: "bisnis",
      date: "1869", sources: ["https://en.wikipedia.org/wiki/Goldman_Sachs", "https://en.wikipedia.org/wiki/Commercial_paper"],
      context: "Marcus Goldman membuka kantor satu ruangan di basement di New York. Firmanya merintis pemakaian commercial paper: surat utang jangka pendek yang membantu pengusaha mendapat uang cepat. Commercial paper adalah salah satu isi utama money market.",
      facts: [
        "Goldman Sachs dikenal sebagai perintis pemakaian commercial paper untuk para pengusaha.",
        "Money market adalah tempat pinjam-meminjam jangka pendek, biasanya kurang dari setahun.",
        "Goldman Sachs kemudian menjadi salah satu bank investasi terbesar di dunia."
      ]
    },
    {
      title: "Standard Oil Trust dibentuk", checked: true, region: "amerika", field: "bisnis",
      date: "1882-01-02", sources: ["https://en.wikipedia.org/wiki/Standard_Oil"],
      who: ["John D. Rockefeller Sr."],
      context: "Rockefeller dan rekan-rekannya menyerahkan saham puluhan perusahaan minyak di berbagai negara bagian kepada satu kelompok trustee. Lewat trust ini, semuanya dikendalikan dari satu meja. Bentuk ini ditiru perusahaan raksasa lain, sampai kata trust di Amerika berarti monopoli.",
      facts: [
        "Dari sinilah istilah antitrust: undang-undang untuk melawan monopoli.",
        "Trust bisnis seperti ini berbeda dengan trust fund keluarga, tapi prinsip hukumnya sama: harta dipegang trustee untuk kepentingan orang lain.",
        "Kerajaan bisnis Standard Oil bertahan sampai 1911, ketika Mahkamah Agung Amerika memecahnya."
      ],
      effects: [["Standard Oil dipecah", "Kekuasaan trust ini akhirnya dibongkar lewat undang-undang antitrust."]]
    },
    {
      title: "Indeks Dow Jones pertama diterbitkan", checked: true, region: "amerika", field: "ekonomi",
      date: "1896-05-26", sources: ["https://en.wikipedia.org/wiki/Dow_Jones_Industrial_Average"],
      context: "Wartawan Charles Dow ingin satu angka yang menggambarkan naik-turunnya stock market. Ia merata-ratakan harga 12 saham perusahaan industri besar. Lahirlah indeks saham: satu angka untuk membaca suasana seluruh bursa.",
      facts: [
        "Nilai awalnya sekitar 40.",
        "Di Indonesia, indeks yang paling sering disebut adalah IHSG (Indeks Harga Saham Gabungan).",
        "Indeks juga memungkinkan index fund: membeli semua saham di dalamnya tanpa memilih-milih."
      ]
    },
    {
      title: "Amerika mulai melelang Treasury bills", checked: true, region: "amerika", field: "ekonomi",
      date: "1929", sources: ["https://en.wikipedia.org/wiki/United_States_Treasury_security"],
      context: "Pemerintah Amerika meniru Inggris: surat utang jangka pendek negara (Treasury bills) dijual lewat lelang kepada penawar harga tertinggi. T-bill menjadi alat money market paling aman di dunia, tempat bank, perusahaan, dan dana money market menyimpan uang untuk beberapa minggu atau bulan.",
      facts: [
        "T-bill tidak membayar bunga. Ia dijual di bawah nilai nominal, dan selisihnya adalah keuntungan pembeli.",
        "Jangka waktunya pendek, paling lama sekitar satu tahun.",
        "Indonesia punya versi serupa: Surat Perbendaharaan Negara (SPN)."
      ]
    },
    {
      title: "ARD, firma venture capital pertama, berdiri", checked: true, region: "amerika", field: "bisnis",
      date: "1946", sources: ["https://en.wikipedia.org/wiki/American_Research_and_Development_Corporation", "https://en.wikipedia.org/wiki/Venture_capital"],
      context: "Profesor Harvard Georges Doriot memimpin American Research and Development Corporation di Boston, firma yang sengaja menanam uang di perusahaan baru yang berisiko tinggi. Inilah lahirnya venture capital modern.",
      facts: [
        "Tahun 1957 ARD menanam 70 ribu dolar di Digital Equipment Corporation (DEC). Nilainya kemudian melonjak berlipat-lipat dan menjadi kisah sukses venture capital pertama.",
        "Murid-murid Doriot ikut mendanai Fairchild Semiconductor dan Intel, cikal bakal Silicon Valley.",
        "Venture capital bertaruh pada banyak startup sekaligus: sebagian besar gagal, tapi satu yang sukses besar bisa menutup semuanya."
      ]
    },
    {
      title: "Alfred Winslow Jones membuat hedge fund pertama", checked: true, region: "amerika", field: "ekonomi",
      date: "1949", sources: ["https://en.wikipedia.org/wiki/Alfred_Winslow_Jones", "https://en.wikipedia.org/wiki/Hedge_fund"],
      context: "Wartawan dan sosiolog Alfred Winslow Jones membuat dana yang membeli saham yang ia anggap bagus sekaligus melakukan short selling pada saham yang ia anggap jelek. Kalau pasar jatuh, kerugian di satu sisi ditutup untung di sisi lain. Ia menyebutnya hedged fund, dana yang dilindungi.",
      facts: [
        "Strategi beli dan short selling sekaligus ini disebut long-short.",
        "Jones mengambil 20 persen dari keuntungan, tanpa biaya kelola tetap. Belakangan hedge fund lain menambahkan biaya kelola sekitar 2 persen, sehingga lahir skema '2 and 20'.",
        "Hedge fund hanya boleh menerima investor kaya dan lembaga, sehingga aturannya lebih longgar daripada reksa dana."
      ],
      effects: [["Soros dan Rogers mendirikan Quantum Fund", "Generasi berikutnya membawa hedge fund ke taruhan besar di mata uang dan negara."]]
    },
    {
      title: "Reserve Fund, reksa dana pasar uang pertama", checked: true, region: "amerika", field: "ekonomi",
      date: "1971", sources: ["https://en.wikipedia.org/wiki/Money_market_fund"],
      context: "Saat itu aturan Amerika (Regulation Q) membatasi bunga rekening bank, sementara bunga surat utang jangka pendek bisa lebih tinggi. Bruce Bent dan Henry Brown membuat Reserve Fund: uang banyak orang dikumpulkan lalu ditaruh di money market, sehingga orang biasa ikut menikmati bunganya.",
      facts: [
        "Reksa dana pasar uang menaruh uang di T-bill, deposito, dan commercial paper yang jatuh temponya pendek.",
        "Nilainya dijaga tetap 1 dolar per unit, sehingga terasa seaman tabungan, padahal tidak dijamin.",
        "Di Indonesia, reksa dana pasar uang sering jadi pilihan pertama investor pemula."
      ],
      effects: [["Reserve Primary Fund jatuh di bawah 1 dolar", "Tiga puluh tujuh tahun kemudian, dana penerusnya menjadi korban krisis 2008."]]
    },
    {
      title: "Istilah angel investor dipakai untuk pemodal startup", checked: true, region: "amerika", field: "bisnis",
      date: "1978", sources: ["https://en.wikipedia.org/wiki/Angel_investor"],
      context: "Profesor William Wetzel dari University of New Hampshire meneliti dari mana pengusaha mendapat modal awal. Ia memakai kata angel, istilah dari dunia teater Broadway untuk orang kaya yang mendanai pertunjukan yang nyaris tutup, untuk orang kaya yang menanam uang pribadinya di usaha rintisan.",
      facts: [
        "Angel investor memakai uangnya sendiri, beda dengan venture capital yang mengelola uang orang lain.",
        "Biasanya angel masuk paling awal, saat usahanya baru berupa ide dan tim kecil.",
        "Imbalannya saham dengan harga murah. Risikonya: kebanyakan startup gagal dan uangnya hilang."
      ]
    },
    {
      title: "Drexel Burnham Lambert bangkrut, akhir era junk bond", checked: true, region: "amerika", field: "bisnis",
      date: "1990-02", sources: ["https://en.wikipedia.org/wiki/Drexel_Burnham_Lambert", "https://en.wikipedia.org/wiki/High-yield_debt"],
      context: "Sepanjang 1980-an, Michael Milken di bank Drexel menjual obligasi berbunga tinggi dari perusahaan berisiko, dijuluki junk bond, untuk membiayai banyak leveraged buyout. Setelah terbongkar praktik ilegal di pasar junk bond, Drexel terpaksa bangkrut pada Februari 1990.",
      facts: [
        "Milken pernah dibayar ratusan juta dolar dalam setahun, termasuk sekitar 550 juta dolar pada 1987.",
        "Junk bond adalah obligasi dengan peringkat kredit rendah: bunganya tinggi karena risiko gagal bayarnya juga tinggi.",
        "Sekarang namanya lebih halus: obligasi high yield."
      ]
    },
    {
      title: "Bechtolsheim memberi cek 100 ribu dolar untuk Google", checked: true, region: "amerika", field: "bisnis",
      date: "1998-09", sources: ["https://en.wikipedia.org/wiki/Andy_Bechtolsheim", "https://en.wikipedia.org/wiki/History_of_Google"],
      context: "Larry Page dan Sergey Brin masih mahasiswa Stanford dengan mesin pencari buatan sendiri. Andy Bechtolsheim, salah satu pendiri Sun Microsystems, menjadi salah satu investor pertama Google dengan 100 ribu dolar. David Cheriton menanam jumlah yang sama.",
      facts: [
        "Contoh klasik angel investor: orang yang sudah sukses menanam uang pribadinya di startup yang baru seumur jagung.",
        "Investasi kecil di tahap paling awal bisa bernilai miliaran dolar kalau startupnya berhasil.",
        "Setelah angel, Google mendapat dana dari firma venture capital Sequoia dan Kleiner Perkins tahun 1999."
      ]
    },
    {
      title: "LTCM runtuh dan diselamatkan 14 bank", checked: true, region: "amerika", field: "ekonomi",
      date: "1998-09-23", sources: ["https://en.wikipedia.org/wiki/Long-Term_Capital_Management"],
      context: "Long-Term Capital Management adalah hedge fund berisi para jenius, termasuk peraih Nobel Myron Scholes dan Robert Merton. Mereka memakai utang sangat besar untuk taruhan kecil yang dianggap pasti. Krisis Asia 1997 dan krisis Rusia 1998 membuat taruhannya berbalik, dan LTCM rugi 4,6 miliar dolar dalam kurang dari empat bulan.",
      facts: [
        "Bank sentral New York mengumpulkan 14 bank untuk menyuntikkan 3,6 miliar dolar, karena takut kejatuhan LTCM menyeret seluruh sistem keuangan.",
        "Pelajarannya: model matematika secanggih apa pun bisa salah, dan utang besar membuat kesalahan kecil jadi bencana.",
        "Kisah ini sering disebut contoh hedge fund yang terlalu besar untuk dibiarkan jatuh."
      ]
    },
    {
      title: "Peter Thiel menjadi investor luar pertama Facebook", checked: true, region: "amerika", field: "bisnis",
      date: "2004-08", sources: ["https://en.wikipedia.org/wiki/Peter_Thiel"],
      context: "Facebook baru berumur beberapa bulan dan masih dijalankan mahasiswa. Peter Thiel, salah satu pendiri PayPal, menanam 500 ribu dolar untuk 10,2 persen saham. Ia menjadi investor luar pertama Facebook.",
      facts: [
        "Valuasi tersirat Facebook saat itu sekitar 5 juta dolar.",
        "Thiel kemudian mendirikan firma venture capital Founders Fund.",
        "Polanya umum di Silicon Valley: pendiri startup yang sukses menjadi angel investor bagi generasi berikutnya."
      ]
    },
    {
      title: "Reserve Primary Fund jatuh di bawah 1 dolar", checked: true, region: "amerika", field: "ekonomi",
      date: "2008-09-16", sources: ["https://en.wikipedia.org/wiki/Reserve_Primary_Fund", "https://en.wikipedia.org/wiki/Money_market_fund"],
      context: "Sehari setelah Lehman Brothers bangkrut, dana money market besar milik Reserve, perusahaan yang membuat dana money market pertama, harus mencoret commercial paper Lehman yang dipegangnya. Nilai unitnya turun ke 97 sen, di bawah 1 dolar. Peristiwa ini disebut breaking the buck, dan investor panik menarik uang dari dana money market lain.",
      facts: [
        "Untuk menghentikan kepanikan, Departemen Keuangan Amerika menjamin dana money market dengan dana sampai 50 miliar dolar.",
        "Pelajarannya: money market memang risikonya rendah, tapi bukan nol.",
        "Reserve Primary Fund akhirnya dilikuidasi."
      ]
    },
    {
      title: "Lloyd's: asuransi kapal lahir di kedai kopi", checked: true, region: "eropa", field: "bisnis",
      date: "1688", sources: ["https://en.wikipedia.org/wiki/Lloyd%27s_of_London"],
      context: "Edward Lloyd membuka kedai kopi di London yang ramai didatangi pelaut, pedagang, dan pemilik kapal. Di sana orang kaya mulai menanggung risiko kapal karam dengan imbalan premi. Kedai kopi ini menjadi cikal bakal Lloyd's of London, pasar asuransi paling terkenal di dunia.",
      facts: [
        "Catatan pertama tentang kedai kopi Lloyd muncul di koran London Gazette tahun 1688.",
        "Prinsip asuransi: banyak orang membayar sedikit (premi) supaya yang tertimpa musibah mendapat ganti rugi besar.",
        "Lloyd's sampai sekarang bukan perusahaan asuransi, melainkan pasar tempat para penanggung risiko bertemu."
      ]
    },
    {
      title: "Pasar beras Dojima memperdagangkan beras masa depan", checked: true, region: "asia", field: "ekonomi",
      date: "1710", sources: ["https://en.wikipedia.org/wiki/D%C5%8Djima_Rice_Exchange", "https://en.wikipedia.org/wiki/Futures_contract"],
      context: "Di Osaka, para samurai digaji dengan beras, dan pedagang menukarnya dengan uang di pasar Dojima. Sejak sekitar 1710, orang mulai memperdagangkan kupon beras untuk panen yang belum tiba. Inilah salah satu pasar berjangka (futures) pertama di dunia.",
      facts: [
        "Futures adalah janji membeli atau menjual barang di masa depan dengan harga yang disepakati sekarang.",
        "Petani dan pedagang memakainya untuk mengunci harga; spekulan memakainya untuk bertaruh.",
        "Keshogunan kemudian mengakui dan mengatur pasar ini secara resmi."
      ]
    },
    {
      title: "Chicago Board of Trade didirikan", checked: true, region: "amerika", field: "ekonomi",
      date: "1848-04-03", sources: ["https://en.wikipedia.org/wiki/Chicago_Board_of_Trade"],
      context: "Chicago jadi simpul gandum dari ladang-ladang di barat Amerika. Para pedagang mendirikan Chicago Board of Trade untuk merapikan jual beli hasil panen. Di sinilah futures distandarkan dan diperdagangkan besar-besaran.",
      facts: [
        "CBOT adalah salah satu bursa futures dan options tertua di dunia.",
        "Futures melindungi petani dari jatuhnya harga saat panen raya.",
        "Sekarang CBOT menjadi bagian dari CME Group."
      ]
    },
    {
      title: "Bismarck memperkenalkan pensiun negara", checked: true, "who": ["Otto von Bismarck"], region: "eropa", field: "politik",
      date: "1889", sources: ["https://en.wikipedia.org/wiki/Pension"],
      context: "Kanselir Jerman Otto von Bismarck ingin meredam gerakan buruh dan sosialis. Salah satu caranya: undang-undang asuransi hari tua dan cacat. Pekerja dan majikan membayar iuran, dan pekerja menerima uang setelah tua atau tidak bisa bekerja.",
      facts: [
        "Jerman menjadi salah satu negara pertama dengan sistem pensiun negara untuk pekerja.",
        "Sampai sekarang sistem pensiun yang manfaatnya mengikuti besar iuran sering disebut model Bismarck.",
        "Di Indonesia, peran ini dijalankan BPJS Ketenagakerjaan, Taspen untuk pegawai negeri, dan Asabri untuk TNI dan Polri."
      ],
      effects: [["BPJS Ketenagakerjaan beroperasi penuh", "Seabad lebih kemudian, Indonesia menjalankan jaminan hari tua nasional untuk pekerja."]]
    },
    {
      title: "Amerika melahirkan REIT, saham properti untuk semua", checked: true, region: "amerika", field: "ekonomi",
      date: "1960", sources: ["https://en.wikipedia.org/wiki/Real_estate_investment_trust"],
      context: "Gedung perkantoran dan mal biasanya hanya bisa dimiliki orang yang sangat kaya. Kongres Amerika membuat aturan Real Estate Investment Trust (REIT): perusahaan yang memiliki banyak properti boleh menjual sahamnya ke publik dan bebas pajak perusahaan asalkan sebagian besar labanya dibagikan.",
      facts: [
        "Dengan REIT, orang biasa bisa ikut memiliki gedung, gudang, atau hotel dengan modal kecil.",
        "Penghasilannya berasal dari uang sewa yang dibagikan rutin sebagai dividen.",
        "Indonesia punya versi serupa bernama DIRE, tapi kurang populer karena beban pajaknya."
      ]
    },
    {
      title: "Mit Ghamr, bank syariah modern pertama", checked: true, region: "asia", field: "ekonomi",
      date: "1963", sources: ["https://en.wikipedia.org/wiki/Islamic_banking_and_finance"],
      context: "Di kota kecil Mit Ghamr di delta Sungai Nil, Mesir, ekonom Ahmad Elnaggar membuka bank tabungan yang tidak memakai bunga. Bank ini berbagi untung dengan penabungnya, untuk menarik warga desa yang tidak percaya pada bank negara.",
      facts: [
        "Ini bank syariah modern pertama yang tercatat.",
        "Pemerintah Mesir menutupnya tahun 1968.",
        "Prinsip keuangan syariah: tidak memakai bunga (riba), berbagi untung dan rugi, dan hanya membiayai usaha yang halal."
      ],
      effects: [["Bank Muamalat, bank syariah pertama Indonesia, berdiri", "Gagasan perbankan tanpa bunga menyebar ke negara-negara Muslim, termasuk Indonesia."]]
    },
    {
      title: "CBOE membuka perdagangan stock options", checked: true, region: "amerika", field: "ekonomi",
      date: "1973-04-26", sources: ["https://en.wikipedia.org/wiki/Cboe_Global_Markets", "https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model"],
      context: "Chicago Board Options Exchange menjadi bursa pertama yang memperdagangkan stock options yang seragam. Di tahun yang sama, Fischer Black dan Myron Scholes menerbitkan rumus untuk menghitung harga wajar sebuah option.",
      facts: [
        "Option adalah hak, bukan kewajiban, untuk membeli atau menjual saham di harga tertentu sebelum tanggal tertentu.",
        "Merton dan Scholes meraih Nobel Ekonomi 1997 untuk rumus harga option ini. Setahun kemudian, hedge fund tempat mereka bergabung, LTCM, runtuh.",
        "Hari pertama perdagangannya dipilih untuk merayakan ulang tahun ke-125 Chicago Board of Trade."
      ],
      effects: [["LTCM runtuh dan diselamatkan 14 bank", "Model harga option yang canggih tetap tidak bisa menyelamatkan dana yang memakai utang terlalu besar."]]
    },
    {
      title: "401(k) lahir, pensiun yang ditabung sendiri", checked: true, region: "amerika", field: "ekonomi",
      date: "1978", sources: ["https://en.wikipedia.org/wiki/401(k)"],
      context: "Sebuah pasal kecil dalam undang-undang pajak Amerika tahun 1978 memungkinkan pekerja menyisihkan gaji ke rekening pensiun tanpa dipajaki dulu. Lama-lama 401(k) menggantikan pensiun pasti dari perusahaan: besar pensiun kini tergantung berapa yang ditabung dan hasil investasinya.",
      facts: [
        "Namanya diambil dari nomor pasal di undang-undang pajak Amerika: section 401, subsection (k).",
        "Pensiun dengan manfaat pasti (dijamin perusahaan) berbeda dengan iuran pasti (hasilnya tergantung investasi).",
        "Tabungan 401(k) membuat jutaan pekerja Amerika ikut memiliki saham lewat reksa dana."
      ]
    },
    {
      title: "Bank Muamalat, bank syariah pertama Indonesia, berdiri", checked: true, region: "indonesia", field: "bisnis",
      date: "1991-11-01", sources: ["https://en.wikipedia.org/wiki/Bank_Muamalat_Indonesia", "https://id.wikipedia.org/wiki/Bank_Muamalat_Indonesia"],
      context: "Atas prakarsa Majelis Ulama Indonesia dan dukungan pemerintah, Bank Muamalat didirikan sebagai bank syariah pertama di Indonesia. Bank ini mulai beroperasi 1 Mei 1992.",
      facts: [
        "Bank syariah tidak memberi bunga, melainkan bagi hasil, jual beli dengan margin, atau sewa.",
        "Undang-undang perbankan tahun 1998 membuka jalan bagi bank biasa untuk membuka layanan syariah.",
        "Sekarang ada juga produk investasi syariah: sukuk negara, saham syariah, dan reksa dana syariah."
      ],
      effects: [["Bank Syariah Indonesia lahir dari merger", "Tiga puluh tahun kemudian, bank-bank syariah milik negara digabung menjadi satu bank besar."]]
    },
    {
      title: "Barings, bank tertua Inggris, runtuh karena satu pedagang", checked: true, region: "asia", field: "ekonomi",
      date: "1995-02-26", sources: ["https://en.wikipedia.org/wiki/Barings_Bank", "https://en.wikipedia.org/wiki/Nick_Leeson"],
      context: "Nick Leeson, pedagang muda Barings di Singapura, bertaruh besar-besaran lewat futures indeks saham Jepang dan menyembunyikan kerugiannya. Gempa Kobe membuat pasar Jepang anjlok, dan kerugiannya mencapai 827 juta pound. Barings, bank yang berumur lebih dari dua abad, dinyatakan bangkrut.",
      facts: [
        "Bank Belanda ING membeli Barings seharga 1 pound dan mengambil alih semua utangnya.",
        "Derivatif bisa melipatgandakan kerugian dengan sangat cepat, apalagi tanpa pengawasan.",
        "Barings pernah diselamatkan sekali, saat krisis tahun 1890."
      ]
    },
    {
      title: "Zopa, pinjaman P2P pertama", checked: true, region: "eropa", field: "bisnis",
      date: "2005-02", sources: ["https://en.wikipedia.org/wiki/Peer-to-peer_lending"],
      context: "Zopa di Inggris mempertemukan orang yang punya uang dengan orang yang butuh pinjaman lewat internet, tanpa bank di tengahnya. Model ini disebut peer-to-peer (P2P) lending: pemberi pinjaman mendapat bunga, peminjam mendapat dana lebih cepat.",
      facts: [
        "Zopa adalah perusahaan pinjaman P2P pertama di Inggris.",
        "Risikonya ditanggung pemberi pinjaman: kalau peminjam gagal bayar, uangnya bisa hilang dan tidak dijamin LPS.",
        "Model ini kemudian menyebar ke banyak negara, termasuk Indonesia."
      ],
      effects: [["OJK mulai mengatur pinjaman P2P", "Sebelas tahun kemudian, P2P lending tumbuh pesat di Indonesia dan mulai diatur."]]
    },
    {
      title: "Kickstarter diluncurkan", checked: true, region: "amerika", field: "bisnis",
      date: "2009-04-28", sources: ["https://en.wikipedia.org/wiki/Kickstarter"],
      context: "Kickstarter memungkinkan siapa saja mengumpulkan dana dari banyak orang untuk sebuah proyek: game, film, alat baru. Pendukung mendapat hadiah atau produknya nanti, bukan saham. Inilah crowdfunding berbasis hadiah.",
      facts: [
        "Didirikan oleh Perry Chen, Yancey Strickler, dan Charles Adler.",
        "Crowdfunding berbasis hadiah berbeda dengan crowdfunding saham, yang memberi pendukung sebagian kepemilikan usaha.",
        "Proyek yang sudah didanai tetap bisa gagal, dan uang pendukung belum tentu kembali."
      ]
    },
    {
      title: "JOBS Act membuka crowdfunding saham", checked: true, region: "amerika", field: "politik",
      date: "2012-04-05", sources: ["https://en.wikipedia.org/wiki/Jumpstart_Our_Business_Startups_Act", "https://en.wikipedia.org/wiki/Equity_crowdfunding"],
      context: "Presiden Obama menandatangani undang-undang yang, antara lain, mengizinkan perusahaan kecil menjual saham ke banyak orang biasa lewat internet. Sebelumnya, menawarkan saham ke publik wajib lewat proses yang mahal seperti IPO.",
      facts: [
        "Bagian yang paling disorot disebut CROWDFUND Act.",
        "Investor kecil kini bisa ikut memiliki usaha rintisan, tapi dengan batas jumlah supaya kerugiannya tidak terlalu besar.",
        "Indonesia mengatur hal serupa lewat OJK dengan nama securities crowdfunding."
      ]
    },
    {
      title: "BPJS Ketenagakerjaan beroperasi penuh", checked: true, region: "indonesia", field: "ekonomi",
      date: "2015-07-01", sources: ["https://en.wikipedia.org/wiki/BPJS_Ketenagakerjaan", "https://id.wikipedia.org/wiki/BPJS_Ketenagakerjaan"],
      context: "PT Jamsostek, yang mengurus jaminan sosial pekerja sejak 1977, berubah menjadi BPJS Ketenagakerjaan pada 1 Januari 2014, lalu beroperasi penuh mulai 1 Juli 2015. Pekerja dan pemberi kerja membayar iuran untuk jaminan hari tua, pensiun, kecelakaan kerja, dan kematian.",
      facts: [
        "Jaminan Hari Tua (JHT) adalah tabungan yang dicairkan saat pensiun, berhenti bekerja, atau keadaan tertentu.",
        "Jaminan Pensiun memberi uang bulanan setelah pekerja mencapai usia pensiun.",
        "Cikal bakalnya Jamsostek, yang dibentuk lewat peraturan pemerintah tahun 1977."
      ]
    },
    {
      title: "OJK mulai mengatur pinjaman P2P", checked: true, region: "indonesia", field: "ekonomi",
      date: "2016", sources: ["https://id.wikipedia.org/wiki/Pinjaman_daring", "https://en.wikipedia.org/wiki/Peer-to-peer_lending"],
      context: "Pinjaman online tumbuh sangat cepat di Indonesia. Otoritas Jasa Keuangan mulai mengatur layanan pinjam-meminjam uang berbasis teknologi, sehingga platform wajib terdaftar dan berizin. Di luar itu, pinjol ilegal tetap marak dengan bunga mencekik dan penagihan kasar.",
      facts: [
        "Aturan pertamanya POJK Nomor 77/POJK.01/2016 tentang layanan pinjam-meminjam uang berbasis teknologi informasi. Istilah resminya sekarang pinjaman daring (pindar).",
        "Sebelum meminjam atau mendanai, cek apakah platformnya berizin OJK.",
        "Bagi pemberi dana, bunga tinggi P2P datang dengan risiko gagal bayar yang tidak dijamin LPS.",
        "Bagi peminjam, bunga dan denda yang menumpuk bisa membuat utang membengkak cepat."
      ]
    },
    {
      title: "Bank Syariah Indonesia lahir dari merger", checked: true, region: "indonesia", field: "bisnis",
      date: "2021-02-01", sources: ["https://en.wikipedia.org/wiki/Bank_Syariah_Indonesia", "https://id.wikipedia.org/wiki/Bank_Syariah_Indonesia"],
      context: "Tiga bank syariah milik BUMN, yaitu BRI Syariah, BNI Syariah, dan Mandiri Syariah, digabung menjadi Bank Syariah Indonesia (BSI). Tujuannya membuat satu bank syariah yang cukup besar untuk bersaing.",
      facts: [
        "Izin merger dari OJK keluar 27 Januari 2021, dengan BRI Syariah sebagai perusahaan yang dipertahankan.",
        "Per Juni 2024, BSI disebut sebagai salah satu bank syariah dengan nasabah terbanyak di dunia.",
        "Tahun 2025 BSI dan Pegadaian diresmikan sebagai bank emas."
      ],
      effects: [["Bank emas Pegadaian dan BSI diresmikan", "Bank syariah hasil merger ini kemudian ikut menjalankan layanan bank emas."]]
    },
    {
      title: "UUD 1945 disahkan dengan Pasal 33", checked: true,
      region: "indonesia",
      field: "ekonomi",
      sources: ["https://id.wikipedia.org/wiki/Undang-Undang_Dasar_Negara_Republik_Indonesia_Tahun_1945", "https://id.wikipedia.org/wiki/Sistem_ekonomi_Pancasila"],
      effects: [["Nasionalisasi perusahaan Belanda", "Pasal 33 menjadi dasar hukum ketika perusahaan-perusahaan Belanda diambil alih negara."]],
      context: "Sehari setelah proklamasi, PPKI mengesahkan Undang-Undang Dasar. Pasal 33 menjadi dasar sistem ekonomi Indonesia: perekonomian sebagai usaha bersama atas asas kekeluargaan, dan kekayaan alam dikuasai negara untuk kemakmuran rakyat.",
      date: "1945-08-18",
      facts: ["Pasal 33 ayat 2: cabang-cabang produksi yang penting bagi negara dan menguasai hajat hidup orang banyak dikuasai oleh negara.", "Pasal 33 ayat 3: bumi, air, dan kekayaan alam yang terkandung di dalamnya dipergunakan untuk sebesar-besarnya kemakmuran rakyat.", "Mohammad Hatta, yang dikenal sebagai Bapak Koperasi, menafsirkan pasal ini dengan koperasi sebagai sokoguru ekonomi."]
    },
    {
      title: "Manifesto Komunis terbit", checked: true, "who": ["Karl Marx", "Friedrich Engels"],
      region: "eropa",
      field: "politik",
      sources: ["https://en.wikipedia.org/wiki/The_Communist_Manifesto"],
      effects: [["Marx menerbitkan Das Kapital", "Gagasan pamflet ini dikembangkan Marx menjadi analisis panjang tentang kapitalisme."], ["Revolusi Bolshevik di Rusia", "Lenin dan kaum Bolshevik menjadikan Marx dan Engels pegangan revolusi mereka."]],
      context: "Karl Marx dan Friedrich Engels menulis pamflet pendek untuk Liga Komunis, terbit di London saat Eropa diguncang gelombang revolusi 1848.",
      date: "1848-02-21",
      facts: ["Dibuka dengan kalimat bahwa sejarah semua masyarakat adalah sejarah perjuangan kelas.", "Ditutup dengan seruan: kaum buruh sedunia, bersatulah!", "Isinya baru berpengaruh besar puluhan tahun kemudian, ketika partai-partai sosialis tumbuh di Eropa."]
    },
    {
      title: "Lenin memperkenalkan NEP", checked: true, "who": ["Vladimir Lenin"],
      region: "eropa",
      field: "ekonomi",
      sources: ["https://en.wikipedia.org/wiki/New_Economic_Policy"],
      effects: [["Rencana Lima Tahun pertama Uni Soviet", "Stalin mengakhiri pasar NEP dan beralih ke perencanaan pusat total."]],
      context: "Setelah perang saudara dan 'komunisme perang' yang merampas hasil panen, ekonomi Rusia hancur dan petani memberontak. Lenin mundur selangkah: pasar kecil diizinkan lagi.",
      date: "1921-03-21",
      facts: ["Penyitaan hasil panen diganti pajak dalam bentuk barang; sisanya boleh dijual petani di pasar.", "Usaha kecil dan perdagangan swasta diizinkan, tapi industri besar, bank, dan perdagangan luar negeri tetap milik negara.", "Stalin menghentikannya mulai 1928 dan menggantinya dengan rencana lima tahun."]
    },
    {
      title: "Rencana Lima Tahun pertama Uni Soviet", checked: true,
      region: "eropa",
      field: "ekonomi",
      sources: ["https://en.wikipedia.org/wiki/First_five-year_plan_(Soviet_Union)", "https://en.wikipedia.org/wiki/Planned_economy"],
      effects: [["Runtuhnya Uni Soviet", "Perencanaan pusat yang dimulai di sini bertahan sampai Uni Soviet bubar, dan kelemahannya ikut menjatuhkan negara itu."]],
      context: "Stalin ingin Uni Soviet menyusul negara industri secepatnya. Badan perencana negara menetapkan target produksi baja, batu bara, dan listrik untuk setiap pabrik.",
      date: "1928-10",
      end: "1932-12",
      facts: ["Inilah bentuk paling murni ekonomi komando: negara memutuskan apa yang diproduksi, berapa banyak, dan berapa harganya.", "Pertanian dipaksa menjadi pertanian kolektif; perlawanan petani dan penyitaan panen ikut memicu bencana kelaparan awal 1930-an.", "Stalin menyatakan rencananya selesai lebih cepat, dalam empat tahun lebih sedikit."]
    },
    {
      title: "Yugoslavia memperkenalkan swakelola buruh", checked: true,
      region: "eropa",
      field: "ekonomi",
      sources: ["https://en.wikipedia.org/wiki/Socialist_self-management"],
      context: "Setelah berpisah dari Stalin, Yugoslavia di bawah Tito mencari jalan sosialisme sendiri. Pabrik tidak dikelola birokrat pusat, tapi oleh dewan pekerjanya.",
      date: "1950",
      facts: ["Swakelola buruh ditetapkan lewat undang-undang tahun 1950.", "Perusahaan bersaing di pasar, tapi tidak punya pemilik pribadi; pekerja ikut memutuskan dan berbagi hasil.", "Sering disebut sosialisme pasar, jalan tengah antara komando Soviet dan kapitalisme."]
    },
    {
      title: "Model Rehn-Meidner di Swedia", checked: true,
      region: "eropa",
      field: "ekonomi",
      sources: ["https://en.wikipedia.org/wiki/Rehn%E2%80%93Meidner_model", "https://en.wikipedia.org/wiki/Nordic_model"],
      context: "Dua ekonom serikat buruh Swedia, Gösta Rehn dan Rudolf Meidner, merancang resep yang kelak jadi ciri model Nordik.",
      date: "1951",
      facts: ["Upah untuk pekerjaan yang sama disamakan antarperusahaan, sehingga perusahaan yang tidak efisien terdorong berbenah atau tutup.", "Negara membantu pekerja yang kehilangan pekerjaan untuk dilatih dan pindah ke perusahaan yang tumbuh.", "Pasarnya tetap bebas dan perusahaannya tetap swasta."]
    },
    {
      title: "Chile menjalankan resep Chicago Boys", checked: true,
      region: "amerika",
      field: "ekonomi",
      sources: ["https://en.wikipedia.org/wiki/Chicago_Boys"],
      context: "Di bawah kediktatoran Pinochet, ekonom Chile lulusan University of Chicago menjalankan 'terapi kejut': memangkas belanja negara, menjual perusahaan negara, dan membuka perdagangan.",
      date: "1975",
      facts: ["Menurut memoar Milton dan Rose Friedman, tahun 1975 Pinochet berpaling ke para Chicago Boys.", "Inflasi akhirnya turun dan ekspor tumbuh, tapi pengangguran sempat melonjak dan krisis bank menghantam tahun 1982.", "Chile sering disebut laboratorium pertama neoliberalisme."]
    },
    {
      title: "Privatisasi British Telecom", checked: true, "who": ["Margaret Thatcher"],
      region: "eropa",
      field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/BT_Group"],
      context: "Pemerintahan Margaret Thatcher menjual perusahaan telepon negara kepada publik, salah satu privatisasi terbesar saat itu.",
      date: "1984-12-03",
      facts: ["Sekitar separuh saham ditawarkan kepada publik pada November 1984, dan sahamnya mulai diperdagangkan 3 Desember 1984.", "Jutaan warga biasa ikut membeli saham untuk pertama kalinya.", "Langkah ini menjadi contoh bagi gelombang privatisasi di banyak negara, termasuk penjualan saham BUMN Indonesia."]
    },
    {
      title: "Doi Moi: Vietnam membuka ekonomi", checked: true,
      region: "asia",
      field: "ekonomi",
      sources: ["https://en.wikipedia.org/wiki/%C4%90%E1%BB%95i_M%E1%BB%9Bi"],
      context: "Setelah perang dan ekonomi komando, Vietnam dilanda inflasi tinggi dan kekurangan pangan. Kongres ke-6 Partai Komunis memutuskan 'pembaruan' (Đổi Mới).",
      date: "1986-12-15",
      facts: ["Kongres ke-6 berlangsung 15 sampai 18 Desember 1986.", "Petani dan usaha swasta boleh menjual hasilnya di pasar, dan investasi asing dibuka.", "Seperti Tiongkok, Vietnam tetap dipimpin partai komunis sambil memakai mesin pasar."]
    },
    {
      title: "Boston Tea Party", checked: true,
      region: "amerika",
      field: "politik",
      date: "1773-12-16",
      sources: ["https://en.wikipedia.org/wiki/Boston_Tea_Party"],
      context: "Penduduk koloni Amerika menolak membayar pajak yang ditetapkan parlemen Inggris, tempat mereka tidak punya wakil. Tea Act 1773 memberi East India Company hak menjual teh langsung ke koloni.",
      facts: ["Pada malam 16 Desember 1773, para pemrotes membuang seluruh muatan teh East India Company ke pelabuhan Boston.", "Semboyan mereka, 'no taxation without representation', menjadi prinsip bahwa pajak harus disetujui wakil rakyat.", "Inggris membalas dengan menutup pelabuhan Boston, dan ketegangan berujung pada Revolusi Amerika."],
      effects: [["Kemerdekaan Amerika Serikat", "Perlawanan terhadap pajak Inggris menjadi salah satu pemicu perang kemerdekaan."]]
    },
    {
      title: "Pitt memperkenalkan pajak penghasilan", checked: true,
      region: "eropa",
      field: "ekonomi",
      date: "1799",
      sources: ["https://en.wikipedia.org/wiki/Income_tax_in_the_United_Kingdom"],
      context: "Inggris membutuhkan uang besar untuk berperang melawan Prancis revolusioner. Perdana Menteri William Pitt the Younger mengumumkan pajak baru dalam anggaran Desember 1798.",
      facts: ["Pajak penghasilan mulai dipungut tahun 1799 untuk membiayai senjata dan perlengkapan perang.", "Pajak ini sempat dihapus dan dipungut lagi beberapa kali sebelum menjadi permanen.", "Inilah cikal bakal pajak penghasilan modern yang kini dipungut hampir semua negara."]
    },
    {
      title: "Amandemen ke-16: Amerika memungut pajak penghasilan", checked: true,
      region: "amerika",
      field: "ekonomi",
      date: "1913-02-03",
      sources: ["https://en.wikipedia.org/wiki/Sixteenth_Amendment_to_the_United_States_Constitution"],
      context: "Mahkamah Agung Amerika pernah membatalkan pajak penghasilan federal tahun 1895. Untuk memungutnya secara sah, konstitusi harus diubah.",
      facts: ["Amandemen ke-16 diratifikasi oleh cukup banyak negara bagian pada 3 Februari 1913.", "Amandemen ini mengizinkan Kongres memungut pajak atas penghasilan dari sumber apa pun.", "Pajak penghasilan kemudian menjadi sumber utama penerimaan pemerintah federal Amerika."]
    },
    {
      title: "Frisch memperkenalkan istilah mikro dan makroekonomi", checked: true,
      region: "eropa",
      field: "ekonomi",
      date: "1933",
      sources: ["https://en.wikipedia.org/wiki/Ragnar_Frisch"],
      context: "Ekonom Norwegia Ragnar Frisch ingin membedakan analisis keputusan satu pelaku ekonomi dari analisis ekonomi secara keseluruhan.",
      facts: ["Frisch memperkenalkan istilah mikroekonomi dan makroekonomi tahun 1933.", "Ia juga ikut mempopulerkan ekonometrika, penggabungan ekonomi, statistik, dan matematika.", "Tahun 1969 Frisch menjadi salah satu penerima pertama Hadiah Nobel Ekonomi."]
    },
    {
      title: "Samuelson menerbitkan buku teks Economics", checked: true,
      region: "amerika",
      field: "ekonomi",
      date: "1948",
      sources: ["https://en.wikipedia.org/wiki/Economics_(textbook)"],
      context: "Setelah Perang Dunia II, universitas Amerika membutuhkan buku pengantar ekonomi yang memasukkan gagasan Keynes. Paul Samuelson dari MIT menulisnya.",
      facts: ["Buku Economics pertama kali terbit tahun 1948.", "Buku ini memadukan teori harga klasik untuk ekonomi mikro dengan gagasan Keynes untuk ekonomi makro.", "Selama puluhan tahun ia menjadi buku teks ekonomi terlaris di dunia dan diterjemahkan ke banyak bahasa."]
    },
    {
      title: "Nash menerbitkan konsep keseimbangan Nash", checked: true,
      region: "amerika",
      field: "ekonomi",
      date: "1950",
      sources: ["https://en.wikipedia.org/wiki/Nash_equilibrium"],
      context: "John Nash, mahasiswa doktoral matematika di Princeton, mempelajari permainan dengan banyak pemain yang saling memengaruhi.",
      facts: ["Makalah singkatnya, Equilibrium Points in n-Person Games, terbit tahun 1950.", "Ia membuktikan bahwa permainan semacam itu selalu punya titik keseimbangan: tidak ada pemain yang untung mengubah strateginya sendirian.", "Konsep ini dipakai untuk menganalisis perang harga, lelang, kartel, sampai negosiasi."]
    },
    {
      title: "Solow menerbitkan model pertumbuhan", checked: true,
      region: "amerika",
      field: "ekonomi",
      date: "1956-02",
      sources: ["https://en.wikipedia.org/wiki/Solow%E2%80%93Swan_model"],
      context: "Ekonom bertanya kenapa sebagian negara terus makmur. Robert Solow dari MIT menyusun model sederhana tentang modal, tenaga kerja, dan teknologi.",
      facts: ["Makalah Solow terbit di Quarterly Journal of Economics edisi Februari 1956. Trevor Swan dari Australia mengembangkan model serupa secara terpisah pada tahun yang sama.", "Model ini menunjukkan tambahan modal makin lama makin kecil hasilnya.", "Kesimpulannya: kenaikan pendapatan per orang dalam jangka panjang terutama datang dari kemajuan teknologi."]
    },
    {
      title: "Kurva Phillips diterbitkan", checked: true,
      region: "eropa",
      field: "ekonomi",
      date: "1958",
      sources: ["https://en.wikipedia.org/wiki/Phillips_curve"],
      context: "Ekonom Selandia Baru A. W. Phillips, yang mengajar di London School of Economics, meneliti data upah dan pengangguran Inggris selama hampir satu abad.",
      facts: ["Tulisannya terbit di jurnal Economica tahun 1958.", "Ia menemukan bahwa saat pengangguran rendah, upah naik lebih cepat.", "Hubungan ini lalu dibaca sebagai pilihan antara inflasi dan pengangguran, sampai stagflasi 1970-an menunjukkan batasnya."],
      effects: [["Embargo minyak 1973", "Stagflasi setelah guncangan minyak menunjukkan inflasi dan pengangguran bisa tinggi bersamaan."]]
    },
    {
      title: "Akerlof menerbitkan The Market for Lemons", checked: true,
      region: "amerika",
      field: "ekonomi",
      date: "1970",
      sources: ["https://en.wikipedia.org/wiki/The_Market_for_Lemons"],
      context: "George Akerlof bertanya kenapa mobil bekas yang hampir baru dijual jauh lebih murah dari mobil baru.",
      facts: ["Makalahnya terbit di Quarterly Journal of Economics tahun 1970.", "Jawabannya informasi asimetris: penjual tahu mutu mobilnya, pembeli tidak, sehingga mobil bagus terdesak keluar dari pasar.", "Tulisan ini mengantar Akerlof meraih Hadiah Nobel Ekonomi tahun 2001."]
    },
    {
      title: "Kesepakatan pajak minimum global 15 persen", checked: true,
      region: "dunia",
      field: "ekonomi",
      date: "2021-10-08",
      sources: ["https://en.wikipedia.org/wiki/Global_minimum_corporate_tax_rate"],
      context: "Perusahaan multinasional bisa memindahkan laba ke negara bertarif pajak rendah, dan banyak negara berlomba menurunkan tarif untuk menarik investasi.",
      facts: ["Pada 8 Oktober 2021, 136 negara dalam Inclusive Framework OECD/G20 menyetujui pajak minimum global 15 persen; jumlahnya kemudian bertambah.", "Aturan ini berlaku untuk grup multinasional besar. Kalau labanya dipajaki di bawah 15 persen, negara lain boleh memungut kekurangannya.", "Indonesia termasuk negara yang ikut menyetujui kesepakatan ini."]
    },
    {
      title: "Kuznets menghitung pendapatan nasional Amerika", checked: true, "who": ["Simon Kuznets"],
      region: "amerika",
      field: "ekonomi",
      sources: ["https://en.wikipedia.org/wiki/Simon_Kuznets", "https://en.wikipedia.org/wiki/Gross_domestic_product"],
      context: "Di tengah Great Depression, Kongres Amerika ingin tahu seberapa parah ekonomi menyusut. Ekonom Simon Kuznets menyusun angka pendapatan nasional 1929 sampai 1932.",
      date: "1934",
      facts: ["Laporannya diserahkan kepada Senat Amerika tahun 1934.", "Ini cikal bakal PDB, angka yang sekarang dipakai semua negara untuk mengukur ekonominya.", "Kuznets sendiri mengingatkan bahwa kesejahteraan sebuah bangsa sulit disimpulkan hanya dari pendapatan nasional."]
    },
    {
      title: "Markowitz menerbitkan Portfolio Selection", checked: true, "who": ["Harry Markowitz"],
      region: "amerika",
      field: "ekonomi",
      sources: ["https://en.wikipedia.org/wiki/Modern_portfolio_theory"],
      context: "Harry Markowitz, mahasiswa doktoral, menunjukkan dengan matematika kenapa 'jangan taruh semua telur di satu keranjang' masuk akal.",
      date: "1952",
      facts: ["Gagasannya: yang penting bukan risiko tiap saham, tapi risiko seluruh portofolio bersama-sama.", "Aset yang naik-turunnya tidak searah saling meredam, sehingga risiko total turun tanpa harus mengorbankan banyak hasil.", "Teori ini jadi dasar diversifikasi dan alokasi aset modern."]
    },
    {
      title: "BankAmericard, kartu kredit massal pertama", checked: true,
      region: "amerika",
      field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/Visa_Inc."],
      context: "Bank of America mengirim kartu kredit tanpa diminta ke warga kota Fresno, California. Untuk pertama kalinya orang biasa bisa berutang di banyak toko dengan satu kartu.",
      date: "1958-09-18",
      facts: ["Sekitar 60.000 kartu dikirim begitu saja lewat pos.", "Banyak pemegang kartu menunggak, dan bank merugi besar di tahun-tahun awal.", "BankAmericard kemudian berganti nama menjadi Visa."]
    },
    {
      title: "The Fed memulai quantitative easing", checked: true,
      region: "amerika",
      field: "ekonomi",
      sources: ["https://en.wikipedia.org/wiki/Quantitative_easing"],
      effects: [["The Fed menaikkan bunga tercepat dalam 40 tahun", "Banjir uang dari QE ikut disalahkan atas lonjakan inflasi 2021 sampai 2022."]],
      context: "Suku bunga Amerika sudah hampir nol, tapi krisis belum reda. The Fed memakai senjata baru: mencetak uang untuk membeli surat utang dalam jumlah raksasa.",
      date: "2008-11",
      facts: ["Akhir November 2008 The Fed mengumumkan pembelian sampai 600 miliar dolar surat utang lembaga KPR dan surat berharga berbasis KPR.", "Tujuannya menekan bunga jangka panjang dan mengalirkan uang ke sistem keuangan.", "Bank sentral lain menyusul, dan saat pandemi 2020 Bank Indonesia pun membeli SBN di pasar perdana lewat skema berbagi beban."]
    },
    {
      title: "Perjanjian Paris disepakati", checked: true,
      region: "dunia",
      field: "politik",
      sources: ["https://en.wikipedia.org/wiki/Paris_Agreement"],
      context: "Pada konferensi iklim COP21, 195 negara dan Uni Eropa sepakat menahan kenaikan suhu bumi jauh di bawah 2 derajat Celsius.",
      date: "2015-12-12",
      facts: ["Disepakati secara konsensus 12 Desember 2015 dan mulai berlaku 4 November 2016.", "Tiap negara menetapkan sendiri target pengurangan emisinya.", "Bagi ekonomi, ini berarti batu bara dan minyak berisiko jadi aset terdampar, sementara nikel dan energi terbarukan diburu."]
    },
    {
      title: "GameStop short squeeze", checked: true,
      region: "amerika",
      field: "bisnis",
      sources: ["https://en.wikipedia.org/wiki/GameStop_short_squeeze"],
      context: "Investor ritel yang berkumpul di forum Reddit beramai-ramai membeli saham GameStop, toko gim yang banyak di-short hedge fund.",
      date: "2021-01-28",
      facts: ["Saham yang di-short sempat mencapai sekitar 140 persen dari saham yang beredar bebas.", "Pada 28 Januari 2021 harganya sempat di atas 500 dolar sebelum pasar dibuka; Robinhood lalu membatasi pembelian.", "Banyak yang untung besar, tapi yang membeli di puncak karena FOMO rugi dalam."]
    }
  ],

  places: {
    "Ratu Plaza dibuka": [-6.2264834, 106.8009711, "Ratu Plaza, Jl. Jend. Sudirman, Jakarta"],
    "Gajah Mada Plaza dibuka": [-6.16074, 106.81862, "Gajah Mada Plaza, Jakarta Pusat"],
    "Tunjungan Plaza dibuka": [-7.26277778, 112.73916667, "Tunjungan Plaza, Surabaya"],
    "Plaza Indonesia dibuka": [-6.193067, 106.821731, "Plaza Indonesia, Jl. M.H. Thamrin, Jakarta"],
    "Mal Kelapa Gading dibuka": [-6.157284, 106.908447, "Mal Kelapa Gading, Jakarta Utara"],
    "Blok M Plaza dibuka": [-6.24419, 106.79756, "Blok M Plaza, Kebayoran Baru, Jakarta"],
    "Pondok Indah Mall dibuka": [-6.26570833, 106.78429722, "Pondok Indah Mall, Jakarta Selatan"],
    "Lippo Supermal diresmikan": [-6.22672, 106.6075, "Supermal Karawaci, Tangerang"],
    "Plaza Senayan dibuka": [-6.22600556, 106.79912222, "Plaza Senayan, Jakarta"],
    "Pluit Village dibuka": [-6.126335, 106.791283, "Pluit Village, Jakarta Utara"],
    "Mal Taman Anggrek dibuka": [-6.17837, 106.792, "Mal Taman Anggrek, Jakarta Barat"],
    "Mangga Dua Square dibuka": [-6.1378391, 106.8314563, "Mangga Dua Square, Jakarta Utara"],
    "Ambarrukmo Plaza dibuka": [-7.7819, 110.4011, "Ambarrukmo Plaza, Sleman, Yogyakarta"],
    "Margo City dibuka": [-6.37297, 106.83481, "Margo City, Depok"],
    "Senayan City dibuka": [-6.22738889, 106.79711111, "Senayan City, Jakarta"],
    "Grand Indonesia dibuka": [-6.19562778, 106.821875, "Grand Indonesia, Jl. M.H. Thamrin, Jakarta"],
    "Pacific Place Jakarta dibuka": [-6.224452, 106.809645, "Pacific Place, SCBD, Jakarta"],
    "Mall of Indonesia dibuka": [-6.1511, 106.8922, "Mall of Indonesia, Kelapa Gading, Jakarta"],
    "Central Park Jakarta dibuka": [-6.17713, 106.79098, "Central Park, Podomoro City, Jakarta Barat"],
    "Gandaria City dibuka": [-6.245237, 106.783602, "Gandaria City, Jakarta Selatan"],
    "Thamrin City dibuka": [-6.19406, 106.81639, "Thamrin City, Tanah Abang, Jakarta"],
    "Trans Studio Bandung dibuka": [-6.926722, 107.63579, "Trans Studio Bandung"],
    "Ciputra World Surabaya diresmikan": [-7.29263, 112.719723, "Ciputra World Surabaya"],
    "Kota Kasablanka dibuka": [-6.223576, 106.842685, "Kota Kasablanka, Jakarta Selatan"],
    "Konspirasi Pazzi": [43.7731, 11.256, "Katedral Santa Maria del Fiore, Firenze"],
    "Fuggerei, perumahan sosial tertua, didirikan": [48.3691, 10.9056, "Fuggerei, Augsburg"],
    "Fugger membiayai pemilihan Karel V": [50.1109, 8.6821, "Frankfurt am Main"],
    "Mitsui membuka toko kain Echigoya di Edo": [35.6852, 139.7737, "Nihonbashi, Tokyo"],
    "Du Pont membangun pabrik mesiu di Brandywine": [39.7745, -75.5767, "Eleutherian Mills, Wilmington, Delaware"],
    "Friedrich Krupp mendirikan pabrik baja tuang": [51.4556, 7.0116, "Essen"],
    "Krupp memamerkan baja di Great Exhibition": [51.5028, -0.1695, "Crystal Palace, Hyde Park, London"],
    "Wallenberg mendirikan Stockholms Enskilda Bank": [59.3293, 18.0686, "Stockholm"],
    "Thomas Mellon membuka bank di Pittsburgh": [40.4406, -79.9959, "Pittsburgh"],
    "Grand Central Depot dibuka": [40.7527, -73.9772, "Grand Central, Manhattan"],
    "Vanderbilt University didirikan": [36.1447, -86.8027, "Nashville, Tennessee"],
    "Universitas Chicago didirikan dengan dana Rockefeller": [41.7886, -87.5987, "Hyde Park, Chicago"],
    "Hotel Taj Mahal dibuka di Bombay": [18.9217, 72.833, "Colaba, Mumbai"],
    "Ford Motor Company didirikan": [42.3314, -83.0458, "Detroit"],
    "Tata Iron and Steel Company berdiri": [22.8046, 86.2029, "Jamshedpur"],
    "Ban berjalan pertama di pabrik Ford": [42.4114, -83.0969, "Highland Park, Michigan"],
    "National Gallery of Art dibuka": [38.8913, -77.0199, "National Mall, Washington"],
    "Pengadilan Krupp di Nuremberg": [49.4544, 11.0485, "Istana Kehakiman, Nuremberg"],
    "Cosimo de' Medici lahir": [43.7696, 11.2558, "Firenze"],
    "Cosimo de' Medici wafat": [43.809, 11.249, "Villa Medici di Careggi, Firenze"],
    "Lorenzo de' Medici lahir": [43.7696, 11.2558, "Firenze"],
    "Lorenzo de' Medici wafat": [43.809, 11.249, "Villa Medici di Careggi, Firenze"],
    "Jakob Fugger lahir": [48.3705, 10.8978, "Augsburg"],
    "Jakob Fugger wafat": [48.3705, 10.8978, "Augsburg"],
    "Cornelius Vanderbilt lahir": [40.5795, -74.1502, "Staten Island, New York"],
    "Cornelius Vanderbilt wafat": [40.7128, -74.006, "New York"],
    "Éleuthère Irénée du Pont lahir": [48.8566, 2.3522, "Paris"],
    "Éleuthère Irénée du Pont wafat": [39.9526, -75.1652, "Philadelphia"],
    "Alfred Krupp lahir": [51.4556, 7.0116, "Essen"],
    "André Oscar Wallenberg lahir": [58.4108, 15.6214, "Linköping"],
    "André Oscar Wallenberg wafat": [59.3293, 18.0686, "Stockholm"],
    "Jamsetji Tata lahir": [20.9467, 72.952, "Navsari, Gujarat"],
    "Jamsetji Tata wafat": [50.3647, 8.7385, "Bad Nauheim, Jerman"],
    "Henry Ford lahir": [42.3223, -83.1763, "Springwells Township (kini Dearborn), Michigan"],
    "Henry Ford wafat": [42.3148, -83.2366, "Fair Lane, Dearborn, Michigan"],
    "Andrew Mellon lahir": [40.4406, -79.9959, "Pittsburgh"],
    "Andrew Mellon wafat": [40.8843, -72.3895, "Southampton, New York"],
    "Boston Tea Party": [42.3536, -71.0524, "Pelabuhan Boston"],
    "Black Death melanda Eropa": [38.1938, 15.5540, "Pelabuhan Messina, Sisilia"],
    "Kaum Luddite merusak mesin tenun": [52.9548, -1.1581, "Nottingham"],
    "Tarif Smoot-Hawley disahkan": [38.8899, -77.0091, "Gedung Capitol, Washington"],
    "FDIC dibentuk untuk menjamin simpanan": [38.8977, -77.0365, "Washington"],
    "Pitt memperkenalkan pajak penghasilan": [51.4995, -0.1248, "Westminster, London"],
    "Amandemen ke-16: Amerika memungut pajak penghasilan": [38.8899, -77.0091, "Washington, D.C."],
    "Kurva Phillips diterbitkan": [51.5144, -0.1165, "London School of Economics"],
    "Kesepakatan pajak minimum global 15 persen": [48.8616, 2.2687, "Markas OECD, Paris"],
    "UUD 1945 disahkan dengan Pasal 33": [-6.1756, 106.8303, "Gedung Pancasila, Jakarta"],
    "Manifesto Komunis terbit": [51.5074, -0.1278, "London"],
    "Lenin memperkenalkan NEP": [55.7558, 37.6173, "Moskwa"],
    "Rencana Lima Tahun pertama Uni Soviet": [55.7558, 37.6173, "Moskwa"],
    "Yugoslavia memperkenalkan swakelola buruh": [44.7866, 20.4489, "Beograd"],
    "Model Rehn-Meidner di Swedia": [59.3293, 18.0686, "Stockholm"],
    "Privatisasi British Telecom": [51.5074, -0.1278, "London"],
    "Doi Moi: Vietnam membuka ekonomi": [21.0278, 105.8342, "Hanoi"],
    "BankAmericard, kartu kredit massal pertama": [36.7378, -119.7871, "Fresno, California"],
    "The Fed memulai quantitative easing": [38.8928, -77.0457, "Washington, D.C."],
    "Perjanjian Paris disepakati": [48.8566, 2.3522, "Paris"],
    "Lloyd's: asuransi kapal lahir di kedai kopi": [51.51, -0.08, "Tower Street, London"],
    "Pasar beras Dojima memperdagangkan beras masa depan": [34.697, 135.494, "Dojima, Osaka"],
    "Chicago Board of Trade didirikan": [41.878, -87.632, "Chicago"],
    "Bismarck memperkenalkan pensiun negara": [52.52, 13.405, "Berlin"],
    "Amerika melahirkan REIT, saham properti untuk semua": [38.89, -77.009, "Washington, D.C."],
    "Mit Ghamr, bank syariah modern pertama": [30.717, 31.25, "Mit Ghamr, Mesir"],
    "CBOE membuka perdagangan stock options": [41.877, -87.632, "Chicago"],
    "401(k) lahir, pensiun yang ditabung sendiri": [38.89, -77.009, "Washington, D.C."],
    "Bank Muamalat, bank syariah pertama Indonesia, berdiri": [-6.208, 106.82, "Jakarta"],
    "Barings, bank tertua Inggris, runtuh karena satu pedagang": [1.283, 103.851, "Singapura"],
    "Zopa, pinjaman P2P pertama": [51.507, -0.128, "London"],
    "Kickstarter diluncurkan": [40.713, -73.99, "New York"],
    "JOBS Act membuka crowdfunding saham": [38.897, -77.037, "Gedung Putih, Washington"],
    "BPJS Ketenagakerjaan beroperasi penuh": [-6.226, 106.81, "Jakarta"],
    "OJK mulai mengatur pinjaman P2P": [-6.181, 106.833, "Jakarta"],
    "Bank Syariah Indonesia lahir dari merger": [-6.2, 106.823, "Jakarta"],
    "Venesia menerbitkan prestiti, cikal bakal obligasi negara": [45.438, 12.336, "Venesia"],
    "Statute of Uses: Henry VIII menertibkan cikal bakal trust": [51.499, -0.125, "Westminster, London"],
    "Inggris menerbitkan consol, obligasi tanpa jatuh tempo": [51.514, -0.088, "Bank of England, London"],
    "Van Ketwich membuat dana investasi pertama": [52.373, 4.893, "Amsterdam"],
    "Kesepakatan Buttonwood, cikal bakal Bursa New York": [40.706, -74.009, "68 Wall Street, New York"],
    "Goldman Sachs didirikan": [40.708, -74.012, "New York"],
    "Indeks Dow Jones pertama diterbitkan": [40.706, -74.011, "New York"],
    "Amerika mulai melelang Treasury bills": [38.898, -77.034, "Washington, D.C."],
    "ARD, firma venture capital pertama, berdiri": [42.36, -71.058, "Boston"],
    "Alfred Winslow Jones membuat hedge fund pertama": [40.754, -73.984, "New York"],
    "Reserve Fund, reksa dana pasar uang pertama": [40.752, -73.977, "New York"],
    "Istilah angel investor dipakai untuk pemodal startup": [43.136, -70.934, "University of New Hampshire"],
    "Drexel Burnham Lambert bangkrut, akhir era junk bond": [40.707, -74.011, "New York"],
    "Bechtolsheim memberi cek 100 ribu dolar untuk Google": [37.428, -122.17, "Stanford, Palo Alto"],
    "LTCM runtuh dan diselamatkan 14 bank": [41.026, -73.628, "Greenwich, Connecticut"],
    "Peter Thiel menjadi investor luar pertama Facebook": [37.444, -122.16, "Palo Alto"],
    "Reserve Primary Fund jatuh di bawah 1 dolar": [40.752, -73.977, "New York"],
    "Buku Thomas Mun, pegangan kaum merkantilis, terbit": [51.507, -0.128, "London"],
    "Quesnay menggambar Tableau économique": [48.805, 2.12, "Versailles"],
    "Ricardo menjelaskan keunggulan komparatif": [51.513, -0.089, "London"],
    "Marx menerbitkan Das Kapital": [53.551, 9.994, "Hamburg"],
    "Hayek menerbitkan The Road to Serfdom": [51.514, -0.117, "London"],
    "Friedman dan Schwartz menerbitkan A Monetary History": [40.349, -74.659, "Princeton"],
    "KKR didirikan": [40.758, -73.979, "New York"],
    "Blackstone didirikan": [40.76, -73.973, "New York"],
    "Blackstone melantai di bursa": [40.707, -74.011, "Bursa Saham New York"],
    "Konstantinopel jatuh ke Utsmaniyah": [41.008, 28.978, "Konstantinopel (Istanbul)"],
    "Kolumbus tiba di Amerika": [24.05, -74.53, "San Salvador, Bahama"],
    "Vasco da Gama tiba di India lewat laut": [11.258, 75.78, "Kalikut (Kozhikode), India"],
    "Portugis merebut Malaka": [2.196, 102.249, "Malaka"],
    "Ekspedisi Magellan tiba di Maluku": [0.68, 127.4, "Tidore, Maluku"],
    "Cornelis de Houtman tiba di Banten": [-6.03, 106.16, "Banten"],
    "East India Company Inggris didirikan": [51.513, -0.083, "London"],
    "Batavia didirikan di atas Jayakarta": [-6.135, 106.813, "Batavia (Jakarta)"],
    "Pembantaian Banda dan monopoli pala": [-4.53, 129.9, "Kepulauan Banda"],
    "Perjanjian Breda: Pulau Run ditukar Manhattan": [51.589, 4.776, "Breda, Belanda"],
    "Geger Pacinan di Batavia": [-6.138, 106.81, "Batavia (Jakarta)"],
    "Pertempuran Plassey": [23.8, 88.25, "Palashi, Bengal"],
    "Krisis kredit 1772": [51.513, -0.089, "London"],
    "Kongsi Lanfang berdiri di Kalimantan Barat": [0.35, 109.05, "Mandor, Kalimantan Barat"],
    "Panik 1825 di London": [51.514, -0.088, "London"],
    "Panik 1837 di Amerika": [40.706, -74.009, "New York"],
    "Max Havelaar terbit": [-6.36, 106.25, "Lebak, Banten"],
    "Bank Overend Gurney runtuh": [51.512, -0.086, "London"],
    "Panik 1873": [48.208, 16.373, "Wina, Austria"],
    "Krisis Baring 1890": [51.513, -0.084, "London"],
    "Benjamin Graham lahir": [51.507, -0.128, "London"],
    "Benjamin Graham wafat": [43.53, 5.45, "Aix-en-Provence, Prancis"],
    "Warren Buffett lahir": [41.257, -95.995, "Omaha, Nebraska"],
    "Charlie Munger lahir": [41.257, -95.995, "Omaha, Nebraska"],
    "Charlie Munger wafat": [34.42, -119.7, "Santa Barbara, California"],
    "Philip Fisher lahir": [37.77, -122.42, "San Francisco"],
    "Walter Schloss lahir": [40.71, -74.01, "New York"],
    "Walter Schloss wafat": [40.77, -73.97, "Manhattan, New York"],
    "John Templeton lahir": [35.19, -86.11, "Winchester, Tennessee"],
    "John Templeton wafat": [25.05, -77.35, "Nassau, Bahama"],
    "Mark Mobius wafat": [1.29, 103.85, "Singapura"],
    "John Bogle lahir": [40.82, -74.21, "Montclair, New Jersey"],
    "John Bogle wafat": [40.02, -75.32, "Bryn Mawr, Pennsylvania"],
    "Peter Lynch lahir": [42.34, -71.21, "Newton, Massachusetts"],
    "George Soros lahir": [47.5, 19.04, "Budapest"],
    "Stanley Druckenmiller lahir": [40.44, -79.99, "Pittsburgh"],
    "Jim Rogers lahir": [39.29, -76.61, "Baltimore"],
    "Ray Dalio lahir": [40.75, -73.88, "Jackson Heights, Queens"],
    "Jim Simons lahir": [42.37, -71.11, "Cambridge, Massachusetts"],
    "Jim Simons wafat": [40.77, -73.97, "Manhattan, New York"],
    "Julian Robertson lahir": [35.67, -80.47, "Salisbury, North Carolina"],
    "Julian Robertson wafat": [40.77, -73.97, "Manhattan, New York"],
    "Jesse Livermore lahir": [42.3, -71.71, "Shrewsbury, Massachusetts"],
    "Jesse Livermore wafat": [40.77, -73.97, "Manhattan, New York"],
    "John Maynard Keynes lahir": [52.205, 0.119, "Cambridge"],
    "John Maynard Keynes wafat": [50.85, 0.1, "Tilton, Sussex"],
    "Howard Marks lahir": [40.73, -73.79, "Queens, New York"],
    "Michael Burry lahir": [37.34, -121.89, "San Jose, California"],
    "Li Lu lahir": [39.63, 118.18, "Tangshan, Tiongkok"],
    "Scott Bessent lahir": [33.84, -79.05, "Conway, South Carolina"],
    "Lo Kheng Hong lahir": [-6.175, 106.827, "Jakarta"],
    "H.O.S. Tjokroaminoto lahir": [-7.87, 111.46, "Ponorogo"],
    "H.O.S. Tjokroaminoto wafat": [-7.8, 110.36, "Yogyakarta"],
    "Tjokroaminoto memimpin Sarekat Islam": [-7.25, 112.74, "Surabaya"],
    "Sukarno indekos di rumah Tjokroaminoto": [-7.248, 112.738, "Gang Peneleh, Surabaya"],
    "Jesse Livermore bertaruh turun saat Panik 1907": [40.706, -74.009, "Wall Street, New York"],
    "Keynes menulis The Economic Consequences of the Peace": [51.507, -0.128, "London"],
    "Templeton membeli semua saham di bawah 1 dolar": [40.706, -74.009, "Wall Street, New York"],
    "Buffett belajar dari Graham di Columbia": [40.808, -73.962, "Universitas Columbia, New York"],
    "Buffett mendirikan Buffett Partnership": [41.257, -95.995, "Omaha, Nebraska"],
    "Buffett bertemu Charlie Munger": [41.257, -95.995, "Omaha, Nebraska"],
    "Buffett mengambil alih Berkshire Hathaway": [41.7, -70.93, "New Bedford, Massachusetts"],
    "Bogle meluncurkan index fund pertama": [40.04, -75.52, "Valley Forge, Pennsylvania"],
    "Black Wednesday: Soros mengalahkan Bank of England": [51.514, -0.088, "Bank of England, London"],
    "Mahathir menyalahkan Soros atas krisis": [22.28, 114.17, "Hong Kong"],
    "Scott Bessent menjadi Menteri Keuangan Amerika": [38.897, -77.034, "Washington, D.C."],
    "Ray Dalio diumumkan sebagai penasihat Danantara": [-6.225, 106.8, "Jakarta"],
    "Buffett mengumumkan pensiun sebagai CEO": [41.257, -95.995, "Omaha, Nebraska"],
    "Sjafruddin Prawiranegara lahir": [-6.06, 105.88, "Anyer, Serang"],
    "Sjafruddin Prawiranegara wafat": [-6.175, 106.827, "Jakarta"],
    "Isaac Newton lahir": [52.81, -0.63, "Woolsthorpe, Inggris"],
    "Isaac Newton wafat": [51.5, -0.19, "Kensington, London"],
    "John Law lahir": [55.95, -3.19, "Edinburgh"],
    "John Law wafat": [45.44, 12.33, "Venesia"],
    "Kerang cowrie dipakai sebagai uang": [36.1, 114.39, "Anyang, Tiongkok"],
    "Perak Laurion membiayai armada Athena": [37.71, 24.05, "Lavrio, Yunani"],
    "Qin Shi Huang menyeragamkan koin": [34.33, 108.71, "Xianyang, Tiongkok"],
    "Denarius Romawi pertama dicetak": [41.89, 12.49, "Roma"],
    "Koin perak Romawi tinggal sepuhan": [41.89, 12.49, "Roma"],
    "Dinar emas Abdul Malik": [33.51, 36.29, "Damaskus"],
    "Florin emas Firenze": [43.77, 11.25, "Firenze, Italia"],
    "Mansa Musa naik haji": [30.04, 31.24, "Kairo"],
    "Dirham emas Samudra Pasai": [5.17, 97.13, "Samudra Pasai, Aceh"],
    "Real Spanyol jadi uang dunia": [19.43, -99.13, "Kota Meksiko"],
    "Joachimsthaler, cikal bakal nama dolar": [50.37, 12.91, "Jáchymov, Ceko"],
    "Henry VIII mengurangi kadar perak koin": [51.51, -0.13, "London"],
    "Stockholms Banco menerbitkan uang kertas pertama Eropa": [59.33, 18.07, "Stockholm"],
    "Uang kertas Massachusetts": [42.36, -71.06, "Boston"],
    "Newton menetapkan harga emas": [51.508, -0.076, "Tower of London"],
    "Continental dollar dicetak untuk perang kemerdekaan": [39.95, -75.15, "Philadelphia"],
    "Assignat, uang kertas Revolusi Prancis": [48.86, 2.35, "Paris"],
    "Franc germinal": [48.86, 2.35, "Paris"],
    "Demam emas California": [38.8, -120.89, "Coloma, California"],
    "Bank of England memonopoli uang kertas": [51.514, -0.088, "London"],
    "Uni Moneter Latin": [48.86, 2.35, "Paris"],
    "Yen lahir": [34.69, 135.52, "Osaka"],
    "Pidato Salib Emas": [41.88, -87.63, "Chicago"],
    "Roosevelt melarang warga menyimpan emas": [38.9, -77.04, "Washington"],
    "Mark Jerman lahir dan Blokade Berlin": [50.11, 8.68, "Frankfurt"],
    "Yuan emas Kuomintang runtuh": [31.23, 121.47, "Shanghai"],
    "Renminbi diterbitkan": [38.04, 114.51, "Shijiazhuang"],
    "Devaluasi rupiah 1971": [-6.175, 106.827, "Jakarta"],
    "Hong Kong mematok dolarnya ke dolar Amerika": [22.28, 114.16, "Hong Kong"],
    "Argentina mematok peso ke dolar": [-34.6, -58.38, "Buenos Aires"],
    "Ekuador memakai dolar Amerika": [-0.18, -78.47, "Quito, Ekuador"],
    "Bitcoin dipakai membeli pizza": [30.33, -81.66, "Jacksonville, Florida"],
    "UU Mata Uang 2011": [-6.175, 106.827, "Jakarta"],
    "Draghi berjanji menyelamatkan euro": [51.51, -0.13, "London"],
    "Swiss melepas batas kurs franc": [47.37, 8.54, "Zürich"],
    "India menarik 86 persen uang tunainya": [28.61, 77.21, "New Delhi"],
    "Venezuela mencoret lima nol": [10.49, -66.88, "Caracas"],
    "Tiongkok menguji yuan digital": [22.54, 114.06, "Shenzhen"],
    "Bahama meluncurkan Sand Dollar": [25.05, -77.35, "Nassau, Bahama"],
    "El Salvador menjadikan bitcoin alat bayar sah": [13.69, -89.22, "San Salvador"],
    "Rusia meminta gas dibayar rubel": [55.76, 37.62, "Moskwa"],
    "Proyek Garuda: rupiah digital": [-6.175, 106.827, "Jakarta"],
    "Jepang mengakhiri suku bunga negatif": [35.68, 139.77, "Tokyo"],
    "Zimbabwe meluncurkan ZiG": [-17.83, 31.05, "Harare"],
    "Perry Warjiyo mundur dari Bank Indonesia": [-6.18, 106.82, "Bank Indonesia, Jakarta"],
    "Kubilai Khan wafat": [39.9, 116.4, "Khanbaliq (Beijing)"],
    "Mayer Amschel Rothschild lahir": [50.11, 8.68, "Frankfurt"],
    "Mayer Amschel Rothschild wafat": [50.11, 8.68, "Frankfurt"],
    "Nathan Mayer Rothschild lahir": [50.11, 8.68, "Frankfurt"],
    "Nathan Mayer Rothschild wafat": [50.11, 8.68, "Frankfurt"],
    "J. P. Morgan lahir": [41.76, -72.67, "Hartford"],
    "J. P. Morgan wafat": [41.9, 12.5, "Roma"],
    "Nathaniel Rothschild lahir": [51.51, -0.13, "London"],
    "Koin pertama dicetak di Lydia": [38.49, 28.04, "Sardis, Turki"],
    "Uang kertas jiaozi di Tiongkok": [30.66, 104.06, "Chengdu"],
    "Marco Polo singgah di Sumatra": [5.24, 97.05, "Samudra Pasai, Aceh"],
    "Dinasti Ming berdiri": [32.06, 118.8, "Nanjing"],
    "Bank Medici didirikan": [43.77, 11.25, "Firenze"],
    "Perak Potosí ditemukan": [-19.59, -65.75, "Potosí, Bolivia"],
    "Galleon Manila mulai berlayar": [14.59, 120.97, "Manila"],
    "Wisselbank Amsterdam didirikan": [52.373, 4.893, "Amsterdam"],
    "Bank of England didirikan": [51.514, -0.088, "London"],
    "Mississippi Bubble John Law pecah": [48.866, 2.333, "Paris"],
    "Kemerdekaan Amerika Serikat": [39.949, -75.15, "Philadelphia"],
    "Dolar Amerika lahir lewat Coinage Act": [39.95, -75.16, "Philadelphia"],
    "Napoleon mendirikan Banque de France": [48.866, 2.333, "Paris"],
    "Nathan Rothschild membiayai pasukan Wellington": [51.512, -0.091, "New Court, London"],
    "Inggris menerapkan standar emas": [51.514, -0.088, "London"],
    "Javasche Bank didirikan": [-6.137, 106.813, "Museum Bank Indonesia, Jakarta"],
    "Jardine Matheson didirikan": [23.13, 113.26, "Kanton (Guangzhou)"],
    "Greenback dicetak untuk Perang Saudara Amerika": [38.897, -77.036, "Washington"],
    "Jerman beralih ke standar emas": [52.52, 13.4, "Berlin"],
    "Belanda dan Hindia beralih ke standar emas": [52.08, 4.31, "Den Haag"],
    "Rothschild masuk ke minyak Baku (Bnito)": [40.41, 49.87, "Baku"],
    "Kapal tanker Murex melewati Suez": [1.29, 103.85, "Singapura"],
    "Cikal bakal BRI berdiri di Purwokerto": [-7.42, 109.23, "Purwokerto"],
    "Panik 1907 dan J. P. Morgan": [40.749, -73.981, "Morgan Library, New York"],
    "Fixing harga emas London dimulai": [51.512, -0.091, "New Court, London"],
    "Inggris keluar dari standar emas": [51.514, -0.088, "London"],
    "Belanda keluar dari standar emas": [52.08, 4.31, "Den Haag"],
    "BNI didirikan sebagai bank sentral Republik": [-7.8, 110.36, "Yogyakarta"],
    "Nasionalisasi De Javasche Bank": [-6.137, 106.813, "Gedung DJB, Jakarta"],
    "Pertamina dibentuk": [-6.175, 106.827, "Jakarta"],
    "Skandal valas Bank Duta": [-6.175, 106.827, "Jakarta"],
    "Bank Mandiri didirikan": [-6.175, 106.827, "Jakarta"],
    "Perseteruan Bakrie–Rothschild di Bumi plc": [51.514, -0.088, "London"],
    "QRIS diluncurkan": [-6.175, 106.827, "Jakarta"],
    "Aset bank sentral Rusia dibekukan": [50.85, 4.35, "Brussel"],
    "ETF Bitcoin disetujui di Amerika": [38.897, -77.036, "Washington"],
    "Bank emas Pegadaian dan BSI diresmikan": [-6.175, 106.827, "Jakarta"],
    "UU GENIUS mengatur stablecoin": [38.897, -77.036, "Washington"],
    "Demo Agustus 2025": [-6.21, 106.8, "Gedung DPR, Jakarta"],
    "Purbaya menggantikan Sri Mulyani": [-6.175, 106.827, "Jakarta"],
    "Sukarno lahir": [-7.257, 112.752, "Surabaya"],
    "Sukarno wafat": [-6.2, 106.83, "Jakarta"],
    "Mohammad Hatta lahir": [-0.305, 100.369, "Bukittinggi"],
    "Mohammad Hatta wafat": [-6.2, 106.83, "Jakarta"],
    "Sumitro Djojohadikusumo lahir": [-7.61, 109.51, "Gombong, Kebumen"],
    "Sumitro Djojohadikusumo wafat": [-6.2, 106.83, "Jakarta"],
    "Widjojo Nitisastro lahir": [-7.98, 112.63, "Malang"],
    "Widjojo Nitisastro wafat": [-6.2, 106.83, "Jakarta"],
    "B. J. Habibie lahir": [-4.01, 119.63, "Parepare"],
    "B. J. Habibie wafat": [-6.2, 106.83, "Jakarta"],
    "Joko Widodo lahir": [-7.566, 110.817, "Surakarta"],
    "Perang Candu Pertama": [23.13, 113.26, "Kanton (Guangzhou)"],
    "Pemberontakan Taiping": [32.06, 118.8, "Nanjing"],
    "Terusan Suez dibuka": [30.58, 32.27, "Ismailia, Mesir"],
    "Perang Aceh": [5.55, 95.32, "Banda Aceh"],
    "Koeli Ordonnantie dan poenale sanctie": [3.59, 98.67, "Medan"],
    "Agresi Militer Belanda II": [-7.8, 110.36, "Yogyakarta"],
    "Pemberontakan PRRI/Permesta": [-0.95, 100.35, "Padang"],
    "Operasi Trikora": [-5.14, 119.42, "Makassar (Komando Mandala)"],
    "Perjanjian New York": [40.749, -73.968, "Markas PBB, New York"],
    "Pepera di Papua": [-2.53, 140.72, "Jayapura"],
    "IGGI dibentuk": [52.37, 4.9, "Amsterdam"],
    "Soeharto membubarkan IGGI": [-6.175, 106.827, "Jakarta"],
    "Operasi Seroja (invasi Timor Timur)": [-8.56, 125.57, "Dili"],
    "Referendum Timor Timur": [-8.56, 125.57, "Dili"],
    "Gas Arun ditemukan": [5.18, 97.15, "Lhokseumawe"],
    "GAM dideklarasikan": [5.2, 96.0, "Pidie, Aceh"],
    "Perjanjian damai Helsinki": [60.17, 24.94, "Helsinki"],
    "Gebrakan Sumarlin: uang ketat 1991": [-6.175, 106.827, "Jakarta"],
    "Bank Indonesia mengucurkan BLBI": [-6.182, 106.822, "Bank Indonesia, Jakarta"],
    "Obligasi rekap perbankan diterbitkan": [-6.175, 106.827, "Jakarta"],
    "WTO memutus sengketa mobil nasional": [46.22, 6.14, "Jenewa"],
    "Insentif PPN mobil listrik": [-6.175, 106.827, "Jakarta"],
    "Pabrik sel baterai Hyundai–LG diresmikan": [-6.36, 107.29, "Karawang, Jawa Barat"],
    "UU Minerba 2009": [-6.175, 106.827, "Jakarta"],
    "Mandatori biodiesel B30": [-6.175, 106.827, "Jakarta"],
    "Jiwasraya gagal bayar polis": [-6.175, 106.827, "Jakarta"],
    "UU P2SK disahkan": [-6.175, 106.827, "Jakarta"],
    "Kasus korupsi tata niaga timah": [-2.13, 106.11, "Pangkalpinang, Bangka Belitung"],
    "Perang Israel–Hamas pecah": [31.5, 34.47, "Gaza"],
    "Tiongkok menerapkan 'tiga garis merah'": [39.9, 116.4, "Beijing"],

    "Tempo Scan Pacific melantai di bursa": [-6.224, 106.809, "Bursa Efek Jakarta"],
    "Triputra Group didirikan": [-6.175, 106.827, "Jakarta"],
    "Partai Gerindra didirikan": [-6.175, 106.827, "Jakarta"],
    "Bandara Dhoho Kediri beroperasi": [-7.73, 111.98, "Kediri, Jawa Timur"],
    "Pertempuran Gaugamela": [36.57, 43.43, "Gaugamela, dekat Mosul, Irak"],
    "Caesar menyeberangi Sungai Rubicon": [44.06, 12.4, "Sungai Rubicon, Italia"],
    "Augustus menjadi kaisar pertama Romawi": [41.893, 12.483, "Roma"],
    "Temujin dinobatkan menjadi Genghis Khan": [48.8, 110.5, "Hulu Sungai Onon, Mongolia"],
    "Revolusi Prancis": [48.853, 2.369, "Bastille, Paris"],
    "Daendels menjadi Gubernur Jenderal Hindia Belanda": [-6.135, 106.81, "Batavia"],
    "Inggris merebut Jawa": [-7.27, 110.44, "Tuntang, Jawa Tengah"],
    "Pertempuran Waterloo": [50.68, 4.41, "Waterloo, Belgia"],
    "Hindia Belanda dikembalikan ke Belanda": [-6.135, 106.81, "Batavia"],
    "Perang Diponegoro": [-7.79, 110.36, "Yogyakarta"],
    "Standard Oil didirikan": [41.499, -81.694, "Cleveland, Ohio"],
    "Sumur minyak Telaga Said": [3.97, 98.2, "Telaga Said, Langkat, Sumatra Utara"],
    "Budi Utomo didirikan": [-6.178, 106.84, "STOVIA, Jakarta Pusat"],
    "Standard Oil dipecah": [38.89, -77.004, "Washington, D.C."],
    "Perang Dunia I pecah": [43.856, 18.413, "Sarajevo"],
    "Tragedi Ludlow": [37.34, -104.58, "Ludlow, Colorado"],
    "Revolusi Bolshevik di Rusia": [59.94, 30.31, "Petrograd (Sankt-Peterburg)"],
    "Perjanjian Versailles": [48.805, 2.12, "Versailles, Prancis"],
    "Sumpah Pemuda": [-6.183, 106.84, "Jalan Kramat Raya 106, Jakarta"],
    "Hitler menjadi Kanselir Jerman": [52.512, 13.383, "Berlin"],
    "Embargo minyak Amerika terhadap Jepang": [38.89, -77.03, "Washington, D.C."],
    "Serangan Pearl Harbor": [21.364, -157.95, "Pearl Harbor, Hawaii"],
    "Jepang menduduki Hindia Belanda": [-6.53, 107.66, "Kalijati, Subang"],
    "Bom atom Hiroshima dan Nagasaki": [34.395, 132.454, "Hiroshima"],
    "Proklamasi Kemerdekaan Indonesia": [-6.2, 106.845, "Jalan Pegangsaan Timur 56, Jakarta"],
    "Konferensi Meja Bundar": [52.08, 4.31, "Den Haag, Belanda"],
    "Republik Rakyat Tiongkok berdiri": [39.905, 116.391, "Lapangan Tiananmen, Beijing"],
    "Perang Korea": [37.95, 126.67, "Panmunjom, Korea"],
    "Konferensi Asia-Afrika di Bandung": [-6.921, 107.609, "Gedung Merdeka, Bandung"],
    "Dekret Presiden 5 Juli 1959": [-6.17, 106.825, "Istana Merdeka, Jakarta"],
    "Economic Development Board Singapura dibentuk": [1.33, 103.72, "Jurong, Singapura"],
    "Ciputra mendirikan Pembangunan Jaya": [-6.123, 106.833, "Ancol, Jakarta Utara"],
    "Medco didirikan": [-6.175, 106.827, "Jakarta"],
    "Ciputra Development didirikan": [-6.175, 106.827, "Jakarta"],
    "Devaluasi rupiah 1983": [-6.175, 106.827, "Jakarta"],
    "Devaluasi rupiah 1986": [-6.175, 106.827, "Jakarta"],
    "Danayasa Arthatama didirikan untuk membangun SCBD": [-6.225, 106.808, "SCBD, Jakarta Selatan"],
    "Tembok Berlin runtuh": [52.516, 13.377, "Gerbang Brandenburg, Berlin"],
    "IPO Gudang Garam": [-7.816, 112.012, "Kediri, Jawa Timur"],
    "Bob Hasan menjadi menteri": [-6.17, 106.825, "Istana Merdeka, Jakarta"],
    "Tragedi Trisakti": [-6.167, 106.79, "Universitas Trisakti, Grogol, Jakarta"],
    "Alfa Minimart pertama dibuka": [-6.22, 106.6, "Karawaci, Tangerang"],
    "James Riady mengaku bersalah soal dana kampanye AS": [38.89, -77.03, "Washington, D.C."],
    "Bob Hasan divonis korupsi": [-6.17, 106.84, "Jakarta Pusat"],
    "Serangan 11 September": [40.712, -74.013, "New York"],
    "Bom Bali": [-8.717, 115.17, "Kuta, Bali"],
    "KPK dibentuk": [-6.214, 106.835, "Gedung Merah Putih KPK, Jakarta"],
    "SBY dilantik, presiden pilihan langsung pertama": [-6.17, 106.825, "Jakarta"],
    "Tsunami Aceh": [5.55, 95.32, "Banda Aceh"],
    "iPhone diluncurkan": [37.784, -122.401, "San Francisco"],
    "Bayan Resources melantai di bursa": [-6.224, 106.809, "Bursa Efek Indonesia, Jakarta"],
    "Kasus pajak Asian Agri": [-6.175, 106.827, "Jakarta"],
    "Hartati Murdaya divonis suap Bupati Buol": [1.17, 121.43, "Buol, Sulawesi Tengah"],
    "Tiongkok meluncurkan Belt and Road": [51.17, 71.45, "Astana, Kazakhstan"],
    "Larangan ekspor mineral mentah 2014": [-6.175, 106.827, "Jakarta"],
    "Jokowi dilantik menjadi presiden": [-6.17, 106.825, "Jakarta"],
    "Smelter nikel Morowali diresmikan": [-2.83, 122.16, "Morowali, Sulawesi Tengah"],
    "Referendum Brexit": [51.5, -0.127, "London"],
    "UU Cipta Kerja disahkan": [-6.21, 106.8, "Gedung DPR, Jakarta"],
    "UU Ibu Kota Negara disahkan": [-0.97, 116.7, "Nusantara, Kalimantan Timur"],
    "ChatGPT dirilis": [37.763, -122.41, "San Francisco"],
    "Kereta Cepat Whoosh diresmikan": [-6.266, 106.89, "Stasiun Halim, Jakarta"],
    "PIK 2 Tropical Coastland jadi Proyek Strategis Nasional": [-6.03, 106.62, "Pesisir Kabupaten Tangerang"],
    "Prabowo dilantik menjadi presiden": [-6.21, 106.8, "Gedung MPR, Jakarta"],
    "LPS mulai menjamin simpanan": [-6.214, 106.82, "Jakarta"],
    "BEJ dan BES bergabung menjadi BEI": [-6.224, 106.809, "Bursa Efek Indonesia, Jakarta"],
    "OJK dibentuk": [-6.216, 106.816, "Jakarta"],
    "Oeang Republik Indonesia (ORI) diterbitkan": [-7.797, 110.37, "Yogyakarta"],
    "Gunting Sjafruddin": [-6.175, 106.827, "Jakarta"],
    "Bank Indonesia berdiri": [-6.183, 106.822, "Jakarta"],
    "Kudeta Park Chung-hee dan lahirnya chaebol": [37.566, 126.978, "Seoul"],
    "Temasek didirikan": [1.279, 103.85, "Singapura"],
    "Korea Selatan meminta bantuan IMF": [37.566, 126.978, "Seoul"],
    "Malaysia menolak IMF dan mematok ringgit": [3.139, 101.687, "Kuala Lumpur"],
    "Bank Indonesia menjadi independen": [-6.183, 106.822, "Bank Indonesia, Jakarta"],
    "Tulip mania pecah di Belanda": [52.37, 4.9, "Amsterdam"],
    "South Sea Bubble pecah": [51.513, -0.088, "London"],
    "Adam Smith menerbitkan The Wealth of Nations": [55.953, -3.188, "Edinburgh"],
    "Bank sentral Amerika (The Fed) dibentuk": [38.893, -77.045, "Washington, D.C."],
    "Crash Wall Street dan awal Great Depression": [40.707, -74.011, "Wall Street, New York"],
    "Konferensi Bretton Woods": [44.258, -71.441, "Bretton Woods, New Hampshire"],
    "Nasionalisasi perusahaan Belanda": [-6.175, 106.827, "Jakarta"],
    "Sanering uang 1959": [-6.175, 106.827, "Jakarta"],
    "Redenominasi rupiah 1965": [-6.175, 106.827, "Jakarta"],
    "UU Penanaman Modal Asing 1967": [-6.175, 106.827, "Jakarta"],
    "Kontrak Karya Freeport": [-4.053, 137.116, "Grasberg, Papua"],
    "OPEC didirikan": [33.315, 44.366, "Bagdad"],
    "Nixon menghentikan konversi dolar ke emas": [38.897, -77.036, "Washington, D.C."],
    "Peristiwa Malari": [-6.186, 106.823, "Jakarta"],
    "Devaluasi Kenop 15": [-6.183, 106.822, "Bank Indonesia, Jakarta"],
    "Volcker menaikkan suku bunga": [38.893, -77.045, "Washington, D.C."],
    "Plaza Accord": [40.764, -73.974, "Hotel Plaza, New York"],
    "Black Monday": [40.707, -74.011, "Wall Street, New York"],
    "WTO berdiri": [46.224, 6.141, "Jenewa"],
    "Rupiah dilepas mengambang": [-6.183, 106.822, "Bank Indonesia, Jakarta"],
    "Soeharto menandatangani kesepakatan IMF": [-6.17, 106.824, "Istana Merdeka, Jakarta"],
    "BPPN dibentuk": [-6.214, 106.821, "Jakarta"],
    "G20 dibentuk": [52.52, 13.405, "Berlin (pertemuan pertama)"],
    "Euro diluncurkan": [50.11, 8.682, "Bank Sentral Eropa, Frankfurt"],
    "Dot-com bubble pecah": [40.757, -73.986, "Nasdaq, New York"],
    "Lehman Brothers bangkrut": [40.76, -73.983, "New York"],
    "G20 menjadi KTT kepala negara": [38.897, -77.036, "Washington, D.C."],
    "Tax amnesty Indonesia": [-6.209, 106.8, "Direktorat Jenderal Pajak, Jakarta"],
    "WHO menyatakan pandemi COVID-19": [46.233, 6.134, "WHO, Jenewa"],
    "The Fed menaikkan bunga tercepat dalam 40 tahun": [38.893, -77.045, "Washington, D.C."],
    "KTT G20 Bali": [-8.79, 115.215, "Nusa Dua, Bali"],
    "Silicon Valley Bank runtuh": [37.386, -122.083, "Santa Clara, California"],
    "Tarif 'Liberation Day' Trump": [38.897, -77.036, "Gedung Putih, Washington"],
    "Eddy Kusnadi Sariaatmadja lahir": [-6.2, 106.83, "Jakarta"],
    "Murdaya Poo lahir": [-8.1, 112.16, "Blitar"],
    "Murdaya Poo wafat": [1.3, 103.83, "Singapura"],
    "Wings didirikan di Surabaya": [-7.25, 112.75, "Surabaya"],
    "Mayora didirikan": [-6.18, 106.63, "Tangerang"],
    "Michael Hartono wafat": [1.3, 103.83, "Singapura"],
    "Indocement didirikan": [-6.49, 106.88, "Citeureup, Bogor"],
    "First Pacific didirikan di Hong Kong": [22.28, 114.16, "Hong Kong"],
    "Bakrie membeli Kaltim Prima Coal": [0.51, 117.6, "Sangatta, Kalimantan Timur"],
    "Bakrie dan Rothschild membentuk Bumi plc": [51.507, -0.128, "London"],
    "Djarum membeli Como 1907": [45.81, 9.08, "Como, Italia"],
    "Djoko Susanto lahir": [-6.17, 106.81, "Jakarta"],
    "Arifin Panigoro lahir": [-6.917, 107.619, "Bandung"],
    "Arifin Panigoro wafat": [44.022, -92.466, "Mayo Clinic, Rochester, AS"],
    "Boenjamin Setiawan lahir": [-6.869, 109.14, "Tegal"],
    "Bursa efek pertama dibuka di Batavia": [-6.137, 106.813, "Batavia"],
    "Bursa Efek Jakarta diaktifkan kembali": [-6.17, 106.83, "Jakarta"],
    "RCTI, TV swasta pertama, diresmikan": [-6.19, 106.77, "Kebon Jeruk, Jakarta"],
    "Wilmar didirikan": [1.29, 103.85, "Singapura"],
    "Danantara diluncurkan": [-6.17, 106.824, "Istana Kepresidenan, Jakarta"],
    "Oei Tiong Ham lahir": [-6.97, 110.42, "Semarang"],
    "Oei Tiong Ham wafat": [1.29, 103.85, "Singapura"],
    "VOC didirikan": [52.37, 4.9, "Amsterdam"],
    "Kian Gwan didirikan": [-6.97, 110.428, "Semarang"],
    "Toko Indomaret pertama dibuka": [-6.123, 106.84, "Ancol, Jakarta Utara"],
    "16 bank dilikuidasi": [-6.182, 106.822, "Bank Indonesia, Jakarta"],
    "Indonesia ambil alih 51% saham Freeport": [-4.053, 137.116, "Tambang Grasberg, Papua"],
    "Djoko Tjandra ditangkap": [3.139, 101.687, "Kuala Lumpur"],
    "Sritex dinyatakan pailit": [-7.68, 110.84, "Sukoharjo, Jawa Tengah"],
    "Heboh pagar laut Tangerang": [-6.02, 106.6, "Pesisir utara Tangerang"],
    "Suap perizinan Meikarta": [-6.33, 107.14, "Cikarang, Bekasi"],
    "Achmad Bakrie lahir": [-5.73, 105.59, "Kalianda, Lampung"],
    "William Soeryadjaya lahir": [-6.837, 108.227, "Majalengka, Jawa Barat"],
    "William Soeryadjaya wafat": [-6.2, 106.83, "Jakarta"],
    "Surya Wonowidjojo lahir": [26.07, 119.3, "Fujian, Tiongkok"],
    "Surya Wonowidjojo wafat": [-36.85, 174.76, "Auckland, Selandia Baru"],
    "Mochtar Riady lahir": [-7.98, 112.63, "Malang"],
    "Bob Hasan lahir": [-6.99, 110.42, "Semarang"],
    "Bob Hasan wafat": [-6.176, 106.838, "RSPAD Gatot Soebroto, Jakarta"],
    "Ciputra lahir": [-0.79, 120.18, "Parigi, Sulawesi Tengah"],
    "Ciputra wafat": [1.307, 103.82, "RS Gleneagles, Singapura"],
    "Rachman Halim wafat": [1.31, 103.83, "Singapura"],
    "Edwin Soeryadjaya lahir": [-6.19, 106.83, "Jakarta"],
    "Sukanto Tanoto lahir": [3.78, 98.69, "Belawan, Sumatera Utara"],
    "Dato Sri Tahir lahir": [-7.25, 112.75, "Surabaya"],
    "James Riady lahir": [-6.18, 106.83, "Jakarta"],
    "Chairul Tanjung lahir": [-6.21, 106.84, "Jakarta"],
    "Garibaldi Thohir lahir": [-5.43, 105.26, "Bandar Lampung"],
    "Hary Tanoesoedibjo lahir": [-7.26, 112.74, "Surabaya"],
    "HM Sampoerna didirikan": [-7.231, 112.734, "Surabaya"],
    "Bakrie & Brothers didirikan": [-5.45, 105.27, "Telukbetung, Lampung"],
    "Djarum didirikan": [-6.805, 110.845, "Kudus"],
    "Pabrik Djarum terbakar": [-6.806, 110.84, "Kudus"],
    "Astra didirikan": [-6.15, 106.81, "Jakarta"],
    "BCA berdiri": [-6.97, 110.42, "Semarang"],
    "Gudang Garam didirikan": [-7.817, 112.011, "Kediri"],
    "Bogasari didirikan": [-6.105, 106.885, "Tanjung Priok, Jakarta"],
    "Raja Garuda Mas didirikan": [3.59, 98.67, "Medan"],
    "Bhakti Investama didirikan": [-7.27, 112.73, "Surabaya"],
    "Bank Summa dilikuidasi": [-6.2, 106.82, "Jakarta"],
    "Eddy Tansil kabur dari LP Cipinang": [-6.214, 106.88, "LP Cipinang, Jakarta"],
    "Kerusuhan Mei 1998 dan BCA diambil alih negara": [-6.196, 106.823, "Jakarta"],
    "Semburan lumpur Lapindo": [-7.527, 112.711, "Porong, Sidoarjo"],
    "Bos Texmaco ditangkap saat hendak kabur": [0.97, 110.37, "Entikong, Kalimantan Barat"],
    "Alexander Agung lahir": [40.755, 22.524, "Pella, Makedonia"],
    "Alexander Agung wafat": [32.536, 44.421, "Babilonia, kini Irak"],
    "Julius Caesar lahir": [41.893, 12.483, "Roma"],
    "Julius Caesar wafat": [41.8955, 12.4768, "Teater Pompeius, Roma"],
    "Napoleon Bonaparte lahir": [41.919, 8.738, "Ajaccio, Korsika"],
    "Napoleon Bonaparte wafat": [-15.965, -5.708, "Pulau Saint Helena"],
    "John D. Rockefeller Sr. lahir": [42.35, -76.2, "Richford, New York"],
    "John D. Rockefeller Sr. wafat": [29.285, -81.056, "Ormond Beach, Florida"],
    "John D. Rockefeller Jr. lahir": [41.4993, -81.6944, "Cleveland, Ohio"],
    "John D. Rockefeller Jr. wafat": [32.2226, -110.9747, "Tucson, Arizona"],
    "Adolf Hitler lahir": [48.256, 13.043, "Braunau am Inn, Austria"],
    "Adolf Hitler wafat": [52.5125, 13.381, "Führerbunker, Berlin"],
    "Mao Zedong lahir": [27.915, 112.527, "Shaoshan, Hunan"],
    "Mao Zedong wafat": [39.9042, 116.4074, "Beijing"],
    "Sudono Salim lahir": [25.72, 119.38, "Fuqing, Fujian"],
    "Sudono Salim wafat": [1.3048, 103.8318, "Singapura"],
    "Eka Tjipta Widjaja lahir": [24.874, 118.676, "Quanzhou, Fujian"],
    "Eka Tjipta Widjaja wafat": [-6.21, 106.82, "Jakarta"],
    "Soeharto lahir": [-7.833, 110.29, "Kemusuk, Yogyakarta"],
    "Soeharto wafat": [-6.2257, 106.8, "RS Pertamina, Jakarta"],
    "Lee Kuan Yew lahir": [1.3, 103.86, "Singapura"],
    "Lee Kuan Yew wafat": [1.2793, 103.8357, "RS Umum Singapura"],
    "Michael Hartono lahir": [-6.8048, 110.8405, "Kudus"],
    "Prajogo Pangestu lahir": [0.837, 109.48, "Bengkayang, Kalimantan Barat"],
    "Putera Sampoerna lahir": [51.917, 4.399, "Schiedam, Belanda"],
    "Low Tuck Kwong lahir": [1.3521, 103.8198, "Singapura"],
    "Prabowo Subianto lahir": [-6.2, 106.845, "Jakarta"],
    "Tomy Winata lahir": [-0.0263, 109.3425, "Pontianak"],
    "Achilles dan Perang Troya": [39.957, 26.239, "Hisarlik (Troya), Turki"],
    "Berdirinya Majapahit": [-7.558, 112.381, "Trowulan, Mojokerto"],
    "Singapura merdeka": [1.2897, 103.8501, "Singapura"],
    "Gerakan 30 September (G30S/PKI)": [-6.295, 106.905, "Lubang Buaya, Jakarta"],
    "Supersemar": [-6.598, 106.799, "Istana Bogor"],
    "Soeharto dilantik sebagai Pejabat Presiden": [-6.21, 106.8, "Gedung MPR, Jakarta"],
    "Soeharto dilantik sebagai Presiden penuh": [-6.21, 106.8, "Gedung MPR, Jakarta"],
    "Soeharto lengser": [-6.17, 106.824, "Istana Merdeka, Jakarta"]
  },

  // guru dan murid: [guru, murid, jenis, cerita]. jenis: guru, bos (belajar sambil bekerja), mitra, pengaruh (lewat buku/teladan).
  // Nama yang ada di people otomatis tersambung ke profilnya.
  mentors: [
    ["Benjamin Graham", "Warren Buffett", "guru", "Dosen Buffett di Columbia (1950–51), lalu atasannya di Graham-Newman (1954–56)."],
    ["David Dodd", "Warren Buffett", "guru", "Rekan Graham di Columbia dan penulis bersama Security Analysis; ikut mengajar Buffett."],
    ["Benjamin Graham", "Walter Schloss", "guru", "Murid kelas malam Graham, lalu bekerja di Graham-Newman hampir sepuluh tahun."],
    ["Benjamin Graham", "Irving Kahn", "guru", "Asisten mengajar Graham di Columbia; kelak mendirikan Kahn Brothers dan berinvestasi sampai usia 109 tahun."],
    ["Benjamin Graham", "Michael Burry", "pengaruh", "Burry belajar investasi nilai secara otodidak dari buku-buku Graham, yang ia sebut dasar caranya memilih saham."],
    ["Philip Fisher", "Warren Buffett", "pengaruh", "Buffett menemui Fisher dan menyebut dirinya '85 persen Graham, 15 persen Fisher'."],
    ["Philip Fisher", "Ken Fisher", "guru", "Ayah sekaligus guru; Ken bekerja di bawahnya sebelum mendirikan Fisher Investments."],
    ["Charlie Munger", "Warren Buffett", "mitra", "Mitra sejak 1959 dan wakil ketua Berkshire; mendorong Buffett membeli bisnis hebat dengan harga wajar."],
    ["Charlie Munger", "Li Lu", "guru", "Munger menjadi investor, mentor, dan sahabat Li Lu sejak 2004."],
    ["Warren Buffett", "Todd Combs", "bos", "Direkrut pada 2010 untuk mengelola sebagian portofolio saham Berkshire."],
    ["Warren Buffett", "Ted Weschler", "bos", "Membayar lebih dari 5 juta dolar dalam lelang amal untuk makan siang dengan Buffett, lalu direkrut ke Berkshire (2011)."],
    ["Warren Buffett", "Greg Abel", "bos", "Dipilih sebagai penerus; CEO Berkshire sejak 1 Januari 2026."],
    ["Warren Buffett", "Lo Kheng Hong", "pengaruh", "Lo Kheng Hong belajar dari surat dan buku Buffett, sampai dijuluki 'Warren Buffett Indonesia'."],
    ["Warren Buffett", "Li Lu", "pengaruh", "Ceramah Buffett di Columbia pada 1993 membuat Li Lu memilih jalan investasi nilai."],
    ["John Bogle", "Warren Buffett", "pengaruh", "Buffett menyarankan orang biasa membeli index fund ala Bogle, dan memujinya di surat tahunan 2017."],
    ["Walter Morgan", "John Bogle", "bos", "Pendiri Wellington Fund merekrut Bogle setelah membaca skripsinya, lalu menyiapkannya sebagai penerus."],
    ["D. George Sullivan", "Peter Lynch", "bos", "Presiden Fidelity yang golfnya dibawakan Lynch saat jadi caddy; ia membuka jalan Lynch magang di Fidelity (1966)."],
    ["John Templeton", "Mark Mobius", "bos", "Templeton memilih Mobius pada 1987 untuk memimpin dana emerging market."],
    ["Karl Popper", "George Soros", "guru", "Soros belajar filsafat di bawah Popper di London School of Economics; dari Popper ia meminjam gagasan 'masyarakat terbuka'."],
    ["George Soros", "Jim Rogers", "mitra", "Bersama mendirikan Quantum Fund pada 1970-an."],
    ["George Soros", "Stanley Druckenmiller", "bos", "Druckenmiller mengelola Quantum Fund 1988–2000; Soros mengajarinya berani bertaruh besar saat yakin."],
    ["Stanley Druckenmiller", "Scott Bessent", "bos", "Bessent bekerja di bawah Druckenmiller dan Soros sejak 1991, ikut dalam taruhan pound 1992, lalu menjadi kepala investasi Soros (2011–2015)."],
    ["Julian Robertson", "Bill Hwang", "bos", "'Tiger cub' yang dimodali Robertson; dananya, Archegos, runtuh pada 2021."],
    ["Julian Robertson", "Chase Coleman", "bos", "Mantan analis Tiger yang mendirikan Tiger Global, investor besar perusahaan teknologi."],
    ["Julian Robertson", "Lee Ainslie", "bos", "Mantan analis Tiger yang mendirikan Maverick Capital (1993)."],
    ["Alfred Marshall", "John Maynard Keynes", "guru", "Marshall membujuk Keynes muda belajar ekonomi di Cambridge."],
    ["H.O.S. Tjokroaminoto", "Sukarno", "guru", "Sukarno indekos di rumahnya di Surabaya (1916–1921), belajar politik dan berpidato, lalu menikahi putrinya."],
    ["H.O.S. Tjokroaminoto", "Semaoen", "guru", "Penghuni rumah Peneleh yang kemudian memimpin Partai Komunis Indonesia pertama (1920)."],
    ["H.O.S. Tjokroaminoto", "Musso", "guru", "Penghuni rumah Peneleh; kelak memimpin pemberontakan PKI di Madiun (1948)."],
    ["H.O.S. Tjokroaminoto", "Kartosoewirjo", "guru", "Murid dan sekretaris pribadi Tjokroaminoto; kelak memproklamasikan Negara Islam Indonesia (1949)."],
    ["Sukarno", "Mohammad Hatta", "mitra", "Dwitunggal proklamator; berpisah jalan saat Hatta mundur sebagai wakil presiden (1956)."],
    ["Sumitro Djojohadikusumo", "Widjojo Nitisastro", "guru", "Sebagai dekan Fakultas Ekonomi UI, Sumitro membimbing Widjojo dan mengirimnya belajar ke Berkeley."],
    ["Widjojo Nitisastro", "Ali Wardhana", "guru", "Anggota 'Mafia Berkeley' didikan Widjojo; Menteri Keuangan 1968–1983."],
    ["Widjojo Nitisastro", "Emil Salim", "guru", "Anggota tim ekonom Widjojo yang merancang pemulihan ekonomi Orde Baru."],
    ["Soeharto", "B. J. Habibie", "bos", "Soeharto mengenal Habibie muda di Makassar dan memanggilnya pulang dari Jerman pada 1974 untuk memimpin industri teknologi."],
    ["Sudono Salim", "Mochtar Riady", "mitra", "Salim mengajak Mochtar memimpin BCA (1975–1990); Mochtar membesarkan bank itu, lalu membangun Lippo."],
    ["Burhan Uray", "Prajogo Pangestu", "bos", "Prajogo memulai karier kayu di grup Djajanti milik Burhan Uray sebelum membangun Barito Pacific."],
    ["Gatot Subroto", "Bob Hasan", "guru", "Jenderal yang mengangkat Bob Hasan sebagai anak asuh dan mengenalkannya pada Soeharto."],
    ["Aristoteles", "Alexander Agung", "guru", "Mengajar Alexander sejak usia 13 tahun di Mieza, Makedonia."],
    ["Isaac Barrow", "Isaac Newton", "guru", "Guru matematika Newton di Cambridge yang menyerahkan jabatan profesornya kepada Newton (1669)."],
    ["Li Dazhao", "Mao Zedong", "bos", "Kepala perpustakaan Universitas Peking tempat Mao bekerja (1918); mengenalkannya pada Marxisme."],
    ["Junius Spencer Morgan", "J. P. Morgan", "guru", "Ayah dan guru bisnis yang membuka jalan J. P. Morgan di dunia perbankan London dan New York."],
    ["Adam Smith", "David Ricardo", "pengaruh", "Ricardo tertarik pada ekonomi setelah membaca The Wealth of Nations tahun 1799."],
    ["David Ricardo", "Karl Marx", "pengaruh", "Teori nilai kerja Ricardo menjadi titik tolak Das Kapital."],
    ["Karl Marx", "Friedrich Engels", "mitra", "Menulis Manifesto Komunis bersama; Engels membiayai hidup Marx dan menyunting Das Kapital setelah Marx wafat."],
    ["Karl Marx", "Vladimir Lenin", "pengaruh", "Lenin menjadikan gagasan Marx dasar revolusi 1917 dan negara Soviet."],
    ["Friedrich Hayek", "Margaret Thatcher", "pengaruh", "Thatcher pernah membanting buku Hayek, The Constitution of Liberty, ke meja sambil berkata: inilah yang kita percayai."],
    ["Simon Kuznets", "Milton Friedman", "guru", "Friedman bekerja di bawah Kuznets di NBER; disertasinya lahir dari buku yang mereka tulis berdua."],
    ["Milton Friedman", "Harry Markowitz", "guru", "Friedman ikut menguji disertasi Markowitz di Chicago dan berkelakar bahwa teori portofolio bukan ilmu ekonomi."],
    ["Amos Tversky", "Daniel Kahneman", "mitra", "Bekerja sama sejak akhir 1960-an; teori prospek lahir dari kerja sama mereka."]
  ],
  lineages: [
    {"title": "The Benjamin Graham School", "root": "Benjamin Graham", "desc": "Investasi nilai: hitung nilai sebenarnya, beli jauh di bawahnya. Dari kelas di Columbia lahir investor terkaya abad ke-20."},
    {"title": "From Smith to Lenin", "root": "Adam Smith", "desc": "Satu buku melahirkan seorang ekonom, ekonom itu melahirkan kritikusnya, dan sang kritikus mengilhami sebuah revolusi."},
    {"title": "The Soros Lineage", "root": "Karl Popper", "desc": "Dari filsafat ke money market: pasar tidak selalu benar, dan saat salahnya besar, taruhannya bisa besar juga."},
    {"title": "Tiger Cubs", "root": "Julian Robertson", "desc": "Anak didik Tiger Management yang membuka dana sendiri, dari raksasa teknologi sampai keruntuhan Archegos."},
    {"title": "Emerging Markets", "root": "John Templeton", "desc": "Beli saat orang lain pesimis, di negara yang dianggap terlalu berisiko."},
    {"title": "Index Funds", "root": "Walter Morgan", "desc": "Dari dana tertua Amerika ke gagasan beli seluruh pasar dengan biaya serendah mungkin."},
    {"title": "Rumah Peneleh", "root": "H.O.S. Tjokroaminoto", "desc": "Satu rumah kos di Surabaya melahirkan pemimpin tiga aliran besar: nasionalis, komunis, dan Islam."},
    {"title": "Economic Technocrats", "root": "Sumitro Djojohadikusumo", "desc": "Fakultas Ekonomi UI yang menyiapkan para perancang ekonomi Orde Baru."}
  ],

  collections: [
    {"title": "Business Dynasties", "desc": "Medici, Fugger, Mitsui, Rothschild, Rockefeller, Morgan, Tata, dan lainnya: bagaimana keluarga membangun kekayaan lintas generasi, kenapa sebagian runtuh, dan apa yang membuat sisanya bertahan.", "people": ["Cosimo de' Medici", "Lorenzo de' Medici", "Jakob Fugger", "Mayer Amschel Rothschild", "Nathan Mayer Rothschild", "Éleuthère Irénée du Pont", "Alfred Krupp", "André Oscar Wallenberg", "Cornelius Vanderbilt", "John D. Rockefeller Sr.", "John D. Rockefeller Jr.", "J. P. Morgan", "Andrew Mellon", "Jamsetji Tata", "Henry Ford"], "events": ["Bank Medici didirikan", "Cosimo de' Medici kembali dari pengasingan", "Konspirasi Pazzi", "Medici diusir, Bank Medici runtuh", "Giovanni de' Medici menjadi Paus Leo X", "Fuggerei, perumahan sosial tertua, didirikan", "Luther menulis 95 Dalil", "Fugger membiayai pemilihan Karel V", "Spanyol gagal bayar, Fugger terpukul", "Mitsui membuka toko kain Echigoya di Edo", "Pakta Keluarga Medici", "Mayer Amschel Rothschild menjadi agen istana Hesse", "Nathan Rothschild membiayai pasukan Wellington", "Du Pont membangun pabrik mesiu di Brandywine", "Friedrich Krupp mendirikan pabrik baja tuang", "Krupp memamerkan baja di Great Exhibition", "Wallenberg mendirikan Stockholms Enskilda Bank", "Thomas Mellon membuka bank di Pittsburgh", "Standard Oil didirikan", "Grand Central Depot dibuka", "Vanderbilt University didirikan", "Inggris membeli saham Terusan Suez dengan pinjaman Rothschild", "Mitsui Bank, bank swasta pertama Jepang", "Universitas Chicago didirikan dengan dana Rockefeller", "US Steel didirikan", "Hotel Taj Mahal dibuka di Bombay", "Ford Motor Company didirikan", "Panik 1907 dan J. P. Morgan", "Tata Iron and Steel Company berdiri", "Model T diluncurkan", "Standard Oil dipecah", "Rockefeller Foundation didirikan", "Ban berjalan pertama di pabrik Ford", "Ford menggaji lima dolar sehari", "Investor AB didirikan", "Andrew Mellon menjadi Menteri Keuangan", "DuPont menemukan nilon", "Morgan Stanley lahir dari pemisahan bank", "National Gallery of Art dibuka", "Pengadilan Krupp di Nuremberg", "Thyssen dan Krupp bergabung", "Tata membeli Jaguar Land Rover", "Rockefeller Brothers Fund melepas saham energi fosil", "Air India kembali ke Tata"]},
    {"title": "Great Economists", "desc": "Dari Adam Smith sampai Kahneman: orang-orang yang mengubah cara dunia memahami uang, pasar, dan negara, beserta para politisi yang menjalankan gagasan mereka.", "people": ["Adam Smith", "David Ricardo", "Karl Marx", "Friedrich Engels", "Otto von Bismarck", "Vladimir Lenin", "John Maynard Keynes", "Friedrich Hayek", "Simon Kuznets", "Milton Friedman", "Harry Markowitz", "Paul Volcker", "Margaret Thatcher", "Deng Xiaoping", "Daniel Kahneman", "Amos Tversky", "Sumitro Djojohadikusumo", "Widjojo Nitisastro"], "events": ["Adam Smith menerbitkan The Wealth of Nations", "Ricardo menjelaskan keunggulan komparatif", "Manifesto Komunis terbit", "Marx menerbitkan Das Kapital", "Bismarck memperkenalkan pensiun negara", "Revolusi Bolshevik di Rusia", "Lenin memperkenalkan NEP", "Kuznets menghitung pendapatan nasional Amerika", "Keynes menerbitkan The General Theory", "Hayek menerbitkan The Road to Serfdom", "Markowitz menerbitkan Portfolio Selection", "Friedman dan Schwartz menerbitkan A Monetary History", "Deng Xiaoping membuka ekonomi Tiongkok", "Kahneman dan Tversky menerbitkan teori prospek", "Volcker menaikkan suku bunga", "Privatisasi British Telecom"]},
    { title: "Economic Systems", desc: "Feodalisme, merkantilisme, kapitalisme, sosialisme, komunisme, model Nordik, sampai kapitalisme negara Tiongkok dan Pasal 33: bagaimana tiap masyarakat memutuskan siapa memiliki apa.",
      events: ["Tanam Paksa (Cultuurstelsel) dimulai", "Adam Smith menerbitkan The Wealth of Nations", "Manifesto Komunis terbit", "Marx menerbitkan Das Kapital", "Bismarck memperkenalkan pensiun negara", "Revolusi Bolshevik di Rusia", "Lenin memperkenalkan NEP", "Rencana Lima Tahun pertama Uni Soviet", "New Deal Roosevelt", "UUD 1945 disahkan dengan Pasal 33", "Mark Jerman lahir dan Blokade Berlin", "Yugoslavia memperkenalkan swakelola buruh", "Model Rehn-Meidner di Swedia", "Lompatan Jauh ke Depan", "Dekret Presiden 5 Juli 1959", "Chile menjalankan resep Chicago Boys", "Deng Xiaoping membuka ekonomi Tiongkok", "Privatisasi British Telecom", "Doi Moi: Vietnam membuka ekonomi", "Tembok Berlin runtuh", "Runtuhnya Uni Soviet", "Tiongkok masuk WTO", "Danantara diluncurkan"] },
    { title: "Taxes Through History", desc: "Dari teh yang dibuang ke pelabuhan Boston sampai pajak minimum global: bagaimana pajak memicu revolusi, membiayai perang, menguras jajahan, dan kini diperebutkan antarnegara.",
      events: ["Boston Tea Party", "Pitt memperkenalkan pajak penghasilan", "Inggris merebut Jawa", "Tanam Paksa (Cultuurstelsel) dimulai", "Amandemen ke-16: Amerika memungut pajak penghasilan", "Reagan memangkas pajak besar-besaran", "Kasus pajak Asian Agri", "Tax amnesty Indonesia", "Kesepakatan pajak minimum global 15 persen", "Insentif PPN mobil listrik", "PPN 12 persen untuk barang mewah"] },
    { title: "Legendary Investors", desc: "Graham, Buffett, Munger, Soros, Templeton, Bogle, Dalio, sampai Lo Kheng Hong: siapa belajar dari siapa, dan bagaimana taruhan mereka bersinggungan dengan krisis.",
      people: ["Jesse Livermore", "John Maynard Keynes", "Benjamin Graham", "Philip Fisher", "John Templeton", "Walter Schloss", "Charlie Munger", "Warren Buffett", "John Bogle", "George Soros", "Jim Rogers", "Julian Robertson", "Mark Mobius", "Jim Simons", "Peter Lynch", "Ray Dalio", "Howard Marks", "Stanley Druckenmiller", "Scott Bessent", "Lo Kheng Hong", "Li Lu", "Michael Burry"],
      events: ["Jesse Livermore bertaruh turun saat Panik 1907", "Graham dan Dodd menerbitkan Security Analysis", "Keynes menerbitkan The General Theory", "Templeton membeli semua saham di bawah 1 dolar", "The Intelligent Investor terbit", "Buffett belajar dari Graham di Columbia", "Buffett mendirikan Buffett Partnership", "Fisher menerbitkan Common Stocks and Uncommon Profits", "Buffett bertemu Charlie Munger", "Buffett mengambil alih Berkshire Hathaway", "Berkshire membeli See's Candies", "Soros dan Rogers mendirikan Quantum Fund", "Ray Dalio mendirikan Bridgewater", "Bogle meluncurkan index fund pertama", "Julian Robertson mendirikan Tiger Management", "Templeton merekrut Mark Mobius untuk emerging market", "Black Monday", "Buffett membeli saham Coca-Cola", "Druckenmiller bergabung dengan Soros", "Black Wednesday: Soros mengalahkan Bank of England", "Mahathir menyalahkan Soros atas krisis", "Lo Kheng Hong memborong saham saat krisis 1998", "Howard Marks menulis memo bubble.com", "Dot-com bubble pecah", "Tiger Management ditutup", "Michael Burry bertaruh melawan kredit perumahan", "Lehman Brothers bangkrut", "Buffett menanam 5 miliar dolar di Goldman Sachs", "Berkshire membeli saham BYD", "Buffett memenangi taruhan melawan hedge fund", "Berkshire membeli saham lima perusahaan dagang Jepang", "Archegos runtuh", "BYD masuk pasar Indonesia", "Scott Bessent menjadi Menteri Keuangan Amerika", "Ray Dalio diumumkan sebagai penasihat Danantara", "Buffett mengumumkan pensiun sebagai CEO", "Buffett mundur sebagai ketua Berkshire"] },
    { title: "History of the Rupiah", desc: "Dari koin emas Mataram Kuno, kepeng Tiongkok, dan duit VOC sampai ORI, Gunting Sjafruddin, krisis 1998, rupiah digital, dan Rp18.000.",
      events: ["Koin emas dan perak Mataram Kuno", "Kepeng Tiongkok jadi uang Jawa", "Dirham emas Samudra Pasai", "Duit tembaga VOC beredar di Hindia", "Javasche Bank didirikan", "Belanda dan Hindia beralih ke standar emas", "Malaise melanda Hindia Belanda", "Belanda keluar dari standar emas", "Uang pendudukan Jepang beredar", "Uang NICA beredar di Jawa", "BNI didirikan sebagai bank sentral Republik", "Oeang Republik Indonesia (ORI) diterbitkan", "ORIDA, uang daerah Republik", "Gunting Sjafruddin", "Nasionalisasi De Javasche Bank", "Bank Indonesia berdiri", "Sanering uang 1959", "Rupiah khusus Riau dan Irian Barat", "Redenominasi rupiah 1965", "Devaluasi rupiah 1971", "Devaluasi Kenop 15", "Devaluasi rupiah 1983", "Devaluasi rupiah 1986", "Krisis Asia dimulai di Thailand", "Rupiah dilepas mengambang", "Soeharto melirik currency board", "Bank Indonesia menjadi independen", "Pecahan Rp100.000 pertama diterbitkan", "UU Mata Uang 2011", "Taper tantrum", "Indonesia memulai transaksi mata uang lokal", "QRIS diluncurkan", "Proyek Garuda: rupiah digital", "Bank emas Pegadaian dan BSI diresmikan", "Redenominasi rupiah masuk rencana pemerintah", "Rupiah tembus Rp18.000", "Perry Warjiyo mundur dari Bank Indonesia"] },
    { title: "World Reserve Currencies", desc: "Drakhma, denarius, dinar, florin, real Spanyol, pound, dan dolar: kenapa satu mata uang bisa menguasai dunia, lalu digantikan.",
      events: ["Perak Laurion membiayai armada Athena", "Denarius Romawi pertama dicetak", "Solidus emas Konstantinus", "Dinar emas Abdul Malik", "Florin emas Firenze", "Real Spanyol jadi uang dunia", "Joachimsthaler, cikal bakal nama dolar", "Perak Potosí ditemukan", "Galleon Manila mulai berlayar", "Wisselbank Amsterdam didirikan", "Bank of England didirikan", "Newton menetapkan harga emas", "Inggris menerapkan standar emas", "Dolar Amerika lahir lewat Coinage Act", "Franc germinal", "Uni Moneter Latin", "Yen lahir", "Inggris keluar dari standar emas", "Roosevelt melarang warga menyimpan emas", "Konferensi Bretton Woods", "Mark Jerman lahir dan Blokade Berlin", "Renminbi diterbitkan", "SDR diciptakan IMF", "Nixon menghentikan konversi dolar ke emas", "Era kurs mengambang dimulai", "Petrodolar: kesepakatan Amerika–Arab Saudi", "Plaza Accord", "Euro diluncurkan", "Uang kertas dan koin euro beredar", "Yuan masuk keranjang SDR IMF", "Aset bank sentral Rusia dibekukan", "Rusia meminta gas dibayar rubel", "Indonesia bergabung dengan BRICS", "Harga emas menembus 4.000 dolar"] },
    { title: "Hyperinflation & Currency Crises", desc: "Dari koin Romawi yang tinggal sepuhan sampai lira, bolivar, dan rupiah: resep yang sama, korban yang sama.",
      events: ["Black Wednesday: Soros mengalahkan Bank of England", "Mahathir menyalahkan Soros atas krisis", "Harga minyak anjlok 2014", "Koin perak Romawi tinggal sepuhan", "Dekret harga Diocletianus", "Dinasti Ming berdiri", "Henry VIII mengurangi kadar perak koin", "Continental dollar dicetak untuk perang kemerdekaan", "Assignat, uang kertas Revolusi Prancis", "Hiperinflasi Jerman", "Hiperinflasi Hungaria", "Yuan emas Kuomintang runtuh", "Sanering uang 1959", "Redenominasi rupiah 1965", "Krisis Tequila di Meksiko", "Krisis Asia dimulai di Thailand", "Rupiah dilepas mengambang", "Rusia gagal bayar utang", "Argentina mematok peso ke dolar", "Argentina gagal bayar utang", "Hiperinflasi Zimbabwe", "Ekuador memakai dolar Amerika", "Swiss melepas batas kurs franc", "Krisis lira Turki", "Venezuela mencoret lima nol", "Pound Lebanon runtuh", "Zimbabwe meluncurkan ZiG", "Jepang mengakhiri suku bunga negatif", "Javier Milei menang pemilu Argentina", "Rupiah tembus Rp18.000"] },
    { title: "Digital Money & Crypto", desc: "Bitcoin, stablecoin, Libra, yuan digital, dan rupiah digital: siapa yang berhak mencetak uang di era internet.",
      events: ["Bitcoin lahir", "Bitcoin dipakai membeli pizza", "Tether (USDT) lahir", "India menarik 86 persen uang tunainya", "Facebook mengumumkan Libra", "QRIS diluncurkan", "Tiongkok menguji yuan digital", "Bahama meluncurkan Sand Dollar", "El Salvador menjadikan bitcoin alat bayar sah", "Terra-LUNA runtuh", "FTX bangkrut", "Proyek Garuda: rupiah digital", "ETF Bitcoin disetujui di Amerika", "UU GENIUS mengatur stablecoin"] },
    { title: "History of Money", desc: "Dari koin pertama di Lydia, uang kertas Tiongkok, perak dunia, bank sentral, standar emas, sampai bitcoin, QRIS, dan emas 4.000 dolar.",
      events: ["Kerang cowrie dipakai sebagai uang", "Denarius Romawi pertama dicetak", "Dinar emas Abdul Malik", "Koin emas dan perak Mataram Kuno", "Kepeng Tiongkok jadi uang Jawa", "Real Spanyol jadi uang dunia", "Stockholms Banco menerbitkan uang kertas pertama Eropa", "Newton menetapkan harga emas", "Assignat, uang kertas Revolusi Prancis", "Roosevelt melarang warga menyimpan emas", "Mark Jerman lahir dan Blokade Berlin", "Uang kertas dan koin euro beredar", "Tether (USDT) lahir", "Rupiah tembus Rp18.000", "Koin pertama dicetak di Lydia", "Uang kertas jiaozi di Tiongkok", "Kubilai Khan menerbitkan uang kertas chao", "Dinasti Ming berdiri", "Bank Medici didirikan", "Perak Potosí ditemukan", "Galleon Manila mulai berlayar", "Wisselbank Amsterdam didirikan", "Tulip mania pecah di Belanda", "Bank of England didirikan", "Mississippi Bubble John Law pecah", "South Sea Bubble pecah", "Duit tembaga VOC beredar di Hindia", "Kemerdekaan Amerika Serikat", "Revolusi Prancis", "Dolar Amerika lahir lewat Coinage Act", "Napoleon mendirikan Banque de France", "Inggris menerapkan standar emas", "Javasche Bank didirikan", "Greenback dicetak untuk Perang Saudara Amerika", "Jerman beralih ke standar emas", "Belanda dan Hindia beralih ke standar emas", "Panik 1907 dan J. P. Morgan", "Bank sentral Amerika (The Fed) dibentuk", "Fixing harga emas London dimulai", "Hiperinflasi Jerman", "Inggris keluar dari standar emas", "Belanda keluar dari standar emas", "Uang pendudukan Jepang beredar", "Konferensi Bretton Woods", "BNI didirikan sebagai bank sentral Republik", "Oeang Republik Indonesia (ORI) diterbitkan", "Nasionalisasi De Javasche Bank", "Bank Indonesia berdiri", "Sanering uang 1959", "Redenominasi rupiah 1965", "Nixon menghentikan konversi dolar ke emas", "Petrodolar: kesepakatan Amerika–Arab Saudi", "Volcker menaikkan suku bunga", "Krisis utang Amerika Latin", "Euro diluncurkan", "Bitcoin lahir", "QRIS diluncurkan", "Aset bank sentral Rusia dibekukan", "ETF Bitcoin disetujui di Amerika", "Bank emas Pegadaian dan BSI diresmikan", "UU GENIUS mengatur stablecoin", "Harga emas menembus 4.000 dolar"] },
    { title: "Rothschild, Oil & Shell", desc: "Fakta, bukan mitos: dari ghetto Frankfurt, keuangan perang melawan Napoleon, saham Suez, minyak Baku dan Sumatra, sampai kongsi dengan Bakrie.",
      events: ["Mayer Amschel Rothschild menjadi agen istana Hesse", "Kemerdekaan Amerika Serikat", "Nathan Rothschild membiayai pasukan Wellington", "Pertempuran Waterloo", "Inggris menerapkan standar emas", "Mitos Rothschild dan Waterloo lahir", "Terusan Suez dibuka", "Perang Prancis–Prusia", "Inggris membeli saham Terusan Suez dengan pinjaman Rothschild", "Standard Oil didirikan", "Rothschild masuk ke minyak Baku (Bnito)", "Sumur minyak Telaga Said", "Royal Dutch didirikan untuk minyak Sumatra", "Kapal tanker Murex melewati Suez", "Royal Dutch dan Shell bergabung", "Standard Oil dipecah", "Fixing harga emas London dimulai", "Embargo minyak Amerika terhadap Jepang", "Nasionalisasi perusahaan Belanda", "Shell menjual aset Indonesia ke Permina", "Pertamina dibentuk", "Krisis utang Pertamina", "Bakrie dan Rothschild membentuk Bumi plc", "Perseteruan Bakrie–Rothschild di Bumi plc"] },
    { title: "Indonesian Banks", desc: "Dari duit tembaga VOC dan Javasche Bank sampai BLBI, Mandiri, QRIS, bank emas, dan Rp200 triliun di bank BUMN.",
      events: ["Duit tembaga VOC beredar di Hindia", "Javasche Bank didirikan", "Belanda dan Hindia beralih ke standar emas", "Cikal bakal BRI berdiri di Purwokerto", "Uang pendudukan Jepang beredar", "BNI didirikan sebagai bank sentral Republik", "Oeang Republik Indonesia (ORI) diterbitkan", "Nasionalisasi De Javasche Bank", "Bank Indonesia berdiri", "BCA berdiri", "Paket Oktober 1988 (Pakto 88)", "Skandal valas Bank Duta", "Bank Summa dilikuidasi", "Skandal Bapindo (Eddy Tansil)", "16 bank dilikuidasi", "Bank Indonesia mengucurkan BLBI", "Bank Mandiri didirikan", "Obligasi rekap perbankan diterbitkan", "Bank Indonesia menjadi independen", "LPS mulai menjamin simpanan", "Bank Century diselamatkan", "OJK dibentuk", "QRIS diluncurkan", "Bank emas Pegadaian dan BSI diresmikan", "Purbaya menggantikan Sri Mulyani", "Penempatan dana Rp200 triliun di bank Himbara"] },
    { title: "War & Public Finance", desc: "Bagaimana perang mengosongkan kas, memicu inflasi, embargo, dan kebijakan baru: dari Perang Candu sampai Gaza.",
      events: ["Kemerdekaan Amerika Serikat", "Nathan Rothschild membiayai pasukan Wellington", "Greenback dicetak untuk Perang Saudara Amerika", "Perang Prancis–Prusia", "Aset bank sentral Rusia dibekukan", "Perang Candu Pertama", "Pemberontakan Taiping", "Kian Gwan didirikan", "Perang Diponegoro", "Tanam Paksa (Cultuurstelsel) dimulai", "Perang Aceh", "Politik Etis", "Perang Dunia I pecah", "Perjanjian Versailles", "Hiperinflasi Jerman", "Perang Dunia II pecah di Eropa", "Embargo minyak Amerika terhadap Jepang", "Jepang menduduki Hindia Belanda", "Agresi Militer Belanda I", "Agresi Militer Belanda II", "Marshall Plan", "Konferensi Meja Bundar", "Perang Korea", "Kudeta Park Chung-hee dan lahirnya chaebol", "Pemberontakan PRRI/Permesta", "Operasi Trikora", "Konfrontasi Indonesia–Malaysia", "Redenominasi rupiah 1965", "Perang Vietnam", "Nixon menghentikan konversi dolar ke emas", "IGGI dibentuk", "Perang Yom Kippur", "Embargo minyak 1973", "Revolusi Iran dan guncangan minyak kedua", "Perang Teluk", "India membuka ekonominya", "Perang Kongo Kedua", "Hiperinflasi Zimbabwe", "Invasi Amerika ke Irak", "Harga BBM naik 2005 dan BLT", "Rusia menginvasi Ukraina", "Larangan ekspor minyak goreng dan CPO", "Harga BBM subsidi naik 2022", "The Fed menaikkan bunga tercepat dalam 40 tahun", "Perang Israel–Hamas pecah", "Gelombang boikot produk terafiliasi Israel"] },
    { title: "Incentives & Policy", desc: "Kebijakan yang mengubah perilaku pengusaha: monopoli, lisensi, deregulasi, larangan ekspor, potongan pajak, dan akibatnya bertahun-tahun kemudian.",
      events: ["Tanam Paksa (Cultuurstelsel) dimulai", "Undang-Undang Agraria 1870", "Koeli Ordonnantie dan poenale sanctie", "Program Benteng", "PP 10/1959 melarang pedagang asing di desa", "UU Penanaman Modal Asing 1967", "IGGI dibentuk", "Pelita I dimulai", "Devaluasi Kenop 15", "Paket Juni 1983 (Pakjun 83)", "Paket Oktober 1988 (Pakto 88)", "Gebrakan Sumarlin: uang ketat 1991", "Mobil nasional Timor", "WTO memutus sengketa mobil nasional", "Bank Indonesia mengucurkan BLBI", "Obligasi rekap perbankan diterbitkan", "LPS mulai menjamin simpanan", "Harga BBM naik 2005 dan BLT", "UU Minerba 2009", "Larangan ekspor mineral mentah 2014", "Tax amnesty Indonesia", "Mandatori biodiesel B30", "Larangan ekspor bijih nikel", "UU Cipta Kerja disahkan", "Larangan ekspor minyak goreng dan CPO", "Insentif PPN mobil listrik", "Pabrik sel baterai Hyundai–LG diresmikan", "UU P2SK disahkan", "PIK 2 Tropical Coastland jadi Proyek Strategis Nasional", "Danantara diluncurkan", "Program Makan Bergizi Gratis dimulai", "PPN 12 persen untuk barang mewah"] },
    { title: "Regional Conflict & Natural Resources", desc: "Aceh, Papua, Timor Timur, dan PRRI: ketika hasil bumi dan cara membaginya memicu perang dan perjanjian.",
      events: ["Perang Aceh", "Pemberontakan PRRI/Permesta", "Operasi Trikora", "Perjanjian New York", "Kontrak Karya Freeport", "Pepera di Papua", "Gas Arun ditemukan", "GAM dideklarasikan", "Operasi Seroja (invasi Timor Timur)", "Soeharto membubarkan IGGI", "Referendum Timor Timur", "Otonomi daerah berlaku", "Tsunami Aceh", "Perjanjian damai Helsinki", "UU Minerba 2009", "Indonesia ambil alih 51% saham Freeport", "Kasus korupsi tata niaga timah"] },
    { title: "From Trading Company to Independence", desc: "Rantai panjang dari Revolusi Prancis, Daendels, tanam paksa, dan Perang Dunia sampai proklamasi dan pengakuan kedaulatan.",
      events: ["Marco Polo singgah di Sumatra", "Duit tembaga VOC beredar di Hindia", "Javasche Bank didirikan", "Jardine Matheson didirikan", "Cikal bakal BRI berdiri di Purwokerto", "Royal Dutch didirikan untuk minyak Sumatra", "Belanda keluar dari standar emas", "Uang pendudukan Jepang beredar", "BNI didirikan sebagai bank sentral Republik", "Perang Candu Pertama", "Pemberontakan Taiping", "Terusan Suez dibuka", "Perang Aceh", "Koeli Ordonnantie dan poenale sanctie", "Agresi Militer Belanda I", "Agresi Militer Belanda II", "VOC didirikan", "Revolusi Prancis", "VOC bangkrut dan dibubarkan", "Daendels menjadi Gubernur Jenderal Hindia Belanda", "Inggris merebut Jawa", "Pertempuran Waterloo", "Hindia Belanda dikembalikan ke Belanda", "Perang Diponegoro", "Tanam Paksa (Cultuurstelsel) dimulai", "Undang-Undang Agraria 1870", "Sumur minyak Telaga Said", "Politik Etis", "Budi Utomo didirikan", "Sumpah Pemuda", "Malaise melanda Hindia Belanda", "Embargo minyak Amerika terhadap Jepang", "Jepang menduduki Hindia Belanda", "Bom atom Hiroshima dan Nagasaki", "Proklamasi Kemerdekaan Indonesia", "Oeang Republik Indonesia (ORI) diterbitkan", "Konferensi Meja Bundar"] },
    { title: "Two World Wars & Oil", desc: "Bagaimana Versailles, Great Depression, dan perebutan minyak menyeret dunia, dan Hindia Belanda, ke dalam perang.",
      people: ["John D. Rockefeller Sr.", "Adolf Hitler"],
      events: ["Royal Dutch dan Shell bergabung", "Inggris keluar dari standar emas", "Standard Oil didirikan", "Sumur minyak Telaga Said", "Standard Oil dipecah", "Perang Dunia I pecah", "Revolusi Bolshevik di Rusia", "Perjanjian Versailles", "Hiperinflasi Jerman", "Crash Wall Street dan awal Great Depression", "Hitler menjadi Kanselir Jerman", "Perang Dunia II pecah di Eropa", "Embargo minyak Amerika terhadap Jepang", "Serangan Pearl Harbor", "Jepang menduduki Hindia Belanda", "Bom atom Hiroshima dan Nagasaki", "Konferensi Bretton Woods", "Marshall Plan"] },
    { title: "Reformasi & After", desc: "Dari peluru di Trisakti sampai pemilu langsung, KPK, otonomi daerah, dan tiga presiden pilihan rakyat.",
      people: ["Prabowo Subianto", "Hashim Djojohadikusumo"],
      events: ["Demo Agustus 2025", "Purbaya menggantikan Sri Mulyani", "Tragedi Trisakti", "Kerusuhan Mei 1998 dan BCA diambil alih negara", "Soeharto lengser", "Pemilu 1999", "Bank Indonesia menjadi independen", "Otonomi daerah berlaku", "KPK dibentuk", "Bom Bali", "SBY dilantik, presiden pilihan langsung pertama", "Tsunami Aceh", "Partai Gerindra didirikan", "Jokowi dilantik menjadi presiden", "UU Cipta Kerja disahkan", "UU Ibu Kota Negara disahkan", "Prabowo dilantik menjadi presiden", "Program Makan Bergizi Gratis dimulai", "Danantara diluncurkan"] },
    { title: "Downstreaming, China & Commodities", desc: "Batu bara, nikel, sawit: bagaimana permintaan Tiongkok dan larangan ekspor mengubah peta kekayaan Indonesia.",
      people: ["Low Tuck Kwong", "Prajogo Pangestu", "Garibaldi Thohir"],
      events: ["UU Minerba 2009", "Mandatori biodiesel B30", "Insentif PPN mobil listrik", "Pabrik sel baterai Hyundai–LG diresmikan", "Tiongkok menerapkan 'tiga garis merah'", "Deng Xiaoping membuka ekonomi Tiongkok", "Tiongkok masuk WTO", "Bakrie membeli Kaltim Prima Coal", "IPO Adaro Energy", "Bayan Resources melantai di bursa", "Tiongkok menyalip Jepang", "Tiongkok meluncurkan Belt and Road", "Larangan ekspor mineral mentah 2014", "Smelter nikel Morowali diresmikan", "Larangan ekspor bijih nikel", "Larangan ekspor batu bara sebulan", "Larangan ekspor minyak goreng dan CPO", "Kereta Cepat Whoosh diresmikan", "Prajogo Pangestu jadi orang terkaya Indonesia", "Haji Isam membeli 30% saham Bayan"] },
    { title: "National Economy: Cause & Effect", desc: "Dari tulip mania sampai tarif Trump: krisis, kebijakan, dan keputusan yang saling memicu, dan dampaknya ke Indonesia.",
      match: { field: "ekonomi" },
      events: ["VOC didirikan", "VOC bangkrut dan dibubarkan", "Krisis utang Pertamina", "Paket Oktober 1988 (Pakto 88)", "16 bank dilikuidasi", "Kerusuhan Mei 1998 dan BCA diambil alih negara", "Soeharto lengser", "Mobil nasional Timor", "Peristiwa Malari", "Runtuhnya Uni Soviet", "KTT G20 Bali", "Rusia menginvasi Ukraina", "Bakrie membeli Kaltim Prima Coal", "IPO Adaro Energy", "Bank Century diselamatkan", "Djarum membeli BCA", "Sjamsul Nursalim jadi tersangka BLBI", "Indonesia ambil alih 51% saham Freeport", "Sritex dinyatakan pailit", "Danantara diluncurkan", "Bursa Efek Jakarta diaktifkan kembali"] },
    { title: "The New Order (Orde Baru)", desc: "Dari malam 30 September sampai lengsernya Soeharto, dan orang-orang di sekitarnya.",
      people: ["Soeharto", "Prabowo Subianto", "Sudono Salim"],
      events: ["Shell menjual aset Indonesia ke Permina", "Pertamina dibentuk", "Skandal valas Bank Duta", "IGGI dibentuk", "Operasi Seroja (invasi Timor Timur)", "Gebrakan Sumarlin: uang ketat 1991", "Soeharto membubarkan IGGI", "Gerakan 30 September (G30S/PKI)", "Supersemar", "Soeharto dilantik sebagai Pejabat Presiden", "UU Penanaman Modal Asing 1967", "Soeharto dilantik sebagai Presiden penuh", "Pelita I dimulai", "Peristiwa Malari", "Indonesia swasembada beras", "Bob Hasan menjadi menteri", "Tragedi Trisakti", "Soeharto lengser"] },
    {"title": "Indonesian Malls", "desc": "Dari Sarinah gagasan Sukarno sampai superblok Pakuwon dan Agung Podomoro: kapan mal-mal besar Indonesia dibuka, siapa pengembangnya, dan konglomerat mana di baliknya.", "events": ["Sarinah, toserba pertama Indonesia, dibuka", "Summarecon Agung didirikan", "Ratu Plaza dibuka", "Gajah Mada Plaza dibuka", "Pakuwon Jati didirikan", "Tunjungan Plaza dibuka", "Plaza Indonesia dibuka", "Mal Kelapa Gading dibuka", "Blok M Plaza dibuka", "Pondok Indah Mall dibuka", "Lippo Supermal diresmikan", "Galaxy Mall Surabaya dibuka", "Plaza Senayan dibuka", "Pluit Village dibuka", "Mal Taman Anggrek dibuka", "Agung Podomoro Land didirikan", "Mangga Dua Square dibuka", "Margo City dibuka", "Ambarrukmo Plaza dibuka", "Senayan City dibuka", "Grand Indonesia dibuka", "Pacific Place Jakarta dibuka", "Mall of Indonesia dibuka", "Emporium Pluit Mall dibuka", "Central Park Jakarta dibuka", "Thamrin City dibuka", "Gandaria City dibuka", "Living World Alam Sutera dibuka", "Trans Studio Bandung dibuka", "Ciputra World Surabaya diresmikan", "Kota Kasablanka dibuka", "Kerusuhan Mei 1998 dan BCA diambil alih negara"], "people": ["Sukarno", "Murdaya Poo", "Budi Hartono", "Michael Hartono", "Aguan", "Chairul Tanjung", "Ciputra", "Mochtar Riady"]},
    { title: "Indonesian Tycoons", desc: "Dari VOC dan raja gula sampai unicorn: para pendiri dan pewaris kerajaan bisnis terbesar di Indonesia.",
      match: { field: "bisnis", region: "indonesia" } },
    { title: "World Conquerors", desc: "Empat orang yang membangun kekaisaran raksasa lewat perang.",
      people: ["Alexander Agung", "Julius Caesar", "Genghis Khan", "Napoleon Bonaparte"],
      events: ["Kubilai Khan menerbitkan uang kertas chao", "Pertempuran Gaugamela", "Caesar menyeberangi Sungai Rubicon", "Augustus menjadi kaisar pertama Romawi", "Temujin dinobatkan menjadi Genghis Khan", "Pasukan Mongol menyerbu Jawa", "Berdirinya Majapahit", "Revolusi Prancis", "Pertempuran Waterloo"] },
    { title: "20th-Century Asia", desc: "Pemimpin yang membentuk Asia modern, dari Beijing sampai Singapura.",
      people: ["Mao Zedong", "Lee Kuan Yew", "Soeharto"],
      events: ["Republik Rakyat Tiongkok berdiri", "Perang Korea", "Konferensi Asia-Afrika di Bandung", "Lompatan Jauh ke Depan", "Economic Development Board Singapura dibentuk", "Singapura merdeka", "Konfrontasi Indonesia–Malaysia", "Revolusi Kebudayaan", "Temasek didirikan", "Deng Xiaoping membuka ekonomi Tiongkok", "Pelita I dimulai", "Indonesia swasembada beras"] },
    { title: "Crises, Scandals & BLBI", desc: "Bank ambruk, utang raksasa, buronan, dan bencana: sisi gelap para konglomerat.",
      events: ["Skandal valas Bank Duta", "Bank Mandiri didirikan", "Kasus korupsi Asabri", "Perseteruan Bakrie–Rothschild di Bumi plc", "Gebrakan Sumarlin: uang ketat 1991", "Bank Indonesia mengucurkan BLBI", "Obligasi rekap perbankan diterbitkan", "WTO memutus sengketa mobil nasional", "Jiwasraya gagal bayar polis", "UU P2SK disahkan", "Kasus korupsi tata niaga timah", "Bank Summa dilikuidasi", "Skandal Bapindo (Eddy Tansil)", "Eddy Tansil kabur dari LP Cipinang", "Kerusuhan Mei 1998 dan BCA diambil alih negara",
        "Asia Pulp & Paper berhenti membayar utang", "Semburan lumpur Lapindo", "Sjamsul Nursalim jadi tersangka BLBI", "Bos Texmaco ditangkap saat hendak kabur", "Soeharto lengser",
        "Krisis utang Pertamina", "16 bank dilikuidasi", "Skandal cessie Bank Bali", "Bank Century diselamatkan", "Suap perizinan Meikarta", "Djoko Tjandra ditangkap",
        "Vonis skandal Jiwasraya", "Sritex dinyatakan pailit", "Heboh pagar laut Tangerang", "Mobil nasional Timor", "VOC bangkrut dan dibubarkan"] },
    { title: "The Digital Era", desc: "Generasi baru: dari ojek online sampai IPO raksasa di bursa.",
      events: ["Tokopedia didirikan", "Gojek didirikan", "Bukalapak didirikan", "Blibli didirikan", "Traveloka didirikan", "Gojek dan Tokopedia merger menjadi GoTo", "IPO Bukalapak", "IPO GoTo"] },
    { title: "Stock Exchanges & Capital Markets", desc: "Dari bursa kolonial di Batavia sampai IPO raksasa dan sovereign wealth fund.",
      events: ["Bursa efek pertama dibuka di Batavia", "Bursa Efek Jakarta diaktifkan kembali", "Paket Oktober 1988 (Pakto 88)", "Indosat dijual ke STT Singapura", "IPO Adaro Energy", "IPO Bukalapak", "IPO GoTo", "IPO Barito Renewables (BREN)", "Danantara diluncurkan"] },
    { title: "Acquisitions & Big Moves", desc: "Beli, jual, merger, dan ekspansi: langkah bisnis yang mengubah peta konglomerat.",
      events: ["Indocement didirikan", "Mochtar Riady memimpin BCA", "First Pacific didirikan di Hong Kong", "Mochtar Riady membeli Bank Perniagaan Indonesia", "Lippo Bank lahir", "Mochtar Riady keluar dari BCA",
        "Keluarga Soeryadjaya melepas Astra", "Cycle & Carriage menguasai Astra", "Djarum membeli BCA", "Indosat dijual ke STT Singapura", "Bakrie membeli Kaltim Prima Coal", "Sampoerna dijual ke Philip Morris",
        "Bakrie dan Rothschild membentuk Bumi plc", "CT Corp membeli detik.com", "CT Corp mengambil alih Carrefour Indonesia", "Indonesia ambil alih 51% saham Freeport", "Djarum membeli Como 1907",
        "Indofood membeli Pinehill", "Gojek dan Tokopedia merger menjadi GoTo", "Ahli waris Michael Hartono menerima saham Dwimuria", "Haji Isam membeli 30% saham Bayan"] },
    { title: "Tobacco Kings", desc: "Tiga keluarga kretek: Sampoerna, Djarum, Gudang Garam, dan ke mana uangnya kemudian mengalir.",
      people: ["Putera Sampoerna", "Michael Hartono", "Budi Hartono", "Surya Wonowidjojo", "Rachman Halim", "Susilo Wonowidjojo"],
      events: ["HM Sampoerna didirikan", "Djarum didirikan", "Gudang Garam didirikan", "Pabrik Djarum terbakar", "Djarum membeli BCA", "Sampoerna dijual ke Philip Morris"] },
    { title: "Family Dynasties", desc: "Kekayaan dan kekuasaan yang diwariskan dari orang tua ke anak.",
      people: ["John D. Rockefeller Sr.", "John D. Rockefeller Jr.", "Michael Hartono", "Budi Hartono", "Sudono Salim", "Anthony Salim", "Putera Sampoerna", "Prabowo Subianto", "Hashim Djojohadikusumo",
        "William Soeryadjaya", "Edwin Soeryadjaya", "Mochtar Riady", "James Riady", "Surya Wonowidjojo", "Rachman Halim", "Susilo Wonowidjojo", "Achmad Bakrie", "Aburizal Bakrie"] },
    { title: "Schools of Thought", desc: "Dari merkantilisme zaman VOC, Adam Smith, Marx, dan Keynes sampai monetarisme, behavioral economics, dan pemotongan pajak Reagan: gagasan yang saling bantah dan kejadian yang membuktikan atau mematahkannya.",
      people: ["John Maynard Keynes"],
      events: ["Buku Thomas Mun, pegangan kaum merkantilis, terbit", "Quesnay menggambar Tableau économique", "Adam Smith menerbitkan The Wealth of Nations", "Ricardo menjelaskan keunggulan komparatif", "Marx menerbitkan Das Kapital", "Revolusi marginal: Menger dan Jevons", "Alfred Marshall menerbitkan Principles of Economics", "Crash Wall Street dan awal Great Depression", "Frisch memperkenalkan istilah mikro dan makroekonomi", "Keynes menerbitkan The General Theory", "Hayek menerbitkan The Road to Serfdom", "Samuelson menerbitkan buku teks Economics", "Nash menerbitkan konsep keseimbangan Nash", "Solow menerbitkan model pertumbuhan", "Kurva Phillips diterbitkan", "Akerlof menerbitkan The Market for Lemons", "Friedman dan Schwartz menerbitkan A Monetary History", "Embargo minyak 1973", "Kahneman dan Tversky menerbitkan teori prospek", "Volcker menaikkan suku bunga", "Reagan memangkas pajak besar-besaran", "Lehman Brothers bangkrut"] },
    { title: "Private Equity & Private Markets", desc: "Membeli perusahaan dengan utang, memperbaikinya, lalu menjualnya lagi: dari J. P. Morgan dan LBO pertama McLean sampai KKR, Blackstone, dan pasar private credit 2 triliun dolar.",
      people: ["J. P. Morgan"],
      events: ["McLean Industries melakukan leveraged buyout pertama", "KKR didirikan", "Blackstone didirikan", "KKR mengambil alih RJR Nabisco", "Dot-com bubble pecah", "Blackstone melantai di bursa", "Lehman Brothers bangkrut", "IMF: private credit tembus 2 triliun dolar", "Danantara diluncurkan"] },
    { title: "Types of Investments", desc: "Saham, obligasi, money market, reksa dana, hedge fund, venture capital, angel investor, private equity, dan trust fund: kapan masing-masing lahir dan kejadian yang membentuknya.",
      people: ["J. P. Morgan", "George Soros", "John Bogle"],
      events: ["Venesia menerbitkan prestiti, cikal bakal obligasi negara", "Statute of Uses: Henry VIII menertibkan cikal bakal trust", "VOC didirikan", "Bank of England didirikan", "Inggris menerbitkan consol, obligasi tanpa jatuh tempo", "Van Ketwich membuat dana investasi pertama", "Kesepakatan Buttonwood, cikal bakal Bursa New York", "Goldman Sachs didirikan", "Standard Oil Trust dibentuk", "Indeks Dow Jones pertama diterbitkan", "Bursa efek pertama dibuka di Batavia", "Amerika mulai melelang Treasury bills", "ARD, firma venture capital pertama, berdiri", "Alfred Winslow Jones membuat hedge fund pertama", "McLean Industries melakukan leveraged buyout pertama", "Reserve Fund, reksa dana pasar uang pertama", "Bogle meluncurkan index fund pertama", "Istilah angel investor dipakai untuk pemodal startup", "KKR mengambil alih RJR Nabisco", "Drexel Burnham Lambert bangkrut, akhir era junk bond", "Black Wednesday: Soros mengalahkan Bank of England", "Bechtolsheim memberi cek 100 ribu dolar untuk Google", "LTCM runtuh dan diselamatkan 14 bank", "Peter Thiel menjadi investor luar pertama Facebook", "Reserve Primary Fund jatuh di bawah 1 dolar", "Archegos runtuh", "IMF: private credit tembus 2 triliun dolar", "Lloyd's: asuransi kapal lahir di kedai kopi", "Pasar beras Dojima memperdagangkan beras masa depan", "Bismarck memperkenalkan pensiun negara", "Amerika melahirkan REIT, saham properti untuk semua", "Mit Ghamr, bank syariah modern pertama", "CBOE membuka perdagangan stock options", "Bank Muamalat, bank syariah pertama Indonesia, berdiri", "Zopa, pinjaman P2P pertama", "OJK mulai mengatur pinjaman P2P"] }
  ],

  families: [
    {
      name: "Soeharto Family (Cendana)",
      role: {"era": "1967–1998", "base": "Jakarta (Jalan Cendana)", "sector": "Jalan tol, media, pelayaran, mobil, properti", "summary": "Keluarga presiden terlama Indonesia. Selama Orde Baru, anak-anak Soeharto mendapat proyek dan izin besar: jalan tol (Tutut), media dan telekomunikasi lewat Bimantara (Bambang), pelayaran dan mobil nasional Timor (Tommy).", "how": ["Izin dan proyek negara: izin TV swasta pertama (RCTI) jatuh ke perusahaan yang terkait keluarga Cendana.", "Fasilitas khusus: mobil Timor mendapat pembebasan pajak, sampai digugat Jepang dan Amerika ke WTO.", "Yayasan yang diketuai Soeharto memiliki bank, misalnya Bank Duta, dan saham di banyak perusahaan."], "end": "Krisis 1998 dan tuntutan IMF membongkar monopoli keluarga dan kroni. Soeharto lengser 21 Mei 1998; Timor bubar, Bimantara kini menjadi bagian MNC.", "lesson": "Bisnis yang tumbuh dari kedekatan dengan kekuasaan ikut goyah saat kekuasaan itu jatuh. Keunggulan dari izin bukanlah keunggulan bersaing."},
      tree: { ref: "Soeharto", spouse: { name: "Tien Soeharto", years: "1923–1996", info: "Siti Hartinah" },
        children: [
          { name: "Siti Hardijanti Rukmana", info: "Tutut; Citra Lamtoro Gung, jalan tol; Menteri Sosial 1998", spouse: { name: "Indra Rukmana", info: "almarhum" }, children: [ { name: "Dandy Rukmana", years: "l. 1973" }, { name: "Danty Rukmana", years: "l. 1975" }, { name: "Danny Rukmana", years: "l. 1978" }, { name: "Danvy Sekartaji Rukmana" } ] },
          { name: "Sigit Harjojudanto", info: "putra sulung", spouse: { name: "Elsje Anneke Ratnawati" }, children: [ { name: "Ari Sigit" }, { name: "Aryo Sigit" }, { name: "Eno Sigit" } ] },
          { name: "Bambang Trihatmodjo", info: "Bimantara, salah satu pendiri RCTI", spouse: { name: "Mayangsari", info: "menikah 2000; sebelumnya Halimah Agustina Kamil" }, children: [ { name: "Khirani Siti Hartina Trihatmodjo" } ] },
          { name: "Titiek Soeharto", years: "l. 1959", info: "Siti Hediati Hariyadi", spouse: { ref: "Prabowo Subianto" }, children: [ { name: "Didit Hediprasetyo", years: "l. 1984" } ] },
          { name: "Tommy Soeharto", info: "Hutomo Mandala Putra; Humpuss, mobil Timor", spouse: { name: "Ardhia Pramesti Regita Cahyani", info: "Tata; menikah 1997, cerai 2006" } },
          { name: "Mamiek Soeharto", info: "Siti Hutami Endang Adiningsih" } ] },
      biz: { group: "Cendana Family Business", companies: [
        { pt: "PT Bimantara Citra", info: "Bambang Trihatmodjo; media, telekomunikasi. Kini MNC (PT MNC Asia Holding)", past: true, products: ["RCTI (awal)"] },
        { pt: "PT Humpuss", info: "Tommy Soeharto; pelayaran, minyak", products: ["Humpuss Intermoda"] },
        { pt: "PT Citra Marga Nusaphala Persada Tbk", code: "CMNP", info: "jalan tol, dirintis Tutut", products: ["Tol dalam kota Jakarta"] },
        { pt: "PT Timor Putra Nasional", info: "mobil nasional, bubar setelah 1998", past: true, products: ["Timor S515"] } ] }
    },
    {
      name: "Djojohadikusumo Family",
      role: {"era": "1950-an–kini", "base": "Jakarta", "sector": "Kebijakan ekonomi, lalu energi dan sumber daya alam", "summary": "Sumitro Djojohadikusumo adalah ekonom perintis FE UI dan menteri di era Sukarno dan Soeharto. Anak-anaknya memilih jalan berbeda: Prabowo ke militer dan politik hingga menjadi presiden (2024), Hashim ke bisnis energi lewat Arsari Group.", "how": ["Modal awal keluarga ini adalah ilmu dan jaringan: Sumitro mendidik ekonom Orde Baru seperti Widjojo Nitisastro.", "Hashim membangun bisnis energi dan tambang, sebagian di luar negeri.", "Bisnis dan politik berjalan beriringan: Hashim ikut mendirikan Partai Gerindra tahun 2008 dan dikenal sebagai penyokong dana politik kakaknya."], "end": "Masih berjalan. Sejak Oktober 2024 keluarga ini memegang kursi presiden.", "lesson": "Pengaruh bisa diwariskan lewat pendidikan dan jaringan, bukan hanya harta. Tapi kedekatan bisnis dengan kekuasaan selalu mengundang pertanyaan soal konflik kepentingan."},
      tree: { ref: "Sumitro Djojohadikusumo", info: "Ekonom, menteri di era Sukarno dan Soeharto", spouse: { name: "Dora Marie Sigar" },
        children: [
          { name: "Biantiningsih Djiwandono", info: "Bianti", spouse: { name: "J. Soedradjad Djiwandono", info: "Gubernur BI 1993–1998" } },
          { name: "Mayrani Ekowati" },
          { ref: "Prabowo Subianto", spouse: { name: "Titiek Soeharto", info: "putri Soeharto" }, children: [ { name: "Didit Hediprasetyo", years: "l. 1984", info: "perancang busana, anak tunggal" } ] },
          { ref: "Hashim Djojohadikusumo", spouse: { name: "Anie Hashim Djojohadikusumo" }, children: [
            { name: "Aryo Djojohadikusumo", info: "politikus Gerindra" }, { name: "Rahayu Saraswati", info: "Sara; politikus Gerindra" }, { name: "Siti Indrawati Djojohadikusumo" } ] } ] },
      biz: { group: "Arsari Group", companies: [
        { pt: "Arsari Group", info: "Hashim; energi, sumber daya alam, perkebunan" },
        { pt: "PT Kiani Kertas", info: "pabrik pulp di Kalimantan Timur, pernah dipegang Prabowo (dulu milik Bob Hasan)", past: true } ] }
    },
    {
      name: "Hartono Family (Djarum)",
      role: {"era": "1951–kini", "base": "Kudus, lalu Jakarta", "sector": "Kretek, perbankan, properti, digital", "summary": "Oei Wie Gwan mendirikan Djarum di Kudus tahun 1951. Setelah pabriknya terbakar dan ia wafat (1963), anaknya Budi dan Michael Hartono membangun ulang Djarum, lalu tahun 2002 membeli BCA, yang menjadi mesin kekayaan utama keluarga terkaya Indonesia.", "how": ["Arus kas besar dari kretek dipakai untuk masuk bisnis lain: elektronik (Polytron), properti (Grand Indonesia), digital (Blibli, GDP Venture).", "Membeli aset bagus saat negara harus menjual: BCA dibeli lewat tender BPPN setelah krisis 1998.", "Bertahan lama dengan memegang bisnis yang kuat, bukan sering jual-beli."], "end": "Masih berjalan. Michael Hartono wafat Maret 2026, dan ahli warisnya menerima saham Dwimuria, induk pemegang saham pengendali BCA.", "lesson": "Krisis adalah saat aset bagus dijual murah. Yang punya uang tunai dan kesabaran, seperti Hartono pada 2002, menikmati hasilnya selama puluhan tahun."},
      tree: { name: "Oei Wie Gwan", years: "w. 1963", info: "Pendiri Djarum di Kudus, 1951; sebelumnya usaha mercon Cap Leo di Rembang", spouse: { name: "Goei Tjoe Nio" },
        children: [ { ref: "Michael Hartono", spouse: { name: "Ikawati Budiarto" }, info: "empat anak; masing-masing mewarisi 49% saham Dwimuria (pengendali BCA) dibagi rata, sekitar 2,9 miliar dolar AS (2026)" }, { ref: "Budi Hartono", spouse: { name: "Widowati Hartono", info: "Giok Hartono" },
          children: [ { name: "Victor Rachmat Hartono", info: "putra sulung; CEO PT Djarum sejak 2026, Presdir Djarum Foundation" }, { name: "Martin Basuki Hartono", info: "investasi digital, GDP Venture" }, { name: "Armand Wahyudi Hartono", info: "Wakil Presiden Direktur BCA" } ] } ] },
      biz: { group: "Djarum Group", companies: [
        { pt: "PT Djarum", info: "rokok kretek, Kudus", products: ["Djarum Super", "Djarum 76", "LA Lights", "MLD"] },
        { pt: "PT Bank Central Asia Tbk", code: "BBCA", info: "bank swasta terbesar, dikendalikan sejak 2002", products: ["BCA mobile", "KlikBCA", "Flazz"] },
        { pt: "PT Hartono Istana Teknologi", info: "elektronik", products: ["Polytron"] },
        { pt: "PT Global Digital Niaga Tbk", code: "BELI", info: "e-commerce", products: ["Blibli", "tiket.com", "Ranch Market"] },
        { pt: "PT Sarana Menara Nusantara Tbk", code: "TOWR", info: "menara telekomunikasi", products: ["Protelindo"] },
        { pt: "GDP Venture", info: "venture capital Martin Hartono", products: ["Kaskus", "kumparan"] },
        { pt: "PT Grand Indonesia", info: "properti; mal di Jalan Thamrin mulai dibuka September 2006", products: ["Grand Indonesia", "Hotel Indonesia Kempinski"] },
        { pt: "PT Puri Dibya Property", info: "properti, Depok; mal diresmikan Maret 2006", products: ["Margo City"] },
        { pt: "Como 1907", info: "klub sepak bola Italia, lewat SENT Entertainment" } ] }
    },
    {
      name: "Salim Family",
      role: {"era": "1950-an–kini", "base": "Kudus, Jakarta, Hong Kong", "sector": "Pangan, semen, ritel, perbankan (dulu)", "summary": "Sudono Salim (Liem Sioe Liong) merantau dari Fujian ke Kudus tahun 1936 dan dekat dengan Soeharto sejak masa revolusi. Di era Orde Baru Salim Group menjadi konglomerat terbesar: Bogasari, Indocement, Indofood, dan BCA.", "how": ["Hak istimewa dari pemerintah: monopoli penggilingan gandum Bogasari (1971).", "Membangun industri yang dibutuhkan pembangunan, seperti semen Indocement, lalu merek konsumen seperti Indomie.", "Menyebar aset ke luar negeri lewat First Pacific di Hong Kong (1981), yang menyelamatkan grup saat krisis."], "end": "Krisis 1998 memukul keras: rumah Liem dibakar, BCA diambil alih negara, dan banyak aset diserahkan untuk utang BLBI. Anthony Salim membangun ulang lewat Indofood dan First Pacific.", "lesson": "Diversifikasi ke luar negeri adalah asuransi terhadap risiko politik di dalam negeri. Tanpa First Pacific, Salim mungkin tidak bangkit lagi."},
      tree: { ref: "Sudono Salim", info: "anak kedua dari tiga bersaudara: kakak Liem Sioe Hie (lebih dulu merantau ke Kudus), adik Liem Sioe Kong", spouse: { name: "Lie Las Nio", info: "Lilani, putri pedagang cengkih" }, children: [ { name: "Albert Halim", years: "l. 1945", info: "Liem Sien Pin; keluar dari Grup Salim tahun 1980-an" }, { name: "Andree Halim", info: "keluar dari Grup Salim tahun 1998" },
        { ref: "Anthony Salim", spouse: { name: "Siti Margareth Jusuf" }, children: [ { name: "Axton Salim", years: "l. 1979", info: "putra sulung; direksi Indofood" }, { name: "Astrid Salim", years: "l. 1983" }, { name: "Alston Salim", years: "l. 1987" } ] },
        { name: "Mira Salim", years: "l. 1951", spouse: { name: "Franciscus Welirang", info: "direktur Indofood" } } ] },
      biz: { group: "Salim Group", companies: [
        { pt: "PT Indofood Sukses Makmur Tbk", code: "INDF", info: "pangan terpadu, induk Indofood", products: ["Bogasari (Segitiga Biru, Cakra Kembar)", "Bimoli"] },
        { pt: "PT Indofood CBP Sukses Makmur Tbk", code: "ICBP", info: "produk konsumen bermerek", products: ["Indomie", "Supermi", "Sarimi", "Pop Mie", "Chitato", "Qtela", "Indomilk", "Cap Enaak"] },
        { pt: "PT Salim Ivomas Pratama Tbk", code: "SIMP", info: "perkebunan sawit dan minyak goreng", products: ["Bimoli", "Delima"] },
        { pt: "PT Indomarco Prismatama", info: "minimarket", products: ["Indomaret", "Indogrosir"] },
        { pt: "PT Nippon Indosari Corpindo Tbk", code: "ROTI", info: "roti, kongsi dengan Shikishima Jepang", products: ["Sari Roti"] },
        { pt: "First Pacific Company", info: "Hong Kong; PLDT, Metro Pacific, Indofood" },
        { pt: "PT Indocement Tunggal Prakarsa Tbk", code: "INTP", info: "semen; dijual ke HeidelbergCement 2001", past: true, products: ["Semen Tiga Roda"] },
        { pt: "PT Bank Central Asia", info: "milik Salim sampai diambil alih negara 1998", past: true } ] }
    },
    {
      name: "Sampoerna Family",
      role: {"era": "1913–kini", "base": "Surabaya", "sector": "Kretek, lalu investasi", "summary": "Liem Seeng Tee mendirikan HM Sampoerna di Surabaya tahun 1913. Cucunya, Putera Sampoerna, memodernisasi perusahaan lalu menjualnya ke Philip Morris tahun 2005, salah satu akuisisi terbesar di Indonesia saat itu.", "how": ["Tiga generasi membesarkan satu merek kretek.", "Kemitraan di luar rokok: Sampoerna ikut mendirikan Alfa bersama Djoko Susanto (1989).", "Menjual di harga tinggi saat melihat bisnis rokok akan makin diatur, lalu memutar uangnya ke perkebunan, bank, dan pendidikan."], "end": "Masih berjalan sebagai Sampoerna Strategic, tanpa bisnis rokok.", "lesson": "Tahu kapan menjual sama pentingnya dengan tahu kapan membeli. Putera menjual di puncak, sebelum risiko aturan datang."},
      tree: { name: "Liem Seeng Tee", years: "w. 1956", info: "Pendiri HM Sampoerna, Surabaya 1913", spouse: { name: "Siem Tjiang Nio" },
        children: [ { name: "Liem Swie Hwa" },
          { name: "Aga Sampoerna", info: "Liem Swie Ling", children: [ { ref: "Putera Sampoerna", spouse: { name: "Katie Sampoerna", info: "Kathleen Chow Liem" }, info: "empat anak", children: [
            { name: "Jonathan Bradford Sampoerna" }, { name: "Michelle Sampoerna", info: "Acqueline Michelle; ketua Putera Sampoerna Foundation" }, { name: "Michael Sampoerna", info: "putra bungsu; memimpin bisnis sejak 2000" } ] } ] },
          { name: "Liem Sien Nio" }, { name: "Liem Hwee Nio" }, { name: "Liem Kwang Nio" } ] },
      biz: { group: "Sampoerna Strategic", companies: [
        { pt: "PT Hanjaya Mandala Sampoerna Tbk", code: "HMSP", info: "rokok; dijual ke Philip Morris 2005", past: true, products: ["Dji Sam Soe", "Sampoerna A Mild", "U Mild"] },
        { pt: "PT Sampoerna Agro Tbk", code: "SGRO", info: "perkebunan sawit dan sagu" },
        { pt: "PT Bank Sahabat Sampoerna", info: "bank" },
        { pt: "Sampoerna Foundation", info: "pendidikan", products: ["Sampoerna University", "Sampoerna Academy"] } ] }
    },
    {
      name: "Widjaja Family (Sinar Mas)",
      role: {"era": "Abad ke-20–kini", "base": "Makassar, lalu Jakarta", "sector": "Kertas, sawit, properti, keuangan, telekomunikasi", "summary": "Eka Tjipta Widjaja datang dari Fujian ke Makassar sebagai anak pedagang miskin, mulai dari berjualan biskuit keliling dan dagang kopra. Sinar Mas tumbuh menjadi raksasa kertas, sawit, properti, dan keuangan.", "how": ["Masuk komoditas yang dibutuhkan dunia: kopra, minyak goreng, sawit, pulp dan kertas.", "Membangun pabrik raksasa dengan utang dolar besar di tahun 1990-an.", "Membagi bisnis ke banyak anak dan cucu: Sinar Mas Land, Golden Agri, Asia Pulp & Paper, Smartfren."], "end": "Masih berjalan. Krisis 1998 membuat Asia Pulp & Paper gagal bayar sekitar 14 miliar dolar (2001), tapi grup bertahan dan direstrukturisasi.", "lesson": "Utang dolar untuk bisnis berpendapatan besar bisa mempercepat pertumbuhan, tapi saat kurs ambruk, utang itu bisa menenggelamkan perusahaan sebesar apa pun."},
      tree: { ref: "Eka Tjipta Widjaja", spouse: { name: "Trinidewi Lasuki", years: "w. 2017", info: "delapan anak, 26 cucu" }, info: "istri kedua Mellie Pirieh (w. 2009) memberinya tujuh anak: Nanny, Lanny, Jimmy, Fenny, Inneke, Meilay, Jetty; ada pula anak dari hubungan lain (mis. Freddy). Jumlah total anak berbeda antar sumber (15 hingga 40-an)", children: [
        { name: "Teguh Ganda Widjaja", info: "Oei Tjie Goan; putra sulung, pernah memimpin Asia Pulp & Paper" }, { name: "Oei Hong Leong", info: "investor di Singapura" }, { name: "Indra Widjaja", info: "Oei Pheng Lian; keuangan", children: [ { name: "Fuganto Widjaja", info: "CEO Golden Energy and Resources; pendiri air Pristine" } ] },
        { name: "Muktar Widjaja", info: "Oei Siong Lian; properti", children: [ { name: "Margaretha Natalia Widjaja" }, { name: "Marcellyna Junita Widjaja" }, { name: "Michael Widjaja", info: "anak ketiga; CEO Sinar Mas Land" } ] }, { name: "Franky Oesman Widjaja", info: "agribisnis, memimpin Golden Agri sejak 1996; dua istri, 15 anak (Bisnis.com)" }, { name: "Sukmawati Widjaja" }, { name: "Freddy Widjaja", info: "dari istri lain (Lidia Herawaty Rusli); menggugat warisan 2020" } ] },
      biz: { group: "Sinar Mas", companies: [
        { pt: "PT Indah Kiat Pulp & Paper Tbk", code: "INKP", info: "pulp dan kertas (Asia Pulp & Paper)" },
        { pt: "PT Pabrik Kertas Tjiwi Kimia Tbk", code: "TKIM", info: "kertas dan alat tulis", products: ["Sinar Dunia (SiDU)", "Paseo"] },
        { pt: "PT Sinar Mas Agro Resources and Technology Tbk", code: "SMAR", info: "sawit (Golden Agri-Resources)", products: ["Filma", "Kunci Mas", "Palmvita"] },
        { pt: "PT Bumi Serpong Damai Tbk", code: "BSDE", info: "properti (Sinar Mas Land)", products: ["BSD City", "ITC", "ITC Mangga Dua (1989)"] },
        { pt: "PT Plaza Indonesia Realty Tbk", code: "PLIN", info: "konsorsium Sinar Mas Land, Hankyu Hanshin, dan lainnya; dulu PT Bimantara Eka Sentosa", products: ["Plaza Indonesia", "Grand Hyatt Jakarta"] },
        { pt: "PT Smartfren Telecom Tbk", code: "FREN", info: "telekomunikasi; merger dengan XL jadi XLSmart 2025", products: ["Smartfren"] },
        { pt: "PT Sinar Mas Multiartha Tbk", code: "SMMA", info: "keuangan", products: ["Bank Sinarmas", "Asuransi Sinar Mas", "Simas"] },
        { pt: "PT Dian Swastatika Sentosa Tbk", code: "DSSA", info: "energi, batu bara, dan TV kabel" } ] }
    },
    {
      name: "Wonowidjojo Family (Gudang Garam)",
      role: {"era": "1958–kini", "base": "Kediri", "sector": "Kretek, lalu infrastruktur", "summary": "Surya Wonowidjojo belajar membuat kretek di pabrik Cap 93 milik pamannya, lalu mendirikan Gudang Garam di Kediri tahun 1958. Di tangan anak-anaknya, Rachman Halim lalu Susilo Wonowidjojo, Gudang Garam menjadi produsen kretek terbesar.", "how": ["Keluar dari pabrik keluarga dan bersaing langsung di pasar kretek Jawa Timur yang ketat.", "Fokus pada satu bisnis inti selama puluhan tahun.", "Mencari bisnis baru saat rokok makin dibatasi cukai: Bandara Dhoho Kediri mulai beroperasi 2024."], "end": "Masih berjalan, dipimpin generasi kedua.", "lesson": "Bisnis yang bergantung pada satu produk yang makin diatur harus mencari sumber pendapatan baru sebelum terlambat."},
      tree: { ref: "Surya Wonowidjojo", info: "belajar usaha kretek di pabrik Cap 93 milik pamannya, Tjoa Kok Tjiang, di Kediri; keluar 1956", spouse: { name: "Tan Siok Tjien", years: "w. 2020" }, children: [ { ref: "Rachman Halim", spouse: { name: "Feni Olivia" } }, { ref: "Susilo Wonowidjojo", spouse: { name: "Melinda Setyo" }, children: [ { name: "Indra Wonowidjojo" } ] },
        { name: "Sumarto Wonowidjojo" }, { name: "Sigid Sumargo Wonowidjojo" }, { name: "Juni Setiawati Wonowidjojo", info: "Presiden Komisaris Gudang Garam" }, { name: "Wurniati Wonowidjojo" } ] },
      biz: { group: "Gudang Garam Group", companies: [
        { pt: "PT Gudang Garam Tbk", code: "GGRM", info: "rokok kretek, Kediri", products: ["Gudang Garam Merah", "Gudang Garam International", "Surya", "Surya Pro", "Signature"] },
        { pt: "PT Surya Dhoho Investama", info: "infrastruktur", products: ["Bandara Dhoho Kediri"] } ] }
    },
    {
      name: "Riady Family (Lippo)",
      role: {"era": "1970-an–kini", "base": "Malang, lalu Jakarta", "sector": "Bank, properti, rumah sakit, ritel, pendidikan", "summary": "Mochtar Riady, anak imigran Fujian dari Malang, menjadi bankir legendaris: membesarkan BCA milik Salim selama 16 tahun sambil membangun bank sendiri, lalu Lippo Group. Putranya, James Riady, membawa Lippo ke properti, rumah sakit Siloam, ritel, dan pendidikan.", "how": ["Belajar dan membesarkan bank orang lain dulu, lalu membangun milik sendiri saat Pakto 88 membuka izin bank.", "Membangun kota mandiri (Lippo Village) lengkap dengan mal, sekolah, dan rumah sakit.", "Masuk ritel dan kesehatan: Matahari, Hypermart, Siloam."], "end": "Masih berjalan. Lippo Bank dilebur ke CIMB Niaga (2008); proyek Meikarta tersandung kasus suap perizinan (2018).", "lesson": "Keahlian yang dibangun di perusahaan orang lain bisa menjadi modal terbesar. Tapi proyek raksasa yang dijual sebelum izinnya lengkap mengundang masalah."},
      tree: { name: "Liapi", years: "1887–1959", info: "Li A Pi, pedagang batik asal Fujian", spouse: { name: "Sibelau", years: "1889–1937" }, children: [ { ref: "Mochtar Riady", spouse: { name: "Suryawati Lidya" }, info: "enam anak", children: [ { ref: "James Riady", spouse: { name: "Aileen Hambali", info: "menikah 1982" }, children: [ { name: "John Riady", info: "putra tertua; CEO Lippo Karawaci", spouse: { name: "Chew Xuan Wei", info: "menikah 2015; empat anak" } }, { name: "Stephanie Riady" }, { name: "Caroline Riady", info: "memimpin Siloam Hospitals" }, { name: "Henry Riady", info: "BeritaSatu, First Media", spouse: { name: "Alexandra Yasa", info: "keponakan bos Orang Tua Group" } } ] }, { name: "Andrew Riady" }, { name: "Liliane Riady" }, { name: "Stephen Riady", info: "Executive Chairman OUE Singapura", spouse: { name: "Shincee Leonardi" }, children: [ { name: "Brian Riady" }, { name: "Jennifer Riady" }, { name: "Jessica Riady" } ] }, { name: "Minny Riady" },
        { name: "Rosy Riady", info: "putri sulung; menikah 23 Maret 1974", spouse: { ref: "Dato Sri Tahir" } } ] } ] },
      biz: { group: "Lippo Group", companies: [
        { pt: "PT Lippo Karawaci Tbk", code: "LPKR", info: "properti", products: ["Lippo Village", "Lippo Mall", "Pluit Village", "Lippo Icon Gajah Mada (sejak 2007)"] },
        { pt: "Lippo Supermal", info: "dibuka 1995 bersama Rodamco dan GIC, dibakar perusuh 17 Mei 1998, lepas dari Lippo sejak 1999", past: true, products: ["Supermal Karawaci"] },
        { pt: "PT Lippo Cikarang Tbk", code: "LPCK", info: "kota mandiri", products: ["Meikarta"] },
        { pt: "PT Siloam International Hospitals Tbk", code: "SILO", info: "rumah sakit", products: ["Siloam Hospitals"] },
        { pt: "PT Matahari Department Store Tbk", code: "LPPF", info: "ritel", products: ["Matahari"] },
        { pt: "PT Matahari Putra Prima Tbk", code: "MPPA", info: "ritel", products: ["Hypermart", "Foodmart"] },
        { pt: "PT Bank Nationalnobu Tbk", code: "NOBU", info: "bank", products: ["Nobu Bank"] },
        { pt: "PT Link Net Tbk", info: "TV kabel dan internet", past: true, products: ["First Media"] },
        { pt: "Universitas Pelita Harapan", info: "pendidikan", products: ["UPH", "Sekolah Pelita Harapan"] },
        { pt: "PT Bank Lippo Tbk", info: "dilebur ke CIMB Niaga 2008", past: true, products: ["Lippo Bank"] },
        { pt: "OVO", info: "dompet digital, sebagian sahamnya dilepas ke Grab", past: true } ] }
    },
    {
      name: "Tahir Family (Mayapada)",
      role: {"era": "1989–kini", "base": "Surabaya, lalu Jakarta", "sector": "Bank, rumah sakit, filantropi", "summary": "Tahir, anak keluarga pembuat becak di Surabaya, menikah dengan Rosy Riady, putri Mochtar Riady. Tahun 1989 ia mendirikan Bank Mayapada, yang berkembang menjadi grup bank, rumah sakit, properti, dan media.", "how": ["Memanfaatkan deregulasi Pakto 88 untuk mendirikan bank.", "Memperluas ke rumah sakit (Mayapada Hospital).", "Membangun nama lewat filantropi besar (Tahir Foundation)."], "end": "Masih berjalan.", "lesson": "Perubahan aturan membuka pintu bagi pendatang baru. Pakto 88 melahirkan puluhan bank, dan yang bertahan adalah yang dikelola hati-hati."},
      tree: { ref: "Dato Sri Tahir", info: "4 anak, 12 cucu (2025)", spouse: { name: "Rosy Riady", info: "putri sulung Mochtar Riady; menikah 1974" }, children: [ { name: "Grace Tahir", info: "direktur Mayapada Hospital" }, { name: "Jane Tahir" }, { name: "Victoria Tahir" }, { name: "Jonathan Tahir", info: "CEO Mayapada Group; lulusan NUS, berbasis di Singapura" } ] },
      biz: { group: "Mayapada Group", companies: [
        { pt: "PT Bank Mayapada Internasional Tbk", code: "MAYA", info: "bank" },
        { pt: "Mayapada Hospital", info: "rumah sakit" },
        { pt: "Tahir Foundation", info: "filantropi" } ] }
    },
    {
      name: "Soeryadjaya Family (Astra)",
      role: {"era": "1957–kini", "base": "Jakarta", "sector": "Otomotif (dulu), lalu investasi dan batu bara", "summary": "William Soeryadjaya, anak Majalengka, mendirikan Astra tahun 1957 bersama adiknya. Astra tumbuh menjadi grup otomotif terbesar lewat keagenan Toyota dan Honda, sampai Bank Summa milik putranya, Edward, terlilit kredit macet.", "how": ["Keagenan merek asing yang tepat di saat pasar mobil dan motor Indonesia baru tumbuh.", "Membesarkan profesional, seperti TP Rachmat, yang kelak mendirikan grup sendiri.", "Generasi berikutnya bangkit lewat investasi: Edwin mendirikan Saratoga (1998) dan ikut membesarkan Adaro."], "end": "Keluarga kehilangan Astra tahun 1992 karena menjual saham untuk menanggung utang Bank Summa; Astra kini dikendalikan Jardine. Edwin membangun kembali kekayaan lewat Saratoga dan Adaro.", "lesson": "Satu bisnis yang bermasalah bisa menyeret seluruh grup kalau pemiliknya memberi jaminan pribadi. William memilih membayar utang anaknya dan kehilangan Astra."},
      tree: { ref: "William Soeryadjaya", spouse: { name: "Lily Anwar" }, children: [
        { name: "Edward Soeryadjaya", info: "putra sulung; pemilik Bank Summa", spouse: { name: "Atilah Soeryadjaya", info: "menikah 1998; sutradara teater, pernikahan keduanya" } }, { ref: "Edwin Soeryadjaya", spouse: { name: "Julie Hendarto", info: "menikah 1985" }, children: [ { name: "Michael Soeryadjaya", years: "l. 1986", info: "Saratoga, direksi Adaro" }, { name: "Marissa Lily Soeryadjaya" }, { name: "Michele Julianne Soeryadjaya", info: "William & Lily Foundation" } ] }, { name: "Joyce Soeryadjaya" }, { name: "Judith Soeryadjaya" } ] },
      biz: { group: "Astra lalu Saratoga", companies: [
        { pt: "PT Astra International Tbk", code: "ASII", info: "otomotif dan konglomerasi; lepas dari keluarga 1992, kini Jardine", past: true, products: ["Toyota", "Daihatsu", "Honda (motor)", "Isuzu", "United Tractors", "Astra Agro", "AstraPay"] },
        { pt: "PT Bank Summa", info: "milik Edward; dilikuidasi 1992", past: true },
        { pt: "PT Saratoga Investama Sedaya Tbk", code: "SRTG", info: "investasi Edwin bersama Sandiaga Uno", products: ["saham Adaro", "Merdeka Copper Gold", "Mitra Pinasthika Mustika"] } ] }
    },
    {
      name: "Bakrie Family",
      role: {"era": "1942–kini", "base": "Lampung, lalu Jakarta", "sector": "Hasil bumi, batu bara, energi, media", "summary": "Achmad Bakrie mulai berdagang kopi, lada, dan karet di Telukbetung, Lampung, tahun 1942. Putranya, Aburizal, membesarkan grup lewat batu bara, telekomunikasi, dan media, sekaligus menjadi menteri dan ketua Golkar.", "how": ["Mengisi celah dagang yang ditinggalkan perusahaan Belanda di masa revolusi.", "Membeli tambang besar saat harga batu bara mulai naik: Kaltim Prima Coal (2003).", "Mencari modal internasional, termasuk kongsi Bumi plc dengan Nathaniel Rothschild (2010)."], "end": "Masih berjalan, tapi terbebani utang. Kongsi dengan Rothschild berakhir dengan pertikaian (2013), dan nama grup lekat dengan lumpur Lapindo (2006).", "lesson": "Ekspansi yang dibiayai utang terasa hebat saat harga komoditas naik, tapi berat saat harga turun."},
      tree: { ref: "Achmad Bakrie", spouse: { name: "Roosniah Nasution", info: "menikah 1945" }, children: [
        { ref: "Aburizal Bakrie", spouse: { name: "Tatty Murnitriati" }, children: [ { name: "Anindya Bakrie", info: "cucu tertua; Ketua Umum Kadin, pemimpin Bakrie Group", spouse: { name: "Firdani Saugi" }, children: [ { name: "Alisha Anastasia Bakrie" }, { name: "Azra Fadilla Bakrie" }, { name: "Akila Abunindya Bakrie" } ] }, { name: "Anindhita Anestya Bakrie" }, { name: "Ardi Bakrie", info: "Anindra Ardiansyah; Wapresdir Bakrie & Brothers", spouse: { name: "Nia Ramadhani", info: "aktris; menikah 2010, tiga anak" } } ] },
        { name: "Roosniah Odi Bakrie" }, { name: "Nirwan Dermawan Bakrie", info: "co-chairman Bakrie Group", children: [ { name: "Adika Nuraga Bakrie", info: "Aga" }, { name: "Adhika Andrayudha Bakrie" } ] }, { name: "Indra Usmansyah Bakrie", info: "co-chairman Bakrie Group" } ] },
      biz: { group: "Kelompok Usaha Bakrie", companies: [
        { pt: "PT Bakrie & Brothers Tbk", code: "BNBR", info: "induk; berawal dari dagang hasil bumi di Lampung, 1942" },
        { pt: "PT Bumi Resources Tbk", code: "BUMI", info: "batu bara", products: ["Kaltim Prima Coal", "Arutmin"] },
        { pt: "PT Energi Mega Persada Tbk", code: "ENRG", info: "minyak dan gas", products: ["Lapindo Brantas (dulu)"] },
        { pt: "PT Bakrie Sumatera Plantations Tbk", code: "UNSP", info: "sawit dan karet" },
        { pt: "PT Visi Media Asia Tbk", code: "VIVA", info: "media", products: ["tvOne", "ANTV", "VIVA.co.id"] },
        { pt: "PT Bakrie Telecom Tbk", code: "BTEL", info: "telekomunikasi", past: true, products: ["Esia"] } ] }
    },
    {
      name: "Ciputra Family",
      role: {"era": "1961–kini", "base": "Jakarta, Surabaya", "sector": "Properti dan kota baru", "summary": "Ciputra, arsitek lulusan ITB dari Parigi, Sulawesi Tengah, membangun Ancol lewat Pembangunan Jaya (1961) dan Pondok Indah lewat Metropolitan Development, lalu mendirikan Ciputra Development (1981) bersama keluarganya.", "how": ["Bermitra dengan pemerintah daerah: Jaya adalah kongsi dengan Pemprov DKI.", "Membangun kota, bukan sekadar rumah: Ancol, Pondok Indah, CitraLand, Ciputra World.", "Mengajarkan kewirausahaan lewat Universitas Ciputra."], "end": "Masih berjalan, dipimpin anak dan menantu setelah Ciputra wafat tahun 2019.", "lesson": "Satu orang bisa membangun tiga grup sekaligus kalau ia membawa keahlian yang dibutuhkan semua mitra: dalam kasus Ciputra, merancang kota."},
      tree: { ref: "Ciputra", info: "saat wafat (2019) meninggalkan 4 anak, 4 menantu, 10 cucu, 4 cucu menantu, 7 cicit", spouse: { name: "Dian Sumeler" }, children: [ { name: "Rina Ciputra Sastrawinata", info: "putri sulung", spouse: { name: "Budiarsa Sastrawinata", info: "CEO Ciputra Development" }, children: [ { name: "Anindya Ciputra Sastrawinata" }, { name: "Lalitya Ciputra Sastrawinata" }, { name: "Nararya Ciputra Sastrawinata", info: "generasi ketiga paling aktif" }, { name: "Aditya Ciputra Sastrawinata" } ] }, { name: "Junita Ciputra", spouse: { name: "Harun Hajadi" }, children: [ { name: "Cipta Ciputra Harun", info: "putra sulung; aktif di Ciputra Group" }, { name: "Pitra Ciputra Harun" }, { name: "Tri Ciputra Harun" } ] }, { name: "Candra Ciputra", info: "Presiden Direktur Ciputra Development", spouse: { name: "Sandra Hendharto", info: "komisaris CTRA" }, children: [ { name: "Isabella Alexandra Ciputra" }, { name: "William Hendharto Ciputra" } ] }, { name: "Cakra Ciputra" } ] },
      biz: { group: "Ciputra Group, Jaya, Metropolitan", companies: [
        { pt: "PT Ciputra Development Tbk", code: "CTRA", info: "properti", products: ["CitraLand", "CitraRaya", "Ciputra World Jakarta", "Ciputra World Surabaya", "Ciputra Hospital"] },
        { pt: "PT Pembangunan Jaya Ancol Tbk", code: "PJAA", info: "kongsi dengan Pemprov DKI", products: ["Dufan", "Ancol", "Sea World"] },
        { pt: "PT Metropolitan Development", info: "dengan Salim dan Sudwikatmono", products: ["Pondok Indah"] },
        { pt: "Universitas Ciputra", info: "pendidikan kewirausahaan" } ] }
    },
    {
      name: "Thohir Family",
      role: {"era": "Akhir abad ke-20–kini", "base": "Jakarta", "sector": "Batu bara, mineral, media", "summary": "Teddy Thohir adalah mitra lama Astra. Putranya, Garibaldi (Boy) Thohir, memimpin Adaro Energy, yang IPO-nya tahun 2008 disebut terbesar di bursa Indonesia saat itu. Adiknya, Erick, membangun Mahaka Media dan sempat memiliki Inter Milan.", "how": ["Membeli tambang batu bara bersama konsorsium, lalu melantaikannya di bursa saat harga sedang tinggi.", "Jaringan dari Astra: Adaro dimiliki konsorsium yang termasuk Edwin Soeryadjaya.", "Diversifikasi ke media dan olahraga."], "end": "Masih berjalan. Adaro berganti nama menjadi AlamTri Resources, dan bisnis batu bara termalnya dipisah tahun 2024.", "lesson": "Waktu masuk bursa itu penting: Adaro IPO tepat sebelum krisis global 2008, saat harga batu bara di puncak."},
      tree: { name: "Teddy Thohir", years: "w. 2016", info: "pengusaha, mitra Astra", spouse: { name: "Edna Thohir" }, children: [ { name: "Rika Thohir", years: "l. 1961", info: "Hireka Vitaya" }, { ref: "Garibaldi Thohir", spouse: { name: "Alinda Thohir" }, children: [ { name: "Gabriella Aliifa Thohir" }, { name: "Giovanna Aanisa Thohir" }, { name: "Gamma Abdurrahman Thohir" } ] }, { name: "Erick Thohir", info: "pengusaha dan politikus", spouse: { name: "Elizabeth Tjandra", info: "menikah 1998" }, children: [ { name: "Mahendra Agakhan Thohir", info: "anak sulung" }, { name: "Mahatma Arfala Thohir" }, { name: "Makayla Amadia Thohir" }, { name: "Magisha Afryea Thohir" } ] } ] },
      biz: { group: "Adaro dan Mahaka", companies: [
        { pt: "PT AlamTri Resources Indonesia Tbk", code: "ADRO", info: "dulu Adaro Energy; mineral dan energi" },
        { pt: "PT Adaro Andalan Indonesia Tbk", code: "AADI", info: "batu bara termal, dipisah 2024" },
        { pt: "PT Mahaka Media Tbk", code: "ABBA", info: "Erick; media", products: ["Prambors"] },
        { pt: "Inter Milan", info: "dimiliki Erick 2013–2019", past: true } ] }
    },
    {
      name: "Pangestu Family (Barito)",
      role: {"era": "1979–kini", "base": "Kalimantan Barat, lalu Jakarta", "sector": "Kayu, petrokimia, energi terbarukan", "summary": "Prajogo Pangestu, anak pedagang getah karet dari Kalimantan Barat yang sempat menjadi sopir angkot, belajar bisnis kayu sebagai karyawan Djajanti Group, lalu mendirikan Barito Pacific (1979). Barito beralih ke petrokimia lewat Chandra Asri dan panas bumi lewat Barito Renewables.", "how": ["Belajar di perusahaan orang lain sebelum mendirikan sendiri.", "Berpindah sektor saat zamannya berubah: dari kayu ke petrokimia, lalu energi terbarukan.", "Melantaikan anak usaha di bursa; saham BREN naik berkali lipat setelah IPO (2023)."], "end": "Masih berjalan. November 2023 Prajogo menjadi orang terkaya Indonesia, menggeser keluarga Hartono.", "lesson": "Bisnis yang bergantung pada sumber daya yang habis (hutan) harus bertransformasi. Barito bertahan karena berpindah sektor."},
      tree: { ref: "Prajogo Pangestu", spouse: { name: "Herlina Tjandinegara" }, children: [ { name: "Agus Salim Pangestu", info: "putra sulung; Presdir Barito Pacific sejak 2013" }, { name: "Nancy Pangestu Tabardel", info: "family office dan Green Era, Singapura" }, { name: "Baritono Pangestu", info: "Wapresdir Chandra Asri" } ] },
      biz: { group: "Barito Pacific", companies: [
        { pt: "PT Barito Pacific Tbk", code: "BRPT", info: "induk; berawal dari kayu, 1979" },
        { pt: "PT Chandra Asri Pacific Tbk", code: "TPIA", info: "petrokimia terbesar di Indonesia" },
        { pt: "PT Barito Renewables Energy Tbk", code: "BREN", info: "panas bumi", products: ["Star Energy Geothermal"] },
        { pt: "PT Petrindo Jaya Kreasi Tbk", code: "CUAN", info: "tambang batu bara dan mineral" },
        { pt: "PT Petrosea Tbk", code: "PTRO", info: "jasa tambang" } ] }
    },
    {
      name: "Tanoto Family (RGE)",
      role: {"era": "1973–kini", "base": "Medan, lalu Singapura", "sector": "Pulp dan kertas, sawit, serat", "summary": "Sukanto Tanoto, anak imigran Fujian di Medan yang putus sekolah, mendirikan Raja Garuda Mas tahun 1973. Grup ini menjadi Royal Golden Eagle: APRIL (pulp), Asian Agri (sawit), Apical, Bracell, dan Sateri.", "how": ["Membangun di atas konsesi hutan yang dibagikan Orde Baru.", "Mengolah bahan mentah menjadi produk bernilai lebih: kayu menjadi pulp, kertas, dan serat viscose.", "Ekspansi ke luar negeri, termasuk Bracell di Brasil."], "end": "Masih berjalan. Asian Agri tersangkut perkara penggelapan pajak terbesar di Indonesia saat itu (2012).", "lesson": "Konsesi sumber daya alam memberi start cepat, tapi juga sorotan soal lingkungan, pajak, dan tata kelola."},
      tree: { ref: "Sukanto Tanoto", spouse: { name: "Tinah Bingei Tanoto" }, children: [ { name: "Imelda Tanoto", info: "putri sulung; MD RGE dan Pacific Eagle Asset Management" }, { name: "Andre Tanoto", info: "anak tertua; usaha makanan-minuman sendiri; penasihat Tanoto Foundation, private equity" }, { name: "Belinda Tanoto", info: "MD RGE" }, { name: "Anderson Tanoto", info: "MD RGE, disebut calon penerus" } ] },
      biz: { group: "Royal Golden Eagle (dulu Raja Garuda Mas)", companies: [
        { pt: "APRIL / PT Riau Andalan Pulp and Paper", info: "pulp dan kertas", products: ["PaperOne"] },
        { pt: "Asian Agri", info: "perkebunan sawit" },
        { pt: "Apical", info: "pengolahan minyak sawit" },
        { pt: "Bracell", info: "pulp, Brasil" },
        { pt: "Sateri", info: "serat viscose" },
        { pt: "PT Inti Indorayon Utama", info: "kini Toba Pulp Lestari", past: true },
        { pt: "Tanoto Foundation", info: "pendidikan" } ] }
    },
    {
      name: "Tanoesoedibjo Family (MNC)",
      role: {"era": "1989–kini", "base": "Surabaya, lalu Jakarta", "sector": "Pasar modal, media, keuangan", "summary": "Hary Tanoesoedibjo, anak pengusaha Surabaya yang belajar keuangan di Kanada, membangun Bhakti Investama dari perusahaan efek menjadi MNC Group: RCTI, MNCTV, GTV, iNews, keuangan, dan properti.", "how": ["Membeli perusahaan lewat pasar modal, termasuk aset media yang dulu milik Bimantara.", "Menggabungkan stasiun TV dalam satu grup.", "Memakai media sebagai panggung politik lewat Partai Perindo (2015)."], "end": "Masih berjalan.", "lesson": "Keahlian keuangan bisa dipakai untuk mengumpulkan aset yang dijual pemilik lama, terutama setelah krisis."},
      tree: { name: "Ahmad Tanoesoedibjo", info: "pengusaha, Surabaya", spouse: { name: "Liliek Yohana" }, children: [ { ref: "Hary Tanoesoedibjo", spouse: { name: "Liliana Tanaja", info: "menikah 1986" }, children: [ { name: "Angela Tanoesoedibjo", years: "l. 1987", info: "Ketua Umum Perindo", spouse: { name: "Michael Dharmajaya", info: "direktur MNC Land; menikah 2012" } }, { name: "Valencia Tanoesoedibjo", spouse: { name: "Kevin Sanjaya Sukamuljo", info: "atlet bulu tangkis" } }, { name: "Jessica Tanoesoedibjo" }, { name: "Clarissa Tanoesoedibjo" }, { name: "Warren Haryputra Tanoesoedibjo", info: "putra satu-satunya" } ] } ] },
      biz: { group: "MNC Group", companies: [
        { pt: "PT MNC Asia Holding Tbk", code: "BHIT", info: "induk, dulu Bhakti Investama" },
        { pt: "PT Media Nusantara Citra Tbk", code: "MNCN", info: "televisi", products: ["RCTI", "MNCTV", "GTV", "iNews", "RCTI+"] },
        { pt: "PT MNC Vision Networks Tbk", code: "IPTV", info: "TV berbayar dan streaming", products: ["Vision+", "MNC Vision"] },
        { pt: "PT MNC Kapital Indonesia Tbk", code: "BCAP", info: "keuangan", products: ["MNC Bank", "MNC Sekuritas"] },
        { pt: "PT MNC Land Tbk", code: "KPIG", info: "properti", products: ["Lido (MNC Lido City)"] } ] }
    },
    {
      name: "Tanjung Family (CT Corp)",
      role: {"era": "1987–kini", "base": "Jakarta", "sector": "Bank, media, ritel, hiburan", "summary": "Chairul Tanjung, anak wartawan di Jakarta, mulai berjualan buku dan fotokopi saat kuliah kedokteran gigi. Para Group (1987) menjadi CT Corp: Bank Mega, Trans TV, detik.com, CNN Indonesia, Transmart, dan Trans Studio.", "how": ["Membeli bank (Bank Mega) sebagai pusat keuangan grup.", "Masuk media saat Reformasi membuka izin siaran (Trans TV, 2001).", "Mengambil alih perusahaan asing yang kesulitan: Carrefour Indonesia (2012) menjadi Transmart."], "end": "Masih berjalan.", "lesson": "Membangun ekosistem: bank membiayai, media mempromosikan, ritel dan taman hiburan menjual ke penonton yang sama."},
      tree: { name: "A.G. Tanjung", spouse: { name: "Halimah" }, children: [
        { ref: "Chairul Tanjung", spouse: { name: "Anita Ratnasari Tanjung" }, children: [ { name: "Putri Indahsari Tanjung", info: "CEO Creativepreneur", spouse: { name: "Guinandra Jatikusumo", info: "menikah 20 Maret 2022" } }, { name: "Rahmat Dwiputra Tanjung" } ] } ] },
      biz: { group: "CT Corp (dulu Para Group)", companies: [
        { pt: "PT Bank Mega Tbk", code: "MEGA", info: "bank" },
        { pt: "PT Allo Bank Indonesia Tbk", code: "BBHI", info: "bank digital", products: ["Allo Bank"] },
        { pt: "PT Trans Media Corpora", info: "media", products: ["Trans TV", "Trans7", "CNN Indonesia", "CNBC Indonesia", "detikcom", "Haibunda"] },
        { pt: "PT Trans Retail Indonesia", info: "ritel", products: ["Transmart (dulu Carrefour)"] },
        { pt: "Trans Studio", info: "taman hiburan dan mal", products: ["Trans Studio Bandung", "Trans Studio Mall Bandung (dulu Bandung Supermall)", "Trans Studio Makassar"] } ] }
    },
    {
      name: "Panigoro Family (Medco)",
      role: {"era": "1980–kini", "base": "Bandung, lalu Jakarta", "sector": "Minyak dan gas, tambang, listrik", "summary": "Arifin Panigoro, insinyur listrik ITB, mendirikan Medco tahun 1980 saat minyak Indonesia dikuasai kontraktor asing dan Pertamina. Medco menjadi perusahaan migas swasta nasional terbesar, lalu masuk tembaga dan emas lewat Amman Mineral.", "how": ["Mulai dari jasa pengeboran, lalu memiliki ladang minyak sendiri.", "Membeli aset besar milik asing: tambang Batu Hijau lewat Amman Mineral.", "Masuk listrik, termasuk panas bumi."], "end": "Masih berjalan; Arifin wafat 2022, dan adiknya, Hilmi, memimpin Medco sejak 2015.", "lesson": "Pengusaha lokal bisa masuk sektor yang dikuasai asing kalau punya keahlian teknis, bukan hanya izin."},
      tree: { name: "Jusuf Panigoro", spouse: { name: "Soehanna" }, info: "11 anak", children: [
        { ref: "Arifin Panigoro", spouse: { name: "Raisis Kartiwa" }, children: [ { name: "Maera Panigoro" }, { name: "Yaser Raimi Panigoro" } ] }, { name: "Dedi Sjahrir Panigoro" }, { name: "Yani Yuhani Panigoro" },
        { name: "Hilmi Panigoro", years: "l. 4 Apr 1955", info: "lahir di Bandung; Presiden Direktur Medco sejak 2015" } ] },
      biz: { group: "Medco Group", companies: [
        { pt: "PT Medco Energi Internasional Tbk", code: "MEDC", info: "minyak dan gas" },
        { pt: "PT Amman Mineral Internasional Tbk", code: "AMMN", info: "tembaga dan emas, tambang Batu Hijau (bersama AP Investment)" },
        { pt: "Medco Power Indonesia", info: "listrik, termasuk panas bumi" } ] }
    },
    {
      name: "Djoko Susanto Family (Alfamart)",
      role: {"era": "1989–kini", "base": "Jakarta", "sector": "Ritel minimarket", "summary": "Djoko Susanto hanya sekolah sampai kelas 1 SD dan menjaga kios keluarga di Pasar Arjuna. Kemitraannya dengan Sampoerna melahirkan Alfa Toko Gudang Rabat (1989), yang berkembang menjadi Alfamart.", "how": ["Belajar distribusi sebagai mitra dagang Sampoerna.", "Beralih dari gudang rabat ke minimarket setelah krisis 1998 (1999).", "Membuka gerai dalam jumlah besar dan cepat di seluruh Indonesia."], "end": "Masih berjalan. Kemitraan dengan Sampoerna berakhir 2005, saat sahamnya ikut dijual ke Philip Morris.", "lesson": "Di ritel, skala adalah keunggulan: makin banyak gerai, makin murah ongkos per barang dan makin kuat posisi tawar ke pemasok."},
      tree: { ref: "Djoko Susanto", spouse: { name: "Tan Lie Tjen", info: "Liliana Tanuwijaya" }, children: [ { name: "Hanto Djoko Susanto" }, { name: "Rita Djoko Susanto" }, { name: "Feny Djoko Susanto", info: "Presiden Komisaris Alfamart" }, { name: "Budiyanto Djoko Susanto", info: "komisaris Alfamart" }, { name: "Harryanto Susanto" } ] },
      biz: { group: "Alfa Group", companies: [
        { pt: "PT Sumber Alfaria Trijaya Tbk", code: "AMRT", info: "minimarket", products: ["Alfamart", "Alfagift", "Dan+Dan", "Lawson"] },
        { pt: "PT Midi Utama Indonesia Tbk", code: "MIDI", info: "supermarket kecil", products: ["Alfamidi", "Alfa Express"] } ] }
    },
    {
      name: "Low Tuck Kwong Family (Bayan)",
      role: {"era": "Akhir abad ke-20–kini", "base": "Kalimantan Timur", "sector": "Batu bara", "summary": "Low Tuck Kwong lahir di Singapura, pindah ke Indonesia sebagai kontraktor pekerjaan tanah, dan menjadi WNI tahun 1992. Bayan Resources menjadi salah satu penambang batu bara paling menguntungkan di dunia dan sempat membuatnya orang terkaya Indonesia (2023).", "how": ["Dari kontraktor tambang menjadi pemilik tambang.", "Melantai di bursa saat harga batu bara mencapai rekor (2008).", "Memusatkan kepemilikan sehingga keuntungan besar mengalir ke keluarga."], "end": "Tahun 2026 ia menjual 30,25% saham Bayan ke perusahaan milik Haji Isam, lalu digantikan sebagai direktur utama pada November 2026. Ia tetap pemegang saham.", "lesson": "Kekayaan dari komoditas naik turun bersama harganya. Menjual sebagian di saat yang tepat adalah cara mengunci hasil."},
      tree: { ref: "Low Tuck Kwong", spouse: { name: "Dewi Kam" }, children: [ { name: "David Low Yi Ngo", info: "direksi Bayan (satu sumber)" }, { name: "Elaine Low", info: "menerima saham Bayan senilai sekitar 6,6 miliar dolar AS dari ayahnya (Agustus 2024); ikut menjual total 30,25% saham Bayan ke Jhonlin Baratama milik Haji Isam (2026)" } ] },
      biz: { group: "Bayan", companies: [
        { pt: "PT Bayan Resources Tbk", code: "BYAN", info: "batu bara, Kalimantan Timur; 30,25% dijual ke Haji Isam 2026" } ] }
    },
    {
      name: "Sugianto Kusuma Family (Agung Sedayu)",
      role: {"era": "Akhir abad ke-20–kini", "base": "Jakarta", "sector": "Properti", "summary": "Aguan (Sugianto Kusuma) membesarkan Agung Sedayu Group, pengembang Pantai Indah Kapuk dan Mall of Indonesia. Bersama Grup Salim ia mengembangkan PIK 2 di pesisir Tangerang.", "how": ["Membangun kawasan baru di pesisir utara Jakarta.", "Bermitra dengan grup besar lain (Salim) untuk proyek raksasa.", "Mendapat status Proyek Strategis Nasional untuk PIK 2 (2024), yang memudahkan pembebasan lahan dan perizinan."], "end": "Masih berjalan. Status PSN PIK 2 dicabut September 2025 setelah heboh pagar laut Tangerang.", "lesson": "Fasilitas dari pemerintah mempercepat proyek, tapi juga mengundang sorotan publik saat dampaknya terasa ke warga."},
      tree: { ref: "Aguan", spouse: { name: "Rebecca Halim", info: "Li Ping" }, children: [ { name: "Alexander Halim Kusuma", info: "putra sulung; Komut Erajaya" }, { name: "Richard Halim Kusuma", info: "direktur Agung Sedayu, komisaris PANI" }, { name: "Lareina Halim Kusuma" }, { name: "Luvena Katherine Halim" } ] },
      biz: { group: "Agung Sedayu Group", companies: [
        { pt: "PT Pantai Indah Kapuk Dua Tbk", code: "PANI", info: "properti", products: ["PIK 2"] },
        { pt: "Agung Sedayu Group", info: "properti", products: ["Pantai Indah Kapuk", "Mall of Indonesia"] } ] }
    },
    {
      name: "Tomy Winata (Artha Graha)",
      role: {"era": "1980-an–kini", "base": "Jakarta", "sector": "Bank, properti, konservasi", "summary": "Tomy Winata tumbuh dari keluarga sederhana di Pontianak dan memulai bisnis dari proyek-proyek untuk militer. Artha Graha kemudian merambah bank, properti, dan hotel, termasuk kawasan SCBD di Jakarta.", "how": ["Proyek untuk institusi besar sebagai modal awal.", "Mengembangkan lahan 45 hektare di koridor Sudirman menjadi SCBD (sejak 1987).", "Memiliki bank sendiri (Bank Artha Graha)."], "end": "Masih berjalan.", "lesson": "Lahan di lokasi yang tepat, dikembangkan sabar selama puluhan tahun, bisa menjadi aset paling berharga sebuah grup."},
      tree: { ref: "Tomy Winata", info: "lima anak", children: [ { name: "Andi Winata" }, { name: "Panji Winata" } ] },
      biz: { group: "Artha Graha Network", companies: [
        { pt: "PT Bank Artha Graha Internasional Tbk", code: "INPC", info: "bank" },
        { pt: "PT Danayasa Arthatama", info: "properti", products: ["SCBD"] },
        { pt: "Tambling Wildlife Nature Conservation", info: "konservasi di Lampung" } ] }
    },
    {
      name: "Setiawan Family (Kalbe)",
      role: {"era": "1966–kini", "base": "Jakarta", "sector": "Farmasi, distribusi, rumah sakit", "summary": "Boenjamin Setiawan, dokter dan farmakolog UI, mendirikan Kalbe Farma tahun 1966 bersama saudara-saudaranya, mulai dari garasi rumah, saat obat-obatan langka karena krisis devisa. Nama Kalbe berasal dari inisial Khouw Liep Boen dan Khouw Liep Bing.", "how": ["Keahlian ilmiah pendiri sebagai keunggulan.", "Membangun jaringan distribusi sendiri (Enseval) untuk menjangkau apotek di seluruh Indonesia.", "Masuk rumah sakit (Mitra Keluarga) dan riset (sel punca)."], "end": "Masih berjalan; Boenjamin wafat tahun 2023.", "lesson": "Kekurangan barang saat krisis adalah peluang bagi yang bisa memproduksinya di dalam negeri."},
      tree: { ref: "Boenjamin Setiawan", info: "anak ke-4 dari 6; KALBE dari inisial Khouw Liep Boen dan Khouw Liep Bing", spouse: { name: "Poppy Hadiman" }, children: [ { name: "Shinta Deviyanti Setiawan", info: "komisaris Mitra Keluarga" }, { name: "Sanadi Boenjamin", info: "komisaris Enseval" } ] },
      biz: { group: "Kalbe Group", companies: [
        { pt: "PT Kalbe Farma Tbk", code: "KLBF", info: "farmasi dan nutrisi", products: ["Promag", "Mixagrip", "Fatigon", "Extra Joss", "Prenagen", "Diabetasol", "Hydro Coco", "Woods"] },
        { pt: "PT Enseval Putera Megatrading Tbk", code: "EPMT", info: "distribusi farmasi dan konsumen" },
        { pt: "PT Mitra Keluarga Karyasehat Tbk", code: "MIKA", info: "rumah sakit, dimiliki keluarga pendiri Kalbe", products: ["RS Mitra Keluarga"] },
        { pt: "PT Bifarma Adiluhung", info: "biofarmasi" },
        { pt: "Stem Cell and Cancer Institute", info: "riset, dirintis Boenjamin" } ] }
    },
    {
      name: "Muljadi Family (Tempo Scan)",
      role: {"era": "Akhir abad ke-20–2025", "base": "Jakarta", "sector": "Hukum, farmasi, produk konsumen", "summary": "Kartini Muljadi, hakim lalu notaris dan pengacara terkemuka, memimpin Tempo Scan Group: Bodrex, Hemaviton, kosmetik Marina. Pada daftar Forbes 2019 ia perempuan dengan peringkat tertinggi di antara 50 orang terkaya Indonesia.", "how": ["Merek obat dan produk konsumen yang dikenal semua rumah tangga.", "Melantaikan Tempo Scan Pacific di bursa (1994).", "Karier hukum dan bisnis berjalan bersamaan."], "end": "Kartini Muljadi wafat Oktober 2025; Tempo Scan tetap berjalan.", "lesson": "Merek yang dipercaya konsumen selama puluhan tahun adalah aset yang sulit ditiru pesaing."},
      tree: { ref: "Kartini Muljadi" },
      biz: { group: "Tempo Scan Group", companies: [
        { pt: "PT Tempo Scan Pacific Tbk", code: "TSPC", info: "farmasi dan produk konsumen", products: ["Bodrex", "Hemaviton", "Marina", "My Baby", "Vidoran", "Bodrexin"] } ] }
    },
    {
      name: "Bob Hasan Family",
      role: {"era": "Orde Baru (1966–1998)", "base": "Semarang, Jakarta", "sector": "Kayu dan hutan", "summary": "Bob Hasan, anak angkat Jenderal Gatot Subroto, bersahabat dengan Soeharto sejak lama. Ia dijuluki raja hutan karena menguasai hak pengusahaan hutan yang sangat luas dan memimpin Apkindo, kartel kayu lapis era Orde Baru.", "how": ["Konsesi hutan dan kartel ekspor kayu lapis.", "Holding Nusamba yang ikut dimiliki yayasan Soeharto.", "Jabatan publik: Menteri Perindustrian dan Perdagangan di kabinet terakhir Soeharto (1998)."], "end": "Setelah Soeharto lengser, Bob Hasan divonis korupsi dana reboisasi (2001) dan dipenjara di Nusakambangan. Ia wafat tahun 2020.", "lesson": "Kekayaan yang dibangun dari kartel dan kedekatan politik bisa hilang bersama jatuhnya pelindungnya."},
      tree: { ref: "Bob Hasan", info: "anak angkat Jenderal Gatot Soebroto", spouse: { name: "Pertiwi Hasan" }, children: [ { name: "Siti Taskiyah" }, { name: "Mohamad Satya Permadi" }, { name: "Mohamad Prasandi Iqro" } ] },
      biz: { group: "Nusamba dan Kalimanis", companies: [
        { pt: "PT Nusamba", info: "holding yang ikut dimiliki yayasan Soeharto", past: true },
        { pt: "PT Kiani Kertas", info: "pulp", past: true },
        { pt: "Asosiasi Panel Kayu Indonesia (Apkindo)", info: "kartel kayu lapis era Orde Baru", past: true } ] }
    },
    {
      name: "Sariaatmadja Family (Emtek)",
      role: {"era": "1983–kini", "base": "Jakarta", "sector": "Media, teknologi, kesehatan", "summary": "Eddy Kusnadi Sariaatmadja memulai Emtek tahun 1983 sebagai distributor komputer Compaq. Emtek kemudian menguasai SCTV dan Indosiar, membangun Vidio, dan menjadi pemegang saham terbesar Bukalapak serta dompet digital DANA.", "how": ["Ikut setiap gelombang teknologi: komputer, televisi, lalu internet.", "Membeli stasiun TV yang sudah punya penonton.", "Berinvestasi di startup digital dan bermitra dengan Ant Group untuk DANA."], "end": "Masih berjalan.", "lesson": "Perusahaan bertahan lama kalau mau pindah ke medium baru sebelum medium lamanya surut."},
      tree: { ref: "Eddy Kusnadi Sariaatmadja", spouse: { name: "Sofi Wijaya" }, children: [ { name: "Alvin Sariaatmadja", years: "l. 1983", info: "Presiden Direktur Emtek" }, { name: "Adi Sariaatmadja" } ] },
      biz: { group: "Emtek Group", companies: [
        { pt: "PT Elang Mahkota Teknologi Tbk", code: "EMTK", info: "induk; media, teknologi, kesehatan" },
        { pt: "PT Surya Citra Media Tbk", code: "SCMA", info: "televisi dan streaming", products: ["SCTV", "Indosiar", "Vidio", "Moji"] },
        { pt: "PT Bukalapak.com Tbk", code: "BUKA", info: "e-commerce; Emtek pemegang saham terbesar", products: ["Bukalapak"] },
        { pt: "PT Espay Debit Indonesia Koe", info: "dompet digital, patungan dengan Ant Group", products: ["DANA"] },
        { pt: "PT Sarana Meditama Metropolitan Tbk", code: "SAME", info: "rumah sakit", products: ["Omni Hospitals"] } ] }
    },
    {
      name: "Atmadja Family (Mayora)",
      role: {"era": "1977–kini", "base": "Tangerang", "sector": "Makanan dan minuman", "summary": "Jogi Hendra Atmadja memulai produksi biskuit rumahan bersama keluarganya, lalu mendirikan PT Mayora Indah tahun 1977. Mayora kini punya banyak merek, dari Roma dan Kopiko sampai Torabika dan Le Minerale.", "how": ["Tumbuh bersama kelas menengah kota yang membeli makanan kemasan.", "Membangun banyak merek untuk banyak selera.", "Mengekspor ke banyak negara; Kopiko dikenal di luar negeri."], "end": "Masih berjalan.", "lesson": "Produk murah yang dibeli tiap hari, dijual dalam jumlah sangat besar, bisa membangun kekayaan sebesar industri berat."},
      tree: { ref: "Jogi Hendra Atmadja", children: [ { name: "Andra Sukrendra Atmadja", info: "direksi Mayora" }, { name: "Hendarta Atmadja", info: "direksi Mayora" }, { name: "Wardhana Atmadja", info: "direksi Mayora" } ] },
      biz: { group: "Mayora Group", companies: [
        { pt: "PT Mayora Indah Tbk", code: "MYOR", info: "makanan dan minuman", products: ["Roma", "Kopiko", "Danisa", "Beng-Beng", "Energen", "Torabika", "Le Minerale", "Teh Pucuk Harum", "Slai O'lai"] } ] }
    },
    {
      name: "Katuari & Sutanto Families (Wings)",
      role: {"era": "1948–kini", "base": "Surabaya", "sector": "Sabun, deterjen, makanan", "summary": "Johannes Ferdinand Katuari dan Harjo Sutanto mendirikan Fa Wings di Surabaya tahun 1948, berjualan sabun. Wings menjadi salah satu pesaing lokal terbesar Unilever, lalu masuk makanan dengan Mie Sedaap.", "how": ["Bersaing langsung dengan perusahaan multinasional di pasar yang sama.", "Dua keluarga pendiri menjaga kemitraan lintas generasi.", "Memakai jaringan distribusi sabun untuk meluncurkan produk makanan."], "end": "Masih berjalan; Eddy William Katuari memimpin Wings generasi berikutnya.", "lesson": "Pemain lokal bisa menang melawan raksasa asing kalau lebih paham harga dan selera pasar sendiri."},
      tree: { name: "Johannes Ferdinand Katuari", info: "pendiri Wings bersama Harjo Sutanto", children: [ { name: "Eddy William Katuari", info: "bos Wings, pemilik The Apurva Kempinski Bali" } ] },
      biz: { group: "Wings Group", companies: [
        { pt: "PT Wings Surya", info: "sabun, deterjen, produk rumah tangga", products: ["Ekonomi", "So Klin", "Daia", "Nuvo", "Giv", "Emeron", "Mama Lemon"] },
        { pt: "PT Prakarsa Alam Segar", info: "makanan dan minuman", products: ["Mie Sedaap", "Top Coffee", "Floridina", "Ale-Ale"] } ] }
    },
    {
      name: "Nursalim Family (Gajah Tunggal)",
      role: {"era": "1951–kini", "base": "Lampung, Jakarta, Singapura", "sector": "Ban, perbankan (dulu), ritel", "summary": "Sjamsul Nursalim, anak pedagang karet dari Lampung, membesarkan Gajah Tunggal, yang berawal dari ban sepeda dan becak tahun 1951, dan Bank Dagang Nasional Indonesia. BDNI menjadi salah satu penerima BLBI terbesar saat krisis 1998.", "how": ["Industri pengganti impor yang didorong pemerintah tahun 1950-an.", "Memiliki bank sendiri yang ikut membiayai grup.", "Menyimpan bisnis di luar negeri (Tuan Sing Holdings di Singapura)."], "end": "BDNI ditutup 1998. Sjamsul dan istrinya sempat menjadi tersangka KPK (2019); penyidikannya dihentikan tahun 2021. Gajah Tunggal tetap berjalan.", "lesson": "Bank yang dimiliki grup usaha cenderung meminjamkan ke grupnya sendiri. Saat krisis, risikonya ditanggung negara dan pembayar pajak."},
      tree: { ref: "Sjamsul Nursalim", spouse: { name: "Itjih Nursalim" }, children: [ { name: "Michelle Liem Mei Fung", info: "putri sulung; direktur Tuan Sing", spouse: { name: "David Lee Kay Tuan", info: "memimpin Tuan Sing sejak 2003" } }, { name: "Liem Mei Kim" }, { name: "Cherie Nursalim", info: "GITI Tire" }, { name: "William Nursalim", info: "putra bungsu; CEO Tuan Sing sejak 2008" } ] },
      biz: { group: "Gajah Tunggal Group", companies: [
        { pt: "PT Gajah Tunggal Tbk", code: "GJTL", info: "ban", products: ["GT Radial", "Zeneos", "IRC"] },
        { pt: "PT Bank Dagang Nasional Indonesia", info: "BDNI; ditutup 1998, utang BLBI", past: true },
        { pt: "Tuan Sing Holdings", info: "properti di Singapura, dipimpin anak dan menantu" },
        { pt: "PT Mitra Adiperkasa Tbk", code: "MAPI", info: "ritel gaya hidup, dikaitkan dengan keluarga Nursalim", products: ["Zara", "Starbucks Indonesia", "SOGO", "Sports Station"] } ] }
    },
    {
      name: "Rachmat Family (Triputra)",
      role: {"era": "1998–kini", "base": "Jakarta", "sector": "Sawit, karet, komponen otomotif, batu bara", "summary": "Theodore (TP) Rachmat, keponakan William Soeryadjaya, memimpin Astra selama 14 tahun (1984–1998). Setelah pensiun ia mendirikan Triputra Group bersama mantan rekan-rekannya di Astra dan ikut memiliki Adaro.", "how": ["Ilmu manajemen dari Astra dibawa ke grup sendiri.", "Membangun bersama tim lama yang sudah saling percaya.", "Masuk sektor komoditas: sawit, karet, dan batu bara lewat Adaro."], "end": "Masih berjalan.", "lesson": "Profesional yang berhasil membesarkan perusahaan orang lain sering menjadi pendiri grup yang sukses."},
      tree: { ref: "Theodore Rachmat", children: [ { name: "Christian Ariano Rachmat", info: "Wapresdir AlamTri (Adaro)" }, { name: "Arif Patrick Rachmat", info: "Triputra" }, { name: "Ayu Patricia Rachmat" } ] },
      biz: { group: "Triputra Group", companies: [
        { pt: "PT Triputra Agro Persada Tbk", code: "TAPG", info: "perkebunan sawit" },
        { pt: "PT Dharma Polimetal Tbk", code: "DRMA", info: "komponen otomotif" },
        { pt: "PT Kirana Megatara", info: "karet remah" } ] }
    },
    {
      name: "Murdaya Family",
      role: {"era": "Akhir abad ke-20–kini", "base": "Blitar, lalu Jakarta", "sector": "Elektronik, sepatu, properti, pameran", "summary": "Murdaya Poo, dari tukang koran asal Blitar, membangun Central Cipta Murdaya bersama istrinya, Siti Hartati, yang dinikahinya tahun 1971. Bisnisnya meliputi elektronik, sepatu Nike, JIExpo Kemayoran, dan Pondok Indah Mall.", "how": ["Pasangan suami-istri yang membangun grup bersama.", "Manufaktur untuk merek global.", "Properti yang menghasilkan sewa: JIExpo dan Pondok Indah Mall."], "end": "Masih berjalan; Murdaya Poo wafat April 2025.", "lesson": "Aset yang disewakan, seperti mal dan gedung pameran, memberi pemasukan stabil saat bisnis lain naik turun."},
      tree: { ref: "Murdaya Poo", spouse: { name: "Siti Hartati Murdaya", info: "menikah 1971" }, children: [ { name: "Prajna Murdaya" }, { name: "Metta Murdaya" }, { name: "Upekkha Murdaya" }, { name: "Karuna Murdaya" } ] },
      biz: { group: "Central Cipta Murdaya", companies: [
        { pt: "PT Jakarta International Expo", info: "pameran", products: ["JIExpo Kemayoran", "Jakarta Fair"] },
        { pt: "PT Metropolitan Kentjana Tbk", code: "MKPI", info: "properti; PIM 1 dibuka 1991, PIM 3 tahun 2021", products: ["Pondok Indah Mall", "Street Gallery", "Pondok Indah City Center"] },
        { pt: "PT Hardaya Inti Plantations", info: "sawit, Sulawesi Tengah" } ] }
    },
    {"name": "Tedja Family (Pakuwon)", "role": {"era": "1982–kini", "base": "Surabaya, lalu Jakarta", "sector": "Mal dan superblok", "summary": "Alexander Tedja memulai bisnisnya di film dan bioskop sejak 1972, lalu tahun 1982 mendirikan Pakuwon Jati untuk membangun Tunjungan Plaza di Surabaya. Pakuwon kemudian masuk Jakarta lewat Gandaria City dan Kota Kasablanka.", "how": ["Membangun superblok: mal di tengah, dikelilingi kantor, apartemen, dan hotel yang saling mendatangkan pengunjung.", "Menambah gedung secara bertahap di lokasi yang sama: Tunjungan Plaza tumbuh dari TP1 (1986) sampai TP6 (2017).", "Membeli proyek orang lain yang macet atau sudah jadi: Gandaria City (2007), Kota Kasablanka yang terbengkalai sejak krisis 1997, dan Hartono Mall Yogyakarta dan Solo (2020)."], "end": "Masih berjalan. Pakuwon Jati tercatat di bursa sejak 1989 dengan keluarga Tedja sebagai pemegang saham mayoritas.", "lesson": "Mal yang disewakan memberi pemasukan berulang tiap bulan, jadi pengembang yang sabar bisa terus menambah gedung dari arus kas sewa. Saat krisis, proyek orang lain yang macet bisa dibeli murah."}, "tree": {"name": "Alexander Tedja", "years": "l. 1945", "info": "pengusaha film dan bioskop sejak 1972 (PT ISAE Film, PT Menara Mitra Cinema), masuk properti 1982"}, "biz": {"group": "Pakuwon Group", "companies": [{"pt": "PT Pakuwon Jati Tbk", "code": "PWON", "info": "properti, didirikan 20 September 1982 di Surabaya", "products": ["Tunjungan Plaza", "Pakuwon Mall", "Gandaria City", "Kota Kasablanka", "Pakuwon City"]}, {"pt": "PT Pakuwon Permai", "info": "anak usaha pengelola mal", "products": ["Blok M Plaza", "Royal Plaza Surabaya", "Supermal Pakuwon Indah"]}]}},
    {"name": "Haliman Family (Agung Podomoro)", "role": {"era": "1969–kini", "base": "Jakarta", "sector": "Perumahan, apartemen, mal, superblok", "summary": "Anton Haliman mendirikan PT Indofica Housing, yang membangun perumahan Simprug mulai 1969 dan kawasan Sunter. Tahun 1986 kepemimpinan beralih ke Trihatma Kusuma Haliman, yang tahun 2004 mendirikan cikal bakal Agung Podomoro Land.", "how": ["Membangun superblok di tengah kota: Podomoro City (Central Park), Kalibata City, dan Thamrin City.", "Memakai lahan milik negara lewat kontrak bangun-guna-serah, seperti Senayan City di lahan Gelora Bung Karno.", "Menjual mal yang sudah jadi untuk mendapat uang tunai: 85% Central Park dijual Rp4,53 triliun tahun 2022."], "end": "Masih berjalan; Agung Podomoro Land tercatat di Bursa Efek Indonesia sejak November 2010.", "lesson": "Pengembang bisa memilih menyimpan mal untuk sewa jangka panjang atau menjualnya untuk modal proyek berikutnya. Menjual memberi uang sekarang, tapi melepas pemasukan sewa di masa depan."}, "tree": {"name": "Trihatma Kusuma Haliman", "info": "pendiri Agung Podomoro Land (2004); memimpin Indofica Housing sejak 1986, perusahaan yang didirikan Anton Haliman dan mulai membangun tahun 1969"}, "biz": {"group": "Agung Podomoro Group", "companies": [{"pt": "PT Agung Podomoro Land Tbk", "code": "APLN", "info": "properti; didirikan 30 Juli 2004 sebagai PT Tiara Metropolitan Jaya", "products": ["Senayan City", "Central Park", "Thamrin City", "Kalibata City", "Mangga Dua Square", "Emporium Pluit Mall"]}, {"pt": "PT Manggala Gelora Perkasa", "info": "pengelola Senayan City, kontrak BOT 50 tahun sejak 2005", "products": ["Senayan City"]}]}},
    {"name": "Nagaria Family (Summarecon)", "role": {"era": "1975–kini", "base": "Jakarta, lalu Serpong, Bekasi, Bandung", "sector": "Kota mandiri dan mal", "summary": "Soetjipto Nagaria, lulusan Teknik Kimia ITB 1964, bersama dua keluarga lain mengubah rawa-rawa di Kelapa Gading menjadi kawasan hunian mulai 1975, lalu membangun Mal Kelapa Gading di tengahnya.", "how": ["Membangun kota mandiri dulu, lalu mal di tengahnya sebagai pusat keramaian.", "Memperluas mal sedikit demi sedikit: Mal Kelapa Gading tumbuh dari 32.000 m² (1990) menjadi sekitar 150.000 m² (2010).", "Mengulang pola yang sama di lokasi baru: Serpong (bersama Grup Batik Keris, 1991), Bekasi, Bandung, Bogor, dan Makassar."], "end": "Masih berjalan; Summarecon Agung tercatat di Bursa Efek Jakarta dan Surabaya sejak 7 Mei 1990.", "lesson": "Mal menaikkan nilai rumah di sekitarnya, dan rumah di sekitarnya mendatangkan pengunjung ke mal. Pengembang yang memiliki keduanya menikmati kedua sisi."}, "tree": {"name": "Soetjipto Nagaria", "years": "l. 1940", "info": "Liong Sie Tjien; alumnus SMA Pa Hoa dan Teknik Kimia ITB; pendiri Summarecon 1975", "spouse": {"name": "Liliawati Rahardjo", "info": "aktif di Yayasan Buddha Tzu Chi"}}, "biz": {"group": "Summarecon", "companies": [{"pt": "PT Summarecon Agung Tbk", "code": "SMRA", "info": "kota mandiri dan mal, didirikan 26 November 1975", "products": ["Summarecon Kelapa Gading", "Mal Kelapa Gading", "Summarecon Mal Serpong", "Summarecon Mal Bekasi"]}]}},
    {"name": "Tjandra Family (Mulia)", "role": {"era": "1970-an–kini", "base": "Jakarta", "sector": "Konstruksi, properti, kaca dan keramik", "summary": "Tjandra Kusuma (Tjan Boen Hwa) mendirikan Mulialand awal 1970-an bersama tiga anaknya. Grup Mulia membangun gedung kantor, Hotel Mulia Senayan, dan Mal Taman Anggrek, mal terbesar di Asia Tenggara saat dibuka tahun 1996.", "how": ["Mulai dari konstruksi, lalu memiliki gedung yang dibangunnya sendiri untuk disewakan: Wisma Mulia, Wisma GKBI, Plaza 89.", "Menggandeng mitra yang dekat dengan kekuasaan: Mal Taman Anggrek adalah usaha patungan dengan perusahaan Peter Gontha dan Titiek Soeharto.", "Masuk manufaktur bahan bangunan lewat Mulia Industrindo (1986): kaca dan keramik."], "end": "Masih berjalan; menurut Wikipedia Indonesia grup ini memiliki 41 anak perusahaan di dalam dan luar negeri.", "lesson": "Pembangun yang juga memiliki gedungnya mendapat dua kali: untung konstruksi sekali di awal, lalu sewa bertahun-tahun."}, "tree": {"name": "Tjandra Kusuma", "info": "Tjan Boen Hwa; mendirikan Mulialand awal 1970-an bersama tiga anaknya", "children": [{"name": "Eka Tjandranegara"}, {"name": "Gunawan Tjandra"}, {"name": "Djoko Soegiarto Tjandra"}]}, "biz": {"group": "Grup Mulia", "companies": [{"pt": "PT Mulialand", "info": "konstruksi dan properti", "products": ["Hotel Mulia Senayan", "Mulia Resort Nusa Dua", "Wisma Mulia", "Wisma GKBI"]}, {"pt": "PT Mulia Intipelangi", "info": "pengembang dan pengelola mal", "products": ["Mal Taman Anggrek"]}, {"pt": "PT Mulia Industrindo Tbk", "info": "manufaktur, berdiri 5 November 1986", "products": ["Muliaglass", "Mulia Keramik"]}]}},
    {
      name: "Sondakh Family (Rajawali)",
      role: {"era": "1984–kini", "base": "Manado, lalu Jakarta", "sector": "Investasi, rokok (dulu), sawit, taksi", "summary": "Peter Sondakh mendirikan Rajawali tahun 1984 dan ikut mendirikan RCTI. Rajawali dikenal lihai membeli perusahaan yang terpuruk, membenahinya, lalu menjualnya dengan untung.", "how": ["Membeli murah perusahaan yang sedang bermasalah.", "Membenahi manajemennya.", "Menjual saat nilainya sudah naik, seperti Bentoel ke British American Tobacco (2009)."], "end": "Masih berjalan.", "lesson": "Investor tidak harus memegang perusahaan selamanya. Untung juga bisa datang dari membenahi lalu menjual."},
      tree: { ref: "Peter Sondakh", info: "empat anak" },
      biz: { group: "Rajawali Corpora", companies: [
        { pt: "PT Eagle High Plantations Tbk", code: "BWPT", info: "sawit" },
        { pt: "PT Express Transindo Utama Tbk", code: "TAXI", info: "taksi", products: ["Express"] },
        { pt: "PT Bentoel Internasional Investama", info: "rokok; dijual ke BAT 2009", past: true, products: ["Bentoel"] },
        { pt: "RCTI", info: "ikut didirikan 1989", past: true } ] }
    },
    {
      name: "Oei Family (Kian Gwan)",
      role: {"era": "1863–1961", "base": "Semarang", "sector": "Gula, candu, perdagangan", "summary": "Oei Tjie Sien mendirikan Kian Gwan di Semarang tahun 1863. Putranya, Oei Tiong Ham, memegang monopoli candu, membangun kerajaan gula, dan menjadikan Oei Tiong Ham Concern konglomerat pertama di Asia Tenggara; ia disebut orang terkaya di kawasan itu pada masanya.", "how": ["Monopoli candu dari pemerintah kolonial sebagai sumber uang awal.", "Menguasai rantai gula dari pabrik sampai ekspor; tahun 1911–1912 mengekspor sekitar 200 ribu ton.", "Bersaing langsung dengan perusahaan dagang Eropa."], "end": "Setelah Oei Tiong Ham wafat (1924) kekayaan terbagi ke banyak anak dari delapan istri. Tahun 1961 pemerintah Indonesia menyita OTHC; asetnya diteruskan BUMN Rajawali Nusantara Indonesia.", "lesson": "Kekayaan yang dibagi ke terlalu banyak ahli waris dan bergantung pada satu negara bisa hilang dalam satu keputusan politik."},
      tree: { name: "Oei Tjie Sien", info: "Pendiri Kian Gwan, Semarang 1863",
        children: [ { ref: "Oei Tiong Ham", info: "8 istri, sekitar 26 anak", spouse: { name: "Goei Bing Nio", info: "istri pertama" }, children: [ { name: "Oei Tjong-lan", info: "Gwendoline" }, { name: "Oei Hui-lan", info: "istri diplomat Tiongkok Wellington Koo" }, { name: "Oei Tjong Swan", info: "dari istri lain" }, { name: "Oei Tjong Hauw", info: "dari istri lain; pemimpin OTHC" } ] } ] },
      biz: { group: "Oei Tiong Ham Concern", companies: [
        { pt: "NV Handel Maatschappij Kian Gwan", info: "dagang gula, disita negara 1961", past: true },
        { pt: "PT Rajawali Nusantara Indonesia", info: "BUMN penerus aset OTHC; kini ID FOOD", products: ["Gula", "Kina", "Rajawali"] } ] }
    },
    {"name": "Rockefeller Family", "group": "dunia", "role": {"era": "1870–kini", "base": "Cleveland, lalu New York", "sector": "Minyak, bank, filantropi", "summary": "Standard Oil menguasai sekitar 90 persen pengilangan minyak Amerika sampai dipecah Mahkamah Agung pada 1911. Keluarga ini lalu menjadi contoh bagaimana harta monopoli diubah menjadi yayasan, universitas, dan pengaruh politik selama lima generasi.", "how": ["Efisiensi dan skala: kilang besar, potongan tarif rahasia dengan perusahaan kereta, dan membeli pesaing yang kalah.", "Trust dan holding untuk mengendalikan puluhan perusahaan lintas negara bagian.", "Setelah dipecah, saham pecahan Standard Oil justru naik dan Rockefeller makin kaya."], "end": "Harta dikunci dalam trust keluarga 1934 dan 1952 serta yayasan. Generasi ketiga menjadi Wakil Presiden, gubernur, dan bankir Chase Manhattan; generasi berikutnya malah melepas saham energi fosil.", "lesson": "Monopoli memang mendatangkan kekayaan, tapi juga undang-undang yang membatasinya. Filantropi besar dan pendidikan anak-anak menjaga nama dan pengaruh keluarga lebih lama daripada hartanya."}, "tree": {"name": "William Avery Rockefeller Sr.", "years": "1810–1906", "spouse": {"name": "Eliza Davison"}, "children": [{"ref": "John D. Rockefeller Sr.", "spouse": {"name": "Laura Spelman", "info": "nama Spelman College diambil darinya"}, "children": [{"ref": "John D. Rockefeller Jr.", "spouse": {"name": "Abby Aldrich", "info": "salah satu pendiri MoMA"}, "children": [{"name": "Abby Rockefeller", "years": "1903–1976"}, {"name": "John D. Rockefeller III", "years": "1906–1978", "info": "Lincoln Center"}, {"name": "Nelson Rockefeller", "years": "1908–1979", "info": "Gubernur New York; Wakil Presiden AS 1974–1977"}, {"name": "Laurance Rockefeller", "years": "1910–2004", "info": "pemodal ventura dan konservasionis"}, {"name": "Winthrop Rockefeller", "years": "1912–1973", "info": "Gubernur Arkansas"}, {"name": "David Rockefeller", "years": "1915–2017", "info": "pemimpin Chase Manhattan Bank"}]}]}, {"name": "William A. Rockefeller Jr.", "years": "1841–1922", "info": "ikut mendirikan Standard Oil"}]}, "biz": {"group": "Standard Oil dan warisannya", "companies": [{"pt": "Standard Oil", "info": "didirikan 1870, dipecah Mahkamah Agung AS 1911", "past": true, "products": ["kini ExxonMobil", "Chevron", "Marathon"]}, {"pt": "Chase Manhattan Bank", "info": "lama dikendalikan keluarga; kini bagian JPMorgan Chase", "past": true}, {"pt": "Rockefeller Foundation", "info": "New York, 1913"}, {"pt": "Universitas Chicago", "info": "didanai Rockefeller, 1890"}, {"pt": "Rockefeller Center", "info": "New York, dibangun Jr. 1930-an"}]}},
    {
      name: "Bonaparte Family",
      role: {"era": "1790-an–1870", "base": "Korsika, Paris, Belanda", "sector": "Kekuasaan politik dan militer", "summary": "Napoleon Bonaparte naik dari kekacauan Revolusi Prancis menjadi kaisar, lalu menempatkan saudara-saudaranya di takhta Eropa. Adiknya, Louis, menjadi Raja Belanda dan mengangkat Daendels sebagai Gubernur Jenderal Hindia Belanda. Keponakannya menjadi Kaisar Napoleon III.", "how": ["Kemenangan militer sebagai sumber kekuasaan.", "Membangun lembaga yang bertahan lama: Banque de France (1800), franc germinal (1803), dan Code Napoléon.", "Menempatkan keluarga di takhta negara taklukan."], "end": "Napoleon kalah di Waterloo (1815) dan wafat di pengasingan. Napoleon III jatuh tahun 1870 setelah kalah perang dari Prusia.", "lesson": "Penaklukan cepat runtuh, tapi lembaga yang dibangun bertahan: hukum perdata Indonesia masih berakar pada Code Napoléon."}, group: "dunia",
      tree: { name: "Carlo Buonaparte", years: "1746–1785",
        children: [ { ref: "Napoleon Bonaparte" },
          { name: "Louis Bonaparte", info: "Raja Belanda 1806–1810", children: [ { name: "Napoleon III", info: "Kaisar Prancis 1852–1870" } ] } ] }
    },
    {
      name: "Genghis Khan Family",
      role: {"era": "1206–1368", "base": "Stepa Mongolia, lalu Khanbaliq (Beijing)", "sector": "Penaklukan dan kekaisaran", "summary": "Temujin menyatukan suku-suku Mongol dan dinobatkan sebagai Genghis Khan tahun 1206. Cucunya, Kubilai Khan, mendirikan Dinasti Yuan, menjadikan uang kertas alat bayar utama, dan mengirim armada ke Jawa tahun 1293.", "how": ["Menyatukan suku-suku lewat aliansi dan penaklukan.", "Membangun kekaisaran daratan bersambung terbesar dalam sejarah.", "Memakai uang kertas (chao) untuk menyatukan ekonomi kekaisaran."], "end": "Kekaisaran terpecah di antara keturunannya. Di akhir Dinasti Yuan, uang yang terus dicetak untuk membiayai perang memicu inflasi; bersama banjir dan wabah, ini mendorong pemberontakan yang melahirkan Dinasti Ming.", "lesson": "Ekspedisi Kubilai ke Jawa malah dimanfaatkan Raden Wijaya untuk mendirikan Majapahit: kekuatan besar tidak selalu bisa mengendalikan hasilnya."}, group: "dunia",
      tree: { ref: "Genghis Khan",
        children: [ { name: "Tolui", info: "putra bungsu",
          children: [ { ref: "Kubilai Khan", info: "Pendiri Dinasti Yuan; mengirim pasukan ke Jawa 1292–1293" } ] } ] }
    },
    {
      name: "Rothschild Family",
      group: "dunia",
      role: {"era": "1760-an–kini", "base": "Frankfurt, lalu London, Paris, Wina, Napoli", "sector": "Perbankan internasional, obligasi negara", "summary": "Keluarga bankir yang mendominasi keuangan Eropa antara 1820-an dan 1870-an dan memiliki kekayaan pribadi terbesar di dunia abad ke-19. Mereka membiayai perang melawan Napoleon, pembelian saham Terusan Suez oleh Inggris, dan kereta api Eropa.", "how": ["Lima putra Mayer Amschel membuka bank di lima ibu kota, sehingga uang dan kabar bisa bergerak lintas negara lebih cepat daripada pemerintah.", "Spesialis menjual obligasi pemerintah kepada investor di negara lain.", "Pernikahan di dalam keluarga menjaga modal tetap utuh."], "end": "Dominasinya berakhir saat bank-bank saham gabungan yang lebih besar muncul. Kekayaan terbagi ke banyak keturunan; kini tersisa cabang Inggris dan Prancis (Rothschild & Co).", "lesson": "Jaringan dan informasi adalah keunggulan; dan keluarga yang terkenal kaya selalu menjadi sasaran teori konspirasi, padahal faktanya cukup menarik tanpa mitos."},
      tree: { ref: "Mayer Amschel Rothschild", spouse: { name: "Gutle Schnapper" },
        children: [
          { name: "Amschel Mayer von Rothschild", years: "1773–1855", info: "Cabang Frankfurt" },
          { name: "Salomon Mayer von Rothschild", years: "1774–1855", info: "Cabang Wina" },
          { ref: "Nathan Mayer Rothschild",
            children: [ { name: "Lionel de Rothschild", years: "1808–1879", info: "Meminjamkan £4 juta untuk saham Suez (1875); anggota parlemen Yahudi pertama di Inggris",
              children: [ { name: "Nathan 'Natty' Rothschild", years: "1840–1915", info: "Baron Rothschild pertama",
                children: [ { name: "Charles Rothschild", years: "1877–1923", info: "Bankir dan ahli serangga",
                  children: [ { name: "Victor Rothschild", years: "1910–1990", info: "Baron ke-3; ilmuwan dan penasihat pemerintah Inggris",
                    children: [ { name: "Jacob Rothschild", years: "1936–2024", info: "Baron ke-4; pendiri RIT Capital Partners",
                      children: [ { ref: "Nathaniel Rothschild" } ] } ] } ] } ] } ] } ] },
          { name: "Carl Mayer von Rothschild", years: "1788–1855", info: "Cabang Napoli" },
          { name: "James de Rothschild", years: "1792–1868", info: "Cabang Paris",
            children: [ { name: "Alphonse de Rothschild", years: "1827–1905", info: "Membiayai minyak Baku (Bnito) dan pinjaman ganti rugi perang Prancis 1871" } ] } ] },
      biz: { group: "Rothschild & Co", companies: [
        { pt: "Rothschild & Co", info: "bank penasihat keuangan, Paris dan London" },
        { pt: "Bnito", info: "minyak Baku, dijual ke Shell 1912", past: true },
        { pt: "Bumi plc", info: "kongsi Nathaniel dengan Bakrie 2010–2013", past: true } ] }
    },
    {"name": "Medici Family", "group": "dunia", "role": {"era": "1397–1737", "base": "Firenze, Italia", "sector": "Perbankan, lalu politik dan Gereja", "summary": "Bankir terbesar Eropa abad ke-15 dan bankir Paus. Mereka memakai uang untuk membeli kekuasaan: memimpin Firenze tanpa gelar raja, melahirkan empat Paus dan dua ratu Prancis, dan membiayai Renaisans dari Brunelleschi sampai Michelangelo.", "how": ["Jaringan cabang di kota-kota dagang utama, masing-masing kemitraan terpisah supaya rugi satu cabang tidak menular.", "Surat wesel dan pembukuan berpasangan: uang berpindah antarkota tanpa koin, dan bunga disamarkan sebagai selisih kurs.", "Mengelola keuangan Paus, nasabah terbesar dan paling stabil di Eropa."], "end": "Bank runtuh tahun 1494 karena pinjaman macet kepada raja dan bangsawan serta manajer cabang yang lemah. Keluarga bertahan sebagai penguasa Toskana sampai 1737, lalu punah; warisannya adalah seni di Uffizi.", "lesson": "Kekayaan yang dipinjamkan kepada pihak yang tidak bisa digugat (raja) sebenarnya bukan kekayaan; dan generasi yang lebih suka politik daripada bisnis lambat laun menghabiskan modal."}, "tree": {"name": "Giovanni di Bicci de' Medici", "years": "±1360–1429", "info": "Pendiri Bank Medici, 1397", "spouse": {"name": "Piccarda Bueri"}, "children": [{"ref": "Cosimo de' Medici", "spouse": {"name": "Contessina de' Bardi"}, "children": [{"name": "Piero di Cosimo de' Medici", "years": "1416–1469", "info": "'il Gottoso'; kolektor seni", "spouse": {"name": "Lucrezia Tornabuoni", "info": "penyair, penasihat Lorenzo"}, "children": [{"ref": "Lorenzo de' Medici", "spouse": {"name": "Clarice Orsini"}, "children": [{"name": "Piero di Lorenzo de' Medici", "info": "diusir dari Firenze 1494"}, {"name": "Giovanni de' Medici", "years": "1475–1521", "info": "Paus Leo X, 1513–1521"}]}, {"name": "Giuliano de' Medici", "years": "1453–1478", "info": "terbunuh dalam Konspirasi Pazzi", "children": [{"name": "Giulio de' Medici", "info": "Paus Klemens VII, 1523–1534"}]}]}]}, {"name": "Lorenzo il Vecchio", "info": "adik Cosimo; garis keturunannya melahirkan para Grand Duke Toskana mulai Cosimo I (1569)"}]}, "biz": {"group": "Banco dei Medici", "companies": [{"pt": "Bank Medici", "info": "Firenze, 1397–1494; bankir Paus", "past": true, "products": ["Cabang Roma", "Venesia", "Jenewa", "Bruges", "London", "Avignon"]}, {"pt": "Galeri Uffizi", "info": "koleksi Medici yang dikunci di Firenze lewat Pakta Keluarga 1737", "products": ["Botticelli", "Michelangelo", "Leonardo"]}]}},
    {"name": "Fugger Family", "group": "dunia", "role": {"era": "1367–1657 (sebagai perusahaan)", "base": "Augsburg, Jerman", "sector": "Tekstil, tambang, perbankan", "summary": "Menggantikan Medici sebagai bankir terbesar Eropa. Fugger nyaris memonopoli tembaga Eropa dan menjadi kreditor utama dinasti Habsburg: uang Fugger ikut mengangkat Maximilian I dan memenangkan pemilihan Karel V sebagai kaisar.", "how": ["Integrasi vertikal: dari menambang perak dan tembaga sampai melebur dan menjualnya ke Antwerpen dan Lisboa.", "Pinjaman kepada raja dibayar dengan hak tambang, bukan hanya janji.", "Pembukuan ketat dan jaringan agen yang mengirim kabar pasar dari seluruh Eropa."], "end": "Raja Spanyol Philip II gagal bayar tiga kali (1557, 1560, 1575) dan Fugger kehilangan sebagian besar kekayaannya. Perusahaan dibubarkan 1657; keluarga bertahan sebagai bangsawan dan tuan tanah, dan Fuggerei masih berdiri.", "lesson": "Kreditor terbesar seorang penguasa adalah pihak yang paling dirugikan saat penguasa itu gagal bayar. Diversifikasi debitur sama pentingnya dengan diversifikasi aset."}, "tree": {"name": "Hans Fugger", "info": "penenun; tiba di Augsburg 1367", "children": [{"name": "Jakob Fugger the Elder", "years": "1398–1469", "spouse": {"name": "Barbara Bäsinger", "info": "putri kepala percetakan uang"}, "children": [{"name": "Ulrich Fugger"}, {"name": "Georg Fugger", "children": [{"name": "Anton Fugger", "years": "1493–1560", "info": "penerus Jakob; bankir Karel V"}]}, {"ref": "Jakob Fugger"}]}]}, "biz": {"group": "Fugger von der Lilie", "companies": [{"pt": "Tambang tembaga Neusohl", "info": "kini Banská Bystrica, Slovakia; bersama Jan Thurzo, 1495", "past": true}, {"pt": "Tambang perak Tirol", "info": "Schwaz; dikembalikan ke Habsburg 1657", "past": true}, {"pt": "Fuggerei", "info": "perumahan sosial tertua yang masih dihuni; sewa 0,88 euro per tahun"}]}},
    {"name": "Mitsui Family", "group": "dunia", "role": {"era": "1673–kini (sebagai grup)", "base": "Edo (Tokyo), Jepang", "sector": "Dagang kain, bank, lalu konglomerat", "summary": "Dari satu toko kain di Edo menjadi bankir pemerintah Tokugawa, lalu salah satu zaibatsu terbesar Jepang modern. Mitsui menunjukkan bagaimana pedagang bisa menjadi pemodal industrialisasi sebuah negara.", "how": ["Inovasi ritel: jual tunai dengan harga pas, sesuatu yang baru di Jepang abad ke-17.", "Masuk ke penukaran uang dan menjadi agen keuangan pemerintah.", "Setelah Restorasi Meiji mendirikan bank swasta pertama Jepang (1876) dan merambah tambang, dagang, dan industri."], "end": "Zaibatsu dibubarkan pendudukan Amerika setelah 1945. Perusahaannya berkumpul lagi sebagai grup longgar tanpa kendali keluarga: Mitsui & Co., Mitsukoshi, SMBC.", "lesson": "Nama dan jaringan bisa bertahan lebih lama dari kendali keluarga; perusahaan yang dikelola profesional sering lebih awet daripada yang dipegang pewaris."}, "tree": {"name": "Mitsui Takatoshi", "years": "1622–1694", "info": "pendiri toko Echigoya di Edo (1673); belajar dagang dari ibunya, Shuhō"}, "biz": {"group": "Mitsui Group", "companies": [{"pt": "Mitsukoshi", "info": "dulu toko kain Echigoya; kini department store", "products": ["Nihonbashi"]}, {"pt": "Sumitomo Mitsui Banking Corporation", "info": "penerus Mitsui Bank (1876)"}, {"pt": "Mitsui & Co.", "info": "sogo shosha, perusahaan dagang umum"}]}},
    {"name": "Du Pont Family", "group": "dunia", "role": {"era": "1802–kini", "base": "Wilmington, Delaware, AS", "sector": "Mesiu, lalu kimia dan otomotif", "summary": "Dari pabrik mesiu menjadi raksasa kimia dunia. Keluarga du Pont memimpin perusahaan lebih dari satu abad, menemukan nilon dan Teflon, dan sempat mengendalikan General Motors.", "how": ["Riset sebagai mesin pertumbuhan: laboratorium DuPont melahirkan neoprena, nilon, dan banyak polimer.", "Memakai laba perang untuk berinvestasi di industri baru, termasuk saham besar General Motors.", "Kepemilikan keluarga yang terkonsentrasi di satu perusahaan selama beberapa generasi."], "end": "Keluarga lama-lama melepas kendali; DuPont bergabung dengan Dow (2017) lalu dipecah tiga. Kekayaan keluarga (diperkirakan 14,3 miliar dolar, 2016) terbagi ke lebih dari 3.500 kerabat.", "lesson": "Perusahaan yang bertahan dua abad biasanya berubah total isinya: dari mesiu ke nilon. Yang diwariskan bukan produk, melainkan kebiasaan berinovasi."}, "tree": {"name": "Pierre Samuel du Pont de Nemours", "years": "1739–1817", "info": "ekonom fisiokrat Prancis", "children": [{"ref": "Éleuthère Irénée du Pont", "children": [{"name": "Alfred V. du Pont", "children": [{"name": "Lammot du Pont", "children": [{"name": "Pierre S. du Pont", "years": "1870–1954", "info": "cicit E. I.; memimpin DuPont, lalu presiden General Motors"}]}]}]}]}, "biz": {"group": "DuPont", "companies": [{"pt": "E. I. du Pont de Nemours and Company", "info": "mesiu sejak 1802, kimia sejak abad ke-20; gabung dengan Dow 2017", "past": true, "products": ["Nilon", "Teflon", "Kevlar", "Neoprena"]}, {"pt": "General Motors", "info": "saham besar keluarga du Pont pada 1920-an", "past": true}]}},
    {"name": "Krupp Family", "group": "dunia", "role": {"era": "1587–1999 (sebagai keluarga pemilik)", "base": "Essen, Jerman", "sector": "Baja dan persenjataan", "summary": "Pabrik baja yang menjadi pemasok senjata Prusia dan Kekaisaran Jerman, lalu Nazi. Krupp mewakili hubungan erat antara industri berat dan negara: makmur saat perang, dan ikut diadili setelahnya.", "how": ["Keunggulan teknik baja tuang yang awalnya dikuasai Inggris.", "Pelanggan utama adalah negara, sehingga pesanan meriam terjamin.", "Perusahaan diwariskan utuh kepada satu ahli waris, termasuk kepada Bertha Krupp pada 1902."], "end": "Alfried Krupp dihukum di Nuremberg (1948) karena kerja paksa, dibebaskan 1951. Setelah wafatnya, perusahaan diserahkan ke yayasan; tahun 1999 bergabung dengan Thyssen menjadi ThyssenKrupp.", "lesson": "Bisnis yang bergantung pada satu pelanggan, apalagi negara yang berperang, ikut menanggung dosa dan nasib pelanggannya."}, "tree": {"name": "Friedrich Krupp", "years": "1787–1826", "info": "pendiri pabrik baja tuang di Essen, 1811", "children": [{"ref": "Alfred Krupp", "spouse": {"name": "Bertha Eichhoff"}, "children": [{"name": "Friedrich Alfred 'Fritz' Krupp", "years": "1854–1902", "spouse": {"name": "Margarethe 'Magda' von Ende"}, "children": [{"name": "Bertha Krupp", "years": "1886–1957", "info": "mewarisi perusahaan saat remaja", "spouse": {"name": "Gustav Krupp von Bohlen und Halbach"}, "children": [{"name": "Alfried Krupp von Bohlen und Halbach", "years": "1907–1967", "info": "dihukum di Nuremberg 1948; yayasannya kini pemegang saham terbesar ThyssenKrupp"}]}]}]}]}, "biz": {"group": "Krupp", "companies": [{"pt": "Fried. Krupp AG", "info": "baja, meriam, kapal; Essen", "past": true}, {"pt": "ThyssenKrupp AG", "info": "gabungan Thyssen dan Krupp sejak 1999", "products": ["Baja", "Lift", "Kapal selam"]}, {"pt": "Villa Hügel", "info": "rumah keluarga di Essen yang dirancang Alfred Krupp"}]}},
    {"name": "Wallenberg Family", "group": "dunia", "role": {"era": "1856–kini", "base": "Stockholm, Swedia", "sector": "Bank, lalu holding industri", "summary": "Dinasti yang membiayai industrialisasi Swedia dan masih mengendalikan sebagian besar industri besarnya lewat Investor AB. Pada 1970-an perusahaan mereka mempekerjakan sekitar 40 persen tenaga kerja industri Swedia.", "how": ["Bank sebagai pusat: memberi kredit, lalu mengambil saham perusahaan yang dibiayai.", "Saham dengan hak suara berbeda memungkinkan kendali dengan modal relatif kecil.", "Yayasan keluarga (Knut and Alice Wallenberg Foundation) memegang saham dan mendanai riset."], "end": "Masih bertahan sampai generasi kelima. Kuncinya, ahli waris dididik dan diseleksi; tidak semua keturunan otomatis memimpin. Motto keluarga: 'esse non videri', menjadi, bukan terlihat.", "lesson": "Dinasti bisa bertahan bila kepemilikan dikunci di yayasan dan pemimpinnya dipilih karena mampu, bukan karena urutan lahir."}, "tree": {"ref": "André Oscar Wallenberg", "children": [{"name": "Knut Agathon Wallenberg", "years": "1853–1938", "info": "bankir dan Menteri Luar Negeri Swedia; pendiri yayasan Knut and Alice Wallenberg"}, {"name": "Marcus Wallenberg Sr.", "years": "1864–1943", "children": [{"name": "Jacob Wallenberg", "years": "1892–1980"}, {"name": "Marcus Wallenberg Jr.", "years": "1899–1982"}]}, {"name": "Gustaf Wallenberg", "info": "diplomat", "children": [{"name": "Raoul Wallenberg", "info": "cucu Gustaf; diplomat yang menyelamatkan puluhan ribu Yahudi di Budapest tahun 1944, lalu hilang dalam tahanan Soviet"}]}]}, "biz": {"group": "Investor AB", "companies": [{"pt": "Investor AB", "info": "holding keluarga sejak 1916", "products": ["Ericsson", "ABB", "Atlas Copco", "AstraZeneca", "EQT"]}, {"pt": "SEB", "info": "penerus Stockholms Enskilda Bank (1856)"}]}},
    {"name": "Vanderbilt Family", "group": "dunia", "role": {"era": "1810-an–1950-an", "base": "New York, AS", "sector": "Kapal uap dan rel kereta", "summary": "Keluarga terkaya Amerika di Gilded Age. Cornelius Vanderbilt menguasai jalur kapal lalu rel kereta New York; keturunannya membangun rumah-rumah megah di Fifth Avenue, Newport, dan Biltmore.", "how": ["Perang harga brutal sampai pesaing menyerah atau membayar supaya ia pergi.", "Konsolidasi jalur kereta menjadi satu jaringan (New York Central).", "Lobi dan manipulasi politik, sehingga ia dijuluki robber baron."], "end": "Hampir seluruh harta diwariskan ke satu putra, lalu dibagi-bagi dan dihabiskan untuk gaya hidup. Dalam beberapa dekade sepuluh rumah megah Fifth Avenue dirobohkan; tidak ada keturunan yang masuk daftar orang terkaya.", "lesson": "Contoh klasik pepatah 'dari kemeja lengan pendek kembali ke kemeja lengan pendek dalam tiga generasi': harta tanpa mesin penghasil dan disiplin cepat menguap."}, "tree": {"ref": "Cornelius Vanderbilt", "spouse": {"name": "Sophia Johnson"}, "children": [{"name": "William Henry Vanderbilt", "years": "1821–1885", "info": "orang terkaya Amerika sampai wafat", "children": [{"name": "Cornelius Vanderbilt II", "years": "1843–1899", "children": [{"name": "Reginald Vanderbilt", "years": "1880–1925", "children": [{"name": "Gloria Vanderbilt", "years": "1924–2019", "info": "perancang busana", "children": [{"name": "Anderson Cooper", "info": "jurnalis"}]}]}]}, {"name": "William Kissam Vanderbilt", "years": "1849–1920"}, {"name": "George Washington Vanderbilt II", "years": "1862–1914", "info": "membangun Biltmore di North Carolina"}]}]}, "biz": {"group": "Vanderbilt", "companies": [{"pt": "New York Central Railroad", "info": "jalur kereta utama New York", "past": true}, {"pt": "Grand Central", "info": "stasiun yang dibangun Commodore, 1871"}, {"pt": "Vanderbilt University", "info": "Nashville, 1873"}]}},
    {"name": "Morgan Family", "group": "dunia", "role": {"era": "1850-an–1940-an", "base": "New York dan London", "sector": "Investment banking", "summary": "House of Morgan adalah bankir paling berpengaruh di Amerika menjelang abad ke-20. J. P. Morgan menyatukan rel kereta, listrik, dan baja lewat merger, dan dua kali menjadi 'bank sentral swasta' sebelum The Fed berdiri.", "how": ["Menjual saham dan obligasi Amerika kepada investor Eropa lewat jaringan London ayahnya, Junius.", "Reorganisasi perusahaan bangkrut lalu menempatkan orangnya di dewan direksi ('Morganization').", "Merger raksasa: General Electric (1892) dan US Steel (1901)."], "end": "Kekuasaan Morgan saat Panik 1907 justru meyakinkan Amerika butuh bank sentral (The Fed, 1913). Glass–Steagall memaksa banknya dipecah (1935) menjadi J.P. Morgan dan Morgan Stanley; keluarganya tidak lagi mengendalikan keduanya.", "lesson": "Ketika satu orang terlalu penting bagi stabilitas sistem, sistemnya akan membuat aturan supaya tidak bergantung pada orang itu lagi."}, "tree": {"name": "Junius Spencer Morgan", "years": "1813–1890", "info": "bankir di London", "children": [{"ref": "J. P. Morgan", "spouse": {"name": "Frances Louisa Tracy"}, "children": [{"name": "J. P. 'Jack' Morgan Jr.", "years": "1867–1943", "info": "memimpin bank saat Perang Dunia I", "children": [{"name": "Henry Sturgis Morgan", "years": "1900–1982", "info": "ikut mendirikan Morgan Stanley, 1935"}]}]}]}, "biz": {"group": "House of Morgan", "companies": [{"pt": "J.P. Morgan & Co.", "info": "kini JPMorgan Chase setelah merger dengan Chase Manhattan, 2000", "products": ["JPMorgan Chase"]}, {"pt": "Morgan Stanley", "info": "investment bank, dipisah 1935"}, {"pt": "US Steel", "info": "merger 1901; kini milik Nippon Steel", "past": true}, {"pt": "General Electric", "info": "merger yang didanai Morgan, 1892", "past": true}]}},
    {"name": "Mellon Family", "group": "dunia", "role": {"era": "1869–kini", "base": "Pittsburgh, AS", "sector": "Bank dan modal industri", "summary": "Bank keluarga Mellon menjadi pemodal awal perusahaan aluminium, minyak, dan baja di Pittsburgh. Andrew Mellon kemudian menjadi Menteri Keuangan Amerika selama boom 1920-an dan pendiri National Gallery of Art.", "how": ["Bank yang tidak sekadar meminjamkan tetapi ikut memiliki saham perusahaan muda, mirip venture capital awal.", "Taruhan pada teknologi baru: proses aluminium (Alcoa) dan minyak Texas (Gulf Oil)."], "end": "Bank keluarga melebur menjadi BNY Mellon. Harta keluarga banyak dialirkan ke museum, universitas (Carnegie Mellon), dan yayasan.", "lesson": "Modal yang sabar di perusahaan teknologi baru bisa jauh lebih menguntungkan daripada sekadar bunga pinjaman."}, "tree": {"name": "Thomas Mellon", "years": "1813–1908", "info": "hakim; pendiri T. Mellon & Sons, 1869", "children": [{"name": "Richard B. Mellon", "info": "bankir, adik Andrew"}, {"ref": "Andrew Mellon", "children": [{"name": "Ailsa Mellon Bruce", "years": "1901–1969"}, {"name": "Paul Mellon", "years": "1907–1999", "info": "kolektor dan dermawan seni"}]}]}, "biz": {"group": "Mellon", "companies": [{"pt": "Mellon Bank", "info": "kini BNY Mellon", "past": true}, {"pt": "Alcoa", "info": "aluminium; keluarga Mellon pemodal awal dan pemilik utama"}, {"pt": "Gulf Oil", "info": "bergabung dengan Chevron 1985", "past": true}]}},
    {"name": "Tata Family", "group": "dunia", "role": {"era": "1868–kini", "base": "Bombay (Mumbai), India", "sector": "Tekstil, baja, lalu konglomerat", "summary": "Membangun industri berat India saat masih dijajah Inggris: baja, listrik, maskapai, dan institut sains. Grup Tata unik karena sekitar dua pertiga saham induknya dimiliki yayasan amal keluarga.", "how": ["Membangun apa yang dibutuhkan negara: baja, listrik, hotel kelas dunia, maskapai.", "Modal dari investor India sendiri ketika bank Inggris enggan.", "Yayasan memegang mayoritas saham, sehingga laba ikut membiayai pendidikan dan kesehatan."], "end": "Masih bertahan dan tumbuh: membeli Tetley, Corus, dan Jaguar Land Rover, serta membeli kembali Air India (2022). Kepemimpinan beberapa kali dipegang orang di luar garis keturunan langsung.", "lesson": "Kekayaan yang diikat pada misi dan dikelola yayasan bisa bertahan lebih dari satu abad tanpa pecah di antara ahli waris."}, "tree": {"name": "Nusserwanji Tata", "info": "pedagang pertama di keluarga pendeta Parsi", "children": [{"ref": "Jamsetji Tata", "spouse": {"name": "Hirabai Daboo"}, "children": [{"name": "Dorabji Tata", "years": "1859–1932", "info": "ketua kedua; mewujudkan Tata Steel", "spouse": {"name": "Meherbai Tata"}}, {"name": "Ratanji Tata", "years": "1871–1918", "info": "dermawan, pelopor studi kemiskinan", "spouse": {"name": "Navajbai Tata"}, "children": [{"name": "Naval Tata", "years": "1904–1989", "info": "anak angkat", "children": [{"name": "Ratan Tata", "years": "1937–2024", "info": "ketua Tata Sons 1991–2012"}]}]}]}]}, "biz": {"group": "Tata Group", "companies": [{"pt": "Tata Sons", "info": "induk grup; sekitar 66% dimiliki Tata Trusts"}, {"pt": "Tata Steel", "info": "Jamshedpur, 1907"}, {"pt": "Tata Motors", "info": "pemilik Jaguar Land Rover sejak 2008", "products": ["Jaguar", "Land Rover"]}, {"pt": "Indian Hotels Company", "products": ["Taj Mahal Palace, Mumbai"]}, {"pt": "Air India", "info": "didirikan JRD Tata 1932, dinasionalisasi 1953, kembali ke Tata 2022"}]}},
    {"name": "Ford Family", "group": "dunia", "role": {"era": "1903–kini", "base": "Detroit dan Dearborn, Michigan, AS", "sector": "Otomotif", "summary": "Henry Ford membuat mobil menjadi barang massal lewat Model T, ban berjalan, dan upah tinggi. Keluarganya masih memegang kendali Ford lebih dari seabad kemudian.", "how": ["Produksi massal dan standarisasi: satu model, satu warna, harga turun tiap tahun.", "Upah lima dolar sehari menekan pergantian buruh dan menciptakan pembeli.", "Saham kelas B memberi keluarga 40 persen hak suara walau kepemilikannya kecil."], "end": "Masih mengendalikan perusahaan. Henry Ford sendiri terlalu lama bertahan dengan Model T dan disalip General Motors yang menawarkan banyak model.", "lesson": "Inovasi yang menang hari ini bisa menjadi kebiasaan yang menghambat besok; pendiri yang tak mau berubah bisa merugikan perusahaannya sendiri."}, "tree": {"ref": "Henry Ford", "spouse": {"name": "Clara Bryant"}, "children": [{"name": "Edsel Ford", "years": "1893–1943", "info": "presiden Ford", "children": [{"name": "Henry Ford II", "years": "1917–1987", "info": "memimpin Ford setelah Perang Dunia II"}, {"name": "William Clay Ford Sr.", "years": "1925–2014", "children": [{"name": "William Clay Ford Jr.", "info": "ketua eksekutif Ford"}]}]}]}, "biz": {"group": "Ford", "companies": [{"pt": "Ford Motor Company", "info": "Dearborn; keluarga memegang saham kelas B", "products": ["Ford", "Lincoln"]}]}}
  ]
};

// judul lama → judul baru, supaya bintang, catatan, dan link lama tetap mengarah ke kejadian yang sama
window.TIMELINE.renamed = {
  "Gelembung tulip pecah di Belanda": "Tulip mania pecah di Belanda",
  "Gelembung South Sea pecah": "South Sea Bubble pecah",
  "Crash Wall Street dan awal Depresi Besar": "Crash Wall Street dan awal Great Depression",
  "Gelembung ekonomi Jepang pecah": "Bubble ekonomi Jepang pecah",
  "Gelembung dot-com pecah": "Dot-com bubble pecah",
  "Gelembung Mississippi John Law pecah": "Mississippi Bubble John Law pecah",
  "Bogle meluncurkan reksa dana indeks pertama": "Bogle meluncurkan index fund pertama",
  "Templeton merekrut Mark Mobius untuk pasar berkembang": "Templeton merekrut Mark Mobius untuk emerging market",
  "IMF: kredit privat tembus 2 triliun dolar": "IMF: private credit tembus 2 triliun dolar",
  "ARD, firma modal ventura pertama, berdiri": "ARD, firma venture capital pertama, berdiri",
  "CBOE membuka perdagangan opsi saham": "CBOE membuka perdagangan stock options",
  "JOBS Act membuka urun dana saham": "JOBS Act membuka crowdfunding saham"
};
