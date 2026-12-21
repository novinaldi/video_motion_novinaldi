import React, { useId } from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { MODUL12_CONFIG } from "../constants/modul12Config";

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
 * dengan overlay SVG lip-sync 5-viseme & kedipan mata yang terkunci presisi pada wajah.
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
  const uid = useId().replace(/:/g, "");

  const skinPatchId = `m12-skin-${uid}`;
  const mouthGradId = `m12-mouth-${uid}`;
  const mouthClipId = `m12-clip-${uid}`;

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 108 },
  });

  const speechEnergy = Math.min(
    1,
    Math.max(0, amplitude > 0.008 ? Math.pow(amplitude, 0.58) * 1.88 : 0)
  );
  const isTalking = speechEnergy > 0.12;

  let viseme = 0;
  if (speechEnergy > 0.5) {
    viseme = lowBand > midBand * 1.1 ? 4 : 3;
  } else if (speechEnergy > 0.28) {
    viseme = highBand > lowBand * 0.9 ? 2 : 3;
  } else if (speechEnergy > 0.12) {
    viseme = 1;
  }

  // Kedipan mata natural tiap ~3.2 detik
  const blinkMod = (frame + 38) % 192;
  const isBlinking = blinkMod >= 0 && blinkMod < 7;

  // Napas organik, anggukan berwibawa saat bicara, dan kemiringan mikro
  const breathY = Math.sin(frame * 0.055) * 3.2;
  const talkNodY = isTalking ? -speechEnergy * 6.0 : 0;
  const headTilt =
    Math.sin(frame * 0.045) * 1.3 +
    (isTalking ? Math.sin(frame * 0.24) * speechEnergy * 2.1 : 0);
  const microScale = 1 + speechEnergy * 0.025;

  const ringScale = 1 + speechEnergy * 0.16;
  const ringOpacity = interpolate(speechEnergy, [0, 0.7], [0.38, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
  const boxWidth = isHero ? 470 : 206;
  const boxHeight = isHero ? 500 : 224;
  const imgWidth = isHero ? 530 : 312;
  const imgHeight = Math.round(imgWidth * (1200 / 531));
  const imgTopOffset = isHero ? 14 : -4;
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
      {/* Audio-Reactive Aura Glow */}
      <div
        style={{
          position: "absolute",
          width: isHero ? 450 : 194,
          height: isHero ? 450 : 194,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentHex}55 0%, ${accentHex}18 52%, transparent 74%)`,
          transform: `scale(${ringScale})`,
          opacity: ringOpacity,
          filter: "blur(10px)",
          pointerEvents: "none",
        }}
      />

      {/* Studio Portrait Halo Frame */}
      <div
        style={{
          position: "absolute",
          width: isHero ? 436 : 190,
          height: isHero ? 436 : 190,
          borderRadius: isHero ? 46 : "50%",
          border: `${isHero ? 3 : 2.5}px solid ${accentHex}88`,
          boxShadow: `0 0 ${18 + speechEnergy * 28}px ${accentHex}55, inset 0 0 24px ${accentHex}22`,
          background: isHero
            ? "linear-gradient(180deg, rgba(30, 41, 59, 0.74) 0%, rgba(15, 23, 42, 0.94) 100%)"
            : "radial-gradient(circle at 50% 30%, rgba(30, 41, 59, 0.92) 0%, rgba(6, 11, 24, 0.96) 100%)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 50% 22%, ${accentHex}2A 0%, transparent 62%)`,
          }}
        />
      </div>

      {/* Masked Portrait Frame holding Cutout + Pixel-Locked SVG Facial Rig */}
      <div
        style={{
          position: "relative",
          width: isHero ? 432 : 186,
          height: isHero ? 432 : 186,
          borderRadius: isHero ? 44 : "50%",
          overflow: "hidden",
          zIndex: 2,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: imgLeftOffset - (boxWidth - (isHero ? 432 : 186)) / 2,
            top: imgTopOffset,
            width: imgWidth,
            height: imgHeight,
            transform: `translateY(${breathY + talkNodY}px) rotate(${headTilt}deg) scale(${microScale})`,
            transformOrigin: "52% 28%",
          }}
        >
          <Img
            src={staticFile(MODUL12_CONFIG.cartoonCutoutPath)}
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.35))",
            }}
          />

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
              <linearGradient
                id={skinPatchId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#F7B38F" />
                <stop offset="55%" stopColor="#FAB996" />
                <stop offset="100%" stopColor="#F5AB86" />
              </linearGradient>
              <linearGradient
                id={mouthGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#3B1518" />
                <stop offset="100%" stopColor="#6D2129" />
              </linearGradient>
              <clipPath id={mouthClipId}>
                <ellipse
                  cx="279.5"
                  cy={212 + mouthOpenH * 0.16}
                  rx={mouthHalfW}
                  ry={Math.max(4, mouthOpenH * 0.56)}
                />
              </clipPath>
            </defs>

            {isBlinking && (
              <g>
                <ellipse cx="249" cy="146" rx="16" ry="7.5" fill="#F5AE8A" />
                <path
                  d="M234 146 Q249 152 264 146"
                  stroke="#1C1412"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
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

            <g>
              <path
                d="M241 203 Q279.5 198 318 204 Q320 225 304 231 Q279.5 236 254 230 Q239 224 241 203 Z"
                fill={`url(#${skinPatchId})`}
              />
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
                <path
                  d="M251 211 Q279.5 222 308 211"
                  stroke="#1C1412"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  fill="none"
                />
              ) : viseme === 1 ? (
                <g>
                  <path
                    d="M251 209 Q279.5 206 308 209 Q302 222 279.5 223 Q257 222 251 209 Z"
                    fill="#5C1D24"
                    stroke="#1C1412"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M258 210 Q279.5 208 301 210 L298 215 Q279.5 216 261 215 Z"
                    fill="#FFFFFF"
                  />
                </g>
              ) : (
                <g>
                  <ellipse
                    cx="279.5"
                    cy={212 + mouthOpenH * 0.16}
                    rx={mouthHalfW}
                    ry={Math.max(5, mouthOpenH * 0.56)}
                    fill={`url(#${mouthGradId})`}
                  />
                  <g clipPath={`url(#${mouthClipId})`}>
                    <rect
                      x={279.5 - mouthHalfW}
                      y={212 + mouthOpenH * 0.16 - mouthOpenH * 0.58}
                      width={mouthHalfW * 2}
                      height={Math.min(9.5, mouthOpenH * 0.42)}
                      rx="3"
                      fill="#FFFFFF"
                    />
                    <ellipse
                      cx="279.5"
                      cy={212 + mouthOpenH * 0.62}
                      rx={mouthHalfW * 0.72}
                      ry={Math.max(5, mouthOpenH * 0.36)}
                      fill="#DF6B6B"
                    />
                  </g>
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

      {/* Equalizer Name Pill */}
      <div
        style={{
          position: "absolute",
          bottom: isHero ? 16 : 4,
          padding: isHero ? "8px 20px" : "4px 14px",
          borderRadius: 999,
          background: "rgba(6, 11, 24, 0.94)",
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
  accentHex = MODUL12_CONFIG.colors.cyanLight,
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
