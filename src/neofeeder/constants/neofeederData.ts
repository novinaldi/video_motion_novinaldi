export interface NeoFeederWordTiming {
  index: number;
  word: string;
  startMs: number;
  endMs: number;
}

export interface NeoFeederSubtitleEntry {
  id: number;
  hasAudio: boolean;
  audioFileName: string;
  durationSeconds: number;
  narration: string;
  words: NeoFeederWordTiming[];
}

export type PaperMood =
  | "warm-craft"
  | "teal-vault"
  | "blueprint-docker"
  | "coral-alert"
  | "emerald-live"
  | "golden-craft";

export interface NeoFeederSceneDef {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  narration: string;
  highlights: string[];
  fallbackDurationSeconds: number;
  accentHex: string;
  paperColors: [string, string, string, string]; // 4 lapisan kertas belakang->depan
  mood: PaperMood;
}

export const NEOFEEDER_SCENES: NeoFeederSceneDef[] = [
  {
    id: 1,
    tag: "STORY UPDATE NEO FEEDER",
    title: "Update Patch v4.0.0",
    subtitle: "Pengalaman Nyata di Server Linux Docker",
    narration:
      "Halo, saya Novinaldi! Baru saja saya mengalami langsung serunya update patch terbaru Neo Feeder versi 4.0.0 di server Linux Docker. Ternyata, ada beberapa jebakan penting yang wajib teman-teman operator kampus tahu sebelum mulai eksekusi!",
    highlights: [
      "Novinaldi",
      "patch",
      "Neo",
      "Feeder",
      "4.0.0",
      "Linux",
      "Docker",
      "jebakan",
    ],
    fallbackDurationSeconds: 15.0,
    accentHex: "#D98218",
    paperColors: ["#E7D8BE", "#1B617A", "#247C98", "#FBF7EE"],
    mood: "warm-craft",
  },
  {
    id: 2,
    tag: "JEBAKAN PERTAMA & BACKUP",
    title: "Cek Paket & Backup 3-Lapis",
    subtitle: "Jangan Salah Ekstrak Sebelum Migrasi Skema",
    narration:
      "Jebakan pertama: hati-hati saat unduh file patch! Jangan langsung ekstrak, karena paket standar sering kali hanya berisi server Windows, bukan binary Linux Docker. Lalu karena versi 4.0.0 merombak struktur database, wajib lakukan backup tiga lapis dulu: file aplikasi, Docker image, dan cold backup PostgreSQL, supaya kapan pun butuh rollback tinggal hitungan detik!",
    highlights: [
      "patch",
      "Windows",
      "Linux",
      "Docker",
      "database",
      "backup",
      "tiga",
      "lapis",
      "PostgreSQL",
      "rollback",
    ],
    fallbackDurationSeconds: 20.5,
    accentHex: "#145369",
    paperColors: ["#D2E6EC", "#98C5D4", "#E9A825", "#FBF7EE"],
    mood: "teal-vault",
  },
  {
    id: 3,
    tag: "DOCKER & MIGRASI DATA",
    title: "Konfigurasi & Skema Baru",
    subtitle: "Penyelarasan Container & Pemicu Update Data",
    narration:
      "Begitu paket Docker yang tepat terpasang, cek juga konfigurasi container seperti working directory, host PostgreSQL, dan tipe instalasi Docker. Saat muncul status DATA_UPDATE_IN_PROGRESS, jangan panik—versi 4.0.0 memang menunggu pemicu resmi migrasi skema database sampai tuntas bersih.",
    highlights: [
      "Docker",
      "container",
      "working",
      "directory",
      "PostgreSQL",
      "DATA_UPDATE_IN_PROGRESS",
      "migrasi",
      "skema",
    ],
    fallbackDurationSeconds: 16.5,
    accentHex: "#1E7898",
    paperColors: ["#1C2E4A", "#26476E", "#336B93", "#F4F8FB"],
    mood: "blueprint-docker",
  },
  {
    id: 4,
    tag: "PLOT TWIST TAK TERDUGA",
    title: "Tahun Ajaran Kosong & Offline",
    subtitle: "Jebakan Build Awal yang Mengarah ke Server DEV",
    narration:
      "Nah, ini plot twist-nya! Halaman login sudah tampil segar versi terbaru, tapi kok dropdown Tahun Ajaran kosong, dan di Dashboard status server pusat malah tidak terhubung? Setelah dibedah jaringan DNS-nya, ketemu biang keroknya: build patch Docker rilis awal ternyata masih mengarah ke server DEV, sehingga terus timeout!",
    highlights: [
      "plot",
      "twist-nya",
      "Tahun",
      "Ajaran",
      "kosong",
      "tidak",
      "terhubung",
      "DNS-nya",
      "DEV",
      "timeout",
    ],
    fallbackDurationSeconds: 19.0,
    accentHex: "#D94E3E",
    paperColors: ["#242F44", "#3B425C", "#C84B3C", "#FCF4F2"],
    mood: "coral-alert",
  },
  {
    id: 5,
    tag: "SOLUSI ELEGAN & VERIFIED",
    title: "Build Resmi Mode LIVE!",
    subtitle: "Ganti Binary Linux Terbaru, Seketika Terhubung",
    narration:
      "Solusinya ternyata elegan! Cek ulang folder resmi PATCH DOCKER PDDikti dan ambil binary server-linux build terbaru yang sudah mode LIVE. Cukup ganti binary-nya dan restart container—seketika status berubah menjadi 200 online verified, Tahun Ajaran langsung muncul dalam nol koma nol tiga detik, dan sinkronisasi tembus mulus!",
    highlights: [
      "PATCH",
      "DOCKER",
      "server-linux",
      "LIVE",
      "200",
      "online",
      "verified",
      "Tahun",
      "Ajaran",
      "sinkronisasi",
    ],
    fallbackDurationSeconds: 18.5,
    accentHex: "#108A5C",
    paperColors: ["#C8EBDC", "#75C9A8", "#149062", "#F4FBF8"],
    mood: "emerald-live",
  },
  {
    id: 6,
    tag: "3 CHECKLIST EMAS",
    title: "Siap Update Tanpa Drama",
    subtitle: "Ringkasan Langkah Aman Sebelum Sinkronisasi",
    narration:
      "Jadi, ingat tiga aturan emas sebelum update Neo Feeder 4.0.0: backup tiga lapis, pastikan pakai build Linux terbaru mode LIVE, dan verifikasi koneksi pusat sebelum sinkronisasi SIAKAD. Semoga cerita ini menyelamatkan malam teman-teman operator kampus. Sampai jumpa di cerita berikutnya!",
    highlights: [
      "tiga",
      "aturan",
      "emas",
      "backup",
      "build",
      "Linux",
      "LIVE",
      "SIAKAD",
      "operator",
    ],
    fallbackDurationSeconds: 16.5,
    accentHex: "#C97A10",
    paperColors: ["#EADBC0", "#DFB36B", "#1E6F88", "#FBF7EE"],
    mood: "golden-craft",
  },
];
