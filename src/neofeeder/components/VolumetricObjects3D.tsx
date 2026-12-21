import React from "react";

interface Cuboid3DProps {
  width: number;
  height: number;
  depth: number;
  frontBg: string;
  backBg?: string;
  leftBg?: string;
  rightBg?: string;
  topBg?: string;
  bottomBg?: string;
  borderRadius?: number;
  borderColor?: string;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  frontContent?: React.ReactNode;
  topContent?: React.ReactNode;
  shadow?: boolean;
}

/**
 * Primitif Kubus / Balok 3D Nyata 6-sisi menggunakan CSS transformStyle: "preserve-3d".
 * Menghasilkan objek volumetrik sejati untuk rak server, kontainer Docker, kotak patch, & lapisan backup.
 */
export const Cuboid3D: React.FC<Cuboid3DProps> = ({
  width,
  height,
  depth,
  frontBg,
  backBg = "#1E293B",
  leftBg = "#334155",
  rightBg = "#0F172A",
  topBg = "#475569",
  bottomBg = "#0B1120",
  borderRadius = 10,
  borderColor = "rgba(255,255,255,0.28)",
  rotateX = -14,
  rotateY = 24,
  rotateZ = 0,
  frontContent,
  topContent,
  shadow = true,
}) => {
  const halfD = depth / 2;
  const halfW = width / 2;
  const halfH = height / 2;

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        transformStyle: "preserve-3d",
        transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
      }}
    >
      {/* Floor Drop Shadow */}
      {shadow && (
        <div
          style={{
            position: "absolute",
            width: width * 1.12,
            height: depth * 1.15,
            left: -width * 0.06,
            top: height - depth * 0.45,
            background:
              "radial-gradient(ellipse at center, rgba(15, 23, 42, 0.36) 0%, transparent 72%)",
            transform: `translateY(${halfD * 0.6}px) rotateX(90deg)`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* FRONT */}
      <div
        style={{
          position: "absolute",
          width,
          height,
          background: frontBg,
          borderRadius,
          border: `1.5px solid ${borderColor}`,
          transform: `translateZ(${halfD}px)`,
          backfaceVisibility: "hidden",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxSizing: "border-box",
        }}
      >
        {frontContent}
      </div>

      {/* BACK */}
      <div
        style={{
          position: "absolute",
          width,
          height,
          background: backBg,
          borderRadius,
          border: `1px solid ${borderColor}`,
          transform: `rotateY(180deg) translateZ(${halfD}px)`,
        }}
      />

      {/* RIGHT */}
      <div
        style={{
          position: "absolute",
          width: depth,
          height,
          left: halfW - halfD,
          background: rightBg,
          border: `1px solid ${borderColor}`,
          transform: `rotateY(90deg) translateZ(${halfW}px)`,
        }}
      />

      {/* LEFT */}
      <div
        style={{
          position: "absolute",
          width: depth,
          height,
          left: halfW - halfD,
          background: leftBg,
          border: `1px solid ${borderColor}`,
          transform: `rotateY(-90deg) translateZ(${halfW}px)`,
        }}
      />

      {/* TOP */}
      <div
        style={{
          position: "absolute",
          width,
          height: depth,
          top: halfH - halfD,
          background: topBg,
          border: `1px solid ${borderColor}`,
          transform: `rotateX(90deg) translateZ(${halfH}px)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {topContent}
      </div>

      {/* BOTTOM */}
      <div
        style={{
          position: "absolute",
          width,
          height: depth,
          top: halfH - halfD,
          background: bottomBg,
          transform: `rotateX(-90deg) translateZ(${halfH}px)`,
        }}
      />
    </div>
  );
};

interface PaperCard3DProps {
  children: React.ReactNode;
  width?: number | string;
  padding?: string;
  bg?: string;
  edgeColor?: string;
  borderColor?: string;
  tapeColor?: string;
  tiltDeg?: number;
  showTape?: boolean;
  style?: React.CSSProperties;
}

/**
 * Kartu kertas craft 3D tebal dengan lapisan tepi bawah + selotip kertas (washi tape).
 */
export const PaperCard3D: React.FC<PaperCard3DProps> = ({
  children,
  width = "100%",
  padding = "22px 24px",
  bg = "#FFFDF8",
  edgeColor = "#D8C9AD",
  borderColor = "rgba(30, 41, 59, 0.12)",
  tapeColor = "rgba(233, 168, 37, 0.72)",
  tiltDeg = 0,
  showTape = true,
  style,
}) => {
  return (
    <div
      style={{
        width,
        position: "relative",
        transform: `rotate(${tiltDeg}deg)`,
        borderRadius: 24,
        background: bg,
        border: `2px solid ${borderColor}`,
        padding,
        boxSizing: "border-box",
        boxShadow: `0 9px 0 ${edgeColor}, 0 22px 36px rgba(15, 23, 42, 0.24), inset 0 2px 0 rgba(255,255,255,0.95)`,
        ...style,
      }}
    >
      {showTape && (
        <>
          <div
            style={{
              position: "absolute",
              top: -11,
              left: 28,
              width: 66,
              height: 20,
              background: tapeColor,
              transform: "rotate(-6deg)",
              borderRadius: 3,
              boxShadow: "0 3px 6px rgba(15,23,42,0.14)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -11,
              right: 28,
              width: 66,
              height: 20,
              background: tapeColor,
              transform: "rotate(5deg)",
              borderRadius: 3,
              boxShadow: "0 3px 6px rgba(15,23,42,0.14)",
            }}
          />
        </>
      )}
      {children}
    </div>
  );
};

interface ServerRack3DProps {
  frame: number;
  ledColor: string;
  label: string;
  sublabel?: string;
  rotateY?: number;
}

/**
 * Menara Server Linux 3D nyata dengan lampu LED aktif & slot drive.
 */
export const ServerRack3D: React.FC<ServerRack3DProps> = ({
  frame,
  ledColor,
  label,
  sublabel,
  rotateY = -22,
}) => {
  const blinkA = Math.sin(frame * 0.24) > 0 ? 1 : 0.35;
  const blinkB = Math.cos(frame * 0.19) > 0 ? 1 : 0.35;

  return (
    <Cuboid3D
      width={170}
      height={240}
      depth={120}
      rotateX={-10}
      rotateY={rotateY}
      frontBg="linear-gradient(180deg, #1E293B 0%, #0F172A 100%)"
      leftBg="#334155"
      rightBg="#090F1D"
      topBg="#475569"
      borderRadius={14}
      borderColor="rgba(255,255,255,0.22)"
      frontContent={
        <div
          style={{
            width: "100%",
            height: "100%",
            padding: "16px 14px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxSizing: "border-box",
          }}
        >
          {/* 3 Server Blade Slots */}
          {[0, 1, 2].map((slot) => (
            <div
              key={slot}
              style={{
                height: 44,
                borderRadius: 8,
                background: "#162235",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                padding: "0 10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 1, 2, 3].map((v) => (
                  <div
                    key={v}
                    style={{
                      width: 6,
                      height: 18,
                      borderRadius: 2,
                      background: "rgba(148, 163, 184, 0.28)",
                    }}
                  />
                ))}
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <div
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: ledColor,
                    opacity: slot % 2 === 0 ? blinkA : blinkB,
                    boxShadow: `0 0 10px ${ledColor}`,
                  }}
                />
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#E2E8F0",
                    opacity: 0.45,
                  }}
                />
              </div>
            </div>
          ))}

          {/* Bottom Label Plate */}
          <div
            style={{
              padding: "8px 8px",
              borderRadius: 8,
              background: "rgba(255,255,255,0.08)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                fontWeight: 900,
                color: "#F8FAFC",
                letterSpacing: "0.06em",
              }}
            >
              {label}
            </div>
            {sublabel && (
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 11,
                  fontWeight: 700,
                  color: ledColor,
                  marginTop: 2,
                }}
              >
                {sublabel}
              </div>
            )}
          </div>
        </div>
      }
    />
  );
};
