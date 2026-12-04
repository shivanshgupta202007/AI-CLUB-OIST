import { ArrowUpRight } from 'lucide-react';
import { TRAVEL_EXPERIENCES } from '../data/travelData';
import type { TravelExperience } from '../types/travel';
import { useReveal } from '../hooks/useReveal';
import { DestinationVisual } from './DestinationVisual';

interface ExperienceCardProps {
  experience: TravelExperience;
  index: number;
  isVisible: boolean;
  colSpanClass: string;
  isWide?: boolean;
  onSelectExperience: (experience: TravelExperience) => void;
}

function ExperienceCard({
  experience,
  index,
  isVisible,
  colSpanClass,
  isWide = false,
  onSelectExperience,
}: ExperienceCardProps) {
  return (
    <article
      className={`${colSpanClass} transition-opacity duration-300 ${
        isVisible ? 'animate-stagger-up' : 'opacity-0'
      }`}
      style={isVisible ? { animationDelay: `${index * 60}ms` } : undefined}
    >
      <button
        type="button"
        onClick={() => onSelectExperience(experience)}
        aria-label={`Inspect ${experience.title} experience`}
        className={`group relative flex w-full flex-col justify-end overflow-hidden rounded-[18px] border border-[#A0B69D]/20 bg-[#102C25] text-left text-[#FFFFFF] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#A0B69D]/40 hover:shadow-[0_22px_45px_-15px_rgba(0,0,0,0.4)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98B55] ${
          isWide ? 'min-h-[340px] lg:min-h-[400px]' : 'min-h-[320px] lg:min-h-[350px]'
        }`}
      >
        <div className="absolute inset-0">
          <DestinationVisual
            visual={experience.visual}
            imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#102C25]/95 via-[#102C25]/62 to-[#102C25]/12 transition-opacity duration-300"
          />
        </div>

        <div className="relative z-10 flex flex-col justify-end p-6 md:p-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A0B69D]">
            <span>{experience.subtitle}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{experience.durationHint}</span>
          </div>

          <h3 className="mt-2 font-serif text-2xl font-medium text-[#FFFFFF] md:text-[28px]">
            {experience.title}
          </h3>

          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#F7F5EF]/85">
            {experience.description}
          </p>

          <div className="mt-5">
            <span className="inline-flex min-h-[28px] items-center gap-1.5 text-sm font-semibold text-[#E98B55] transition-colors group-hover:text-[#FFFFFF]">
              <span>Explore Experience</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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

interface ExperiencesSectionProps {
  onSelectExperience: (experience: TravelExperience) => void;
}

export function ExperiencesSection({
  onSelectExperience,
}: ExperiencesSectionProps) {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="experiences"
      className="scroll-mt-16 bg-[#173D32] py-20 text-[#F7F5EF] md:scroll-mt-[72px] md:py-24 lg:py-28"
    >
      <div
        className={`mx-auto max-w-[1280px] px-5 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-8 lg:px-16 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-95'
        }`}
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E98B55]">
              Curated Experiences
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#FFFFFF] md:text-4xl lg:text-[44px]">
              Travel Beyond the Ordinary
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-[#A0B69D]">
            Every journey tells a different story. Find the experience that
            inspires yours.
          </p>
        </div>

        {/* Asymmetric 5-card visual layout: 7+5 on top row, 4+4+4 on bottom row */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          {TRAVEL_EXPERIENCES.map((experience, idx) => {
            const colSpanClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                  ? 'lg:col-span-5'
                  : idx === 4
                    ? 'md:col-span-2 lg:col-span-4'
                    : 'lg:col-span-4';

            return (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                index={idx}
                isVisible={isVisible}
                colSpanClass={colSpanClass}
                isWide={idx < 2}
                onSelectExperience={onSelectExperience}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
