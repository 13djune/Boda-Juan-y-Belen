import { useId, type CSSProperties } from 'react';

interface MarineSvgProps {
  className?: string;
  color?: string;
  style?: CSSProperties;
}

// 0. Ilustración del Faro de Mazarrón sobre rocas costeras y mar
export function LighthouseIllustration({
  className = 'w-44 h-44',
  variant = 'light',
}: {
  className?: string;
  variant?: 'light' | 'dark';
}) {
  const towerStroke = variant === 'light' ? '#021526' : '#e0f2fe';
  const towerFill = variant === 'light' ? '#ffffff' : '#0b3b63';
  const stripeFill = variant === 'light' ? '#0b4f6c' : '#fde68a';
  const roofFill = variant === 'light' ? '#021526' : '#fbbf24';
  const beamFill = variant === 'light' ? '#f59e0b' : '#fde047';
  const rockFill = variant === 'light' ? '#06324f' : '#021222';
  const waveStroke = variant === 'light' ? '#021526' : '#7dd3fc';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 260 220"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Crisp geometric golden lighthouse beams (no blur glow blobs) */}
      <polygon points="130,52 14,18 14,76" fill={beamFill} fillOpacity="0.22" />
      <polygon points="130,52 246,18 246,76" fill={beamFill} fillOpacity="0.22" />

      {/* Delicate Mediterranean seagulls */}
      <path
        d="M52 46 Q58 38 64 46 Q70 38 76 46"
        stroke={towerStroke}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M194 38 Q199 32 204 38 Q209 32 214 38"
        stroke={towerStroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Lantern dome & pinnacle */}
      <line x1="130" y1="22" x2="130" y2="30" stroke={towerStroke} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M114 42 C114 31, 146 31, 146 42 Z" fill={roofFill} stroke={towerStroke} strokeWidth="2" />

      {/* Lantern glass room */}
      <rect x="117" y="42" width="26" height="20" fill="#fde047" stroke={towerStroke} strokeWidth="2" />
      <line x1="125" y1="42" x2="125" y2="62" stroke={towerStroke} strokeWidth="1.8" />
      <line x1="135" y1="42" x2="135" y2="62" stroke={towerStroke} strokeWidth="1.8" />

      {/* Gallery balcony */}
      <rect x="109" y="62" width="42" height="6" rx="2" fill={roofFill} stroke={towerStroke} strokeWidth="2" />

      {/* Main lighthouse tower */}
      <path
        d="M115 68 L145 68 L155 166 L105 166 Z"
        fill={towerFill}
        stroke={towerStroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Coastal horizontal stripes */}
      <path d="M113 88 L147 88 L149 106 L111 106 Z" fill={stripeFill} />
      <path d="M109 128 L151 128 L153 146 L107 146 Z" fill={stripeFill} />

      {/* Small arched windows */}
      <path d="M126 84 L126 76 C126 73, 134 73, 134 76 L134 84 Z" fill={towerStroke} />
      <path d="M126 122 L126 114 C126 111, 134 111, 134 114 L134 122 Z" fill={towerStroke} />

      {/* Lighthouse arched doorway */}
      <path d="M123 166 L123 152 C123 147, 137 147, 137 152 L137 166 Z" fill={roofFill} />

      {/* Keeper house silhouette beside the tower (Mazarrón lighthouse charm) */}
      <path
        d="M153 166 L153 138 L188 138 L188 166 Z"
        fill={towerFill}
        stroke={towerStroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M150 138 L170 126 L192 138 Z" fill={roofFill} stroke={towerStroke} strokeWidth="2" strokeLinejoin="round" />
      <rect x="165" y="146" width="10" height="10" rx="1" fill="#fde047" stroke={towerStroke} strokeWidth="1.5" />

      {/* Coastal cliff rock base */}
      <path
        d="M54 190 Q78 164 112 166 L186 166 Q208 172 222 190 Z"
        fill={rockFill}
      />

      {/* Crisp Mediterranean sea wave lines */}
      <path
        d="M22 196 Q50 186 78 196 T134 196 T190 196 T238 196"
        stroke={waveStroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M42 208 Q70 200 98 208 T154 208 T218 208"
        stroke={waveStroke}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

// Ornamento fino de ola mediterránea para separar capítulos de la invitación
export function CoastalWaveOrnament({ className = 'w-28 h-5 text-[#fde68a]' }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 140 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 11 Q20 3 36 11 T68 11 T100 11 T136 11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Rosa de los vientos náutica para sellar la papelería de boda marinera
export function CompassRose({ className = 'w-10 h-10 text-[#fde68a]' }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="24" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
      <circle cx="40" cy="40" r="18" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      {/* Diagonal minor points */}
      <polygon points="40,40 53,27 44,40" fill="currentColor" opacity="0.45" />
      <polygon points="40,40 53,53 40,44" fill="currentColor" opacity="0.45" />
      <polygon points="40,40 27,53 36,40" fill="currentColor" opacity="0.45" />
      <polygon points="40,40 27,27 40,36" fill="currentColor" opacity="0.45" />
      {/* Cardinal 4-point compass star */}
      <polygon points="40,6 45,35 40,40 35,35" fill="currentColor" />
      <polygon points="40,74 45,45 40,40 35,45" fill="currentColor" opacity="0.7" />
      <polygon points="74,40 45,45 40,40 45,35" fill="currentColor" opacity="0.85" />
      <polygon points="6,40 35,45 40,40 35,35" fill="currentColor" opacity="0.85" />
      <circle cx="40" cy="40" r="3" fill="#021526" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

// 3 SVG exactos proporcionados por el usuario: concha, estrella de mar y burbujas (recortados al bounding box 985..1525)
const USER_SHELL_PATHS = (
  <>
    <path d="M1233.6 1000.6c-23.7 5.3-39.5 19.8-45.1 41.5-.9 3.5-1.9 6.7-2.2 7.2-.2.4-1.8-.3-3.4-1.7-8.3-7-20.1-10.1-36-9.3-25.3 1.1-48.2 12-58.8 27.7-8.9 13.4-10.9 30.6-5.8 50.1 3 11.5 102.8 253.2 106 256.6 4.7 5.2 13.7 1.5 13.7-5.6 0-1.9-19.4-50-50.4-124.9-27.8-66.9-51.4-125.1-52.5-129.2-3.8-14.6-3.6-24.3 1-33.7 6.9-14.3 30.5-25.1 52.8-24.1 11.5.5 16.8 2.7 23.6 9.6 9.5 9.6 7.7-.2 27.6 150.9 9.8 74.7 17.9 136.4 17.9 137.1 0 2.7 4.8 6.2 8.5 6.2 4 0 8.5-3.6 8.5-6.7 0-1.1-8.1-63.5-18-138.7-14.5-110.1-18-139.1-18-148.5 0-17.6 3-26.9 11.6-36.1 8.4-9 20.7-13 39.9-13 28.7 0 44.3 9.9 50 31.7 3.5 13 2.8 19.6-16.5 165.8-9.9 75.3-18 137.7-18 138.8 0 3.1 4.5 6.7 8.5 6.7 3.7 0 8.5-3.5 8.5-6.2 0-.7 8.1-62.4 17.9-137.1 19.9-151.1 18.1-141.3 27.6-150.9 6.8-6.9 12.1-9.1 23.6-9.6 22.4-1 45.9 9.8 52.8 24.2 4.9 10.1 4.8 22-.3 37.8-1.2 4-24.6 61.2-51.9 127-31.9 76.7-49.7 121-49.7 123.1 0 6.9 9.1 10.5 13.7 5.4 3.2-3.4 103-245 106-256.6 3.3-12.8 3.5-27.5.4-37.2-7.4-23.4-32.7-39.2-65-40.6-15.9-.8-27.7 2.3-36 9.3-1.6 1.4-3.2 2.1-3.4 1.7-.3-.5-1.3-3.7-2.2-7.3-5.1-19.9-20-34.6-41-40.5-8.7-2.5-36.6-3-45.9-.9" />
    <path d="M1054.3 1121c-9.4 3.4-17.7 8.4-24.9 15.2-16.8 16-19.7 33.6-9.4 58.4 1.3 2.9 1.1 3.4-3.3 9.6-25.6 35.8-15.3 77.6 32 129.3 24 26.2 63.9 58.8 109.6 89.4 8.1 5.4 10.8 7.7 10.4 8.9-.3 1-2.8 6.7-5.6 12.8-9.9 21.8-13 36.4-10.1 46.8 1.5 5.4 6.9 12 11.9 14.5 10.1 5.1 9.5 5.1 89.6 5.1s79.5 0 89.6-5.1c4.8-2.4 10.3-8.9 11.7-13.8 2.6-8.4.3-25.1-4.8-35-3.1-6.1-9.5-7.2-13.8-2.4-2.8 3-2.6 5.7.7 16.8 2.3 7.7 2.7 13.6 1 16.7-2.6 4.8-2.6 4.8-84.4 4.8-82.3 0-81.8 0-84.5-5.1-1.6-3-.8-11.7 1.9-19.7 2.3-6.8 10.8-26.2 12-27.5.4-.4 5.5 2.1 11.4 5.6 11.8 7.2 22.1 11.8 33.5 15 6.6 1.8 10.4 2.1 25.7 2.1s19.1-.3 25.7-2.1c17.3-4.9 31.3-12.5 69.3-37.8 95.6-63.7 147.8-120 155.5-167.8 1.5-9.4.8-23.3-1.5-27.7-2.8-5.5-9.3-6.3-13.5-1.7-1.9 2-2.1 3-1.5 12.2.8 11.7-.6 20-5.5 32.1-12.5 31.3-48.2 69.7-102.5 110.4-24.6 18.4-72.6 50-86.5 57-21 10.5-45.8 11.9-69.6 4-7.1-2.4-17.5-8.2-37.8-21.2-86.7-55.4-143.4-108.1-160.5-149.2-6.1-14.8-7.4-29.7-3.7-42.1 1.7-5.5 7.5-15.8 9.1-15.9.5-.1 31 39.3 67.7 87.4 38.4 50.4 67.8 88.1 69.3 88.8 3.4 1.8 8.1.7 10.1-2.3 3.8-5.8 5.3-3.7-67.1-98.5-37.4-49-69.7-91.7-71.8-94.8-7.1-10.8-10.1-23.2-7.8-31.9 2.8-10.1 12.9-19.4 27.2-24.8 11-4.2 13.8-8 10.4-14.4-2.4-4.7-6.4-5.2-15.2-2.1" />
    <path d="M1442.2 1119.6c-1.6.8-4.2 5.8-4.2 8.3 0 3.3 4.1 6.7 11.9 9.6 14.3 5.4 24.4 14.7 27.2 24.8 2.3 8.7-.7 21.1-7.8 31.9-2.1 3.1-34.4 45.8-71.8 94.8s-68.3 90.2-68.6 91.4c-.9 3.4 1.6 8.4 4.7 9.6 6.6 2.6 3.8 5.8 77.2-90.3 37.8-49.6 70.3-92.3 72.1-95 1.8-2.6 4.5-7.5 6.1-11 11.1-23.7 6.2-46.4-13.1-61.3-11-8.5-28.5-15.1-33.7-12.8" />
  </>
);

const USER_STARFISH_PATHS = (
  <>
    <path d="M1245.3 1012.5c-9.6 2.7-18.6 10.3-22.3 18.9-1 2.2-8.2 31.5-16 65.1-7.8 33.5-15.2 63.2-16.4 66-4.4 9.6-14.7 17-25.3 18.1-2.6.3-33.1-1.9-67.8-4.9-45.6-4-64.4-5.3-68.1-4.7-11.5 1.9-22.3 10.8-26.4 21.8-1.7 4.6-2.1 7.4-1.8 14.2.4 10.1 2.8 15.8 9.3 22.3 2.7 2.6 23.9 16 57.6 36.2 58.9 35.3 63 38.4 66.4 48.5 1.1 3.2 1.9 8.2 1.8 12 0 6.2-1.1 9.1-24.3 64-25.5 60.4-28 66.8-28 73 0 16.4 14.6 32.4 31.5 34.5 6 .8 15.9-1.4 21-4.5 1.8-1.1 24.7-20.7 51.1-43.5 32.1-27.8 49.7-42.5 53.4-44.3 7.8-3.8 19.1-3.9 27 0 3.8 1.8 20.1 15.3 53.4 44.2 26.4 22.9 49.3 42.5 51.1 43.6 5.1 3.1 15 5.3 21 4.5 13.2-1.6 25.7-11.9 29.5-24.2 2.5-8.1 2.5-12.5.2-20-1.1-3.2-12.8-31.7-26.2-63.3-23.1-54.6-24.3-57.7-24.4-64 0-4 .7-8.6 1.8-12 3.5-10.2 7.7-13.2 66.5-48.5 33.5-20.1 55-33.6 57.6-36.2 6.4-6.3 8.8-12.2 9.3-22.3.3-6.9 0-9.6-1.8-14.2-4.1-11-14.9-20-26.4-21.8-3.7-.6-22.6.7-68.1 4.7-34.6 3-65.2 5.2-67.8 4.9-10.6-1.1-20.9-8.5-25.3-18.1-1.2-2.8-8.6-32.5-16.4-66-8.8-38.1-15.1-62.9-16.6-66.2-3.2-6.6-11.8-14.6-18.1-16.7-6.9-2.4-15.9-2.9-22-1.1m14.8 15.7c5.5 1.8 9 4.8 10.9 9.2 1 2.3 8.2 31.5 16 65.1 10.7 46.4 14.9 62.6 17.2 67.5 4.1 8.5 13.2 17.6 21.8 21.8 12.6 6.1 12.9 6.1 84.8-.1 67.9-5.8 68.7-5.8 74.2-1.5 8.1 6.3 9.6 20.3 2.8 27.5-1.1 1.2-26.5 16.9-56.5 35-41.7 25-56 34.1-60.4 38.4-13.1 12.7-17.9 33.3-11.6 50.4.8 2.2 12.2 29.2 25.2 60 21.3 50.2 23.8 56.6 23.9 61.7.1 4.8-.4 6.3-2.9 9.9-5.9 8.4-17.3 11-25.1 5.7-2.2-1.4-25.3-21.1-51.3-43.8-50.5-43.7-53.1-45.6-65.9-48.1-11.7-2.2-25.2.5-34.9 7.1-2.8 1.9-25.9 21.5-51.3 43.5s-47.6 40.9-49.3 42c-4.2 2.6-12 2.6-17.2-.1-2.2-1.2-5.3-4-7-6.3-2.5-3.6-3-5.1-2.9-9.9.1-5.1 2.6-11.5 23.9-61.7 13-30.8 24.4-57.8 25.2-60 6.3-17.1 1.5-37.7-11.6-50.4-4.4-4.3-18.7-13.4-60.4-38.5-30-18-55.5-33.8-56.6-35-6.7-7.1-5.2-21.1 2.9-27.4 5.5-4.3 6.3-4.3 74.2 1.5 71.9 6.2 72.2 6.2 84.8.1 8.6-4.2 17.7-13.3 21.8-21.8 2.3-4.9 6.5-21.1 17.2-67.5 7.8-33.6 15-62.8 16-65.1 3.4-8 13.5-12.2 22.1-9.2" />
    <path d="M1252 1066.7c-4.2 1.6-5 3.5-5 11.3 0 6.7.3 7.9 2.3 9.8 3.1 2.9 7.7 2.9 10.5-.1 1.9-2 2.2-3.5 2.2-9.9 0-5.9-.4-7.8-1.7-9.1-2.1-1.8-6.2-2.8-8.3-2m0 36c-4.2 1.6-5 3.5-5 11.3 0 6.7.3 7.9 2.3 9.8 3.1 2.9 7.7 2.9 10.5-.1 1.9-2 2.2-3.5 2.2-9.9 0-5.9-.4-7.8-1.7-9.1-2.1-1.8-6.2-2.8-8.3-2m0 36c-4.2 1.6-5 3.5-5 11.3 0 6.7.3 7.9 2.3 9.8 3.1 2.9 7.7 2.9 10.5-.1 1.9-2 2.2-3.5 2.2-9.9 0-5.9-.4-7.8-1.7-9.1-2.1-1.8-6.2-2.8-8.3-2m0 36c-4.2 1.6-5 3.5-5 11.3 0 6.7.3 7.9 2.3 9.8 3.1 2.9 7.7 2.9 10.5-.1 1.9-2 2.2-3.5 2.2-9.9 0-5.9-.4-7.8-1.7-9.1-2.1-1.8-6.2-2.8-8.3-2m-219.1 27.2c-3.3 3.3-3.5 5-1.4 9.1 1.5 2.9 3.3 3.7 12.2 5.5 7.6 1.5 13.3-6.6 8.6-12.4-1.7-2-10.4-5.1-14.6-5.1-1 0-3.2 1.3-4.8 2.9m430.6-1.4c-5.6 1.6-8.5 4.4-8.5 8.4.1 5 5 8.7 10.3 7.6 8.9-1.8 10.7-2.6 12.2-5.5 2.1-4.1 1.9-5.8-1.4-9.1-3.2-3.2-5.1-3.4-12.6-1.4m-394.7 7.7c-2.9 2.2-4 6.6-2.6 9.6 1.7 3.4 5.4 5.2 12.4 5.9 4.8.5 5.8.3 7.9-1.7 4.1-3.9 3.1-10-2.2-12.8-3.6-2-13.5-2.6-15.5-1m361.7-.7c-.5.2-2.2.6-3.8.9-6.6 1.5-9 9.1-4.2 13.6 2.1 2 3.1 2.2 7.9 1.7 6.9-.7 10.7-2.5 12.3-5.8 1.6-3.2.1-8.4-2.7-9.9-1.8-.9-7.3-1.2-9.5-.5m-180.9 7.6c-2.6 2-2.6 2.2-2.6 14.9 0 7.1-.4 13.1-1 13.5-.5.3-5.4-.6-10.9-2-13-3.3-16.4-3.3-19 .1-2.6 3.3-2.7 6.4-.1 9.7 1.6 2 4.3 3.1 13.5 5.3 6.3 1.5 11.5 3.1 11.5 3.4s-2.8 4.8-6.2 10c-7.9 12.1-8.2 17.4-1.1 20.1 4.6 1.7 7.8-.7 14.2-10.7 3.4-5.2 6.5-9.3 7-9 .5.4 3.5 4.6 6.5 9.5 6 9.5 9.3 11.9 13.9 10.2 7.1-2.7 6.8-8-1.1-20.1-3.4-5.2-6.2-9.7-6.2-10s5.2-1.9 11.5-3.4c9.2-2.2 11.9-3.3 13.5-5.3 2.6-3.3 2.5-6.4-.1-9.7-2.6-3.4-6-3.4-19-.1-5.5 1.4-10.4 2.3-10.9 2-.6-.4-1-6.4-1-13.5 0-12.7 0-12.9-2.6-14.9-1.5-1.2-3.7-2.1-4.9-2.1s-3.4.9-4.9 2.1m-144.3-.1c-4.6 1.9-5.8 9.2-2 12.7 1.2 1.2 4.9 2.7 8.5 3.4 5.9 1.1 6.5 1 9-.8 2-1.5 2.8-3 3-6 .4-4.9-1.6-6.9-8.9-8.9-6.1-1.6-6.6-1.6-9.6-.4m288.4.5c-6.9 1.9-8.9 4-8.5 8.8.2 3 1 4.5 3 6 2.5 1.8 3.1 1.9 9 .8 7.5-1.5 10.8-4.1 10.8-8.7 0-6.7-5.5-9.4-14.3-6.9m-255.1 8.8c-5.1 5.1-2.6 11.5 5.1 13.6 8.2 2.3 13.2 1.1 15.2-3.7 2.6-6.2-2-10.6-12.2-11.8-5.1-.6-5.8-.4-8.1 1.9m219.9-1.4c-7.5 1.8-10.6 6-8.4 11.3 2 4.8 7 6 15.2 3.7 7.7-2.1 10.2-8.5 5.2-13.4-2.5-2.6-6-3-12-1.6m-182.1 7.1c-1.2.5-2.9 1.9-3.8 3.2-3.9 5.6-.3 10.9 8.8 12.8 7 1.4 10.9.2 12.6-4.1 2.4-5.7-1-9.7-9.5-11.5-1.6-.3-3.7-.7-4.5-.9s-2.5 0-3.6.5m149.1.1c-6.8 1.5-9.3 3-10.5 6-1 2.3-1 3.5 0 5.8 1.7 4.3 5.6 5.5 12.6 4.1 9.5-2 13.1-7.9 8.2-13.4-2.9-3-5.2-3.6-10.3-2.5m-115.2 79.1c-6.9 7.9-8.4 13.7-4.3 17.8 3.3 3.3 8.2 2.7 11.9-1.5 4.6-5.2 6.3-9.2 5.6-12.6-1.3-5.8-9.3-8-13.2-3.7m78-.7c-4.8 3.3-3.7 9.5 2.8 17 4.6 5.2 11 4.8 13.4-.7 1.6-4.1.9-6.7-3.4-12.4-3-4-4.3-5-7.1-5.2-2-.1-4.5.4-5.7 1.3m-96.5 29.7c-2.8 2.2-7.8 11.1-7.8 13.8 0 4.6 6.1 8.7 10.5 7 3.2-1.2 9.5-10.7 9.5-14.3 0-5.7-7.8-9.9-12.2-6.5m115.7 1.3c-3.5 3.4-3.2 7.1 1.1 13.3 3.6 5.4 7 7.6 10.1 6.5 3.3-1.1 6.3-4.6 6.3-7.3s-5-11.6-7.8-13.8c-2.6-2-7.1-1.4-9.7 1.3m-135.7 29.5c-1.4 1-3.8 4.4-5.4 7.5-2.7 5.2-2.8 5.7-1.4 8.2 4.1 7.3 10.7 6.5 16.1-1.9 4.1-6.3 4.2-10.3.5-13.5-3.3-2.8-6.5-2.9-9.8-.3m155.6.3c-3.7 3.2-3.6 7.2.5 13.5 5.4 8.4 12 9.2 16.1 1.9 1.4-2.5 1.3-3-1.4-8.2-4.9-9.4-9.9-11.7-15.2-7.2m-174.3 29.3c-3.4 2.4-8.1 10.3-8.1 13.6 0 3.5 4 7.8 7.2 7.8q4.95 0 9.9-7.8c3.7-5.8 3.7-8.6 0-12.3-3.3-3.3-5.6-3.6-9-1.3m193.8 1.3c-3.7 3.7-3.7 6.5 0 12.3 5.1 8 10.1 9.9 14.6 5.3 3.3-3.2 3.2-7-.4-12.7-5.2-8.2-9.4-9.7-14.2-4.9m-214.1 29.3c-2.7 2.1-7.8 11-7.8 13.5 0 3.2 4.3 7.3 7.5 7.3 3.9 0 5.9-1.4 9.4-6.8 3.6-5.7 4-10.3 1.1-13.2-2.3-2.3-7.7-2.7-10.2-.8m233.2.8c-2.9 2.9-2.5 7.5 1.1 13.2 3.5 5.4 5.5 6.8 9.4 6.8 3.2 0 7.5-4.1 7.5-7.3 0-2.5-5.1-11.4-7.8-13.5-2.5-1.9-7.9-1.5-10.2.8" />
  </>
);

const USER_BUBBLES_PATHS = (
  <>
    <path d="M1236.1 1001c-21.8 5.3-42.1 22.9-50.6 43.8-11.2 27.6-5.1 59 15.5 80.1 12.4 12.6 27.4 20 45.3 22.3 32.5 4.1 64.8-15.2 77.4-46.2 7-17.5 6.9-38.6-.3-56.4-6.4-15.7-20.2-30.4-35.6-37.9-5.1-2.5-12.3-5.3-15.9-6.1-8.9-2.2-26.2-2-35.8.4m31.2 20.5c26.9 7 44.3 33.4 39.7 60.4-1.7 10.3-7.5 21.5-15 28.9-10.6 10.4-22.3 15.2-37.5 15.2-15.3 0-26.9-4.8-37.5-15.3-7.6-7.6-13.3-18.5-15-28.8-4.5-26.8 12.6-53.2 39.3-60.4 6.9-1.8 18.9-1.9 26 0" />
    <path d="M1240.3 1033c-10.8 3.8-19.3 11.7-24.7 23-2.6 5.5-3.1 7.6-3.1 14.2 0 7.1.2 8 2.8 10.5 2.2 2.2 3.7 2.8 7.3 2.8 3.9 0 5-.5 7.5-3.3 2-2.2 2.9-4.3 2.9-6.6 0-7.2 4.2-14.7 10.5-18.6 1.9-1.2 6.3-2.5 9.7-3 5.2-.7 6.8-1.5 9.1-4q4.65-5.25 1.2-12c-.8-1.6-2.4-3.4-3.4-4-3.1-1.6-14.1-1-19.8 1m-169.7 52.5c-17.7 4.5-32.7 19.2-38 37.4-1.8 6.2-2.1 20.3-.5 27.1 2 8.8 6.9 17.2 14.3 24.6 11.1 11 21.5 15.3 37.7 15.4 14.7 0 27-5.1 37.6-15.6 23.7-23.8 19.1-63.9-9.6-82.3-11-7.1-28.5-9.9-41.5-6.6m26.3 22.6c6 2.5 13.4 10.1 16.4 16.7 1.5 3.4 2.1 6.8 2.1 12.3.1 6.8-.3 8.3-3.4 14.5-4.1 7.9-10.6 13.5-18.4 15.9-24.7 7.4-47.6-15.2-40.2-39.7 4.1-13.9 18-23.5 32.3-22.4 3.4.3 8.5 1.5 11.2 2.7m307.6 61.5c-17.5 2.7-29.6 7.1-42.1 15.3-19.8 13.1-33.1 30.9-40.1 53.8-2.4 8-2.7 10.3-2.7 25.8-.1 18.8.9 24.4 6.9 38.7 11.1 26.2 35.9 47.5 64 54.9 12.1 3.1 30.4 3.6 42.5 1.1 32.9-6.8 59.8-29.5 71.4-60.2 3.4-9.3 6.6-25.2 6.6-33.5 0-12.6-4.5-30.5-11-43.5-15.6-31.1-46.9-51.2-82-52.5-5.8-.2-11.8-.1-13.5.1m27.4 23c3.6.9 10.8 3.6 16 6.1 8.1 3.9 10.7 5.8 18.5 13.7 5 5 10.6 11.7 12.5 14.8 11.4 19.5 13.2 44.8 4.8 65.8-5.6 13.7-15.9 26.3-28.2 34.5-13.8 9.1-33.6 13.8-49.4 11.7-37.6-5-64.1-33.4-65.8-70.7-1.1-22.7 6.7-41.8 23.5-57.7 9.7-9.1 19.3-14.4 33.7-18.3 7-1.9 26.3-1.9 34.4.1" />
    <path d="M1410.4 1201.9c-5.6 2.4-7.9 9.4-4.9 15.1 2 3.8 4 4.8 11.1 5.5 7.5.8 16.7 4 22 7.6 10 6.9 17 18.6 18.1 30.5.7 8.3 2.3 11.8 6.4 14 9.2 4.7 17.4-4.9 15.4-17.9-3.7-24.1-23-46.2-46.3-53.1-6.7-1.9-19-2.9-21.8-1.7m-288.8 32.1c-50.8 6.4-93.4 38.6-112.7 85.2-1.7 4-4.4 12.5-6.1 18.8-2.7 10-3.1 13.7-3.5 28.6-.6 20.3.9 32.4 6.3 48.3 16.8 50.2 57.8 84.9 111.1 94 15.3 2.6 24.9 2.6 40 .1 20.3-3.4 34.9-8.4 49.7-17.1 34.6-20.3 58.2-53.2 66.8-93.2 3.1-14.6 3-38.9-.1-53.7-2.8-13.3-6.2-23.2-11.7-34.3-19.1-38.9-54.9-66.3-97.3-74.8-11.1-2.2-32.5-3.2-42.5-1.9m33.9 22.1c39 5.2 76.1 34.7 90.5 72.2 6.5 16.8 7.5 22.3 7.4 43.7 0 17.9-.2 20.3-2.7 29.3-3 11.2-10.4 27.4-16.7 36.8-2.4 3.4-7.7 9.8-11.9 14.2-45.8 48.2-120.8 49.1-167.6 2.2-54.8-54.7-42.8-144.8 24.5-184.5 21.7-12.8 48.2-17.6 76.5-13.9" />
    <path d="M1216.9 1373.5c-3 1.6-4.5 4.7-5.8 12-3.1 16.8-12.8 33.2-26.1 44-11.1 9.1-29.4 16.5-40.9 16.5-11.6.1-17.1 3.7-17.1 11.4 0 3.4.6 4.8 2.9 7 3.7 3.5 8.3 4.2 19.6 2.7 33.6-4.5 61.1-24.7 75.6-55.6 3.9-8.4 7.9-22.5 7.9-28.2 0-9-8.3-14-16.1-9.8" />
  </>
);

export function UserShellIcon({ className = 'w-7 h-7 text-[#0c2944]', style }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="985 985 540 540"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {USER_SHELL_PATHS}
    </svg>
  );
}

export function UserStarfishIcon({ className = 'w-7 h-7 text-[#0c2944]', style }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="985 985 540 540"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {USER_STARFISH_PATHS}
    </svg>
  );
}

export function UserBubblesIcon({ className = 'w-7 h-7 text-[#0c2944]', style }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="985 985 540 540"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {USER_BUBBLES_PATHS}
    </svg>
  );
}

// Esquina botánica marina delicada (estilo original más fino y mono, con tallo continuo sin huecos)
export function InkSeagrassCorner({ className = 'w-16 h-16' }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Delicate sage watercolor leaf washes */}
      <path d="M16 56 C8 48 9 38 15 32 C19 40 20 48 16 56 Z" fill="#b7d9be" fillOpacity="0.72" />
      <path d="M18 32 C22 22 30 16 38 14 C34 22 26 28 18 32 Z" fill="#b7d9be" fillOpacity="0.68" />
      <path d="M38 15 C46 9 58 8 68 12 C58 17 48 18 38 15 Z" fill="#b7d9be" fillOpacity="0.68" />
      <path d="M14 78 C8 70 8 62 13 56 C17 64 17 72 14 78 Z" fill="#b7d9be" fillOpacity="0.6" />
      <path d="M62 14 C70 9 78 10 86 15 C78 19 69 18 62 14 Z" fill="#b7d9be" fillOpacity="0.58" />

      {/* Continuous graceful ink seagrass main stem (zero dashed gaps) */}
      <path
        d="M14 88 C11 66 13 42 18 22 C21 14 29 12 44 12 C60 12 74 11 88 15"
        stroke="#0c2944"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      {/* Delicate organic leaf outlines */}
      <path
        d="M15 58 C9 49 9 39 16 31 C19 39 19 49 15 58 Z"
        stroke="#0c2944"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 34 C21 23 29 17 39 14 C34 22 26 29 17 34 Z"
        stroke="#0c2944"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M39 14 C48 8 59 8 69 12 C59 17 49 17 39 14 Z"
        stroke="#0c2944"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 79 C8 71 8 62 14 55 C17 63 17 71 13 79 Z"
        stroke="#0c2944"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M64 13 C72 8 80 10 87 15 C79 18 71 17 64 13 Z"
        stroke="#0c2944"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Marco de esquinas delicadas estilo original acompañadas por los SVG de burbujas, concha y estrella de mar
export function InvitationBotanicalFrame({
  edges = 'all',
  className = '',
}: {
  edges?: 'all' | 'sides-bottom';
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* TOP CORNERS: Delicate original seagrass corners + user bubbles & starfish */}
      {edges === 'all' && (
        <>
          <InkSeagrassCorner className="absolute top-1 left-1 w-16 h-16 sm:w-20 sm:h-20" />
          <UserBubblesIcon className="absolute top-6 left-7 sm:top-7 sm:left-9 w-6 h-6 sm:w-7 sm:h-7 text-[#0c2944]/75" />

          <InkSeagrassCorner className="absolute top-1 right-1 w-16 h-16 sm:w-20 sm:h-20 -scale-x-100" />
          <UserStarfishIcon className="absolute top-6 right-7 sm:top-7 sm:right-9 w-5 h-5 sm:w-6 sm:h-6 text-[#0c2944]/70 rotate-12" />
        </>
      )}

      {/* BOTTOM CORNERS: Delicate original seagrass corners + user shell & starfish/bubbles */}
      <InkSeagrassCorner className="absolute bottom-1 left-1 w-16 h-16 sm:w-20 sm:h-20 -scale-y-100" />
      <UserShellIcon className="absolute bottom-4 left-8 sm:bottom-5 sm:left-10 w-6 h-6 sm:w-7 sm:h-7 text-[#0c2944]/80 -rotate-12" />

      <InkSeagrassCorner className="absolute bottom-1 right-1 w-16 h-16 sm:w-20 sm:h-20 rotate-180" />
      <UserStarfishIcon className="absolute bottom-4 right-8 sm:bottom-5 sm:right-10 w-6 h-6 sm:w-7 sm:h-7 text-[#0c2944]/80 rotate-12" />
      <UserBubblesIcon className="absolute bottom-12 right-5 sm:bottom-14 sm:right-6 w-4 h-4 sm:w-5 sm:h-5 text-[#0c2944]/60" />
    </div>
  );
}

// Ornamento horizontal ilustrado a tinta con ramitas de posidonia y los SVG de concha y burbujas
export function InkMarineDivider({
  className = 'w-56 h-9',
  variant = 'light',
}: {
  className?: string;
  variant?: 'light' | 'dark';
}) {
  const ink = variant === 'light' ? '#0c2944' : '#e2f1fc';
  const leaf = variant === 'light' ? '#b7d9be' : '#6aa688';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 260 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left sage watercolor leaves */}
      <path d="M24 22 C36 14 48 13 58 19 C48 24 36 25 24 22 Z" fill={leaf} fillOpacity="0.65" />
      <path d="M58 21 C69 13 82 14 92 20 C81 25 69 25 58 21 Z" fill={leaf} fillOpacity="0.6" />
      {/* Right sage watercolor leaves */}
      <path d="M236 22 C224 14 212 13 202 19 C212 24 224 25 236 22 Z" fill={leaf} fillOpacity="0.65" />
      <path d="M202 21 C191 13 178 14 168 20 C179 25 191 25 202 21 Z" fill={leaf} fillOpacity="0.6" />

      {/* Left continuous ink botanical sprig */}
      <path
        d="M12 24 C42 20 74 20 100 22"
        stroke={ink}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path d="M26 22 C37 14 49 14 58 19" stroke={ink} strokeWidth="1.15" strokeLinecap="round" />
      <path d="M60 21 C71 14 83 14 92 20" stroke={ink} strokeWidth="1.15" strokeLinecap="round" />

      {/* Right continuous ink botanical sprig */}
      <path
        d="M248 24 C218 20 186 20 160 22"
        stroke={ink}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path d="M234 22 C223 14 211 14 202 19" stroke={ink} strokeWidth="1.15" strokeLinecap="round" />
      <path d="M200 21 C189 14 177 14 168 20" stroke={ink} strokeWidth="1.15" strokeLinecap="round" />

      {/* Center exact user Shell SVG */}
      <svg x="116" y="6" width="28" height="28" viewBox="985 985 540 540" fill={ink}>
        {USER_SHELL_PATHS}
      </svg>

      {/* Delicate exact user Bubbles SVG flanking the shell */}
      <svg x="98" y="9" width="14" height="14" viewBox="985 985 540 540" fill={ink} opacity="0.72">
        {USER_BUBBLES_PATHS}
      </svg>
      <svg x="148" y="9" width="14" height="14" viewBox="985 985 540 540" fill={ink} opacity="0.72">
        {USER_BUBBLES_PATHS}
      </svg>
    </svg>
  );
}

