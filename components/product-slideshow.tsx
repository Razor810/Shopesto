'use client';

import Image from 'next/image';
import { ProductVisual } from './product-visual';
import { funkoProducts } from '@/lib/funko-products';

export function ProductSlideshow({ id, name }: { id: string; name: string }) {
  const funkoImage = funkoProducts[id]?.image;
  return (
    <span className={`product-slideshow${funkoImage ? ' single-photo' : ''}`} role="img" aria-label={`${funkoImage ? 'Productfoto' : 'Illustraties'} van ${name}`}>
      <span className="slideshow-closeup" aria-hidden="true">
        <ProductVisual id={id} name={name} />
      </span>
      {!funkoImage && <Image
        className="slideshow-overview"
        src={
          id === 'steelstofzuiger'
            ? '/products/detail/steelstofzuiger-handheld.webp'
            : `/products/detail/${id}.webp?v=2`
        }
        alt=""
        fill
        sizes="(max-width: 720px) 100vw, 40vw"
        aria-hidden="true"
      />}
    </span>
  );
}
