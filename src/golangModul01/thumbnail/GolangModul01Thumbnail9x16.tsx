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
 * Cover / Thumbnail Vertikal 9:16 (1080x1920) untuk Instagram Reels, TikTok & YouTube Shorts:
 * - Gaya seragam dengan thumbnail 16:9: Deep Midnight Teal + 3D Paper-Cut + Frosted Glass.
 * - Menampilkan foto asli public/images/novinaldi.png dengan rim light studio dan kartu kode 3D di bawah.
 */
export const GolangModul01Thumbnail9x16: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        background:
          "linear-gradient(164deg, #07131D 0%, #0D2634 48%, #123B49 100%)",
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
        viewBox="0 0 1080 1920"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 2 }}
      >
        <path
          d="M0,0 L1080,0 L1080,260 Q820,335 540,270 Q260,205 0,280 Z"
          fill="#0F3443"
        />
        <path
          d="M0,1260 Q280,1135 560,1235 Q840,1335 1080,1180 L1080,1920 L0,1920 Z"
          fill="#0F3443"
        />
        <path
          d="M0,1410 Q310,1290 590,1395 Q860,1495 1080,1340 L1080,1920 L0,1920 Z"
          fill="#154759"
        />
        <path
          d="M0,1410 Q310,1290 590,1395 Q860,1495 1080,1340"
          fill="none"
          stroke="rgba(103, 232, 249, 0.30)"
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
            "radial-gradient(circle, rgba(34, 211, 238, 0.34) 0%, rgba(16, 185, 129, 0.16) 46%, transparent 72%)",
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
          border: "12px solid rgba(255, 255, 255, 0.22)",
          boxShadow: "0 18px 34px rgba(0,0,0,0.35), inset 0 4px 12px rgba(56,189,248,0.45)",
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
          border: "9px solid rgba(52, 211, 153, 0.28)",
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
                background: "linear-gradient(145deg, #06B6D4 0%, #0D7D87 100%)",
                border: "2px solid rgba(255,255,255,0.75)",
                boxShadow: "0 6px 0 #074852, 0 14px 26px rgba(0,0,0,0.45)",
                fontSize: 23,
                fontWeight: 900,
                color: "#FFFFFF",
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
                border: "1.8px solid rgba(103, 232, 249, 0.45)",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: "#A5F3FC",
              }}
            >
              MODUL 01 • DARI NOL
            </div>
          </div>

          <div
            style={{
              padding: "9px 20px",
              borderRadius: 999,
              background: "rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1.8px solid rgba(255, 255, 255, 0.34)",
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
                background: "#34D399",
                boxShadow: "0 0 10px #34D399",
              }}
            />
            <span style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF" }}>
              Channel Novinaldi
            </span>
          </div>
        </div>

        {/* LARAVEL -> GOLANG Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            marginTop: 10,
          }}
        >
          <span
            style={{
              padding: "8px 26px",
              borderRadius: 20,
              background: "linear-gradient(145deg, #FB7185 0%, #E11D48 100%)",
              color: "#FFFFFF",
              boxShadow: "0 9px 0 #881337, 0 20px 38px rgba(225, 29, 72, 0.45)",
              border: "2px solid rgba(255,255,255,0.45)",
            }}
          >
            LARAVEL
          </span>
          <span style={{ color: "#FBBF24", fontSize: 60 }}>→</span>
          <span
            style={{
              padding: "8px 26px",
              borderRadius: 20,
              background: "linear-gradient(145deg, #22D3EE 0%, #0EA5E9 100%)",
              color: "#06202A",
              boxShadow: "0 9px 0 #0369A1, 0 20px 38px rgba(34, 211, 238, 0.42)",
              border: "2px solid rgba(255,255,255,0.75)",
            }}
          >
            GOLANG
          </span>
        </div>

        {/* Main Title */}
        <h1
          style={{
            margin: 0,
            fontSize: 82,
            fontWeight: 900,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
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
            alignItems: "center",
            gap: 14,
            padding: "12px 26px",
            borderRadius: 18,
            background: "rgba(255, 255, 255, 0.14)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1.8px solid rgba(255, 255, 255, 0.30)",
            fontSize: 25,
            fontWeight: 700,
            color: "#F8FAFC",
            boxShadow: "0 12px 28px rgba(0,0,0,0.32)",
          }}
        >
          <span>Windows MSI</span>
          <span style={{ color: "#38BDF8" }}>•</span>
          <span>Zed IDE &amp; VS Code</span>
          <span style={{ color: "#38BDF8" }}>•</span>
          <span>Build .EXE</span>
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
            "radial-gradient(circle at 38% 30%, rgba(255,255,255,0.22) 0%, rgba(34,211,238,0.12) 60%, transparent 100%)",
          border: "4px solid rgba(103, 232, 249, 0.42)",
          boxShadow:
            "0 28px 60px rgba(0,0,0,0.45), inset 0 0 40px rgba(34,211,238,0.18)",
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
          filter: "drop-shadow(0 18px 34px rgba(0, 0, 0, 0.58))",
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
            background: "rgba(34, 211, 238, 0.25)",
            transform: "translate(9px, 11px) translateZ(-16px) rotate(-0.7deg)",
          }}
        />

        <div
          style={{
            position: "relative",
            borderRadius: 26,
            background:
              "linear-gradient(155deg, rgba(13, 25, 38, 0.93) 0%, rgba(8, 16, 26, 0.97) 100%)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "2px solid rgba(103, 232, 249, 0.42)",
            boxShadow: "0 10px 0 #04111B, 0 24px 48px rgba(0, 0, 0, 0.62)",
            padding: "24px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 25,
              lineHeight: 1.5,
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
              padding: "16px 24px",
              borderRadius: 18,
              background: "rgba(16, 185, 129, 0.22)",
              border: "2px solid rgba(52, 211, 153, 0.58)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 21,
              fontWeight: 800,
              color: "#6EE7B7",
              textAlign: "center",
              flexShrink: 0,
            }}
          >
            NATIVE .EXE
            <div style={{ fontSize: 15.5, color: "#A7F3D0", marginTop: 3 }}>
              SIAP JALAN ✓
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