// Esquina náutica clásica conservada por compatibilidad
export function NauticalCorner({ className = 'w-6 h-6 text-[#fde68a]' }: MarineSvgProps) {
  return <InkSeagrassCorner className={className} />;
}

// Sello circular de boda marinera con monograma B y J en caligrafía de la invitación
export function MonogramSeal({
  className = 'w-16 h-16',
  variant = 'dark',
}: {
  className?: string;
  variant?: 'light' | 'dark';
}) {
  const ringColor = variant === 'light' ? '#0c2944' : '#e0f0fc';
  const fillBg = variant === 'light' ? '#ffffff' : '#0b2742';
  const textColor = variant === 'light' ? '#0c2944' : '#ffffff';
  const leafFill = variant === 'light' ? '#b7d9be' : '#7ea988';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 88 88"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="44" cy="44" r="41" fill={fillBg} stroke={ringColor} strokeWidth="1.8" />
      <circle cx="44" cy="44" r="35" stroke={ringColor} strokeWidth="1" strokeDasharray="4 3" opacity="0.7" />
      {/* Subtle watercolor sage leaves framing bottom arc */}
      <path d="M22 62 C28 67 36 69 44 69 C52 69 60 67 66 62" stroke={leafFill} strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      {/* Calligraphy initials matching the invitation */}
      <text
        x="44"
        y="50"
        textAnchor="middle"
        fill={textColor}
        fontFamily="'Dancing Script', Georgia, serif"
        fontWeight="700"
        fontSize="26"
      >
        B y J
      </text>
      {/* Delicate ink bubble accent */}
      <circle cx="44" cy="14" r="2.4" stroke={ringColor} strokeWidth="1.2" opacity="0.8" />
    </svg>
  );
}

