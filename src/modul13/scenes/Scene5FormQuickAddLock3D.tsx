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
import { Camera, Check, Lock, PlusCircle, Sparkles } from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL13_SCENES } from "../constants/modul13Data";
import { MODUL13_CONFIG } from "../constants/modul13Config";
import { getWordFrame } from "../utils/modul13Audio";
import { Algrafika3DStage } from "../components/Algrafika3DStage";
import { AlgrafikaPhone3D } from "../components/AlgrafikaPhone3D";
import { AlgrafikaClayCard } from "../components/AlgrafikaClayCard";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene5FormQuickAddLock3D: React.FC<SceneProps> = ({
  durationInfo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL13_SCENES[4];
  const baseFrames = durationInfo.baseDurationInFrames;

  // Trigger sinkron tepat dengan rekaman suara asli voice5
  const fStokAwal = getWordFrame(5, ["stok", "awal"], 0.24, baseFrames, fps, -8);
  const fQuickAdd = getWordFrame(5, ["quickadd", "popup"], 0.42, baseFrames, fps, -10);
  const fEditMode = getWordFrame(5, ["edit", "terkunci", "readonly"], 0.64, baseFrames, fps, -12);
  const fShutter = Math.max(fQuickAdd + 55, fEditMode - 48);

  const isEditMode = frame >= fEditMode;
  const showQuickAddModal = frame >= fQuickAdd && frame < Math.max(fQuickAdd + 48, fEditMode - 28);

  const modalSpring = spring({
    frame: Math.max(0, frame - fQuickAdd),
    fps,
    config: { damping: 15, stiffness: 150 },
  });
  const lockSpring = spring({
    frame: Math.max(0, frame - fEditMode),
    fps,
    config: { damping: 14, stiffness: 145 },
  });
  const flashOpacity = interpolate(
    frame,
    [fShutter, fShutter + 6, fShutter + 18],
    [0, 0.72, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <Algrafika3DStage
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="dock"
    >
      <Sequence from={Math.max(1, fQuickAdd)} durationInFrames={14}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={Math.max(1, fShutter)} durationInFrames={16}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.shutter)}
          volume={MODUL13_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={Math.max(1, fEditMode)} durationInFrames={18}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.lock)}
          volume={MODUL13_CONFIG.actionSfxVolume * 1.1}
        />
      </Sequence>

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          transformStyle: "preserve-3d",
        }}
      >
        {/* LEFT: 3D SMARTPHONE (produk-form.tsx) */}
        <AlgrafikaPhone3D
          width={510}
          height={910}
          rotateY={6}
          rotateX={3}
          delayFrames={6}
          accentColor={scene.accentHex}
        >
          {/* App Header */}
          <div
            style={{
              padding: "46px 18px 14px",
              background: isEditMode
                ? "linear-gradient(135deg, #D97706 0%, #B45309 100%)"
                : "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.9 }}>
                src/app/produk-form.tsx
              </div>
              <div style={{ fontSize: 21, fontWeight: 900 }}>
                {isEditMode ? "Edit Data Produk" : "Tambah Produk Baru"}
              </div>
            </div>
            <span
              style={{
                padding: "5px 11px",
                borderRadius: 99,
                background: "rgba(255,255,255,0.22)",
                fontSize: 12,
                fontWeight: 900,
              }}
            >
              {isEditMode ? "MODE EDIT" : "MODE TAMBAH"}
            </span>
          </div>

          {/* Form Fields */}
          <div
            style={{
              flex: 1,
              padding: "14px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 11,
              position: "relative",
              background: "#F8FAFC",
            }}
          >
            {/* Camera WebP Preview */}
            <div
              style={{
                height: 126,
                borderRadius: 18,
                background: "#E2E8F0",
                border: "2px dashed #94A3B8",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Camera size={32} color="#2563EB" />
              <div style={{ fontSize: 13.5, fontWeight: 800, color: "#1E293B", marginTop: 4 }}>
                {frame >= fShutter + 4 ? "Foto Siap → Auto WebP!" : "Ambil Foto Kamera / Galeri"}
              </div>
              {flashOpacity > 0 && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "#FFFFFF",
                    opacity: flashOpacity,
                  }}
                />
              )}
            </div>

            {/* Product Name */}
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: 14,
                padding: "10px 12px",
                border: "1.5px solid #CBD5E1",
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 800, color: "#64748B" }}>
                NAMA PRODUK
              </div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A" }}>
                Buku Tulis Campus 58 Lembar
              </div>
            </div>

            {/* Kategori + Quick-Add Chip */}
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: "#64748B",
                  marginBottom: 6,
                }}
              >
                KATEGORI
              </div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {["Sembako", "Alat Tulis", "+ Baru"].map((c) => {
                  const selected = c === "Alat Tulis" && frame >= fQuickAdd + 32;
                  const isAdd = c === "+ Baru";
                  return (
                    <div
                      key={c}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 99,
                        background: isAdd
                          ? "#DBEAFE"
                          : selected
                          ? "#2563EB"
                          : "#E2E8F0",
                        color: isAdd
                          ? "#1D4ED8"
                          : selected
                          ? "#FFFFFF"
                          : "#334155",
                        fontSize: 12.5,
                        fontWeight: 800,
                        border: isAdd ? "1.5px dashed #2563EB" : "none",
                      }}
                    >
                      {c}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* STOK SECTION: Mode Tambah vs Mode Edit Read-Only */}
            {!isEditMode ? (
              <div
                style={{
                  background: "#EFF6FF",
                  borderRadius: 16,
                  padding: "12px 14px",
                  border: "2px solid #93C5FD",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 900, color: "#1D4ED8", marginBottom: 6 }}>
                  INPUT STOK AWAL (OTOMATIS JADI STOK SEKARANG)
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <div
                    style={{
                      flex: 1,
                      background: "#FFFFFF",
                      borderRadius: 10,
                      padding: "8px 10px",
                      border: "1.5px solid #2563EB",
                    }}
                  >
                    <div style={{ fontSize: 10, color: "#64748B", fontWeight: 700 }}>
                      stok_awal
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 900, color: "#0F172A" }}>
                      25
                    </div>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      background: "#FFFFFF",
                      borderRadius: 10,
                      padding: "8px 10px",
                      border: "1.5px solid #CBD5E1",
                    }}
                  >
                    <div style={{ fontSize: 10, color: "#64748B", fontWeight: 700 }}>
                      stok_minimum
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 900, color: "#0F172A" }}>
                      5
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div
                style={{
                  background: "#FFFBEB",
                  borderRadius: 18,
                  padding: "13px 14px",
                  border: "2.5px solid #F59E0B",
                  boxShadow: "0 8px 22px rgba(245,158,11,0.22)",
                  transform: `scale(${interpolate(lockSpring, [0, 1], [0.9, 1])})`,
                  opacity: lockSpring,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 8,
                    color: "#B45309",
                    fontSize: 13.5,
                    fontWeight: 900,
                  }}
                >
                  <Lock size={18} strokeWidth={2.8} />
                  Data Stok Terkunci (Read-Only)
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <div
                    style={{
                      flex: 1,
                      background: "#FEF3C7",
                      borderRadius: 10,
                      padding: "7px 10px",
                    }}
                  >
                    <div style={{ fontSize: 10, color: "#92400E" }}>stok_awal</div>
                    <div style={{ fontSize: 18, fontWeight: 900, color: "#78350F" }}>
                      25 🔒
                    </div>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      background: "#FEF3C7",
                      borderRadius: 10,
                      padding: "7px 10px",
                    }}
                  >
                    <div style={{ fontSize: 10, color: "#92400E" }}>stok_sekarang</div>
                    <div style={{ fontSize: 18, fontWeight: 900, color: "#78350F" }}>
                      25 🔒
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: "#92400E", marginTop: 7 }}>
                  Diubah hanya via Barang Masuk / Kasir!
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div
              style={{
                marginTop: "auto",
                padding: "13px 16px",
                borderRadius: 16,
                background: isEditMode ? "#D97706" : "#2563EB",
                color: "#FFFFFF",
                textAlign: "center",
                fontSize: 15,
                fontWeight: 900,
              }}
            >
              {isEditMode ? "Simpan Perubahan Produk" : "Simpan Produk & Stok Awal"}
            </div>

            {/* Popup Quick-Add Modal Overlay */}
            {showQuickAddModal && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(15, 23, 42, 0.58)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 18,
                  zIndex: 30,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    background: "#FFFFFF",
                    borderRadius: 22,
                    padding: 18,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
                    transform: `scale(${interpolate(modalSpring, [0, 1], [0.85, 1])})`,
                    opacity: modalSpring,
                  }}
                >
                  <div style={{ fontSize: 16, fontWeight: 900, color: "#0F172A", marginBottom: 8 }}>
                    + Tambah Cepat Kategori
                  </div>
                  <div
                    style={{
                      padding: "10px 12px",
                      borderRadius: 12,
                      border: "2px solid #2563EB",
                      fontSize: 15,
                      fontWeight: 800,
                      color: "#1E293B",
                      marginBottom: 12,
                    }}
                  >
                    Alat Tulis
                  </div>
                  <div
                    style={{
                      padding: "10px",
                      borderRadius: 12,
                      background: "#10B981",
                      color: "#FFFFFF",
                      textAlign: "center",
                      fontSize: 14,
                      fontWeight: 900,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                    }}
                  >
                    <Check size={17} strokeWidth={3} />
                    Simpan &amp; Pilih Otomatis
                  </div>
                </div>
              </div>
            )}
          </div>
        </AlgrafikaPhone3D>

        {/* RIGHT: EXPLANATION 3D CLAY CARDS (sinkron ucapan) */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <AlgrafikaClayCard
            delayFrames={fStokAwal}
            background="#FFFFFF"
            shadeColor="#6EE7B7"
            borderColor="#D1FAE5"
            extrusionDepth={9}
            padding="20px 20px"
            rotateY={-4}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <Sparkles size={24} color="#059669" />
              <span style={{ fontSize: 19, fontWeight: 900, color: "#065F46" }}>
                Stok Awal → Sekarang
              </span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#334155", lineHeight: 1.45 }}>
              Saat produk baru disimpan,{" "}
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 800 }}>
                stok_awal
              </span>{" "}
              otomatis mengisi{" "}
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 800 }}>
                stok_sekarang
              </span>
              .
            </div>
          </AlgrafikaClayCard>

          <AlgrafikaClayCard
            delayFrames={fQuickAdd}
            background="#FFFFFF"
            shadeColor="#93C5FD"
            borderColor="#DBEAFE"
            extrusionDepth={9}
            padding="20px 20px"
            rotateY={-4}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <PlusCircle size={24} color="#2563EB" />
              <span style={{ fontSize: 19, fontWeight: 900, color: "#1E3A8A" }}>
                Quick-Add Modal
              </span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#334155", lineHeight: 1.45 }}>
              Tambah Kategori &amp; Satuan baru langsung lewat popup tanpa keluar dari form produk!
            </div>
          </AlgrafikaClayCard>

          <AlgrafikaClayCard
            delayFrames={fEditMode}
            background="#FFFBEB"
            shadeColor="#F59E0B"
            borderColor="#FDE68A"
            extrusionDepth={9}
            padding="20px 20px"
            rotateY={-4}
            sheen
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <Lock size={24} color="#B45309" />
              <span style={{ fontSize: 19, fontWeight: 900, color: "#92400E" }}>
                Mode Edit: Stok Terkunci
              </span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#78350F", lineHeight: 1.45 }}>
              Tampil Read-Only agar mutasi stok tetap jujur lewat modul Barang Masuk &amp; Kasir.
            </div>
          </AlgrafikaClayCard>
        </div>
      </div>
    </Algrafika3DStage>
  );
};
