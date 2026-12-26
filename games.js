// Games: lima permainan pendek dari isi Timeline, Rhymes, Quotes, dan pelajaran bank sentral.
// Semua state disimpan di localStorage lewat TL.store ("tl.games").
(() => {
  const TL = window.TL; if (!TL) return;
  const { esc, IC, store, toast, avatar, fmtWhen, yr, jumpTo, sfx } = TL;
  const root = document.getElementById("main"); if (!root) return;
  const hub = root.querySelector("#ghub"), stage = root.querySelector("#gstage"), daily = root.querySelector("#gdaily");
  const BULAN = window.TL_MON, LOC = window.TL_LOC;
  const nf = n => Math.round(n).toLocaleString(LOC);
  const TLT = s => (window.TL_T ? window.TL_T(s) : s); // judul dan tanggal yang dipakai di dalam kalimat
  const unitOf = (g, n) => LL(g.unit, n === 1 ? g.unit.replace(/s$/, "") : g.unit);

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
  const POOL = TL.items.filter(it => it.kind === "event" && !it.personal && it.date && Number.isFinite(it.t) && !/\d{3,4}/.test(it.title) && !/\d{3,4}/.test(TLT(it.title)) && it.title.length <= 90);
  const yearOf = it => it.date.y;

  // =====================================================================
  // Definisi game
  // =====================================================================
  const GAMES = [
    { id: "susun", title: "Timeline Builder", ic: "layers", tag: LL("Kejadian", "Events"),
      desc: LL("Selipkan setiap kejadian di posisi yang benar. Tiga nyawa, berapa yang bisa kamu susun?", "Slip each event into the right spot. Three lives. How many can you place?"), unit: LL("kartu", "cards"), daily: true },
    { id: "tahun", title: "Year Guess", ic: "crosshair", tag: LL("Kejadian", "Events"),
      desc: LL("Tebak tahun dari lima kejadian. Makin dekat, makin besar poinnya.", "Guess the year of five events. The closer you get, the more points you earn."), unit: LL("poin", "points"), daily: true },
    { id: "rima", title: "Rhyme Detector", ic: "repeat-2", tag: LL("Pola", "Rhymes"),
      desc: LL("Baca situasi karangan, lalu tebak pola sejarah mana yang sedang berulang.", "Read a made-up situation, then guess which pattern from history is repeating."), unit: LL("benar", "correct") },
    { id: "siapa", title: "Who Said It?", ic: "quote", tag: LL("Kutipan", "Quotes"),
      desc: LL("Kutipan asli dari investor dan pemikir. Siapa yang mengatakannya?", "Real quotes from investors and thinkers. Who said it?"), unit: LL("benar", "correct") },
    { id: "bank", title: "Central Bank Chair", ic: "landmark", tag: LL("Simulasi", "Simulation"),
      desc: LL("Pegang suku bunga selama tiga tahun. Jaga inflasi dekat target tanpa mematikan ekonomi.", "Run interest rates for three years. Keep inflation near target without killing the economy."), unit: LL("skor", "points") }
  ];
  const gById = id => GAMES.find(g => g.id === id);

  // =====================================================================
  // Hub
  // =====================================================================
  const streakNow = () => { const t = today(); return G.streak.last === t || G.streak.last === dayBefore(t) ? G.streak.n : 0; };
  const paintDaily = () => {
    const t = today(), d = G.daily[t] || {}, n = streakNow();
    const item = id => { const g = gById(id), done = d[id] != null;
      return `<button type="button" class="gdb${done ? " done" : ""}" data-gdaily="${id}">${IC(done ? "circle-check" : g.ic)}<span><b>${esc(g.title)}</b><em>${done ? `${nf(d[id])} ${unitOf(g, d[id])} · ${LL("lihat hasil", "see result")}` : LL("Belum dimainkan", "Not played yet")}</em></span>${IC("arrow-right")}</button>`; };
    daily.innerHTML = `<div class="gdhead"><p class="gdk">${IC("calendar-check")}Daily Challenge · ${prettyDay(t).replace(/ \d+$/, "")}</p><p class="gdstreak" title="${LL("Hari berturut-turut menyelesaikan tantangan harian", "Days in a row you finished the daily challenge")}">${IC("flame")}<b>${n}</b> ${LL("hari", n === 1 ? "day" : "days")}</p></div>
      <p class="gdsub">${LL("Soalnya sama untuk semua orang hari ini. Satu kali main, lalu bagikan hasilnya.", "Same questions for everyone today. One try, then share your result.")}</p>
      <div class="gdrow">${item("susun")}${item("tahun")}</div>`;
  };
  const paintHub = () => {
    hub.innerHTML = GAMES.map(g => {
      const b = G.best[g.id];
      return `<button type="button" class="gcard" data-game="${g.id}">
        <span class="gci">${IC(g.ic)}</span>
        <span class="gct"><em>${esc(g.tag)}</em><b>${esc(g.title)}</b><span>${esc(g.desc)}</span></span>
        <span class="gcb">${b != null ? `${IC("trophy")}${LL("Terbaik", "Best")} ${nf(b)} ${unitOf(g, b)}` : `${IC("play")}${LL("Main", "Play")}`}</span>
      </button>`;
    }).join("");
    paintDaily();
  };
  const showHub = () => { stage.hidden = true; stage.innerHTML = ""; hub.hidden = false; daily.hidden = false; paintHub(); };
  const openStage = () => { hub.hidden = true; daily.hidden = true; stage.hidden = false; };
  const scrollTop = () => { const top = root.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 80); if (Math.abs(scrollY - top) > 40) scrollTo({ top, behavior: TL.reduceMotion() ? "auto" : "smooth" }); };

  const head = (g, extra = "", mode = "") => `<div class="ghead">
      <button type="button" class="gback" data-gback aria-label="${LL("Kembali ke daftar game", "Back to all games")}">${IC("arrow-left")}</button>
      <div class="ghtx"><p>${IC(g.ic)}${esc(g.tag)}${mode ? ` · ${esc(mode)}` : ""}</p><h3>${esc(g.title)}</h3></div>
      <div class="ghx">${extra}<button type="button" class="ghelp" data-ghelp aria-label="${LL("Cara main", "How to play")} ${esc(g.title)}" title="${LL("Cara main", "How to play")}">${IC("circle-help")}</button></div></div>`;

  // Wizlet berdiri di atas kartu soal: membacakan soal, hasil jawaban, dan cara mainnya. Ketuk untuk mengulang (sound.js).
  const talk = delay => { if (window.VOICE) window.VOICE.auto(() => stage.hidden ? null : stage.querySelector("[data-vo]"), delay); };
  const prompt = (label, mood = "hmm", speech = "") => `<div class="gpr"${speech ? ` data-v="${esc(speech)}"` : ""}><p class="gk">${label}</p>${TL.WZB(mood, "wz-g", 56)}</div>`;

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
    try { await navigator.clipboard.writeText(text); toast(LL("Hasil disalin, tinggal tempel", "Result copied, ready to paste")); sfx("copy"); }
    catch { toast(LL("Tidak bisa menyalin otomatis", "Couldn't copy automatically")); }
  };
  const endCard = ({ g, score, max, line, isDaily, shareText, newBest, extra = "" }) => `
    <div class="gend" data-vo="main">
      ${TL.WZB(newBest ? "party" : "yay", "wz-end", 104)}
      <p class="gek">${IC(newBest ? "trophy" : "flag")}${newBest ? LL("Rekor baru!", "New record!") : LL("Selesai", "Done")}</p>
      <p class="gescore"><b>${nf(score)}</b>${max ? `<span>/ ${nf(max)}</span>` : ""} <em>${esc(unitOf(g, score))}</em></p>
      <p class="geline" data-v>${line}</p>
      ${extra}
      <div class="geact">
        ${shareText ? `<button type="button" class="btn ghost" data-gshare>${IC("share-2")}${LL("Bagikan", "Share")}</button>` : ""}
        ${isDaily ? "" : `<button type="button" class="btn" data-gagain>${IC("rotate-ccw")}${LL("Main lagi", "Play again")}</button>`}
        <button type="button" class="btn ghost" data-gback>${IC("gamepad-2")}${LL("Game lain", "Other games")}</button>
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
      stage.innerHTML = head(g, "", LL("Harian", "Daily")) + endCard({ g, score: sc, max: id === "tahun" ? 5000 : 0, line: LL("Kamu sudah menyelesaikan tantangan harian ini. Besok ada soal baru.", "You've finished this daily challenge. New questions tomorrow."), isDaily: true, shareText: st });
      scrollTop(); return;
    }
    const R = isDaily ? rng(hash(t + ":" + id)) : Math.random;
    const make = { susun: gSusun, tahun: gTahun, rima: gRima, siapa: gSiapa, bank: gBank }[id];
    openStage(); cur = make(g, R, isDaily); cur.g = g;
    if (!G.intro[id]) showIntro(); else cur.render();
    scrollTop(); sfx("start"); talk(420);
  };
  // layar "cara main" bergambar: muncul sekali per game, bisa dibuka lagi lewat tombol tanya
  const showIntro = () => { if (!cur) return; cur.inIntro = true; stage.innerHTML = head(cur.g) + introHtml(cur.g); };

  stage.addEventListener("click", ev => {
    if (ev.target.closest("[data-gback]")) { sfx("close"); showHub(); scrollTop(); if (window.VOICE) window.VOICE.reset(); return; }
    if (ev.target.closest("[data-ghelp]")) { sfx("open"); showIntro(); talk(320); return; }
    if (ev.target.closest("[data-gplay]")) { if (cur) { G.intro[cur.g.id] = 1; save(); cur.inIntro = false; sfx("start"); cur.render(); scrollTop(); talk(420); } return; }
    if (ev.target.closest("[data-gshare]")) { if (cur && cur.shareText) share(cur.shareText); return; }
    if (ev.target.closest("[data-gagain]")) { if (cur) start(cur.g.id, false); return; }
    const go = ev.target.closest("[data-ggoto]"); if (go) { jumpTo(go.dataset.ggoto); return; }
    const un = ev.target.closest("[data-gunit]"); if (un) { TL.openUnit(+un.dataset.gunit); return; }
    if (cur && cur.click && !cur.inIntro) { cur.click(ev); talk(620); }
  });
  stage.addEventListener("input", ev => { if (cur && cur.input) cur.input(ev); });
  hub.addEventListener("click", ev => { const b = ev.target.closest("[data-game]"); if (b) { sfx("open"); start(b.dataset.game); } });
  daily.addEventListener("click", ev => { const b = ev.target.closest("[data-gdaily]"); if (b) { sfx("open"); start(b.dataset.gdaily, true); } });

  const lives = n => `<span class="glives" aria-label="${n} ${LL("nyawa", n === 1 ? "life" : "lives")}">${[0, 1, 2].map(i => IC("heart", i < n ? "on" : "")).join("")}</span>`;
  const evTile = (it, showDate) => `<span class="gev">${avatar(it, "chip")}<span class="gevt"><b>${esc(it.title)}</b>${showDate ? `<em>${esc(fmtWhen(it))}</em>` : ""}</span></span>`;
  const evT = t => TL.evByTitle.get(t) || null;
  // potongan konteks: kalimat pertama, angka tahun disamarkan kalau diminta (untuk petunjuk)
  const firstSentence = (txt, n = 190) => { const m = String(txt || "").match(/^.+?[.!?](\s|$)/); let x = (m ? m[0] : String(txt || "")).trim(); if (x.length > n) x = x.slice(0, n - 1).replace(/\s+\S*$/, "") + "…"; return x; };
  const maskYears = txt => String(txt).replace(/\b\d{3,4}(-an|s)?\b/g, "····");
  const ctxLine = (it, label = LL("Konteks", "Context"), v = false) => it && it.context ? `<p class="gctx"${v ? " data-v" : ""}>${IC("lightbulb")}<span><b>${esc(label)}.</b> ${esc(firstSentence(it.context))}</span></p>` : "";
  const yearPts = (y, gss) => { const MAX = new Date().getFullYear(); const sc = Math.max(8, (MAX + 4 - y) / 8); const e = Math.abs(y - gss); return e === 0 ? 1000 : Math.round(1000 * Math.exp(-e / sc)); };

  const step = (n, title, body) => `<li class="gis"><span class="gisn">${n}</span><div><b data-v>${esc(title)}</b><p>${body}</p></div></li>`;
  const introWrap = (g, lead, demo, steps, tip) => `<div class="gintro" data-vo="main">
      <div class="le-say">${TL.WZB("hi")}<p class="gilead le-bub" data-v>${esc(lead)}</p></div>
      <figure class="gidemo"><p class="gk">${IC("sparkles")}${LL("Contoh", "Example")}</p>${demo}</figure>
      <ol class="gisteps">${steps}</ol>
      ${tip ? `<p class="gitip">${IC("lightbulb")}<span>${tip}</span></p>` : ""}
      <button type="button" class="btn dark gbig" data-gplay>${IC("play")}${LL("Mulai main", "Start playing")}</button>
    </div>`;
  const introHtml = g => {
    if (g.id === "susun") {
      const A = evT("Sarinah, toserba pertama Indonesia, dibuka"), B = evT("Plaza Indonesia dibuka"), C = evT("Grand Indonesia dibuka"), X = evT("Mal Taman Anggrek dibuka");
      const demo = A && B && C && X ? `<div class="gdsus">
          <div class="gnow"><p class="gk">${LL("Kartu berikutnya", "Next card")}</p>${evTile(X, false)}</div>
          <ol class="gline small">
            <li class="gpl">${evTile(A, true)}</li>
            <li class="gpl">${evTile(B, true)}</li>
            <li class="gdslot">${IC("arrow-down")}<span>${LL("Taruh di sini: Mal Taman Anggrek dibuka <b>1996</b>, setelah 1990 dan sebelum 2006", "Place it here: Mal Taman Anggrek opened in <b>1996</b>, after 1990 and before 2006")}</span></li>
            <li class="gpl">${evTile(C, true)}</li>
          </ol></div>` : "";
      return introWrap(g, LL("Susun kejadian sejarah dari yang paling lama ke yang paling baru. Kamu melihat judulnya saja, tanpa tahun.", "Put events from history in order, oldest to newest. You only see the title, not the year."), demo,
        step(1, LL("Baca kartu berikutnya", "Read the next card"), LL("Pikirkan: kira-kira terjadi zaman apa? Sebelum atau sesudah kartu yang sudah ada?", "Think: roughly when did it happen? Before or after the cards already on the line?")) +
        step(2, LL("Pilih celah", "Pick a gap"), LL("Tekan <i>Taruh di sini</i> di antara dua kartu. Kartu atas lebih lama, kartu bawah lebih baru.", "Tap <i>Place it here</i> between two cards. Older cards sit higher, newer ones lower.")) +
        step(3, LL("Lihat konteksnya", "See the context"), LL("Benar atau salah, kartu langsung masuk ke tempat yang tepat lengkap dengan tahun dan konteks singkatnya. Salah tiga kali, permainan selesai.", "Right or wrong, the card moves to its correct spot, with the year and a short context. Three mistakes and the game ends.")),
        LL("Pakai patokan yang kamu tahu. Misalnya, kalau sebuah mal dibuka setelah Plaza Indonesia (1990), ia pasti di bawah kartu itu.", "Use what you already know as an anchor. For example, a mall that opened after Plaza Indonesia (1990) must go below that card."));
    }
    if (g.id === "tahun") {
      const E = evT("Djarum membeli BCA"), y = E ? E.date.y : 2002, gs = y - 4, p = yearPts(y, gs), lo = y - 12, hi = y + 8, pos = v => ((v - lo) / (hi - lo) * 100).toFixed(1);
      const demo = `${E ? `<div class="gnow">${evTile(E, false)}</div>` : ""}
        <div class="gdruler" role="img" aria-label="${LL(`Tebakan ${gs}, jawaban ${y}, meleset 4 tahun`, `Guess ${gs}, answer ${y}, off by 4 years`)}">
          <div class="gdbar"><i class="gdgap" style="left:${pos(gs)}%;width:${(pos(y) - pos(gs)).toFixed(1)}%"></i>
            <span class="gdmk guess" style="left:${pos(gs)}%"><em>${LL("Tebakan", "Guess")}</em><b>${gs}</b></span>
            <span class="gdmk ans" style="left:${pos(y)}%"><em>${LL("Jawaban", "Answer")}</em><b>${y}</b></span></div>
          <div class="gdends"><span>${lo}</span><span>${hi}</span></div>
        </div>
        <p class="gdres">${LL(`Meleset 4 tahun → <b>+${nf(p)} poin</b>. Tepat → 1.000 poin.`, `Off by 4 years → <b>+${nf(p)} points</b>. Exact → 1,000 points.`)}</p>`;
      return introWrap(g, LL("Lima kejadian, lima tebakan tahun. Makin dekat tebakanmu, makin besar poinnya.", "Five events, five guesses. The closer your guess, the more points you get."), demo,
        step(1, LL("Baca judulnya", "Read the title"), LL("Cari petunjuk di judul: nama tokoh, teknologi, atau negara yang baru ada di zaman tertentu.", "Look for clues: a person, a technology or a country that only existed in a certain era.")) +
        step(2, LL("Geser atau tekan tombol", "Slide or tap"), LL("Geser penggaris tahun, lalu rapikan dengan tombol ±1, ±10, ±100.", "Drag the year slider, then fine-tune with the ±1, ±10 and ±100 buttons.")) +
        step(3, LL("Butuh bantuan? Buka petunjuk", "Need help? Open a hint"), LL("Petunjuk menampilkan potongan konteks kejadian dengan angka tahun disamarkan. Poin maksimal ronde itu jadi 70%.", "The hint shows a bit of context with the years hidden. The most you can score that round drops to 70%.")),
        LL("Untuk kejadian kuno, meleset beberapa puluh tahun masih dapat poin lumayan. Untuk kejadian modern, meleset 10 tahun sudah terasa.", "For ancient events, being off by a few decades still scores well. For modern ones, 10 years already hurts."));
    }
    if (g.id === "rima") {
      const P = (window.RHYMES && window.RHYMES.patterns) || [], b = P.find(x => x.id === "bubble");
      const ex = b ? b.events.slice(0, 2).map(([t]) => evT(t)).filter(Boolean) : [];
      const demo = b ? `<div class="gdflow">
          <div class="gdbox"><p class="gk">${IC("newspaper")}${LL("Situasi karangan", "Made-up situation")}</p><p>${esc(SCEN[0][1])}</p></div>
          <span class="gdarrow">${IC("arrow-down")}</span>
          <div class="gdbox pat"><p class="gk">${IC(b.icon)}${LL("Pola sejarah", "Pattern from history")}</p><p><b>${esc(b.title)}</b>: ${esc(b.line)}</p></div>
          <span class="gdarrow">${IC("arrow-down")}</span>
          <div class="gdbox"><p class="gk">${IC("history")}${LL("Pernah terjadi", "It happened before")}</p><div class="gdevs">${ex.map(it => evTile(it, true)).join("")}</div></div>
        </div>` : "";
      return introWrap(g, LL("Sejarah tidak berulang persis, tapi polanya berima. Baca situasi rekaan, lalu tebak pola lama mana yang sedang terulang.", "History doesn't repeat exactly, but its patterns rhyme. Read a made-up situation, then guess which old pattern is back."), demo,
        step(1, LL("Baca situasinya", "Read the situation"), LL("Semua situasi di game ini karangan, bukan berita nyata. Fokus pada sebab dan akibatnya.", "Every situation in this game is made up, not real news. Focus on cause and effect.")) +
        step(2, LL("Pilih polanya", "Pick the pattern"), LL("Empat pilihan pola, misalnya gelembung spekulasi, cetak uang, atau bank run.", "Four patterns to choose from, such as a speculative bubble, printing money or a bank run.")) +
        step(3, LL("Lihat contoh nyatanya", "See the real thing"), LL("Setelah menjawab, kamu melihat kejadian sungguhan dari sejarah yang punya pola sama.", "After you answer, you see real events from history with the same pattern.")), "");
    }
    if (g.id === "siapa") {
      const Q = (window.QUOTES || []).find(q => q.by === "Warren Buffett") || (window.QUOTES || [])[0];
      const face = by => { const it = TL.items.find(x => x.kind === "born" && x.person && x.person.name === by); return it ? avatar(it, "chip") : `<span class="av chip">${esc(by[0])}</span>`; };
      const demo = Q ? `<blockquote class="gquote"><p>“${esc(Q.text)}”</p></blockquote>
        <div class="gopts two"><span class="gopt who ok">${face(Q.by)}<span><b>${esc(Q.by)}</b><em>${esc(Q.role || "")}</em></span></span><span class="gopt who">${face("Peter Lynch")}<span><b>Peter Lynch</b><em>${LL("Investor, Amerika", "Investor, America")}</em></span></span></div>
        <p class="gdres">${IC("book-open")}${LL("Sumber", "Source")}: ${esc(Q.src || "")}</p>` : "";
      return introWrap(g, LL("Delapan kutipan asli dari investor, pengusaha, dan pemikir. Tebak siapa yang mengatakannya.", "Eight real quotes from investors, business owners and thinkers. Guess who said each one."), demo,
        step(1, LL("Baca kutipannya", "Read the quote"), LL("Perhatikan gaya dan topiknya: investasi, risiko, kerja keras, atau hidup.", "Notice the style and the topic: investing, risk, hard work or life.")) +
        step(2, LL("Pilih orangnya", "Pick the person"), LL("Pilihan biasanya orang yang mirip, misalnya sesama investor nilai.", "The options are usually similar people, such as fellow value investors.")) +
        step(3, LL("Baca sumber dan profilnya", "Read the source and profile"), LL("Setelah menjawab, kamu melihat kalimat aslinya, sumbernya, dan bisa membuka profil tokohnya.", "After you answer, you see the source and can open the person's profile.")), "");
    }
    if (g.id === "bank") {
      const V = evT("Volcker menaikkan suku bunga");
      const demo = `${chainHtml(0.25)}${V ? `<p class="gk gexk">${LL("Contoh nyata", "Real example")}</p><button type="button" class="gpbtn" data-ggoto="${esc(V.id)}">${evTile(V, true)}</button>` : ""}`;
      return introWrap(g, LL("Kamu ketua bank sentral selama 12 kuartal. Jaga inflasi dekat target 2,5% tanpa membuat ekonomi mati.", "You run the central bank for 12 quarters. Keep inflation near the 2.5% target without killing the economy."), demo,
        step(1, LL("Baca berita kuartal ini", "Read this quarter's news"), LL("Ada kejutan: harga minyak, wabah, dana asing keluar. Kejutannya mirip kejadian nyata.", "Shocks will hit: oil prices, an outbreak, foreign money leaving. They mirror real events.")) +
        step(2, LL("Pilih suku bunga", "Set the interest rate"), LL("Naikkan untuk mendinginkan harga, turunkan untuk mendorong ekonomi, atau tahan.", "Raise it to cool prices, cut it to boost the economy, or hold.")) +
        step(3, LL("Ingat jedanya", "Remember the delay"), LL("Efek suku bunga baru terasa 1–2 kuartal kemudian, seperti di dunia nyata.", "Rate changes take 1–2 quarters to be felt, just like in real life.")),
        LL("Angka di game ini simulasi sederhana, bukan data nyata.", "The numbers in this game are a simple simulation, not real data."));
    }
    return "";
  };
  // rantai sebab-akibat suku bunga, menyala sesuai arah keputusan
  const chainHtml = d => {
    const up = d > 0, dn = d < 0;
    const steps = up ? [["trending-up", LL("Suku bunga naik", "Interest rate goes up")], ["credit-card", LL("Kredit dan cicilan lebih mahal", "Loans and instalments cost more")], ["shopping-cart", LL("Belanja dan investasi melambat", "Spending and investment slow down")], ["trending-down", LL("Harga mereda", "Prices cool")]]
      : dn ? [["trending-down", LL("Suku bunga turun", "Interest rate goes down")], ["hand-coins", LL("Kredit lebih murah", "Loans get cheaper")], ["shopping-cart", LL("Belanja dan investasi naik", "Spending and investment rise")], ["trending-up", LL("Ekonomi tumbuh, harga bisa ikut naik", "The economy grows, prices may rise too")]]
      : [["minus", LL("Suku bunga ditahan", "Interest rate stays put")], ["scale", LL("Biaya kredit tetap", "Loan costs stay the same")], ["clock", LL("Efek keputusan sebelumnya masih berjalan", "Earlier decisions are still working through")]];
    return `<div class="gchain ${up ? "up" : dn ? "down" : "hold"}" aria-label="${LL("Rantai efek suku bunga", "How the interest rate works through the economy")}">${steps.map(([i, t], k) => `${k ? `<span class="gcarr">${IC("arrow-right")}</span>` : ""}<span class="gcst">${IC(i)}<b>${esc(t)}</b></span>`).join("")}</div>
      <p class="gclag">${IC("clock")}${LL("Efeknya baru terasa 1–2 kuartal kemudian.", "It takes 1–2 quarters to be felt.")}</p>`;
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
      const slot = k => `<li class="gslot"><button type="button" class="gsbtn" data-slot="${k}">${IC("plus")}<span>${LL("Taruh di sini", "Place it here")}</span></button></li>`;
      const fb = S.last ? `<div class="gfbw"><p class="gfb ${S.last.ok ? "ok" : "bad"}" role="status">${IC(S.last.ok ? "circle-check" : "circle-x")}<span>${S.last.ok ? `${LL("Tepat!", "Correct!")} ` : `${LL(LL("Belum tepat.", "Not quite."), "Not quite.")} `}${LL(`<b>${esc(S.last.it.title)}</b> terjadi ${esc(fmtWhen(S.last.it))}.`, `<b>${esc(TLT(S.last.it.title))}</b>: ${esc(TLT(fmtWhen(S.last.it)))}.`)}</span></p>${ctxLine(S.last.it)}</div>` : "";
      stage.innerHTML = head(g, `${lives(S.life)}<span class="gscore">${IC("layers")}${S.score}</span>`, isDaily ? LL("Harian", "Daily") : "") + `
        <div class="gsus" data-vo="main">
          ${prompt(LL("Kartu berikutnya", "Next card"), !S.last ? "hmm" : S.last.ok ? "yay" : "sad", `${S.last ? `${S.last.ok ? LL("Tepat!", "Correct!") : LL("Belum tepat.", "Not quite.")} ${LL(`${S.last.it.title} terjadi ${/^\d+$/.test(fmtWhen(S.last.it)) ? "tahun " : ""}${fmtWhen(S.last.it)}.`, `${TLT(S.last.it.title)}: ${TLT(fmtWhen(S.last.it))}.`)} ` : ""}${LL("Kartu berikutnya", "Next card")}: ${TLT(card.title)}.${S.last ? "" : ` ${LL("Taruh di atas kalau lebih lama, di bawah kalau lebih baru.", "Place it above if it is older, below if it is newer.")}`}`)}
          <div class="gnow">${evTile(card, false)}</div>
          ${fb}
          <p class="gk gk2">${IC("arrow-up")}${LL("Lebih lama", "Older")}</p>
          <ol class="gline">${slot(0)}${placed.map((it, k) => `<li class="gpl${S.marks.includes(it.id) ? " miss" : ""}${S.last && S.last.it === it ? " fresh" : ""}">${evTile(it, true)}</li>${slot(k + 1)}`).join("")}</ol>
          <p class="gk gk2">${IC("arrow-down")}${LL("Lebih baru", "Newer")}</p>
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
      const shareText = `Wizi · Timeline Builder${isDaily ? " " + prettyDay(today()) : ""}\n${LL(`${S.score} kartu tersusun`, `${S.score} ${S.score === 1 ? "card" : "cards"} placed`)}\n${marks}`;
      const newBest = record(g.id, S.score, isDaily, shareText);
      cur.shareText = shareText; sfx(S.score >= 8 ? "win" : "done");
      const line = S.score >= 12 ? LL("Insting sejarahmu tajam sekali.", "Your sense of history is razor sharp.") : S.score >= 6 ? LL("Bagus. Garis waktumu makin rapi.", "Nice. Your timeline is getting neater.") : LL("Pemanasan dulu. Coba lagi, kartunya selalu berbeda.", "Just a warm-up. Try again, the cards change every time.");
      stage.innerHTML = head(g, "", isDaily ? LL("Harian", "Daily") : "") + endCard({ g, score: S.score, line, isDaily, shareText, newBest,
        extra: `<details class="grev"><summary>${LL(`Lihat garis waktu kamu (${S.placed.length} kartu)`, `See your timeline (${S.placed.length} cards)`)}</summary><ol class="gline small">${S.placed.map(it => `<li class="gpl${S.marks.includes(it.id) ? " miss" : ""}"><button type="button" class="gpbtn" data-ggoto="${esc(it.id)}">${evTile(it, true)}</button></li>`).join("")}</ol></details>` });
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
    const label = y => y < 0 ? `${-y} ${LL("SM", "BC")}` : String(y);
    const render = () => {
      if (S.i >= rounds.length) return renderEnd();
      const it = rounds[S.i], total = S.res.reduce((a, r) => a + r.p, 0);
      const r = S.res[S.i];
      stage.innerHTML = head(g, `<span class="gscore">${IC("target")}${nf(total)}</span>`, isDaily ? LL("Harian", "Daily") : "") + `
        <div class="gyear" data-vo="main">
          ${prompt(LL(`Ronde ${S.i + 1} dari ${rounds.length}`, `Round ${S.i + 1} of ${rounds.length}`), S.phase === "ask" ? "hmm" : r.p >= 700 ? "yay" : r.p >= 300 ? "wink" : "sad", S.phase === "ask" ? `${TLT(it.title)}. ${LL("Tahun berapa?", "What year?")}` : LL(`Jawabannya ${label(r.y)}. ${r.e === 0 ? "Tepat sekali!" : `Kamu meleset ${r.e} tahun.`}`, `The answer is ${label(r.y)}. ${r.e === 0 ? "Spot on!" : `You were off by ${r.e} ${r.e === 1 ? "year" : "years"}.`}`))}
          <div class="gnow big">${evTile(it, S.phase !== "ask")}</div>
          ${S.phase === "ask" ? (S.hint ? (it.context ? `<p class="gctx hint" data-v>${IC("lightbulb")}<span><b>${LL("Petunjuk.", "Hint.")}</b> ${esc(maskYears(firstSentence(it.context, 240)))}</span></p>` : "")
            : `<button type="button" class="btn ghost ghintb" data-ghint>${IC("lightbulb")}${LL("Lihat petunjuk <em>(poin maks. 70%)</em>", "Show a hint <em>(max 70% of points)</em>")}</button>`) : ""}
          ${S.phase === "ask" ? `
          <div class="gyin">
            <output class="gyout" aria-live="polite">${label(S.guess)}</output>
            <input type="range" class="gyr" min="${MIN}" max="${MAX}" step="1" value="${S.guess}" aria-label="${LL("Tahun tebakan", "Your guess")}">
            <div class="gyscale" aria-hidden="true"><span>${LL("1300 SM", "1300 BC")}</span><span>0</span><span>${MAX}</span></div>
            <div class="gystep">${[-100, -10, -1, 1, 10, 100].map(d => `<button type="button" class="btn ghost" data-dy="${d}">${d > 0 ? "+" : "−"}${Math.abs(d)}</button>`).join("")}</div>
          </div>
          <button type="button" class="btn dark gbig" data-gsubmit>${IC("crosshair")}${LL("Kunci tebakan", "Lock in guess")}</button>` : `
          <div class="gyres">
            <p><span>${LL("Tebakanmu", "Your guess")}</span><b>${label(r.g)}</b></p><p><span>${LL("Jawaban", "Answer")}</span><b>${label(r.y)}</b></p><p><span>${LL("Meleset", "Off by")}</span><b>${r.e === 0 ? LL("Tepat!", "Exact!") : nf(r.e) + LL(" tahun", r.e === 1 ? " year" : " years")}</b></p>
            <p class="gyp"><span>${LL("Poin", "Points")}</span><b>+${nf(r.p)}</b></p>
          </div>
          <div class="gymeter" aria-hidden="true"><i style="width:${r.p / 10}%"></i></div>
          ${ctxLine(it, undefined, true)}
          ${(a => a ? `<p class="ganchor">${IC("map-pin")}<span>${LL(`Sebagai patokan: <b>${esc(a.title)}</b> terjadi ${esc(fmtWhen(a))}.`, `For reference: <b>${esc(TLT(a.title))}</b>, ${esc(TLT(fmtWhen(a)))}.`)}</span></p>` : "")(anchorOf(it))}
          <div class="grow2"><button type="button" class="btn ghost" data-ggoto="${esc(it.id)}">${IC("book-open")}${LL("Baca kejadian", "Read the event")}</button><button type="button" class="btn dark" data-gnext>${S.i + 1 < rounds.length ? LL("Ronde berikutnya", "Next round") : LL("Lihat hasil", "See results")}${IC("arrow-right")}</button></div>`}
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
      const shareText = `Wizi · Year Guess${isDaily ? " " + prettyDay(today()) : ""}\n${nf(total)}/${nf(5000)} ${sq}`;
      const newBest = record(g.id, total, isDaily, shareText); cur.shareText = shareText; sfx(total >= 3500 ? "win" : "done");
      const line = total >= 4000 ? LL("Kamu seperti punya kalender di kepala.", "It's like you have a calendar in your head.") : total >= 2500 ? LL("Lumayan! Kebanyakan tebakanmu di era yang benar.", "Not bad! Most of your guesses were in the right era.") : LL("Sejarah memang panjang. Coba lagi dan perhatikan petunjuk di judul.", "History is long. Try again and watch for clues in the title.");
      stage.innerHTML = head(g, "", isDaily ? LL("Harian", "Daily") : "") + endCard({ g, score: total, max: 5000, line, isDaily, shareText, newBest,
        extra: `<ol class="gyrev">${rounds.map((it, k) => { const r = S.res[k]; return `<li><button type="button" class="gpbtn" data-ggoto="${esc(it.id)}"><span class="gev">${avatar(it, "chip")}<span class="gevt"><b>${esc(it.title)}</b><em>${esc(TLT(fmtWhen(it)))} · ${r.e === 0 ? LL("tepat", "exact") : LL("meleset " + nf(r.e) + " th", "off by " + nf(r.e))}</em></span></span><span class="gyrp ${r.p >= 800 ? "hi" : r.p >= 400 ? "mid" : "lo"}">+${nf(r.p)}</span></button></li>`; }).join("")}</ol>` });
    };
    return { render, click, input };
  }

  // =====================================================================
  // 3. Rhyme Detector: situasi karangan, bukan berita nyata
  // =====================================================================
  const SCEN = [
    ["bubble", "Harga kartu koleksi langka naik sepuluh kali lipat dalam setahun. Tetanggamu yang tidak pernah berinvestasi meminjam uang untuk ikut membeli, karena 'harganya pasti naik terus'.", "The price of rare trading cards goes up tenfold in a year. Your neighbor, who has never invested, borrows money to join in, because 'the price only goes up'."],
    ["bubble", "Sebuah aplikasi baru belum pernah untung, tapi nilainya disebut lebih besar dari bank terbesar di negaranya. Semua orang membicarakannya di grup keluarga.", "A new app has never made a profit, yet it's said to be worth more than the biggest bank in its country. Everyone talks about it in the family group chat."],
    ["print", "Negeri Asterra kehabisan uang untuk membayar gaji pegawai. Bank sentralnya diperintahkan mencetak uang. Tiga bulan kemudian harga roti naik setiap minggu.", "The country of Asterra runs out of money to pay its civil servants. Its central bank is ordered to print money. Three months later, bread costs more every week."],
    ["print", "Pemerintah Valdoria menutup defisit dengan meminta bank sentral membeli semua surat utangnya. Warga mulai menyimpan tabungan dalam dolar dan emas.", "The government of Valdoria covers its deficit by having the central bank buy all of its bonds. People start keeping their savings in dollars and gold."],
    ["dollar", "Perusahaan di Negeri Merapa banyak meminjam dalam dolar karena bunganya murah. Lalu mata uang lokal jatuh 40 persen, dan cicilan mereka mendadak membengkak.", "Companies in the country of Merapa borrow heavily in dollars because the interest is low. Then the local currency falls 40 percent, and their payments suddenly balloon."],
    ["dollar", "Bunga di Amerika naik tajam. Investor asing menarik dana dari negara-negara berkembang, dan pemerintah yang utangnya dalam dolar mulai kesulitan membayar.", "Interest rates in the US jump. Foreign investors pull money out of developing countries, and governments with dollar debt start struggling to pay."],
    ["run", "Beredar kabar sebuah bank daerah kekurangan uang. Antrean nasabah mengular sejak subuh, padahal kemarin bank itu masih baik-baik saja.", "A rumor spreads that a regional bank is short of cash. Customers line up from dawn, even though the bank was fine yesterday."],
    ["run", "Sebuah bank digital kehilangan seperempat simpanannya dalam satu hari setelah nasabah saling mengirim pesan untuk menarik uang.", "A digital bank loses a quarter of its deposits in a single day after customers message each other to pull their money out."],
    ["cap", "Untuk melawan kenaikan harga, pemerintah menetapkan harga maksimum minyak goreng. Seminggu kemudian rak-rak di toko kosong dan pasar gelap muncul.", "To fight rising prices, the government sets a maximum price for cooking oil. A week later, store shelves are empty and a black market appears."],
    ["cap", "Kota Lindar membatasi harga sewa rumah. Pemilik rumah berhenti merawat bangunan dan memilih menjual rumahnya daripada menyewakan.", "The city of Lindar caps house rents. Landlords stop maintaining their buildings and choose to sell rather than rent out."],
    ["tariff", "Negeri A memasang bea masuk 50 persen untuk baja dari Negeri B. Negeri B membalas dengan tarif untuk kedelai dari Negeri A. Petani di kedua negara mengeluh.", "Country A puts a 50 percent import duty on steel from Country B. Country B hits back with a tariff on soybeans from Country A. Farmers in both countries complain."],
    ["tariff", "Untuk melindungi pabrik lokal, sebuah negara melarang impor puluhan barang. Harga barang di dalam negeri naik dan ekspor negara itu ikut turun karena dibalas.", "To protect local factories, a country bans dozens of imported goods. Prices at home rise, and its exports fall too as others retaliate."],
    ["boom", "Harga batu bara dunia melonjak. Daerah tambang kebanjiran uang, pemerintah daerah membangun gedung megah, lalu harga jatuh dan proyek-proyek mangkrak.", "World coal prices soar. Mining regions are flooded with cash and local governments put up grand buildings. Then prices crash and the projects are abandoned."],
    ["boom", "Sebuah negara pengekspor minyak menikmati harga tinggi bertahun-tahun, lalu mata uangnya terlalu kuat sehingga pabrik dan pertaniannya kalah bersaing.", "An oil-exporting country enjoys high prices for years, then its currency gets so strong that its factories and farms can't compete."],
    ["machine", "Pabrik garmen memasang mesin jahit otomatis. Seribu penjahit kehilangan pekerjaan, sementara lowongan teknisi mesin baru sulit diisi.", "A garment factory installs automatic sewing machines. A thousand sewers lose their jobs, while openings for machine technicians are hard to fill."],
    ["machine", "Perangkat lunak baru bisa menulis laporan dalam hitungan detik. Kantor-kantor berhenti merekrut staf administrasi, tapi permintaan untuk penyunting naik.", "New software can write a report in seconds. Offices stop hiring admin staff, but demand for editors goes up."],
    ["plague", "Wabah membuat banyak pekerja sakit atau meninggal. Pemilik kebun kesulitan mencari pemetik, dan upah pekerja yang tersisa naik tajam.", "An outbreak leaves many workers sick or dead. Plantation owners struggle to find pickers, and wages for those who remain rise sharply."],
    ["plague", "Setelah pandemi, banyak orang menolak kembali ke pekerjaan lama. Restoran menaikkan gaji dan tetap kekurangan karyawan.", "After a pandemic, many people refuse to go back to their old jobs. Restaurants raise pay and still can't find enough staff."],
    ["war", "Untuk membiayai perang, Negeri Corvan memperkenalkan pajak penghasilan 'sementara'. Puluhan tahun setelah perang selesai, pajak itu masih ada.", "To pay for a war, the country of Corvan introduces a 'temporary' income tax. Decades after the war ends, the tax is still there."],
    ["war", "Belanja militer melonjak saat perang. Pemerintah meminjam besar-besaran dan setelah perang usai, utangnya baru lunas satu generasi kemudian.", "Military spending soars during a war. The government borrows heavily, and the debt is only paid off a generation after the war ends."],
    ["leverage", "Sebuah dana investasi meminjam 30 kali modalnya untuk bertaruh. Harga bergerak sedikit ke arah yang salah, dan seluruh modalnya habis dalam seminggu.", "An investment fund borrows 30 times its own capital to place a bet. The price moves slightly the wrong way, and all its capital is gone in a week."],
    ["leverage", "Rumah tangga membeli rumah dengan uang muka nol persen dan cicilan yang naik setiap tahun. Saat harga rumah berhenti naik, gagal bayar menjalar ke bank.", "Households buy homes with zero down payment and instalments that rise every year. When home prices stop rising, defaults spread to the banks."]
  ].map(([k, id, en]) => [k, LL(id, en)]);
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
        <div class="grima" data-vo="main">
          ${prompt(LL(`Situasi ${S.i + 1} dari ${rounds.length} · karangan`, `Situation ${S.i + 1} of ${rounds.length} · made up`), !done ? "hmm" : S.pick === q.id ? "yay" : "sad")}
          <blockquote class="gscen">${IC("newspaper")}<p${done ? "" : " data-v"}>${esc(q.text)}</p></blockquote>
          <p class="gq"${done ? "" : " data-v"}>${LL("Pola sejarah mana yang sedang berulang?", "Which pattern from history is repeating?")}</p>
          <div class="gopts">${q.opts.map(p => `<button type="button" class="gopt${done ? (p.id === q.id ? " ok" : p.id === S.pick ? " bad" : "") : ""}" data-gpick="${p.id}" ${done ? "disabled" : ""}>${IC(p.icon)}<span>${esc(p.title)}</span></button>`).join("")}</div>
          ${done ? `<div class="gfb2 ${S.pick === q.id ? "ok" : "bad"}"><p data-v><b>${S.pick === q.id ? LL("Tepat.", "Correct.") : LL("Belum tepat.", "Not quite.")}</b> ${LL("Ini mirip", "This looks like")} <b>${esc(right.title)}</b>: ${esc(right.line)}</p>
            ${(ex => ex.length ? `<p class="gk gexk">${IC("history")}${LL("Contoh nyata dari sejarah", "Real examples from history")}</p><div class="grex">${ex.map(([it, why]) => `<button type="button" class="gpbtn" data-ggoto="${esc(it.id)}">${evTile(it, true)}<span class="grexw">${esc(why)}</span></button>`).join("")}</div>` : "")(
              shuffle(right.events || [], R).map(([t, why]) => [evT(t), why]).filter(x => x[0]).slice(0, 2))}
            <div class="grow2"><button type="button" class="btn ghost" data-rima="${right.id}">${IC("repeat-2")}${LL("Lihat polanya", "See the pattern")}</button><button type="button" class="btn dark" data-gnext>${S.i + 1 < rounds.length ? LL("Berikutnya", "Next") : LL("Lihat hasil", "See results")}${IC("arrow-right")}</button></div></div>` : ""}
        </div>`;
    };
    const click = ev => {
      const b = ev.target.closest("[data-gpick]");
      if (b && S.pick == null) { const q = rounds[S.i]; S.pick = b.dataset.gpick; const ok = S.pick === q.id; if (ok) S.score++; S.marks.push(ok); sfx(ok ? "ok" : "bad"); render(); return; }
      if (ev.target.closest("[data-gnext]")) { S.i++; S.pick = null; render(); }
    };
    const renderEnd = () => {
      const shareText = `Wizi · Rhyme Detector\n${S.score}/${rounds.length} ${S.marks.map(m => m ? "🟩" : "🟥").join("")}`;
      const newBest = record(g.id, S.score, false, shareText); cur.shareText = shareText; sfx(S.score >= 6 ? "win" : "done");
      const line = S.score >= 7 ? LL("Kamu bisa mencium pola sebelum orang lain sadar.", "You can spot a pattern before anyone else notices.") : S.score >= 4 ? LL("Pola-polanya mulai kelihatan. Baca halaman Rhymes untuk mempertajam.", "The patterns are starting to show. Read the Rhymes page to sharpen your eye.") : LL("Polanya memang mirip-mirip. Buka halaman Rhymes, lalu coba lagi.", "The patterns do look alike. Open the Rhymes page, then try again.");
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
        <div class="gsiapa" data-vo="main">
          ${prompt(LL(`Kutipan ${S.i + 1} dari ${rounds.length}`, `Quote ${S.i + 1} of ${rounds.length}`), !done ? "hmm" : S.pick === q.by ? "yay" : "sad", !done ? `${q.text}${/[.!?]$/.test(q.text) ? "" : "."} ${LL("Siapa yang mengatakannya?", "Who said it?")}` : `${S.pick === q.by ? LL("Benar.", "Correct.") : LL("Belum tepat.", "Not quite.")} ${LL("Ini kata", "Said by")} ${q.by}${q.role ? `, ${q.role}` : ""}.`)}
          <blockquote class="gquote"><p>“${esc(q.text)}”</p>${done && q.orig ? `<p class="gorig"${LL("", ' lang="id"')}>“${esc(q.orig)}”</p>` : ""}</blockquote>
          <div class="gopts two">${opts.map(o => `<button type="button" class="gopt who${done ? (o.by === q.by ? " ok" : o.by === S.pick ? " bad" : "") : ""}" data-gwho="${esc(o.by)}" ${done ? "disabled" : ""}>${face(o.by)}<span><b>${esc(o.by)}</b><em>${esc(o.role || "")}</em></span></button>`).join("")}</div>
          ${done ? `<div class="gfb2 ${S.pick === q.by ? "ok" : "bad"}"><p><b>${S.pick === q.by ? LL("Benar.", "Correct.") : LL("Belum tepat.", "Not quite.")}</b> ${LL("Ini kata", "Said by")} ${esc(q.by)}${q.role ? `, ${esc(q.role)}` : ""}.${q.src ? ` <span class="gsrc">${LL("Sumber", "Source")}: ${esc(q.src)}</span>` : ""}</p>
            ${(p => p && p.person.context ? `<p class="gctx">${face(q.by)}<span>${esc(firstSentence(p.person.context, 220))}</span></p>` : "")(TL.items.find(x => x.kind === "born" && x.person && x.person.name === q.by))}
            <div class="grow2">${(p => p ? `<button type="button" class="btn ghost" data-ggoto="${esc(p.id)}">${IC("user")}${LL("Lihat tokohnya", "See the person")}</button>` : "")(TL.items.find(x => x.kind === "born" && x.person && x.person.name === q.by))}<button type="button" class="btn dark" data-gnext>${S.i + 1 < rounds.length ? LL("Berikutnya", "Next") : LL("Lihat hasil", "See results")}${IC("arrow-right")}</button></div></div>` : ""}
        </div>`;
    };
    const click = ev => {
      const b = ev.target.closest("[data-gwho]");
      if (b && S.pick == null) { const { q } = rounds[S.i]; S.pick = b.dataset.gwho; const ok = S.pick === q.by; if (ok) S.score++; S.marks.push(ok); sfx(ok ? "ok" : "bad"); render(); return; }
      if (ev.target.closest("[data-gnext]")) { S.i++; S.pick = null; render(); }
    };
    const renderEnd = () => {
      const shareText = `Wizi · Who Said It?\n${S.score}/${rounds.length} ${S.marks.map(m => m ? "🟩" : "🟥").join("")}`;
      const newBest = record(g.id, S.score, false, shareText); cur.shareText = shareText; sfx(S.score >= 6 ? "win" : "done");
      const line = S.score >= 7 ? LL("Kamu hafal gaya bicara para investor besar.", "You know how the great investors talk.") : S.score >= 4 ? LL("Lumayan. Banyak kutipan yang terdengar mirip, ya?", "Not bad. Many quotes sound alike, don't they?") : LL("Kutipan memang sering tertukar. Halaman Quotes bisa membantu.", "Quotes are easy to mix up. The Quotes page can help.");
      stage.innerHTML = head(g) + endCard({ g, score: S.score, max: rounds.length, line, isDaily: false, shareText, newBest });
    };
    return { render, click };
  }

  // =====================================================================
  // 5. Central Bank Chair: model sederhana, angka karangan
  // =====================================================================
  const TARGET = 2.5, NEUTRAL = 1.5, QUARTERS = 12;
  const SHOCKS = [
    { h: LL("Harga minyak dunia melonjak", "World oil prices surge"), d: LL("Ongkos transportasi dan listrik naik. Harga ikut terdorong naik, sementara usaha melambat.", "Transport and electricity cost more. Prices get pushed up while business slows."), pi: 1.0, g: -0.3, next: { pi: 0.4 }, ex: "Embargo minyak 1973" },
    { h: LL("Gagal panen, harga beras naik", "Failed harvest, rice prices rise"), d: LL("Pangan adalah porsi besar belanja rumah tangga. Inflasi naik untuk sementara.", "Food is a big part of household spending. Inflation rises for a while."), pi: 0.7 },
    { h: LL("Bunga di Amerika naik, dana asing keluar", "US rates rise, foreign money leaves"), d: LL("Rupiah melemah sehingga barang impor lebih mahal. Kalau bunga di dalam negeri jauh lebih rendah, tekanannya lebih besar.", "The rupiah weakens, so imports cost more. If rates at home are much lower, the pressure is greater."), pi: 0.4, g: -0.3, fx: true, ex: "Taper tantrum" },
    { h: LL("Kredit properti sedang booming", "Property lending is booming"), d: LL("Bank berlomba memberi KPR. Ekonomi terasa panas, tapi utang menumpuk.", "Banks race to hand out mortgages. The economy feels hot, but debt is piling up."), g: 0.9, next: { g: -0.4 } },
    { h: LL("Krisis keuangan global", "Global financial crisis"), d: LL("Ekspor anjlok dan perusahaan menunda investasi. Permintaan melemah tajam.", "Exports plunge and companies delay investment. Demand weakens sharply."), g: -2.0, pi: -0.4, ex: "Lehman Brothers bangkrut" },
    { h: LL("Harga komoditas ekspor naik", "Export commodity prices rise"), d: LL("Pendapatan dari sawit dan batu bara melonjak. Belanja di dalam negeri ikut naik.", "Income from palm oil and coal soars. Spending at home rises too."), g: 0.7, pi: 0.2 },
    { h: LL("Wabah memaksa toko tutup", "An outbreak forces shops to close"), d: LL("Orang berhenti bepergian dan belanja. Ekonomi terpukul keras dalam satu kuartal.", "People stop traveling and shopping. The economy takes a hard hit in a single quarter."), g: -2.6, pi: -0.6, next: { g: 0.8 }, ex: "WHO menyatakan pandemi COVID-19" },
    { h: LL("Pemerintah menaikkan harga BBM bersubsidi", "The government raises subsidized fuel prices"), d: LL("Lonjakan sekali jalan. Bank sentral sering melihat apakah efeknya merembet ke harga lain.", "A one-time jump. Central banks often watch whether it spreads to other prices."), pi: 0.9, ex: "Harga BBM subsidi naik 2022" }
  ];
  const STARTS = [
    { name: LL("Ekonomi terlalu panas", "The economy is overheating"), d: LL("Inflasi sudah di atas target dan kredit tumbuh cepat.", "Inflation is already above target and lending is growing fast."), pi: 5, gap: 1.5, i: 4 },
    { name: LL("Ekonomi sedang lesu", "The economy is sluggish"), d: LL("Pabrik mengurangi shift dan inflasi di bawah target.", "Factories are cutting shifts and inflation is below target."), pi: 1.5, gap: -2.5, i: 6 },
    { name: LL("Masa tenang", "Quiet times"), d: LL("Semua terlihat normal. Tapi kejutan biasanya datang saat semua merasa tenang.", "Everything looks normal. But shocks tend to come when everyone feels calm."), pi: 2.8, gap: 0.2, i: 5.5 }
  ];
  function gBank(g, R) {
    const st = STARTS[Math.floor(R() * STARTS.length)];
    const plan = {}; const slots = shuffle([...Array(QUARTERS - 1).keys()].map(x => x + 1), R).slice(0, 4).sort((a, b) => a - b);
    shuffle(SHOCKS, R).slice(0, 4).forEach((s, k) => { plan[slots[k]] = s; });
    const S = { q: 0, pi: st.pi, gap: st.gap, i: st.i, hist: [{ pi: st.pi, gap: st.gap, i: st.i }], pending: {}, d: 0, note: null, loss: 0 };
    const growth = gap => 5 + 1.1 * gap, unemp = gap => Math.max(2, 5.2 - 0.45 * gap);
    const f1 = x => (Math.round(x * 10) / 10).toLocaleString(LOC, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const f2 = x => x.toLocaleString(LOC, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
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
      if (d > 0 && hot) return LL("Bunga naik saat inflasi tinggi: pinjaman lebih mahal, belanja melambat, dan harga mulai mereda. Efeknya baru terasa 1–2 kuartal kemudian.", "You raised rates while inflation is high: loans cost more, spending slows and prices start to cool. It takes 1–2 quarters to be felt.");
      if (d > 0 && weak) return LL("Bunga naik saat ekonomi lemah: hati-hati, pengangguran bisa makin tinggi.", "You raised rates while the economy is weak: careful, unemployment could climb.");
      if (d < 0 && weak) return LL("Bunga turun saat ekonomi lesu: kredit lebih murah, usaha dan belanja terdorong naik.", "You cut rates while the economy is sluggish: loans get cheaper, which lifts business and spending.");
      if (d < 0 && hot) return LL("Bunga turun saat inflasi sudah tinggi bisa membuat harga makin panas.", "Cutting rates while inflation is already high can push prices up further.");
      if (d === 0 && hot) return LL("Bunga ditahan padahal inflasi di atas target. Harga bisa terus memanas.", "You held rates while inflation is above target. Prices could keep heating up.");
      if (d === 0 && (weak || cold)) return LL("Bunga ditahan saat ekonomi lemah. Mungkin perlu dorongan.", "You held rates while the economy is weak. It may need a push.");
      if (d === 0) return LL("Bunga ditahan. Kadang tidak berbuat apa-apa adalah pilihan terbaik.", "You held rates. Sometimes doing nothing is the best choice.");
      return strong ? LL("Ekonomi sedang kuat. Perhatikan apakah inflasi ikut naik.", "The economy is strong. Watch whether inflation rises too.") : LL("Perubahan kecil. Bank sentral biasanya bergerak bertahap.", "A small change. Central banks usually move step by step.");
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
      return `<figure class="gbchart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${LL("Grafik inflasi dan pertumbuhan per kuartal", "Chart of inflation and growth by quarter")}">
        <rect x="${pl}" y="${y(TARGET + 1)}" width="${W - pl - pr}" height="${y(TARGET - 1) - y(TARGET + 1)}" class="gband"/>
        ${ticks.map(v => `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" class="ggrid"/><text x="${pl - 6}" y="${y(v) + 3.5}" text-anchor="end" class="gtick">${v}%</text>`).join("")}
        <text x="${pl}" y="${H - 5}" class="gtick">${LL("Kuartal 0", "Quarter 0")}</text><text x="${W - pr}" y="${H - 5}" text-anchor="end" class="gtick">${n}</text>
        <path d="${line(h => growth(h.gap))}" class="gl2"/><path d="${line(h => h.pi)}" class="gl1"/>
        <circle cx="${x(k)}" cy="${y(growth(last.gap))}" r="4" class="gd2"/><circle cx="${x(k)}" cy="${y(last.pi)}" r="4" class="gd1"/>
        <text x="${x(k) + 8}" y="${ly1 + 4}" class="glab">${LL("Inflasi", "Inflation")}</text><text x="${x(k) + 8}" y="${ly2 + 4}" class="glab">${LL("Pertumbuhan", "Growth")}</text>
      </svg><figcaption><span class="glegi"><span class="gleg l1"></span>${LL("Inflasi", "Inflation")}</span><span class="glegi"><span class="gleg l2"></span>${LL("Pertumbuhan", "Growth")}</span><span class="glegi"><span class="gleg gbd"></span>${LL("Target inflasi", "Inflation target")} ${f1(TARGET - 1)}–${f1(TARGET + 1)}%</span></figcaption></figure>`;
    };
    const stats = () => `<div class="gbstats">
      <div class="gst ${tone(S.pi, TARGET - 1, TARGET + 1)}"><span>${LL("Inflasi", "Inflation")}</span><b>${f1(S.pi)}%</b><em>target ${f1(TARGET)}% ± 1</em></div>
      <div class="gst ${tone(growth(S.gap), 4, 6.5)}"><span>${LL("Pertumbuhan", "Growth")}</span><b>${f1(growth(S.gap))}%</b><em>${LL("normal sekitar 5%", "about 5% is normal")}</em></div>
      <div class="gst ${tone(-unemp(S.gap), -6.2, 0)}"><span>${LL("Pengangguran", "Unemployment")}</span><b>${f1(unemp(S.gap))}%</b><em>${LL("makin rendah makin baik", "lower is better")}</em></div>
      <div class="gst rate"><span>${LL("Suku bunga", "Interest rate")}</span><b>${f2(S.i)}%</b><em>${LL("keputusanmu", "your call")}</em></div></div>`;
    const choices = [[-0.5, "−" + f2(0.5)], [-0.25, "−" + f2(0.25)], [0, LL("Tahan", "Hold")], [0.25, "+" + f2(0.25)], [0.5, "+" + f2(0.5)]];
    const render = () => {
      if (S.q >= QUARTERS) return renderEnd();
      const nt = S.note;
      const news = S.q === 0 ? `<div class="gnews start">${IC("landmark")}<div><b data-v>${LL("Hari pertamamu", "Your first day")}: ${esc(st.name)}</b><p data-v>${esc(st.d)} ${LL("Setiap kuartal kamu memilih suku bunga. Efeknya datang terlambat, jadi pikirkan ke depan.", "Every quarter you set the interest rate. It works with a delay, so think ahead.")}</p></div></div>`
        : `<div class="gnews${nt.sh ? " shock" : ""}">${IC(nt.sh ? "newspaper" : "circle-check")}<div><b data-v>${nt.sh ? esc(nt.sh.h) : LL("Kuartal tanpa kejutan besar", "A quarter with no big shocks")}</b><p data-v>${nt.sh ? esc(nt.sh.d) + " " : ""}${esc(nt.why)}</p>
          ${(x => x ? `<p class="gk gexk">${LL("Mirip kejadian nyata", "Like a real event")}</p><button type="button" class="gpbtn" data-ggoto="${esc(x.id)}">${evTile(x, true)}</button>` : "")(nt.sh && nt.sh.ex && evT(nt.sh.ex))}</div></div>
          <details class="gwhy"><summary>${IC("route")}${LL("Apa efek keputusanmu tadi?", "What did your last decision do?")}</summary>${chainHtml(nt.d)}</details>`;
      stage.innerHTML = head(g, `<span class="gscore">${IC("gauge")}${score()}</span>`) + `
        <div class="gbank" data-vo="main">
          ${prompt(LL(`Kuartal ${S.q + 1} dari ${QUARTERS} · angka simulasi`, `Quarter ${S.q + 1} of ${QUARTERS} · simulated numbers`), nt && nt.sh ? "hmm" : "wink")}
          ${news}
          ${stats()}
          ${chart()}
          <p class="gq">${LL("Keputusan suku bunga kuartal ini", "Your interest rate decision this quarter")}</p>
          <div class="gbch" role="group" aria-label="${LL("Ubah suku bunga", "Change the interest rate")}">${choices.map(([d, l]) => `<button type="button" class="gbc${d === 0 ? " hold" : d > 0 ? " up" : " down"}" data-gd="${d}">${d > 0 ? IC("trending-up") : d < 0 ? IC("trending-down") : IC("minus")}<span>${l}</span></button>`).join("")}</div>
        </div>`;
    };
    const click = ev => { const b = ev.target.closest("[data-gd]"); if (!b) return; const d = +b.dataset.gd; step(d); sfx(d > 0 ? "select" : d < 0 ? "tap" : "page"); render(); };
    const renderEnd = () => {
      const sc = score(); const grade = sc >= 85 ? "A" : sc >= 70 ? "B" : sc >= 50 ? "C" : sc >= 30 ? "D" : "E";
      const avgPi = S.hist.slice(1).reduce((a, h) => a + h.pi, 0) / QUARTERS;
      const inBand = S.hist.slice(1).filter(h => Math.abs(h.pi - TARGET) <= 1).length;
      const shareText = `Wizi · Central Bank Chair\n${LL(`Nilai ${grade} (${sc}/100), inflasi di target ${inBand}/${QUARTERS} kuartal`, `Grade ${grade} (${sc}/100), inflation on target ${inBand}/${QUARTERS} quarters`)}`;
      const newBest = record(g.id, sc, false, shareText); cur.shareText = shareText; sfx(sc >= 70 ? "win" : "done");
      const line = { A: LL("Pasar percaya padamu. Inflasi terkendali tanpa mengorbankan pekerjaan.", "Markets trust you. Inflation is under control and jobs were not sacrificed."), B: LL("Kerja yang solid. Beberapa kuartal sempat goyah, tapi kamu membawanya kembali.", "Solid work. A few quarters wobbled, but you brought things back."), C: LL("Lumayan, tapi ekonomi sempat terlalu panas atau terlalu dingin.", "Not bad, but the economy ran too hot or too cold at times."), D: LL("Berat, ya? Ingat: efek suku bunga datang terlambat.", "Tough, isn't it? Remember: rate changes work with a delay."), E: LL("Ekonomi keluar jalur. Coba bergerak lebih awal, sedikit demi sedikit.", "The economy went off track. Try moving earlier, a little at a time.") }[grade];
      stage.innerHTML = head(g) + endCard({ g, score: sc, max: 100, line: `<b class="ggrade g${grade}">${LL("Nilai", "Grade")} ${grade}</b> ${esc(line)}`, isDaily: false, shareText, newBest,
        extra: `${stats()}${chart()}<p class="gnote">${LL(`Rata-rata inflasi ${f1(avgPi)}%, di dalam target ${inBand} dari ${QUARTERS} kuartal. Model ini sangat disederhanakan untuk belajar.`, `Average inflation ${f1(avgPi)}%, within target for ${inBand} of ${QUARTERS} quarters. This model is heavily simplified for learning.`)}</p>
        <div class="grow2"><button type="button" class="btn ghost" data-gunit="${unitIndex("u22") ?? unitIndex("u3")}">${IC("graduation-cap")}${LL("Pelajari suku bunga acuan", "Learn about the policy rate")}</button></div>` });
    };
    return { render, click };
  }
  const unitIndex = uid => { const L = window.LEARN; if (!L || !L.units) return null; const i = L.units.findIndex(u => u.id === uid); return i < 0 ? null : i; };

  // ---- mulai
  paintHub();
  addEventListener("tl:pane", e => { if (e.detail === "main" && stage.hidden) paintHub(); });
  window.GAMES = { start, list: GAMES.map(g => g.id) };
})();
