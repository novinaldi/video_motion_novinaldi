import React from "react";
import { THEME } from "../../constants/theme";

interface IconProps {
  size?: number;
  color?: string;
  secondaryColor?: string;
}

/**
 * 1. Topi Toga Wisuda & Bintang Prestasi - Simbol Pendidikan & Citra Kampus
 */
export const GraduationCapIcon: React.FC<IconProps> = ({
  size = 40,
  color = THEME.colors.goldLight,
  secondaryColor = "#FFFFFF",
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* Diamond Cap */}
    <path
      d="M24 6L4 16L24 26L44 16L24 6Z"
      fill={color}
      stroke={secondaryColor}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Skull cap underneath */}
    <path
      d="M10 20V30C10 34 16 38 24 38C32 38 38 34 38 30V20"
      stroke={secondaryColor}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Tassel */}
    <path
      d="M38 18V32C38 33 37 34 36 34"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="36" cy="36" r="3" fill={color} />
    {/* Sparkle Star */}
    <path
      d="M42 4L43 8L47 9L43 10L42 14L41 10L37 9L41 8L42 4Z"
      fill={color}
    />
  </svg>
);

/**
 * 2. Alur 4 Langkah Praktis - Simbol Alur Pendaftaran Online
 */
export const FourStepAlurIcon: React.FC<IconProps> = ({
  size = 40,
  color = THEME.colors.goldLight,
  secondaryColor = "#38BDF8",
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* Step 1 Node */}
    <circle cx="8" cy="24" r="5" fill={color} />
    {/* Step 2 Node */}
    <circle cx="18.5" cy="14" r="5" fill={secondaryColor} />
    {/* Step 3 Node */}
    <circle cx="29.5" cy="34" r="5" fill={secondaryColor} />
    {/* Step 4 Target Node */}
    <circle cx="40" cy="24" r="6" fill={color} />
    <path
      d="M38 24L39.5 25.5L42.5 22.5"
      stroke="#0F172A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Connecting Curved Pathway */}
    <path
      d="M12 21L15 17M22 17L26 31M33 31L36 26"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeDasharray="2 3"
    />
  </svg>
);

/**
 * 3. Perisai Keamanan Kampus & SIAKAD - Simbol Proteksi & Integrasi
 */
export const CampusShieldIcon: React.FC<IconProps> = ({
  size = 40,
  color = THEME.colors.goldLight,
  secondaryColor = "#10B981",
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* Shield Base */}
    <path
      d="M24 4L8 10V22C8 32.5 14.8 41.5 24 44C33.2 41.5 40 32.5 40 22V10L24 4Z"
      fill="rgba(15, 23, 42, 0.6)"
      stroke={color}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Inner Checkmark */}
    <path
      d="M17 24L22 29L31 19"
      stroke={secondaryColor}
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Glowing Core */}
    <circle cx="24" cy="24" r="14" stroke={color} strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
  </svg>
);

/**
 * 4. Kalender Gelombang Pendaftaran & Jadwal
 */
export const WaveScheduleIcon: React.FC<IconProps> = ({
  size = 40,
  color = THEME.colors.goldLight,
  secondaryColor = "#F97316",
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* Calendar Sheet */}
    <rect
      x="8"
      y="10"
      width="32"
      height="30"
      rx="6"
      fill="rgba(15, 23, 42, 0.6)"
      stroke="#FFFFFF"
      strokeWidth="2.5"
    />
    {/* Header Band */}
    <path d="M8 18H40" stroke={color} strokeWidth="3" />
    {/* Rings */}
    <rect x="14" y="6" width="3" height="7" rx="1.5" fill={color} />
    <rect x="31" y="6" width="3" height="7" rx="1.5" fill={color} />
    {/* Date Dots / Grid */}
    <circle cx="16" cy="25" r="2.5" fill="#FFFFFF" />
    <circle cx="24" cy="25" r="2.5" fill="#FFFFFF" />
    <circle cx="32" cy="25" r="2.5" fill={secondaryColor} />
    <circle cx="16" cy="33" r="2.5" fill="#FFFFFF" />
    <circle cx="24" cy="33" r="2.5" fill={color} />
  </svg>
);

/**
 * 5. Buku & Sertifikat Akreditasi - Program Studi S1 & S2
 */
