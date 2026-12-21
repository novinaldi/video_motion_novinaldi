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
import { AlertTriangle, CheckCircle2, FileCode2, Smartphone } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL12_SCENES } from "../constants/modul12Data";
import { MODUL12_CONFIG } from "../constants/modul12Config";
import { Modul12SceneShell } from "../components/Modul12SceneShell";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene3ExpoFormDataFix: React.FC<SceneProps> = ({
  durationInfo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL12_SCENES[2];

  const topCard = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const errorCard = spring({
    frame: Math.max(0, frame - 40),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const fixCard = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: { damping: 13, stiffness: 120 },
  });

  const isFixed = frame >= 115;

  return (
    <Modul12SceneShell scene={scene} durationInfo={durationInfo} layoutMode="dock">
      <Sequence from={42} durationInFrames={18}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.pop)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={115} durationInFrames={30}>
        <Audio
          src={staticFile(MODUL12_CONFIG.sfx.ding)}
          volume={MODUL12_CONFIG.actionSfxVolume}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 20,
        }}
      >
        {/* 1. Paket Expo & Helper URL */}
        <div
          style={{
            borderRadius: 24,
            background: "rgba(15, 23, 42, 0.88)",
            border: "1.5px solid rgba(56, 189, 248, 0.38)",
            padding: "18px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
            transform: `translateY(${interpolate(topCard, [0, 1], [20, 0])}px)`,
            opacity: topCard,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 16,
                background: "rgba(56, 189, 248, 0.16)",
                border: "1.5px solid #38BDF8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Smartphone size={26} color="#38BDF8" />
            </div>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800, color: "#FFFFFF" }}>
                expo-image-picker &amp; expo-file-system
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#94A3B8" }}>
                Crop 1:1 • Izin Kamera/Galeri di app.json + getStorageImageUrl()
              </div>
            </div>
          </div>
        </div>

        {/* 2. Real Error Showcase (eror_formdata.jpeg) */}
        <div
          style={{
            borderRadius: 26,
            background: isFixed
              ? "rgba(15, 23, 42, 0.72)"
              : "rgba(127, 29, 29, 0.28)",
            border: isFixed
              ? "1.5px solid rgba(148, 163, 184, 0.25)"
              : "2px solid #F87171",
            padding: "18px 20px",
            display: "flex",
            alignItems: "center",
            gap: 18,
            transform: `translateY(${interpolate(errorCard, [0, 1], [22, 0])}px)`,
            opacity: errorCard,
          }}
        >
          <div
            style={{
              width: 146,
              height: 230,
              borderRadius: 16,
              overflow: "hidden",
              border: "2px solid rgba(255,255,255,0.22)",
              flexShrink: 0,
              position: "relative",
              background: "#0F172A",
            }}
          >
            <Img
              src={staticFile(MODUL12_CONFIG.errorScreenshotPath)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: isFixed ? "grayscale(45%) opacity(0.72)" : "none",
              }}
            />
            {isFixed && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(16, 185, 129, 0.24)",
                }}
              >
                <span
                  style={{
                    background: "#10B981",
                    color: "#064E3B",
                    fontSize: 14,
                    fontWeight: 900,
                    padding: "5px 12px",
                    borderRadius: 99,
                  }}
                >
                  TERATASI ✓
                </span>
              </div>
            )}
          </div>

          <div style={{ flex: 1 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "4px 12px",
                borderRadius: 99,
                background: "rgba(239, 68, 68, 0.20)",
                color: "#FCA5A5",
                fontSize: 14,
                fontWeight: 800,
                marginBottom: 8,
              }}
            >
              <AlertTriangle size={16} color="#F87171" />
              <span>KENDALA EXPO SDK 58+</span>
            </div>

            <div
              style={{
                fontFamily: "monospace",
                fontSize: 19,
                fontWeight: 800,
                color: "#FEF2F2",
                marginBottom: 8,
                lineHeight: 1.3,
              }}
            >
              Unsupported FormDataPart implementation
            </div>

            <div style={{ fontSize: 16, color: "#CBD5E1", lineHeight: 1.45 }}>
              Mesin <code style={{ color: "#FBBF24" }}>expo/fetch</code>{" "}
              menolak objek lama{" "}
              <code style={{ color: "#FDA4AF" }}>
                {"{ uri, name, type }"}
              </code>{" "}
              di dalam FormData.
            </div>
          </div>
        </div>

        {/* 3. Code Diff Solution */}
        <div
          style={{
            borderRadius: 26,
            background: "rgba(9, 13, 26, 0.94)",
            border: "2px solid #34D399",
            boxShadow: "0 18px 46px rgba(16, 185, 129, 0.18)",
            overflow: "hidden",
            transform: `translateY(${interpolate(fixCard, [0, 1], [26, 0])}px) scale(${interpolate(fixCard, [0, 1], [0.96, 1])})`,
            opacity: fixCard,
          }}
        >
          <div
            style={{
              padding: "12px 20px",
              background: "rgba(15, 23, 42, 0.95)",
              borderBottom: "1px solid rgba(52, 211, 153, 0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <FileCode2 size={20} color="#34D399" />
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 17,
                  fontWeight: 800,
                  color: "#F8FAFC",
                }}
              >
                src/services/authService.ts
              </span>
            </div>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 14,
                fontWeight: 800,
                color: "#34D399",
              }}
            >
              <CheckCircle2 size={16} /> Solusi Bersih
            </span>
          </div>

          <div
            style={{
              padding: "16px 20px",
              fontFamily: "monospace",
              fontSize: 17.5,
              lineHeight: 1.6,
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <div
              style={{
                background: "rgba(239, 68, 68, 0.18)",
                borderLeft: "4px solid #F87171",
                padding: "6px 12px",
                borderRadius: 8,
                color: "#FECACA",
                textDecoration: "line-through",
              }}
            >
              - formData.append("foto", {"{ uri, name, type }"});
            </div>
            <div
              style={{
                background: "rgba(16, 185, 129, 0.20)",
                borderLeft: "4px solid #34D399",
                padding: "6px 12px",
                borderRadius: 8,
                color: "#D1FAE5",
                fontWeight: 800,
              }}
            >
              + import {"{ File }"} from "expo-file-system";
            </div>
            <div
              style={{
                background: "rgba(16, 185, 129, 0.20)",
                borderLeft: "4px solid #34D399",
                padding: "6px 12px",
                borderRadius: 8,
                color: "#D1FAE5",
                fontWeight: 800,
              }}
            >
              + const file = new File(asset.uri);
              <br />
              + formData.append("foto", file);
            </div>
            <div
              style={{
                marginTop: 4,
                fontSize: 15,
                color: "#93C5FD",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
              }}
            >
              ✓ Jangan tulis Content-Type manual agar boundary multipart otomatis valid
            </div>
          </div>
        </div>
      </div>
    </Modul12SceneShell>
  );
};
