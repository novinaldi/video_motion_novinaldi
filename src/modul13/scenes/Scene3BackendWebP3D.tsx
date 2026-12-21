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
import { ArrowRight, CheckCircle2, Cpu, FileImage, Route, Sparkles } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL13_SCENES } from "../constants/modul13Data";
import { MODUL13_CONFIG } from "../constants/modul13Config";
import { getWordFrame } from "../utils/modul13Audio";
import { Algrafika3DStage } from "../components/Algrafika3DStage";
import { AlgrafikaClayCard } from "../components/AlgrafikaClayCard";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene3BackendWebP3D: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL13_SCENES[2];
  const baseFrames = durationInfo.baseDurationInFrames;

  // Trigger sinkron dengan ucapan suara asli Pak Novinaldi
  const fService = getWordFrame(3, ["gambarprodukservice", "laravel"], 0.08, baseFrames, fps, -8);
  const fWebPDone = getWordFrame(3, ["kilobyte", "webp"], 0.42, baseFrames, fps, 0);
  const fRoutes = getWordFrame(3, ["referensi", "rute"], 0.52, baseFrames, fps, -10);
  const fMethodPut = getWordFrame(3, ["formdata", "post", "put"], 0.74, baseFrames, fps, -10);

  const pipeProgress = interpolate(
    frame,
    [fService + 16, Math.max(fService + 70, fWebPDone)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const orbPulse = 1 + Math.sin(frame * 0.1) * 0.055;

  const putSpring = spring({
    frame: Math.max(0, frame - fMethodPut),
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  return (
    <Algrafika3DStage
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="dock"
    >
      <Sequence from={Math.max(1, fService)} durationInFrames={14}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={Math.max(1, fRoutes)} durationInFrames={14}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={Math.max(1, fMethodPut)} durationInFrames={30}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.ding)}
          volume={MODUL13_CONFIG.actionSfxVolume * 0.85}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 22,
          transformStyle: "preserve-3d",
        }}
      >
        {/* 1. 3D WEBP COMPRESSION PIPELINE */}
        <AlgrafikaClayCard
          delayFrames={fService}
          background="linear-gradient(145deg, #1E293B 0%, #0F172A 100%)"
          shadeColor="#020617"
          borderColor="rgba(56, 189, 248, 0.58)"
          extrusionDepth={10}
          padding="22px 22px"
          sheen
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
              <Cpu size={22} color="#38BDF8" />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 18,
                  fontWeight: 900,
                  color: "#38BDF8",
                }}
              >
                app/Services/GambarProdukService.php
              </span>
            </div>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 99,
                background: "rgba(16,185,129,0.18)",
                border: "1px solid #10B981",
                color: "#34D399",
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              PHP GD + WebP
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            {/* Input File */}
            <div
              style={{
                flex: 1,
                padding: "16px 12px",
                borderRadius: 20,
                background: "rgba(244, 63, 94, 0.14)",
                border: "2px solid #FB7185",
                boxShadow: "0 6px 0 #881337",
                textAlign: "center",
              }}
            >
              <FileImage size={30} color="#FDA4AF" style={{ margin: "0 auto 6px" }} />
              <div style={{ fontSize: 14, fontWeight: 800, color: "#FECDD3" }}>
                Foto Kamera
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 22,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                ~4.8 MB
              </div>
              <div style={{ fontSize: 13, color: "#FDA4AF" }}>JPEG / PNG</div>
            </div>

            <ArrowRight size={24} color="#38BDF8" strokeWidth={3} />

            {/* 3D Processor Capsule */}
            <div
              style={{
                flex: 1.15,
                padding: "16px 12px",
                borderRadius: 22,
                background: "linear-gradient(145deg, #0284C7 0%, #2563EB 100%)",
                border: "2px solid #7DD3FC",
                boxShadow: "0 7px 0 #1E3A8A, 0 0 28px rgba(56,189,248,0.45)",
                textAlign: "center",
                transform: `scale(${orbPulse})`,
              }}
            >
              <Sparkles size={28} color="#FDE047" style={{ margin: "0 auto 6px" }} />
              <div style={{ fontSize: 15, fontWeight: 900, color: "#FFFFFF" }}>
                Auto Crop &amp; Resize
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 18,
                  fontWeight: 900,
                  color: "#BAE6FD",
                  marginTop: 2,
                }}
              >
                600 × 600 px
              </div>
              <div
                style={{
                  marginTop: 8,
                  height: 7,
                  borderRadius: 99,
                  background: "rgba(15,23,42,0.45)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${Math.round(pipeProgress * 100)}%`,
                    height: "100%",
                    background: "#34D399",
                  }}
                />
              </div>
            </div>

            <ArrowRight size={24} color="#34D399" strokeWidth={3} />

            {/* Output WebP */}
            <div
              style={{
                flex: 1,
                padding: "16px 12px",
                borderRadius: 20,
                background: "rgba(16, 185, 129, 0.16)",
                border: "2px solid #34D399",
                boxShadow: "0 6px 0 #065F46",
                textAlign: "center",
              }}
            >
              <CheckCircle2 size={30} color="#34D399" style={{ margin: "0 auto 6px" }} />
              <div style={{ fontSize: 14, fontWeight: 800, color: "#A7F3D0" }}>
                Output Ringan
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 22,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                ~48 KB
              </div>
              <div style={{ fontSize: 13, color: "#6EE7B7" }}>.webp + Hapus Lama</div>
            </div>
          </div>
        </AlgrafikaClayCard>

        {/* 2. ROUTE ORDERING RULE */}
        <AlgrafikaClayCard
          delayFrames={fRoutes}
          background="#1E293B"
          shadeColor="#020617"
          borderColor="rgba(148, 163, 184, 0.38)"
          extrusionDepth={9}
          padding="20px 22px"
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Route size={22} color="#FBBF24" />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 18,
                  fontWeight: 900,
                  color: "#F8FAFC",
                }}
              >
                routes/api.php (auth:sanctum)
              </span>
            </div>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 99,
                background: "#FEF3C7",
                color: "#92400E",
                fontSize: 13,
                fontWeight: 900,
              }}
            >
              15 Rute Aktif
            </span>
          </div>

          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 16.5,
              lineHeight: 1.65,
              background: "#020617",
              padding: "14px 16px",
              borderRadius: 16,
              border: "1px solid #334155",
            }}
          >
            <div
              style={{
                color: "#34D399",
                fontWeight: 800,
                background: "rgba(16,185,129,0.14)",
                padding: "3px 8px",
                borderRadius: 8,
                borderLeft: "4px solid #10B981",
              }}
            >
              1. Route::get('/produk/referensi', ...); // WAJIB DI ATAS!
            </div>
            <div style={{ color: "#CBD5E1", padding: "3px 12px" }}>
              2. Route::get('/produk/&#123;produk&#125;', ...);
            </div>
            <div style={{ color: "#93C5FD", padding: "3px 12px" }}>
              3. Route::post('/kategori', ...); &amp; Route::post('/satuan', ...);
            </div>
          </div>
        </AlgrafikaClayCard>

        {/* 3. TRIK _METHOD=PUT SAAT EDIT GAMBAR */}
        <AlgrafikaClayCard
          delayFrames={fMethodPut}
          background="linear-gradient(145deg, #0F172A 0%, #1E1B4B 100%)"
          shadeColor="#020617"
          borderColor="#818CF8"
          extrusionDepth={9}
          padding="18px 22px"
          sheen
          style={{
            transform: `scale(${interpolate(putSpring, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              fontSize: 15,
              fontWeight: 900,
              color: "#A5B4FC",
              letterSpacing: "0.06em",
              marginBottom: 8,
            }}
          >
            TRIK UPLOAD EDIT GAMBAR LARAVEL (FORMDATA)
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              background: "rgba(15,23,42,0.85)",
              padding: "12px 16px",
              borderRadius: 16,
              border: "1px solid rgba(129,140,248,0.45)",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            <span style={{ fontSize: 19, fontWeight: 900, color: "#38BDF8" }}>
              POST /api/produk/&#123;id&#125;
            </span>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 12,
                background: "#F59E0B",
                color: "#0F172A",
                fontSize: 17,
                fontWeight: 900,
              }}
            >
              + _method = "PUT"
            </span>
          </div>
        </AlgrafikaClayCard>
      </div>
    </Algrafika3DStage>
  );
};
