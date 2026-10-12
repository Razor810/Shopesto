'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { DemoOrder } from '@/lib/order';
import { euros } from '@/lib/store';
export default function ConfirmationPage() {
  const [order, setOrder] = useState<DemoOrder | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const value = sessionStorage.getItem('shopesto-last-order');
        if (value) setOrder(JSON.parse(value));
      } catch {}
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  return (
    <main className="confirmation">
      <Link href="/" className="brand">
        <span className="brand-mark">S</span>Shopesto
      </Link>
      <div className="confirmation-card">
        <span className="success-icon">✓</span>
        <span className="eyebrow">Demo bevestigd</span>
        <h1>
          Bedankt! Je hebt <em>een dealtje</em> gescoord.
        </h1>
        <p>Dit was een demo bestelling. Er is niets betaald of verzonden.</p>
        {order ? (
          <>
            <div className="order-number">
              Referentie <b>{order.nr}</b>
            </div>
            <div className="order-lines">
              {order.lines.map((l, i) => (
                <div key={i}>
                  <span>
                    {l.qty}× {l.name}
                    <small>{l.condition}</small>
                  </span>
                  <b>{euros(l.total)}</b>
                </div>
              ))}
            </div>
            <div className="summary-row">
              <span>{order.shippingLabel}</span>
              <b>{order.shipping ? euros(order.shipping) : 'Gratis'}</b>
            </div>
            <div className="summary-total">
              <span>Demo totaal</span>
              <strong>{euros(order.total)}</strong>
            </div>
            {order.pickupPoint && (
              <div className="notice">
                <b>Afhaalpunt gekozen voor deze demo</b>
                <p>{order.pickupPoint}</p>
                <p className="small muted">Er is geen pakket aangemeld of afhaling gereserveerd.</p>
                {order.pickupPointMapUrl && (
                  <a href={order.pickupPointMapUrl} target="_blank" rel="noopener noreferrer">
                    Bekijk pinlocatie op de kaart
                  </a>
                )}
              </div>
            )}
          </>
        ) : (
          <p className="muted">Er is geen recente demo bestelling in deze browsersessie.</p>
        )}
        <div className="button-row center">
          <Link href="/#deals" className="button">
            Verder met dealtjes scoren
          </Link>
          <Link href="/categorie/alle?cond=used" className="button secondary">
            Bekijk bijna nieuw
          </Link>
        </div>
      </div>
    </main>
  );
}
