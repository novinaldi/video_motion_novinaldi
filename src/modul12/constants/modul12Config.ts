export const MODUL12_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,

  // Batas maksimal video sesuai requirement: 2 menit (120 detik)
  maxTotalSeconds: 120,

  // Buffer 0.35 detik di akhir tiap scene agar suara narator tidak terpotong transisi
  audioBufferSeconds: 0.35,

  // Durasi overlap transisi modern pada <TransitionSeries> (22 frames ~ 0.37 detik)
  transitionDurationFrames: 22,

  // Pengaturan volume BGM & SFX agar alur cerita hidup namun suara narator tetap dominan
  bgmVolume: 0.11,
  bgmFadeInFrames: 90,
  bgmFadeOutFrames: 90,
  transitionSfxVolume: 0.28,
  actionSfxVolume: 0.28,

  // Asset paths (relatif terhadap public/)
  cartoonCutoutPath: "images/novinaldi_cutout.png",
  cartoonFallbackPath: "images/novinaldi.jfif",
  errorScreenshotPath: "images/modul12/eror_formdata.jpeg",
  // Opsional: jika ingin memutar video rekaman layar HP asli di dalam mockup Scene 4/5
  optionalDemoVideoPath: "video/modul12/demo_app.mp4",

  bgmPath: "audio/sfx/bgm.wav",
  sfx: {
    transition: "audio/sfx/transition.wav",
    typing: "audio/sfx/typing.wav",
    click: "audio/sfx/click.wav",
    pop: "audio/sfx/pop.wav",
    ding: "audio/sfx/ding.wav",
    shutter: "audio/sfx/shutter.wav",
  },

  colors: {
    bgTop: "#060B18",
    bgMid: "#0E172A",
    bgBottom: "#131F38",
    royalBlue: "#2563EB",
    royalBlueLight: "#60A5FA",
    cyan: "#06B6D4",
    cyanLight: "#38BDF8",
    emerald: "#10B981",
    emeraldLight: "#34D399",
    amber: "#F59E0B",
    amberLight: "#FBBF24",
    rose: "#F43F5E",
    roseLight: "#FB7185",
    indigo: "#6366F1",
    white: "#FFFFFF",
    textPrimary: "#F8FAFC",
    textSecondary: "#CBD5E1",
    textMuted: "#94A3B8",
  },
} as const;
