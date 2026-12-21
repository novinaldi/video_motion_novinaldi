import React from "react";
import {
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrainCircuit, Code2, ShieldCheck, Sparkles } from "lucide-react";
import { THEME } from "../../constants/theme";
import { CbtSfxEvent } from "../constants/cbtScenesData";

interface CbtOutroShowcaseProps {
  sfxEvents: CbtSfxEvent[];
}

export const CbtOutroShowcase: React.FC<CbtOutroShowcaseProps> = ({
  sfxEvents,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const pillars = [
    {
      title: "Bank Soal & Ekstraksi AI",
      desc: "Impor otomatis dari Word, Excel & Quick Paste AI Prompt.",
      icon: BrainCircuit,
      color: "#38BDF8",
      delay: 145,
    },
    {
      title: "Virtual Coding Editor",
      desc: "Praktik koding langsung di browser dengan auto-save & simulasi.",
      icon: Code2,
      color: "#34D399",
      delay: 265,
    },
    {
      title: "Token OTP & Proctoring",
      desc: "Keamanan berlapis anti-curang dengan Auto-Submit pelanggaran.",
      icon: ShieldCheck,
      color: "#FBBF24",
      delay: 385,
    },
  ];

  const ctaSpring = spring({
    frame: Math.max(0, frame - 580),
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const haloRot = (frame * 1.1) % 360;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        padding: "10px 14px",
        position: "relative",
      }}
    >
      {/* SFX Events */}
      {sfxEvents.map((sfx, idx) => (
        <Sequence
          key={`outro-sfx-${idx}-${sfx.frame}`}
          from={Math.max(0, sfx.frame)}
          durationInFrames={60}
        >
          <Audio
            src={staticFile(`audio/cbt_sfx/${sfx.type}.wav`)}
            volume={sfx.volume ?? 0.52}
          />
        </Sequence>
      ))}

      {/* Logo Universitas Jayanusa & Branding SIAKAD */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          transform: `scale(${interpolate(logoSpring, [0, 1], [0.75, 1])})`,
          opacity: logoSpring,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 170,
            height: 170,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -8,
              borderRadius: 42,
              background:
                "conic-gradient(from 0deg, #38BDF8, #FBBF24, #10B981, #38BDF8)",
              transform: `rotate(${haloRot}deg)`,
              filter: "blur(10px)",
              opacity: 0.7,
            }}
          />
          <div
            style={{
              width: 158,
              height: 158,
              borderRadius: 36,
              background: "#FFFFFF",
              padding: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              zIndex: 2,
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.7)",
              border: "3px solid #FBBF24",
            }}
          >
            <Img
              src={staticFile("images/logo_siakad.png")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <h2
            style={{
              margin: 0,
              fontFamily: "'Inter', sans-serif",
              fontSize: 34,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
            }}
          >
            SIAKAD TERPADU
          </h2>
          <p
            style={{
              margin: "4px 0 0",
              fontFamily: "'Inter', sans-serif",
              fontSize: 20,
              fontWeight: 800,
              color: THEME.colors.goldLight,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            UNIVERSITAS JAYANUSA
          </p>
        </div>
      </div>

      {/* 3 Pilar Utama Fitur CBT */}
      <div
        style={{
          width: "100%",
          maxWidth: 900,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {pillars.map((p, idx) => {
          const pop = spring({
            frame: Math.max(0, frame - p.delay),
            fps,
            config: { damping: 14, stiffness: 130 },
          });
          const IconComp = p.icon;

          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "20px 26px",
                borderRadius: 24,
                background:
                  "linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(30, 41, 59, 0.85) 100%)",
                border: `1.5px solid ${p.color}55`,
                boxShadow: `0 14px 34px rgba(0, 0, 0, 0.55), 0 0 22px ${p.color}1E`,
                transform: `translateY(${interpolate(pop, [0, 1], [35, 0])}px) scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
                opacity: pop,
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 18,
                  background: `${p.color}22`,
                  border: `1.5px solid ${p.color}66`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <IconComp size={32} color={p.color} strokeWidth={2.3} />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 23,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  {p.title}
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 17,
                    fontWeight: 600,
                    color: "#CBD5E1",
                    lineHeight: 1.35,
                  }}
                >
                  {p.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Pill */}
      <div
        style={{
          padding: "14px 30px",
          borderRadius: 999,
          background: "linear-gradient(90deg, #1D4ED8 0%, #0EA5E9 100%)",
          border: "2px solid rgba(255, 255, 255, 0.35)",
          boxShadow: "0 12px 35px rgba(14, 165, 233, 0.5)",
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          transform: `scale(${interpolate(ctaSpring, [0, 1], [0.85, 1])})`,
          opacity: ctaSpring,
        }}
      >
        <Sparkles size={22} color="#FBBF24" />
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 20,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "0.02em",
          }}
        >
          Transformasi Digital Kampus • CBT & Virtual Coding
        </span>
      </div>
    </div>
  );
};
