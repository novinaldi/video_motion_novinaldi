export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,

  // Buffer tambahan 0.5 detik (30 frames) setelah audio selesai agar suara tidak terpotong transisi
  audioBufferSeconds: 0.5,

  // Durasi transisi antar-scene pada <TransitionSeries> (25 frames sesuai spesifikasi)
  transitionDurationFrames: 25,

  // Fallback duration per scene (Total = 16+15+17+18+16+16+12 = 110 detik)
  fallbackDurationsByScene: {
    1: 16,
    2: 15,
    3: 17,
    4: 18,
    5: 16,
    6: 16,
    7: 12,
  } as Record<number, number>,

  // Pengaturan Audio BGM & SFX Transisi
  bgmVolume: 0.15,
  bgmFadeInFrames: 90,  // 1.5 detik fade-in halus di awal Scene 1
  bgmFadeOutFrames: 90, // 1.5 detik fade-out halus di akhir Scene 7
  sfxVolume: 0.65,

  // Aset Lokal & Referensi Royalty-Free BGM Upbeat Cyber-Tech Storytelling
  bgmLocalPath: "audio/bgm.mp3",
  sfxLocalPath: "audio/transition.mp3",
  profileImagePath: "images/foto_novinaldi.png",
  royaltyFreeBgmReference: {
    title: "Upbeat Cyber-Tech & Digital Innovation Storytelling",
    license: "Royalty-Free / Pixabay Content License",
    recommendedUrls: [
      "https://cdn.pixabay.com/audio/2022/10/25/audio_946b0939c8.mp3",
      "https://cdn.pixabay.com/audio/2023/06/13/audio_c5c199917e.mp3",
    ],
  },
} as const;
