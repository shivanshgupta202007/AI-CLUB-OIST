import { useRef } from 'react';
import { Calendar, Compass, MapPin, Sun, X } from 'lucide-react';
import type { Destination } from '../types/travel';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { DestinationVisual } from './DestinationVisual';

interface DestinationDetailsModalProps {
  destination: Destination | null;
  onClose: () => void;
  onExploreRelatedExperiences: (destination: Destination) => void;
}

export function DestinationDetailsModal({
  destination,
  onClose,
  onExploreRelatedExperiences,
}: DestinationDetailsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const { isClosing, requestClose, closeImmediatelyAnd } = useModalBehavior({
    isOpen: Boolean(destination),
    onClose,
    dialogRef,
    initialFocusRef: closeButtonRef,
  });

  if (!destination) return null;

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
        aria-labelledby="destination-modal-title"
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] bg-[#F7F5EF] text-[#242A26] shadow-2xl ${
          isClosing ? 'animate-modal-out' : 'animate-modal-in'
        }`}
      >
        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={requestClose}
          aria-label={`Close ${destination.name} details`}
          className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#102C25]/80 text-[#FFFFFF] backdrop-blur-sm transition-all hover:bg-[#102C25] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>

        {/* Top hero visual */}
        <div className="relative h-52 w-full sm:h-64">
          <DestinationVisual visual={destination.visual} priority />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#102C25]/85 via-[#102C25]/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFFFFF] md:px-8 md:py-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A0B69D]">
              <span>{destination.primaryCategory}</span>
              <span aria-hidden="true">·</span>
              <span>{destination.region}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{destination.coordinates}</span>
            </div>
            <h2
              id="destination-modal-title"
              className="mt-1 font-serif text-3xl font-semibold text-[#FFFFFF] md:text-4xl"
            >
              {destination.name}, {destination.country}
            </h2>
          </div>
        </div>

        {/* Body content */}
        <div className="p-5 md:p-7">
          <p className="text-sm leading-relaxed text-[#242A26] md:text-base">
            {destination.editorialOverview}
          </p>

          {/* Key quick facts */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-y border-[#173D32]/12 py-4 sm:grid-cols-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#777D75]">
                <Calendar className="h-3.5 w-3.5 text-[#173D32]" strokeWidth={1.75} aria-hidden="true" />
                <span>Ideal Season</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#173D32]">
                {destination.bestTime}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#777D75]">
                <Sun className="h-3.5 w-3.5 text-[#E98B55]" strokeWidth={1.75} aria-hidden="true" />
                <span>Climate</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#173D32]">
                {destination.climate}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#777D75]">
                <Compass className="h-3.5 w-3.5 text-[#173D32]" strokeWidth={1.75} aria-hidden="true" />
                <span>Travel Pace</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#173D32]">
                {destination.travelPace}
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-5">
            <h3 className="font-serif text-lg font-medium text-[#173D32]">
              Essential Highlights
            </h3>
            <ul className="mt-3 space-y-2">
              {destination.highlights.map((highlight, idx) => (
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

          {/* Footer actions */}
          <div className="mt-6 flex flex-col gap-3 border-t border-[#173D32]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-[#777D75]">
              <MapPin className="h-3.5 w-3.5 text-[#173D32]" strokeWidth={1.75} aria-hidden="true" />
              <span>Categories: {destination.categories.join(' · ')}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  closeImmediatelyAnd(() => onExploreRelatedExperiences(destination))
                }
                className="min-h-[44px] rounded-full border border-[#173D32]/25 px-5 py-2.5 text-sm font-semibold text-[#173D32] transition-all hover:bg-[#173D32]/5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
              >
                Explore Related Experiences
              </button>
              <button
                type="button"
                onClick={requestClose}
                className="min-h-[44px] rounded-full bg-[#173D32] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-all hover:bg-[#102C25] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
              >
                Done Exploring
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
