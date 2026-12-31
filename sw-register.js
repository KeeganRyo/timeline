// Daftarkan service worker (hanya di https). Dipisah dari HTML supaya CSP tidak perlu mengizinkan skrip inline.
if ("serviceWorker" in navigator && location.protocol === "https:") {
  try {
    // Versi baru mengambil alih: muat ulang sekali, tapi hanya kalau halaman yang sedang terbuka memang versi lama.
    // Halaman selalu diambil dari jaringan dulu, jadi biasanya sudah yang terbaru dan tidak perlu berkedip dua kali.
    let reloaded = false;
    const hadController = !!navigator.serviceWorker.controller, mine = (document.currentScript.src.match(/\?v=\d+/) || [""])[0];
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloaded) return; reloaded = true;
      fetch("index.html", { cache: "no-cache" }).then(r => r.text()).then(t => { if (!t.includes("app.js" + mine + '"')) location.reload(); }).catch(() => {});
    });
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => {});
  } catch (e) {}
}
