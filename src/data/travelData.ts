import type {
  Destination,
  DestinationCategory,
  TravelExperience,
  TravelStory,
} from '../types/travel';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_tropical_island_1796375455471.jpg',
  alt: 'Aerial golden-hour view of dramatic green limestone cliffs and turquoise ocean cove along a tropical archipelago',
  locationLabel: 'El Nido Archipelago · Palawan',
};

export const FILTER_CATEGORIES: DestinationCategory[] = [
  'All',
  'Beaches',
  'Mountains',
  'Cities',
  'Culture',
  'Nature',
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Southeast Asia',
    primaryCategory: 'Beaches',
    categories: ['Beaches', 'Nature', 'Culture'],
    keywords: ['island', 'tropical', 'ocean', 'cliff', 'sunset', 'surfing', 'ubud', 'uluwatu'],
    description:
      'Tropical landscapes, peaceful beaches and unforgettable island experiences.',
    editorialOverview:
      'Where limestone sea cliffs drop into Indian Ocean swells and terraced emerald hillsides hide centuries-old water temples. Bali rewards travelers who linger beyond the shoreline—waking before dawn above Uluwatu, wandering bamboo groves in Ubud, and tracing the quiet rhythm of island ceremonies.',
    bestTime: 'April – October',
    climate: 'Warm & Breezy (27°C – 30°C)',
    travelPace: 'Slow Island Immersion',
    highlights: [
      'Cliffside sunset viewpoints above Uluwatu and Nusa Penida',
      'Terraced emerald rice landscapes and shaded jungle trails',
      'Artisan villages, morning temple offerings, and open-air dining',
    ],
    coordinates: '8.4095° S, 115.1889° E',
    visual: {
      kind: 'photo',
      src: '/src/assets/images/dest_bali_coast_1796375455121.jpg',
      alt: 'Lush green Bali coastal cliffs and palm trees overlooking a tranquil turquoise bay at golden sunset',
    },
  },
  {
    id: 'swiss-alps',
    name: 'Swiss Alps',
    country: 'Switzerland',
    region: 'Central Europe',
    primaryCategory: 'Mountains',
    categories: ['Mountains', 'Nature'],
    keywords: ['alpine', 'lake', 'peaks', 'snow', 'hiking', 'rail', 'glacier', 'chalet'],
    description:
      'Breathtaking mountain views and peaceful alpine escapes.',
    editorialOverview:
      'Glacier-carved valleys, mirror-still emerald lakes, and timber chalets tucked beneath towering granite spires. From scenic rail passes through the Bernese Oberland to high-altitude ridge trails scented with alpine pine, Switzerland turns elevation into pure stillness.',
    bestTime: 'June – September & December – March',
    climate: 'Crisp Alpine Air (8°C – 20°C)',
    travelPace: 'Scenic Rail & Ridge Trails',
    highlights: [
      'Glacial turquoise lakes reflecting dramatic granite peaks',
      'Panoramic mountain railways and car-free alpine villages',
      'Wildflower meadow hikes in summer and quiet snow trails in winter',
    ],
    coordinates: '46.5472° N, 7.9821° E',
    visual: {
      kind: 'photo',
      src: '/src/assets/images/dest_swiss_alps_1796375456595.jpg',
      alt: 'Snow-dusted Swiss Alps granite peaks reflected in a calm emerald alpine lake framed by pine trees and wildflowers',
    },
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'East Asia',
    primaryCategory: 'Culture',
    categories: ['Culture', 'Nature'],
    keywords: ['temples', 'pagoda', 'gardens', 'maple', 'zen', 'heritage', 'tea', 'lantern'],
    description:
      'Traditional architecture, beautiful temples and rich cultural heritage.',
    editorialOverview:
      'Japan’s former imperial capital moves to an unhurried cadence of cedar incense, raked gravel gardens, and paper-lantern alleys at dusk. Every season transforms the city—from cherry-blossom canals in spring to fiery crimson maples framing thousand-year-old wooden pagodas.',
    bestTime: 'March – May & October – November',
    climate: 'Four Distinct Seasons (14°C – 24°C)',
    travelPace: 'Mindful Cultural Discovery',
    highlights: [
      'Traditional Japanese architecture',
      'Beautiful gardens and temples',
      'Authentic cultural experiences',
    ],
    coordinates: '35.0116° N, 135.7681° E',
    visual: {
      kind: 'photo',
      src: '/src/assets/images/dest_kyoto_temple_1796375456297.jpg',
      alt: 'Traditional wooden pagoda and mossy stone lantern pathway surrounded by crimson and amber autumn maples in Kyoto',
    },
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Mediterranean',
    primaryCategory: 'Beaches',
    categories: ['Beaches', 'Culture'],
    keywords: ['aegean', 'caldera', 'island', 'mediterranean', 'coastal', 'village', 'sunset', 'sea'],
    description:
      'Stunning coastal scenery and picturesque Mediterranean villages.',
    editorialOverview:
      'Sculpted by ancient volcanic cliffs, Santorini drapes whitewashed Cycladic pathways and cobalt domes across the rim of the deep Aegean caldera. Days unfold along black-sand coves, cliffside stairways warmed by late sun, and open-air terraces above the sea.',
    bestTime: 'May – October',
    climate: 'Sun-Drenched Aegean (22°C – 29°C)',
    travelPace: 'Coastal Sun & Village Walks',
    highlights: [
      'Caldera ridge walks connecting Fira, Imerovigli, and Oia',
      'Volcanic coves, clear Aegean anchorages, and cliffside viewpoints',
      'Cycladic stone architecture bathed in golden-hour light',
    ],
    coordinates: '36.3932° N, 25.4615° E',
    visual: {
      kind: 'photo',
      src: '/src/assets/images/dest_santorini_cliffs_1796375457208.jpg',
      alt: 'Whitewashed Cycladic village and cobalt domes perched on Santorini cliffs overlooking the deep blue Aegean Sea at sunset',
    },
  },
  {
    id: 'manali',
    name: 'Manali',
    country: 'India',
    region: 'Himalayas',
    primaryCategory: 'Mountains',
    categories: ['Mountains', 'Nature'],
    keywords: ['himalayas', 'valley', 'pine', 'cedar', 'river', 'snow', 'trekking', 'passes'],
    description:
      'Beautiful Himalayan landscapes and adventurous mountain experiences.',
    editorialOverview:
      'High in the Kullu Valley where the Beas River threads through ancient deodar cedar forests and apple orchards, Manali opens the gateway to towering Himalayan passes. Mornings carry woodsmoke and crisp mountain air; afternoons invite winding drives toward snowline ridges.',
    bestTime: 'March – June & October – January',
    climate: 'Cool Mountain Valley (6°C – 22°C)',
    travelPace: 'High-Altitude Adventure',
    highlights: [
      'Snow-draped Himalayan passes and pine-forested river valleys',
      'Quiet cedar trails in Old Manali and Solang ridge vistas',
      'Crisp stargazing skies above terraced hillside villages',
    ],
    coordinates: '32.2432° N, 77.1892° E',
    visual: {
      kind: 'photo',
      src: '/src/assets/images/dest_manali_himalayas_1796376340592.jpg',
      alt: 'Snow-capped Himalayan peaks above deodar pine forests and the clear winding river valley in Manali, India',
    },
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    region: 'Middle East',
    primaryCategory: 'Cities',
    categories: ['Cities'],
    keywords: ['skyline', 'architecture', 'desert', 'dunes', 'modern', 'urban', 'waterfront'],
    description:
      'Modern architecture, vibrant attractions and exciting city experiences.',
    editorialOverview:
      'Rising where golden desert dunes meet the calm waters of the Arabian Gulf, Dubai is a study in architectural ambition and desert warmth. Beyond its sculptural skyline lie historic creekside souks, quiet sunset dunes, and sunlit waterfront promenades.',
    bestTime: 'November – March',
    climate: 'Warm Desert Winter (22°C – 28°C)',
    travelPace: 'Architecture & Desert Horizon',
    highlights: [
      'Sculptural contemporary skyline glowing at amber twilight',
      'Golden desert conservation dunes minutes from the coast',
      'Historic Al Fahidi wind-tower lanes and waterfront dining',
    ],
    coordinates: '25.2048° N, 55.2708° E',
    visual: {
      kind: 'photo',
      src: '/src/assets/images/dest_dubai_horizon_1796375457797.jpg',
      alt: 'Modern Dubai skyline illuminated at warm amber twilight rising behind golden desert dunes and calm coastal waters',
    },
  },
];

