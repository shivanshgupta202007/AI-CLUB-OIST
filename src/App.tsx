import { useRef, useState } from 'react';
import { DESTINATIONS, TRAVEL_EXPERIENCES } from './data/travelData';
import type {
  Destination,
  DestinationCategory,
  FilterCategory,
  TravelExperience,
  TravelStory,
} from './types/travel';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DestinationSection } from './components/DestinationSection';
import { DestinationDetailsModal } from './components/DestinationDetailsModal';
import { ExperiencesSection } from './components/ExperiencesSection';
import { ExperienceDetailsModal } from './components/ExperienceDetailsModal';
import { FeaturedDestination } from './components/FeaturedDestination';
import { InspirationSection } from './components/InspirationSection';
import { StoryReaderModal } from './components/StoryReaderModal';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] =
    useState<DestinationCategory>('All');
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);
  const [selectedExperience, setSelectedExperience] =
    useState<TravelExperience | null>(null);
  const [selectedStory, setSelectedStory] = useState<TravelStory | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchAction = () => {
    scrollToSection('destinations');
    window.setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleFilterAndScroll = (category: DestinationCategory | FilterCategory) => {
    setActiveCategory(category);
    setSearchQuery('');
    scrollToSection('destinations');
  };

  const handleOpenDestinationById = (destinationId: string) => {
    const match = DESTINATIONS.find((item) => item.id === destinationId);
    if (match) {
      setSelectedDestination(match);
    }
  };

  const handleExploreRelatedExperiences = (destination: Destination) => {
    const matchingExperience = TRAVEL_EXPERIENCES.find(
      (exp) => exp.targetCategory === destination.primaryCategory
    );
    if (matchingExperience) {
      setSelectedExperience(matchingExperience);
    } else {
      scrollToSection('experiences');
    }
  };

  const spotlightDestination =
    DESTINATIONS.find((d) => d.id === 'kyoto') ?? DESTINATIONS[0];

  const relatedDestinationsForExperience = selectedExperience
    ? DESTINATIONS.filter((dest) =>
        selectedExperience.relatedDestinationIds.includes(dest.id)
      )
    : [];

  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#242A26]">
      <Navbar
        onSearchAction={handleSearchAction}
        onStartExploring={() => scrollToSection('destinations')}
      />

      <main>
        <HeroSection
          spotlightDestination={spotlightDestination}
          onExploreDestinations={() => scrollToSection('destinations')}
          onDiscoverExperiences={() => scrollToSection('experiences')}
          onSelectSpotlight={(destination) => setSelectedDestination(destination)}
        />

        <DestinationSection
          destinations={DESTINATIONS}
          searchQuery={searchQuery}
          activeCategory={activeCategory}
          searchInputRef={searchInputRef}
          onSearchChange={setSearchQuery}
          onCategoryChange={setActiveCategory}
          onSelectDestination={(destination) => setSelectedDestination(destination)}
        />

        <ExperiencesSection
          onSelectExperience={(experience) => setSelectedExperience(experience)}
        />

        <FeaturedDestination
          onExploreKyoto={() => handleOpenDestinationById('kyoto')}
        />

        <InspirationSection onSelectStory={(story) => setSelectedStory(story)} />

        <NewsletterSection />
      </main>

      <Footer onSelectCategory={handleFilterAndScroll} />

      <DestinationDetailsModal
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
        onExploreRelatedExperiences={handleExploreRelatedExperiences}
      />

      <ExperienceDetailsModal
        experience={selectedExperience}
        relatedDestinations={relatedDestinationsForExperience}
        onClose={() => setSelectedExperience(null)}
        onSelectDestination={(destination) => setSelectedDestination(destination)}
        onFilterByCategory={(category) => handleFilterAndScroll(category)}
      />

      <StoryReaderModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
        onExploreRelatedDestination={handleOpenDestinationById}
      />
    </div>
  );
}
