export const SENIOR_DEV_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,

  // Buffer 0.45 detik (27 frames) di tiap akhir scene agar suara tidak terpotong transisi
  audioBufferSeconds: 0.45,

  // Durasi overlap transisi modern pada <TransitionSeries> (22 frames ~ 0.37 detik)
  transitionDurationFrames: 22,

  // Pengaturan volume BGM & SFX agar cerita hidup namun suara narator tetap dominan & berwibawa
  bgmVolume: 0.12,
  bgmFadeInFrames: 90,
  bgmFadeOutFrames: 90,
  transitionSfxVolume: 0.28,
  actionSfxVolume: 0.22,

  // Asset paths
  cartoonCutoutPath: "images/novinaldi_cutout.png",
  cartoonFallbackPath: "images/novinaldi.jfif",
  bgmPath: "audio/sfx/bgm.wav",
  sfx: {
    transition: "audio/sfx/transition.wav",
    typing: "audio/sfx/typing.wav",
    click: "audio/sfx/click.wav",
    pop: "audio/sfx/pop.wav",
    ding: "audio/sfx/ding.wav",
  },

  colors: {
    // Era Perjuangan Malam (Warm Midnight Navy & Coffee Amber)
    nightBgTop: "#090D1A",
    nightBgMid: "#11182C",
    nightBgBottom: "#1A1E32",
    amber: "#F59E0B",
    amberLight: "#FBBF24",
    amberSoft: "#FDE68A",
    coffee: "#D97706",
    crimson: "#EF4444",
    crimsonLight: "#F87171",

    // Era AI & Harmoni Keluarga (Crisp Cyan, Emerald & Warm Gold)
    cyan: "#06B6D4",
    cyanLight: "#38BDF8",
    emerald: "#10B981",
    emeraldLight: "#34D399",

    // Neutrals
    white: "#FFFFFF",
    textPrimary: "#F8FAFC",
    textSecondary: "#CBD5E1",
    textMuted: "#94A3B8",
    cardBg: "rgba(15, 23, 42, 0.84)",
    cardBorder: "rgba(251, 191, 36, 0.28)",
  },
} as const;
