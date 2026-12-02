import { useState, useRef, useEffect } from 'react';
import {
  Anchor,
  Heart,
  Wine,
  UtensilsCrossed,
  Music,
  Coffee,
  Clock,
  Compass,
  Camera,
  Shirt,
  Footprints,
  Utensils,
  MapPin,
  Car,
  BedDouble,
  X,
} from 'lucide-react';
import {
  WEDDING_INFO,
  TIMELINE_EVENTS,
  FAMILY_FRIDAY_TIMELINE_EVENT,
  MENU_COCKTAIL,
  MENU_BANQUET,
} from '../data/weddingData';
import { AccessType, UploadedMemory } from '../types/wedding';
import {
  CompassRose,
  InvitationBotanicalFrame,
  InkMarineDivider,
  UserStarfishIcon,
} from './MarineFauna';

export type NotebookTabId = 'cronograma' | 'ubicacion' | 'menu' | 'recuerdos';

interface WeddingNotebookProps {
  accessType: AccessType;
  activeTab: NotebookTabId;
  onTabChange: (tab: NotebookTabId) => void;
}

const TABS: { id: NotebookTabId; label: string; icon: typeof Clock }[] = [
  { id: 'cronograma', label: 'Horario y guía', icon: Clock },
  { id: 'ubicacion', label: 'El Faro', icon: Compass },
  { id: 'menu', label: 'Menú', icon: UtensilsCrossed },
  { id: 'recuerdos', label: 'Fotos y regalo', icon: Camera },
];

function getEventIcon(iconName: string, id: string) {
  if (id === 't0-family') return Anchor;
  if (id === 't5') return Coffee;
  switch (iconName) {
    case 'heart':
      return Heart;
    case 'glass':
      return Wine;
    case 'utensils':
      return UtensilsCrossed;
    case 'music':
      return Music;
    default:
      return Clock;
  }
}

