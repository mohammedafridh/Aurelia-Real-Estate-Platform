import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PropertyDetailClient } from '@/components/PropertyDetailClient';
import { PROPERTIES, type PropertyPurpose } from '@/lib/data';

export async function generateStaticParams() {
  return PROPERTIES.map((property) => ({
    slug: property.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = PROPERTIES.find((p) => p.slug === slug);
  if (!property) {
    return { title: 'Property Not Found — Aurelia Estates' };
  }
  return {
    title: `${property.title} — Aurelia Estates`,
    description: property.overview[0],
  };
}

export default async function PropertyDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolvedSearch = await searchParams;
  const property = PROPERTIES.find((p) => p.slug === slug);

  if (!property) {
    notFound();
  }

  const purposeRaw = Array.isArray(resolvedSearch.purpose)
    ? resolvedSearch.purpose[0]
    : resolvedSearch.purpose;
  const initialPurpose: PropertyPurpose = purposeRaw === 'Rent' ? 'Rent' : 'Buy';

  const similarProperties = PROPERTIES.filter((p) => p.id !== property.id).slice(0, 2);

  return (
    <PropertyDetailClient
      property={property}
      similarProperties={similarProperties}
      initialPurpose={initialPurpose}
    />
  );
}
