import { SiakadPose, ThreeSceneVariant } from "./siakadSecurityConfig";

export interface SiakadSceneDefinition {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  pose: SiakadPose;
  threeVariant: ThreeSceneVariant;
  accentHex: string;
  fallbackDurationSeconds: number;
  narration: string;
  highlightKeywords: string[];
  bullets: string[];
}

export const SIAKAD_SECURITY_SCENES: SiakadSceneDefinition[] = [
  {
    id: 1,
    badge: "ARSITEKTUR & KEAMANAN SIAKAD",
    title: "SIAKAD Kampus Modern Berbasis Laravel 13",
    subtitle: "Operasional Akademik Lengkap + Pertahanan Keamanan Berlapis",
    pose: "greeting",
    threeVariant: "shield",
    accentHex: "#FBBF24",
    fallbackDurationSeconds: 11.5,
    narration:
      "Halo, saya Novinaldi. Kali ini saya akan mempresentasikan sistem SIAKAD modern berbasis Laravel 13 yang saya bangun—bukan hanya lengkap untuk operasional akademik kampus, tapi juga dirancang dengan sistem keamanan berlapis.",
    highlightKeywords: ["Novinaldi", "SIAKAD", "Laravel", "13", "keamanan", "berlapis"],
    bullets: [
      "Laravel 13 + Inertia React",
      "Multi-Role: Staff, Dosen & Mahasiswa",
      "Defense-in-Depth Architecture",
    ],
  },
  {
    id: 2,
    badge: "LAPIS 01 • ANTI-BOT EDGE GUARD",
    title: "Anti-Bot Security Checkpoint (Proof-of-Work)",
    subtitle: "Menahan Bot & Scraper Sebelum Menyentuh Database Sesi",
    pose: "explaining",
    threeVariant: "pow",
    accentHex: "#F59E0B",
    fallbackDurationSeconds: 14.5,
    narration:
      "Begitu portal diakses, pengunjung langsung disambut Anti-Bot Security Checkpoint. Sistem ini memverifikasi keaslian browser secara otomatis lewat tantangan kriptografi Proof-of-Work dan cookie bertanda tangan HMAC, sehingga bot dan scraper langsung tertahan sebelum menyentuh database server.",
    highlightKeywords: ["Anti-Bot", "Checkpoint", "Proof-of-Work", "HMAC", "bot", "database"],
    bullets: [
      "SHA-256 Proof-of-Work Challenge",
      "Signed Cookie HMAC-SHA256 + Anti-Replay",
      "Sliding Renewal 12 Jam untuk Pengguna Asli",
    ],
  },
  {
    id: 3,
    badge: "LAPIS 02 • GERBANG AUTENTIKASI",
    title: "Multi-Guard, CAPTCHA & Smart Rate Limiter",
    subtitle: "Aman Saat KRS Serentak, Tangguh Hadapi Brute-Force",
    pose: "explaining",
    threeVariant: "lock",
    accentHex: "#EA580C",
    fallbackDurationSeconds: 16.0,
    narration:
      "Di gerbang login, akses dipisahkan lewat arsitektur Multi-Guard untuk Staf, Dosen, dan Mahasiswa. Setiap login dilindungi Visual CAPTCHA sekali pakai, Rate Limiter pintar yang tetap nyaman meski ratusan mahasiswa mengisi KRS serentak lewat satu Wi-Fi kampus, serta penguncian otomatis jika salah sandi tiga kali berturut-turut.",
    highlightKeywords: ["Multi-Guard", "CAPTCHA", "Rate", "Limiter", "Wi-Fi", "tiga", "kali"],
    bullets: [
      "Isolasi Guard Staff, Dosen & Mahasiswa",
      "Visual CAPTCHA 5 Huruf Anti-Replay",
      "3-Strike Lockout & NAT-Friendly Throttle",
    ],
  },
  {
    id: 4,
    badge: "EKOSISTEM KAMPUS & PDDIKTI",
    title: "Modul Lengkap & Integrasi NeoFeeder PDDIKTI",
    subtitle: "KRS, KHS, Keuangan, Wisuda hingga Pelaporan Resmi Kemendikbud",
    pose: "demo",
    threeVariant: "bridge",
    accentHex: "#10B981",
    fallbackDurationSeconds: 14.5,
    narration:
      "Setelah masuk ke dalam sistem, seluruh kebutuhan kampus terintegrasi rapi—mulai dari KRS, nilai, presensi, keuangan, wisuda, hingga sinkronisasi langsung ke NeoFeeder PDDIKTI. Seluruh pertukaran data dilindungi OWASP Security Headers dan sesi terenkripsi tanpa menghambat kecepatan kerja admin.",
    highlightKeywords: ["NeoFeeder", "PDDIKTI", "KRS", "keuangan", "wisuda", "OWASP"],
    bullets: [
      "KRS, Penilaian, Presensi QR & Wisuda",
      "Direct Sync ke NeoFeeder PDDIKTI",
      "OWASP Headers (HSTS, X-Frame, Nosniff)",
    ],
  },
  {
    id: 5,
    badge: "LAPIS 03 • KONTROL SESI & AUDIT",
    title: "Pemantauan Sesi Real-Time & Audit Trail",
    subtitle: "Deteksi Perangkat Asing & Revoke Akses dalam Satu Klik",
    pose: "explaining",
    threeVariant: "sessions",
    accentHex: "#F59E0B",
    fallbackDurationSeconds: 13.0,
    narration:
      "Keamanan juga berlanjut di dalam akun. Pengguna dan admin dapat memantau seluruh perangkat yang sedang login secara real-time, memutus sesi dari perangkat lain dalam satu klik, dan setiap aktivitas penting tercatat lengkap di Audit Trail sistem.",
    highlightKeywords: ["perangkat", "real-time", "memutus", "sesi", "Audit", "Trail"],
    bullets: [
      "Log Sesi Aktif per Perangkat & Browser",
      "Force-Logout / Revoke Perangkat Lain",
      "Rekam Jejak Audit Trail Aktivitas User",
    ],
  },
  {
    id: 6,
    badge: "LAPIS 04 • KEABSAHAN DOKUMEN",
    title: "Verifikasi QR Code Terenkripsi KTM & KHS",
    subtitle: "Cegah Pemalsuan Dokumen Akademik dengan Enkripsi Laravel",
    pose: "demo",
    threeVariant: "qr",
    accentHex: "#10B981",
    fallbackDurationSeconds: 11.5,
    narration:
      "Tidak hanya itu, dokumen akademik seperti Kartu Tanda Mahasiswa dan Kartu Hasil Studi sudah dilengkapi QR Code berenkripsi tinggi. Siapa pun dapat memverifikasi keasliannya secara publik tanpa risiko pemalsuan data.",
    highlightKeywords: ["QR", "Code", "berenkripsi", "Kartu", "Tanda", "Mahasiswa"],
    bullets: [
      "Token QR Terenkripsi AES-256 Laravel Crypt",
      "Halaman Cek Keaslian Publik KTM & KHS",
      "Dilindungi Checkpoint & Rate Limiter",
    ],
  },
  {
    id: 7,
    badge: "SIAP HADIR UNTUK KAMPUS ANDA",
    title: "Bangun SIAKAD Aman & Profesional Sekarang",
    subtitle: "Konsultasi & Demo Sistem Bersama Novinaldi",
    pose: "promo",
    threeVariant: "promo",
    accentHex: "#FBBF24",
    fallbackDurationSeconds: 13.0,
    narration:
      "Dengan kombinasi fitur akademik lengkap dan pertahanan keamanan berlapis, data kampus Anda jauh lebih tenang dan terlindungi. Bagi Bapak/Ibu yang kampusnya membutuhkan SIAKAD Kampus seperti ini, yuk langsung kontak saya. Terima kasih, sampai jumpa di proyek kampus Anda!",
    highlightKeywords: ["SIAKAD", "Kampus", "kontak", "saya", "terlindungi"],
    bullets: [
      "Custom Branding & Kurikulum Kampus",
      "Siap Integrasi NeoFeeder PDDIKTI",
      "WA : 085272805760",
    ],
  },
];
