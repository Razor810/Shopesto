import Link from 'next/link';

export function PromoBanner() {
  return (
    <section className="container promo-section" aria-labelledby="promo-title">
      <div className="promo-banner">
        <div className="promo-copy">
          <span className="promo-kicker">Extra demo-voordeel</span>
          <h2 id="promo-title">
            Scoor nu extra goedkope dealtjes met kortingscode <span>DEAL10</span>
          </h2>
          <p>Gebruik de code in je winkelmand voor 10% extra demo-korting.</p>
        </div>
        <div className="promo-action">
          <span className="promo-code" aria-label="Kortingscode DEAL10">
            DEAL10
          </span>
          <Link className="button promo-button" href="/categorie/alle">
            Bekijk alle deals →
          </Link>
        </div>
      </div>
      <p className="promo-disclaimer">
        Dit is een demo-webshop. Er worden geen echte producten verkocht, betaald of verzonden.
      </p>
    </section>
  );
}
