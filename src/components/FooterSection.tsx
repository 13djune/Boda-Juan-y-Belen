import { WEDDING_INFO } from '../data/weddingData';
import { InkMarineDivider, MonogramSeal } from './MarineFauna';

interface FooterSectionProps {
  onScrollToTop: () => void;
}

export function FooterSection({ onScrollToTop }: FooterSectionProps) {
  return (
    <footer
      data-parallax-section
      aria-label="Información final de la invitación"
      className="ocean-parallax-section w-full pt-8 pb-56 sm:pb-64 md:pb-64 px-4 sm:px-6 lg:px-8 text-white text-center"
    >
      <div className="w-full max-w-2xl mx-auto space-y-4">
        <MonogramSeal variant="dark" className="w-16 h-16 mx-auto" />

        <div className="space-y-2">
          <p className="font-script text-4xl sm:text-5xl font-bold text-white">
            {WEDDING_INFO.couple.fullName}
          </p>
          <InkMarineDivider className="w-48 h-7 mx-auto" variant="dark" />
          <p className="text-base font-semibold text-[#f2cfa8]">
            Sábado 17 de julio de 2027 a las 20:30 en el Faro de Mazarrón, Murcia
          </p>
          <p className="text-sm text-[#e3f1fc]">
            {WEDDING_INFO.couple.address}
          </p>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={onScrollToTop}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#041324] hover:bg-[#0b2742] text-white border-2 border-white font-bold text-base cursor-pointer transition-colors"
          >
            Subir hacia el faro
          </button>
        </div>
      </div>
    </footer>
  );
}
