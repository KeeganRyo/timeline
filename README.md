# Random Timeline

Webapp linimasa pribadi: kejadian dan tokoh sejarah diurutkan sesuai waktu, lengkap dengan fakta menarik dan grafik rentang hidup.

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

`python3 scripts/fetch_images.py` mengunduh foto berlisensi bebas dari Wikimedia Commons ke `images/` dan mencatat kreditnya di `images/manifest.js`. Untuk foto sendiri, tambahkan `photo: "images/nama-file.jpg"` di entri tokoh.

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
