// Complete 12-week program dataset extracted from the Google Doc:
// "LAPORAN LENGKAP PROGRAM LATIHAN 3 BULAN (JANUARI – MARET 2027)"

export const PROGRAM_META = {
  title: 'Jadwal Gym & Lari 12 Minggu',
  shortTitle: 'My Gym Schedule',
  subtitle: 'Program 12 Minggu: VO2max, Kekuatan & Kebugaran Menyeluruh (Jan–Mar 2027)',
  baselineDate: '2027-01-03',
  startDate: '2027-01-04',
  endDate: '2027-03-28',
  docUrl: 'https://docs.google.com/document/d/11Tvx0T9x1j16X5vwk9a9wjCvkAFyIdJuSOfDiH8gXWA/edit',
};

export const USER_PROFILE = [
  { label: 'Usia & HRmax', value: '25 tahun (HRmax ±190 bpm, rumus Tanaka)' },
  { label: 'Tinggi / Berat Awal', value: '170 cm / 85 kg' },
  { label: 'IMT Awal', value: '29,4 kg/m² (Obesitas I Kemenkes RI; target pinggang < 90 cm)' },
  { label: 'Rekor 5 km Awal (PR)', value: '36 menit 10 detik (pace ±7:14 /km)' },
  { label: 'Catatan Sendi', value: 'Riwayat cedera lutut kiri (non-operasi); fokus lari garis lurus & penguatan kaki bertahap' },
  { label: 'Jadwal & Fasilitas', value: 'Rutin 11.00–14.00 WIB di gym/treadmill; road pagi 06.00–07.30 WIB (Sabtu/Minggu)' },
  { label: 'Kondisi Nutrisi', value: 'Tanpa anggaran diet khusus; 4 kebiasaan makan & pemulihan gratis' },
  { label: 'Target Akhir Maret 2027', value: '5K 29:00–31:00 mnt, VO2max +8–15%, pinggang mengecil, keseimbangan lutut kiri ≥ 60 dtk' },
];

export const HR_ZONES = [
  {
    id: 'z2',
    name: 'Zona 2 (Santai / Bakar Lemak)',
    shortName: 'Zona 2',
    days: 'Selasa, Jumat, dan Long Run (Sabtu/Minggu)',
    hrRange: '115–135 bpm',
    rpe: '4–5 / 10',
    talkTest: 'Keringat deras, napas agak cepat, tapi masih sanggup bicara 1–2 kalimat utuh tanpa terengah. Jangan dipercepat agar energi penuh untuk Rabu.',
    color: 'emerald',
  },
  {
    id: 'tempo',
    name: 'Zona Tempo (Sedang–Cepat)',
    shortName: 'Tempo',
    days: 'Fase akhir Long Run di Bulan 2 & 3',
    hrRange: '145–160 bpm',
    rpe: '6,5–7,5 / 10',
    talkTest: 'Napas teratur namun dalam; hanya nyaman mengucapkan 1 kalimat pendek.',
    color: 'amber',
  },
  {
    id: 'vo2',
    name: 'Zona VO2max — Norwegian 4×4 (85–95% HRmax)',
    shortName: 'VO2max',
    days: 'Fase kerja 4 menit pada Norwegian 4×4 Rabu',
    hrRange: '171–180 bpm',
    rpe: '8,5–9 / 10',
    talkTest: 'Menit ke-2 hingga ke-4 napas terasa sangat berat dan hanya sanggup mengucapkan 2–3 patah kata.',
    color: 'rose',
  },
];

export const DAY_META = [
  { day: 1, short: 'Sen', name: 'Senin', shortLabel: 'Kaki', focus: 'Latihan Kaki' },
  { day: 2, short: 'Sel', name: 'Selasa', shortLabel: 'Z2', focus: 'Kardio Santai' },
  { day: 3, short: 'Rab', name: 'Rabu', shortLabel: '4×4', focus: 'Norwegian 4×4' },
  { day: 4, short: 'Kam', name: 'Kamis', shortLabel: 'Atas', focus: 'Tubuh Atas' },
  { day: 5, short: 'Jum', name: 'Jumat', shortLabel: 'K+Z2', focus: 'Penyeimbang' },
  { day: 6, short: 'Sab', name: 'Sabtu', shortLabel: 'Long', focus: 'Long Run' },
  { day: 0, short: 'Min', name: 'Minggu', shortLabel: 'Tes', focus: 'Cek Progres' },
];

// Monday-first order for UI strip
export const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

