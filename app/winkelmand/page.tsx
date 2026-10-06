'use client';
import Link from 'next/link';
import { ProductVisual } from '@/components/product-visual';
import { useState } from 'react';
import { Header, Footer } from '@/components/site';
import { useCart } from '@/components/cart-provider';
import { getLines, totals } from '@/lib/order';
import { euros } from '@/lib/store';
export default function CartPage() {
  const cart = useCart();
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const lines = getLines(cart.items),
    sum = totals(cart.items, cart.code);
  return (
    <>
      <Header />
      <main className="container cart-main">
        <div className="breadcrumbs">
          <Link href="/">Home</Link> / Winkelmand
        </div>
        <h1>Winkelmand</h1>
        {!cart.ready ? (
          <div className="empty">Winkelmand laden…</div>
        ) : !lines.length ? (
          <div className="empty">
            <h2>Je winkelmand is nog leeg</h2>
            <p>Er ligt vast een mooi dealtje voor je klaar.</p>
            <Link href="/categorie/alle" className="button">
              Bekijk alle deals
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              <h2>
                Je producten <span className="muted">({cart.count})</span>
              </h2>
              {lines.map((l) => (
                <article className="cart-item" key={`${l.id}-${l.condition}`}>
                  <Link className="photo cart-photo" href={`/product/${l.id}?c=${l.condition}`}>
                    <ProductVisual id={l.id} name={l.product.name} />
                  </Link>
                  <div className="cart-item-copy">
                    <Link href={`/product/${l.id}?c=${l.condition}`}>
                      <b>{l.product.name}</b>
                    </Link>
                    <span className="small green">{l.label}</span>
                    <button
                      className="text-button"
                      onClick={() => cart.setQty(l.id, l.condition, 0)}
                    >
                      Verwijderen
                    </button>
                  </div>
                  <div className="cart-controls">
                    <strong>{euros(l.total)}</strong>
                    <div className="quantity">
                      <button
                        aria-label="Aantal verminderen"
                        onClick={() => cart.setQty(l.id, l.condition, l.qty - 1)}
                      >
                        −
                      </button>
                      <span>{l.qty}</span>
                      <button
                        aria-label="Aantal verhogen"
                        onClick={() => cart.setQty(l.id, l.condition, l.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </article>
              ))}
              <Link href="/categorie/alle" className="continue">
                ← Verder winkelen
              </Link>
            </div>
            <aside className="summary">
              <h2>Overzicht</h2>
              <div className="summary-row">
                <span>Subtotaal</span>
                <b>{euros(sum.subtotal)}</b>
              </div>
              {cart.code && (
                <div className="summary-row green">
                  <span>Kortingscode DEAL10</span>
                  <b>−{euros(sum.discount)}</b>
                </div>
              )}
              <div className="summary-row">
                <span>Verzending</span>
                <b>{sum.shippingCost ? euros(sum.shippingCost) : 'Gratis'}</b>
              </div>
              {sum.subtotal < 25 && (
                <p className="small muted">
                  Nog {euros(25 - sum.subtotal)} tot gratis standaard verzending.
                </p>
              )}
              <div className="summary-total">
                <span>Totaal</span>
                <strong>{euros(sum.total)}</strong>
              </div>
              <label className="small" htmlFor="discount-code">
                Kortingscode
              </label>
              <div className="code-entry">
                <input
                  id="discount-code"
                  placeholder="Vul je code in"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setError(false);
                  }}
                />
                <button
                  onClick={() => {
                    if (input.trim().toUpperCase() === 'DEAL10') {
                      cart.setCode(true);
                      setInput('');
                    } else setError(true);
                  }}
                >
                  Toepassen
                </button>
              </div>
              {error && <span className="form-error">Deze code is niet geldig.</span>}
              {cart.code && (
                <button className="text-button" onClick={() => cart.setCode(false)}>
                  Kortingscode verwijderen
                </button>
              )}
              <Link href="/afrekenen" className="button full">
                Verder naar afrekenen
              </Link>
              <p className="small muted center">Demo bestelling · geen betaling mogelijk</p>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
