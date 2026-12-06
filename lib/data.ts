import type { StaticImageData } from 'next/image';

import heroDubaiSkyline from '@/src/assets/images/hero_dubai_skyline_1796282005795.jpg';
import propDowntownApt from '@/src/assets/images/prop_downtown_apt_1796282005338.jpg';
import propMarinaWaterfront from '@/src/assets/images/prop_marina_waterfront_1796282006820.jpg';
import propHillsVilla from '@/src/assets/images/prop_hills_villa_1796282007387.jpg';
import propPalmPenthouse from '@/src/assets/images/prop_palm_penthouse_1796282006688.jpg';
import offplanCreekResidences from '@/src/assets/images/offplan_creek_residences_1796282008324.jpg';

export type LanguageCode = 'EN' | 'AR' | 'FR';
export type PropertyPurpose = 'Buy' | 'Rent';
export type PropertyType = 'Apartment' | 'Villa' | 'Townhouse' | 'Penthouse' | 'Commercial';

export interface GalleryItem {
  image: StaticImageData;
  alt: string;
  caption: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  type: PropertyType;
  community: string;
  subCommunity: string;
  address: string;
  salePrice: number;
  rentPrice: number;
  bedrooms: number; // 0 represents Studio
  bathrooms: number;
  areaSqft: number;
  badge: 'Verified' | 'Featured';
  status: 'Ready' | 'Vacant on Transfer' | 'Tenanted';
  tenure: 'Freehold';
  featuredOnHome: boolean;
  image: StaticImageData;
  imageAlt: string;
  gallery: GalleryItem[];
  overview: string[];
  amenities: string[];
  neighbourhoodSummary: string;
  commuteTimes: { label: string; time: string }[];
  advisor: {
    name: string;
    role: string;
    reraBrn: string;
    phone: string;
    initials: string;
  };
}

export interface CommunityLocation {
  name: string;
  propertyCount: number;
  image: StaticImageData;
  imageAlt: string;
  description: string;
}

