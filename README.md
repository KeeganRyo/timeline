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
