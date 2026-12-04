import { useEffect, useRef, useState } from 'react';
import { Compass, Menu, Search, X } from 'lucide-react';

interface NavbarProps {
  onSearchAction: () => void;
  onStartExploring: () => void;
}

const NAV_LINKS = [
  { id: 'explore', label: 'Explore', href: '#explore' },
  { id: 'destinations', label: 'Destinations', href: '#destinations' },
  { id: 'experiences', label: 'Experiences', href: '#experiences' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'inspiration', label: 'Inspiration', href: '#inspiration' },
];

export function Navbar({ onSearchAction, onStartExploring }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('explore');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Update active section cleanly based on viewport offset
      const scrollMarker = window.scrollY + 140;
      let current = 'explore';
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (section && section.offsetTop <= scrollMarker) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(min-width: 1024px)');
    const handleBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileMenuOpen(false);
      }
    };
    media.addEventListener('change', handleBreakpoint);
    return () => media.removeEventListener('change', handleBreakpoint);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`animate-nav-in fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-[#173D32]/10 bg-[#F7F5EF]/95 text-[#173D32] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#102C25]/70 to-transparent text-[#FFFFFF]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 md:h-[72px] md:px-8 lg:gap-8 lg:px-16">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#explore"
          onClick={() => handleNavClick('explore')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98B55]"
        >
          <Compass className="h-5 w-5 text-[#E98B55]" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-serif text-xl font-semibold tracking-[0.12em]">
            WANDERLY
          </span>
        </a>

        {/* Zone 2: Primary navigation links (lg+ prevents 768px tablet crowding) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`shrink-0 whitespace-nowrap text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98B55] ${
                  scrolled
                    ? isActive
                      ? 'text-[#173D32] underline decoration-[#E98B55] decoration-2 underline-offset-8'
                      : 'text-[#242A26] hover:text-[#173D32] hover:underline hover:underline-offset-8'
                    : isActive
                      ? 'text-[#FFFFFF] underline decoration-[#E98B55] decoration-2 underline-offset-8'
                      : 'text-[#FFFFFF]/90 hover:text-[#FFFFFF] hover:underline hover:underline-offset-8'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search & Start Exploring action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onSearchAction();
            }}
            aria-label="Search destinations"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55] ${
              scrolled || mobileMenuOpen
                ? 'text-[#173D32] hover:bg-[#173D32]/10'
                : 'text-[#FFFFFF] hover:bg-[#FFFFFF]/15'
            }`}
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartExploring();
            }}
            className={`hidden h-10 shrink-0 items-center whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55] sm:inline-flex ${
              scrolled || mobileMenuOpen
                ? 'bg-[#173D32] text-[#FFFFFF] hover:bg-[#102C25]'
                : 'bg-[#FFFFFF] text-[#173D32] hover:bg-[#F7F5EF]'
            }`}
          >
            Start Exploring
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-150 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55] ${
              scrolled || mobileMenuOpen
                ? 'text-[#173D32] hover:bg-[#173D32]/10'
                : 'text-[#FFFFFF] hover:bg-[#FFFFFF]/15'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#173D32]/10 bg-[#F7F5EF] px-5 pb-6 pt-4 text-[#173D32] md:px-8 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#173D32]/8 text-[#173D32]'
                      : 'text-[#242A26] hover:bg-[#173D32]/5 hover:text-[#173D32]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-[#173D32]/10 pt-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartExploring();
              }}
              className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#173D32] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#102C25]"
            >
              Start Exploring
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