export interface OffPlanProject {
  id: string;
  title: string;
  developer: string;
  community: string;
  startingPrice: string;
  completion: string;
  paymentPlan: string;
  featured: boolean;
  image: StaticImageData;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export interface MarketInsight {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: StaticImageData;
  imageAlt: string;
  body: string[];
}

export const HERO_IMAGE = heroDubaiSkyline;
export const CTA_IMAGE = propHillsVilla;

export const DUBAI_COMMUNITIES = [
  'Downtown Dubai',
  'Dubai Marina',
  'Palm Jumeirah',
  'Business Bay',
  'Dubai Hills Estate',
  'Jumeirah Village Circle',
] as const;

export const POPULAR_LOCATIONS: CommunityLocation[] = [
  {
    name: 'Downtown Dubai',
    propertyCount: 184,
    image: heroDubaiSkyline,
    imageAlt: 'Downtown Dubai skyline and Burj Khalifa at twilight',
    description:
      'Dubai’s cultural and architectural heart, home to Burj Khalifa, Dubai Opera, and world-class dining along Mohammed Bin Rashid Boulevard.',
  },
  {
    name: 'Dubai Marina',
    propertyCount: 142,
    image: propMarinaWaterfront,
    imageAlt: 'Dubai Marina waterfront towers and yachts at golden hour',
    description:
      'A vibrant waterfront promenade lined with architectural high-rises, private yacht berths, and direct access to JBR beaches.',
  },
  {
    name: 'Palm Jumeirah',
    propertyCount: 76,
    image: propPalmPenthouse,
    imageAlt: 'Palm Jumeirah luxury beachfront residences and Arabian Gulf views',
    description:
      'Dubai’s iconic man-made island offering private beachfront villas, resort-grade penthouses, and panoramic Arabian Gulf horizons.',
  },
  {
    name: 'Business Bay',
    propertyCount: 128,
    image: offplanCreekResidences,
    imageAlt: 'Business Bay glass towers along Dubai Water Canal at dusk',
    description:
      'A thriving commercial and residential canal district minutes from DIFC, offering contemporary residences with swift city connectivity.',
  },
  {
    name: 'Jumeirah Village Circle',
    propertyCount: 215,
    image: propDowntownApt,
    imageAlt: 'Jumeirah Village Circle modern residences and landscaped courtyards',
    description:
      'A tranquil, master-planned neighbourhood cherished for sunlit courtyard townhouses, landscaped parks, and strong rental yields.',
  },
  {
    name: 'Dubai Hills Estate',
    propertyCount: 94,
    image: propHillsVilla,
    imageAlt: 'Dubai Hills Estate luxury villas and landscaped grounds',
    description:
      'An exclusive green enclave centered around an 18-hole championship golf course, private schools, and modern architectural villas.',
  },
];

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    slug: 'luxury-apartment-downtown-dubai',
    title: 'Luxury Apartment in Downtown Dubai',
    type: 'Apartment',
    community: 'Downtown Dubai',
    subCommunity: 'Boulevard Point',
    address: 'Boulevard Point, Downtown Dubai, UAE',
    salePrice: 2450000,
    rentPrice: 185000,
    bedrooms: 2,
    bathrooms: 2,
    areaSqft: 1250,
    badge: 'Verified',
    status: 'Ready',
    tenure: 'Freehold',
    featuredOnHome: true,
    image: propDowntownApt,
    imageAlt: 'Luxury Apartment in Downtown Dubai living room with skyline view',
    gallery: [
      {
        image: propDowntownApt,
        alt: 'Luxury Apartment in Downtown Dubai living room',
        caption: 'Open-plan living room with travertine floors and walnut joinery',
      },
      {
        image: heroDubaiSkyline,
        alt: 'Private balcony terrace overlooking Downtown Dubai and Burj Khalifa',
        caption: 'Private twilight terrace overlooking Downtown Dubai skyline',
      },
      {
        image: propPalmPenthouse,
        alt: 'Evening lounge and dining entertainment space',
        caption: 'Bespoke evening entertaining lounge with warm recessed lighting',
      },
      {
        image: propMarinaWaterfront,
        alt: 'Floor-to-ceiling architectural glazing at golden hour',
        caption: 'Acoustic floor-to-ceiling glazing framing golden hour views',
      },
    ],
    overview: [
      'Positioned on a high floor in Boulevard Point, this two-bedroom residence pairs uninterrupted Downtown Dubai skyline views with warm travertine stonework, bespoke walnut joinery, and floor-to-ceiling acoustic glazing.',
      'The open-plan living and dining room extends onto a private sunset terrace, while both en-suite bedrooms feature walk-in wardrobes and natural stone vanities. Direct climate-controlled access connects residents to The Dubai Mall and Mohammed Bin Rashid Boulevard.',
    ],
    amenities: [
      'Private Skyline Terrace',
      'Infinity Edge Pool',
      '24/7 Concierge & Security',
      'Private Fitness Studio',
      'Covered Valet Parking',
      'Smart Climate Control',
    ],
    neighbourhoodSummary:
      "Dubai's cultural and architectural heart, home to Burj Khalifa, Dubai Opera, and world-class dining along Mohammed Bin Rashid Boulevard.",
    commuteTimes: [
      { label: 'Dubai Mall', time: '4 min' },
      { label: 'DIFC', time: '6 min' },
      { label: 'DXB Airport', time: '15 min' },
    ],
    advisor: {
      name: 'Layla Al Mansoori',
      role: 'Private Client Advisor',
      reraBrn: 'RERA BRN 48291',
      phone: '+971 4 380 4210',
      initials: 'LA',
    },
  },
  {
    id: 'prop-2',
    slug: 'waterfront-residence-dubai-marina',
    title: 'Waterfront Residence in Dubai Marina',
    type: 'Apartment',
    community: 'Dubai Marina',
    subCommunity: 'Marina Gate',
    address: 'Marina Gate II, Dubai Marina, UAE',
    salePrice: 3200000,
    rentPrice: 240000,
    bedrooms: 3,
    bathrooms: 3,
    areaSqft: 1680,
    badge: 'Featured',
    status: 'Ready',
    tenure: 'Freehold',
    featuredOnHome: true,
    image: propMarinaWaterfront,
    imageAlt: 'Waterfront Residence in Dubai Marina overlooking marina yachts',
    gallery: [
      {
        image: propMarinaWaterfront,
        alt: 'Waterfront balcony overlooking Dubai Marina yachts',
        caption: 'Wrap-around marina balcony overlooking yacht berths',
      },
      {
        image: propDowntownApt,
        alt: 'Contemporary sunlit living area',
        caption: 'Spacious corner living suite with panoramic glazing',
      },
      {
        image: offplanCreekResidences,
        alt: 'Evening promenade along the waterfront',
        caption: 'Direct podium access to the Marina promenade',
      },
      {
        image: heroDubaiSkyline,
        alt: 'Twilight skyline perspective',
        caption: 'Elevated dusk views across the waterfront district',
      },
    ],
    overview: [
      'Commanding dual-aspect views across the Dubai Marina basin, this three-bedroom residence in Marina Gate combines warm bronze architectural detailing with an expansive wrap-around entertaining balcony.',
      'Finished with European kitchen appliances, full-height sliding glass doors, and three spacious en-suite bedrooms, the home sits steps away from yacht moorings, boutique cafés, and the coastal boardwalk.',
    ],
    amenities: [
      'Wrap-Around Marina Balcony',
      'Temperature-Controlled Pool',
      'Direct Promenade Access',
      'Squash & Fitness Club',
      'Two Reserved Parking Bays',
      '24-Hour Resident Concierge',
    ],
    neighbourhoodSummary:
      'A premier waterfront district celebrated for its yacht-lined canal, coastal running trails, and effortless connectivity to Sheikh Zayed Road.',
    commuteTimes: [
      { label: 'JBR Beach', time: '5 min' },
      { label: 'Palm Jumeirah', time: '8 min' },
      { label: 'DIFC', time: '18 min' },
    ],
    advisor: {
      name: 'Tariq Haddad',
      role: 'Senior Waterfront Specialist',
      reraBrn: 'RERA BRN 51904',
      phone: '+971 4 380 4218',
      initials: 'TH',
    },
  },
  {
    id: 'prop-3',
    slug: 'contemporary-villa-dubai-hills-estate',
    title: 'Contemporary Villa in Dubai Hills Estate',
    type: 'Villa',
    community: 'Dubai Hills Estate',
    subCommunity: 'Fairway Vistas',
    address: 'Fairway Vistas, Dubai Hills Estate, UAE',
    salePrice: 5800000,
    rentPrice: 420000,
    bedrooms: 4,
    bathrooms: 5,
    areaSqft: 3200,
    badge: 'Verified',
    status: 'Vacant on Transfer',
    tenure: 'Freehold',
    featuredOnHome: true,
    image: propHillsVilla,
    imageAlt: 'Contemporary Villa in Dubai Hills Estate with infinity pool',
    gallery: [
      {
        image: propHillsVilla,
        alt: 'Contemporary limestone villa exterior and private pool courtyard',
        caption: 'Travertine facade and private heated infinity pool courtyard',
      },
      {
        image: propDowntownApt,
        alt: 'Double-height reception and living room',
        caption: 'Sunlit formal living room overlooking manicured lawns',
      },
      {
        image: propPalmPenthouse,
        alt: 'Covered outdoor dining terrace',
        caption: 'Shaded pergola lounge tailored for year-round entertaining',
      },
      {
        image: heroDubaiSkyline,
        alt: 'Upper terrace skyline perspective',
        caption: 'First-floor terrace capturing distant Downtown skyline views',
      },
    ],
    overview: [
      'Set on a quiet single-row plot within Dubai Hills Estate, this four-bedroom modernist villa is clad in honed travertine stone and expansive low-iron glass walls that open directly onto a landscaped infinity pool courtyard.',
      'Inside, double-height reception volumes lead to a custom show kitchen, private study, maid’s quarters, and four generous upper-level bedroom suites overlooking lush parkland.',
    ],
    amenities: [
      'Private Heated Infinity Pool',
      'Landscaped Olive Courtyard',
      'Show & Service Kitchens',
      'Championship Golf Access',
      'Private Covered Garage',
      'Maid & Driver Quarters',
    ],
    neighbourhoodSummary:
      'An established residential sanctuary featuring an 18-hole championship golf course, Dubai Hills Park, and King’s College Hospital.',
    commuteTimes: [
      { label: 'Dubai Hills Mall', time: '4 min' },
      { label: 'Downtown Dubai', time: '14 min' },
      { label: 'DXB Airport', time: '22 min' },
    ],
    advisor: {
      name: 'Layla Al Mansoori',
      role: 'Private Client Advisor',
      reraBrn: 'RERA BRN 48291',
      phone: '+971 4 380 4210',
      initials: 'LA',
    },
  },
  {
    id: 'prop-4',
    slug: 'elegant-apartment-business-bay',
    title: 'Elegant Apartment in Business Bay',
    type: 'Apartment',
    community: 'Business Bay',
    subCommunity: 'Volante Canal Front',
    address: 'Dubai Water Canal Promenade, Business Bay, UAE',
    salePrice: 1650000,
    rentPrice: 125000,
    bedrooms: 1,
    bathrooms: 1,
    areaSqft: 850,
    badge: 'Featured',
    status: 'Ready',
    tenure: 'Freehold',
    featuredOnHome: true,
    image: offplanCreekResidences,
    imageAlt: 'Elegant Apartment in Business Bay overlooking Dubai Water Canal',
    gallery: [
      {
        image: offplanCreekResidences,
        alt: 'Waterfront residential tower along Dubai Water Canal',
        caption: 'Canal-front elevation with illuminated evening terraces',
      },
      {
        image: propDowntownApt,
        alt: 'Refined one-bedroom living room interior',
        caption: 'Warm neutral living suite with integrated walnut storage',
      },
      {
        image: heroDubaiSkyline,
        alt: 'City skyline view at sunset',
        caption: 'Unobstructed twilight views toward Downtown Dubai',
      },
      {
        image: propMarinaWaterfront,
        alt: 'Private balcony overlooking the canal',
        caption: 'Deep private balcony designed for sunset dining',
      },
    ],
    overview: [
      'Designed for executives and discerning investors, this one-bedroom residence overlooks the Dubai Water Canal promenade with effortless access to DIFC and Downtown Dubai.',
      'Clean architectural proportions, a fully integrated stone kitchen, and resort-caliber resident wellness amenities make this residence an ideal pied-à-terre or high-yield urban holding.',
    ],
    amenities: [
      'Canal Promenade Frontage',
      'Resort Lap Pool & Spa',
      'Executive Co-Working Lounge',
      'Smart Home Automation',
      'Valet & Guest Parking',
      '24/7 Concierge Desk',
    ],
    neighbourhoodSummary:
      'A dynamic mixed-use canal district linking the financial hub of DIFC with luxury hospitality, waterfront walkways, and fine dining.',
    commuteTimes: [
      { label: 'DIFC', time: '5 min' },
      { label: 'Burj Khalifa', time: '7 min' },
      { label: 'DXB Airport', time: '14 min' },
    ],
    advisor: {
      name: 'Nadia Al Qasimi',
      role: 'Investment Advisory Director',
      reraBrn: 'RERA BRN 44712',
      phone: '+971 4 380 4225',
      initials: 'NQ',
    },
  },
  {
    id: 'prop-5',
    slug: 'skyline-penthouse-palm-jumeirah',
    title: 'Skyline Penthouse in Palm Jumeirah',
    type: 'Penthouse',
    community: 'Palm Jumeirah',
    subCommunity: 'The Crescent Residences',
    address: 'West Crescent, Palm Jumeirah, UAE',
    salePrice: 12400000,
    rentPrice: 850000,
    bedrooms: 4,
    bathrooms: 5,
    areaSqft: 4600,
    badge: 'Verified',
    status: 'Ready',
    tenure: 'Freehold',
    featuredOnHome: false,
    image: propPalmPenthouse,
    imageAlt: 'Skyline Penthouse in Palm Jumeirah with sea-view terrace',
    gallery: [
      {
        image: propPalmPenthouse,
        alt: 'Palm Jumeirah penthouse lounge and sunset sea terrace',
        caption: 'Expansive private terrace framing the Arabian Gulf and Marina skyline',
      },
      {
        image: heroDubaiSkyline,
        alt: 'Private plunge pool terrace at twilight',
        caption: 'Elevated sunset deck with recessed architectural lighting',
      },
      {
        image: propDowntownApt,
        alt: 'Bespoke formal reception lounge',
        caption: 'Honed marble gallery and private bar lounge',
      },
      {
        image: propHillsVilla,
        alt: 'Private resort pool deck access',
        caption: 'Dedicated private beach and resort pool privileges',
      },
    ],
    overview: [
      'Occupying a prime half-floor position on Palm Jumeirah’s West Crescent, this four-bedroom penthouse offers 270-degree views across the Arabian Gulf, Atlantis, and the Dubai Marina skyline.',
      'Appointed with book-matched marble slabs, a private elevator lobby, custom brass millwork, and a 1,400 sqft wraparound sunset terrace with firepit seating, the residence delivers effortless coastal grandeur.',
    ],
    amenities: [
      'Private Beach Access',
      'Private Elevator Lobby',
      'Wrap-Around Sunset Terrace',
      'Five-Star Resort Concierge',
      'Three Underground Bays',
      'Private Wine & Bar Lounge',
    ],
    neighbourhoodSummary:
      'Palm Jumeirah’s Crescent combines serene private beaches with Michelin-starred dining and five-star resort wellness facilities.',
    commuteTimes: [
      { label: 'Nakheel Mall', time: '8 min' },
      { label: 'Dubai Marina', time: '12 min' },
      { label: 'DXB Airport', time: '28 min' },
    ],
    advisor: {
      name: 'Tariq Haddad',
      role: 'Senior Waterfront Specialist',
      reraBrn: 'RERA BRN 51904',
      phone: '+971 4 380 4218',
      initials: 'TH',
    },
  },
  {
    id: 'prop-6',
    slug: 'modern-courtyard-townhouse-jvc',
    title: 'Modern Courtyard Townhouse in JVC',
    type: 'Townhouse',
    community: 'Jumeirah Village Circle',
    subCommunity: 'District 12 Residences',
    address: 'District 12, Jumeirah Village Circle, UAE',
    salePrice: 2150000,
    rentPrice: 165000,
    bedrooms: 3,
    bathrooms: 4,
    areaSqft: 2350,
    badge: 'Verified',
    status: 'Ready',
    tenure: 'Freehold',
    featuredOnHome: false,
    image: propHillsVilla,
    imageAlt: 'Modern Courtyard Townhouse in Jumeirah Village Circle',
    gallery: [
      {
        image: propHillsVilla,
        alt: 'Contemporary courtyard facade and landscaped terrace',
        caption: 'Private courtyard garden with minimalist stone paving',
      },
      {
        image: propDowntownApt,
        alt: 'Sunlit open-plan family living space',
        caption: 'Bright double-aspect living room opening to the garden',
      },
      {
        image: propPalmPenthouse,
        alt: 'Upper rooftop terrace lounge',
        caption: 'Rooftop entertaining terrace overlooking community parks',
      },
      {
        image: offplanCreekResidences,
        alt: 'Evening community promenade',
        caption: 'Quiet tree-lined residential streetscape',
      },
    ],
    overview: [
      'Thoughtfully upgraded throughout, this three-bedroom plus maid’s townhouse in Jumeirah Village Circle centers around a shaded private courtyard and offers three generous levels of natural light.',
      'Ideal for families seeking quiet park-side living with swift access to Al Khail Road and Sheikh Mohammed Bin Zayed Road.',
    ],
    amenities: [
      'Private Landscaped Courtyard',
      'Rooftop Lounge Terrace',
      'Two Covered Parking Spaces',
      'Community Park Frontage',
      'Upgraded Quartz Kitchen',
      'Dedicated Maid Room',
    ],
    neighbourhoodSummary:
      'Jumeirah Village Circle pairs family-friendly green parks and neighbourhood retail with exceptional central Dubai accessibility.',
    commuteTimes: [
      { label: 'Circle Mall', time: '4 min' },
      { label: 'Dubai Marina', time: '15 min' },
      { label: 'Downtown Dubai', time: '20 min' },
    ],
    advisor: {
      name: 'Nadia Al Qasimi',
      role: 'Investment Advisory Director',
      reraBrn: 'RERA BRN 44712',
      phone: '+971 4 380 4225',
      initials: 'NQ',
    },
  },
  {
    id: 'prop-7',
    slug: 'burj-view-sky-suite-downtown-dubai',
    title: 'Burj View Sky Suite in Downtown Dubai',
    type: 'Penthouse',
    community: 'Downtown Dubai',
    subCommunity: 'Opera District',
    address: 'Opera Grand, Downtown Dubai, UAE',
    salePrice: 8950000,
    rentPrice: 590000,
    bedrooms: 4,
    bathrooms: 5,
    areaSqft: 3450,
    badge: 'Featured',
    status: 'Vacant on Transfer',
    tenure: 'Freehold',
    featuredOnHome: false,
    image: heroDubaiSkyline,
    imageAlt: 'Burj View Sky Suite in Downtown Dubai overlooking Burj Khalifa',
    gallery: [
      {
        image: heroDubaiSkyline,
        alt: 'Private sky terrace overlooking Burj Khalifa and Dubai Fountain',
        caption: 'Direct twilight views of the Burj Khalifa and Dubai Fountain',
      },
      {
        image: propDowntownApt,
        alt: 'Bespoke living room interior',
        caption: 'Travertine gallery and sunlit corner salon',
      },
      {
        image: propPalmPenthouse,
        alt: 'Evening entertainment bar',
        caption: 'Private twilight cocktail lounge and terrace',
      },
      {
        image: propMarinaWaterfront,
        alt: 'Panoramic urban skyline glazing',
        caption: 'Floor-to-ceiling glazing across the Opera District',
      },
    ],
    overview: [
      'Positioned directly opposite Dubai Opera, this four-bedroom sky suite captures front-row views of the Burj Khalifa and Dubai Fountain from an expansive private terrace.',
      'Bespoke millwork, an exhibition kitchen, and private concierge services elevate everyday city living to a collector-grade standard.',
    ],
    amenities: [
      'Unobstructed Burj Views',
      'Private Rooftop Pool Deck',
      'Bespoke Walnut Library',
      'Valet & Chauffeur Drop-off',
      'Private Cinema Room',
      '24/7 White-Glove Security',
    ],
    neighbourhoodSummary:
      'Set in the heart of the Opera District, steps from fine-dining terraces, contemporary art galleries, and Downtown fountains.',
    commuteTimes: [
      { label: 'Dubai Opera', time: '2 min' },
      { label: 'DIFC', time: '6 min' },
      { label: 'DXB Airport', time: '14 min' },
    ],
    advisor: {
      name: 'Layla Al Mansoori',
      role: 'Private Client Advisor',
      reraBrn: 'RERA BRN 48291',
      phone: '+971 4 380 4210',
      initials: 'LA',
    },
  },
  {
    id: 'prop-8',
    slug: 'executive-canal-office-suite-business-bay',
    title: 'Executive Canal Office Suite in Business Bay',
    type: 'Commercial',
    community: 'Business Bay',
    subCommunity: 'The Opus District',
    address: 'Bay Square & Canal Tower, Business Bay, UAE',
    salePrice: 3850000,
    rentPrice: 295000,
    bedrooms: 0,
    bathrooms: 2,
    areaSqft: 2100,
    badge: 'Verified',
    status: 'Ready',
    tenure: 'Freehold',
    featuredOnHome: false,
    image: offplanCreekResidences,
    imageAlt: 'Executive Canal Office Suite in Business Bay overlooking Dubai Water Canal',
    gallery: [
      {
        image: offplanCreekResidences,
        alt: 'Commercial tower along Dubai Water Canal',
        caption: 'Grade-A architectural commercial tower with canal frontage',
      },
      {
        image: propDowntownApt,
        alt: 'Private boardroom and client lounge',
        caption: 'Fitted executive boardroom and travertine reception',
      },
      {
        image: heroDubaiSkyline,
        alt: 'Private terrace overlooking Downtown skyline',
        caption: 'Dedicated executive terrace overlooking Downtown Dubai',
      },
      {
        image: propMarinaWaterfront,
        alt: 'Corner glass work suite',
        caption: 'Full-height acoustic glazing with natural daylight',
      },
    ],
    overview: [
      'A fully fitted Grade-A commercial suite tailored for family offices, boutique advisory firms, and private wealth practices seeking a prestigious Business Bay address.',
      'Includes a sound-insulated boardroom, private executive terrace, pantry, and five dedicated podium parking allocations.',
    ],
    amenities: [
      'Grade-A Fitted Interior',
      'Private Executive Terrace',
      'Five Allocated Parking Bays',
      '24-Hour Building Security',
      'High-Speed Fiber Backbone',
      'Metro & DIFC Shuttle Access',
    ],
    neighbourhoodSummary:
      'Strategically positioned between Downtown Dubai and DIFC along the Dubai Water Canal with immediate Sheikh Zayed Road access.',
    commuteTimes: [
      { label: 'DIFC Gate', time: '5 min' },
      { label: 'Business Bay Metro', time: '4 min' },
      { label: 'DXB Airport', time: '14 min' },
    ],
    advisor: {
      name: 'Nadia Al Qasimi',
      role: 'Investment Advisory Director',
      reraBrn: 'RERA BRN 44712',
      phone: '+971 4 380 4225',
      initials: 'NQ',
    },
  },
];

