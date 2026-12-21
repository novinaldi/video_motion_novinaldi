import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface Phone3DMockupProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
  rotateY?: number;
  rotateX?: number;
  delayFrames?: number;
  accentColor?: string;
}

export const Phone3DMockup: React.FC<Phone3DMockupProps> = ({
  children,
  width = 456,
  height = 880,
  rotateY = 6,
  rotateX = 3,
  delayFrames = 0,
  accentColor = "#2563EB",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const scale = interpolate(enter, [0, 1], [0.88, 1]);
  const translateY = interpolate(enter, [0, 1], [54, 0]);
  const dynRotateY = rotateY + Math.sin(frame * 0.03) * 2.2;
  const dynRotateX = rotateX + Math.cos(frame * 0.025) * 1.2;

  const gleamX = interpolate((frame % 240) / 240, [0, 1], [-180, width + 180]);

  return (
    <div
      style={{
        perspective: 1800,
        transformStyle: "preserve-3d",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "relative",
          transform: `translateY(${translateY}px) scale(${scale}) rotateY(${dynRotateY}deg) rotateX(${dynRotateX}deg)`,
          transformStyle: "preserve-3d",
          opacity: enter,
        }}
      >
        {/* 3D Extruded Titanium Frame Edge */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: "translateZ(-16px) translateX(8px) translateY(10px)",
            borderRadius: 54,
            background: "linear-gradient(145deg, #334155, #0F172A)",
            boxShadow: `0 38px 75px rgba(0, 0, 0, 0.58), 0 14px 36px ${accentColor}38`,
          }}
        />

        {/* Main Smartphone Body */}
        <div
          style={{
            width,
            height,
            borderRadius: 52,
            background: "linear-gradient(145deg, #E2E8F0 0%, #94A3B8 100%)",
            padding: 11,
            border: "2px solid rgba(255, 255, 255, 0.85)",
            boxShadow:
              "inset 0 2px 6px rgba(255,255,255,0.9), 0 18px 40px rgba(0, 0, 0, 0.35)",
            position: "relative",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Inner Screen */}
          <div
            style={{
              flex: 1,
              borderRadius: 42,
              background: "#F8FAFC",
              overflow: "hidden",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              border: "1px solid rgba(15, 23, 42, 0.14)",
            }}
          >
            {/* Dynamic Island */}
            <div
              style={{
                position: "absolute",
                top: 10,
                left: "50%",
                transform: "translateX(-50%)",
                width: 108,
                height: 26,
                borderRadius: 99,
                background: "#0F172A",
                zIndex: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 12px",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#334155",
                }}
              />
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: "#2563EB",
                }}
              />
            </div>

            {/* Status Bar */}
            <div
              style={{
                height: 44,
                padding: "12px 22px 0",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 12,
                fontWeight: 700,
                color: "#0F172A",
                background: "#FFFFFF",
                zIndex: 30,
              }}
            >
              <span>09:41</span>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span>Wi-Fi</span>
                <span>100%</span>
              </div>
            </div>

            {/* Screen Content */}
            <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
              {children}
            </div>

            {/* Home Indicator */}
            <div
              style={{
                height: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#FFFFFF",
                zIndex: 30,
              }}
            >
              <div
                style={{
                  width: 115,
                  height: 4,
                  borderRadius: 99,
                  background: "#CBD5E1",
                }}
              />
            </div>

            {/* Glass Specular Sheen */}
            <div
              style={{
                position: "absolute",
                top: -40,
                left: gleamX,
                width: 100,
                height: height + 100,
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
                transform: "rotate(18deg)",
                pointerEvents: "none",
                zIndex: 50,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
