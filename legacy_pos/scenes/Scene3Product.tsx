import React from "react";
import { Boxes, FileSpreadsheet, PackagePlus, Tags } from "lucide-react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedHeadline } from "../components/header/AnimatedHeadline";
import { SceneBadge } from "../components/header/SceneBadge";
import { IconRow } from "../components/icons/IconRow";
import { VerticalLayout } from "../components/layout/VerticalLayout";
import { AnimatedCursor } from "../components/mockup/AnimatedCursor";
import { BrowserMockup } from "../components/mockup/BrowserMockup";
import { CameraImage, CameraKeyframe } from "../components/mockup/CameraImage";
import { HighlightBox } from "../components/mockup/HighlightBox";
import { IMAGES } from "../constants/assets";
import { COLORS, PASTEL, SHADOW } from "../constants/theme";

export const Scene3Product: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Duration: 817 frames (1118..1935)
  // Camera pans left-to-right across the 3 main cards of Screenshot_9.png:
  // 1) Input Produk Baru (left)
  // 2) Katalog & Stok (middle)
  // 3) Lihat & Cetak Kartu Stok (right)
  const keyframes: CameraKeyframe[] = [
    { frame: 0, cx: 50, cy: 50, scale: 1.0 },
    { frame: 70, cx: 50, cy: 48, scale: 1.12 },
    { frame: 180, cx: 22, cy: 65, scale: 1.75 }, // Fokus Input Produk Baru
    { frame: 410, cx: 22, cy: 65, scale: 1.75 },
    { frame: 480, cx: 48, cy: 65, scale: 1.75 }, // Pan ke Katalog & Stok
    { frame: 565, cx: 48, cy: 65, scale: 1.75 },
    { frame: 635, cx: 76, cy: 65, scale: 1.75 }, // Pan ke Lihat & Cetak Kartu Stok
    { frame: 775, cx: 76, cy: 65, scale: 1.75 },
    { frame: durationInFrames - 12, cx: 50, cy: 50, scale: 1.0 },
  ];

  // Multi-satuan chips muncul saat narasi "eceran, rentengan, atau kartonan" (local frame 340..570)
  const showUnitChips = frame >= 280 && frame <= 575;
  // Mini mutasi kartu stok muncul saat narasi "Kartu Stok... mutasi rekening koran" (local frame 580..795)
  const showStockCard = frame >= 580 && frame <= 795;

  const stockCardPop = spring({
    frame: frame - 585,
    fps,
    config: { damping: 13, stiffness: 150 },
  });

  return (
    <VerticalLayout
      durationInFrames={durationInFrames}
      top={
        <>
          <SceneBadge text="Manajemen Produk & Inventaris" variant="primary" />
          <AnimatedHeadline
            text="Harga Multi-Satuan Grosir & Kartu Stok Detail"
            highlightWords={["Multi-Satuan", "Grosir", "Kartu", "Stok"]}
            size={48}
          />
          <IconRow
            items={[
              { icon: PackagePlus, pastel: "cyan", label: "Input" },
              { icon: Tags, pastel: "purple", label: "Satuan" },
              { icon: Boxes, pastel: "orange", label: "Katalog" },
              { icon: FileSpreadsheet, pastel: "mint", label: "Kartu Stok" },
            ]}
            size={56}
          />
        </>
      }
      middle={
        <div style={{ position: "relative" }}>
          <BrowserMockup
            url="minimarket.novinaldi.my.id/produk"
            badgeText="MANAJEMEN PRODUK"
          >
            <CameraImage src={IMAGES.product} keyframes={keyframes}>
              {/* Highlight 1: Input Produk Baru */}
              <HighlightBox
                x={1}
                y={46}
                w={30}
                h={43}
                from={150}
                to={435}
                color={COLORS.primary}
                label="Input Produk Baru (Multi-Satuan)"
              />
              {/* Highlight 2: Katalog & Stok */}
              <HighlightBox
                x={32.5}
                y={46}
                w={30}
                h={43}
                from={455}
                to={585}
                color={PASTEL.purple.fg}
                label="Katalog & Stok"
              />
              {/* Highlight 3: Lihat & Cetak Kartu Stok */}
              <HighlightBox
                x={64}
                y={46}
                w={30.5}
                h={43}
                from={605}
                to={790}
                color={COLORS.emeraldDark}
                label="Lihat & Cetak Kartu Stok"
              />

              <AnimatedCursor
                keyframes={[
                  { frame: 160, x: 16, y: 80, click: true },
                  { frame: 475, x: 47, y: 80, click: true },
                  { frame: 625, x: 79, y: 80, click: true },
                ]}
              />
            </CameraImage>
          </BrowserMockup>

          {/* Floating Multi-Satuan Chips (Eceran / Rentengan / Kartonan) */}
          {showUnitChips && (
            <div
              style={{
                position: "absolute",
                bottom: -26,
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                gap: 16,
                zIndex: 25,
              }}
            >
              {[
                { label: "🏷️ Eceran (Pcs)", bg: PASTEL.cyan.bg, fg: PASTEL.cyan.fg, d: 285 },
                { label: "📦 Rentengan (Pak)", bg: PASTEL.purple.bg, fg: PASTEL.purple.fg, d: 315 },
                { label: "🏢 Kartonan (Dus)", bg: PASTEL.mint.bg, fg: PASTEL.mint.fg, d: 345 },
              ].map((chip, idx) => {
                const p = spring({
                  frame: frame - chip.d,
                  fps,
                  config: { damping: 12, stiffness: 160 },
                });
                return (
                  <div
                    key={idx}
                    style={{
                      transform: `scale(${p})`,
                      backgroundColor: "#FFFFFF",
                      border: `3px solid ${chip.fg}`,
                      color: chip.fg,
                      padding: "12px 26px",
                      borderRadius: 999,
                      fontSize: 24,
                      fontWeight: 800,
                      boxShadow: SHADOW.card,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {chip.label}
                  </div>
                );
              })}
            </div>
          )}

          {/* Floating Mutasi Kartu Stok Badge */}
          {showStockCard && (
            <div
              style={{
                position: "absolute",
                bottom: -28,
                left: "50%",
                transform: `translateX(-50%) scale(${stockCardPop})`,
                backgroundColor: "#FFFFFF",
                border: `3px solid ${COLORS.emeraldDark}`,
                borderRadius: 999,
                padding: "14px 34px",
                boxShadow: SHADOW.card,
                display: "flex",
                alignItems: "center",
                gap: 20,
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  backgroundColor: PASTEL.mint.bg,
                  color: PASTEL.mint.fg,
                  padding: "6px 18px",
                  borderRadius: 999,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                +Stok Masuk: 50 Dus
              </span>
              <span
                style={{
                  backgroundColor: PASTEL.rose.bg,
                  color: PASTEL.rose.fg,
                  padding: "6px 18px",
                  borderRadius: 999,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                -Terjual: 12 Pcs
              </span>
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: COLORS.textMain,
                }}
              >
                Detail seperti Rekening Koran!
              </span>
            </div>
          )}
        </div>
      }
    />
  );
};
