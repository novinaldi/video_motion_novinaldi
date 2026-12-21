import React from "react";
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CheckCircle2,
  Code2,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SCENES_DATA } from "../constants/scenesData";
import { SceneDurationInfo } from "../types";
import { SceneShell } from "../components/layout/SceneShell";
import { CreatorProfile } from "../components/narrator/CreatorProfile";
import { TalkingRobot } from "../components/narrator/TalkingRobot";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene7Conclusion: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SCENES_DATA[6];

  const audioFile = durationInfo.audioFileName || scene.audioFileName;
  const audioSrc = durationInfo.hasAudio
    ? staticFile(`audio/${audioFile}`)
    : null;

  const eqSpring1 = spring({
    frame: frame - 18,
    fps,
    config: { damping: 13, stiffness: 120 },
  });
  const eqSpring2 = spring({
    frame: frame - 32,
    fps,
    config: { damping: 13, stiffness: 120 },
  });
  const bannerSpring = spring({
    frame: frame - 46,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const pulseGlow = interpolate(Math.sin(frame * 0.12), [-1, 1], [0.4, 0.9]);

  return (
    <SceneShell
      scene={scene}
      durationInfo={durationInfo}
      highlightWords={["Bangun", "Aplikasi", "Aman!"]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 32,
          overflow: "hidden",
          background:
            "radial-gradient(circle at 50% 35%, rgba(16, 185, 129, 0.22) 0%, rgba(6, 182, 212, 0.15) 45%, rgba(15, 23, 42, 0.94) 85%)",
          border: "2px solid rgba(16, 185, 129, 0.55)",
          boxShadow: "0 0 60px rgba(16, 185, 129, 0.25)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "36px 32px",
          boxSizing: "border-box",
        }}
      >
        {/* 1. KARTU PROFIL BESAR FOTO SAYA (foto_novinaldi.png) + LENCANA SHIELDCHECK HIJAU */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            width: "100%",
          }}
        >
          <CreatorProfile
            mode="hero"
            size="lg"
            showVerifiedShield={true}
          />

          {/* Robot Melambaikan Tangan (Interactive Companion) */}
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 26,
              background: "rgba(15, 23, 42, 0.85)",
              border: "1.5px solid rgba(56, 189, 248, 0.4)",
              boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <TalkingRobot
              audioSrc={audioSrc}
              hasAudio={durationInfo.hasAudio}
              isWaving={true}
              scale={0.82}
            />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 800,
                color: "#38BDF8",
                letterSpacing: "0.06em",
              }}
            >
              SAMPAI JUMPA! 👋
            </span>
          </div>
        </div>

        {/* 2. FORMULA VISUAL PILAR KEAMANAN */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            width: "100%",
          }}
        >
          {/* Pillar 1: Berfungsi */}
          <div
            style={{
              flex: 1,
              padding: "22px 20px",
              borderRadius: 24,
              background: "rgba(15, 23, 42, 0.9)",
              border: "2px solid #38BDF8",
              transform: `scale(${eqSpring1})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Code2 size={44} color="#38BDF8" />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              Kode & Fitur Berfungsi
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: "#94A3B8",
              }}
            >
              UI Bagus & Cepat
            </span>
          </div>

          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 44,
              fontWeight: 900,
              color: "#FBBF24",
            }}
          >
            +
          </div>

          {/* Pillar 2: Aman */}
          <div
            style={{
              flex: 1,
              padding: "22px 20px",
              borderRadius: 24,
              background: "rgba(15, 23, 42, 0.9)",
              border: "2px solid #10B981",
              transform: `scale(${eqSpring2})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", gap: 10 }}>
              <ShieldCheck size={44} color="#10B981" />
              <Lock size={40} color="#FBBF24" />
            </div>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              Jaringan & Data Aman
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: "#6EE7B7",
              }}
            >
              Enkripsi & Firewall Kuat
            </span>
          </div>
        </div>

        {/* 3. TEKS TIPOGRAFI DINAMIS UTAMA: "Aplikasi Hebat = Berfungsi + Aman" */}
        <div
          style={{
            width: "100%",
            padding: "26px 32px",
            borderRadius: 28,
            background:
              "linear-gradient(135deg, rgba(5, 150, 105, 0.32) 0%, rgba(6, 182, 212, 0.32) 50%, rgba(245, 158, 11, 0.28) 100%)",
            border: "2.5px solid #34D399",
            boxShadow: `0 0 ${40 * pulseGlow}px rgba(16, 185, 129, 0.65)`,
            transform: `scale(${bannerSpring})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Sparkles size={30} color="#FBBF24" />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 38,
                fontWeight: 900,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                textAlign: "center",
                textShadow: "0 0 24px rgba(16, 185, 129, 0.7)",
              }}
            >
              Aplikasi Hebat = Berfungsi + Aman
            </span>
            <CheckCircle2 size={32} color="#34D399" />
          </div>

          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 18,
              fontWeight: 700,
              color: "#A7F3D0",
              letterSpacing: "0.03em",
            }}
          >
            Melindungi Data Pengguna • Menjaga Kepercayaan Publik • Bersama Novinaldi
          </span>
        </div>
      </div>
    </SceneShell>
  );
};
