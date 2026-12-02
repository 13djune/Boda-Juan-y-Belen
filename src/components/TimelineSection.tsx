import {
  Anchor,
  Heart,
  Wine,
  UtensilsCrossed,
  Music,
  Coffee,
  Clock,
} from 'lucide-react';
import { TIMELINE_EVENTS, FAMILY_FRIDAY_TIMELINE_EVENT } from '../data/weddingData';
import { AccessType } from '../types/wedding';
import { CoastalWaveOrnament } from './MarineFauna';

interface TimelineSectionProps {
  accessType?: AccessType;
}

function getEventIcon(id: string) {
  switch (id) {
    case 'friday-dinner':
      return Anchor;
    case 'ceremony':
      return Heart;
    case 'cocktail':
      return Wine;
    case 'banquet':
      return UtensilsCrossed;
    case 'party':
      return Music;
    case 'recena':
      return Coffee;
    default:
      return Clock;
  }
}

export function TimelineSection({ accessType }: TimelineSectionProps) {
  const events =
    accessType === 'family'
      ? [FAMILY_FRIDAY_TIMELINE_EVENT, ...TIMELINE_EVENTS]
      : TIMELINE_EVENTS;

  return (
    <section
      id="cronograma"
      aria-labelledby="timeline-heading"
      className="w-full py-14 sm:py-20 px-5 sm:px-6 lg:px-8 border-b border-white/20"
    >
      <div className="w-full max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 id="timeline-heading" className="fluid-section-title font-bold text-white">
            El rumbo de nuestra celebración
          </h2>
          <CoastalWaveOrnament className="w-24 h-4 mx-auto text-[#fde68a]" />
          <p className="text-base text-[#e0f2fe] leading-relaxed">
            Cada momento está pensado para disfrutar despacio junto al Faro de Mazarrón. Si no
            queréis perderos cosas, sed puntuales a las 20:30 h para vivir el comienzo con la puesta
            de sol sobre el mar.
          </p>
        </div>

        {/* Romantic vertical coastal timeline (open unboxed layout, zero numbered steps, zero border-l) */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical hairline timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-5 sm:left-6 w-px bg-white/30"
          />

          <ol className="space-y-8">
            {events.map((event) => {
              const Icon = getEventIcon(event.id);
              return (
                <li key={event.id} className="relative flex items-start gap-4 sm:gap-6">
                  {/* Circular maritime/wedding milestone emblem */}
                  <div
                    aria-hidden="true"
                    className="relative z-10 mt-1 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#041d36] border-2 border-[#fde68a] text-[#fde68a] flex items-center justify-center shrink-0"
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 pb-7 border-b border-white/15 space-y-2">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <p className="text-xl sm:text-2xl font-extrabold text-[#fde68a] tabular-nums">
                        {event.time} h
                      </p>
                      {event.dayLabel && (
                        <p className="text-sm font-bold text-[#7dd3fc]">
                          {event.dayLabel}
                        </p>
                      )}
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                      {event.title}
                    </h3>

                    <p className="text-base text-[#e0f2fe] leading-relaxed max-w-prose">
                      {event.description}
                    </p>

                    <p className="text-sm font-semibold text-[#fde68a]">
                      Lugar: {event.location}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
