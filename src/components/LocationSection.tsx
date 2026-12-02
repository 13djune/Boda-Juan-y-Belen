import { WEDDING_INFO } from '../data/weddingData';
import { LighthouseIllustration, CoastalWaveOrnament } from './MarineFauna';

export function LocationSection() {
  return (
    <section
      id="ubicacion"
      aria-labelledby="location-heading"
      className="w-full py-14 sm:py-20 px-5 sm:px-6 lg:px-8 border-b border-white/20"
    >
      <div className="w-full max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <LighthouseIllustration
            variant="dark"
            className="w-32 h-28 sm:w-36 sm:h-32 mx-auto"
          />
          <h2 id="location-heading" className="fluid-section-title font-bold text-white">
            Nos vemos en el Faro de Mazarrón
          </h2>
          <CoastalWaveOrnament className="w-24 h-4 mx-auto text-[#fde68a]" />
          <p className="text-base sm:text-lg font-semibold text-[#fde68a]">
            {WEDDING_INFO.couple.venue}
          </p>
          <p className="text-base text-[#e0f2fe] leading-relaxed">
            {WEDDING_INFO.couple.address}. Un mirador privilegiado sobre la bahía donde la brisa
            mediterránea y la luz del faro acompañarán toda la velada.
          </p>
        </div>

        {/* Functional Map Frame */}
        <div className="space-y-4">
          <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden border-2 border-white/25 bg-[#021222]">
            <iframe
              title="Mapa de ubicación del Faro Puerto de Mazarrón en Calle Cuesta del Faro"
              src={WEDDING_INFO.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Mobile-First GPS Buttons (48px+ touch targets, zero arrows) */}
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={WEDDING_INFO.googleMapsDirectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#fbbf24] hover:bg-[#fcd34d] text-[#02101e] font-bold text-base inline-flex items-center justify-center text-center transition-colors"
              aria-label="Abrir la dirección del Faro de Mazarrón en Google Maps (se abre en una pestaña nueva)"
            >
              Abrir en Google Maps
            </a>

            <a
              href={WEDDING_INFO.appleMapsDirectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#021222] hover:bg-[#062440] text-white border-2 border-white font-bold text-base inline-flex items-center justify-center text-center transition-colors"
              aria-label="Abrir la dirección del Faro de Mazarrón en Apple Maps (se abre en una pestaña nueva)"
            >
              Abrir en Apple Maps
            </a>
          </div>
        </div>

        {/* Open Editorial Practical Information (no boxed cards) */}
        <div className="pt-8 border-t border-white/20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2 max-w-prose">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Aparcamiento junto al faro
            </h3>
            <p className="text-base text-[#e0f2fe] leading-relaxed">
              Disponéis de zonas de estacionamiento señalizadas en los alrededores de la Cuesta del
              Faro y en la explanada de acceso. El paseo hasta la terraza es breve y tiene vistas
              directas al mar.
            </p>
          </div>

          <div className="space-y-2 max-w-prose">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Alojamiento en Puerto de Mazarrón
            </h3>
            <p className="text-base text-[#e0f2fe] leading-relaxed">
              En el paseo marítimo del Puerto de Mazarrón encontraréis hoteles y apartamentos a solo
              cinco o diez minutos del faro, una opción ideal para descansar después de la fiesta
              sin desplazamientos largos.
            </p>
          </div>
        </div>

        {/* Practical Advice List */}
        <div className="pt-8 border-t border-white/20 space-y-5">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
            Recomendaciones para disfrutar de la noche junto al mar
          </h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
            <div>
              <dt className="text-base font-bold text-[#fde68a]">Puntualidad al llegar</dt>
              <dd className="text-base text-[#e0f2fe] mt-1 leading-relaxed">
                Si no queréis perderos cosas, sed puntuales. La celebración comienza a las 20:30 h
                aprovechando la puesta de sol sobre el mar.
              </dd>
            </div>

            <div>
              <dt className="text-base font-bold text-[#fde68a]">Vestimenta veraniega</dt>
              <dd className="text-base text-[#e0f2fe] mt-1 leading-relaxed">
                No hace falta llevar chaqueta y corbata. Venid con ropa elegante pero fresca para
                estar a gusto durante la noche de julio.
              </dd>
            </div>

            <div>
              <dt className="text-base font-bold text-[#fde68a]">Calzado cómodo</dt>
              <dd className="text-base text-[#e0f2fe] mt-1 leading-relaxed">
                Se recomienda ir con zapato cómodo para disfrutar sin molestias de los miradores del
                faro y del baile exterior.
              </dd>
            </div>

            <div>
              <dt className="text-base font-bold text-[#fde68a]">Alergias e intolerancias</dt>
              <dd className="text-base text-[#e0f2fe] mt-1 leading-relaxed">
                Indicadnos cualquier alergia o intolerancia alimentaria en el formulario de
                confirmación para preparar un menú completamente adaptado.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
