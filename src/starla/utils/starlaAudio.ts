import { staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { STARLA_CONFIG } from "../constants/starlaConfig";

export type StarlaCompositionProps = {
  durationSeconds: number;
};

export function getDefaultStarlaDurationFrames(): number {
  return Math.ceil(STARLA_CONFIG.fallbackDurationSeconds * STARLA_CONFIG.fps);
}

export async function calculateStarlaDurationFrames(): Promise<{
  durationInFrames: number;
  durationSeconds: number;
}> {
  let durationSeconds: number = STARLA_CONFIG.fallbackDurationSeconds;

  try {
    const measured = await getAudioDurationInSeconds(
      staticFile(STARLA_CONFIG.audioPath)
    );
    if (typeof measured === "number" && measured > 0 && !isNaN(measured)) {
      durationSeconds = measured;
    }
  } catch {
    // Fallback to pre-measured duration (73.02s)
  }

  return {
    durationInFrames: Math.max(
      1,
      Math.ceil(durationSeconds * STARLA_CONFIG.fps)
    ),
    durationSeconds,
  };
}
