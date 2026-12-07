# Rumah Kreatif UMKM

Portal pelatihan pelaku UMKM. Modul dan tugas peserta disimpan di **Nextcloud**.
Bilah atas menampilkan nama replika (hostname container) yang melayani permintaan.

## Kebutuhan
- Node.js 20 atau lebih baru
- Nextcloud dengan folder **Modul-UMKM** dan **Tugas-Peserta**

## Konfigurasi
Semua pengaturan ada di file `.env`.

## Menjalankan tanpa Docker
```
npm install
npm start
```
Aplikasi berjalan di port **4002**. Endpoint cek kesehatan: `/health`.

## Tugas
Repository ini **belum memiliki Dockerfile** dan **konfigurasinya belum benar**.
Perbaiki konfigurasi, tulis Dockerfile, lalu jalankan aplikasi sebagai container.
