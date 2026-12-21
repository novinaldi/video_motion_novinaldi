import React from "react";
import { Activity, BookOpen, Landmark, TrendingUp } from "lucide-react";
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

export const Scene5Accounting: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Duration: 605 frames (2610..3215)
  // Screenshot_10.png layout:
  // Top row (y ~ 22%..51%):
  //   1) Neraca Keuangan (x: 2.5%..25%)
  //   2) Laba Rugi (x: 26.5%..49%)
  //   3) Arus Kas (x: 50.5%..73%)
  //   4) Buku Besar (x: 74.5%..97.5%)
  // Bottom row "Operasional Harian" (y ~ 69%..98%):
  //   5) Pengeluaran (Beban) (x: 2.5%..25%)
  //   6) Mutasi Kas Manual (x: 26.5%..49%)
  //   7) Jurnal Umum (x: 50.5%..73.5%)
  const keyframes: CameraKeyframe[] = [
    { frame: 0, cx: 50, cy: 50, scale: 1.0 },
    { frame: 55, cx: 20, cy: 36, scale: 1.78 }, // Zoom ke Neraca Keuangan (Aset, Kewajiban, Ekuitas)
    { frame: 280, cx: 20, cy: 36, scale: 1.78 },
    { frame: 330, cx: 38, cy: 36, scale: 1.72 }, // Pan ke Laba Rugi
    { frame: 385, cx: 61, cy: 36, scale: 1.72 }, // Pan ke Arus Kas
    { frame: 440, cx: 82, cy: 36, scale: 1.72 }, // Pan ke Buku Besar
    { frame: 495, cx: 38, cy: 80, scale: 1.55 }, // Pan ke Operasional Harian (Pengeluaran, Mutasi Kas, Jurnal Umum)
    { frame: 575, cx: 45, cy: 80, scale: 1.55 },
    { frame: durationInFrames - 12, cx: 50, cy: 50, scale: 1.0 },
  ];

  // Show Aset, Kewajiban, Ekuitas chips while focusing on Neraca Keuangan (frame 75..310)
  const showNeracaChips = frame >= 75 && frame <= 315;

  return (
    <VerticalLayout
      durationInFrames={durationInFrames}
      top={
        <>
          <SceneBadge
            text="Laporan & Analitik Keuangan Otomatis"
            variant="primary"
          />
          <AnimatedHeadline
            text="Neraca, Laba Rugi, Arus Kas & Operasional"
            highlightWords={["Neraca,", "Laba", "Rugi,", "Arus", "Kas"]}
            size={48}
          />
          <IconRow
            items={[
              { icon: Landmark, pastel: "purple", label: "Neraca" },
              { icon: Activity, pastel: "rose", label: "Laba Rugi" },
              { icon: TrendingUp, pastel: "mint", label: "Arus Kas" },
              { icon: BookOpen, pastel: "cyan", label: "Buku Besar" },
            ]}
            size={56}
          />
        </>
      }
      middle={
        <div style={{ position: "relative" }}>
          <BrowserMockup
            url="minimarket.novinaldi.my.id/laporan"
            badgeText="AKUNTANSI OTOMATIS"
          >
            <CameraImage src={IMAGES.report} keyframes={keyframes}>
              {/* 1. Neraca Keuangan */}
              <HighlightBox
                x={2.5}
                y={21.5}
                w={23}
                h={30.5}
                from={45}
                to={315}
                color={PASTEL.purple.fg}
                label="Neraca Keuangan (Aset, Kewajiban, Ekuitas)"
              />
              {/* 2. Laba Rugi */}
              <HighlightBox
                x={26.5}
                y={21.5}
                w={23}
                h={30.5}
                from={315}
                to={380}
                color={PASTEL.rose.fg}
                label="Laba Rugi"
              />
              {/* 3. Arus Kas */}
              <HighlightBox
                x={50.5}
                y={21.5}
                w={23}
                h={30.5}
                from={375}
                to={435}
                color={PASTEL.mint.fg}
                label="Arus Kas"
              />
              {/* 4. Buku Besar */}
              <HighlightBox
                x={74.5}
                y={21.5}
                w={23}
                h={30.5}
                from={430}
                to={485}
                color={COLORS.primary}
                label="Buku Besar"
              />
              {/* 5. Operasional Harian: Pengeluaran, Mutasi Kas Manual, Jurnal Umum */}
              <HighlightBox
                x={2.5}
                y={68.5}
                w={71.5}
                h={30.5}
                from={485}
                to={durationInFrames - 18}
                color={PASTEL.orange.fg}
                label="Operasional Harian: Pengeluaran • Mutasi Kas • Jurnal Umum"
              />

              <AnimatedCursor
                keyframes={[
                  { frame: 55, x: 14, y: 38, click: true },
                  { frame: 335, x: 38, y: 38, click: true },
                  { frame: 390, x: 62, y: 38, click: true },
                  { frame: 445, x: 86, y: 38, click: true },
                  { frame: 505, x: 14, y: 84, click: true },
                  { frame: 540, x: 38, y: 84, click: true },
                  { frame: 570, x: 62, y: 84, click: true },
                ]}
              />
            </CameraImage>
          </BrowserMockup>

          {/* Floating Neraca Pills: Aset, Kewajiban, Ekuitas */}
          {showNeracaChips && (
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
                { text: "🏛️ Aset", fg: PASTEL.purple.fg, d: 85 },
                { text: "📋 Kewajiban", fg: PASTEL.rose.fg, d: 115 },
                { text: "💎 Ekuitas", fg: PASTEL.mint.fg, d: 145 },
              ].map((pill, idx) => {
                const p = spring({
                  frame: frame - pill.d,
                  fps,
                  config: { damping: 12, stiffness: 160 },
                });
                return (
                  <div
                    key={idx}
                    style={{
                      transform: `scale(${p})`,
                      backgroundColor: "#FFFFFF",
                      border: `3px solid ${pill.fg}`,
                      color: pill.fg,
                      padding: "12px 30px",
                      borderRadius: 999,
                      fontSize: 25,
                      fontWeight: 800,
                      boxShadow: SHADOW.card,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {pill.text}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      }
    />
  );
};
