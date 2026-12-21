import React from "react";
import { Img, staticFile } from "remotion";
import { THEME } from "../../constants/theme";

export const TopRightSchoolLogo: React.FC = () => {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 14px",
        borderRadius: 999,
        background:
          "linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(30, 41, 59, 0.85) 100%)",
        border: "1.5px solid rgba(251, 191, 36, 0.42)",
        boxShadow: "0 10px 28px rgba(0, 0, 0, 0.50)",
        backdropFilter: "blur(14px)",
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          overflow: "hidden",
          background: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 3,
          border: "1.5px solid rgba(251, 191, 36, 0.7)",
          flexShrink: 0,
        }}
      >
        <Img
          src={staticFile("images/logo_siakad.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            fontWeight: 900,
            color: THEME.colors.goldLight,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            lineHeight: 1.15,
          }}
        >
          SIAKAD TERPADU
        </span>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 700,
            color: "#E2E8F0",
            letterSpacing: "0.02em",
            lineHeight: 1.15,
          }}
        >
          Universitas Jayanusa
        </span>
      </div>
    </div>
  );
};
