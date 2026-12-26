import "./style.css";
import React from "react";
import { CalculateMetadataFunction, Composition } from "remotion";
import { SeniorDevStory } from "./seniorDev/SeniorDevStory";
import { SENIOR_DEV_CONFIG } from "./seniorDev/constants/seniorDevConfig";
import {
  calculateAllSeniorDevDurations,
  getDefaultSeniorDevDurations,
} from "./seniorDev/utils/seniorDevAudio";
import { Modul11Video } from "./modul11/Modul11Video";
import { MODUL11_CONFIG } from "./modul11/constants/modul11Config";
import {
  calculateAllModul11Durations,
  getDefaultModul11Durations,
} from "./modul11/utils/modul11Audio";
import { Modul12Video, Modul12CompositionProps } from "./modul12/Modul12Video";
import { MODUL12_CONFIG } from "./modul12/constants/modul12Config";
import {
  calculateAllModul12Durations,
  getDefaultModul12Durations,
} from "./modul12/utils/modul12Audio";
import { NeoFeederStory } from "./neofeeder/NeoFeederStory";
import { NEOFEEDER_CONFIG } from "./neofeeder/constants/neofeederConfig";
import {
  calculateAllNeoFeederDurations,
  getDefaultNeoFeederDurations,
} from "./neofeeder/utils/neofeederAudio";
import { StarlaLaravelVideo } from "./starla/StarlaLaravelVideo";
import { STARLA_CONFIG } from "./starla/constants/starlaConfig";
import {
  calculateStarlaDurationFrames,
  getDefaultStarlaDurationFrames,
  StarlaCompositionProps,
} from "./starla/utils/starlaAudio";
import { Modul13Video } from "./modul13/Modul13Video";
import { MODUL13_CONFIG } from "./modul13/constants/modul13Config";
import {
  calculateAllModul13Durations,
  getDefaultModul13Durations,
} from "./modul13/utils/modul13Audio";
import {
  SiakadSecurityCompositionProps,
  SiakadSecurityVideo,
} from "./siakadSecurity/SiakadSecurityVideo";
import { SIAKAD_SECURITY_CONFIG } from "./siakadSecurity/constants/siakadSecurityConfig";
import {
  calculateAllSiakadSecurityDurations,
  getDefaultSiakadSecurityDurations,
} from "./siakadSecurity/utils/siakadSecurityAudio";
import { CompositionProps } from "./types";

const {
  sceneDurations: defaultSeniorDevDurations,
  totalDurationInFrames: defaultSeniorDevTotalFrames,
} = getDefaultSeniorDevDurations();

const {
  sceneDurations: defaultModul11Durations,
  totalDurationInFrames: defaultModul11TotalFrames,
} = getDefaultModul11Durations();

const {
  sceneDurations: defaultModul12Durations,
  totalDurationInFrames: defaultModul12TotalFrames,
} = getDefaultModul12Durations();

const {
  sceneDurations: defaultNeoFeederDurations,
  totalDurationInFrames: defaultNeoFeederTotalFrames,
} = getDefaultNeoFeederDurations();

const defaultStarlaTotalFrames = getDefaultStarlaDurationFrames();

const {
  sceneDurations: defaultModul13Durations,
  totalDurationInFrames: defaultModul13TotalFrames,
} = getDefaultModul13Durations();

const {
  sceneDurations: defaultSiakadDurations,
  totalDurationInFrames: defaultSiakadTotalFrames,
} = getDefaultSiakadSecurityDurations();

/**
 * calculateSeniorDevMetadata membaca durasi asli file voice_1..6 (.wav/.mp3/.m4a)
 * di public/audio/senior_dev/ atau public/audio/ secara otomatis.
 */
const calculateSeniorDevMetadata: CalculateMetadataFunction<
  CompositionProps
> = async () => {
  try {
    const { sceneDurations, totalDurationInFrames } =
      await calculateAllSeniorDevDurations();

    return {
      durationInFrames: Math.max(1, totalDurationInFrames),
      props: {
        sceneDurations,
        transitionDurationFrames: SENIOR_DEV_CONFIG.transitionDurationFrames,
      },
    };
  } catch (error) {
    console.warn("calculateSeniorDevMetadata fallback invoked:", error);
    return {
      durationInFrames: defaultSeniorDevTotalFrames,
      props: {
        sceneDurations: defaultSeniorDevDurations,
        transitionDurationFrames: SENIOR_DEV_CONFIG.transitionDurationFrames,
      },
    };
  }
};

const calculateModul11Metadata: CalculateMetadataFunction<
  CompositionProps
