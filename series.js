// Data deret waktu untuk grafik indikator dan kalkulator "dulu vs sekarang".
// Semua angka dibulatkan; cukup untuk melihat pola dan hitungan kasar, bukan untuk transaksi.
window.SERIES = {
  // Inflasi harga konsumen Indonesia, rata-rata tahunan (%). IMF World Economic Outlook,
  // lewat tabel indikator di artikel Wikipedia "Economy of Indonesia". 2025 masih perkiraan IMF.
  inflation: {
    title: "Inflasi Indonesia per tahun",
    sub: "Seberapa cepat harga barang naik dalam setahun. Batang tinggi berarti uang cepat kehilangan daya beli.",
    unit: "%",
    kind: "bar",
    source: "IMF World Economic Outlook (lewat Wikipedia: Economy of Indonesia; dicocokkan dengan id.wikipedia: Ekonomi Indonesia)",
    url: "https://en.wikipedia.org/wiki/Economy_of_Indonesia",
    note: "Rata-rata inflasi setahun, bukan inflasi Desember ke Desember. Angka 2025 masih perkiraan IMF. Pada 1964–1967, sebelum tabel ini dimulai, inflasi sempat sekitar 1.000% setahun.",
    data: {
      1980: 18.0, 1981: 12.2, 1982: 9.5, 1983: 11.8, 1984: 10.5, 1985: 4.7, 1986: 5.8, 1987: 9.3, 1988: 8.1, 1989: 6.4,
      1990: 7.8, 1991: 9.4, 1992: 7.5, 1993: 9.7, 1994: 8.5, 1995: 9.4, 1996: 8.0, 1997: 6.2, 1998: 58.4, 1999: 20.5,
      2000: 3.7, 2001: 11.5, 2002: 11.9, 2003: 6.8, 2004: 6.1, 2005: 10.5, 2006: 13.1, 2007: 6.3, 2008: 9.9, 2009: 4.8,
      2010: 5.1, 2011: 5.3, 2012: 4.0, 2013: 6.4, 2014: 6.4, 2015: 6.4, 2016: 3.5, 2017: 3.8, 2018: 3.3, 2019: 2.8,
      2020: 2.0, 2021: 1.6, 2022: 4.1, 2023: 3.7, 2024: 2.3, 2025: 1.7
    },
    est: [2025],
    marks: {
      1983: ["Devaluasi rupiah 1983", "Devaluasi 1983"],
      1991: ["Gebrakan Sumarlin: uang ketat 1991", "Uang ketat 1991"],
      1998: ["Soeharto menandatangani kesepakatan IMF", "Krisis 1998"],
      2005: ["Harga BBM naik 2005 dan BLT", "BBM naik 2005"],
      2008: ["Lehman Brothers bangkrut", "Krisis 2008"],
      2013: ["Taper tantrum", "Taper tantrum"],
      2020: ["WHO menyatakan pandemi COVID-19", "Pandemi"],
      2022: ["Harga BBM subsidi naik 2022", "BBM naik 2022"]
    }
  },

  // Suku bunga acuan Bank Indonesia di akhir tahun (%): SBI 1 bulan sampai 2004,
  // BI Rate 2005–2015, BI-7 Day Reverse Repo Rate sejak 2016.
  bi: {
    title: "Suku bunga acuan Bank Indonesia",
    sub: "Harga pinjaman uang dari bank sentral. Saat dinaikkan, kredit jadi mahal dan rupiah dijaga; saat diturunkan, ekonomi didorong.",
    unit: "%",
    kind: "step",
    at: "end",
    source: "Bank Indonesia (keputusan Rapat Dewan Gubernur), dibulatkan",
    url: "https://www.bi.go.id/id/statistik/indikator/bi-rate.aspx",
    note: "Angka akhir tahun. Sampai 2004 memakai bunga SBI 1 bulan, 2005–2015 BI Rate, sejak 2016 BI-7 Day Reverse Repo Rate. Titik Agustus 1998 adalah puncak saat krisis.",
    data: {
      "1998-08": 70.8, 1998: 38.4, 1999: 12.5, 2000: 14.5, 2001: 17.6, 2002: 13.0, 2003: 8.3, 2004: 7.4,
      2005: 12.75, 2006: 9.75, 2007: 8.0, 2008: 9.25, 2009: 6.5, 2010: 6.5, 2011: 6.0, 2012: 5.75, 2013: 7.5, 2014: 7.75,
      2015: 7.5, 2016: 4.75, 2017: 4.25, 2018: 6.0, 2019: 5.0, 2020: 3.75, 2021: 3.5, 2022: 5.5, 2023: 6.0, 2024: 6.0, 2025: 4.75
    },
    marks: {
      "1998-08": ["Soeharto menandatangani kesepakatan IMF", "Krisis 1998"],
      2005: ["Harga BBM naik 2005 dan BLT", "BBM naik 2005"],
      2008: ["Lehman Brothers bangkrut", "Krisis 2008"],
      2013: ["Taper tantrum", "Taper tantrum"],
      2018: ["Perang dagang Amerika–Tiongkok", "Perang dagang"],
      2020: ["WHO menyatakan pandemi COVID-19", "Pandemi"],
      2022: ["The Fed menaikkan bunga tercepat dalam 40 tahun", "The Fed naik cepat"]
    }
  },

  // IHSG (IDX Composite) di penutupan akhir tahun. Wikipedia "IDX Composite", tabel Annual Returns.
  ihsg: {
    title: "IHSG, indeks harga saham Indonesia",
    sub: "Rata-rata harga saham di Bursa Efek Indonesia. Naik saat investor optimistis, jatuh saat krisis.",
    unit: "",
    kind: "line",
    at: "end",
    log: true,
    source: "Wikipedia: IDX Composite (data Yahoo Finance)",
    url: "https://en.wikipedia.org/wiki/IDX_Composite",
    note: "Nilai penutupan akhir tahun, mulai 1982. Indeks ini hanya menghitung harga, belum termasuk dividen yang dibagikan perusahaan.",
    data: {
      1982: 95.0, 1983: 85.6, 1984: 67.7, 1985: 66.5, 1986: 69.7, 1987: 82.6, 1988: 305.1, 1989: 399.7, 1990: 417.8,
      1991: 247.4, 1992: 274.3, 1993: 588.8, 1994: 469.6, 1995: 513.9, 1996: 637.4, 1997: 401.7, 1998: 398.0, 1999: 676.9,
      2000: 413.6, 2001: 392.0, 2002: 425.0, 2003: 691.9, 2004: 1000.2, 2005: 1162.6, 2006: 1805.5, 2007: 2745.8, 2008: 1355.4,
      2009: 2534.4, 2010: 3703.5, 2011: 3822.0, 2012: 4316.7, 2013: 4274.2, 2014: 5227.0, 2015: 4593.0, 2016: 5296.7,
      2017: 6355.7, 2018: 6194.5, 2019: 6299.5, 2020: 5979.1, 2021: 6581.5, 2022: 6850.6, 2023: 7272.8, 2024: 7079.9, 2025: 8646.9
    },
    marks: {
      1988: ["Paket Oktober 1988 (Pakto 88)", "Pakto 88"],
      1990: ["IPO Gudang Garam", "IPO Gudang Garam"],
      1997: ["Krisis Asia dimulai di Thailand", "Krisis Asia"],
      1998: ["Lo Kheng Hong memborong saham saat krisis 1998", "Lo Kheng Hong borong saham"],
      2000: ["Dot-com bubble pecah", "Dot-com pecah"],
      2007: ["BEJ dan BES bergabung menjadi BEI", "BEI lahir"],
      2008: ["Lehman Brothers bangkrut", "Krisis 2008"],
      2020: ["WHO menyatakan pandemi COVID-19", "Pandemi"],
      2023: ["IPO Barito Renewables (BREN)", "IPO BREN"]
    }
  },

  // Harga emas dunia, rata-rata tahunan harga London (LBMA), dolar per troy ounce (31,1 gram).
  gold: {
    title: "Harga emas dunia",
    sub: "Dolar Amerika per troy ounce (31,1 gram). Emas cenderung naik saat orang takut pada inflasi, perang, atau krisis bank.",
    unit: "$",
    kind: "line",
    log: true,
    source: "LBMA, rata-rata tahunan, dibulatkan",
    url: "https://en.wikipedia.org/wiki/Gold_as_an_investment",
    note: "Rata-rata harga setahun, dibulatkan ke dolar terdekat. Sebelum 1971 harga emas dipatok 35 dolar per ounce oleh sistem Bretton Woods.",
    data: {
      1971: 41, 1972: 58, 1973: 97, 1974: 159, 1975: 161, 1976: 125, 1977: 148, 1978: 193, 1979: 307, 1980: 613,
      1981: 460, 1982: 376, 1983: 424, 1984: 360, 1985: 317, 1986: 368, 1987: 446, 1988: 437, 1989: 381, 1990: 384,
      1991: 362, 1992: 344, 1993: 360, 1994: 384, 1995: 384, 1996: 388, 1997: 331, 1998: 294, 1999: 279, 2000: 279,
      2001: 271, 2002: 310, 2003: 363, 2004: 410, 2005: 445, 2006: 603, 2007: 695, 2008: 872, 2009: 972, 2010: 1225,
      2011: 1572, 2012: 1669, 2013: 1411, 2014: 1266, 2015: 1160, 2016: 1251, 2017: 1257, 2018: 1268, 2019: 1393,
      2020: 1770, 2021: 1799, 2022: 1800, 2023: 1941, 2024: 2386, 2025: 3400
    },
    est: [2025],
    marks: {
      1971: ["Nixon menghentikan konversi dolar ke emas", "Nixon lepas emas"],
      1979: ["Revolusi Iran dan guncangan minyak kedua", "Revolusi Iran"],
      1980: ["Volcker menaikkan suku bunga", "Volcker"],
      2008: ["Lehman Brothers bangkrut", "Krisis 2008"],
      2011: ["Krisis utang Yunani", "Krisis euro"],
      2020: ["WHO menyatakan pandemi COVID-19", "Pandemi"],
      2022: ["Aset bank sentral Rusia dibekukan", "Aset Rusia dibekukan"],
      2025: ["Harga emas menembus 4.000 dolar", "Emas tembus $4.000"]
    }
  }
};
