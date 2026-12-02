import { WEDDING_INFO } from '../data/weddingData';
import { Starfish, CoastalWaveOrnament } from './MarineFauna';

export function GiftsSection() {
  const { giftsHeartfelt } = WEDDING_INFO;

  return (
    <section
      id="regalos"
      aria-labelledby="gifts-heading"
      className="w-full py-14 sm:py-20 px-5 sm:px-6 lg:px-8 border-b border-white/20"
    >
      <div className="w-full max-w-3xl mx-auto text-center space-y-5">
        <Starfish className="w-14 h-14 mx-auto text-[#fde68a]" />

        <h2 id="gifts-heading" className="fluid-section-title font-bold text-white">
          {giftsHeartfelt.title}
        </h2>

        <CoastalWaveOrnament className="w-24 h-4 mx-auto text-[#fde68a]" />

        <p className="text-lg sm:text-xl font-semibold text-[#fde68a] leading-relaxed max-w-2xl mx-auto">
          {giftsHeartfelt.subtitle}
        </p>

        <p className="text-base text-[#e0f2fe] leading-relaxed max-w-2xl mx-auto">
          {giftsHeartfelt.description}
        </p>
      </div>
    </section>
  );
}
