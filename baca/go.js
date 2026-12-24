// Dipakai halaman kecil di baca/ dan read/: langsung teruskan ke beritanya di app.
// Bahasa link hanya dipakai untuk orang yang belum pernah memakai Wizi; yang sudah punya pilihan bahasa tetap memakainya.
(function () {
  var a = document.getElementById("go"); if (!a) return;
  try {
    if (localStorage.getItem("tl.lang") || localStorage.getItem("tl.ob") || localStorage.getItem("tl.learn")) a.setAttribute("href", a.getAttribute("href").replace(/\?lang=\w+/, ""));
  } catch (e) {}
  location.replace(a.href);
})();
