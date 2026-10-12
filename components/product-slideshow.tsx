'use client';

import Image from 'next/image';
import { ProductVisual } from './product-visual';

export function ProductSlideshow({ id, name }: { id: string; name: string }) {
  return (
    <span className="product-slideshow" role="img" aria-label={`Illustraties van ${name}`}>
      <span className="slideshow-closeup" aria-hidden="true">
        <ProductVisual id={id} name={name} />
      </span>
      <Image
        className="slideshow-overview"
        src={
          id === 'steelstofzuiger'
            ? '/products/detail/steelstofzuiger-handheld.webp'
            : id === 'funko-pop-figuur'
              ? '/products/detail/funko-pop-figuur.svg'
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
