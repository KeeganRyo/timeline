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
    [lintang, bujur, "nama tempat"]. Lokasi yang ditulis Claude masih draf, silakan dikoreksi.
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
      name: "Alexander Agung", region: "eropa", field: "politik",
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
      name: "Julius Caesar", region: "eropa", field: "politik",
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
      name: "Genghis Khan", region: "asia", field: "politik",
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
      name: "Napoleon Bonaparte", region: "eropa", field: "politik",
      born: "1769-08-15", died: "1821-05-05",
      facts: [
        "Lahir di Korsika, setahun setelah pulau itu diserahkan Genoa kepada Prancis.",
        "Code Napoléon (1804) menjadi dasar hukum perdata Belanda, dan lewat Belanda juga dasar KUH Perdata Indonesia.",
        "Daendels, pembangun Jalan Raya Pos Anyer–Panarukan, diangkat menjadi Gubernur Jenderal (1808) oleh adik Napoleon, Raja Louis dari Belanda."
      ],
      death: [
        "Wafat dalam pengasingan di Pulau Saint Helena, Samudra Atlantik selatan."
      ]
    },
    {
      name: "John D. Rockefeller Sr.", region: "amerika", field: "bisnis",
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
      name: "John D. Rockefeller Jr.", region: "amerika", field: "bisnis",
      born: "1874-01-29", died: "1960-05-11",
      facts: [
        "Anak laki-laki satu-satunya Rockefeller Sr.",
        "Membangun Rockefeller Center di New York pada masa Depresi Besar tahun 1930-an."
      ],
      death: [
        "Menyumbangkan tanah di Manhattan senilai US$8,5 juta yang kini menjadi markas besar PBB."
      ]
    },
    {
      name: "Adolf Hitler", region: "eropa", field: "politik",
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
      name: "Mao Zedong", region: "asia", field: "politik",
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
      name: "Sudono Salim", aka: "Liem Sioe Liong", region: "indonesia", field: "bisnis",
      born: "1916-07-16", died: "2012-06-10",
      note: "Sumber berbeda-beda soal tanggal lahirnya.",
      facts: [
        "Lahir di Fuqing, Fujian, lalu merantau ke Kudus, Jawa Tengah, sekitar tahun 1938.",
        "Mendirikan Salim Group: Indofood, Bogasari, Indocement, dan dulu juga pemilik BCA.",
        "Dekat dengan Soeharto sejak masa revolusi, saat ia memasok kebutuhan Divisi Diponegoro."
      ],
      death: ["Wafat di Singapura."]
    },
    {
      name: "Eka Tjipta Widjaja", aka: "Oei Ek Tjhong", region: "indonesia", field: "bisnis",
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
      name: "Soeharto", region: "indonesia", field: "politik",
      born: "1921-06-08", died: "2008-01-27",
      facts: [
        "Lahir di Kemusuk, Yogyakarta.",
        "Presiden Indonesia terlama, menjabat 1967–1998, dan dijuluki Bapak Pembangunan.",
        "Di masanya Indonesia swasembada beras (1984) dan mendapat penghargaan FAO tahun 1985."
      ],
      death: ["Wafat di Jakarta dan dimakamkan di Astana Giribangun, Karanganyar."]
    },
    {
      name: "Lee Kuan Yew", region: "asia", field: "politik",
      born: "1923-09-16", died: "2015-03-23",
      facts: [
        "Perdana Menteri pertama Singapura, menjabat 31 tahun (1959–1990).",
        "Lulusan hukum Universitas Cambridge dengan predikat double first."
      ],
      death: ["Wafat beberapa bulan sebelum Singapura merayakan 50 tahun kemerdekaan (SG50)."]
    },
    {
      name: "Michael Hartono", aka: "Oei Hwie Siang", region: "indonesia", field: "bisnis",
      born: "1939-10-02", died: "2026-03-19",
      facts: [
        "Bersama adiknya, Budi, memimpin Djarum dan menjadi pemegang saham pengendali BCA.",
        "Bersama Budi, bertahun-tahun tercatat sebagai orang terkaya di Indonesia versi Forbes.",
        "Meraih medali perunggu cabang bridge di Asian Games 2018 Jakarta, di usia 79 tahun."
      ],
      death: [],
      note: "Tanggal wafat dari catatan Notion; belum diverifikasi."
    },
    {
      name: "Budi Hartono", aka: "Oei Hwie Tjhong", region: "indonesia", field: "bisnis",
      born: "1941-04-28",
      facts: [
        "Djarum didirikan ayahnya, Oei Wie Gwan, di Kudus tahun 1951; setelah pabriknya terbakar dan sang ayah wafat (1963), Budi dan Michael membangunnya kembali.",
        "Grup Djarum juga memiliki Polytron dan klub bulu tangkis PB Djarum."
      ]
    },
    {
      name: "Prajogo Pangestu", aka: "Phang Djoen Phen", region: "indonesia", field: "bisnis",
      born: "1944-05-13",
      facts: [
        "Lahir di Kalimantan Barat dan pernah menjadi sopir angkot sebelum terjun ke bisnis kayu.",
        "Pendiri Barito Pacific, yang kini menaungi Chandra Asri (petrokimia) dan Barito Renewables."
      ]
    },
    {
      name: "Putera Sampoerna", region: "indonesia", field: "bisnis",
      born: "1947-10-13",
      facts: [
        "Generasi ketiga keluarga Sampoerna; HM Sampoerna didirikan kakeknya, Liem Seeng Tee, di Surabaya tahun 1913.",
        "Tahun 2005 menjual saham mayoritas Sampoerna ke Philip Morris International, salah satu akuisisi terbesar di Indonesia saat itu."
      ]
    },
    {
      name: "Low Tuck Kwong", region: "indonesia", field: "bisnis",
      born: "1948-04-17",
      facts: [
        "Lahir di Singapura dan menjadi WNI tahun 1992.",
        "Pendiri Bayan Resources, perusahaan batu bara di Kalimantan Timur; sempat menjadi orang terkaya di Indonesia pada 2023."
      ]
    },
    {
      name: "Anthony Salim", region: "indonesia", field: "bisnis",
      born: "1949-10-25",
      facts: [
        "Putra Sudono Salim yang meneruskan kepemimpinan Salim Group.",
        "Setelah krisis 1998, keluarga Salim menyerahkan BCA dan banyak aset lain kepada negara untuk melunasi utang BLBI; Anthony lalu membangun ulang grupnya lewat Indofood dan First Pacific."
      ]
    },
    {
      name: "Aguan", aka: "Sugianto Kusuma", region: "indonesia", field: "bisnis",
      born: "1951-01-10",
      note: "Tanggal lahir dari catatan Notion.",
      facts: [
        "Pendiri Agung Sedayu Group, pengembang properti besar di Jakarta.",
        "Bersama Salim Group mengembangkan kawasan Pantai Indah Kapuk 2 (PIK 2)."
      ]
    },
    {
      name: "Prabowo Subianto", region: "indonesia", field: "politik",
      born: "1951-10-17",
      facts: [
        "Putra ekonom Sumitro Djojohadikusumo dan kakak Hashim Djojohadikusumo.",
        "Pernah menjadi menantu Soeharto setelah menikah dengan Titiek Soeharto tahun 1983.",
        "Dilantik sebagai Presiden ke-8 Republik Indonesia pada 20 Oktober 2024."
      ]
    },
    {
      name: "Hashim Djojohadikusumo", region: "indonesia", field: "bisnis",
      born: "1954-06-05",
      facts: [
        "Adik Prabowo dan pemilik Arsari Group.",
        "Ikut mendirikan Partai Gerindra tahun 2008."
      ]
    },
    {
      name: "Tomy Winata", aka: "Oe Suat Hong", region: "indonesia", field: "bisnis",
      born: "1958-07-23",
      facts: [
        "Lahir di Pontianak, Kalimantan Barat.",
        "Pendiri Artha Graha Group, yang dikenal lewat Bank Artha Graha dan kawasan SCBD di Jakarta."
      ]
    },
    {
      name: "Mum", region: "indonesia", field: "pribadi", personal: true, checked: true,
      born: "1979-04-23",
      facts: []
    }
  ],

  events: [
    {
      title: "Achilles dan Perang Troya", region: "eropa", field: "perang",
      date: "-1250", end: "-1180", approx: true,
      note: "Kisah legenda; tahunnya perkiraan para sejarawan.",
      facts: [
        "Kisahnya ditulis Homer dalam Iliad sekitar abad ke-8 SM, ratusan tahun setelah perang itu terjadi.",
        "Situs kota Troya diyakini berada di Hisarlik, Turki, dan mulai digali Heinrich Schliemann tahun 1870.",
        "Cerita bahwa titik lemah Achilles ada di tumitnya tidak ada di Iliad; cerita itu baru muncul berabad-abad kemudian."
      ]
    },
    {
      title: "Berdirinya Majapahit", region: "indonesia", field: "politik",
      date: "1293-11-10",
      note: "Tanggal tradisional penobatan Raden Wijaya.",
      facts: [
        "Raden Wijaya memanfaatkan pasukan Mongol kiriman Kubilai Khan, cucu Genghis Khan, untuk mengalahkan Jayakatwang, lalu berbalik mengusir pasukan Mongol itu.",
        "Namanya diambil dari buah maja yang terasa pahit.",
        "Mencapai puncak kejayaan di bawah Hayam Wuruk dan Mahapatih Gajah Mada, pengucap Sumpah Palapa."
      ]
    },
    {
      title: "Singapura merdeka", region: "asia", field: "politik",
      date: "1965-08-09",
      facts: [
        "Singapura bergabung dengan Malaysia tahun 1963, lalu dikeluarkan dua tahun kemudian.",
        "Lee Kuan Yew menangis dalam siaran televisi saat mengumumkan pemisahan itu."
      ]
    },
    {
      title: "Gerakan 30 September (G30S/PKI)", region: "indonesia", field: "politik",
      date: "1965-09-30",
      facts: [
        "Pada malam 30 September menuju 1 Oktober, enam jenderal dan Lettu Pierre Tendean diculik dan dibunuh; jasad mereka ditemukan di Lubang Buaya.",
        "Soeharto, yang saat itu menjabat Panglima Kostrad, mengambil alih kendali keamanan.",
        "Peristiwa ini disusul pembunuhan massal 1965–1966 terhadap orang-orang yang dituduh komunis, dengan korban diperkirakan ratusan ribu jiwa."
      ]
    },
    {
      title: "Supersemar", region: "indonesia", field: "politik",
      date: "1966-03-11",
      facts: [
        "Surat Perintah Sebelas Maret dari Presiden Sukarno memberi Soeharto wewenang memulihkan keamanan.",
        "Sehari kemudian Soeharto memakainya untuk membubarkan PKI.",
        "Naskah aslinya tidak pernah ditemukan; Arsip Nasional menyimpan beberapa versi yang isinya berbeda."
      ]
    },
    {
      title: "Soeharto dilantik sebagai Pejabat Presiden", region: "indonesia", field: "politik",
      date: "1967-03-12",
      facts: [
        "Sidang Istimewa MPRS mencabut kekuasaan Sukarno dan mengangkat Soeharto sebagai Pejabat Presiden."
      ]
    },
    {
      title: "Soeharto dilantik sebagai Presiden penuh", region: "indonesia", field: "politik",
      date: "1968-03-27",
      facts: [
        "Setelah ini Soeharto dipilih kembali oleh MPR enam kali berturut-turut, hingga tahun 1998."
      ]
    },
    {
      title: "Soeharto lengser", region: "indonesia", field: "politik",
      date: "1998-05-21",
      facts: [
        "Mundur setelah lebih dari 30 tahun berkuasa, di tengah krisis moneter dan Kerusuhan Mei 1998.",
        "Rupiah anjlok dari sekitar Rp2.400 per dolar AS pada pertengahan 1997 menjadi di atas Rp16.000 pada pertengahan 1998.",
        "Wakil Presiden B.J. Habibie dilantik menjadi presiden pada hari yang sama."
      ]
    }
  ],

  places: {
    "Alexander Agung lahir": [40.755, 22.524, "Pella, Makedonia"],
    "Alexander Agung wafat": [32.536, 44.421, "Babilonia, kini Irak"],
    "Julius Caesar lahir": [41.893, 12.483, "Roma"],
    "Julius Caesar wafat": [41.8955, 12.4768, "Teater Pompeius, Roma"],
    "Genghis Khan lahir": [48.9, 110.9, "Sekitar Sungai Onon, Mongolia"],
    "Genghis Khan wafat": [38.47, 106.27, "Wilayah Xia Barat, kini Ningxia"],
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

  collections: [
    { title: "Orde Baru", desc: "Dari malam 30 September sampai lengsernya Soeharto, dan orang-orang di sekitarnya.",
      people: ["Soeharto", "Prabowo Subianto", "Sudono Salim"],
      events: ["Gerakan 30 September (G30S/PKI)", "Supersemar", "Soeharto dilantik sebagai Pejabat Presiden", "Soeharto dilantik sebagai Presiden penuh", "Soeharto lengser"] },
    { title: "Taipan Indonesia", desc: "Para pendiri dan pewaris kerajaan bisnis terbesar di Indonesia.",
      match: { field: "bisnis", region: "indonesia" } },
    { title: "Penakluk dunia", desc: "Empat orang yang membangun kekaisaran raksasa lewat perang.",
      people: ["Alexander Agung", "Julius Caesar", "Genghis Khan", "Napoleon Bonaparte"] },
    { title: "Asia abad ke-20", desc: "Pemimpin yang membentuk Asia modern, dari Beijing sampai Singapura.",
      people: ["Mao Zedong", "Lee Kuan Yew", "Soeharto"], events: ["Singapura merdeka"] },
    { title: "Dinasti keluarga", desc: "Kekayaan dan kekuasaan yang diwariskan dari orang tua ke anak.",
      people: ["John D. Rockefeller Sr.", "John D. Rockefeller Jr.", "Michael Hartono", "Budi Hartono", "Sudono Salim", "Anthony Salim", "Putera Sampoerna", "Prabowo Subianto", "Hashim Djojohadikusumo"] }
  ],

  families: [
    {
      name: "Keluarga Soeharto",
      tree: { ref: "Soeharto", spouse: { name: "Tien Soeharto", years: "1923–1996", info: "Siti Hartinah" },
        children: [ { name: "Titiek Soeharto", years: "l. 1959", info: "Siti Hediati Hariyadi, salah satu dari enam anak", spouse: { ref: "Prabowo Subianto" } } ] }
    },
    {
      name: "Keluarga Djojohadikusumo",
      tree: { name: "Sumitro Djojohadikusumo", years: "1917–2001", info: "Ekonom, menteri di era Sukarno dan Soeharto",
        children: [ { ref: "Prabowo Subianto", spouse: { name: "Titiek Soeharto", info: "putri Soeharto" } }, { ref: "Hashim Djojohadikusumo" } ] }
    },
    {
      name: "Keluarga Hartono (Djarum)",
      tree: { name: "Oei Wie Gwan", years: "w. 1963", info: "Pendiri Djarum di Kudus, 1951",
        children: [ { ref: "Michael Hartono" }, { ref: "Budi Hartono" } ] }
    },
    {
      name: "Keluarga Salim",
      tree: { ref: "Sudono Salim", children: [ { ref: "Anthony Salim" } ] }
    },
    {
      name: "Keluarga Sampoerna",
      tree: { name: "Liem Seeng Tee", info: "Pendiri HM Sampoerna, Surabaya 1913",
        children: [ { name: "Aga Sampoerna", info: "Liem Swie Ling", children: [ { ref: "Putera Sampoerna" } ] } ] }
    },
    {
      name: "Keluarga Rockefeller",
      tree: { ref: "John D. Rockefeller Sr.", children: [ { ref: "John D. Rockefeller Jr." } ] }
    },
    {
      name: "Keluarga Bonaparte",
      tree: { name: "Carlo Buonaparte", years: "1746–1785",
        children: [ { ref: "Napoleon Bonaparte" },
          { name: "Louis Bonaparte", info: "Raja Belanda 1806–1810", children: [ { name: "Napoleon III", info: "Kaisar Prancis 1852–1870" } ] } ] }
    },
    {
      name: "Keluarga Genghis Khan",
      tree: { ref: "Genghis Khan",
        children: [ { name: "Tolui", info: "putra bungsu",
          children: [ { name: "Kubilai Khan", info: "Pendiri Dinasti Yuan; mengirim pasukan ke Jawa 1292–1293" } ] } ] }
    }
  ]
};