export function WeddingNotebook({
  accessType,
  activeTab,
  onTabChange,
}: WeddingNotebookProps) {
  const [memories, setMemories] = useState<UploadedMemory[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<UploadedMemory | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const events =
    accessType === 'family'
      ? [FAMILY_FRIDAY_TIMELINE_EVENT, ...TIMELINE_EVENTS]
      : TIMELINE_EVENTS;

  useEffect(() => {
    if (!selectedPhoto) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  const handleFilesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newMemories: UploadedMemory[] = Array.from(files).map((file, idx) => ({
      id: `mem-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      name: file.name,
      timestamp: 'Añadida ahora',
    }));

    setMemories((prev) => [...newMemories, ...prev]);
    e.target.value = '';
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = TABS[(idx + 1) % TABS.length];
      onTabChange(next.id);
      document.getElementById(`tab-${next.id}`)?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = TABS[(idx - 1 + TABS.length) % TABS.length];
      onTabChange(prev.id);
      document.getElementById(`tab-${prev.id}`)?.focus();
    }
  };

  return (
    <section
      id="cuaderno"
      data-parallax-section
      aria-labelledby="notebook-heading"
      className="ocean-parallax-section w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-5xl mx-auto space-y-6">
        {/* Calligraphic Ocean Header floating above the cotton-paper folio */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 px-1">
          <div className="space-y-1.5">
            <h2 id="notebook-heading" className="fluid-section-title text-white">
              Todo sobre el gran fin de semana
            </h2>
            <p className="text-sm sm:text-base text-[#e3f1fc]">
              Toca cada pestaña para ver el horario, el mapa del faro, el menú o las fotos.
            </p>
          </div>
          <CompassRose className="w-11 h-11 text-[#f2cfa8] hidden sm:block shrink-0" />
        </div>

        {/* Crisp Cotton-White Invitation Folio framed with Hand-Sketched Seagrass & Bubbles */}
        <div className="surface-light relative bg-white text-[#0c2944] rounded-3xl p-2 sm:p-3 shadow-2xl border-2 border-[#b6d8f2]/50">
          <div className="relative rounded-2xl border border-[#0c2944]/15 px-7 py-9 sm:px-11 sm:py-11 overflow-hidden">
            {/* Continuous gap-free hand-sketched ink & sage botanical frame hugging the entire folio */}
            <InvitationBotanicalFrame edges="all" className="opacity-85" />

            <div className="relative z-10 space-y-6">
              {/* Tactile Watercolor Sky-Blue Tab Bar (48px+ touch targets, WCAG AAA) */}
              <div
                role="tablist"
                aria-label="Capítulos de la invitación de boda"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#eaf4fc] border border-[#0c2944]/18"
              >
                {TABS.map((tab, idx) => {
                  const isSelected = activeTab === tab.id;
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      id={`tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`panel-${tab.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => onTabChange(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`min-h-[48px] px-3 py-2.5 rounded-xl font-bold text-sm sm:text-base transition-colors cursor-pointer flex items-center justify-center gap-2 text-center ${
                        isSelected
                          ? 'bg-[#0c2944] text-white shadow-sm'
                          : 'bg-transparent text-[#0c2944] hover:bg-white'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* PANEL 1: HORARIO SCANNABLE + 4 CLAVES DE INVITADO */}
              {activeTab === 'cronograma' && (
                <div
                  id="panel-cronograma"
                  role="tabpanel"
                  aria-labelledby="tab-cronograma"
                  className="space-y-6"
                >
                  {accessType === 'family' && (
                    <div className="rounded-2xl bg-white border-2 border-[#194c75] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0c2944]">
                          Cena familiar del viernes 16 de julio
                        </h3>
                        <p className="text-sm sm:text-base text-[#133b5e] font-medium">
                          Nos vemos el viernes 16 a las 20:30 h en el Faro de Mazarrón para cenar en
                          familia frente al mar antes del gran sábado.
                        </p>
                      </div>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-[#0c2944] tabular-nums shrink-0">
                        20:30 h
                      </span>
                    </div>
                  )}

                  {/* Dynamic Horizontal Time Rows (instant scanning on pure white) */}
                  <ol className="divide-y divide-[#0c2944]/12">
                    {events.map((event) => {
                      const Icon = getEventIcon(event.iconName, event.id);
                      return (
                        <li
                          key={event.id}
                          className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-4 items-start"
                        >
                          <div className="sm:col-span-3 flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className="w-10 h-10 rounded-full bg-[#eaf4fc] border border-[#0c2944]/30 text-[#0c2944] flex items-center justify-center shrink-0"
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <div>
                              <p className="font-serif text-2xl font-bold text-[#0c2944] tabular-nums leading-none">
                                {event.time} h
                              </p>
                              {event.dayLabel && (
                                <p className="text-xs font-bold text-[#194c75] mt-1">
                                  {event.dayLabel}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="sm:col-span-9 space-y-1">
                            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0c2944] leading-snug">
                              {event.title}
                            </h3>
                            <p className="text-sm sm:text-base text-[#133b5e] leading-relaxed">
                              {event.description}
                            </p>
                            <p className="text-xs sm:text-sm font-bold text-[#194c75]">
                              {event.location}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>

                  {/* Scannable 4-Item Practical Guest Band on Pure White */}
                  <div className="rounded-2xl bg-white border-2 border-[#0c2944]/15 p-4 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0c2944]">
                        Cuatro consejos rápidos para venir al faro
                      </h3>
                      <InkMarineDivider className="w-36 h-6 hidden sm:block shrink-0" variant="light" />
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 w-9 h-9 rounded-xl bg-[#0c2944] text-white flex items-center justify-center shrink-0"
                        >
                          <Shirt className="w-4 h-4" />
                        </span>
                        <div>
                          <dt className="font-bold text-[#0c2944]">Sin chaqueta ni corbata</dt>
                          <dd className="text-[#133b5e] font-medium">
                            No hace falta llevar chaqueta y corbata. Ropa cómoda y fresca para julio.
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 w-9 h-9 rounded-xl bg-[#0c2944] text-white flex items-center justify-center shrink-0"
                        >
                          <Footprints className="w-4 h-4" />
                        </span>
                        <div>
                          <dt className="font-bold text-[#0c2944]">Zapato cómodo recomendado</dt>
                          <dd className="text-[#133b5e] font-medium">
                            Se recomienda ir con zapato cómodo para los miradores del faro y el baile.
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 w-9 h-9 rounded-xl bg-[#0c2944] text-white flex items-center justify-center shrink-0"
                        >
                          <Clock className="w-4 h-4" />
                        </span>
                        <div>
                          <dt className="font-bold text-[#0c2944]">Puntualidad a las 20:30 h</dt>
                          <dd className="text-[#133b5e] font-medium">
                            Si no queréis perderos cosas, sed puntuales para empezar con el atardecer.
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 w-9 h-9 rounded-xl bg-[#0c2944] text-white flex items-center justify-center shrink-0"
                        >
                          <Utensils className="w-4 h-4" />
                        </span>
                        <div>
                          <dt className="font-bold text-[#0c2944]">Alergias e intolerancias</dt>
                          <dd className="text-[#133b5e] font-medium">
                            Márcalas en la tarjeta de confirmación de abajo y adaptaremos tu menú.
                          </dd>
                        </div>
                      </div>
                    </dl>
                  </div>
                </div>
              )}

              {/* PANEL 2: ASYMMETRIC SPLIT FOR EL FARO & MAPA */}
              {activeTab === 'ubicacion' && (
                <div
                  id="panel-ubicacion"
                  role="tabpanel"
                  aria-labelledby="tab-ubicacion"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  {/* Left Details Column with Watercolor Print Thumbnail */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-28 rounded-xl overflow-hidden bg-white p-1 border border-[#0c2944]/20 shadow-sm shrink-0">
                        <img
                          src="/assets/aistudio/IMG_1468_df7bd500.png"
                          alt="Ilustración en acuarela del Faro de Mazarrón al atardecer"
                          className="w-full h-auto rounded-lg block"
                        />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-serif text-2xl font-bold text-[#0c2944]">
                          {WEDDING_INFO.couple.venueShort}
                        </h3>
                        <p className="text-sm font-bold text-[#194c75] flex items-start gap-1.5">
                          <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{WEDDING_INFO.couple.address}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <a
                        href={WEDDING_INFO.googleMapsDirectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#0c2944] hover:bg-[#154269] text-white font-bold text-base inline-flex items-center justify-center text-center transition-colors"
                        aria-label="Abrir la dirección del Faro de Mazarrón en Google Maps (se abre en una pestaña nueva)"
                      >
                        Abrir en Google Maps
                      </a>

                      <a
                        href={WEDDING_INFO.appleMapsDirectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#eaf4fc] hover:bg-[#d5e9f9] text-[#0c2944] border-2 border-[#0c2944] font-bold text-base inline-flex items-center justify-center text-center transition-colors"
                        aria-label="Abrir la dirección del Faro de Mazarrón en Apple Maps (se abre en una pestaña nueva)"
                      >
                        Abrir en Apple Maps
                      </a>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-[#0c2944]/15 text-sm">
                      <div className="flex items-start gap-2.5">
                        <Car className="w-5 h-5 text-[#194c75] shrink-0 mt-0.5" aria-hidden="true" />
                        <p className="text-[#133b5e] font-medium">
                          <strong className="text-[#0c2944]">Aparcamiento:</strong> zonas señalizadas
                          junto a la Cuesta del Faro y la explanada de acceso.
                        </p>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <BedDouble
                          className="w-5 h-5 text-[#194c75] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-[#133b5e] font-medium">
                          <strong className="text-[#0c2944]">Alojamiento:</strong> hoteles y
                          apartamentos en el paseo marítimo a cinco minutos del faro.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Interactive Map Column */}
                  <div className="lg:col-span-7">
                    <div className="w-full h-64 sm:h-80 lg:h-[360px] rounded-2xl overflow-hidden border-2 border-[#0c2944]/20 bg-[#eaf4fc]">
                      <iframe
                        title="Mapa de ubicación del Faro Puerto de Mazarrón en Calle Cuesta del Faro"
                        src={WEDDING_INFO.googleMapsEmbedUrl}
                        className="w-full h-full border-0"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* PANEL 3: DYNAMIC TWO-COLUMN MINUTA DEL BANQUETE */}
              {activeTab === 'menu' && (
                <div
                  id="panel-menu"
                  role="tabpanel"
                  aria-labelledby="tab-menu"
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Left Tasting Column: Cocktail on Pure White with Prussian border */}
                    <div className="lg:col-span-5 rounded-2xl bg-white border-2 border-[#194c75]/25 p-5 space-y-4">
                      <div className="space-y-1 border-b border-[#0c2944]/18 pb-3">
                        <h3 className="font-serif text-2xl font-bold text-[#0c2944]">
                          Cóctel al atardecer
                        </h3>
                        <p className="text-xs sm:text-sm font-bold text-[#194c75]">
                          Aperitivos en las terrazas del faro
                        </p>
                      </div>
                      <ul className="space-y-3.5">
                        {MENU_COCKTAIL.map((item) => (
                          <li key={item.title} className="space-y-0.5">
                            <p className="font-serif text-lg font-bold text-[#0c2944]">
                              {item.title}
                            </p>
                            <p className="text-sm text-[#133b5e] leading-snug">
                              {item.description}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right Crisp White Banquet Sheet */}
                    <div className="lg:col-span-7 p-1 sm:p-3 space-y-4">
                      <div className="space-y-1 border-b border-[#0c2944]/15 pb-3">
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0c2944]">
                          Cena nupcial frente al mar
                        </h3>
                        <p className="text-xs sm:text-sm font-bold text-[#194c75]">
                          Productos de la bahía de Mazarrón y la huerta murciana
                        </p>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                        {MENU_BANQUET.map((item) => (
                          <li key={item.title} className="space-y-0.5">
                            <p className="text-xs font-extrabold uppercase tracking-wider text-[#194c75]">
                              {item.category}
                            </p>
                            <p className="font-serif text-lg font-bold text-[#0c2944] leading-snug">
                              {item.title}
                            </p>
                            <p className="text-sm text-[#133b5e] leading-snug">
                              {item.description}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* High-Contrast Prussian Ocean Strip for Allergies */}
                  <div className="rounded-2xl bg-[#0c2944] text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p className="text-sm sm:text-base font-bold text-[#f2cfa8]">
                      Menús adaptados para alergias e intolerancias
                    </p>
                    <p className="text-sm text-[#e3f1fc]">
                      Marca tus necesidades alimentarias al confirmar abajo y cocina preparará tu
                      plato adaptado.
                    </p>
                  </div>
                </div>
              )}

              {/* PANEL 4: HIGH-CONTRAST LIGHT/DARK SPLIT FOR FOTOS & REGALO */}
              {activeTab === 'recuerdos' && (
                <div
                  id="panel-recuerdos"
                  role="tabpanel"
                  aria-labelledby="tab-recuerdos"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
                >
                  {/* Left Photo Album Panel on Pure White */}
                  <div className="lg:col-span-7 rounded-2xl bg-white border-2 border-[#0c2944]/15 p-5 sm:p-6 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0c2944]">
                        Álbum compartido de fotos
                      </h3>
                      <p className="text-sm sm:text-base text-[#133b5e] leading-relaxed">
                        Sube tus fotos espontáneas desde el móvil o abre el álbum común de Google
                        Fotos para ver los recuerdos de todos.
                      </p>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFilesUpload}
                      className="sr-only"
                      id="weddingPhotoUploadInput"
                      aria-label="Seleccionar fotos desde tu dispositivo"
                    />

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-xl bg-[#0c2944] hover:bg-[#154269] text-white font-bold text-base cursor-pointer transition-colors"
                      >
                        Elegir fotos del móvil
                      </button>

                      <a
                        href={WEDDING_INFO.albumLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-xl bg-white hover:bg-[#eaf4fc] text-[#0c2944] border-2 border-[#0c2944] font-bold text-base inline-flex items-center justify-center text-center transition-colors"
                        aria-label="Abrir el álbum compartido en Google Fotos (se abre en una pestaña nueva)"
                      >
                        Abrir Google Fotos
                      </a>
                    </div>

                    {memories.length > 0 && (
                      <div className="space-y-2.5 pt-3 border-t border-[#0c2944]/20">
                        <p className="text-sm font-bold text-[#0c2944]">
                          Fotos elegidas ({memories.length})
                        </p>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                          {memories.map((photo) => (
                            <button
                              key={photo.id}
                              type="button"
                              onClick={() => setSelectedPhoto(photo)}
                              aria-label={`Ampliar la fotografía ${photo.name}`}
                              className="relative aspect-square rounded-xl overflow-hidden bg-white border-2 border-[#0c2944]/20 hover:border-[#0c2944] cursor-pointer"
                            >
                              <img
                                src={photo.url}
                                alt={photo.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Deep Prussian Ocean Heartfelt Gift Panel */}
                  <div className="lg:col-span-5 rounded-2xl bg-[#0b2742] text-white p-6 flex flex-col justify-center text-center space-y-3.5">
                    <UserStarfishIcon className="w-11 h-11 mx-auto text-[#f2cfa8]" />
                    <h3 className="font-script text-3xl sm:text-4xl font-bold text-white">
                      {WEDDING_INFO.giftsHeartfelt.title}
                    </h3>
                    <p className="text-base font-bold text-[#f2cfa8]">
                      {WEDDING_INFO.giftsHeartfelt.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-[#e3f1fc] leading-relaxed">
                      {WEDDING_INFO.giftsHeartfelt.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Accessible Photo Lightbox Dialog */}
        {selectedPhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="photo-dialog-title"
            className="fixed inset-0 z-50 bg-[#020b16]/95 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="relative max-w-xl w-full bg-[#0b2742] rounded-2xl overflow-hidden border-2 border-white/30 p-4 sm:p-5 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4">
                <h3
                  id="photo-dialog-title"
                  className="text-base font-bold text-white truncate"
                >
                  {selectedPhoto.name}
                </h3>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-[#06182c] hover:bg-[#123a5c] text-white border-2 border-white inline-flex items-center justify-center cursor-pointer shrink-0"
                  aria-label="Cerrar vista ampliada"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="w-full max-h-[70vh] rounded-xl overflow-hidden bg-[#020b16] flex items-center justify-center">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
