'use client';
import { productContents } from '@/lib/product-contents';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Condition,
  Product,
  categoryHref,
  conditionDetails,
  conditionLabels,
  discount,
  euros,
  products,
} from '@/lib/store';
import { Header, Footer } from './site';
import { ProductCard } from './product-card';
import { ProductGallery } from './product-gallery';
import { useCart } from './cart-provider';
import { FavoriteButton } from './favorite-button';
export function ProductDetail({ product: p }: { product: Product }) {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get('c') as Condition;
  const condition = p.offers[initial] ? initial : p.primary;
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const offer = p.offers[condition]!;
  const related = products.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  return (
    <>
      <Header />
      <main className="container detail-main">
        <div className="breadcrumbs">
          <Link href="/">Home</Link> / <Link href={categoryHref(p.cat)}>{p.cat}</Link> / {p.name}
        </div>
        <div className="detail-layout">
          <ProductGallery key={p.id} product={p} condition={condition} />
          <div className="detail-copy">
            <span className="eyebrow">
              {p.cat} · {p.sub}
            </span>
            <div className="detail-heading">
              <h1>{p.name}</h1>
              <FavoriteButton id={p.id} name={p.name} />
            </div>
            <div className="rating">
              {p.reviews > 0 ? (
                <>
                  ★ {p.rating} <span className="muted">({p.reviews} beoordelingen)</span>
                </>
              ) : (
                <span className="muted">Nog geen beoordelingen</span>
              )}
            </div>
            <p>{p.desc}</p>
            <div className="detail-price">
              <strong>{euros(offer.price)}</strong>
              <del>{euros(p.old)}</del>
              <span className="discount inline">−{discount(offer.price, p.old)}%</span>
            </div>
            <span className="muted small">Je bespaart {euros(p.old - offer.price)}</span>
            <div className="options">
              <h3>Kies je conditie</h3>
              {(Object.keys(p.offers) as Condition[]).map((c) => (
                <button
                  key={c}
                  className={condition === c ? 'option selected' : 'option'}
                  onClick={() => {
                    const nextParams = new URLSearchParams(params.toString());
                    nextParams.set('c', c);
                    router.replace(`/product/${p.id}?${nextParams.toString()}`, { scroll: false });
                    setQty(1);
                    setAdded(false);
                  }}
                >
                  <span>
                    <b>{conditionLabels[c]}</b>
                    <small>{conditionDetails[c]}</small>
                  </span>
                  <strong>{euros(p.offers[c]!.price)}</strong>
                </button>
              ))}
            </div>
            <div className="purchase-row">
              <div className="quantity">
                <button
                  aria-label="Aantal verminderen"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                >
                  −
                </button>
                <span>{qty}</span>
                <button
                  aria-label="Aantal verhogen"
                  onClick={() => setQty(Math.min(offer.stock, qty + 1))}
                >
                  +
                </button>
              </div>
              <button
                className="button"
                onClick={() => {
                  add(p.id, condition, qty);
                  setAdded(true);
                }}
              >
                Voeg toe aan winkelmand
              </button>
            </div>
            <span className="small muted">
              {offer.stock} op voorraad · 12 maanden garantie · 30 dagen bedenktijd
            </span>
            {added && (
              <div className="notice">
                ✓ Toegevoegd aan winkelmand <Link href="/winkelmand">Naar winkelmand →</Link>
              </div>
            )}
          </div>
        </div>
        <section className="section product-information">
          <div>
            <h2>Wat zit er in de doos?</h2>
            <ul>
              {(productContents[p.id] ?? [p.name]).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {p.id === 'oplaadstation' && (
              <p>Telefoon, horloge en oordopjes zijn niet inbegrepen.</p>
            )}
            <p className="small muted">
              Setinhoud volgens de demo-beschrijving. Afgebeelde accessoires zijn alleen inbegrepen
              als ze hierboven vermeld staan.
            </p>
          </div>
          <div>
            <h2>Jouw gekozen conditie</h2>
            <b>{conditionLabels[condition]}</b>
            <p>{conditionDetails[condition]}</p>
            <p className="small muted">
              Dit is een voorbeeldconditie. Bij echte verkoop voegen we de controle en eventuele
              gebruikssporen van het specifieke artikel toe.
            </p>
            <Link href="/klantenservice">Vragen over levering of retourneren?</Link>
          </div>
        </section>
        <section className="section specs">
          <h2>Specificaties</h2>
          <div>
            {p.specs.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
        </section>
        {related.length > 0 && (
          <section className="section">
            <div className="section-heading">
              <h2>Meer deals in {p.cat}</h2>
              <Link href={categoryHref(p.cat)}>Bekijk alles →</Link>
            </div>
            <div className="product-grid">
              {related.map((x) => (
                <ProductCard product={x} key={x.id} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