// Escena panorámica del Cabo y Faro de Mazarrón sobre la bahía turquesa
export function MazarronBayScene({ className = 'w-full max-w-2xl h-auto' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 210"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Crisp golden coastal sunset sun disk (no blur blobs) */}
      <circle cx="320" cy="128" r="56" fill="#fef08a" fillOpacity="0.65" />
      <circle cx="320" cy="128" r="42" fill="#fde047" fillOpacity="0.55" />

      {/* Crisp geometric lighthouse light beams sweeping over the bay */}
      <polygon points="320,42 36,6 36,78" fill="#fef08a" fillOpacity="0.34" />
      <polygon points="320,42 604,6 604,78" fill="#fef08a" fillOpacity="0.34" />

      {/* Distant coastal hills of the Bahía de Mazarrón */}
      <path
        d="M0,164 Q95,126 196,154 Q260,166 320,164 Q410,136 520,148 Q585,154 640,142 L640,178 L0,178 Z"
        fill="#0d6980"
        fillOpacity="0.28"
      />

      {/* Mediterranean seagulls gliding in pairs */}
      <path
        d="M114 54 Q121 44 128 54 Q135 44 142 54"
        stroke="#021526"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M150 68 Q155 61 160 68 Q165 61 170 68"
        stroke="#021526"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M476 46 Q483 37 490 46 Q497 37 504 46"
        stroke="#021526"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M518 62 Q523 56 528 62 Q533 56 538 62"
        stroke="#021526"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.58"
      />

      {/* Tiny Mediterranean sailboat on the left bay */}
      <g transform="translate(86, 128)">
        <path d="M18 0 L18 28 L32 28 Z" fill="#ffffff" stroke="#021526" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M15 6 L15 28 L4 28 Z" fill="#fef08a" stroke="#021526" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M0 30 L38 30 L32 37 L6 37 Z" fill="#021526" />
      </g>

      {/* Tiny fishing boat / sailboat on the right bay */}
      <g transform="translate(508, 134)">
        <path d="M14 4 L14 24 L25 24 Z" fill="#ffffff" stroke="#021526" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M11 9 L11 24 L3 24 Z" fill="#e0f2fe" stroke="#021526" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M0 26 L30 26 L25 32 L5 32 Z" fill="#06324f" />
      </g>

      {/* Rocky headland cliff supporting the Faro de Mazarrón */}
      <path
        d="M214,178 Q242,146 286,144 L368,144 Q404,150 432,178 Z"
        fill="#052a42"
      />
      <path
        d="M236,178 Q266,154 300,154 L366,154 Q392,160 412,178 Z"
        fill="#083d5e"
      />

      {/* Keeper house of the Faro de Mazarrón */}
      <path
        d="M342,146 L342,118 L384,118 L384,146 Z"
        fill="#ffffff"
        stroke="#021526"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M338,118 L363,104 L388,118 Z"
        fill="#021526"
        stroke="#021526"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="357" y="126" width="11" height="11" rx="1.5" fill="#fde047" stroke="#021526" strokeWidth="1.5" />

      {/* Main Faro de Mazarrón Tower */}
      <line x1="320" y1="12" x2="320" y2="21" stroke="#021526" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M304 33 C304 22, 336 22, 336 33 Z" fill="#021526" stroke="#021526" strokeWidth="2" />
      <rect x="307" y="33" width="26" height="19" fill="#fde047" stroke="#021526" strokeWidth="2" />
      <line x1="315" y1="33" x2="315" y2="52" stroke="#021526" strokeWidth="1.8" />
      <line x1="325" y1="33" x2="325" y2="52" stroke="#021526" strokeWidth="1.8" />
      <rect x="299" y="52" width="42" height="6" rx="2" fill="#021526" />

      <path
        d="M305 58 L335 58 L345 146 L295 146 Z"
        fill="#ffffff"
        stroke="#021526"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Maritime navy & terracotta lighthouse bands */}
      <path d="M303 77 L337 77 L339 94 L301 94 Z" fill="#0b4f6c" />
      <path d="M299 112 L341 112 L343 129 L297 129 Z" fill="#0b4f6c" />
      <path d="M316 73 L316 65 C316 62, 324 62, 324 65 L324 73 Z" fill="#021526" />
      <path d="M316 108 L316 100 C316 97, 324 97, 324 100 L324 108 Z" fill="#021526" />
      <path d="M313 146 L313 133 C313 128, 327 128, 327 133 L327 146 Z" fill="#021526" />

      {/* Shimmering sea horizon lines */}
      <path
        d="M24 182 Q76 173 128 182 T232 182 T336 182 T440 182 T544 182 T618 182"
        stroke="#021526"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M68 195 Q120 188 172 195 T276 195 T380 195 T484 195 T572 195"
        stroke="#021526"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

// Fondo marino panorámico del Mediterráneo en estilo acuarela y tinta fina (algas variadas con vaivén suave, corales orgánicos, conchas, estrellas y burbujas)
export function MediterraneanSeabed({ className = 'w-full h-44 sm:h-52 md:h-60' }: { className?: string }) {
  const uid = useId();
  const ridgeBackId = `${uid}-ridge-back`;
  const ridgeMidId = `${uid}-ridge-mid`;
  const kelpEmeraldId = `${uid}-kelp-emerald`;
  const algaeMintId = `${uid}-algae-mint`;
  const algaeOliveId = `${uid}-algae-olive`;
  const algaeTealId = `${uid}-algae-teal`;
  const coralTerracottaId = `${uid}-coral-terracotta`;
  const coralApricotId = `${uid}-coral-apricot`;
  const coralSeaBlueId = `${uid}-coral-seablue`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 280"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Soft watercolor gradients matching the invitation's sunset & coastal palette */}
        <linearGradient id={ridgeBackId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e3152" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#041527" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={ridgeMidId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#08223b" />
          <stop offset="100%" stopColor="#020c18" />
        </linearGradient>
        <linearGradient id={kelpEmeraldId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ed3b5" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#3c8a79" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#123d46" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={algaeMintId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bce6cc" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#6eb498" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#1f5a5c" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={algaeOliveId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b2d9a8" stopOpacity="0.86" />
          <stop offset="58%" stopColor="#5c9678" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#194446" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={algaeTealId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7cd1ca" stopOpacity="0.86" />
          <stop offset="60%" stopColor="#2e7b85" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0e3447" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={coralTerracottaId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eba28a" stopOpacity="0.94" />
          <stop offset="58%" stopColor="#c76956" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#7a3532" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={coralApricotId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5caa0" stopOpacity="0.94" />
          <stop offset="60%" stopColor="#d18b55" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#7a482c" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={coralSeaBlueId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a4d4ee" stopOpacity="0.88" />
          <stop offset="60%" stopColor="#4c8cb0" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#194466" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* LAYER 1: Distant rolling Mediterranean seabed dunes spanning edge-to-edge */}
      <path
        d="M0,206 Q130,164 270,188 Q430,214 590,178 Q750,148 910,186 Q1090,222 1260,176 Q1365,152 1440,174 L1440,280 L0,280 Z"
        fill={`url(#${ridgeBackId})`}
      />
      <path
        d="M0,206 Q130,164 270,188 Q430,214 590,178 Q750,148 910,186 Q1090,222 1260,176 Q1365,152 1440,174"
        stroke="#9ccae8"
        strokeOpacity="0.2"
        strokeWidth="1.2"
      />

      {/* LAYER 2: Varied Cute Swaying Back Seaweeds (distinct botanical species, each moving gently in the current) */}

      {/* 2A. Far-Left Undulating Ruffled Ribbon Kelp (Laminaria) */}
      <g className="seaweed-sway-a" style={{ animationDelay: '-0.6s' }}>
        <path
          d="M44,264 C30,236 46,208 32,178 C20,152 44,122 38,90 C36,78 52,72 56,86 C64,114 48,144 62,174 C74,202 56,232 66,264 Z"
          fill={`url(#${kelpEmeraldId})`}
          stroke="#d4f4e4"
          strokeOpacity="0.34"
          strokeWidth="1.1"
        />
        <path
          d="M52,258 C44,226 56,196 46,164 C38,136 52,110 47,84"
          stroke="#dcf7ea"
          strokeOpacity="0.36"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>

      {/* 2B. Left-Mid Feathery Sea-Fern Frond (Caulerpa) */}
      <g className="seaweed-sway-b" style={{ animationDelay: '-1.8s' }}>
        <path
          d="M326,262 C320,222 332,176 356,130"
          stroke="#7bc7ab"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <g fill={`url(#${algaeMintId})`} stroke="#def8eb" strokeOpacity="0.32" strokeWidth="0.9">
          <ellipse cx="316" cy="230" rx="11" ry="5" transform="rotate(-28 316 230)" />
          <ellipse cx="337" cy="222" rx="11" ry="5" transform="rotate(24 337 222)" />
          <ellipse cx="319" cy="204" rx="11.5" ry="5" transform="rotate(-32 319 204)" />
          <ellipse cx="341" cy="196" rx="11" ry="4.8" transform="rotate(20 341 196)" />
          <ellipse cx="326" cy="178" rx="10.5" ry="4.6" transform="rotate(-34 326 178)" />
          <ellipse cx="347" cy="170" rx="10" ry="4.5" transform="rotate(18 347 170)" />
          <ellipse cx="336" cy="153" rx="9" ry="4.2" transform="rotate(-32 336 153)" />
          <ellipse cx="354" cy="147" rx="8.5" ry="4" transform="rotate(16 354 147)" />
          <ellipse cx="354" cy="129" rx="6.5" ry="3.8" transform="rotate(-14 354 129)" />
        </g>
      </g>

      {/* 2C. Center-Left Leafy Seagrass Sprig (matching the invitation's plump sage leaves!) */}
      <g className="seaweed-sway-c" style={{ animationDelay: '-2.4s' }}>
        <path
          d="M574,262 C568,224 576,184 596,144"
          stroke="#88cfa8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g fill={`url(#${algaeOliveId})`} stroke="#e2f7e8" strokeOpacity="0.34" strokeWidth="0.95">
          <path d="M572,232 C554,224 548,208 558,198 C568,208 574,220 572,232 Z" />
          <path d="M575,212 C594,204 602,190 594,178 C582,186 576,198 575,212 Z" />
          <path d="M580,188 C564,178 560,164 570,154 C578,164 582,176 580,188 Z" />
          <path d="M588,166 C604,158 610,146 602,136 C592,144 588,154 588,166 Z" />
          <path d="M594,148 C590,136 594,124 602,120 C606,130 602,142 594,148 Z" />
        </g>
      </g>

      {/* 2D. Center-Right Cute Bubble-Berry Seaweed (Cystoseira with glowing sea-pearls) */}
      <g className="seaweed-sway-d" style={{ animationDelay: '-1.1s' }}>
        <path
          d="M826,262 C820,224 826,186 842,146 M824,218 C808,198 798,180 794,160 M828,194 C846,178 860,164 870,148"
          stroke="#6ac4bc"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g fill="#b9f0e2" stroke="#e4fff8" strokeOpacity="0.55" strokeWidth="0.9">
          <circle cx="804" cy="186" r="4.8" />
          <circle cx="793" cy="160" r="4.2" />
          <circle cx="826" cy="174" r="5" />
          <circle cx="842" cy="145" r="4.4" />
          <circle cx="854" cy="168" r="4.8" />
          <circle cx="870" cy="148" r="4" />
          <circle cx="814" cy="204" r="3.6" />
          <circle cx="838" cy="196" r="3.8" />
        </g>
      </g>

      {/* 2E. Right-Mid Undulating Sea-Teal Kelp Ribbon */}
      <g className="seaweed-sway-a" style={{ animationDelay: '-3.1s' }}>
        <path
          d="M1076,262 C1066,236 1084,210 1072,182 C1062,158 1084,132 1082,108 C1082,96 1096,94 1100,108 C1106,132 1090,158 1102,184 C1112,208 1094,234 1100,262 Z"
          fill={`url(#${algaeTealId})`}
          stroke="#d0f5f2"
          strokeOpacity="0.34"
          strokeWidth="1.05"
        />
        <path
          d="M1086,254 C1080,224 1092,196 1084,168 C1078,144 1092,122 1090,104"
          stroke="#d8faf7"
          strokeOpacity="0.36"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
      </g>

      {/* 2F. Far-Right Feathery Sea-Fern & Ruffled Kelp Duo */}
      <g className="seaweed-sway-b" style={{ animationDelay: '-0.9s' }}>
        <path
          d="M1334,264 C1324,230 1344,196 1332,162 C1322,134 1346,102 1344,78 C1344,66 1358,66 1362,80 C1368,108 1352,138 1364,168 C1374,198 1354,230 1360,264 Z"
          fill={`url(#${kelpEmeraldId})`}
          stroke="#d4f4e4"
          strokeOpacity="0.34"
          strokeWidth="1.1"
        />
        <path
          d="M1396,264 C1392,224 1404,178 1424,132"
          stroke="#89d3b8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g fill={`url(#${algaeMintId})`} stroke="#def8eb" strokeOpacity="0.32" strokeWidth="0.9">
          <ellipse cx="1386" cy="228" rx="10" ry="4.6" transform="rotate(-28 1386 228)" />
          <ellipse cx="1406" cy="220" rx="10" ry="4.6" transform="rotate(24 1406 220)" />
          <ellipse cx="1390" cy="200" rx="10.5" ry="4.6" transform="rotate(-30 1390 200)" />
          <ellipse cx="1412" cy="192" rx="10" ry="4.4" transform="rotate(20 1412 192)" />
          <ellipse cx="1398" cy="172" rx="9.5" ry="4.2" transform="rotate(-30 1398 172)" />
          <ellipse cx="1418" cy="164" rx="9" ry="4" transform="rotate(18 1418 164)" />
          <ellipse cx="1414" cy="144" rx="8" ry="3.8" transform="rotate(-24 1414 144)" />
        </g>
      </g>

      {/* LAYER 3: Sculpted Organic Watercolor & Fine-Ink Mediterranean Corals (zero stick-figures!) */}

      {/* 3A. Left Reef: Organic Sculpted Mediterranean Red Gorgonian Coral */}
      <g transform="translate(154, 108)">
        <path
          d="M72 146 C68 120 62 96 46 78 C36 66 20 60 12 48 C6 39 14 30 22 36 C30 42 36 52 44 60 C40 46 34 30 28 16 C24 6 35 0 42 10 C49 24 52 44 58 62 C64 42 68 20 74 4 C79 -4 90 2 88 14 C84 34 78 54 78 72 C90 56 106 38 122 28 C132 22 140 32 130 42 C116 56 98 74 90 92 C104 82 120 72 136 70 C146 69 148 80 138 86 C122 96 100 108 90 146 Z"
          fill={`url(#${coralTerracottaId})`}
          stroke="#fde8dc"
          strokeOpacity="0.42"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Delicate organic watercolor veins & fine-ink polyp speckles */}
        <path
          d="M78 134 C76 104 72 78 60 54 M78 118 C82 90 94 68 118 44 M64 84 C48 68 34 56 20 42 M82 104 C98 94 114 86 132 78"
          stroke="#fff2ea"
          strokeOpacity="0.34"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="38" cy="14" r="2.2" fill="#ffe6d9" opacity="0.65" />
        <circle cx="81" cy="12" r="2.4" fill="#ffe6d9" opacity="0.65" />
        <circle cx="126" cy="36" r="2.2" fill="#ffe6d9" opacity="0.6" />
        <circle cx="18" cy="40" r="2" fill="#ffe6d9" opacity="0.55" />
        <circle cx="136" cy="76" r="2" fill="#ffe6d9" opacity="0.55" />
      </g>

      {/* 3B. Center-Left Reef: Soft Apricot Sea Fan & Cushion Coral */}
      <g transform="translate(426, 134)">
        {/* Rounded sculpted cushion coral base */}
        <path
          d="M12 118 C10 92 28 74 54 76 C68 62 96 62 112 78 C134 78 150 96 146 118 Z"
          fill={`url(#${coralApricotId})`}
          fillOpacity="0.86"
          stroke="#fff3e3"
          strokeOpacity="0.38"
          strokeWidth="1.15"
        />
        {/* Delicate scalloped organic ridges inside cushion coral */}
        <path
          d="M30 106 C38 92 54 90 64 102 C74 88 94 88 106 100 C116 92 130 96 136 108"
          stroke="#fff5e6"
          strokeOpacity="0.38"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Graceful apricot sea fan emerging softly behind the cushion */}
        <path
          d="M78 78 C72 58 58 40 44 26 C38 20 46 12 54 20 C64 30 72 44 78 58 C82 40 84 20 90 8 C94 0 104 6 100 18 C96 34 92 50 92 64 C104 48 118 36 130 30 C138 26 142 36 134 44 C120 56 104 68 96 82 Z"
          fill={`url(#${coralApricotId})`}
          stroke="#fff2e0"
          strokeOpacity="0.4"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
      </g>

      {/* 3C. Center Reef: Delicate Cerulean-Sage Branching Coral & Soft Anemone */}
      <g transform="translate(658, 128)">
        <path
          d="M66 126 C62 98 48 76 32 58 C24 48 34 38 44 48 C54 58 60 72 66 84 C68 62 72 38 80 18 C84 8 96 12 92 26 C88 46 84 66 84 82 C96 66 112 52 126 44 C136 38 142 48 132 58 C118 72 102 88 94 126 Z"
          fill={`url(#${coralSeaBlueId})`}
          stroke="#e5f4fc"
          strokeOpacity="0.45"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M78 118 C78 88 80 58 86 24 M74 96 C60 78 48 64 38 50 M84 94 C98 78 114 66 128 52"
          stroke="#e8f6ff"
          strokeOpacity="0.36"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>

      {/* 3D. Center-Right Reef: Lush Terracotta-Rose Sea Anemone & Coral Fronds */}
      <g transform="translate(908, 138)">
        <path
          d="M52 118 C46 92 32 70 18 54 C12 46 22 38 30 46 C40 56 48 72 54 84 C54 62 56 38 62 20 C66 10 78 14 76 26 C74 46 70 66 72 82 C84 64 98 46 112 36 C122 28 128 38 120 48 C108 64 94 82 88 118 Z"
          fill={`url(#${coralTerracottaId})`}
          fillOpacity="0.88"
          stroke="#ffe9df"
          strokeOpacity="0.4"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        {/* Soft scalloped sea anemone base */}
        <path
          d="M22 118 C24 98 44 86 72 88 C100 86 120 98 122 118 Z"
          fill="#8c3f41"
          fillOpacity="0.85"
          stroke="#f8cfc2"
          strokeOpacity="0.3"
          strokeWidth="1.1"
        />
      </g>

      {/* 3E. Right Reef: Tall Sculpted Golden-Apricot Mediterranean Gorgonian */}
      <g transform="translate(1134, 102)">
        <path
          d="M76 152 C72 122 60 96 42 74 C30 60 16 54 10 42 C6 32 16 26 24 34 C34 44 44 58 54 70 C50 48 48 26 46 10 C45 0 58 -2 62 10 C66 28 68 50 72 68 C80 46 88 22 98 6 C104 -4 114 4 110 16 C104 36 94 58 92 78 C106 62 124 46 140 38 C150 34 156 44 146 54 C130 68 112 86 102 104 C116 96 132 90 144 90 C154 90 154 102 144 106 C128 114 106 124 96 152 Z"
          fill={`url(#${coralApricotId})`}
          stroke="#fff3e2"
          strokeOpacity="0.42"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M84 142 C82 108 86 74 104 16 M78 116 C64 88 58 54 54 16 M70 98 C52 78 36 60 20 42 M92 112 C110 92 126 70 142 46"
          stroke="#fff6ea"
          strokeOpacity="0.34"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="54" cy="12" r="2.2" fill="#fff0dc" opacity="0.68" />
        <circle cx="104" cy="14" r="2.4" fill="#fff0dc" opacity="0.68" />
        <circle cx="142" cy="46" r="2.2" fill="#fff0dc" opacity="0.6" />
        <circle cx="18" cy="40" r="2" fill="#fff0dc" opacity="0.58" />
      </g>

      {/* LAYER 4: Front Cute Varied Botanical Seaweeds with Gentle Staggered Underwater Sway */}

      {/* 4A. Far-Left Leafy Seagrass Sprig + Whimsical Curly Tendril */}
      <g className="seaweed-sway-c" style={{ animationDelay: '-1.4s' }}>
        <path
          d="M14,272 C10,240 16,204 28,170"
          stroke="#98d9bc"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g fill={`url(#${algaeMintId})`} stroke="#e2faee" strokeOpacity="0.38" strokeWidth="0.9">
          <path d="M13,242 C-2,234 -4,218 6,210 C14,220 16,232 13,242 Z" />
          <path d="M16,222 C32,214 38,200 30,188 C20,198 16,210 16,222 Z" />
          <path d="M21,196 C10,186 10,172 20,164 C26,174 26,186 21,196 Z" />
        </g>
      </g>

      {/* 4B. Left Cute Leafy Invitation-Style Sprig beside the Red Gorgonian */}
      <g className="seaweed-sway-b" style={{ animationDelay: '-2.6s' }}>
        <path
          d="M104,270 C98,236 106,196 122,156"
          stroke="#91d5b5"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <g fill={`url(#${algaeMintId})`} stroke="#e3faee" strokeOpacity="0.4" strokeWidth="0.95">
          <path d="M102,240 C86,232 82,216 92,206 C100,216 104,228 102,240 Z" />
          <path d="M106,220 C124,212 130,196 122,184 C112,194 106,206 106,220 Z" />
          <path d="M110,196 C94,186 92,170 102,160 C110,170 112,184 110,196 Z" />
          <path d="M116,174 C132,166 136,154 128,144 C118,152 116,162 116,174 Z" />
          <circle cx="123" cy="148" r="3.6" fill="#ccf5e3" />
        </g>
      </g>

      {/* 4C. Left-Mid Cute Bubble-Berry Twig (Cystoseira) */}
      <g className="seaweed-sway-d" style={{ animationDelay: '-0.4s' }}>
        <path
          d="M278,270 C274,238 280,204 294,168 M277,228 C264,212 256,196 254,180 M282,208 C298,194 308,180 314,166"
          stroke="#75cfc3"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <g fill="#c2f5e6" stroke="#e9fff9" strokeOpacity="0.55" strokeWidth="0.85">
          <circle cx="262" cy="200" r="4.2" />
          <circle cx="254" cy="179" r="3.8" />
          <circle cx="282" cy="188" r="4.5" />
          <circle cx="294" cy="166" r="4" />
          <circle cx="304" cy="184" r="4.2" />
          <circle cx="315" cy="166" r="3.6" />
        </g>
      </g>

      {/* 4D. Center-Left Cozy Rounded Sea-Grass Bouquet + Curly Tendril */}
      <g className="seaweed-sway-a" style={{ animationDelay: '-2.1s' }}>
        <path
          d="M524,270 C514,236 516,204 528,176 C532,168 542,172 538,182 C528,208 528,238 534,270 Z"
          fill={`url(#${algaeOliveId})`}
          stroke="#e1f7e5"
          strokeOpacity="0.34"
          strokeWidth="0.95"
        />
        <path
          d="M538,270 C542,238 554,208 570,188 C576,180 584,188 578,196 C562,216 552,242 548,270 Z"
          fill={`url(#${kelpEmeraldId})`}
          stroke="#d8f5e6"
          strokeOpacity="0.34"
          strokeWidth="0.95"
        />
        {/* Whimsical spiral tendril curling softly beside the bouquet */}
        <path
          d="M512,268 C502,244 494,222 502,208 C508,198 518,204 514,212 C511,218 505,215 506,210"
          stroke="#9ee0c4"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </g>

      {/* 4E. Center Delicate Leafy Sea-Fern Sprig */}
      <g className="seaweed-sway-c" style={{ animationDelay: '-3.5s' }}>
        <path
          d="M776,270 C772,238 780,202 796,166"
          stroke="#79cdba"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g fill={`url(#${algaeTealId})`} stroke="#d8faf5" strokeOpacity="0.35" strokeWidth="0.9">
          <ellipse cx="766" cy="240" rx="9.5" ry="4.4" transform="rotate(-26 766 240)" />
          <ellipse cx="786" cy="232" rx="9.5" ry="4.4" transform="rotate(24 786 232)" />
          <ellipse cx="770" cy="214" rx="10" ry="4.4" transform="rotate(-30 770 214)" />
          <ellipse cx="790" cy="206" rx="9.5" ry="4.2" transform="rotate(20 790 206)" />
          <ellipse cx="776" cy="188" rx="9" ry="4" transform="rotate(-30 776 188)" />
          <ellipse cx="795" cy="181" rx="8.5" ry="3.8" transform="rotate(18 795 181)" />
          <ellipse cx="794" cy="164" rx="6.5" ry="3.6" transform="rotate(-14 794 164)" />
        </g>
      </g>

      {/* 4F. Center-Right Cute Leafy Sage Sprig + Curly Tendril */}
      <g className="seaweed-sway-b" style={{ animationDelay: '-1.7s' }}>
        <path
          d="M1026,270 C1020,234 1028,196 1044,158"
          stroke="#92d6b6"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <g fill={`url(#${algaeMintId})`} stroke="#e4faef" strokeOpacity="0.38" strokeWidth="0.95">
          <path d="M1024,240 C1008,232 1004,218 1014,208 C1022,218 1026,230 1024,240 Z" />
          <path d="M1028,220 C1044,212 1050,198 1042,186 C1032,196 1028,208 1028,220 Z" />
          <path d="M1032,196 C1018,186 1016,172 1026,162 C1034,172 1036,184 1032,196 Z" />
          <path d="M1038,174 C1054,166 1058,154 1050,144 C1040,152 1038,162 1038,174 Z" />
        </g>
        <path
          d="M1046,268 C1058,246 1068,224 1060,210 C1054,200 1044,206 1048,214 C1051,220 1057,217 1056,212"
          stroke="#8cd6c2"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* 4G. Far-Right Cozy Rounded Bouquet + Bubble-Berry Twig */}
      <g className="seaweed-sway-d" style={{ animationDelay: '-2.9s' }}>
        <path
          d="M1268,270 C1260,236 1266,202 1280,172 C1284,164 1294,168 1290,178 C1278,206 1276,238 1280,270 Z"
          fill={`url(#${algaeOliveId})`}
          stroke="#e2f7e8"
          strokeOpacity="0.35"
          strokeWidth="0.95"
        />
        <path
          d="M1288,270 C1292,236 1304,202 1320,174 M1294,226 C1310,212 1322,198 1328,184"
          stroke="#7dd4c6"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <g fill="#c6f7e8" stroke="#ecfff9" strokeOpacity="0.55" strokeWidth="0.85">
          <circle cx="1302" cy="204" r="4.4" />
          <circle cx="1320" cy="173" r="4" />
          <circle cx="1318" cy="200" r="4.2" />
          <circle cx="1328" cy="184" r="3.6" />
        </g>
      </g>

      {/* 4H. Right-Edge Soft Ruffled Kelp Ribbon */}
      <g className="seaweed-sway-a" style={{ animationDelay: '-0.8s' }}>
        <path
          d="M1382,272 C1372,244 1390,218 1378,190 C1368,166 1390,140 1390,120 C1390,108 1404,108 1408,120 C1414,144 1398,168 1410,194 C1420,218 1402,244 1408,272 Z"
          fill={`url(#${algaeMintId})`}
          stroke="#e2faee"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
      </g>

      {/* LAYER 5: Grounded Contoured Mediterranean Seabed Floor (100% flush to y=280!) */}
      <path
        d="M0,234 Q150,204 310,226 Q470,248 640,222 Q810,200 980,228 Q1150,250 1300,218 Q1385,204 1440,218 L1440,280 L0,280 Z"
        fill={`url(#${ridgeMidId})`}
      />
      <path
        d="M0,254 Q210,232 420,252 Q640,268 860,244 Q1080,222 1280,248 Q1375,258 1440,246 L1440,280 L0,280 Z"
        fill="#020b16"
      />

      {/* Smooth coastal seabed stones with subtle moonlight-ink edge highlights */}
      <g>
        <ellipse cx="364" cy="248" rx="34" ry="12" fill="#092542" stroke="#8dc4e6" strokeOpacity="0.22" strokeWidth="1" />
        <ellipse cx="404" cy="254" rx="18" ry="7" fill="#0d3154" stroke="#8dc4e6" strokeOpacity="0.2" strokeWidth="1" />
        <ellipse cx="642" cy="244" rx="28" ry="10" fill="#092542" stroke="#8dc4e6" strokeOpacity="0.2" strokeWidth="1" />
        <ellipse cx="1014" cy="246" rx="32" ry="11" fill="#092542" stroke="#8dc4e6" strokeOpacity="0.22" strokeWidth="1" />
        <ellipse cx="972" cy="252" rx="17" ry="7" fill="#0d3154" stroke="#8dc4e6" strokeOpacity="0.2" strokeWidth="1" />
      </g>

      {/* LAYER 6: Exact User Marine Treasures (shell, starfish & rising bubbles) */}
      {/* Exact User Scallop Shell resting near center-left */}
      <g transform="rotate(-10 641 236)">
        <svg x="625" y="220" width="32" height="32" viewBox="985 985 540 540" fill="#d9eefc" opacity="0.92">
          {USER_SHELL_PATHS}
        </svg>
      </g>

      {/* Exact User Starfish resting on left reef stone */}
      <g transform="rotate(-12 362 236)">
        <svg x="346" y="220" width="32" height="32" viewBox="985 985 540 540" fill="#f3c593" opacity="0.92">
          {USER_STARFISH_PATHS}
        </svg>
      </g>

      {/* Second Exact User Starfish resting on right reef stone */}
      <g transform="rotate(14 1012 234)">
        <svg x="997" y="219" width="30" height="30" viewBox="985 985 540 540" fill="#e59a86" opacity="0.9">
          {USER_STARFISH_PATHS}
        </svg>
      </g>

      {/* Second Exact User Shell resting near center-right */}
      <g transform="rotate(10 852 240)">
        <svg x="838" y="226" width="28" height="28" viewBox="985 985 540 540" fill="#c7e4f8" opacity="0.88">
          {USER_SHELL_PATHS}
        </svg>
      </g>

      {/* Exact User Bubbles drifting upward above the corals & swaying seaweeds */}
      <svg x="208" y="64" width="28" height="28" viewBox="985 985 540 540" fill="#cfe8fa" opacity="0.55">
        {USER_BUBBLES_PATHS}
      </svg>
      <svg x="480" y="92" width="24" height="24" viewBox="985 985 540 540" fill="#cfe8fa" opacity="0.48">
        {USER_BUBBLES_PATHS}
      </svg>
      <svg x="720" y="84" width="26" height="26" viewBox="985 985 540 540" fill="#cfe8fa" opacity="0.52">
        {USER_BUBBLES_PATHS}
      </svg>
      <svg x="1194" y="60" width="28" height="28" viewBox="985 985 540 540" fill="#cfe8fa" opacity="0.55">
        {USER_BUBBLES_PATHS}
      </svg>
    </svg>
  );
}

