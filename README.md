# Ayana Home Spa

Website layanan pijat dan spa panggilan 24 jam **Ayana Home Spa** untuk pria dan wanita dengan pemesanan langsung melalui WhatsApp (`081401610376`). Dirancang bersih, cepat, responsif, dan dilengkapi navigasi bawah bergaya aplikasi Android pada perangkat seluler.

## Layanan Tersedia

- **Body Massage** — Pijat tradisional seluruh tubuh dengan minyak aromaterapi hangat
- **Massage Lulur** — Pijat relaksasi berpadu lulur herbal tradisional
- **Massage Totok Wajah** — Akupresur lembut area wajah, pelipis, dan kepala
- **Deep Tissue Massage** — Terapi otot dalam dan pemulihan ketegangan fisik
- **Swedish Massage** — Pijat klasik dengan aliran panjang bersama terapis profesional untuk pria dan wanita, tersedia 24 jam

> Seluruh pemesanan dilakukan langsung melalui WhatsApp tanpa menampilkan harga di website.

## Fitur Utama

- **Buka 24 Jam & Khusus Panggilan** ke rumah, hotel, apartemen, atau villa.
- **Tombol WhatsApp Resmi** mengambang di pojok kanan bawah (aman di atas navigasi bawah pada layar seluler).
- **Navigasi Bawah Bergaya Aplikasi Android** untuk kemudahan penggunaan satu tangan di smartphone (`Beranda`, `Layanan`, `Keunggulan`, `Kontak`).
- **Detail Layanan & Format Pesan Cepat** yang otomatis menyusun pesan reservasi WhatsApp sesuai layanan, preferensi terapis (Pria/Wanita), nama, dan lokasi.
- **Siap Deploy ke GitHub Pages** lengkap dengan konfigurasi Vite `base: './'` dan workflow GitHub Actions.

## Menjalankan Secara Lokal

Pastikan Node.js versi 20 atau lebih baru sudah terpasang:

```bash
npm install
npm run dev
```

Untuk memeriksa unit test logika pemesanan:

```bash
npx tsx --test src/utils/booking.test.ts
```

## Build Produksi

```bash
npm run build
```

Hasil build statis tersimpan di folder `dist/`.

## Deploy Otomatis ke GitHub Pages

Repositori ini sudah dilengkapi file `.github/workflows/deploy.yml` yang otomatis memeriksa tipe TypeScript, menjalankan unit test, membangun aplikasi, mempertahankan file `CNAME` (jika menggunakan custom domain), dan menerbitkan website setiap kali ada perubahan di branch `main`.

Langkah aktivasi di GitHub (penting agar tidak tampil halaman kosong):
1. Unggah/sinkronkan seluruh perubahan proyek ke repositori GitHub Anda (branch `main`).
2. Buka **Settings** → **Pages** di repositori GitHub.
3. Pada bagian **Build and deployment → Source**, ubah dari *Deploy from a branch* menjadi **GitHub Actions**.
4. Buka tab **Actions** dan pastikan workflow **Deploy Ayana Home Spa to GitHub Pages** berstatus hijau.

> Catatan: Jika Anda sudah menambahkan file `CNAME` untuk custom domain di GitHub, workflow akan otomatis menyalinnya ke `dist/CNAME` saat build.

## Kontak Resmi

- **Nama Brand**: Ayana Home Spa
- **WhatsApp**: [0814-0161-0376](https://wa.me/6281401610376)
- **Jam Operasional**: 24 Jam Setiap Hari (Khusus Panggilan)
