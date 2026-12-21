export type Modul12Mood =
  | "intro-blue"
  | "backend-cyan"
  | "fix-amber"
  | "demo-emerald"
  | "demo-indigo"
  | "outro-gold";

export interface Modul12SceneDef {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  narration: string;
  highlights: string[];
  fallbackDurationSeconds: number;
  accentHex: string;
  mood: Modul12Mood;
}

export const MODUL12_SCENES: Modul12SceneDef[] = [
  {
    id: 1,
    tag: "PRAKTIKUM MOBILE 2 • MODUL 12",
    title: "Profil Interaktif & Upload WebP",
    subtitle: "Menghidupkan Layar Profil dengan Laravel 13 & Expo",
    narration:
      "Halo, saya Novinaldi. Kita lanjutkan belajar kita mengenai React Native Expo kembali. Di Modul 12 ini, layar Profil yang sebelumnya cuma baca-saja, akan kita hidupkan penuh: bisa update data diri, ganti kata sandi aman, sampai upload foto kamera dan galeri dengan konversi WebP otomatis.",
    highlights: [
      "Novinaldi",
      "React",
      "Native",
      "Expo",
      "Modul",
      "12",
      "Profil",
      "update",
      "kata",
      "sandi",
      "upload",
      "foto",
      "WebP",
    ],
    fallbackDurationSeconds: 16.5,
    accentHex: "#38BDF8",
    mood: "intro-blue",
  },
  {
    id: 2,
    tag: "BACKEND LARAVEL 13 • PHP GD",
    title: "Validasi MIME 5 MB & Konversi WebP",
    subtitle: "ProfilePhotoService + 3 Endpoint Aman Sanctum",
    narration:
      "Di sisi backend Laravel 13, kita aktifkan storage link dan buat ProfilePhotoService. Server memvalidasi MIME gambar ketat maksimal lima megabyte, lalu PHP GD otomatis meng-crop persegi, resize lima ratus dua belas piksel, dan mengonversinya ke WebP. Foto lima megabyte menyusut jadi belasan kilobyte, dan foto lama otomatis terhapus.",
    highlights: [
      "Laravel",
      "13",
      "storage",
      "ProfilePhotoService",
      "MIME",
      "PHP",
      "GD",
      "WebP",
      "kilobyte",
      "terhapus",
    ],
    fallbackDurationSeconds: 19.0,
    accentHex: "#06B6D4",
    mood: "backend-cyan",
  },
  {
    id: 3,
    tag: "MOBILE EXPO SDK 58+ • FORMDATA FIX",
    title: "ImagePicker & Solusi FormDataPart",
    subtitle: "Upload Multipart Stabil di Android, iOS & Web",
    narration:
      "Di React Native Expo, kita pasang expo-image-picker untuk akses kamera dan galeri. Nah, khusus Expo SDK terbaru, format objek file lama bakal memicu error Unsupported FormDataPart. Solusinya cukup pakai kelas File dari expo-file-system, kirim via FormData tanpa menulis header Content-Type manual, langsung tembus tanpa bug.",
    highlights: [
      "expo-image-picker",
      "kamera",
      "galeri",
      "Expo",
      "SDK",
      "Unsupported",
      "FormDataPart",
      "File",
      "expo-file-system",
      "FormData",
    ],
    fallbackDurationSeconds: 19.0,
    accentHex: "#FBBF24",
    mood: "fix-amber",
  },
  {
    id: 4,
    tag: "DEMO APLIKASI • UPDATE PROFIL",
    title: "Update Data & Auto-Sync Beranda",
    subtitle: "NovinaldiApp: profil.tsx → home.tsx via useFocusEffect",
    narration:
      "Sekarang kita lihat langsung aplikasi NovinaldiApp saat berjalan. Saat kita ubah nama dan nomor HP lalu tekan Simpan Perubahan Profil, data langsung diperbarui di MySQL dan AsyncStorage. Begitu pindah ke tab Beranda, berkat useFocusEffect, nama terbaru langsung tampil instan tanpa restart aplikasi.",
    highlights: [
      "NovinaldiApp",
      "nama",
      "HP",
      "Simpan",
      "MySQL",
      "AsyncStorage",
      "Beranda",
      "useFocusEffect",
      "instan",
    ],
    fallbackDurationSeconds: 18.5,
    accentHex: "#34D399",
    mood: "demo-emerald",
  },
  {
    id: 5,
    tag: "DEMO APLIKASI • SANDI & FOTO WEBP",
    title: "Ganti Sandi & Upload Foto Langsung",
    subtitle: "Verifikasi Hash Password & Avatar WebP Ringan",
    narration:
      "Lanjut ke tab Ganti Sandi, server memverifikasi kata sandi lama sebelum menyimpan yang baru agar akun tetap aman. Lalu saat kita tekan Kamera atau Galeri dan pilih foto, dalam sekejap server mengonversinya jadi WebP ringan dan foto profil langsung tampil tajam di layar HP.",
    highlights: [
      "Ganti",
      "Sandi",
      "memverifikasi",
      "aman",
      "Kamera",
      "Galeri",
      "WebP",
      "ringan",
      "tajam",
    ],
    fallbackDurationSeconds: 20.0,
    accentHex: "#60A5FA",
    mood: "demo-indigo",
  },
  {
    id: 6,
    tag: "CHECKLIST PRAKTIKUM",
    title: "Siap Praktik & Eksplorasi Modul 12",
    subtitle: "3 Pengaturan Wajib Sebelum Uji Coba End-to-End",
    narration:
      "Sebelum praktik, pastikan tiga hal: storage link aktif, batas upload php ini minimal delapan megabyte, dan pakai expo-file-system untuk FormData. Selamat mempraktikkan Modul 12, terus eksplorasi, dan sampai jumpa di modul berikutnya!",
    highlights: [
      "storage",
      "link",
      "upload",
      "php",
      "delapan",
      "megabyte",
      "expo-file-system",
      "FormData",
      "Modul",
      "12",
    ],
    fallbackDurationSeconds: 15.0,
    accentHex: "#FBBF24",
    mood: "outro-gold",
  },
];
