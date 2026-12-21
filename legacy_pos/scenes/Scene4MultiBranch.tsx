import React from "react";
import {
  ArrowLeftRight,
  Building2,
  CheckCircle2,
  Scale,
  Truck,
} from "lucide-react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedHeadline } from "../components/header/AnimatedHeadline";
import { SceneBadge } from "../components/header/SceneBadge";
import { IconRow } from "../components/icons/IconRow";
import { VerticalLayout } from "../components/layout/VerticalLayout";
import { BrowserMockup } from "../components/mockup/BrowserMockup";
import { CameraImage, CameraKeyframe } from "../components/mockup/CameraImage";
import { HighlightBox } from "../components/mockup/HighlightBox";
import { IMAGES } from "../constants/assets";
import { COLORS, GRADIENTS, PASTEL, SHADOW } from "../constants/theme";

export const Scene4MultiBranch: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Duration: 675 frames (1935..2610)
  // Part 1 (0..240): Sorot bagian header Screenshot_9.png & Screenshot_10.png
  //   menampilkan indikator cabang "Kayu Tanam" dan profil "Novinaldi - Manajer"
  // Part 2 (225..675): Kombinasikan header preview + Diagram Modern Transfer Stok Antar Cabang -> Neraca Keuangan
  const switchHeaderImg = 120;
  const img2Opacity = interpolate(
    frame,
    [switchHeaderImg - 12, switchHeaderImg + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const diagramEnter = spring({
    frame: frame - 225,
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  const headerKeyframes: CameraKeyframe[] = [
    { frame: 0, cx: 50, cy: 35, scale: 1.05 },
    { frame: 40, cx: 14, cy: 8, scale: 2.3 }, // Zoom ke "Wawa Mart • Kayu Tanam"
    { frame: 105, cx: 88, cy: 8, scale: 2.3 }, // Pan ke "Manajer • Novinaldi"
    { frame: 215, cx: 50, cy: 12, scale: 1.35 },
  ];

  // Truck progress along transfer line (frame 250..420, then loops gently)
  const truckCycle = ((Math.max(0, frame - 250)) % 140) / 140;
  const truckX = interpolate(truckCycle, [0, 1], [0, 320]);

  // Neraca card pop when narasi says "nilainya otomatis langsung tercatat di dalam neraca keuangan" (local frame 410..)
  const neracaPop = spring({
    frame: frame - 400,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <VerticalLayout
      durationInFrames={durationInFrames}
      top={
        <>
          <SceneBadge
            text="Manajemen Multi-Cabang Terintegrasi"
            variant="primary"
          />
          <AnimatedHeadline
            text="Transfer Stok Antar Cabang Otomatis Masuk Neraca"
            highlightWords={["Transfer", "Stok", "Cabang", "Otomatis", "Neraca"]}
            size={46}
          />
          <IconRow
            items={[
              { icon: Building2, pastel: "cyan", label: "Cabang" },
              { icon: Truck, pastel: "orange", label: "Kirim" },
              { icon: ArrowLeftRight, pastel: "purple", label: "Transfer" },
              { icon: Scale, pastel: "mint", label: "Neraca" },
            ]}
            size={56}
          />
        </>
      }
      middle={
        <div
          style={{
            width: 984,
            height: 820,
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {/* PHASE 1 (0..240): Full Mockup focusing on Header Cabang "Kayu Tanam" & "Novinaldi - Manajer" */}
          {frame < 250 && (
            <div
              style={{
                opacity: 1 - diagramEnter,
                transform: `scale(${1 - 0.06 * diagramEnter})`,
              }}
            >
              <BrowserMockup
                url="minimarket.novinaldi.my.id"
                badgeText="AKUN MANAJER"
                height={760}
              >
                <div style={{ position: "absolute", inset: 0, opacity: 1 - img2Opacity }}>
                  <CameraImage src={IMAGES.product} keyframes={headerKeyframes}>
                    <HighlightBox
                      x={1}
                      y={1}
                      w={21}
                      h={9}
                      from={20}
                      to={115}
                      color={COLORS.primary}
                      label="Cabang: Kayu Tanam"
                    />
                    <HighlightBox
                      x={79}
                      y={1}
                      w={20}
                      h={9}
                      from={85}
                      to={225}
                      color={COLORS.emeraldDark}
                      label="Novinaldi — Manajer"
                    />
                  </CameraImage>
                </div>
                <div style={{ position: "absolute", inset: 0, opacity: img2Opacity }}>
                  <CameraImage src={IMAGES.report} keyframes={headerKeyframes}>
                    <HighlightBox
                      x={1}
                      y={1}
                      w={21}
                      h={9}
                      from={115}
                      to={225}
                      color={COLORS.primary}
                      label="Cabang: Kayu Tanam"
                    />
                    <HighlightBox
                      x={79}
                      y={1}
                      w={20}
                      h={9}
                      from={115}
                      to={225}
                      color={COLORS.emeraldDark}
                      label="Novinaldi — Manajer"
                    />
                  </CameraImage>
                </div>
              </BrowserMockup>
            </div>
          )}

          {/* PHASE 2 (225..675): Header Strip + Interactive Multi-Branch Transfer -> Neraca Diagram */}
          {frame >= 220 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: diagramEnter,
                transform: `translateY(${(1 - diagramEnter) * 30}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              {/* Top Header Strip showing authentic screenshot header */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 28,
                  border: "3px solid #BAE6FD",
                  boxShadow: SHADOW.soft,
                  padding: "14px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span
                    style={{
                      backgroundColor: PASTEL.cyan.bg,
                      color: PASTEL.cyan.fg,
                      padding: "8px 20px",
                      borderRadius: 999,
                      fontSize: 22,
                      fontWeight: 800,
                    }}
                  >
                    🏪 Cabang: Kayu Tanam
                  </span>
                  <span
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      color: COLORS.textMuted,
                    }}
                  >
                    Dipantau langsung dari Akun Manajer
                  </span>
                </div>
                <span
                  style={{
                    backgroundColor: PASTEL.orange.bg,
                    color: PASTEL.orange.fg,
                    padding: "8px 20px",
                    borderRadius: 999,
                    fontSize: 22,
                    fontWeight: 800,
                  }}
                >
                  🛡️ Novinaldi (Manajer)
                </span>
              </div>

              {/* Bright Diagram Card */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#FFFFFF",
                  borderRadius: 40,
                  border: "3px solid #BAE6FD",
                  boxShadow: SHADOW.card,
                  padding: "36px 44px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative",
                }}
              >
                {/* Top row: Cabang 1 <---> Cabang 2 */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    position: "relative",
                  }}
                >
                  {/* Cabang 1 Card */}
                  <div
                    style={{
                      width: 270,
                      backgroundColor: "#F0F7FF",
                      border: "3px solid #0084FF",
                      borderRadius: 30,
                      padding: "24px 20px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      textAlign: "center",
                      boxShadow: SHADOW.soft,
                    }}
                  >
                    <div
                      style={{
                        width: 78,
                        height: 78,
                        borderRadius: 22,
                        background: GRADIENTS.primary,
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 12,
                      }}
                    >
                      <Building2 size={44} />
                    </div>
                    <div
                      style={{
                        fontSize: 28,
                        fontWeight: 900,
                        color: COLORS.textMain,
                      }}
                    >
                      Cabang 1
                    </div>
                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 700,
                        color: COLORS.primaryFrom,
                      }}
                    >
                      Kayu Tanam (Pusat)
                    </div>
                  </div>

                  {/* Animated Transfer Bridge */}
                  <div
                    style={{
                      flex: 1,
                      margin: "0 18px",
                      position: "relative",
                      height: 130,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: PASTEL.purple.bg,
                        color: PASTEL.purple.fg,
                        padding: "6px 20px",
                        borderRadius: 999,
                        fontSize: 20,
                        fontWeight: 800,
                        marginBottom: 30,
                      }}
                    >
                      Transfer Stok via Sistem
                    </div>

                    {/* Dashed track */}
                    <div
                      style={{
                        width: "100%",
                        height: 8,
                        borderRadius: 999,
                        background:
                          "repeating-linear-gradient(90deg, #0084FF 0 18px, #E0F2FE 18px 32px)",
                      }}
                    />

                    {/* Moving Truck icon */}
                    <div
                      style={{
                        position: "absolute",
                        left: truckX,
                        top: 58,
                        backgroundColor: "#FFFFFF",
                        border: `3px solid ${PASTEL.orange.fg}`,
                        color: PASTEL.orange.fg,
                        padding: "10px 16px",
                        borderRadius: 20,
                        boxShadow: SHADOW.soft,
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <Truck size={32} />
                    </div>
                  </div>

                  {/* Cabang 2 Card */}
                  <div
                    style={{
                      width: 270,
                      backgroundColor: "#F0F7FF",
                      border: "3px solid #0284C7",
                      borderRadius: 30,
                      padding: "24px 20px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      textAlign: "center",
                      boxShadow: SHADOW.soft,
                    }}
                  >
                    <div
                      style={{
                        width: 78,
                        height: 78,
                        borderRadius: 22,
                        backgroundColor: PASTEL.cyan.bg,
                        color: PASTEL.cyan.fg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 12,
                      }}
                    >
                      <Building2 size={44} />
                    </div>
                    <div
                      style={{
                        fontSize: 28,
                        fontWeight: 900,
                        color: COLORS.textMain,
                      }}
                    >
                      Cabang 2
                    </div>
                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 700,
                        color: PASTEL.cyan.fg,
                      }}
                    >
                      Cabang Penerima
                    </div>
                  </div>
                </div>

                {/* Connector arrows down */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0 36px",
                  }}
                >
                  <div
                    style={{
                      padding: "8px 22px",
                      borderRadius: 999,
                      backgroundColor: PASTEL.mint.bg,
                      color: PASTEL.mint.fg,
                      fontSize: 20,
                      fontWeight: 800,
                      whiteSpace: "nowrap",
                    }}
                  >
                    ↓ Persediaan Cabang 1
                  </div>
                  <ArrowLeftRight size={34} color={COLORS.primary} />
                  <div
                    style={{
                      padding: "8px 22px",
                      borderRadius: 999,
                      backgroundColor: PASTEL.mint.bg,
                      color: PASTEL.mint.fg,
                      fontSize: 20,
                      fontWeight: 800,
                      whiteSpace: "nowrap",
                    }}
                  >
                    ↓ Persediaan Cabang 2
                  </div>
                </div>

                {/* Bottom Card: Otomatis Tercatat di Neraca Keuangan */}
                <div
                  style={{
                    transform: `scale(${0.9 + 0.1 * neracaPop})`,
                    background: GRADIENTS.emerald,
                    color: "#FFFFFF",
                    borderRadius: 32,
                    padding: "28px 36px",
                    boxShadow: "0 20px 50px rgba(5, 150, 105, 0.28)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                    <div
                      style={{
                        width: 82,
                        height: 82,
                        borderRadius: 24,
                        backgroundColor: "rgba(255,255,255,0.22)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Scale size={48} color="#FFFFFF" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 32,
                          fontWeight: 900,
                          marginBottom: 4,
                        }}
                      >
                        Tercatat Otomatis di Neraca Keuangan
                      </div>
                      <div
                        style={{
                          fontSize: 23,
                          fontWeight: 700,
                          opacity: 0.95,
                        }}
                      >
                        Bebas Barang Nyasar • Hitungan Modal Akurat di Tiap Cabang
                      </div>
                    </div>
                  </div>
                  <CheckCircle2 size={56} color="#FFFFFF" />
                </div>
              </div>
            </div>
          )}
        </div>
      }
    />
  );
};