export const OFF_PLAN_PROJECTS: OffPlanProject[] = [
  {
    id: 'offplan-1',
    title: 'Creek Horizon Residences',
    developer: 'Emaar Properties',
    community: 'Dubai Creek Harbour',
    startingPrice: 'AED 2,950,000',
    completion: 'Q4 2027',
    paymentPlan: '60 / 40',
    featured: true,
    image: offplanCreekResidences,
    imageAlt: 'Creek Horizon Residences waterfront off-plan development',
    summary:
      'Twin waterfront residential towers overlooking the Creek Marina yacht club and Downtown Dubai skyline, featuring 1 to 3-bedroom residences and podium townhouses.',
    highlights: [
      '10% Booking Deposit with 60/40 Construction-Linked Plan',
      'Direct Promenade & Creek Marina Yacht Club Access',
      'Private Infinity Pool Deck & Wellness Sanctuary',
      'Eligible for 10-Year UAE Golden Visa Upon Completion',
    ],
  },
  {
    id: 'offplan-2',
    title: 'Palm Crown Villas',
    developer: 'Nakheel',
    community: 'Palm Jumeirah',
    startingPrice: 'AED 14,500,000',
    completion: 'Q2 2028',
    paymentPlan: '50 / 50',
    featured: false,
    image: propPalmPenthouse,
    imageAlt: 'Palm Crown Villas beachfront residences on Palm Jumeirah',
    summary:
      'Limited collection of bespoke five-bedroom beachfront villas on a private frond with direct white-sand shoreline and architectural courtyard pools.',
    highlights: [
      'Private 25-Meter Beachfront Plot per Residence',
      '50/50 Milestone Payment Schedule',
      'Custom Natural Limestone & Travertine Specifications',
    ],
  },
  {
    id: 'offplan-3',
    title: 'Parkside Residences',
    developer: 'Meraas',
    community: 'Dubai Hills Estate',
    startingPrice: 'AED 1,890,000',
    completion: 'Q3 2027',
    paymentPlan: '70 / 30',
    featured: false,
    image: propHillsVilla,
    imageAlt: 'Parkside Residences overlooking greenery in Dubai Hills Estate',
    summary:
      'Low-rise architectural residences bordering Dubai Hills Park, crafted for serene family living with sunlit balconies and private landscaped gardens.',
    highlights: [
      '70/30 Flexible Investor Payment Structure',
      'Direct Access to 180,000 sqm Central Park',
      '3-Minute Walk to Dubai Hills Mall & Boulevard',
    ],
  },
];