// 1. Peces juntos (School of Fish) - Exact user SVG
export function SchoolOfFish({ className = 'w-16 h-16 text-cyan-300', style }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M158.2 48.1c-14.3 1.8-28.5 7.1-41.1 15.3-7.6 4.9-21.7 17.9-26.6 24.4-3 4.1-6.2 6.2-9.2 6.2-.9 0-5.4-3.9-10.2-8.8-4.7-4.8-11.3-10.5-14.5-12.6-7.2-4.8-19-9.9-19.5-8.5-.6 1.8 8.9 16.4 15 23 7.6 8.3 7.9 11.5 1.8 17.4-6.7 6.5-18 23.7-16.6 25.2.9.9 12.9-4.7 19.6-9.1 3.7-2.5 10.2-8.2 14.3-12.6 6.5-6.9 8-8 10.9-8 2.7 0 4 .9 7.8 5.2 19.3 22.3 38 34 62 39 17.9 3.7 39.1 1.4 57.4-6.2 15.2-6.3 32.3-19.9 42.8-34.1 5.8-7.9 6-7.1-3.2-18.2-9.4-11.2-19.8-19.8-31.7-26.2-5.1-2.8-5.3-2.8-6.6-.9-2.4 3.2-6.5 14.6-8.2 22.5-1.9 9-1.4 27.4 1.1 36.2.9 3.2 1.3 6.7 1 7.8-1 3.1-4.6 5.9-7.7 5.9-7.8 0-11.3-11.3-11.2-35.5.1-14.3.3-16.9 2.7-24.8 1.5-4.9 3.9-11.1 5.3-13.9 1.5-2.9 2.2-5.4 1.7-5.9-1.2-1.2-19.7-3.9-25.8-3.8-2.7.1-7.8.5-11.3 1M234 87c2.1 2.1 2.6 6.9 1 10-2.4 4.4-12.6 4.5-15 0-1.6-3.1-1.1-7.2 1.2-9.7 2.9-3.1 9.9-3.2 12.8-.3m116.5 102.6c-28.8 5.2-54.6 20.5-75.5 44.9-7.2 8.5-8.4 9.5-11.4 9.5-3.8 0-5.5-1.3-11.7-8.9-5.9-7.3-16.6-15.7-26.7-20.9-8.2-4.3-19.2-8.6-19.9-7.8-.7.6 6.6 14.6 11 21.1 2.3 3.3 6.9 9 10.4 12.7 8.5 9 8.4 10.4-1.2 20.4-3.1 3.1-7.5 8.7-9.9 12.3-5.2 7.8-11 19.1-10.2 19.8.9.9 12.4-3.5 20.4-7.8 10-5.3 17.2-11.1 26.8-21.3 9.9-10.6 11.7-11 17.8-4 17.2 19.7 29.6 30.1 45.6 38.3 18.5 9.5 34.8 13.4 55.5 13.3 30.5-.1 57.4-10.5 81.9-31.6 6.6-5.6 20.2-21.6 23.1-27l1.9-3.4-4-5.8c-5.4-8-21.3-24.4-29.5-30.5-7.7-5.7-21.6-13.9-23.6-13.9-1.7 0-7.5 11.8-10.6 21.5-5.3 16.9-5.8 34.4-1.5 53.3 2.4 10.5 1.8 13.1-3.3 15.3-4.3 1.7-8.4-.3-10.3-5.1-5.2-13-6.7-40.4-3.2-57 2.1-9.9 5.6-20.1 9.7-28.3l2.9-5.7-2.2-.9c-10.1-3.8-37.5-5.1-52.3-2.5M446 238c2.9 1.5 4 6.1 2.4 9.8-1.6 4-5.6 5.7-10.4 4.5-6.4-1.5-8.4-10.1-3.3-14.1 2-1.4 8.7-1.6 11.3-.2M230 368c-22 4.7-41.8 16.9-58 35.7-6.4 7.4-7.5 8.3-10.6 8.3s-4.4-1-11.6-8.5c-4.5-4.7-10.9-10.3-14.2-12.5-6.8-4.5-18.3-9.6-19.3-8.7-1.1 1.1 9 16.6 15.5 23.9 5.7 6.3 6.3 7.4 5.8 10.2-.4 1.8-2.8 5.3-6 8.6-2.9 3-6.7 7.5-8.3 10-3.5 5.2-7.6 13-7.1 13.5.6.6 11.8-4.2 17.6-7.7 3.1-1.8 9.7-7.4 14.7-12.4s10-9.4 11.2-9.8c3.1-1 7.4 1.6 10.8 6.3 3.7 5.5 15.9 16.9 23.1 21.8 39.9 27.1 89.3 23 125.3-10.3 6.1-5.6 17.1-19.2 17.1-21.1 0-1.7-6.8-10.3-13.9-17.6-7.3-7.5-16.6-14.8-25.2-19.6l-5.6-3.1-1.5 2.2c-2.9 4.4-7.1 16.3-8.4 23.8-1.9 10.7-1.7 19.6.7 31.6 2 9.8 2 10.6.5 13-3.3 5-9.8 5.1-13 .2-3-4.7-4.9-15.9-5-29.8-.1-15.7 1.6-24.9 7.1-37.8 1.9-4.6 3.3-8.5 3.1-8.8-.3-.2-4-1.1-8.2-1.9-10.4-2-26.1-1.8-36.6.5m82.4 37.2c3.9 3.5 4.2 6.9 1.1 10.6-6.7 8-19.3.1-14.4-8.9 2.2-4.2 9.5-5.1 13.3-1.7" />
    </svg>
  );
}

