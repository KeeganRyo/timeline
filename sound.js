// Efek suara dan suara Wizlet (bagian kedua berkas ini). Semua bunyi disintesis dengan Web Audio (tanpa file audio),
// memakai nada dari tangga nada pentatonik supaya selalu terdengar selaras.
// window.SFX.play(nama), SFX.on (boolean), SFX.set(on), SFX.tick(0..1) untuk slider.
(() => {
  const KEY = "tl.sound";
  let on = true;
  try { const v = localStorage.getItem(KEY); if (v != null) on = JSON.parse(v) !== false; } catch {}
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null, out = null, wet = null;
  const last = Object.create(null);
  let lastSpecific = 0;
  const hist = [];

  // rantai keluaran: suara -> (kering + ruang lembut) -> peredam puncak -> speaker
  const init = () => {
    if (ctx || !AC) return ctx;
    try { ctx = new AC(); } catch { return null; }
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -12; comp.ratio.value = 4; comp.attack.value = .003; comp.release.value = .2;
    const tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 7000;
    out = ctx.createGain(); out.gain.value = 5;
    out.connect(tone); tone.connect(comp); comp.connect(ctx.destination);
    // gema ruang kecil: impuls derau yang meluruh, dicampur tipis
    const len = Math.floor(ctx.sampleRate * .9), ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    const rev = ctx.createConvolver(); rev.buffer = ir;
    wet = ctx.createGain(); wet.gain.value = .16;
    wet.connect(rev); rev.connect(tone);
    return ctx;
  };
  const ready = () => { if (!on) return null; const c = init(); if (c && c.state === "suspended") c.resume().catch(() => {}); return c; };

  // satu nada: sinus + parsial lembut, serangan cepat, luruh eksponensial
  const note = (f, t, { d = .25, g = .06, type = "sine", h = [[2, .18], [3, .05]], slide = 0, rv = true } = {}) => {
    const o = ctx.createOscillator(), a = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + d * .8);
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .004); a.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(a); a.connect(out); if (rv) a.connect(wet);
    o.start(t); o.stop(t + d + .05);
    for (const [m, k] of h) {
      if (f * m > 12000) continue;
      const p = ctx.createOscillator(), b = ctx.createGain();
      p.frequency.setValueAtTime(f * m, t); if (slide) p.frequency.exponentialRampToValueAtTime(f * m * slide, t + d * .8);
      b.gain.setValueAtTime(0, t); b.gain.linearRampToValueAtTime(g * k, t + .003); b.gain.exponentialRampToValueAtTime(.0001, t + d * .55);
      p.connect(b); b.connect(out); if (rv) b.connect(wet);
      p.start(t); p.stop(t + d + .05);
    }
  };
  // desir halus (ganti halaman cerita)
  const swish = (t, { d = .16, g = .08, from = 900, to = 2600 } = {}) => {
    const len = Math.floor(ctx.sampleRate * d), buf = ctx.createBuffer(1, len, ctx.sampleRate), x = buf.getChannelData(0);
    for (let i = 0; i < len; i++) x[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(); s.buffer = buf;
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(from, t); bp.frequency.exponentialRampToValueAtTime(to, t + d);
    const a = ctx.createGain(); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + d * .35); a.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(bp); bp.connect(a); a.connect(out); a.connect(wet); s.start(t);
  };

  // nada (Hz): pentatonik C mayor
  const N = { C4: 261.63, E4: 329.63, G4: 392, A4: 440, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98 };
  const soft = { h: [[2, .08]], rv: false };
  const S = {
    tap: t => note(1400, t, { d: .035, g: .05, slide: .7, ...soft }),
    nav: t => note(N.E5, t, { d: .07, g: .07, slide: .92, h: [[2, .12]], rv: false }),
    select: t => note(N.A5, t, { d: .06, g: .06, ...soft }),
    open: t => { note(N.G5, t, { d: .14, g: .03 }); note(N.D6, t + .045, { d: .2, g: .026 }); },
    close: t => { note(N.D6, t, { d: .09, g: .022, rv: false }); note(N.G5, t + .04, { d: .12, g: .02, rv: false }); },
    on: t => { note(N.C6, t, { d: .08, g: .03, ...soft }); note(N.G6, t + .05, { d: .12, g: .026, ...soft }); },
    off: t => { note(N.G6, t, { d: .07, g: .024, ...soft }); note(N.C6, t + .05, { d: .1, g: .024, ...soft }); },
    start: t => { note(N.G5, t, { d: .2, g: .04 }); note(N.C6, t + .08, { d: .32, g: .04 }); },
    ok: t => { note(N.C6, t, { d: .3, g: .05 }); note(N.E6, t + .075, { d: .5, g: .05 }); },
    bad: t => { note(N.E4, t, { d: .2, g: .06, type: "triangle", h: [[2, .06]] }); note(N.C4, t + .1, { d: .32, g: .055, type: "triangle", h: [[2, .06]] }); },
    pair: t => note(N.G6, t, { d: .18, g: .05 }),
    miss: t => note(N.G4, t, { d: .14, g: .07, type: "triangle", slide: .94, h: [] }),
    win: t => [N.C5, N.E5, N.G5, N.C6, N.E6].forEach((f, i) => note(f, t + i * .085, { d: i === 4 ? 1.1 : .55, g: .045 })),
    done: t => [N.G5, N.C6, N.E6].forEach((f, i) => note(f, t + i * .09, { d: i === 2 ? .8 : .4, g: .042 })),
    goal: t => [N.E6, N.G6, N.E6 * 2].forEach((f, i) => note(f, t + i * .07, { d: .45, g: .022, h: [[2, .05]] })),
    fail: t => [N.G4, N.E4, N.C4].forEach((f, i) => note(f, t + i * .14, { d: .45, g: .05, type: "triangle", h: [[2, .05]] })),
    save: t => { note(N.G5, t, { d: .16, g: .035 }); note(N.E6, t + .06, { d: .34, g: .035 }); },
    unsave: t => { note(N.E6, t, { d: .1, g: .022, rv: false }); note(N.G5, t + .05, { d: .16, g: .022, rv: false }); },
    copy: t => note(N.G6, t, { d: .22, g: .045 }),
    page: t => swish(t),
    tick: (t, v = .5) => note(700 + v * 900, t, { d: .022, g: .035, h: [], rv: false })
  };

  const play = (name, arg, generic) => {
    if (!on || !S[name]) return;
    const now = performance.now();
    if (generic && now - lastSpecific < 60) return;        // bunyi khusus sudah main untuk klik ini
    if (now - (last[name] || 0) < (name === "tick" ? 45 : 35)) return;
    last[name] = now; if (!generic) lastSpecific = now;
    hist.push(name); if (hist.length > 30) hist.shift();
    const c = ready(); if (!c) return;
    try { S[name](c.currentTime + .005, arg); } catch {}
  };
  const set = v => {
    on = !!v; try { localStorage.setItem(KEY, JSON.stringify(on)); } catch {}
    document.documentElement.dataset.sound = on ? "on" : "off";
    if (on) play("on"); else if (window.VOICE) window.VOICE.stop();
  };
  document.documentElement.dataset.sound = on ? "on" : "off";

  // Browser baru mengizinkan audio setelah interaksi pertama
  const unlock = () => { if (on) ready(); };
  addEventListener("pointerdown", unlock, { capture: true, passive: true });
  addEventListener("keydown", unlock, { capture: true });
  document.addEventListener("visibilitychange", () => { if (ctx && document.hidden) ctx.suspend().catch(() => {}); });

  // Bunyi umum lewat delegasi. Fitur yang punya bunyi khusus memanggil SFX.play sendiri,
  // dan bunyi umum otomatis dilewati kalau bunyi khusus sudah main.
  const pick = el => {
    if (el.dataset.sfx) return el.dataset.sfx === "none" ? null : el.dataset.sfx;
    if (el.matches("a[target=_blank], a[href^=http]")) return null;
    if (el.closest("#tabbar, #subnav, .bnav, .tabs, [role=tablist]")) return "nav";
    if (el.matches("summary")) return el.parentElement.open ? "close" : "open";
    if (el.matches(".le-opt, .le-chip, .le-ev, .qopt, [data-rq], .chip, [aria-pressed], .tab, input[type=checkbox], input[type=radio]")) return "select";
    return "tap";
  };
  document.addEventListener("click", ev => {
    if (!on) return;
    const el = ev.target.closest?.("button, a[href], summary, input[type=checkbox], input[type=radio], [role=button]");
    if (!el || el.disabled) return;
    const n = pick(el); if (!n) return;
    setTimeout(() => play(n, null, true), 0);
  });
  // slider: ketukan halus, nadanya naik seiring nilai
  document.addEventListener("input", ev => {
    const r = ev.target; if (!r.matches?.("input[type=range]")) return;
    const lo = +r.min || 0, hi = +r.max || 100;
    play("tick", hi > lo ? (r.value - lo) / (hi - lo) : .5);
  });

  window.SFX = { play: (n, a) => play(n, a), set, get on() { return on; }, names: Object.keys(S), history: hist };
})();

