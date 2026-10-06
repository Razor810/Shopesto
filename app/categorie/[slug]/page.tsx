import { Suspense } from 'react';
import { Catalog } from '@/components/catalog';
export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ cond?: string; zoek?: string }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  return (
    <Suspense>
      <Catalog key={`${slug}:${query.cond || ''}:${query.zoek || ''}`} slug={slug} />
    </Suspense>
  );
}
