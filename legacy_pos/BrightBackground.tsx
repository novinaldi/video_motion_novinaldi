import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { GRADIENTS } from "../../constants/theme";

export const BrightBackground: React.FC = () => {
  const frame = useCurrentFrame();

  // Gentle floating motion for soft pastel blurs
  const dx1 = Math.sin(frame / 45) * 40;
  const dy1 = Math.cos(frame / 55) * 35;

  const dx2 = Math.cos(frame / 50) * 45;
  const dy2 = Math.sin(frame / 60) * 40;

  const dx3 = Math.sin(frame / 65) * 35;
  const dy3 = Math.cos(frame / 48) * 30;

  return (
    <AbsoluteFill style={{ background: GRADIENTS.background, overflow: "hidden" }}>
      {/* Soft sky blue glow top-left */}
      <div
        style={{
          position: "absolute",
          top: -120 + dy1,
          left: -140 + dx1,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(224,242,254,0.9) 0%, rgba(224,242,254,0) 70%)",
          filter: "blur(30px)",
        }}
      />
      {/* Soft purple pastel glow top-right */}
      <div
        style={{
          position: "absolute",
          top: 220 + dy2,
          right: -160 + dx2,
          width: 580,
          height: 580,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(237,233,254,0.85) 0%, rgba(237,233,254,0) 70%)",
          filter: "blur(36px)",
        }}
      />
      {/* Soft mint glow middle-left */}
      <div
        style={{
          position: "absolute",
          top: 900 + dy3,
          left: -160 + dx3,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(209,250,229,0.75) 0%, rgba(209,250,229,0) 70%)",
          filter: "blur(36px)",
        }}
      />
      {/* Soft cyan glow bottom-right */}
      <div
        style={{
          position: "absolute",
          bottom: -140 - dy1,
          right: -120 - dx1,
          width: 640,
          height: 640,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(186,230,253,0.75) 0%, rgba(186,230,253,0) 70%)",
          filter: "blur(40px)",
        }}
      />
      {/* Subtle geometric dot grid in light blue */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(2, 132, 199, 0.08) 2px, transparent 2px)",
          backgroundSize: "48px 48px",
        }}
      />
    </AbsoluteFill>
  );
};
