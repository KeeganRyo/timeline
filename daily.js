// Today's Read: satu berita ekonomi nyata per hari, dibedah pakai tujuh ide dan satu pertanyaan tetap
// ("siapa yang kena, dan apa yang terjadi sesudahnya?"), lalu disambungkan ke kejadian sejarah di Timeline.
// DEMO: isinya ditulis dan dicek manual dari sumber yang dicantumkan. Rencananya, draf dibantu AI tiap pagi
// lalu dicek manusia sebelum tayang. Satu draf dipakai semua pengguna, jadi biayanya tidak bertambah per orang.
// Dimuat setelah app.js (memakai window.TL, window.IDEAS, window.SCENE).
window.DAILY = [
  {
    id: "d20261216-birate", date: "2026-12-16", min: 2,
    photo: { src: "images/daily-bi-rate.jpg", alt: "Gedung Bank Indonesia di Jalan M.H. Thamrin, Jakarta", artist: "Medelam", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Gedung_Bank_Indonesia_di_Jakarta_(2026)_01.jpg" },
    title: "BI menaikkan suku bunga acuan jadi 6,25%",
    lead: "Bunga kredit dan tabungan bisa ikut naik dalam beberapa bulan ke depan.",
    ideas: [3, 6],
    what: [
      "Rapat Dewan Gubernur Bank Indonesia pada 15–16 Desember 2026 menaikkan BI-Rate 0,25 poin persen, dari 6,00% menjadi 6,25%.",
      "Alasan yang disebut BI: memperkuat rupiah di tengah ketidakpastian global, dan berjaga-jaga agar inflasi 2027 tetap di sasaran 2,5±1%."
    ],
    ctx: "Rupiah tembus Rp18.000",
    why: {
      h: "Kenapa bunga dinaikkan demi rupiah?",
      t: "Bunga di Amerika diperkirakan tetap tinggi dan dolar sedang kuat. Uang investor cenderung pindah ke tempat yang bunganya lebih menarik, dan rupiah ikut tertekan. Dengan bunga yang lebih tinggi, menyimpan uang dalam rupiah jadi lebih menarik.",
      scene: "modal"
    },
    who: {
      win: [
        ["piggy-bank", "Penabung", "Bunga tabungan dan deposito bisa ikut naik."],
        ["package", "Pembeli barang impor", "Rupiah yang lebih stabil membantu menahan harga HP, obat, dan bahan baku impor."]
      ],
      lose: [
        ["house", "Pemilik KPR bunga mengambang", "Cicilan bisa naik saat bank menyesuaikan bunganya."],
        ["store", "Pengusaha yang mau meminjam", "Modal untuk membuka atau memperluas usaha jadi lebih mahal."]
      ]
    },
    next: [
      ["landmark", "Bank menyesuaikan bunga kredit dan simpanan, biasanya bertahap, tidak langsung besok.", "key"],
      ["shopping-cart", "Pinjaman jadi lebih mahal, jadi sebagian orang dan perusahaan menunda belanja besar."],
      ["scale", "Harga lebih tertahan, tapi pertumbuhan ekonomi bisa sedikit melambat. Itu harga yang dibayar.", "bad"]
    ],
    rhyme: {
      ev: "Volcker menaikkan suku bunga",
      same: "Bank sentral menaikkan bunga untuk menahan harga dan menjaga kepercayaan pada mata uangnya.",
      diff: "Volcker menaikkan bunga sampai mendekati 20% untuk mematahkan inflasi dua digit. BI menaikkan 0,25 poin sebagai langkah berjaga-jaga."
    },
    q: {
      q: "Kenapa menaikkan suku bunga bisa membantu rupiah?",
      opts: ["Menyimpan uang dalam rupiah jadi lebih menarik, jadi uang tidak buru-buru pindah ke luar negeri", "Bank Indonesia jadi bisa mencetak rupiah lebih banyak", "Harga semua barang impor langsung turun"],
      ok: 0,
      why: "Uang mengalir ke tempat yang imbal hasilnya menarik. Bunga rupiah yang lebih tinggi membuat orang lebih betah memegang rupiah."
    },
    src: [["Bank Indonesia, siaran pers 16 Des 2026", "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827126.aspx"]]
  },
  {
    id: "d20261216-qris", date: "2026-12-16", min: 2,
    photo: { src: "images/daily-qris.jpg", alt: "Gerobak makanan dengan kode QRIS di jendelanya", artist: "VulcanSphere", license: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Food_cart_with_QRIS_on_window.jpg" },
    title: "QRIS mulai bisa dipakai untuk bayar di Hong Kong",
    lead: "Bayar pakai aplikasi di luar negeri, tanpa harus menukar uang tunai dulu.",
    ideas: [6, 2],
    what: [
      "Dalam pengumuman yang sama, Bank Indonesia menyebut pembayaran QRIS antarnegara dengan Hong Kong mulai berlaku pada minggu ketiga Desember 2026. Uzbekistan menyusul pada triwulan pertama 2027."
    ],
    ctx: "QRIS diluncurkan",
    why: {
      h: "Kursnya tetap berlaku",
      t: "Kamu membayar dari saldo rupiah, tapi pedagangnya menerima dolar Hong Kong. Nilainya dikonversi dengan kurs saat transaksi, jadi kalau rupiah melemah, belanja yang sama terasa lebih mahal.",
      scene: "kurs"
    },
    who: {
      win: [
        ["plane", "Wisatawan", "Tidak perlu membawa banyak uang tunai atau mampir ke money changer."],
        ["smartphone", "Pengguna dompet digital", "Aplikasi yang sama dipakai di dalam dan di luar negeri."]
      ],
      lose: [
        ["banknote", "Usaha penukaran uang", "Makin sedikit orang yang perlu menukar uang tunai sebelum bepergian."]
      ]
    },
    next: [
      ["globe", "Makin banyak negara tersambung, bertransaksi lintas negara makin mudah.", "good"],
      ["trending-down", "Tapi kalau rupiah melemah, belanja di luar negeri tetap lebih mahal, dibayar pakai apa pun.", "bad"]
    ],
    q: {
      q: "Kamu membayar pakai QRIS di Hong Kong. Kenapa nilai rupiah tetap penting?",
      opts: ["Pedagangnya menerima dolar Hong Kong, jadi saldo rupiahmu dikonversi dengan kurs", "QRIS membuat kurs tidak berlaku lagi", "Harga di Hong Kong ditulis dalam rupiah"],
      ok: 0,
      why: "QRIS memudahkan cara membayar, tapi tidak menghapus kurs. Yang berpindah tetap nilai rupiah ke dolar Hong Kong."
    },
    src: [["Bank Indonesia, siaran pers 16 Des 2026", "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827126.aspx"]]
  },
  {
    id: "d20261201-inflasi", date: "2026-12-01", min: 2,
    photo: { src: "images/daily-sambal.jpg", alt: "Sambal dan lauk dijual di lapak pasar", artist: "Goosmurf", license: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:Sambal_on_Indonesian_Market.jpeg" },
    title: "Inflasi November 3,01%, tapi bulan ini harga sedikit turun",
    lead: "Dua angka, dua pertanyaan: dibanding tahun lalu, dan dibanding bulan lalu.",
    ideas: [2, 1],
    what: [
      "BPS mencatat harga-harga rata-rata naik 3,01% dibanding November 2025, sedikit lebih rendah dari Oktober yang 3,23%.",
      "Dibanding Oktober 2026, harga justru turun 0,04% (deflasi), terutama karena daging ayam ras lebih murah."
    ],
    why: {
      h: "Kok bisa naik dan turun sekaligus?",
      t: "Inflasi tahunan membandingkan dengan setahun lalu, jadi kenaikan harga beras, cabai rawit, dan ongkos transportasi sepanjang tahun masih terhitung. Angka bulanan hanya membandingkan dengan bulan lalu, saat harga ayam sedang turun.",
      scene: "inflasi"
    },
    who: {
      win: [
        ["briefcase", "Yang gajinya naik lebih dari 3%", "Daya belinya tetap bertambah."],
        ["shopping-cart", "Pembeli ayam", "Bulan ini lauk ayam sedikit lebih murah."]
      ],
      lose: [
        ["wallet", "Yang gajinya tidak naik", "Dengan uang yang sama, belanjaan tahun ini sedikit lebih sedikit."],
        ["tractor", "Peternak ayam", "Harga jual yang turun bisa menekan pendapatan mereka."]
      ]
    },
    next: [
      ["target", "3,01% masih di dalam sasaran 2,5±1%, yaitu antara 1,5% dan 3,5%.", "good"],
      ["landmark", "Meski begitu, BI tetap menaikkan bunga pada pertengahan Desember untuk berjaga-jaga soal rupiah dan inflasi 2027.", "key"],
      ["calendar", "Harga sering naik menjelang Natal dan tahun baru. Angka Desember dirilis BPS awal Januari."]
    ],
    rhyme: {
      ev: "Redenominasi rupiah 1965",
      same: "Harga naik dari tahun ke tahun, dan uang yang sama membeli lebih sedikit.",
      diff: "Tahun 1960-an inflasi mencapai ratusan persen karena uang dicetak untuk membiayai belanja negara. Sekarang sekitar 3% setahun, di dalam sasaran yang dijaga BI."
    },
    q: {
      q: "Inflasi tahunan 3,01% artinya…",
      opts: ["Rata-rata harga naik sekitar 3% dibanding November tahun lalu", "Setiap barang naik tepat 3%", "Harga naik 3% dibanding bulan lalu"],
      ok: 0,
      why: "Itu rata-rata dari ratusan barang. Ada yang naik jauh lebih tinggi, ada juga yang turun, seperti ayam bulan ini."
    },
    src: [
      ["Bisnis.com: BPS, inflasi tahunan 3,01%", "https://ekonomi.bisnis.com/read/20261201/9/2025817/bps-inflasi-tahunan-ri-301-november-2026"],
      ["Bisnis.com: daging ayam ras pendorong deflasi", "https://ekonomi.bisnis.com/read/20261201/9/2025802/daging-ayam-ras-jadi-pendorong-utama-deflasi-november"],
      ["Katadata: pemicunya harga pangan", "https://katadata.co.id/finansial/makro/6b0e571947a22/inflasi-tahunan-november-2026-naik-jadi-3-01-harga-pangan-jadi-pemicunya"]
    ]
  }
];

(() => {
  const TL = window.TL, D = window.DAILY, root = document.getElementById("harian");
  if (!TL || !root || !D || !D.length) return;
  const { esc, IC, store, jumpTo, evByTitle, goPane } = TL;
  const IDL = (window.IDEAS && window.IDEAS.list) || [];
  const BLN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const fmt = d => { const [y, m, dd] = d.split("-").map(Number); return `${dd} ${BLN[m - 1]} ${y}`; };
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
  const done = () => { const v = store.get("daily", {}); return v && typeof v === "object" ? v : {}; };
  let cur = 0, picked = null, open = false;

  const evBtn = (title, lab) => {
    const it = evByTitle.get(title); if (!it) return "";
    const ph = it.photo ? `<img class="dl-evph" src="${esc(it.photo.src)}" alt="" loading="lazy">` : "";
    return `<button type="button" class="dl-ev${ph ? " ph" : ""}" data-goto="${esc(it.id)}">${ph}<span>${esc(lab)}</span><b>${esc(it.title)}</b><em>${esc(String(it.date.y))}</em>${IC("arrow-right")}</button>`;
  };
  const sceneHtml = k => (window.SCENE && k ? window.SCENE.html(k) : "");
  const who = (list, cls, lab, ic) => `<div class="dl-wcol ${cls}"><p class="dl-wh">${IC(ic)}${lab}</p><ul>${list.map(([i, b, t]) =>
    `<li><span class="dl-wic" aria-hidden="true">${IC(i)}</span><div><b>${esc(b)}</b><p>${esc(t)}</p></div></li>`).join("")}</ul></div>`;

  const quiz = d => {
    const ans = done()[d.id], sel = picked != null ? picked : ans ? ans.pick : null, shown = sel != null;
    return `<div class="dl-q"><p class="dl-lab">${IC("circle-help")}Cek pemahaman</p><p class="dl-qq">${esc(d.q.q)}</p>
      <div class="dl-opts">${d.q.opts.map((o, i) => {
        const st = !shown ? "" : i === d.q.ok ? " ok" : i === sel ? " bad" : " dim";
        return `<button type="button" class="dl-opt${st}" data-dopt="${i}"${shown ? " disabled" : ""}>${esc(o)}</button>`;
      }).join("")}</div>
      ${shown ? `<p class="dl-why ${sel === d.q.ok ? "ok" : "bad"}">${IC(sel === d.q.ok ? "circle-check" : "info")}<span><b>${sel === d.q.ok ? "Tepat." : "Belum tepat."}</b> ${esc(d.q.why)}</span></p>` : ""}
    </div>`;
  };

  const render = () => {
    const d = D[cur], dn = done();
    const chips = d.ideas.map(n => IDL.find(x => x.n === n)).filter(Boolean)
      .map(x => `<a class="idechip dl-idea" href="#belajar" data-didea="${x.id}">${IC(x.icon)}Idea ${x.n} · ${esc(x.title)}</a>`).join("");
    root.querySelector("#dlbody").innerHTML = `
      <article class="dl-card${open ? " open" : ""}${d.photo ? " has-ph" : ""}" aria-labelledby="dl-t">
        ${d.photo ? `<figure class="dl-ph"><img src="${esc(d.photo.src)}" alt="${esc(d.photo.alt)}" loading="lazy"><figcaption>Foto: <a href="${esc(d.photo.page)}" target="_blank" rel="noopener noreferrer">${esc(d.photo.artist)}</a>, ${esc(d.photo.license)}, Wikimedia Commons, dipotong</figcaption></figure>` : ""}
        <div class="dl-body">
        <p class="dl-meta"><span>${IC("newspaper")}${esc(fmt(d.date))}</span><span>${IC("clock")}${d.min} menit</span>${dn[d.id] ? `<span class="dl-read">${IC("circle-check")}Sudah dibaca</span>` : ""}</p>
        <h3 id="dl-t">${esc(d.title)}</h3>
        <p class="dl-lead">${esc(d.lead)}</p>
        <div class="dl-chips">${chips}</div>
        ${open ? `<div class="dl-full">` : `<button type="button" class="pill light dl-open" data-dopen>${IC("book-open")}Baca, ${d.min} menit</button>`}
        ${open ? `

        <section class="dl-sec"><p class="dl-lab">${IC("info")}Apa yang terjadi</p>${d.what.map(p => `<p>${esc(p)}</p>`).join("")}
          ${d.ctx ? evBtn(d.ctx, "Latar belakangnya") : ""}</section>

        <section class="dl-sec"><p class="dl-lab">${IC("lightbulb")}${esc(d.why.h)}</p><p>${esc(d.why.t)}</p>${sceneHtml(d.why.scene)}</section>

        <section class="dl-sec"><p class="dl-lab">${IC("users")}Siapa yang kena?</p>
          <div class="dl-who">${who(d.who.win, "win", "Diuntungkan", "trending-up")}${who(d.who.lose, "lose", "Dirugikan", "trending-down")}</div></section>

        <section class="dl-sec"><p class="dl-lab">${IC("arrow-right")}Apa sesudahnya?</p>
          <div class="le-blk le-flow"><ol>${d.next.map(([ic, t, tone], n) => `<li class="${tone || ""}" style="--i:${n}"><span class="le-fic" aria-hidden="true">${IC(ic)}</span><p>${esc(t)}</p></li>`).join("")}</ol></div></section>

        ${d.rhyme ? `<section class="dl-sec"><p class="dl-lab">${IC("repeat")}Pernah terjadi</p>${evBtn(d.rhyme.ev, "Rimanya")}
          <div class="dl-rh"><div><b>Yang sama</b><p>${esc(d.rhyme.same)}</p></div><div><b>Bedanya</b><p>${esc(d.rhyme.diff)}</p></div></div></section>` : ""}

        ${quiz(d)}
        </div>` : ""}

        <footer class="dl-foot">
          <p class="dl-src">${IC("badge-check")}<span>Sumber: ${d.src.map(([lab, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" title="${esc(host(u))}">${esc(lab)}</a>`).join(" · ")}</span></p>
          <p class="dl-demo">${IC("sparkles")}<span>Demo. Berita ini ditulis dan dicek manual dari sumber di atas. Nanti drafnya dibantu AI setiap pagi, lalu dicek manusia sebelum tayang.</span></p>
        </footer>
        </div>
      </article>`;
    root.querySelectorAll("[data-dday]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.dday === cur)));
    const nRead = D.filter(x => dn[x.id]).length;
    root.querySelector("#dlcount").textContent = `${nRead} dari ${D.length} sudah dibaca`;
    if (window.SCENE) window.SCENE.mount(root);
  };

  root.innerHTML = `<div class="wrap">
      <div class="dhead">
        <h2 class="sec" id="dl-h"><span class="sic"><i data-ic="newspaper"></i></span>Today's Read</h2>
        <p class="dsub" id="dlcount"></p>
      </div>
      <p class="intro">Satu berita ekonomi, dibaca sekitar dua menit, lalu dibedah pakai tujuh ide yang sama: apa yang terjadi, siapa yang kena, dan apa sesudahnya.</p>
      <div class="dl-days" role="group" aria-label="Pilih berita">${D.map((d, i) => `<button type="button" class="chip" data-dday="${i}" aria-pressed="${i === cur}">${i ? esc(fmt(d.date)) : "Terbaru"}<span>${esc(d.title.length > 34 ? d.title.slice(0, 32) + "…" : d.title)}</span></button>`).join("")}</div>
      <div id="dlbody"></div>
    </div>`;
  root.querySelectorAll("[data-ic]").forEach(el => { el.outerHTML = IC(el.dataset.ic); });
  render();

  root.addEventListener("click", ev => {
    const day = ev.target.closest("[data-dday]");
    if (day) { cur = +day.dataset.dday; picked = null; open = false; render(); root.querySelector(".dl-card")?.scrollIntoView({ block: "nearest" }); return; }
    if (ev.target.closest("[data-dopen]")) { open = true; render(); return; }
    const o = ev.target.closest("[data-dopt]");
    if (o && !o.disabled) {
      const d = D[cur], v = done(); picked = +o.dataset.dopt;
      v[d.id] = { pick: picked, ok: picked === d.q.ok, at: new Date().toISOString().slice(0, 10) };
      store.set("daily", v);
      if (TL.sfx) TL.sfx(picked === d.q.ok ? "ok" : "bad");
      render(); root.querySelector(".dl-q")?.scrollIntoView({ block: "nearest" }); return;
    }
    const g = ev.target.closest("[data-goto]"); if (g) { jumpTo(g.dataset.goto); return; }
    const idea = ev.target.closest("[data-didea]");
    if (idea) {
      ev.preventDefault(); goPane("belajar", { scroll: false });
      requestAnimationFrame(() => document.getElementById("bab-" + idea.dataset.didea)?.scrollIntoView({ block: "start" }));
    }
  });
})();
