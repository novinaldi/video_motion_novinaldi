import React from "react";
import {
  AlertTriangle,
  Boxes,
  ShoppingCart,
  Sparkles,
  Store,
  UserCheck,
} from "lucide-react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedHeadline } from "../components/header/AnimatedHeadline";
import { SceneBadge } from "../components/header/SceneBadge";
import { IconRow } from "../components/icons/IconRow";
import { IMAGES } from "../constants/assets";
import { COLORS, GRADIENTS, PASTEL, SHADOW } from "../constants/theme";

export const Scene1Intro: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..120): Full Pop-Up Kartu Profil Modern "Halo, Saya Novinaldi 👋"
  // Phase 2 (105..durationInFrames): Kartu mengecil ke Zona Atas, Zona Tengah menampilkan kolase 4 screenshot
  const phase2Progress = spring({
    frame: frame - 100,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const introPop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const waveRotate = Math.sin(frame / 4) * 14;

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const collageItems = [
    {
      src: IMAGES.login,
      title: "Login & Keamanan",
      x: -225,
      y: -175,
      rot: -5,
      delay: 112,
    },
    {
      src: IMAGES.dashboard,
      title: "Dashboard Kasir",
      x: 225,
      y: -165,
      rot: 5,
      delay: 124,
    },
    {
      src: IMAGES.product,
      title: "Manajemen Produk",
      x: -220,
      y: 175,
      rot: 4,
      delay: 136,
    },
    {
      src: IMAGES.report,
      title: "Laporan & Akuntansi",
      x: 225,
      y: 180,
      rot: -4,
      delay: 148,
    },
  ];

  // Problem hook badges muncul saat narasi "stok barang yang selisih dan pembukuan yang berantakan" (frame 215..385)
  const problemOpacity = interpolate(
    frame,
    [210, 230, 370, 395],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Solution badge muncul saat narasi "solusi aplikasi POS atau kasir pintar all-in-one" (frame 385..)
  const solutionPop = spring({
    frame: frame - 390,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <AbsoluteFill style={{ opacity: exitOpacity }}>
      {/* PHASE 1: Pop-Up Kartu Profil Besar di Tengah (0..115) */}
      {frame < 130 && (
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 64,
            right: 64,
            height: 1100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 1 - phase2Progress,
            transform: `scale(${0.8 + 0.2 * introPop - 0.15 * phase2Progress}) translateY(${-phase2Progress * 260}px)`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: "100%",
              backgroundColor: "#FFFFFF",
              borderRadius: 52,
              border: "3px solid #BAE6FD",
              boxShadow: SHADOW.card,
              padding: "68px 56px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              position: "relative",
            }}
          >
            {/* Floating Sparkles badges */}
            <div
              style={{
                position: "absolute",
                top: 38,
                right: 44,
                backgroundColor: PASTEL.purple.bg,
                color: PASTEL.purple.fg,
                padding: 18,
                borderRadius: 24,
                transform: `rotate(${Math.sin(frame / 6) * 10}deg)`,
              }}
            >
              <Sparkles size={44} strokeWidth={2.4} />
            </div>

            {/* Avatar Circle */}
            <div
              style={{
                width: 168,
                height: 168,
                borderRadius: "50%",
                background: GRADIENTS.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                boxShadow: "0 20px 50px rgba(0, 132, 255, 0.30)",
                marginBottom: 34,
              }}
            >
              <UserCheck size={88} strokeWidth={2.4} />
            </div>

            {/* Headline: Halo, Saya Novinaldi 👋 */}
            <div
              style={{
                fontSize: 70,
                fontWeight: 900,
                color: COLORS.textMain,
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
                marginBottom: 24,
              }}
            >
              Halo, Saya{" "}
              <span style={{ color: COLORS.primary }}>Novinaldi</span>{" "}
              <span
                style={{
                  display: "inline-block",
                  transform: `rotate(${waveRotate}deg)`,
                  transformOrigin: "70% 70%",
                }}
              >
                👋
              </span>
            </div>

            {/* Sub-badge */}
            <div
              style={{
                background: GRADIENTS.primary,
                color: "#FFFFFF",
                padding: "18px 42px",
                borderRadius: 999,
                fontSize: 34,
                fontWeight: 800,
                boxShadow: SHADOW.soft,
                marginBottom: 30,
              }}
            >
              Solusi Aplikasi POS Fitur Lengkap
            </div>

            {/* Pill tags */}
            <div
              style={{
                display: "flex",
                gap: 16,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {["Minimarket", "Toko Kelontong", "Ritel & Grosiran"].map(
                (t, i) => (
                  <span
                    key={i}
                    style={{
                      backgroundColor: "#F0F7FF",
                      border: "2px solid #BAE6FD",
                      color: COLORS.primaryFrom,
                      padding: "10px 26px",
                      borderRadius: 999,
                      fontSize: 26,
                      fontWeight: 800,
                    }}
                  >
                    ✓ {t}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: Zona Atas + Zona Tengah Kolase Melayang (100..durationInFrames) */}
      {frame >= 95 && (
        <AbsoluteFill style={{ opacity: phase2Progress }}>
          {/* ZONA ATAS 25% */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 1080,
              height: 480,
              padding: "48px 56px 12px 56px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SceneBadge
              text="Halo, Saya Novinaldi 👋 — Solusi Aplikasi POS"
              variant="primary"
            />
            <AnimatedHeadline
              text={
                frame < 382
                  ? "Kelola Minimarket, Kelontong & Grosiran"
                  : "Aplikasi Kasir Pintar All-in-One!"
              }
              highlightWords={["Minimarket,", "Grosiran", "Pintar", "All-in-One!"]}
              delay={105}
              size={50}
            />
            <IconRow
              startDelay={115}
              size={62}
              items={[
                { icon: Store, pastel: "cyan", label: "Minimarket" },
                { icon: ShoppingCart, pastel: "mint", label: "Kelontong" },
                { icon: Boxes, pastel: "orange", label: "Grosiran" },
              ]}
            />
          </div>

          {/* ZONA TENGAH 50% (480..1440): Kolase 4 Screenshot Melayang */}
          <div
            style={{
              position: "absolute",
              top: 480,
              left: 0,
              width: 1080,
              height: 960,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {collageItems.map((item, idx) => {
              const cardPop = spring({
                frame: frame - item.delay,
                fps,
                config: { damping: 13, stiffness: 140 },
              });
              const floatY = Math.sin((frame + idx * 20) / 18) * 10;
              const floatX = Math.cos((frame + idx * 15) / 22) * 6;

              return (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    width: 470,
                    backgroundColor: "#FFFFFF",
                    borderRadius: 28,
                    border: "3px solid #BAE6FD",
                    boxShadow: SHADOW.card,
                    overflow: "hidden",
                    transform: `translate(${item.x + floatX}px, ${item.y + floatY}px) rotate(${item.rot}deg) scale(${cardPop})`,
                    opacity: cardPop,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: "#F0F7FF",
                      padding: "10px 18px",
                      borderBottom: "1.5px solid #E0F2FE",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", gap: 6 }}>
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: "#FB7185",
                        }}
                      />
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: "#FBBF24",
                        }}
                      />
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: "#34D399",
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: 17,
                        fontWeight: 800,
                        color: COLORS.primaryFrom,
                      }}
                    >
                      {item.title}
                    </span>
                  </div>
                  <Img
                    src={item.src}
                    style={{
                      width: "100%",
                      height: 250,
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              );
            })}

            {/* Hook Masalah Overlay (frame 210..395) */}
            {problemOpacity > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  alignItems: "center",
                  opacity: problemOpacity,
                  transform: `scale(${0.92 + 0.08 * problemOpacity})`,
                  zIndex: 20,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${PASTEL.rose.fg}`,
                    boxShadow: SHADOW.card,
                    padding: "20px 38px",
                    borderRadius: 999,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <AlertTriangle size={38} color={PASTEL.rose.fg} />
                  <span
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      color: PASTEL.rose.fg,
                    }}
                  >
                    Stok Barang Sering Selisih?
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${PASTEL.orange.fg}`,
                    boxShadow: SHADOW.card,
                    padding: "20px 38px",
                    borderRadius: 999,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <AlertTriangle size={38} color={PASTEL.orange.fg} />
                  <span
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      color: PASTEL.orange.fg,
                    }}
                  >
                    Pembukuan Toko Berantakan?
                  </span>
                </div>
              </div>
            )}

            {/* Center All-in-One Solution Pill (frame 390..) */}
            {frame >= 390 && (
              <div
                style={{
                  position: "absolute",
                  background: GRADIENTS.primary,
                  color: "#FFFFFF",
                  padding: "24px 48px",
                  borderRadius: 999,
                  boxShadow: "0 24px 60px rgba(0, 132, 255, 0.35)",
                  border: "4px solid #FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  transform: `scale(${solutionPop})`,
                  zIndex: 25,
                }}
              >
                <Sparkles size={40} />
                <span style={{ fontSize: 34, fontWeight: 900 }}>
                  Solusi POS Pintar All-in-One!
                </span>
              </div>
            )}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
