import React from "react";
import { Monitor, ShieldCheck, Wallet } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedHeadline } from "../components/header/AnimatedHeadline";
import { SceneBadge } from "../components/header/SceneBadge";
import { IconRow } from "../components/icons/IconRow";
import { VerticalLayout } from "../components/layout/VerticalLayout";
import { AnimatedCursor } from "../components/mockup/AnimatedCursor";
import { BrowserMockup } from "../components/mockup/BrowserMockup";
import { CameraImage, CameraKeyframe } from "../components/mockup/CameraImage";
import { HighlightBox } from "../components/mockup/HighlightBox";
import { IMAGES } from "../constants/assets";
import { COLORS, GRADIENTS, SHADOW } from "../constants/theme";

export const Scene2LoginDashboard: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // First part (0..195): Screenshot_8.png (Login & Verifikasi Keamanan)
  // Second part (180..450): Screenshot_11.png (Dashboard Kasir, Sesi Terbuka Rp 13.330.200 & Penjualan Personal)
  const switchFrame = 185;
  const dashOpacity = interpolate(
    frame,
    [switchFrame - 12, switchFrame + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const loginKeyframes: CameraKeyframe[] = [
    { frame: 0, cx: 50, cy: 50, scale: 1.0 },
    { frame: 35, cx: 32, cy: 55, scale: 1.55 },
    { frame: 95, cx: 30, cy: 66, scale: 1.75 }, // Fokus Verifikasi Keamanan 10 x 5 = ?
    { frame: 145, cx: 30, cy: 78, scale: 1.65 }, // Fokus tombol Masuk Sistem
    { frame: 185, cx: 50, cy: 50, scale: 1.05 },
  ];

  const dashKeyframes: CameraKeyframe[] = [
    { frame: switchFrame, cx: 50, cy: 50, scale: 1.0 },
    { frame: switchFrame + 35, cx: 33, cy: 58, scale: 1.62 }, // Fokus SESI TERBUKA & Uang Laci Rp 13.330.200
    { frame: switchFrame + 115, cx: 48, cy: 58, scale: 1.55 }, // Fokus tombol KE HALAMAN POS
    { frame: switchFrame + 175, cx: 74, cy: 58, scale: 1.58 }, // Fokus kartu biru PENJUALAN PERSONAL HARI INI
    { frame: durationInFrames - 15, cx: 50, cy: 50, scale: 1.0 },
  ];

  const badgePop = spring({
    frame: frame - (switchFrame + 25),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <VerticalLayout
      durationInFrames={durationInFrames}
      top={
        <>
          <SceneBadge
            text={
              frame < switchFrame
                ? "Keamanan Akses Sistem"
                : "Dashboard Kasir Real-Time"
            }
            variant={frame < switchFrame ? "primary" : "emerald"}
          />
          <AnimatedHeadline
            text={
              frame < switchFrame
                ? "Login Dilengkapi Verifikasi Keamanan"
                : "Pantau Sesi, Uang Laci & Transaksi Harian"
            }
            highlightWords={[
              "Verifikasi",
              "Keamanan",
              "Sesi,",
              "Uang",
              "Laci",
              "Transaksi",
            ]}
            size={48}
          />
          <IconRow
            items={[
              { icon: ShieldCheck, pastel: "mint", label: "Login Aman" },
              { icon: Wallet, pastel: "orange", label: "Uang Laci Real-Time" },
              { icon: Monitor, pastel: "cyan", label: "Kasir Praktis" },
            ]}
          />
        </>
      }
      middle={
        <div style={{ position: "relative" }}>
          <BrowserMockup
            url="minimarket.novinaldi.my.id"
            badgeText={frame < switchFrame ? "LOGIN AMAN" : "SESI TERBUKA"}
          >
            {/* Layer 1: Login Screenshot_8.png */}
            {frame < switchFrame + 15 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 1 - dashOpacity,
                }}
              >
                <CameraImage src={IMAGES.login} keyframes={loginKeyframes}>
                  <HighlightBox
                    x={5}
                    y={55}
                    w={50}
                    h={18}
                    from={35}
                    to={135}
                    color={COLORS.primary}
                    label="Verifikasi Keamanan (10 × 5 = ?)"
                  />
                  <HighlightBox
                    x={5}
                    y={74}
                    w={50}
                    h={12}
                    from={125}
                    to={182}
                    color={COLORS.emeraldDark}
                    label="Masuk Sistem"
                  />
                  <AnimatedCursor
                    keyframes={[
                      { frame: 40, x: 25, y: 48 },
                      { frame: 85, x: 18, y: 65, click: true },
                      { frame: 145, x: 30, y: 80, click: true },
                    ]}
                  />
                </CameraImage>
              </div>
            )}

            {/* Layer 2: Dashboard Kasir Screenshot_11.png */}
            {frame >= switchFrame - 15 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: dashOpacity,
                }}
              >
                <CameraImage src={IMAGES.dashboard} keyframes={dashKeyframes}>
                  {/* Highlight Sesi Terbuka & Uang Laci */}
                  <HighlightBox
                    x={3}
                    y={43}
                    w={61}
                    h={31}
                    from={switchFrame + 18}
                    to={switchFrame + 155}
                    color={COLORS.emeraldDark}
                    label="SESI TERBUKA — Uang Laci: Rp 13.330.200"
                  />
                  {/* Highlight tombol KE HALAMAN POS */}
                  <HighlightBox
                    x={40.5}
                    y={52.5}
                    w={21.5}
                    h={12}
                    from={switchFrame + 95}
                    to={switchFrame + 168}
                    color={COLORS.primary}
                    label="KE HALAMAN POS"
                  />
                  {/* Highlight Penjualan Personal Hari Ini */}
                  <HighlightBox
                    x={65}
                    y={43}
                    w={31}
                    h={31}
                    from={switchFrame + 160}
                    to={durationInFrames - 18}
                    color={COLORS.primary}
                    label="PENJUALAN PERSONAL HARI INI"
                  />
                  <AnimatedCursor
                    keyframes={[
                      { frame: switchFrame + 25, x: 22, y: 58 },
                      { frame: switchFrame + 115, x: 51, y: 58, click: true },
                      { frame: switchFrame + 180, x: 80, y: 58, click: true },
                    ]}
                  />
                </CameraImage>
              </div>
            )}
          </BrowserMockup>

          {/* Floating Real-Time Cash Drawer Callout Pill */}
          {frame >= switchFrame + 20 && frame < durationInFrames - 20 && (
            <div
              style={{
                position: "absolute",
                bottom: -24,
                left: "50%",
                transform: `translateX(-50%) scale(${badgePop})`,
                background: GRADIENTS.emerald,
                color: "#FFFFFF",
                padding: "14px 36px",
                borderRadius: 999,
                boxShadow: SHADOW.card,
                border: "3px solid #FFFFFF",
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontSize: 26,
                fontWeight: 800,
                whiteSpace: "nowrap",
              }}
            >
              <Wallet size={30} />
              <span>SESI TERBUKA • Uang Laci: Rp 13.330.200</span>
            </div>
          )}
        </div>
      }
    />
  );
};
