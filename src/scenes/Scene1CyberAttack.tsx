import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AlertTriangle,
  Bug,
  Building2,
  Landmark,
  ShieldAlert,
  WifiOff,
} from "lucide-react";
import { SCENES_DATA } from "../constants/scenesData";
import { SceneDurationInfo } from "../types";
import { SceneShell } from "../components/layout/SceneShell";
import { CreatorProfile } from "../components/narrator/CreatorProfile";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

interface BugSwarmItem {
  id: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  delay: number;
  speedFrames: number;
}

const BUG_SWARM: BugSwarmItem[] = [
  { id: 1, startX: -480, startY: -180, targetX: -210, targetY: 15, delay: 40, speedFrames: 75 },
  { id: 2, startX: -520, startY: 40, targetX: -195, targetY: 35, delay: 75, speedFrames: 70 },
  { id: 3, startX: -460, startY: 220, targetX: -220, targetY: 50, delay: 110, speedFrames: 80 },
  { id: 4, startX: 480, startY: -160, targetX: 210, targetY: 15, delay: 55, speedFrames: 75 },
  { id: 5, startX: 520, startY: 60, targetX: 195, targetY: 35, delay: 90, speedFrames: 70 },
  { id: 6, startX: 460, startY: 230, targetX: 220, targetY: 55, delay: 125, speedFrames: 80 },
  { id: 7, startX: -490, startY: -90, targetX: -205, targetY: 20, delay: 165, speedFrames: 70 },
  { id: 8, startX: 490, startY: -90, targetX: 205, targetY: 20, delay: 180, speedFrames: 70 },
];

