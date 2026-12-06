import { PropertiesSearchClient } from '@/components/PropertiesSearchClient';

export const metadata = {
  title: 'Properties in Dubai — Aurelia Estates',
  description:
    'Browse curated apartments, waterfront penthouses, townhouses, and luxury villas across Dubai premier communities.',
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const getString = (val: string | string[] | undefined) =>
    Array.isArray(val) ? val[0] : val;

  const params = {
    purpose: getString(resolved.purpose),
    location: getString(resolved.location),
    type: getString(resolved.type),
    beds: getString(resolved.beds),
    minPrice: getString(resolved.minPrice),
    maxPrice: getString(resolved.maxPrice),
  };

  return <PropertiesSearchClient key={JSON.stringify(params)} initialParams={params} />;
}
