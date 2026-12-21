import React from "react";
import {
  CheckCircle2,
  Globe,
  MessageCircle,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, GRADIENTS, PASTEL, SHADOW } from "../constants/theme";

const DEMO_URL = "https://minimarket.novinaldi.my.id";

export const Scene6Outro: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Duration: 595 frames (3215..3810)
  // s6-1 (0..60): "Penasaran pengen coba langsung?"
  // s6-2 (60..210): "Yuk, akses link demonya sekarang di minimarket.novinaldi.my.id"
  // s6-3 (210..440): "atau langsung aja ngobrol sama saya, Novinaldi, via WhatsApp di 0852-7280-5760."
  // s6-4 (440..595): "Saatnya bikin kelola toko jadi lebih rapi, praktis, dan untung maksimal!"

  const cardPop = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  // Typing effect for https://minimarket.novinaldi.my.id starting at frame 45..155
  const typedCount = Math.floor(
    interpolate(frame, [45, 155], [0, DEMO_URL.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedUrl = DEMO_URL.slice(0, typedCount);
  const cursorBlink = Math.floor(frame / 12) % 2 === 0;

  // WhatsApp button entrance & continuous bounce
  const waPop = spring({
    frame: frame - 195,
    fps,
    config: { damping: 10, stiffness: 160 },
  });
  const waBounce =
    frame >= 225 ? Math.abs(Math.sin((frame - 225) / 10)) * 12 : 0;
  const waPulse = frame >= 225 ? 1 + Math.sin((frame - 225) / 8) * 0.025 : 1;

  // Final benefit pills (Rapi • Praktis • Untung Maksimal)
  const finalPop = spring({
    frame: frame - 430,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 52,
          right: 52,
          height: 1350,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Main Bright Outro Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#FFFFFF",
            borderRadius: 52,
            border: "3px solid #BAE6FD",
            boxShadow: SHADOW.card,
            padding: "54px 52px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            transform: `scale(${0.9 + 0.1 * cardPop})`,
            opacity: cardPop,
            position: "relative",
          }}
        >
          {/* Floating Sparkles */}
          <div
            style={{
              position: "absolute",
              top: 36,
              right: 42,
              backgroundColor: PASTEL.purple.bg,
              color: PASTEL.purple.fg,
              padding: 16,
              borderRadius: 24,
              transform: `rotate(${Math.sin(frame / 7) * 12}deg)`,
            }}
          >
            <Sparkles size={42} />
          </div>
          <div
            style={{
              position: "absolute",
              top: 36,
              left: 42,
              backgroundColor: PASTEL.cyan.bg,
              color: PASTEL.cyan.fg,
              padding: 16,
              borderRadius: 24,
              transform: `rotate(${-Math.sin(frame / 7) * 12}deg)`,
            }}
          >
            <Globe size={42} />
          </div>

          {/* Seller Profile Header */}
          <div
            style={{
              width: 136,
              height: 136,
              borderRadius: "50%",
              background: GRADIENTS.primary,
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 18px 44px rgba(0, 132, 255, 0.28)",
              marginBottom: 20,
            }}
          >
            <UserCheck size={72} strokeWidth={2.4} />
          </div>

          <div
            style={{
              fontSize: 58,
              fontWeight: 900,
              color: COLORS.textMain,
              letterSpacing: "-0.02em",
              marginBottom: 6,
            }}
          >
            Novinaldi
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.primaryFrom,
              marginBottom: 38,
            }}
          >
            Solusi Aplikasi POS Minimarket, Ritel & Grosiran
          </div>

          {/* Browser Typing Bar for Demo Link */}
          <div style={{ width: "100%", marginBottom: 34 }}>
            <div
              style={{
                fontSize: 23,
                fontWeight: 800,
                color: COLORS.textMuted,
                marginBottom: 12,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              🌐 Coba Live Demo Sekarang
            </div>
            <div
              style={{
                width: "100%",
                backgroundColor: "#F0F7FF",
                border: "3px solid #0084FF",
                borderRadius: 30,
                padding: "22px 30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                boxShadow: "0 14px 36px rgba(0, 132, 255, 0.14)",
              }}
            >
              <Globe size={38} color={COLORS.primary} strokeWidth={2.5} />
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 900,
                  color: COLORS.primary,
                  letterSpacing: "-0.01em",
                }}
              >
                {typedUrl}
                {cursorBlink && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 4,
                      height: 36,
                      backgroundColor: COLORS.primary,
                      marginLeft: 4,
                      verticalAlign: "middle",
                    }}
                  />
                )}
              </span>
            </div>
          </div>

          {/* WhatsApp Button with Bounce */}
          <div style={{ width: "100%", marginBottom: 36 }}>
            <div
              style={{
                fontSize: 23,
                fontWeight: 800,
                color: COLORS.textMuted,
                marginBottom: 12,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              💬 Konsultasi & Pemesanan via WhatsApp
            </div>
            <div
              style={{
                transform: `translateY(${-waBounce}px) scale(${(0.85 + 0.15 * waPop) * waPulse})`,
                background: GRADIENTS.emerald,
                color: "#FFFFFF",
                borderRadius: 34,
                padding: "26px 40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 20,
                boxShadow: "0 22px 54px rgba(5, 150, 105, 0.34)",
                border: "4px solid #D1FAE5",
              }}
            >
              <MessageCircle size={50} strokeWidth={2.6} />
              <div style={{ textAlign: "left" }}>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    opacity: 0.92,
                  }}
                >
                  Hubungi Novinaldi (WhatsApp)
                </div>
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    letterSpacing: "0.02em",
                    lineHeight: 1.1,
                  }}
                >
                  0852-7280-5760
                </div>
              </div>
            </div>
          </div>

          {/* Final Tagline Pills: Rapi, Praktis, Untung Maksimal */}
          <div
            style={{
              display: "flex",
              gap: 18,
              justifyContent: "center",
              flexWrap: "wrap",
              transform: `scale(${0.85 + 0.15 * finalPop})`,
              opacity: Math.max(0.25, finalPop),
            }}
          >
            {[
              { label: "Lebih Rapi", bg: PASTEL.cyan.bg, fg: PASTEL.cyan.fg },
              { label: "Lebih Praktis", bg: PASTEL.purple.bg, fg: PASTEL.purple.fg },
              { label: "Untung Maksimal!", bg: PASTEL.mint.bg, fg: PASTEL.mint.fg },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: item.bg,
                  color: item.fg,
                  padding: "14px 28px",
                  borderRadius: 999,
                  fontSize: 26,
                  fontWeight: 900,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <CheckCircle2 size={28} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
