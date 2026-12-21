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
  FileCode2,
  Filter,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
} from "lucide-react";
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

const SAMPLE_PRODUCTS = [
  {
    code: "PRD-001",
    name: "Beras Premium 5kg",
    cat: "Sembako",
    price: "Rp 74.500",
    stock: 25,
    unit: "karung",
    low: false,
    color: "#10B981",
  },
  {
    code: "PRD-002",
    name: "Minyak Goreng 2L",
    cat: "Sembako",
    price: "Rp 36.000",
    stock: 4,
    unit: "pcs",
    low: true,
    color: "#F59E0B",
  },
  {
    code: "PRD-003",
    name: "Air Mineral Dus",
    cat: "Minuman",
    price: "Rp 24.000",
    stock: 18,
    unit: "dus",
    low: false,
    color: "#0EA5E9",
  },
];

export const Scene4MobileKatalog3D: React.FC<SceneProps> = ({
  durationInfo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL13_SCENES[3];
  const baseFrames = durationInfo.baseDurationInFrames;

  // Sinkronisasi animasi dengan kata kunci di rekaman voice4
  const fService = getWordFrame(4, ["produkservice", "file"], 0.14, baseFrames, fps, -10);
  const fKatalog = getWordFrame(4, ["katalog", "kpi"], 0.44, baseFrames, fps, -8);
  const fSearch = getWordFrame(4, ["search", "realtime"], 0.62, baseFrames, fps, -8);
  const fFilter = getWordFrame(4, ["chip", "filter", "kategori"], 0.72, baseFrames, fps, -6);

  const typingCount = Math.floor(
    interpolate(frame, [fSearch, fSearch + 62], [0, 7], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = "Sembako".slice(0, typingCount);
  const isChipSembako = frame >= fFilter;

  const fabPulse = 1 + Math.sin(frame * 0.12) * 0.055;
  const listSpring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const visibleProducts = isChipSembako
    ? SAMPLE_PRODUCTS.filter((p) => p.cat === "Sembako")
    : SAMPLE_PRODUCTS;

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
      <Sequence from={Math.max(1, fFilter)} durationInFrames={14}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume}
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
        {/* LEFT: 3D SMARTPHONE MOCKUP (produk.tsx) */}
        <AlgrafikaPhone3D
          width={510}
          height={910}
          rotateY={7}
          rotateX={3}
          delayFrames={6}
          accentColor={scene.accentHex}
        >
          {/* App Top Bar */}
          <div
            style={{
              padding: "46px 18px 14px",
              background: "linear-gradient(135deg, #059669 0%, #0D9488 100%)",
              color: "#FFFFFF",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.88 }}>
                  NovinaldiApp • Real API
                </div>
                <div style={{ fontSize: 22, fontWeight: 900 }}>
                  Katalog Produk
                </div>
              </div>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.22)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ShoppingBag size={21} color="#FFFFFF" />
              </div>
            </div>

            {/* KPI Summary Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div
                style={{
                  background: "rgba(255,255,255,0.18)",
                  borderRadius: 14,
                  padding: "8px 12px",
                }}
              >
                <div style={{ fontSize: 11, opacity: 0.88 }}>Total SKU</div>
                <div style={{ fontSize: 19, fontWeight: 900 }}>24 Produk</div>
              </div>
              <div
                style={{
                  background: "rgba(254,243,199,0.95)",
                  borderRadius: 14,
                  padding: "8px 12px",
                  color: "#92400E",
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700 }}>Stok Menipis</div>
                <div style={{ fontSize: 19, fontWeight: 900 }}>3 Item</div>
              </div>
            </div>
          </div>

          {/* Search Bar & Chips */}
          <div style={{ padding: "12px 16px 6px", background: "#F8FAFC" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "#FFFFFF",
                border: `1.5px solid ${typedText ? "#059669" : "#CBD5E1"}`,
                borderRadius: 14,
                padding: "9px 12px",
                marginBottom: 10,
              }}
            >
              <Search size={17} color={typedText ? "#059669" : "#64748B"} />
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: typedText ? "#0F172A" : "#94A3B8",
                }}
              >
                {typedText || "Cari nama atau kode produk..."}
              </span>
            </div>

            <div style={{ display: "flex", gap: 7, overflow: "hidden" }}>
              {["Semua", "Sembako", "Minuman", "Snack"].map((chip) => {
                const active =
                  (isChipSembako && chip === "Sembako") ||
                  (!isChipSembako && chip === "Semua");
                return (
                  <div
                    key={chip}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 99,
                      background: active ? "#059669" : "#E2E8F0",
                      color: active ? "#FFFFFF" : "#334155",
                      fontSize: 12.5,
                      fontWeight: 800,
                    }}
                  >
                    {chip}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Product FlatList Cards */}
          <div
            style={{
              flex: 1,
              padding: "8px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 11,
              opacity: listSpring,
              transform: `translateY(${interpolate(listSpring, [0, 1], [16, 0])}px)`,
            }}
          >
            {visibleProducts.map((item) => (
              <div
                key={item.code}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  background: "#FFFFFF",
                  borderRadius: 18,
                  padding: 11,
                  border: "1.5px solid #E2E8F0",
                  boxShadow: "0 4px 12px rgba(15,23,42,0.06)",
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 14,
                    background: `${item.color}1E`,
                    border: `2px solid ${item.color}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <PackageCheck size={24} color={item.color} />
                  <span
                    style={{
                      fontSize: 9.5,
                      fontWeight: 900,
                      color: item.color,
                      marginTop: 2,
                    }}
                  >
                    .WEBP
                  </span>
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      color: "#64748B",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {item.code} • {item.cat}
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 900,
                      color: "#0F172A",
                      margin: "2px 0",
                    }}
                  >
                    {item.name}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 900,
                        color: "#059669",
                      }}
                    >
                      {item.price}
                    </span>
                    <span
                      style={{
                        padding: "3px 9px",
                        borderRadius: 99,
                        fontSize: 11,
                        fontWeight: 800,
                        background: item.low ? "#FEF3C7" : "#DCFCE7",
                        color: item.low ? "#B45309" : "#166534",
                      }}
                    >
                      Stok: {item.stock} {item.unit}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating Action Button (+ Tambah) */}
          <div
            style={{
              position: "absolute",
              right: 18,
              bottom: 22,
              padding: "11px 18px",
              borderRadius: 99,
              background: "linear-gradient(135deg, #059669, #10B981)",
              color: "#FFFFFF",
              fontSize: 14,
              fontWeight: 900,
              display: "flex",
              alignItems: "center",
              gap: 6,
              boxShadow: "0 8px 20px rgba(5,150,105,0.45)",
              transform: `scale(${fabPulse})`,
            }}
          >
            <Plus size={18} strokeWidth={3} />
            Tambah
          </div>
        </AlgrafikaPhone3D>

        {/* RIGHT: 3D CLAY CODE & FEATURE CARDS */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <AlgrafikaClayCard
            delayFrames={fService}
            background="#0F172A"
            shadeColor="#059669"
            borderColor="#34D399"
            extrusionDepth={9}
            padding="18px 18px"
            rotateY={-4}
            sheen
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 10,
              }}
            >
              <FileCode2 size={20} color="#34D399" />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 15,
                  fontWeight: 900,
                  color: "#34D399",
                }}
              >
                src/services/produkService.ts
              </span>
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 14.5,
                lineHeight: 1.55,
                color: "#E2E8F0",
                background: "#020617",
                padding: "12px 14px",
                borderRadius: 14,
              }}
            >
              <span style={{ color: "#38BDF8" }}>import</span> &#123; File &#125;{" "}
              <span style={{ color: "#38BDF8" }}>from</span>{" "}
              <span style={{ color: "#FDE047" }}>'expo-file-system'</span>;
              <br />
              <br />
              <span style={{ color: "#94A3B8" }}>// Stabil di Expo SDK 58+</span>
              <br />
              formData.append(
              <br />
              &nbsp;&nbsp;<span style={{ color: "#FDE047" }}>'gambar_produk'</span>,
              <br />
              &nbsp;&nbsp;<span style={{ color: "#34D399", fontWeight: 800 }}>new File(asset.uri)</span>
              <br />
              );
            </div>
          </AlgrafikaClayCard>

          <AlgrafikaClayCard
            delayFrames={fKatalog}
            background="#FFFFFF"
            shadeColor="#6EE7B7"
            borderColor="#D1FAE5"
            extrusionDepth={8}
            padding="18px 18px"
            rotateY={-4}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <Filter size={20} color="#059669" />
              <span style={{ fontSize: 17, fontWeight: 900, color: "#065F46" }}>
                src/app/(tabs)/produk.tsx
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {[
                "Kartu KPI Total SKU & Stok Menipis",
                "Search Bar Real-time + RefreshControl",
                "Chip Filter Kategori Dinamis dari API",
                "Thumbnail WebP Ringan di FlatList",
              ].map((txt, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 15.5,
                    fontWeight: 700,
                    color: "#1E293B",
                  }}
                >
                  <CheckCircle2 size={18} color="#10B981" style={{ flexShrink: 0 }} />
                  <span>{txt}</span>
                </div>
              ))}
            </div>
          </AlgrafikaClayCard>
        </div>
      </div>
    </Algrafika3DStage>
  );
};
