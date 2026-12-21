export interface SeniorDevSceneDef {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  narration: string;
  highlights: string[];
  fallbackDurationSeconds: number;
  accentHex: string;
  mood: "warm-night" | "midnight-focus" | "crimson-debug" | "ai-bright" | "golden-outro";
}

export const SENIOR_DEV_SCENES: SeniorDevSceneDef[] = [
  {
    id: 1,
    tag: "CERITA SENIOR DEVELOPER",
    title: "Bapak-Bapak di Dunia Coding",
    subtitle: "Refleksi Perjalanan Panjang Sebelum & Sesudah Era AI",
    narration:
      "Halo, saya Novinaldi, boleh cerita-cerita dulu ya? Sebagai bapak-bapak yang sudah lama hidup di dunia coding, kadang saya suka senyum sendiri kalau ingat perjuangan zaman dulu.",
    highlights: [
      "Novinaldi",
      "cerita-cerita",
      "bapak-bapak",
      "dunia",
      "coding",
      "perjuangan",
    ],
    fallbackDurationSeconds: 12.0,
    accentHex: "#FBBF24",
    mood: "warm-night",
  },
  {
    id: 2,
    tag: "ERA SEBELUM AI",
    title: "Keluarga, Laptop & Deadline Malam",
    subtitle: "Membagi Peran Sebagai Ayah dan Software Engineer",
    narration:
      "Dulu, ngoding setelah menikah dan punya anak—apalagi sebelum ada AI—rasanya benar-benar penuh drama. Siang fokus kerja dan urus keluarga, malam baru bisa buka laptop saat anak-anak sudah tidur, demi mengejar deadline proyek yang menumpuk.",
    highlights: [
      "menikah",
      "anak",
      "AI",
      "drama",
      "keluarga",
      "laptop",
      "tidur",
      "deadline",
    ],
    fallbackDurationSeconds: 16.1,
    accentHex: "#F59E0B",
    mood: "midnight-focus",
  },
  {
    id: 3,
    tag: "SEMINAR & WORKSHOP",
    title: "Berjam-Jam Meracik Materi",
    subtitle: "Dari Puluhan Tab Browser Hingga Slide Presentasi Rapi",
    narration:
      "Belum lagi kalau tiba-tiba diundang jadi pembicara seminar atau workshop. Cari materinya harus ke sana kemari—buka puluhan tab, baca dokumentasi tebal, menyusun slide dari nol. Butuh berjam-jam hanya supaya materinya rapi dan enak dipahami peserta.",
    highlights: [
      "pembicara",
      "seminar",
      "workshop",
      "puluhan",
      "tab",
      "dokumentasi",
      "slide",
      "berjam-jam",
    ],
    fallbackDurationSeconds: 15.0,
    accentHex: "#38BDF8",
    mood: "midnight-focus",
  },
  {
    id: 4,
    tag: "DRAMA DEBUGGING",
    title: "Begadang Berburu Satu Bug",
    subtitle: "Satu Baris Kecil, Berjam-Jam & Dua Gelas Kopi",
    narration:
      "Yang paling menguras tenaga? Nyari bug atau error di sebuah kodingan. Terkadang cuma gara-gara satu baris konfigurasi atau logika kecil, kita harus begadang berjam-jam, bolak-balik forum, sampai kopi habis dua gelas baru ketemu solusinya.",
    highlights: [
      "bug",
      "error",
      "kodingan",
      "konfigurasi",
      "begadang",
      "berjam-jam",
      "kopi",
      "solusinya",
    ],
    fallbackDurationSeconds: 15.7,
    accentHex: "#F87171",
    mood: "crimson-debug",
  },
  {
    id: 5,
    tag: "HADIRNYA ERA AI",
    title: "AI Sebagai Co-Pilot Senior Dev",
    subtitle: "Mempercepat Eksekusi, Memperkuat Jam Terbang",
    narration:
      "Sekarang, hadirnya AI benar-benar mengubah cara kerja kita. Merangkum referensi materi jauh lebih cepat, mencari akar error bisa dalam hitungan menit. Tapi ingat, AI bukan pengganti pengalaman—AI adalah asisten yang memperkuat jam terbang seorang senior developer.",
    highlights: [
      "AI",
      "mengubah",
      "cepat",
      "menit",
      "pengalaman",
      "asisten",
      "jam",
      "terbang",
      "senior",
      "developer",
    ],
    fallbackDurationSeconds: 17.3,
    accentHex: "#34D399",
    mood: "ai-bright",
  },
  {
    id: 6,
    tag: "PESAN PENUTUP",
    title: "Produktif Tanpa Kehilangan Keluarga",
    subtitle: "Tetap Semangat & Terus Bertumbuh Bersama Teknologi",
    narration:
      "Dengan teknologi hari ini, kita bisa tetap produktif, terus berbagi ilmu, tanpa kehilangan waktu berharga bersama keluarga. Buat sesama bapak-bapak pejuang kode, tetap semangat dan terus bertumbuh. Sampai jumpa di cerita berikutnya!",
    highlights: [
      "produktif",
      "berbagi",
      "ilmu",
      "keluarga",
      "bapak-bapak",
      "pejuang",
      "kode",
      "semangat",
      "bertumbuh",
    ],
    fallbackDurationSeconds: 15.1,
    accentHex: "#FBBF24",
    mood: "golden-outro",
  },
];
