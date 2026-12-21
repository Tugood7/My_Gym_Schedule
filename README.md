# Jadwal Gym & Lari 12 Minggu (Januari – Maret 2027)

Web app interaktif (PWA, mobile & desktop) tanpa *external dependency* untuk memantau program latihan 12 minggu, peningkatan VO2max, dan penguatan lutut kiri (riwayat ACL non-operasi).

Sumber program: [Google Doc Program Latihan 3 Bulan](https://docs.google.com/document/d/11Tvx0T9x1j16X5vwk9a9wjCvkAFyIdJuSOfDiH8gXWA/edit)

## Fitur Utama
- **Hari Ini**: otomatis menampilkan jadwal hari ini (`Sen`–`Min`), ilustrasi gerak animasi SVG untuk setiap latihan, ceklis per gerakan **dan** per set, catatan beban terakhir (kg), tombol **Timer Istirahat / Tahan / Interval VO2max** (dengan bunyi beep), serta tombol cepat status keamanan lutut (**Hijau / Kuning / Merah**).
- **Adaptif 12 Minggu**:
  - **Minggu 4 & 8 (Deload)**: set gym otomatis turun ke 2 set & Sabtu libur lari.
  - **Bulan 2–3 (Jumat)**: *Glute Bridge* otomatis naik level menjadi *Single-Leg Glute Bridge*.
  - **Minggu 9–11 (Puncak)**: target 3 set × 8–10 rep berat & interval Norwegian 4×4.
  - **Minggu 12 (Taper)**: beban ringan & Sabtu libur total untuk Tes Final 5 KM.
- **Kalender 12 Minggu**: rekap jadwal Rabu/Sabtu/Minggu & matriks ceklis kehadiran `72 sesi`.
- **Log Progres**: *Stopwatch* keseimbangan lutut kiri, kalkulator **HRR 1 Menit**, grafik tren otomatis, dan tabel cek Minggu (`Awal` + `Mgg 1–12`).
- **Panduan & ACL**: lampu lalu lintas lutut kiri, 4 gerakan wajib dihindari, zona detak jantung & tes bicara, checklist 4 kebiasaan nutrisi gratis, dan *backup* Ekspor/Impor JSON.
- **Sinkronisasi Otomatis**: berjalan murni dengan `localStorage` jika di-host sebagai file statis, dan otomatis sinkron ke `data/progress.json` jika dijalankan menggunakan `server.js` sehingga data di HP dan komputer selalu sama.

---

## Cara Hosting di Private Server

### Opsi 1: Docker Compose (Paling Praktis)
```bash
docker compose up -d --build
```
Akses di `http://IP-SERVER:3000`. Semua progres tersimpan di `./data/progress.json`.

### Opsi 2: Node.js Langsung
Minimal Node.js v18+:
```bash
node server.js
```
Ubah port bila perlu:
```bash
PORT=8080 node server.js
```

### Opsi 3: Static Hosting (Nginx / Caddy / Apache)
Cukup salin isi folder `public/` ke direktori web server Anda. Aplikasi tetap berjalan penuh secara *offline* dengan penyimpanan `localStorage` dan fitur Ekspor/Impor JSON.

### Pasang di Layar Utama HP (PWA)
Buka URL server lewat Chrome (Android) atau Safari (iOS) → pilih **Add to Home Screen / Tambah ke Layar Utama** agar tampil seperti aplikasi native dan tetap bisa dibuka saat sinyal lemah di dalam gym.

# My_Gym_Schedule
