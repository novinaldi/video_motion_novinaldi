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
  AlertCircle,
  Bug,
  CheckCircle2,
  Clock,
  Coffee,
  Search,
  Terminal,
} from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { SENIOR_DEV_SCENES } from "../constants/seniorDevData";
import { SENIOR_DEV_CONFIG } from "../constants/seniorDevConfig";
import { SeniorDevSceneShell } from "../components/SeniorDevSceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

const CODE_LINES = [
  { num: 39, code: "const config = loadProductionEnv();", isError: false },
  { num: 40, code: "await database.connect(config.dsn);", isError: false },
  { num: 41, code: "if (session.expired && !token.valid) {", isError: false },
  { num: 42, code: "  return retryAuth(user.id, false); // ← BUG!", isError: true },
  { num: 43, code: "}", isError: false },
  { num: 44, code: "server.listen(process.env.PORT || 8080);", isError: false },
];

export const Scene4BugHunt: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SENIOR_DEV_SCENES[3];

  const editorSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Bug ketemu di sekitar 76% durasi scene (~frame 710 dari ~940)
  const solvedFrame = Math.floor(durationInfo.baseDurationInFrames * 0.76);
  const isSolved = frame >= solvedFrame;

  // Kaca pembesar (Search) menyusuri baris kode mencari bug sebelum ketemu
  const scanX = isSolved
    ? 230
    : Math.sin(frame * 0.055) * 240 + Math.cos(frame * 0.09) * 60;
  const scanY = isSolved
    ? 10
    : Math.cos(frame * 0.07) * 95;

  // Bug icon kecil bergerak-gerak sebelum tertangkap
  const bugShake = isSolved ? 0 : Math.sin(frame * 0.35) * 8;

  // 2 Gelas Kopi habis seiring begadang dari jam 00:30 -> 03:20
  const coffeeLevel = interpolate(frame, [40, solvedFrame], [100, 8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cupsDrank = coffeeLevel < 55 ? (coffeeLevel < 18 ? 2 : 1) : 0;

  const minsAfterMidnight = Math.floor(
    interpolate(frame, [20, solvedFrame], [30, 200], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const hh = String(Math.floor(minsAfterMidnight / 60)).padStart(2, "0");
  const mm = String(minsAfterMidnight % 60).padStart(2, "0");

  const solvedPop = spring({
    frame: Math.max(0, frame - solvedFrame),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <SeniorDevSceneShell
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="dock"
    >
      {/* Contextual SFX: typing sound saat debugging & pop saat bug ketemu */}
      <Sequence from={35} durationInFrames={70}>
        <Audio
          src={staticFile(SENIOR_DEV_CONFIG.sfx.typing)}
          volume={SENIOR_DEV_CONFIG.actionSfxVolume * 0.9}
        />
      </Sequence>
      <Sequence from={320} durationInFrames={65}>
        <Audio
          src={staticFile(SENIOR_DEV_CONFIG.sfx.typing)}
          volume={SENIOR_DEV_CONFIG.actionSfxVolume * 0.8}
        />
      </Sequence>
      <Sequence from={solvedFrame} durationInFrames={24}>
        <Audio
          src={staticFile(SENIOR_DEV_CONFIG.sfx.pop)}
          volume={SENIOR_DEV_CONFIG.actionSfxVolume * 1.1}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: 36,
          background:
            "radial-gradient(circle at 50% 42%, rgba(239, 68, 68, 0.14) 0%, rgba(15, 23, 42, 0.92) 72%)",
          border: `1.5px solid ${
            isSolved ? "rgba(52, 211, 153, 0.55)" : "rgba(248, 113, 113, 0.42)"
          }`,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "28px 30px",
          gap: 20,
          overflow: "hidden",
        }}
      >
        {/* TOP IDE CODE EDITOR WINDOW */}
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: "#0B1020",
            border: `2px solid ${isSolved ? "#34D399" : "#EF4444"}66`,
            boxShadow: isSolved
              ? "0 0 36px rgba(52, 211, 153, 0.28)"
              : "0 0 36px rgba(239, 68, 68, 0.22)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            position: "relative",
            transform: `scale(${editorSpring})`,
          }}
        >
          {/* IDE Title Bar */}
          <div
            style={{
              height: 52,
              background: "#131B31",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              padding: "0 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 13, height: 13, borderRadius: "50%", background: "#EF4444" }} />
              <span style={{ width: 13, height: 13, borderRadius: "50%", background: "#F59E0B" }} />
              <span style={{ width: 13, height: 13, borderRadius: "50%", background: "#10B981" }} />
              <Terminal size={18} color="#94A3B8" style={{ marginLeft: 10 }} />
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#CBD5E1",
                }}
              >
                authService.ts — Production Debug
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "4px 12px",
                borderRadius: 999,
                background: isSolved
                  ? "rgba(16, 185, 129, 0.22)"
                  : "rgba(239, 68, 68, 0.24)",
                border: `1px solid ${isSolved ? "#34D399" : "#F87171"}`,
              }}
            >
              {isSolved ? (
                <CheckCircle2 size={16} color="#34D399" />
              ) : (
                <AlertCircle size={16} color="#F87171" />
              )}
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 13,
                  fontWeight: 900,
                  color: isSolved ? "#A7F3D0" : "#FECACA",
                }}
              >
                {isSolved ? "SOLUSI KETEMU!" : "1 ERROR MEMBANDEL"}
              </span>
            </div>
          </div>

          {/* Code Lines */}
          <div
            style={{
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              position: "relative",
              flex: 1,
              justifyContent: "center",
            }}
          >
            {CODE_LINES.map((line) => {
              const highlightError = line.isError && !isSolved;
              const highlightFixed = line.isError && isSolved;
              return (
                <div
                  key={line.num}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    padding: "10px 16px",
                    borderRadius: 12,
                    background: highlightFixed
                      ? "rgba(16, 185, 129, 0.22)"
                      : highlightError
                      ? "rgba(239, 68, 68, 0.22)"
                      : "rgba(255, 255, 255, 0.02)",
                    border: highlightFixed
                      ? "1.5px solid #34D399"
                      : highlightError
                      ? "1.5px solid #EF4444"
                      : "1.5px solid transparent",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: 18,
                      color: "#64748B",
                      width: 30,
                      textAlign: "right",
                    }}
                  >
                    {line.num}
                  </span>
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: 20,
                      fontWeight: line.isError ? 800 : 600,
                      color: highlightFixed
                        ? "#6EE7B7"
                        : highlightError
                        ? "#FCA5A5"
                        : "#E2E8F0",
                    }}
                  >
                    {highlightFixed
                      ? "  return retryAuth(user.id, true); // ✓ FIXED!"
                      : line.code}
                  </span>
                </div>
              );
            })}

            {/* Moving Bug Icon & Scanning Magnifying Glass */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "52%",
                transform: `translate(${scanX - 42}px, ${scanY - 42}px)`,
                width: 84,
                height: 84,
                borderRadius: "50%",
                background: isSolved
                  ? "rgba(16, 185, 129, 0.24)"
                  : "rgba(245, 158, 11, 0.22)",
                border: `3px solid ${isSolved ? "#34D399" : "#FBBF24"}`,
                boxShadow: `0 0 28px ${
                  isSolved ? "rgba(52,211,153,0.7)" : "rgba(251,191,36,0.6)"
                }`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 15,
              }}
            >
              {isSolved ? (
                <CheckCircle2 size={42} color="#34D399" />
              ) : (
                <Search size={40} color="#FBBF24" />
              )}
            </div>

            {!isSolved && (
              <div
                style={{
                  position: "absolute",
                  right: 52,
                  top: "52%",
                  transform: `translateY(${bugShake}px) rotate(${bugShake * 2}deg)`,
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "rgba(239, 68, 68, 0.92)",
                  border: "2px solid #FCA5A5",
                  boxShadow: "0 0 24px rgba(239, 68, 68, 0.85)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 12,
                }}
              >
                <Bug size={30} color="#FFFFFF" />
              </div>
            )}
          </div>

          {/* Integrated Debug Console Panel inside IDE */}
          <div
            style={{
              background: "#070B16",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              padding: "16px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              fontFamily: "monospace",
              fontSize: 16,
            }}
          >
            <div style={{ color: "#64748B", fontWeight: 700, fontSize: 13, letterSpacing: "0.08em" }}>
              TERMINAL • DEBUG CONSOLE
            </div>
            {isSolved ? (
              <>
                <div style={{ color: "#34D399", fontWeight: 800 }}>
                  ✓ Patch applied at authService.ts:42 (retryAuth flag: true)
                </div>
                <div style={{ color: "#6EE7B7" }}>
                  ✓ All 48 integration tests passed in 1.4s — Ready to deploy!
                </div>
              </>
            ) : (
              <>
                <div style={{ color: "#F87171", fontWeight: 700 }}>
                  ✗ UnhandledRejection: AuthLoopError at authService.ts:42:10
                </div>
                <div style={{ color: "#FBBF24" }}>
                  › Membuka Forum StackOverflow Thread #19... Mencoba solusi manual...
                </div>
              </>
            )}
          </div>
        </div>

        {/* BOTTOM STATUS BAR: 2 GELAS KOPI + JAM BEGADANG */}
        <div
          style={{
            display: "flex",
            gap: 20,
            alignItems: "stretch",
          }}
        >
          {/* 2 Gelas Kopi Meter */}
          <div
            style={{
              flex: 1.2,
              padding: "18px 22px",
              borderRadius: 22,
              background: "rgba(9, 13, 26, 0.88)",
              border: "1.5px solid rgba(251, 191, 36, 0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ display: "flex", gap: 8 }}>
                {[0, 1].map((cupIdx) => (
                  <div
                    key={cupIdx}
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 14,
                      background:
                        cupsDrank > cupIdx
                          ? "rgba(100, 116, 139, 0.2)"
                          : "rgba(245, 158, 11, 0.22)",
                      border: `1.5px solid ${
                        cupsDrank > cupIdx ? "#475569" : "#FBBF24"
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Coffee
                      size={26}
                      color={cupsDrank > cupIdx ? "#64748B" : "#FBBF24"}
                    />
                  </div>
                ))}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 18,
                    fontWeight: 900,
                    color: "#FEF08A",
                  }}
                >
                  Kopi Habis: {cupsDrank} / 2 Gelas
                </div>
                <div
                  style={{
                    width: 170,
                    height: 8,
                    borderRadius: 99,
                    background: "#1E293B",
                    marginTop: 6,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${coffeeLevel}%`,
                      height: "100%",
                      background: "linear-gradient(90deg, #D97706, #FBBF24)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Jam Begadang Card */}
          <div
            style={{
              flex: 0.85,
              padding: "18px 22px",
              borderRadius: 22,
              background: isSolved
                ? "rgba(16, 185, 129, 0.18)"
                : "rgba(239, 68, 68, 0.16)",
              border: `1.5px solid ${isSolved ? "#34D399" : "#F87171"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              transform: isSolved ? `scale(${0.95 + solvedPop * 0.05})` : "none",
            }}
          >
            <Clock size={30} color={isSolved ? "#34D399" : "#FCA5A5"} />
            <div>
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 26,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                {hh}:{mm} AM
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 800,
                  color: isSolved ? "#A7F3D0" : "#FECACA",
                }}
              >
                {isSolved ? "AKHIRNYA SOLVED!" : "BEGADANG FORUM"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SeniorDevSceneShell>
  );
};
