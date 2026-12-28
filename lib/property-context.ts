// Put in: lib/property-context.ts
import { PROPERTIES, OFF_PLAN_PROJECTS, POPULAR_LOCATIONS, MARKET_INSIGHTS } from '@/lib/data';

// Drop images and UI-only fields: the model only needs facts.
const SKIP = new Set(['image', 'imageAlt', 'gallery', 'featured', 'featuredOnHome', 'id', 'address', 'overview', 'description']);

export const PROPERTY_CONTEXT = JSON.stringify(
  {
    currency: 'AED',
    notes: 'salePrice is the purchase price. rentPrice is rent per year. bedrooms 0 means studio, or no bedrooms for Commercial.',
    properties: PROPERTIES,
    offPlanProjects: OFF_PLAN_PROJECTS,
    communities: POPULAR_LOCATIONS,
    marketInsights: MARKET_INSIGHTS,
  },
  (key, value) => (SKIP.has(key) ? undefined : value),
);