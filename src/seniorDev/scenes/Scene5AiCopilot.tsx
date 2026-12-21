import React from "react";
import {
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Award,
  CheckCircle2,
  Cpu,
  Presentation,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { SENIOR_DEV_SCENES } from "../constants/seniorDevData";
import { SENIOR_DEV_CONFIG } from "../constants/seniorDevConfig";
import { SeniorDevSceneShell } from "../components/SeniorDevSceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene5AiCopilot: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SENIOR_DEV_SCENES[4];

  const orbSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 13, stiffness: 120 },
  });
  const card1Spring = spring({
    frame: Math.max(0, frame - 65),
    fps,
    config: { damping: 13, stiffness: 120 },
  });
  const card2Spring = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: { damping: 13, stiffness: 120 },
  });
  const eqSpring = spring({
    frame: Math.max(0, frame - 260),
    fps,
    config: { damping: 12, stiffness: 125 },
  });

  const scanPulse = (Math.sin(frame * 0.1) + 1) * 0.5;
  const ringRot = (frame * 1.6) % 360;

  return (
    <SeniorDevSceneShell
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="dock"
    >
      {/* Contextual Chime SFX saat AI Co-Pilot aktif & formula pengalaman muncul */}
      <Sequence from={65} durationInFrames={36}>
        <Audio
          src={staticFile(SENIOR_DEV_CONFIG.sfx.ding)}
          volume={SENIOR_DEV_CONFIG.actionSfxVolume * 1.1}
        />
      </Sequence>
      <Sequence from={262} durationInFrames={24}>
        <Audio
          src={staticFile(SENIOR_DEV_CONFIG.sfx.pop)}
          volume={SENIOR_DEV_CONFIG.actionSfxVolume}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 36,
          background:
            "radial-gradient(circle at 50% 30%, rgba(52, 211, 153, 0.24) 0%, rgba(56, 189, 248, 0.16) 45%, rgba(15, 23, 42, 0.92) 85%)",
          border: "2px solid rgba(52, 211, 153, 0.52)",
          boxShadow: "0 0 60px rgba(52, 211, 153, 0.24)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "30px 30px",
          gap: 20,
          overflow: "hidden",
        }}
      >
        {/* 1. AI CO-PILOT CORE BADGE */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "18px 30px",
            borderRadius: 26,
            background: "rgba(9, 13, 26, 0.84)",
            border: "2px solid #34D399",
            boxShadow: `0 0 ${24 + scanPulse * 24}px rgba(52, 211, 153, 0.45)`,
            transform: `scale(${orbSpring})`,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #06B6D4 0%, #10B981 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: -7,
                borderRadius: "50%",
                border: "2.5px dashed #FBBF24",
                transform: `rotate(${ringRot}deg)`,
              }}
            />
            <Sparkles size={36} color="#FFFFFF" />
          </div>

          <div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 27,
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              AI Co-Pilot Aktif
            </div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 17,
                fontWeight: 700,
                color: "#6EE7B7",
              }}
            >
              Asisten Cerdas Pendamping Jam Terbang Senior
            </div>
          </div>
        </div>

        {/* Animated Glowing AI Neural Connector SVG */}
        <svg
          width="820"
          height="110"
          viewBox="0 0 820 110"
          style={{ flexShrink: 0, overflow: "visible" }}
        >
          <defs>
            <linearGradient id="aiFlowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path
            d="M410 0 L410 46 Q410 56 400 56 L210 56 Q200 56 200 66 L200 110"
            stroke="url(#aiFlowGrad)"
            strokeWidth="3.5"
            strokeDasharray="10 8"
            strokeDashoffset={-(frame * 2.5) % 36}
            fill="none"
            opacity={0.85}
          />
          <path
            d="M410 0 L410 46 Q410 56 420 56 L610 56 Q620 56 620 66 L620 110"
            stroke="url(#aiFlowGrad)"
            strokeWidth="3.5"
            strokeDasharray="10 8"
            strokeDashoffset={-(frame * 2.5) % 36}
            fill="none"
            opacity={0.85}
          />
          <circle
            cx="410"
            cy="56"
            r={9 + scanPulse * 4}
            fill="#34D399"
            opacity={0.9}
          />
        </svg>

        {/* 2. DUAL TRANSFORMATION COMPARISON CARDS */}
        <div
          style={{
            display: "flex",
            gap: 22,
            width: "100%",
          }}
        >
          {/* Card 1: Materi Seminar */}
          <div
            style={{
              flex: 1,
              padding: "24px 22px",
              borderRadius: 26,
              background: "rgba(15, 23, 42, 0.90)",
              border: "2px solid rgba(56, 189, 248, 0.55)",
              transform: `translateY(${interpolate(card1Spring, [0, 1], [30, 0])}px) scale(${card1Spring})`,
              opacity: card1Spring,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Presentation size={32} color="#38BDF8" />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 21,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                Rangkum Materi
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: "monospace",
                fontSize: 18,
              }}
            >
              <span style={{ color: "#94A3B8", textDecoration: "line-through" }}>
                Berjam-jam
              </span>
              <Zap size={18} color="#FBBF24" />
              <span style={{ color: "#34D399", fontWeight: 900 }}>
                Jauh Lebih Cepat
              </span>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "#BAE6FD",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              <CheckCircle2 size={18} color="#34D399" />
              Struktur Slide & Referensi Rapi
            </div>
          </div>

          {/* Card 2: Akar Error */}
          <div
            style={{
              flex: 1,
              padding: "24px 22px",
              borderRadius: 26,
              background: "rgba(15, 23, 42, 0.90)",
              border: "2px solid rgba(52, 211, 153, 0.55)",
              transform: `translateY(${interpolate(card2Spring, [0, 1], [30, 0])}px) scale(${card2Spring})`,
              opacity: card2Spring,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Wrench size={32} color="#34D399" />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 21,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                Cari Akar Error
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: "monospace",
                fontSize: 18,
              }}
            >
              <span style={{ color: "#94A3B8", textDecoration: "line-through" }}>
                Begadang
              </span>
              <Zap size={18} color="#FBBF24" />
              <span style={{ color: "#34D399", fontWeight: 900 }}>
                Hitungan Menit
              </span>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "#A7F3D0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              <CheckCircle2 size={18} color="#34D399" />
              Debug Fokus & Terarah
            </div>
          </div>
        </div>

        {/* 3. HERO EQUATION: JAM TERBANG SENIOR + AI = ASISTEN TERBAIK */}
        <div
          style={{
            width: "100%",
            padding: "24px 26px",
            borderRadius: 26,
            background:
              "linear-gradient(135deg, rgba(16, 185, 129, 0.24) 0%, rgba(245, 158, 11, 0.22) 100%)",
            border: "2px solid #FBBF24",
            boxShadow: "0 16px 36px rgba(0, 0, 0, 0.5)",
            transform: `scale(${eqSpring})`,
            opacity: eqSpring,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Award size={34} color="#FBBF24" />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 23,
                fontWeight: 900,
                color: "#FEF08A",
              }}
            >
              Jam Terbang Senior
            </span>
          </div>

          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 32,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            +
          </span>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Cpu size={34} color="#38BDF8" />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 23,
                fontWeight: 900,
                color: "#E0F2FE",
              }}
            >
              AI Co-Pilot
            </span>
          </div>
        </div>
      </div>
    </SeniorDevSceneShell>
  );
};
