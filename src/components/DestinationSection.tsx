import type { RefObject } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { FILTER_CATEGORIES } from '../data/travelData';
import type { Destination, DestinationCategory } from '../types/travel';
import { filterDestinations } from '../utils/discovery';
import { useReveal } from '../hooks/useReveal';
import { DestinationVisual } from './DestinationVisual';

interface DestinationSearchProps {
  value: string;
  onChange: (value: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
}

function DestinationSearch({ value, onChange, inputRef }: DestinationSearchProps) {
  return (
    <div className="relative w-full md:max-w-sm">
      <label htmlFor="destination-search" className="sr-only">
        Search destinations by name, country, or keyword
      </label>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777D75]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        id="destination-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search Bali, India, mountain..."
        className="h-12 w-full rounded-full border border-[#173D32]/20 bg-[#FFFFFF] pl-11 pr-10 text-sm text-[#242A26] placeholder:text-[#777D75] transition-colors focus:border-[#173D32] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E98B55]"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('');
            inputRef.current?.focus();
          }}
          aria-label="Clear search query"
          className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#777D75] hover:bg-[#173D32]/10 hover:text-[#173D32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

interface DestinationFiltersProps {
  activeCategory: DestinationCategory;
  onSelectCategory: (category: DestinationCategory) => void;
}

function DestinationFilters({
  activeCategory,
  onSelectCategory,
}: DestinationFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter destinations by category"
      className="flex flex-wrap items-center gap-2"
    >
      {FILTER_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectCategory(category)}
            className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-all duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55] ${
              isActive
                ? 'bg-[#173D32] text-[#FFFFFF]'
                : 'border border-[#173D32]/15 bg-[#FFFFFF] text-[#242A26] hover:border-[#173D32]/40 hover:text-[#173D32]'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

interface DestinationCardProps {
  destination: Destination;
  index: number;
  isVisible: boolean;
  onExplore: (destination: Destination) => void;
}

function DestinationCard({
  destination,
  index,
  isVisible,
  onExplore,
}: DestinationCardProps) {
  return (
    <article
      className={`h-full transition-opacity duration-300 ${
        isVisible ? 'animate-stagger-up' : 'opacity-0'
      }`}
      style={
        isVisible ? { animationDelay: `${Math.min(index, 5) * 55}ms` } : undefined
      }
    >
      <button
        type="button"
        onClick={() => onExplore(destination)}
        aria-label={`Explore ${destination.name}, ${destination.country}`}
        className="group flex h-full w-full flex-col overflow-hidden rounded-[18px] border border-[#173D32]/12 bg-[#FFFFFF] text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#173D32]/25 hover:shadow-[0_18px_40px_-15px_rgba(16,44,37,0.14)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98B55]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:h-[330px]">
          <DestinationVisual
            visual={destination.visual}
            imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102C25]/65 via-transparent to-transparent transition-opacity duration-300 group-hover:opacity-95"
          />
          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-[#F7F5EF]">
            <span>
              {destination.primaryCategory} · {destination.country}
            </span>
            <span className="tabular-nums opacity-85">{destination.bestTime}</span>
          </div>
        </div>

        <div className="flex w-full flex-1 flex-col justify-between p-6 md:p-7">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-2xl font-medium tracking-[-0.01em] text-[#173D32]">
                {destination.name}
              </h3>
              <span className="shrink-0 text-xs font-medium text-[#777D75]">
                {destination.country}
              </span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[#777D75] md:text-[15px]">
              {destination.description}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#173D32]/10 pt-4">
            <span className="text-xs text-[#777D75]">{destination.travelPace}</span>
            <span className="inline-flex min-h-[28px] shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#173D32] transition-colors group-hover:text-[#E98B55]">
              <span>Explore</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}

interface DestinationSectionProps {
  destinations: Destination[];
  searchQuery: string;
  activeCategory: DestinationCategory;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: DestinationCategory) => void;
  onSelectDestination: (destination: Destination) => void;
}

export function DestinationSection({
  destinations,
  searchQuery,
  activeCategory,
  searchInputRef,
  onSearchChange,
  onCategoryChange,
  onSelectDestination,
}: DestinationSectionProps) {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>();
  const filteredDestinations = filterDestinations(
    destinations,
    searchQuery,
    activeCategory
  );

  const isBalancedPairGrid = filteredDestinations.length === 6;

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className={`mx-auto max-w-[1280px] scroll-mt-16 px-5 py-20 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] md:scroll-mt-[72px] md:px-8 md:py-24 lg:px-16 lg:py-28 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-95'
      }`}
    >
      {/* Section Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E98B55]">
            Destination Discovery
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#173D32] md:text-4xl lg:text-[44px]">
            Explore the Extraordinary
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#777D75]">
            Discover remarkable places, hidden gems and destinations worth
            experiencing.
          </p>
        </div>

        <DestinationSearch
          value={searchQuery}
          onChange={onSearchChange}
          inputRef={searchInputRef}
        />
      </div>

      {/* Category Filter Bar + Count */}
      <div className="mt-8 flex flex-col gap-4 border-b border-[#173D32]/12 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <DestinationFilters
          activeCategory={activeCategory}
          onSelectCategory={onCategoryChange}
        />

        <p className="text-sm tabular-nums text-[#777D75]" aria-live="polite">
          {filteredDestinations.length}{' '}
          {filteredDestinations.length === 1 ? 'destination' : 'destinations'} found
        </p>
      </div>

      {/* Destination Cards Grid */}
      {filteredDestinations.length === 0 ? (
        <div className="animate-filter-fade mt-12 rounded-[20px] border border-[#173D32]/12 bg-[#FFFFFF] px-6 py-16 text-center">
          <h3 className="font-serif text-2xl font-medium text-[#173D32]">
            No destinations match your search
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#777D75]">
            Try clearing your search terms or switching back to all curated
            destinations.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('All');
            }}
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#173D32] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#102C25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {filteredDestinations.map((destination, index) => {
            let colSpanClass = 'lg:col-span-6';
            if (isBalancedPairGrid) {
              if (index === 0 || index === 3) {
                colSpanClass = 'lg:col-span-7';
              } else if (index === 1 || index === 2) {
                colSpanClass = 'lg:col-span-5';
              } else {
                colSpanClass = 'lg:col-span-6';
              }
            } else if (filteredDestinations.length === 1) {
              colSpanClass = 'lg:col-span-8';
            } else if (filteredDestinations.length === 3) {
              colSpanClass = 'lg:col-span-4';
            } else if (filteredDestinations.length === 5) {
              colSpanClass = index < 2 ? 'lg:col-span-6' : 'lg:col-span-4';
            }

            return (
              <div key={destination.id} className={colSpanClass}>
                <DestinationCard
                  destination={destination}
                  index={index}
                  isVisible={isVisible}
                  onExplore={onSelectDestination}
                />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