export const MARKET_INSIGHTS: MarketInsight[] = [
  {
    id: 'insight-1',
    category: 'Market Analysis',
    readTime: '5 min read',
    title: 'Best Areas to Invest in Dubai in 2026',
    excerpt:
      'An analytical look at rental yields, capital appreciation, and infrastructure growth across Dubai’s premier districts.',
    image: offplanCreekResidences,
    imageAlt: 'Modern Dubai architectural facade along the water canal',
    body: [
      'Dubai’s prime residential market continues to demonstrate structural depth in 2026, driven by sustained international wealth migration, long-term residency reforms, and disciplined supply across waterfront and golf-course master communities.',
      'Downtown Dubai and Palm Jumeirah remain benchmarks for capital preservation, while Dubai Creek Harbour and Dubai Hills Estate are recording strong annual appreciation as major retail, marina, and school infrastructure reaches full maturity.',
      'For yield-focused investors, compact one- and two-bedroom residences in Business Bay and Jumeirah Village Circle consistently deliver gross rental returns between 6.4% and 7.8%, paired with minimal void periods.',
    ],
  },
  {
    id: 'insight-2',
    category: 'Buyer Guide',
    readTime: '7 min read',
    title: "Understanding Dubai's Property Buying Process",
    excerpt:
      'From Memorandum of Understanding to Dubai Land Department transfer, navigate every milestone with clarity.',
    image: propDowntownApt,
    imageAlt: 'Private real estate lounge interior in Dubai',
    body: [
      'Acquiring freehold property in Dubai is transparent, regulated by the Dubai Land Department (DLD) and RERA, and typically concludes within two to four weeks for ready properties.',
      'Once an offer is agreed, both parties execute Form F (the Unified Memorandum of Understanding) accompanied by a 10% security deposit held in escrow by the RERA-licensed brokerage.',
      'Following No Objection Certificate (NOC) issuance from the master developer, the final title deed transfer takes place at an official DLD Trustee Office, where manager’s cheques and the 4% DLD registration fee are settled simultaneously.',
    ],
  },
  {
    id: 'insight-3',
    category: 'First-Time Buyers',
    readTime: '6 min read',
    title: 'A Guide to Buying Your First Property in Dubai',
    excerpt:
      'Essential advice on freehold zones, mortgage pre-approval, service charges, and Golden Visa eligibility.',
    image: propPalmPenthouse,
    imageAlt: 'Sunlit modern luxury living room and dining terrace',
    body: [
      'International buyers enjoy full 100% freehold ownership rights across designated prime districts including Downtown Dubai, Dubai Marina, Palm Jumeirah, Business Bay, Dubai Hills Estate, and Jumeirah Village Circle.',
      'Residents and non-residents alike can secure competitive UAE mortgage financing—typically up to 80% loan-to-value for first-time resident buyers on properties under AED 5 million, or 60–75% for non-resident investors.',
      'Properties valued at AED 2 million or above also qualify owners for the 10-year UAE Golden Visa, allowing families to establish long-term residency while enjoying zero annual property tax or capital gains tax.',
    ],
  },
];

