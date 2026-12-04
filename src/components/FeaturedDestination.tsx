import { ArrowRight, MapPin } from 'lucide-react';
import { FEATURED_KYOTO } from '../data/travelData';
import { useReveal } from '../hooks/useReveal';

interface FeaturedDestinationProps {
  onExploreKyoto: () => void;
}

export function FeaturedDestination({
  onExploreKyoto,
}: FeaturedDestinationProps) {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-16 border-y border-[#173D32]/10 bg-[#FFFFFF] md:scroll-mt-[72px]"
    >
      <div
        className={`mx-auto max-w-[1280px] px-5 py-20 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-8 md:py-24 lg:px-16 lg:py-28 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-95'
        }`}
      >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left photographic plate */}
        <div className="lg:col-span-6">
          <div className="group relative h-full min-h-[360px] overflow-hidden rounded-[24px] bg-[#102C25] lg:min-h-[540px]">
            <img
              src={FEATURED_KYOTO.image.src}
              alt={FEATURED_KYOTO.image.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102C25]/70 via-transparent to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs font-medium text-[#F7F5EF]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#E98B55]" strokeWidth={1.75} aria-hidden="true" />
                Higashiyama Ward · Kyoto
              </span>
              <span className="tabular-nums text-[#F7F5EF]/80">35.0116° N, 135.7681° E</span>
            </div>
          </div>
        </div>

        {/* Right editorial copy & highlights */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E98B55]">
            {FEATURED_KYOTO.locationLabel}
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-[#173D32] md:text-4xl lg:text-[44px]">
            {FEATURED_KYOTO.heading}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#777D75] md:text-[17px]">
            {FEATURED_KYOTO.introduction}
          </p>

          <ol className="mt-8 divide-y divide-[#173D32]/12 border-y border-[#173D32]/12">
            {FEATURED_KYOTO.highlights.map((item, idx) => (
              <li
                key={item.number}
                className={`flex items-start gap-4 py-4 ${
                  isVisible ? 'animate-stagger-up' : 'opacity-0'
                }`}
                style={isVisible ? { animationDelay: `${(idx + 1) * 60}ms` } : undefined}
              >
                <span className="mt-0.5 font-serif text-base font-semibold tabular-nums text-[#E98B55]">
                  {item.number}.
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold text-[#173D32]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#777D75]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8">
            <button
              type="button"
              onClick={onExploreKyoto}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#173D32] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-all duration-150 hover:bg-[#102C25] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
            >
              <span>Explore Kyoto</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
