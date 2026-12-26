// Efek suara. Semua bunyi disintesis dengan Web Audio (tanpa file audio); suara Wizlet ada di wizlet.js,
// memakai nada dari tangga nada pentatonik supaya selalu terdengar selaras.
// window.SFX.play(nama), SFX.on (boolean), SFX.set(on), SFX.tick(0..1) untuk slider, SFX.audio() = AudioContext bersama.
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

  window.SFX = { play: (n, a) => play(n, a), set, audio, get on() { return on; }, names: Object.keys(S), history: hist };
})();
