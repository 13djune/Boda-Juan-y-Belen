interface WaveDividerProps {
  fillColor?: string;
}

export function WaveDivider({ fillColor = '#194c75' }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full bg-[#b6d8f2] overflow-hidden leading-none pointer-events-none select-none -mt-px -mb-px"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-16 sm:h-24 md:h-28 block"
      >
        {/* Back soft cerulean watercolor swell — periodic seamless path (0..2880) */}
        <path
          className="ocean-wave-back"
          d="M0,52 Q180,68 360,52 T720,52 T1080,52 T1440,52 T1800,52 T2160,52 T2520,52 T2880,52 L2880,120 L0,120 Z"
          fill="#6ea6d4"
          fillOpacity="0.48"
        />

        {/* Mid Mediterranean watercolor swell moving gently in opposite direction */}
        <path
          className="ocean-wave-mid"
          d="M0,68 Q180,54 360,68 T720,68 T1080,68 T1440,68 T1800,68 T2160,68 T2520,68 T2880,68 L2880,120 L0,120 Z"
          fill="#3572a3"
          fillOpacity="0.62"
        />

        {/* Front Prussian watercolor wave crest seamlessly joining .ocean-depth-bg */}
        <path
          className="ocean-wave-front"
          d="M0,82 Q180,94 360,82 T720,82 T1080,82 T1440,82 T1800,82 T2160,82 T2520,82 T2880,82 L2880,120 L0,120 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}