export const WEEKS = [
  {
    week: 1,
    month: 1,
    dateRange: '4–10 Jan',
    sundayDate: '10 Jan',
    phase: 'Fondasi',
    gymRule: '3 set normal (10–12 rep)',
    isDeload: false,
    isTaper: false,
    isPeak: false,
    wednesday: {
      summary: 'Norwegian 4×4: 4× (4 mnt @ 8,8–9,2 km/j + 3 mnt recovery)',
      preset: { reps: 4, workSec: 240, restSec: 180, speedLabel: '8,8–9,2 km/j', restSpeedLabel: '4,8–5,5 km/j', intensityLabel: '85–90% HRmax' },
      note: 'Adaptasi Norwegian 4×4: target HR 162–172 bpm di menit ke-3–4. Pemanasan 10 mnt & pendinginan 10 mnt.',
    },
    saturday: {
      summary: 'Long Run 45 mnt santai (7,0–7,4 km/j, Zona 2)',
      isRestDay: false,
      isTotalRest: false,
      segments: [{ label: 'Long Run Santai Zona 2', durationMin: 45, speed: '7,0–7,4 km/j', note: 'Boleh selingi jalan 1 mnt tiap 10 mnt' }],
    },
    sunday: { type: '10min', title: 'Tes Napas 10 Menit (7,0 km/j)', target: 'Catat HR mnt ke-10 & HRR 1 mnt' },
  },
  {
    week: 2,
    month: 1,
    dateRange: '11–17 Jan',
    sundayDate: '17 Jan',
    phase: 'Fondasi',
    gymRule: '3 set normal (10–12 rep)',
    isDeload: false,
    isTaper: false,
    isPeak: false,
    wednesday: {
      summary: 'Norwegian 4×4: 4× (4 mnt @ 9,0–9,4 km/j + 3 mnt recovery)',
      preset: { reps: 4, workSec: 240, restSec: 180, speedLabel: '9,0–9,4 km/j', restSpeedLabel: '4,8–5,5 km/j', intensityLabel: '85–92% HRmax' },
      note: 'Jaga ritme stabil di tiap blok 4 menit; atur napas dalam pada pemulihan aktif 3 menit.',
    },
    saturday: {
      summary: 'Long Run 50 mnt santai (7,2–7,5 km/j, Zona 2)',
      isRestDay: false,
      isTotalRest: false,
      segments: [{ label: 'Long Run Santai Zona 2', durationMin: 50, speed: '7,2–7,5 km/j', note: 'Usahakan kontinu tanpa jeda jalan' }],
    },
    sunday: { type: '10min', title: 'Tes Napas 10 Menit (7,0 km/j)', target: 'HR lebih rendah / HRR lebih tinggi dari Mgg 1' },
  },
  {
    week: 3,
    month: 1,
    dateRange: '18–24 Jan',
    sundayDate: '24 Jan',
    phase: 'Fondasi',
    gymRule: '3 set normal (10–12 rep)',
    isDeload: false,
    isTaper: false,
    isPeak: false,
    wednesday: {
      summary: 'Norwegian 4×4: 4× (4 mnt @ 9,2–9,6 km/j + 3 mnt recovery)',
      preset: { reps: 4, workSec: 240, restSec: 180, speedLabel: '9,2–9,6 km/j', restSpeedLabel: '4,8–5,5 km/j', intensityLabel: 'VO2max' },
      note: 'Minggu terakhir fase Fondasi sebelum Deload 1. Target 85–95% HRmax di 2 menit terakhir.',
    },
    saturday: {
      summary: 'Long Run 55 mnt santai (7,3–7,6 km/j, Zona 2)',
      isRestDay: false,
      isTotalRest: false,
      segments: [{ label: 'Long Run Stabil Zona 2', durationMin: 55, speed: '7,3–7,6 km/j', note: 'Pace santai & stabil, fokus waktu berlari' }],
    },
    sunday: { type: '10min', title: 'Tes Napas 10 Menit (7,0 km/j)', target: 'Cek kesiapan menuju Tes 5 KM #1 minggu depan' },
  },
  {
    week: 4,
    month: 1,
    dateRange: '25–31 Jan',
    sundayDate: '31 Jan',
    phase: 'Deload 1',
    gymRule: 'Gym cukup 2 set (beban tetap)',
    isDeload: true,
    isTaper: false,
    isPeak: false,
    wednesday: {
      summary: 'Norwegian 3×4 (Deload): 3× (4 mnt @ 9,2 km/j + 3 mnt recovery)',
      preset: { reps: 3, workSec: 240, restSec: 180, speedLabel: '9,2 km/j', restSpeedLabel: '4,8–5,2 km/j', intensityLabel: 'Deload' },
      note: 'Minggu Deload: volume dikurangi menjadi 3 ronde agar kaki segar menjelang Tes 5 KM #1.',
    },
    saturday: {
      summary: 'LIBUR LONG RUN (jalan santai 15 mnt saja — persiapan Tes 5 KM #1)',
      isRestDay: true,
      isTotalRest: false,
      segments: [{ label: 'Jalan Santai Pemulihan', durationMin: 15, speed: 'Santai', note: 'JANGAN berlari agar kaki 100% segar untuk Tes 5 KM' }],
    },
    sunday: { type: '5k', title: 'TES 5 KM #1 (31 Jan)', target: '33:00–34:30' },
  },
  {
    week: 5,
    month: 2,
    dateRange: '1–7 Feb',
    sundayDate: '7 Feb',
    phase: 'Akselerasi',
    gymRule: 'Naik beban gym 5–10% (3 set × 10–12 rep)',
    isDeload: false,
    isTaper: false,
    isPeak: false,
    wednesday: {
      summary: 'Norwegian 4×4: 4× (4 mnt @ 9,4–9,8 km/j + 3 mnt recovery)',
      preset: { reps: 4, workSec: 240, restSec: 180, speedLabel: '9,4–9,8 km/j', restSpeedLabel: '4,8–5,5 km/j', intensityLabel: 'VO2max' },
      note: 'Masuk fase Akselerasi dengan Norwegian 4×4 penuh. Jaga konsistensi kecepatan antar ronde.',
    },
    saturday: {
      summary: 'Long Run 55 mnt santai (7,5–7,8 km/j, Zona 2)',
      isRestDay: false,
      isTotalRest: false,
      segments: [{ label: 'Long Run Santai Zona 2', durationMin: 55, speed: '7,5–7,8 km/j', note: 'Tetap nyaman, simpan tenaga' }],
    },
    sunday: { type: '10min', title: 'Tes Napas 10 Menit (7,0 km/j)', target: 'Pantau HR & HRR setelah naik beban' },
  },
  {
    week: 6,
    month: 2,
    dateRange: '8–14 Feb',
    sundayDate: '14 Feb',
    phase: 'Akselerasi',
    gymRule: '3 set beban baru (10–12 rep)',
    isDeload: false,
    isTaper: false,
    isPeak: false,
    wednesday: {
      summary: 'Norwegian 4×4: 4× (4 mnt @ 9,6–10,0 km/j + 3 mnt recovery)',
      preset: { reps: 4, workSec: 240, restSec: 180, speedLabel: '9,6–10,0 km/j', restSpeedLabel: '4,8–5,5 km/j', intensityLabel: 'VO2max' },
      note: 'Target detak jantung 85–95% HRmax (171–180 bpm) di menit ke-2 hingga ke-4.',
    },
    saturday: {
      summary: 'Long Run 60 mnt: 50 mnt santai + 10 mnt tempo (8,2–8,5 km/j)',
      isRestDay: false,
      isTotalRest: false,
      segments: [
        { label: 'Long Run Zona 2', durationMin: 50, speed: '7,6–8,0 km/j', note: 'Stabil dan rileks' },
        { label: 'Tempo Akhir', durationMin: 10, speed: '8,2–8,5 km/j', note: 'Zona Tempo (145–160 bpm)' },
      ],
    },
    sunday: { type: '10min', title: 'Tes Napas 10 Menit (7,0 km/j)', target: 'Bandingkan dengan Minggu 5' },
  },
  {
    week: 7,
    month: 2,
    dateRange: '15–21 Feb',
    sundayDate: '21 Feb',
    phase: 'Akselerasi',
    gymRule: '3 set beban baru (10–12 rep)',
    isDeload: false,
    isTaper: false,
    isPeak: false,
    wednesday: {
      summary: 'Norwegian 4×4: 4× (4 mnt @ 9,8–10,1 km/j + 3 mnt recovery)',
      preset: { reps: 4, workSec: 240, restSec: 180, speedLabel: '9,8–10,1 km/j', restSpeedLabel: '4,8–5,5 km/j', intensityLabel: 'VO2max' },
      note: 'Progres kecepatan Norwegian 4×4 mendekati 10 km/j. Jaga langkah lurus dan stabil.',
    },
    saturday: {
      summary: 'Long Run 65 mnt: 55 mnt santai + 10 mnt tempo (8,4–8,6 km/j)',
      isRestDay: false,
      isTotalRest: false,
      segments: [
        { label: 'Long Run Zona 2', durationMin: 55, speed: '7,6–8,0 km/j', note: 'Jaga irama kaki & hidrasi' },
        { label: 'Tempo Akhir', durationMin: 10, speed: '8,4–8,6 km/j', note: 'Napas dalam & terkontrol' },
      ],
    },
    sunday: { type: '10min', title: 'Tes Napas 10 Menit (7,0 km/j)', target: 'Evaluasi sebelum Deload 2' },
  },
  {
    week: 8,
    month: 2,
    dateRange: '22–28 Feb',
    sundayDate: '28 Feb',
    phase: 'Deload 2',
    gymRule: 'Gym Senin 2 set saja (beban tetap)',
    isDeload: true,
    isTaper: false,
    isPeak: false,
    wednesday: {
      summary: 'Norwegian 3×4 (Deload): 3× (4 mnt @ 9,6 km/j + 3 mnt recovery)',
      preset: { reps: 3, workSec: 240, restSec: 180, speedLabel: '9,6 km/j', restSpeedLabel: '4,8–5,2 km/j', intensityLabel: 'Deload' },
      note: 'Sesi pengurang volume (3 ronde) agar kaki segar penuh untuk Tes 5 KM #2.',
    },
    saturday: {
      summary: 'LIBUR LONG RUN (jalan santai 15 mnt saja — persiapan Tes 5 KM #2)',
      isRestDay: true,
      isTotalRest: false,
      segments: [{ label: 'Jalan Santai Pemulihan', durationMin: 15, speed: 'Santai', note: 'JANGAN berlari — siapkan kaki untuk Tes 5 KM #2' }],
    },
    sunday: { type: '5k', title: 'TES 5 KM #2 (28 Feb)', target: '31:00–32:30' },
  },
  {
    week: 9,
    month: 3,
    dateRange: '1–7 Mar',
    sundayDate: '7 Mar',
    phase: 'Puncak',
    gymRule: '3 set × 8–10 rep berat',
    isDeload: false,
    isTaper: false,
    isPeak: true,
    wednesday: {
      summary: 'Norwegian 4×4: 4× (4 mnt @ 9,8–10,2 km/j + 3 mnt recovery)',
      preset: { reps: 4, workSec: 240, restSec: 180, speedLabel: '9,8–10,2 km/j', restSpeedLabel: '4,8–5,5 km/j', intensityLabel: 'VO2max' },
      note: 'Fase Puncak! Jika kaki terasa berat, gunakan opsi incline 3–4% atau sepeda statis.',
    },
    saturday: {
      summary: 'Long Run 65 mnt: 45 mnt santai + 15 mnt tempo (9,0–9,4 km/j) + 5 mnt pelan',
      isRestDay: false,
      isTotalRest: false,
      segments: [
        { label: 'Long Run Santai', durationMin: 45, speed: '7,6–8,0 km/j', note: 'Bangun ritme stabil' },
        { label: 'Tempo Cepat', durationMin: 15, speed: '9,0–9,4 km/j', note: 'Zona Tempo 145–160 bpm' },
        { label: 'Pendinginan Lari Pelan', durationMin: 5, speed: '7,0 km/j', note: 'Turunkan detak jantung' },
      ],
    },
    sunday: { type: '10min', title: 'Tes Napas 10 Menit (7,0 km/j)', target: 'Cek efisiensi jantung fase Puncak' },
  },
  {
    week: 10,
    month: 3,
    dateRange: '8–14 Mar',
    sundayDate: '14 Mar',
    phase: 'Puncak',
    gymRule: '3 set × 8–10 rep berat',
    isDeload: false,
    isTaper: false,
    isPeak: true,
    wednesday: {
      summary: 'Norwegian 4×4: 4× (4 mnt @ 10,0–10,4 km/j + 3 mnt recovery)',
      preset: { reps: 4, workSec: 240, restSec: 180, speedLabel: '10,0–10,4 km/j', restSpeedLabel: '4,8–5,5 km/j', intensityLabel: 'VO2max' },
      note: 'Tembus 10+ km/j di blok kerja 4 menit. Fokus postur dan pernapasan dalam.',
    },
    saturday: {
      summary: 'Long Run 70 mnt: 50 mnt santai + 15 mnt tempo (9,2–9,6 km/j) + 5 mnt pelan',
      isRestDay: false,
      isTotalRest: false,
      segments: [
        { label: 'Long Run Santai', durationMin: 50, speed: '7,6–8,0 km/j', note: 'Rileks & stabil' },
        { label: 'Tempo Cepat', durationMin: 15, speed: '9,2–9,6 km/j', note: 'Fokus postur tegap' },
        { label: 'Pendinginan Lari Pelan', durationMin: 5, speed: '7,0 km/j', note: 'Turunkan HR perlahan' },
      ],
    },
    sunday: { type: '10min', title: 'Tes Napas 10 Menit (7,0 km/j)', target: 'Target HRR makin besar (28–35 bpm)' },
  },
  {
    week: 11,
    month: 3,
    dateRange: '15–21 Mar',
    sundayDate: '21 Mar',
    phase: 'Puncak',
    gymRule: '3 set × 8–10 rep berat',
    isDeload: false,
    isTaper: false,
    isPeak: true,
    wednesday: {
      summary: 'Norwegian 4×4: 4× (4 mnt @ 10,2–10,6 km/j + 3 mnt recovery)',
      preset: { reps: 4, workSec: 240, restSec: 180, speedLabel: '10,2–10,6 km/j', restSpeedLabel: '4,8–5,5 km/j', intensityLabel: 'VO2max' },
      note: 'Minggu Norwegian 4×4 dan Long Run terpanjang dari seluruh program 12 minggu!',
    },
    saturday: {
      summary: 'Long Run 75 mnt: 55 mnt santai + 15 mnt tempo (9,4–9,8 km/j) + 5 mnt pelan',
      isRestDay: false,
      isTotalRest: false,
      segments: [
        { label: 'Long Run Santai', durationMin: 55, speed: '7,8–8,2 km/j', note: 'Jaga hidrasi selama lari panjang' },
        { label: 'Tempo Cepat', durationMin: 15, speed: '9,4–9,8 km/j', note: 'Simulasi pace Tes Final 5 KM' },
        { label: 'Pendinginan Lari Pelan', durationMin: 5, speed: '7,0 km/j', note: 'Siapkan pemulihan Taper' },
      ],
    },
    sunday: { type: '10min', title: 'Tes Napas 10 Menit (7,0 km/j)', target: 'Minggu terakhir sebelum Taper' },
  },
  {
    week: 12,
    month: 3,
    dateRange: '22–28 Mar',
    sundayDate: '28 Mar',
    phase: 'Taper',
    gymRule: 'Senin 2 set ringan; Kam–Jum libur kaki',
    isDeload: false,
    isTaper: true,
    isPeak: false,
    wednesday: {
      summary: 'Norwegian 2×4 (Taper): 2× (4 mnt @ 10,0 km/j + 3 mnt recovery)',
      preset: { reps: 2, workSec: 240, restSec: 180, speedLabel: '10,0 km/j', restSpeedLabel: '4,8–5,2 km/j', intensityLabel: 'Taper' },
      note: 'Cukup 2 ronde untuk menjaga ketajaman VO2max tanpa membuat kaki lelah.',
    },
    saturday: {
      summary: 'LIBUR TOTAL (siapkan energi penuh untuk Tes Final 5 KM)',
      isRestDay: true,
      isTotalRest: true,
      segments: [{ label: 'Istirahat Total', durationMin: 0, speed: '0 km/j', note: 'Tidur cukup, hidrasi 2,5–3 L, simpan energi 100% untuk Tes Final 5 KM!' }],
    },
    sunday: { type: '5k', title: 'TES FINAL 5 KM (28 Mar)', target: '29:00–31:00' },
  },
];

export const BASELINE_ITEMS = [
  { id: 'b_weight', label: 'Timbang berat badan pagi hari setelah buang air kecil' },
  { id: 'b_waist', label: 'Ukur lingkar pinggang sejajar pusar (rileks, jangan tahan napas)' },
  { id: 'b_rhr', label: 'Catat detak jantung bangun tidur (Resting HR) saat tenang di kasur' },
  { id: 'b_balance', label: 'Tes keseimbangan lutut kiri (berapa detik tahan stabil tanpa goyang)' },
  { id: 'b_10min', label: 'Tes napas 10 mnt di treadmill 7,0 km/j + catat HRR 1 menit' },
];

