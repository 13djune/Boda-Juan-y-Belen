import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { WEDDING_INFO, WEDDING_DATE } from '../data/weddingData';
import { downloadIcsFile } from '../utils/calendar';
import { AccessType } from '../types/wedding';
import { InkMarineDivider, InvitationBotanicalFrame } from './MarineFauna';

interface HeroSectionProps {
  accessType: AccessType;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ accessType, onNavigate }: HeroSectionProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = WEDDING_DATE.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDownloadCalendar = () => {
    downloadIcsFile(accessType === 'family');
  };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="surface-light relative ocean-surface-bg text-[#0c2944] pt-5 sm:pt-9 pb-9 sm:pb-14 overflow-hidden"
    >
      {/* Subtle watercolor paper grain + delicate sunlit surface caustics strictly behind content */}
      <div aria-hidden="true" className="ocean-grain-light absolute inset-0 z-0" />
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 320"
        preserveAspectRatio="xMidYMax slice"
        className="ocean-caustic-surface ocean-caustic-drift-a pointer-events-none select-none absolute inset-x-0 bottom-0 w-full h-56 opacity-25 text-white z-0"
        fill="none"
      >
        <path
          d="M-20 190 Q180 120 380 200 T780 180 T1220 210"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M40 250 Q260 190 480 260 T920 230 T1240 265"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M120 140 C260 210 390 150 530 225 C670 160 820 230 980 175"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Watercolor Faro de Mazarrón Print + Countdown (first on mobile for immediate warmth, right on desktop) */}
          <div className="lg:col-span-6 lg:order-2 space-y-4">
            <figure className="relative bg-white rounded-3xl p-2.5 sm:p-3.5 shadow-xl border border-[#0c2944]/15 max-w-xl mx-auto">
              <div className="rounded-2xl overflow-hidden bg-white">
                <img
                  src="/assets/aistudio/IMG_1468_df7bd500.png"
                  alt="Ilustración en acuarela del Faro de Mazarrón al atardecer frente al mar"
                  className="w-full h-auto block"
                />
              </div>
            </figure>

            {/* Crisp High-Contrast Countdown Bar on Pure White */}
            <div
              aria-label="Cuenta atrás hasta el sábado 17 de julio de 2027"
              className="bg-white rounded-2xl border-2 border-[#0c2944]/15 px-3 py-3.5 shadow-md max-w-md mx-auto"
            >
              <dl className="grid grid-cols-4 divide-x divide-[#0c2944]/15 text-center">
                <div className="px-1">
                  <dd className="fluid-countdown font-extrabold text-[#0c2944]">
                    {timeLeft.days}
                  </dd>
                  <dt className="text-xs font-bold text-[#143d61] mt-0.5">Días</dt>
                </div>
                <div className="px-1">
                  <dd className="fluid-countdown font-extrabold text-[#0c2944]">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </dd>
                  <dt className="text-xs font-bold text-[#143d61] mt-0.5">Horas</dt>
                </div>
                <div className="px-1">
                  <dd className="fluid-countdown font-extrabold text-[#0c2944]">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </dd>
                  <dt className="text-xs font-bold text-[#143d61] mt-0.5">Min</dt>
                </div>
                <div className="px-1">
                  <dd className="fluid-countdown font-extrabold text-[#0c2944]">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </dd>
                  <dt className="text-xs font-bold text-[#143d61] mt-0.5">Seg</dt>
                </div>
              </dl>
            </div>
          </div>

          {/* Artisanal Invitation Letter Column matching the physical card */}
          <div className="lg:col-span-6 lg:order-1 space-y-5">
            <div className="relative bg-white/95 rounded-3xl p-2 shadow-lg border border-[#0c2944]/15">
              <div className="relative watercolor-sheet-wash rounded-2xl border border-[#0c2944]/12 px-7 py-9 sm:px-10 sm:py-10 text-center overflow-hidden">
                {/* Continuous gap-free hand-sketched ink & sage botanical marine wreath */}
                <InvitationBotanicalFrame edges="all" />

                <div className="relative z-10 space-y-4 py-1">
                  <p className="font-serif text-base sm:text-lg text-[#0c2944] leading-relaxed font-medium">
                    Hay momentos en la <strong className="font-bold">vida</strong> que son muy
                    especiales por sí mismos, pero al compartirlos con personas tan especiales como
                    tú, se convierten en momentos imposibles de olvidar.
                  </p>

                  <p className="font-serif text-base sm:text-lg text-[#0c2944] leading-relaxed font-medium">
                    Te queremos invitar a una{' '}
                    <strong className="font-bold">inolvidable fiesta</strong> entre dos familias
                    donde sabemos que vamos a disfrutar al máximo.
                  </p>

                  <div className="pt-1 space-y-1">
                    <h1 id="hero-heading" className="fluid-script-title text-[#0c2944]">
                      Nos casamos
                    </h1>
                    <p className="font-script text-3xl sm:text-4xl font-bold text-[#143d61]">
                      {WEDDING_INFO.couple.fullName}
                    </p>
                  </div>

                  <InkMarineDivider className="w-48 h-7 mx-auto" variant="light" />
                </div>
              </div>
            </div>

            {/* Ultra-Scannable Key Facts Strip on Pure Solid White */}
            <ul className="space-y-2.5 text-left bg-white rounded-2xl border-2 border-[#0c2944]/15 p-4 shadow-sm">
              <li className="flex items-center gap-3 text-sm sm:text-base font-bold text-[#0c2944]">
                <Calendar className="w-5 h-5 text-[#1a4d75] shrink-0" aria-hidden="true" />
                <span>Sábado 17 de julio de 2027</span>
              </li>
              <li className="flex items-center gap-3 text-sm sm:text-base font-bold text-[#0c2944]">
                <Clock className="w-5 h-5 text-[#1a4d75] shrink-0" aria-hidden="true" />
                <span>20:30 h en punto con la puesta de sol</span>
              </li>
              <li className="flex items-center gap-3 text-sm sm:text-base font-bold text-[#0c2944]">
                <MapPin className="w-5 h-5 text-[#1a4d75] shrink-0" aria-hidden="true" />
                <span>{WEDDING_INFO.couple.venueShort}, Puerto de Mazarrón</span>
              </li>
            </ul>

            {accessType === 'family' && (
              <div className="text-left bg-[#0c2944] text-white rounded-2xl px-4 py-3.5 space-y-0.5 shadow-sm">
                <p className="text-xs sm:text-sm font-bold text-[#f2cfa8]">
                  Invitación familiar incluida
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  Cena familiar el viernes 16 a las 20:30 h en el Faro de Mazarrón.
                </p>
              </div>
            )}

            {/* Mobile-First Primary Actions (48px+ targets, zero arrows) */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('confirmacion')}
                className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl bg-[#0c2944] hover:bg-[#154269] text-white font-bold text-base cursor-pointer transition-colors shadow-sm"
              >
                Confirmar asistencia
              </button>

              <button
                type="button"
                onClick={handleDownloadCalendar}
                className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl bg-white hover:bg-[#e8f4fc] text-[#0c2944] border-2 border-[#0c2944] font-bold text-base cursor-pointer transition-colors"
              >
                Guardar en calendario
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
