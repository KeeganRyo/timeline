// Daftarkan service worker (hanya di https). Dipisah dari HTML supaya CSP tidak perlu mengizinkan skrip inline.
if ("serviceWorker" in navigator && location.protocol === "https:") {
  try {
    // reload once when a new version takes over, so the screen never shows an old copy
    let reloaded = false;
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => {});
  } catch (e) {}
}