export function formatAed(amount: number): string {
  return `AED ${amount.toLocaleString('en-US')}`;
}

export const UI_COPY: Record<
  LanguageCode,
  {
    navBuy: string;
    navRent: string;
    navOffPlan: string;
    navCommercial: string;
    navExplore: string;
    listProperty: string;
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    searchBtn: string;
  }
> = {
  EN: {
    navBuy: 'Buy',
    navRent: 'Rent',
    navOffPlan: 'Off Plan',
    navCommercial: 'Commercial',
    navExplore: 'Explore Areas',
    listProperty: 'List Your Property',
    heroKicker: 'DISCOVER EXCEPTIONAL PROPERTIES',
    heroTitle: "Find a Place You'll Love to Call Home.",
    heroSubtitle:
      'Explore exceptional properties across Dubai, from elegant city apartments to exclusive waterfront residences.',
    searchBtn: 'Search Properties',
  },
  AR: {
    navBuy: 'شراء',
    navRent: 'إيجار',
    navOffPlan: 'قيد الإنشاء',
    navCommercial: 'تجاري',
    navExplore: 'استكشف المناطق',
    listProperty: 'أدرج عقارك',
    heroKicker: 'اكتشف عقارات استثنائية',
    heroTitle: 'اعثر على منزل تعشق الإقامة فيه في دبي.',
    heroSubtitle:
      'استكشف أفخم العقارات في دبي، من الشقق الراقية في وسط المدينة إلى المساكن البحرية الحصرية.',
    searchBtn: 'ابحث عن العقارات',
  },
  FR: {
    navBuy: 'Acheter',
    navRent: 'Louer',
    navOffPlan: 'Sur Plan',
    navCommercial: 'Commercial',
    navExplore: 'Quartiers',
    listProperty: 'Estimer un Bien',
    heroKicker: 'DÉCOUVREZ DES BIENS D’EXCEPTION',
    heroTitle: 'Trouvez une Demeure d’Exception à Dubaï.',
    heroSubtitle:
      'Explorez des résidences d’exception à Dubaï, des appartements élégants aux villas en bord de mer.',
    searchBtn: 'Rechercher',
  },
};
