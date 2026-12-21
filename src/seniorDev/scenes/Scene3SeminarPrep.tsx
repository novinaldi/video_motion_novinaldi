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
  BookOpen,
  Clock,
  FileText,
  Globe,
  Layers,
  Mic,
  Presentation,
  Search,
} from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { SENIOR_DEV_SCENES } from "../constants/seniorDevData";
import { SENIOR_DEV_CONFIG } from "../constants/seniorDevConfig";
import { SeniorDevSceneShell } from "../components/SeniorDevSceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

const BROWSER_TABS = [
  { title: "Official Documentation (320 hal)", tag: "DOCS", color: "#38BDF8", delay: 45, x: -30, y: 0 },
  { title: "StackOverflow Thread #48291", tag: "FORUM", color: "#F59E0B", delay: 80, x: 25, y: 84 },
  { title: "Best Practice Whitepaper.pdf", tag: "PDF", color: "#F87171", delay: 115, x: -18, y: 168 },
  { title: "GitHub Repo & Live Demo Code", tag: "CODE", color: "#A78BFA", delay: 150, x: 32, y: 252 },
  { title: "Slide_Workshop_Final_Rev7.pptx", tag: "SLIDE", color: "#34D399", delay: 195, x: 0, y: 336 },
];

export const Scene3SeminarPrep: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SENIOR_DEV_SCENES[2];

  const headerSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Stopwatch naik dari 00:15 -> 04:45 Jam menyusun materi
  const elapsedMins = Math.floor(
    interpolate(frame, [30, 420], [15, 285], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const hrs = String(Math.floor(elapsedMins / 60)).padStart(2, "0");
  const mins = String(elapsedMins % 60).padStart(2, "0");
  const clockSpin = (frame * 3.2) % 360;

  return (
    <SeniorDevSceneShell
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="dock"
    >
      {/* Contextual Click SFX saat tab referensi dibuka beruntun */}
      {[48, 84, 118, 154].map((startF, i) => (
        <Sequence key={i} from={startF} durationInFrames={16}>
          <Audio
            src={staticFile(SENIOR_DEV_CONFIG.sfx.click)}
            volume={SENIOR_DEV_CONFIG.actionSfxVolume * 0.9}
          />
        </Sequence>
      ))}
      <Sequence from={198} durationInFrames={20}>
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
            "radial-gradient(circle at 50% 35%, rgba(56, 189, 248, 0.15) 0%, rgba(15, 23, 42, 0.90) 75%)",
          border: "1.5px solid rgba(56, 189, 248, 0.35)",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.6)",
          display: "flex",
          flexDirection: "column",
          padding: "28px 32px",
          overflow: "hidden",
          gap: 20,
        }}
      >
        {/* TOP SEMINAR HEADER & RUNNING STOPWATCH */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 24px",
            borderRadius: 24,
            background: "rgba(9, 13, 26, 0.85)",
            border: "1.5px solid rgba(56, 189, 248, 0.42)",
            transform: `scale(${headerSpring})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                background: "rgba(56, 189, 248, 0.18)",
                border: "2px solid #38BDF8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Presentation size={34} color="#38BDF8" />
            </div>
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 23,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                <Mic size={20} color="#FBBF24" />
                Undangan Seminar & Workshop
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#94A3B8",
                }}
              >
                Riset Manual + Susun Slide dari Nol
              </div>
            </div>
          </div>

          {/* Live Stopwatch Pill */}
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 16,
              background: "rgba(245, 158, 11, 0.18)",
              border: "1.5px solid #FBBF24",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Clock
              size={24}
              color="#FBBF24"
              style={{ transform: `rotate(${clockSpin}deg)` }}
            />
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 22,
                fontWeight: 900,
                color: "#FEF08A",
              }}
            >
              {hrs}:{mins} JAM
            </span>
          </div>
        </div>

        {/* CASCADING LAYERED BROWSER TABS & DOCS */}
        <div
          style={{
            position: "relative",
            flex: 1,
            width: "100%",
            marginTop: 8,
          }}
        >
          {BROWSER_TABS.map((tab, idx) => {
            const p = spring({
              frame: Math.max(0, frame - tab.delay),
              fps,
              config: { damping: 14, stiffness: 125 },
            });
            const slideX = interpolate(
              p,
              [0, 1],
              [idx % 2 === 0 ? -180 : 180, tab.x]
            );
            const hoverFloat = Math.sin(frame * 0.05 + idx * 1.1) * 4;
            const IconComp =
              idx === 0
                ? BookOpen
                : idx === 1
                ? Search
                : idx === 2
                ? FileText
                : idx === 3
                ? Globe
                : Layers;

            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: tab.y,
                  width: 780,
                  marginLeft: -390,
                  transform: `translate(${slideX}px, ${hoverFloat}px) scale(${interpolate(
                    p,
                    [0, 1],
                    [0.9, 1]
                  )})`,
                  opacity: p,
                  padding: "16px 24px",
                  borderRadius: 20,
                  background: "rgba(15, 23, 42, 0.96)",
                  border: `2px solid ${tab.color}88`,
                  boxShadow: `0 14px 32px rgba(0,0,0,0.55), 0 0 18px ${tab.color}22`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 13,
                      background: `${tab.color}22`,
                      border: `1.5px solid ${tab.color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <IconComp size={24} color={tab.color} />
                  </div>
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 21,
                      fontWeight: 800,
                      color: "#F8FAFC",
                    }}
                  >
                    {tab.title}
                  </span>
                </div>

                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: 999,
                    background: `${tab.color}26`,
                    border: `1px solid ${tab.color}`,
                    color: tab.color,
                    fontFamily: "monospace",
                    fontSize: 13,
                    fontWeight: 900,
                  }}
                >
                  TAB #{idx + 1} • {tab.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </SeniorDevSceneShell>
  );
};
