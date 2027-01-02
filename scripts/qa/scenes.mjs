// Cek spasi semua ilustrasi bergerak (anim.js), dijalankan di dalam halaman.
// Yang dicari: teks tanpa ruang di dalam kotaknya, teks yang menabrak teks/ikon/garis lain, dan isi yang keluar dari gambar.
// Dipakai check-ui.mjs dalam dua bahasa, karena panjang teks berubah setelah diterjemahkan.
// saat: titik waktu di tengah gerakan (0..1). Di situ yang diperiksa hanya teks yang bertumpuk atau keluar gambar, karena benda memang bergerak.
export const auditScenes = async (page, saat = []) => {
  await page.evaluate(() => {
    document.getElementById("uji-adegan")?.remove();
    const h = document.createElement("div"); h.id = "uji-adegan"; h.style.cssText = "position:absolute;left:0;top:0;width:340px";
    for (const k of window.SCENE.list) { const d = document.createElement("div"); d.dataset.k = k; d.innerHTML = window.SCENE.html(k); h.append(d); }
    document.body.append(h); window.SCENE.mount(h);
  });
  await page.waitForTimeout(1800);
  return page.evaluate(saat => {
    const out = [], PAD = 4, LEWAT = new Set(["kutipan"]); // di adegan ini kaca pembesar memang lewat di atas kutipannya
    for (const d of document.querySelectorAll("#uji-adegan > div")) {
      const fig = d.querySelector(".sc-fig"), s = fig.querySelector(".sc-stage").ownerSVGElement, vb = s.viewBox.baseVal, inv = s.getScreenCTM().inverse();
      (fig._anims || []).forEach(a => a.cancel());
      let kunci = d.dataset.k; const add = (jenis, t, x) => out.push(`${kunci} | ${jenis} | ${t} | ${x}`);
      const box = (e, q = e.getBBox()) => {
        const m = inv.multiply(e.getScreenCTM()), P = [[q.x, q.y], [q.x + q.width, q.y], [q.x, q.y + q.height], [q.x + q.width, q.y + q.height]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
        const X = P.map(p => p[0]), Y = P.map(p => p[1]); return { x1: Math.min(...X), x2: Math.max(...X), y1: Math.min(...Y), y2: Math.max(...Y), miring: Math.abs(m.b) > .02 };
      };
      const vis = e => { let o = 1; for (let n = e; n && n !== s; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; };
      const hit = (a, b, g = 0) => Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1) > g && Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1) > g;
      const r1 = v => Math.round(v * 10) / 10;
      const texts = [...s.querySelectorAll("text")].filter(t => !t.classList.contains("ct") && t.textContent.trim()).map(t => {
        const q = t.getBBox(), fs = parseFloat(getComputedStyle(t).fontSize), y = +t.getAttribute("y");
        // tinggi tinta: dari puncak huruf besar sampai ekor huruf kecil
        return { t, s: t.textContent.trim(), v: vis(t), b: box(t, { x: q.x, width: q.width, y: y - fs * .73, height: fs * (/[gjpqy,]/.test(t.textContent) ? .93 : .74) }), tengah: box(t, { x: q.x, width: q.width, y: y - fs * .73, height: fs * .73 }) };
      });
      const rects = [...s.querySelectorAll("rect")].filter(e => !e.closest(".si")).map(e => ({ e, v: vis(e), b: box(e) })).map(r => ({ ...r, w: r.b.x2 - r.b.x1, h: r.b.y2 - r.b.y1 }));
      const icons = [...s.querySelectorAll(".si")].filter(e => e.childElementCount).map(e => ({ v: vis(e), b: box(e), n: "ikon" }))
        // lingkaran di dalam <svg> anak sudah terpotong di tepinya, jadi tidak dihitung
        .concat([...s.querySelectorAll("circle")].filter(e => !e.closest(".si") && e.getBBox().width > 5 && e.ownerSVGElement === s).map(e => ({ v: vis(e), b: box(e), n: "lingkaran" })));
      for (const t of texts) {
        if (t.b.x1 < vb.x + 1.5 || t.b.x2 > vb.x + vb.width - 1.5 || t.b.y1 < vb.y + 1.5 || t.b.y2 > vb.y + vb.height + .5) add("keluar gambar", t.s, `${r1(t.b.x1)}..${r1(t.b.x2)}, ${r1(t.b.y1)}..${r1(t.b.y2)}`);
        if (t.b.miring) { // label di papan yang miring (jungkat-jungkit): bandingkan dengan kotak sekelompoknya, tanpa kemiringan
          const q = t.t.getBBox(), r = [...t.t.parentElement.children].filter(e => e.matches("rect")).map(e => e.getBBox()).find(r => q.x + q.width / 2 > r.x && q.x + q.width / 2 < r.x + r.width && q.y + q.height / 2 > r.y && q.y + q.height / 2 < r.y + r.height);
          if (r && Math.min(q.x - r.x, r.x + r.width - q.x - q.width) < PAD) add("kotak sempit", t.s, `kiri ${r1(q.x - r.x)} kanan ${r1(r.x + r.width - q.x - q.width)} (kotak ${r1(r.width)}, miring)`);
          continue;
        }
        const cx = (t.b.x1 + t.b.x2) / 2, cy = (t.tengah.y1 + t.tengah.y2) / 2;
        const inn = rects.filter(r => cx > r.b.x1 && cx < r.b.x2 && cy > r.b.y1 && cy < r.b.y2 && r.h > 9).sort((a, b) => a.w * a.h - b.w * b.h)[0];
        if (inn) {
          const l = t.b.x1 - inn.b.x1, r = inn.b.x2 - t.b.x2, a = t.tengah.y1 - inn.b.y1, z = inn.b.y2 - t.b.y2;
          if (Math.min(l, r) < PAD) add("kotak sempit", t.s, `kiri ${r1(l)} kanan ${r1(r)} (kotak ${r1(inn.w)})`);
          if (Math.min(a, z) < 2) add("kotak pendek", t.s, `atas ${r1(a)} bawah ${r1(z)} (tinggi ${r1(inn.h)})`);
        }
        if (t.v < .2) continue;
        for (const r of rects) if (r !== inn && r.v > .2 && r.h > 3 && hit(t.b, r.b, 1) && !(t.b.x1 >= r.b.x1 && t.b.x2 <= r.b.x2 && t.b.y1 >= r.b.y1 && t.b.y2 <= r.b.y2)) add("menabrak kotak", t.s, `kotak ${r1(r.b.x1)},${r1(r.b.y1)} ${r1(r.w)}x${r1(r.h)}`);
        for (const i of icons) if (i.v > .2 && hit(t.b, i.b, 1) && !(i.b.x2 - i.b.x1 > 40 && cx > i.b.x1 && cx < i.b.x2 && cy > i.b.y1 && cy < i.b.y2)) add("menabrak " + i.n, t.s, `${r1(i.b.x1)},${r1(i.b.y1)}..${r1(i.b.x2)},${r1(i.b.y2)} teks ${r1(t.b.x1)},${r1(t.b.y1)}..${r1(t.b.x2)},${r1(t.b.y2)}`);
        // terlalu rapat: benda di baris yang sama berjarak kurang dari 3, atau di atas/bawahnya kurang dari 1
        const dekat = (b, n) => {
          const gx = Math.max(b.x1 - t.b.x2, t.b.x1 - b.x2), gy = Math.max(b.y1 - t.b.y2, t.b.y1 - b.y2);
          if (gx > -1 && gx < 3 && gy < -3) add("terlalu rapat", t.s, `${n} jarak ${r1(gx)}`);
          if (gy > -1 && gy < 1 && gx < -4) add("terlalu rapat", t.s, `${n} jarak tegak ${r1(gy)}`);
        };
        for (const r of rects) if (r !== inn && r.v > .2 && r.h > 3) dekat(r.b, "kotak");
        for (const i of icons) if (i.v > .2) dekat(i.b, i.n);
        for (const u of texts) if (u.v > .2 && texts.indexOf(u) > texts.indexOf(t) && !u.b.miring) dekat(u.b, `teks "${u.s}"`);
        for (const p of s.querySelectorAll("path.ln,path.lm,path.lacc,path.lbad")) {
          if (p.closest(".si") || vis(p) < .2) continue;
          const m = inv.multiply(p.getScreenCTM()), n = p.getTotalLength(); let k = false;
          for (let u = 0; u <= n && !k; u += 2) { const c = p.getPointAtLength(u), x = m.a * c.x + m.c * c.y + m.e, y = m.b * c.x + m.d * c.y + m.f; k = x > t.b.x1 + .5 && x < t.b.x2 - .5 && y > t.tengah.y1 + .5 && y < t.tengah.y2 - .5; }
          if (k) add("menabrak garis", t.s, p.getAttribute("class"));
        }
        for (const u of texts) if (u !== t && u.v > .2 && texts.indexOf(u) > texts.indexOf(t) && hit({ ...t.b, x2: t.b.x2 + 3 }, { ...u.b, x2: u.b.x2 + 3 }, .5)) add("menabrak teks", t.s, u.s);
      }
      // seimbang: ruang kosong di atas dan di bawah isi kurang lebih sama
      const all = [...s.querySelectorAll("text,rect,circle,.si,path")].filter(e => (e.matches(".si") || !e.closest(".si")) && vis(e) > .2).map(e => { const t = texts.find(x => x.t === e), b = t ? t.b : box(e), v = e.ownerSVGElement; if (v === s) return b;
        const q = { x1: +v.getAttribute("x"), y1: +v.getAttribute("y") }; q.x2 = q.x1 + +v.getAttribute("width"); q.y2 = q.y1 + +v.getAttribute("height"); // terpotong di tepi <svg> anak
        return { x1: Math.max(b.x1, q.x1), x2: Math.min(b.x2, q.x2), y1: Math.max(b.y1, q.y1), y2: Math.min(b.y2, q.y2) }; }).filter(b => b.x2 - b.x1 + b.y2 - b.y1 > 0);
      const a = Math.min(...all.map(b => b.y1)) - vb.y, z = vb.y + vb.height - Math.max(...all.map(b => b.y2)), l = Math.min(...all.map(b => b.x1)) - vb.x, r = vb.x + vb.width - Math.max(...all.map(b => b.x2));
      if (Math.abs(a - z) > 14) add("timpang", "atas-bawah", `atas ${r1(a)} bawah ${r1(z)}: isi GY di anim.js`);
      out.push(`${kunci} | ukur | ${r1(a)} ${r1(z)} ${r1(l)} ${r1(r)}`);
      if (saat.length) {
        fig.querySelector("[data-sc-btn]").click(); // putar, lalu berhenti di tiap titik waktu
        for (const w of saat) {
          (fig._anims || []).forEach(a => { a.pause(); a.currentTime = w * a.effect.getTiming().duration; }); kunci = `${d.dataset.k}@${w}`;
          const T = [...s.querySelectorAll("text")].filter(t => !t.classList.contains("ct") && t.textContent.trim() && vis(t) > .5).map(t => { const q = t.getBBox(), fs = parseFloat(getComputedStyle(t).fontSize), y = +t.getAttribute("y"); return { g: t.closest("[data-a]:not(text)") || t, s: t.textContent.trim(), b: box(t, { x: q.x, width: q.width, y: y - fs * .73, height: fs * .74 }) }; });
          const G = [...[...s.querySelectorAll(".si")].filter(e => e.childElementCount), ...[...s.querySelectorAll("circle")].filter(e => !e.closest(".si") && e.getBBox().width > 5 && e.ownerSVGElement === s)].filter(e => vis(e) > .5).map(e => { const b = box(e); return { e, b, w: b.x2 - b.x1, n: e.matches("circle") ? "lingkaran" : "ikon" }; });
          T.forEach((t, i) => {
            if (t.b.x1 < vb.x - 2 || t.b.x2 > vb.x + vb.width + 2 || t.b.y1 < vb.y - 2 || t.b.y2 > vb.y + vb.height + 2) add("keluar gambar", t.s, `${r1(t.b.x1)}..${r1(t.b.x2)}, ${r1(t.b.y1)}..${r1(t.b.y2)}`);
            for (const u of T.slice(i + 1)) if (!t.b.miring && !u.b.miring && hit(t.b, u.b, .5)) add("menabrak teks", t.s, u.s);
            if (!t.b.miring && !LEWAT.has(d.dataset.k)) for (const i of G) if (hit(t.b, i.b, 2.5) && i.w <= 40 && !t.g.contains(i.e)) add("dilewati " + i.n, t.s, `${r1(i.b.x1)},${r1(i.b.y1)}..${r1(i.b.x2)},${r1(i.b.y2)} teks ${r1(t.b.x1)},${r1(t.b.y1)}..${r1(t.b.x2)},${r1(t.b.y2)}`);
          });
        }
        (fig._anims || []).forEach(a => a.cancel());
      }
    }
    document.getElementById("uji-adegan").remove();
    return out;
  }, saat);
};

