'use client';

import React from 'react';
import Link from 'next/link';
import { Bath, BedDouble, Heart, MapPin, Maximize2 } from 'lucide-react';
import { useAppState } from '@/components/AppStateProvider';
import { SafeImage } from '@/components/SafeImage';
import { formatAed, type Property, type PropertyPurpose } from '@/lib/data';
import toast from 'react-hot-toast';

interface PropertyCardProps {
  property: Property;
  purpose?: PropertyPurpose;
  headingAs?: 'h2' | 'h3';
}

export function PropertyCard({
  property,
  purpose = 'Buy',
  headingAs = 'h3',
}: PropertyCardProps) {
  const { isShortlisted, toggleShortlist, isAuthenticated } = useAppState();
  const saved = isShortlisted(property.id);

  const HeadingTag = headingAs;
  const displayPrice =
    purpose === 'Rent'
      ? `${formatAed(property.rentPrice)} / yr`
      : formatAed(property.salePrice);

  const bedroomLabel =
    property.bedrooms === 0
      ? 'Studio'
      : `${property.bedrooms} ${property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}`;
  const bathroomLabel = `${property.bathrooms} ${property.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'
    }`;

  const shortListHandler = (id: String) => {
    if (!isAuthenticated) {
      toast.error('Sign in to Add to Favourites!')
      return
    }
    toggleShortlist(property.id)
  }

  return (
    <article className="group bg-surface border border-border-soft rounded-md overflow-hidden hover:border-border-strong transition-colors duration-300 flex flex-col h-full">
      <div className="relative aspect-[4/3] bg-surface-muted overflow-hidden">
        <Link href={`/properties/${property.slug}`} className="block w-full h-full">
          <SafeImage
            src={property.image}
            alt={property.imageAlt}
            fallbackTitle={property.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
          />
        </Link>
        <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-none">
          <span
            className={`px-2.5 py-1 rounded-sm font-label text-label-sm uppercase ${property.badge === 'Featured'
                ? 'bg-accent text-on-accent'
                : 'bg-primary text-on-primary'
              }`}
          >
            {property.badge}
          </span>
          <span className="px-2.5 py-1 rounded-sm bg-surface text-primary font-label text-label-sm uppercase">
            {purpose === 'Rent' ? 'For Rent' : 'For Sale'}
          </span>
        </div>
        <button
          type="button"
          aria-label={
            saved
              ? `Remove ${property.title} from shortlist`
              : `Save ${property.title} to shortlist`
          }
          aria-pressed={saved}
          onClick={() => shortListHandler(property.id)}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface text-primary flex items-center justify-center border border-border-soft hover:border-accent transition-colors duration-150"
        >
          <Heart
            className="w-4 h-4 transition-colors"
            fill={saved ? '#C6A66B' : 'none'}
            stroke={saved ? '#C6A66B' : 'currentColor'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-sm uppercase text-accent-dark">
            {property.type}
          </span>
          <span className="font-body text-body-md text-text-subtle inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{property.community}</span>
          </span>
        </div>

        <HeadingTag className="font-headline text-headline-sm text-primary">
          <Link
            href={`/properties/${property.slug}`}
            className="hover:text-accent-dark transition-colors duration-150"
          >
            {property.title}
          </Link>
        </HeadingTag>

        <p className="font-title text-title-md text-primary tabular-nums">{displayPrice}</p>

        <div className="pt-3 border-t border-border-soft flex flex-wrap items-center justify-between gap-3 text-text-subtle">
          <span className="font-body text-body-md inline-flex items-center gap-1.5">
            <BedDouble className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{bedroomLabel}</span>
          </span>
          <span className="font-body text-body-md inline-flex items-center gap-1.5">
            <Bath className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{bathroomLabel}</span>
          </span>
          <span className="font-body text-body-md inline-flex items-center gap-1.5 tabular-nums">
            <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{property.areaSqft.toLocaleString('en-US')} sqft</span>
          </span>
        </div>

        <Link
          href={`/properties/${property.slug}${purpose === 'Rent' ? '?purpose=Rent' : ''}`}
          className="mt-auto w-full px-4 py-2.5 rounded border border-primary text-primary font-label text-label-lg text-center hover:bg-primary hover:text-on-primary transition-colors duration-150"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
