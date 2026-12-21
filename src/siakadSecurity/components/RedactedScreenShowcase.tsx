import React from "react";
import { Img, staticFile } from "remotion";
import { Lock, ShieldCheck } from "lucide-react";
import { PaperCutCard3D } from "./PaperCutCard3D";
import { SiakadOrientation } from "../constants/siakadSecurityConfig";

interface RedactedScreenShowcaseProps {
  screenKey: string;
  availableScreens: Record<string, boolean>;
  screenPath: string;
  windowTitle: string;
  accentHex: string;
  orientation: SiakadOrientation;
  tiltDirection?: "left" | "right" | "none";
  fallbackContent: React.ReactNode;
}

export const RedactedScreenShowcase: React.FC<RedactedScreenShowcaseProps> = ({
  screenKey,
  availableScreens,
  screenPath,
  windowTitle,
  accentHex,
  orientation,
  tiltDirection = "right",
  fallbackContent,
}) => {
  const hasRealScreenshot = Boolean(availableScreens[screenKey]);
  const isPortrait = orientation === "portrait";

  return (
    <PaperCutCard3D
      tiltDirection={tiltDirection}
      accentHex={accentHex}
      style={{
        width: "100%",
        maxWidth: isPortrait ? 940 : 980,
      }}
    >
      {/* Window Browser Top Chrome */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 18px",
          background: "rgba(11, 4, 1, 0.92)",
          borderBottom: `1px solid ${accentHex}33`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#EF4444" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#F59E0B" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#10B981" }} />
          <span
            style={{
              marginLeft: 10,
              fontSize: 14,
              fontWeight: 700,
              color: "#FED7AA",
              letterSpacing: "0.02em",
            }}
          >
            {windowTitle}
          </span>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 10px",
            borderRadius: 999,
            background: "rgba(16, 185, 129, 0.16)",
            border: "1px solid rgba(16, 185, 129, 0.45)",
            color: "#34D399",
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.05em",
          }}
        >
          <Lock size={12} />
          <span>PRIVASI TERLINDUNGI</span>
        </div>
      </div>

      {/* Screen Content */}
      {hasRealScreenshot ? (
        <div
          style={{
            position: "relative",
            width: "100%",
            maxHeight: isPortrait ? 560 : 490,
            overflow: "hidden",
            background: "#0B0401",
          }}
        >
          <Img
            src={staticFile(screenPath)}
            style={{
              width: "100%",
              height: "auto",
              maxHeight: isPortrait ? 560 : 490,
              objectFit: "cover",
              objectPosition: "top center",
              display: "block",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 14,
              bottom: 14,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 12px",
              borderRadius: 10,
              background: "rgba(11, 4, 1, 0.88)",
              border: `1px solid ${accentHex}66`,
              color: "#FBBF24",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            <ShieldCheck size={14} />
            <span>Data Sensitif Disamarkan</span>
          </div>
        </div>
      ) : (
        <div style={{ padding: isPortrait ? 22 : 24 }}>{fallbackContent}</div>
      )}
    </PaperCutCard3D>
  );
};
