// "Jelasin ke temen": gambar ringkas satu berita Today's Read (apa yang terjadi, siapa yang kena, apa sesudahnya)
// beserta link ke berita itu. Dimuat oleh daily.js saat sebuah berita dibuka.
// Link mengarah ke halaman kecil di baca/ (Indonesia) atau read/ (Inggris) buatan scripts/daily/pages.mjs,
// supaya preview di WhatsApp memakai judul dan foto beritanya.
(() => {
  const TL = window.TL; if (!TL) return;
  const { esc, IC, toast } = TL, EN = window.TL_LANG === "en";
  const stat = p => { if (window.__stat) window.__stat(p, true); };
  const base = () => location.origin + location.pathname.replace(/[^/]*$/, "");
  const linkOf = d => `${base()}${EN ? "read" : "baca"}/${d.id.slice(1)}.html`;

  const W = 1080, PAD = 72, IN = 44;
  const C = { bg: "#ebe5ff", ink: "#1d1530", mut: "#5d5570", acc: "#5b3fd1", line: "#e6e1f2", ok: "#157a45", okbg: "#d9f5e4", bad: "#b3343a", badbg: "#fde2e2" };
  const lines = (g, t, w) => {
    const out = []; let l = "";
    for (const x of String(t).split(/\s+/)) { const n = l ? `${l} ${x}` : x; if (l && g.measureText(n).width > w) { out.push(l); l = x; } else l = n; }
    if (l) out.push(l);
    return out;
  };
  // baris terakhir jangan cuma berisi satu kata: persempit sedikit selama jumlah barisnya tetap
  const wrap = (g, t, w) => {
    let out = lines(g, t, w);
    for (let k = w - 20; out.length > 1 && k > w * .7 && g.measureText(out[out.length - 1]).width < w * .4; k -= 20) {
      const n = lines(g, t, k); if (n.length > out.length) break; out = n;
    }
    return out;
  };

  // Tinggi gambar mengikuti isinya, jadi jarak antar bagian selalu sama dan tidak ada teks yang dipotong.
  async function draw(d) {
    const fam = getComputedStyle(document.documentElement).getPropertyValue("--serif").trim() || "system-ui, sans-serif";
    const F = (wt, px) => `${wt} ${px}px ${fam}`;
    try { await Promise.all([700, 600, 500, 400].map(w => document.fonts.load(F(w, 40), "Aa"))); } catch {}
    const img = new Image(); img.src = "icons/wizi-wink.svg"; await img.decode();
    const c = document.createElement("canvas"), g = c.getContext("2d");
    const ops = []; let y = PAD;
    const text = (s, x, w, font, lh, color) => {
      g.font = font; const ls = wrap(g, s, w), top = y;
      ops.push(() => { g.font = font; g.fillStyle = color; g.textBaseline = "middle"; ls.forEach((l, i) => g.fillText(l, x, top + lh * (i + .5))); });
      y += lh * ls.length; return ls.length;
    };
    const inner = W - PAD * 2;
    text(`Today's Read · ${fmt(d.date)}`, PAD, inner, F(600, 30), 40, C.acc); y += 18;
    let px = 66; for (; px > 50; px -= 4) { g.font = F(700, px); if (wrap(g, d.title, inner).length <= 3) break; }
    text(d.title, PAD, inner, F(700, px), Math.round(px * 1.18), C.ink); y += 22;
    text(d.card.what, PAD, inner, F(400, 36), 52, C.mut); y += 44;

    const boxTop = y, bx = PAD + IN, bw = inner - IN * 2;
    const box = { h: 0 };
    ops.push(() => { g.fillStyle = "#fff"; g.beginPath(); g.roundRect(PAD, boxTop, inner, box.h, 44); g.fill(); });
    y += IN;
    text(LL("Siapa yang kena?", "Who is affected?"), bx, bw, F(700, 32), 44, C.acc); y += 20;
    const side = (list, up) => {
      const top = y;
      text(up ? LL("Diuntungkan", "Better off") : LL("Dirugikan", "Worse off"), bx + 84, bw - 84, F(600, 26), 36, up ? C.ok : C.bad);
      for (const r of list) { text(r[1], bx + 84, bw - 84, F(600, 34), 44, C.ink); y += 4; }
      ops.push(() => {
        const cx = bx + 30, cy = top + 41, s = up ? -1 : 1;
        g.fillStyle = up ? C.okbg : C.badbg; g.beginPath(); g.arc(cx, cy, 30, 0, 7); g.fill();
        g.strokeStyle = up ? C.ok : C.bad; g.lineWidth = 5; g.lineCap = g.lineJoin = "round";
        g.beginPath(); g.moveTo(cx, cy - s * 13); g.lineTo(cx, cy + s * 13); g.moveTo(cx - 11, cy + s * 2); g.lineTo(cx, cy + s * 13); g.lineTo(cx + 11, cy + s * 2); g.stroke();
      });
    };
    side(d.who.win, true); y += 24; side(d.who.lose, false); y += 36;
    const ly = y; ops.push(() => { g.fillStyle = C.line; g.fillRect(bx, ly, bw, 3); }); y += 36;
    text(LL("Apa sesudahnya?", "What happens next?"), bx, bw, F(700, 32), 44, C.acc); y += 12;
    text(d.card.next, bx, bw, F(500, 36), 52, C.ink); y += IN;
    box.h = y - boxTop; y += 40;

    // kaki gambar: Wizlet, alamat, dan sumber
    const ft = y, tx = PAD + 148;
    const src = [...new Set(d.src.map(s => s[0].split(/[,:]| \(/)[0].trim()))].join(", ");
    y += 8;
    text(LL("Baca lengkapnya di Wizi", "Read the full story on Wizi"), tx, W - PAD - tx, F(700, 32), 42, C.ink);
    text(base().replace(/^https?:\/\/|\/$/g, ""), tx, W - PAD - tx, F(500, 27), 38, C.acc);
    text(`${LL("Sumber", "Sources")}: ${src}`, tx, W - PAD - tx, F(400, 25), 36, C.mut);
    y = Math.max(y, ft + 140);
    ops.push(() => g.drawImage(img, PAD + 6, ft - 16, 112, 156));

    c.width = W; c.height = Math.round(y + PAD - 12);
    g.fillStyle = C.bg; g.fillRect(0, 0, c.width, c.height);
    for (const f of ops) f();
    const blob = await new Promise(r => c.toBlob(r, "image/png"));
    return { blob, w: c.width, h: c.height };
  }
  const fmt = s => { const [y, m, dd] = s.split("-").map(Number); return EN ? `${window.TL_MON[m - 1]} ${dd}, ${y}` : `${dd} ${window.TL_MON[m - 1]} ${y}`; };

  let dlg = null;
  const close = () => {
    if (!dlg) return; const { from, url } = dlg._x; dlg.remove(); dlg = null;
    if (url) URL.revokeObjectURL(url);
    document.body.classList.remove("lock"); if (from && from.isConnected) from.focus({ preventScroll: true });
  };
  // menu berbagi bawaan HP; di laptop gambarnya diunduh saja
  const canSend = (() => {
    try { return matchMedia("(pointer:coarse)").matches && !!navigator.share && navigator.canShare({ files: [new File(["x"], "a.png", { type: "image/png" })] }); } catch { return false; }
  })();
  async function open(d, from) {
    close();
    const link = linkOf(d), msg = `${d.title}\n\n${LL(`Dijelasin pelan di Wizi, ${d.min} menit:`, `Explained simply on Wizi, ${d.min} min:`)} ${link}`;
    const el = dlg = document.createElement("div"); el.className = "phdlg shdlg"; el._x = { from, url: "" };
    el.innerHTML = `<div class="phin" role="dialog" aria-modal="true" aria-labelledby="sh-h">
      <button type="button" class="pclose" data-shx aria-label="${LL("Tutup", "Close")}">${IC("x")}${LL("Tutup", "Close")}</button>
      <h3 id="sh-h">${LL("Jelasin ke temen", "Explain it to a friend")}</h3>
      <div class="shprev" aria-busy="true"></div>
      <div class="shbtns">
        <button type="button" class="pill flame" data-shgo disabled>${canSend ? IC("share-2") + LL("Kirim gambar", "Send image") : IC("download") + LL("Unduh gambar", "Save image")}</button>
        <button type="button" class="pill outline" data-shlink>${IC("link")}${LL("Salin link", "Copy link")}</button>
      </div>
    </div>`;
    document.body.appendChild(el); document.body.classList.add("lock"); el.querySelector("[data-shx]").focus();
    el.addEventListener("keydown", ev => {
      if (ev.key === "Escape") { ev.stopPropagation(); close(); return; }
      if (ev.key !== "Tab") return;
      const f = [...el.querySelectorAll("button:not([disabled])")], a = document.activeElement;
      if (ev.shiftKey ? a === f[0] : a === f[f.length - 1]) { ev.preventDefault(); f[ev.shiftKey ? f.length - 1 : 0].focus(); }
    }, true);
    let file = null;
    el.addEventListener("click", async ev => {
      if (ev.target === el || ev.target.closest("[data-shx]")) return close();
      if (ev.target.closest("[data-shlink]")) {
        stat("salin-link-berita");
        const ok = LL("Link disalin, tinggal tempel", "Link copied, ready to paste");
        try { await navigator.clipboard.writeText(link); toast(ok); if (TL.sfx) TL.sfx("copy"); } catch { toast(link); }
        return;
      }
      if (!ev.target.closest("[data-shgo]") || !file) return;
      stat("bagikan-berita");
      // dialog tetap terbuka: sebagian aplikasi hanya menerima gambarnya, jadi linknya masih bisa disalin
      if (canSend) { try { await navigator.share({ files: [file], text: msg }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      const a = document.createElement("a"); a.href = el._x.url; a.download = file.name; document.body.append(a); a.click(); a.remove();
      toast(LL("Gambar tersimpan", "Image saved"));
    });
    try {
      const r = await draw(d); if (dlg !== el) return;
      file = new File([r.blob], `wizi-${d.id.slice(1)}.png`, { type: "image/png" });
      el._x.url = URL.createObjectURL(r.blob);
      const box = el.querySelector(".shprev"), go = el.querySelector("[data-shgo]"); box.removeAttribute("aria-busy");
      box.innerHTML = `<img src="${el._x.url}" width="${r.w}" height="${r.h}" alt="${esc(`${d.title}. ${d.card.what} ${d.card.next}`)}">`;
      go.disabled = false;
    } catch {
      if (dlg !== el) return;
      el.querySelector(".shprev").innerHTML = `<p>${LL("Gambar belum bisa dibuat di browser ini. Linknya tetap bisa dikirim.", "This browser can't make the image. You can still send the link.")}</p>`;
      el.querySelector("[data-shgo]").remove();
    }
  }
  window.DAILY_SHARE = { open, linkOf };
})();
