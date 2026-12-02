import { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertCircle,
  Check,
  X,
  User,
  Users,
  Utensils,
  MessageSquareHeart,
  Anchor,
} from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import { RsvpData, AccessType } from '../types/wedding';
import { InkMarineDivider, InvitationBotanicalFrame, MonogramSeal } from './MarineFauna';

interface RsvpSectionProps {
  accessType: AccessType;
  accessCode: string;
}

const QUICK_ALLERGIES = [
  'Sin gluten',
  'Sin lactosa',
  'Frutos secos',
  'Marisco',
  'Vegetariano',
  'Vegano',
];

export function RsvpSection({ accessType, accessCode }: RsvpSectionProps) {
  const [fullName, setFullName] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no'>('yes');
  const [hasCompanion, setHasCompanion] = useState(false);
  const [companionName, setCompanionName] = useState('');
  const [fridayAttendance, setFridayAttendance] = useState<'yes' | 'no'>('yes');
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastConfirmation, setLastConfirmation] = useState<RsvpData | null>(() => {
    try {
      const saved = localStorage.getItem('juan_belen_wedding_rsvp');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const toggleAllergy = (item: string) => {
    setSelectedAllergies((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  const getCombinedAllergiesText = () => {
    const parts = [...selectedAllergies];
    if (dietaryNotes.trim()) parts.push(dietaryNotes.trim());
    return parts.length > 0 ? parts.join(', ') : 'Ninguna indicada';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setFormError('Escribe tu nombre y apellidos antes de enviar tu confirmación.');
      document.getElementById('fullNameInput')?.focus();
      return;
    }

    setFormError('');

    const combinedAllergies = [...selectedAllergies];
    if (dietaryNotes.trim()) combinedAllergies.push(dietaryNotes.trim());

    const confirmationPayload: RsvpData = {
      fullName: fullName.trim(),
      attendance,
      guestsCount: attendance === 'yes' && hasCompanion ? 2 : 1,
      companionName: attendance === 'yes' && hasCompanion ? companionName.trim() : undefined,
      fridayDinnerAttendance: accessType === 'family' ? fridayAttendance : undefined,
      allergies: combinedAllergies,
      allergiesOther: dietaryNotes.trim() || undefined,
      message: message.trim() || undefined,
      accessCodeUsed: accessCode,
      submittedAt: new Date().toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem('juan_belen_wedding_rsvp', JSON.stringify(confirmationPayload));
    } catch {
      // ignore storage errors
    }

    setLastConfirmation(confirmationPayload);
    setIsSubmitted(true);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (attendance === 'yes' && !prefersReducedMotion) {
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#93c5fd', '#b7d9be', '#f2b88c', '#ffffff'],
      });
    }

    const emailSubject = `Confirmación boda Belén y Juan - ${fullName.trim()} (${
      attendance === 'yes' ? 'Sí asiste' : 'No puede asistir'
    })`;

    const emailLines = [
      'Hola Belén y Juan,',
      '',
      'Aquí tenéis los datos de mi confirmación para vuestra boda en el Faro de Mazarrón:',
      '',
      `Nombre y apellidos: ${fullName.trim()}`,
      `Asistencia el sábado 17: ${
        attendance === 'yes'
          ? 'Sí, estaré allí celebrándolo con vosotros'
          : 'Lamentablemente no podré asistir'
      }`,
    ];

    if (accessType === 'family' && attendance === 'yes') {
      emailLines.push(
        `Cena familiar del viernes 16 a las 20:30: ${
          fridayAttendance === 'yes'
            ? 'Sí, asistiré a la cena familiar del viernes'
            : 'No podré el viernes, asistiré solo el sábado'
        }`
      );
    }

    emailLines.push(
      `Acompañante: ${
        attendance === 'yes' && hasCompanion && companionName.trim()
          ? companionName.trim()
          : 'Sin acompañante'
      }`,
      `Total de asistentes: ${attendance === 'yes' && hasCompanion ? 2 : 1}`,
      `Código de invitación: ${accessCode} (${accessType === 'family' ? 'Familia' : 'Amigos'})`,
      `Alergias o intolerancias alimentarias: ${getCombinedAllergiesText()}`,
      `Mensaje para los novios: ${message.trim() || 'Muchas felicidades'}`,
      '',
      'Un abrazo grande.'
    );

    const mailtoUrl = `mailto:${WEDDING_INFO.couple.contactEmail}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailLines.join('\n'))}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="confirmacion"
      data-parallax-section
      aria-labelledby="confirmation-heading"
      className="ocean-parallax-section w-full py-10 sm:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-4xl mx-auto">
        {/* Two-Tone Watercolor Stationery Confirmation Postcard */}
        <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-[#b6d8f2]/45 bg-white">
          {/* Top Prussian Ink Header Band with Subtle Grain & B y J Calligraphy Seal */}
          <header className="relative overflow-hidden bg-[#0b2742] text-white px-5 py-6 sm:px-9 sm:py-7 flex flex-col sm:flex-row items-center justify-between gap-4 border-b-2 border-[#f2cfa8]/45">
            <div aria-hidden="true" className="ocean-grain-overlay absolute inset-0 z-0" />
            <div className="relative z-10 space-y-1.5 text-center sm:text-left">
              <h2 id="confirmation-heading" className="fluid-section-title text-white">
                Confirma tu asistencia
              </h2>
              <p className="text-sm sm:text-base text-[#e3f1fc]">
                Respóndenos antes del 1 de junio de 2027 para organizar mesas y alergias en el faro.
              </p>
            </div>
            <MonogramSeal
              variant="dark"
              className="relative z-10 w-16 h-16 sm:w-18 sm:h-18 shrink-0"
            />
          </header>

          {/* Crisp Cotton-White High-Legibility Form Body (WCAG AAA contrast) */}
          <div className="surface-light relative bg-white text-[#0c2944] px-7 pt-6 pb-11 sm:px-11 sm:pt-8 sm:pb-12 overflow-hidden">
            {/* Continuous gap-free seagrass vines along left, right, and bottom of the confirmation card */}
            <InvitationBotanicalFrame edges="sides-bottom" className="opacity-80" />

            <div className="relative z-10 space-y-6">
              {lastConfirmation && !isSubmitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="px-4 py-3 rounded-2xl bg-white border-2 border-[#194c75] text-[#0c2944] text-sm sm:text-base"
                >
                  Ya registraste una respuesta como{' '}
                  <strong>{lastConfirmation.fullName}</strong> (
                  {lastConfirmation.attendance === 'yes' ? 'asiste' : 'no asiste'}). Puedes enviar el
                  formulario de nuevo si quieres modificar algo.
                </div>
              )}

              {isSubmitted ? (
                /* Stamped High-Contrast Watercolor Receipt */
                <div
                  role="status"
                  aria-live="polite"
                  className="py-4 space-y-6 text-center max-w-xl mx-auto"
                >
                  <div className="space-y-2">
                    <InkMarineDivider className="w-44 h-7 mx-auto" variant="light" />
                    <h3 className="font-script text-4xl sm:text-5xl font-bold text-[#0c2944]">
                      {attendance === 'yes'
                        ? `Te esperamos en el faro, ${fullName}`
                        : `Gracias por avisarnos, ${fullName}`}
                    </h3>
                    <p className="text-sm sm:text-base text-[#133b5e] leading-relaxed">
                      {attendance === 'yes'
                        ? 'Hemos guardado tu confirmación y preparado el correo para Belén y Juan. Qué alegría celebrarlo juntos junto al mar.'
                        : 'Sentimos que no puedas venir el sábado 17, pero te agradecemos mucho habernos avisado.'}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-white border-2 border-[#194c75]/30 text-left text-sm">
                    <div>
                      <dt className="font-bold text-[#194c75]">Sábado 17 a las 20:30</dt>
                      <dd className="text-[#0c2944] font-bold mt-0.5">
                        {attendance === 'yes' ? 'Asistencia confirmada' : 'No podrá asistir'}
                      </dd>
                    </div>

                    {attendance === 'yes' && (
                      <div>
                        <dt className="font-bold text-[#194c75]">Acompañante</dt>
                        <dd className="text-[#0c2944] font-bold mt-0.5">
                          {hasCompanion && companionName.trim()
                            ? companionName.trim()
                            : 'Sin acompañante'}
                        </dd>
                      </div>
                    )}

                    {accessType === 'family' && attendance === 'yes' && (
                      <div>
                        <dt className="font-bold text-[#194c75]">Cena familiar viernes 16</dt>
                        <dd className="text-[#0c2944] font-bold mt-0.5">
                          {fridayAttendance === 'yes' ? 'Asistirá a las 20:30 h' : 'Solo el sábado'}
                        </dd>
                      </div>
                    )}

                    <div>
                      <dt className="font-bold text-[#194c75]">Alergias e intolerancias</dt>
                      <dd className="text-[#0c2944] font-bold mt-0.5">
                        {getCombinedAllergiesText()}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="min-h-[48px] px-6 py-3 rounded-xl bg-[#0c2944] hover:bg-[#154269] text-white font-bold text-base cursor-pointer transition-colors"
                  >
                    Modificar o enviar otra confirmación
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {formError && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="flex items-start gap-3 p-4 rounded-2xl bg-[#7f1d1d] text-white text-sm sm:text-base font-semibold"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* ROW 1: Saturday Attendance Tactile Choice */}
                  <fieldset className="space-y-2.5">
                    <legend className="text-sm sm:text-base font-extrabold text-[#0c2944]">
                      ¿Nos acompañas el sábado 17 de julio a las 20:30 en el Faro de Mazarrón?
                    </legend>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label
                        className={`min-h-[54px] px-4 py-3 rounded-xl border-2 flex items-center justify-between gap-3 cursor-pointer text-base font-bold transition-colors focus-within:ring-3 focus-within:ring-[#0c2944] focus-within:ring-offset-2 ${
                          attendance === 'yes'
                            ? 'bg-[#0c2944] border-[#0c2944] text-white'
                            : 'bg-white border-[#0c2944]/35 text-[#0c2944] hover:border-[#0c2944]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="attendanceOption"
                          value="yes"
                          checked={attendance === 'yes'}
                          onChange={() => setAttendance('yes')}
                          className="sr-only"
                        />
                        <span>Sí, asistiré a la boda</span>
                        <span
                          aria-hidden="true"
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                            attendance === 'yes'
                              ? 'bg-[#b7d9be] text-[#0c2944]'
                              : 'border-2 border-[#0c2944]/30 text-transparent'
                          }`}
                        >
                          <Check className="w-4 h-4" />
                        </span>
                      </label>

                      <label
                        className={`min-h-[54px] px-4 py-3 rounded-xl border-2 flex items-center justify-between gap-3 cursor-pointer text-base font-bold transition-colors focus-within:ring-3 focus-within:ring-[#0c2944] focus-within:ring-offset-2 ${
                          attendance === 'no'
                            ? 'bg-[#0c2944] border-[#0c2944] text-white'
                            : 'bg-white border-[#0c2944]/30 text-[#0c2944] hover:border-[#0c2944]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="attendanceOption"
                          value="no"
                          checked={attendance === 'no'}
                          onChange={() => setAttendance('no')}
                          className="sr-only"
                        />
                        <span>No podré asistir</span>
                        <span
                          aria-hidden="true"
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                            attendance === 'no'
                              ? 'bg-[#f2cfa8] text-[#0c2944]'
                              : 'border-2 border-[#0c2944]/30 text-transparent'
                          }`}
                        >
                          <X className="w-4 h-4" />
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  {/* ROW 2: Balanced 2-Column Guest Name + Companion Choice */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#0c2944]/12">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="fullNameInput"
                        className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#0c2944]"
                      >
                        <User className="w-4 h-4 text-[#194c75]" aria-hidden="true" />
                        <span>Nombre y apellidos (obligatorio)</span>
                      </label>
                      <input
                        id="fullNameInput"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="Por ejemplo: Carmen García López"
                        aria-invalid={Boolean(formError)}
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border-2 border-[#0c2944]/35 focus:border-[#0c2944] text-[#0c2944] placeholder:text-[#475569] text-base font-medium transition-colors"
                      />
                    </div>

                    {attendance === 'yes' && (
                      <div className="space-y-1.5">
                        <span className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#0c2944]">
                          <Users className="w-4 h-4 text-[#194c75]" aria-hidden="true" />
                          <span>¿Vienes con acompañante?</span>
                        </span>

                        <div
                          role="group"
                          aria-label="Seleccionar si vienes con acompañante"
                          className="grid grid-cols-2 gap-2"
                        >
                          <button
                            type="button"
                            aria-pressed={!hasCompanion}
                            onClick={() => setHasCompanion(false)}
                            className={`min-h-[48px] px-3 py-2 rounded-xl border-2 font-bold text-sm cursor-pointer transition-colors ${
                              !hasCompanion
                                ? 'bg-[#0c2944] border-[#0c2944] text-white'
                                : 'bg-white border-[#0c2944]/30 text-[#0c2944] hover:bg-[#eaf4fc]'
                            }`}
                          >
                            Sin acompañante
                          </button>
                          <button
                            type="button"
                            aria-pressed={hasCompanion}
                            onClick={() => setHasCompanion(true)}
                            className={`min-h-[48px] px-3 py-2 rounded-xl border-2 font-bold text-sm cursor-pointer transition-colors ${
                              hasCompanion
                                ? 'bg-[#0c2944] border-[#0c2944] text-white'
                                : 'bg-white border-[#0c2944]/30 text-[#0c2944] hover:bg-[#eaf4fc]'
                            }`}
                          >
                            Con acompañante
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Companion Name Field on Pure White */}
                  {attendance === 'yes' && hasCompanion && (
                    <div className="space-y-1.5 rounded-2xl bg-white border-2 border-[#194c75]/40 p-4">
                      <label
                        htmlFor="companionNameInput"
                        className="block text-sm font-bold text-[#0c2944]"
                      >
                        Nombre y apellidos de tu acompañante
                      </label>
                      <input
                        id="companionNameInput"
                        type="text"
                        value={companionName}
                        onChange={(e) => setCompanionName(e.target.value)}
                        placeholder="Escribe el nombre completo de tu acompañante"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border-2 border-[#0c2944]/35 focus:border-[#0c2944] text-[#0c2944] placeholder:text-[#475569] text-base font-medium"
                      />
                    </div>
                  )}

                  {/* Friday Family Dinner Choice (only for FAMILIA27 when attending) */}
                  {accessType === 'family' && attendance === 'yes' && (
                    <fieldset className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-[#194c75] space-y-3">
                      <legend className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#0c2944]">
                        <Anchor className="w-4 h-4 text-[#194c75] shrink-0" aria-hidden="true" />
                        <span>
                          Cena familiar del viernes 16 a las 20:30 en el Faro de Mazarrón
                        </span>
                      </legend>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <label
                          className={`min-h-[48px] px-4 py-2.5 rounded-xl border-2 flex items-center justify-between gap-2 cursor-pointer text-sm sm:text-base font-bold transition-colors focus-within:ring-3 focus-within:ring-[#0c2944] focus-within:ring-offset-2 ${
                            fridayAttendance === 'yes'
                              ? 'bg-[#0c2944] border-[#0c2944] text-white'
                              : 'bg-white border-[#0c2944]/30 text-[#0c2944] hover:border-[#0c2944]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="fridayDinnerOption"
                            value="yes"
                            checked={fridayAttendance === 'yes'}
                            onChange={() => setFridayAttendance('yes')}
                            className="sr-only"
                          />
                          <span>Sí, voy el viernes 16</span>
                          {fridayAttendance === 'yes' && (
                            <Check className="w-4 h-4 text-[#b7d9be] shrink-0" aria-hidden="true" />
                          )}
                        </label>

                        <label
                          className={`min-h-[48px] px-4 py-2.5 rounded-xl border-2 flex items-center justify-between gap-2 cursor-pointer text-sm sm:text-base font-bold transition-colors focus-within:ring-3 focus-within:ring-[#0c2944] focus-within:ring-offset-2 ${
                            fridayAttendance === 'no'
                              ? 'bg-[#0c2944] border-[#0c2944] text-white'
                              : 'bg-white border-[#0c2944]/30 text-[#0c2944] hover:border-[#0c2944]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="fridayDinnerOption"
                            value="no"
                            checked={fridayAttendance === 'no'}
                            onChange={() => setFridayAttendance('no')}
                            className="sr-only"
                          />
                          <span>Solo asistiré el sábado</span>
                          {fridayAttendance === 'no' && (
                            <Check className="w-4 h-4 text-[#b7d9be] shrink-0" aria-hidden="true" />
                          )}
                        </label>
                      </div>
                    </fieldset>
                  )}

                  {/* ROW 3: Allergies Quick-Tap Grid + Detail Input (when attending) */}
                  {attendance === 'yes' && (
                    <div className="pt-4 border-t border-[#0c2944]/12 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <span className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#0c2944]">
                          <Utensils className="w-4 h-4 text-[#194c75]" aria-hidden="true" />
                          <span>Alergias o intolerancias alimentarias</span>
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-[#133b5e]">
                          Toca las que necesites para cocina
                        </span>
                      </div>

                      <div
                        role="group"
                        aria-label="Opciones frecuentes de alergias e intolerancias"
                        className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                      >
                        {QUICK_ALLERGIES.map((allergy) => {
                          const isActive = selectedAllergies.includes(allergy);
                          return (
                            <button
                              key={allergy}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => toggleAllergy(allergy)}
                              className={`min-h-[44px] px-3 py-2 rounded-xl border-2 font-bold text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                                isActive
                                  ? 'bg-[#0c2944] border-[#0c2944] text-white'
                                  : 'bg-white border-[#0c2944]/35 text-[#0c2944] hover:border-[#0c2944]'
                              }`}
                            >
                              {isActive && (
                                <Check className="w-4 h-4 text-[#b7d9be] shrink-0" aria-hidden="true" />
                              )}
                              <span>{allergy}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div>
                        <label htmlFor="dietaryInput" className="sr-only">
                          Otras alergias o aclaraciones para el menú
                        </label>
                        <input
                          id="dietaryInput"
                          type="text"
                          value={dietaryNotes}
                          onChange={(e) => setDietaryNotes(e.target.value)}
                          placeholder="Otra alergia o aclaración para tu menú (opcional)"
                          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border-2 border-[#0c2944]/30 focus:border-[#0c2944] text-[#0c2944] placeholder:text-[#475569] text-base font-medium transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  {/* ROW 4: Personal Message (zero song requests!) */}
                  <div className="pt-4 border-t border-[#0c2944]/12 space-y-2">
                    <label
                      htmlFor="coupleMessageInput"
                      className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#0c2944]"
                    >
                      <MessageSquareHeart className="w-4 h-4 text-[#194c75]" aria-hidden="true" />
                      <span>Mensaje para Belén y Juan (opcional)</span>
                    </label>
                    <textarea
                      id="coupleMessageInput"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Si quieres dejarnos unas palabras o un saludo, escríbelo aquí"
                      className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#0c2944]/30 focus:border-[#0c2944] text-[#0c2944] placeholder:text-[#475569] text-base font-medium resize-y transition-colors"
                    />
                  </div>

                  {/* Submit Area */}
                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      className="w-full min-h-[54px] py-3.5 px-6 rounded-xl bg-[#0c2944] hover:bg-[#194c75] text-white font-extrabold text-base sm:text-lg cursor-pointer transition-colors shadow-md"
                    >
                      Enviar mi confirmación a los novios
                    </button>

                    <p className="text-xs sm:text-sm text-[#133b5e] text-center font-medium">
                      Se guardará tu respuesta y se abrirá un correo preparado para{' '}
                      <strong className="text-[#0c2944]">{WEDDING_INFO.couple.contactEmail}</strong>.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
