import React from "react";
import { Easing, Img, interpolate, useCurrentFrame } from "remotion";

export type CameraKeyframe = {
  frame: number;
  /** Titik fokus X pada koordinat gambar (0..100%), 50 = tengah */
  cx: number;
  /** Titik fokus Y pada koordinat gambar (0..100%), 50 = tengah */
  cy: number;
  /** Skala zoom (1.0 = fit penuh viewport) */
  scale: number;
};

interface CameraImageProps {
  src: string;
  keyframes: CameraKeyframe[];
  children?: React.ReactNode;
}

/**
 * Merender gambar tangkapan layar desktop dengan kamera zoom & pan halus terkeyframe,
 * serta mendukung elemen overlay (HighlightBox, AnimatedCursor) pada koordinat persentase (0..100%).
 */
export const CameraImage: React.FC<CameraImageProps> = ({
  src,
  keyframes,
  children,
}) => {
  const frame = useCurrentFrame();

  let cx = keyframes[0].cx;
  let cy = keyframes[0].cy;
  let scale = keyframes[0].scale;

  if (frame <= keyframes[0].frame) {
    cx = keyframes[0].cx;
    cy = keyframes[0].cy;
    scale = keyframes[0].scale;
  } else if (frame >= keyframes[keyframes.length - 1].frame) {
    const last = keyframes[keyframes.length - 1];
    cx = last.cx;
    cy = last.cy;
    scale = last.scale;
  } else {
    for (let i = 0; i < keyframes.length - 1; i++) {
      const k0 = keyframes[i];
      const k1 = keyframes[i + 1];
      if (frame >= k0.frame && frame <= k1.frame) {
        const easing = Easing.inOut(Easing.cubic);
        cx = interpolate(frame, [k0.frame, k1.frame], [k0.cx, k1.cx], {
          easing,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        cy = interpolate(frame, [k0.frame, k1.frame], [k0.cy, k1.cy], {
          easing,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        scale = interpolate(frame, [k0.frame, k1.frame], [k0.scale, k1.scale], {
          easing,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        break;
      }
    }
  }

  // Translasi agar titik (cx%, cy%) bergeser ke tengah saat zoom
  const tx = (50 - cx) * scale;
  const ty = (50 - cy) * scale;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0F172A",
      }}
    >
      {/* Wrapper transformasi kamera */}
      <div
        style={{
          position: "relative",
          width: "100%",
          transform: `translate(${tx}%, ${ty}%) scale(${scale})`,
          transformOrigin: "50% 50%",
          willChange: "transform",
        }}
      >
        <Img
          src={src}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            imageRendering: "auto",
          }}
        />

        {/* Lapisan Overlay (HighlightBox & Cursor) tepat pada koordinat persentase gambar */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
