import { ArrowRight } from 'lucide-react';
import { TRAVEL_STORIES } from '../data/travelData';
import type { TravelStory } from '../types/travel';
import { useReveal } from '../hooks/useReveal';
import { DestinationVisual } from './DestinationVisual';

interface InspirationCardProps {
  story: TravelStory;
  index: number;
  isVisible: boolean;
  onReadStory: (story: TravelStory) => void;
}

function InspirationCard({
  story,
  index,
  isVisible,
  onReadStory,
}: InspirationCardProps) {
  return (
    <article
      className={`h-full transition-opacity duration-300 ${
        isVisible ? 'animate-stagger-up' : 'opacity-0'
      }`}
      style={isVisible ? { animationDelay: `${index * 65}ms` } : undefined}
    >
      <button
        type="button"
        onClick={() => onReadStory(story)}
        aria-label={`Read story: ${story.title}`}
        className="group flex h-full w-full flex-col overflow-hidden rounded-[18px] border border-[#173D32]/12 bg-[#FFFFFF] text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#173D32]/25 hover:shadow-[0_18px_40px_-15px_rgba(16,44,37,0.14)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98B55]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden">
          <DestinationVisual
            visual={story.visual}
            imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </div>

        <div className="flex w-full flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#777D75]">
              <span className="text-[#E98B55]">{story.category}</span>
              <span aria-hidden="true">·</span>
              <span>{story.readTime}</span>
            </div>

            <h3 className="mt-2.5 font-serif text-2xl font-medium leading-snug text-[#173D32]">
              {story.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#777D75]">
              {story.excerpt}
            </p>
          </div>

          <div className="mt-6 border-t border-[#173D32]/10 pt-4">
            <span className="inline-flex min-h-[28px] items-center gap-1.5 text-sm font-semibold text-[#173D32] transition-colors group-hover:text-[#E98B55]">
              <span>Read Story</span>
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

interface InspirationSectionProps {
  onSelectStory: (story: TravelStory) => void;
}

export function InspirationSection({ onSelectStory }: InspirationSectionProps) {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="inspiration"
      className="scroll-mt-16 bg-[#F7F5EF] py-20 md:scroll-mt-[72px] md:py-24 lg:py-28"
    >
      <div
        className={`mx-auto max-w-[1280px] px-5 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-8 lg:px-16 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-95'
        }`}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E98B55]">
              Travel Inspiration
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#173D32] md:text-4xl lg:text-[44px]">
              Stories That Inspire You to Go Further
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#777D75]">
            Field notes, slow itineraries, and essays from coastlines, mountain
            passes, and historic cities.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {TRAVEL_STORIES.map((story, index) => (
            <InspirationCard
              key={story.id}
              story={story}
              index={index}
              isVisible={isVisible}
              onReadStory={onSelectStory}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
