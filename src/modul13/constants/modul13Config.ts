export const MODUL13_CONFIG = {
  compositionId: "Modul13CrudProduk3D",
  width: 1080,
  height: 1920,
  fps: 60,

  maxTotalSeconds: 125,
  audioBufferSeconds: 0.3,

  // Overlap transisi 3D smooth pada <TransitionSeries> (24 frames = 0.40s)
  transitionDurationFrames: 24,

  // Pengaturan volume BGM & SFX agar vokal asli tetap dominan & jernih
  bgmVolume: 0.1,
  bgmFadeInFrames: 90,
  bgmFadeOutFrames: 90,
  transitionSfxVolume: 0.22,
  actionSfxVolume: 0.24,

  // Aset presenter 3D Algrafika hasil konversi novinaldi.png
  poses: {
    greeting: "images/modul13/novinaldi_3d_greeting.png",
    explaining: "images/modul13/novinaldi_3d_explaining.png",
    demo: "images/modul13/novinaldi_3d_demo.png",
    success: "images/modul13/novinaldi_3d_success.png",
  },

  bgmPath: "audio/sfx/bgm_algrafika.wav",
  sfx: {
    transition: "audio/sfx/whoosh_3d.wav",
    pop: "audio/sfx/pop_clay.wav",
    ding: "audio/sfx/ding_success.wav",
    shutter: "audio/sfx/shutter.wav",
    lock: "audio/sfx/lock_click.wav",
  },

  colors: {
    cobalt: "#2563EB",
    sky: "#0EA5E9",
    emerald: "#10B981",
    amber: "#F59E0B",
    coral: "#F43F5E",
    indigo: "#6366F1",
    slateDark: "#0F172A",
    slateMid: "#334155",
    slateLight: "#64748B",
    clayCream: "#FFFDF9",
  },
} as const;
