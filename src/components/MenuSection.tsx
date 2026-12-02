import { MENU_COCKTAIL, MENU_BANQUET } from '../data/weddingData';
import { CoastalWaveOrnament } from './MarineFauna';

export function MenuSection() {
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="w-full py-14 sm:py-20 px-5 sm:px-6 lg:px-8 border-b border-white/20"
    >
      <div className="w-full max-w-3xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 id="menu-heading" className="fluid-section-title font-bold text-white">
            El menú de nuestra boda
          </h2>
          <CoastalWaveOrnament className="w-24 h-4 mx-auto text-[#fde68a]" />
          <p className="text-base text-[#e0f2fe] leading-relaxed">
            Una carta inspirada en la bahía de Mazarrón y en la huerta murciana, pensada para
            compartir con calma y brindar mirando al Mediterráneo.
          </p>
        </div>

        {/* Printed Coastal Wedding Menu Chapter: Cocktail */}
        <div className="space-y-6">
          <div className="text-center space-y-2 pb-3 border-b border-white/25">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#fde68a]">
              Aperitivos del cóctel de bienvenida
            </h3>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 text-center md:text-left">
            {MENU_COCKTAIL.map((item) => (
              <li key={item.title} className="space-y-1.5">
                <p className="font-serif text-lg font-bold text-white">{item.title}</p>
                <p className="text-base text-[#e0f2fe] leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Printed Coastal Wedding Menu Chapter: Banquet */}
        <div className="space-y-6">
          <div className="text-center space-y-2 pb-3 border-b border-white/25">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#fde68a]">
              Cena nupcial frente al mar
            </h3>
          </div>

          <ul className="space-y-7 text-center max-w-xl mx-auto">
            {MENU_BANQUET.map((item) => (
              <li key={item.title} className="space-y-1">
                <p className="text-sm font-bold text-[#7dd3fc]">{item.category}</p>
                <p className="font-serif text-xl font-bold text-white">{item.title}</p>
                <p className="text-base text-[#e0f2fe] leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Dietary / Allergies Notice (clean top/bottom hairline rules, no left colored border) */}
        <div className="py-6 border-y border-white/25 text-center max-w-2xl mx-auto space-y-2">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#fde68a]">
            Menús adaptados para alergias e intolerancias
          </h3>
          <p className="text-base text-white leading-relaxed">
            Si tienes alguna alergia, celiaquía, intolerancia o preferencia alimentaria, indícalo en
            el formulario de confirmación más abajo para que el equipo de cocina prepare tu plato
            adaptado con total tranquilidad.
          </p>
        </div>
      </div>
    </section>
  );
}
