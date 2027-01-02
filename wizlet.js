// Wizlet yang hidup: gambarnya satu boneka SVG yang bisa berkedip, melambai, melompat, dan mulutnya mengikuti suaranya.
// Ia membacakan isi balon katanya sampai habis (kartu cerita, pertanyaan, cara main). Pertanyaan yang belum direkam cuma disebut instruksinya. Kalimat yang sedang dibaca menyala.
// Suaranya rekaman (voice/id dari scripts/suara/rekam.py, voice/en dari scripts/suara/inggris.py), bukan suara perangkat.
//   Bagian yang bisa bicara diberi data-vo="main", dan data-say berisi kunci rekamannya, misalnya "ok1" atau "u0l1-0".
//   data-vk (opsional) penanda isi: kalau berganti, Wizlet bicara lagi walau kuncinya sama.
//   VOICE.btn(ekspresi, kelas, ukuran)  gambar Wizlet yang bisa diketuk untuk mengulang
//   VOICE.auto(() => el, jeda)          bicara sendiri saat isinya berganti, kalau suara menyala
//   VOICE.html(teks, fungsi)            teks balon, tiap kalimat dibungkus supaya bisa menyala bergantian
//   VOICE.say(kunci, jeda, kalimat ke), VOICE.stop(), VOICE.text(kunci), VOICE.pick("ok", n) = kunci varian ke-n
(() => {
  const doc = document.documentElement, en = () => window.TL_LANG === "en", L2 = (id, e) => en() ? e : id;
  // kunci: [ekspresi, Indonesia, English]. Kartu pelajaran punya kalimatnya sendiri di mudah.js.
  const SAY = {
    ok1: ["yay", "Bagus!", "Great!"], ok2: ["yay", "Tepat!", "Correct!"], ok3: ["yay", "Mantap!", "Nice!"],
    ok4: ["love", "Easy Wizi!", "Easy Wizi!"], ok5: ["yay", "Wiz-tastic!", "Wiz-tastic!"], ok6: ["yay", "Spell sukses!", "Spell success!"],
    ok7: ["love", "Wah, kamu cepat belajar!", "Wow, you learn fast!"], ok8: ["wink", "Betul banget!", "Exactly right!"],
    bad1: ["oops", "Hampir! Nggak apa-apa.", "Almost! That's okay."], bad2: ["oops", "Belum tepat. Yuk, lihat jawabannya.", "Not quite. Let's see the answer."],
    bad3: ["oops", "Ups! Ini yang benar.", "Oops! Here's the right one."], again1: ["oops", "Tenang, nanti kita ulang.", "Don't worry, we'll try it again."],
    pick1: ["hmm", "Pilih yang tepat, ya.", "Pick the right one."], pick2: ["hmm", "Menurutmu yang mana?", "Which one do you think?"],
    pick3: ["hmm", "Hmm, coba tebak!", "Hmm, take a guess!"], pick4: ["wink", "Ayo, kamu pasti bisa!", "Come on, you can do it!"],
    tf1: ["hmm", "Benar atau salah?", "True or false?"], tf2: ["hmm", "Hmm, ini benar nggak, ya?", "Hmm, is this true?"],
    match1: ["wink", "Cari pasangannya, yuk!", "Let's find the pairs!"], match2: ["hmm", "Mana yang cocok?", "Which ones go together?"],
    build1: ["hmm", "Susun kalimatnya, ya.", "Put the sentence together."], build2: ["wink", "Kata apa yang berikutnya?", "Which word comes next?"],
    blank1: ["hmm", "Lengkapi kalimatnya, ya.", "Fill in the blank."], blank2: ["hmm", "Kata apa yang hilang?", "Which word is missing?"],
    order1: ["hmm", "Urutkan, yuk!", "Put them in order!"], order2: ["hmm", "Mana yang lebih dulu?", "Which one came first?"],
    when1: ["hmm", "Kapan, ya, ini terjadi?", "When did this happen?"],
    start1: ["yay", "Yuk, mulai!", "Let's go!"], start2: ["yay", "Siap belajar? Ayo!", "Ready to learn? Let's do it!"], start3: ["hi", "Halo lagi! Lanjut belajar, yuk.", "Hi again! Let's keep learning."],
    sim1: ["wink", "Coba geser, lihat apa yang terjadi!", "Try sliding it and see what happens!"],
    end1: ["yay", "Pelajaran selesai! Keren!", "Lesson complete! Awesome!"], end2: ["yay", "Satu langkah lagi. Hebat!", "One step further. Well done!"],
    perfect1: ["party", "Semua benar! Luar biasa!", "All correct! Amazing!"],
    home1: ["wink", "Tebak dulu, yuk!", "Take a guess first!"],
    tebak1: ["wink", "Yuk, kita lihat!", "Let's take a look!"], cerita1: ["yay", "Selesai! Sekarang kamu tahu uangnya ke mana.", "All done! Now you know where the money goes."],
    ob0: ["hi", "Halo, aku Wizlet! Gambaran besar ekonomi, tanpa pusing. Belum tahu apa-apa? Justru pas. Kita mulai dari nol.", "Hi, I'm Wizlet! The big picture of economics, without the headache. Know nothing yet? Perfect. We start from zero."],
    ob1: ["hmm", "Mau belajar berapa menit sehari?", "How many minutes a day?"], ob2: ["yay", "Rencanamu siap! Ayo mulai.", "Your plan is ready! Let's start."],
    "g-susun": ["hi", "Susun kejadian sejarah dari yang paling lama ke yang paling baru. Kamu melihat judulnya saja, tanpa tahun.", "Put events from history in order, oldest to newest. You only see the title, not the year."],
    "g-tahun": ["hi", "Lima kejadian, lima tebakan tahun. Makin dekat tebakanmu, makin besar poinnya.", "Five events, five guesses. The closer your guess, the more points you get."],
    "g-rima": ["hi", "Sejarah tidak berulang persis, tapi polanya berima. Baca situasi rekaan, lalu tebak pola lama mana yang sedang terulang.", "History doesn't repeat exactly, but its patterns rhyme. Read a made-up situation, then guess which old pattern is back."],
    "g-siapa": ["hi", "Delapan kutipan asli dari investor, pengusaha, dan pemikir. Tebak siapa yang mengatakannya.", "Eight real quotes from investors, business owners and thinkers. Guess who said each one."],
    "g-bank": ["wink", "Kamu ketua bank sentral selama 12 kuartal. Jaga inflasi dekat target 2,5% tanpa membuat ekonomi mati.", "You run the central bank for 12 quarters. Keep inflation near the 2.5% target without killing the economy."],
    "p-susun": ["hmm", "Taruh di mana, ya?", "Where does it go?"], "p-tahun": ["hmm", "Tahun berapa, ya?", "What year was it?"], "p-rima": ["hmm", "Ini mirip pola yang mana?", "Which pattern does this look like?"],
    "p-siapa": ["hmm", "Siapa, ya, yang bilang ini?", "Hmm, who said this?"], "p-bank": ["hmm", "Naik, tahan, atau turun?", "Raise, hold, or cut?"], "r-bank": ["hi", "Oke, kita lihat efeknya.", "Okay, let's see what happens."],
    gend1: ["yay", "Selesai! Main lagi?", "All done! Play again?"], gend2: ["party", "Rekor baru! Keren!", "New best! Awesome!"],
    daily1: ["hi", "Ini berita hari ini. Baca pelan-pelan, ya.", "Here's today's story. Take your time."], daily2: ["love", "Kamu sudah baca. Mantap!", "You've read it. Nice!"]
  };
  const varOf = {}; for (const k of Object.keys(SAY)) { const m = k.match(/^([a-z]+)\d$/); if (m) (varOf[m[1]] = varOf[m[1]] || []).push(k); }
  const pick = (base, n = Math.floor(Math.random() * 99)) => { const v = varOf[base]; return v ? v[Math.abs(n) % v.length] : base; };
  const text = k => SAY[k] ? SAY[k][en() ? 2 : 1] : "", moodOf = k => SAY[k] ? SAY[k][0] : "hi";
  // teks -> kalimat-kalimatnya; perekam suara memakai potongan yang sama
  const split = t => String(t).replace(/(\b(?:Mr|J|P))?([.!?…]["”’)]*)\s+(?=[^a-z\s])/g, (m, nama, z) => nama && z === "." ? m : `${nama || ""}${z}\n`).split("\n");      // "Mr. Market" dan "J. P. Morgan" bukan akhir kalimat
  const html = (t, f = x => x.replace(/&/g, "&amp;").replace(/</g, "&lt;")) => split(t).map(x => `<span class="wzsay"><span>${f(x)}</span></span>`).join(" ");

  // ---- boneka: semua ekspresi ada di dalam satu gambar, dan styles.css menampilkan bagian yang cocok lewat data-mood
  const INK = "#3b2560", LINE = `fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"`;
  const BODY = "M100 72C146 72 168 108 166 140C164 168 140 176 100 176C60 176 36 168 34 140C32 108 54 72 100 72Z";
  const HEART = "M0 6C-7 1-10-3-10-6.5C-10-10-7-12-4.5-12C-2.5-12-.8-10.8 0-9.4C.8-10.8 2.5-12 4.5-12C7-12 10-10 10-6.5C10-3 7 1 0 6Z";
  const LIMB = `fill="#fdfcff" stroke="${INK}" stroke-width="5.5"`;
  // ekspresi "sihir" (layar semua benar): mata berbinar, pipi merah, dan tongkat berbintang yang diangkat tinggi
  const BINTANG = "M0-10 3-3.7 9.9-2.8 4.9 2 6.1 8.9 0 5.6-6.1 8.9-4.9 2-9.9-2.8-3-3.7z";
  const BINAR = `<g class="w-es"><g fill="${INK}"><ellipse cx="79" cy="126" rx="12" ry="15"/><ellipse cx="123" cy="126" rx="12" ry="15"/></g><g fill="#fff"><circle cx="75" cy="120" r="5"/><circle cx="119" cy="120" r="5"/><circle cx="84" cy="133" r="2.6"/><circle cx="128" cy="133" r="2.6"/></g><g fill="#ffb3cb"><ellipse cx="60" cy="146" rx="8" ry="5"/><ellipse cx="142" cy="146" rx="8" ry="5"/></g></g>`;
  const TONGKAT = `<g class="w-tg"><path d="M179 116L195 62" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M179 116L195 62" stroke="#a78bfa" stroke-width="5" stroke-linecap="round"/><path transform="translate(200 44) rotate(14) scale(2.5)" d="${BINTANG}" fill="#ffd75e" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round"/><path transform="translate(200 44) rotate(14) scale(2.5)" d="M-5.9-1.3-1.7-2 .2-5.9" fill="none" stroke="#fff3c4" stroke-width="1.7" stroke-linecap="round"/></g>`;
  let uid = 0;
  const svg = (mood = "hi", cls = "", size = 84) => {
    const id = "wzc" + (++uid);
    return `<svg class="wzr ${cls}" data-mood="${mood}" viewBox="0 0 200 200" width="${size}" height="${size}" aria-hidden="true" style="--bd:${(-performance.now() / 1000).toFixed(2)}s"><defs><clipPath id="${id}"><path d="${BODY}"/></clipPath></defs>
<ellipse class="w-sh" cx="100" cy="188" rx="52" ry="6" fill="#7c5cd6" opacity=".16"/>
<g class="w-in"><g class="w-all">${mood === "sihir" ? TONGKAT : ""}<ellipse cx="80" cy="177" rx="13" ry="8" ${LIMB}/><ellipse cx="120" cy="177" rx="13" ry="8" ${LIMB}/>
<g class="w-al"><ellipse rx="7" ry="14" ${LIMB}/></g><g class="w-ar"><ellipse rx="7" ry="14" ${LIMB}/></g>
<path d="${BODY}" fill="#fdfcff"/><g clip-path="url(#${id})"><path d="M34 168C80 168 140 156 172 110L180 190L20 190Z" fill="#e9e0fd"/></g><path d="${BODY}" fill="none" stroke="${INK}" stroke-width="6.5"/>
<g class="w-face">${mood === "sihir" ? BINAR : ""}<g class="w-eo"><rect class="w-e1" x="73" y="113" width="14" height="28" rx="7" fill="${INK}"/><rect class="w-e2" x="115" y="113" width="14" height="28" rx="7" fill="${INK}"/></g>
<path class="w-eh1" d="M72 133q8-12 16 0" ${LINE}/><path class="w-eh2" d="M114 133q8-12 16 0" ${LINE}/><path class="w-ez" d="M72 130q8 6 16 0M114 130q8 6 16 0" ${LINE}/>
<g class="w-ev"><path transform="translate(80 132) scale(1.25)" d="${HEART}" fill="#ff5c7a"/><path transform="translate(122 132) scale(1.25)" d="${HEART}" fill="#ff5c7a"/></g>
<path class="w-b1" d="M70 106q9-5 18-1" ${LINE}/><path class="w-b2" d="M114 105q9-4 18 1" ${LINE}/>
<path class="w-tear" d="M74 146q-6 10 0 16q6-6 0-16zM128 146q-6 10 0 16q6-6 0-16z" fill="#60a5fa"/>
<g class="w-rest"><path class="w-m-w" d="M93 147q4 6 8 0q4 6 8 0" ${LINE}/><path class="w-m-s" d="M92 146q9 9 18 0" ${LINE}/><path class="w-m-g" d="M89 142q12 0 24 0q0 15-12 15t-12-15z" fill="${INK}"/><path class="w-m-g" d="M95 151q6-4 12 0" fill="none" stroke="#ff8fa3" stroke-width="4" stroke-linecap="round"/><path class="w-m-f" d="M92 155q9-9 18 0" ${LINE}/><ellipse class="w-m-o" cx="101" cy="149" rx="5" ry="6" fill="${INK}"/><path class="w-m-l" d="M94 150h13" ${LINE}/></g>
<g class="w-mo"><path d="M-12-6Q0-9 12-6Q14 9 0 10Q-14 9-12-6Z" fill="${INK}"/><path d="M-7 5Q0 0 7 5Q4 9 0 9Q-4 9-7 5Z" fill="#ff8fa3"/></g></g>
<g class="w-hat"><path d="M66 84Q86 52 98 24Q104 8 122 10Q110 16 112 30Q116 58 136 84Z" fill="#a78bfa" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M84 74Q92 54 100 34" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/><ellipse cx="101" cy="86" rx="48" ry="9" fill="#8b5cf6" stroke="${INK}" stroke-width="6"/></g></g></g>
<g class="w-x-hmm" fill="#a78bfa"><circle cx="160" cy="70" r="4"/><circle cx="171" cy="56" r="6"/><circle cx="184" cy="38" r="8.5"/></g>
<path class="w-x-wink" d="M176 52l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#eab308"/>
<g class="w-x-wow" fill="none" stroke="#a78bfa" stroke-width="5.5" stroke-linecap="round"><path d="M160 58l9-13"/><path d="M172 72l15-7"/><path d="M42 58l-9-13"/><path d="M30 72l-15-7"/></g>
<g class="w-x-love" fill="#ff5c7a"><path transform="translate(172 62) scale(.9)" d="${HEART}"/><path transform="translate(186 92) scale(.6)" d="${HEART}"/><path transform="translate(28 74) scale(.7)" d="${HEART}"/></g>
<g class="w-x-party"><rect x="18" y="58" width="9" height="9" rx="2" transform="rotate(20 22 62)" fill="#f97316"/><circle cx="182" cy="70" r="5" fill="#10b981"/><path d="M160 36l7 12-14 0z" fill="#eab308"/><rect x="36" y="30" width="8" height="8" rx="2" transform="rotate(-25 40 34)" fill="#0ea5e9"/><circle cx="190" cy="104" r="4" fill="#f43f5e"/><circle cx="12" cy="98" r="4" fill="#8b5cf6"/></g>
<g class="w-x-sleepy" fill="none" stroke="#a78bfa" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M150 58h11l-11 12h11"/><path d="M168 32h15l-15 17h15"/></g></svg>`;
  };

  // ---- suara: berkas kecil per kalimat, diputar lewat Web Audio supaya mulutnya bisa mengikuti volumenya
  const buf = new Map(), hist = [];
  const src = k => `voice/${en() ? "en" : "id"}/${k}.mp3`;
  const load = k => {
    const u = src(k); if (buf.has(u)) return buf.get(u);
    const c = window.SFX.audio(); if (!c) return Promise.resolve(null);
    const p = fetch(u).then(r => r.ok ? r.arrayBuffer() : null).then(b => b && new Promise((ok, no) => c.decodeAudioData(b, ok, no))).catch(() => null);
    p.then(b => { if (!b) buf.delete(u); });
    buf.set(u, p); if (buf.size > 16) buf.delete(buf.keys().next().value);
    return p;
  };
  let run = 0, timer = 0, wait = 0, node = null, an = null, raf = 0, last = "", root = null;
  // boneka yang sedang bicara; dicari lagi kalau layarnya digambar ulang, dan sesekali untuk berjaga
  let live = [], seen = 0;
  const dolls = () => {
    if (!live.length || seen++ % 15 === 0 || live.some(d => !d.isConnected)) live = [...document.querySelectorAll('[data-vo="main"] .wzr')].filter(e => e.closest("[data-vo]").dataset.say === root);
    return live;
  };
  // kalimat mana yang sedang dibaca: rekamannya punya jeda sunyi di antara kalimat, jadi batasnya dicari dari jeda yang paling panjang
  const marks = (b, n) => {
    const x = b.getChannelData(0), hop = Math.round(b.sampleRate / 100), gaps = []; let from = -1;
    for (let i = 0; i + hop <= x.length; i += hop) {
      let loud = false; for (let j = i; j < i + hop; j += 6) if (x[j] > .006 || x[j] < -.006) { loud = true; break; }
      if (!loud) { if (from < 0) from = i; } else { if (from > 0 && i - from > b.sampleRate * .12) gaps.push([i - from, i / b.sampleRate - .06]); from = -1; }
    }
    return gaps.sort((p, q) => q[0] - p[0]).slice(0, n - 1).map(g => g[1]).sort((p, q) => p - q);
  };
  const lines = () => { const r = [...document.querySelectorAll('[data-vo="main"]')].find(e => e.dataset.say === root); return r ? [...r.querySelectorAll(".wzsay")] : []; };
  const shut = () => { live = []; seen = 0; for (const e of document.querySelectorAll(".wzsay.on")) e.classList.remove("on"); for (const d of document.querySelectorAll(".wzr.talk")) { d.classList.remove("talk"); d.style.removeProperty("--v"); d.querySelector(".w-mo").style.transform = ""; } };
  const mouths = (h, w) => {
    for (const d of dolls()) {
      const m = d.querySelector(".w-mo"); d.classList.add("talk");
      m.style.transform = `translate(101px,${(147 + h * 3).toFixed(1)}px) scale(${(w * 1.2).toFixed(3)},${(.2 + h * 1.3).toFixed(3)})`; d.style.setProperty("--v", h.toFixed(3));
    }
  };
  const quiet = () => { cancelAnimationFrame(raf); shut(); delete doc.dataset.talk; node = null; root = null; };
  const stop = () => { run++; clearTimeout(timer); if (node) { node.onended = null; try { node.stop(); } catch {} } quiet(); };
  // dari: mulai dari kalimat ke berapa (0 = dari awal)
  const say = (k, delay = 0, dari = 0) => {
    stop(); const c = window.SFX.audio(), me = run; if (!c || !k) return false;
    const t0 = performance.now(), p = load(k);
    p.then(async b => {
      if (!b || me !== run) return;
      // di iPhone suara baru menyala sesaat setelah ketukan: tunggu sebentar, jangan langsung menyerah
      if (c.state !== "running") await Promise.race([c.resume().catch(() => {}), new Promise(ok => setTimeout(ok, 1200))]);
      if (me !== run) return;
      timer = setTimeout(() => {
        // browser belum mengizinkan suara (belum ada ketukan sama sekali): diam saja
        if (me !== run || c.state !== "running") return;
        if (!an) { an = c.createAnalyser(); an.fftSize = 512; an.smoothingTimeConstant = .25; const g = c.createGain(); g.gain.value = 1; an.connect(g); g.connect(c.destination); }
        node = c.createBufferSource(); node.buffer = b; node.connect(an); node.onended = () => { if (me === run) quiet(); };
        root = k; let ln = lines(), kal = -1; const cut = ln.length > 1 ? marks(b, ln.length) : [], mulai = dari ? cut[dari - 1] : 0;
        if (mulai == null) return quiet(); // batas kalimatnya tidak ketemu: tulisannya saja yang maju
        doc.dataset.talk = k; hist.push(k); if (hist.length > 40) hist.shift(); node.start(0, mulai); const at = c.currentTime - mulai;
        const T = new Uint8Array(an.fftSize), F = new Uint8Array(an.frequencyBinCount), hz = c.sampleRate / an.fftSize; let h = 0, w = 1;
        const sum = (a, z) => { let s = 0, i = Math.round(a / hz), n = Math.round(z / hz); for (; i <= n; i++) s += F[i]; return s / (n - Math.round(a / hz) + 1); };
        const tick = () => {
          if (me !== run) return;
          an.getByteTimeDomainData(T); an.getByteFrequencyData(F);
          let e = 0; for (const v of T) e += (v - 128) * (v - 128); e = Math.sqrt(e / T.length) / 128;
          const to = Math.max(0, Math.min(1, (e - .012) * 5.2)), lo = sum(250, 900), hi = sum(1600, 3800);
          const wide = Math.max(.66, Math.min(1.12, .62 + (hi / (lo + 1)) * .62));          // bunyi terang (i, e, s) melebar, bunyi bulat (o, u) menyempit
          h += (to - h) * (to > h ? .55 : .32); w += (wide - w) * .3;
          if (ln.length) { if (!ln[0].isConnected) ln = lines(); const t = c.currentTime - at, i = cut.filter(x => x <= t).length; ln.forEach((e, n) => e.classList.toggle("on", n === i)); if (i !== kal) { kal = i; document.dispatchEvent(new CustomEvent("tl:kalimat", { detail: i })); } }
          mouths(h, w); raf = requestAnimationFrame(tick);
        };
        tick();
      }, Math.max(0, delay - (performance.now() - t0)));
    });
    return true;
  };
  // dipanggil setiap kali layar digambar ulang; hanya bicara kalau isinya memang berganti
  const auto = (f, delay = 260) => {
    clearTimeout(wait);
    wait = setTimeout(() => {
      const r = f(), k = r && r.dataset.say || "", id = k && k + "|" + (r.dataset.vk || "");
      if (id === last) return; last = id;
      if (!k || !window.SFX.on) return stop();
      say(k, delay);
    }, 0);
  };
  const reset = () => { clearTimeout(wait); last = ""; stop(); };
  const prep = ks => { if (window.SFX.on) for (const k of ks) if (k) load(k); };

  const WAVE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6.5 8.5H3v7h3.5L11 19z" fill="currentColor"/><path class="w1" d="M15 9.2a4 4 0 0 1 0 5.6"/><path class="w2" d="M18 6.4a8 8 0 0 1 0 11.2"/></svg>';
  const label = () => L2("Dengarkan Wizlet lagi", "Hear Wizlet again");
  const btn = (mood, cls = "", size = 84) => `<button type="button" class="wzb" data-sfx="none" data-wz aria-label="${label()}" title="${label()}">${svg(mood, cls, size)}<span class="wzs" aria-hidden="true">${WAVE}</span></button>`;
  document.addEventListener("click", ev => {
    const b = ev.target.closest?.("[data-wz]"); if (!b) return;
    const r = b.closest("[data-vo]"); if (!r) return;
    b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop");
    say(r.dataset.say);
  });
  // gambar yang ditulis langsung di index.html diganti boneka
  for (const i of document.querySelectorAll("img[data-wzr]")) i.outerHTML = svg(i.dataset.wzr, i.className, i.width);
  addEventListener("pagehide", stop); addEventListener("hashchange", reset);
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  window.VOICE = { btn, svg, html, split, auto, say, stop, reset, prep, pick, text, mood: moodOf, lines: SAY, get talking() { return doc.dataset.talk || ""; }, history: hist };
})();
