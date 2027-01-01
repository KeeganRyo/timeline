// Efek suara. Semua bunyi disintesis dengan Web Audio (tanpa file audio); suara Wizlet ada di wizlet.js.
// Nadanya dari tangga nada pentatonik supaya selalu selaras, dan warnanya seperti bilah kayu yang diketuk:
// benar = dua ketukan naik, salah = dua ketukan turun, selesai = nada naik, akor penutup, lalu kerlip.
// window.SFX.play(nama), SFX.on (boolean), SFX.set(on), SFX.tick(0..1) untuk slider, SFX.audio() = AudioContext bersama.
(() => {
  const KEY = "tl.sound";
  let on = true;
  try { const v = localStorage.getItem(KEY); if (v != null) on = JSON.parse(v) !== false; } catch {}
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null, out = null, wet = null;
  const last = Object.create(null);
  let klik = 0, khusus = -1; // nomor ketukan sekarang, dan ketukan terakhir yang sudah punya bunyi khusus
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
  const audio = () => { const c = init(); if (c && c.state !== "running") c.resume().catch(() => {}); return c; };
  const ready = () => on ? audio() : null;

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
  const swish = (t, { d = .16, g = .08, from = 900, to = 2600, rv = true } = {}) => {
    const len = Math.floor(ctx.sampleRate * d), buf = ctx.createBuffer(1, len, ctx.sampleRate), x = buf.getChannelData(0);
    for (let i = 0; i < len; i++) x[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(); s.buffer = buf;
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(from, t); bp.frequency.exponentialRampToValueAtTime(to, t + d);
    const a = ctx.createGain(); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + d * .35); a.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(bp); bp.connect(a); a.connect(out); if (rv) a.connect(wet); s.start(t);
  };

  // ketukan kayu: nada dasar, oktaf bawah yang tipis supaya badannya hangat, dan parsial ke-4 yang cepat hilang (ciri marimba)
  const wood = (f, t, { d = .4, g = .06, low = .3, slide = 0, rv = true } = {}) => {
    for (const [m, k, l] of [[1, 1, 1], [.5, low, .8], [3.93, .14, .22], [9.2, .03, .08]]) {
      if (f * m > 12000) continue;
      const o = ctx.createOscillator(), a = ctx.createGain();
      o.frequency.setValueAtTime(f * m, t); if (slide) o.frequency.exponentialRampToValueAtTime(f * m * slide, t + d * .7);
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g * k, t + .004); a.gain.exponentialRampToValueAtTime(.0001, t + d * l);
      o.connect(a); a.connect(out); if (rv) a.connect(wet);
      o.start(t); o.stop(t + d * l + .05);
    }
  };
  // tombol ditekan: "tok" pendek dan lembut, badannya turun nada seperti tombol yang masuk lalu berhenti
  const press = (t, { f = 620, g = .032, d = .06 } = {}) => {
    const o = ctx.createOscillator(), a = ctx.createGain();
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .55, t + d);
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .002); a.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(a); a.connect(out); o.start(t); o.stop(t + d + .02);
    swish(t, { d: .012, g: g * .55, from: 2200, to: 1400, rv: false });
  };

  // nada (Hz): pentatonik C mayor
  const N = { C4: 261.63, E4: 329.63, G4: 392, A4: 440, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98, C7: 2093, E7: 2637.02 };
  const soft = { h: [[2, .08]], rv: false };
  // penutup pelajaran: tiga ketukan naik (satu per bintang di layar selesai), lalu akor yang dibiarkan berbunyi
  const closing = t => {
    [N.G4, N.C5, N.E5].forEach((f, i) => wood(f, t + .12 + i * .17, { d: .36, g: .036 }));
    const u = t + .68;
    note(N.C4 / 2, u, { d: 1.5, g: .032, h: [[2, .5], [3, .12]] });
    [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => { wood(f, u + i * .012, { d: 1.1, g: .02, low: .12 }); note(f, u + .02, { d: 1.7, g: .0085, h: [[2, .12]] }); });
  };
  const S = {
    tap: t => press(t),
    nav: t => press(t, { f: 740, g: .029, d: .055 }),
    select: t => press(t, { f: 860, g: .029, d: .05 }),
    open: t => { note(N.G5, t, { d: .14, g: .03 }); note(N.D6, t + .045, { d: .2, g: .026 }); },
    close: t => { note(N.D6, t, { d: .09, g: .022, rv: false }); note(N.G5, t + .04, { d: .12, g: .02, rv: false }); },
    on: t => { note(N.C6, t, { d: .08, g: .03, ...soft }); note(N.G6, t + .05, { d: .12, g: .026, ...soft }); },
    off: t => { note(N.G6, t, { d: .07, g: .024, ...soft }); note(N.C6, t + .05, { d: .1, g: .024, ...soft }); },
    start: t => { press(t); wood(N.C5, t + .03, { d: .2, g: .034 }); wood(N.G5, t + .12, { d: .36, g: .04 }); },
    ok: t => { wood(N.G5, t, { d: .2, g: .05 }); wood(N.C6, t + .09, { d: .62, g: .062 }); wood(N.E6, t + .092, { d: .42, g: .02, low: 0 }); },
    bad: t => { wood(N.C5, t, { d: .2, g: .046, low: .2 }); wood(N.G4, t + .13, { d: .42, g: .054, low: .35, slide: .97 }); },
    pair: t => wood(N.C6, t, { d: .26, g: .046 }),
    miss: t => wood(N.G4, t, { d: .2, g: .055, slide: .95, rv: false }),
    win: t => { closing(t); [N.E6, N.G6, N.C7, N.E7].forEach((f, i) => note(f, t + .9 + i * .075, { d: .5, g: .013 - i * .002, h: [] })); },
    done: t => closing(t),
    goal: t => [N.E6, N.G6, N.E6 * 2].forEach((f, i) => note(f, t + i * .07, { d: .45, g: .022, h: [[2, .05]] })),
    fail: t => [N.G4, N.E4, N.C4].forEach((f, i) => wood(f, t + i * .14, { d: .45, g: .05 })),
    save: t => { wood(N.G5, t, { d: .18, g: .036 }); wood(N.E6, t + .07, { d: .36, g: .034 }); },
    unsave: t => { wood(N.E6, t, { d: .12, g: .026, rv: false }); wood(N.G5, t + .06, { d: .18, g: .028, rv: false }); },
    copy: t => wood(N.G5, t, { d: .26, g: .045 }),
    page: t => swish(t),
    tick: (t, v = .5) => note(700 + v * 900, t, { d: .022, g: .035, h: [], rv: false })
  };

  const play = (name, arg) => {
    if (!on || !S[name]) return;
    const now = performance.now();
    if (now - (last[name] || 0) < (name === "tick" ? 45 : 35)) return;
    last[name] = now;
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
  // dan bunyi umum dilewati untuk ketukan itu: satu ketukan, satu bunyi.
  const pick = el => {
    if (el.dataset.sfx) return el.dataset.sfx === "none" ? null : el.dataset.sfx;
    if (el.matches("a[target=_blank], a[href^=http]")) return null;
    if (el.closest("#tabbar, #subnav, .bnav, .tabs, [role=tablist]")) return "nav";
    if (el.matches("summary")) return el.parentElement.open ? "close" : "open";
    if (el.matches(".le-opt, .le-chip, .le-ev, .qopt, [data-rq], .chip, [aria-pressed], .tab, input[type=checkbox], input[type=radio]")) return "select";
    return "tap";
  };
  document.addEventListener("click", () => { klik++; }, true);
  document.addEventListener("click", ev => {
    if (!on) return;
    const el = ev.target.closest?.("button, a[href], summary, input[type=checkbox], input[type=radio], [role=button]");
    if (!el || el.disabled) return;
    const n = pick(el); if (!n) return;
    const ini = klik; setTimeout(() => { if (khusus !== ini) play(n); }, 0);
  });
  // slider: ketukan halus, nadanya naik seiring nilai
  document.addEventListener("input", ev => {
    const r = ev.target; if (!r.matches?.("input[type=range]")) return;
    const lo = +r.min || 0, hi = +r.max || 100;
    play("tick", hi > lo ? (r.value - lo) / (hi - lo) : .5);
  });

  window.SFX = { play: (n, a) => { khusus = klik; play(n, a); }, set, audio, get on() { return on; }, names: Object.keys(S), history: hist };
})();