> = async () => {
  try {
    const { sceneDurations, totalDurationInFrames } =
      await calculateAllModul11Durations();

    return {
      durationInFrames: Math.max(1, totalDurationInFrames),
      props: {
        sceneDurations,
        transitionDurationFrames: MODUL11_CONFIG.transitionDurationFrames,
      },
    };
  } catch (error) {
    console.warn("calculateModul11Metadata fallback invoked:", error);
    return {
      durationInFrames: defaultModul11TotalFrames,
      props: {
        sceneDurations: defaultModul11Durations,
        transitionDurationFrames: MODUL11_CONFIG.transitionDurationFrames,
      },
    };
  }
};

const calculateModul12Metadata: CalculateMetadataFunction<
  Modul12CompositionProps
> = async () => {
  try {
    const { sceneDurations, totalDurationInFrames, hasDemoVideo } =
      await calculateAllModul12Durations();

    return {
      durationInFrames: Math.max(1, totalDurationInFrames),
      props: {
        sceneDurations,
        transitionDurationFrames: MODUL12_CONFIG.transitionDurationFrames,
        hasDemoVideo,
      },
    };
  } catch (error) {
    console.warn("calculateModul12Metadata fallback invoked:", error);
    return {
      durationInFrames: defaultModul12TotalFrames,
      props: {
        sceneDurations: defaultModul12Durations,
        transitionDurationFrames: MODUL12_CONFIG.transitionDurationFrames,
        hasDemoVideo: false,
      },
    };
  }
};

const calculateNeoFeederMetadata: CalculateMetadataFunction<
  CompositionProps
> = async () => {
  try {
    const { sceneDurations, totalDurationInFrames } =
      await calculateAllNeoFeederDurations();

    return {
      durationInFrames: Math.max(1, totalDurationInFrames),
      props: {
        sceneDurations,
        transitionDurationFrames: NEOFEEDER_CONFIG.transitionDurationFrames,
      },
    };
  } catch (error) {
    console.warn("calculateNeoFeederMetadata fallback invoked:", error);
    return {
      durationInFrames: defaultNeoFeederTotalFrames,
      props: {
        sceneDurations: defaultNeoFeederDurations,
        transitionDurationFrames: NEOFEEDER_CONFIG.transitionDurationFrames,
      },
    };
  }
};

const calculateStarlaMetadata: CalculateMetadataFunction<
  StarlaCompositionProps
> = async () => {
  try {
    const { durationInFrames, durationSeconds } =
      await calculateStarlaDurationFrames();

    return {
      durationInFrames,
      props: {
        durationSeconds,
      },
    };
  } catch (error) {
    console.warn("calculateStarlaMetadata fallback invoked:", error);
    return {
      durationInFrames: defaultStarlaTotalFrames,
      props: {
        durationSeconds: STARLA_CONFIG.fallbackDurationSeconds,
      },
    };
  }
};

const calculateModul13Metadata: CalculateMetadataFunction<
  CompositionProps
> = async () => {
  try {
    const { sceneDurations, totalDurationInFrames } =
      await calculateAllModul13Durations();

    return {
      durationInFrames: Math.max(1, totalDurationInFrames),
      props: {
        sceneDurations,
        transitionDurationFrames: MODUL13_CONFIG.transitionDurationFrames,
      },
    };
  } catch (error) {
    console.warn("calculateModul13Metadata fallback invoked:", error);
    return {
      durationInFrames: defaultModul13TotalFrames,
      props: {
        sceneDurations: defaultModul13Durations,
        transitionDurationFrames: MODUL13_CONFIG.transitionDurationFrames,
      },
    };
  }
};

const createSiakadSecurityMetadata =
  (
    orientation: "portrait" | "landscape",
  ): CalculateMetadataFunction<SiakadSecurityCompositionProps> =>
  async () => {
    try {
      const { sceneDurations, totalDurationInFrames, availableScreens } =
        await calculateAllSiakadSecurityDurations();

      return {
        durationInFrames: Math.max(1, totalDurationInFrames),
        props: {
          orientation,
          sceneDurations,
          transitionDurationFrames:
            SIAKAD_SECURITY_CONFIG.transitionDurationFrames,
          availableScreens,
        },
      };
    } catch (error) {
      console.warn("calculateSiakadSecurityMetadata fallback invoked:", error);
      return {
        durationInFrames: defaultSiakadTotalFrames,
        props: {
          orientation,
          sceneDurations: defaultSiakadDurations,
          transitionDurationFrames:
            SIAKAD_SECURITY_CONFIG.transitionDurationFrames,
          availableScreens: {},
        },
      };
    }
  };

