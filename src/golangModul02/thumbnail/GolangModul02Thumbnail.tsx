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
 * Thumbnail YouTube 16:9 (1920x1080) — Channel Novinaldi (Modul 02):
 * - Palet berbeda kontras dari Modul 01 (Deep Royal Indigo / Violet + Warm Amber-Gold).
 * - Multi-layer Paper-Cut + 3D Frosted Glass Code Card + foto cutout asli novinaldi.png.
 * - Pojok kanan bawah bebas teks penting agar tidak tertutup badge durasi YouTube (12:21).
 */
export const GolangModul02Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        width: 1920,
        height: 1080,
        background:
          "linear-gradient(135deg, #0C081D 0%, #1B1240 48%, #2E195C 100%)",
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

      {/* Multi-Layer 3D Paper-Cut Curved Terraces (Royal Violet & Indigo) */}
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 2 }}
      >
        <path
          d="M1260,0 L1920,0 L1920,1080 L1140,1080 C1290,820 1180,520 1350,270 C1450,120 1360,40 1260,0 Z"
          fill="#241552"
        />
        <path
          d="M1420,0 L1920,0 L1920,1080 L1320,1080 C1480,830 1360,540 1530,285 C1635,130 1520,45 1420,0 Z"
          fill="#341D6E"
        />
        <path
          d="M1420,0 C1520,45 1635,130 1530,285 C1360,540 1480,830 1320,1080"
          fill="none"
          stroke="rgba(251, 191, 36, 0.36)"
          strokeWidth="4"
        />
        <path
          d="M0,880 Q240,780 510,930 Q720,1040 940,1080 L0,1080 Z"
          fill="#160E35"
        />
      </svg>

      {/* Studio Rim Glow Behind Presenter & Headline (Warm Amber-Gold + Violet) */}
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 90,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(251, 191, 36, 0.34) 0%, rgba(167, 139, 250, 0.22) 48%, transparent 72%)",
          zIndex: 3,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -140,
          top: -120,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.24) 0%, transparent 70%)",
          zIndex: 3,
        }}
      />

      {/* Floating 3D Glass Torus Rings */}
      <div
        style={{
          position: "absolute",
          left: 840,
          top: 86,
          width: 112,
          height: 112,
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
          left: 1020,
          bottom: 92,
          width: 86,
          height: 86,
          borderRadius: "50%",
          border: "10px solid rgba(192, 132, 252, 0.30)",
          transform: "rotateX(54deg) rotateZ(-32deg)",
          zIndex: 5,
        }}
      />

      {/* Outer Frosted Glass Frame Rim */}
      <div
        style={{
          position: "absolute",
          inset: 18,
          borderRadius: 30,
          border: "2.5px solid rgba(255, 255, 255, 0.16)",
          pointerEvents: "none",
          zIndex: 30,
        }}
      />

      {/* LEFT SIDE: HIGH-IMPACT HEADLINE + 3D FROSTED GLASS CODE CARD */}
      <div
        style={{
          position: "absolute",
          left: 74,
          top: 66,
          bottom: 66,
          width: 1100,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 20,
        }}
      >
        {/* Top Badges */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              padding: "11px 22px",
              borderRadius: 16,
              background: "linear-gradient(145deg, #FBBF24 0%, #D97706 100%)",
              border: "2px solid rgba(255,255,255,0.75)",
              boxShadow: "0 7px 0 #78350F, 0 18px 32px rgba(0,0,0,0.45)",
              fontSize: 28,
              fontWeight: 900,
              color: "#1C1004",
              letterSpacing: "-0.02em",
            }}
          >
            GO 1.27
          </div>

          <div
            style={{
              padding: "11px 26px",
              borderRadius: 999,
              background: "rgba(255, 255, 255, 0.12)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "2px solid rgba(196, 181, 253, 0.50)",
              boxShadow: "0 12px 28px rgba(0,0,0,0.35)",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: "#DDD6FE",
              textTransform: "uppercase",
            }}
          >
            MODUL 02 • FUNDAMENTAL GO
          </div>
        </div>

        {/* Centerpiece Big Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              fontSize: 74,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            <span
              style={{
                padding: "8px 28px",
                borderRadius: 22,
                background: "linear-gradient(145deg, #A855F7 0%, #7C3AED 100%)",
                color: "#FFFFFF",
                boxShadow: "0 10px 0 #4C1D95, 0 22px 42px rgba(124, 58, 237, 0.48)",
                border: "2px solid rgba(255,255,255,0.45)",
              }}
            >
              PHP / LARAVEL
            </span>
            <span style={{ color: "#FBBF24", fontSize: 68 }}>→</span>
            <span
              style={{
                padding: "8px 28px",
                borderRadius: 22,
                background: "linear-gradient(145deg, #FDE047 0%, #F59E0B 100%)",
                color: "#1E1103",
                boxShadow: "0 10px 0 #92400E, 0 22px 42px rgba(245, 158, 11, 0.45)",
                border: "2px solid rgba(255,255,255,0.75)",
              }}
            >
              GOLANG
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 106,
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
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
              alignSelf: "flex-start",
              alignItems: "center",
              gap: 16,
              padding: "13px 28px",
              borderRadius: 18,
              background: "rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1.8px solid rgba(251, 191, 36, 0.36)",
              fontSize: 26,
              fontWeight: 700,
              color: "#F8FAFC",
              boxShadow: "0 14px 32px rgba(0,0,0,0.34)",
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

        {/* Bottom-Left 3D Tilted Frosted Glass Code Card */}
        <div
          style={{
            position: "relative",
            width: 860,
            transformStyle: "preserve-3d",
            transform: "rotateX(2deg) rotateY(4deg)",
          }}
        >
          {/* Back Paper Layer */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 24,
              background: "rgba(251, 191, 36, 0.26)",
              transform: "translate(10px, 12px) translateZ(-16px) rotate(-0.8deg)",
            }}
          />

          <div
            style={{
              position: "relative",
              borderRadius: 24,
              background:
                "linear-gradient(155deg, rgba(18, 12, 38, 0.94) 0%, rgba(10, 7, 24, 0.97) 100%)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "2px solid rgba(251, 191, 36, 0.42)",
              boxShadow: "0 10px 0 #070414, 0 24px 48px rgba(0, 0, 0, 0.58)",
              padding: "18px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontVariantLigatures: "none",
                fontFeatureSettings: '"liga" 0, "calt" 0',
                fontSize: 21.5,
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
                padding: "14px 20px",
                borderRadius: 18,
                background: "rgba(251, 191, 36, 0.16)",
                border: "2px solid rgba(251, 191, 36, 0.55)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 19,
                fontWeight: 800,
                color: "#FDE047",
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              PRAKTIKUM 02
              <div style={{ fontSize: 14.5, color: "#FEF3C7", marginTop: 2 }}>
                LIVE CODING ✓
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: TOP-RIGHT CHANNEL BADGE + NOVINALDI CUTOUT PHOTO */}
      <div
        style={{
          position: "absolute",
          top: 48,
          right: 54,
          zIndex: 28,
          padding: "10px 24px",
          borderRadius: 999,
          background: "rgba(255, 255, 255, 0.14)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "2px solid rgba(251, 191, 36, 0.42)",
          boxShadow: "0 14px 28px rgba(0, 0, 0, 0.36)",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: "#FBBF24",
            boxShadow: "0 0 12px #FBBF24",
          }}
        />
        <span
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "0.02em",
          }}
        >
          Channel Novinaldi
        </span>
      </div>

      {/* 3D Glass Ring Frame Behind Photo */}
      <div
        style={{
          position: "absolute",
          right: 75,
          top: 165,
          width: 670,
          height: 670,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 38% 30%, rgba(253,224,71,0.22) 0%, rgba(168,85,247,0.16) 60%, transparent 100%)",
          border: "4px solid rgba(251, 191, 36, 0.48)",
          boxShadow:
            "0 28px 60px rgba(0,0,0,0.48), inset 0 0 42px rgba(251,191,36,0.20)",
          zIndex: 8,
        }}
      />

      {/* Original Cutout Photo: public/images/novinaldi.png */}
      <div
        style={{
          position: "absolute",
          right: 42,
          bottom: -18,
          width: 740,
          height: 980,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          zIndex: 15,
          filter: "drop-shadow(-14px 22px 34px rgba(0, 0, 0, 0.62))",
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
    </AbsoluteFill>
  );
};