// 2. Un pez solo (Single Marine Fish) - Exact user SVG
export function SingleFish({ className = 'w-14 h-14 text-orange-400', style }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M134.5 64.9c-3.1 1.3-5.5 4.6-6.1 8.2-.4 2.6 1.9 9.9 9.9 31.9 5.7 15.7 12.3 34.8 14.6 42.5s4.4 14.6 4.6 15.3c.3.8-3.6 3.2-10.8 6.7-13.8 6.6-30.2 15.8-39.2 21.8l-6.8 4.6-4.2-5.7c-14.7-19.8-38-33.3-66.6-38.7-4.6-.8-11.5-1.6-15.4-1.7-14-.4-16.2 4.8-13.5 31.2 3.7 35.4 13.9 62.3 30.6 80.9 4 4.4 4.2 5 2.7 6.2-3.2 2.7-12.9 16.6-17 24.5C9 308.5 4.1 325.8 1.5 348.5c-2.7 23.8-1.8 30.7 4.5 34 3.6 1.9 6.9 1.9 19 0 21.4-3.2 41.2-11.4 55.5-22.8 6.9-5.6 10-8.9 18.6-20 1.6-2.1 1.7-2.1 9.5 3 15.5 10 38.7 22.1 60.2 31.3 9.6 4.1 12.2 5.7 11.9 6.9-.3.9-1.7 4.3-3.1 7.7-3.5 8.4-5.7 21.4-6.3 37.9l-.6 14 2.7 3.2c3.6 4.3 6.9 4.8 21.8 3.3 38.9-3.7 70.9-16.1 91.9-35.7l6.4-6.1 9.5-.6c65.2-4.7 118.5-28.6 162.5-73 6.6-6.6 14.6-15.3 17.6-19.1 13.7-17.2 28.9-41.2 28.9-45.6 0-5-14-27.4-28-44.8-39.5-49-92.7-80.1-154.6-90.3l-13.2-2.1-7.5-7.2C281.5 96.2 227.2 76.4 154 66c-14.9-2.2-16.6-2.3-19.5-1.1m160.6 109c4.3 4.4 4 8.9-1.6 19.9-17.3 34.5-20.8 83.3-8.9 122.7 1.5 4.9 2.9 11.1 3.2 13.8.4 4.3.1 5-2.8 7.7-4.3 4.1-9.7 4.1-13.9.2-4.3-4-9.5-21-12.8-41.7-2.1-13.7-2.4-44-.5-57 3.2-21.2 9.1-40.5 16.9-55.8 5.2-10.1 8-12.7 13.5-12.7 3 0 4.6.7 6.9 2.9m43-.2c4 4 3.6 8.4-1.9 20.1-21.5 45.5-21.3 103.1.4 146.5 2.5 5.1 4.4 10.2 4.4 12.1 0 4.2-3.1 8.1-7.5 9.6-3 1-4.1.9-7.3-.7-3.2-1.5-4.5-3.4-9.2-12.8-21.5-42.8-24-101.8-6.3-149.5 4.7-12.7 9.9-22.5 13.6-25.6 2.6-2.2 3.8-2.5 7.5-2.1 2.5.3 5.3 1.3 6.3 2.4m56.4 42.7c12.2 6.6 14.1 24.4 3.5 34-14.4 13-36.4 1.6-34.8-17.9 1.3-15.2 17.5-23.6 31.3-16.1" />
    </svg>
  );
}

