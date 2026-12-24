import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { MODUL02_CONFIG } from "../constants/modul02Config";

const { fontFamily: jakartaFamily } = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

loadMono("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

/**
 * Cover / Thumbnail Vertikal 9:16 (1080x1920) untuk Instagram Reels, TikTok & YouTube Shorts (Modul 02):
 * - Seragam dengan thumbnail 16:9 Modul 02: Deep Royal Indigo / Electric Violet + Warm Amber-Gold.
 * - Menampilkan foto asli public/images/novinaldi.png dengan rim light emas-ungu & kartu kode 3D di bawah.
 */
export const GolangModul02Thumbnail9x16: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        background:
          "linear-gradient(164deg, #0C081D 0%, #1B1240 48%, #2E195C 100%)",
        fontFamily: jakartaFamily,
        overflow: "hidden",
        perspective: "1600px",
      }}
    >
      {/* Pre-baked Paper Grain Fiber Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${staticFile(MODUL02_CONFIG.paperGrainPath)})`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
          opacity: 0.28,
          zIndex: 4,
          pointerEvents: "none",
        }}
      />

      {/* Multi-Layer 3D Paper-Cut Curved Terraces */}
      <svg
        viewBox="0 0 1080 1920"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 2 }}
      >
        <path
          d="M0,0 L1080,0 L1080,260 Q820,335 540,270 Q260,205 0,280 Z"
          fill="#241552"
        />
        <path
          d="M0,1260 Q280,1135 560,1235 Q840,1335 1080,1180 L1080,1920 L0,1920 Z"
          fill="#241552"
        />
        <path
          d="M0,1410 Q310,1290 590,1395 Q860,1495 1080,1340 L1080,1920 L0,1920 Z"
          fill="#341D6E"
        />
        <path
          d="M0,1410 Q310,1290 590,1395 Q860,1495 1080,1340"
          fill="none"
          stroke="rgba(251, 191, 36, 0.36)"
          strokeWidth="4"
        />
      </svg>

      {/* Studio Rim Glow Behind Presenter */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 760,
          width: 820,
          height: 820,
          marginLeft: -410,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(251, 191, 36, 0.34) 0%, rgba(167, 139, 250, 0.20) 48%, transparent 72%)",
          zIndex: 3,
        }}
      />

      {/* Floating 3D Glass Torus Rings */}
      <div
        style={{
          position: "absolute",
          right: 78,
          top: 660,
          width: 102,
          height: 102,
          borderRadius: "50%",
          border: "12px solid rgba(251, 191, 36, 0.28)",
          boxShadow: "0 18px 34px rgba(0,0,0,0.38), inset 0 4px 12px rgba(251,191,36,0.42)",
          transform: "rotateX(58deg) rotateZ(24deg)",
          zIndex: 5,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 74,
          top: 720,
          width: 76,
          height: 76,
          borderRadius: "50%",
          border: "9px solid rgba(192, 132, 252, 0.30)",
          transform: "rotateX(54deg) rotateZ(-28deg)",
          zIndex: 5,
        }}
      />

      {/* Outer Frosted Glass Frame Rim */}
      <div
        style={{
          position: "absolute",
          inset: 18,
          borderRadius: 38,
          border: "2.5px solid rgba(255, 255, 255, 0.16)",
          pointerEvents: "none",
          zIndex: 30,
        }}
      />

      {/* TOP ZONE: BADGES & HIGH-IMPACT HEADLINE */}
      <div
        style={{
          position: "absolute",
          top: 62,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 22,
          zIndex: 24,
        }}
      >
        {/* Top Badges Row */}
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                padding: "9px 18px",
                borderRadius: 14,
                background: "linear-gradient(145deg, #FBBF24 0%, #D97706 100%)",
                border: "2px solid rgba(255,255,255,0.75)",
                boxShadow: "0 6px 0 #78350F, 0 14px 26px rgba(0,0,0,0.45)",
                fontSize: 23,
                fontWeight: 900,
                color: "#1C1004",
              }}
            >
              GO 1.27
            </div>
            <div
              style={{
                padding: "9px 20px",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.12)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                border: "1.8px solid rgba(196, 181, 253, 0.50)",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: "#DDD6FE",
              }}
            >
              MODUL 02 • FUNDAMENTAL
            </div>
          </div>

          <div
            style={{
              padding: "9px 20px",
              borderRadius: 999,
              background: "rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1.8px solid rgba(251, 191, 36, 0.42)",
              display: "flex",
              alignItems: "center",
              gap: 9,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#FBBF24",
                boxShadow: "0 0 10px #FBBF24",
              }}
            />
            <span style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF" }}>
              Channel Novinaldi
            </span>
          </div>
        </div>

        {/* PHP/LARAVEL -> GOLANG Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            fontSize: 56,
            fontWeight: 900,
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            marginTop: 10,
          }}
        >
          <span
            style={{
              padding: "8px 24px",
              borderRadius: 20,
              background: "linear-gradient(145deg, #A855F7 0%, #7C3AED 100%)",
              color: "#FFFFFF",
              boxShadow: "0 9px 0 #4C1D95, 0 20px 38px rgba(124, 58, 237, 0.48)",
              border: "2px solid rgba(255,255,255,0.45)",
            }}
          >
            PHP / LARAVEL
          </span>
          <span style={{ color: "#FBBF24", fontSize: 54 }}>→</span>
          <span
            style={{
              padding: "8px 24px",
              borderRadius: 20,
              background: "linear-gradient(145deg, #FDE047 0%, #F59E0B 100%)",
              color: "#1E1103",
              boxShadow: "0 9px 0 #92400E, 0 20px 38px rgba(245, 158, 11, 0.45)",
              border: "2px solid rgba(255,255,255,0.75)",
            }}
          >
            GOLANG
          </span>
        </div>

        {/* Main Title (2 crisp lines) */}
        <h1
          style={{
            margin: 0,
            fontSize: 88,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: "#FFFFFF",
            textShadow: "0 10px 28px rgba(0, 0, 0, 0.65)",
          }}
        >
          FUNDAMENTAL GO
          <br />
          <span style={{ color: "#FDE047" }}>TANPA TRY-CATCH!</span>
        </h1>

        {/* Subtitle Glass Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "12px 26px",
            borderRadius: 18,
            background: "rgba(255, 255, 255, 0.14)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1.8px solid rgba(251, 191, 36, 0.36)",
            fontSize: 24,
            fontWeight: 700,
            color: "#F8FAFC",
            boxShadow: "0 12px 28px rgba(0,0,0,0.32)",
          }}
        >
          <span>Variabel :=</span>
          <span style={{ color: "#FBBF24" }}>•</span>
          <span>Loop for</span>
          <span style={{ color: "#FBBF24" }}>•</span>
          <span>if err != nil</span>
          <span style={{ color: "#FBBF24" }}>•</span>
          <span>defer</span>
        </div>
      </div>

      {/* CENTER-LOWER: 3D GLASS RING + NOVINALDI PHOTO */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 720,
          width: 680,
          height: 680,
          marginLeft: -340,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 38% 30%, rgba(253,224,71,0.22) 0%, rgba(168,85,247,0.16) 60%, transparent 100%)",
          border: "4px solid rgba(251, 191, 36, 0.48)",
          boxShadow:
            "0 28px 60px rgba(0,0,0,0.48), inset 0 0 42px rgba(251,191,36,0.20)",
          zIndex: 8,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 240,
          width: 820,
          height: 1080,
          marginLeft: -410,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          zIndex: 15,
          filter: "drop-shadow(0 18px 34px rgba(0, 0, 0, 0.62))",
        }}
      >
        <Img
          src={staticFile("images/novinaldi.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "bottom center",
          }}
        />
      </div>

      {/* BOTTOM: 3D TILTED FROSTED GLASS CODE CARD */}
      <div
        style={{
          position: "absolute",
          left: 52,
          right: 52,
          bottom: 66,
          zIndex: 26,
          transformStyle: "preserve-3d",
          transform: "rotateX(2deg)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 26,
            background: "rgba(251, 191, 36, 0.26)",
            transform: "translate(9px, 11px) translateZ(-16px) rotate(-0.7deg)",
          }}
        />

        <div
          style={{
            position: "relative",
            borderRadius: 26,
            background:
              "linear-gradient(155deg, rgba(18, 12, 38, 0.94) 0%, rgba(10, 7, 24, 0.97) 100%)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "2px solid rgba(251, 191, 36, 0.44)",
            boxShadow: "0 10px 0 #070414, 0 24px 48px rgba(0, 0, 0, 0.62)",
            padding: "24px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontVariantLigatures: "none",
              fontFeatureSettings: '"liga" 0, "calt" 0',
              fontSize: 22.5,
              lineHeight: 1.5,
              fontWeight: 600,
            }}
          >
            <div>
              <span style={{ color: "#E2E8F0" }}>hasil, err </span>
              <span style={{ color: "#FBBF24" }}>:=</span>{" "}
              <span style={{ color: "#FDE047" }}>hitungDiskon</span>
              <span style={{ color: "#E2E8F0" }}>(</span>
              <span style={{ color: "#FDBA74" }}>100000</span>
              <span style={{ color: "#E2E8F0" }}>, </span>
              <span style={{ color: "#FDBA74" }}>20</span>
              <span style={{ color: "#E2E8F0" }}>)</span>
            </div>
            <div>
              <span style={{ color: "#C084FC" }}>if</span>{" "}
              <span style={{ color: "#E2E8F0" }}>err </span>
              <span style={{ color: "#FB7185" }}>!=</span>{" "}
              <span style={{ color: "#C084FC" }}>nil</span>{" "}
              <span style={{ color: "#E2E8F0" }}>{"{ "}</span>
              <span style={{ color: "#C084FC" }}>return</span>{" "}
              <span style={{ color: "#FDBA74" }}>0</span>
              <span style={{ color: "#E2E8F0" }}>, err {"}"}</span>
            </div>
            <div>
              <span style={{ color: "#34D399" }}>go run .</span>{" "}
              <span style={{ color: "#94A3B8" }}>→</span>{" "}
              <span style={{ color: "#86EFAC" }}>Rp80000 • Antrean #1..#5</span>
            </div>
          </div>

          <div
            style={{
              padding: "16px 20px",
              borderRadius: 18,
              background: "rgba(251, 191, 36, 0.16)",
              border: "2px solid rgba(251, 191, 36, 0.58)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 19,
              fontWeight: 800,
              color: "#FDE047",
              textAlign: "center",
              flexShrink: 0,
            }}
          >
            PRAKTIKUM 02
            <div style={{ fontSize: 14.5, color: "#FEF3C7", marginTop: 3 }}>
              LIVE CODING ✓
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