// Mode Inggris: gambar yang dipakai pelajaran tetapi teksnya belum punya terjemahan, misalnya karena gambar kartunya diganti dan soal sesudahnya masih memakai gambar lama.
// Yang dicari: teks yang sama persis dengan aslinya dan memuat kata yang tidak pernah muncul di materi Inggris. NAMA = nama dan istilah yang memang sama di dua bahasa.
export const sisaIndonesia = page => page.evaluate(async () => {
  await window.__learn.easy();
  const SC = window.SCENE, E = window.SCENE_EN || {}, T = window.TL_T, NAMA = new Set(["Boom", "NIK", "Reformasi", "Philip II"]), pakai = {}, out = [];
  const teks = v => typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(teks) : [], kata = t => t.toLowerCase().match(/\p{L}{3,}/gu) || [], sisi = o => teks(o).map(t => t.split("¦")[1] || "");
  const ing = new Set([...teks(window.LEARN.units), ...teks(window.LEARN.meta), ...teks(E), ...sisi(window.MUDAH), ...sisi(window.RINGKAS)].flatMap(kata));
  for (const l of window.LEARN.units.flatMap(u => u.lessons)) l.steps.forEach((s, i) => { const k = s.t === "card" ? SC.keyFor(s) : SC.keyForQ(s, l.steps); if (k && !pakai[k]) pakai[k] = `${l.id}#${s.k ?? i}`; });
  for (const [l, o] of Object.entries(window.RINGKAS)) for (const [k, t] of Object.entries(o)) for (const m of String(t).matchAll(/@([\w-]+)/g)) if (SC.scenes[m[1]] && !pakai[m[1]]) pakai[m[1]] = `${l}#${k}`;
  for (const [k, at] of Object.entries(pakai)) {
    if (/^(asal|tambah)-/.test(k)) continue; // kartu sisipan ditulis langsung dalam dua bahasa
    const sc = SC.scenes[k], en = E[k] || {}, asli = [...sc.svg().matchAll(/>([^<>]*\p{L}[^<>]*)</gu)].map(m => m[1]).filter(t => !en[t]);
    if (!en.$c && !sc.solo) asli.push(sc.cap);
    for (const t of new Set(asli)) if (T(t).trim() === t.trim() && !NAMA.has(t.trim()) && kata(t).some(w => !ing.has(w))) out.push(`${k} (${at}): "${t.slice(0, 80)}"`);
  }
  return { n: Object.keys(pakai).length, out };
});
