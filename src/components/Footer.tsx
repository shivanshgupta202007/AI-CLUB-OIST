import { Compass, Globe, Instagram, Youtube } from 'lucide-react';
import type { DestinationCategory } from '../types/travel';

interface FooterProps {
  onSelectCategory: (category: DestinationCategory) => void;
}

const EXPLORE_LINKS = [
  { label: 'Explore', href: '#explore' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Featured Kyoto', href: '#about' },
  { label: 'Inspiration', href: '#inspiration' },
];

const CATEGORY_LINKS: DestinationCategory[] = [
  'Beaches',
  'Mountains',
  'Cities',
  'Culture',
  'Nature',
];

const EXPERIENCE_LINKS: { label: string; category: DestinationCategory }[] = [
  { label: 'Mountain Adventures', category: 'Mountains' },
  { label: 'Beach Escapes', category: 'Beaches' },
  { label: 'Cultural Journeys', category: 'Culture' },
  { label: 'Nature & Wildlife', category: 'Nature' },
  { label: 'City Exploration', category: 'Cities' },
];

export function Footer({ onSelectCategory }: FooterProps) {
  return (
    <footer className="bg-[#102C25] text-[#F7F5EF]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#explore"
              className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98B55]"
            >
              <Compass className="h-5 w-5 text-[#E98B55]" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-serif text-xl font-semibold tracking-[0.12em] text-[#FFFFFF]">
                WANDERLY
              </span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A0B69D]">
              An editorial travel discovery journal celebrating remarkable
              landscapes, mindful journeys, and places worth lingering over.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="#inspiration"
                aria-label="WANDERLY Journal on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A0B69D]/25 text-[#F7F5EF] transition-colors hover:border-[#E98B55] hover:text-[#E98B55]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href="#experiences"
                aria-label="WANDERLY Films on YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A0B69D]/25 text-[#F7F5EF] transition-colors hover:border-[#E98B55] hover:text-[#E98B55]"
              >
                <Youtube className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href="#destinations"
                aria-label="WANDERLY Global Atlas"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A0B69D]/25 text-[#F7F5EF] transition-colors hover:border-[#E98B55] hover:text-[#E98B55]"
              >
                <Globe className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E98B55]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#F7F5EF]/80 transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destination Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E98B55]">
              Destination Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORY_LINKS.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="text-left text-[#F7F5EF]/80 transition-colors hover:text-[#FFFFFF]"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E98B55]">
              Experiences
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPERIENCE_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.category)}
                    className="text-left text-[#F7F5EF]/80 transition-colors hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#A0B69D]/15 pt-8 text-xs text-[#A0B69D] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} WANDERLY. Editorial Travel Discovery.</p>
          <p>Curated destinations, landscapes, and cultural stories worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
