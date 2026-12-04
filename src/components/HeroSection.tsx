import { ArrowDown, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { HERO_IMAGE } from '../data/travelData';
import type { Destination } from '../types/travel';
import { DestinationVisual } from './DestinationVisual';

interface HeroSectionProps {
  spotlightDestination: Destination;
  onExploreDestinations: () => void;
  onDiscoverExperiences: () => void;
  onSelectSpotlight: (destination: Destination) => void;
}

export function HeroSection({
  spotlightDestination,
  onExploreDestinations,
  onDiscoverExperiences,
  onSelectSpotlight,
}: HeroSectionProps) {
  return (
    <section
      id="explore"
      className="relative flex min-h-[84vh] items-end overflow-hidden bg-[#102C25] pb-12 pt-28 text-[#FFFFFF] md:min-h-[88vh] md:pb-16 lg:pb-20"
    >
      {/* Single dominant full-bleed travel photograph */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          referrerPolicy="no-referrer"
          loading="eager"
          className="animate-hero-image h-full w-full object-cover object-center"
        />
        {/* Measured contrast scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#102C25]/90 via-[#102C25]/42 to-[#102C25]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#102C25]/72 via-[#102C25]/24 to-transparent"
        />
      </div>

      {/* Foreground editorial container */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          {/* Primary editorial headline block */}
          <div className="animate-hero-up max-w-2xl">
            <div className="mb-5 flex items-center gap-2 text-sm font-medium tracking-wide text-[#F7F5EF]/90">
              <MapPin className="h-4 w-4 text-[#E98B55]" strokeWidth={1.75} aria-hidden="true" />
              <span>{HERO_IMAGE.locationLabel}</span>
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[#FFFFFF] sm:text-5xl lg:text-[64px]">
              The World Is Yours to Discover.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F5EF]/90 md:text-lg">
              Find extraordinary places, unforgettable experiences and
              inspiration for your next adventure.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onExploreDestinations}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#E98B55] px-7 py-3 text-sm font-semibold text-[#102C25] transition-all duration-150 hover:bg-[#f19b68] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
              >
                Explore Destinations
              </button>

              <button
                type="button"
                onClick={onDiscoverExperiences}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#FFFFFF]/45 bg-[#102C25]/50 px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-all duration-150 hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/15 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
              >
                Discover Experiences
              </button>
            </div>
          </div>

          {/* Refined editorial destination spotlight card */}
          <div className="animate-hero-up-delay w-full max-w-sm lg:w-[340px]">
            <button
              type="button"
              onClick={() => onSelectSpotlight(spotlightDestination)}
              aria-label={`Inspect featured spotlight destination: ${spotlightDestination.name}, ${spotlightDestination.country}`}
              className="group flex w-full items-center gap-4 rounded-[18px] border border-[#FFFFFF]/22 bg-[#102C25]/85 p-3.5 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[#FFFFFF]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
            >
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[12px]">
                <DestinationVisual
                  visual={spotlightDestination.visual}
                  priority
                  imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#A0B69D]">
                  <Compass className="h-3.5 w-3.5 text-[#E98B55]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Editor’s Spotlight</span>
                </div>

                <h2 className="mt-1 font-serif text-xl font-medium text-[#FFFFFF]">
                  {spotlightDestination.name}
                </h2>

                <p className="mt-0.5 truncate text-xs text-[#F7F5EF]/80">
                  {spotlightDestination.country} · {spotlightDestination.region}
                </p>

                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#E98B55]">
                  <span>View guide</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 flex flex-col items-start gap-2 border-t border-[#FFFFFF]/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs tracking-wide text-[#F7F5EF]/75">
            Curated across beaches, alpine peaks, and living cultural cities
          </p>
          <a
            href="#destinations"
            aria-label="Scroll to destination discovery"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium text-[#F7F5EF]/85 transition-colors hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98B55]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="animate-scroll-cue h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
