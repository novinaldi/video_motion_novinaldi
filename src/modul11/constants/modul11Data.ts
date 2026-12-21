export type Modul11Accent = "blue" | "indigo" | "rose" | "emerald" | "amber";

export interface Modul11PartMeta {
  id: number;
  topicPill: string;
  headline: string;
  subline: string;
  narration: string;
  highlights: string[];
  fallbackDurationSeconds: number;
  accent: Modul11Accent;
}

export const MODUL11_PARTS: Modul11PartMeta[] = [
  {
    id: 1,
    topicPill: "MODUL 11 • APLIKASI MOBILE 2",
    headline: "Dari Form Statis ke Backend Asli",
    subline: "Integrasi Expo React Native dengan Laravel 13 & MySQL",
    narration:
      "Halo, saya Novinaldi, kita belajar kembali di Praktikum Aplikasi Mobile 2! Di Modul 11 ini, kita akan mengubah form login yang tadinya cuma tampilan statis, menjadi aplikasi beneran yang terhubung ke backend Laravel 13 dan database MySQL.",
    highlights: [
      "Novinaldi,",
      "Mobile",
      "Modul",
      "11",
      "statis,",
      "beneran",
      "Laravel",
      "13",
      "MySQL.",
    ],
    fallbackDurationSeconds: 13.5,
    accent: "blue",
  },
  {
    id: 2,
    topicPill: "ARSITEKTUR PROYEK & ALUR DATA",
    headline: "Pisah Folder & Layer API",
    subline: "Mobile (Node/Expo) sejajar dengan Backend (PHP/Laravel)",
    narration:
      "Pertama, proyek mobile Expo dan backend Laravel 13 kita pisahkan sejajar agar paket Node dan PHP tidak bertabrakan. Alurnya rapi: layar UI memanggil layer API terpisah, dikirim lewat fetch ke Laravel Sanctum, lalu divalidasi ke MySQL.",
    highlights: [
      "Expo",
      "Laravel",
      "13",
      "sejajar",
      "UI",
      "API",
      "fetch",
      "Sanctum,",
      "MySQL.",
    ],
    fallbackDurationSeconds: 13.5,
    accent: "indigo",
  },
  {
    id: 3,
    topicPill: "SETUP BACKEND LARAVEL 13",
    headline: "Migrasi users, Fillable & MySQL",
    subline: "Menambah kolom no_hp & foto sebelum php artisan migrate",
    narration:
      "Di sisi backend, kita instal Laravel 13 dengan PHP 8.3 ke atas. Sebelum migrasi, tambahkan kolom nomor HP dan foto pada tabel users, daftarkan di atribut Fillable pada Model User, lalu arahkan file env ke database MySQL.",
    highlights: [
      "Laravel",
      "13",
      "PHP",
      "8.3",
      "HP",
      "foto",
      "users,",
      "Fillable",
      "env",
      "MySQL.",
    ],
    fallbackDurationSeconds: 13.5,
    accent: "rose",
  },
  {
    id: 4,
    topicPill: "SANCTUM TOKEN & SERVER LAN",
    headline: "Bearer Token & Host 0.0.0.0",
    subline: "Autentikasi mobile via AuthController dan jaringan Wi-Fi",
    narration:
      "Karena aplikasi mobile tidak memakai session cookie browser, kita pasang Laravel Sanctum lewat php artisan install api untuk menerbitkan Bearer Token. Buat AuthController, atur rute terproteksi, dan nyalakan server dengan host 0.0.0.0 agar bisa diakses HP lewat Wi-Fi.",
    highlights: [
      "Sanctum",
      "install",
      "api",
      "Bearer",
      "Token.",
      "AuthController,",
      "0.0.0.0",
      "Wi-Fi.",
    ],
    fallbackDurationSeconds: 14.5,
    accent: "amber",
  },
  {
    id: 5,
    topicPill: "INTEGRASI LAYER REACT NATIVE",
    headline: "fetch() Native & AsyncStorage",
    subline: "0 KB library tambahan, kode bersih dan sesi permanen",
    narration:
      "Di sisi React Native Expo, kita tidak perlu menginstal Axios karena cukup memakai fetch bawaan Hermes yang super ringan. Pusat alamat IP kita taruh di config api, perintah fetch di authService, dan token login disimpan permanen memakai AsyncStorage.",
    highlights: [
      "Expo,",
      "fetch",
      "Hermes",
      "config",
      "api,",
      "authService,",
      "AsyncStorage.",
    ],
    fallbackDurationSeconds: 14.0,
    accent: "blue",
  },
  {
    id: 6,
    topicPill: "SIMULASI RUN • REGISTRASI AKUN",
    headline: "Daftar Akun ke Tabel users",
    subline: "Payload JSON dikirim via fetch() langsung masuk MySQL",
    narration:
      "Sekarang kita lihat alur aplikasinya saat berjalan. Saat mahasiswa mengisi nama, email, nomor HP, dan kata sandi lalu menekan Daftar Akun, aplikasi mengirim payload JSON ke Laravel, dan data langsung tersimpan ke tabel users di MySQL.",
    highlights: [
      "nama,",
      "email,",
      "HP,",
      "Daftar",
      "Akun,",
      "JSON",
      "Laravel,",
      "users",
      "MySQL.",
    ],
    fallbackDurationSeconds: 14.0,
    accent: "emerald",
  },
  {
    id: 7,
    topicPill: "SIMULASI RUN • LOGIN & AUTO-LOGIN",
    headline: "Token Sanctum & Cek Sesi Otomatis",
    subline: "Tutup lalu buka ulang aplikasi tanpa perlu login ulang",
    narration:
      "Berikutnya saat Login, Laravel Sanctum memverifikasi akun dan menerbitkan token baru yang langsung disimpan ke AsyncStorage. Hasilnya, nama dan email tampil di Beranda, dan jika aplikasi ditutup lalu dibuka kembali, pengguna otomatis masuk tanpa login ulang.",
    highlights: [
      "Login,",
      "Sanctum",
      "token",
      "AsyncStorage.",
      "Beranda,",
      "otomatis",
      "masuk",
    ],
    fallbackDurationSeconds: 14.5,
    accent: "blue",
  },
  {
    id: 8,
    topicPill: "SIMULASI RUN • LOGOUT & TIPS",
    headline: "Hapus Token & Selamat Praktikum",
    subline: "Cek IP Wi-Fi dan Fillable agar integrasi berjalan lancar",
    narration:
      "Terakhir, di tab Profil pengguna bisa melihat data lengkap lalu menekan Keluar dari Akun agar token otomatis terhapus di server dan di HP. Ingat selalu cek IP Wi-Fi dan atribut Fillable saat mencoba. Selamat mempraktikkan Modul 11!",
    highlights: [
      "Profil",
      "Keluar",
      "Akun",
      "token",
      "terhapus",
      "Wi-Fi",
      "Fillable",
      "Modul",
      "11!",
    ],
    fallbackDurationSeconds: 14.0,
    accent: "indigo",
  },
];