export const TRAVEL_EXPERIENCES: TravelExperience[] = [
  {
    id: 'mountain-adventures',
    title: 'Mountain Adventures',
    subtitle: 'High Peaks & Alpine Trails',
    description:
      'Trace glacier-carved passes, crisp cedar ridges, and quiet high-altitude lakes from the Swiss Alps to the Himalayas.',
    editorialSummary:
      'High-altitude travel rewards patience and clear mornings. Whether crossing scenic alpine passes by cogwheel rail or waking beside Himalayan cedar rivers, mountain journeys offer expansive horizons and restorative stillness.',
    targetCategory: 'Mountains',
    durationHint: '5 – 10 Days',
    highlights: [
      'Panoramic ridge trails overlooking emerald glacial lakes',
      'Historic mountain rail corridors and car-free alpine villages',
      'Golden sunrise viewpoints above mist-filled valleys',
    ],
    relatedDestinationIds: ['swiss-alps', 'manali'],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/exp_mountain_adventures_1796376341460.jpg',
      alt: 'Hikers crossing a dramatic high-altitude sunlit granite ridge above misty mountain valleys at sunrise',
    },
  },
  {
    id: 'beach-escapes',
    title: 'Beach Escapes',
    subtitle: 'Sunlit Coves & Island Tides',
    description:
      'Follow turquoise horizons to cliff-fringed bays, warm Cycladic harbors, and unhurried coastal sunsets.',
    editorialSummary:
      'Designed around salt air, slow afternoons, and dramatic coastal geometry. From tropical limestone cliffs in Bali to whitewashed Aegean overlooks in Santorini, every coastal escape pairs tranquil waters with memorable evening light.',
    targetCategory: 'Beaches',
    durationHint: '4 – 8 Days',
    highlights: [
      'Secluded cliffside coves and clear turquoise anchorages',
      'Warm coastal walks linking hillside villages to the sea',
      'Unforgettable golden-hour viewpoints above open water',
    ],
    relatedDestinationIds: ['bali', 'santorini'],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/exp_beach_escapes_1796376341786.jpg',
      alt: 'Secluded tropical beach cove with clear turquoise water, pale golden sand, and overhanging palm trees',
    },
  },
  {
    id: 'cultural-journeys',
    title: 'Cultural Journeys',
    subtitle: 'Living Heritage & Craft',
    description:
      'Step inside serene temple gardens, historic artisan quarters, and centuries-old architectural traditions.',
    editorialSummary:
      'Explore places where daily rituals, craftsmanship, and architecture preserve living history. Walk lantern-lit heritage lanes at dusk, observe traditional ceramics and tea preparation, and discover timeless local hospitality.',
    targetCategory: 'Culture',
    durationHint: '6 – 12 Days',
    highlights: [
      'Preserved wooden temples, sanctuaries, and historic quarters',
      'Intimate workshops with local artisans and culinary traditions',
      'Quiet morning walks through heritage districts before crowds arrive',
    ],
    relatedDestinationIds: ['kyoto', 'bali', 'santorini'],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/exp_cultural_journeys_1796376342844.jpg',
      alt: 'Historic stone heritage courtyard and carved timber archway illuminated by warm paper lanterns at twilight',
    },
  },
  {
    id: 'nature-wildlife',
    title: 'Nature & Wildlife',
    subtitle: 'Untamed Valleys & Sanctuaries',
    description:
      'Reconnect with wild forest canopies, misty river gorges, and protected alpine ecosystems shaped by the elements.',
    editorialSummary:
      'Venture into landscapes governed by seasons, rivers, and ancient woodland canopies. From terraced tropical hillsides and mossy cedar groves to high-altitude sanctuaries, nature-led itineraries bring travelers close to living ecosystems.',
    targetCategory: 'Nature',
    durationHint: '5 – 9 Days',
    highlights: [
      'Protected mountain valleys, cedar forests, and glacial streams',
      'Low-impact walking trails through diverse seasonal habitats',
      'Dawn and twilight wildlife observation in serene surroundings',
    ],
    relatedDestinationIds: ['swiss-alps', 'manali', 'bali', 'kyoto'],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/exp_nature_wildlife_1796376341892.jpg',
      alt: 'Misty emerald forest river gorge framed by mossy cliffs, towering evergreens, and golden morning sunbeams',
    },
  },
  {
    id: 'city-exploration',
    title: 'City Exploration',
    subtitle: 'Skyline Rhythm & Design',
    description:
      'Discover visionary architecture, twilight waterfronts, and vibrant neighborhoods where tradition meets modern design.',
    editorialSummary:
      'Urban discovery balances bold contemporary skylines with human-scale neighborhoods. Stroll sunlit waterfront promenades, visit sculptural landmarks at twilight, and uncover historic quarters tucked beside modern towers.',
    targetCategory: 'Cities',
    durationHint: '3 – 6 Days',
    highlights: [
      'Iconic architectural horizons and waterfront promenades',
      'Historic creekside districts contrasting with modern design',
      'Vibrant evening markets, galleries, and open-air dining',
    ],
    relatedDestinationIds: ['dubai', 'kyoto'],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/exp_city_exploration_1796376342450.jpg',
      alt: 'Twilight urban waterfront promenade with warm illuminated glass pavilions and historic stone architecture',
    },
  },
];

