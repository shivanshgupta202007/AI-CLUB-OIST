import type { Destination, DestinationCategory } from '../types/travel';

export function filterDestinations(
  destinations: Destination[],
  searchQuery: string,
  activeCategory: DestinationCategory
): Destination[] {
  const queryTokens = searchQuery
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return destinations.filter((destination) => {
    const matchesCategory =
      activeCategory === 'All' ||
      destination.primaryCategory === activeCategory ||
      destination.categories.includes(activeCategory);

    if (!matchesCategory) {
      return false;
    }

    if (queryTokens.length === 0) {
      return true;
    }

    const searchableText = [
      destination.name,
      destination.country,
      destination.region,
      destination.primaryCategory,
      ...destination.categories,
      ...destination.keywords,
      destination.travelPace,
      destination.description,
      ...destination.highlights,
    ]
      .join(' ')
      .toLowerCase();

    return queryTokens.every((token) => searchableText.includes(token));
  });
}

export function getCategoryCounts(
  destinations: Destination[]
): Record<DestinationCategory, number> {
  const counts: Record<DestinationCategory, number> = {
    All: destinations.length,
    Beaches: 0,
    Mountains: 0,
    Cities: 0,
    Culture: 0,
    Nature: 0,
  };

  for (const destination of destinations) {
    const uniqueCategories = new Set([
      destination.primaryCategory,
      ...destination.categories,
    ]);
    for (const category of uniqueCategories) {
      counts[category] += 1;
    }
  }

  return counts;
}

export interface EmailValidationResult {
  valid: boolean;
  error?: string;
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

export function validateNewsletterEmail(email: string): EmailValidationResult {
  const trimmed = email.trim();

  if (!trimmed) {
    return {
      valid: false,
      error: 'Please enter your email address to subscribe.',
    };
  }

  const [localPart] = trimmed.split('@');
  if (
    !EMAIL_REGEX.test(trimmed) ||
    !localPart ||
    localPart.startsWith('.') ||
    localPart.endsWith('.') ||
    localPart.includes('..')
  ) {
    return {
      valid: false,
      error: 'Please enter a valid email address (for example, alex@wanderly.travel).',
    };
  }

  return { valid: true };
}
