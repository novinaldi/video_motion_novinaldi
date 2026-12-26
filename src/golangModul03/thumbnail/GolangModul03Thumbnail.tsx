import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { MODUL03_CONFIG } from "../constants/modul03Config";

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
 * Thumbnail YouTube 16:9 (1920x1080) — Channel Novinaldi (Modul 03):
 * - Palet kontras baru: Deep Obsidian Emerald + Electric Coral-Orange & Mint.
 * - Foto asli public/images/novinaldi.png (1024x1536) dipotong presisi SETENGAH BADAN (pinggang ke atas)
 *   tanpa mengubah wajah, kacamata, dasi, atau postur tubuh.
 * - Pojok kanan bawah bebas teks penting agar tidak tertutup badge durasi YouTube (13:40).
 */
export const GolangModul03Thumbnail: React.FC = () => {
  // Exact half-body crop math for 1024x1536 portrait (top ~55% = head to suit jacket waist hem)
  const imgW = 940;
  const fullImgH = Math.round(imgW * 1.5); // 1410px (exact 1:1.5 aspect ratio)
  const cropH = Math.round(fullImgH * 0.56); // 790px (waist-up half-body only!)

  return (
    <AbsoluteFill
      style={{
        width: 1920,
        height: 1080,
        background:
          "linear-gradient(135deg, #051613 0%, #0A2C24 48%, #104538 100%)",
        fontFamily: jakartaFamily,
        overflow: "hidden",
        perspective: "1600px",
      }}
    >
      {/* Pre-baked Paper Grain Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${staticFile(MODUL03_CONFIG.paperGrainPath)})`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
          opacity: 0.28,
          zIndex: 4,
          pointerEvents: "none",
        }}
      />

      {/* Multi-Layer 3D Paper-Cut Curved Terraces (Emerald Forest) */}
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 2 }}
      >
        <path
          d="M1260,0 L1920,0 L1920,1080 L1140,1080 C1290,820 1180,520 1350,270 C1450,120 1360,40 1260,0 Z"
          fill="#0D392E"
        />
        <path
          d="M1420,0 L1920,0 L1920,1080 L1320,1080 C1480,830 1360,540 1530,285 C1635,130 1520,45 1420,0 Z"
          fill="#145142"
        />
        <path
          d="M1420,0 C1520,45 1635,130 1530,285 C1360,540 1480,830 1320,1080"
          fill="none"
          stroke="rgba(52, 211, 153, 0.36)"
          strokeWidth="4"
        />
        <path
          d="M0,880 Q240,780 510,930 Q720,1040 940,1080 L0,1080 Z"
          fill="#07211B"
        />
      </svg>

      {/* Studio Rim Glow Behind Presenter & Headline */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 120,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(52, 211, 153, 0.34) 0%, rgba(249, 115, 22, 0.16) 50%, transparent 72%)",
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
            "radial-gradient(circle, rgba(16, 185, 129, 0.24) 0%, transparent 70%)",
          zIndex: 3,
        }}
      />

      {/* Floating 3D Glass Torus Rings */}
      <div
        style={{
          position: "absolute",
          left: 850,
          top: 86,
          width: 112,
          height: 112,
          borderRadius: "50%",
          border: "12px solid rgba(52, 211, 153, 0.28)",
          boxShadow: "0 18px 34px rgba(0,0,0,0.38), inset 0 4px 12px rgba(52,211,153,0.42)",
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
          border: "10px solid rgba(251, 146, 60, 0.30)",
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
          width: 1120,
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
              background: "linear-gradient(145deg, #34D399 0%, #059669 100%)",
              border: "2px solid rgba(255,255,255,0.75)",
              boxShadow: "0 7px 0 #064E3B, 0 18px 32px rgba(0,0,0,0.45)",
              fontSize: 28,
              fontWeight: 900,
              color: "#04221A",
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
              border: "2px solid rgba(110, 231, 183, 0.48)",
              boxShadow: "0 12px 28px rgba(0,0,0,0.35)",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: "#A7F3D0",
              textTransform: "uppercase",
            }}
          >
            MODUL 03 • PARADIGMA OOP VS GO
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
                background: "linear-gradient(145deg, #FB923C 0%, #EA580C 100%)",
                color: "#FFFFFF",
                boxShadow: "0 10px 0 #7C2D12, 0 22px 42px rgba(234, 88, 12, 0.45)",
                border: "2px solid rgba(255,255,255,0.45)",
              }}
            >
              OOP PHP
            </span>
            <span style={{ color: "#34D399", fontSize: 68 }}>→</span>
            <span
              style={{
                padding: "8px 28px",
                borderRadius: 22,
                background: "linear-gradient(145deg, #6EE7B7 0%, #10B981 100%)",
                color: "#04231A",
                boxShadow: "0 10px 0 #065F46, 0 22px 42px rgba(16, 185, 129, 0.45)",
                border: "2px solid rgba(255,255,255,0.75)",
              }}
            >
              CARA GO
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 98,
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: "#FFFFFF",
              textShadow: "0 10px 28px rgba(0, 0, 0, 0.65)",
            }}
          >
            STRUCT, POINTER
            <br />
            <span style={{ color: "#6EE7B7" }}>&amp; IMPLICIT INTERFACE</span>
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
              border: "1.8px solid rgba(52, 211, 153, 0.38)",
              fontSize: 26,
              fontWeight: 700,
              color: "#F8FAFC",
              boxShadow: "0 14px 32px rgba(0,0,0,0.34)",
            }}
          >
            <span>Tanpa class</span>
            <span style={{ color: "#FB923C" }}>•</span>
            <span>Tanpa extends</span>
            <span style={{ color: "#FB923C" }}>•</span>
            <span>Tanpa implements</span>
          </div>
        </div>

        {/* Bottom-Left 3D Tilted Frosted Glass Code Card */}
        <div
          style={{
            position: "relative",
            width: 900,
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
              background: "rgba(52, 211, 153, 0.24)",
              transform: "translate(10px, 12px) translateZ(-16px) rotate(-0.8deg)",
            }}
          />

          <div
            style={{
              position: "relative",
              borderRadius: 24,
              background:
                "linear-gradient(155deg, rgba(6, 26, 22, 0.94) 0%, rgba(4, 16, 14, 0.97) 100%)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "2px solid rgba(52, 211, 153, 0.42)",
              boxShadow: "0 10px 0 #020E0C, 0 24px 48px rgba(0, 0, 0, 0.58)",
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
                fontSize: 20.5,
                lineHeight: 1.52,
                fontWeight: 600,
              }}
            >
              <div>
                <span style={{ color: "#C084FC" }}>func</span>{" "}
                <span style={{ color: "#E2E8F0" }}>(o </span>
                <span style={{ color: "#FB7185", fontWeight: 800 }}>*</span>
                <span style={{ color: "#38BDF8" }}>Order</span>
                <span style={{ color: "#E2E8F0" }}>) </span>
                <span style={{ color: "#FDE047" }}>TandaiLunas</span>
                <span style={{ color: "#E2E8F0" }}>() {"{ "}o.Status = </span>
                <span style={{ color: "#86EFAC" }}>"PAID"</span>
                <span style={{ color: "#E2E8F0" }}>{" }"}</span>
              </div>
              <div>
                <span style={{ color: "#FDE047" }}>SelesaikanOrder</span>
                <span style={{ color: "#E2E8F0" }}>(order1, </span>
                <span style={{ color: "#38BDF8" }}>EmailNotifier</span>
                <span style={{ color: "#E2E8F0" }}>{"{})"}</span>
              </div>
              <div>
                <span style={{ color: "#34D399" }}>go run .</span>{" "}
                <span style={{ color: "#94A3B8" }}>→</span>{" "}
                <span style={{ color: "#A7F3D0" }}>Order #101 (Novinaldi) - PAID</span>
              </div>
            </div>

            <div
              style={{
                padding: "14px 20px",
                borderRadius: 18,
                background: "rgba(52, 211, 153, 0.16)",
                border: "2px solid rgba(52, 211, 153, 0.55)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 18.5,
                fontWeight: 800,
                color: "#6EE7B7",
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              PRAKTIKUM 03
              <div style={{ fontSize: 14, color: "#D1FAE5", marginTop: 2 }}>
                SISTEM ORDER ✓
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: TOP-RIGHT CHANNEL BADGE + HALF-BODY NOVINALDI SUIT PHOTO */}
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
          border: "2px solid rgba(52, 211, 153, 0.44)",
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
            background: "#34D399",
            boxShadow: "0 0 12px #34D399",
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

      {/* 3D Glass Ring Frame Behind Half-Body Photo */}
      <div
        style={{
          position: "absolute",
          right: 68,
          top: 230,
          width: 660,
          height: 660,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 38% 30%, rgba(110,231,183,0.22) 0%, rgba(251,146,60,0.14) 60%, transparent 100%)",
          border: "4px solid rgba(52, 211, 153, 0.48)",
          boxShadow:
            "0 28px 60px rgba(0,0,0,0.48), inset 0 0 42px rgba(52,211,153,0.20)",
          zIndex: 8,
        }}
      />

      {/* Half-Body Waist-Up Cutout Photo (Head to Suit Hem ONLY — ZERO legs!) */}
      <div
        style={{
          position: "absolute",
          right: -66,
          bottom: 0,
          width: imgW,
          height: cropH,
          overflow: "hidden",
          zIndex: 15,
          filter: "drop-shadow(-14px 22px 34px rgba(0, 0, 0, 0.62))",
        }}
      >
        <Img
          src={staticFile("images/novinaldi.png")}
          style={{
            width: imgW,
            height: fullImgH,
            objectFit: "contain",
            objectPosition: "top center",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
