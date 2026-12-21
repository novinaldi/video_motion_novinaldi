export const THEME = {
  colors: {
    // Background Dark Cyber Navy
    bgDark: "#060B19",
    bgNavy: "#0F172A",
    bgSlate: "#1E293B",
    bgCard: "rgba(15, 23, 42, 0.84)",
    bgGlass: "rgba(15, 23, 42, 0.72)",
    bgCardBorder: "rgba(56, 189, 248, 0.28)",

    // Primary Accents
    gold: "#F59E0B",
    goldLight: "#FBBF24",
    goldGlow: "rgba(245, 158, 11, 0.45)",

    cyan: "#06B6D4",
    cyanLight: "#38BDF8",
    cyanGlow: "rgba(56, 189, 248, 0.45)",

    royalBlue: "#1D4ED8",
    royalBlueLight: "#3B82F6",
    royalBlueGlow: "rgba(29, 78, 216, 0.35)",

    // Cyber Alert & Status Colors
    crimson: "#EF4444",
    crimsonLight: "#F87171",
    crimsonGlow: "rgba(239, 68, 68, 0.5)",

    emerald: "#10B981",
    emeraldLight: "#34D399",
    emeraldGlow: "rgba(16, 185, 129, 0.45)",

    // Neutrals
    white: "#FFFFFF",
    textLight: "#F8FAFC",
    textMuted: "#94A3B8",
    darkAccent: "#090D16",

    // UI Status
    macRed: "#EF4444",
    macYellow: "#F59E0B",
    macGreen: "#10B981",
  },
  gradients: {
    background:
      "linear-gradient(180deg, #050914 0%, #0B132B 45%, #0F172A 100%)",
    gold: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
    cyan: "linear-gradient(135deg, #06B6D4 0%, #38BDF8 100%)",
    crimson: "linear-gradient(135deg, #DC2626 0%, #EF4444 100%)",
    emerald: "linear-gradient(135deg, #059669 0%, #10B981 100%)",
    royalBlue: "linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)",
    cardGlow:
      "radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.14) 0%, transparent 70%)",
    headerBadge:
      "linear-gradient(135deg, rgba(56, 189, 248, 0.22) 0%, rgba(245, 158, 11, 0.22) 100%)",
  },
  shadows: {
    glowGold:
      "0 0 30px rgba(245, 158, 11, 0.35), 0 10px 40px rgba(15, 23, 42, 0.8)",
    glowCyan:
      "0 0 30px rgba(56, 189, 248, 0.35), 0 10px 40px rgba(15, 23, 42, 0.8)",
    glowCrimson:
      "0 0 35px rgba(239, 68, 68, 0.45), 0 10px 40px rgba(15, 23, 42, 0.85)",
    glowBlue:
      "0 0 30px rgba(29, 78, 216, 0.3), 0 10px 40px rgba(15, 23, 42, 0.8)",
    browserCard:
      "0 25px 60px -15px rgba(0, 0, 0, 0.75), 0 0 40px rgba(56, 189, 248, 0.15)",
    subtitleBox:
      "0 20px 50px -10px rgba(0, 0, 0, 0.85), 0 0 25px rgba(56, 189, 248, 0.18)",
  },
} as const;
