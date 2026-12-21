export type CbtSfxType = "pop" | "click" | "ding" | "alert" | "typing";

export interface CbtCallout {
  label: string;
  x: number; // % from left (0-100)
  y: number; // % from top (0-100)
  w: number; // % width
  h: number; // % height
  color: string;
  startFrame: number;
  endFrame: number;
  sfx?: CbtSfxType;
}

export interface CbtCameraKeyframe {
  frame: number;
  scale: number; // 1.0 = fit, 1.35 = zoomed
  focusX: number; // % 0-100
  focusY: number; // % 0-100
}

export interface CbtCursorStep {
  frame: number;
  x: number; // % 0-100
  y: number; // % 0-100
  click?: boolean;
}

export interface CbtSfxEvent {
  frame: number;
  type: CbtSfxType;
  volume?: number;
}

export interface CbtSceneConfig {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  accentColor: "cyan" | "gold" | "emerald" | "crimson" | "amber";
  url: string;
  screenshot?: string;
  isOutro?: boolean;
  shakeAtFrame?: number;
  highlights: string[];
  cameraKeyframes: CbtCameraKeyframe[];
  cursorKeyframes: CbtCursorStep[];
  callouts: CbtCallout[];
  sfxEvents: CbtSfxEvent[];
}

export const CBT_SCENES_DATA: CbtSceneConfig[] = [
  {
    id: 1,
    badge: "BAGIAN 01 • PENGENALAN & MENU CBT",
    title: "CBT & Virtual Coding Lab",
    subtitle: "Terintegrasi Penuh di Menu Dosen SIAKAD",
    accentColor: "cyan",
    url: "https://siakad.jayanusa.ac.id/dosen/cbt/bank-soal",
    screenshot: "images/Screenshot_1.png",
    highlights: ["Novinaldi", "SIAKAD", "CBT", "Virtual", "Coding", "Lab", "Bank", "Soal", "Riwayat"],
    cameraKeyframes: [
      { frame: 0, scale: 1.02, focusX: 50, focusY: 50 },
      { frame: 240, scale: 1.24, focusX: 4, focusY: 74 },
      { frame: 520, scale: 1.18, focusX: 65, focusY: 48 },
      { frame: 900, scale: 1.04, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 180, x: 45, y: 50 },
      { frame: 260, x: 11, y: 69, click: true },
      { frame: 410, x: 11, y: 77, click: true },
      { frame: 600, x: 58, y: 68 },
      { frame: 740, x: 86, y: 40, click: true },
    ],
    callouts: [
      {
        label: "Menu CBT Terpusat",
        x: 1,
        y: 65,
        w: 17,
        h: 24,
        color: "#38BDF8",
        startFrame: 220,
        endFrame: 520,
        sfx: "pop",
      },
      {
        label: "Statistik Bank Soal & Coding",
        x: 21,
        y: 62,
        w: 75,
        h: 16,
        color: "#FBBF24",
        startFrame: 540,
        endFrame: 860,
        sfx: "ding",
      },
    ],
    sfxEvents: [
      { frame: 20, type: "ding", volume: 0.45 },
      { frame: 260, type: "click", volume: 0.6 },
      { frame: 410, type: "click", volume: 0.6 },
      { frame: 740, type: "click", volume: 0.6 },
    ],
  },
  {
    id: 2,
    badge: "BAGIAN 02 • PEMBUATAN BANK SOAL",
    title: "Kamus Bank Soal Terstruktur",
    subtitle: "Terhubung Langsung ke Mata Kuliah & Kelas Gabungan",
    accentColor: "gold",
    url: "https://siakad.jayanusa.ac.id/dosen/cbt/bank-soal",
    screenshot: "images/Screenshot_2.png",
    highlights: ["Bank", "Soal", "mata", "kuliah", "kelas", "gabungan", "multi-prodi"],
    cameraKeyframes: [
      { frame: 0, scale: 1.02, focusX: 50, focusY: 50 },
      { frame: 160, scale: 1.24, focusX: 52, focusY: 34 },
      { frame: 360, scale: 1.26, focusX: 52, focusY: 54 },
      { frame: 580, scale: 1.08, focusX: 52, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 90, x: 35, y: 31, click: true },
      { frame: 240, x: 52, y: 48, click: true },
      { frame: 430, x: 78, y: 85, click: true },
    ],
    callouts: [
      {
        label: "Kaitkan ke MK & Kelas Gabungan",
        x: 12,
        y: 39,
        w: 78,
        h: 16,
        color: "#FBBF24",
        startFrame: 210,
        endFrame: 500,
        sfx: "pop",
      },
    ],
    sfxEvents: [
      { frame: 18, type: "pop", volume: 0.5 },
      { frame: 90, type: "click", volume: 0.6 },
      { frame: 240, type: "click", volume: 0.6 },
      { frame: 430, type: "ding", volume: 0.5 },
    ],
  },
  {
    id: 3,
    badge: "BAGIAN 03 • SIMULASI & KELOLA SOAL",
    title: "Simulasi Mahasiswa & Ekspor",
    subtitle: "Uji Coba Mandiri Sebelum Ujian Dilaksanakan",
    accentColor: "emerald",
    url: "https://siakad.jayanusa.ac.id/dosen/cbt/bank-soal/12",
    screenshot: "images/Screenshot_3.png",
    highlights: ["Simulasi", "Mahasiswa", "bobot", "poin", "ekspor", "impor", "massal"],
    cameraKeyframes: [
      { frame: 0, scale: 1.06, focusX: 50, focusY: 50 },
      { frame: 160, scale: 1.35, focusX: 58, focusY: 34 },
      { frame: 380, scale: 1.28, focusX: 55, focusY: 58 },
      { frame: 580, scale: 1.1, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 100, x: 46, y: 29, click: true },
      { frame: 250, x: 61, y: 29 },
      { frame: 340, x: 74, y: 29, click: true },
      { frame: 470, x: 86, y: 55 },
    ],
    callouts: [
      {
        label: "Mode Simulasi & Impor/Ekspor",
        x: 37,
        y: 20,
        w: 60,
        h: 18,
        color: "#34D399",
        startFrame: 90,
        endFrame: 360,
        sfx: "ding",
      },
      {
        label: "Total Bobot Poin Terukur",
        x: 76,
        y: 48,
        w: 20,
        h: 13,
        color: "#FBBF24",
        startFrame: 380,
        endFrame: 580,
        sfx: "pop",
      },
    ],
    sfxEvents: [
      { frame: 100, type: "click", volume: 0.6 },
      { frame: 340, type: "click", volume: 0.6 },
    ],
  },
  {
    id: 4,
    badge: "BAGIAN 04 • MULTITIPE PERTANYAAN",
    title: "PG, Essay & Virtual Coding",
    subtitle: "Tiga Format Evaluasi Modern dalam Satu Platform",
    accentColor: "cyan",
    url: "https://siakad.jayanusa.ac.id/dosen/cbt/bank-soal/12",
    screenshot: "images/Screenshot_4.png",
    highlights: ["tiga", "Pilihan", "Ganda", "Essay", "Virtual", "Coding"],
    cameraKeyframes: [
      { frame: 0, scale: 1.05, focusX: 50, focusY: 45 },
      { frame: 150, scale: 1.32, focusX: 25, focusY: 26 },
      { frame: 280, scale: 1.32, focusX: 52, focusY: 26 },
      { frame: 410, scale: 1.32, focusX: 80, focusY: 26 },
      { frame: 550, scale: 1.08, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 130, x: 18, y: 23, click: true },
      { frame: 260, x: 50, y: 23, click: true },
      { frame: 390, x: 82, y: 23, click: true },
      { frame: 510, x: 45, y: 45 },
    ],
    callouts: [
      {
        label: "Pilihan Ganda • Essay • Virtual Coding",
        x: 1,
        y: 18,
        w: 98,
        h: 11,
        color: "#38BDF8",
        startFrame: 120,
        endFrame: 480,
        sfx: "pop",
      },
    ],
    sfxEvents: [
      { frame: 130, type: "click", volume: 0.6 },
      { frame: 260, type: "click", volume: 0.6 },
      { frame: 390, type: "ding", volume: 0.55 },
    ],
  },
  {
    id: 5,
    badge: "BAGIAN 05 • IMPORT SOAL OTOMATIS",
    title: "Ekstraksi Word, Excel & AI",
    subtitle: "Unggah Berkas atau Quick Paste Langsung Jadi Soal",
    accentColor: "emerald",
    url: "https://siakad.jayanusa.ac.id/dosen/cbt/bank-soal/12",
    screenshot: "images/Screenshot_5.png",
    highlights: ["Word", "Excel", "Quick", "Paste", "AI", "Prompt", "otomatis"],
    cameraKeyframes: [
      { frame: 0, scale: 1.05, focusX: 50, focusY: 48 },
      { frame: 160, scale: 1.30, focusX: 35, focusY: 24 },
      { frame: 380, scale: 1.24, focusX: 50, focusY: 75 },
      { frame: 600, scale: 1.08, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 110, x: 12, y: 19, click: true },
      { frame: 200, x: 29, y: 19, click: true },
      { frame: 290, x: 47, y: 19, click: true },
      { frame: 450, x: 50, y: 48, click: true },
    ],
    callouts: [
      {
        label: "Word (.docx) • AI Prompt • Excel (.xlsx)",
        x: 2,
        y: 13,
        w: 55,
        h: 13,
        color: "#34D399",
        startFrame: 100,
        endFrame: 370,
        sfx: "pop",
      },
      {
        label: "Format Standar PG, Essay & Coding",
        x: 3,
        y: 70,
        w: 92,
        h: 18,
        color: "#FBBF24",
        startFrame: 390,
        endFrame: 620,
        sfx: "ding",
      },
    ],
    sfxEvents: [
      { frame: 110, type: "click", volume: 0.55 },
      { frame: 200, type: "click", volume: 0.55 },
      { frame: 290, type: "click", volume: 0.55 },
      { frame: 450, type: "pop", volume: 0.55 },
    ],
  },
  {
    id: 6,
    badge: "BAGIAN 06 • SESI UJIAN & TUGAS LAB",
    title: "Manajemen Sesi Real-Time",
    subtitle: "Pantau Praktikum, Kuis, UTS & UAS Secara Langsung",
    accentColor: "cyan",
    url: "https://siakad.jayanusa.ac.id/dosen/cbt/sesi-ujian",
    screenshot: "images/Screenshot_6.png",
    highlights: ["Sesi", "Ujian", "Tugas", "Lab", "real-time", "kartu", "tabel"],
    cameraKeyframes: [
      { frame: 0, scale: 1.06, focusX: 50, focusY: 50 },
      { frame: 180, scale: 1.32, focusX: 48, focusY: 52 },
      { frame: 420, scale: 1.32, focusX: 78, focusY: 78 },
      { frame: 650, scale: 1.1, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 140, x: 35, y: 52 },
      { frame: 320, x: 64, y: 80, click: true },
      { frame: 480, x: 86, y: 80, click: true },
    ],
    callouts: [
      {
        label: "Monitoring Sesi Aktif & Tugas Lab",
        x: 4,
        y: 37,
        w: 92,
        h: 30,
        color: "#38BDF8",
        startFrame: 120,
        endFrame: 400,
        sfx: "pop",
      },
      {
        label: "Mode Grid / Tabel & Buat Sesi",
        x: 52,
        y: 72,
        w: 45,
        h: 17,
        color: "#34D399",
        startFrame: 420,
        endFrame: 680,
        sfx: "ding",
      },
    ],
    sfxEvents: [
      { frame: 320, type: "click", volume: 0.6 },
      { frame: 480, type: "click", volume: 0.6 },
    ],
  },
  {
    id: 7,
    badge: "BAGIAN 07 • JADWAL & KELAS GABUNGAN",
    title: "Validasi Waktu & Kelas Gabungan",
    subtitle: "Dukungan Penuh Multi-Prodi & Antar-Institusi STMIK/AMIK",
    accentColor: "amber",
    url: "https://siakad.jayanusa.ac.id/dosen/cbt/sesi-ujian",
    screenshot: "images/Screenshot_7.png",
    highlights: ["jadwal", "durasi", "validasi", "otomatis", "kelas", "gabungan", "antar-institusi"],
    cameraKeyframes: [
      { frame: 0, scale: 1.05, focusX: 50, focusY: 45 },
      { frame: 150, scale: 1.30, focusX: 40, focusY: 24 },
      { frame: 360, scale: 1.28, focusX: 48, focusY: 82 },
      { frame: 580, scale: 1.08, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 120, x: 35, y: 21, click: true },
      { frame: 280, x: 75, y: 39, click: true },
      { frame: 440, x: 19, y: 85, click: true },
    ],
    callouts: [
      {
        label: "Kelas Gabungan Antar-Institusi",
        x: 1,
        y: 16,
        w: 97,
        h: 12,
        color: "#FBBF24",
        startFrame: 100,
        endFrame: 330,
        sfx: "pop",
      },
      {
        label: "Validasi Rentang Jadwal & Preset Durasi",
        x: 1,
        y: 66,
        w: 97,
        h: 31,
        color: "#34D399",
        startFrame: 340,
        endFrame: 610,
        sfx: "ding",
      },
    ],
    sfxEvents: [
      { frame: 120, type: "click", volume: 0.6 },
      { frame: 280, type: "click", volume: 0.6 },
      { frame: 440, type: "click", volume: 0.6 },
    ],
  },
  {
    id: 8,
    badge: "BAGIAN 08 • TOKEN OTP & PROCTORING",
    title: "Token OTP & Anti-Cheating",
    subtitle: "Acak Soal/Opsi & Pengawasan Layar Ketat Tanpa Celah",
    accentColor: "crimson",
    url: "https://siakad.jayanusa.ac.id/dosen/cbt/sesi-ujian",
    screenshot: "images/Screenshot_8.png",
    highlights: ["Token", "OTP", "acak", "proctoring", "pindah", "tab", "layar", "penuh"],
    cameraKeyframes: [
      { frame: 0, scale: 1.02, focusX: 50, focusY: 50 },
      { frame: 130, scale: 1.22, focusX: 82, focusY: 32 },
      { frame: 320, scale: 1.22, focusX: 78, focusY: 68 },
      { frame: 520, scale: 1.04, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 100, x: 94, y: 33, click: true },
      { frame: 240, x: 20, y: 55, click: true },
      { frame: 380, x: 65, y: 71, click: true },
    ],
    callouts: [
      {
        label: "Token OTP Acak (FH4GHA)",
        x: 2,
        y: 23,
        w: 96,
        h: 21,
        color: "#FBBF24",
        startFrame: 80,
        endFrame: 290,
        sfx: "ding",
      },
      {
        label: "Anti-Cheating: 0x Toleransi Pelanggaran",
        x: 50,
        y: 47,
        w: 48,
        h: 34,
        color: "#EF4444",
        startFrame: 300,
        endFrame: 560,
        sfx: "alert",
      },
    ],
    sfxEvents: [
      { frame: 100, type: "click", volume: 0.6 },
      { frame: 240, type: "click", volume: 0.55 },
      { frame: 380, type: "click", volume: 0.6 },
    ],
  },
  {
    id: 9,
    badge: "BAGIAN 09 • PORTAL CBT MAHASISWA",
    title: "Deteksi Sesi Aktif Otomatis",
    subtitle: "Notifikasi Langsung di Dashboard Mahasiswa",
    accentColor: "emerald",
    url: "https://siakad.jayanusa.ac.id/mahasiswa/cbt",
    screenshot: "images/Screenshot_9.png",
    highlights: ["mahasiswa", "mendeteksi", "otomatis", "status", "live", "masuk"],
    cameraKeyframes: [
      { frame: 0, scale: 1.02, focusX: 50, focusY: 50 },
      { frame: 150, scale: 1.24, focusX: 4, focusY: 42 },
      { frame: 360, scale: 1.2, focusX: 68, focusY: 46 },
      { frame: 580, scale: 1.04, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 120, x: 10, y: 40, click: true },
      { frame: 320, x: 87, y: 41, click: true },
      { frame: 480, x: 30, y: 74 },
    ],
    callouts: [
      {
        label: "Badge Notifikasi Ujian Aktif",
        x: 1,
        y: 35,
        w: 17,
        h: 10,
        color: "#EF4444",
        startFrame: 90,
        endFrame: 290,
        sfx: "ding",
      },
      {
        label: "1 Sesi Sedang Live & Siap Dikerjakan",
        x: 26,
        y: 23,
        w: 71,
        h: 39,
        color: "#10B981",
        startFrame: 300,
        endFrame: 610,
        sfx: "pop",
      },
    ],
    sfxEvents: [
      { frame: 120, type: "click", volume: 0.6 },
      { frame: 320, type: "click", volume: 0.6 },
    ],
  },
  {
    id: 10,
    badge: "BAGIAN 10 • RUANG UJIAN VIRTUAL CODING",
    title: "Virtual Code Editor Profesional",
    subtitle: "Syntax Highlighting, Auto-Save & Proteksi Layar Penuh",
    accentColor: "cyan",
    url: "https://siakad.jayanusa.ac.id/mahasiswa/cbt/ruang-ujian",
    screenshot: "images/Screenshot_10.png",
    highlights: ["praktik", "Virtual", "Code", "Editor", "template", "simpan", "otomatis", "waktu", "mundur"],
    cameraKeyframes: [
      { frame: 0, scale: 1.02, focusX: 50, focusY: 50 },
      { frame: 160, scale: 1.2, focusX: 25, focusY: 60 },
      { frame: 380, scale: 1.24, focusX: 88, focusY: 28 },
      { frame: 540, scale: 1.04, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 120, x: 28, y: 63, click: true },
      { frame: 310, x: 66, y: 34, click: true },
      { frame: 450, x: 80, y: 5 },
    ],
    callouts: [
      {
        label: "Editor Koding TypeScript / React Native",
        x: 2,
        y: 38,
        w: 70,
        h: 48,
        color: "#38BDF8",
        startFrame: 100,
        endFrame: 360,
        sfx: "typing",
      },
      {
        label: "Timer Real-Time & Proteksi Fullscreen",
        x: 74,
        y: 1,
        w: 24,
        h: 52,
        color: "#34D399",
        startFrame: 370,
        endFrame: 560,
        sfx: "pop",
      },
    ],
    sfxEvents: [
      { frame: 120, type: "click", volume: 0.55 },
      { frame: 160, type: "typing", volume: 0.55 },
      { frame: 310, type: "click", volume: 0.55 },
    ],
  },
  {
    id: 11,
    badge: "BAGIAN 11 • AKSI ANTI-CURANG OTOMATIS",
    title: "Auto-Submit Pelanggaran Layar",
    subtitle: "Integritas Ujian Terjaga dengan Penghentian Instan",
    accentColor: "crimson",
    url: "https://siakad.jayanusa.ac.id/mahasiswa/cbt/ruang-ujian",
    screenshot: "images/Screenshot_11.png",
    shakeAtFrame: 115,
    highlights: ["layar", "penuh", "berpindah", "tab", "menghentikan", "mengumpulkan", "otomatis", "integritas"],
    cameraKeyframes: [
      { frame: 0, scale: 1.02, focusX: 50, focusY: 50 },
      { frame: 130, scale: 1.38, focusX: 50, focusY: 50 },
      { frame: 480, scale: 1.28, focusX: 50, focusY: 50 },
      { frame: 720, scale: 1.12, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [
      { frame: 260, x: 50, y: 61, click: true },
    ],
    callouts: [
      {
        label: "Pelanggaran Terdeteksi • Auto-Submit Aktif!",
        x: 29,
        y: 31,
        w: 42,
        h: 37,
        color: "#EF4444",
        startFrame: 110,
        endFrame: 680,
        sfx: "alert",
      },
    ],
    sfxEvents: [
      { frame: 115, type: "alert", volume: 0.65 },
      { frame: 260, type: "click", volume: 0.6 },
    ],
  },
  {
    id: 12,
    badge: "BAGIAN 12 • KESIMPULAN & TRANSFORMASI DIGITAL",
    title: "SIAKAD Terpadu Jayanusa",
    subtitle: "Evaluasi Akademik Modern, Aman, Objektif & Efisien",
    accentColor: "gold",
    url: "https://siakad.jayanusa.ac.id",
    isOutro: true,
    highlights: ["CBT", "Virtual", "Coding", "SIAKAD", "modern", "aman", "objektif", "efisien", "Terpadu!"],
    cameraKeyframes: [
      { frame: 0, scale: 1.0, focusX: 50, focusY: 50 },
    ],
    cursorKeyframes: [],
    callouts: [],
    sfxEvents: [
      { frame: 25, type: "ding", volume: 0.5 },
      { frame: 150, type: "pop", volume: 0.5 },
      { frame: 270, type: "pop", volume: 0.5 },
      { frame: 390, type: "pop", volume: 0.5 },
      { frame: 600, type: "ding", volume: 0.55 },
    ],
  },
];
