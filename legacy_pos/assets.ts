import { staticFile } from "remotion";

/**
 * Daftar file gambar dan audio di dalam folder `public/`
 */
export const IMAGES = {
  login: staticFile("Screenshot_8.png"), // Halaman Login Wawa Mart & Verifikasi Keamanan
  product: staticFile("Screenshot_9.png"), // Halaman Manajemen Produk
  report: staticFile("Screenshot_10.png"), // Halaman Laporan & Analitik & Operasional Harian
  dashboard: staticFile("Screenshot_11.png"), // Dashboard Kasir & Sesi Terbuka
};

export const AUDIO = {
  backsound: {
    src: staticFile("backsound.mp3"),
    volume: 0.15,
    available: true,
  },
};

export const VOICEOVER_AVAILABLE = true;
export const VOICEOVER_VOLUME = 1.0;
export const voiceoverScene = (n: number) => staticFile(`scene${n}.wav`);
