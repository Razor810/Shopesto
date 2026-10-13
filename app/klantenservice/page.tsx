import type { Metadata } from 'next';
import { Header, Footer } from '@/components/site';
import { company } from '@/lib/company';
import ShopestoContactForm from '@/components/ShopestoContactForm';

export const metadata: Metadata = { title: 'Klantenservice | Shopesto' };

export default function CustomerService() {
  return (
    <>
      <Header />
      <main className="container service-main">
        <span className="eyebrow">We helpen je op weg</span>
        <h1>Klantenservice</h1>
        <p className="notice">
          Shopesto is een demo. Bestellingen worden niet betaald of verzonden.
        </p>
        <nav className="service-links" aria-label="Klantenservice onderwerpen">
          <a href="#contact">Contact</a>
          <a href="#verzending">Verzending</a>
          <a href="#retourneren">Retourneren</a>
        </nav>
        <section id="contact">
          <h2>Contact</h2>
          <p>
            Een vraag over een product? Vermeld de productnaam en de conditie waar je naar kijkt.
          </p>
          <p>
            <b>E-mail:</b> <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p>Je kunt ook direct via dit formulier een bericht sturen.</p>
          <ShopestoContactForm />
          <p>
            {company.street}, {company.postalCode} {company.city}
          </p>
        </section>
        <section id="verzending">
          <h2>Verzending</h2>
          <p>
            In de demo is standaardbezorging gratis vanaf €25. Onder dat bedrag zie je de
            voorbeeldkosten in je winkelmand.
          </p>
          <p>
            Er is geen echte levertijd of bezorgdienst gekoppeld. Bij de start van de echte webshop
            plaatsen we hier de bezorgopties, kosten en levertijden.
          </p>
        </section>
        <section id="retourneren">
          <h2>Retourneren en garantie</h2>
          <p>
            Het ontwerp gebruikt 30 dagen bedenktijd en 12 maanden garantie als voorbeeld. Er kunnen
            nu geen echte retouren worden aangemeld.
          </p>
          <p>
            Bij echte verkoop leggen we hier uit hoe je een retour aanmeldt, waar je het artikel
            naartoe stuurt en hoe garantievragen worden behandeld.
          </p>
        </section>
        <section>
          <h2>Veelgestelde vragen</h2>
          <details>
            <summary>Wat is het verschil tussen conditie A en B?</summary>
            <p>
              Conditie A staat voor een geopend of nauwelijks gebruikt artikel zonder zichtbare
              sporen. Conditie B staat voor een werkend artikel met kleine cosmetische sporen. De
              huidige artikelen en beoordelingen zijn voorbeelden.
            </p>
          </details>
          <details>
            <summary>Hoe gebruik ik DEAL10?</summary>
            <p>
              Vul DEAL10 in bij de kortingscode in je winkelmand. De demo berekent dan 10% korting
              op de producten.
            </p>
          </details>
          <details>
            <summary>Heb ik echt iets besteld?</summary>
            <p>
              Nee. De bevestiging is een demo-overzicht. Er wordt niets betaald, geleverd of per
              e-mail verstuurd.
            </p>
          </details>
        </section>
      </main>
      <Footer />
    </>
  );
}
