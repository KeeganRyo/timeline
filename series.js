// Data deret waktu untuk grafik indikator dan kalkulator "dulu vs sekarang".
// Semua angka dibulatkan; cukup untuk melihat pola dan hitungan kasar, bukan untuk transaksi.
window.SERIES = {
  // Inflasi harga konsumen Indonesia, rata-rata tahunan (%). IMF World Economic Outlook,
  // lewat tabel indikator di artikel Wikipedia "Economy of Indonesia". 2025 masih perkiraan IMF.
  inflation: {
    title: "Indonesia's Annual Inflation",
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
    title: "Bank Indonesia Policy Rate",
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
    title: "IHSG (Jakarta Composite Index)",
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

  // Indikator makro dari tabel IMF World Economic Outlook di artikel Wikipedia "Economy of Indonesia"
  // (1980–2024 data aktual; perkiraan IMF 2025 ke atas tidak dipakai).
  growth: {
    title: "Indonesia's Economic Growth",
    sub: "Kenaikan PDB riil setahun, setelah dikurangi efek inflasi. Batang di bawah nol berarti ekonomi menyusut: resesi.",
    unit: "%",
    kind: "bar",
    source: "IMF World Economic Outlook (lewat tabel indikator di Wikipedia: Economy of Indonesia)",
    url: "https://en.wikipedia.org/wiki/Economy_of_Indonesia",
    note: "Pertumbuhan PDB riil per tahun. Dua kali ekonomi Indonesia menyusut dalam 45 tahun terakhir: krisis 1998 dan pandemi 2020.",
    data: {
      1980: 9.9, 1981: 7.6, 1982: 2.2, 1983: 4.2, 1984: 7.6, 1985: 3.9, 1986: 7.2, 1987: 6.6, 1988: 7, 1989: 9.1,
      1990: 9, 1991: 8.9, 1992: 6.5, 1993: 8, 1994: 7.5, 1995: 8.2, 1996: 7.8, 1997: 4.7, 1998: -13.1, 1999: 0.8,
      2000: 5, 2001: 3.6, 2002: 4.5, 2003: 4.8, 2004: 5, 2005: 5.7, 2006: 5.5, 2007: 6.3, 2008: 7.4, 2009: 4.7,
      2010: 6.4, 2011: 6.2, 2012: 6, 2013: 5.6, 2014: 5, 2015: 4.9, 2016: 5, 2017: 5.1, 2018: 5.2, 2019: 5,
      2020: -2.1, 2021: 3.7, 2022: 5.3, 2023: 5, 2024: 5
    },
    marks: {
      1998: ["Soeharto menandatangani kesepakatan IMF", "Krisis 1998"],
      2008: ["Lehman Brothers bangkrut", "Krisis 2008"],
      2020: ["WHO menyatakan pandemi COVID-19", "Pandemi"]
    }
  },

  gdppc: {
    title: "GDP per Capita",
    sub: "PDB dibagi jumlah penduduk, dalam dolar Amerika. Ukuran kasar rata-rata kemakmuran per orang.",
    unit: "$",
    kind: "line",
    at: "end",
    source: "IMF World Economic Outlook (lewat tabel indikator di Wikipedia: Economy of Indonesia)",
    url: "https://en.wikipedia.org/wiki/Economy_of_Indonesia",
    note: "PDB nominal per orang dalam dolar Amerika. Karena dihitung dalam dolar, angkanya ikut anjlok saat rupiah ambruk, seperti tahun 1998.",
    data: {
      1980: 673.2, 1981: 737, 1982: 741.9, 1983: 659.5, 1984: 672.2, 1985: 658.2, 1986: 610.2, 1987: 562.9, 1988: 621.9, 1989: 696.9,
      1990: 770.8, 1991: 847.6, 1992: 907.8, 1993: 1013.1, 1994: 1115.6, 1995: 1254, 1996: 1394.5, 1997: 1308.1, 1998: 572.1, 1999: 829.6,
      2000: 870.2, 2001: 834.1, 2002: 1002.9, 2003: 1186.8, 2004: 1280.7, 2005: 1403.9, 2006: 1764.8, 2007: 2064.2, 2008: 2418, 2009: 2465,
      2010: 3178.1, 2011: 3688.5, 2012: 3744.5, 2013: 3684, 2014: 3533.6, 2015: 3367.7, 2016: 3605.7, 2017: 3885.5, 2018: 3947.2, 2019: 4192.8,
      2020: 3919.5, 2021: 4351.3, 2022: 4784.2, 2023: 4919.9, 2024: 4958.4
    },
    marks: {
      1998: ["Soeharto menandatangani kesepakatan IMF", "Krisis 1998"],
      2020: ["WHO menyatakan pandemi COVID-19", "Pandemi"]
    }
  },

  gdp: {
    title: "Indonesia's GDP",
    sub: "Nilai semua barang dan jasa yang diproduksi Indonesia dalam setahun, dalam miliar dolar Amerika.",
    unit: "$bn",
    kind: "line",
    at: "end",
    log: true,
    source: "IMF World Economic Outlook (lewat tabel indikator di Wikipedia: Economy of Indonesia)",
    url: "https://en.wikipedia.org/wiki/Economy_of_Indonesia",
    note: "PDB nominal dalam miliar dolar Amerika. Indonesia menembus 1 triliun dolar pada 2017.",
    data: {
      1980: 99.3, 1981: 110.8, 1982: 113.8, 1983: 103.1, 1984: 107.2, 1985: 107.1, 1986: 101.2, 1987: 95.2, 1988: 107.3, 1989: 122.6,
      1990: 138.3, 1991: 154.6, 1992: 168.3, 1993: 190.9, 1994: 213.7, 1995: 244.2, 1996: 274.7, 1997: 260.7, 1998: 115.3, 1999: 169.2,
      2000: 179.5, 2001: 174.5, 2002: 212.8, 2003: 255.4, 2004: 279.6, 2005: 310.8, 2006: 396.3, 2007: 470.1, 2008: 558.6, 2009: 577.5,
      2010: 755.3, 2011: 892.6, 2012: 919, 2013: 916.6, 2014: 891.1, 2015: 860.7, 2016: 932.1, 2017: 1015.5, 2018: 1042.7, 2019: 1119.1,
      2020: 1059.1, 2021: 1186.5, 2022: 1319.1, 2023: 1371.2, 2024: 1396.3
    },
    marks: {
      1998: ["Soeharto menandatangani kesepakatan IMF", "Krisis 1998"]
    }
  },

  unemp: {
    title: "Unemployment Rate",
    sub: "Persentase angkatan kerja yang tidak bekerja dan sedang mencari kerja.",
    unit: "%",
    kind: "bar",
    source: "IMF World Economic Outlook (lewat tabel indikator di Wikipedia: Economy of Indonesia)",
    url: "https://en.wikipedia.org/wiki/Economy_of_Indonesia",
    note: "Tingkat pengangguran terbuka, mulai 1984. Angka rendah bukan berarti semua orang bekerja layak: lebih dari separuh pekerja Indonesia ada di sektor informal.",
    data: {
      1984: 1.6, 1985: 2.2, 1986: 2.8, 1987: 2.6, 1988: 2.9, 1989: 2.9, 1990: 2.6, 1991: 2.7, 1992: 2.8, 1993: 2.8,
      1994: 4.5, 1995: 7.4, 1996: 5, 1997: 4.8, 1998: 5.5, 1999: 6.4, 2000: 6.1, 2001: 8.1, 2002: 9.1, 2003: 9.7,
      2004: 9.9, 2005: 11.2, 2006: 10.3, 2007: 9.1, 2008: 8.4, 2009: 7.9, 2010: 7.1, 2011: 6.6, 2012: 6.1, 2013: 6.3,
      2014: 5.9, 2015: 6.2, 2016: 5.6, 2017: 5.5, 2018: 5.2, 2019: 5.2, 2020: 7.1, 2021: 6.5, 2022: 5.9, 2023: 5.3,
      2024: 4.9
    },
    marks: {
      2005: ["Harga BBM naik 2005 dan BLT", "BBM naik 2005"],
      2020: ["WHO menyatakan pandemi COVID-19", "Pandemi"]
    }
  },

  // Kemiskinan ekstrem: persen penduduk yang hidup di bawah $2,15 per hari (harga PPP 2017), garis kemiskinan internasional Bank Dunia.
  poverty: {
    title: "Extreme Poverty",
    sub: "Persen penduduk yang hidup dengan kurang dari $2,15 sehari, garis kemiskinan internasional Bank Dunia (disesuaikan dengan daya beli).",
    unit: "%",
    kind: "line",
    source: "World Bank Poverty and Inequality Platform, diolah Our World in Data",
    url: "https://github.com/owid/poverty-data",
    note: "Dihitung dari survei pengeluaran rumah tangga (Susenas). Metode survei beberapa kali berubah, jadi bandingkan antarperiode dengan hati-hati. BPS memakai garis kemiskinan nasionalnya sendiri, sehingga angka resmi BPS berbeda dari grafik ini.",
    data: {
      1984: 74.2, 1987: 74.3, 1990: 62.8, 1993: 62.1, 1996: 51.3, 1998: 69.1, 1999: 46.0, 2000: 43.6, 2001: 39.9, 2002: 26.8, 2003: 26.4, 2004: 27.0, 2005: 24.6, 2006: 30.6, 2007: 25.2, 2008: 24.7, 2009: 21.0, 2010: 18.3, 2011: 15.7, 2012: 13.7, 2013: 11.2, 2014: 9.3, 2015: 8.3, 2016: 7.5, 2017: 6.6, 2018: 5.4, 2019: 4.4, 2020: 3.8, 2021: 3.5
    },
    marks: {
      1998: ["Krisis Asia dimulai di Thailand", "Krisis 1998"],
      2006: ["Harga BBM naik 2005 dan BLT", "Setelah BBM naik"]
    }
  },

  // Rasio Gini konsumsi, skala 0-100 (BPS menulisnya 0 sampai 1).
  gini: {
    title: "Inequality (Gini Index)",
    sub: "0 berarti semua orang sama rata, 100 berarti satu orang menguasai semuanya. BPS menulis angka yang sama dalam skala 0 sampai 1, misalnya 0,38.",
    unit: "",
    kind: "line",
    source: "World Bank Poverty and Inequality Platform, diolah Our World in Data",
    url: "https://github.com/owid/poverty-data",
    note: "Dihitung dari pengeluaran rumah tangga, bukan penghasilan atau kekayaan, jadi ketimpangan orang superkaya cenderung tidak tertangkap. Metode survei beberapa kali berubah.",
    data: {
      1984: 33.5, 1987: 31.4, 1990: 32.3, 1993: 33.2, 1996: 35.6, 1998: 32.2, 1999: 32.1, 2000: 29.5, 2001: 30.0, 2002: 32.8, 2003: 33.0, 2004: 33.9, 2005: 34.1, 2006: 35.3, 2007: 36.7, 2008: 36.1, 2009: 36.0, 2010: 37.2, 2011: 40.5, 2012: 40.5, 2013: 40.8, 2014: 40.2, 2015: 40.4, 2016: 39.3, 2017: 38.8, 2018: 38.4, 2019: 37.6, 2020: 37.6, 2021: 37.9
    },
    marks: {
      1998: ["Krisis Asia dimulai di Thailand", "Krisis 1998"]
    }
  },

  // Harga emas dunia, rata-rata tahunan harga London (LBMA), dolar per troy ounce (31,1 gram).
  gold: {
    title: "World Gold Price",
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
