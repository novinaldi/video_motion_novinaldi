import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { GOLANG_CONFIG } from "../constants/golangConfig";
import { GoSegmentDuration } from "../metadata";

interface GoAudioLayerProps {
  segments: GoSegmentDuration[];
  transitionDurationFrames: number;
  totalDurationInFrames: number;
}

/**
 * Mixing Audio Profesional:
 * - BGM Ambient Tech super pelan (5.5% volume) dengan fade-in & fade-out lembut.
 * - SFX transisi 3D (sfx_glass_whoosh.wav) tepat di setiap pergantian bab.
 * - SFX chime (sfx_code_chime.wav) di momen verifikasi/selesai (Bab 4, 8, 9).
 */
export const GoAudioLayer: React.FC<GoAudioLayerProps> = ({
  segments,
  transitionDurationFrames,
  totalDurationInFrames,
}) => {
  const transitionStartFrames: number[] = [];
  const sceneStartFrames: number[] = [];
  let cursor = 0;

  for (let i = 0; i < segments.length; i++) {
    sceneStartFrames.push(cursor);
    const seg = segments[i];
    if (i < segments.length - 1) {
      const tStart = Math.max(0, cursor + seg.durationInFrames - transitionDurationFrames);
      transitionStartFrames.push(tStart);
      cursor += seg.durationInFrames - transitionDurationFrames;
    }
  }

  return (
    <>
      <Audio
        src={staticFile(GOLANG_CONFIG.bgmPath)}
        loop
        volume={(f) => {
          const fadeIn = interpolate(
            f,
            [0, GOLANG_CONFIG.bgmFadeInFrames],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const fadeOut = interpolate(
            f,
            [
              Math.max(0, totalDurationInFrames - GOLANG_CONFIG.bgmFadeOutFrames),
              totalDurationInFrames,
            ],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          return GOLANG_CONFIG.bgmVolume * fadeIn * fadeOut;
        }}
      />

      {transitionStartFrames.map((startFrame, idx) => (
        <Sequence
          key={`go-whoosh-${idx}`}
          from={startFrame}
          durationInFrames={30}
        >
          <Audio
            src={staticFile(GOLANG_CONFIG.sfx.whoosh)}
            volume={GOLANG_CONFIG.whooshVolume}
          />
        </Sequence>
      ))}

      {[4, 8, 9].map((sceneId) => {
        const idx = segments.findIndex((s) => s.id === sceneId);
        if (idx === -1) return null;
        const startFrame = sceneStartFrames[idx] + 18;
        return (
          <Sequence
            key={`go-chime-${sceneId}`}
            from={startFrame}
            durationInFrames={30}
          >
            <Audio
              src={staticFile(GOLANG_CONFIG.sfx.chime)}
              volume={GOLANG_CONFIG.chimeVolume}
            />
          </Sequence>
        );
      })}
    </>
  );
};
