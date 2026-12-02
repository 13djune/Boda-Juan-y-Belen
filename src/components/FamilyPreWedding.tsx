import { WEDDING_INFO } from '../data/weddingData';
import { CoastalWaveOrnament } from './MarineFauna';

export function FamilyPreWedding() {
  const { preWedding } = WEDDING_INFO;

  return (
    <section
      id="cena-familiar"
      aria-labelledby="family-dinner-heading"
      className="w-full py-14 sm:py-20 px-5 sm:px-6 lg:px-8 border-b border-white/20"
    >
      <div className="w-full max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 id="family-dinner-heading" className="fluid-section-title font-bold text-white">
            {preWedding.title}
          </h2>
          <CoastalWaveOrnament className="w-24 h-4 mx-auto text-[#fde68a]" />
          <p className="text-base sm:text-lg text-[#fde68a] font-semibold leading-relaxed">
            {preWedding.subtitle}
          </p>
          <p className="text-base text-[#e0f2fe] leading-relaxed">
            {preWedding.description}
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 py-6 border-y border-white/25 max-w-3xl mx-auto">
          <div>
            <dt className="text-sm font-bold text-[#fde68a]">Fecha y hora de la cena</dt>
            <dd className="text-base text-white font-semibold mt-1">
              {preWedding.dayFormatted}
            </dd>
          </div>

          <div>
            <dt className="text-sm font-bold text-[#fde68a]">Lugar del encuentro</dt>
            <dd className="text-base text-white font-semibold mt-1">
              {preWedding.location}, {preWedding.address}
            </dd>
          </div>

          <div>
            <dt className="text-sm font-bold text-[#fde68a]">Propuesta gastronómica</dt>
            <dd className="text-base text-[#e0f2fe] mt-1 leading-relaxed">
              {preWedding.menuHighlights}
            </dd>
          </div>

          <div>
            <dt className="text-sm font-bold text-[#fde68a]">Vestimenta sugerida</dt>
            <dd className="text-base text-[#e0f2fe] mt-1 leading-relaxed">
              {preWedding.dressCode}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
