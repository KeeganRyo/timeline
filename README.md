# Wizi

Sebelumnya bernama Random Timeline, lalu Rhyme. Janjinya: bikin pemula ngerti gambaran besar ekonomi tanpa pusing, lewat tujuh ide inti (`ideas.js`) dan contoh nyata dari sejarah.

Isinya: pelajaran tiga menit per ide, linimasa kejadian dan tokoh, History Rhymes (pola yang berulang), dan alat hitung seperti dulu vs sekarang.

Sumber awal datanya catatan Notion *Random Timeline*. Sekarang `data.js` yang jadi sumber utamanya.

## Buka

Buka `index.html` langsung di browser. Tidak perlu build atau server.

## Isi

- **Rentang hidup**: batang usia tiap tokoh pada skala waktu yang sebenarnya, dibagi tiga era. Arahkan kursor (atau pakai tombol panah) untuk melihat siapa saja yang hidup di tahun tertentu dan berapa usianya.
- **Linimasa**: kartu kejadian berurutan dengan pemisah abad dan jarak tahun antarkejadian. Ada pencarian, filter kategori, dan tombol untuk membalik urutan.
- **Catatan pribadi**: disembunyikan secara default; nyalakan lewat "Tampilkan catatan pribadi".

## Menambah atau mengoreksi kejadian

Semua data ada di `data.js`; format lengkapnya dijelaskan di bagian atas file itu.

- Tokoh (`people`) otomatis jadi kartu "lahir", kartu "wafat", dan satu batang rentang hidup.
- Kejadian lain masuk ke `events`.
- Fakta yang ditulis Claude diberi label **draf**. Setelah lu cek, tambahkan `checked: true` supaya labelnya hilang.

## Filter dan silsilah

- Filter linimasa dibagi tiga kelompok: **Jenis** (Kelahiran, Wafat, Peristiwa), **Wilayah** (Indonesia, Asia, Eropa, Amerika), dan **Bidang** (Politik, Bisnis, Perang & legenda). Klik satu pilihan untuk menampilkan itu saja, klik pilihan lain untuk menambahkannya.
- **Silsilah keluarga** diatur di bagian `families` pada `data.js`.

## Koleksi, mode cerita, peta, cek fakta

- Koleksi diatur di `collections` dalam `data.js` (daftar tokoh, peristiwa, atau `match`).
- Mode cerita memutar kejadian yang sedang tampil, satu per layar (panah kiri/kanan atau geser).
- Peta memakai `places` di `data.js`, kuncinya judul kejadian. Lokasi yang ditulis Claude masih draf.
- Filter "Cek fakta" memisahkan fakta yang sudah dicek (`checked: true`) dan draf. Tautan sumber: `sources` di `data.js` atau kolom **Sumber** di Notion.

## Foto

`python3 scripts/fetch_images.py` mengunduh foto berlisensi bebas dari Wikimedia Commons ke `images/` dan mencatat kreditnya di `images/manifest.js`. Kalau foto Wikimedia tidak ada, pasang foto sendiri tanpa mengubah kode:

1. Di aplikasi, buka kartu kejadian atau profil tokoh, ketuk **Foto**, lalu pilih gambar. Foto langsung tampil di perangkat itu (disimpan di browser, ikut file cadangan).
2. Ketuk **Unduh file siap unggah**. File sudah dikecilkan dan namanya sudah benar, misalnya `sarinah-dibuka.jpg` atau `adam-smith.jpg` (slug dari nama tokoh atau judul kejadian, huruf kecil, spasi jadi tanda hubung).
3. Unggah file itu ke folder `images/own` di GitHub (tombol **Buka halaman unggah GitHub** di dialog yang sama).
4. Workflow `Foto sendiri` membuat ulang `images/own/index.js` dan aplikasi memakai fotonya untuk semua orang dalam beberapa menit.

Daftar tokoh dan kejadian yang belum punya foto, lengkap dengan nama file yang diharapkan, bisa diunduh sebagai CSV dari bagian **Saved**. Urutan prioritas foto: foto di perangkat, `photo:` di `data.js`, file di `images/own`, lalu Wikimedia. Kalau mengunggah dari komputer sendiri, jalankan `node scripts/build_own_images.mjs` sebelum commit.

## Suara Wizlet

