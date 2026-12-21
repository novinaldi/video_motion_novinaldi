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
  Clock,
  FolderKanban,
  Heart,
  Home,
  Laptop,
  Moon,
  Sun,
} from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { SENIOR_DEV_SCENES } from "../constants/seniorDevData";
import { SENIOR_DEV_CONFIG } from "../constants/seniorDevConfig";
import { SeniorDevSceneShell } from "../components/SeniorDevSceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

const DEADLINE_ITEMS = [
  { label: "Deadline API Klien", badge: "URGENT", delay: 110, color: "#F87171" },
  { label: "Revisi Dashboard", badge: "MALAM INI", delay: 145, color: "#FBBF24" },
  { label: "Deploy Produksi", badge: "02:00 AM", delay: 180, color: "#38BDF8" },
];

export const Scene2FamilyDeadline: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SENIOR_DEV_SCENES[1];

  // Transisi visual Siang (frame 0..110) -> Malam Sunyi (frame 110..end)
  const nightMix = interpolate(frame, [70, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const leftCard = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const rightCard = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  // Jam malam terus berputar dari 21:00 -> 01:15
  const totalMinutes = Math.floor(
    interpolate(frame, [60, 420], [21 * 60, 25 * 60 + 15], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const displayHour = String(Math.floor(totalMinutes / 60) % 24).padStart(2, "0");
  const displayMin = String(totalMinutes % 60).padStart(2, "0");

  // Floating Zzz animation when kids are asleep
  const zzzCycle = (frame % 90) / 90;
  const zzzY = interpolate(zzzCycle, [0, 1], [0, -34]);
  const zzzOpacity = interpolate(zzzCycle, [0, 0.25, 0.85, 1], [0, 1, 1, 0]);

  return (
    <SeniorDevSceneShell
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="dock"
    >
      {/* Contextual SFX: typing sound saat malam tiba & laptop dibuka */}
      <Sequence from={105} durationInFrames={65}>
        <Audio
          src={staticFile(SENIOR_DEV_CONFIG.sfx.typing)}
          volume={SENIOR_DEV_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={145} durationInFrames={20}>
        <Audio
          src={staticFile(SENIOR_DEV_CONFIG.sfx.pop)}
          volume={SENIOR_DEV_CONFIG.actionSfxVolume * 0.9}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 36,
          background:
            "linear-gradient(180deg, rgba(15, 23, 42, 0.84) 0%, rgba(17, 24, 39, 0.92) 100%)",
          border: "1.5px solid rgba(245, 158, 11, 0.35)",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.6)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "30px 30px",
          overflow: "hidden",
          gap: 22,
        }}
      >
        {/* TOP SKY TRANSITION BAR: SIANG (KERJA & KELUARGA) -> MALAM (BUKA LAPTOP) */}
        <div
          style={{
            width: "100%",
            height: 112,
            borderRadius: 24,
            background: `linear-gradient(90deg, rgba(245, 158, 11, ${
              0.24 - nightMix * 0.14
            }) 0%, rgba(30, 58, 138, ${0.22 + nightMix * 0.28}) 100%)`,
            border: "1.5px solid rgba(255,255,255,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 28px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Left: Siang */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              opacity: 1 - nightMix * 0.35,
            }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: "50%",
                background: "rgba(251, 191, 36, 0.22)",
                border: "2px solid #FBBF24",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sun size={30} color="#FBBF24" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 20,
                  fontWeight: 900,
                  color: "#FEF08A",
                }}
              >
                SIANG HARI
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#CBD5E1",
                }}
              >
                Kerja & Urus Keluarga
              </div>
            </div>
          </div>

          {/* Moving Progress Dot along Day->Night Line */}
          <div
            style={{
              flex: 1,
              margin: "0 24px",
              height: 4,
              borderRadius: 99,
              background: "rgba(255,255,255,0.12)",
              position: "relative",
            }}
          >
            <div
              style={{
                width: `${nightMix * 100}%`,
                height: "100%",
                borderRadius: 99,
                background: "linear-gradient(90deg, #FBBF24, #38BDF8)",
              }}
            />
          </div>

          {/* Right: Malam */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              opacity: 0.45 + nightMix * 0.55,
            }}
          >
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 20,
                  fontWeight: 900,
                  color: "#7DD3FC",
                }}
              >
                LARUT MALAM • {displayHour}:{displayMin}
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#CBD5E1",
                }}
              >
                Anak Tidur, Laptop Nyala
              </div>
            </div>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: "50%",
                background: "rgba(56, 189, 248, 0.22)",
                border: "2px solid #38BDF8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Moon size={30} color="#38BDF8" />
            </div>
          </div>
        </div>

        {/* MIDDLE TWO-COLUMN STORY CARDS */}
        <div
          style={{
            display: "flex",
            gap: 24,
            flex: 1,
            alignItems: "stretch",
          }}
        >
          {/* Left Card: Keluarga & Anak Sudah Tidur */}
          <div
            style={{
              flex: 1,
              borderRadius: 28,
              background:
                "linear-gradient(160deg, rgba(245, 158, 11, 0.14) 0%, rgba(15, 23, 42, 0.92) 100%)",
              border: "2px solid rgba(251, 191, 36, 0.42)",
              padding: "28px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
              transform: `scale(${leftCard})`,
              position: "relative",
            }}
          >
            {/* Floating Zzz Indicator */}
            <div
              style={{
                position: "absolute",
                top: 28,
                right: 30,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 24,
                fontWeight: 900,
                color: "#7DD3FC",
                transform: `translateY(${zzzY}px)`,
                opacity: nightMix * zzzOpacity,
              }}
            >
              Zzz...
            </div>

            <div
              style={{
                width: 118,
                height: 118,
                borderRadius: 30,
                background: "rgba(245, 158, 11, 0.18)",
                border: "2px solid #FBBF24",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <Home size={56} color="#FBBF24" />
              <div
                style={{
                  position: "absolute",
                  right: -10,
                  bottom: -10,
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "#EF4444",
                  border: "3px solid #0F172A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Heart size={22} color="#FFFFFF" fill="#FFFFFF" />
              </div>
            </div>

            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 26,
                fontWeight: 900,
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              Tanggung Jawab Keluarga
            </div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 18,
                fontWeight: 600,
                color: "#CBD5E1",
                textAlign: "center",
                lineHeight: 1.45,
              }}
            >
              Menikah & punya anak berarti waktu siang penuh untuk kerja dan keluarga.
            </div>
          </div>

          {/* Right Card: Laptop Malam & Deadline Menumpuk */}
          <div
            style={{
              flex: 1.15,
              borderRadius: 28,
              background:
                "linear-gradient(160deg, rgba(56, 189, 248, 0.15) 0%, rgba(15, 23, 42, 0.94) 100%)",
              border: "2px solid rgba(56, 189, 248, 0.45)",
              padding: "26px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: `scale(${rightCard})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 16,
                    background: "rgba(56, 189, 248, 0.18)",
                    border: "1.5px solid #38BDF8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Laptop size={30} color="#38BDF8" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 23,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    Shift Coding Malam
                  </div>
                  <div
                    style={{
                      fontFamily: "monospace",
                      fontSize: 14,
                      fontWeight: 700,
                      color: "#FBBF24",
                    }}
                  >
                    MODE: TANPA BANTUAN AI
                  </div>
                </div>
              </div>
              <Clock size={28} color="#94A3B8" />
            </div>

            {/* Cascading Project Deadlines */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                marginTop: 18,
              }}
            >
              {DEADLINE_ITEMS.map((item, idx) => {
                const p = spring({
                  frame: Math.max(0, frame - item.delay),
                  fps,
                  config: { damping: 14, stiffness: 130 },
                });
                return (
                  <div
                    key={idx}
                    style={{
                      transform: `translateX(${interpolate(p, [0, 1], [65, 0])}px)`,
                      opacity: p,
                      padding: "14px 18px",
                      borderRadius: 16,
                      background: "rgba(9, 13, 26, 0.85)",
                      border: `1.5px solid ${item.color}66`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <FolderKanban size={22} color={item.color} />
                      <span
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontSize: 18,
                          fontWeight: 800,
                          color: "#F8FAFC",
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 999,
                        background: `${item.color}25`,
                        color: item.color,
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 12,
                        fontWeight: 900,
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SeniorDevSceneShell>
  );
};
