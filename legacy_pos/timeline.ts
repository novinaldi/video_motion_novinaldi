export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 3810, // 127 detik menyesuaikan total durasi 6 file voiceover asli
} as const;

export type SubtitleChunk = {
  id: string;
  sceneId: number;
  from: number; // global frame
  to: number; // global frame
  text: string;
  highlights: string[];
};

export type SceneDef = {
  id: number;
  title: string;
  from: number;
  duration: number;
};

// Durasi mengikuti panjang aktual scene1.wav .. scene6.wav (+0.3-0.4s jeda napas antar scene)
export const SCENES: SceneDef[] = [
  { id: 1, title: "Perkenalan & Hook", from: 0, duration: 668 }, // 22.27s (audio 21.90s)
  { id: 2, title: "Login Aman & Dashboard Kasir", from: 668, duration: 450 }, // 15.00s (audio 14.62s)
  { id: 3, title: "Manajemen Produk & Kartu Stok", from: 1118, duration: 817 }, // 27.23s (audio 26.89s)
  { id: 4, title: "Multi-Cabang & Transfer Stok", from: 1935, duration: 675 }, // 22.50s (audio 22.14s)
  { id: 5, title: "Neraca & Laporan Akuntansi", from: 2610, duration: 605 }, // 20.17s (audio 19.72s)
  { id: 6, title: "Call to Action", from: 3215, duration: 595 }, // 19.83s (audio 19.41s)
];