export const FEATURED_KYOTO = {
  destinationId: 'kyoto',
  locationLabel: 'Featured Destination · Kyoto, Japan',
  heading: 'Discover the Beauty of Kyoto',
  introduction:
    'In Kyoto, stillness feels architectural. Walk stone pathways beneath autumn maples, listen to water over mossy basins at dawn, and experience a city where craft, hospitality, and nature move in quiet harmony.',
  highlights: [
    {
      number: '01',
      title: 'Traditional Japanese architecture',
      detail: 'Timber pagodas, curved tiled roofs, and preserved wooden machiya townhouses.',
    },
    {
      number: '02',
      title: 'Beautiful gardens and temples',
      detail: 'Moss sanctuaries, raked stone courtyards, and hillside shrines glowing at sunrise.',
    },
    {
      number: '03',
      title: 'Authentic cultural experiences',
      detail: 'Quiet matcha tea ceremonies, seasonal kaiseki dining, and artisan craft studios.',
    },
  ],
  image: {
    src: '/src/assets/images/dest_kyoto_temple_1796375456297.jpg',
    alt: 'Traditional wooden pagoda rising through morning mist and autumn maple leaves in Kyoto, Japan',
  },
};

export const TRAVEL_STORIES: TravelStory[] = [
  {
    id: 'sunsets-in-bali',
    title: 'Chasing Sunsets in Bali',
    category: 'Coastal Journal',
    location: 'Uluwatu & Nusa Penida',
    readTime: '5 min read',
    author: 'Clara Vance',
    excerpt:
      'From misty palm terraces at dawn to golden-hour limestone cliffs above the Indian Ocean, discovering Bali’s quieter coastal rhythm.',
    relatedDestinationId: 'bali',
    visual: {
      kind: 'photo',
      src: '/src/assets/images/dest_bali_coast_1796375455121.jpg',
      alt: 'Golden sunset light stretching across Bali coastal cliffs and ocean coves',
      objectPosition: '70% 45%',
    },
    paragraphs: [
      'Before the midday sun warms the limestone headlands of southern Bali, the island belongs to fishermen, morning temple bells, and the low rumble of Indian Ocean swells.',
      'Following narrow coastal lanes south of Jimbaran reveals coves tucked sixty meters below overhanging pandanus trees. By late afternoon, the cliff faces turn copper and amber as long ocean rollers catch the falling sun.',
      'The secret to experiencing Bali is slowing down enough to match its tides—trading rushed checklists for unhurried mornings in terraced hillsides and quiet twilight hours by the water.',
    ],
  },
  {
    id: 'peace-in-swiss-alps',
    title: 'Finding Peace in the Swiss Alps',
    category: 'Alpine Essays',
    location: 'Bernese Oberland',
    readTime: '6 min read',
    author: 'Henrik Lindqvist',
    excerpt:
      'Early trains, glacial lakes, and pine-scented ridge paths where high-altitude silence replaces the noise of everyday travel.',
    relatedDestinationId: 'swiss-alps',
    visual: {
      kind: 'photo',
      src: '/src/assets/images/dest_swiss_alps_1796375456595.jpg',
      alt: 'Calm emerald lake reflecting snow-dusted granite peaks in the Swiss Alps',
      objectPosition: '50% 35%',
    },
    paragraphs: [
      'At seven in the morning, the surface of an alpine lake behaves like polished obsidian—holding every jagged granite crest in perfect symmetry until the first breeze stirs the pine needles.',
      'Traveling through the Swiss Alps by mountain rail lets the landscape unfold at human speed. Meadows dotted with wildflowers give way to timber villages where cowbells echo softly across the valley floor.',
      'Higher up, the air grows crisp and remarkably clear. Up here, peace is not an abstract idea—it is measured in wide horizons, steady footsteps, and cold glacier water.',
    ],
  },
  {
    id: 'cultural-beauty-japan',
    title: 'Exploring the Cultural Beauty of Japan',
    category: 'Heritage & Craft',
    location: 'Higashiyama, Kyoto',
    readTime: '7 min read',
    author: 'Kenji Takahashi',
    excerpt:
      'Stepping beyond crowded landmarks into Kyoto’s mossy temple gardens, quiet tea rooms, and centuries-old wooden neighborhoods.',
    relatedDestinationId: 'kyoto',
    visual: {
      kind: 'photo',
      src: '/src/assets/images/dest_kyoto_temple_1796375456297.jpg',
      alt: 'Stone pathway leading toward a Kyoto pagoda framed by maple foliage',
      objectPosition: '42% 40%',
    },
    paragraphs: [
      'In Kyoto’s eastern hills, stone steps worn smooth by centuries of footsteps wind past cedar gates and moss gardens damp from overnight mist. Arrive early, and you hear only bamboo leaves shifting overhead.',
      'What makes Kyoto unforgettable is its devotion to detail: the curve of a cypress roof beam, the warmth of a handmade ceramic tea bowl, and the deliberate seasonal shift from cherry blossoms to crimson maple leaves.',
      'Even a brief walk down a lantern-lit lane at dusk feels like stepping into living history—proof that true elegance endures quietly across generations.',
    ],
  },
];
