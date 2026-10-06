import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { findProduct } from '@/lib/store';
import { ProductDetail } from '@/components/product-detail';
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = findProduct(id);
  if (!product) notFound();
  return (
    <Suspense>
      <ProductDetail product={product} />
    </Suspense>
  );
}
