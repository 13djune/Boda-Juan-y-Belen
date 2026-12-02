import { useState, useCallback } from 'react';
import {
  Diver,
  SchoolOfFish,
  SingleFish,
  Jellyfish,
  Squid,
  DeepSeaFish,
  CompassRose,
  MediterraneanSeabed,
} from './MarineFauna';

const BUBBLE_CLASSES = [
  'sea-bubble sea-bubble-1',
  'sea-bubble sea-bubble-2',
  'sea-bubble sea-bubble-3',
  'sea-bubble sea-bubble-4',
  'sea-bubble sea-bubble-5',
  'sea-bubble sea-bubble-6',
];

export function OceanBackdrop() {
  const [darted, setDarted] = useState<Record<string, boolean>>({});

  const triggerDart = useCallback((id: string) => {
    setDarted((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setDarted((prev) => ({ ...prev, [id]: false }));
    }, 1200);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none"
    >
      {/* Ultra-subtle organic grain texture strictly on decorative ocean water layer */}
      <div className="ocean-grain-overlay absolute inset-0" />

      {/* FAR PARALLAX PLANE: Organic Mediterranean underwater light shafts, soft sea currents & dappled caustics */}
      <div className="ocean-parallax-far absolute inset-0 pointer-events-none">
        {/* Soft feathered sunlit water rays filtering down from the surface (zero hard-edged stripes) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMin slice"
          className="ocean-water-caustic ocean-caustic-drift-a absolute inset-x-0 top-0 w-full h-[780px]"
          fill="none"
        >
          <defs>
            <linearGradient id="seaRaySoftA" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#93d5f8" stopOpacity="0.16" />
              <stop offset="42%" stopColor="#4fa8d6" stopOpacity="0.065" />
              <stop offset="100%" stopColor="#0b2742" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="seaRaySoftB" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#7ee0d2" stopOpacity="0.12" />
              <stop offset="48%" stopColor="#3494b8" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#0b2742" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="dappledLightA" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a6e1fa" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#5ab4dc" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#194c75" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="dappledLightB" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7ee3d2" stopOpacity="0.13" />
              <stop offset="55%" stopColor="#3594b3" stopOpacity="0.045" />
              <stop offset="100%" stopColor="#0b2742" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="seaCurrentSwell" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#24628d" stopOpacity="0.18" />
              <stop offset="55%" stopColor="#144369" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#071d33" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Soft feathered diagonal underwater sunbeams (100% radial fade, zero straight stripe edges) */}
          <ellipse
            cx="210"
            cy="260"
            rx="150"
            ry="380"
            transform="rotate(-14 210 260)"
            fill="url(#dappledLightA)"
          />
          <ellipse
            cx="690"
            cy="300"
            rx="190"
            ry="430"
            transform="rotate(-6 690 300)"
            fill="url(#dappledLightB)"
          />
          <ellipse
            cx="1190"
            cy="270"
            rx="165"
            ry="390"
            transform="rotate(13 1190 270)"
            fill="url(#dappledLightA)"
          />

          {/* Soft dappled underwater caustic pools (watercolor water refraction, zero thin wires) */}
          <ellipse cx="260" cy="140" rx="220" ry="62" fill="url(#dappledLightA)" />
          <ellipse cx="740" cy="110" rx="260" ry="56" fill="url(#dappledLightB)" />
          <ellipse cx="1180" cy="165" rx="210" ry="58" fill="url(#dappledLightA)" />
          <ellipse cx="480" cy="310" rx="280" ry="74" fill="url(#dappledLightB)" />
          <ellipse cx="1010" cy="360" rx="250" ry="68" fill="url(#dappledLightA)" />

          {/* Gentle deep-water rolling current swells */}
          <path
            d="M-60,280 Q240,220 540,275 T1140,265 T1520,290 L1520,540 L-60,540 Z"
            fill="url(#seaCurrentSwell)"
          />
        </svg>

        {/* Secondary deeper underwater current & gentle shimmer layer (slower drift for calm sea feel) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMin slice"
          className="ocean-water-caustic ocean-caustic-drift-b absolute inset-x-0 top-[26%] w-full h-[900px]"
          fill="none"
        >
          <defs>
            <linearGradient id="deepSwellA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b547c" stopOpacity="0.16" />
              <stop offset="60%" stopColor="#0d3150" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#041222" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="deepPoolGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#65c4db" stopOpacity="0.1" />
              <stop offset="65%" stopColor="#266e94" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#06182c" stopOpacity="0" />
            </radialGradient>
          </defs>

          <path
            d="M-40,180 Q320,120 680,190 T1480,170 L1480,480 L-40,480 Z"
            fill="url(#deepSwellA)"
          />
          <path
            d="M-40,510 Q380,455 760,520 T1480,490 L1480,820 L-40,820 Z"
            fill="url(#deepSwellA)"
          />
          <ellipse cx="320" cy="420" rx="260" ry="70" fill="url(#deepPoolGlow)" />
          <ellipse cx="1100" cy="560" rx="280" ry="76" fill="url(#deepPoolGlow)" />
        </svg>

        {/* Subtle nautical compass rose watermark in deep water */}
        <div className="absolute top-[16%] right-[4%] sm:right-[9%] text-[#7dd3fc] opacity-12">
          <CompassRose className="w-36 h-36 sm:w-52 sm:h-52" />
        </div>

        {/* Distant school of Mediterranean fish */}
        <div
          onClick={() => triggerDart('school-1')}
          className={`pointer-events-auto cursor-pointer absolute top-[10%] left-[2%] sm:left-[6%] text-[#38bdf8] transition-transform duration-500 ${
            darted['school-1'] ? 'translate-x-16 opacity-60' : 'opacity-30 hover:opacity-50'
          }`}
        >
          <div className="sea-cruise">
            <SchoolOfFish className="w-32 h-32 sm:w-44 sm:h-44" />
          </div>
        </div>

        <div
          onClick={() => triggerDart('school-2')}
          className={`pointer-events-auto cursor-pointer absolute top-[58%] left-[2%] sm:left-[7%] text-[#38bdf8] transition-transform duration-500 ${
            darted['school-2'] ? 'translate-x-14 opacity-55' : 'opacity-25 hover:opacity-45'
          }`}
        >
          <div className="sea-cruise">
            <SchoolOfFish className="w-28 h-28 sm:w-40 sm:h-40 -scale-x-100" />
          </div>
        </div>

        <div
          onClick={() => triggerDart('abyss-1')}
          className={`pointer-events-auto cursor-pointer absolute top-[74%] right-[3%] sm:right-[7%] text-[#2dd4bf] transition-transform duration-500 ${
            darted['abyss-1'] ? '-translate-x-14 opacity-55' : 'opacity-25 hover:opacity-45'
          }`}
        >
          <div className="sea-drift-slow">
            <DeepSeaFish className="w-28 h-28 sm:w-44 sm:h-44" />
          </div>
        </div>
      </div>

      {/* MID PARALLAX PLANE: Diver, golden fish, jellyfish, squid & rising bubbles */}
      <div className="ocean-parallax-mid absolute inset-0 pointer-events-none">
        {BUBBLE_CLASSES.map((cls, i) => (
          <span key={i} className={cls} />
        ))}

        <div
          onClick={() => triggerDart('diver')}
          className={`pointer-events-auto cursor-pointer absolute top-[4%] right-[2%] sm:right-[6%] transition-transform duration-500 ${
            darted.diver ? 'translate-x-10 -translate-y-4 opacity-70' : 'opacity-40 hover:opacity-65'
          }`}
        >
          <div className="sea-drift-slow">
            <Diver className="w-24 h-24 sm:w-32 sm:h-32 -rotate-12" />
          </div>
        </div>

        <div
          onClick={() => triggerDart('fish-1')}
          className={`pointer-events-auto cursor-pointer absolute top-[30%] right-[2%] sm:right-[6%] text-[#fbbf24] transition-transform duration-500 ${
            darted['fish-1'] ? '-translate-x-14 opacity-65' : 'opacity-30 hover:opacity-55'
          }`}
        >
          <div className="sea-drift-slow">
            <SingleFish className="w-24 h-24 sm:w-36 sm:h-36 -scale-x-100 rotate-6" />
          </div>
        </div>

        <div
          onClick={() => triggerDart('jelly-1')}
          className={`pointer-events-auto cursor-pointer absolute top-[40%] left-[2%] sm:left-[5%] text-[#7dd3fc] transition-transform duration-500 ${
            darted['jelly-1'] ? '-translate-y-10 opacity-65' : 'opacity-30 hover:opacity-55'
          }`}
        >
          <div className="sea-jelly">
            <Jellyfish className="w-28 h-28 sm:w-40 sm:h-40 rotate-6" />
          </div>
        </div>

        <div
          onClick={() => triggerDart('squid-1')}
          className={`pointer-events-auto cursor-pointer absolute top-[54%] right-[2%] sm:right-[6%] text-[#5eead4] transition-transform duration-500 ${
            darted['squid-1'] ? '-translate-x-12 -translate-y-6 opacity-60' : 'opacity-25 hover:opacity-50'
          }`}
        >
          <div className="sea-drift-slow">
            <Squid className="w-28 h-28 sm:w-40 sm:h-40 -rotate-12" />
          </div>
        </div>

        <div
          onClick={() => triggerDart('jelly-2')}
          className={`pointer-events-auto cursor-pointer absolute top-[82%] left-[3%] sm:left-[8%] text-[#7dd3fc] transition-transform duration-500 ${
            darted['jelly-2'] ? '-translate-y-8 opacity-55' : 'opacity-25 hover:opacity-45'
          }`}
        >
          <div className="sea-jelly">
            <Jellyfish className="w-22 h-22 sm:w-32 sm:h-32 -rotate-12" />
          </div>
        </div>
      </div>

      {/* GROUNDED MEDITERRANEAN SEABED: 100% flush to bottom edge (zero floating parallax gap!) */}
      <div className="absolute inset-x-0 bottom-16 md:bottom-0 pointer-events-none leading-none">
        <MediterraneanSeabed className="w-full h-44 sm:h-52 md:h-60 block" />
      </div>
      {/* Solid abyssal floor beneath mobile bottom navigation bar so seabed never floats */}
      <div className="md:hidden absolute inset-x-0 bottom-0 h-16 bg-[#020b16] pointer-events-none" />
    </div>
  );
}