// 3. Pez de las profundidades (Deep Sea Abyss Fish) - Exact user SVG
export function DeepSeaFish({ className = 'w-16 h-16 text-teal-300', style }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M249 121.3c-9.9 3-18.4 7.2-30 14.8-5.2 3.3-12.9 7.7-17 9.6-8.6 3.9-12.5 7.3-18.2 15.6-5 7.3-15.5 29-20.2 41.7-1.9 5.2-3.8 10.4-4.2 11.4-1.4 3.5 1.3.8 11-11.3 31.3-39 69.9-61.3 105.9-61.1 5.7.1 17.1 1.7 24 3.5l2.9.8-2.5-5c-4-7.8-11-14.8-18.4-18.5-5.9-2.9-7.7-3.3-16.2-3.5-7.7-.2-11.1.1-17.1 2m123 17.2c-8.5 1.8-16 4.5-24 8.5-6.1 3.1-18 10.6-18 11.4 0 .2 2.5 2.9 5.6 6l5.7 5.6 3.1-2c22.3-14.6 43.8-18.3 62.7-10.6l6 2.4 1-2.5c.5-1.3.9-2.8.9-3.2s1.3-2.2 3-4.1c1.6-1.9 2.9-3.8 3-4.1 0-.9-9.3-4.6-16.1-6.5-7.9-2.1-25-2.6-32.9-.9" />
      <path d="M262 153.5c-30.1 4.7-61.2 26.5-88.1 61.6-8.9 11.7-19.1 17.4-33.2 18.5-6.9.6-7.5.5-15.2-3.5-4.4-2.2-13.1-8-19.3-13C89.8 204 79.4 201 69 206.2c-7.4 3.8-9 7.8-9 22.7 0 12.3 0 12.4-3.9 20.1-6.9 13.8-6.5 22.6 1.4 30.6 3.6 3.6 4.9 6 6.6 11.7 4.6 16 6.9 19.8 13.3 22.2 4.1 1.6 4.8 1.6 10 .1 3.8-1.1 8.4-3.7 13.9-7.9 10.1-7.7 15.5-10.9 22.7-13.3 7.5-2.4 19.5-2.2 28 .5 13.8 4.4 22.2 11.1 44.8 35.9 24.5 26.8 53.8 40.4 87.7 40.6 13.5.1 26.5-1 26.5-2.3 0-.4-1.5-1.4-3.2-2.3-15.4-7.3-29.6-26.9-37.4-51.1-1.5-4.8-3.1-8.7-3.5-8.7s-7.3 3.9-15.5 8.6c-8.7 5.1-16.3 8.8-18.5 9.1-5.4.8-11.9-2.6-14.7-7.6-2.1-3.7-2.2-4.9-2.2-32.8 0-28.4 0-29.1 2.3-32.3 3.7-5.5 7.2-7.5 13-7.4 4.5 0 6.7.9 16.7 6.7l11.5 6.7.3-7.9c.2-6.3.7-8.2 2.3-9.7 1.5-1.4 2.5-1.6 4.7-.8l2.7.9 1.2 17c4.5 63.7 23.1 98.8 55.4 104.6 6.6 1.2 7 1.1 16.1-2.1 32.3-11.4 48.3-30.4 53.2-63.1 1.4-9.5 1.9-10.8 6.3-17.2 4.2-6.1 4.8-7.6 4.8-12.1 0-9.5-7-15.4-17.1-14.2-8.6 1-21.6 6.3-33.1 13.5-13.5 8.4-19.2 10.8-22.3 9.1-2.1-1.1-2.2-1.7-1.7-7.7.9-12 9.2-24.8 26.5-41.4 8.1-7.7 10.2-10.3 10.7-13.2 1.7-8.7-2.1-14.3-12.9-19.1-7.9-3.5-17.5-10.5-27.2-19.7-4.6-4.4-10.6-9-14-10.7-8.3-4.2-20.8-7.9-30.5-9.2-10.1-1.2-12-1.2-22.9.5m53.9 47.2c9.6 7.1 9.5 19.5-.2 26.7-2 1.5-4.3 2-8.2 2-6.1 0-9.5-1.8-13.3-7.5-2-2.8-2.3-4.4-2-8.9.5-6.6 2.7-10.1 8.3-13 4.8-2.5 11.4-2.2 15.4.7m113.3-47.2c-9.2 4-7.3 18.8 3.7 28.8 5.7 5.1 9.9 7.1 15.6 7.1 10 .2 14.2-6.2 11-16.9-2.3-8-10.7-16.6-18.5-18.9-6.5-1.9-7.6-1.9-11.8-.1" />
      <path d="M228.1 253.9c-2 2-2.1 3.2-2.1 28.6s.1 26.6 2.1 28.6c1.3 1.3 2.7 1.8 4.1 1.3 2.1-.6 30.7-17 32-18.2.6-.7-2.5-24.9-3.3-25.6-1.3-1.1-27.2-15.5-28.8-16.1-1.3-.4-2.7.1-4 1.4M148 302.6c0 .4 8 15.8 17.8 34.3 16.7 31.6 18.1 34 24.8 40.7 5.2 5.3 9.2 8.2 15 11 7.6 3.7 8.3 3.9 17.9 3.9 9.2 0 10.6-.3 16.7-3.2 6.2-2.9 15.8-10.5 15.8-12.4 0-.5-.6-.9-1.3-.9-2.9 0-14.6-4.4-24.2-9-17.4-8.3-32.9-20.8-48-38.5-9.8-11.5-17.7-18.6-25.3-22.4-5.5-2.8-9.2-4.2-9.2-3.5" />
    </svg>
  );
}

// 4. Estrella de mar (Starfish) - Exact user SVG
export function Starfish({ className = 'w-14 h-14 text-orange-400', style }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M248.4 43.9c-5.1 2.3-8.9 7.2-10.3 13.1-.5 2.5-1.2 13.3-1.5 24-.9 32-5.1 61.6-12.3 86.5-2 7.1-3.7 15-3.7 17.5.2 11 8.7 36.1 17.4 51.3 5.5 9.6 6 12.2 2.9 16.1-1.6 2-2.9 2.6-5.9 2.6-5.1 0-8.1-3.7-15.4-18.5-6.5-13.2-9.9-22.6-13.1-35.9-1.4-5.4-2.6-10-2.8-10.2s-7-1.7-15.3-3.3c-64.8-12.8-129.9-9.6-149 7.2-7.3 6.4-9.2 13.5-5.9 21.5 3.3 7.7 6 9.4 24.8 15.9 30.7 10.4 56.8 23.1 86.3 41.9 13 8.3 13.1 8.3 22.5 9.5 12.3 1.5 34.7.5 46.7-2 10.1-2.2 12.9-1.9 15.6 2.1 2.2 3.1 2 6.2-.7 9.3-1.8 2.1-4.1 3-11.7 4.6-8.9 1.8-33.8 4.2-36.3 3.4-.7-.2-6-.6-11.8-.9l-10.7-.6-4.3 7.3c-18.7 31.5-36 74.3-42.5 105.3-3.8 18-4 37.3-.5 45.2 1.3 2.9 3.7 6.3 5.3 7.7 5.9 5 15.7 5.6 22.6 1.3 1.8-1.1 6.7-6.6 11-12.2 24.3-32.1 49.9-58.6 72.9-75.4 8.8-6.5 9.3-7 13.1-15.2 6.7-14.3 11.4-31.5 12.8-47.1.6-6.3 1.2-7.8 3.6-10.3 2.4-2.3 3.4-2.7 6-2.2 7.2 1.4 8.2 4.5 6.3 18.9-2.3 17-7.8 36.2-14.2 49l-2.4 4.8 5.9 6.7c10.3 11.5 39.2 39.3 50.2 48.1 26.3 21.2 57.7 37.2 76.1 38.8 11.4 1.1 20.2-7.3 20.2-19.2 0-6.2.2-5.7-14.5-27.9-21-31.6-34.5-57.7-42.8-82.6-4.1-12.3-4.3-12.6-10.8-18.8-8.8-8.4-23.3-18-36.5-24.2-5.8-2.8-11.1-5.9-11.7-6.9-3-5.6.7-12.1 6.9-12.1 7.6 0 36.4 16.7 51.5 30 5.3 4.6 7.5 5.9 9 5.4 1.2-.3 9.4-4.1 18.4-8.4 34.6-16.7 64.8-36.8 86.1-57.5 15.5-15 24-28.3 24.1-37.5 0-8.3-6.3-15.7-15.2-18.1-4.4-1.2-5.5-1-26.5 4.9-37.3 10.6-62.2 15-89.8 15.8-15.8.5-17.4.7-22 3.1-12.4 6.5-27.8 18.5-39.1 30.7-6.2 6.7-7.5 7.6-10.5 7.6-4.7 0-7.9-3.4-7.9-8.2 0-3.2 1-4.8 8.2-12.3 11.6-12.3 26.2-23.7 42.2-33 1.6-.9 1.7-1.9.6-11.5-5.1-48.6-18-93.2-35.3-122.1C277 54.1 270.8 46.4 266 44c-4.9-2.5-12.2-2.6-17.6-.1" />
    </svg>
  );
}

// 5. Calamar (Squid / Cephalopod) - Exact user SVG
export function Squid({ className = 'w-18 h-18 text-cyan-300', style }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M160 1c-11 1-39.6 4.6-46.5 5.9-3.6.7-3.7.8-1.5 1.4 1.4.3 9.3 2.2 17.5 4.2 40.2 9.8 91.3 31.4 131.7 55.8 6.9 4.2 13.1 7.7 13.6 7.7 2.5 0 3-22.1.7-31.8-1.8-7.6-6.5-17.2-11.3-23.1-7.3-8.9-20.9-15.2-40.7-18.7C212.7.5 175.6-.3 160 1" />
      <path d="M52.5 14.5c-9.3 1.7-17.6 5-22.8 8.9C-8.7 52.5 22.5 181 92.8 283.5c20.7 30.1 52.6 67.7 69.1 81.4l4.6 3.8 7.9-1.4c31.2-5.3 67.1-26.8 107.2-64 47.8-44.3 79.4-92 86.1-129.8l1.4-8-16.3-16c-24.1-23.8-47.2-42.4-75.3-61-51.4-33.9-111.7-60.3-161-70.5-23.3-4.9-49.1-6.3-64-3.5M58.6 39c4.1 2.6 7.4 9.3 7.4 15 0 5.1-2.1 8-6 8-8 0-15.6-17.4-10-23 2.5-2.5 4.4-2.5 8.6 0M45.4 71.8c4.8 4.4 7.3 15.6 4.4 19.4-3.6 4.5-10.7 1.5-14.5-6.2-6.1-11.9 1.1-21.3 10.1-13.2m26 28.1c3.6 3.3 5.6 7.9 5.6 13.1 0 5.9-1.4 8-5.4 8-4.3 0-7.9-2.9-10.5-8.3-2.9-6-2.8-11.1.4-14.3 3-3 5.5-2.6 9.9 1.5m-18.6 22.5c5.6 5 8.2 16.4 4.6 20-3.9 3.9-10.7.7-14.3-6.7-5.7-11.9 1.1-21.2 9.7-13.3m248.3 38.2c8 3.3 12.8 14.5 8.2 19.6-2.2 2.5-8.7 2.4-12.8-.2-8.1-5-10.6-16.7-4.2-19.8 3.1-1.5 4.1-1.4 8.8.4m-232.7 8.2c3.7 3.5 5.6 8.1 5.6 13.6 0 5.2-1.9 7.6-5.9 7.6-8.5 0-16-17.1-10-23.1 2.6-2.6 6.2-1.9 10.3 1.9M273 190.2c5.6 2.9 9 7.8 9 13.1 0 5.1-2.3 7.7-6.6 7.7-4.6 0-7.5-1.3-11.2-5.1-5.6-5.8-6.1-14.2-.9-16.7 3.3-1.6 4.8-1.4 9.7 1m45.1 7.4c5.4 2.2 9.9 8.3 9.9 13.6 0 11.4-15.3 10.1-21-1.7-2.7-5.5-1.9-10.2 2-12.2 3.3-1.7 4.2-1.6 9.1.3" />
      <path d="M5.7 122.2C1.9 147.6.8 161.9.6 185.5c-.1 26.1 1 37.4 5 51.3 4.6 15.9 10 23.6 21.9 31.4 9.7 6.4 17.6 8.3 33.7 8.3 7.8 0 14.1-.4 14.7-1 .6-.7-1.4-4.8-5.8-12-19.1-31-36.5-68.1-48.5-103.3C17.1 147.1 9 116.6 9 112.9c0-1-.4-1.9-.8-1.9-.5 0-1.6 5.1-2.5 11.2m344.1 116.6c-.9.4-3.9 3.9-6.7 7.9-22.5 32.1-62.3 72-94.6 95-8 5.7-9.6 7.2-10.1 10.1-2.5 13.4 8.5 33.1 22.4 39.9 8.2 4 20.1 4 32.4-.1 12.2-3.9 14.3-2.7 11.5 6.7-3.8 12.4-3 22.1 2.6 30.4 4.9 7.3 11.6 11.7 27.7 18 12.7 5 15.1 6.4 19.6 10.8 3.7 3.7 5.6 6.6 6.8 10.5 1 3 2 6.2 2.3 7 .3.9 1.2-.4 2.3-3.5 2-5.5 2.5-15 1-18.9-1.6-4.3-8.1-10.6-19.6-19.2-6.6-4.9-12.4-10-14.2-12.6-5.1-7.5-8.2-18.7-9.7-35.5-.7-8.3.3-11.3 4-11.3 2.7 0 3.9 1.7 5 7 1.2 6 7.5 18 11.5 22 5.5 5.5 11.2 8.1 27.9 12.9 27.9 8 35.6 14.9 46.1 41.6 4.1 10.4 8.4 17.1 13.4 20.7 4.3 3.1 14 6.3 21.9 7.2l4.9.6-2.2-3.3c-3.9-5.9-7.7-15-12.8-31.2-8.3-26-9.1-26.8-48.2-48.5-5.2-2.9-12-7.2-15-9.6s-7.9-6.2-10.8-8.4c-6.8-5.3-14.4-15.6-17.8-24.1-3.3-8.4-3-11.3 1.2-11.7 3-.3 3.3 0 5.7 6.1 4.8 12.6 13.7 23.1 23.7 28.2 7.1 3.6 14.3 5.3 29.5 6.9 15.9 1.7 24.8 4.1 32 8.7 8.7 5.5 21.7 20.4 35 39.9 3.1 4.7 6 8.7 6.2 9 1.8 1.7-4.6-28.4-8.4-39.9-3.9-11.6-11-24.6-17.1-31.2-7-7.6-15.4-11.8-33.2-16.4-7.4-2-15.4-4.5-17.7-5.6-8.1-3.9-18.9-18.8-20.9-28.8-1.2-5.7 4.1-8.4 7.1-3.7l1.6 2.4 7.3-2.9c10.1-3.9 19.4-5.3 26.5-3.9 3.1.7 9.9 3.5 15.1 6.3 19.1 10.2 18.9 10.2 27 10.2 6.6 0 8.1-.4 13-3.2 6.9-4 20.2-15.2 19.4-16.4-.3-.5-2.2-.9-4.4-.9-6.6 0-16.8-3.9-37.7-14.3-23.6-11.8-27-12.5-39.5-8.7-7.4 2.2-18.5 7.8-24.7 12.4-4 3-6.3 3.3-8.2 1-1.1-1.3-.8-3 1.7-10.2 2.4-7.3 2.9-10.3 2.9-18.7 0-8.9-.3-10.5-2.7-15.1-3.4-6.5-13.7-16-20.7-19.2-5.6-2.6-17.8-4-21.3-2.4m18.6 23.6c8 4.7 11.3 16 6.1 21.1-5.8 5.9-18.8.8-22.4-8.8-4.4-11.7 5.1-18.8 16.3-12.3m-91 91c8 4.7 11.3 16 6.1 21.1-5.8 5.9-18.8.8-22.4-8.8-4.4-11.7 5.1-18.8 16.3-12.3" />
      <path d="M410 328.3c-10.2 3.7-11.2 4.4-9.9 6.9 1.8 3.3 9 10.8 11.8 12.3 1.5.7 8.8 2.9 16.4 4.9 23.2 6 34.5 12.9 43.6 27 3.9 5.9 4.5 6.4 8.7 7.1 6.1.9 18.8 7.5 25.1 13 2.8 2.5 5.4 4.5 5.7 4.5 1.1 0 .6-12.3-.8-20.2-2.3-12.9-8.3-22.4-19.1-30.5-8.8-6.6-15.1-9.5-22.7-10.3-6.9-.8-12.1-2.9-29.2-12.2-7-3.8-8.7-4.3-15.5-4.6-6-.2-9 .2-14.1 2.1M336.5 409c1.6 5.4 6 10.3 15.3 17.2 19.2 14 24.3 20.9 24.8 33.2.2 4.2.9 7.5 1.8 8.5.8.9 4.4 7.6 8 14.9 7.5 15.5 11.5 20.7 18.2 24.4 4.7 2.5 16.1 5.4 18.4 4.6.6-.2-.6-2.6-2.9-5.7-6.1-8.2-7.5-13.3-6.9-26.3l.6-10.9-4.9-11.5c-9.5-22.5-14.1-26.3-41.8-34.3-15.9-4.6-21.9-7.4-27.6-12.9-3.5-3.4-3.7-3.5-3-1.2" />
    </svg>
  );
}