import { GolangModul01Video } from "./golangModul01/GolangModul01Video";
import {
  GO_FPS,
  defaultGoProps,
  goTotalFrames,
  calculateGoMetadata,
} from "./golangModul01/metadata";
import { GolangModul01ReelsVideo } from "./golangModul01/reels/GolangModul01ReelsVideo";
import {
  REELS_FPS,
  REELS_HEIGHT,
  REELS_WIDTH,
  calculateReelsMetadata,
  defaultReelsProps,
  reelsTotalFrames,
} from "./golangModul01/reels/reelsMetadata";
import { GolangModul01Thumbnail } from "./golangModul01/thumbnail/GolangModul01Thumbnail";
import { GolangModul01Thumbnail9x16 } from "./golangModul01/thumbnail/GolangModul01Thumbnail9x16";
import { GolangModul02Video } from "./golangModul02/GolangModul02Video";
import {
  M2_FPS,
  calculateM2Metadata,
  defaultM2Props,
  m2TotalFrames,
} from "./golangModul02/metadata";
import { GolangModul02ReelsVideo } from "./golangModul02/reels/GolangModul02ReelsVideo";
import {
  M2_REELS_FPS,
  M2_REELS_HEIGHT,
  M2_REELS_WIDTH,
  calculateM2ReelsMetadata,
  defaultM2ReelsProps,
  m2ReelsTotalFrames,
} from "./golangModul02/reels/reelsMetadata";
import { GolangModul02Thumbnail } from "./golangModul02/thumbnail/GolangModul02Thumbnail";
import { GolangModul02Thumbnail9x16 } from "./golangModul02/thumbnail/GolangModul02Thumbnail9x16";
import { GolangModul03Video } from "./golangModul03/GolangModul03Video";
import {
  M3_FPS,
  calculateM3Metadata,
  defaultM3Props,
  m3TotalFrames,
} from "./golangModul03/metadata";
import { GolangModul03ReelsVideo } from "./golangModul03/reels/GolangModul03ReelsVideo";
import {
  M3_REELS_FPS,
  M3_REELS_HEIGHT,
  M3_REELS_WIDTH,
  calculateM3ReelsMetadata,
  defaultM3ReelsProps,
  m3ReelsTotalFrames,
} from "./golangModul03/reels/reelsMetadata";
import { GolangModul03Thumbnail } from "./golangModul03/thumbnail/GolangModul03Thumbnail";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GolangModul03Tutorial"
        component={GolangModul03Video}
        width={1920}
        height={1080}
        fps={M3_FPS}
        durationInFrames={m3TotalFrames(defaultM3Props)}
        defaultProps={defaultM3Props}
        calculateMetadata={calculateM3Metadata}
      />
      <Composition
        id="GolangModul03Reels"
        component={GolangModul03ReelsVideo}
        width={M3_REELS_WIDTH}
        height={M3_REELS_HEIGHT}
        fps={M3_REELS_FPS}
        durationInFrames={m3ReelsTotalFrames(defaultM3ReelsProps)}
        defaultProps={defaultM3ReelsProps}
        calculateMetadata={calculateM3ReelsMetadata}
      />
      <Composition
        id="GolangModul03Thumbnail"
        component={GolangModul03Thumbnail}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={1}
      />
      <Composition
        id="GolangModul02Tutorial"
        component={GolangModul02Video}
        width={1920}
        height={1080}
        fps={M2_FPS}
        durationInFrames={m2TotalFrames(defaultM2Props)}
        defaultProps={defaultM2Props}
        calculateMetadata={calculateM2Metadata}
      />
      <Composition
        id="GolangModul02Reels"
        component={GolangModul02ReelsVideo}
        width={M2_REELS_WIDTH}
        height={M2_REELS_HEIGHT}
        fps={M2_REELS_FPS}
        durationInFrames={m2ReelsTotalFrames(defaultM2ReelsProps)}
        defaultProps={defaultM2ReelsProps}
        calculateMetadata={calculateM2ReelsMetadata}
      />
      <Composition
        id="GolangModul02Thumbnail"
        component={GolangModul02Thumbnail}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={1}
      />
      <Composition
        id="GolangModul02Thumbnail9x16"
        component={GolangModul02Thumbnail9x16}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={1}
      />
      <Composition
        id="GolangModul01Tutorial"
        component={GolangModul01Video}
        width={1920}
        height={1080}
        fps={GO_FPS}
        durationInFrames={goTotalFrames(defaultGoProps)}
        defaultProps={defaultGoProps}
        calculateMetadata={calculateGoMetadata}
      />
      <Composition
        id="GolangModul01Reels"
        component={GolangModul01ReelsVideo}
        width={REELS_WIDTH}
        height={REELS_HEIGHT}
        fps={REELS_FPS}
        durationInFrames={reelsTotalFrames(defaultReelsProps)}
        defaultProps={defaultReelsProps}
        calculateMetadata={calculateReelsMetadata}
      />
      <Composition
        id="GolangModul01Thumbnail"
        component={GolangModul01Thumbnail}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={1}
      />
      <Composition
        id="GolangModul01Thumbnail9x16"
        component={GolangModul01Thumbnail9x16}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={1}
      />
      <Composition
        id="SeniorDevStory"
        component={SeniorDevStory}
        durationInFrames={defaultSeniorDevTotalFrames}
        fps={SENIOR_DEV_CONFIG.fps}
        width={SENIOR_DEV_CONFIG.width}
        height={SENIOR_DEV_CONFIG.height}
        defaultProps={{
          sceneDurations: defaultSeniorDevDurations,
          transitionDurationFrames: SENIOR_DEV_CONFIG.transitionDurationFrames,
        }}
        calculateMetadata={calculateSeniorDevMetadata}
      />

      <Composition
        id="Modul11LaravelAuth"
        component={Modul11Video}
        durationInFrames={defaultModul11TotalFrames}
        fps={MODUL11_CONFIG.fps}
        width={MODUL11_CONFIG.width}
        height={MODUL11_CONFIG.height}
        defaultProps={{
          sceneDurations: defaultModul11Durations,
          transitionDurationFrames: MODUL11_CONFIG.transitionDurationFrames,
        }}
        calculateMetadata={calculateModul11Metadata}
      />

      <Composition
        id="Modul12ProfilWebP"
        component={Modul12Video}
        durationInFrames={defaultModul12TotalFrames}
        fps={MODUL12_CONFIG.fps}
        width={MODUL12_CONFIG.width}
        height={MODUL12_CONFIG.height}
        defaultProps={{
          sceneDurations: defaultModul12Durations,
          transitionDurationFrames: MODUL12_CONFIG.transitionDurationFrames,
          hasDemoVideo: false,
        }}
        calculateMetadata={calculateModul12Metadata}
      />

      <Composition
        id="NeoFeederPatchStory"
        component={NeoFeederStory}
        durationInFrames={defaultNeoFeederTotalFrames}
        fps={NEOFEEDER_CONFIG.fps}
        width={NEOFEEDER_CONFIG.width}
        height={NEOFEEDER_CONFIG.height}
        defaultProps={{
          sceneDurations: defaultNeoFeederDurations,
          transitionDurationFrames: NEOFEEDER_CONFIG.transitionDurationFrames,
        }}
        calculateMetadata={calculateNeoFeederMetadata}
      />

      <Composition
        id={STARLA_CONFIG.compositionId}
        component={StarlaLaravelVideo}
        durationInFrames={defaultStarlaTotalFrames}
        fps={STARLA_CONFIG.fps}
        width={STARLA_CONFIG.width}
        height={STARLA_CONFIG.height}
        defaultProps={{
          durationSeconds: STARLA_CONFIG.fallbackDurationSeconds,
        }}
        calculateMetadata={calculateStarlaMetadata}
      />

      <Composition
        id={MODUL13_CONFIG.compositionId}
        component={Modul13Video}
        durationInFrames={defaultModul13TotalFrames}
        fps={MODUL13_CONFIG.fps}
        width={MODUL13_CONFIG.width}
        height={MODUL13_CONFIG.height}
        defaultProps={{
          sceneDurations: defaultModul13Durations,
          transitionDurationFrames: MODUL13_CONFIG.transitionDurationFrames,
        }}
        calculateMetadata={calculateModul13Metadata}
      />

      <Composition
        id={SIAKAD_SECURITY_CONFIG.portraitCompositionId}
        component={SiakadSecurityVideo}
        durationInFrames={defaultSiakadTotalFrames}
        fps={SIAKAD_SECURITY_CONFIG.fps}
        width={SIAKAD_SECURITY_CONFIG.dimensions.portrait.width}
        height={SIAKAD_SECURITY_CONFIG.dimensions.portrait.height}
        defaultProps={{
          orientation: "portrait",
          sceneDurations: defaultSiakadDurations,
          transitionDurationFrames:
            SIAKAD_SECURITY_CONFIG.transitionDurationFrames,
          availableScreens: {},
        }}
        calculateMetadata={createSiakadSecurityMetadata("portrait")}
      />

      <Composition
        id={SIAKAD_SECURITY_CONFIG.landscapeCompositionId}
        component={SiakadSecurityVideo}
        durationInFrames={defaultSiakadTotalFrames}
        fps={SIAKAD_SECURITY_CONFIG.fps}
        width={SIAKAD_SECURITY_CONFIG.dimensions.landscape.width}
        height={SIAKAD_SECURITY_CONFIG.dimensions.landscape.height}
        defaultProps={{
          orientation: "landscape",
          sceneDurations: defaultSiakadDurations,
          transitionDurationFrames:
            SIAKAD_SECURITY_CONFIG.transitionDurationFrames,
          availableScreens: {},
        }}
        calculateMetadata={createSiakadSecurityMetadata("landscape")}
      />
    </>
  );
};
