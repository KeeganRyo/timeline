// Games: lima permainan pendek dari isi Timeline, Rhymes, Quotes, dan pelajaran bank sentral.
// Semua state disimpan di localStorage lewat TL.store ("tl.games").
(() => {
  const TL = window.TL; if (!TL) return;
  const { esc, IC, store, toast, avatar, fmtWhen, yr, jumpTo, sfx } = TL;
  const root = document.getElementById("main"); if (!root) return;
  const hub = root.querySelector("#ghub"), stage = root.querySelector("#gstage"), daily = root.querySelector("#gdaily");
  const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const nf = n => Math.round(n).toLocaleString("id-ID");

  // ---- simpanan skor
  const G = Object.assign({ best: {}, played: {}, daily: {}, streak: { n: 0, last: "" } }, store.get("games", {}) || {});
  if (typeof G.best !== "object" || !G.best) G.best = {};
  if (typeof G.daily !== "object" || !G.daily) G.daily = {};
  if (typeof G.played !== "object" || !G.played) G.played = {};
  if (!G.streak || typeof G.streak !== "object") G.streak = { n: 0, last: "" };
  if (typeof G.intro !== "object" || !G.intro) G.intro = {};
  const save = () => store.set("games", G);
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const prettyDay = k => { const [y, m, d] = k.split("-").map(Number); return `${d} ${BULAN[m - 1]} ${y}`; };
  const dayBefore = k => { const d = new Date(k + "T12:00:00"); d.setDate(d.getDate() - 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  // pruning: simpan maksimal 60 hari terakhir
  { const ks = Object.keys(G.daily).sort(); while (ks.length > 60) delete G.daily[ks.shift()]; }

  // ---- acak yang bisa diulang (untuk tantangan harian)
  const hash = str => { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const shuffle = (arr, R = Math.random) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---- kolam kejadian: publik, sudah dicek, judul tidak membocorkan tahun
  const POOL = TL.items.filter(it => it.kind === "event" && !it.personal && it.date && Number.isFinite(it.t) && !/\d{3,4}/.test(it.title) && it.title.length <= 90);
  const yearOf = it => it.date.y;

  // =====================================================================
  // Definisi game
  // =====================================================================
  const GAMES = [
    { id: "susun", title: "Timeline Builder", ic: "layers", tag: "Kejadian",
      desc: "Selipkan setiap kejadian di posisi yang benar. Tiga nyawa, berapa yang bisa kamu susun?", unit: "kartu", daily: true },
    { id: "tahun", title: "Year Guess", ic: "crosshair", tag: "Kejadian",
      desc: "Tebak tahun dari lima kejadian. Makin dekat, makin besar poinnya.", unit: "poin", daily: true },
    { id: "rima", title: "Rhyme Detector", ic: "repeat-2", tag: "Rhymes",
      desc: "Baca situasi karangan, lalu tebak pola sejarah mana yang sedang berulang.", unit: "benar" },
    { id: "siapa", title: "Who Said It?", ic: "quote", tag: "Quotes",
      desc: "Kutipan asli dari investor dan pemikir. Siapa yang mengatakannya?", unit: "benar" },
    { id: "bank", title: "Central Bank Chair", ic: "landmark", tag: "Simulasi",
      desc: "Pegang suku bunga selama tiga tahun. Jaga inflasi dekat target tanpa mematikan ekonomi.", unit: "skor" }
  ];
  const gById = id => GAMES.find(g => g.id === id);

  // =====================================================================
  // Hub
  // =====================================================================
  const streakNow = () => { const t = today(); return G.streak.last === t || G.streak.last === dayBefore(t) ? G.streak.n : 0; };
  const paintDaily = () => {
    const t = today(), d = G.daily[t] || {}, n = streakNow();
    const item = id => { const g = gById(id), done = d[id] != null;
      return `<button type="button" class="gdb${done ? " done" : ""}" data-gdaily="${id}">${IC(done ? "circle-check" : g.ic)}<span><b>${esc(g.title)}</b><em>${done ? `${nf(d[id])} ${g.unit} · lihat hasil` : "Belum dimainkan"}</em></span>${IC("arrow-right")}</button>`; };
    daily.innerHTML = `<div class="gdhead"><p class="gdk">${IC("calendar-check")}Daily Challenge · ${prettyDay(t)}</p><p class="gdstreak" title="Hari berturut-turut menyelesaikan tantangan harian">${IC("flame")}<b>${n}</b> hari</p></div>
      <p class="gdsub">Soalnya sama untuk semua orang hari ini. Satu kali main, lalu bagikan hasilnya.</p>
      <div class="gdrow">${item("susun")}${item("tahun")}</div>`;
  };
  const paintHub = () => {
    hub.innerHTML = GAMES.map(g => {
      const b = G.best[g.id];
      return `<button type="button" class="gcard" data-game="${g.id}">
        <span class="gci">${IC(g.ic)}</span>
        <span class="gct"><em>${esc(g.tag)}</em><b>${esc(g.title)}</b><span>${esc(g.desc)}</span></span>
        <span class="gcb">${b != null ? `${IC("trophy")}Terbaik ${nf(b)} ${g.unit}` : `${IC("play")}Main`}</span>
      </button>`;
    }).join("");
    paintDaily();
  };
  const showHub = () => { stage.hidden = true; stage.innerHTML = ""; hub.hidden = false; daily.hidden = false; paintHub(); };
  const openStage = () => { hub.hidden = true; daily.hidden = true; stage.hidden = false; };
  const scrollTop = () => { const top = root.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 80); if (Math.abs(scrollY - top) > 40) scrollTo({ top, behavior: TL.reduceMotion() ? "auto" : "smooth" }); };

  const head = (g, extra = "", mode = "") => `<div class="ghead">
      <button type="button" class="gback" data-gback aria-label="Kembali ke daftar game">${IC("arrow-left")}</button>
      <div class="ghtx"><p>${IC(g.ic)}${esc(g.tag)}${mode ? ` · ${esc(mode)}` : ""}</p><h3>${esc(g.title)}</h3></div>
      <div class="ghx">${extra}<button type="button" class="ghelp" data-ghelp aria-label="Cara main ${esc(g.title)}" title="Cara main">${IC("circle-help")}</button></div></div>`;

  const record = (id, score, isDaily, shareText) => {
    const prev = G.best[id]; const best = prev == null || score > prev;
    if (best) G.best[id] = score;
    G.played[id] = (G.played[id] || 0) + 1;
    if (isDaily) {
      const t = today(); (G.daily[t] = G.daily[t] || {})[id] = score; G.daily[t][id + "_share"] = shareText;
      if (G.streak.last !== t) { G.streak.n = G.streak.last === dayBefore(t) ? G.streak.n + 1 : 1; G.streak.last = t; }
    }
    save(); return best && prev != null;
  };
  const share = async text => {
    try { if (navigator.share && matchMedia("(pointer:coarse)").matches) { await navigator.share({ text }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(text); toast("Hasil disalin, tinggal tempel"); sfx("copy"); }
    catch { toast("Tidak bisa menyalin otomatis"); }
  };
  const endCard = ({ g, score, max, line, isDaily, shareText, newBest, extra = "" }) => `
    <div class="gend">
      <p class="gek">${IC(newBest ? "trophy" : "flag")}${newBest ? "Rekor baru!" : "Selesai"}</p>
      <p class="gescore"><b>${nf(score)}</b>${max ? `<span>/ ${nf(max)}</span>` : ""} <em>${esc(g.unit)}</em></p>
      <p class="geline">${line}</p>
      ${extra}
      <div class="geact">
        ${shareText ? `<button type="button" class="btn ghost" data-gshare>${IC("share-2")}Bagikan</button>` : ""}
        ${isDaily ? "" : `<button type="button" class="btn" data-gagain>${IC("rotate-ccw")}Main lagi</button>`}
        <button type="button" class="btn ghost" data-gback>${IC("gamepad-2")}Game lain</button>
      </div>
    </div>`;

  // pembungkus umum: setiap game mengembalikan objek { render, click }
  let cur = null;
  const start = (id, isDaily = false) => {
    const g = gById(id); if (!g) return;
    const t = today();
    if (isDaily && G.daily[t] && G.daily[t][id] != null) { // sudah main hari ini: tampilkan hasil
      openStage();
      const sc = G.daily[t][id], st = G.daily[t][id + "_share"] || "";
      cur = { g, shareText: st, again: () => {} };
      stage.innerHTML = head(g, "", "Harian") + endCard({ g, score: sc, max: id === "tahun" ? 5000 : 0, line: `Kamu sudah menyelesaikan tantangan harian ini. Besok ada soal baru.`, isDaily: true, shareText: st });
      scrollTop(); return;
    }
    const R = isDaily ? rng(hash(t + ":" + id)) : Math.random;
    const make = { susun: gSusun, tahun: gTahun, rima: gRima, siapa: gSiapa, bank: gBank }[id];
    openStage(); cur = make(g, R, isDaily); cur.g = g;
    if (!G.intro[id]) showIntro(); else cur.render();
    scrollTop(); sfx("start");
  };
  // layar "cara main" bergambar: muncul sekali per game, bisa dibuka lagi lewat tombol tanya
  const showIntro = () => { if (!cur) return; cur.inIntro = true; stage.innerHTML = head(cur.g) + introHtml(cur.g); };

  stage.addEventListener("click", ev => {
    if (ev.target.closest("[data-gback]")) { sfx("close"); showHub(); scrollTop(); return; }
    if (ev.target.closest("[data-ghelp]")) { sfx("open"); showIntro(); return; }
    if (ev.target.closest("[data-gplay]")) { if (cur) { G.intro[cur.g.id] = 1; save(); cur.inIntro = false; sfx("start"); cur.render(); scrollTop(); } return; }
    if (ev.target.closest("[data-gshare]")) { if (cur && cur.shareText) share(cur.shareText); return; }
    if (ev.target.closest("[data-gagain]")) { if (cur) start(cur.g.id, false); return; }
    const go = ev.target.closest("[data-ggoto]"); if (go) { jumpTo(go.dataset.ggoto); return; }
    const un = ev.target.closest("[data-gunit]"); if (un) { TL.openUnit(+un.dataset.gunit); return; }
    if (cur && cur.click && !cur.inIntro) cur.click(ev);
  });
  stage.addEventListener("input", ev => { if (cur && cur.input) cur.input(ev); });
  hub.addEventListener("click", ev => { const b = ev.target.closest("[data-game]"); if (b) { sfx("open"); start(b.dataset.game); } });
  daily.addEventListener("click", ev => { const b = ev.target.closest("[data-gdaily]"); if (b) { sfx("open"); start(b.dataset.gdaily, true); } });

  const lives = n => `<span class="glives" aria-label="${n} nyawa">${[0, 1, 2].map(i => IC("heart", i < n ? "on" : "")).join("")}</span>`;
  const evTile = (it, showDate) => `<span class="gev">${avatar(it, "chip")}<span class="gevt"><b>${esc(it.title)}</b>${showDate ? `<em>${esc(fmtWhen(it))}</em>` : ""}</span></span>`;
  const evT = t => TL.evByTitle.get(t) || null;
  // potongan konteks: kalimat pertama, angka tahun disamarkan kalau diminta (untuk petunjuk)
  const firstSentence = (txt, n = 190) => { const m = String(txt || "").match(/^.+?[.!?](\s|$)/); let x = (m ? m[0] : String(txt || "")).trim(); if (x.length > n) x = x.slice(0, n - 1).replace(/\s+\S*$/, "") + "…"; return x; };
  const maskYears = txt => String(txt).replace(/\b\d{3,4}(-an)?\b/g, "····");
  const ctxLine = (it, label = "Konteks") => it && it.context ? `<p class="gctx">${IC("lightbulb")}<span><b>${esc(label)}.</b> ${esc(firstSentence(it.context))}</span></p>` : "";
  const yearPts = (y, gss) => { const MAX = new Date().getFullYear(); const sc = Math.max(8, (MAX + 4 - y) / 8); const e = Math.abs(y - gss); return e === 0 ? 1000 : Math.round(1000 * Math.exp(-e / sc)); };

  const step = (n, title, body) => `<li class="gis"><span class="gisn">${n}</span><div><b>${esc(title)}</b><p>${body}</p></div></li>`;
  const introWrap = (g, lead, demo, steps, tip) => `<div class="gintro">
      <p class="gilead">${esc(lead)}</p>
      <figure class="gidemo"><p class="gk">${IC("sparkles")}Contoh</p>${demo}</figure>
      <ol class="gisteps">${steps}</ol>
      ${tip ? `<p class="gitip">${IC("lightbulb")}<span>${tip}</span></p>` : ""}
      <button type="button" class="btn dark gbig" data-gplay>${IC("play")}Mulai main</button>
    </div>`;
  const introHtml = g => {
    if (g.id === "susun") {
      const A = evT("Sarinah, toserba pertama Indonesia, dibuka"), B = evT("Plaza Indonesia dibuka"), C = evT("Grand Indonesia dibuka"), X = evT("Mal Taman Anggrek dibuka");
      const demo = A && B && C && X ? `<div class="gdsus">
          <div class="gnow"><p class="gk">Kartu berikutnya</p>${evTile(X, false)}</div>
          <ol class="gline small">
            <li class="gpl">${evTile(A, true)}</li>
            <li class="gpl">${evTile(B, true)}</li>
            <li class="gdslot">${IC("arrow-down")}<span>Taruh di sini: Mal Taman Anggrek dibuka <b>1996</b>, setelah 1990 dan sebelum 2006</span></li>
            <li class="gpl">${evTile(C, true)}</li>
          </ol></div>` : "";
      return introWrap(g, "Susun kejadian sejarah dari yang paling lama ke yang paling baru. Kamu melihat judulnya saja, tanpa tahun.", demo,
        step(1, "Baca kartu berikutnya", "Pikirkan: kira-kira terjadi zaman apa? Sebelum atau sesudah kartu yang sudah ada?") +
        step(2, "Pilih celah", "Tekan <i>Taruh di sini</i> di antara dua kartu. Kartu atas lebih lama, kartu bawah lebih baru.") +
        step(3, "Lihat konteksnya", "Benar atau salah, kartu langsung masuk ke tempat yang tepat lengkap dengan tahun dan konteks singkatnya. Salah tiga kali, permainan selesai."),
        "Pakai patokan yang kamu tahu. Misalnya, kalau sebuah mal dibuka setelah Plaza Indonesia (1990), ia pasti di bawah kartu itu.");
    }
    if (g.id === "tahun") {
      const E = evT("Djarum membeli BCA"), y = E ? E.date.y : 2002, gs = y - 4, p = yearPts(y, gs), lo = y - 12, hi = y + 8, pos = v => ((v - lo) / (hi - lo) * 100).toFixed(1);
      const demo = `${E ? `<div class="gnow">${evTile(E, false)}</div>` : ""}
        <div class="gdruler" role="img" aria-label="Tebakan ${gs}, jawaban ${y}, meleset 4 tahun">
          <div class="gdbar"><i class="gdgap" style="left:${pos(gs)}%;width:${(pos(y) - pos(gs)).toFixed(1)}%"></i>
            <span class="gdmk guess" style="left:${pos(gs)}%"><em>Tebakan</em><b>${gs}</b></span>
            <span class="gdmk ans" style="left:${pos(y)}%"><em>Jawaban</em><b>${y}</b></span></div>
          <div class="gdends"><span>${lo}</span><span>${hi}</span></div>
        </div>
        <p class="gdres">Meleset 4 tahun → <b>+${nf(p)} poin</b>. Tepat → 1.000 poin.</p>`;
      return introWrap(g, "Lima kejadian, lima tebakan tahun. Makin dekat tebakanmu, makin besar poinnya.", demo,
        step(1, "Baca judulnya", "Cari petunjuk di judul: nama tokoh, teknologi, atau negara yang baru ada di zaman tertentu.") +
        step(2, "Geser atau tekan tombol", "Geser penggaris tahun, lalu rapikan dengan tombol ±1, ±10, ±100.") +
        step(3, "Butuh bantuan? Buka petunjuk", "Petunjuk menampilkan potongan konteks kejadian dengan angka tahun disamarkan. Poin maksimal ronde itu jadi 70%."),
        "Untuk kejadian kuno, meleset beberapa puluh tahun masih dapat poin lumayan. Untuk kejadian modern, meleset 10 tahun sudah terasa.");
    }
    if (g.id === "rima") {
      const P = (window.RHYMES && window.RHYMES.patterns) || [], b = P.find(x => x.id === "bubble");
      const ex = b ? b.events.slice(0, 2).map(([t]) => evT(t)).filter(Boolean) : [];
      const demo = b ? `<div class="gdflow">
          <div class="gdbox"><p class="gk">${IC("newspaper")}Situasi karangan</p><p>${esc(SCEN[0][1])}</p></div>
          <span class="gdarrow">${IC("arrow-down")}</span>
          <div class="gdbox pat"><p class="gk">${IC(b.icon)}Pola sejarah</p><p><b>${esc(b.title)}</b>: ${esc(b.line)}</p></div>
          <span class="gdarrow">${IC("arrow-down")}</span>
          <div class="gdbox"><p class="gk">${IC("history")}Pernah terjadi</p><div class="gdevs">${ex.map(it => evTile(it, true)).join("")}</div></div>
        </div>` : "";
      return introWrap(g, "Sejarah tidak berulang persis, tapi polanya berima. Baca situasi rekaan, lalu tebak pola lama mana yang sedang terulang.", demo,
        step(1, "Baca situasinya", "Semua situasi di game ini karangan, bukan berita nyata. Fokus pada sebab dan akibatnya.") +
        step(2, "Pilih polanya", "Empat pilihan pola, misalnya gelembung spekulasi, cetak uang, atau bank run.") +
        step(3, "Lihat contoh nyatanya", "Setelah menjawab, kamu melihat kejadian sungguhan dari sejarah yang punya pola sama."), "");
    }
    if (g.id === "siapa") {
      const Q = (window.QUOTES || []).find(q => q.by === "Warren Buffett") || (window.QUOTES || [])[0];
      const face = by => { const it = TL.items.find(x => x.kind === "born" && x.person && x.person.name === by); return it ? avatar(it, "chip") : `<span class="av chip">${esc(by[0])}</span>`; };
      const demo = Q ? `<blockquote class="gquote"><p>“${esc(Q.text)}”</p></blockquote>
        <div class="gopts two"><span class="gopt who ok">${face(Q.by)}<span><b>${esc(Q.by)}</b><em>${esc(Q.role || "")}</em></span></span><span class="gopt who">${face("Peter Lynch")}<span><b>Peter Lynch</b><em>Investor, Amerika</em></span></span></div>
        <p class="gdres">${IC("book-open")}Sumber: ${esc(Q.src || "")}</p>` : "";
      return introWrap(g, "Delapan kutipan asli dari investor, pengusaha, dan pemikir. Tebak siapa yang mengatakannya.", demo,
        step(1, "Baca kutipannya", "Perhatikan gaya dan topiknya: investasi, risiko, kerja keras, atau hidup.") +
        step(2, "Pilih orangnya", "Pilihan biasanya orang yang mirip, misalnya sesama investor nilai.") +
        step(3, "Baca sumber dan profilnya", "Setelah menjawab, kamu melihat kalimat aslinya, sumbernya, dan bisa membuka profil tokohnya."), "");
    }
    if (g.id === "bank") {
      const V = evT("Volcker menaikkan suku bunga");
      const demo = `${chainHtml(0.25)}${V ? `<p class="gk gexk">Contoh nyata</p><button type="button" class="gpbtn" data-ggoto="${esc(V.id)}">${evTile(V, true)}</button>` : ""}`;
      return introWrap(g, "Kamu ketua bank sentral selama 12 kuartal. Jaga inflasi dekat target 2,5% tanpa membuat ekonomi mati.", demo,
        step(1, "Baca berita kuartal ini", "Ada kejutan: harga minyak, wabah, dana asing keluar. Kejutannya mirip kejadian nyata.") +
        step(2, "Pilih suku bunga", "Naikkan untuk mendinginkan harga, turunkan untuk mendorong ekonomi, atau tahan.") +
        step(3, "Ingat jedanya", "Efek suku bunga baru terasa 1–2 kuartal kemudian, seperti di dunia nyata."),
        "Angka di game ini simulasi sederhana, bukan data nyata.");
    }
    return "";
  };
  // rantai sebab-akibat suku bunga, menyala sesuai arah keputusan
  const chainHtml = d => {
    const up = d > 0, dn = d < 0;
    const steps = up ? [["trending-up", "Suku bunga naik"], ["credit-card", "Kredit dan cicilan lebih mahal"], ["shopping-cart", "Belanja dan investasi melambat"], ["trending-down", "Harga mereda"]]
      : dn ? [["trending-down", "Suku bunga turun"], ["hand-coins", "Kredit lebih murah"], ["shopping-cart", "Belanja dan investasi naik"], ["trending-up", "Ekonomi tumbuh, harga bisa ikut naik"]]
      : [["minus", "Suku bunga ditahan"], ["scale", "Biaya kredit tetap"], ["clock", "Efek keputusan sebelumnya masih berjalan"]];
    return `<div class="gchain ${up ? "up" : dn ? "down" : "hold"}" aria-label="Rantai efek suku bunga">${steps.map(([i, t], k) => `${k ? `<span class="gcarr">${IC("arrow-right")}</span>` : ""}<span class="gcst">${IC(i)}<b>${esc(t)}</b></span>`).join("")}</div>
      <p class="gclag">${IC("clock")}Efeknya baru terasa 1–2 kuartal kemudian.</p>`;
  };

  // =====================================================================
  // 1. Timeline Builder
  // =====================================================================
  function gSusun(g, R, isDaily) {
    // pilih kartu dengan tahun yang berbeda supaya tidak ada posisi ganda
    const deck = []; const used = new Set();
    for (const it of shuffle(POOL, R)) {
      const y = yearOf(it), k = it.approx ? 40 : 0;
      if ([...used].some(u => Math.abs(u - y) <= k || u === y)) continue;
      used.add(y); deck.push(it); if (deck.length >= 40) break;
    }
    const S = { placed: [deck[0]], i: 1, life: 3, score: 0, last: null, done: false, marks: [] };
    const render = () => {
      if (S.done) return renderEnd();
      const card = deck[S.i];
      const placed = S.placed;
      const slot = k => `<li class="gslot"><button type="button" class="gsbtn" data-slot="${k}">${IC("plus")}<span>Taruh di sini</span></button></li>`;
      const fb = S.last ? `<div class="gfbw"><p class="gfb ${S.last.ok ? "ok" : "bad"}" role="status">${IC(S.last.ok ? "circle-check" : "circle-x")}<span>${S.last.ok ? `Tepat! <b>${esc(S.last.it.title)}</b> terjadi ${esc(fmtWhen(S.last.it))}.` : `Belum tepat. <b>${esc(S.last.it.title)}</b> terjadi ${esc(fmtWhen(S.last.it))}.`}</span></p>${ctxLine(S.last.it)}</div>` : "";
      stage.innerHTML = head(g, `${lives(S.life)}<span class="gscore">${IC("layers")}${S.score}</span>`, isDaily ? "Harian" : "") + `
        <div class="gsus">
          <div class="gnow"><p class="gk">Kartu berikutnya</p>${evTile(card, false)}</div>
          ${fb}
          <p class="gk gk2">${IC("arrow-up")}Lebih lama</p>
          <ol class="gline">${slot(0)}${placed.map((it, k) => `<li class="gpl${S.marks.includes(it.id) ? " miss" : ""}${S.last && S.last.it === it ? " fresh" : ""}">${evTile(it, true)}</li>${slot(k + 1)}`).join("")}</ol>
          <p class="gk gk2">${IC("arrow-down")}Lebih baru</p>
        </div>`;
    };
    const click = ev => {
      const b = ev.target.closest("[data-slot]"); if (!b || S.done) return;
      const k = +b.dataset.slot, card = deck[S.i];
      const lo = k > 0 ? S.placed[k - 1].t : -Infinity, hi = k < S.placed.length ? S.placed[k].t : Infinity;
      const ok = card.t >= lo && card.t <= hi;
      const pos = S.placed.findIndex(x => x.t > card.t); const at = pos < 0 ? S.placed.length : pos;
      S.placed.splice(at, 0, card);
      if (ok) { S.score++; sfx("ok"); } else { S.life--; S.marks.push(card.id); sfx("bad"); }
      S.last = { ok, it: card }; S.i++;
      if (S.life <= 0 || S.i >= deck.length) S.done = true;
      render();
    };
    const renderEnd = () => {
      const marks = S.placed.slice(1).map(it => S.marks.includes(it.id) ? "🟥" : "🟩").join("");
      const shareText = `Random Timeline · Timeline Builder${isDaily ? " " + prettyDay(today()) : ""}\n${S.score} kartu tersusun\n${marks}`;
      const newBest = record(g.id, S.score, isDaily, shareText);
      cur.shareText = shareText; sfx(S.score >= 8 ? "win" : "done");
      const line = S.score >= 12 ? "Insting sejarahmu tajam sekali." : S.score >= 6 ? "Bagus. Garis waktumu makin rapi." : "Pemanasan dulu. Coba lagi, kartunya selalu berbeda.";
      stage.innerHTML = head(g, "", isDaily ? "Harian" : "") + endCard({ g, score: S.score, line, isDaily, shareText, newBest,
        extra: `<details class="grev"><summary>Lihat garis waktu kamu (${S.placed.length} kartu)</summary><ol class="gline small">${S.placed.map(it => `<li class="gpl${S.marks.includes(it.id) ? " miss" : ""}"><button type="button" class="gpbtn" data-ggoto="${esc(it.id)}">${evTile(it, true)}</button></li>`).join("")}</ol></details>` });
    };
    return { render, click };
  }

  // =====================================================================
  // 2. Year Guess
  // =====================================================================
  function gTahun(g, R, isDaily) {
    const MIN = -1300, MAX = new Date().getFullYear();
    // campuran era: 1 kuno, 1 abad 16-18, 3 modern
    const pick = (f, n) => shuffle(POOL.filter(it => !it.approx && f(yearOf(it))), R).slice(0, n);
    let rounds = [...pick(y => y < 1500, 1), ...pick(y => y >= 1500 && y < 1900, 1), ...pick(y => y >= 1900 && y < 1990, 2), ...pick(y => y >= 1990, 1)];
    rounds = shuffle(rounds, R);
    const S = { i: 0, guess: 1950, res: [], phase: "ask", hint: false };
    const pts = (y, gss) => Math.round(yearPts(y, gss) * (S.hint ? 0.7 : 1));
    // patokan: kejadian lain yang paling dekat tahunnya, supaya jawabannya terasa punya tempat
    const anchorOf = it => { const y = yearOf(it); let best = null; for (const x of POOL) { if (x === it || x.approx) continue; const d = Math.abs(yearOf(x) - y); if (d > 0 && d <= 15 && (!best || d < best.d)) best = { x, d }; } return best && best.x; };
    const label = y => y < 0 ? `${-y} SM` : String(y);
    const render = () => {
      if (S.i >= rounds.length) return renderEnd();
      const it = rounds[S.i], total = S.res.reduce((a, r) => a + r.p, 0);
      const r = S.res[S.i];
      stage.innerHTML = head(g, `<span class="gscore">${IC("target")}${nf(total)}</span>`, isDaily ? "Harian" : "") + `
        <div class="gyear">
          <p class="gk">Ronde ${S.i + 1} dari ${rounds.length}</p>
          <div class="gnow big">${evTile(it, S.phase !== "ask")}</div>
          ${S.phase === "ask" ? (S.hint ? (it.context ? `<p class="gctx hint">${IC("lightbulb")}<span><b>Petunjuk.</b> ${esc(maskYears(firstSentence(it.context, 240)))}</span></p>` : "")
            : `<button type="button" class="btn ghost ghintb" data-ghint>${IC("lightbulb")}Lihat petunjuk <em>(poin maks. 70%)</em></button>`) : ""}
          ${S.phase === "ask" ? `
          <div class="gyin">
            <output class="gyout" aria-live="polite">${label(S.guess)}</output>
            <input type="range" class="gyr" min="${MIN}" max="${MAX}" step="1" value="${S.guess}" aria-label="Tahun tebakan">
            <div class="gyscale" aria-hidden="true"><span>1300 SM</span><span>0</span><span>${MAX}</span></div>
            <div class="gystep">${[-100, -10, -1, 1, 10, 100].map(d => `<button type="button" class="btn ghost" data-dy="${d}">${d > 0 ? "+" : "−"}${Math.abs(d)}</button>`).join("")}</div>
          </div>
          <button type="button" class="btn dark gbig" data-gsubmit>${IC("crosshair")}Kunci tebakan</button>` : `
          <div class="gyres">
            <p><span>Tebakanmu</span><b>${label(r.g)}</b></p><p><span>Jawaban</span><b>${label(r.y)}</b></p><p><span>Meleset</span><b>${r.e === 0 ? "Tepat!" : nf(r.e) + " tahun"}</b></p>
            <p class="gyp"><span>Poin</span><b>+${nf(r.p)}</b></p>
          </div>
          <div class="gymeter" aria-hidden="true"><i style="width:${r.p / 10}%"></i></div>
          ${ctxLine(it)}
          ${(a => a ? `<p class="ganchor">${IC("map-pin")}<span>Sebagai patokan: <b>${esc(a.title)}</b> terjadi ${esc(fmtWhen(a))}.</span></p>` : "")(anchorOf(it))}
          <div class="grow2"><button type="button" class="btn ghost" data-ggoto="${esc(it.id)}">${IC("book-open")}Baca kejadian</button><button type="button" class="btn dark" data-gnext>${S.i + 1 < rounds.length ? "Ronde berikutnya" : "Lihat hasil"}${IC("arrow-right")}</button></div>`}
        </div>`;
    };
    const setGuess = v => { S.guess = Math.max(MIN, Math.min(MAX, Math.round(v))); const o = stage.querySelector(".gyout"), r = stage.querySelector(".gyr"); if (o) o.textContent = label(S.guess); if (r) r.value = S.guess; };
    const input = ev => { if (ev.target.matches(".gyr")) { setGuess(+ev.target.value); if (window.SFX && window.SFX.tick) window.SFX.tick((S.guess - MIN) / (MAX - MIN)); } };
    const click = ev => {
      if (ev.target.closest("[data-ghint]")) { S.hint = true; sfx("open"); render(); return; }
      const d = ev.target.closest("[data-dy]"); if (d) { setGuess(S.guess + +d.dataset.dy); sfx("tap"); return; }
      if (ev.target.closest("[data-gsubmit]")) {
        const it = rounds[S.i], y = yearOf(it), p = pts(y, S.guess);
        S.res[S.i] = { y, g: S.guess, e: Math.abs(y - S.guess), p }; S.phase = "show"; sfx(p >= 700 ? "ok" : p >= 300 ? "select" : "bad"); render(); return;
      }
      if (ev.target.closest("[data-gnext]")) { S.i++; S.phase = "ask"; S.hint = false; render(); }
    };
    const renderEnd = () => {
      const total = S.res.reduce((a, r) => a + r.p, 0);
      const sq = S.res.map(r => r.p >= 800 ? "🟩" : r.p >= 400 ? "🟨" : "🟥").join("");
      const shareText = `Random Timeline · Year Guess${isDaily ? " " + prettyDay(today()) : ""}\n${nf(total)}/5.000 ${sq}`;
      const newBest = record(g.id, total, isDaily, shareText); cur.shareText = shareText; sfx(total >= 3500 ? "win" : "done");
      const line = total >= 4000 ? "Kamu seperti punya kalender di kepala." : total >= 2500 ? "Lumayan! Kebanyakan tebakanmu di era yang benar." : "Sejarah memang panjang. Coba lagi dan perhatikan petunjuk di judul.";
      stage.innerHTML = head(g, "", isDaily ? "Harian" : "") + endCard({ g, score: total, max: 5000, line, isDaily, shareText, newBest,
        extra: `<ol class="gyrev">${rounds.map((it, k) => { const r = S.res[k]; return `<li><button type="button" class="gpbtn" data-ggoto="${esc(it.id)}"><span class="gev">${avatar(it, "chip")}<span class="gevt"><b>${esc(it.title)}</b><em>${esc(fmtWhen(it))} · ${r.e === 0 ? "tepat" : "meleset " + nf(r.e) + " th"}</em></span></span><span class="gyrp ${r.p >= 800 ? "hi" : r.p >= 400 ? "mid" : "lo"}">+${nf(r.p)}</span></button></li>`; }).join("")}</ol>` });
    };
    return { render, click, input };
  }

  // =====================================================================
  // 3. Rhyme Detector: situasi karangan, bukan berita nyata
  // =====================================================================
  const SCEN = [
    ["bubble", "Harga kartu koleksi langka naik sepuluh kali lipat dalam setahun. Tetanggamu yang tidak pernah berinvestasi meminjam uang untuk ikut membeli, karena 'harganya pasti naik terus'."],
    ["bubble", "Sebuah aplikasi baru belum pernah untung, tapi nilainya disebut lebih besar dari bank terbesar di negaranya. Semua orang membicarakannya di grup keluarga."],
    ["print", "Negeri Asterra kehabisan uang untuk membayar gaji pegawai. Bank sentralnya diperintahkan mencetak uang. Tiga bulan kemudian harga roti naik setiap minggu."],
    ["print", "Pemerintah Valdoria menutup defisit dengan meminta bank sentral membeli semua surat utangnya. Warga mulai menyimpan tabungan dalam dolar dan emas."],
    ["dollar", "Perusahaan di Negeri Merapa banyak meminjam dalam dolar karena bunganya murah. Lalu mata uang lokal jatuh 40 persen, dan cicilan mereka mendadak membengkak."],
    ["dollar", "Bunga di Amerika naik tajam. Investor asing menarik dana dari negara-negara berkembang, dan pemerintah yang utangnya dalam dolar mulai kesulitan membayar."],
    ["run", "Beredar kabar sebuah bank daerah kekurangan uang. Antrean nasabah mengular sejak subuh, padahal kemarin bank itu masih baik-baik saja."],
    ["run", "Sebuah bank digital kehilangan seperempat simpanannya dalam satu hari setelah nasabah saling mengirim pesan untuk menarik uang."],
    ["cap", "Untuk melawan kenaikan harga, pemerintah menetapkan harga maksimum minyak goreng. Seminggu kemudian rak-rak di toko kosong dan pasar gelap muncul."],
    ["cap", "Kota Lindar membatasi harga sewa rumah. Pemilik rumah berhenti merawat bangunan dan memilih menjual rumahnya daripada menyewakan."],
    ["tariff", "Negeri A memasang bea masuk 50 persen untuk baja dari Negeri B. Negeri B membalas dengan tarif untuk kedelai dari Negeri A. Petani di kedua negara mengeluh."],
    ["tariff", "Untuk melindungi pabrik lokal, sebuah negara melarang impor puluhan barang. Harga barang di dalam negeri naik dan ekspor negara itu ikut turun karena dibalas."],
    ["boom", "Harga batu bara dunia melonjak. Daerah tambang kebanjiran uang, pemerintah daerah membangun gedung megah, lalu harga jatuh dan proyek-proyek mangkrak."],
    ["boom", "Sebuah negara pengekspor minyak menikmati harga tinggi bertahun-tahun, lalu mata uangnya terlalu kuat sehingga pabrik dan pertaniannya kalah bersaing."],
    ["machine", "Pabrik garmen memasang mesin jahit otomatis. Seribu penjahit kehilangan pekerjaan, sementara lowongan teknisi mesin baru sulit diisi."],
    ["machine", "Perangkat lunak baru bisa menulis laporan dalam hitungan detik. Kantor-kantor berhenti merekrut staf administrasi, tapi permintaan untuk penyunting naik."],
    ["plague", "Wabah membuat banyak pekerja sakit atau meninggal. Pemilik kebun kesulitan mencari pemetik, dan upah pekerja yang tersisa naik tajam."],
    ["plague", "Setelah pandemi, banyak orang menolak kembali ke pekerjaan lama. Restoran menaikkan gaji dan tetap kekurangan karyawan."],
    ["war", "Untuk membiayai perang, Negeri Corvan memperkenalkan pajak penghasilan 'sementara'. Puluhan tahun setelah perang selesai, pajak itu masih ada."],
    ["war", "Belanja militer melonjak saat perang. Pemerintah meminjam besar-besaran dan setelah perang usai, utangnya baru lunas satu generasi kemudian."],
    ["leverage", "Sebuah dana investasi meminjam 30 kali modalnya untuk bertaruh. Harga bergerak sedikit ke arah yang salah, dan seluruh modalnya habis dalam seminggu."],
    ["leverage", "Rumah tangga membeli rumah dengan uang muka nol persen dan cicilan yang naik setiap tahun. Saat harga rumah berhenti naik, gagal bayar menjalar ke bank."]
  ];
  function gRima(g, R) {
    const P = (window.RHYMES && window.RHYMES.patterns) || [];
    const byId = id => P.find(p => p.id === id);
    const rounds = shuffle(SCEN.filter(s => byId(s[0])), R).slice(0, 8).map(([id, text]) => {
      const others = shuffle(P.filter(p => p.id !== id), R).slice(0, 3);
      return { id, text, opts: shuffle([byId(id), ...others], R) };
    });
    const S = { i: 0, pick: null, score: 0, marks: [] };
    const render = () => {
      if (S.i >= rounds.length) return renderEnd();
      const q = rounds[S.i], right = byId(q.id), done = S.pick != null;
      stage.innerHTML = head(g, `<span class="gscore">${IC("circle-check")}${S.score}</span>`) + `
        <div class="grima">
          <p class="gk">Situasi ${S.i + 1} dari ${rounds.length} · karangan</p>
          <blockquote class="gscen">${IC("newspaper")}<p>${esc(q.text)}</p></blockquote>
          <p class="gq">Pola sejarah mana yang sedang berulang?</p>
          <div class="gopts">${q.opts.map(p => `<button type="button" class="gopt${done ? (p.id === q.id ? " ok" : p.id === S.pick ? " bad" : "") : ""}" data-gpick="${p.id}" ${done ? "disabled" : ""}>${IC(p.icon)}<span>${esc(p.title)}</span></button>`).join("")}</div>
          ${done ? `<div class="gfb2 ${S.pick === q.id ? "ok" : "bad"}"><p><b>${S.pick === q.id ? "Tepat." : "Belum tepat."}</b> Ini mirip <b>${esc(right.title)}</b>: ${esc(right.line)}</p>
            ${(ex => ex.length ? `<p class="gk gexk">${IC("history")}Contoh nyata dari sejarah</p><div class="grex">${ex.map(([it, why]) => `<button type="button" class="gpbtn" data-ggoto="${esc(it.id)}">${evTile(it, true)}<span class="grexw">${esc(why)}</span></button>`).join("")}</div>` : "")(
              shuffle(right.events || [], R).map(([t, why]) => [evT(t), why]).filter(x => x[0]).slice(0, 2))}
            <div class="grow2"><button type="button" class="btn ghost" data-rima="${right.id}">${IC("repeat-2")}Lihat polanya</button><button type="button" class="btn dark" data-gnext>${S.i + 1 < rounds.length ? "Berikutnya" : "Lihat hasil"}${IC("arrow-right")}</button></div></div>` : ""}
        </div>`;
    };
    const click = ev => {
      const b = ev.target.closest("[data-gpick]");
      if (b && S.pick == null) { const q = rounds[S.i]; S.pick = b.dataset.gpick; const ok = S.pick === q.id; if (ok) S.score++; S.marks.push(ok); sfx(ok ? "ok" : "bad"); render(); return; }
      if (ev.target.closest("[data-gnext]")) { S.i++; S.pick = null; render(); }
    };
    const renderEnd = () => {
      const shareText = `Random Timeline · Rhyme Detector\n${S.score}/${rounds.length} ${S.marks.map(m => m ? "🟩" : "🟥").join("")}`;
      const newBest = record(g.id, S.score, false, shareText); cur.shareText = shareText; sfx(S.score >= 6 ? "win" : "done");
      const line = S.score >= 7 ? "Kamu bisa mencium pola sebelum orang lain sadar." : S.score >= 4 ? "Pola-polanya mulai kelihatan. Baca halaman Rhymes untuk mempertajam." : "Polanya memang mirip-mirip. Buka halaman Rhymes, lalu coba lagi.";
      stage.innerHTML = head(g) + endCard({ g, score: S.score, max: rounds.length, line, isDaily: false, shareText, newBest });
    };
    return { render, click };
  }

  // =====================================================================
  // 4. Who Said It?
  // =====================================================================
  function gSiapa(g, R) {
    const Q = (window.QUOTES || []).filter(q => q.by && q.text);
    const people = [...new Map(Q.map(q => [q.by, q])).values()];
    const rounds = shuffle(Q, R).slice(0, 8).map(q => {
      const same = people.filter(p => p.by !== q.by && p.tags && q.tags && p.tags.some(t => q.tags.includes(t)));
      const rest = people.filter(p => p.by !== q.by && !same.includes(p));
      const others = [...shuffle(same, R), ...shuffle(rest, R)].slice(0, 3);
      return { q, opts: shuffle([q, ...others], R).map(x => ({ by: x.by, role: x.role })) };
    });
    const face = by => { const it = TL.items.find(x => x.kind === "born" && x.person && x.person.name === by); return it ? avatar(it, "chip") : `<span class="av chip">${esc(by.split(/\s+/).slice(0, 2).map(w => w[0]).join(""))}</span>`; };
    const S = { i: 0, pick: null, score: 0, marks: [] };
    const render = () => {
      if (S.i >= rounds.length) return renderEnd();
      const { q, opts } = rounds[S.i], done = S.pick != null;
      stage.innerHTML = head(g, `<span class="gscore">${IC("circle-check")}${S.score}</span>`) + `
        <div class="gsiapa">
          <p class="gk">Kutipan ${S.i + 1} dari ${rounds.length}</p>
          <blockquote class="gquote"><p>“${esc(q.text)}”</p>${done && q.orig ? `<p class="gorig">“${esc(q.orig)}”</p>` : ""}</blockquote>
          <div class="gopts two">${opts.map(o => `<button type="button" class="gopt who${done ? (o.by === q.by ? " ok" : o.by === S.pick ? " bad" : "") : ""}" data-gwho="${esc(o.by)}" ${done ? "disabled" : ""}>${face(o.by)}<span><b>${esc(o.by)}</b><em>${esc(o.role || "")}</em></span></button>`).join("")}</div>
          ${done ? `<div class="gfb2 ${S.pick === q.by ? "ok" : "bad"}"><p><b>${S.pick === q.by ? "Benar." : "Belum tepat."}</b> Ini kata ${esc(q.by)}${q.role ? `, ${esc(q.role)}` : ""}.${q.src ? ` <span class="gsrc">Sumber: ${esc(q.src)}</span>` : ""}</p>
            ${(p => p && p.person.context ? `<p class="gctx">${face(q.by)}<span>${esc(firstSentence(p.person.context, 220))}</span></p>` : "")(TL.items.find(x => x.kind === "born" && x.person && x.person.name === q.by))}
            <div class="grow2">${(p => p ? `<button type="button" class="btn ghost" data-ggoto="${esc(p.id)}">${IC("user")}Lihat tokohnya</button>` : "")(TL.items.find(x => x.kind === "born" && x.person && x.person.name === q.by))}<button type="button" class="btn dark" data-gnext>${S.i + 1 < rounds.length ? "Berikutnya" : "Lihat hasil"}${IC("arrow-right")}</button></div></div>` : ""}
        </div>`;
    };
    const click = ev => {
      const b = ev.target.closest("[data-gwho]");
      if (b && S.pick == null) { const { q } = rounds[S.i]; S.pick = b.dataset.gwho; const ok = S.pick === q.by; if (ok) S.score++; S.marks.push(ok); sfx(ok ? "ok" : "bad"); render(); return; }
      if (ev.target.closest("[data-gnext]")) { S.i++; S.pick = null; render(); }
    };
    const renderEnd = () => {
      const shareText = `Random Timeline · Who Said It?\n${S.score}/${rounds.length} ${S.marks.map(m => m ? "🟩" : "🟥").join("")}`;
      const newBest = record(g.id, S.score, false, shareText); cur.shareText = shareText; sfx(S.score >= 6 ? "win" : "done");
      const line = S.score >= 7 ? "Kamu hafal gaya bicara para investor besar." : S.score >= 4 ? "Lumayan. Banyak kutipan yang terdengar mirip, ya?" : "Kutipan memang sering tertukar. Halaman Quotes bisa membantu.";
      stage.innerHTML = head(g) + endCard({ g, score: S.score, max: rounds.length, line, isDaily: false, shareText, newBest });
    };
    return { render, click };
  }

  // =====================================================================
  // 5. Central Bank Chair: model sederhana, angka karangan
  // =====================================================================
  const TARGET = 2.5, NEUTRAL = 1.5, QUARTERS = 12;
  const SHOCKS = [
    { h: "Harga minyak dunia melonjak", d: "Ongkos transportasi dan listrik naik. Harga ikut terdorong naik, sementara usaha melambat.", pi: 1.0, g: -0.3, next: { pi: 0.4 }, ex: "Embargo minyak 1973" },
    { h: "Gagal panen, harga beras naik", d: "Pangan adalah porsi besar belanja rumah tangga. Inflasi naik untuk sementara.", pi: 0.7 },
    { h: "Bunga di Amerika naik, dana asing keluar", d: "Rupiah melemah sehingga barang impor lebih mahal. Kalau bunga di dalam negeri jauh lebih rendah, tekanannya lebih besar.", pi: 0.4, g: -0.3, fx: true, ex: "Taper tantrum" },
    { h: "Kredit properti sedang booming", d: "Bank berlomba memberi KPR. Ekonomi terasa panas, tapi utang menumpuk.", g: 0.9, next: { g: -0.4 } },
    { h: "Krisis keuangan global", d: "Ekspor anjlok dan perusahaan menunda investasi. Permintaan melemah tajam.", g: -2.0, pi: -0.4, ex: "Lehman Brothers bangkrut" },
    { h: "Harga komoditas ekspor naik", d: "Pendapatan dari sawit dan batu bara melonjak. Belanja di dalam negeri ikut naik.", g: 0.7, pi: 0.2 },
    { h: "Wabah memaksa toko tutup", d: "Orang berhenti bepergian dan belanja. Ekonomi terpukul keras dalam satu kuartal.", g: -2.6, pi: -0.6, next: { g: 0.8 }, ex: "WHO menyatakan pandemi COVID-19" },
    { h: "Pemerintah menaikkan harga BBM bersubsidi", d: "Lonjakan sekali jalan. Bank sentral sering melihat apakah efeknya merembet ke harga lain.", pi: 0.9, ex: "Harga BBM subsidi naik 2022" }
  ];
  const STARTS = [
    { name: "Ekonomi terlalu panas", d: "Inflasi sudah di atas target dan kredit tumbuh cepat.", pi: 5, gap: 1.5, i: 4 },
    { name: "Ekonomi sedang lesu", d: "Pabrik mengurangi shift dan inflasi di bawah target.", pi: 1.5, gap: -2.5, i: 6 },
    { name: "Masa tenang", d: "Semua terlihat normal. Tapi kejutan biasanya datang saat semua merasa tenang.", pi: 2.8, gap: 0.2, i: 5.5 }
  ];
  function gBank(g, R) {
    const st = STARTS[Math.floor(R() * STARTS.length)];
    const plan = {}; const slots = shuffle([...Array(QUARTERS - 1).keys()].map(x => x + 1), R).slice(0, 4).sort((a, b) => a - b);
    shuffle(SHOCKS, R).slice(0, 4).forEach((s, k) => { plan[slots[k]] = s; });
    const S = { q: 0, pi: st.pi, gap: st.gap, i: st.i, hist: [{ pi: st.pi, gap: st.gap, i: st.i }], pending: {}, d: 0, note: null, loss: 0 };
    const growth = gap => 5 + 1.1 * gap, unemp = gap => Math.max(2, 5.2 - 0.45 * gap);
    const f1 = x => (Math.round(x * 10) / 10).toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const f2 = x => x.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const step = d => {
      const sh = plan[S.q + 1] || null; const pen = S.pending; S.pending = {};
      const i2 = Math.max(0, Math.round((S.i + d) * 100) / 100);
      const iEff = 0.5 * i2 + 0.5 * S.i;
      let spi = (sh && sh.pi || 0) + (pen.pi || 0), sg = (sh && sh.g || 0) + (pen.g || 0);
      if (sh && sh.fx && i2 < 5) spi += 0.4; // bunga terlalu rendah memperparah pelemahan kurs
      if (sh && sh.next) S.pending = { ...sh.next };
      const gap = 0.72 * S.gap - 0.32 * (iEff - S.pi - NEUTRAL) + sg;
      const anchor = 0.75 * TARGET + 0.25 * S.pi;
      const pi = 0.55 * S.pi + 0.45 * anchor + 0.3 * S.gap + spi;
      const prev = { pi: S.pi, gap: S.gap };
      S.pi = Math.round(pi * 100) / 100; S.gap = Math.round(gap * 100) / 100; S.i = i2; S.q++;
      S.loss += (S.pi - TARGET) ** 2 + 0.5 * S.gap ** 2;
      S.hist.push({ pi: S.pi, gap: S.gap, i: S.i });
      S.note = { sh, d, prev, why: explain(d, prev) };
    };
    const explain = (d, prev) => {
      const hot = prev.pi > TARGET + 1, cold = prev.pi < TARGET - 1, weak = prev.gap < -1, strong = prev.gap > 1;
      if (d > 0 && hot) return "Bunga naik saat inflasi tinggi: pinjaman lebih mahal, belanja melambat, dan harga mulai mereda. Efeknya baru terasa 1–2 kuartal kemudian.";
      if (d > 0 && weak) return "Bunga naik saat ekonomi lemah: hati-hati, pengangguran bisa makin tinggi.";
      if (d < 0 && weak) return "Bunga turun saat ekonomi lesu: kredit lebih murah, usaha dan belanja terdorong naik.";
      if (d < 0 && hot) return "Bunga turun saat inflasi sudah tinggi bisa membuat harga makin panas.";
      if (d === 0 && hot) return "Bunga ditahan padahal inflasi di atas target. Harga bisa terus memanas.";
      if (d === 0 && (weak || cold)) return "Bunga ditahan saat ekonomi lemah. Mungkin perlu dorongan.";
      if (d === 0) return "Bunga ditahan. Kadang tidak berbuat apa-apa adalah pilihan terbaik.";
      return strong ? "Ekonomi sedang kuat. Perhatikan apakah inflasi ikut naik." : "Perubahan kecil. Bank sentral biasanya bergerak bertahap.";
    };
    const score = () => Math.round(100 * Math.exp(-(S.loss / Math.max(1, S.q)) / 6));
    const tone = (v, lo, hi) => v < lo ? "lo" : v > hi ? "hi" : "ok";
    const chart = () => {
      const W = Math.round(Math.max(260, Math.min(760, (stage.clientWidth || 360) - 64))), H = W < 420 ? 190 : 220, pl = 34, pr = 92, pt = 12, pb = 24, n = QUARTERS;
      const vals = S.hist.flatMap(h => [h.pi, growth(h.gap)]).concat([TARGET + 1, TARGET - 1, 0, 8]);
      const lo = Math.floor(Math.min(...vals) - 0.5), hi = Math.ceil(Math.max(...vals) + 0.5);
      const x = k => pl + (W - pl - pr) * k / n, y = v => pt + (H - pt - pb) * (1 - (v - lo) / (hi - lo));
      const line = f => S.hist.map((h, k) => `${k ? "L" : "M"}${x(k).toFixed(1)} ${y(f(h)).toFixed(1)}`).join(" ");
      const ticks = []; const st = (hi - lo) > 8 ? 4 : 2; for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) ticks.push(v);
      const last = S.hist[S.hist.length - 1], k = S.hist.length - 1;
      let ly1 = y(last.pi), ly2 = y(growth(last.gap)); if (Math.abs(ly1 - ly2) < 16) { const m = (ly1 + ly2) / 2; if (ly1 < ly2) { ly1 = m - 8; ly2 = m + 8; } else { ly1 = m + 8; ly2 = m - 8; } }
      return `<figure class="gbchart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik inflasi dan pertumbuhan per kuartal">
        <rect x="${pl}" y="${y(TARGET + 1)}" width="${W - pl - pr}" height="${y(TARGET - 1) - y(TARGET + 1)}" class="gband"/>
        ${ticks.map(v => `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" class="ggrid"/><text x="${pl - 6}" y="${y(v) + 3.5}" text-anchor="end" class="gtick">${v}%</text>`).join("")}
        <text x="${pl}" y="${H - 5}" class="gtick">Kuartal 0</text><text x="${W - pr}" y="${H - 5}" text-anchor="end" class="gtick">${n}</text>
        <path d="${line(h => growth(h.gap))}" class="gl2"/><path d="${line(h => h.pi)}" class="gl1"/>
        <circle cx="${x(k)}" cy="${y(growth(last.gap))}" r="4" class="gd2"/><circle cx="${x(k)}" cy="${y(last.pi)}" r="4" class="gd1"/>
        <text x="${x(k) + 8}" y="${ly1 + 4}" class="glab">Inflasi</text><text x="${x(k) + 8}" y="${ly2 + 4}" class="glab">Pertumbuhan</text>
      </svg><figcaption><span class="glegi"><span class="gleg l1"></span>Inflasi</span><span class="glegi"><span class="gleg l2"></span>Pertumbuhan</span><span class="glegi"><span class="gleg gbd"></span>Target inflasi ${f1(TARGET - 1)}–${f1(TARGET + 1)}%</span></figcaption></figure>`;
    };
    const stats = () => `<div class="gbstats">
      <div class="gst ${tone(S.pi, TARGET - 1, TARGET + 1)}"><span>Inflasi</span><b>${f1(S.pi)}%</b><em>target ${f1(TARGET)}% ± 1</em></div>
      <div class="gst ${tone(growth(S.gap), 4, 6.5)}"><span>Pertumbuhan</span><b>${f1(growth(S.gap))}%</b><em>normal sekitar 5%</em></div>
      <div class="gst ${tone(-unemp(S.gap), -6.2, 0)}"><span>Pengangguran</span><b>${f1(unemp(S.gap))}%</b><em>makin rendah makin baik</em></div>
      <div class="gst rate"><span>Suku bunga</span><b>${f2(S.i)}%</b><em>keputusanmu</em></div></div>`;
    const choices = [[-0.5, "−0,50"], [-0.25, "−0,25"], [0, "Tahan"], [0.25, "+0,25"], [0.5, "+0,50"]];
    const render = () => {
      if (S.q >= QUARTERS) return renderEnd();
      const nt = S.note;
      const news = S.q === 0 ? `<div class="gnews start">${IC("landmark")}<div><b>Hari pertamamu: ${esc(st.name)}</b><p>${esc(st.d)} Setiap kuartal kamu memilih suku bunga. Efeknya datang terlambat, jadi pikirkan ke depan.</p></div></div>`
        : `<div class="gnews${nt.sh ? " shock" : ""}">${IC(nt.sh ? "newspaper" : "circle-check")}<div><b>${nt.sh ? esc(nt.sh.h) : "Kuartal tanpa kejutan besar"}</b><p>${nt.sh ? esc(nt.sh.d) + " " : ""}${esc(nt.why)}</p>
          ${(x => x ? `<p class="gk gexk">Mirip kejadian nyata</p><button type="button" class="gpbtn" data-ggoto="${esc(x.id)}">${evTile(x, true)}</button>` : "")(nt.sh && nt.sh.ex && evT(nt.sh.ex))}</div></div>
          <details class="gwhy"><summary>${IC("route")}Apa efek keputusanmu tadi?</summary>${chainHtml(nt.d)}</details>`;
      stage.innerHTML = head(g, `<span class="gscore">${IC("gauge")}${score()}</span>`) + `
        <div class="gbank">
          <p class="gk">Kuartal ${S.q + 1} dari ${QUARTERS} · angka simulasi, bukan data nyata</p>
          ${news}
          ${stats()}
          ${chart()}
          <p class="gq">Keputusan suku bunga kuartal ini</p>
          <div class="gbch" role="group" aria-label="Ubah suku bunga">${choices.map(([d, l]) => `<button type="button" class="gbc${d === 0 ? " hold" : d > 0 ? " up" : " down"}" data-gd="${d}">${d > 0 ? IC("trending-up") : d < 0 ? IC("trending-down") : IC("minus")}<span>${l}</span></button>`).join("")}</div>
        </div>`;
    };
    const click = ev => { const b = ev.target.closest("[data-gd]"); if (!b) return; const d = +b.dataset.gd; step(d); sfx(d > 0 ? "select" : d < 0 ? "tap" : "page"); render(); };
    const renderEnd = () => {
      const sc = score(); const grade = sc >= 85 ? "A" : sc >= 70 ? "B" : sc >= 50 ? "C" : sc >= 30 ? "D" : "E";
      const avgPi = S.hist.slice(1).reduce((a, h) => a + h.pi, 0) / QUARTERS;
      const inBand = S.hist.slice(1).filter(h => Math.abs(h.pi - TARGET) <= 1).length;
      const shareText = `Random Timeline · Central Bank Chair\nNilai ${grade} (${sc}/100), inflasi di target ${inBand}/${QUARTERS} kuartal`;
      const newBest = record(g.id, sc, false, shareText); cur.shareText = shareText; sfx(sc >= 70 ? "win" : "done");
      const line = { A: "Pasar percaya padamu. Inflasi terkendali tanpa mengorbankan pekerjaan.", B: "Kerja yang solid. Beberapa kuartal sempat goyah, tapi kamu membawanya kembali.", C: "Lumayan, tapi ekonomi sempat terlalu panas atau terlalu dingin.", D: "Berat, ya? Ingat: efek suku bunga datang terlambat.", E: "Ekonomi keluar jalur. Coba bergerak lebih awal, sedikit demi sedikit." }[grade];
      stage.innerHTML = head(g) + endCard({ g, score: sc, max: 100, line: `<b class="ggrade g${grade}">Nilai ${grade}</b> ${esc(line)}`, isDaily: false, shareText, newBest,
        extra: `${stats()}${chart()}<p class="gnote">Rata-rata inflasi ${f1(avgPi)}%, di dalam target ${inBand} dari ${QUARTERS} kuartal. Model ini sangat disederhanakan untuk belajar.</p>
        <div class="grow2"><button type="button" class="btn ghost" data-gunit="${unitIndex("u22") ?? unitIndex("u3")}">${IC("graduation-cap")}Pelajari suku bunga acuan</button></div>` });
    };
    return { render, click };
  }
  const unitIndex = uid => { const L = window.LEARN; if (!L || !L.units) return null; const i = L.units.findIndex(u => u.id === uid); return i < 0 ? null : i; };

  // ---- mulai
  paintHub();
  addEventListener("tl:pane", e => { if (e.detail === "main" && stage.hidden) paintHub(); });
  window.GAMES = { start, list: GAMES.map(g => g.id) };
})();
