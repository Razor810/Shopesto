'use client';
import Link from 'next/link';
import { Condition, Product, conditionLabels, discount, euros } from '@/lib/store';
import { useCart } from './cart-provider';
import { ProductVisual } from './product-visual';
import { ProductSlideshow } from './product-slideshow';
import { FavoriteButton } from './favorite-button';
export function ProductCard({
  product,
  condition,
  autoSlide = true,
}: {
  product: Product;
  condition?: Condition;
  autoSlide?: boolean;
}) {
  const { add } = useCart();
  const c = condition && product.offers[condition] ? condition : product.primary;
  const offer = product.offers[c]!;
  return (
    <article className="product-card">
      <FavoriteButton id={product.id} name={product.name} className="card-favorite" />
      <Link href={`/product/${product.id}?c=${c}`} className="photo">
        {autoSlide ? (
          <ProductSlideshow id={product.id} name={product.name} />
        ) : (
          <ProductVisual id={product.id} name={product.name} />
        )}
        <span className="photo-badge">{conditionLabels[c]}</span>
      </Link>
      <div className="card-copy">
        <div className="meta">
          <span>{product.sub}</span>
          <span>
            {product.reviews > 0
              ? `★ ${product.rating} (${product.reviews})`
              : 'Nog geen beoordelingen'}
          </span>
        </div>
        <Link href={`/product/${product.id}?c=${c}`} className="card-name">
          {product.name}
        </Link>
        <div className="price">
          <strong>{euros(offer.price)}</strong>
          <del>{euros(product.old)}</del>
          <span className="discount inline">−{discount(offer.price, product.old)}%</span>
        </div>
        <span className="muted small">
          {Object.keys(product.offers).length > 1
            ? 'Ook in andere condities beschikbaar'
            : '12 maanden garantie'}
        </span>
        <button className="outline-button" onClick={() => add(product.id, c)}>
          In winkelmand
        </button>
      </div>
    </article>
  );
}
