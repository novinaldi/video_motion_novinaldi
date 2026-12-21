import React from "react";
import { ModernIconBadge, ModernIconBadgeProps } from "./ModernIconBadge";

interface ModernIconRowProps {
  items: Omit<ModernIconBadgeProps, "delay">[];
  startDelay?: number;
}

export const ModernIconRow: React.FC<ModernIconRowProps> = ({
  items,
  startDelay = 10,
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        flexWrap: "nowrap",
        margin: "12px 0 0",
      }}
    >
      {items.map((item, index) => (
        <ModernIconBadge
          key={`icon-badge-${index}`}
          icon={item.icon}
          label={item.label}
          accentColor={item.accentColor}
          delay={startDelay + index * 6}
        />
      ))}
    </div>
  );
};
