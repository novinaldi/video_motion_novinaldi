import React from "react";
import { Easing, Img, interpolate, useCurrentFrame } from "remotion";

export type CameraKeyframe = {
  frame: number;
  /** Target focus X in image coordinates (0..100%), 50 = center */
  cx: number;
  /** Target focus Y in image coordinates (0..100%), 50 = center */
  cy: number;
  /** Zoom scale (1 = full fit) */
  scale: number;
};

/**
 * Renders an image inside a viewport with smooth keyframed camera zoom & pan,
 * plus optional overlay elements mapped in EXACT image percentage coordinates (0..100%).
 */
export const CameraImage: React.FC<{
  src: string;
  keyframes: CameraKeyframe[];
  children?: React.ReactNode;
}> = ({ src, keyframes, children }) => {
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

  // Translate so (cx%, cy%) moves toward the center (50%, 50%) when scaled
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
        backgroundColor: "#F0F7FF",
      }}
    >
      {/* Wrapper shrinks to exact image aspect ratio so 0..100% overlays match image pixels */}
      <div
        style={{
          position: "relative",
          width: "100%",
          transform: `translate(${tx}%, ${ty}%) scale(${scale})`,
          transformOrigin: "50% 50%",
        }}
      >
        <Img
          src={src}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />
        {/* Overlay layer in exact image percentage coordinates (0..100%) */}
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
