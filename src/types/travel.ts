export type DestinationCategory =
  | 'All'
  | 'Beaches'
  | 'Mountains'
  | 'Cities'
  | 'Culture'
  | 'Nature';

export type FilterCategory = Exclude<DestinationCategory, 'All'>;

export type VisualSource = {
  kind: 'photo';
  src: string;
  alt: string;
  objectPosition?: string;
};

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  primaryCategory: FilterCategory;
  categories: FilterCategory[];
  keywords: string[];
  description: string;
  editorialOverview: string;
  bestTime: string;
  climate: string;
  travelPace: string;
  highlights: string[];
  coordinates: string;
  visual: VisualSource;
}

export interface TravelExperience {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  editorialSummary: string;
  targetCategory: FilterCategory;
  durationHint: string;
  highlights: string[];
  relatedDestinationIds: string[];
  visual: VisualSource;
}

export interface TravelStory {
  id: string;
  title: string;
  category: string;
  location: string;
  readTime: string;
  author: string;
  excerpt: string;
  paragraphs: string[];
  visual: VisualSource;
  relatedDestinationId: string;
}
