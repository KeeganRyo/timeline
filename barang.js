// Price Stories: satu barang, satu cerita. Harganya dibayangkan 100 koin, lalu dilihat koinnya jatuh ke siapa.
// Tiap cerita empat langkah: tebak dulu, lihat pembagiannya, siapa yang kena kalau harganya naik, satu soal.
// g = gambar barangnya (gambar.js). Semua teks "Indonesia¦English". raw = angka asli dari sumber (total dan bagiannya); scripts/qa/check-data.mjs memeriksa koinnya cocok.
// Peran (warna koin sama di semua cerita): buat = yang menanam atau mengerjakan, kirim, olah = bahan dan pabrik, jual = toko, pajak, untung.
window.BARANG = [
  {
    id: "kopi", icon: "coffee", g: "kopi", title: "Sebungkus kopi¦A bag of coffee", hook: "Petaninya dapat berapa?¦How much does the farmer get?",
    guess: {
      q: "Kamu beli sebungkus kopi seharga 100 koin. Berapa koin yang sampai ke petaninya?¦You buy a bag of coffee for 100 coins. How many coins reach the farmer?¦hmm",
      opts: ["Sekitar 21 koin¦About 21 coins", "Sekitar 50 koin¦About 50 coins", "Sekitar 80 koin¦About 80 coins"],
      why: "Petani dapat sekitar 21 koin. Sisanya ke mana?¦The farmer gets about 21 coins. Where does the rest go?"
    },
    split: {
      say: "Uang kopimu dibagi ke banyak orang. Petani, penyangrai, toko, dan negara, semuanya dapat bagian.¦Your coffee money is shared. The farmer, the roaster, the shop, and the government each get a part.¦hi",
      rows: [
        ["buat", "sprout", "Petani¦Farmers", "menanam dan memetik kopi¦grow and pick the coffee", 21, 2.05],
        ["kirim", "ship", "Pengumpul dan pengirim¦Collectors and shippers", "membawa biji kopi ke negara lain¦carry the beans to other countries", 7, .65],
        ["olah", "flame", "Penyangrai dan merek¦Roasters and brands", "memanggang biji sampai wangi, lalu membungkusnya¦roast the beans, then pack them", 21, 2],
        ["jual", "store", "Toko¦Shops", "tempat, pegawai, dan untung toko¦space, staff, and the shop's profit", 22, 2.18],
        ["pajak", "landmark", "Pajak¦Taxes", "uang untuk negara. Di Jerman, kopi punya pajak khusus¦money for the government. Germany has a special coffee tax", 29, 2.83]
      ],
      raw: 9.71, note: "Rata-rata sebungkus kopi di toko Jerman, 2021.¦The average bag of coffee in German shops, 2021."
    },
    hit: {
      title: "Kalau harga kopi naik¦When coffee gets expensive",
      say: "Cuaca buruk di Brasil bisa sampai ke cangkir kopimu. Jalannya panjang, jadi naiknya belakangan.¦Bad weather in Brazil can reach your coffee cup. It's a long road, so the price goes up later.¦hmm",
      s: [
        ["sun", "Tahun 2024, cuaca kering merusak panen kopi di Brasil.¦In 2024, dry weather hurt the coffee harvest in Brazil."],
        ["trending-up", "Biji kopi jadi langka, dan harganya di dunia naik tajam.¦Beans became scarce, and world prices jumped.", "key"],
        ["store", "Penyangrai dan toko harus membayar lebih mahal.¦Roasters and shops had to pay more."],
        ["users", "Beberapa bulan kemudian, pembeli ikut membayar lebih. Petani yang gagal panen malah tidak punya kopi untuk dijual.¦Months later, shoppers paid more too. Farmers who lost their harvest had no coffee to sell.", "bad"]
      ]
    },
    check: {
      t: "tf", a: false,
      q: "Kalau harga biji kopi naik dua kali lipat, harga sebungkus kopi pasti ikut naik dua kali lipat.¦If the price of coffee beans doubles, the price of a bag of coffee must double too.",
      why: "Biji kopinya cuma sekitar 28 dari 100 koin. Biaya sangrai, toko, dan sebagian pajaknya tidak ikut naik dua kali lipat.¦The beans are only about 28 of the 100 coins. Roasting, the shop, and part of the tax don't double with them."
    },
    core: "Harga satu barang dibagi ke banyak orang. Bahannya cuma sebagian.¦The price of one thing is shared by many people. The raw material is only a part.",
    ev: ["Tanam Paksa (Cultuurstelsel) dimulai", "Max Havelaar terbit"],
    src: [["BASIC, The Grounds for Sharing (2024)", "https://www.solidaridadnetwork.org/wp-content/uploads/2024/08/The-Grounds-for-Sharing-A-study-of-value-distribution-in-the-coffee-industry-6Aug2024-FINAL.pdf"],
      ["FAO, 2025", "https://www.fao.org/newsroom/detail/adverse-climatic-conditions-drive-coffee-prices-to-highest-level-in-years/en"]]
  },
  {
    id: "cokelat", icon: "candy", g: "permen", title: "Sebatang cokelat¦A chocolate bar", hook: "Siapa yang dapat paling sedikit?¦Who gets the least?",
    guess: {
      q: "Cokelatmu seharga 100 koin. Menurutmu, siapa yang dapat paling sedikit?¦Your chocolate bar costs 100 coins. Who do you think gets the least?¦hmm",
      opts: ["Petani kakao¦Cocoa farmers", "Pabrik cokelat¦The chocolate factory", "Toko¦The shop"],
      why: "Petani kakao cuma dapat sekitar 7 koin. Kakao itu buah yang bijinya jadi cokelat.¦Cocoa farmers get only about 7 coins. Cocoa is the fruit whose beans become chocolate."
    },
    split: {
      say: "Yang menanam dapat paling sedikit. Yang membuat dan menjual cokelatnya dapat paling banyak.¦The people who grow it get the least. The people who make and sell the chocolate get the most.¦oops",
      rows: [
        ["buat", "sprout", "Petani kakao¦Cocoa farmers", "menanam buah yang bijinya jadi cokelat¦grow the fruit whose beans become chocolate", 7, .64],
        ["kirim", "ship", "Pengirim dan penggiling¦Shippers and grinders", "membawa biji kakao, lalu menggilingnya¦carry the beans, then grind them", 12, 1.03],
        ["bahan", "milk", "Susu dan gula¦Milk and sugar", "dan bahan lainnya¦and the other ingredients", 15, 1.32],
        ["olah", "factory", "Pabrik dan merek¦Factories and brands", "membuat, membungkus, dan mengiklankan¦make it, wrap it, and advertise it", 27, 2.39],
        ["jual", "store", "Toko dan pajak¦Shops and tax", "untuk toko, pegawainya, dan negara¦for the shop, its staff, and the government", 39, 3.37]
      ],
      raw: 8.75, note: "Rata-rata cokelat susu batangan di Prancis, 2018.¦The average milk chocolate bar in France, 2018."
    },
    hit: {
      title: "Kalau panen kakao gagal¦When the cocoa harvest fails",
      say: "Kadang harganya tetap, tapi batangnya mengecil. Itu juga naik harga, cuma nggak kelihatan.¦Sometimes the price stays the same, but the bar gets smaller. That's a price rise too, just hidden.¦hmm",
      s: [
        ["cloud-rain", "Cuaca buruk dan penyakit pohon merusak panen kakao di Afrika Barat.¦Bad weather and tree disease hurt the cocoa harvest in West Africa."],
        ["trending-up", "Akhir 2024, harga kakao dunia mencapai rekor tertinggi.¦In late 2024, world cocoa prices hit a record high.", "key"],
        ["candy", "Beberapa pabrik menaikkan harga. Yang lain mengecilkan cokelatnya.¦Some makers raised prices. Others made their bars smaller."],
        ["users", "Uangmu sama, tapi cokelat yang kamu dapat lebih sedikit.¦You pay the same, but you get less chocolate.", "bad"]
      ]
    },
    check: {
      t: "pick",
      q: "Harga cokelatnya tetap, tapi batangnya jadi lebih kecil. Apa artinya?¦The bar costs the same, but it's smaller now. What does that mean?",
      opts: ["Cokelatnya jadi lebih mahal¦The chocolate got more expensive", "Cokelatnya jadi lebih murah¦The chocolate got cheaper", "Tidak ada yang berubah¦Nothing changed"],
      why: "Dengan uang yang sama, kamu dapat lebih sedikit. Itu sama saja dengan harga naik.¦You get less for the same money. That's the same as a higher price."
    },
    core: "Yang membuat dan menjual sering dapat lebih banyak daripada yang menanam.¦The people who make and sell a thing often get more than the people who grow it.",
    ev: ["Berkshire membeli See's Candies"],
    src: [["FAO & BASIC, 2020", "https://www.eurococoa.com/wp-content/uploads/Comparative-study-on-the-distribution-of-the-value-in-the-European-chocolate-chains-Full-report.pdf"],
      ["Al Jazeera, 2025", "https://www.aljazeera.com/news/2025/4/21/bitter-easter-truth-why-has-chocolate-become-so-expensive"],
      ["University of Edinburgh", "https://impact.ed.ac.uk/opinion/theres-more-to-the-rising-cost-of-chocolate-than-the-price-of-cocoa/"]]
  },
  {
    id: "beras", icon: "wheat", g: "beras", title: "Sekilo beras¦A kilo of rice", hook: "Kenapa beda dari kopi dan cokelat?¦Why is it so different from coffee and chocolate?",
    guess: {
      q: "Sekilo beras di toko harganya 100 koin. Waktu baru selesai digiling, harganya berapa?¦A kilo of rice costs 100 coins in the shop. How much did it cost right after milling?¦hmm",
      opts: ["Sekitar 91 koin¦About 91 coins", "Sekitar 50 koin¦About 50 coins", "Sekitar 20 koin¦About 20 coins"],
      why: "Sudah sekitar 91 koin. Digiling artinya kulit padinya dikupas. Sesudah itu beras tidak banyak diolah lagi.¦Already about 91 coins. Milling means taking the husks off. After that, not much more is done to rice."
    },
    split: {
      say: "Petani menjual padi, lalu penggilingan mengupasnya jadi beras. Di sini, sebagian besar harganya sudah ada.¦Farmers sell their grain, and a mill takes off the husks. By then, most of the price is already set.¦hi",
      rows: [
        ["buat", "wheat", "Petani dan penggilingan¦Farmers and mills", "menanam padi, lalu mengupasnya jadi beras¦grow the grain, then turn it into rice", 91, 14365],
        ["kirim", "truck", "Pedagang besar¦Wholesalers", "membeli banyak, lalu mengirimnya ke toko¦buy a lot, then deliver it to shops", 4, 629],
        ["jual", "store", "Toko dan warung¦Shops and stalls", "menjualnya ke kamu¦sell it to you", 5, 771]
      ],
      raw: 15765, note: "Rata-rata di Indonesia, Oktober 2026: Rp15.765 per kilo.¦The average in Indonesia, October 2026: Rp15,765 per kilo."
    },
    hit: {
      title: "Kalau harga beras naik¦When rice gets expensive",
      say: "Semua orang makan nasi. Tapi yang uangnya sedikit paling terasa, karena kebanyakan uangnya untuk makan.¦Everyone eats rice. But people with little money feel it most, because most of it goes to food.¦hmm",
      s: [
        ["trending-up", "Harga beras naik di pasar.¦Rice prices go up at the market.", "key"],
        ["house", "Keluarga miskin kena paling dulu. Dari kebutuhan paling dasar mereka, sekitar seperlima sampai seperempatnya untuk beras.¦Poor families feel it first. Of their most basic needs, about a fifth to a quarter is rice."],
        ["utensils", "Supaya cukup, mereka mengurangi lauk atau belanja lain.¦To get by, they cut back on side dishes or other things.", "bad"],
        ["wheat", "Petani yang menjual padi bisa dapat lebih. Tapi mereka juga makan nasi.¦Farmers who sell grain may earn more. But they eat rice too."]
      ]
    },
    check: {
      t: "pick",
      q: "Harga beras naik. Keluarga mana yang paling berat?¦Rice prices go up. Which family struggles the most?",
      opts: ["Yang uangnya pas-pasan¦The one with barely enough money", "Yang uangnya banyak¦The one with lots of money", "Semuanya sama beratnya¦All of them equally"],
      why: "Makin sedikit uangnya, makin besar bagiannya yang habis untuk makan.¦The less money a family has, the bigger the share that goes to food."
    },
    core: "Naiknya sama, beratnya beda. Yang uangnya sedikit paling kena.¦The price rise is the same, but the weight isn't. People with little money feel it most.",
    ev: ["Indonesia swasembada beras", "Pasar beras Dojima memperdagangkan beras masa depan"],
    src: [["Katadata & BPS, 2026", "https://katadata.co.id/finansial/makro/6ae8313498ff9/bps-catat-harga-beras-eceran-masih-naik-rerata-rp-15765-per-kg"],
      ["BPS, 2026", "https://www.bps.go.id/id/pressrelease/2026/08/05/2594/persentase-penduduk-miskin-maret-2026-turun-menjadi-8-07-persen-.html"]]
  },
  {
    id: "bensin", icon: "fuel", g: "fuel", title: "Seliter bensin¦A liter of fuel", hook: "Kenapa yang lain ikut naik?¦Why does everything else go up too?",
    guess: {
      q: "Seliter bensin harganya 100 koin. Berapa koin yang jadi pajak?¦A liter of fuel costs 100 coins. How many of those coins are tax?¦hmm",
      opts: ["Sekitar 14 koin¦About 14 coins", "Sekitar 50 koin¦About 50 coins", "Tidak ada¦None"],
      why: "Sekitar 14 koin jadi pajak, yaitu uang untuk negara dan daerah.¦About 14 coins are tax, which is money for the country and the region."
    },
    split: {
      say: "Sebagian besar untuk minyaknya dan yang mengantarnya sampai ke pompa. Sisanya pajak.¦Most of it pays for the oil and for getting it to the pump. The rest is tax.¦hi",
      rows: [
        ["olah", "droplets", "Dari minyak sampai pompa¦From oil to pump", "minyak mentah, pabrik yang mengolahnya, kapal, truk, pompa, dan untungnya¦crude oil, the plant that refines it, ships, trucks, pumps, and the profit", 86, 13750],
        ["pajak", "landmark", "Pajak¦Tax", "uang untuk negara dan daerah¦money for the country and the region", 14, 2200]
      ],
      raw: 15950, note: "Pertamax di Jakarta, Agustus 2026: Rp15.950 per liter. Dihitung Wizi dari harga dan tarif pajaknya.¦Pertamax in Jakarta, August 2026: Rp15,950 per liter. Worked out by Wizi from the price and the tax rates."
    },
    hit: {
      title: "Kalau harga bensin naik¦When fuel gets expensive",
      say: "Kamu nggak punya motor? Tetap kena. Sayur, beras, dan paketmu semuanya naik truk.¦No car? You still feel it. Your vegetables, rice, and packages all ride on trucks.¦oops",
      s: [
        ["fuel", "September 2022, Pertalite naik dari Rp7.650 ke Rp10.000. Solar, bahan bakar truk, ikut naik.¦In September 2022, Indonesia's cheapest gasoline went from Rp7,650 to Rp10,000 a liter. Diesel, the fuel for trucks, went up too.", "key"],
        ["truck", "Ongkos truk, bus, dan ojek ikut naik.¦Trucks, buses, and motorbike taxis cost more too."],
        ["shopping-cart", "Setahun itu, harga barang-barang naik hampir 6 persen.¦That year, prices in general went up by almost 6 percent.", "bad"],
        ["hand-coins", "Pemerintah membagikan bantuan uang untuk keluarga miskin.¦The government gave cash to poor families.", "good"]
      ]
    },
    check: {
      t: "tf", a: false,
      q: "Orang yang tidak punya kendaraan tidak kena kalau harga bahan bakar naik.¦People without a vehicle aren't affected when fuel gets expensive.",
      why: "Barang yang mereka beli diantar truk, dan ongkos truknya ikut naik.¦The things they buy come by truck, and trucking costs go up too."
    },
    core: "Bahan bakar ikut di dalam harga hampir semua barang.¦Fuel is hidden inside the price of almost everything.",
    ev: ["Harga BBM subsidi naik 2022", "Harga BBM naik 2005 dan BLT", "Embargo minyak 1973"],
    src: [["Katadata, Agustus 2026¦Katadata, August 2026", "https://katadata.co.id/berita/energi/6a6d4c36149c6/harga-pertamax-turun-jadi-rp-15950-per-liter-mulai-1-agustus-2026"],
      ["Direktorat Jenderal Pajak¦Indonesian tax office", "https://www.pajak.go.id/id/artikel/pmk-1312024-tarif-ppn-sebelas-dua-belas"]]
  },
  {
    id: "hoodie", icon: "shirt", g: "shirt", title: "Sebuah hoodie¦A hoodie", hook: "Yang menjahit dapat berapa?¦What do the workers get?",
    guess: {
      q: "Sebuah hoodie harganya 100 koin. Berapa koin untuk semua pekerja yang membuatnya?¦A hoodie costs 100 coins. How many coins go to all the workers who made it?¦hmm",
      opts: ["Sekitar 9 koin¦About 9 coins", "Sekitar 30 koin¦About 30 coins", "Sekitar 60 koin¦About 60 coins"],
      why: "Cuma sekitar 9 koin, dibagi dari pekerja kebun kapas sampai tukang jahit.¦Only about 9 coins, shared by everyone from the cotton field to the sewing room."
    },
    split: {
      say: "Semua pekerjanya berbagi 9 koin. Mereknya mendapat 19 koin sebagai untung.¦All the workers share 9 coins. The brand keeps 19 coins as profit.¦oops",
      rows: [
        ["buat", "scissors", "Semua pekerjanya¦All the workers", "dari kebun kapas sampai tukang jahit¦from the cotton field to the sewing room", 9, 2.08],
        ["olah", "factory", "Bahan dan pabrik¦Fabric and factories", "kain, mesin, listrik, dan perantara¦cloth, machines, power, and agents", 26, 5.68],
        ["kirim", "ship", "Pengiriman¦Shipping", "dari pabrik ke toko¦from the factory to the shop", 2, .41],
        ["jual", "store", "Toko¦Shops", "gaji pegawai, sewa, dan biaya lain¦staff pay, rent, and other costs", 44, 9.85],
        ["untung", "tag", "Untung merek¦Brand profit", "yang tersisa untuk pemilik merek¦what's left for the brand's owners", 19, 4.2]
      ],
      raw: 22.22, note: "Perkiraan lembaga Public Eye untuk satu hoodie buatan Turki, 2019, sebelum pajak.¦An estimate by the group Public Eye for one hoodie made in Turkey, 2019, before tax."
    },
    hit: {
      title: "Kalau upah pekerjanya naik¦If the workers earned more",
      say: "Walaupun upah pekerjanya jadi dua kali lipat, harganya cuma naik dari 100 ke 109 koin.¦Even if the workers' pay doubled, the price would only go from 100 to 109 coins.¦wow",
      s: [
        ["hand-coins", "Upah semua pekerja naik dua kali lipat: dari 9 jadi 18 koin.¦Pay for all the workers doubles, from 9 to 18 coins.", "good"],
        ["tag", "Kalau bagian lain tetap, harganya naik dari 100 jadi 109 koin.¦If every other part stays the same, the price goes from 100 to 109 coins.", "key"],
        ["users", "Pembeli membayar sedikit lebih mahal.¦Shoppers pay a little more."],
        ["factory", "Masalahnya, merek bisa pindah ke pabrik lain yang upahnya lebih murah.¦The catch: brands can move to another factory where pay is lower.", "bad"]
      ]
    },
    check: {
      t: "pick",
      q: "Kenapa harga hoodie cuma naik sedikit walaupun upah pekerjanya dua kali lipat?¦Why does the hoodie's price go up only a little, even if the workers' pay doubles?",
      opts: ["Upah cuma bagian kecil dari harganya¦Pay is only a small part of the price", "Kapasnya jadi lebih murah¦Cotton gets cheaper", "Tokonya tidak perlu untung¦The shop doesn't need a profit"],
      why: "Yang berlipat cuma bagian 9 koin. Yang 91 koin lagi tetap.¦Only the 9-coin part doubles. The other 91 coins stay the same."
    },
    core: "Kalau yang naik bagian kecilnya, harganya cuma naik sedikit.¦When only a small part goes up, the price goes up just a little.",
    ev: ["Kaum Luddite merusak mesin tenun"],
    src: [["Public Eye, 2019", "https://www.publiceye.ch/hoody"]]
  },
  {
    id: "konser", icon: "ticket", g: "ticket", title: "Tiket konser¦A concert ticket", hook: "Kenapa bisa semahal itu?¦Why does it cost so much?",
    guess: {
      q: "Tiket konser harganya 100 koin. Siapa yang dapat paling banyak?¦A concert ticket costs 100 coins. Who gets the most?¦hmm",
      opts: ["Artis dan timnya¦The artist and their team", "Penjual tiketnya¦The ticket seller", "Negara, lewat pajak¦The government, through tax"],
      why: "Artis dan timnya dapat sekitar 62 koin. Tapi itu belum dipotong biaya konsernya.¦The artist and their team get about 62 coins. But that's before the cost of the show."
    },
    split: {
      say: "Artisnya dapat paling banyak. Tapi dari uang itu dia harus membayar kru, truk, dan penjaga.¦The artist gets the most. But that money also has to pay the crew, the trucks, and the guards.¦hi",
      rows: [
        ["buat", "mic-vocal", "Artis dan timnya¦The artist and team", "termasuk untuk kru, truk, dan penjaga¦including the crew, trucks, and guards", 62, 93.6],
        ["pajak", "landmark", "Pajak¦Tax", "uang untuk negara¦money for the government", 17, 25],
        ["jual", "ticket", "Penjual tiket¦Ticket seller", "biaya layanannya¦their service fees", 11, 16.5],
        ["olah", "megaphone", "Promotor¦Promoter", "yang mengatur dan mengiklankan konsernya¦organizes and advertises the show", 7, 10.4],
        ["kirim", "music", "Penulis lagu¦Songwriters", "dibayar karena lagunya dimainkan¦paid because their songs are played", 3, 4.5]
      ],
      raw: 150, note: "Hitungan BBC untuk tiket £150 di Inggris, 2024.¦A BBC estimate for a £150 ticket in the UK, 2024."
    },
    hit: {
      title: "Kalau harga tiket naik¦When tickets get expensive",
      say: "Kursinya cuma segitu, yang mau nonton banyak banget. Makanya harganya bisa setinggi itu.¦There are only so many seats, and lots of people want one. That's why the price can go so high.¦wow",
      s: [
        ["ticket", "Kursinya terbatas, tapi yang mau nonton jauh lebih banyak.¦Seats are limited, but far more people want to go."],
        ["trending-up", "Harganya naik, dan tiketnya tetap habis.¦The price goes up, and tickets still sell out.", "key"],
        ["users", "Penggemar yang uangnya pas-pasan tidak bisa datang.¦Fans with little money can't go.", "bad"],
        ["wallet", "Yang jadi beli punya lebih sedikit uang untuk belanja lain.¦Those who buy one have less left for other things."]
      ]
    },
    check: {
      t: "tf", a: true,
      q: "Kalau kursinya ditambah banyak, harga tiketnya cenderung turun.¦If many more seats are added, ticket prices tend to fall.",
      why: "Yang langka dan banyak dicari jadi mahal. Kalau kursinya banyak, rebutannya berkurang.¦Things that are scarce and wanted get expensive. With more seats, fewer people fight over each one."
    },
    core: "Yang langka dan banyak dicari jadi mahal.¦Things that are scarce and wanted get expensive.",
    ev: [],
    src: [["UNILAD & BBC, 2024", "https://www.unilad.com/music/news/concert-ticket-prices-breakdown-231164-20240924"]]
  }
];

