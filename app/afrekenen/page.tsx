'use client';
import Link from 'next/link';
import { ProductVisual } from '@/components/product-visual';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/site';
import { useCart } from '@/components/cart-provider';
import { getLines, DemoOrder, totals } from '@/lib/order';
import { euros } from '@/lib/store';
import { PickupMapLive } from '@/components/pickup-map-live';
import type { OsmPickupPoint } from '@/lib/osm-pickup-point';
const shippingOptions = [
  { id: 'std', label: 'Standaard bezorging', sub: 'Levering op het opgegeven adres' },
  { id: 'eve', label: 'Avondbezorging', sub: 'Levering in de avond' },
  { id: 'pick', label: 'Ophalen bij afhaalpunt', sub: 'Kies zelf een afhaalpunt in deze demo' },
];
function createDemoReference() {
  return 'DEMO-' + Math.floor(100000 + Math.random() * 900000);
}

export default function CheckoutPage() {
  const cart = useCart(),
    router = useRouter();
  const [shipping, setShipping] = useState('std');
  const [pickupCandidate, setPickupCandidate] = useState<OsmPickupPoint | null>(null);
  const [pickupPoint, setPickupPoint] = useState<OsmPickupPoint | null>(null);
  const [formError, setFormError] = useState('');
  const lines = getLines(cart.items),
    sum = totals(cart.items, cart.code, shipping);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!lines.length) return;
    const form = new FormData(e.currentTarget);
    if (shipping !== 'pick' && !/^[1-9][0-9]*$/.test(String(form.get('number') || '').trim())) {
      setFormError(
        'Vul een geldig huisnummer in, bijvoorbeeld 12. Gebruik het aparte veld voor een toevoeging.',
      );
      return;
    }
    if (shipping === 'pick' && !pickupPoint) {
      setFormError('Kies een pin op de kaart en bevestig daarna het afhaalpunt.');
      return;
    }
    const name = String(form.get('first') || '');
    const order: DemoOrder = {
      nr: createDemoReference(),
      lines: lines.map((l) => ({
        name: l.product.name,
        condition: l.label,
        qty: l.qty,
        total: l.total,
      })),
      subtotal: sum.subtotal,
      discount: sum.discount,
      shipping: sum.shippingCost,
      total: sum.total,
      shippingLabel: shippingOptions.find((x) => x.id === shipping)!.label,
      name,
      pickupPoint:
        shipping === 'pick' && pickupPoint
          ? `${pickupPoint.name} — ${pickupPoint.address === 'Adres niet vermeld in OpenStreetMap' ? 'Adres niet bevestigd; zie kaartlocatie' : pickupPoint.address}`
          : undefined,
      pickupPointMapUrl:
        shipping === 'pick' && pickupPoint
          ? `https://www.google.com/maps/search/?api=1&query=${pickupPoint.latitude}%2C${pickupPoint.longitude}`
          : undefined,
    };
    sessionStorage.setItem('shopesto-last-order', JSON.stringify(order));
    cart.clear();
    cart.setCode(false);
    router.push('/bevestiging');
  };
  return (
    <div className="checkout-page">
      <Header compact />
      <div className="checkout-steps container">
        <Link href="/winkelmand">Winkelmand</Link>
        <span>—</span>
        <b>Afrekenen</b>
        <span>—</span>
        <span>Bevestiging</span>
      </div>
      <main className="container checkout-layout">
        <div>
          <h1>Gegevens voor je demo bestelling</h1>
          <p className="muted">
            Je rondt hier een voorbeeldbestelling af. Er wordt niets betaald, verstuurd of
            opgeslagen op een server.
          </p>
          {cart.ready && lines.length === 0 ? (
            <div className="empty">
              <h2>Je winkelmand is leeg</h2>
              <Link href="/categorie/alle" className="button">
                Bekijk deals
              </Link>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={submit}>
              <section className="checkout-panel">
                <h2>
                  <span>01</span> Contactgegevens
                </h2>
                <div className="form-grid">
                  <label>
                    E-mailadres
                    <input name="email" type="email" placeholder="naam@voorbeeld.nl" required />
                  </label>
                  <label>
                    Telefoonnummer (optioneel)
                    <input name="phone" type="tel" placeholder="06 12345678" />
                  </label>
                </div>
              </section>
              <section className="checkout-panel">
                <h2>
                  <span>02</span> {shipping === 'pick' ? 'Je gegevens' : 'Bezorgadres'}
                </h2>
                <div className="form-grid">
                  <label>
                    Voornaam
                    <input name="first" placeholder="Sanne" required />
                  </label>
                  <label>
                    Achternaam
                    <input name="last" placeholder="de Vries" required />
                  </label>
                  {shipping !== 'pick' && (
                    <>
                      <label>
                        Postcode
                        <input
                          name="postcode"
                          placeholder="1234 AB"
                          required
                          pattern="[0-9]{4}\s?[A-Za-z]{2}"
                          title="Bijvoorbeeld 1234 AB"
                        />
                      </label>
                      <label>
                        Huisnummer
                        <input
                          name="number"
                          placeholder="12"
                          inputMode="numeric"
                          pattern="[1-9][0-9]*"
                          title="Een positief heel huisnummer, bijvoorbeeld 12. Gebruik het aparte veld voor een toevoeging."
                          required
                        />
                      </label>
                      <label>
                        Huisnummertoevoeging (optioneel)
                        <input name="addition" placeholder="Bijvoorbeeld A of -2" />
                      </label>
                      <label>
                        Straat
                        <input name="street" placeholder="Straatnaam" required />
                      </label>
                      <label>
                        Plaats
                        <input name="city" placeholder="Amsterdam" required />
                      </label>
                    </>
                  )}
                </div>
              </section>
              <section className="checkout-panel">
                <h2>
                  <span>03</span> Bezorging
                </h2>
                <div className="shipping-options">
                  {shippingOptions.map((x) => (
                    <label
                      key={x.id}
                      className={shipping === x.id ? 'shipping-option selected' : 'shipping-option'}
                    >
                      <input
                        type="radio"
                        name="shipping"
                        checked={shipping === x.id}
                        onChange={() => {
                          setShipping(x.id);
                          setFormError('');
                          if (x.id !== 'pick') {
                            setPickupCandidate(null);
                            setPickupPoint(null);
                          }
                        }}
                      />
                      <span>
                        <b>{x.label}</b>
                        <small>{x.sub}</small>
                      </span>
                      <strong>
                        {totals(cart.items, cart.code, x.id).shippingCost
                          ? euros(totals(cart.items, cart.code, x.id).shippingCost)
                          : 'Gratis'}
                      </strong>
                    </label>
                  ))}
                </div>
                {shipping === 'pick' && (
                  <fieldset className="pickup-selector">
                    <legend>Kies je afhaalpunt</legend>
                    <p className="small muted" id="pickup-demo-notice">
                      Afhaalpunten uit OpenStreetMap. Controleer bij de vervoerder of deze locatie
                      je pakket kan ontvangen. Er wordt geen pakket verstuurd of afhaling
                      gereserveerd.
                    </p>
                    <p className="small">
                      Klik op een pin en bevestig daarna je keuze onder de kaart.
                    </p>
                    <PickupMapLive
                      selected={pickupCandidate}
                      onSelect={(point) => {
                        setPickupCandidate(point);
                        if (point?.id !== pickupPoint?.id) setPickupPoint(null);
                        setFormError('');
                      }}
                    />
                    {pickupCandidate && !pickupPoint && (
                      <div className="pickup-confirmation-choice">
                        <b>{pickupCandidate.name}</b>
                        <span>
                          {pickupCandidate.address === 'Adres niet vermeld in OpenStreetMap'
                            ? 'Adres niet bevestigd; bekijk de exacte pinlocatie op de kaart.'
                            : pickupCandidate.address}
                        </span>
                        <button
                          type="button"
                          className="button"
                          onClick={() => {
                            setPickupPoint(pickupCandidate);
                            setFormError('');
                          }}
                        >
                          Bevestig dit afhaalpunt
                        </button>
                      </div>
                    )}
                    {pickupPoint && (
                      <div className="pickup-confirmation-done" role="status">
                        <b>✓ Afhaalpunt bevestigd voor deze demo-bestelling</b>
                        <span>{pickupPoint.name}</span>
                        <span>
                          {pickupPoint.address === 'Adres niet vermeld in OpenStreetMap'
                            ? 'Adres niet bevestigd; gebruik de exacte pinlocatie.'
                            : pickupPoint.address}
                        </span>
                        <small>Er is geen pakket aangemeld of afhaling gereserveerd.</small>
                        <button
                          type="button"
                          className="text-button"
                          onClick={() => setPickupPoint(null)}
                        >
                          Kies een ander afhaalpunt
                        </button>
                      </div>
                    )}
                  </fieldset>
                )}
              </section>
              <section className="checkout-panel demo-panel">
                <h2>
                  <span>04</span> Demo afronden
                </h2>
                <p>
                  Er is geen betaalmethode. Met de knop hieronder zie je alleen een
                  bevestigingspagina.
                </p>
              </section>
            </form>
          )}
        </div>
        <aside className="summary checkout-summary">
          <div className="section-heading">
            <h2>Je bestelling</h2>
            <Link href="/winkelmand">Wijzigen</Link>
          </div>
          {lines.map((l) => (
            <div className="checkout-line" key={`${l.id}-${l.condition}`}>
              <div className="photo mini-photo">
                <ProductVisual id={l.id} name={l.product.name} />
                <span className="mini-qty">{l.qty}x</span>
              </div>
              <div>
                <b>{l.product.name}</b>
                <span>{l.label}</span>
              </div>
              <strong>{euros(l.total)}</strong>
            </div>
          ))}
          <div className="summary-row">
            <span>Subtotaal</span>
            <b>{euros(sum.subtotal)}</b>
          </div>
          {cart.code && (
            <div className="summary-row green">
              <span>Korting DEAL10</span>
              <b>−{euros(sum.discount)}</b>
            </div>
          )}
          <div className="summary-row">
            <span>Bezorging</span>
            <b>{sum.shippingCost ? euros(sum.shippingCost) : 'Gratis'}</b>
          </div>
          {shipping === 'pick' && pickupPoint && (
            <div className="summary-row pickup-summary">
              <span>Afhaalpunt voor deze demo</span>
              <b>{pickupPoint.name}</b>
            </div>
          )}
          <div className="summary-total">
            <span>Totaal</span>
            <strong>{euros(sum.total)}</strong>
          </div>
          {formError && (
            <p className="form-error" role="alert">
              {formError}
            </p>
          )}
          <button
            type="submit"
            form="checkout-form"
            className="button full"
            disabled={!cart.ready || !lines.length}
          >
            Plaats demo bestelling
          </button>
          <p className="small muted center">Geen betaling, bestelling of e-mail wordt verzonden.</p>
        </aside>
      </main>
    </div>
  );
}
