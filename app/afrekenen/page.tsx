'use client';
import Link from 'next/link';
import { ProductVisual } from '@/components/product-visual';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/site';
import { useCart } from '@/components/cart-provider';
import { getLines, DemoOrder, totals } from '@/lib/order';
import { euros } from '@/lib/store';
import { provinces, pickupPoints } from '@/lib/pickup-points';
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
  const [pickupMode, setPickupMode] = useState('postcode');
  const [postcodeSearch, setPostcodeSearch] = useState('');
  const [searchResult, setSearchResult] = useState<{
    city: string;
    postcode: string;
    points: Array<(typeof pickupPoints)[number] & { distance: number }>;
  } | null>(null);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [province, setProvince] = useState('');
  const [pickupId, setPickupId] = useState('');
  const availablePoints =
    pickupMode === 'postcode'
      ? searchResult?.points || []
      : pickupPoints.filter((point) => point.province === province);
  async function searchPickupPoints() {
    setPickupId('');
    setSearchResult(null);
    setSearchError('');
    setFormError('');
    const postcode = postcodeSearch.replace(/\s/g, '').toUpperCase();
    if (!/^[1-9][0-9]{3}[A-Z]{2}$/.test(postcode)) {
      setSearchError('Vul een Nederlandse postcode in, bijvoorbeeld 3572 BC.');
      return;
    }
    setSearching(true);
    try {
      const response = await fetch('/api/pickup-points?' + new URLSearchParams({ postcode }), {
        signal: AbortSignal.timeout(12000),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setSearchResult(data);
    } catch (error) {
      setSearchError(
        error instanceof Error && error.name === 'Error'
          ? error.message
          : 'Zoeken is tijdelijk niet beschikbaar. Probeer opnieuw of kies op provincie.',
      );
    } finally {
      setSearching(false);
    }
  }
  const [formError, setFormError] = useState('');
  const lines = getLines(cart.items),
    sum = totals(cart.items, cart.code, shipping);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!lines.length) return;
    const form = new FormData(e.currentTarget);
    if (!/^[1-9][0-9]*$/.test(String(form.get('number') || '').trim())) {
      setFormError(
        'Vul een geldig huisnummer in, bijvoorbeeld 12. Gebruik het aparte veld voor een toevoeging.',
      );
      return;
    }
    const pickupPoint = availablePoints.find((point) => point.id === pickupId);
    if (shipping === 'pick' && !pickupPoint) {
      setFormError('Zoek op postcode of kies een provincie en selecteer daarna een afhaalpunt.');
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
          ? `${pickupPoint.name} — ${pickupPoint.address}`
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
                  <span>02</span> Bezorgadres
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
                        onChange={() => setShipping(x.id)}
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
                      Een vaste selectie van echte afhaalpunten, getoond in deze demo. Er wordt geen
                      pakket verstuurd of afhaling gereserveerd.
                    </p>
                    <div className="pickup-search-modes" aria-label="Afhaalpunten zoeken">
                      {['postcode', 'province'].map((mode) => (
                        <button
                          type="button"
                          key={mode}
                          className="button outline"
                          aria-pressed={pickupMode === mode}
                          disabled={searching}
                          onClick={() => {
                            setPickupMode(mode);
                            setPickupId('');
                            setFormError('');
                          }}
                        >
                          {mode === 'postcode' ? 'Zoek op postcode' : 'Kies op provincie'}
                        </button>
                      ))}
                    </div>
                    {pickupMode === 'postcode' ? (
                      <div className="pickup-postcode-search">
                        <label className="pickup-province" htmlFor="pickup-postcode">
                          Je postcode
                          <input
                            id="pickup-postcode"
                            value={postcodeSearch}
                            placeholder="Bijvoorbeeld 3572 BC"
                            autoComplete="postal-code"
                            maxLength={7}
                            disabled={searching}
                            onChange={(event) => {
                              setPostcodeSearch(event.target.value);
                              setSearchResult(null);
                              setPickupId('');
                              setSearchError('');
                            }}
                            onKeyDown={(event) => {
                              if (event.key === 'Enter') {
                                event.preventDefault();
                                if (!searching) void searchPickupPoints();
                              }
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          className="button"
                          disabled={searching}
                          onClick={() => void searchPickupPoints()}
                        >
                          {searching ? 'Zoeken...' : 'Zoek afhaalpunten'}
                        </button>
                        {searchError && (
                          <p role="alert" className="form-error">
                            {searchError}
                          </p>
                        )}
                        <p className="small muted">
                          Je postcode wordt opgezocht via PDOK. Afstanden zijn hemelsbreed vanaf het
                          postcodegebied. Dit zijn de dichtstbijzijnde punten uit onze selectie van
                          36 locaties.
                        </p>
                      </div>
                    ) : (
                      <label className="pickup-province" htmlFor="pickup-province">
                        1. Kies je provincie
                        <select
                          id="pickup-province"
                          name="province"
                          value={province}
                          onChange={(event) => {
                            setProvince(event.target.value);
                            setPickupId('');
                            setFormError('');
                          }}
                          required
                        >
                          <option value="">Selecteer een provincie</option>
                          {provinces.map((name) => (
                            <option key={name} value={name}>
                              {name}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                    {availablePoints.length > 0 ? (
                      <div className="pickup-options">
                        <p className="small">
                          <b>
                            {pickupMode === 'postcode'
                              ? `Afhaalpunten nabij ${searchResult?.postcode} (${searchResult?.city})`
                              : `2. Kies je afhaalpunt in ${province}`}
                          </b>
                        </p>
                        {availablePoints.map((point) => (
                          <label
                            key={point.id}
                            className={
                              pickupId === point.id ? 'pickup-option selected' : 'pickup-option'
                            }
                          >
                            <input
                              type="radio"
                              name="pickup"
                              value={point.id}
                              checked={pickupId === point.id}
                              onChange={() => {
                                setPickupId(point.id);
                                setFormError('');
                              }}
                              aria-describedby="pickup-demo-notice"
                              required
                            />
                            <span>
                              <b>{point.name}</b>
                              <small>{point.address}</small>
                              {'distance' in point && typeof point.distance === 'number' && (
                                <small>
                                  <b>
                                    {point.distance.toLocaleString('nl-NL', {
                                      minimumFractionDigits: 1,
                                      maximumFractionDigits: 1,
                                    })}{' '}
                                    km hemelsbreed
                                  </b>
                                </small>
                              )}
                            </span>
                          </label>
                        ))}
                      </div>
                    ) : (
                      <p className="small muted">
                        {pickupMode === 'postcode'
                          ? 'Zoek op je postcode om afhaalpunten te bekijken.'
                          : 'Kies eerst een provincie om de afhaalpunten te bekijken.'}
                      </p>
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
