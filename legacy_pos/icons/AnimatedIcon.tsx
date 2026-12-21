import React from "react";
import { LucideIcon } from "lucide-react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PASTEL, PastelKey, SHADOW } from "../../constants/theme";

export const AnimatedIcon: React.FC<{
  icon: LucideIcon;
  pastel: PastelKey;
  label?: string;
  delay?: number;
  size?: number;
}> = ({ icon: Icon, pastel, label, delay = 0, size = 76 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - delay,
    fps,
    config: { damping: 11, stiffness: 160 },
  });

  const floatY = Math.sin((frame + delay * 5) / 16) * 5;
  const tilt = Math.cos((frame + delay * 7) / 22) * 4;
  const palette = PASTEL[pastel];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        transform: `translateY(${floatY}px) scale(${pop})`,
        opacity: pop,
        backgroundColor: "#FFFFFF",
        border: `2px solid ${palette.bg}`,
        boxShadow: SHADOW.soft,
        borderRadius: 26,
        padding: label ? "12px 22px 12px 14px" : "14px",
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 20,
          backgroundColor: palette.bg,
          color: palette.fg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `rotate(${tilt}deg)`,
        }}
      >
        <Icon size={Math.round(size * 0.54)} strokeWidth={2.4} />
      </div>
      {label && (
        <span
          style={{
            fontSize: 25,
            fontWeight: 800,
            color: palette.fg,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