// 6. Medusa (Jellyfish) - Exact user SVG
export function Jellyfish({ className = 'w-16 h-16 text-cyan-200', style }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M338 .6c-27.6 3.3-51.8 12-73.8 26.7-12.6 8.4-19.1 14.8-22.9 22.4-2.4 5.1-2.8 6.9-2.8 14.8 0 12.5 2.5 17.5 15.1 29.8 5.2 5 10.7 9.7 12.2 10.4 3.7 1.7 12.7 1.6 16-.1 1.5-.8 5.1-3 8.1-5 6.1-4.1 10.6-4.6 16.1-1.8 9.3 4.6 10.7 16.1 3.1 24.8-11.8 13.3-2.2 34.4 15.6 34.4 5.8 0 9.6-1.5 15.6-6.3 4.9-4 12.6-4.8 17.5-1.8 7.9 5 9.5 15.4 3.5 22.8-4.8 6-6.3 9.8-6.3 15.6 0 17.7 21 27.3 34.3 15.7 4.7-4 7.1-5 12-5 8.1 0 14.7 6.9 14.7 15.2 0 2.7-1.2 5.4-4.7 10.5-3.9 5.7-4.7 7.7-5.1 12.4-.7 9 .7 11.5 12.6 23.1 13.4 13.1 18 15.2 31.2 14.6 14.3-.7 20.5-5.3 34.1-25 34.8-50.6 37-118.1 5.6-171.1-6.6-11.1-12.6-18.8-23.1-29.5C443.4 24.3 416.3 9.6 383.4 3 373.8 1 346.5-.4 338 .6M225.3 119.7c-2.2 3.2-5 7.7-6.1 9.9-3.3 6.5-6.2 18.2-6.2 25v6.2l-6.2 2.2c-20.9 7.7-37 19.6-46.2 34.2s-12.7 31-14.6 69.8c-.6 11.8-1.8 24.9-2.6 29-2.3 11.6-7.1 20.6-15.3 28.3-10.8 10.1-20.7 15.4-51.1 27.4-9.1 3.5-20.6 8.4-25.6 10.8-18.5 8.9-32.2 22-41.1 39C5.7 410.4 0 427.4 0 432.1c0 7.5 7.4 14.9 15 14.9 4.4 0 10.7-3.5 12.4-6.9.9-1.6 2.9-7.1 4.5-12.2 8.1-25 18.8-34.2 57.6-48.9 46.7-17.8 67.3-33.6 78.3-60.1 5.3-12.8 6.1-18.5 9.2-64.7 1.3-19.4 3.2-28.8 7.6-37.9 5.1-10.6 14.3-18 30-24.2l5.2-2 3.6 5.4c2 3 5.7 7.6 8.2 10.2l4.6 4.8.2 11c.2 8.4.8 12.5 2.5 17.6l2.3 6.6-5.2 7.9c-10.5 16.1-15.5 29.5-19.5 52.1-5.3 30.4-15.4 52.1-29.6 63.3-6.7 5.3-8 5.9-23.4 11.5-36.9 13.4-68.2 34.4-90.8 61-10.9 12.8-21.1 22.6-29.5 28.2C34.5 475.5 21 481 15.1 481 7.8 481 0 488.8 0 496c0 4.5 3.8 10.5 8.1 12.9 3.5 2 5 2.3 10.1 1.7 9.2-.9 17.5-3.4 27.4-8.1 17.7-8.3 29.8-18.1 46.9-38 12.7-14.8 23.2-24.4 37-33.7 11-7.4 28.6-16.3 42-21.2 17.7-6.5 20.6-7.9 27.9-12.6 12.3-8.1 24-21.9 31.8-37.5 6.9-13.7 11.2-28 15.4-51 2.7-14.8 6.3-25.3 12-34.7l3.5-5.8 5 2.5c7.5 3.9 17.1 5.8 26.7 5.3 7.2-.4 8.4-.2 9.3 1.3.9 1.7 10.5 10 13.5 11.7 2.2 1.2-3.3 21.7-8.9 33.6-4.1 8.7-5.5 10.4-17 21.8-12.7 12.6-17.1 18.5-34.5 47-16.6 27.1-33.1 41.8-54 48.3-39.3 12.1-53.9 18.2-67.2 28-12.6 9.4-22 21.7-22 29 0 9.2 10 17.2 18.7 15 1.6-.4 4.6-2.7 6.8-5.2 10.5-12 15.5-16.1 25.2-21 12.3-6.3 20-9.2 38.3-14.3 38.3-10.8 57.5-27.3 86-74 11.4-18.7 14.7-22.9 27.5-35.5 15.3-15 21.3-25.7 28-50l3.3-12 10.3-.6c15.2-.9 25.8-4.9 38.5-14.6l2.9-2.1-6.6-6.9c-10-10.3-14.4-19-15.7-30.8l-.7-6-5.6-.7c-23.9-3-41.8-21.1-44.8-45.3l-.6-5-5.6-.7c-23.6-2.9-41.8-21.1-44.7-44.7l-.7-5.6-6-.7c-11.7-1.3-23.1-7.4-33-17.7-2.1-2.2-4.2-4.1-4.6-4.1-.3 0-2.4 2.6-4.6 5.7" />
    </svg>
  );
}

// 7. Buceador (Scuba Diver / Snorkeler) - Exact user SVG with color accents
export function Diver({ className = 'w-20 h-20', style }: MarineSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        fill="#fa5"
        stroke="#fa5"
        strokeWidth="4.4"
        d="M408.4 53.7c-3 4.8-14.6 16.3-21.4 21.3-3.6 2.6-11.2 7.4-17 10.5-20.4 11.1-31.5 20-30.8 24.7.8 5.4 11.5 8.7 30.8 9.5 31.4 1.3 65.9-9.9 76.8-25l3-4.2-19.2-19.8c-10.5-10.9-19.4-19.8-19.7-19.7-.4 0-1.5 1.2-2.5 2.7zm79.1 102.5c-10.1 3.3-24.5 5.8-36 6.4s-15.7 1.5-31.5 6.6c-18.5 5.9-21.5 9.4-14.1 16 5.7 5 26.4 15.4 34.3 17.2 22.4 5.1 49 3.6 62.9-3.5l3.7-1.8-5.9-20.8c-3.2-11.4-5.9-21.1-5.9-21.6 0-.9-.4-.9-7.5 1.5zM95 311.5l-9.5 9.5 8 8 8 8 9.7-9.7 9.8-9.8-7.7-7.7c-4.3-4.3-8-7.8-8.3-7.8s-4.8 4.3-10 9.5zm184.3 59.7-5.2 5.1-7.5-2.1-7.5-2.2-5.6 2.7c-4.8 2.4-5.9 3.4-8 8.2-1.4 3-2.3 5.6-2.1 5.9.3.2 6.6 3 14 6.2l13.4 5.7 8.6-8.6 8.6-8.6-1.2-8.8c-.6-4.8-1.4-8.7-1.7-8.7-.4 0-3 2.3-5.8 5.2zm-245 72.2-2.1 4.3 4.4 4.4 4.4 4.3v-4.7c0-4.5-2.5-12.7-3.9-12.7-.4 0-1.7 2-2.8 4.4z"
      />
      <path
        fill="#005"
        stroke="#005"
        strokeWidth="4.4"
        d="M351.5 92.6c-7.4 2.8-23.9 6.3-41.5 8.9-9.6 1.4-19.2 3.1-21.3 3.7-4.1 1.2-9.7 6.8-9.7 9.7 0 2.4 3 5 7.7 6.6 3.1 1.1 4.1 1.1 5.7-.1 3.1-2.1 9.9-1.8 13.1.7 2.6 2.2 3 2.2 32.8 1.5 16.6-.4 32.7-1 35.7-1.4 5.3-.7 5.1-.8-5-1.4-19.2-1.2-31-5.4-31-11 0-3.2 3.7-7.5 10.8-12.5 10.1-7 10.4-7.5 2.7-4.7zm7.5 62.1c-5.6 2.9-5.4 8.6.5 12.6l3.4 2.3-26.7 26.7c-24.3 24.3-27.2 27.5-31.7 35.7l-5 8.9-9.5 3.6-9.5 3.6-6.5 9.6c-5.2 7.7-31.2 43.6-36.4 50.3-.6.8.5.2 2.4-1.2s15.9-9.6 31-18.3c33.1-18.9 40.1-23.7 48.7-32.9 7.5-8.1 26.7-33.5 43.3-57.4 6.2-8.9 11.7-16.2 12-16.2.4 0 7 2.5 14.6 5.6 12.2 4.9 40.3 13.9 41 13.1.1-.1-4.8-2.8-10.9-5.9-12.8-6.5-18.7-11.3-18.7-15.1 0-4.4 6.5-7.8 25.8-13.7l9.7-2.9h-5.9c-7.4-.1-22.8-2.4-41.3-6.1-20.2-4.1-25.9-4.6-30.3-2.3zM128.2 344.3l-9.2 9.2 6.5 6.5 6.5 6.5 12.7-6.3 12.6-6.3-9.4-9.5c-5.1-5.2-9.6-9.4-9.9-9.4s-4.7 4.2-9.8 9.3zm36.9 40.3-8.3 6.6 5.8 5.9 5.8 5.9 4.8-4.7c2.7-2.6 6.6-7.3 8.8-10.4 3.8-5.4 3.9-5.7 2.1-7.3-.9-.9-3.7-1.8-6.2-2.1-4.2-.6-4.7-.4-12.8 6.1zM46.2 400c-2.4 7.1-6 12.8-15.8 24.8l-2.7 3.3 2.8 2.9 2.9 3 3.4-3.2c7.6-7.4 16.2-20.8 18.6-29.4.6-2 .2-2.2-4-2.6-3.5-.2-4.8 0-5.2 1.2z"
      />
      <path
        fill="#05a"
        stroke="#05a"
        strokeWidth="4.4"
        d="M294.5 121.4c-2.9 1.2-3.5 2.8-14.2 35.7l-11.2 34.4.5 9 .5 9-20.6 26c-12.2 15.5-21.4 26.3-22.8 26.7-1.2.3-4.3.6-6.8.7-7.9.2-22.1 3.1-26 5.3-2.3 1.3-6.3 5.5-10.1 10.7-3.5 4.7-7.8 10.3-9.7 12.4-3.2 3.6-3.3 3.9-1.8 5.5 1.6 1.5.6 2.8-16 19.4L138.5 334l9.8 9.8c5.4 5.4 9.4 10.2 9 10.6-.4.5 2.5-.8 6.4-2.8 4-2 7.8-3.6 8.6-3.6.7 0 7.5 2.5 15.1 5.6 7.6 3 14.2 5.2 14.6 4.7.4-.4 4.9-7.1 10-14.8 11.5-17.3 21.8-31.8 38.6-54.5 30.3-40.7 43.6-61.9 46.8-74.7 3.3-12.7 7-47.1 8.3-76.3.5-12.2.4-14.7-.9-15.8-2.4-1.9-7-2.3-10.3-.8zm-186 242.7c-10.1 10.1-15.5 14.1-21 15.4-1.7.4-5.9 3.4-9.5 6.9-5.9 5.6-7.3 6.4-14.6 8.5-6.9 2-8.1 2.6-7.7 4.2 1.3 4.8-8.9 22.9-17.6 31.3l-4 3.9 2.9 3.3c3.3 3.9 5 8.9 5 15.5 0 3.2.6 5.1 1.8 6.2 1 1 2.1 1.7 2.4 1.7s4.2-5.1 8.6-11.4c7.4-10.4 8.7-11.7 15.3-15.5 4.4-2.6 8.1-4.1 9.4-3.8 1.1.3 7.3 1.9 13.7 3.5 6.4 1.7 14.5 3.4 18 3.8 5.7.6 7 .3 11.9-2.1 7.5-3.8 24.6-15.3 35.7-24.2l9.4-7.5-6.1-6.2c-3.4-3.4-5.8-6.6-5.4-7.1 1.4-1.5-14 10.8-22.1 17.7-15.9 13.6-26 15.1-36.1 5.4-3.7-3.5-4.5-4.9-4.5-7.9 0-2 .5-4.9 1.2-6.4 3.8-8.9 19.8-24.4 30-29 3.2-1.4 5.8-2.9 5.8-3.2 0-.4-2.8-3.5-6.3-6.9l-6.2-6.2zm-79 27.8c-7.1 1.8-15.1 8.6-19.1 16.2-2.4 4.6-2.4 13.5 0 17.1 2.2 3.4 2.6 3.4 7.7.2l4.1-2.6 2.5 2.4 2.5 2.3 2.9-3.5c6.9-8 11.8-15.2 14-20.5 1.6-3.9 2.8-5.5 4.1-5.5 5.3 0-5-5.8-11.4-6.5-2.4-.2-5.6 0-7.3.4z"
      />
      <path
        fill="#80d4ff"
        stroke="#80d4ff"
        strokeWidth="4.4"
        d="M122.2 283.3 105 300.5l8.3 8.3 8.3 8.3 17.7-17.3 17.7-17.3-8.2-8.3c-4.6-4.5-8.6-8.2-8.8-8.2-.3 0-8.3 7.8-17.8 17.3zm-49 49.1c-9.7 10-11.3 12.2-12.7 17-1.1 3.6-1.4 7.1-1 9.9.7 4.5 4.2 11.8 6 12.4.6.2 8.8-7.5 18.3-17l17.2-17.2-8.3-8.3-8.3-8.3z"
      />
      <path
        fill="#5af"
        stroke="#5af"
        strokeWidth="4.4"
        d="M139.7 299.8 122 317.5l8 8 8 8 17.8-17.8 17.7-17.7-8-8-8-8zm-55.6 55.6c-10.3 10.3-17.1 17.8-16.7 18.5 1.7 2.6 9.2 5.4 14.6 5.4 8.5 0 13.1-2.7 25-14.7l10.5-10.6-8-8-8-8z"
      />
      <path
        fill="#fa0"
        stroke="#fa0"
        strokeWidth="4.4"
        d="m111 327.5-9.5 9.5 8.3 8.2 8.2 8.3 9.7-9.7 9.8-9.8-8-8c-4.4-4.4-8.2-8-8.5-8s-4.8 4.3-10 9.5zM13.7 428.7C9.5 431.3 6 433.6 6 434c0 .3 4.9 5.4 10.9 11.4l10.9 10.8 4.5-8.9 4.5-9-7.2-7.2c-3.9-3.9-7.4-7.1-7.6-7.1-.3 0-4 2.2-8.3 4.7z"
      />
      <path
        fill="#0080aa"
        stroke="#0080aa"
        strokeWidth="4.4"
        d="M162.5 352.2c-4.4 2.3-15.9 7.9-25.5 12.5-18.9 9-27.4 15-35.7 25.2-5.2 6.3-7.3 11-7.3 15.9 0 2.9.8 4.3 4.5 7.8 10.1 9.7 20.3 8.2 36.1-5.4 6.1-5.2 27.6-22.4 38.1-30.5.8-.5 6.4.1 15.5 1.7 7.9 1.4 23.2 4.1 34.1 6l19.8 3.4 1.8-3.7c4.2-8.4 7.3-6.3-33.6-22.5-20.3-8-37.5-14.6-38.3-14.6-.8.1-5.1 2-9.5 4.2z"
      />
    </svg>
  );
}

