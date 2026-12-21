export const NEOFEEDER_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,

  // Buffer 0.40 detik di tiap akhir scene agar suara narator tidak terpotong transisi
  audioBufferSeconds: 0.4,

  // Durasi overlap transisi 3D pada <TransitionSeries> (24 frames = 0.40 detik)
  transitionDurationFrames: 24,

  // Pengaturan BGM & SFX
  bgmVolume: 0.11,
  bgmFadeInFrames: 90,
  bgmFadeOutFrames: 90,
  transitionSfxVolume: 0.34,
  actionSfxVolume: 0.24,

  // Asset paths (relatif terhadap public/)
  characters: {
    scene1: "images/neofeeder/char_scene1_wave.png",
    scene2: "images/neofeeder/char_scene2_shield.png",
    scene3: "images/neofeeder/char_scene3_server.png",
    scene4: "images/neofeeder/char_scene4_confused.png",
    scene5: "images/neofeeder/char_scene5_success.png",
    scene6: "images/neofeeder/char_scene6_outro.png",
    fallback: "images/novinaldi_cutout.png",
  },
  dioramas: {
    devError: "images/neofeeder/diorama_dev_error.png",
    liveSync: "images/neofeeder/diorama_live_sync.png",
  },

  bgmPath: "audio/sfx/bgm.wav",
  sfx: {
    paperFlip: "audio/sfx/paper_flip.wav",
    transition: "audio/sfx/transition.wav",
    pop: "audio/sfx/pop.wav",
    click: "audio/sfx/click.wav",
    ding: "audio/sfx/ding.wav",
    typing: "audio/sfx/typing.wav",
  },

  paperPalette: {
    cream: "#FBF7EE",
    ivory: "#F4ECDC",
    kraftWarm: "#EADBC0",
    inkDark: "#1E293B",
    inkMuted: "#475569",
    tealDeep: "#145369",
    tealMid: "#1E7898",
    tealSoft: "#D9EEF3",
    amber: "#E59A1A",
    amberSoft: "#FDF0D5",
    coral: "#D94E3E",
    coralSoft: "#FDE7E4",
    slateDark: "#242F44",
    slateMid: "#364561",
    emerald: "#108A5C",
    emeraldBright: "#18B479",
    emeraldSoft: "#DFF6EC",
    gold: "#D98218",
  },
} as const;
