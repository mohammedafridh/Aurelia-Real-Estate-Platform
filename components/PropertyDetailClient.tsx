'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Check,
  ChevronRight,
  Cpu,
  Dumbbell,
  Heart,
  KeyRound,
  MapPin,
  Maximize2,
  Phone,
  Share2,
  ShieldCheck,
  Sun,
  Car,
  Waves,
} from 'lucide-react';
import { useAppState } from '@/components/AppStateProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GlobalModals } from '@/components/GlobalModals';
import { PropertyCard } from '@/components/PropertyCard';
import { SafeImage } from '@/components/SafeImage';
import { formatAed, type Property, type PropertyPurpose } from '@/lib/data';

const AMENITY_ICONS = [Sun, Waves, ShieldCheck, Dumbbell, Car, Cpu];

export function PropertyDetailClient({
  property,
  similarProperties,
  initialPurpose = 'Buy',
}: {
  property: Property;
  similarProperties: Property[];
  initialPurpose?: PropertyPurpose;
}) {
  const { isShortlisted, toggleShortlist } = useAppState();
  const saved = isShortlisted(property.id);

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [sharedCopied, setSharedCopied] = useState(false);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [loanYears, setLoanYears] = useState(25);
  const [interestRate, setInterestRate] = useState(4.25);

  const [viewingSubmitted, setViewingSubmitted] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState(
    `I would like to arrange a private viewing for ${property.subCommunity}, ${property.community}.`
  );

  const activePhoto = property.gallery[activePhotoIndex] || property.gallery[0];
  const pricePerSqft = Math.round(property.salePrice / property.areaSqft);

  const mortgageStats = useMemo(() => {
    const downAmt = Math.round(property.salePrice * (downPaymentPct / 100));
    const principal = property.salePrice - downAmt;
    const r = interestRate / 100 / 12;
    const n = loanYears * 12;
    const monthly = Math.round(
      (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    );
    return { downAmt, principal, monthly };
  }, [property.salePrice, downPaymentPct, loanYears, interestRate]);

  const handleShare = async () => {
    try {
      if (navigator.clipboard && window.location.href) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2500);
    } catch {
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2500);
    }
  };

  const bedroomDisplay =
    property.bedrooms === 0
      ? 'Studio'
      : `${property.bedrooms} ${property.bedrooms === 1 ? 'Bed' : 'Beds'}`;
  const bathroomDisplay = `${property.bathrooms} ${
    property.bathrooms === 1 ? 'Bath' : 'Baths'
  }`;

  return (
    <>
      <Navbar />

      <main id="top" className="flex-1 bg-surface">
        {/* Breadcrumb & Action Bar */}
        <div className="bg-surface-ivory border-b border-border-soft py-4">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-body text-body-md text-text-subtle"
            >
              <Link href="/" className="hover:text-primary transition-colors duration-150">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
              <Link
                href={`/properties?purpose=${initialPurpose}`}
                className="hover:text-primary transition-colors duration-150"
              >
                Properties in Dubai
              </Link>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
              <Link
                href={`/properties?location=${encodeURIComponent(property.community)}`}
                className="text-primary hover:text-accent-dark transition-colors duration-150"
              >
                {property.community}
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => toggleShortlist(property.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded border border-border-soft bg-surface text-primary hover:border-accent font-label text-label-lg transition-colors duration-150 whitespace-nowrap"
              >
                <Heart
                  className="w-4 h-4"
                  fill={saved ? '#C6A66B' : 'none'}
                  stroke={saved ? '#C6A66B' : 'currentColor'}
                  aria-hidden="true"
                />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2 rounded border border-border-soft bg-surface text-primary hover:border-primary font-label text-label-lg transition-colors duration-150 whitespace-nowrap"
              >
                {sharedCopied ? (
                  <>
                    <Check className="w-4 h-4 text-accent-dark" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Photo Gallery */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8 relative aspect-[16/10] rounded-md overflow-hidden border border-border-soft bg-surface-muted">
              <SafeImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                fallbackTitle={property.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase">
                  {property.badge}
                </span>
                <span className="px-3 py-1 rounded-sm bg-surface text-primary font-label text-label-sm uppercase">
                  {initialPurpose === 'Rent' ? 'For Rent' : 'For Sale'}
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-4">
              {property.gallery.slice(1, 4).map((item, idx) => {
                const actualIndex = idx + 1;
                const isSelected = activePhotoIndex === actualIndex;
                return (
                  <button
                    key={item.caption}
                    type="button"
                    onClick={() => setActivePhotoIndex(actualIndex)}
                    aria-label={`View photo: ${item.caption}`}
                    className={`relative aspect-[4/3] lg:aspect-[16/9] rounded-md overflow-hidden border transition-colors duration-150 ${
                      isSelected
                        ? 'border-primary ring-2 ring-accent'
                        : 'border-border-soft hover:border-primary'
                    }`}
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.caption}
                      fill
                      sizes="(max-width: 1024px) 33vw, 25vw"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {activePhotoIndex !== 0 && (
            <div className="mt-3 flex items-center justify-between text-text-subtle font-body text-body-md">
              <span>{activePhoto.caption}</span>
              <button
                type="button"
                onClick={() => setActivePhotoIndex(0)}
                className="font-label text-label-sm uppercase text-primary hover:text-accent-dark"
              >
                Reset to Main View
              </button>
            </div>
          )}
        </section>

        {/* Main 2-Column Content & Sticky Advisor Sidebar */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Details, Amenities, Mortgage Calculator, Community */}
            <div className="lg:col-span-8 flex flex-col gap-10">
              {/* Title & Price Header */}
              <div className="pb-8 border-b border-border-soft flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-label-sm uppercase text-accent-dark">
                      {property.type} · {property.subCommunity}
                    </span>
                    <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                      {property.title}
                    </h1>
                    <p className="font-body text-body-md text-text-subtle inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-accent-dark shrink-0" aria-hidden="true" />
                      <span>{property.address}</span>
                    </p>
                  </div>
                  <div className="flex flex-col lg:items-end gap-1">
                    <span className="font-headline text-headline-md text-primary tabular-nums">
                      {initialPurpose === 'Rent'
                        ? `${formatAed(property.rentPrice)} / yr`
                        : formatAed(property.salePrice)}
                    </span>
                    <span className="font-body text-body-md text-text-subtle tabular-nums">
                      AED {pricePerSqft.toLocaleString('en-US')} / sqft · {property.tenure}
                    </span>
                  </div>
                </div>

                {/* Key Specs Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                  <div className="bg-surface-ivory border border-border-soft rounded p-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Bedrooms
                    </span>
                    <span className="font-title text-title-md text-primary inline-flex items-center gap-2">
                      <BedDouble className="w-4 h-4 text-accent-dark" aria-hidden="true" />
                      <span>{bedroomDisplay}</span>
                    </span>
                  </div>
                  <div className="bg-surface-ivory border border-border-soft rounded p-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Bathrooms
                    </span>
                    <span className="font-title text-title-md text-primary inline-flex items-center gap-2">
                      <Bath className="w-4 h-4 text-accent-dark" aria-hidden="true" />
                      <span>{bathroomDisplay}</span>
                    </span>
                  </div>
                  <div className="bg-surface-ivory border border-border-soft rounded p-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Built-up Area
                    </span>
                    <span className="font-title text-title-md text-primary tabular-nums inline-flex items-center gap-2">
                      <Maximize2 className="w-4 h-4 text-accent-dark" aria-hidden="true" />
                      <span>{property.areaSqft.toLocaleString('en-US')} sqft</span>
                    </span>
                  </div>
                  <div className="bg-surface-ivory border border-border-soft rounded p-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Status
                    </span>
                    <span className="font-title text-title-md text-primary inline-flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-accent-dark" aria-hidden="true" />
                      <span className="truncate">{property.status}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Property Overview */}
              <div className="flex flex-col gap-4">
                <h2 className="font-headline text-headline-md text-primary">Property Overview</h2>
                {property.overview.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`font-body text-pretty max-w-prose ${
                      idx === 0
                        ? 'text-body-lg text-text-charcoal'
                        : 'text-body-md text-text-subtle'
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Amenities & Features */}
              <div className="flex flex-col gap-5 pt-6 border-t border-border-soft">
                <h2 className="font-headline text-headline-md text-primary">
                  Amenities &amp; Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity, idx) => {
                    const Icon = AMENITY_ICONS[idx % AMENITY_ICONS.length];
                    return (
                      <div
                        key={amenity}
                        className="flex items-center gap-3 p-3.5 rounded border border-border-soft bg-surface"
                      >
                        <Icon className="w-4 h-4 text-accent-dark shrink-0" aria-hidden="true" />
                        <span className="font-body text-body-md text-text-charcoal">{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Mortgage Estimator */}
              <div className="bg-surface-ivory border border-border-soft rounded-md p-6 lg:p-8 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-headline-md text-primary">
                    Mortgage Estimator
                  </h2>
                  <p className="font-body text-body-md text-text-subtle">
                    Estimate monthly UAE mortgage payments based on standard UAE Central Bank guidelines.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="flex flex-col gap-4">
                    <label htmlFor="down-payment-range" className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm uppercase text-text-subtle">
                          Down Payment
                        </span>
                        <span className="font-title text-title-md text-primary tabular-nums">
                          {downPaymentPct}% ({formatAed(mortgageStats.downAmt)})
                        </span>
                      </div>
                      <input
                        id="down-payment-range"
                        type="range"
                        min={20}
                        max={50}
                        step={5}
                        value={downPaymentPct}
                        onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer"
                      />
                    </label>

                    <div className="grid grid-cols-2 gap-4">
                      <label htmlFor="mortgage-years" className="flex flex-col gap-1.5">
                        <span className="font-label text-label-sm uppercase text-text-subtle">
                          Loan Tenure
                        </span>
                        <select
                          id="mortgage-years"
                          value={loanYears}
                          onChange={(e) => setLoanYears(Number(e.target.value))}
                          className="w-full px-3 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md"
                        >
                          <option value={15}>15 Years</option>
                          <option value={20}>20 Years</option>
                          <option value={25}>25 Years</option>
                        </select>
                      </label>

                      <label htmlFor="mortgage-rate" className="flex flex-col gap-1.5">
                        <span className="font-label text-label-sm uppercase text-text-subtle">
                          Interest Rate
                        </span>
                        <select
                          id="mortgage-rate"
                          value={interestRate}
                          onChange={(e) => setInterestRate(Number(e.target.value))}
                          className="w-full px-3 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md tabular-nums"
                        >
                          <option value={3.99}>3.99%</option>
                          <option value={4.25}>4.25%</option>
                          <option value={4.75}>4.75%</option>
                        </select>
                      </label>
                    </div>
                  </div>

                  <div className="bg-surface border border-border-soft rounded-md p-6 flex flex-col gap-2">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Estimated Monthly Payment
                    </span>
                    <p className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary tabular-nums">
                      {formatAed(mortgageStats.monthly)} / mo
                    </p>
                    <span className="font-body text-body-md text-text-subtle tabular-nums">
                      Loan amount: {formatAed(mortgageStats.principal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Location & Community */}
              <div className="flex flex-col gap-5 pt-6 border-t border-border-soft">
                <h2 className="font-headline text-headline-md text-primary">
                  {property.community} Neighbourhood
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch bg-surface border border-border-soft rounded-md overflow-hidden">
                  <div className="relative sm:col-span-5 aspect-[4/3] sm:aspect-auto min-h-[200px] bg-surface-muted">
                    <SafeImage
                      src={property.gallery[1]?.image || property.image}
                      alt={`${property.community} skyline and surroundings`}
                      fallbackTitle={property.community}
                      fill
                      sizes="(max-width: 640px) 100vw, 35vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col gap-4 justify-center">
                    <p className="font-body text-body-md text-text-charcoal text-pretty">
                      {property.neighbourhoodSummary}
                    </p>
                    <div className="grid grid-cols-3 gap-3 pt-3 border-t border-border-soft">
                      {property.commuteTimes.map((commute) => (
                        <div key={commute.label}>
                          <span className="font-title text-title-md text-primary tabular-nums block">
                            {commute.time}
                          </span>
                          <span className="font-body text-body-md text-text-subtle">
                            {commute.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar: Advisor & Viewing Form */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-6">
              <div className="bg-surface border border-border-soft rounded-md p-6 flex flex-col gap-6 hero-panel-shadow">
                {/* Advisor Profile */}
                <div className="flex items-center gap-4 pb-5 border-b border-border-soft">
                  <div className="w-16 h-16 rounded-full bg-primary text-accent border border-accent/40 flex items-center justify-center font-headline text-xl font-semibold shrink-0">
                    {property.advisor.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase text-accent-dark">
                      {property.advisor.role}
                    </span>
                    <h2 className="font-headline text-headline-sm text-primary">
                      {property.advisor.name}
                    </h2>
                    <span className="font-body text-body-md text-text-subtle tabular-nums">
                      {property.advisor.reraBrn}
                    </span>
                  </div>
                </div>

                {/* Viewing Request Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setViewingSubmitted(true);
                  }}
                  className="flex flex-col gap-4"
                >
                  <label htmlFor="inq-name" className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Full Name
                    </span>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md placeholder:text-text-subtle focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </label>

                  <label htmlFor="inq-email" className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Email Address
                    </span>
                    <input
                      id="inq-email"
                      type="email"
                      required
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md placeholder:text-text-subtle focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </label>

                  <label htmlFor="inq-phone" className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Phone Number
                    </span>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      placeholder="+971 50 000 0000"
                      className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md placeholder:text-text-subtle focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </label>

                  <label htmlFor="inq-msg" className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-text-subtle">
                      Message
                    </span>
                    <textarea
                      id="inq-msg"
                      rows={3}
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded border border-border-soft bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
                  >
                    Request Private Viewing
                  </button>

                  {showPhone ? (
                    <a
                      href={`tel:${property.advisor.phone.replace(/\s+/g, '')}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-accent bg-surface-ivory text-primary font-label text-label-lg tabular-nums transition-colors duration-150"
                    >
                      <Phone className="w-4 h-4 text-accent-dark" aria-hidden="true" />
                      <span>{property.advisor.phone}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowPhone(true)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-primary bg-surface text-primary font-label text-label-lg hover:bg-surface-ivory transition-colors duration-150"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call Advisor</span>
                    </button>
                  )}
                </form>

                {viewingSubmitted && (
                  <div className="p-4 rounded bg-surface-ivory border border-accent text-primary font-body text-body-md">
                    Thank you. {property.advisor.name} will contact you shortly to confirm your private viewing.
                  </div>
                )}
              </div>
            </aside>
          </div>
        </section>

        {/* Similar Properties */}
        <section className="bg-surface-ivory py-16 border-t border-border-soft">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-headline text-headline-md text-primary">
                Similar Residences in Dubai
              </h2>
              <Link
                href="/properties"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-accent-dark transition-colors duration-150 whitespace-nowrap"
              >
                <span>View All Listings</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {similarProperties.map((item) => (
                <PropertyCard key={item.id} property={item} purpose={initialPurpose} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <GlobalModals />
    </>
  );
}