export const DegreeFacultyIcon: React.FC<IconProps> = ({
  size = 40,
  color = THEME.colors.goldLight,
  secondaryColor = "#A855F7",
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* Open Book */}
    <path
      d="M24 14C20 10 12 10 6 12V36C12 34 20 34 24 38C28 34 36 34 42 36V12C36 10 28 10 24 14Z"
      fill="rgba(15, 23, 42, 0.6)"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path d="M24 14V38" stroke="#FFFFFF" strokeWidth="2.5" />
    {/* Gold Accreditation Seal */}
    <circle cx="34" cy="22" r="5" fill={color} />
    <path d="M34 27L32 33L34 31L36 33L34 27Z" fill={secondaryColor} />
  </svg>
);

/**
 * 6. Laptop Ujian Online Google Form
 */
export const OnlineExamIcon: React.FC<IconProps> = ({
  size = 40,
  color = THEME.colors.goldLight,
  secondaryColor = "#38BDF8",
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* Laptop Screen */}
    <rect
      x="10"
      y="10"
      width="28"
      height="20"
      rx="3"
      fill="rgba(15, 23, 42, 0.7)"
      stroke="#FFFFFF"
      strokeWidth="2.5"
    />
    {/* Form Checkmark on screen */}
    <path
      d="M17 19L21 23L29 15"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Laptop Base */}
    <path
      d="M4 34H44C44 34 41 37 38 37H10C7 37 4 34 4 34Z"
      fill={secondaryColor}
    />
    <rect x="20" y="34" width="8" height="2" rx="1" fill="#FFFFFF" />
  </svg>
);

/**
 * 7. Formulir Pendaftaran Terstruktur & Rapi
 */
export const FormStructureIcon: React.FC<IconProps> = ({
  size = 40,
  color = THEME.colors.goldLight,
  secondaryColor = "#10B981",
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* Clipboard / Paper */}
    <rect
      x="10"
      y="8"
      width="28"
      height="34"
      rx="5"
      fill="rgba(15, 23, 42, 0.6)"
      stroke="#FFFFFF"
      strokeWidth="2.5"
    />
    {/* Clip Top */}
    <rect x="18" y="5" width="12" height="6" rx="2" fill={color} />
    {/* Form Lines with radio/ticks */}
    <circle cx="16" cy="18" r="2" fill={secondaryColor} />
    <line x1="22" y1="18" x2="33" y2="18" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    <circle cx="16" cy="25" r="2" fill={secondaryColor} />
    <line x1="22" y1="25" x2="33" y2="25" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    <circle cx="16" cy="32" r="2" fill={color} />
    <line x1="22" y1="32" x2="29" y2="32" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * 8. Panel Superadmin & Radar Notifikasi Real-Time
 */
export const SuperadminRadarIcon: React.FC<IconProps> = ({
  size = 40,
  color = THEME.colors.goldLight,
  secondaryColor = "#EC4899",
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* Monitor Frame */}
    <rect
      x="6"
      y="8"
      width="36"
      height="26"
      rx="4"
      fill="rgba(15, 23, 42, 0.6)"
      stroke="#FFFFFF"
      strokeWidth="2.5"
    />
    {/* Stand */}
    <path d="M20 34L17 40H31L28 34" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    {/* Real-time bar chart */}
    <rect x="12" y="24" width="4" height="6" rx="1" fill="#38BDF8" />
    <rect x="19" y="19" width="4" height="11" rx="1" fill={color} />
    <rect x="26" y="15" width="4" height="15" rx="1" fill="#10B981" />
    {/* Radar / Bell Notification Pulse */}
    <circle cx="35" cy="12" r="4" fill={secondaryColor} />
    <circle cx="35" cy="12" r="7" stroke={secondaryColor} strokeWidth="1.5" strokeDasharray="2 2" opacity="0.8" />
  </svg>
);

/**
 * 9. Konsultasi & Diskusi - Outro CTA
 */
export const ConsultationChatIcon: React.FC<IconProps> = ({
  size = 40,
  color = THEME.colors.goldLight,
  secondaryColor = "#3B82F6",
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* Speech Bubble 1 */}
    <path
      d="M8 20C8 13.4 13.4 8 20 8H28C34.6 8 40 13.4 40 20C40 26.6 34.6 32 28 32H20L12 37V31C9.5 28.5 8 24.5 8 20Z"
      fill="rgba(15, 23, 42, 0.7)"
      stroke={color}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Spark / Lightbulb inside */}
    <circle cx="24" cy="20" r="4" fill={color} />
    <line x1="24" y1="12" x2="24" y2="14" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" />
    <line x1="30" y1="16" x2="28" y2="18" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" />
    <line x1="18" y1="16" x2="20" y2="18" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" />
  </svg>
);
