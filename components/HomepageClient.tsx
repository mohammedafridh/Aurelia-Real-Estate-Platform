'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useAppState } from '@/components/AppStateProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GlobalModals } from '@/components/GlobalModals';
import { PropertyCard } from '@/components/PropertyCard';
import { SafeImage } from '@/components/SafeImage';
import {
  CTA_IMAGE,
  DUBAI_COMMUNITIES,
  HERO_IMAGE,
  MARKET_INSIGHTS,
  OFF_PLAN_PROJECTS,
  POPULAR_LOCATIONS,
  PROPERTIES,
  UI_COPY,
  type MarketInsight,
  type OffPlanProject,
  type PropertyPurpose,
} from '@/lib/data';
import { LoadingScreen } from '@/Helper/Loading';

export function HomepageClient() {
  const router = useRouter();
  const { language, setContactOpen } = useAppState();
  const copy = UI_COPY[language];

  const [purpose, setPurpose] = useState<PropertyPurpose>('Buy');
  const [locationQuery, setLocationQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [propertyType, setPropertyType] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [beds, setBeds] = useState('');

  const [activeProject, setActiveProject] = useState<OffPlanProject | null>(null);
  const [projectRequested, setProjectRequested] = useState(false);
  const [activeInsight, setActiveInsight] = useState<MarketInsight | null>(null);

  const locationBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (locationBoxRef.current && !locationBoxRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredSuggestions = DUBAI_COMMUNITIES.filter((community) =>
    community.toLowerCase().includes(locationQuery.trim().toLowerCase())
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true)
    const params = new URLSearchParams();
    params.set('purpose', purpose);
    if (locationQuery.trim()) params.set('location', locationQuery.trim());
    if (propertyType) params.set('type', propertyType);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (beds) params.set('beds', beds);
    setLoading(false)
    router.push(`/properties?${params.toString()}`);
  };

  const featuredProperties = PROPERTIES.filter((p) => p.featuredOnHome);
  const leadOffPlan = OFF_PLAN_PROJECTS[0];
  const supportingOffPlan = OFF_PLAN_PROJECTS.slice(1);

  return (
    <>
      <Navbar />

      <main id="top" className="flex-1">
        {/* B. Hero Section & Prominent Property Search Panel */}
        <section className="relative bg-primary-deep overflow-hidden">
          <SafeImage
            src={HERO_IMAGE}
            alt="Luxury Dubai residence terrace overlooking the Downtown Dubai skyline and Burj Khalifa"
            fallbackTitle="Downtown Dubai Residences"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-deep/80 via-primary/65 to-primary-deep/90" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32 flex flex-col gap-10">
            <div className="max-w-3xl flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-accent-tint">
                {copy.heroKicker}
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
                {copy.heroTitle}
              </h1>
              <p className="font-body text-body-lg text-on-primary/95 max-w-2xl text-pretty">
                {copy.heroSubtitle}
              </p>
            </div>

            {/* Property Search Panel */}
            <div className="bg-surface rounded-lg border border-border-soft p-5 lg:p-6 hero-panel-shadow">
              <form onSubmit={handleSearchSubmit} className="flex flex-col gap-5">
                {/* Top Row: Purpose Segmented Control */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border-soft">
                  <div
                    role="radiogroup"
                    aria-label="Property Purpose"
                    className="inline-flex p-1 rounded bg-surface-ivory border border-border-soft"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={purpose === 'Buy'}
                      onClick={() => {
                        setPurpose('Buy');
                        setMinPrice('');
                        setMaxPrice('');
                      }}
                      className={`px-5 py-2 rounded-sm font-label text-label-lg transition-colors duration-150 whitespace-nowrap ${purpose === 'Buy'
                        ? 'bg-primary text-on-primary'
                        : 'text-text-charcoal hover:text-primary'
                        }`}
                    >
                      Buy
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={purpose === 'Rent'}
                      onClick={() => {
                        setPurpose('Rent');
                        setMinPrice('');
                        setMaxPrice('');
                      }}
                      className={`px-5 py-2 rounded-sm font-label text-label-lg transition-colors duration-150 whitespace-nowrap ${purpose === 'Rent'
                        ? 'bg-primary text-on-primary'
                        : 'text-text-charcoal hover:text-primary'
                        }`}
                    >
                      Rent
                    </button>
                  </div>
                  <span className="font-body text-body-md text-text-subtle hidden sm:inline">
                    680+ Verified Residences Across Dubai
                  </span>
                </div>

                {/* Search Fields Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
                  {/* Location with Suggestions */}
                  <div ref={locationBoxRef} className="lg:col-span-3 relative">
                    <label htmlFor="search-location" className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm uppercase text-text-subtle">
                        Location
                      </span>
                      <div className="relative flex items-center">
                        <span
                          aria-hidden="true"
                          className="absolute left-3.5 text-text-subtle pointer-events-none"
                        >
                          <MapPin className="w-4 h-4" />
                        </span>
                        <input
                          id="search-location"
                          type="text"
                          autoComplete="off"
                          value={locationQuery}
                          onFocus={() => setShowSuggestions(true)}
                          onChange={(e) => {
                            setLocationQuery(e.target.value);
                            setShowSuggestions(true);
                          }}
                          placeholder="Downtown Dubai, Palm Jumeirah..."
                          className="w-full pl-10 pr-4 py-3 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md placeholder:text-text-subtle focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                        />
                      </div>
                    </label>
                    {showSuggestions && filteredSuggestions.length > 0 && (
                      <div className="absolute left-0 right-0 top-full mt-1.5 bg-surface border border-border-soft rounded-md p-2 z-30 hero-panel-shadow flex flex-col gap-0.5">
                        {filteredSuggestions.map((community) => (
                          <button
                            key={community}
                            type="button"
                            onClick={() => {
                              setLocationQuery(community);
                              setShowSuggestions(false);
                            }}
                            className="text-left px-3 py-2 rounded-sm font-body text-body-md text-text-charcoal hover:bg-surface-ivory hover:text-primary transition-colors"
                          >
                            {community}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Property Type */}
                  <div className="lg:col-span-2">
                    <label htmlFor="search-type" className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm uppercase text-text-subtle">
                        Property Type
                      </span>
                      <select
                        id="search-type"
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full cursor-pointer px-3.5 py-3 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      >
                        <option value="">All Types</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Villa">Villa</option>
                        <option value="Townhouse">Townhouse</option>
                        <option value="Penthouse">Penthouse</option>
                        <option value="Commercial">Commercial</option>
                      </select>
                    </label>
                  </div>

                  {/* Price Range (Min - Max) */}
                  <div className="lg:col-span-3 grid grid-cols-2 gap-2">
                    <label htmlFor="search-min-price" className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm uppercase text-text-subtle">
                        Min Price
                      </span>
                      <select
                        id="search-min-price"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        className="w-full cursor-pointer px-3 py-3 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                      >
                        <option value="">No Min</option>
                        {purpose === 'Rent' ? (
                          <>
                            <option value="120000">AED 120K</option>
                            <option value="180000">AED 180K</option>
                            <option value="250000">AED 250K</option>
                            <option value="400000">AED 400K</option>
                          </>
                        ) : (
                          <>
                            <option value="1000000">AED 1M</option>
                            <option value="2000000">AED 2M</option>
                            <option value="3500000">AED 3.5M</option>
                            <option value="5000000">AED 5M</option>
                          </>
                        )}
                      </select>
                    </label>
                    <label htmlFor="search-max-price" className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm uppercase text-text-subtle">
                        Max Price
                      </span>
                      <select
                        id="search-max-price"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className="w-full cursor-pointer px-3 py-3 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                      >
                        <option value="">No Max</option>
                        {purpose === 'Rent' ? (
                          <>
                            <option value="180000">AED 180K</option>
                            <option value="300000">AED 300K</option>
                            <option value="500000">AED 500K</option>
                            <option value="1000000">AED 1M+</option>
                          </>
                        ) : (
                          <>
                            <option value="2500000">AED 2.5M</option>
                            <option value="5000000">AED 5M</option>
                            <option value="10000000">AED 10M</option>
                            <option value="25000000">AED 25M+</option>
                          </>
                        )}
                      </select>
                    </label>
                  </div>

                  {/* Bedrooms */}
                  <div className="lg:col-span-1">
                    <label htmlFor="search-beds" className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm uppercase text-text-subtle">
                        Beds
                      </span>
                      <select
                        id="search-beds"
                        value={beds}
                        onChange={(e) => setBeds(e.target.value)}
                        className="w-full cursor-pointer px-2.5 py-3 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      >
                        <option value="">Any</option>
                        <option value="0">Studio</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4+</option>
                      </select>
                    </label>
                  </div>

                  {/* Search Button */}
                  <div className="lg:col-span-3">
                    <button
                      type="submit"
                      className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-150 whitespace-nowrap"
                    >
                      <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className='cursor-pointer'>{copy.searchBtn}</span>
                    </button>
                    <LoadingScreen isLoading={loading} />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* C. Popular Locations */}
        <section id="popular-locations" className="bg-surface py-section">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl flex flex-col gap-3">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                  Explore Dubai&apos;s Most Desired Locations
                </h2>
                <p className="font-body text-body-lg text-text-subtle text-pretty">
                  Discover exceptional homes in the city&apos;s most sought-after communities.
                </p>
              </div>
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-accent-dark transition-colors duration-150 shrink-0 whitespace-nowrap"
              >
                <span>View All Communities</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {POPULAR_LOCATIONS.map((location) => (
                <Link
                  key={location.name}
                  href={`/properties?location=${encodeURIComponent(location.name)}`}
                  className="group relative aspect-[4/3] rounded-md overflow-hidden border border-border-soft flex flex-col justify-end p-6"
                >
                  <SafeImage
                    src={location.image}
                    alt={location.imageAlt}
                    fallbackTitle={location.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/90 via-primary-deep/35 to-transparent" />
                  <div className="relative z-10 flex items-end justify-between gap-4 text-on-primary">
                    <div>
                      <h3 className="font-headline text-headline-sm">{location.name}</h3>
                      <p className="font-body text-body-md text-on-primary/90 tabular-nums">
                        {location.propertyCount} Properties Available
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-label text-label-lg text-accent-tint shrink-0 whitespace-nowrap">
                      Explore <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* D. Featured Properties */}
        <section
          id="featured-properties"
          className="bg-surface-ivory py-section border-y border-border-soft"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl flex flex-col gap-3">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                  Exceptional Properties, Handpicked for You
                </h2>
                <p className="font-body text-body-lg text-text-subtle text-pretty">
                  Explore a curated collection of properties worth discovering.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} purpose={purpose} />
              ))}
            </div>

            <div className="flex justify-center">
              <Link
                href={`/properties?purpose=${purpose}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 whitespace-nowrap"
              >
                <span>View All Properties</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* E. Off-Plan Properties (Editorial Layout) */}
        <section id="off-plan" className="bg-surface py-section">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-12">
            <div className="max-w-2xl flex flex-col gap-3">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                Invest in Tomorrow&apos;s Dubai
              </h2>
              <p className="font-body text-body-lg text-text-subtle text-pretty">
                Discover exciting off-plan developments and investment opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Large Featured Off-Plan Project */}
              <article className="lg:col-span-7 bg-surface-ivory border border-border-soft rounded-md overflow-hidden flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-muted">
                  <SafeImage
                    src={leadOffPlan.image}
                    alt={leadOffPlan.imageAlt}
                    fallbackTitle={leadOffPlan.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase">
                    Featured Launch
                  </span>
                </div>
                <div className="p-6 lg:p-8 flex flex-col gap-5 flex-1">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-accent-dark">
                      {leadOffPlan.developer} · {leadOffPlan.community}
                    </span>
                    <h3 className="font-headline text-headline-md text-primary">
                      {leadOffPlan.title}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-border-soft">
                    <div>
                      <span className="font-label text-label-sm uppercase text-text-subtle block">
                        Starting Price
                      </span>
                      <span className="font-title text-title-md text-primary tabular-nums">
                        {leadOffPlan.startingPrice}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-label-sm uppercase text-text-subtle block">
                        Completion
                      </span>
                      <span className="font-title text-title-md text-primary">
                        {leadOffPlan.completion}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-label-sm uppercase text-text-subtle block">
                        Payment Plan
                      </span>
                      <span className="font-title text-title-md text-primary tabular-nums">
                        {leadOffPlan.paymentPlan}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveProject(leadOffPlan);
                      setProjectRequested(false);
                    }}
                    className="mt-auto self-start inline-flex items-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Explore Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>

              {/* Supporting Off-Plan Cards */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {supportingOffPlan.map((project) => (
                  <article
                    key={project.id}
                    className="bg-surface border border-border-soft rounded-md overflow-hidden flex flex-col sm:flex-row lg:flex-row flex-1"
                  >
                    <div className="relative sm:w-44 lg:w-44 aspect-[4/3] sm:aspect-auto bg-surface-muted shrink-0 overflow-hidden">
                      <SafeImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 176px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 flex flex-col gap-3 flex-1">
                      <div>
                        <span className="font-label text-label-sm uppercase text-accent-dark">
                          {project.developer} · {project.community}
                        </span>
                        <h3 className="font-headline text-headline-sm text-primary mt-1">
                          {project.title}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-text-subtle font-body text-body-md">
                        <span className="tabular-nums">From {project.startingPrice}</span>
                        <span>
                          {project.completion} · {project.paymentPlan}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProject(project);
                          setProjectRequested(false);
                        }}
                        className="mt-auto self-start inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-accent-dark transition-colors duration-150 whitespace-nowrap"
                      >
                        <span>Explore Project</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* F. Why Choose Us */}
        <section id="why-aurelia" className="bg-surface-ivory py-section border-y border-border-soft">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-12">
            <div className="max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                Your Property Journey, Made Exceptional
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-surface border border-border-soft rounded-md p-6 flex flex-col gap-4">
                <span className="w-11 h-11 rounded bg-surface-ivory border border-border-soft text-primary flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-accent-dark" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-sm text-primary">Verified Listings</h3>
                <p className="font-body text-body-md text-text-subtle text-pretty">
                  Carefully reviewed property listings.
                </p>
              </div>

              <div className="bg-surface border border-border-soft rounded-md p-6 flex flex-col gap-4">
                <span className="w-11 h-11 rounded bg-surface-ivory border border-border-soft text-primary flex items-center justify-center">
                  <Compass className="w-5 h-5 text-accent-dark" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-sm text-primary">Expert Guidance</h3>
                <p className="font-body text-body-md text-text-subtle text-pretty">
                  Get assistance from experienced property professionals.
                </p>
              </div>

              <div className="bg-surface border border-border-soft rounded-md p-6 flex flex-col gap-4">
                <span className="w-11 h-11 rounded bg-surface-ivory border border-border-soft text-primary flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-accent-dark" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-sm text-primary">Exceptional Choices</h3>
                <p className="font-body text-body-md text-text-subtle text-pretty">
                  Explore properties across Dubai&apos;s most desirable communities.
                </p>
              </div>

              <div className="bg-surface border border-border-soft rounded-md p-6 flex flex-col gap-4">
                <span className="w-11 h-11 rounded bg-surface-ivory border border-border-soft text-primary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-accent-dark" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-title-md text-primary">Seamless Experience</h3>
                <p className="font-body text-body-md text-text-subtle text-pretty">
                  A simple and convenient property discovery experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* G. Real Estate Market Insights */}
        <section id="market-insights" className="bg-surface py-section">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary max-w-xl text-balance">
                Insights to Make Smarter Property Decisions
              </h2>
              <button
                type="button"
                onClick={() => setActiveInsight(MARKET_INSIGHTS[0])}
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-accent-dark transition-colors duration-150 shrink-0 whitespace-nowrap"
              >
                <span>All Market Insights</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {MARKET_INSIGHTS.map((article) => (
                <article
                  key={article.id}
                  className="group bg-surface border border-border-soft rounded-md overflow-hidden flex flex-col h-full"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                    <SafeImage
                      src={article.image}
                      alt={article.imageAlt}
                      fallbackTitle={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm uppercase text-accent-dark">
                        {article.category}
                      </span>
                      <span className="font-body text-body-md text-text-subtle inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {article.readTime}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-primary">
                      {article.title}
                    </h3>
                    <p className="font-body text-body-md text-text-subtle text-pretty">
                      {article.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveInsight(article)}
                      className="mt-auto pt-2 self-start inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-accent-dark transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* H. Call-to-Action Section */}
        <section className="relative bg-primary-deep overflow-hidden">
          <SafeImage
            src={CTA_IMAGE}
            alt="Luxury Dubai courtyard villa at twilight"
            fallbackTitle="Dubai Luxury Villas"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary-deep/80" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24 flex flex-col items-center text-center gap-6">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary max-w-2xl text-balance">
              Your Next Chapter Starts in Dubai.
            </h2>
            <p className="font-body text-body-lg text-on-primary/95 max-w-xl text-pretty">
              Let us help you discover a property that matches your lifestyle and ambitions.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/properties"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-accent text-on-accent font-label text-label-lg hover:bg-accent-tint transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explore Properties</span>
              </Link>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary/10 transition-colors duration-150 whitespace-nowrap"
              >
                <span>Contact Our Team</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <GlobalModals />

      {/* Off-Plan Project Details Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 bg-primary-deep/65"
            aria-hidden="true"
          />
          <div className="relative z-10 bg-surface border border-border-soft rounded-lg max-w-xl w-full overflow-hidden hero-panel-shadow max-h-[90vh] overflow-y-auto">
            <div className="relative aspect-[16/9] bg-surface-muted">
              <SafeImage
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fallbackTitle={activeProject.title}
                fill
                sizes="(max-width: 640px) 100vw, 576px"
                className="object-cover"
              />
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface border border-border-soft flex items-center justify-center text-primary hover:bg-surface-ivory"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 lg:p-8 flex flex-col gap-5">
              <div>
                <span className="font-label text-label-sm uppercase text-accent-dark">
                  {activeProject.developer} · {activeProject.community}
                </span>
                <h3 className="font-headline text-headline-md text-primary mt-1">
                  {activeProject.title}
                </h3>
              </div>
              <p className="font-body text-body-md text-text-charcoal">{activeProject.summary}</p>
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-border-soft">
                <div>
                  <span className="font-label text-label-sm uppercase text-text-subtle block">
                    Starting Price
                  </span>
                  <span className="font-title text-title-md text-primary tabular-nums">
                    {activeProject.startingPrice}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-text-subtle block">
                    Completion
                  </span>
                  <span className="font-title text-title-md text-primary">
                    {activeProject.completion}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-text-subtle block">
                    Payment Plan
                  </span>
                  <span className="font-title text-title-md text-primary tabular-nums">
                    {activeProject.paymentPlan}
                  </span>
                </div>
              </div>
              <ul className="flex flex-col gap-2">
                {activeProject.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 font-body text-body-md text-text-subtle"
                  >
                    <CheckCircle2 className="w-4 h-4 text-accent-dark shrink-0 mt-1" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {projectRequested ? (
                <div className="p-4 rounded bg-surface-ivory border border-accent text-primary font-body text-body-md">
                  Thank you. The {activeProject.title} floorplans and availability dossier have been queued for your advisor consultation.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setProjectRequested(true);
                  }}
                  className="flex flex-col sm:flex-row gap-3 pt-1"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter email for project brochure & floorplans"
                    className="flex-1 px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors whitespace-nowrap"
                  >
                    Request Brochure
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Market Insight Reader Modal */}
      {activeInsight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setActiveInsight(null)}
            className="fixed inset-0 bg-primary-deep/65"
            aria-hidden="true"
          />
          <article className="relative z-10 bg-surface border border-border-soft rounded-lg max-w-2xl w-full overflow-hidden hero-panel-shadow max-h-[90vh] overflow-y-auto">
            <div className="relative aspect-[16/9] bg-surface-muted">
              <SafeImage
                src={activeInsight.image}
                alt={activeInsight.imageAlt}
                fallbackTitle={activeInsight.title}
                fill
                sizes="(max-width: 640px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActiveInsight(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface border border-border-soft flex items-center justify-center text-primary hover:bg-surface-ivory"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 lg:p-8 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-text-subtle font-body text-body-md">
                <span className="font-label text-label-sm uppercase text-accent-dark">
                  {activeInsight.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeInsight.readTime}</span>
              </div>
              <h3 className="font-headline text-headline-md text-primary">
                {activeInsight.title}
              </h3>
              <div className="flex flex-col gap-4 pt-2">
                {activeInsight.body.map((paragraph, index) => (
                  <p key={index} className="font-body text-body-lg text-text-charcoal text-pretty">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="pt-4 border-t border-border-soft flex items-center justify-between gap-4">
                <Link
                  href="/properties"
                  onClick={() => setActiveInsight(null)}
                  className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-accent-dark"
                >
                  <span>Browse Available Properties</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveInsight(null)}
                  className="px-4 py-2 rounded border border-border-soft text-primary font-label text-label-lg hover:bg-surface-ivory"
                >
                  Close
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
