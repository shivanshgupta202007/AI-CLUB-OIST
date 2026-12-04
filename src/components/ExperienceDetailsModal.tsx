import { useRef } from 'react';
import { ArrowRight, Compass, MapPin, X } from 'lucide-react';
import type { Destination, FilterCategory, TravelExperience } from '../types/travel';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { DestinationVisual } from './DestinationVisual';

interface ExperienceDetailsModalProps {
  experience: TravelExperience | null;
  relatedDestinations: Destination[];
  onClose: () => void;
  onSelectDestination: (destination: Destination) => void;
  onFilterByCategory: (category: FilterCategory) => void;
}

export function ExperienceDetailsModal({
  experience,
  relatedDestinations,
  onClose,
  onSelectDestination,
  onFilterByCategory,
}: ExperienceDetailsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const { isClosing, requestClose, closeImmediatelyAnd } = useModalBehavior({
    isOpen: Boolean(experience),
    onClose,
    dialogRef,
    initialFocusRef: closeButtonRef,
  });

  if (!experience) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#102C25]/70 p-4 backdrop-blur-sm md:p-6 ${
        isClosing ? 'animate-backdrop-out' : 'animate-backdrop-in'
      }`}
      role="presentation"
      onClick={requestClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-modal-title"
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] bg-[#F7F5EF] text-[#242A26] shadow-2xl ${
          isClosing ? 'animate-modal-out' : 'animate-modal-in'
        }`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={requestClose}
          aria-label={`Close ${experience.title} details`}
          className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#102C25]/80 text-[#FFFFFF] backdrop-blur-sm transition-all hover:bg-[#102C25] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <div className="relative h-52 w-full sm:h-64">
          <DestinationVisual visual={experience.visual} priority />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#102C25]/90 via-[#102C25]/35 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFFFFF] md:px-8 md:py-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A0B69D]">
              <span>{experience.subtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{experience.durationHint}</span>
            </div>
            <h2
              id="experience-modal-title"
              className="mt-1 font-serif text-3xl font-semibold text-[#FFFFFF] md:text-4xl"
            >
              {experience.title}
            </h2>
          </div>
        </div>

        <div className="p-5 md:p-7">
          <p className="text-sm leading-relaxed text-[#242A26] md:text-base">
            {experience.editorialSummary}
          </p>

          <div className="mt-5 border-t border-[#173D32]/12 pt-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#E98B55]">
              <Compass className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Experience Highlights</span>
            </div>
            <ul className="mt-3 space-y-2">
              {experience.highlights.map((highlight, idx) => (
                <li key={highlight} className="flex items-start gap-3">
                  <span className="mt-0.5 font-serif text-sm font-semibold tabular-nums text-[#E98B55]">
                    0{idx + 1}.
                  </span>
                  <span className="text-sm leading-relaxed text-[#242A26]">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 border-t border-[#173D32]/12 pt-5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#777D75]">
              <MapPin className="h-3.5 w-3.5 text-[#173D32]" strokeWidth={1.75} aria-hidden="true" />
              <span>Related Destinations</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {relatedDestinations.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => closeImmediatelyAnd(() => onSelectDestination(dest))}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#173D32]/20 bg-[#FFFFFF] px-4 py-1.5 text-sm font-medium text-[#173D32] transition-all hover:border-[#173D32] hover:bg-[#173D32]/5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
                >
                  <span>
                    {dest.name}, {dest.country}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#E98B55]" strokeWidth={1.75} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-[#173D32]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={requestClose}
              className="min-h-[44px] rounded-full border border-[#173D32]/25 px-5 py-2.5 text-sm font-semibold text-[#173D32] transition-all hover:bg-[#173D32]/5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
            >
              Return to Page
            </button>

            <button
              type="button"
              onClick={() =>
                closeImmediatelyAnd(() => onFilterByCategory(experience.targetCategory))
              }
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#173D32] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-all hover:bg-[#102C25] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
            >
              <span>View {experience.targetCategory} Destinations</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