// ---- Wizlet bersuara: membacakan penjelasan singkat, soal, dan cara main dengan suara bawaan perangkat (Web Speech API).
// Gratis, tanpa berkas audio, dan mengikuti bahasa app. Tidak ada teks yang dikirim ke server Wizi.
//   Bagian yang bisa dibaca diberi data-vo (nama bagian). Di dalamnya, data-v menandai teks yang dibaca; kalau atributnya
//   berisi teks, teks itu yang dibaca (untuk kalimat yang di layar terpecah-pecah).
//   VOICE.btn(ekspresi)  gambar Wizlet yang bisa diketuk untuk mengulang
//   VOICE.auto(() => el) dibaca sendiri saat isinya berganti, kalau suara menyala
//   VOICE.read(el), VOICE.stop(), VOICE.clean(teks)
(() => {
  const syn = window.speechSynthesis, U = window.SpeechSynthesisUtterance, ok = !!(syn && U), doc = document.documentElement;
  const en = () => window.TL_LANG === "en", L2 = (id, e) => en() ? e : id;
  // singkatan yang diucapkan sebagai kata; selain ini dieja huruf demi huruf
  const WORDS = new Set("QRIS OPEC FOMO ASEAN NATO ORI SLIK DIRE KUR COVID BRICS UNESCO TIDAK NOT APP DEN SM BC AD CEO".split(" "));
  const ROMAN = { I: ["satu", "one"], II: ["dua", "two"], III: ["tiga", "three"], IV: ["empat", "four"] };
  const NUM = "\\d+(?:[.,]\\d+)*", UNIT = "(?:\\s?(?:ribu|juta|miliar|triliun|rb|jt|thousand|million|billion|trillion))?";
  const RP = new RegExp(`Rp\\s?(${NUM})(${UNIT})`, "g"), USD = new RegExp(`(?:US)?\\$\\s?(${NUM})(${UNIT})`, "g");
  // tulisan → ucapan: rupiah, persen, tanda hitung, rentang tahun, dan singkatan
  const clean = str => {
    let t = String(str || "").replace(/[\u00a0\u202f]/g, " ").replace(/\p{Extended_Pictographic}\uFE0F?/gu, "");
    t = t.replace(/_{2,}/g, L2(" titik titik ", " blank "));
    t = t.replace(RP, (m, n, u) => `${n}${u.replace(/\s?rb$/, " ribu").replace(/\s?jt$/, " juta")} rupiah`);
    t = en() ? t.replace(/US\$/g, "$") : t.replace(USD, (m, n, u) => `${n}${u} dolar`);
    if (!en()) t = t.replace(/\b\d{1,3}(?:\.\d{3})+\b/g, m => m.replace(/\./g, ""));
    t = t.replace(/(\d)\s?%/g, `$1 ${L2("persen", "percent")}`)
      .replace(/(\d)\s?[–-]\s?(?=\d)/g, `$1 ${L2("sampai", "to")} `)
      .replace(/\s?[×]\s?/g, L2(" kali ", " times ")).replace(/\s?÷\s?/g, L2(" dibagi ", " divided by "))
      .replace(/\s=\s/g, L2(" sama dengan ", " equals ")).replace(/\s\+\s/g, L2(" ditambah ", " plus "))
      .replace(/±\s?/g, L2("kurang lebih ", "plus or minus ")).replace(/(^|\s)[−+](?=\d)/g, (m, a) => a + (m.trim() === "+" ? "plus " : "minus "))
      .replace(/\s?→\s?/g, L2(", lalu ", ", then ")).replace(/\bvs\b\.?/gi, L2("lawan", "versus"))
      .replace(/S&P/g, "S and P").replace(/\s?&\s?/g, L2(" dan ", " and ")).replace(/\bP\/E\b/g, "P E").replace(/(\p{L})\/(?=\p{L})/gu, `$1 ${L2("atau", "or")} `)
      .replace(/\b(Perang Dunia|World War|jilid|tahap|bagian|part)\s(I{1,3}|IV)\b/gi, (m, a, r) => `${a} ${ROMAN[r.toUpperCase()][en() ? 1 : 0]}`);
    if (!en()) t = t.replace(/(\d)\s?SM\b/g, "$1 sebelum Masehi").replace(/(\d)\s?M\b(?!\w)/g, "$1 Masehi");
    t = t.replace(/\bPPh\b/g, "P P H").replace(/\b[A-Z]{2,6}\b/g, m => WORDS.has(m) ? m : m.split("").join(" "));
    return t.replace(/["“”‘«»()[\]]/g, " ").replace(/…/g, ".").replace(/\s·\s/g, ", ").replace(/\s+([.,;:!?])/g, "$1").replace(/([.!?])\s*[.,]+/g, "$1").replace(/\s+/g, " ").trim();
  };
  // dipotong per kalimat: jedanya lebih alami, dan beberapa browser berhenti sendiri kalau satu ucapan terlalu panjang
  const cut = parts => parts.flatMap(p => {
    const out = [];
    for (const s of clean(p).split(/(?<=[.!?;])\s+/)) {
      if (!/[\p{L}\d]/u.test(s)) continue;
      if (s.length <= 200) { out.push(s); continue; }
      let b = ""; for (const w of s.split(/(?<=[,:])\s+/)) { if (b && (b + w).length > 180) { out.push(b); b = ""; } b += (b ? " " : "") + w; } if (b) out.push(b);
    }
    return out;
  });

  // suara: hanya yang bahasanya cocok. Teks Indonesia yang dibaca suara Inggris tidak bisa dimengerti, jadi lebih baik diam.
  const pickVoice = () => {
    let all = []; try { all = syn.getVoices() || []; } catch {}
    if (!all.length) return undefined;                       // daftarnya belum siap: serahkan ke perangkat lewat kode bahasa
    const codes = en() ? ["en"] : ["id", "in"], of = v => String(v.lang || "").toLowerCase().split(/[-_]/)[0];
    let m = all.filter(v => codes.includes(of(v)));
    if (m.length && navigator.onLine === false) m = m.filter(v => v.localService !== false);
    if (!m.length) return null;
    const score = v => (/natural|neural|premium|enhanced|online/i.test(v.name) ? 4 : 0) + (/google|samantha|\bava\b|aria|jenny|allison|damayanti|gadis/i.test(v.name) ? 2 : 0) + (/en[-_]us/i.test(v.lang) ? 1 : 0) + (v.default ? .5 : 0);
    return m.slice().sort((a, b) => score(b) - score(a))[0];
  };

  let run = 0, timer = 0, wait = 0, dog = 0, keep = [], last = "", live = null;
  const hist = [];
  const quiet = () => { delete doc.dataset.talk; clearInterval(dog); keep = []; live = null; };
  const stop = () => { run++; clearTimeout(timer); quiet(); if (ok && (syn.speaking || syn.pending)) try { syn.cancel(); } catch {} };
  const speak = (parts, vo = "main", delay = 60, tap = false) => {
    stop(); if (!ok) return false;
    const v = pickVoice(), list = cut(parts), me = run;
    if (v === null) { if (tap && window.TL && window.TL.toast) window.TL.toast(L2("Perangkat ini belum punya suara Bahasa Indonesia", "This device has no English voice yet")); return false; }
    if (!list.length) return false;
    timer = setTimeout(() => {
      if (me !== run) return;
      try { if (syn.paused) syn.resume(); } catch {}
      doc.dataset.talk = vo; live = vo;
      const end = () => { if (me === run) quiet(); };
      list.forEach((t, i) => {
        const u = new U(t); u.lang = L2("id-ID", "en-US"); if (v) { u.voice = v; u.lang = v.lang; }
        u.rate = .97; u.pitch = 1.18; u.onerror = end; if (i === list.length - 1) u.onend = end;
        keep.push(u); try { syn.speak(u); } catch { end(); }
      });
      hist.push(list.join(" ")); if (hist.length > 30) hist.shift();
      // jaga-jaga: beberapa perangkat tidak mengabari kalau ucapannya sudah selesai
      let idle = 0; clearInterval(dog); dog = setInterval(() => { if (me !== run) return clearInterval(dog); idle = syn.speaking || syn.pending ? 0 : idle + 1; if (idle > 2) quiet(); }, 600);
    }, Math.max(60, delay));
    return true;
  };

  // teks dari layar: tombol istilah ikut dibaca, ikon dan nomor pintasan tidak, dan antarkalimat diberi titik
  const BLOCK = /^(P|LI|DIV|H\d|DT|DD|SMALL|BLOCKQUOTE|OL|UL|DL|SECTION)$/;
  const textOf = el => {
    if (el.dataset.v) return el.dataset.v;
    const walk = n => n.nodeType === 3 ? n.data : n.nodeType !== 1 || n.matches("svg,kbd,.gpop,[aria-hidden=true]") ? "" : (t => BLOCK.test(n.tagName) ? ` ${t.trim()}${/[.!?:]\s*$/.test(t) || !t.trim() ? "" : "."} ` : t)([...n.childNodes].map(walk).join(""));
    return walk(el);
  };
  const partsOf = r => [...r.querySelectorAll("[data-v]")].filter(e => e.closest("[data-vo]") === r).map(textOf).map(t => t.replace(/\s+/g, " ").trim()).filter(Boolean);
  const read = (r, tap = true) => r ? speak(partsOf(r), r.dataset.vo, 60, tap) : false;
  // dipanggil setiap kali layar digambar ulang; hanya bicara kalau isinya memang berganti
  const auto = (f, delay = 260) => {
    clearTimeout(wait);
    wait = setTimeout(() => {
      const r = f(), p = r ? partsOf(r) : [], k = p.join("|");
      if (k === last) return;
      last = k; if (!k || !window.SFX.on) return stop();
      speak(p, r.dataset.vo, delay);
    }, 0);
  };
  const reset = () => { clearTimeout(wait); last = ""; stop(); };

  const WAVE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6.5 8.5H3v7h3.5L11 19z" fill="currentColor"/><path class="w1" d="M15 9.2a4 4 0 0 1 0 5.6"/><path class="w2" d="M18 6.4a8 8 0 0 1 0 11.2"/></svg>';
  const label = () => L2("Dengarkan Wizlet lagi", "Hear Wizlet again");
  const btn = (mood, cls = "", size = 84) => {
    const img = `<img class="${cls}" src="icons/wizi-${mood}.svg" alt="" width="${size}" height="${size}">`;
    return ok ? `<button type="button" class="wzb" data-sfx="none" data-wz aria-label="${label()}" title="${label()}">${img}<span class="wzs" aria-hidden="true">${WAVE}</span></button>` : `<span class="wzb">${img}</span>`;
  };
  document.addEventListener("click", ev => {
    const b = ev.target.closest?.("[data-wz]"); if (!b) return;
    const r = b.closest("[data-vo]"); if (!r) return;
    // bacaan panjang (Today's Read): ketukan kedua menghentikan
    if (r.hasAttribute("data-vlong") && live === r.dataset.vo) return stop();
    b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop");
    read(r);
  });
  if (ok) {
    // Safari hanya mengizinkan suara setelah dipancing dari ketukan sungguhan, dan Chrome baru memuat daftar suaranya setelah diminta
    const prime = () => { removeEventListener("click", prime, true); try { syn.getVoices(); if (window.SFX.on && !syn.speaking) { const u = new U(""); u.volume = 0; syn.speak(u); } } catch {} };
    addEventListener("click", prime, true); try { syn.getVoices(); } catch {}
    addEventListener("pagehide", stop); addEventListener("hashchange", reset);
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  }
  window.VOICE = { ok, btn, auto, read, stop, reset, clean, parts: partsOf, get talking() { return !!doc.dataset.talk; }, history: hist };
})();