export const NUTRITION_HABITS = [
  {
    id: 'n_drink',
    title: 'Hentikan Total Kalori Cair Manis',
    detail: 'Ganti minuman kemasan, es teh manis, sirup, dan kopi bergula dengan air putih, teh tawar, atau kopi hitam tanpa gula (hemat 200–400 kkal/hari).',
  },
  {
    id: 'n_lunch',
    title: 'Makan Siang Sebagai Makan Pemulihan',
    detail: 'Karena latihan pukul 11.00–14.00 WIB, makan porsi siang utama dalam 1–2 jam setelah selesai latihan agar nutrisi memperbaiki otot.',
  },
  {
    id: 'n_protein',
    title: 'Kurangi Sedikit Nasi, Jaga Lauk Protein',
    detail: 'Kurangi 2–3 sendok makan nasi harian dan pastikan ada minimal 1 lauk protein terjangkau tiap piring (2 telur, tempe, tahu, ikan, atau ayam).',
  },
  {
    id: 'n_sleep',
    title: 'Tidur 7–8 Jam & Air Putih 2,5–3 Liter',
    detail: 'Tidur berkualitas adalah kunci utama perbaikan sendi dan naiknya VO2max. Minum air cukup terutama sebelum & sesudah latihan siang.',
  },
];

export const ACL_TRAFFIC_LIGHT = [
  {
    code: 'H',
    color: 'emerald',
    title: 'Lampu Hijau (Aman)',
    symptoms: 'Nyeri 0–2 dari 10 saat atau setelah latihan, dan hilang sepenuhnya dalam 24 jam tanpa bengkak.',
    action: 'Lanjutkan jadwal latihan sesuai rencana mingguan.',
  },
  {
    code: 'K',
    color: 'amber',
    title: 'Lampu Kuning (Waspada)',
    symptoms: 'Nyeri 3–4 dari 10 saat latihan, atau lutut terasa kaku dan kurang nyaman keesokan paginya.',
    action: 'Jangan berhenti total; alihkan sesi lari ke sepeda statis selama 48 jam dan fokus mesin hamstring curl beban ringan.',
  },
  {
    code: 'M',
    color: 'rose',
    title: 'Lampu Merah (Bahaya)',
    symptoms: 'Nyeri ≥ 5/10, lutut bengkak/hangat, terasa mengunci (locking), atau goyang/mau lepas (giving way).',
    action: 'Hentikan seluruh sesi lari segera dan periksakan lutut ke dokter ortopedi, Sp.KO, atau fisioterapis.',
  },
];

export const AVOIDED_MOVEMENTS = [
  'Memutar lutut secara mendadak (pivoting) atau berbalik arah tiba-tiba.',
  'Lari zig-zag tajam (cutting) seperti futsal/basket tanpa evaluasi medis.',
  'Lompatan boks tinggi (high box jump) atau lompatan benturan keras berulang.',
  'Menaikkan kecepatan lari dan durasi/jarak lari secara bersamaan dalam satu minggu.',
];

export const SUNDAY_DATES = {
  0: '3 Jan',
  1: '10 Jan',
  2: '17 Jan',
  3: '24 Jan',
  4: '31 Jan',
  5: '7 Feb',
  6: '14 Feb',
  7: '21 Feb',
  8: '28 Feb',
  9: '7 Mar',
  10: '14 Mar',
  11: '21 Mar',
  12: '28 Mar',
};

export function getWeekInfo(weekNum) {
  const clamped = Math.max(1, Math.min(12, Number(weekNum) || 1));
  return WEEKS[clamped - 1];
}

// Compute active week (1..12) from a Date if inside 4 Jan - 28 Mar 2027, else null
export function detectWeekFromDate(date = new Date()) {
  const start = new Date('2027-01-04T00:00:00+07:00').getTime();
  const end = new Date('2027-03-28T23:59:59+07:00').getTime();
  const now = date.getTime();
  if (now < start || now > end) return null;
  const diffDays = Math.floor((now - start) / 86400000);
  return Math.min(12, Math.max(1, Math.floor(diffDays / 7) + 1));
}