// 8. Algas / Posidonia Oceánica de Mazarrón (Enhanced multi-layered waving meadows)
export function SeaweedBranch({ className = 'w-24 h-64 text-emerald-400', style }: MarineSvgProps) {
  return (
    <svg
      viewBox="0 0 140 260"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Seabed rhizome / root base with rock anchors */}
      <path
        d="M30 260 Q50 250 70 255 Q95 248 115 260 Z"
        opacity="0.95"
      />
      <ellipse cx="45" cy="256" rx="14" ry="4" opacity="0.6" />
      <ellipse cx="90" cy="257" rx="18" ry="4.5" opacity="0.6" />

      {/* Back Layer Blade (Deep forest green, tall wave) */}
      <path
        d="M68 255 C60 200, 35 155, 48 105 C58 65, 42 30, 36 2 C44 24, 62 60, 56 100 C48 145, 72 195, 74 255 Z"
        opacity="0.65"
      />
      {/* Back Layer Blade 2 (Far right subtle wave) */}
      <path
        d="M75 255 C85 205, 115 160, 105 110 C98 75, 118 45, 126 15 C118 38, 98 70, 102 110 C108 155, 85 205, 80 255 Z"
        opacity="0.6"
      />

      {/* Middle Layer Blade Left (Flowing ribbon with vein) */}
      <path
        d="M58 255 C46 200, 18 160, 28 110 C36 75, 18 45, 8 20 C22 42, 44 72, 38 112 C28 158, 54 205, 64 255 Z"
        opacity="0.85"
      />
      <path
        d="M26 112 C22 75, 15 50, 10 28"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Center Main Majestic Blade (Tallest undulating ribbon) */}
      <path
        d="M66 255 C60 190, 88 135, 68 80 C55 50, 78 18, 72 0 C76 22, 64 55, 78 90 C96 138, 76 188, 76 255 Z"
        opacity="0.95"
      />
      <path
        d="M74 240 C78 185, 90 138, 76 90 C66 60, 75 30, 73 10"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Front Layer Blade Right (Gentle curl) */}
      <path
        d="M72 255 C82 200, 106 155, 96 105 C88 72, 106 48, 114 28 C105 50, 84 78, 90 115 C98 160, 78 205, 74 255 Z"
        opacity="0.9"
      />
      <path
        d="M93 118 C90 85, 102 55, 110 35"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Young shoots at the base */}
      <path
        d="M52 255 C46 225, 38 205, 45 180 C50 195, 54 220, 58 255 Z"
        opacity="0.9"
      />
      <path
        d="M80 255 C88 228, 96 210, 90 185 C92 205, 86 230, 84 255 Z"
        opacity="0.85"
      />
    </svg>
  );
}

// 9. Arrecife de Coral Cuerno de Ciervo (High-detail Staghorn Coral with fractal bifurcation & calices)
export function CoralReef({ className = 'w-32 h-32 text-orange-400', style }: MarineSvgProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Solid Seabed Rock Base */}
      <path
        d="M40 180 C45 162, 135 162, 145 180 Z"
        opacity="0.95"
      />

      {/* Main Antler Trunk & Branches */}
      <path
        d="M80 175 C74 140, 58 120, 42 102 C30 90, 22 75, 32 66 C42 58, 52 70, 56 86 C60 72, 58 50, 50 32 C44 18, 58 10, 68 20 C78 36, 72 62, 74 84 C82 64, 88 38, 96 16 C104 2, 118 10, 112 26 C104 50, 96 74, 102 94 C114 76, 128 56, 144 48 C156 42, 164 54, 152 66 C138 82, 118 102, 116 124 C122 106, 140 92, 158 88 C170 85, 174 98, 164 108 C150 124, 128 138, 110 175 Z"
      />

      {/* Sub-branch Left Fork */}
      <path
        d="M45 106 C32 98, 14 94, 8 82 C2 70, 14 62, 24 70 C34 82, 44 90, 52 102 Z"
        opacity="0.9"
      />
      {/* Sub-branch Upper Center Accent */}
      <path
        d="M74 60 C80 48, 82 32, 90 28 C96 25, 100 34, 94 42 C88 52, 82 62, 78 72 Z"
        opacity="0.85"
      />
      {/* Sub-branch Right Fork */}
      <path
        d="M106 102 C122 94, 142 80, 154 72 C164 66, 170 78, 160 88 C146 102, 126 114, 112 118 Z"
        opacity="0.9"
      />

      {/* Polyp calices / texture nodules */}
      <circle cx="34" cy="68" r="2.8" fill="rgba(255,255,255,0.4)" />
      <circle cx="64" cy="22" r="3.2" fill="rgba(255,255,255,0.4)" />
      <circle cx="108" cy="24" r="3.4" fill="rgba(255,255,255,0.4)" />
      <circle cx="150" cy="62" r="3.2" fill="rgba(255,255,255,0.4)" />
      <circle cx="162" cy="104" r="3" fill="rgba(255,255,255,0.4)" />
      <circle cx="50" cy="85" r="2.5" fill="rgba(255,255,255,0.3)" />
      <circle cx="78" cy="80" r="2.6" fill="rgba(255,255,255,0.3)" />
      <circle cx="114" cy="120" r="2.8" fill="rgba(255,255,255,0.3)" />
      <circle cx="94" cy="100" r="2.5" fill="rgba(255,255,255,0.3)" />
    </svg>
  );
}

// 10. Gorgonia / Coral Abanico (Intricate Mediterranean Fan Coral with delicate organic lattice)
export function FanCoral({ className = 'w-28 h-28 text-amber-400', style }: MarineSvgProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Anchored seabed base */}
      <path d="M60 140 C64 125, 76 125, 80 140 Z" opacity="0.95" />

      {/* Main radiating trunk & primary branches */}
      <path d="M67 140 L73 140 C73 110, 88 95, 108 78 C120 68, 128 52, 120 36 C110 20, 92 30, 86 46 C80 25, 68 12, 52 18 C38 24, 42 45, 52 56 C34 46, 18 55, 12 70 C6 85, 22 96, 36 94 C52 92, 64 112, 67 140 Z" opacity="0.95" />

      {/* Delicate lattice web mesh (Reticulated organic fan) */}
      <path
        d="M52 56 C62 52, 76 50, 86 46 M42 75 C58 70, 78 68, 98 62 M32 88 C48 84, 72 82, 108 78 M48 40 C60 30, 78 28, 86 46 M30 65 C45 55, 55 42, 52 18 M75 35 C88 28, 105 24, 120 36 M85 62 C100 52, 114 45, 120 36 M62 90 C75 80, 88 72, 100 62"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Golden-amber polyp nodes on rim */}
      <circle cx="52" cy="18" r="3.2" fill="rgba(255,255,255,0.65)" />
      <circle cx="86" cy="46" r="3.5" fill="rgba(255,255,255,0.65)" />
      <circle cx="120" cy="36" r="3.2" fill="rgba(255,255,255,0.65)" />
      <circle cx="108" cy="78" r="3" fill="rgba(255,255,255,0.65)" />
      <circle cx="12" cy="70" r="3" fill="rgba(255,255,255,0.65)" />
      <circle cx="36" cy="94" r="2.8" fill="rgba(255,255,255,0.65)" />
      <circle cx="68" cy="48" r="2.5" fill="rgba(255,255,255,0.5)" />
      <circle cx="94" cy="58" r="2.5" fill="rgba(255,255,255,0.5)" />
    </svg>
  );
}

// 11. Coral Cerebro Mediterráneo (Brain Coral with 3D labyrinthine maze convolutions & depth)
export function BrainCoral({ className = 'w-28 h-24 text-rose-400', style }: MarineSvgProps) {
  return (
    <svg
      viewBox="0 0 140 115"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Shaded hemispherical dome mass */}
      <path
        d="M12 100 C12 45, 40 15, 70 15 C100 15, 128 45, 128 100 Z"
        fill="currentColor"
        fillOpacity="0.32"
        stroke="none"
      />
      {/* Outer base contour */}
      <path
        d="M12 100 C20 106, 120 106, 128 100 C128 50, 102 20, 70 20 C38 20, 12 50, 12 100 Z"
        strokeWidth="3.2"
        opacity="0.8"
      />

      {/* Intricate Brain Coral labyrinth meanders */}
      <path d="M25 94 C24 72, 38 56, 50 68 C62 80, 44 92, 48 102" />
      <path d="M48 48 C58 30, 82 30, 90 48 C94 60, 80 72, 85 88 C88 96, 102 98, 108 98" />
      <path d="M70 24 C70 42, 64 54, 72 60 C80 66, 76 78, 68 90" />
      <path d="M100 54 C112 66, 118 82, 118 96" />
      <path d="M35 76 C38 60, 48 48, 60 42" />
      <path d="M78 44 C84 38, 92 38, 98 44" strokeWidth="2.5" />
      <path d="M30 90 C34 84, 40 84, 44 88" strokeWidth="2.5" />
      <path d="M58 72 C62 76, 62 82, 58 86" strokeWidth="2.5" />
    </svg>
  );
}

// 12. Arrecife Tubícola / Coral Sol (High-detail multi-tube cluster with blooming polyp crowns)
export function TubeCoral({ className = 'w-26 h-30 text-amber-500', style }: MarineSvgProps) {
  return (
    <svg
      viewBox="0 0 130 140"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Rocky Seabed Mound */}
      <path d="M10 140 Q65 125 120 140 Z" opacity="0.95" />

      {/* Tube 1: Left short column */}
      <path d="M18 138 L22 65 C22 56, 36 56, 36 65 L40 138 Z" opacity="0.9" />
      <ellipse cx="29" cy="64" rx="7.5" ry="4" fill="#ffedd5" />
      <circle cx="29" cy="64" r="2.5" fill="#f97316" />

      {/* Tube 2: Left-mid angled column */}
      <path d="M34 138 L40 45 C40 35, 56 35, 56 45 L62 138 Z" opacity="0.95" />
      <ellipse cx="48" cy="44" rx="8.5" ry="4.5" fill="#ffedd5" />
      <circle cx="48" cy="44" r="3" fill="#ea580c" />

      {/* Tube 3: Center tallest column */}
      <path d="M58 138 L62 20 C62 10, 82 10, 82 20 L86 138 Z" />
      <ellipse cx="72" cy="19" rx="10.5" ry="5" fill="#ffedd5" />
      <circle cx="72" cy="19" r="3.8" fill="#f97316" />

      {/* Tube 4: Right-mid column */}
      <path d="M82 138 L86 50 C86 40, 102 40, 102 50 L106 138 Z" opacity="0.95" />
      <ellipse cx="94" cy="49" rx="8.5" ry="4.5" fill="#ffedd5" />
      <circle cx="94" cy="49" r="3" fill="#ea580c" />

      {/* Tube 5: Right short column */}
      <path d="M100 138 L103 75 C103 66, 116 66, 116 75 L119 138 Z" opacity="0.9" />
      <ellipse cx="109.5" cy="74" rx="7" ry="3.5" fill="#ffedd5" />
      <circle cx="109.5" cy="74" r="2.4" fill="#f97316" />
    </svg>
  );
}

