// Satu jalan untuk semua orang: mulai dari paling atas, makin ke bawah makin sulit. Tidak ada pilihan level di awal.
// Bagian pertama (Beginner) mengajarkan asal-usul dan dasarnya dari nol; Intermediate dan Advanced memakai yang sudah diajarkan di atasnya.
// Di dalam tiap tingkat urutannya dari yang dekat ke yang jauh: uang sendiri, perusahaan, negara, lalu dunia. Tiap tingkat ditutup dengan Look Back.
// Setiap pelajaran muncul tepat satu kali. scripts/qa/check-data.mjs memastikan itu, dan memastikan soal tidak memakai istilah yang belum dijelaskan.
// title: judul tingkat, line: penjelasan satu kalimat, stages: { id, title, line, ls }. Teks berpasangan ditulis "Indonesia¦English".
// id i1 sampai i7 dipakai tautan dari History Rhymes dan Today's Read (ide 1 sampai 7), jadi jangan diganti.
window.PATHS = [
  { id: "beginner", title: "Beginner", icon: "sprout", line: "Dari nol. Belum tahu apa-apa juga bisa.¦From zero. No need to know anything yet.",
    stages: [
      { id: "b1", icon: "sparkles", title: "Making Choices", line: "Kenapa kita harus memilih¦Why we all have to choose", ls: ["u0l1", "u0l2", "u0l3"] },
      { id: "i2", icon: "coins", title: "The Story of Money", line: "Dari tukar barang sampai uang di HP¦From swapping goods to money on a phone", ls: ["u1l1", "u1l2", "u42l1", "u1l3"] },
      { id: "i1", icon: "shopping-cart", title: "Prices", line: "Kenapa harga naik dan turun¦Why prices go up and down", ls: ["u41l1", "u41l2", "u41l3", "u55l1"] },
      { id: "b5", icon: "piggy-bank", title: "Saving & Banks", line: "Ke mana perginya uang tabungan¦Where your savings go", ls: ["u2l1", "u43l1", "u10l1", "u44l2", "u2l3"] },
      { id: "b4", icon: "trending-down", title: "When Money Shrinks", line: "Uang yang sama, belanjaan lebih sedikit¦Same money, fewer groceries", ls: ["u42l2", "u42l3", "u3l2"] },
      { id: "i4", icon: "hand-coins", title: "Debt", line: "Meminjam uang, dan jebakannya¦Borrowing money, and its traps", ls: ["u25l1", "u44l1"] },
      { id: "i3", icon: "umbrella", title: "Risk", line: "Berani rugi, penipu, dan berjaga-jaga¦Taking chances, spotting scams, staying safe", ls: ["u43l2", "u10l3", "u53l1"] },
      { id: "b8", icon: "store", title: "How a Business Works", line: "Dari mana usaha mendapat uang¦How a business earns its money", ls: ["u60l1", "u60l2", "u15l3", "u60l4"] },
      { id: "b9", icon: "chart-pie", title: "Owning & Lending", line: "Saham, obligasi, dan reksa dana¦Stocks, bonds and mutual funds", ls: ["u5l1", "u6l4", "u52l1"] },
      { id: "i5", icon: "building-2", title: "Government", line: "Uang negara, dan siapa yang membayar¦A country's money, and who pays", ls: ["u45l1", "u23l1", "u45l2", "u45l3"] },
      { id: "i6", icon: "globe", title: "A Connected World", line: "Berdagang dengan negara lain¦Trading with other countries", ls: ["u46l3", "u46l1", "u46l2"] },
      { id: "i7", icon: "factory", title: "Growth & Crises", line: "Kenapa ekonomi naik, dan kenapa bisa jatuh¦Why economies climb, and why they fall", ls: ["u47l1", "u47l2", "u44l3"] },
      { id: "i0", icon: "map", title: "Look Back", line: "Semua yang kamu pelajari, dalam satu peta¦Everything you learned, on one map", ls: ["u40l1", "u47l3"] }
    ] },
  { id: "intermediate", title: "Intermediate", icon: "trending-up", line: "Memakai dasarnya untuk uang sendiri dan berita.¦Using the basics for your own money and the news.",
    stages: [
      // uang sehari-hari
      { id: "m1", icon: "tag", title: "Prices Up Close", line: "Tarik-menarik harga, lebih dekat¦The tug-of-war, up close", ls: ["u15l1", "u15l2", "u55l3"] },
      { id: "m2", icon: "wallet", title: "Money and Time", line: "Harga yang naik, dan uang di HP¦Rising prices, and money on your phone", ls: ["u3l1", "u26l1"] },
      { id: "m12", icon: "landmark", title: "Banks Around You", line: "Tidak semua bank sama¦Not all banks are the same", ls: ["u54l1", "u54l2"] },
      { id: "m3", icon: "receipt", title: "Handling Debt", line: "Pinjol, cicilan, dan rumah¦Online loans, installments and a home", ls: ["u25l2", "u25l3", "u53l4"] },
      { id: "m4", icon: "umbrella", title: "Protecting Yourself", line: "Sakit, dan masa tua¦Getting sick, and growing old", ls: ["u53l2", "u53l3"] },
      { id: "m5", icon: "percent", title: "Your Taxes", line: "Pajak gaji dan pajak belanja¦Tax on pay and tax on shopping", ls: ["u23l2", "u23l3"] },
      // perusahaan dan pasar
      { id: "m6", icon: "rocket", title: "How Companies Grow", line: "Dari bakar uang sampai masuk bursa¦From burning cash to joining the exchange", ls: ["u60l3", "u51l1", "u51l2"] },
      { id: "m7", icon: "chart-line", title: "The Stock Market", line: "Siapa yang menentukan harga saham¦Who sets a stock's price", ls: ["u13l1", "u51l3", "u51l4", "u51l5", "u51l6"] },
      { id: "m8", icon: "scale", title: "Living with Risk", line: "Naik, turun, dan tetap tenang¦Up, down, and staying calm", ls: ["u20l1", "u20l2", "u5l2", "u5l3"] },
      { id: "m9", icon: "file-text", title: "Bonds Up Close", line: "Macam-macam surat utang¦The many kinds of bonds", ls: ["u6l2", "u50l1", "u50l2", "u50l3"] },
      { id: "m11", icon: "layers", title: "Funds for Everyone", line: "Jenis reksa dana dan biayanya¦Kinds of funds, and their fees", ls: ["u13l3", "u52l2", "u52l3", "u20l3"] },
      { id: "m20", icon: "brain", title: "Your Own Mind", line: "Kenapa kita gampang tertipu diri sendiri¦Why we fool ourselves so easily", ls: ["u21l1", "u21l2", "u21l3"] },
      // ekonomi satu negara
      { id: "m17", icon: "calculator", title: "Measuring an Economy", line: "PDB, resesi, dan pengangguran¦GDP, recessions and unemployment", ls: ["u17l1", "u17l2", "u17l3"] },
      { id: "m16", icon: "building-2", title: "Public Money", line: "Utang negara, dan siapa yang mengawasi¦Public debt, and who keeps watch", ls: ["u6l1", "u57l1", "u57l3", "u52l4"] },
      { id: "m10", icon: "sliders-horizontal", title: "When Rates Move", line: "Apa yang berubah saat bunga naik¦What changes when interest goes up", ls: ["u3l3", "u43l3", "u13l2", "u8l3", "u50l4"] },
      // dunia
      { id: "m14", icon: "ship", title: "World Trade", line: "Ekspor, impor, dan tarif¦Exports, imports and tariffs", ls: ["u18l1", "u18l2", "u18l3"] },
      { id: "m15", icon: "pickaxe", title: "What Indonesia Sells", line: "Sawit, batu bara, dan nikel¦Palm oil, coal and nickel", ls: ["u9l1", "u9l2", "u9l3", "u6l3"] },
      { id: "m13", icon: "circle-dollar-sign", title: "Rupiah and the Dollar", line: "Kenapa rupiah naik turun¦Why the rupiah moves", ls: ["u4l1", "u4l2", "u56l1", "u56l3"] },
      { id: "m18", icon: "zap", title: "When Things Break", line: "Gagal bayar, 1998, 2008, dan Covid¦Default, 1998, 2008 and Covid", ls: ["u8l1", "u8l2", "u7l1", "u7l2", "u7l3"] },
      { id: "m19", icon: "mountain", title: "How Countries Climb", line: "Dari negara miskin jadi maju¦From a poor country to a rich one", ls: ["u59l1", "u59l3"] },
      { id: "m21", icon: "map", title: "Look Back", line: "Dari dompetmu sampai ke dunia¦From your wallet to the world", ls: ["u62l1"] }
    ] },
  { id: "advanced", title: "Advanced", icon: "mountain", line: "Mesin besarnya: perusahaan, negara, dan cara berpikir.¦The big machine: companies, countries and ways of thinking.",
    stages: [
      // cara berpikir dan masyarakat
      { id: "a4", icon: "puzzle", title: "Thinking Clearly", line: "Membaca angka tanpa tertipu¦Reading numbers without being fooled", ls: ["u61l1", "u61l2", "u61l3"] },
      { id: "a10", icon: "gavel", title: "Economic Systems", line: "Kapitalis, sosialis, dan jalan tengah¦Capitalist, socialist and the middle way", ls: ["u16l1", "u16l2", "u16l3"] },
      { id: "a12", icon: "scale", title: "Rich and Poor", line: "Mengukur ketimpangan¦Measuring inequality", ls: ["u27l1", "u27l2", "u27l3"] },
      { id: "a9", icon: "receipt", title: "Taxes Up Close", line: "Sejarah, keadilan, dan perang pajak¦History, fairness and tax wars", ls: ["u31l1", "u31l2", "u31l3", "u31l4", "u57l2", "u31l5"] },
      { id: "a13", icon: "cpu", title: "AI and Work", line: "Pekerjaan di zaman AI¦Jobs in the age of AI", ls: ["u28l1", "u28l2", "u28l3"] },
      // bisnis dan uang besar
      { id: "a2", icon: "factory", title: "How Firms Decide", line: "Biaya, pasar, dan teori permainan¦Costs, markets and game theory", ls: ["u29l1", "u29l2", "u29l3", "u29l4", "u29l5"] },
      { id: "a14", icon: "sprout", title: "Climate", line: "Biaya yang tidak dicatat¦The costs nobody records", ls: ["u24l1", "u24l2", "u24l3"] },
      { id: "a1", icon: "book-open", title: "Reading a Company", line: "Membaca laporan keuangan¦Reading financial statements", ls: ["u19l1", "u19l2", "u19l3"] },
      { id: "a3", icon: "lightbulb", title: "Thinking Like an Investor", line: "Prinsip yang tidak lekang waktu¦Principles that never get old", ls: ["u34l1", "u34l2", "u34l3", "u32l1", "u32l2", "u32l3"] },
      { id: "a15", icon: "briefcase", title: "Big-Money Funds", line: "Hedge fund, VC, dan trust¦Hedge funds, VC and trusts", ls: ["u14l1", "u14l2", "u14l3"] },
      { id: "a16", icon: "key-round", title: "Private Markets", line: "Perusahaan yang tidak ada di bursa¦Companies that aren't on an exchange", ls: ["u12l1", "u12l2", "u12l3"] },
      { id: "a17", icon: "crown", title: "Dynasties", line: "Keluarga di balik kerajaan bisnis¦The families behind business empires", ls: ["u33l1", "u33l2", "u33l3", "u33l4"] },
      // mesin besarnya
      { id: "a5", icon: "landmark", title: "Inside the Central Bank", line: "Asalnya, dan kenapa ia harus bebas¦Where it came from, and why it must be free", ls: ["u22l1", "u22l3"] },
      { id: "a6", icon: "sliders-horizontal", title: "The Whole Machine", line: "Ekonomi satu negara, dilihat utuh¦A whole economy, seen at once", ls: ["u30l1", "u30l2", "u30l3", "u30l4", "u30l5"] },
      { id: "a11", icon: "scroll-text", title: "Schools of Thought", line: "Para pemikir dan idenya¦The thinkers and their ideas", ls: ["u11l1", "u11l2", "u11l3"] },
      { id: "a8", icon: "bitcoin", title: "Digital Money", line: "Kripto dan uang digital negara¦Crypto and state digital money", ls: ["u26l2", "u26l3"] },
      { id: "a7", icon: "globe", title: "Crises Around the World", line: "Jepang, Yunani, dan Sri Lanka¦Japan, Greece and Sri Lanka", ls: ["u56l2", "u58l1", "u58l2", "u58l3", "u58l4"] },
      { id: "a18", icon: "trophy", title: "Look Back", line: "Bekal terakhir untuk membaca berita¦One last tool for reading the news", ls: ["u62l2"] }
    ] }
];