// ---- halaman Price Stories: daftar cerita; ceritanya dibuka di pemutar pelajaran (app.js, start("story", ...))
(() => {
  if (typeof document === "undefined" || !window.TL) return; // dipakai juga oleh naskah suara dan tes, tanpa halaman
  const root = document.getElementById("barang"); if (!root) return;
  const { esc, IC, store } = window.TL, en = window.TL_LANG === "en", two = t => t.includes("¦") ? t.split("¦")[en ? 1 : 0] : t, LL = (a, b) => en ? b : a;
  const done = () => { const v = store.get("barang", {}); return v && typeof v === "object" ? v : {}; };
  const all = window.BARANG;
  const build = b => { const key = k => `b-${b.id}:${k}`, title = two(b.title);
    const q = (s, k, more = {}) => ({ t: s.t || "pick", key: key(k), q: two(s.q), opts: s.opts && s.opts.map(two), a: s.a, why: two(s.why), g: `${b.g} coins`, ...more });
    return { id: b.id, title, done: !!done()[b.id], core: two(b.core), ev: b.ev, src: b.src.map(([n, u]) => [two(n), u]),
      steps: [
        q(b.guess, "tebak", { guess: true, say: b.guess.q }),
        { t: "card", key: key("bagi"), title: LL("Ke mana 100 koinnya?", "Where do the 100 coins go?"), text: [], say: b.split.say, split: { rows: b.split.rows.map(([role, ic, n, t, c]) => [role, ic, two(n), two(t), c]), note: two(b.split.note) } },
        { t: "card", key: key("kena"), title: two(b.hit.title), text: [], say: b.hit.say, flow: { s: b.hit.s.map(([ic, t, tone]) => [ic, two(t), tone]) } },
        q(b.check, "cek")
      ],
      finish: () => { const v = done(); v[b.id] = new Date().toISOString().slice(0, 10); store.set("barang", v); render(); },
      // cerita berikutnya yang belum dibaca, berputar dari yang sekarang
      next: () => { const i = all.indexOf(b), d = done(), n = [...all.slice(i + 1), ...all.slice(0, i)].find(x => !d[x.id]); return n ? build(n) : null; }
    };
  };
  const render = () => { const d = done(), n = all.filter(b => d[b.id]).length;
    root.innerHTML = `<div class="wrap">
      <div class="dhead"><h2 class="sec" id="brg-h">Price Stories</h2><p class="dsub">${LL(`${n} dari ${all.length} dibaca`, `${n} of ${all.length} read`)}</p></div>
      <p class="intro">${LL("Bayangkan harganya 100 koin. Koinnya jatuh ke siapa saja, dan siapa yang kena kalau harganya naik?", "Imagine it costs 100 coins. Who gets them, and who feels it when the price goes up?")}</p>
      <ul class="hubcards brg">${all.map(b => `<li><button type="button" class="hubc" data-brg="${b.id}"><span class="hubic" aria-hidden="true">${IC(b.icon)}</span><span class="hubt"><b>${esc(two(b.title))}</b><span>${esc(two(b.hook))}</span></span>${d[b.id] ? `<span class="brg-ok" role="img" aria-label="${LL("Sudah dibaca", "Already read")}">${IC("check")}</span>` : IC("chevron-right")}</button></li>`).join("")}</ul>
    </div>`; };
  render();
  root.addEventListener("click", ev => { const b = ev.target.closest("[data-brg]"); if (b && window.__learn) window.__learn.start("story", build(all.find(x => x.id === b.dataset.brg))); });
})();