Wizlet (`wizlet.js`) membacakan kartu cerita, cara main game, dan pertanyaan di pelajaran sampai habis. Pertanyaan direkam per level: level yang sudah punya rekaman ditulis di `SOAL` di `app.js`, dan di level lain ia cuma menyebut instruksinya. Soal benar atau salah dibuka dengan "Benar atau salah?", dan bagian kosong dibaca "titik-titik" ("blank" di versi Inggris). Mulutnya mengikuti suaranya, dan kalimat yang sedang dibaca menyala. Suaranya rekaman di `voice/id` dan `voice/en`, dibuat dengan AI (Inggris: Kokoro-82M, Indonesia: VoxCPM2; gratis dan tanpa internet).

- Kartu pelajaran ada di `mudah.js`, dengan ekspresinya di bagian ketiga. Kalimat lain (ajakan, tanggapan, game) ada di `SAY` di `wizlet.js`.
- `scripts/suara/naskah.json` berisi cara mengucapkan teks di layar, ditulis seperti orang ngobrol ("gak", "udah", "kayak", koma hanya di tempat orang berhenti, angka ditulis dengan huruf). Teks di layar tidak ikut berubah.
- Inggris: Kokoro-82M (hexgrad, lisensi Apache 2.0) dengan suara bawaan `af_heart`, lalu `inggris.py` membaca tiap kalimat beberapa kali, menyetel nada, ayunan, dan kejernihannya, memilih yang ujung nadanya paling pas, dan mendengarkan klip jadinya. Kalimat tanya dibaca dengan nada yang naik lebih jelas dan semangat, kecuali pilihan "A atau B", "True or false?", dan yang dibuka "where" (`semangat()` di `inggris.py`).
- Indonesia: VoxCPM2 (OpenBMB, lisensi Apache 2.0, gratis dan tanpa internet), rancangan sendiri dan bukan tiruan suara orang: `scripts/suara/acuan.flac`. `rekam.py` membaca tiap kartu beberapa kali (`mesin.py`), mendengarkannya balik (`nilai.py`), memilih yang paling jelas, menggambar ulang versi itu dengan detail lebih halus, lalu merapikan jeda, volume, dan bunyi S yang terlalu tajam (`olah.py`). Suaranya tidak pernah dipelankan secara digital dan tidak dikompres terlalu kecil, karena dua-duanya membuatnya terdengar seperti robot.
- Setelah mengubah kalimat, jalankan `scripts/suara/inggris.py` (Inggris) atau `scripts/suara/rekam.py` (Indonesia). Cara memasangnya ada di bagian atas berkas itu. Yang direkam cuma yang berubah. Pemeriksa data gagal kalau ada kalimat yang belum direkam.

## Sinkron dari Notion

Kejadian baru di database Notion *Random Timeline* otomatis masuk ke webapp tiap jam lewat GitHub Actions (`.github/workflows/sync-notion.yml`).

- Judul `Nama born` / `Nama lahir` dan `Nama died` / `Nama wafat` otomatis jadi tokoh dengan rentang hidup. Judul lain jadi peristiwa.
- Kolom opsional di Notion: **Fakta** (satu fakta per baris), **Wilayah**, **Bidang**, **Catatan**, **Pribadi**.
- Baris lama yang sudah dirapikan di `data.js` (daftar `knownNotion`) tidak ditimpa.
- Butuh secret `NOTION_TOKEN` di repo (Settings → Secrets and variables → Actions).

## Cek kesehatan otomatis (QA)

Setiap push menjalankan `.github/workflows/qa.yml`. Dua pemeriksa yang sama bisa dijalankan sendiri:

- `node scripts/qa/check-data.mjs`: semua tanggal valid, tokoh di `who`, koleksi, keluarga, efek, lokasi peta, dan soal pelajaran merujuk ke data yang ada; file foto dan file cache service worker ada; versi `?v=` di `index.html` dan `sw.js` sama. Tanpa paket tambahan.
- `node scripts/qa/check-ui.mjs`: membuka semua halaman, game, overlay, tutor, dan beberapa pelajaran di Chromium (HP 360px gelap, desktop 1280px terang). Gagal kalau ada error JavaScript, halaman melebar ke samping, atau teks keluar/menempel ke tepi kartunya. Butuh `playwright`.

Kalau tanda centang di GitHub merah, buka tab Actions untuk melihat bagian mana yang rusak dan di halaman mana.