export function getYoutubeSearchUrl(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query || '')}`;
}

export function extractYoutubeId(input) {
  const raw = String(input || '').trim();
  if (!raw) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
  try {
    const u = new URL(raw);
    const host = u.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = u.pathname.slice(1).split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const v = u.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const m = u.pathname.match(/^\/(shorts|embed|live)\/([a-zA-Z0-9_-]{11})/);
      if (m) return m[2];
    }
  } catch {
    return null;
  }
  return null;
}

export function getDayWorkout(weekNum, dayOfWeek, longRunDay = 6) {
  const lrDay = Number(longRunDay) === 0 ? 0 : 6;
  const w = getWeekInfo(weekNum);
  const coreSets = w.isDeload || w.isTaper ? 2 : 3;
  const repLabel = w.isPeak ? '8–10 repetisi (beban berat)' : '10–12 repetisi';

  if (dayOfWeek === 1) {
    // SENIN
    return {
      day: 1,
      week: w.week,
      title: 'Latihan Kaki & Kekuatan Tubuh Bawah',
      shortTitle: 'Kaki',
      location: 'Gym',
      duration: '50–55 Menit',
      zone: null,
      goal: 'Menguatkan otot paha belakang (hamstring), bokong, dan paha depan untuk stabilitas sendi dan performa lari.',
      banner: w.isDeload
        ? { type: 'amber', text: `Minggu ${w.phase}: Kurangi semua gerakan menjadi 2 set saja dengan beban tetap agar sendi pulih penuh.` }
        : w.isTaper
          ? { type: 'sky', text: 'Minggu Taper: Lakukan 2 set ringan saja agar kaki segar untuk Tes Final 5 KM hari Minggu.' }
          : w.isPeak
            ? { type: 'rose', text: 'Fase Puncak: Gunakan beban lebih berat dengan target 3 set × 8–10 repetisi rapi.' }
            : w.week === 5
              ? { type: 'emerald', text: 'Fase Akselerasi: Jika 12 rep sudah terasa ringan, naikkan beban 5–10% (1–2 kg).' }
              : null,
      tip: 'Pilih beban yang menantang di rep terakhir namun teknik tetap rapi (tersisa tenaga ±2 rep cadangan).',
      sections: [
        {
          id: 'warmup',
          title: 'Pemanasan',
          duration: '5 Menit',
          items: [
            {
              id: 'mon_warm',
              videoKey: 'warmup_legs',
              youtubeQuery: 'leg swings dynamic warmup before leg day proper form',
              youtubeShortsQuery: 'leg swings warmup shorts',
              name: 'Sepeda Statis Ringan + Ayunan Kaki',
              dosage: '5 mnt kayuh ringan + 10× ayunan/kaki',
              sets: 1,
              restSeconds: 0,
              holdSeconds: 300,
              timerLabel: 'Timer 5 Mnt',
              svgId: 'warmup-legs',
              muscles: ['Sendi Lutut', 'Pinggul', 'Paha'],
              summary: 'Beban paling ringan, lalu ayunkan kaki depan-belakang pelan sambil pegangan tiang.',
              howTo: [
                'Kayuh sepeda statis pada beban paling ringan selama 5 menit agar cairan sendi lutut hangat.',
                'Turun dan pegang tiang dengan satu tangan.',
                'Ayunkan kaki kiri depan–belakang secara pelan dan terkontrol sebanyak 10 kali, lalu ganti kaki kanan.',
              ],
              aclNote: 'Jangan mengayun terlalu cepat atau memutar lutut ke samping.',
              trackWeight: false,
            },
          ],
        },
        {
          id: 'main',
          title: 'Latihan Inti (Berurutan)',
          duration: '45–50 Menit',
          items: [
            {
              id: 'mon_rdl',
              videoKey: 'rdl',
              youtubeQuery: 'dumbbell romanian deadlift RDL proper form tutorial',
              youtubeShortsQuery: 'dumbbell RDL proper form shorts',
              name: 'Dumbbell Romanian Deadlift (RDL)',
              dosage: `${coreSets} set × ${repLabel} | Istirahat 60–90 dtk`,
              sets: coreSets,
              restSeconds: 75,
              svgId: 'rdl',
              muscles: ['Hamstring', 'Bokong (Glutes)', 'Punggung Bawah'],
              summary: 'Fokus paha belakang & bokong. Dorong pinggul ke belakang, punggung lurus netral.',
              howTo: [
                'Berdiri tegak memegang sepasang dumbbell di depan paha.',
                'Tekuk lutut sangat sedikit dan kunci sudutnya (jangan jongkok).',
                'Jaga punggung tetap lurus netral (tidak membungkuk).',
                'Dorong pinggul perlahan ke belakang sambil menurunkan dumbbell menempel dekat paha hingga hamstring terasa meregang kuat.',
                'Dorong pinggul kembali ke depan sambil mengencangkan bokong.',
              ],
              aclNote: 'Sangat baik untuk memperkuat hamstring dan menjaga stabilitas lutut.',
              trackWeight: true,
              weightKey: 'mon_rdl',
            },
            {
              id: 'mon_hcurl',
              videoKey: 'hamstring_curl',
              youtubeQuery: 'seated hamstring leg curl machine proper form tutorial',
              youtubeShortsQuery: 'hamstring curl machine form shorts',
              name: 'Mesin Hamstring Curl (Duduk/Tengkurap)',
              dosage: `${coreSets} set × ${repLabel} | Istirahat 60–90 dtk`,
              sets: coreSets,
              restSeconds: 75,
              svgId: 'hamstring-curl',
              muscles: ['Hamstring'],
              summary: 'Tarik beban mantap, tahan 1 dtk di puncak, kembalikan pelan (3 dtk).',
              howTo: [
                'Atur bantalan mesin tepat di atas tumit atau pergelangan kaki.',
                'Tarik beban dengan menekuk lutut secara mantap.',
                'Tahan 1 detik di puncak kontraksi.',
                'Kembalikan beban perlahan dalam hitungan 3 detik tanpa membanting tumpukan beban.',
              ],
              aclNote: 'Gerakan penguat hamstring teraman saat lutut kiri lelah atau waspada.',
              trackWeight: true,
              weightKey: 'mon_hcurl',
            },
            {
              id: 'mon_squat',
              videoKey: 'goblet_squat',
              youtubeQuery: 'goblet squat proper form knee friendly tutorial',
              youtubeShortsQuery: 'goblet squat proper form shorts',
              name: 'Goblet Squat (0–60°) / Leg Press',
              dosage: `${coreSets} set × ${repLabel} | Istirahat 60–90 dtk`,
              sets: coreSets,
              restSeconds: 75,
              svgId: 'goblet-squat',
              muscles: ['Paha Depan (Quads)', 'Bokong'],
              summary: 'Setengah jongkok nyaman (±60°). Pastikan lutut sejajar ujung jari kaki.',
              howTo: [
                'Pegang satu dumbbell tegak di depan dada, buka kaki selebar bahu.',
                'Turunkan pinggul perlahan seperti hendak duduk cukup hingga tekukan lutut sekitar 60° (setengah jongkok nyaman).',
                'Pastikan lutut selalu sejajar arah ujung jari kaki dan TIDAK jatuh ke dalam.',
                'Dorong tumit ke lantai untuk kembali berdiri tegak.',
              ],
              aclNote: 'Hindari lutut jatuh ke dalam (knee valgus) dan batasi kedalaman di sudut aman 0–60°.',
              trackWeight: true,
              weightKey: 'mon_squat',
            },
            {
              id: 'mon_stepup',
              videoKey: 'box_step_up',
              youtubeQuery: 'low box step up exercise knee rehab proper form',
              youtubeShortsQuery: 'box step up proper form shorts',
              name: 'Low Box Step-Up (Boks 20–30 cm)',
              dosage: `${coreSets} set × 10 rep/kaki | Istirahat 60 dtk`,
              sets: coreSets,
              restSeconds: 60,
              svgId: 'box-step-up',
              muscles: ['Paha Depan', 'Bokong', 'Stabilisator Lutut'],
              summary: 'Dorong naik murni dari kaki di atas boks tanpa melompat, turun terkontrol.',
              howTo: [
                'Gunakan boks atau anak tangga kokoh setinggi 20–30 cm.',
                'Letakkan seluruh telapak kaki kiri di atas boks.',
                'Dorong tubuh naik perlahan hingga berdiri tegak memakai otot paha & bokong kaki kiri (jangan melompat dari kaki belakang).',
                'Turunkan tubuh kembali pelan dan terkontrol. Ganti kaki kanan.',
              ],
              aclNote: 'Melatih keseimbangan kekuatan kiri–kanan dan kontrol eksentrik lutut kiri.',
              trackWeight: true,
              weightKey: 'mon_stepup',
            },
            {
              id: 'mon_balance',
              videoKey: 'single_leg_balance',
              youtubeQuery: 'single leg balance exercise knee stability',
              youtubeShortsQuery: 'single leg balance exercise shorts',
              name: 'Single-Leg Balance (Berdiri Satu Kaki)',
              dosage: `${coreSets} set × 30–45 dtk/kaki | Istirahat 30 dtk`,
              sets: coreSets,
              restSeconds: 30,
              holdSeconds: 45,
              timerLabel: 'Tahan 45 dtk',
              svgId: 'single-leg-balance',
              muscles: ['Refleks Saraf Sendi', 'Pinggul', 'Pergelangan Kaki'],
              summary: 'Tumpu kaki kiri, lutut tekuk sedikit, pinggul sejajar, tahan stabil tanpa goyang.',
              howTo: [
                'Berdiri menumpu pada kaki kiri dengan lutut ditekuk sangat sedikit (tidak dikunci lurus).',
                'Letakkan tangan di pinggang dan jaga pinggul kiri–kanan tetap sejajar.',
                'Pandang satu titik lurus ke depan, jaga tubuh tegak tanpa bergoyang selama 30–45 detik.',
                'Ulangi pada kaki kanan.',
              ],
              aclNote: 'Melatih propriosepsi (refleks saraf pelindung sendi) lutut kiri.',
              trackWeight: false,
            },
            {
              id: 'mon_plank',
              videoKey: 'plank',
              youtubeQuery: 'forearm plank proper form tutorial mistakes',
              youtubeShortsQuery: 'plank proper form shorts',
              name: 'Plank',
              dosage: `${coreSets} set × 30–45 dtk | Istirahat 45 dtk`,
              sets: coreSets,
              restSeconds: 45,
              holdSeconds: 45,
              timerLabel: 'Tahan 45 dtk',
              svgId: 'plank',
              muscles: ['Perut (Core)', 'Penstabil Panggul'],
              summary: 'Tubuh satu garis lurus dari kepala hingga tumit, kencangkan perut & bokong.',
              howTo: [
                'Bertumpu pada siku tepat di bawah bahu dan ujung kaki.',
                'Kencangkan perut dan bokong agar tubuh membentuk satu garis lurus.',
                'Jangan biarkan pinggul turun ke bawah atau naik terlalu tinggi.',
                'Bernapas normal dan tahan 30–45 detik.',
              ],
              aclNote: 'Core yang kuat mencegah beban berlebih turun ke sendi panggul dan lutut saat berlari.',
              trackWeight: false,
            },
          ],
        },
      ],
    };
  }

  if (dayOfWeek === 2) {
    // SELASA
    return {
      day: 2,
      week: w.week,
      title: 'Kardio Santai & Bakar Lemak (Zona 2)',
      shortTitle: 'Kardio Zona 2',
      location: 'Gym',
      duration: '50–60 Menit',
      zone: HR_ZONES[0],
      goal: 'Memperbanyak kapiler otot dan memperkuat pompa jantung tanpa memberi benturan lari pada lutut kiri.',
      banner: { type: 'emerald', text: 'Patokan sukses: Keringat deras, HR 115–135 bpm, tetap bisa bicara 1 kalimat utuh. Jangan ngebut!' },
      optionGroup: true,
      sections: [
        {
          id: 'main',
          title: 'Pilih Salah Satu Opsi',
          duration: '50–60 Menit',
          items: [
            {
              id: 'tue_incline',
              videoKey: 'incline_walk',
              youtubeQuery: 'incline treadmill walking proper posture zone 2',
              youtubeShortsQuery: 'incline treadmill walking form shorts',
              optionKey: 'A',
              name: 'Opsi A — Jalan Cepat Menanjak (Treadmill)',
              dosage: '50–60 mnt | Incline 6–10% | 4,8–5,5 km/j',
              sets: 1,
              restSeconds: 0,
              holdSeconds: 3000,
              timerLabel: 'Timer 50 Mnt',
              svgId: 'treadmill-incline',
              muscles: ['Jantung (Z2)', 'Bokong', 'Hamstring', 'Betis'],
              summary: 'Jalan menanjak tanpa lari & jangan berpegangan erat pada pegangan treadmill.',
              howTo: [
                'Atur kemiringan (incline) treadmill di 6–10% dan kecepatan 4,8–5,5 km/jam.',
                'Berjalanlah stabil selama 50–60 menit — JANGAN berlari.',
                'Usahakan tidak berpegangan erat pada rail agar bokong, paha belakang, dan pembakaran kalori bekerja maksimal.',
                'Pantau HR agar tetap di 115–135 bpm.',
              ],
              aclNote: 'Jalan menanjak sangat ramah lutut dibanding lari dan sekaligus melatih otot belakang paha.',
              trackWeight: false,
            },
            {
              id: 'tue_bike',
              videoKey: 'stationary_bike',
              youtubeQuery: 'stationary bike setup proper form zone 2 cardio',
              youtubeShortsQuery: 'stationary bike seat height proper form shorts',
              optionKey: 'B',
              name: 'Opsi B — Sepeda Statis Kontinu',
              dosage: '50–60 mnt | Beban sedang | 75–85 RPM',
              sets: 1,
              restSeconds: 0,
              holdSeconds: 3000,
              timerLabel: 'Timer 50 Mnt',
              svgId: 'stationary-bike',
              muscles: ['Jantung (Z2)', 'Paha Depan', 'Hamstring'],
              summary: 'Kayuhan halus berirama 75–85 RPM terus-menerus di detak jantung 115–135 bpm.',
              howTo: [
                'Atur tinggi sadel sehingga lutut masih sedikit menekuk saat pedal di titik terbawah.',
                'Kayuh dengan beban sedang secara kontinu selama 50–60 menit.',
                'Jaga irama kayuhan halus sekitar 75–85 RPM.',
                'Lakukan Tes Bicara: harus masih nyaman mengucapkan 1 kalimat utuh.',
              ],
              aclNote: 'Pilihan nol-benturan terbaik bila lutut kiri terasa agak kaku.',
              trackWeight: false,
            },
          ],
        },
      ],
    };
  }

  if (dayOfWeek === 3) {
    // RABU
    const p = w.wednesday.preset;
    const workMin = Math.round(p.workSec / 60);
    const restMin = Math.round(p.restSec / 60);
    return {
      day: 3,
      week: w.week,
      title: `VO2max — Norwegian ${p.reps}×4 Method`,
      shortTitle: `Norwegian ${p.reps}×4`,
      location: 'Treadmill / Sepeda',
      duration: `${Math.round((p.reps * (p.workSec + p.restSec)) / 60) + 20} Menit`,
      zone: HR_ZONES[2],
      goal: `Protokol Norwegian 4×4 (${p.reps}× 4 menit kerja di 85–95% HRmax + 3 menit pemulihan aktif) untuk mendongkrak VO2max secara optimal.`,
      banner: {
        type: w.isDeload || w.isTaper ? 'amber' : 'rose',
        text: `Menu Minggu ${w.week} (${w.phase}): ${w.wednesday.summary}`,
      },
      intervalPreset: p,
      backupNote: {
        title: 'Opsi Cadangan Aman Lutut',
        text: 'Jika lutut kiri terasa berat atau kurang nyaman hari ini, ubah interval menjadi lari/jalan menanjak (incline 3–4% dengan kecepatan turun 0,8–1,0 km/j), atau pindahkan seluruh interval ke sepeda statis beban berat saat fase cepat.',
      },
      sections: [
        {
          id: 'warmup',
          title: 'Pemanasan',
          duration: '10 Menit',
          items: [
            {
              id: 'wed_warm',
              videoKey: 'running_warmup',
              youtubeQuery: 'treadmill running warmup jogging form beginners',
              youtubeShortsQuery: 'running form beginners tips shorts',
              name: 'Jalan Cepat + Joging Sangat Pelan',
              dosage: '5 mnt (5,5 km/j) + 5 mnt (7,0 km/j)',
              sets: 1,
              restSeconds: 0,
              holdSeconds: 600,
              timerLabel: 'Timer 10 Mnt',
              svgId: 'running-easy',
              muscles: ['Jantung', 'Sendi Kaki', 'Betis'],
              summary: 'Naikkan suhu tubuh bertahap sebelum masuk fase cepat.',
              howTo: [
                'Mulai dengan 5 menit jalan cepat pada kecepatan 5,5 km/jam.',
                'Lanjutkan 5 menit joging sangat pelan pada kecepatan 7,0 km/jam.',
                'Pastikan langkah ringan dan lurus sebelum memulai interval inti.',
              ],
              aclNote: 'Jangan melewati pemanasan agar tendon dan otot pelindung lutut siap.',
              trackWeight: false,
            },
          ],
        },
        {
          id: 'main',
          title: 'Latihan Inti Interval',
          duration: `${Math.round((p.reps * (p.workSec + p.restSec)) / 60)} Menit`,
          items: [
            {
              id: 'wed_interval',
              videoKey: 'vo2_interval',
              youtubeQuery: 'Norwegian 4x4 interval training treadmill VO2max guide',
              youtubeShortsQuery: 'Norwegian 4x4 VO2max treadmill shorts',
              name: `Norwegian ${p.reps}×4 — 4 Mnt Kerja + 3 Mnt Recovery`,
              dosage: `${p.reps}× (${workMin} mnt ${p.speedLabel} + ${restMin} mnt recovery aktif)`,
              sets: p.reps,
              setLabelPrefix: 'Ronde',
              restSeconds: 0,
              intervalPreset: p,
              timerLabel: 'Mulai Timer Norwegian 4×4',
              svgId: 'running-interval',
              muscles: ['Jantung (VO2max)', 'Paru-paru', 'Otot Kaki'],
              summary: w.wednesday.note,
              howTo: [
                `Fase CEPAT (${workMin} mnt): lari pada ${p.speedLabel}. Target HR 171–180 bpm di menit akhir.`,
                `Fase JALAN (${restMin} mnt): turunkan ke ${p.restSpeedLabel}, atur napas dalam.`,
                `Ulangi sebanyak ${p.reps} ronde sesuai tombol "Mulai Timer Interval" di bawah.`,
              ],
              aclNote: 'Lari garis lurus di permukaan rata. Alihkan ke incline 3–4% atau sepeda statis jika lutut kiri terasa tidak nyaman.',
              trackWeight: false,
            },
          ],
        },
        {
          id: 'cooldown',
          title: 'Pendinginan',
          duration: '10 Menit',
          items: [
            {
              id: 'wed_cool',
              videoKey: 'cooldown_walk',
              youtubeQuery: 'post run cooldown walking stretches treadmill',
              youtubeShortsQuery: 'post run cooldown stretches shorts',
              name: 'Jalan Pelan Pendinginan',
              dosage: '10 mnt | 4,5–5,0 km/j | HR < 120 bpm',
              sets: 1,
              restSeconds: 0,
              holdSeconds: 600,
              timerLabel: 'Timer 10 Mnt',
              svgId: 'rest-walk',
              muscles: ['Pemulihan Jantung'],
              summary: 'Turunkan kecepatan perlahan hingga detak jantung di bawah 120 bpm.',
              howTo: [
                'Turunkan kecepatan treadmill ke 4,5–5,0 km/jam.',
                'Berjalan santai selama 10 menit sambil menarik napas dalam lewat hidung dan hembuskan lewat mulut.',
                'Berhenti setelah detak jantung turun di bawah 120 bpm.',
              ],
              aclNote: 'Pendinginan mencegah darah menumpuk di kaki dan mengurangi rasa kaku lutut esok hari.',
              trackWeight: false,
            },
          ],
        },
      ],
    };
  }

  if (dayOfWeek === 4) {
    // KAMIS
    return {
      day: 4,
      week: w.week,
      title: 'Latihan Tubuh Atas & Peregangan Kaki',
      shortTitle: 'Tubuh Atas',
      location: 'Gym',
      duration: '45–50 Menit',
      zone: null,
      goal: 'Membentuk postur tubuh atas yang kuat dan tegap saat berlari, sambil memberi istirahat penuh bagi otot dan sendi kaki.',
      banner: w.isDeload
        ? { type: 'amber', text: `Minggu ${w.phase}: Cukup lakukan 2 set per gerakan dengan beban tetap.` }
        : w.isTaper
          ? { type: 'sky', text: 'Minggu Taper: Libur latihan kaki! Fokus tubuh atas ringan & peregangan santai.' }
          : null,
      sections: [
        {
          id: 'warmup',
          title: 'Pemanasan',
          duration: '5 Menit',
          items: [
            {
              id: 'thu_warm',
              videoKey: 'upper_warmup',
              youtubeQuery: 'upper body shoulder mobility warmup before gym',
              youtubeShortsQuery: 'shoulder warmup before lifting shorts',
              name: 'Mobilitas Bahu & Set Ringan',
              dosage: '5 mnt putar bahu + 1 set ringan',
              sets: 1,
              restSeconds: 0,
              holdSeconds: 300,
              timerLabel: 'Timer 5 Mnt',
              svgId: 'shoulder-press',
              muscles: ['Bahu', 'Punggung Atas', 'Dada'],
              summary: 'Putar bahu depan-belakang, rentangkan lengan, lalu 1 set pemanasan ringan.',
              howTo: [
                'Putar bahu ke depan 10× dan ke belakang 10×.',
                'Rentangkan lengan ke samping dan lakukan ayunan dada ringan.',
                'Lakukan 1 set beban sangat ringan sebelum masuk set inti.',
              ],
              aclNote: 'Hari ini kaki istirahat penuh dari beban latihan.',
              trackWeight: false,
            },
          ],
        },
        {
          id: 'main',
          title: 'Latihan Inti Tubuh Atas',
          duration: '30–35 Menit',
          items: [
            {
              id: 'thu_chest',
              videoKey: 'chest_press',
              youtubeQuery: 'chest press machine and dumbbell proper form tutorial',
              youtubeShortsQuery: 'chest press proper form shorts',
              name: 'Chest Press (Mesin/Dumbbell) atau Push-Up',
              dosage: `${coreSets} set × 10–12 rep | Istirahat 60 dtk`,
              sets: coreSets,
              restSeconds: 60,
              svgId: 'chest-press',
              muscles: ['Dada', 'Bahu Depan', 'Tricep'],
              summary: 'Dorong beban lurus ke depan terkontrol, jaga bahu tetap stabil.',
              howTo: [
                'Atur posisi kursi mesin atau berbaring di bangku dengan punggung rapat.',
                'Dorong pegangan/dumbbell hingga lengan hampir lurus (tidak mengunci siku).',
                'Turunkan kembali perlahan dengan kendali penuh.',
              ],
              aclNote: null,
              trackWeight: true,
              weightKey: 'thu_chest',
            },
            {
              id: 'thu_lat',
              videoKey: 'lat_pulldown',
              youtubeQuery: 'lat pulldown proper form tutorial back',
              youtubeShortsQuery: 'lat pulldown proper form shorts',
              name: 'Lat Pulldown',
              dosage: `${coreSets} set × 10–12 rep | Istirahat 60 dtk`,
              sets: coreSets,
              restSeconds: 60,
              svgId: 'lat-pulldown',
              muscles: ['Punggung Atas (Lats)', 'Bicep'],
              summary: 'Tarik palang ke dada atas agar postur berlari tidak bungkuk.',
              howTo: [
                'Pegang palang sedikit lebih lebar dari bahu.',
                'Tarik palang ke arah dada atas sambil mendekatkan tulang belikat ke belakang bawah.',
                'Kembalikan ke atas perlahan hingga lengan memanjang.',
              ],
              aclNote: null,
              trackWeight: true,
              weightKey: 'thu_lat',
            },
            {
              id: 'thu_row',
              videoKey: 'seated_row',
              youtubeQuery: 'seated cable row proper form tutorial',
              youtubeShortsQuery: 'seated cable row form shorts',
              name: 'Seated Cable Row / Mesin Row',
              dosage: `${coreSets} set × 10–12 rep | Istirahat 60 dtk`,
              sets: coreSets,
              restSeconds: 60,
              svgId: 'seated-row',
              muscles: ['Punggung Tengah', 'Bahu Belakang'],
              summary: 'Tarik ke arah perut bawah, kencangkan punggung tengah 1 detik.',
              howTo: [
                'Duduk tegak, dada terbuka, punggung lurus netral.',
                'Tarik pegangan ke arah ulu hati/perut atas sambil merapatkan belikat.',
                'Jangan mengayunkan punggung terlalu jauh ke belakang.',
              ],
              aclNote: null,
              trackWeight: true,
              weightKey: 'thu_row',
            },
            {
              id: 'thu_shoulder',
              videoKey: 'shoulder_press',
              youtubeQuery: 'dumbbell shoulder press proper form tutorial',
              youtubeShortsQuery: 'shoulder press proper form shorts',
              name: 'Shoulder Press (Mesin/Dumbbell)',
              dosage: `${coreSets} set × 10–12 rep | Istirahat 60 dtk`,
              sets: coreSets,
              restSeconds: 60,
              svgId: 'shoulder-press',
              muscles: ['Bahu (Deltoid)', 'Tricep'],
              summary: 'Dorong beban lurus ke atas bahu, jaga perut kencang agar pinggang tidak melengkung.',
              howTo: [
                'Pegang beban sejajar telinga/bahu.',
                'Dorong lurus ke atas hingga lengan hampir lurus.',
                'Turunkan kembali perlahan sejajar dagu/telinga.',
              ],
              aclNote: null,
              trackWeight: true,
              weightKey: 'thu_shoulder',
            },
            {
              id: 'thu_arms',
              videoKey: 'bicep_tricep',
              youtubeQuery: 'dumbbell bicep curl and tricep rope pushdown proper form',
              youtubeShortsQuery: 'bicep curl tricep pushdown form shorts',
              name: 'Opsional: Bicep Curl & Tricep Pushdown',
              dosage: '2 set × 12 rep (bila ada waktu)',
              sets: 2,
              restSeconds: 45,
              optional: true,
              svgId: 'arm-isolation',
              muscles: ['Bicep', 'Tricep'],
              summary: 'Tambahan opsional untuk lengan setelah gerakan utama selesai.',
              howTo: [
                'Bicep Curl: tekuk siku mengangkat dumbbell/kabel tanpa mengayun bahu.',
                'Tricep Pushdown: rapatkan siku di samping tubuh, dorong tali/palang lurus ke bawah.',
              ],
              aclNote: null,
              trackWeight: true,
              weightKey: 'thu_arms',
            },
          ],
        },
        {
          id: 'cooldown',
          title: 'Peregangan Kaki Wajib',
          duration: '10 Menit (30 dtk × 2 sisi)',
          items: [
            {
              id: 'thu_stretch_ham',
              videoKey: 'stretch_hamstring',
              youtubeQuery: 'seated hamstring stretch proper form runners',
              youtubeShortsQuery: 'hamstring stretch proper form shorts',
              name: 'Peregangan Paha Belakang (Hamstring)',
              dosage: '30 dtk × 2 sisi',
              sets: 2,
              setLabelPrefix: 'Sisi',
              restSeconds: 10,
              holdSeconds: 30,
              timerLabel: 'Tahan 30 dtk',
              svgId: 'stretching',
              muscles: ['Hamstring'],
              summary: 'Duduk satu kaki lurus, raih ujung sepatu perlahan dengan punggung lurus.',
              howTo: [
                'Duduk dengan satu kaki lurus ke depan dan satu kaki menekuk ke dalam.',
                'Condongkan dada ke depan dengan punggung lurus hingga paha belakang terasa tertarik nyaman.',
                'Tahan 30 detik tiap sisi tanpa memantul-mantul.',
              ],
              aclNote: 'Jangan memaksa jika terasa nyeri di belakang lutut.',
              trackWeight: false,
            },
            {
              id: 'thu_stretch_quad',
              videoKey: 'stretch_lower',
              youtubeQuery: 'quad hip flexor half kneeling and wall calf stretch',
              youtubeShortsQuery: 'quad hip flexor calf stretch shorts',
              name: 'Peregangan Paha Depan, Pinggul & Betis',
              dosage: 'Masing-masing 30 dtk × 2 sisi',
              sets: 2,
              setLabelPrefix: 'Sisi',
              restSeconds: 10,
              holdSeconds: 30,
              timerLabel: 'Tahan 30 dtk',
              svgId: 'stretching',
              muscles: ['Quad', 'Hip Flexor', 'Betis'],
              summary: 'Quad (berdiri tarik punggung kaki), Pinggul (half-kneeling), Betis (dorong dinding).',
              howTo: [
                'Paha depan: berdiri pegangan, tarik punggung kaki ke arah bokong selama 30 dtk.',
                'Pinggul depan: posisi setengah berlutut (beri alas empuk), dorong pinggul perlahan ke depan.',
                'Betis: dorong dinding dengan satu kaki lurus di belakang, tumit menempel lantai.',
              ],
              aclNote: 'Gunakan alas/matras di bawah lutut kiri saat peregangan pinggul.',
              trackWeight: false,
            },
          ],
        },
      ],
    };
  }

  if (dayOfWeek === 5) {
    // JUMAT
    const isSingleLegBridge = w.month >= 2;
    return {
      day: 5,
      week: w.week,
      title: 'Penyeimbang Kaki Kiri–Kanan + Sepeda Santai',
      shortTitle: 'Penyeimbang + Z2',
      location: 'Gym',
      duration: '50 Menit',
      zone: HR_ZONES[0],
      goal: 'Menyamakan kekuatan kaki kiri agar mengejar kaki kanan, sekaligus melancarkan peredaran darah pemulihan.',
      banner: w.isTaper
        ? { type: 'sky', text: 'Minggu Taper: Libur latihan kaki! Cukup sepeda statis santai ringan atau istirahat penuh.' }
        : isSingleLegBridge
          ? { type: 'emerald', text: `Bulan ${w.month}: Glute Bridge otomatis naik level menjadi Single-Leg Glute Bridge!` }
          : null,
      sections: w.isTaper
        ? [
            {
              id: 'cardio',
              title: 'Pemulihan Taper',
              duration: '20–30 Menit',
              items: [
                {
                  id: 'fri_taper_bike',
                  videoKey: 'stationary_bike',
                  youtubeQuery: 'stationary bike setup proper form zone 2 cardio',
                  youtubeShortsQuery: 'stationary bike seat height proper form shorts',
                  name: 'Sepeda Statis Sangat Ringan (Opsional)',
                  dosage: '20–30 mnt | Beban paling ringan | Santai',
                  sets: 1,
                  restSeconds: 0,
                  holdSeconds: 1200,
                  timerLabel: 'Timer 20 Mnt',
                  optional: true,
                  svgId: 'stationary-bike',
                  muscles: ['Pemulihan Darah'],
                  summary: 'Hari ini libur kaki. Boleh kayuh sangat ringan untuk melemaskan otot.',
                  howTo: [
                    'Kayuh sangat ringan dengan beban minimal hanya untuk melancarkan darah.',
                    'Atau gunakan hari ini untuk istirahat penuh menjelang Tes Final 5 KM.',
                  ],
                  aclNote: 'Hindari rasa pegal sebelum Minggu Tes Final.',
                  trackWeight: false,
                },
              ],
            },
          ]
        : [
            {
              id: 'main',
              title: 'Bagian A — Penguatan Lutut & Betis Ringan',
              duration: '20 Menit',
              items: [
                {
                  id: 'fri_bridge',
                  videoKey: isSingleLegBridge ? 'single_leg_glute_bridge' : 'glute_bridge',
                  youtubeQuery: isSingleLegBridge ? 'single leg glute bridge proper form tutorial' : 'glute bridge proper form tutorial',
                  youtubeShortsQuery: isSingleLegBridge ? 'single leg glute bridge form shorts' : 'glute bridge proper form shorts',
                  name: isSingleLegBridge ? 'Single-Leg Glute Bridge (Naik Level!)' : 'Glute Bridge',
                  dosage: isSingleLegBridge
                    ? `${w.isDeload ? 2 : 3} set × 10–12 rep/kaki | Istirahat 45 dtk`
                    : `${w.isDeload ? 2 : 3} set × 12 rep | Istirahat 45 dtk`,
                  sets: w.isDeload ? 2 : 3,
                  restSeconds: 45,
                  svgId: isSingleLegBridge ? 'single-leg-glute-bridge' : 'glute-bridge',
                  muscles: ['Bokong (Glutes)', 'Hamstring'],
                  summary: isSingleLegBridge
                    ? 'Angkat pinggul dengan satu kaki menumpu, kencangkan bokong di atas.'
                    : 'Telentang lutut tekuk, angkat pinggul sambil mengencangkan bokong.',
                  howTo: isSingleLegBridge
                    ? [
                        'Tidur telentang, satu kaki menapak kokoh, kaki lainnya diangkat lurus sejajar paha.',
                        'Dorong tumit kaki penumpu untuk mengangkat pinggul hingga bahu–pinggul–lutut lurus.',
                        'Tahan 1 detik sambil kencangkan bokong, turunkan perlahan. Ganti sisi.',
                      ]
                    : [
                        'Tidur telentang, lutut ditekuk, kedua telapak kaki menapak selebar pinggul.',
                        'Angkat pinggul ke atas sambil mengencangkan bokong (hindari melengkungkan punggung bawah).',
                        'Tahan 1 detik di atas lalu turunkan perlahan.',
                      ],
                  aclNote: 'Bokong kuat mencegah lutut kiri miring ke dalam saat menapak lari.',
                  trackWeight: false,
                },
                {
                  id: 'fri_hcurl',
                  videoKey: 'hamstring_curl',
                  youtubeQuery: 'seated hamstring leg curl machine proper form tutorial',
                  youtubeShortsQuery: 'hamstring curl machine form shorts',
                  name: 'Mesin Hamstring Curl (Beban Ringan)',
                  dosage: '2 set × 12 rep | Istirahat 45 dtk',
                  sets: 2,
                  restSeconds: 45,
                  svgId: 'hamstring-curl',
                  muscles: ['Hamstring'],
                  summary: 'Fokus gerak pelan & mulus tanpa nyeri (bukan mengejar beban berat).',
                  howTo: [
                    'Gunakan beban ringan (lebih ringan dari sesi Senin).',
                    'Tarik perlahan, tahan 1 detik, kembalikan mulus dalam 3 detik.',
                  ],
                  aclNote: 'Melancarkan aliran darah dan menjaga keseimbangan tendon hamstring.',
                  trackWeight: true,
                  weightKey: 'fri_hcurl',
                },
                {
                  id: 'fri_calf',
                  videoKey: 'calf_raise',
                  youtubeQuery: 'standing calf raise proper form tutorial',
                  youtubeShortsQuery: 'standing calf raise form shorts',
                  name: 'Standing Calf Raise (Jinjit)',
                  dosage: `${w.isDeload ? 2 : 3} set × 15 rep | Istirahat 45 dtk`,
                  sets: w.isDeload ? 2 : 3,
                  restSeconds: 45,
                  svgId: 'calf-raise',
                  muscles: ['Betis (Gastrocnemius & Soleus)'],
                  summary: 'Berjinjit naik-turun perlahan di lantai atau tepi pijakan.',
                  howTo: [
                    'Berdiri tegak sambil berpegangan ringan di dinding/tiang.',
                    'Angkat tumit setinggi mungkin secara perlahan, tahan 1 detik.',
                    'Turunkan tumit kembali dengan terkontrol.',
                  ],
                  aclNote: 'Betis kuat berperan sebagai peredam kejut utama saat berlari.',
                  trackWeight: false,
                },
                {
                  id: 'fri_balance',
                  videoKey: 'single_leg_balance',
                  youtubeQuery: 'single leg balance exercise ACL knee stability',
                  youtubeShortsQuery: 'single leg balance ACL exercise shorts',
                  name: 'Single-Leg Balance (Berdiri Satu Kaki)',
                  dosage: '2 set × 45 dtk/kaki | Istirahat 30 dtk',
                  sets: 2,
                  restSeconds: 30,
                  holdSeconds: 45,
                  timerLabel: 'Tahan 45 dtk',
                  svgId: 'single-leg-balance',
                  muscles: ['Refleks Saraf Sendi', 'Stabilitas Kaki Kiri'],
                  summary: 'Tahan 45 detik per kaki dengan lutut tekuk sedikit dan pinggul rata.',
                  howTo: [
                    'Berdiri pada kaki kiri dulu, lutut tidak dikunci lurus.',
                    'Pertahankan tubuh stabil selama 45 detik penuh.',
                    'Lanjutkan dengan kaki kanan.',
                  ],
                  aclNote: 'Bandingkan kestabilan kaki kiri vs kanan tiap minggu.',
                  trackWeight: false,
                },
              ],
            },
            {
              id: 'cardio',
              title: 'Bagian B — Kardio Santai Zona 2',
              duration: '30 Menit',
              items: [
                {
                  id: 'fri_bike',
                  videoKey: 'stationary_bike',
                  youtubeQuery: 'stationary bike setup proper form zone 2 cardio',
                  youtubeShortsQuery: 'stationary bike seat height proper form shorts',
                  name: 'Sepeda Statis / Elliptical Santai',
                  dosage: '30 mnt | Zona 2 (115–135 bpm)',
                  sets: 1,
                  restSeconds: 0,
                  holdSeconds: 1800,
                  timerLabel: 'Timer 30 Mnt',
                  svgId: 'stationary-bike',
                  muscles: ['Jantung (Z2)', 'Pemulihan Kaki'],
                  summary: 'Kayuhan santai 30 menit di Zona 2 untuk pemulihan menjelang lari Sabtu.',
                  howTo: [
                    'Kayuh sepeda statis atau gunakan elliptical pada intensitas santai.',
                    'Jaga detak jantung di kisaran 115–135 bpm (bisa bicara kalimat utuh).',
                  ],
                  aclNote: 'Nol benturan — bantu kaki siap untuk sesi Sabtu.',
                  trackWeight: false,
                },
              ],
            },
          ],
    };
  }

  if (dayOfWeek === 6) {
    // SABTU
    if (lrDay === 0) {
      // User chose Long Run on Sunday -> Saturday is active rest / prep
      const is5kWeekend = w.sunday.type === '5k';
      return {
        day: 6,
        week: w.week,
        isWeekendLongRunSlot: true,
        title: is5kWeekend ? 'Istirahat Total — Persiapan Tes 5 KM' : 'Istirahat Aktif / Persiapan Long Run',
        shortTitle: is5kWeekend ? 'Istirahat' : 'Rest Aktif',
        location: 'Bebas',
        duration: is5kWeekend ? 'Istirahat Penuh' : '15–20 Menit',
        zone: null,
        goal: is5kWeekend
          ? 'Simpan energi penuh untuk Tes 5 KM besok pagi.'
          : 'Long Run minggu ini dijadwalkan di hari Minggu — hari ini cukup istirahat aktif agar kaki segar.',
        banner: {
          type: 'sky',
          text: is5kWeekend
            ? 'Akhir bulan: jaga hidrasi dan tidur cukup untuk Tes 5 KM besok.'
            : 'Long Run dipilih di hari Minggu. Anda bisa memindahkannya kembali ke Sabtu lewat tombol di atas.',
        },
        sections: [
          {
            id: 'main',
            title: is5kWeekend ? 'Pemulihan Penuh' : 'Aktivitas Ringan',
            duration: is5kWeekend ? 'Sehari Penuh' : '15–20 Menit',
            items: [
              {
                id: 'sat_prep_rest',
                videoKey: 'easy_walk',
                youtubeQuery: 'proper walking posture cadence warmup',
                youtubeShortsQuery: 'brisk walking posture shorts',
                name: is5kWeekend ? 'Istirahat Total, Hidrasi & Tidur Cukup' : 'Jalan Santai & Peregangan Ringan',
                dosage: is5kWeekend ? 'Minum 2,5–3 L air + tidur 7–8 jam' : '15–20 mnt santai (opsional)',
                sets: 1,
                restSeconds: 0,
                holdSeconds: is5kWeekend ? 0 : 900,
                timerLabel: is5kWeekend ? null : 'Timer 15 Mnt',
                optional: !is5kWeekend,
                svgId: 'rest-walk',
                muscles: ['Pemulihan'],
                summary: is5kWeekend
                  ? 'Persiapkan perlengkapan lari dan tidur lebih awal.'
                  : 'Boleh istirahat penuh atau jalan santai + peregangan ringan.',
                howTo: [
                  'Jalan santai 15–20 menit di permukaan datar bila ingin tetap bergerak.',
                  'Lanjutkan peregangan betis & paha singkat, lalu minum air cukup.',
                  'Tidur 7–8 jam untuk persiapan Long Run besok pagi.',
                ],
                aclNote: 'Simpan tenaga agar Long Run besok terasa nyaman.',
                trackWeight: false,
              },
            ],
          },
        ],
      };
    }

    if (w.saturday.isRestDay) {
      return {
        day: 6,
        week: w.week,
        isWeekendLongRunSlot: true,
        title: w.saturday.isTotalRest ? 'Libur Total — Persiapan Tes Final 5 KM' : 'Libur Long Run — Jalan Santai Pemulihan',
        shortTitle: w.saturday.isTotalRest ? 'Libur Total' : 'Jalan Santai',
        location: 'Bebas',
        duration: w.saturday.isTotalRest ? 'Istirahat Penuh' : 'Maks 15 Menit',
        zone: null,
        goal: 'Memastikan kaki 100% segar dan simpan energi penuh untuk menghadapi Tes Lari 5 KM besok pagi.',
        banner: {
          type: 'amber',
          text: w.saturday.isTotalRest
            ? 'PERINGATAN TAPER: Jangan berlari maupun olahraga berat hari ini! Siapkan energi Tes Final 5 KM besok.'
            : `PERINGATAN AKHIR BULAN: JANGAN BERLARI hari ini (${w.phase}). Ganti dengan jalan santai maks 15 menit.`,
        },
        sections: [
          {
            id: 'main',
            title: 'Aktivitas Pemulihan',
            duration: w.saturday.isTotalRest ? 'Sehari Penuh' : '15 Menit',
            items: [
              {
                id: 'sat_rest',
                videoKey: 'easy_walk',
                youtubeQuery: 'proper walking posture cadence warmup',
                youtubeShortsQuery: 'brisk walking posture shorts',
                name: w.saturday.isTotalRest ? 'Istirahat Total, Hidrasi & Tidur Cukup' : 'Jalan Santai Pemulihan',
                dosage: w.saturday.isTotalRest ? 'Minum 2,5–3 L air + tidur 7–8 jam' : 'Maks 15 mnt santai (TIDAK lari)',
                sets: 1,
                restSeconds: 0,
                holdSeconds: w.saturday.isTotalRest ? 0 : 900,
                timerLabel: w.saturday.isTotalRest ? null : 'Timer 15 Mnt',
                svgId: 'rest-walk',
                muscles: ['Pemulihan Penuh'],
                summary: w.saturday.isTotalRest
                  ? 'Persiapkan sepatu, pakaian, dan tidur lebih awal untuk Tes Final 5 KM.'
                  : 'Cukup jalan kaki santai agar otot tetap hangat tanpa menimbulkan kelelahan.',
                howTo: w.saturday.isTotalRest
                  ? [
                      'Hindari aktivitas fisik berat atau berdiri terlalu lama.',
                      'Minum air putih minimal 2,5–3 liter sepanjang hari.',
                      'Makan karbohidrat & protein cukup malam ini dan tidur 7–8 jam.',
                    ]
                  : [
                      'Jalan santai maksimal 15 menit di permukaan datar.',
                      'Hindari godaan untuk joging atau sprint.',
                      'Lakukan peregangan ringan betis/paha bila perlu, lalu istirahat.',
                    ],
                aclNote: 'Kaki segar = risiko cedera jauh lebih rendah saat Tes 5 KM besok.',
                trackWeight: false,
              },
            ],
          },
        ],
      };
    }

    const totalRunMin = w.saturday.segments.reduce((acc, s) => acc + s.durationMin, 0);
    return {
      day: 6,
      week: w.week,
      isWeekendLongRunSlot: true,
      title: 'Long Run — Daya Tahan Aerobik',
      shortTitle: 'Long Run',
      location: 'Road Pagi / Treadmill Siang',
      duration: `${totalRunMin + 10} Menit`,
      zone: w.saturday.segments.length > 1 ? HR_ZONES[1] : HR_ZONES[0],
      goal: 'Membangun daya tahan jantung, pembuluh kapiler, dan efisiensi lari lewat durasi panjang yang santai & terkontrol.',
      banner: {
        type: 'sky',
        text: 'Aturan cuaca: Untuk Long Run road (jalan raya), mulai pagi 06.00–07.30 WIB agar bebas panas terik. Jika siang (11.00–14.00 WIB), lakukan di treadmill ber-AC.',
      },
      sections: [
        {
          id: 'warmup',
          title: 'Pemanasan',
          duration: '5 Menit',
          items: [
            {
              id: 'sat_warm',
              videoKey: 'easy_walk',
              youtubeQuery: 'proper walking posture cadence warmup',
              youtubeShortsQuery: 'brisk walking posture shorts',
              name: 'Jalan Cepat Pemanasan',
              dosage: '5 mnt jalan cepat',
              sets: 1,
              restSeconds: 0,
              holdSeconds: 300,
              timerLabel: 'Timer 5 Mnt',
              svgId: 'rest-walk',
              muscles: ['Sendi Lutut', 'Betis', 'Jantung'],
              summary: 'Jalan cepat 5 menit sebelum mulai berlari.',
              howTo: [
                'Berjalan cepat selama 5 menit sebelum mulai berlari.',
                'Fokus pada permukaan jalan yang rata dan lurus.',
              ],
              aclNote: 'Hindari jalan berlubang, miring, atau belokan tajam.',
              trackWeight: false,
            },
          ],
        },
        {
          id: 'main',
          title: 'Sesi Utama Long Run',
          duration: `${totalRunMin} Menit`,
          items: [
            {
              id: 'sat_run',
              videoKey: 'long_run',
              youtubeQuery: 'zone 2 long run proper pacing and form tips',
              youtubeShortsQuery: 'zone 2 long run pacing tips shorts',
              name: `Long Run Minggu ${w.week} (${totalRunMin} Menit)`,
              dosage: w.saturday.summary,
              sets: w.saturday.segments.length,
              setLabelPrefix: 'Bagian',
              restSeconds: 0,
              holdSeconds: totalRunMin * 60,
              timerLabel: `Timer ${totalRunMin} Mnt`,
              svgId: 'running-easy',
              segments: w.saturday.segments,
              muscles: ['Daya Tahan Aerobik', 'Kaki', 'Tendon'],
              summary: w.saturday.segments.map((s) => `${s.durationMin} mnt ${s.label} (${s.speed})`).join(' + '),
              howTo: [
                ...w.saturday.segments.map((s, idx) => `Bagian ${idx + 1}: ${s.durationMin} mnt ${s.label} — ${s.speed}. ${s.note}.`),
                'Jaga pace santai agar tidak menguras tenaga untuk sesi Norwegian 4×4 minggu berikutnya.',
              ],
              aclNote: 'Jika muncul nyeri ≥ 3/10, turunkan kecepatan atau pindah ke sepeda statis.',
              trackWeight: false,
            },
          ],
        },
        {
          id: 'cooldown',
          title: 'Pendinginan & Peregangan',
          duration: '5 Menit',
          items: [
            {
              id: 'sat_cool',
              videoKey: 'stretch_lower',
              youtubeQuery: 'post run calf quad hamstring stretch routine',
              youtubeShortsQuery: 'post run leg stretches shorts',
              name: 'Jalan Santai + Peregangan Betis & Paha',
              dosage: '5 mnt jalan santai + stretch singkat',
              sets: 1,
              restSeconds: 0,
              holdSeconds: 300,
              timerLabel: 'Timer 5 Mnt',
              svgId: 'stretching',
              muscles: ['Betis', 'Paha', 'Pemulihan HR'],
              summary: 'Jalan santai 5 menit lalu regangkan betis dan paha singkat.',
              howTo: [
                'Berjalan santai selama 5 menit setelah lari selesai.',
                'Tutup dengan peregangan betis dan paha depan/belakang ringan.',
              ],
              aclNote: null,
              trackWeight: false,
            },
          ],
        },
      ],
    };
  }

  // MINGGU (0)
  const is5k = w.sunday.type === '5k';
  if (lrDay === 0 && !is5k) {
    // User chose Long Run on Sunday (regular week)
    const totalRunMin = w.saturday.segments.reduce((acc, s) => acc + s.durationMin, 0);
    return {
      day: 0,
      week: w.week,
      isWeekendLongRunSlot: true,
      title: 'Long Run Minggu & Cek Pagi',
      shortTitle: 'Long Run',
      location: 'Road Pagi / Treadmill Siang',
      duration: `${totalRunMin + 20} Menit`,
      zone: w.saturday.segments.length > 1 ? HR_ZONES[1] : HR_ZONES[0],
      goal: 'Menjalankan Long Run akhir pekan sekaligus memantau progres mingguan Anda di pagi hari.',
      banner: {
        type: 'sky',
        text: 'Aturan cuaca: Untuk Long Run road (jalan raya), mulai pagi 06.00–07.30 WIB. Isi angka cek pagi di tab "Progres".',
      },
      sundayTestType: w.sunday.type,
      sections: [
        {
          id: 'warmup',
          title: 'Cek Wajib Pagi (Sebelum Sarapan)',
          duration: '10 Menit',
          items: [
            {
              id: 'sun_morning',
              videoKey: 'single_leg_balance',
              youtubeQuery: 'single leg balance test knee stability',
              youtubeShortsQuery: 'single leg balance test shorts',
              name: '4 Cek Wajib Minggu Pagi',
              dosage: 'Berat · Pinggang · Nadi Bangun · 1 Kaki Kiri',
              sets: 4,
              setLabelPrefix: 'Cek',
              restSeconds: 0,
              svgId: 'single-leg-balance',
              muscles: ['Monitoring Progres', 'Keseimbangan'],
              summary: 'Timbang badan, ukur pinggang sejajar pusar, catat Resting HR, dan tes 1 kaki kiri (target 60 dtk).',
              howTo: [
                '1. Berat Badan: timbang segera setelah bangun & buang air kecil.',
                '2. Lingkar Pinggang: ukur sejajar pusar dalam posisi rileks (tidak menahan napas).',
                '3. Detak Jantung Bangun Tidur: catat saat masih berbaring tenang di kasur.',
                '4. Tes Keseimbangan Lutut Kiri: nyalakan stopwatch di tab Progres (target ≥ 60 dtk).',
              ],
              aclNote: 'Bila lutut bengkak/hangat/goyang, catat Lampu Merah (M) dan tunda Long Run.',
              trackWeight: false,
            },
          ],
        },
        {
          id: 'main',
          title: `Sesi Utama Long Run (${totalRunMin} Menit)`,
          duration: `${totalRunMin + 5} Menit`,
          items: [
            {
              id: 'sat_warm',
              videoKey: 'easy_walk',
              youtubeQuery: 'proper walking posture cadence warmup',
              youtubeShortsQuery: 'brisk walking posture shorts',
              name: 'Jalan Cepat Pemanasan',
              dosage: '5 mnt jalan cepat',
              sets: 1,
              restSeconds: 0,
              holdSeconds: 300,
              timerLabel: 'Timer 5 Mnt',
              svgId: 'rest-walk',
              muscles: ['Sendi Lutut', 'Betis', 'Jantung'],
              summary: 'Jalan cepat 5 menit sebelum mulai Long Run.',
              howTo: [
                'Berjalan cepat selama 5 menit sebelum mulai berlari.',
                'Pastikan hidrasi cukup sebelum lari durasi panjang.',
              ],
              aclNote: 'Hindari jalan berlubang, miring, atau belokan tajam.',
              trackWeight: false,
            },
            {
              id: 'sat_run',
              videoKey: 'long_run',
              youtubeQuery: 'zone 2 long run proper pacing and form tips',
              youtubeShortsQuery: 'zone 2 long run pacing tips shorts',
              name: `Long Run Minggu ${w.week} (${totalRunMin} Menit)`,
              dosage: w.saturday.summary,
              sets: w.saturday.segments.length,
              setLabelPrefix: 'Bagian',
              restSeconds: 0,
              holdSeconds: totalRunMin * 60,
              timerLabel: `Timer ${totalRunMin} Mnt`,
              svgId: 'running-easy',
              segments: w.saturday.segments,
              muscles: ['Daya Tahan Aerobik', 'Kaki', 'Tendon'],
              summary: w.saturday.segments.map((s) => `${s.durationMin} mnt ${s.label} (${s.speed})`).join(' + '),
              howTo: [
                ...w.saturday.segments.map((s, idx) => `Bagian ${idx + 1}: ${s.durationMin} mnt ${s.label} — ${s.speed}. ${s.note}.`),
                'Opsional: 10 menit pertama di 7,0 km/j bisa sekalian dipakai memantau HR.',
              ],
              aclNote: 'Jika muncul nyeri ≥ 3/10, turunkan kecepatan atau pindah ke sepeda statis.',
              trackWeight: false,
            },
          ],
        },
        {
          id: 'cooldown',
          title: 'Pendinginan & Peregangan',
          duration: '5 Menit',
          items: [
            {
              id: 'sat_cool',
              videoKey: 'stretch_lower',
              youtubeQuery: 'post run calf quad hamstring stretch routine',
              youtubeShortsQuery: 'post run leg stretches shorts',
              name: 'Jalan Santai + Peregangan Betis & Paha',
              dosage: '5 mnt jalan santai + stretch singkat',
              sets: 1,
              restSeconds: 0,
              holdSeconds: 300,
              timerLabel: 'Timer 5 Mnt',
              svgId: 'stretching',
              muscles: ['Betis', 'Paha', 'Pemulihan HR'],
              summary: 'Jalan santai 5 menit lalu regangkan betis dan paha singkat.',
              howTo: [
                'Berjalan santai selama 5 menit setelah lari selesai.',
                'Tutup dengan peregangan betis dan paha depan/belakang ringan.',
              ],
              aclNote: null,
              trackWeight: false,
            },
          ],
        },
      ],
    };
  }

  return {
    day: 0,
    week: w.week,
    isWeekendLongRunSlot: true,
    title: is5k ? `${w.sunday.title} & Cek Progres` : 'Cek Progres Mingguan & Tes Napas',
    shortTitle: is5k ? 'TES 5 KM' : 'Cek & Tes 10m',
    location: is5k ? 'Road Pagi / Treadmill' : 'Rumah + Treadmill',
    duration: is5k ? '45–55 Menit' : '25–30 Menit',
    zone: is5k ? HR_ZONES[1] : null,
    goal: is5k
      ? `Pembuktian hasil bulan ke-${w.month}! Target waktu 5 km: ${w.sunday.target} menit.`
      : 'Memantau bukti nyata naiknya VO2max, turunnya lingkar pinggang, dan makin kokohnya lutut kiri.',
    banner: is5k
      ? { type: 'rose', text: `HARI TES 5 KM! Target: ${w.sunday.target}. Long Run diliburkan minggu ini. Pacing: stabil KM 1–3, naik di KM 4, gas di KM 5.` }
      : { type: 'emerald', text: 'Isi semua angka pagi & HRR langsung di tab "Progres" untuk melihat grafik kenaikan Anda.' },
    sundayTestType: w.sunday.type,
    sections: [
      {
        id: 'warmup',
        title: 'Cek Wajib Pagi (Sebelum Sarapan)',
        duration: '10 Menit',
        items: [
          {
            id: 'sun_morning',
            videoKey: 'single_leg_balance',
            youtubeQuery: 'single leg balance test knee stability',
            youtubeShortsQuery: 'single leg balance test shorts',
            name: '4 Cek Wajib Minggu Pagi',
            dosage: 'Berat · Pinggang · Nadi Bangun · 1 Kaki Kiri',
            sets: 4,
            setLabelPrefix: 'Cek',
            restSeconds: 0,
            svgId: 'single-leg-balance',
            muscles: ['Monitoring Progres', 'Keseimbangan'],
            summary: 'Timbang badan, ukur pinggang sejajar pusar, catat Resting HR, dan tes 1 kaki kiri (target 60 dtk).',
            howTo: [
              '1. Berat Badan: timbang segera setelah bangun & buang air kecil.',
              '2. Lingkar Pinggang: ukur sejajar pusar dalam posisi rileks (tidak menahan napas).',
              '3. Detak Jantung Bangun Tidur: catat saat masih berbaring tenang di kasur.',
              '4. Tes Keseimbangan Lutut Kiri: nyalakan stopwatch di tab Progres dan catat durasi stabil (target ≥ 60 dtk).',
            ],
            aclNote: 'Bila lutut bengkak/hangat/goyang, catat Lampu Merah (M) dan tunda tes lari.',
            trackWeight: false,
          },
        ],
      },
      {
        id: 'main',
        title: is5k ? 'Tes Lari 5 KM Akhir Bulan' : 'Tes Napas 10 Menit (7,0 km/j)',
        duration: is5k ? '30–40 Menit' : '11 Menit',
        items: is5k
          ? [
              {
                id: 'sun_5k',
                videoKey: 'pacing_5k',
                youtubeQuery: 'how to pace a 5k run strategy beginners',
                youtubeShortsQuery: '5k pacing strategy shorts',
                name: w.sunday.title,
                dosage: `Target: ${w.sunday.target} menit | Road 06.00–07.30 WIB`,
                sets: 1,
                restSeconds: 0,
                svgId: 'test-5k',
                muscles: ['VO2max', 'Kecepatan 5K', 'Mental'],
                summary: `Pemanasan 5 mnt jalan + 3–5 mnt joging + istirahat 2 mnt, lalu jalankan Tes 5 KM.`,
                howTo: [
                  'Hindari makan berat 2 jam sebelum lari, minum air putih cukup.',
                  'Pemanasan: 5 mnt jalan cepat + 3–5 mnt joging sangat pelan + istirahat 2 mnt.',
                  'Pacing: JANGAN terlalu kencang di KM 1! Stabil KM 1–3, naikkan sedikit di KM 4, habiskan tenaga di KM 5.',
                  'Pendinginan jalan santai 10 mnt, catat waktu tempuh di tab Progres, lalu istirahat total sisa hari.',
                ],
                aclNote: 'Segera hentikan tes jika muncul nyeri tajam ≥ 5/10 atau lutut terasa goyang.',
                trackWeight: false,
              },
            ]
          : [
              {
                id: 'sun_10min',
                videoKey: 'hrr_test',
                youtubeQuery: 'heart rate recovery 1 minute test treadmill VO2max',
                youtubeShortsQuery: 'heart rate recovery explained shorts',
                name: 'Tes Napas 10 Menit (Treadmill 7,0 km/j)',
                dosage: 'Incline 0% | 7,0 km/j | 10 mnt + 1 mnt HRR',
                sets: 1,
                restSeconds: 0,
                holdSeconds: 600,
                timerLabel: 'Timer 10 Mnt',
                svgId: 'running-easy',
                muscles: ['HR Menit 10', 'HRR 1 Menit (VO2max)'],
                summary: 'Catat HR tepat di menit ke-10 (A), berhenti diam 1 mnt, catat HR lagi (B). HRR = A − B.',
                howTo: [
                  'Naik ke treadmill, atur incline 0% dan kecepatan tetap persis 7,0 km/jam.',
                  'Joging pelan atau jalan cepat selama tepat 10 menit.',
                  'Tepat di akhir menit ke-10, catat detak jantung Anda (Angka A).',
                  'Hentikan treadmill, berdiri diam tegak selama tepat 1 menit, lalu catat HR lagi (Angka B).',
                  'Masukkan A & B ke Kalkulator HRR di tab Progres (makin besar selisih = makin fit!).',
                ],
                aclNote: 'Sangat aman untuk lutut kiri dan jadi bukti objektif kenaikan VO2max tiap minggu.',
                trackWeight: false,
              },
            ],
      },
    ],
  };
}

