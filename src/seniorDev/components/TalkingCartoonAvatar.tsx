import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { SENIOR_DEV_CONFIG } from "../constants/seniorDevConfig";

interface CartoonVisualProps {
  amplitude: number;
  lowBand: number;
  midBand: number;
  highBand: number;
  variant: "hero" | "dock";
  accentHex: string;
}

/**
 * Merender gambar kartun transparan novinaldi_cutout.png (531x1200)
 * dengan overlay SVG lip-sync mulut cel-shaded & kedipan mata yang terkunci
 * tepat pada koordinat wajah (viewBox 0 0 531 1200).
 */
const CartoonAvatarVisual: React.FC<CartoonVisualProps> = ({
  amplitude,
  lowBand,
  midBand,
  highBand,
  variant,
  accentHex,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth entrance
  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 105 },
  });

  // Normalize mouth energy (0..1) using perceptual loudness curve for crisp visible lip-sync
  const speechEnergy = Math.min(
    1,
    Math.max(0, amplitude > 0.008 ? Math.pow(amplitude, 0.58) * 1.85 : 0)
  );
  const isTalking = speechEnergy > 0.12;

  // Determine cartoon viseme state from audio spectrum
  // 0 = closed gentle smile (silent/pause)
  // 1 = slight open (consonant / soft syllable)
  // 2 = mid open vowel (E/I - wider)
  // 3 = open vowel (A - tall + teeth + tongue)
  // 4 = rounded vowel (O/U - narrow & tall when lowBand dominates)
  let viseme = 0;
  if (speechEnergy > 0.50) {
    viseme = lowBand > midBand * 1.1 ? 4 : 3;
  } else if (speechEnergy > 0.28) {
    viseme = highBand > lowBand * 0.9 ? 2 : 3;
  } else if (speechEnergy > 0.12) {
    viseme = 1;
  }

  // Natural blinking every 195 frames (duration 7 frames)
  const blinkMod = (frame + 40) % 195;
  const isBlinking = blinkMod >= 0 && blinkMod < 7;

  // Organic breathing, gentle head-nod & expressive tilt reacting to voice
  const breathY = Math.sin(frame * 0.055) * 3.5;
  const talkNodY = isTalking ? -speechEnergy * 6.5 : 0;
  const headTilt =
    Math.sin(frame * 0.045) * 1.4 +
    (isTalking ? Math.sin(frame * 0.24) * speechEnergy * 2.2 : 0);
  const microScale = 1 + speechEnergy * 0.025;

  // Audio-reactive glow ring scale
  const ringScale = 1 + speechEnergy * 0.16;
  const ringOpacity = interpolate(speechEnergy, [0, 0.7], [0.38, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Mouth animation geometry (calibrated to face_grid.png on 531x1200 cutout)
  // Exact static mouth spans x: 245..314 (cx=279.5), y: 201..227 (cy=213)
  const mouthOpenH = interpolate(speechEnergy, [0.06, 0.85], [4, 24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mouthHalfW =
    viseme === 4
      ? interpolate(speechEnergy, [0.2, 0.9], [22, 17], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : viseme === 2
      ? 31
      : 27;

  const isHero = variant === "hero";
  const boxWidth = isHero ? 500 : 210;
  const boxHeight = isHero ? 540 : 230;
  // Scale factor for the 531x1200 full character inside the clipped portrait frame
  const imgWidth = isHero ? 560 : 320;
  const imgHeight = Math.round(imgWidth * (1200 / 531));
  // Vertical offset so head + shoulders/crossed arms frame beautifully
  const imgTopOffset = isHero ? 16 : -4;
  const imgLeftOffset = Math.round((boxWidth - imgWidth) / 2);

  return (
    <div
      style={{
        width: boxWidth,
        height: boxHeight,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transform: `scale(${interpolate(enter, [0, 1], [0.88, 1])})`,
        opacity: enter,
      }}
    >
      {/* Audio-Reactive Aura Glow Behind Character */}
      <div
        style={{
          position: "absolute",
          width: isHero ? 480 : 196,
          height: isHero ? 480 : 196,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentHex}55 0%, ${accentHex}18 52%, transparent 74%)`,
          transform: `scale(${ringScale})`,
          opacity: ringOpacity,
          filter: "blur(10px)",
          pointerEvents: "none",
        }}
      />

      {/* Crisp Rotating Halo Ring */}
      <div
        style={{
          position: "absolute",
          width: isHero ? 464 : 194,
          height: isHero ? 464 : 194,
          borderRadius: isHero ? 48 : "50%",
          border: `${isHero ? 3 : 2.5}px solid ${accentHex}88`,
          boxShadow: `0 0 ${18 + speechEnergy * 28}px ${accentHex}55, inset 0 0 24px ${accentHex}22`,
          background: isHero
            ? "linear-gradient(180deg, rgba(30, 41, 59, 0.72) 0%, rgba(15, 23, 42, 0.92) 100%)"
            : "radial-gradient(circle at 50% 30%, rgba(30, 41, 59, 0.92) 0%, rgba(9, 13, 26, 0.96) 100%)",
          overflow: "hidden",
        }}
      >
        {/* Subtle studio light rim behind cartoon */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 50% 22%, ${accentHex}28 0%, transparent 62%)`,
          }}
        />
      </div>

      {/* Masked Portrait Frame holding Pixel-Locked Image + SVG Lip-Sync Layer */}
      <div
        style={{
          position: "relative",
          width: isHero ? 460 : 190,
          height: isHero ? 460 : 190,
          borderRadius: isHero ? 46 : "50%",
          overflow: "hidden",
          zIndex: 2,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: imgLeftOffset - (boxWidth - (isHero ? 460 : 190)) / 2,
            top: imgTopOffset,
            width: imgWidth,
            height: imgHeight,
            transform: `translateY(${breathY + talkNodY}px) rotate(${headTilt}deg) scale(${microScale})`,
            transformOrigin: "52% 28%",
          }}
        >
          {/* Base Transparent Cartoon Cutout */}
          <Img
            src={staticFile(SENIOR_DEV_CONFIG.cartoonCutoutPath)}
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.35))",
            }}
          />

          {/* Pixel-Locked SVG Facial Animation Layer (viewBox matches 531x1200 cutout exactly) */}
          <svg
            viewBox="0 0 531 1200"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          >
            <defs>
              {/* Skin patch gradient matched to face pixels (#F7B592 -> #FBBD99 -> #F7AD88) */}
              <linearGradient id="cartoonSkinPatch" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F7B38F" />
                <stop offset="55%" stopColor="#FAB996" />
                <stop offset="100%" stopColor="#F5AB86" />
              </linearGradient>
              <linearGradient id="mouthInsideGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B1518" />
                <stop offset="100%" stopColor="#6D2129" />
              </linearGradient>
              <clipPath id="activeMouthClip">
                <ellipse
                  cx="279.5"
                  cy={212 + mouthOpenH * 0.16}
                  rx={mouthHalfW}
                  ry={Math.max(4, mouthOpenH * 0.56)}
                />
              </clipPath>
            </defs>

            {/* 1. NATURAL BLINKING EYELIDS (behind glasses frame) */}
            {isBlinking && (
              <g id="blink-eyelids">
                {/* Left eye lid */}
                <ellipse cx="249" cy="146" rx="16" ry="7.5" fill="#F5AE8A" />
                <path
                  d="M234 146 Q249 152 264 146"
                  stroke="#1C1412"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Right eye lid */}
                <ellipse cx="312" cy="148" rx="16.5" ry="7.5" fill="#F5AE8A" />
                <path
                  d="M296 148 Q312 154 328 148"
                  stroke="#1C1412"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            )}

            {/* 2. DYNAMIC LIP-SYNC MOUTH (Cel-Shaded Cartoon Style) */}
            {/* Cover static open teeth cleanly with matched peach skin patch */}
            <g id="talking-mouth">
              <path
                d="M241 203 Q279.5 198 318 204 Q320 225 304 231 Q279.5 236 254 230 Q239 224 241 203 Z"
                fill="url(#cartoonSkinPatch)"
              />
              {/* Subtle lower-lip chin crease matching original cartoon linework */}
              <path
                d={`M269 ${230 + (isTalking ? mouthOpenH * 0.25 : 0)} Q279.5 ${
                  233 + (isTalking ? mouthOpenH * 0.25 : 0)
                } 290 ${230 + (isTalking ? mouthOpenH * 0.25 : 0)}`}
                stroke="#8F4C38"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
                opacity="0.7"
              />

              {viseme === 0 ? (
                /* Closed warm confident smile during pauses */
                <path
                  d="M251 211 Q279.5 222 308 211"
                  stroke="#1C1412"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  fill="none"
                />
              ) : viseme === 1 ? (
                /* Slight open speaking mouth */
                <g>
                  <path
                    d="M251 209 Q279.5 206 308 209 Q302 222 279.5 223 Q257 222 251 209 Z"
                    fill="#5C1D24"
                    stroke="#1C1412"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  {/* Upper teeth sliver */}
                  <path
                    d="M258 210 Q279.5 208 301 210 L298 215 Q279.5 216 261 215 Z"
                    fill="#FFFFFF"
                  />
                </g>
              ) : (
                /* Expressive open vowel mouth (E / A / O) with crisp teeth & tongue */
                <g>
                  <ellipse
                    cx="279.5"
                    cy={212 + mouthOpenH * 0.16}
                    rx={mouthHalfW}
                    ry={Math.max(5, mouthOpenH * 0.56)}
                    fill="url(#mouthInsideGrad)"
                  />
                  <g clipPath="url(#activeMouthClip)">
                    {/* Upper cartoon teeth row */}
                    <rect
                      x={279.5 - mouthHalfW}
                      y={212 + mouthOpenH * 0.16 - mouthOpenH * 0.58}
                      width={mouthHalfW * 2}
                      height={Math.min(9.5, mouthOpenH * 0.42)}
                      rx="3"
                      fill="#FFFFFF"
                    />
                    {/* Cartoon tongue */}
                    <ellipse
                      cx="279.5"
                      cy={212 + mouthOpenH * 0.62}
                      rx={mouthHalfW * 0.72}
                      ry={Math.max(5, mouthOpenH * 0.36)}
                      fill="#DF6B6B"
                    />
                  </g>
                  {/* Crisp cel-shaded outline */}
                  <ellipse
                    cx="279.5"
                    cy={212 + mouthOpenH * 0.16}
                    rx={mouthHalfW}
                    ry={Math.max(5, mouthOpenH * 0.56)}
                    fill="none"
                    stroke="#1C1412"
                    strokeWidth="3.3"
                  />
                </g>
              )}
            </g>
          </svg>
        </div>
      </div>

      {/* Equalizer Sound Bars Badge below Hero / Dock */}
      <div
        style={{
          position: "absolute",
          bottom: isHero ? 24 : 6,
          padding: isHero ? "8px 20px" : "4px 14px",
          borderRadius: 999,
          background: "rgba(9, 13, 26, 0.94)",
          border: `1.5px solid ${accentHex}AA`,
          boxShadow: `0 8px 24px rgba(0,0,0,0.6), 0 0 16px ${accentHex}44`,
          display: "flex",
          alignItems: "center",
          gap: isHero ? 10 : 7,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            height: isHero ? 18 : 14,
          }}
        >
          {[lowBand, midBand, speechEnergy, highBand].map((lvl, idx) => {
            const boosted = lvl > 0.008 ? Math.pow(lvl, 0.55) : 0;
            const h = Math.max(
              4,
              Math.min(isHero ? 18 : 14, 4 + boosted * (isHero ? 18 : 14))
            );
            return (
              <span
                key={idx}
                style={{
                  width: 3.5,
                  height: h,
                  borderRadius: 99,
                  background: accentHex,
                  display: "inline-block",
                }}
              />
            );
          })}
        </div>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: isHero ? 16 : 12,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: "#F8FAFC",
          }}
        >
          NOVINALDI
        </span>
      </div>
    </div>
  );
};

