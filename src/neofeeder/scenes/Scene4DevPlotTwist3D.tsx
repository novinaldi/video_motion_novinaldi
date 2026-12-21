import React from "react";
import {
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AlertTriangle, ChevronDown, WifiOff } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { NEOFEEDER_SCENES } from "../constants/neofeederData";
import { NEOFEEDER_CONFIG } from "../constants/neofeederConfig";
import { PaperCut3DStage } from "../components/PaperCut3DStage";
import { PaperCard3D } from "../components/VolumetricObjects3D";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene4DevPlotTwist3D: React.FC<SceneProps> = ({
  durationInfo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = NEOFEEDER_SCENES[3];

  const dioramaSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 115 },
  });
  const loginCardSpring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const dnsCardSpring = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: { damping: 13, stiffness: 120 },
  });

  const pulseAlert = interpolate(Math.sin(frame * 0.18), [-1, 1], [0.78, 1]);
  const floatTilt = Math.sin(frame * 0.03) * 2.2;

  return (
    <PaperCut3DStage
      scene={scene}
      durationInfo={durationInfo}
      characterImage={NEOFEEDER_CONFIG.characters.scene4}
      layoutMode="dock"
    >
      <Sequence from={46} durationInFrames={20}>
        <Audio
          src={staticFile(NEOFEEDER_CONFIG.sfx.click)}
          volume={NEOFEEDER_CONFIG.actionSfxVolume}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
          perspective: "1400px",
        }}
      >
        {/* TOP: VIRTUAL 3D PAPER-CUT DIORAMA ARTWORK (DISCONNECTED DEV CLOUD) */}
        <div
          style={{
            position: "relative",
            width: "100%",
            display: "flex",
            justifyContent: "center",
            transform: `rotateY(${floatTilt}deg) scale(${interpolate(
              dioramaSpring,
              [0, 1],
              [0.9, 1]
            )})`,
            opacity: dioramaSpring,
          }}
        >
          <PaperCard3D
            width={920}
            padding="14px"
            bg="#FFFDF8"
            edgeColor="#9C392E"
            borderColor="#D94E3E"
            tapeColor="rgba(217, 78, 62, 0.78)"
            tiltDeg={-0.8}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 490,
                borderRadius: 18,
                overflow: "hidden",
                border: "2px solid rgba(15, 23, 42, 0.12)",
              }}
            >
              <Img
                src={staticFile(NEOFEEDER_CONFIG.dioramas.devError)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 48%",
                }}
              />

              {/* Floating Paper Alert Badge on Diorama */}
              <div
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  padding: "10px 18px",
                  borderRadius: 999,
                  background: "#D94E3E",
                  border: "2.5px solid #FFFDF8",
                  boxShadow: "0 8px 18px rgba(15, 23, 42, 0.4)",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  opacity: pulseAlert,
                }}
              >
                <WifiOff size={20} color="#FFFFFF" />
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 16,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  SERVER TIDAK TERHUBUNG
                </span>
              </div>
            </div>
          </PaperCard3D>
        </div>

        {/* BOTTOM ROW: SYMPTOM (LOGIN DROPDOWN KOSONG) + ROOT CAUSE (MODE DEV) */}
        <div
          style={{
            display: "flex",
            gap: 18,
            width: "100%",
          }}
        >
          {/* Left Card: Login Page Empty Dropdown Symptom */}
          <div
            style={{
              flex: 1,
              transform: `translateY(${interpolate(
                loginCardSpring,
                [0, 1],
                [24, 0]
              )}px)`,
              opacity: loginCardSpring,
            }}
          >
            <PaperCard3D
              padding="18px 20px"
              bg="#FFFDF8"
              edgeColor="#B8C0CC"
              borderColor="#475569"
              showTape={false}
              tiltDeg={-0.7}
            >
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 900,
                  color: "#64748B",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                Gejala Halaman Login
              </div>

              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: "#F1F5F9",
                  border: "2px dashed #94A3B8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#64748B",
                    }}
                  >
                    Tahun Ajaran
                  </div>
                  <div
                    style={{
                      fontSize: 19,
                      fontWeight: 900,
                      color: "#D94E3E",
                    }}
                  >
                    ( Kosong / Tertahan... )
                  </div>
                </div>
                <ChevronDown size={22} color="#64748B" />
              </div>

              <div
                style={{
                  marginTop: 10,
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#334155",
                  lineHeight: 1.35,
                }}
              >
                Login menunggu cek koneksi pusat selesai lebih dulu.
              </div>
            </PaperCard3D>
          </div>

          {/* Right Card: Root Cause Found */}
          <div
            style={{
              flex: 1,
              transform: `translateY(${interpolate(
                dnsCardSpring,
                [0, 1],
                [24, 0]
              )}px)`,
              opacity: dnsCardSpring,
            }}
          >
            <PaperCard3D
              padding="18px 20px"
              bg="#FFF5F3"
              edgeColor="#BA4234"
              borderColor="#D94E3E"
              showTape={false}
              tiltDeg={0.8}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <AlertTriangle size={20} color="#D94E3E" />
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 14,
                    fontWeight: 900,
                    color: "#D94E3E",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  Akar Masalah Terungkap!
                </span>
              </div>

              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: 12,
                  background: "#1E293B",
                  fontFamily: "monospace",
                  fontSize: 16,
                  fontWeight: 800,
                  color: "#FCA5A5",
                  lineHeight: 1.4,
                }}
              >
                sync_environment: "DEV"
                <br />
                status: 503 TIMEOUT
              </div>

              <div
                style={{
                  marginTop: 10,
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#7F1D1D",
                  lineHeight: 1.35,
                }}
              >
                Build rilis awal mengarah ke server DEV, bukan produksi!
              </div>
            </PaperCard3D>
          </div>
        </div>
      </div>
    </PaperCut3DStage>
  );
};
