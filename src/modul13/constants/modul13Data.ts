export type Modul13Pose = "greeting" | "explaining" | "demo" | "success";

export interface Modul13SceneDef {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  narration: string;
  highlights: string[];
  fallbackDurationSeconds: number;
  accentHex: string;
  accentShade: string;
  pose: Modul13Pose;
  /** Palet 3D studio Algrafika: [bgTop, bgBottom, orb1, orb2] */
  stageColors: [string, string, string, string];
  isDarkStage?: boolean;
}

export const MODUL13_SCENES: Modul13SceneDef[] = [
  {
    id: 1,
    tag: "APLIKASI MOBILE 2 • MODUL 13",
    title: "Selamat Tinggal DUMMY_PRODUK!",
    subtitle: "4 Tabel MySQL Laravel 13 + Katalog & WebP di Expo",
    narration:
      "Halo, saya Novinaldi! Di Modul 13 Praktikum Aplikasi Mobile 2 ini, kita tinggalkan data dummy dan bangun fitur manajemen produk nyata: empat tabel MySQL ternormalisasi di Laravel 13, stok terpisah, hingga gambar WebP super ringan di Expo.",
    highlights: [
      "Novinaldi",
      "Modul",
      "13",
      "dummy",
      "produk",
      "MySQL",
      "Laravel",
      "stok",
      "terpisah",
      "WebP",
      "Expo",
    ],
    fallbackDurationSeconds: 15.5,
    accentHex: "#2563EB",
    accentShade: "#1D4ED8",
    pose: "greeting",
    stageColors: ["#F0F7FF", "#DBEAFE", "#93C5FD", "#A5F3FC"],
  },
  {
    id: 2,
    tag: "ARSITEKTUR DATABASE • LARAVEL 13",
    title: "4 Tabel Ternormalisasi & Relasi",
    subtitle: "kategori, satuan, produk (Master) & stok_produk (1:1)",
    narration:
      "Arsitektur datanya dibagi menjadi empat tabel berbahasa Indonesia: kategori, satuan, produk sebagai master, dan stok produk berelasi satu banding satu. Kita pakai restrictOnDelete agar referensi aman, dan wajib menulis protected table di setiap Model Eloquent.",
    highlights: [
      "empat",
      "tabel",
      "kategori",
      "satuan",
      "produk",
      "stok",
      "restrictOnDelete",
      "protected",
      "table",
      "Eloquent",
    ],
    fallbackDurationSeconds: 19.0,
    accentHex: "#0284C7",
    accentShade: "#0369A1",
    pose: "explaining",
    stageColors: ["#ECFDF5", "#E0F2FE", "#67E8F9", "#6EE7B7"],
  },
  {
    id: 3,
    tag: "REST API & GAMBAR WEBP",
    title: "GambarProdukService & Trik _method=PUT",
    subtitle: "Resize 600px WebP Kilat + 15 Rute Aman auth:sanctum",
    narration:
      "Di backend Laravel, GambarProdukService otomatis mengecilkan foto kamera ke enam ratus piksel dan mengonversinya jadi WebP puluhan kilobyte. Rute produk referensi wajib di atas parameter ID, dan saat edit gambar lewat FormData, kita kirim POST dengan field underscore method PUT.",
    highlights: [
      "GambarProdukService",
      "enam",
      "ratus",
      "piksel",
      "WebP",
      "kilobyte",
      "referensi",
      "FormData",
      "POST",
      "PUT",
    ],
    fallbackDurationSeconds: 19.5,
    accentHex: "#0F172A",
    accentShade: "#38BDF8",
    pose: "explaining",
    stageColors: ["#0B132B", "#1E293B", "#0EA5E9", "#6366F1"],
    isDarkStage: true,
  },
  {
    id: 4,
    tag: "EXPO SDK 58+ • KATALOG NYATA",
    title: "Katalog Produk Modern di Expo",
    subtitle: "produkService.ts (File API) & produk.tsx Interaktif",
    narration:
      "Masuk ke React Native Expo, layer produkService memakai kelas File dari expo-file-system agar upload stabil di SDK terbaru. Layar katalog produk langsung hidup dengan kartu KPI, search bar real-time, chip filter kategori, badge stok dinamis, dan tombol tambah melayang.",
    highlights: [
      "Expo",
      "produkService",
      "File",
      "expo-file-system",
      "katalog",
      "KPI",
      "search",
      "filter",
      "kategori",
      "stok",
    ],
    fallbackDurationSeconds: 19.0,
    accentHex: "#059669",
    accentShade: "#047857",
    pose: "demo",
    stageColors: ["#F0FDF4", "#CCFBF1", "#6EE7B7", "#5EEAD4"],
  },
  {
    id: 5,
    tag: "FORM CERDAS & GEMBOK STOK",
    title: "Quick-Add Modal & Stok Read-Only",
    subtitle: "produk-form.tsx: Mode Tambah vs Mode Edit Terkunci",
    narration:
      "Satu layar produk form menangani dua mode cerdas. Saat tambah baru, input stok awal otomatis mengisi stok sekarang, ditambah popup Quick-Add kategori dan satuan langsung di tempat. Saat mode edit, data stok tampil terkunci read-only demi menjaga akurasi riwayat transaksi.",
    highlights: [
      "produk",
      "form",
      "stok",
      "awal",
      "sekarang",
      "Quick-Add",
      "kategori",
      "satuan",
      "terkunci",
      "read-only",
    ],
    fallbackDurationSeconds: 19.5,
    accentHex: "#D97706",
    accentShade: "#B45309",
    pose: "demo",
    stageColors: ["#FFFBEB", "#FEF3C7", "#FCD34D", "#FDBA74"],
  },
  {
    id: 6,
    tag: "UJI END-TO-END • TUGAS & DOWNLOAD MODUL",
    title: "Siap Praktik & Download Modul 13!",
    subtitle: "Checklist 0 Error • Tugas Pelanggan & Supplier • Link di Caption",
    narration:
      "Setelah uji end-to-end dan pastikan nol error di TypeScript maupun Expo Lint, lanjutkan tantangan tugas mandiri: bangun master data pelanggan dan supplier beserta pintasan di Beranda. Nah, kalau teman-teman ingin modul lengkapnya, yuk silakan di-download — linknya sudah saya cantumkan di caption video ini. Selamat berkarya, dan sampai jumpa di modul berikutnya!",
    highlights: [
      "end-to-end",
      "TypeScript",
      "Expo",
      "Lint",
      "tugas",
      "mandiri",
      "pelanggan",
      "supplier",
      "Beranda",
      "modul",
      "lengkapnya",
      "download",
      "linknya",
      "caption",
    ],
    fallbackDurationSeconds: 23.3,
    accentHex: "#4F46E5",
    accentShade: "#4338CA",
    pose: "success",
    stageColors: ["#EEF2FF", "#E0E7FF", "#818CF8", "#F472B6"],
  },
];
