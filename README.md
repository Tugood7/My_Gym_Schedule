# My Gym Schedule — Jadwal Gym & Lari 12 Minggu

Web app interaktif (PWA, mobile & desktop) dengan backend **Rust** ringan *zero-dependency* dan frontend HTML/CSS/JS murni untuk memantau program latihan 12 minggu (Januari – Maret 2027).

Sumber program: [Google Doc Program Latihan 3 Bulan](https://docs.google.com/document/d/11Tvx0T9x1j16X5vwk9a9wjCvkAFyIdJuSOfDiH8gXWA/edit)

## Fitur Utama
- **Hari Ini**: otomatis menampilkan jadwal hari ini (`Sen`–`Min`), ilustrasi gerak animasi SVG untuk setiap latihan, tautan tutorial **YouTube & Shorts** (+ fitur sematkan video favorit), ceklis per gerakan **dan** per set, catatan beban terakhir (kg), serta **Timer Istirahat / Tahan / Interval VO2max** (dengan bunyi beep).
- **Adaptif 12 Minggu**:
  - **Minggu 4 & 8 (Deload)**: set gym otomatis turun ke 2 set & Sabtu libur lari.
  - **Bulan 2–3 (Jumat)**: *Glute Bridge* otomatis naik level menjadi *Single-Leg Glute Bridge*.
  - **Minggu 9–11 (Puncak)**: target 3 set × 8–10 rep berat & interval Norwegian 4×4.
  - **Minggu 12 (Taper)**: beban ringan & Sabtu libur total untuk Tes Final 5 KM.
- **Kalender 12 Minggu**: rekap jadwal Rabu/Sabtu/Minggu & matriks ceklis kehadiran `72 sesi`.
- **Log Progres**: *Stopwatch* keseimbangan kaki, kalkulator **HRR 1 Menit**, grafik tren otomatis, dan tabel cek Minggu (`Awal` + `Mgg 1–12`).
- **Panduan & Pengaturan**: zona detak jantung & tes bicara, checklist 4 kebiasaan nutrisi gratis, catatan keamanan sendi (ringkas di bagian lipat), profil & target 3 bulan, tema Gelap/Terang, dan *backup* Ekspor/Impor JSON.
- **Backend Rust Cepat & Sinkronisasi Otomatis**: server Rust (`src/main.rs`) menyajikan aplikasi dan menyinkronkan seluruh progres ke `data/progress.json` secara atomik sehingga data di HP dan komputer selalu sama.

---

## Cara Hosting di Private Server

### Opsi 1: Docker Compose (Rekomendasi)
Docker akan meng-compile binary **Rust** dengan *multi-stage build* (image akhir sangat kecil & hemat RAM):
```bash
docker compose up -d --build
```
Akses di `http://IP-SERVER:3005`. Semua progres tersimpan permanen di `./data/progress.json`.

### Opsi 2: Jalankan Langsung dengan Rust (Cargo)
Jika Rust sudah terpasang di server:
```bash
cargo run --release
```
Ubah port bila perlu:
```bash
PORT=3005 cargo run --release
```

### Opsi 3: Static Hosting (Nginx / Caddy / Apache)
Salin isi folder `public/` ke direktori web server Anda. Aplikasi tetap berjalan penuh secara *offline* dengan penyimpanan `localStorage` dan fitur Ekspor/Impor JSON.

### Pasang di Layar Utama HP (PWA)
Buka URL server lewat Chrome (Android) atau Safari (iOS) → pilih **Add to Home Screen / Tambah ke Layar Utama** agar tampil seperti aplikasi native dan tetap bisa dibuka saat sinyal lemah di dalam gym.
