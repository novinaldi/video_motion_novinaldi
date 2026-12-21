import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { THEME } from "../../constants/theme";

interface RobotVisualProps {
  amplitude: number;
  frequencySamples: number[];
  isWaving?: boolean;
  scale?: number;
}

/**
 * Komponen SVG inti yang merender Robot Avatar dengan parameter audio-reactive
 * serta opsi lambaian tangan (isWaving) untuk Scene 7 Penutup.
 */
const RobotSVG: React.FC<RobotVisualProps> = ({
  amplitude,
  frequencySamples,
  isWaving = false,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Normalisasi bukaan mulut LED (0 s/d 1)
  const mouthOpen = Math.min(1, Math.max(0, amplitude * 2.4));

  // Animasi kedipan mata (Blink): berkedip setiap 150 frame selama 6 frame
  const blinkCycle = frame % 150;
  const isBlinking = blinkCycle < 6;
  const eyeHeight = isBlinking ? 2 : 16 + mouthOpen * 4;

  // Spring bounce halus untuk kepala & antena mengikuti amplitudo suara
  const idleSpring = spring({
    frame: frame % 45,
    fps,
    config: { damping: 12, stiffness: 120 },
  });
  const bounceY =
    interpolate(amplitude, [0, 1], [0, -14]) +
    Math.sin(frame * 0.1) * 2.5 +
    idleSpring * -1.5;
  const headTilt = Math.sin(frame * 0.08) * (1.8 + amplitude * 3.0);
  const antennaBounce = interpolate(amplitude, [0, 1], [0, -6]);

  // Efek denyut lampu antena
  const antennaGlow = interpolate(amplitude, [0, 1], [0.45, 1]);

  // Sudut lambaian tangan kanan jika isWaving aktif
  const waveAngle = isWaving ? Math.sin(frame * 0.28) * 26 : 0;

  const width = Math.round(165 * scale);
  const height = Math.round(185 * scale);

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        userSelect: "none",
        flexShrink: 0,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 210 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          transform: `translateY(${bounceY}px) rotate(${headTilt}deg)`,
          transformOrigin: "center 85%",
          filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.55))",
          overflow: "visible",
        }}
      >
        <defs>
          <linearGradient id="robotBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>

          <linearGradient id="robotNavyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          <linearGradient id="robotVisorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0B132B" />
            <stop offset="100%" stopColor="#050811" />
          </linearGradient>

          <linearGradient id="robotGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* OPTIONAL WAVING ARM (Scene 7 / Active Wave) */}
        {isWaving && (
          <g
            style={{
              transform: `rotate(${waveAngle}deg)`,
              transformOrigin: "168px 180px",
            }}
          >
            <path
              d="M162 182 Q192 155 196 122"
              stroke="url(#robotBodyGrad)"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx="196"
              cy="118"
              r="11"
              fill="url(#robotGoldGrad)"
              filter="url(#goldGlow)"
            />
          </g>
        )}

        {/* 1. ROBOT BODY & SHOULDERS */}
        <g id="body">
          <path
            d="M50 185 C50 168 160 168 160 185 L180 225 C180 228 30 228 30 225 Z"
            fill="url(#robotNavyGrad)"
            stroke="#38BDF8"
            strokeWidth="2"
          />

          <path
            d="M75 185 L135 185 L125 220 L85 220 Z"
            fill="url(#robotBodyGrad)"
          />

          <circle
            cx="105"
            cy="202"
            r={7 + amplitude * 3.5}
            fill="url(#robotGoldGrad)"
            filter="url(#goldGlow)"
            opacity={0.85 + amplitude * 0.15}
          />
          <circle cx="105" cy="202" r="3" fill="#FFFFFF" />

          <rect x="85" y="152" width="40" height="18" rx="6" fill="#334155" />
          <line x1="87" y1="161" x2="123" y2="161" stroke="#64748B" strokeWidth="2" />
        </g>

        {/* 2. ANTENNA (Spring Bounce mengikuti amplitudo) */}
        <g
          id="antenna"
          style={{
            transform: `translateY(${antennaBounce}px)`,
          }}
        >
          <line
            x1="105"
            y1="52"
            x2="105"
            y2="20"
            stroke="#94A3B8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx="105"
            cy="16"
            r={8 + amplitude * 4}
            fill="url(#robotGoldGrad)"
            filter="url(#goldGlow)"
            opacity={antennaGlow}
          />
          <circle cx="105" cy="16" r="3.5" fill="#FFFFFF" />
        </g>

        {/* 3. HEADPHONE / EAR PODS */}
        <g id="ears">
          <rect
            x="24"
            y="80"
            width="14"
            height="36"
            rx="7"
            fill="url(#robotNavyGrad)"
            stroke={THEME.colors.gold}
            strokeWidth="2"
          />
          <circle cx="31" cy="98" r="4" fill={THEME.colors.goldLight} />

          <rect
            x="172"
            y="80"
            width="14"
            height="36"
            rx="7"
            fill="url(#robotNavyGrad)"
            stroke={THEME.colors.gold}
            strokeWidth="2"
          />
          <circle cx="179" cy="98" r="4" fill={THEME.colors.goldLight} />
        </g>

        {/* 4. MAIN HEAD CASING */}
        <g id="head-casing">
          <rect
            x="34"
            y="48"
            width="142"
            height="110"
            rx="40"
            fill="url(#robotBodyGrad)"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <path
            d="M60 52 Q105 46 150 52"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>

        {/* 5. VISOR (Dark Futuristic Screen) */}
        <g id="visor">
          <rect
            x="46"
            y="64"
            width="118"
            height="80"
            rx="28"
            fill="url(#robotVisorGrad)"
            stroke="#1E293B"
            strokeWidth="2.5"
          />
          <path
            d="M56 70 Q105 66 154 70"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* 6. ROBOT EYES (Friendly Glowing Cyan) */}
        <g id="eyes">
          <rect
            x="68"
            y={86 - (eyeHeight - 16) / 2}
            width="18"
            height={eyeHeight}
            rx={Math.min(9, eyeHeight / 2)}
            fill="#38BDF8"
            filter="url(#cyanGlow)"
          />
          <rect
            x="124"
            y={86 - (eyeHeight - 16) / 2}
            width="18"
            height={eyeHeight}
            rx={Math.min(9, eyeHeight / 2)}
            fill="#38BDF8"
            filter="url(#cyanGlow)"
          />
        </g>

        {/* 7. AUDIO-REACTIVE LED MOUTH */}
        <g id="mouth">
          {mouthOpen < 0.08 ? (
            <path
              d="M90 125 Q105 133 120 125"
              stroke="url(#robotGoldGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#goldGlow)"
            />
          ) : (
            <g filter="url(#goldGlow)">
              {/* Outer LED mouth capsule */}
              <rect
                x="82"
                y={125 - Math.max(4, mouthOpen * 12)}
                width="46"
                height={Math.max(8, mouthOpen * 24)}
                rx="8"
                fill="rgba(245, 158, 11, 0.16)"
                stroke="rgba(251, 191, 36, 0.55)"
                strokeWidth="1.5"
              />
              <line
                x1="87"
                y1={125 - (frequencySamples[0] || 0.1) * 16}
                x2="87"
                y2={125 + (frequencySamples[0] || 0.1) * 16}
                stroke="url(#robotGoldGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line
                x1="94"
                y1={125 - (frequencySamples[1] || 0.2) * 22}
                x2="94"
                y2={125 + (frequencySamples[1] || 0.2) * 22}
                stroke="url(#robotGoldGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line
                x1="101"
                y1={125 - (frequencySamples[2] || 0.3) * 26}
                x2="101"
                y2={125 + (frequencySamples[2] || 0.3) * 26}
                stroke="url(#robotGoldGrad)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="108"
                y1={125 - (frequencySamples[3] || 0.3) * 26}
                x2="108"
                y2={125 + (frequencySamples[3] || 0.3) * 26}
                stroke="url(#robotGoldGrad)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="115"
                y1={125 - (frequencySamples[4] || 0.2) * 22}
                x2="115"
                y2={125 + (frequencySamples[4] || 0.2) * 22}
                stroke="url(#robotGoldGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line
                x1="122"
                y1={125 - (frequencySamples[5] || 0.1) * 16}
                x2="122"
                y2={125 + (frequencySamples[5] || 0.1) * 16}
                stroke="url(#robotGoldGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

/**
 * Sub-komponen yang membaca frekuensi & amplitudo dari voice_[nomor_scene].wav
 * menggunakan useAudioData() dan visualizeAudio() dari @remotion/media-utils
 */
const AudioReactiveTalkingRobot: React.FC<{
  audioSrc: string;
  isWaving?: boolean;
  scale?: number;
}> = ({ audioSrc, isWaving, scale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  let frequencySamples: number[] = [0.1, 0.2, 0.3, 0.3, 0.2, 0.1];
  let amplitude = 0;

  if (audioData) {
    const rawVisual = visualizeAudio({
      fps,
      frame,
      audioData,
      numberOfSamples: 16,
    });
    if (rawVisual && rawVisual.length > 0) {
      frequencySamples = rawVisual;
      amplitude = rawVisual.reduce((acc, v) => acc + v, 0) / rawVisual.length;
    }
  }

  return (
    <RobotSVG
      amplitude={amplitude}
      frequencySamples={frequencySamples}
      isWaving={isWaving}
      scale={scale}
    />
  );
};

/**
 * Sub-komponen fallback dinamis saat rekaman .wav belum dimasukkan
 */
const FallbackTalkingRobot: React.FC<{
  isWaving?: boolean;
  scale?: number;
}> = ({ isWaving, scale }) => {
  const frame = useCurrentFrame();

  const cycle = Math.sin(frame * 0.18);
  const wave = Math.abs(Math.sin(frame * 0.32));
  const isSpeakingPhoneme = cycle > -0.2;
  const amplitude = isSpeakingPhoneme ? wave * 0.55 : 0.05;
  const frequencySamples = [
    amplitude * 0.7,
    amplitude * 1.1,
    amplitude * 1.4,
    amplitude * 1.2,
    amplitude * 0.8,
    amplitude * 0.6,
  ];

  return (
    <RobotSVG
      amplitude={amplitude}
      frequencySamples={frequencySamples}
      isWaving={isWaving}
      scale={scale}
    />
  );
};

export interface TalkingRobotProps {
  audioSrc: string | null;
  hasAudio: boolean;
  isWaving?: boolean;
  scale?: number;
}

export const TalkingRobot: React.FC<TalkingRobotProps> = ({
  audioSrc,
  hasAudio,
  isWaving = false,
  scale = 1,
}) => {
  if (hasAudio && audioSrc) {
    return (
      <AudioReactiveTalkingRobot
        audioSrc={audioSrc}
        isWaving={isWaving}
        scale={scale}
      />
    );
  }

  return <FallbackTalkingRobot isWaving={isWaving} scale={scale} />;
};