const AudioReactiveCartoonAvatar: React.FC<{
  audioSrc: string;
  variant: "hero" | "dock";
  accentHex: string;
}> = ({ audioSrc, variant, accentHex }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  let amplitude = 0;
  let lowBand = 0;
  let midBand = 0;
  let highBand = 0;

  if (audioData) {
    const samples = visualizeAudio({
      fps,
      frame,
      audioData,
      numberOfSamples: 16,
    });
    if (samples && samples.length > 0) {
      // Fokus pada pita frekuensi vokal manusia (bins 0..7) agar tidak terencerkan oleh bins tinggi
      lowBand = (samples[0] + samples[1]) / 2;
      midBand = (samples[2] + samples[3] + samples[4]) / 3;
      highBand = (samples[5] + samples[6] + samples[7]) / 3;
      amplitude = lowBand * 0.35 + midBand * 0.45 + highBand * 0.2;
    }
  }

  return (
    <CartoonAvatarVisual
      amplitude={amplitude}
      lowBand={lowBand}
      midBand={midBand}
      highBand={highBand}
      variant={variant}
      accentHex={accentHex}
    />
  );
};

const FallbackCartoonAvatar: React.FC<{
  variant: "hero" | "dock";
  accentHex: string;
}> = ({ variant, accentHex }) => {
  const frame = useCurrentFrame();
  const gate = Math.sin(frame * 0.16) > -0.25 ? 1 : 0.08;
  const wave = Math.abs(Math.sin(frame * 0.34)) * 0.36 * gate;
  return (
    <CartoonAvatarVisual
      amplitude={wave}
      lowBand={wave * 1.1}
      midBand={wave * 1.25}
      highBand={wave * 0.85}
      variant={variant}
      accentHex={accentHex}
    />
  );
};

export interface TalkingCartoonAvatarProps {
  audioSrc: string | null;
  hasAudio: boolean;
  variant?: "hero" | "dock";
  accentHex?: string;
}

export const TalkingCartoonAvatar: React.FC<TalkingCartoonAvatarProps> = ({
  audioSrc,
  hasAudio,
  variant = "dock",
  accentHex = SENIOR_DEV_CONFIG.colors.amberLight,
}) => {
  if (hasAudio && audioSrc) {
    return (
      <AudioReactiveCartoonAvatar
        audioSrc={audioSrc}
        variant={variant}
        accentHex={accentHex}
      />
    );
  }
  return <FallbackCartoonAvatar variant={variant} accentHex={accentHex} />;
};
