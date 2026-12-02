import { Calendar, MapPin, UtensilsCrossed, Camera, CheckCircle } from 'lucide-react';
import { AccessType } from '../types/wedding';

interface NavigationProps {
  accessType: AccessType;
  accessCode: string;
  onResetCode: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navigation({
  accessCode,
  onResetCode,
  activeSection,
  onNavigate,
}: NavigationProps) {
  const navItems = [
    { id: 'cronograma', label: 'Horario', icon: Calendar },
    { id: 'ubicacion', label: 'El Faro', icon: MapPin },
    { id: 'menu', label: 'Menú', icon: UtensilsCrossed },
    { id: 'recuerdos', label: 'Fotos', icon: Camera },
    { id: 'confirmacion', label: 'Confirmar', icon: CheckCircle },
  ];

  return (
    <>
      {/* WCAG 2.4.1 AAA Skip Link */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-3 focus:rounded-xl focus:bg-[#0c2944] focus:text-white focus:font-bold focus:text-base focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      {/* Top Header: Flow header on mobile, airy watercolor paper sticky bar on desktop */}
      <header className="surface-light w-full md:sticky md:top-0 md:z-40 bg-[#f5faff] md:bg-[#f5faff]/95 md:backdrop-blur-md border-b border-[#0c2944]/15">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Handwritten Invitation Wordmark */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('inicio');
            }}
            className="font-script text-2xl sm:text-3xl font-bold text-[#0c2944] whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
          >
            Belén y Juan
          </a>

          {/* Zone 2: Desktop single-line nav links */}
          <nav
            aria-label="Secciones de la invitación"
            className="hidden md:flex items-center gap-6"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] inline-flex items-center text-sm font-bold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#0c2944] border-[#0c2944]'
                      : 'text-[#133b5e] border-transparent hover:text-[#0c2944] hover:border-[#0c2944]/50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single action to switch access code */}
          <button
            type="button"
            onClick={onResetCode}
            aria-label={`Cambiar código de acceso actual (${accessCode})`}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-[#e8f4fc] text-[#0c2944] border-2 border-[#0c2944] font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            Cambiar código
          </button>
        </div>
      </header>

      {/* Mobile-First Ergonomic Fixed Bottom Tab Bar (< 10% mobile viewport height, 48px+ targets) */}
      <nav
        aria-label="Navegación principal móvil"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#020b16] border-t-2 border-white/25 pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="flex">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex-1 min-h-[48px] flex flex-col items-center justify-center gap-1 px-1 text-center transition-colors ${
                    isActive
                      ? 'text-[#fde047] font-extrabold border-t-2 border-[#fde047] -mt-[2px]'
                      : 'text-white font-semibold hover:text-[#fde047]'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] leading-none whitespace-nowrap">
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
