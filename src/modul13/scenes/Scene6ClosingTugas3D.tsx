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
  CheckCircle2,
  ChevronsDown,
  Download,
  FileText,
  Home,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL13_SCENES } from "../constants/modul13Data";
import { MODUL13_CONFIG } from "../constants/modul13Config";
import { getWordFrame } from "../utils/modul13Audio";
import { Algrafika3DStage } from "../components/Algrafika3DStage";
import { AlgrafikaPresenter3D } from "../components/AlgrafikaPresenter3D";
import { AlgrafikaClayCard } from "../components/AlgrafikaClayCard";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

const CONFETTI_ITEMS = [
  { left: 48, top: 84, size: 22, color: "#6366F1", radius: 7, speed: 0.055 },
  { left: 910, top: 112, size: 26, color: "#EC4899", radius: 99, speed: 0.048 },
  { left: 82, top: 470, size: 20, color: "#10B981", radius: 6, speed: 0.062 },
  { left: 896, top: 490, size: 24, color: "#F59E0B", radius: 8, speed: 0.05 },
  { left: 140, top: 270, size: 18, color: "#38BDF8", radius: 99, speed: 0.065 },
  { left: 830, top: 295, size: 20, color: "#A855F7", radius: 7, speed: 0.058 },
];

export const Scene6ClosingTugas3D: React.FC<SceneProps> = ({
  durationInfo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL13_SCENES[5];
  const baseFrames = durationInfo.baseDurationInFrames;
  const audioSrc =
    durationInfo.hasAudio && durationInfo.audioFileName
      ? staticFile(durationInfo.audioFileName)
      : null;

  // Trigger sinkron tepat dengan rekaman suara asli voice6
  const fPelanggan = getWordFrame(6, ["pelanggan"], 0.24, baseFrames, fps, -10);
  const fSupplier = getWordFrame(6, ["supplier"], 0.32, baseFrames, fps, -8);
  const fBeranda = getWordFrame(6, ["beranda"], 0.42, baseFrames, fps, -8);
  const fCtaStart = getWordFrame(
    6,
    ["kalau", "modul", "lengkapnya", "download"],
    0.53,
    baseFrames,
    fps,
    -8
  );

  const isCtaPhase = frame >= fCtaStart;

  const ctaSpring = spring({
    frame: Math.max(0, frame - fCtaStart),
    fps,
    config: { damping: 15, stiffness: 135 },
  });

  const floatBadge = Math.sin(frame * 0.05) * 5;
  const downloadBounce = Math.sin(frame * 0.14) * 5;
  const chevronBounce = Math.sin(frame * 0.18) * 6;

  return (
    <Algrafika3DStage
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="hero"
    >
      <Sequence from={Math.max(1, fPelanggan)} durationInFrames={14}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={Math.max(1, fCtaStart)} durationInFrames={16}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={Math.max(1, fCtaStart + 6)} durationInFrames={36}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.ding)}
          volume={MODUL13_CONFIG.actionSfxVolume * 0.95}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-evenly",
          gap: 12,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Ambient 3D Clay Confetti saat Fase 6B (CTA Download) */}
        {isCtaPhase &&
          CONFETTI_ITEMS.map((c, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: c.left,
                top: c.top + Math.sin(frame * c.speed + idx) * 14,
                width: c.size,
                height: c.size,
                borderRadius: c.radius,
                background: `linear-gradient(135deg, #FFFFFF 0%, ${c.color} 100%)`,
                border: "2px solid rgba(255,255,255,0.9)",
                boxShadow: "0 5px 12px rgba(15,23,42,0.16)",
                transform: `rotate(${idx * 28 + Math.sin(frame * 0.04 + idx) * 18}deg) scale(${ctaSpring})`,
                opacity: ctaSpring * 0.88,
                pointerEvents: "none",
                zIndex: 4,
              }}
            />
          ))}

        {/* TOP BAR: Checklist 0 Error (Fase 6A) -> Badge Gratis Modul Lengkap (Fase 6B) */}
        {!isCtaPhase ? (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
              transform: `translateY(${floatBadge}px)`,
            }}
          >
            {[
              "php artisan route:list (15)",
              "tsc --noEmit (0 Error)",
              "expo lint (0 Warning)",
            ].map((chk, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "8px 15px",
                  borderRadius: 99,
                  background: "#FFFFFF",
                  border: "2px solid #A7F3D0",
                  boxShadow: "0 5px 0 #6EE7B7",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 15,
                  fontWeight: 800,
                  color: "#065F46",
                }}
              >
                <CheckCircle2 size={18} color="#10B981" />
                {chk}
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 24px",
              borderRadius: 99,
              background: "linear-gradient(135deg, #4F46E5 0%, #EC4899 100%)",
              border: "2.5px solid #FFFFFF",
              boxShadow:
                "0 6px 0 #3730A3, 0 14px 30px rgba(79, 70, 229, 0.35)",
              color: "#FFFFFF",
              fontSize: 17,
              fontWeight: 900,
              letterSpacing: "0.06em",
              transform: `translateY(${floatBadge}px) scale(${ctaSpring})`,
              opacity: ctaSpring,
            }}
          >
            <Sparkles size={20} color="#FDE047" />
            MODUL PRAKTIKUM 13 LENGKAP • GRATIS DOWNLOAD
          </div>
        )}

        {/* HERO PRESENTER (THUMBS-UP SUCCESS) */}
        <AlgrafikaPresenter3D
          pose="success"
          audioSrc={audioSrc}
          hasAudio={durationInfo.hasAudio}
          variant="hero"
          accentHex={isCtaPhase ? "#EC4899" : scene.accentHex}
        />

        {/* BOTTOM STAGE: FASE 6A (Tugas Mandiri) vs FASE 6B (CTA Download Modul di Caption) */}
        {!isCtaPhase ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div
              style={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 18,
              }}
            >
              <AlgrafikaClayCard
                delayFrames={fPelanggan}
                background="#FFFFFF"
                shadeColor="#A5B4FC"
                borderColor="#E0E7FF"
                extrusionDepth={9}
                padding="16px 18px"
                rotateY={3}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 13,
                      background: "#4F46E5",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 0 #3730A3",
                    }}
                  >
                    <Users size={21} color="#FFFFFF" />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: "#4F46E5" }}>
                      TUGAS MANDIRI 1
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 21,
                        fontWeight: 900,
                        color: "#0F172A",
                      }}
                    >
                      pelanggan
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 14.5,
                    fontWeight: 700,
                    color: "#475569",
                    lineHeight: 1.4,
                  }}
                >
                  kode_pelanggan (PLG-001), nama, no_hp, email, alamat + CRUD API &amp; UI.
                </div>
              </AlgrafikaClayCard>

              <AlgrafikaClayCard
                delayFrames={fSupplier}
                background="#FFFFFF"
                shadeColor="#F9A8D4"
                borderColor="#FCE7F3"
                extrusionDepth={9}
                padding="16px 18px"
                rotateY={-3}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 13,
                      background: "#DB2777",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 0 #9D174D",
                    }}
                  >
                    <Truck size={21} color="#FFFFFF" />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: "#DB2777" }}>
                      TUGAS MANDIRI 2
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 21,
                        fontWeight: 900,
                        color: "#0F172A",
                      }}
                    >
                      supplier
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 14.5,
                    fontWeight: 700,
                    color: "#475569",
                    lineHeight: 1.4,
                  }}
                >
                  kode_supplier (SUP-001), nama_kontak (PIC), no_hp, email, alamat.
                </div>
              </AlgrafikaClayCard>
            </div>

            <AlgrafikaClayCard
              delayFrames={fBeranda}
              background="#0F172A"
              shadeColor="#4338CA"
              borderColor="#818CF8"
              extrusionDepth={7}
              padding="12px 22px"
              style={{ width: "100%" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  color: "#F8FAFC",
                  fontSize: 16,
                  fontWeight: 800,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Home size={20} color="#38BDF8" />
                  <span>Hubungkan tombol pintasan di src/app/(tabs)/home.tsx</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#34D399",
                  }}
                >
                  <ShieldCheck size={19} />
                  <span>auth:sanctum</span>
                </div>
              </div>
            </AlgrafikaClayCard>
          </div>
        ) : (
          /* FASE 6B: ULTRA-MODERN 3D CLAY CTA DOWNLOAD MODUL LENGKAP */
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              transform: `translateY(${interpolate(ctaSpring, [0, 1], [34, 0])}px) scale(${interpolate(
                ctaSpring,
                [0, 1],
                [0.9, 1]
              )})`,
              opacity: ctaSpring,
            }}
          >
            <AlgrafikaClayCard
              delayFrames={0}
              background="linear-gradient(145deg, #FFFFFF 0%, #EEF2FF 100%)"
              shadeColor="#818CF8"
              borderColor="#FFFFFF"
              extrusionDepth={11}
              padding="20px 24px"
              sheen
              style={{ width: "100%" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 18,
                }}
              >
                {/* 3D Clay PDF Document Badge */}
                <div
                  style={{
                    width: 86,
                    height: 92,
                    borderRadius: 24,
                    background: "linear-gradient(145deg, #4F46E5 0%, #2563EB 100%)",
                    border: "3px solid #C7D2FE",
                    boxShadow: "0 8px 0 #312E81, 0 16px 28px rgba(79,70,229,0.34)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <FileText size={36} color="#FFFFFF" strokeWidth={2.4} />
                  <span
                    style={{
                      marginTop: 4,
                      fontSize: 12,
                      fontWeight: 900,
                      color: "#E0E7FF",
                      letterSpacing: "0.08em",
                    }}
                  >
                    PDF
                  </span>
                </div>

                {/* Copywriting */}
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 13.5,
                      fontWeight: 900,
                      color: "#4F46E5",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    MAU MODUL LENGKAPNYA?
                  </div>
                  <div
                    style={{
                      fontSize: 27,
                      fontWeight: 900,
                      color: "#0F172A",
                      lineHeight: 1.15,
                    }}
                  >
                    Yuk, Download Modul 13!
                  </div>
                  <div
                    style={{
                      fontSize: 15.5,
                      fontWeight: 700,
                      color: "#475569",
                      marginTop: 4,
                    }}
                  >
                    Full Kode Laravel 13, 4 Tabel MySQL, &amp; Expo SDK 58+
                  </div>
                </div>

                {/* Bouncing 3D Download Icon Button */}
                <div
                  style={{
                    padding: "14px 18px",
                    borderRadius: 20,
                    background: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                    border: "2.5px solid #A7F3D0",
                    boxShadow: "0 7px 0 #047857, 0 14px 24px rgba(16,185,129,0.35)",
                    color: "#FFFFFF",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                    flexShrink: 0,
                  }}
                >
                  <div style={{ transform: `translateY(${downloadBounce}px)` }}>
                    <Download size={26} strokeWidth={3} />
                  </div>
                  <span style={{ fontSize: 12.5, fontWeight: 900 }}>UNDUH</span>
                </div>
              </div>
            </AlgrafikaClayCard>

            {/* Caption Pointer Bar (mengarah ke bawah caption video) */}
            <div
              style={{
                width: "100%",
                padding: "14px 24px",
                borderRadius: 22,
                background: "linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)",
                border: "2.5px solid #F472B6",
                boxShadow:
                  "0 7px 0 #831843, 0 18px 34px rgba(15, 23, 42, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                color: "#FFFFFF",
              }}
            >
              <div style={{ transform: `translateY(${chevronBounce}px)` }}>
                <ChevronsDown size={28} color="#F472B6" strokeWidth={3} />
              </div>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 900,
                  letterSpacing: "0.02em",
                  textAlign: "center",
                }}
              >
                Link Download Ada di Caption Video Ini
              </span>
              <div style={{ transform: `translateY(${chevronBounce}px)` }}>
                <ChevronsDown size={28} color="#38BDF8" strokeWidth={3} />
              </div>
            </div>
          </div>
        )}
      </div>
    </Algrafika3DStage>
  );
};
