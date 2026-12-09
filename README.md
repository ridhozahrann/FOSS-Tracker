# FOSS Tracker

**FOSS Tracker** (*Free & Open-Source Android App Tracker*) adalah website direktori, kurasi, dan pemantau kesehatan (*health tracker*) aplikasi Android *open-source* yang membantu pengguna menemukan aplikasi yang relevan, memiliki rilis `.apk` atau distribusi resmi yang jelas, serta masih aktif dirawat.

## Fitur Utama

- **Pencarian Berbasis Kebutuhan & Alternatif:** Pencarian berdasarkan fungsi (*"kompres pdf"*, *"catatan offline"*, *"unduh media"*) maupun pengganti aplikasi populer (*"pengganti YouTube"*, *"alternatif CamScanner"*, *"AirDrop"*).
- **Filter Praktis & Bebas Bias GitHub Stars:** Filter status pemeliharaan (*Aktif*, *Jarang Diperbarui*, *Tidak Aktif / Diarsipkan*), ketersediaan `.apk` langsung / F-Droid / IzzyOnDroid, kategori kebutuhan harian, lisensi, dan ukuran APK dengan urutan bawaan berbasis kesehatan proyek.
- **Indikator Kesehatan Aplikasi:** Tanggal rilis terakhir, pembaruan kode terakhir, kesiapan aset `.apk`, responsivitas *issue*, kelengkapan dokumentasi, dan pengecekan metadata langsung ke GitHub Public API.
- **Halaman Detail Informatif:** Ringkasan 10 detik, pratinjau antarmuka interaktif, daftar fitur, riwayat rilis & *changelog*, salin cepat URL/deep-link/JSON untuk **Obtainium**, serta pelaporan data usang.
- **Koleksi Kurasi Tematik & Daftar Pilihan:** Daftar kurasi siap pakai (*Ringan & Minim Bloat*, *Alternatif Harian Privat*, *Aktif Tahun Ini*, *Starter Pack HP Baru*) dengan ekspor Obtainium JSON & Markdown.
- **Pengajuan Repository:** Validasi otomatis 5 tahap untuk menolak *library*/SDK, mendeteksi duplikat, dan memeriksa kesiapan aplikasi Android.

## Pengembangan Lokal

```bash
npm install
npm run dev
```

## Pengujian & Build

```bash
npm test
npm run build
```