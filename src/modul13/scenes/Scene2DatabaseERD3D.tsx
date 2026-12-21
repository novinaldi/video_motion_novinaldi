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
  AlertTriangle,
  ArrowDown,
  Boxes,
  FolderTree,
  Package,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { SceneDurationInfo } from "../../types";
import { MODUL13_SCENES } from "../constants/modul13Data";
import { MODUL13_CONFIG } from "../constants/modul13Config";
import { getWordFrame } from "../utils/modul13Audio";
import { Algrafika3DStage } from "../components/Algrafika3DStage";
import { AlgrafikaClayCard } from "../components/AlgrafikaClayCard";

interface SceneProps {
  durationInfo: SceneDurationInfo;
}

export const Scene2DatabaseERD3D: React.FC<SceneProps> = ({ durationInfo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = MODUL13_SCENES[1];
  const baseFrames = durationInfo.baseDurationInFrames;

  // Sinkronisasi kemunculan setiap blok ERD dengan ucapan asli Pak Novinaldi
  const fKategori = getWordFrame(2, ["kategori"], 0.16, baseFrames, fps, -12);
  const fSatuan = getWordFrame(2, ["satuan"], 0.22, baseFrames, fps, -8);
  const fProduk = getWordFrame(2, ["produk"], 0.29, baseFrames, fps, -10);
  const fStok = getWordFrame(2, ["stok"], 0.42, baseFrames, fps, -10);
  const fRestrict = getWordFrame(2, ["restrictondelete", "restrict"], 0.62, baseFrames, fps, -10);
  const fProtected = getWordFrame(2, ["protected", "eloquent"], 0.78, baseFrames, fps, -12);

  const arrow1Spring = spring({
    frame: Math.max(0, frame - Math.min(fProduk, fRestrict)),
    fps,
    config: { damping: 16, stiffness: 140 },
  });
  const arrow2Spring = spring({
    frame: Math.max(0, frame - Math.max(10, fStok - 10)),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const pulseScale = 1 + Math.sin(frame * 0.08) * 0.016;
  const restrictGlow = frame >= fRestrict;

  return (
    <Algrafika3DStage
      scene={scene}
      durationInfo={durationInfo}
      layoutMode="dock"
    >
      <Sequence from={Math.max(1, fKategori)} durationInFrames={14}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={Math.max(1, fProduk)} durationInFrames={14}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={Math.max(1, fStok)} durationInFrames={14}>
        <Audio
          src={staticFile(MODUL13_CONFIG.sfx.pop)}
          volume={MODUL13_CONFIG.actionSfxVolume}
        />
      </Sequence>
      <Sequence from={Math.max(1, fProtected)} durationInFrames={30}>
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
          gap: 17,
          transformStyle: "preserve-3d",
        }}
      >
        {/* TOP ROW: KATEGORI (1:N) & SATUAN (1:N) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
          }}
        >
          <AlgrafikaClayCard
            delayFrames={fKategori}
            background="#FFFFFF"
            shadeColor="#7DD3FC"
            borderColor="#E0F2FE"
            extrusionDepth={9}
            padding="18px 20px"
            rotateY={3}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  background: "#0284C7",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 0 #0369A1",
                }}
              >
                <FolderTree size={22} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#0284C7" }}>
                  TABEL 1 (1:N)
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 23,
                    fontWeight: 900,
                    color: "#0F172A",
                  }}
                >
                  kategori
                </div>
              </div>
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 16,
                color: "#334155",
                background: "#F0F9FF",
                padding: "10px 12px",
                borderRadius: 12,
                lineHeight: 1.5,
              }}
            >
              • id (PK)
              <br />• nama_kategori
            </div>
            <div
              style={{
                marginTop: 10,
                display: "inline-block",
                padding: "4px 12px",
                borderRadius: 99,
                background: "#E0F2FE",
                color: "#0369A1",
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              Seeder + Quick-Add
            </div>
          </AlgrafikaClayCard>

          <AlgrafikaClayCard
            delayFrames={fSatuan}
            background="#FFFFFF"
            shadeColor="#6EE7B7"
            borderColor="#D1FAE5"
            extrusionDepth={9}
            padding="18px 20px"
            rotateY={-3}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  background: "#059669",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 0 #047857",
                }}
              >
                <Scale size={22} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#059669" }}>
                  TABEL 2 (1:N)
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 23,
                    fontWeight: 900,
                    color: "#0F172A",
                  }}
                >
                  satuan
                </div>
              </div>
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 16,
                color: "#334155",
                background: "#ECFDF5",
                padding: "10px 12px",
                borderRadius: 12,
                lineHeight: 1.5,
              }}
            >
              • id (PK)
              <br />• nama_satuan
            </div>
            <div
              style={{
                marginTop: 10,
                display: "inline-block",
                padding: "4px 12px",
                borderRadius: 99,
                background: "#D1FAE5",
                color: "#047857",
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              pcs, kg, dus, pak
            </div>
          </AlgrafikaClayCard>
        </div>

        {/* RELATION CONNECTORS TO PRODUK */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            opacity: arrow1Spring,
            transform: `scale(${interpolate(arrow1Spring, [0, 1], [0.7, 1])})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 17px",
              borderRadius: 99,
              background: restrictGlow ? "#0284C7" : "#FFFFFF",
              border: "2px solid #BAE6FD",
              boxShadow: restrictGlow
                ? "0 5px 0 #0369A1, 0 0 22px rgba(2,132,199,0.45)"
                : "0 4px 0 #7DD3FC",
              fontSize: 14.5,
              fontWeight: 900,
              color: restrictGlow ? "#FFFFFF" : "#0369A1",
            }}
          >
            <ArrowDown size={18} strokeWidth={3} />
            restrictOnDelete()
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 17px",
              borderRadius: 99,
              background: restrictGlow ? "#059669" : "#FFFFFF",
              border: "2px solid #A7F3D0",
              boxShadow: restrictGlow
                ? "0 5px 0 #047857, 0 0 22px rgba(5,150,105,0.45)"
                : "0 4px 0 #6EE7B7",
              fontSize: 14.5,
              fontWeight: 900,
              color: restrictGlow ? "#FFFFFF" : "#047857",
            }}
          >
            <ArrowDown size={18} strokeWidth={3} />
            restrictOnDelete()
          </div>
        </div>

        {/* CENTER MASTER TABLE: PRODUK */}
        <AlgrafikaClayCard
          delayFrames={fProduk}
          background="linear-gradient(145deg, #EFF6FF 0%, #FFFFFF 100%)"
          shadeColor="#60A5FA"
          borderColor="#BFDBFE"
          extrusionDepth={11}
          padding="20px 24px"
          sheen
          style={{
            transform: `scale(${pulseScale})`,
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
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 16,
                  background: "#2563EB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 5px 0 #1D4ED8",
                }}
              >
                <Package size={25} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 900, color: "#2563EB" }}>
                  TABEL 3 • MASTER IDENTITAS
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 27,
                    fontWeight: 900,
                    color: "#0F172A",
                  }}
                >
                  produk
                </div>
              </div>
            </div>

            <div
              style={{
                padding: "7px 14px",
                borderRadius: 14,
                background: "#DBEAFE",
                color: "#1E40AF",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              hasOne(StokProduk)
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 16,
              color: "#1E293B",
              background: "#FFFFFF",
              padding: "12px 14px",
              borderRadius: 16,
              border: "1.5px solid #DBEAFE",
            }}
          >
            <div>• kode_produk (UNIQUE)</div>
            <div>• kategori_id, satuan_id</div>
            <div>• nama_produk, deskripsi</div>
            <div>• harga_beli, harga_jual</div>
            <div style={{ gridColumn: "1 / -1", color: "#2563EB", fontWeight: 800 }}>
              • gambar_produk (path file .webp)
            </div>
          </div>
        </AlgrafikaClayCard>

        {/* RELATION 1:1 CONNECTOR */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            opacity: arrow2Spring,
            transform: `scale(${interpolate(arrow2Spring, [0, 1], [0.7, 1])})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 18px",
              borderRadius: 99,
              background: "#FEF3C7",
              border: "2px solid #FDE68A",
              boxShadow: "0 4px 0 #F59E0B",
              fontSize: 15,
              fontWeight: 900,
              color: "#92400E",
            }}
          >
            <ArrowDown size={18} strokeWidth={3} />
            Relasi 1:1 Unik (produk_id → cascadeOnDelete)
          </div>
        </div>

        {/* BOTTOM TABLE: STOK_PRODUK */}
        <AlgrafikaClayCard
          delayFrames={fStok}
          background="linear-gradient(145deg, #FFFBEB 0%, #FFFFFF 100%)"
          shadeColor="#FBBF24"
          borderColor="#FDE68A"
          extrusionDepth={10}
          padding="18px 22px"
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  background: "#D97706",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 0 #B45309",
                }}
              >
                <Boxes size={23} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 900, color: "#B45309" }}>
                  TABEL 4 • PERSEDIAAN TERPISAH
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 25,
                    fontWeight: 900,
                    color: "#0F172A",
                  }}
                >
                  stok_produk
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 12,
                background: "#FEF3C7",
                color: "#92400E",
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              <ShieldCheck size={17} />
              Audit Aman
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 17,
              fontWeight: 800,
              color: "#78350F",
              background: "#FEF9C3",
              padding: "10px 14px",
              borderRadius: 12,
            }}
          >
            <span>stok_awal</span>
            <span>•</span>
            <span>stok_sekarang</span>
            <span>•</span>
            <span>stok_minimum</span>
          </div>
        </AlgrafikaClayCard>

        {/* Eloquent protected $table Reminder */}
        <AlgrafikaClayCard
          delayFrames={fProtected}
          background="#0F172A"
          shadeColor="#334155"
          borderColor="#38BDF8"
          extrusionDepth={7}
          padding="13px 20px"
          sheen
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <AlertTriangle size={24} color="#FBBF24" />
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 17, color: "#F8FAFC" }}>
              Wajib di Model:{" "}
              <span style={{ color: "#38BDF8", fontWeight: 900 }}>
                protected $table = 'produk';
              </span>
            </div>
          </div>
        </AlgrafikaClayCard>
      </div>
    </Algrafika3DStage>
  );
};
