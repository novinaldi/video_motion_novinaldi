import React from "react";
import { LucideIcon } from "lucide-react";
import { PastelKey } from "../../constants/theme";
import { AnimatedIcon } from "./AnimatedIcon";

export type IconItem = {
  icon: LucideIcon;
  pastel: PastelKey;
  label?: string;
};

export const IconRow: React.FC<{
  items: IconItem[];
  startDelay?: number;
  size?: number;
}> = ({ items, startDelay = 10, size = 66 }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        flexWrap: "wrap",
      }}
    >
      {items.map((item, idx) => (
        <AnimatedIcon
          key={idx}
          icon={item.icon}
          pastel={item.pastel}
          label={item.label}
          delay={startDelay + idx * 5}
          size={size}
        />
      ))}
    </div>
  );
};
