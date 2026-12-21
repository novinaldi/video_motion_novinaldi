import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface AlgrafikaPhone3DProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
  rotateY?: number;
  rotateX?: number;
  delayFrames?: number;
  accentColor?: string;
}

/**
 * Mockup Smartphone 3D bergaya Algrafika Clay-Titanium:
 * - Sudut rounded ramah, bingkai clay metalik cerah, ekstrusi 3D nyata.
 * - Gerakan mengapung halus 60fps.
 */
export const AlgrafikaPhone3D: React.FC<AlgrafikaPhone3DProps> = ({
  children,
  width = 472,
  height = 890,
  rotateY = -6,
  rotateX = 3,
  delayFrames = 0,
  accentColor = "#059669",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 15, stiffness: 112 },
  });

  const scale = interpolate(enter, [0, 1], [0.88, 1]);
  const translateY = interpolate(enter, [0, 1], [44, 0]);
  const dynRotateY = rotateY + Math.sin(frame * 0.028) * 2.1;
  const dynRotateX = rotateX + Math.cos(frame * 0.024) * 1.1;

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
        {/* 3D Extruded Back Clay Chassis */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: "translateZ(-16px) translateX(8px) translateY(11px)",
            borderRadius: 56,
            background: "linear-gradient(145deg, #475569 0%, #1E293B 100%)",
            boxShadow: `0 34px 70px rgba(15, 23, 42, 0.35), 0 12px 34px ${accentColor}30`,
          }}
        />

        {/* Main Smartphone Body */}
        <div
          style={{
            width,
            height,
            borderRadius: 54,
            background: "linear-gradient(145deg, #F8FAFC 0%, #CBD5E1 100%)",
            padding: 12,
            border: "2.5px solid rgba(255, 255, 255, 0.94)",
            boxShadow:
              "inset 0 2px 8px rgba(255,255,255,0.95), 0 16px 36px rgba(15, 23, 42, 0.25)",
            position: "relative",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Inner Screen */}
          <div
            style={{
              flex: 1,
              borderRadius: 43,
              background: "#F8FAFC",
              overflow: "hidden",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              border: "1px solid rgba(15, 23, 42, 0.12)",
            }}
          >
            {/* Dynamic Island */}
            <div
              style={{
                position: "absolute",
                top: 10,
                left: "50%",
                transform: "translateX(-50%)",
                width: 112,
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
                  background: "#1E293B",
                  border: "1px solid #334155",
                }}
              />
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: "#10B981",
                }}
              />
            </div>

            {/* App Content */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
