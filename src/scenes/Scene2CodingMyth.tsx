import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Layout,
  Network,
  Sparkles,
} from "lucide-react";
import { SCENES_DATA } from "../constants/scenesData";
import { SceneDurationInfo } from "../types";
import { SceneShell } from "../components/layout/SceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

const SPARKS = [
  { id: 1, dx: -170, dy: -95, delay: 130, rot: -25 },
  { id: 2, dx: -95, dy: -135, delay: 145, rot: 18 },
  { id: 3, dx: 0, dy: -150, delay: 160, rot: -10 },
  { id: 4, dx: 110, dy: -130, delay: 175, rot: 22 },
  { id: 5, dx: 185, dy: -85, delay: 190, rot: -18 },
  { id: 6, dx: -140, dy: 90, delay: 155, rot: 14 },
  { id: 7, dx: 145, dy: 95, delay: 170, rot: -20 },
];

export const Scene2CodingMyth: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SCENES_DATA[1];

  // Jendela Aplikasi & Kode Program meluncur masuk dengan rapi & berkilau
  const appSlideIn = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const appTranslateX = interpolate(appSlideIn, [0, 1], [-380, 0]);
  const codeSlideIn = spring({
    frame: frame - 24,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const codeTranslateX = interpolate(codeSlideIn, [0, 1], [380, 0]);

  // Kamera bergeser ke bawah memperlihatkan pondasi pipa jaringan yang retak (~frame 110)
  const cameraPan = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: { damping: 16, stiffness: 80 },
  });
  const stageShiftY = interpolate(cameraPan, [0, 1], [75, -65]);
  const pipeReveal = interpolate(cameraPan, [0, 1], [0.35, 1]);

  return (
    <SceneShell
      scene={scene}
      durationInfo={durationInfo}
      highlightWords={["Coding", "Tidak", "Cukup!"]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 32,
          overflow: "hidden",
          background:
            "linear-gradient(180deg, rgba(15, 23, 42, 0.85) 0%, rgba(30, 41, 59, 0.9) 100%)",
          border: "1.5px solid rgba(245, 158, 11, 0.35)",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.65)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Camera Rig Container that pans vertically */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `translateY(${stageShiftY}px)`,
            gap: 26,
          }}
        >
          {/* TOP LAYER: SHINY UI LAYOUT & CLEAN CODE WINDOWS */}
          <div
            style={{
              display: "flex",
              gap: 28,
              alignItems: "stretch",
              justifyContent: "center",
              width: "92%",
            }}
          >
            {/* Window 1: UI Layout Rapi & Berkilau */}
            <div
              style={{
                flex: 1,
                padding: "24px",
                borderRadius: 24,
                background:
                  "linear-gradient(135deg, rgba(16, 185, 129, 0.16) 0%, rgba(15, 23, 42, 0.94) 100%)",
                border: "2px solid #34D399",
                boxShadow: "0 15px 35px rgba(16, 185, 129, 0.2)",
                transform: `translateX(${appTranslateX}px)`,
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Layout size={32} color="#34D399" />
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#FFFFFF",
                    }}
                  >
                    UI Tampilan Bagus
                  </span>
                </div>
                <Sparkles
                  size={26}
                  color="#FBBF24"
                  style={{
                    transform: `rotate(${(frame * 3) % 360}deg)`,
                  }}
                />
              </div>

              {/* Mockup Buttons & Clean Layout Bars */}
              <div
                style={{
                  height: 36,
                  borderRadius: 10,
                  background: "rgba(52, 211, 153, 0.2)",
                  marginBottom: 12,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 14px",
                  color: "#A7F3D0",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                ✓ Tombol Login & Transfer Berfungsi
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    height: 64,
                    borderRadius: 12,
                    background: "rgba(56, 189, 248, 0.15)",
                    border: "1px solid rgba(56, 189, 248, 0.35)",
                  }}
                />
                <div
                  style={{
                    flex: 1,
                    height: 64,
                    borderRadius: 12,
                    background: "rgba(251, 191, 36, 0.15)",
                    border: "1px solid rgba(251, 191, 36, 0.35)",
                  }}
                />
              </div>
            </div>

            {/* Window 2: Kode Program Jalan */}
            <div
              style={{
                flex: 1,
                padding: "24px",
                borderRadius: 24,
                background:
                  "linear-gradient(135deg, rgba(56, 189, 248, 0.16) 0%, rgba(15, 23, 42, 0.94) 100%)",
                border: "2px solid #38BDF8",
                boxShadow: "0 15px 35px rgba(56, 189, 248, 0.2)",
                transform: `translateX(${codeTranslateX}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Code2 size={32} color="#38BDF8" />
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#FFFFFF",
                    }}
                  >
                    Kode Program Jalan
                  </span>
                </div>
                <CheckCircle2 size={26} color="#34D399" />
              </div>

              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 16,
                  lineHeight: 1.6,
                  color: "#E2E8F0",
                  background: "rgba(2, 6, 23, 0.7)",
                  padding: "14px 16px",
                  borderRadius: 14,
                  border: "1px solid rgba(56, 189, 248, 0.25)",
                }}
              >
                <div style={{ color: "#38BDF8" }}>
                  {"async function sendPayment() {"}
                </div>
                <div style={{ color: "#FBBF24", paddingLeft: 16 }}>
                  {"await api.post('/transfer', data);"}
                </div>
                <div style={{ color: "#34D399" }}>
                  {"  return '200 OK - Compiled!';"}
                </div>
                <div style={{ color: "#38BDF8" }}>{"}"}</div>
              </div>
            </div>
          </div>

          {/* Vertical Pipe Connector Down to Network Foundation */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: pipeReveal,
            }}
          >
            <div
              style={{
                padding: "6px 20px",
                borderRadius: 999,
                background: "rgba(245, 158, 11, 0.2)",
                border: "1.5px solid #FBBF24",
                color: "#FDE68A",
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.06em",
              }}
            >
              ▼ KAMERA MENYOROT PONDASI BAWAH ▼
            </div>
          </div>

          {/* BOTTOM LAYER: CRACKED NETWORK PIPELINE & SPARKS */}
          <div
            style={{
              width: "92%",
              padding: "32px 28px",
              borderRadius: 28,
              background:
                "linear-gradient(180deg, rgba(69, 26, 3, 0.78) 0%, rgba(15, 23, 42, 0.95) 100%)",
              border: "2.5px dashed #F59E0B",
              boxShadow: "0 0 45px rgba(245, 158, 11, 0.3)",
              opacity: pipeReveal,
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 18,
              }}
            >
              <Network size={34} color="#FBBF24" />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 25,
                  fontWeight: 900,
                  color: "#FEF08A",
                }}
              >
                PONDASI PIPA JARINGAN RETAK & BOCOR!
              </span>
            </div>

            {/* Cracked Pipe SVG */}
            <svg width="820" height="120" viewBox="0 0 820 120">
              {/* Pipe Body Left & Right */}
              <rect
                x="20"
                y="36"
                width="355"
                height="48"
                rx="10"
                fill="#1E293B"
                stroke="#F59E0B"
                strokeWidth="3"
              />
              <rect
                x="445"
                y="36"
                width="355"
                height="48"
                rx="10"
                fill="#1E293B"
                stroke="#F59E0B"
                strokeWidth="3"
              />
              {/* Jagged Crack in the Center */}
              <path
                d="M375 30 L398 52 L382 68 L412 92 M445 30 L422 54 L436 72 L408 92"
                stroke="#EF4444"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              <circle
                cx="410"
                cy="60"
                r={18 + Math.sin(frame * 0.3) * 6}
                fill="rgba(245, 158, 11, 0.45)"
              />
            </svg>

            {/* Flying Yellow AlertTriangle Sparks from the Crack */}
            {SPARKS.map((sp) => {
              const localF = Math.max(0, (frame - sp.delay) % 75);
              const p = interpolate(localF, [0, 65], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const x = interpolate(p, [0, 1], [0, sp.dx]);
              const y = interpolate(p, [0, 1], [0, sp.dy]);
              const sparkOpacity =
                frame < 115
                  ? 0
                  : interpolate(p, [0, 0.2, 0.85, 1], [0, 1, 1, 0]);

              return (
                <div
                  key={sp.id}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "56%",
                    transform: `translate(${x - 22}px, ${y - 22}px) rotate(${
                      sp.rot + p * 45
                    }deg) scale(${0.8 + p * 0.4})`,
                    opacity: sparkOpacity,
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "rgba(245, 158, 11, 0.95)",
                    border: "2px solid #FEF08A",
                    boxShadow: "0 0 20px rgba(245, 158, 11, 0.9)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <AlertTriangle size={26} color="#0F172A" strokeWidth={2.5} />
                </div>
              );
            })}

            <span
              style={{
                marginTop: 8,
                fontFamily: "'Inter', sans-serif",
                fontSize: 18,
                fontWeight: 700,
                color: "#FDE68A",
              }}
            >
              Tanpa Keamanan Jaringan, Aplikasi Bagus Berdiri di Atas Pondasi Rapuh
            </span>
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