// Diselaraskan dengan titik jeda suara (speech pauses) pada rekaman scene1.wav..scene6.wav
export const SUBTITLES: SubtitleChunk[] = [
  // SCENE 1 (0 - 668)
  {
    id: "s1-1",
    sceneId: 1,
    from: 0,
    to: 82,
    text: "Halo, saya Novinaldi!",
    highlights: ["Novinaldi!"],
  },
  {
    id: "s1-2",
    sceneId: 1,
    from: 82,
    to: 215,
    text: "Buat teman-teman yang punya minimarket, toko kelontong, atau usaha grosiran,",
    highlights: ["minimarket,", "toko kelontong,", "usaha grosiran,"],
  },
  {
    id: "s1-3",
    sceneId: 1,
    from: 215,
    to: 382,
    text: "masih sering pusing nggak sih ngurusin stok barang yang selisih dan pembukuan yang berantakan?",
    highlights: ["stok barang", "selisih", "pembukuan", "berantakan?"],
  },
  {
    id: "s1-4",
    sceneId: 1,
    from: 382,
    to: 668,
    text: "Di video ini, saya mau kenalin solusi aplikasi POS atau kasir pintar yang fiturnya udah all-in-one banget buat bisnis kamu.",
    highlights: ["aplikasi POS", "kasir pintar", "all-in-one"],
  },

  // SCENE 2 (668 - 1118)
  {
    id: "s2-1",
    sceneId: 2,
    from: 668,
    to: 774,
    text: "Begitu masuk ke sistem yang sudah dilengkapi verifikasi keamanan,",
    highlights: ["verifikasi keamanan,"],
  },
  {
    id: "s2-2",
    sceneId: 2,
    from: 774,
    to: 870,
    text: "tampilannya itu bersih dan gampang banget dipakai.",
    highlights: ["bersih", "gampang banget"],
  },
  {
    id: "s2-3",
    sceneId: 2,
    from: 870,
    to: 1020,
    text: "Kasir bisa langsung pantau status sesi yang terbuka, jumlah uang di laci secara real-time,",
    highlights: ["status sesi", "uang di laci", "real-time,"],
  },
  {
    id: "s2-4",
    sceneId: 2,
    from: 1020,
    to: 1118,
    text: "sampai total transaksi harian tanpa bikin bingung.",
    highlights: ["total transaksi harian"],
  },

  // SCENE 3 (1118 - 1935)
  {
    id: "s3-1",
    sceneId: 3,
    from: 1118,
    to: 1365,
    text: "Aplikasi ini cocok banget buat segala jenis usaha, mulai dari toko ritel, minimarket, sampai grosiran.",
    highlights: ["toko ritel,", "minimarket,", "grosiran."],
  },
  {
    id: "s3-2",
    sceneId: 3,
    from: 1365,
    to: 1536,
    text: "Karena di menu Manajemen Produk ini, kamu bebas atur harga jual berbagai satuan—",
    highlights: ["Manajemen Produk", "harga jual", "berbagai satuan—"],
  },
  {
    id: "s3-3",
    sceneId: 3,
    from: 1536,
    to: 1694,
    text: "mau jual eceran, rentengan, atau kartonan semua bisa diatur dengan mudah.",
    highlights: ["eceran,", "rentengan,", "kartonan"],
  },
  {
    id: "s3-4",
    sceneId: 3,
    from: 1694,
    to: 1935,
    text: "Bahkan, ada fitur Kartu Stok yang mencatat riwayat keluar-masuk barang secara detail, persis kayak mutasi rekening koran!",
    highlights: ["Kartu Stok", "keluar-masuk barang", "mutasi rekening koran!"],
  },

  // SCENE 4 (1935 - 2610)
  {
    id: "s4-1",
    sceneId: 4,
    from: 1935,
    to: 2024,
    text: "Punya lebih dari satu toko? Tenang aja.",
    highlights: ["lebih dari satu toko?"],
  },
  {
    id: "s4-2",
    sceneId: 4,
    from: 2024,
    to: 2172,
    text: "Sistem ini sudah mendukung fitur multi-cabang yang bisa kamu pantau langsung dari akun Manajer.",
    highlights: ["multi-cabang", "akun Manajer."],
  },
  {
    id: "s4-3",
    sceneId: 4,
    from: 2172,
    to: 2358,
    text: "Kerennya lagi, kalau kamu mau kirim atau transfer stok barang antar cabang, semuanya bisa diproses lewat sistem,",
    highlights: ["transfer stok barang", "antar cabang,"],
  },
  {
    id: "s4-4",
    sceneId: 4,
    from: 2358,
    to: 2483,
    text: "dan nilainya otomatis langsung tercatat di dalam neraca keuangan masing-masing cabang.",
    highlights: ["otomatis", "neraca keuangan"],
  },
  {
    id: "s4-5",
    sceneId: 4,
    from: 2483,
    to: 2610,
    text: "Jadi nggak ada lagi cerita barang nyasar atau hitungan modal yang rancu!",
    highlights: ["barang nyasar", "hitungan modal"],
  },

  // SCENE 5 (2610 - 3215)
  {
    id: "s5-1",
    sceneId: 5,
    from: 2610,
    to: 2700,
    text: "Urusan akuntansi juga beres otomatis.",
    highlights: ["akuntansi", "beres otomatis."],
  },
  {
    id: "s5-2",
    sceneId: 5,
    from: 2700,
    to: 2948,
    text: "Di menu Laporan dan Analitik, kamu tinggal klik buat lihat Neraca Keuangan mulai dari aset, kewajiban, sampai ekuitas.",
    highlights: ["Laporan dan Analitik,", "Neraca Keuangan", "aset,", "kewajiban,", "ekuitas."],
  },
  {
    id: "s5-3",
    sceneId: 5,
    from: 2948,
    to: 3064,
    text: "Laporan Laba Rugi, Arus Kas, Buku Besar,",
    highlights: ["Laba Rugi,", "Arus Kas,", "Buku Besar,"],
  },
  {
    id: "s5-4",
    sceneId: 5,
    from: 3064,
    to: 3215,
    text: "sampai pencatatan biaya operasional harian dan mutasi kas juga sudah tersedia lengkap.",
    highlights: ["biaya operasional harian", "mutasi kas"],
  },

  // SCENE 6 (3215 - 3810)
  {
    id: "s6-1",
    sceneId: 6,
    from: 3215,
    to: 3275,
    text: "Penasaran pengen coba langsung?",
    highlights: ["coba langsung?"],
  },
  {
    id: "s6-2",
    sceneId: 6,
    from: 3275,
    to: 3425,
    text: "Yuk, akses link demonya sekarang di minimarket.novinaldi.my.id",
    highlights: ["minimarket.novinaldi.my.id"],
  },
  {
    id: "s6-3",
    sceneId: 6,
    from: 3425,
    to: 3655,
    text: "atau langsung aja ngobrol sama saya, Novinaldi, via WhatsApp di 0852-7280-5760.",
    highlights: ["Novinaldi,", "WhatsApp", "0852-7280-5760."],
  },
  {
    id: "s6-4",
    sceneId: 6,
    from: 3655,
    to: 3810,
    text: "Saatnya bikin kelola toko jadi lebih rapi, praktis, dan untung maksimal!",
    highlights: ["rapi,", "praktis,", "untung maksimal!"],
  },
];
