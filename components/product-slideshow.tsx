'use client';

import Image from 'next/image';
import { ProductVisual } from './product-visual';
import { funkoProducts } from '@/lib/funko-products';

export function ProductSlideshow({ id, name }: { id: string; name: string }) {
  const funko = funkoProducts[id];
  return (
    <span className="product-slideshow" role="img" aria-label={`${funko ? 'Productfoto’s' : 'Illustraties'} van ${name}`}>
      <span className="slideshow-closeup" aria-hidden="true">
        <ProductVisual id={id} name={name} />
      </span>
      <Image
        className={`slideshow-overview${funko ? ' funko-photo' : ''}`}
        src={
          funko ? funko.detailImage : id === 'steelstofzuiger'
            ? '/products/detail/steelstofzuiger-handheld.webp'
            : `/products/detail/${id}.webp?v=2`
        }
        alt=""
        fill
        sizes="(max-width: 720px) 100vw, 40vw"
        aria-hidden="true"
      />
    </span>
  );
}
