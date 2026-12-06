'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ChevronRight, SearchX, X } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GlobalModals } from '@/components/GlobalModals';
import { PropertyCard } from '@/components/PropertyCard';
import {
  DUBAI_COMMUNITIES,
  PROPERTIES,
  type PropertyPurpose,
  type PropertyType,
} from '@/lib/data';

interface InitialSearchParams {
  purpose?: string;
  location?: string;
  type?: string;
  beds?: string;
  minPrice?: string;
  maxPrice?: string;
}

const ITEMS_PER_PAGE = 6;

export function PropertiesSearchClient({
  initialParams,
}: {
  initialParams: InitialSearchParams;
}) {
  const initialPurpose: PropertyPurpose =
    initialParams.purpose === 'Rent' ? 'Rent' : 'Buy';

  const [purpose, setPurpose] = useState<PropertyPurpose>(initialPurpose);
  const [location, setLocation] = useState<string>(initialParams.location || 'all');
  const [type, setType] = useState<string>(initialParams.type || 'all');
  const [beds, setBeds] = useState<string>(initialParams.beds || 'all');
  const [minPrice, setMinPrice] = useState<string>(initialParams.minPrice || 'all');
  const [maxPrice, setMaxPrice] = useState<string>(initialParams.maxPrice || 'all');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredProperties = useMemo(() => {
    const minVal = minPrice === 'all' || !minPrice ? 0 : Number(minPrice);
    const maxVal = maxPrice === 'all' || !maxPrice ? Infinity : Number(maxPrice);

    const list = PROPERTIES.filter((property) => {
      const activePrice = purpose === 'Rent' ? property.rentPrice : property.salePrice;

      const matchLocation =
        location === 'all' ||
        property.community.toLowerCase().includes(location.toLowerCase());

      const matchType =
        type === 'all' || property.type.toLowerCase() === type.toLowerCase();

      const matchBeds =
        beds === 'all' ||
        (beds === '4' || beds === '4+'
          ? property.bedrooms >= 4
          : property.bedrooms === Number(beds));

      const matchPrice = activePrice >= minVal && activePrice <= maxVal;

      return matchLocation && matchType && matchBeds && matchPrice;
    });

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => {
        const pa = purpose === 'Rent' ? a.rentPrice : a.salePrice;
        const pb = purpose === 'Rent' ? b.rentPrice : b.salePrice;
        return pa - pb;
      });
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => {
        const pa = purpose === 'Rent' ? a.rentPrice : a.salePrice;
        const pb = purpose === 'Rent' ? b.rentPrice : b.salePrice;
        return pb - pa;
      });
    }
    return list;
  }, [purpose, location, type, beds, minPrice, maxPrice, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProperties = filteredProperties.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const resetAll = () => {
    setLocation('all');
    setType('all');
    setBeds('all');
    setMinPrice('all');
    setMaxPrice('all');
    setSort('featured');
    setCurrentPage(1);
  };

  const activeFilters: { key: string; label: string; onClear: () => void }[] = [];
  if (location !== 'all') {
    activeFilters.push({
      key: 'location',
      label: location,
      onClear: () => {
        setLocation('all');
        setCurrentPage(1);
      },
    });
  }
  if (type !== 'all') {
    activeFilters.push({
      key: 'type',
      label: type,
      onClear: () => {
        setType('all');
        setCurrentPage(1);
      },
    });
  }
  if (beds !== 'all') {
    activeFilters.push({
      key: 'beds',
      label: beds === '0' ? 'Studio' : beds === '4' || beds === '4+' ? '4+ Beds' : `${beds} Beds`,
      onClear: () => {
        setBeds('all');
        setCurrentPage(1);
      },
    });
  }
  if (maxPrice !== 'all') {
    activeFilters.push({
      key: 'maxPrice',
      label: `Up to AED ${(Number(maxPrice) / (purpose === 'Rent' ? 1000 : 1000000)).toFixed(
        purpose === 'Rent' ? 0 : 1
      )}${purpose === 'Rent' ? 'K' : 'M'}`,
      onClear: () => {
        setMaxPrice('all');
        setCurrentPage(1);
      },
    });
  }

  return (
    <>
      <Navbar />

      <main id="top" className="flex-1 bg-surface">
        {/* Search & Filter Header Band */}
        <section className="bg-surface-ivory border-b border-border-soft py-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-6">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-body text-body-md text-text-subtle"
            >
              <Link href="/" className="hover:text-primary transition-colors duration-150">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
              <span className="text-primary">Properties in Dubai</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                  {purpose === 'Rent'
                    ? 'Properties for Rent in Dubai'
                    : 'Properties for Sale in Dubai'}
                </h1>
                <p className="font-body text-body-lg text-text-subtle text-pretty">
                  Curated residential apartments, waterfront penthouses, and contemporary villas across Dubai&apos;s premier communities.
                </p>
              </div>
              <div
                role="radiogroup"
                aria-label="Property Purpose"
                className="inline-flex p-1 rounded bg-surface border border-border-soft self-start shrink-0"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={purpose === 'Buy'}
                  onClick={() => {
                    setPurpose('Buy');
                    setMinPrice('all');
                    setMaxPrice('all');
                    setCurrentPage(1);
                  }}
                  className={`px-5 py-2 rounded-sm font-label text-label-lg transition-colors duration-150 whitespace-nowrap ${
                    purpose === 'Buy'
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
                    setMinPrice('all');
                    setMaxPrice('all');
                    setCurrentPage(1);
                  }}
                  className={`px-5 py-2 rounded-sm font-label text-label-lg transition-colors duration-150 whitespace-nowrap ${
                    purpose === 'Rent'
                      ? 'bg-primary text-on-primary'
                      : 'text-text-charcoal hover:text-primary'
                  }`}
                >
                  Rent
                </button>
              </div>
            </div>

            {/* Inline Filter Controls */}
            <div className="bg-surface border border-border-soft rounded-md p-4 lg:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
              <div className="lg:col-span-4">
                <label htmlFor="filter-location" className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-text-subtle">
                    Community
                  </span>
                  <select
                    id="filter-location"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="all">All Dubai Communities</option>
                    {DUBAI_COMMUNITIES.map((community) => (
                      <option key={community} value={community}>
                        {community}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="filter-type" className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-text-subtle">
                    Property Type
                  </span>
                  <select
                    id="filter-type"
                    value={type}
                    onChange={(e) => {
                      setType(e.target.value as PropertyType | 'all');
                      setCurrentPage(1);
                    }}
                    className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="all">All Types</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Villa">Villa</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </label>
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="filter-beds" className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-text-subtle">
                    Bedrooms
                  </span>
                  <select
                    id="filter-beds"
                    value={beds}
                    onChange={(e) => {
                      setBeds(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="all">Any</option>
                    <option value="0">Studio</option>
                    <option value="1">1 Bedroom</option>
                    <option value="2">2 Bedrooms</option>
                    <option value="3">3 Bedrooms</option>
                    <option value="4">4+ Bedrooms</option>
                  </select>
                </label>
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="filter-price" className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-text-subtle">
                    Max Price
                  </span>
                  <select
                    id="filter-price"
                    value={maxPrice}
                    onChange={(e) => {
                      setMaxPrice(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                  >
                    <option value="all">Any Price</option>
                    {purpose === 'Rent' ? (
                      <>
                        <option value="180000">Up to AED 180K</option>
                        <option value="300000">Up to AED 300K</option>
                        <option value="500000">Up to AED 500K</option>
                        <option value="900000">Up to AED 900K</option>
                      </>
                    ) : (
                      <>
                        <option value="2500000">Up to AED 2.5M</option>
                        <option value="4000000">Up to AED 4M</option>
                        <option value="6000000">Up to AED 6M</option>
                        <option value="15000000">Up to AED 15M</option>
                      </>
                    )}
                  </select>
                </label>
              </div>

              <div className="lg:col-span-2">
                <button
                  type="button"
                  onClick={resetAll}
                  className="w-full px-4 py-2.5 rounded border border-border-soft bg-surface-ivory text-primary font-label text-label-lg hover:border-primary transition-colors duration-150 whitespace-nowrap"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Results Toolbar & Listings Grid */}
        <section id="results-grid" className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-soft">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-title text-title-md text-primary tabular-nums">
                  Showing {paginatedProperties.length} of {filteredProperties.length} properties
                </p>
                {activeFilters.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    {activeFilters.map((filter) => (
                      <button
                        key={filter.key}
                        type="button"
                        onClick={filter.onClear}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-surface-ivory border border-border-soft font-label text-label-sm text-primary hover:border-primary transition-colors whitespace-nowrap"
                      >
                        <span>{filter.label}</span>
                        <X className="w-3.5 h-3.5 text-text-subtle" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <label htmlFor="sort-select" className="sr-only">
                  Sort properties
                </label>
                <select
                  id="sort-select"
                  value={sort}
                  onChange={(e) =>
                    setSort(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                  }
                  className="px-3.5 py-2 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Property Listings Grid */}
            {paginatedProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                {paginatedProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    purpose={purpose}
                    headingAs="h2"
                  />
                ))}
              </div>
            ) : (
              <div className="bg-surface-ivory border border-border-soft rounded-md p-12 text-center flex flex-col items-center gap-4">
                <SearchX className="w-10 h-10 text-text-subtle" aria-hidden="true" />
                <h2 className="font-headline text-headline-md text-primary">
                  No matching properties found
                </h2>
                <p className="font-body text-body-md text-text-subtle max-w-md">
                  Try broadening your community, bedroom, or budget filters to view more Dubai residences.
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="px-6 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {filteredProperties.length > 0 && (
              <nav
                aria-label="Results Pagination"
                className="pt-6 border-t border-border-soft flex items-center justify-between gap-4"
              >
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded border font-label text-label-lg transition-colors duration-150 ${
                    safePage <= 1
                      ? 'border-border-soft bg-surface-ivory text-text-subtle cursor-not-allowed'
                      : 'border-border-soft bg-surface text-primary hover:border-primary'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      aria-current={safePage === pageNum ? 'page' : undefined}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded font-label text-label-lg tabular-nums transition-colors ${
                        safePage === pageNum
                          ? 'bg-primary text-on-primary'
                          : 'border border-border-soft bg-surface text-primary hover:bg-surface-ivory'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded border font-label text-label-lg transition-colors duration-150 ${
                    safePage >= totalPages
                      ? 'border-border-soft bg-surface-ivory text-text-subtle cursor-not-allowed'
                      : 'border-border-soft bg-surface text-primary hover:border-primary'
                  }`}
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </nav>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <GlobalModals />
    </>
  );
}
