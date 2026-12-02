import { useState } from 'react';
import confetti from 'canvas-confetti';
import { KeyRound, AlertCircle } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import { AccessType } from '../types/wedding';
import {
  InvitationBotanicalFrame,
  InkMarineDivider,
  SchoolOfFish,
  UserStarfishIcon,
  UserBubblesIcon,
} from './MarineFauna';

interface AccessGateProps {
  onUnlock: (type: AccessType, codeUsed: string) => void;
}

export function AccessGate({ onUnlock }: AccessGateProps) {
  const [inputCode, setInputCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const triggerConfetti = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#93c5fd', '#b7d9be', '#f2b88c', '#0c2944'],
    });
  };

  const validateCode = (rawCode: string) => {
    const cleaned = rawCode.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg('Escribe el código de tu invitación para poder entrar.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    if (cleaned === WEDDING_INFO.codes.family || cleaned === 'FAMILIA') {
      triggerConfetti();
      setTimeout(() => {
        onUnlock('family', WEDDING_INFO.codes.family);
        setIsSubmitting(false);
      }, 300);
    } else if (cleaned === WEDDING_INFO.codes.friends || cleaned === 'AMIGOS') {
      triggerConfetti();
      setTimeout(() => {
        onUnlock('friends', WEDDING_INFO.codes.friends);
        setIsSubmitting(false);
      }, 300);
    } else {
      setTimeout(() => {
        setErrorMsg(
          'Ese código no coincide con ninguno de los códigos de la boda. Prueba con FAMILIA27 o AMIGOS27.'
        );
        setIsSubmitting(false);
      }, 200);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    validateCode(inputCode);
  };

  const handleQuickAccess = (code: string) => {
    setInputCode(code);
    validateCode(code);
  };

  return (
    <main
      aria-label="Acceso a la invitación de boda de Belén y Juan"
      className="surface-light relative min-h-screen ocean-gate-bg flex flex-col items-center justify-center px-4 py-8 sm:p-6 overflow-hidden"
    >
      {/* Subtle watercolor paper grain & marine silhouettes strictly behind the invitation sheet */}
      <div aria-hidden="true" className="ocean-grain-light absolute inset-0 z-0" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0">
        <div className="absolute top-[7%] left-[4%] text-[#0c2944] opacity-12 sea-cruise">
          <SchoolOfFish className="w-28 h-28 sm:w-44 sm:h-44" />
        </div>
        <div className="absolute top-[10%] right-[6%] text-[#0c2944] opacity-12 sea-drift-slow">
          <UserBubblesIcon className="w-10 h-10 sm:w-14 sm:h-14" />
        </div>
        <div className="absolute bottom-[6%] right-[5%] text-[#e8b892] opacity-30 sea-drift-slow">
          <UserStarfishIcon className="w-14 h-14 sm:w-20 sm:h-20 rotate-12" />
        </div>
      </div>

      {/* Watercolor Cotton-Paper Wedding Invitation Card */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl p-2.5 sm:p-3 shadow-2xl border border-[#0c2944]/20 text-[#0c2944]">
        <div className="relative watercolor-sheet-wash rounded-2xl border border-[#0c2944]/15 px-7 py-9 sm:px-10 sm:py-10 overflow-hidden">
          {/* Continuous gap-free ink & sage seagrass garland around all four edges */}
          <InvitationBotanicalFrame edges="all" />

          <div className="relative z-10 space-y-5">
            <header className="text-center space-y-3 pt-2">
              {/* Authentic Watercolor Illustration of the Faro de Mazarrón */}
              <div className="mx-auto max-w-[300px] rounded-xl overflow-hidden bg-white p-1.5 shadow-sm border border-[#0c2944]/15">
                <img
                  src="/assets/aistudio/IMG_1468_df7bd500.png"
                  alt="Ilustración en acuarela del Faro de Mazarrón al atardecer junto al mar"
                  className="w-full h-auto rounded-lg block"
                />
              </div>

              <div className="space-y-1">
                <p className="font-script text-3xl sm:text-4xl font-bold text-[#154269] leading-tight">
                  Nos casamos
                </p>
                <h1 className="font-script text-5xl sm:text-6xl font-bold text-[#0c2944] leading-none">
                  Belén y Juan
                </h1>
                <InkMarineDivider className="w-44 h-7 mx-auto pt-1" variant="light" />
              </div>

              <p className="font-serif text-base sm:text-lg text-[#0c2944] font-semibold leading-snug">
                El evento se celebrará en el <strong className="font-bold">Faro de Mazarrón</strong> el{' '}
                <strong className="font-bold">17 de julio de 2027</strong> a las{' '}
                <strong className="font-bold">20:30</strong>.
              </p>
            </header>

            <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
              <div className="space-y-2">
                <label
                  htmlFor="accessCodeInput"
                  className="block text-sm font-bold text-[#0c2944]"
                >
                  Código de tu invitación (obligatorio)
                </label>
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#0c2944]"
                  >
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <input
                    id="accessCodeInput"
                    type="text"
                    value={inputCode}
                    onChange={(e) => {
                      setInputCode(e.target.value.toUpperCase());
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="FAMILIA27 o AMIGOS27"
                    className="w-full min-h-[48px] pl-12 pr-4 py-3 rounded-xl bg-white border-2 border-[#0c2944] text-[#0c2944] placeholder:text-[#475569] font-bold tracking-wider text-base uppercase"
                    autoComplete="off"
                    autoCapitalize="characters"
                    required
                    aria-invalid={Boolean(errorMsg)}
                    aria-describedby={errorMsg ? 'code-error' : 'code-help'}
                  />
                </div>

                <p id="code-help" className="text-sm text-[#103454] font-medium">
                  Escribe el código de tu sobre o pulsa directamente tu acceso más abajo.
                </p>

                {errorMsg && (
                  <div
                    id="code-error"
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-2.5 p-3.5 text-sm bg-[#7f1d1d] rounded-xl text-white font-semibold"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] py-3.5 px-6 rounded-xl bg-[#0c2944] hover:bg-[#154269] text-white font-bold text-base transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
              >
                {isSubmitting ? 'Abriendo la invitación...' : 'Abrir nuestra invitación'}
              </button>
            </form>

            <section
              aria-labelledby="codigos-heading"
              className="pt-4 border-t border-[#0c2944]/20 space-y-3"
            >
              <h2 id="codigos-heading" className="text-sm font-bold text-[#0c2944] text-center">
                Accesos directos según tu invitación
              </h2>

              <div className="grid grid-cols-1 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleQuickAccess(WEDDING_INFO.codes.family)}
                  className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-white hover:bg-[#eaf4fc] text-[#0c2944] border-2 border-[#0c2944] transition-colors text-left cursor-pointer"
                >
                  <span className="block font-bold text-base tracking-wide">
                    {WEDDING_INFO.codes.family}
                  </span>
                  <span className="block text-sm text-[#103454] font-medium">
                    Familia: cena del viernes 16 y boda del sábado 17
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickAccess(WEDDING_INFO.codes.friends)}
                  className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-white hover:bg-[#eaf4fc] text-[#0c2944] border-2 border-[#0c2944] transition-colors text-left cursor-pointer"
                >
                  <span className="block font-bold text-base tracking-wide">
                    {WEDDING_INFO.codes.friends}
                  </span>
                  <span className="block text-sm text-[#103454] font-medium">
                    Amigos: invitación para la boda del sábado 17 a las 20:30
                  </span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
