import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { GOLANG_CONFIG } from "../constants/golangConfig";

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
 * Thumbnail YouTube 16:9 (1920x1080) — Channel Novinaldi:
 * - High-contrast Deep Teal Slate + Multi-layer Paper-Cut + 3D Frosted Glass Cards.
 * - Menampilkan foto cutout asli public/images/novinaldi.png dengan rim light studio.
 * - Pojok kanan bawah bebas teks penting agar tidak tertutup badge durasi YouTube.
 */
export const GolangModul01Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        width: 1920,
        height: 1080,
        background:
          "linear-gradient(135deg, #07131D 0%, #0D2634 48%, #123B49 100%)",
        fontFamily: jakartaFamily,
        overflow: "hidden",
        perspective: "1600px",
      }}
    >
      {/* Subtle Paper Grain Fiber Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${staticFile(GOLANG_CONFIG.paperGrainPath)})`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
          opacity: 0.28,
          zIndex: 4,
          pointerEvents: "none",
        }}
      />

      {/* Multi-Layer 3D Paper-Cut Curved Terraces */}
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 2 }}
      >
        <path
          d="M1260,0 L1920,0 L1920,1080 L1140,1080 C1290,820 1180,520 1350,270 C1450,120 1360,40 1260,0 Z"
          fill="#0F3443"
        />
        <path
          d="M1420,0 L1920,0 L1920,1080 L1320,1080 C1480,830 1360,540 1530,285 C1635,130 1520,45 1420,0 Z"
          fill="#154759"
        />
        <path
          d="M1420,0 C1520,45 1635,130 1530,285 C1360,540 1480,830 1320,1080"
          fill="none"
          stroke="rgba(103, 232, 249, 0.28)"
          strokeWidth="4"
        />
        <path
          d="M0,880 Q240,780 510,930 Q720,1040 940,1080 L0,1080 Z"
          fill="#0B2230"
        />
      </svg>

      {/* Studio Rim Glow Behind Presenter & Headline */}
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 90,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.34) 0%, rgba(16, 185, 129, 0.16) 46%, transparent 72%)",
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
            "radial-gradient(circle, rgba(56, 189, 248, 0.20) 0%, transparent 70%)",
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
          border: "12px solid rgba(255, 255, 255, 0.22)",
          boxShadow: "0 18px 34px rgba(0,0,0,0.35), inset 0 4px 12px rgba(56,189,248,0.45)",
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
          border: "10px solid rgba(52, 211, 153, 0.28)",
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
          width: 1080,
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
              background: "linear-gradient(145deg, #06B6D4 0%, #0D7D87 100%)",
              border: "2px solid rgba(255,255,255,0.75)",
              boxShadow: "0 7px 0 #074852, 0 18px 32px rgba(0,0,0,0.45)",
              fontSize: 28,
              fontWeight: 900,
              color: "#FFFFFF",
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
              border: "2px solid rgba(103, 232, 249, 0.45)",
              boxShadow: "0 12px 28px rgba(0,0,0,0.35)",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: "#A5F3FC",
              textTransform: "uppercase",
            }}
          >
            MODUL 01 • TUTORIAL DARI NOL
          </div>
        </div>

        {/* Centerpiece Big Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              fontSize: 78,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            <span
              style={{
                padding: "8px 28px",
                borderRadius: 22,
                background: "linear-gradient(145deg, #FB7185 0%, #E11D48 100%)",
                color: "#FFFFFF",
                boxShadow: "0 10px 0 #881337, 0 22px 42px rgba(225, 29, 72, 0.45)",
                border: "2px solid rgba(255,255,255,0.45)",
              }}
            >
              LARAVEL
            </span>
            <span style={{ color: "#FBBF24", fontSize: 72 }}>→</span>
            <span
              style={{
                padding: "8px 28px",
                borderRadius: 22,
                background: "linear-gradient(145deg, #22D3EE 0%, #0EA5E9 100%)",
                color: "#06202A",
                boxShadow: "0 10px 0 #0369A1, 0 22px 42px rgba(34, 211, 238, 0.42)",
                border: "2px solid rgba(255,255,255,0.75)",
              }}
            >
              GOLANG
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 104,
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: "#FFFFFF",
              textShadow: "0 10px 28px rgba(0, 0, 0, 0.65)",
            }}
          >
            INSTALASI MANDIRI
            <br />
            <span style={{ color: "#6EE7B7" }}>&amp; MINDSET PHP KE GO</span>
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
              border: "1.8px solid rgba(255, 255, 255, 0.30)",
              fontSize: 27,
              fontWeight: 700,
              color: "#F8FAFC",
              boxShadow: "0 14px 32px rgba(0,0,0,0.32)",
            }}
          >
            <span>Windows MSI</span>
            <span style={{ color: "#38BDF8" }}>•</span>
            <span>Zed IDE &amp; VS Code</span>
            <span style={{ color: "#38BDF8" }}>•</span>
            <span>Build .EXE</span>
          </div>
        </div>

        {/* Bottom-Left 3D Tilted Frosted Glass Code Card */}
        <div
          style={{
            position: "relative",
            width: 820,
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
              background: "rgba(34, 211, 238, 0.25)",
              transform: "translate(10px, 12px) translateZ(-16px) rotate(-0.8deg)",
            }}
          />

          <div
            style={{
              position: "relative",
              borderRadius: 24,
              background:
                "linear-gradient(155deg, rgba(13, 25, 38, 0.92) 0%, rgba(8, 16, 26, 0.96) 100%)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "2px solid rgba(103, 232, 249, 0.38)",
              boxShadow: "0 10px 0 #04111B, 0 24px 48px rgba(0, 0, 0, 0.55)",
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
                fontSize: 23,
                lineHeight: 1.48,
                fontWeight: 600,
              }}
            >
              <div>
                <span style={{ color: "#F472B6" }}>package</span>{" "}
                <span style={{ color: "#E2E8F0" }}>main</span>
                <span style={{ color: "#64748B" }}>{" // Go 1.27"}</span>
              </div>
              <div>
                <span style={{ color: "#7DD3FC" }}>nama</span>{" "}
                <span style={{ color: "#38BDF8" }}>:=</span>{" "}
                <span style={{ color: "#FDBA74" }}>"Novinaldi"</span>
              </div>
              <div>
                <span style={{ color: "#34D399" }}>go build</span>{" "}
                <span style={{ color: "#94A3B8" }}>→</span>{" "}
                <span style={{ color: "#5EEAD4" }}>.\latihan-hello.exe</span>
              </div>
            </div>

            <div
              style={{
                padding: "14px 22px",
                borderRadius: 18,
                background: "rgba(16, 185, 129, 0.20)",
                border: "2px solid rgba(52, 211, 153, 0.55)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 20,
                fontWeight: 800,
                color: "#6EE7B7",
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              NATIVE .EXE
              <div style={{ fontSize: 15, color: "#A7F3D0", marginTop: 2 }}>
                SIAP DIJALANKAN ✓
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
          border: "2px solid rgba(255, 255, 255, 0.34)",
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
            "radial-gradient(circle at 38% 30%, rgba(255,255,255,0.22) 0%, rgba(34,211,238,0.12) 60%, transparent 100%)",
          border: "4px solid rgba(103, 232, 249, 0.42)",
          boxShadow:
            "0 28px 60px rgba(0,0,0,0.45), inset 0 0 40px rgba(34,211,238,0.18)",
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
          filter: "drop-shadow(-14px 22px 34px rgba(0, 0, 0, 0.58))",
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
