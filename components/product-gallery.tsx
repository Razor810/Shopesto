'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Condition, Product } from '@/lib/store';
import { conditionLabels } from '@/lib/store';
import { funkoProducts } from '@/lib/funko-products';
import { ProductVisual } from './product-visual';

const overviewLabels: Record<string, string> = {
  steelstofzuiger: 'Kruimelzuigerstand met losgemaakte steel en vloerborstel',
  boormachine: 'Boormachine met twee accu’s, lader en koffer',
  laptopstandaard: 'Twee verstelbare laptopstandaards',
  solarlampen: 'Drie solar tuinlampen samen',
  dumbbells: 'Twee dumbbells met losse schijven',
  tandenborstel: 'Tandenborstel met twee opzetborstels en lader',
  haardroger: 'Haardroger met diffuser en blaasmond',
  hogedrukreiniger: 'Hogedrukreiniger met slang en terrasreiniger',
  robotstofzuiger: 'Robotstofzuiger met dweildoek en laadstation',
  oplaadstation: 'Drie laadplekken in gebruik; apparaten niet inbegrepen',
};

export function ProductGallery({ product, condition }: { product: Product; condition: Condition }) {
  const [active, setActive] = useState(0);
  const funko = funkoProducts[product.id];
  const overviewLabel = funko ? `${product.name} in verpakking` : overviewLabels[product.id] ?? `${product.name} van een andere kant`;
  const overviewSrc =
    funko ? funko.detailImage : product.id === 'steelstofzuiger'
      ? '/products/detail/steelstofzuiger-handheld.webp'
      : `/products/detail/${product.id}.webp?v=2`;

  return (
    <div className="detail-gallery">
      <div className="detail-photo photo">
        {active === 0 ? (
          <ProductVisual id={product.id} name={product.name} />
        ) : (
          <Image
            className={`gallery-image${funko ? ' funko-photo' : ''}`}
            src={overviewSrc}
            alt={`${funko ? 'Productfoto' : 'Illustratie'}: ${overviewLabel}`}
            fill
            sizes="(max-width: 720px) 100vw, 50vw"
          />
        )}
        <span className="photo-badge">{conditionLabels[condition]}</span>
        <button
          type="button"
          className="gallery-arrow gallery-arrow-prev"
          onClick={() => setActive((active + 1) % 2)}
          aria-label="Vorige afbeelding"
        >
          ←
        </button>
        <button
          type="button"
          className="gallery-arrow gallery-arrow-next"
          onClick={() => setActive((active + 1) % 2)}
          aria-label="Volgende afbeelding"
        >
          →
        </button>
      </div>
      <div className="gallery-thumbnails" role="group" aria-label="Productafbeeldingen">
        <button
          type="button"
          className={`gallery-thumb ${active === 0 ? 'is-active' : ''}`}
          onClick={() => setActive(0)}
          aria-label="Bekijk close-up"
          aria-pressed={active === 0}
        >
          <ProductVisual id={product.id} name={product.name} />
        </button>
        <button
          type="button"
          className={`gallery-thumb ${active === 1 ? 'is-active' : ''}`}
          onClick={() => setActive(1)}
          aria-label={`Bekijk overzicht: ${overviewLabel}`}
          aria-pressed={active === 1}
        >
          <Image className={funko ? 'funko-photo' : undefined} src={overviewSrc} alt="" fill sizes="80px" />
        </button>
        <span className="gallery-caption" aria-live="polite">
          {active === 0 ? `1 / 2 · ${funko ? 'Figuur' : 'Product dichtbij'}` : `2 / 2 · ${overviewLabel}`}
        </span>
      </div>
      <p className="gallery-disclaimer">
        {funko ? <>Foto: <a href={funko.source} target="_blank" rel="noopener noreferrer">Funko</a>. Prijs en voorraad zijn demo-gegevens.</> : 'Illustraties van demo-producten; geen exacte merkmodellen.'}
      </p>
    </div>
  );
}
