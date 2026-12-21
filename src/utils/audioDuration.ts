import { staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { VIDEO_CONFIG } from "../constants/config";
import { SCENES_DATA } from "../constants/scenesData";
import { SceneDurationInfo } from "../types";

/**
 * Menghitung durasi default (fallback) untuk setiap scene:
 * Scene 1: 16s | Scene 2: 15s | Scene 3: 17s | Scene 4: 18s | Scene 5: 16s | Scene 6: 16s | Scene 7: 12s (Total: 110 detik)
 * Ditambah kompensasi overlap transisi (25 frames) pada scene 1..6 agar di dalam <TransitionSeries>
 * durasi tayang efektif tiap scene tetap utuh dan tidak memotong suara.
 */
export function getDefaultSceneDurations(): {
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
} {
  const fps = VIDEO_CONFIG.fps;
  const transitionFrames = VIDEO_CONFIG.transitionDurationFrames;
  const totalScenes = SCENES_DATA.length;

  const sceneDurations: SceneDurationInfo[] = SCENES_DATA.map((scene, index) => {
    const isLastScene = index === totalScenes - 1;
    const baseFrames = Math.ceil(scene.fallbackDurationSeconds * fps);
    const durationInFrames = baseFrames + (isLastScene ? 0 : transitionFrames);

    return {
      id: scene.id,
      durationInFrames,
      baseDurationInFrames: baseFrames,
      hasAudio: false,
      audioDurationSeconds: scene.fallbackDurationSeconds,
      audioFileName: scene.audioFileName,
    };
  });

  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalTransitionsOverlap = Math.max(0, totalScenes - 1) * transitionFrames;
  const totalDurationInFrames = sumSequenceFrames - totalTransitionsOverlap;

  return {
    sceneDurations,
    totalDurationInFrames,
  };
}

/**
 * Membaca durasi file audio asli public/audio/voice_1.wav s/d voice_7.wav secara otomatis
 * menggunakan getAudioDurationInSeconds() dari @remotion/media-utils.
 * Menambahkan buffer 0.5 detik (30 frames) di tiap scene agar suara tidak terpotong transisi,
 * serta fallback ke durasi per-scene (16s, 15s, 17s, 18s, 16s, 16s, 12s) jika file .wav belum tersedia.
 */
export async function calculateAllSceneDurations(): Promise<{
  sceneDurations: SceneDurationInfo[];
  totalDurationInFrames: number;
}> {
  const fps = VIDEO_CONFIG.fps;
  const bufferSeconds = VIDEO_CONFIG.audioBufferSeconds;
  const transitionFrames = VIDEO_CONFIG.transitionDurationFrames;
  const totalScenes = SCENES_DATA.length;

  const sceneDurations: SceneDurationInfo[] = [];

  for (let i = 0; i < totalScenes; i++) {
    const scene = SCENES_DATA[i];
    const isLastScene = i === totalScenes - 1;
    let hasAudio = false;
    let audioSecs = 0;
    const wavFileName = `voice_${scene.id}.wav`;

    try {
      const audioUrl = staticFile(`audio/${wavFileName}`);
      const duration = await getAudioDurationInSeconds(audioUrl);
      if (typeof duration === "number" && duration > 0 && !isNaN(duration)) {
        hasAudio = true;
        audioSecs = duration;
      }
    } catch {
      // File voice_[id].wav belum dimasukkan; gunakan fallback duration scene terkait
    }

    // Jika file .wav ditemukan: durasi audio asli + buffer 0.5s (30 frames)
    // Jika belum ada: gunakan fallbackDurationSeconds (16s, 15s, 17s, 18s, 16s, 16s, 12s)
    const effectiveSeconds = hasAudio
      ? audioSecs + bufferSeconds
      : scene.fallbackDurationSeconds;

    const baseFrames = Math.ceil(effectiveSeconds * fps);
    // Tambahkan kompensasi overlap transisi (25 frames) untuk scene 1..6 agar suara tidak terpotong
    const durationInFrames = baseFrames + (isLastScene ? 0 : transitionFrames);

    sceneDurations.push({
      id: scene.id,
      durationInFrames,
      baseDurationInFrames: baseFrames,
      hasAudio,
      audioDurationSeconds: hasAudio ? audioSecs : scene.fallbackDurationSeconds,
      audioFileName: wavFileName,
    });
  }

  // Di dalam <TransitionSeries>, total durasi komposisi = jumlah seluruh sequence dikurangi (N-1)*transitionFrames
  const sumSequenceFrames = sceneDurations.reduce(
    (acc, s) => acc + s.durationInFrames,
    0
  );
  const totalTransitionsOverlap = Math.max(0, totalScenes - 1) * transitionFrames;
  const totalDurationInFrames = sumSequenceFrames - totalTransitionsOverlap;

  return {
    sceneDurations,
    totalDurationInFrames,
  };
}
