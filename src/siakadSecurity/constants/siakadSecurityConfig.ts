export type SiakadOrientation = "portrait" | "landscape";

export type SiakadPose = "greeting" | "explaining" | "demo" | "promo";

export type ThreeSceneVariant =
  | "shield"
  | "pow"
  | "lock"
  | "bridge"
  | "sessions"
  | "qr"
  | "promo";

export const SIAKAD_SECURITY_CONFIG = {
  portraitCompositionId: "SiakadSecurityStory9x16",
  landscapeCompositionId: "SiakadSecurityStory16x9",
  fps: 60,

  dimensions: {
    portrait: { width: 1080, height: 1920 },
    landscape: { width: 1920, height: 1080 },
  },

  audioBufferSeconds: 0.45,
  transitionDurationFrames: 24,

  brand: {
    appName: "SIAKAD STIE SAK",
    campusName: "STIE Sakti Alam Kerinci",
    creatorName: "Novinaldi",
    creatorRole: "Full-Stack & Security Architect",
    whatsapp: "WA : 085272805760",
    logoPath: "images/siakad_security/campus_logo.png",
  },

  poses: {
    greeting: "images/siakad_security/novinaldi_cartoon_greeting.png",
    explaining: "images/siakad_security/novinaldi_cartoon_explaining.png",
    demo: "images/siakad_security/novinaldi_cartoon_demo.png",
    promo: "images/siakad_security/novinaldi_cartoon_promo.png",
  } as Record<SiakadPose, string>,

  screens: {
    checkpoint: "images/siakad_security/screens/checkpoint_redacted.png",
    login: "images/siakad_security/screens/login_redacted.png",
    dashboard: "images/siakad_security/screens/dashboard_redacted.png",
    feeder: "images/siakad_security/screens/feeder_redacted.png",
    sessions: "images/siakad_security/screens/sessions_redacted.png",
    qr: "images/siakad_security/screens/qr_redacted.png",
  },

  // Palet warna selaras dengan logo STIE SAK & tema Dark Amber-Obsidian SIAKAD
  colors: {
    obsidianDeep: "#0B0401",
    obsidianMid: "#180A04",
    obsidianCard: "#231006",
    gold: "#F59E0B",
    goldBright: "#FBBF24",
    orange: "#EA580C",
    emerald: "#10B981",
    crimson: "#EF4444",
    creamPaper: "#FFFDF7",
    kraftPaper: "#F5E6C8",
    kraftShadow: "#D4B98A",
    inkDark: "#1C1008",
    textLight: "#FFF7ED",
    textMuted: "#D6C3B3",
  },
} as const;
