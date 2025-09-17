
import { notFound } from 'next/navigation';
import { products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { ProductDetailView } from './product-detail-view';

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

function getProductById(id: string): Product | undefined {
    return products.find(p => p.id === id);
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}
