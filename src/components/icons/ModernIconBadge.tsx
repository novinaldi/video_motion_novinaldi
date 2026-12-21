import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../../constants/theme";

export interface ModernIconBadgeProps {
  icon: React.ComponentType<{ size?: number; color?: string; secondaryColor?: string }>;
  label: string;
  delay?: number;
  accentColor?: string;
}

export const ModernIconBadge: React.FC<ModernIconBadgeProps> = ({
  icon: IconComponent,
  label,
  delay = 0,
  accentColor = THEME.colors.goldLight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring animation with stagger delay
  const pop = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  // Continuous subtle floating & tilt motion (like in promo-pos.mp4)
  const floatY = Math.sin((frame + delay * 8) / 16) * 4;
  const tilt = Math.cos((frame + delay * 10) / 22) * 2.5;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 22px 10px 14px",
        borderRadius: 22,
        background: "rgba(15, 23, 42, 0.85)",
        border: `1.5px solid ${accentColor}4D`,
        boxShadow: `0 8px 24px rgba(0, 0, 0, 0.45), 0 0 16px ${accentColor}25`,
        backdropFilter: "blur(10px)",
        transform: `translateY(${floatY}px) scale(${pop}) rotate(${tilt}deg)`,
        opacity: pop,
        userSelect: "none",
      }}
    >
      {/* Icon Capsule with glow */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          background: `radial-gradient(circle, ${accentColor}25 0%, rgba(15, 23, 42, 0.9) 100%)`,
          border: `1px solid ${accentColor}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `inset 0 0 10px ${accentColor}33`,
        }}
      >
        <IconComponent size={28} color={accentColor} />
      </div>

      {/* Label Text */}
      <span
        style={{
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 20,
          fontWeight: 700,
          color: THEME.colors.white,
          whiteSpace: "nowrap",
          letterSpacing: "-0.01em",
        }}
      >
        {label}
      </span>
    </div>
  );
};