export const Scene1CyberAttack: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SCENES_DATA[0];

  // Building cards entrance
  const bankCardSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 13, stiffness: 110 },
  });
  const govCardSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 13, stiffness: 110 },
  });

  // Impact & Glitch trigger dimulai saat bug pertama menyentuh gedung (~frame 105)
  const isUnderAttack = frame > 100;
  const glitchIntensity = isUnderAttack
    ? interpolate(Math.sin(frame * 1.9), [-1, 1], [0, 1])
    : 0;
  const glitchX = isUnderAttack ? Math.sin(frame * 2.7) * 6 * glitchIntensity : 0;
  const glitchY = isUnderAttack ? Math.cos(frame * 3.1) * 4 * glitchIntensity : 0;

  // Blinking warning banner
  const alertBannerPop = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: { damping: 12, stiffness: 150 },
  });
  const alertBlink = Math.sin(frame * 0.35) > 0 ? 1 : 0.55;

  return (
    <SceneShell
      scene={scene}
      durationInfo={durationInfo}
      highlightWords={["Serangan", "Siber", "Terus", "Terjadi?"]}
      topSlot={<CreatorProfile mode="hero" size="md" />}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          borderRadius: 32,
          background:
            "radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.14) 0%, rgba(15, 23, 42, 0.72) 70%)",
          border: `1.5px solid ${
            isUnderAttack
              ? "rgba(239, 68, 68, 0.55)"
              : "rgba(56, 189, 248, 0.28)"
          }`,
          boxShadow: isUnderAttack
            ? "0 0 50px rgba(239, 68, 68, 0.25), inset 0 0 40px rgba(239, 68, 68, 0.12)"
            : "0 20px 50px rgba(0, 0, 0, 0.6)",
        }}
      >
        {/* Radar Grid Circles SVG */}
        <svg
          width="960"
          height="780"
          viewBox="0 0 960 780"
          style={{ position: "absolute", inset: 0, opacity: 0.32 }}
        >
          <circle
            cx="480"
            cy="390"
            r="160"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeDasharray="8 8"
            fill="none"
          />
          <circle
            cx="480"
            cy="390"
            r="290"
            stroke="#EF4444"
            strokeWidth="1.5"
            strokeDasharray="10 10"
            fill="none"
          />
          <circle
            cx="480"
            cy="390"
            r="410"
            stroke="#64748B"
            strokeWidth="1"
            fill="none"
          />
          {/* Connecting network line between Bank & Gov */}
          <line
            x1="270"
            y1="400"
            x2="690"
            y2="400"
            stroke={isUnderAttack ? "#EF4444" : "#38BDF8"}
            strokeWidth="3"
            strokeDasharray="10 8"
          />
        </svg>

        {/* BLINKING WARNING BANNER AT TOP OF STAGE */}
        <div
          style={{
            position: "absolute",
            top: 28,
            transform: `scale(${alertBannerPop})`,
            opacity: isUnderAttack ? alertBlink : 0,
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 28px",
            borderRadius: 999,
            background:
              "linear-gradient(90deg, rgba(185, 28, 28, 0.92) 0%, rgba(239, 68, 68, 0.92) 100%)",
            border: "2px solid #FCA5A5",
            boxShadow: "0 0 30px rgba(239, 68, 68, 0.8)",
            zIndex: 20,
          }}
        >
          <AlertTriangle size={26} color="#FEF08A" />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 20,
              fontWeight: 900,
              letterSpacing: "0.08em",
              color: "#FFFFFF",
            }}
          >
            WARNING: CYBER ATTACK & SYSTEM GLITCH DETECTED!
          </span>
          <ShieldAlert size={26} color="#FEF08A" />
        </div>

        {/* TWO TARGET INFRASTRUCTURE BUILDINGS (BANK & GOVERNMENT) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 80,
            marginTop: 30,
            zIndex: 10,
          }}
        >
          {/* 1. GEDUNG BANK (Landmark) */}
          <div
            style={{
              width: 370,
              padding: "30px 26px",
              borderRadius: 28,
              background: "rgba(15, 23, 42, 0.9)",
              border: `2.5px solid ${
                isUnderAttack ? "#EF4444" : "#38BDF8"
              }`,
              boxShadow: isUnderAttack
                ? "6px 0 0 rgba(239, 68, 68, 0.65), -6px 0 0 rgba(6, 182, 212, 0.65), 0 0 35px rgba(239, 68, 68, 0.5)"
                : "0 15px 35px rgba(0, 0, 0, 0.5)",
              transform: `scale(${bankCardSpring}) translate(${glitchX}px, ${glitchY}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: 26,
                background: isUnderAttack
                  ? "rgba(239, 68, 68, 0.2)"
                  : "rgba(56, 189, 248, 0.16)",
                border: `2px solid ${isUnderAttack ? "#F87171" : "#38BDF8"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
              }}
            >
              <Landmark
                size={64}
                color={isUnderAttack ? "#F87171" : "#38BDF8"}
                strokeWidth={2}
              />
            </div>

            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 25,
                fontWeight: 800,
                color: "#FFFFFF",
                marginBottom: 6,
              }}
            >
              Layanan Perbankan
            </span>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 14px",
                borderRadius: 999,
                background: isUnderAttack
                  ? "rgba(239, 68, 68, 0.25)"
                  : "rgba(16, 185, 129, 0.2)",
                border: `1px solid ${isUnderAttack ? "#EF4444" : "#10B981"}`,
              }}
            >
              {isUnderAttack && <WifiOff size={15} color="#FCA5A5" />}
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  fontWeight: 800,
                  color: isUnderAttack ? "#FCA5A5" : "#6EE7B7",
                }}
              >
                {isUnderAttack ? "SERVICE DISRUPTED" : "ONLINE BANKING"}
              </span>
            </div>
          </div>

          {/* 2. GEDUNG PEMERINTAHAN (Building2) */}
          <div
            style={{
              width: 370,
              padding: "30px 26px",
              borderRadius: 28,
              background: "rgba(15, 23, 42, 0.9)",
              border: `2.5px solid ${
                isUnderAttack ? "#EF4444" : "#F59E0B"
              }`,
              boxShadow: isUnderAttack
                ? "-6px 0 0 rgba(239, 68, 68, 0.65), 6px 0 0 rgba(245, 158, 11, 0.65), 0 0 35px rgba(239, 68, 68, 0.5)"
                : "0 15px 35px rgba(0, 0, 0, 0.5)",
              transform: `scale(${govCardSpring}) translate(${-glitchX}px, ${glitchY}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: 26,
                background: isUnderAttack
                  ? "rgba(239, 68, 68, 0.2)"
                  : "rgba(245, 158, 11, 0.16)",
                border: `2px solid ${isUnderAttack ? "#F87171" : "#FBBF24"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
              }}
            >
              <Building2
                size={64}
                color={isUnderAttack ? "#F87171" : "#FBBF24"}
                strokeWidth={2}
              />
            </div>

            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 25,
                fontWeight: 800,
                color: "#FFFFFF",
                marginBottom: 6,
              }}
            >
              Situs Pemerintahan
            </span>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 14px",
                borderRadius: 999,
                background: isUnderAttack
                  ? "rgba(239, 68, 68, 0.25)"
                  : "rgba(16, 185, 129, 0.2)",
                border: `1px solid ${isUnderAttack ? "#EF4444" : "#10B981"}`,
              }}
            >
              {isUnderAttack && <Bug size={15} color="#FCA5A5" />}
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  fontWeight: 800,
                  color: isUnderAttack ? "#FCA5A5" : "#6EE7B7",
                }}
              >
                {isUnderAttack ? "BREACHED & INFILTRATED" : "PUBLIC PORTAL"}
              </span>
            </div>
          </div>
        </div>

        {/* MOVING RED BUG / VIRUS PARTICLES LAUNCHING FROM EDGES */}
        {BUG_SWARM.map((bug) => {
          const localFrame = Math.max(0, (frame - bug.delay) % (bug.speedFrames + 35));
          const progress = interpolate(
            localFrame,
            [0, bug.speedFrames],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          const currentX = interpolate(progress, [0, 1], [bug.startX, bug.targetX]);
          const currentY = interpolate(progress, [0, 1], [bug.startY, bug.targetY]);
          const angle =
            (Math.atan2(bug.targetY - bug.startY, bug.targetX - bug.startX) *
              180) /
              Math.PI +
            90;
          const bugOpacity =
            frame < bug.delay
              ? 0
              : interpolate(progress, [0, 0.15, 0.9, 1], [0, 1, 1, 0.2]);
          const impactPulse = progress > 0.85 ? 1.35 : 1;

          return (
            <div
              key={bug.id}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(${currentX - 28}px, ${currentY - 28}px) scale(${impactPulse}) rotate(${angle}deg)`,
                opacity: bugOpacity,
                width: 56,
                height: 56,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(239, 68, 68, 0.95) 0%, rgba(153, 27, 27, 0.9) 100%)",
                border: "2px solid #FCA5A5",
                boxShadow: "0 0 24px rgba(239, 68, 68, 0.95)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 18,
              }}
            >
              <Bug size={30} color="#FFFFFF" />
            </div>
          );
        })}

        {/* Bottom Caption Pill inside Stage */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            padding: "10px 24px",
            borderRadius: 16,
            background: "rgba(15, 23, 42, 0.88)",
            border: "1px solid rgba(239, 68, 68, 0.4)",
            color: "#FCA5A5",
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          Serangan Malware & Eksploitasi Jaringan Menyerang Infrastruktur Vital
        </div>
      </div>
    </SceneShell>
  );
};
