import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Activity,
  AlertOctagon,
  Database,
  Flame,
  Server,
  ShieldOff,
} from "lucide-react";
import { SCENES_DATA } from "../constants/scenesData";
import { SceneDurationInfo } from "../types";
import { SceneShell } from "../components/layout/SceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

interface PipeDef {
  id: number;
  label: string;
  startX: number;
  startY: number;
}

const PIPES: PipeDef[] = [
  { id: 1, label: "PORT 22 • SSH TERBUKA", startX: -390, startY: -210 },
  { id: 2, label: "API TANPA RATE-LIMIT", startX: 390, startY: -210 },
  { id: 3, label: "JALUR DATABASE BOCOR", startX: -390, startY: 210 },
  { id: 4, label: "TRAFIK DDoS TAK TERFILTER", startX: 390, startY: 210 },
];

export const Scene5ServerOverload: React.FC<SceneProps> = ({
  durationInfo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SCENES_DATA[4];

  const serverSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 13, stiffness: 120 },
  });

  // Beban server naik dari 32% ke 99% (System Overload) seiring serbuan titik trafik merah
  const cpuLoad = Math.round(
    interpolate(frame, [20, 140], [32, 99], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const isOverloaded = cpuLoad >= 85;
  const shakeX = isOverloaded ? Math.sin(frame * 2.4) * 5 : 0;
  const shakeY = isOverloaded ? Math.cos(frame * 2.8) * 4 : 0;

  // Buat 28 titik trafik merah (7 per pipa) yang bergerak cepat menyerbu masuk ke Server Utama
  const trafficDots: Array<{
    pipeIndex: number;
    dotIndex: number;
    speed: number;
    offset: number;
  }> = [];
  for (let p = 0; p < 4; p++) {
    for (let d = 0; d < 7; d++) {
      trafficDots.push({
        pipeIndex: p,
        dotIndex: d,
        speed: 48 + (d % 3) * 8,
        offset: d * 11 + p * 7,
      });
    }
  }

  return (
    <SceneShell
      scene={scene}
      durationInfo={durationInfo}
      highlightWords={["Titik", "Lemah", "Perbankan", "Pemerintah"]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 32,
          overflow: "hidden",
          background: isOverloaded
            ? "radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.24) 0%, rgba(15, 23, 42, 0.92) 72%)"
            : "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.14) 0%, rgba(15, 23, 42, 0.9) 72%)",
          border: `2px solid ${
            isOverloaded
              ? "rgba(239, 68, 68, 0.65)"
              : "rgba(56, 189, 248, 0.35)"
          }`,
          boxShadow: isOverloaded
            ? "0 0 55px rgba(239, 68, 68, 0.35)"
            : "0 20px 50px rgba(0, 0, 0, 0.65)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* 4 JALUR PIPA JARINGAN MENUJU SERVER UTAMA */}
        <svg
          width="980"
          height="760"
          viewBox="-490 -380 980 760"
          style={{ position: "absolute", inset: 0 }}
        >
          {PIPES.map((pipe) => (
            <g key={pipe.id}>
              {/* Outer Leaking Pipe Casing */}
              <line
                x1={pipe.startX}
                y1={pipe.startY}
                x2={0}
                y2={0}
                stroke="#1E293B"
                strokeWidth="30"
                strokeLinecap="round"
              />
              {/* Inner Dashed Red Flow Line */}
              <line
                x1={pipe.startX}
                y1={pipe.startY}
                x2={0}
                y2={0}
                stroke={isOverloaded ? "#EF4444" : "#F59E0B"}
                strokeWidth="6"
                strokeDasharray="14 12"
              />
            </g>
          ))}
        </svg>

        {/* PULUHAN TITIK TRAFIK MERAH BERGERAK CEPAT MENYERBU MASUK */}
        {trafficDots.map((item, idx) => {
          const pipe = PIPES[item.pipeIndex];
          const progress =
            ((frame + item.offset) % item.speed) / item.speed;
          const x = interpolate(progress, [0, 1], [pipe.startX, 0]);
          const y = interpolate(progress, [0, 1], [pipe.startY, 0]);
          const scale = interpolate(progress, [0, 0.8, 1], [0.7, 1.15, 0.4]);

          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 22,
                height: 22,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, #FEF08A 0%, #EF4444 55%, #991B1B 100%)",
                boxShadow: "0 0 18px #EF4444",
                transform: `translate(${x - 11}px, ${y - 11}px) scale(${scale})`,
                zIndex: 12,
              }}
            />
          );
        })}

        {/* 4 CORNER LABELS FOR LEAKING PIPES */}
        {PIPES.map((pipe) => (
          <div
            key={pipe.id}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(${pipe.startX * 0.86 - 135}px, ${
                pipe.startY * 1.05 - 26
              }px)`,
              width: 270,
              padding: "10px 14px",
              borderRadius: 14,
              background: "rgba(15, 23, 42, 0.94)",
              border: "1.5px solid #EF4444",
              boxShadow: "0 8px 20px rgba(0, 0, 0, 0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              zIndex: 18,
            }}
          >
            <ShieldOff size={18} color="#F87171" />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 800,
                color: "#FECACA",
              }}
            >
              {pipe.label}
            </span>
          </div>
        ))}

        {/* CENTRAL MAIN SERVER & DATABASE NODE */}
        <div
          style={{
            width: 340,
            padding: "28px 26px",
            borderRadius: 32,
            background: "rgba(15, 23, 42, 0.96)",
            border: `3.5px solid ${isOverloaded ? "#EF4444" : "#38BDF8"}`,
            boxShadow: isOverloaded
              ? "0 0 60px rgba(239, 68, 68, 0.85), inset 0 0 30px rgba(239, 68, 68, 0.3)"
              : "0 20px 50px rgba(0, 0, 0, 0.7)",
            transform: `scale(${serverSpring}) translate(${shakeX}px, ${shakeY}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 25,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 14,
            }}
          >
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 22,
                background: isOverloaded
                  ? "rgba(239, 68, 68, 0.22)"
                  : "rgba(56, 189, 248, 0.16)",
                border: `2px solid ${isOverloaded ? "#F87171" : "#38BDF8"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Server
                size={46}
                color={isOverloaded ? "#F87171" : "#38BDF8"}
              />
            </div>
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 22,
                background: isOverloaded
                  ? "rgba(239, 68, 68, 0.22)"
                  : "rgba(245, 158, 11, 0.16)",
                border: `2px solid ${isOverloaded ? "#F87171" : "#FBBF24"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Database
                size={46}
                color={isOverloaded ? "#F87171" : "#FBBF24"}
              />
            </div>
          </div>

          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 23,
              fontWeight: 900,
              color: "#FFFFFF",
              marginBottom: 8,
            }}
          >
            SERVER UTAMA PUSAT
          </span>

          {/* Overload Progress Bar */}
          <div
            style={{
              width: "100%",
              height: 18,
              borderRadius: 999,
              background: "#1E293B",
              overflow: "hidden",
              border: "1px solid #475569",
              marginBottom: 12,
            }}
          >
            <div
              style={{
                width: `${cpuLoad}%`,
                height: "100%",
                background: isOverloaded
                  ? "linear-gradient(90deg, #F59E0B 0%, #EF4444 100%)"
                  : "linear-gradient(90deg, #06B6D4 0%, #38BDF8 100%)",
              }}
            />
          </div>

          {/* Status Indicator Pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 18px",
              borderRadius: 999,
              background: isOverloaded
                ? "rgba(239, 68, 68, 0.28)"
                : "rgba(56, 189, 248, 0.2)",
              border: `1.5px solid ${isOverloaded ? "#EF4444" : "#38BDF8"}`,
            }}
          >
            {isOverloaded ? (
              <Flame size={20} color="#FEF08A" />
            ) : (
              <Activity size={20} color="#38BDF8" />
            )}
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 900,
                color: isOverloaded ? "#FEF08A" : "#E0F2FE",
                letterSpacing: "0.05em",
              }}
            >
              {isOverloaded
                ? `SYSTEM OVERLOAD (${cpuLoad}%)`
                : `TRAFFIC LOAD (${cpuLoad}%)`}
            </span>
            {isOverloaded && <AlertOctagon size={18} color="#FCA5A5" />}
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
