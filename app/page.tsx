import Link from 'next/link';
import { Footer, Header } from '@/components/site';
import { ProductCard } from '@/components/product-card';
import { ProductSlideshow } from '@/components/product-slideshow';
import { PromoBanner } from '@/components/promo-banner';
import { categories, categoryHref, discount, euros, products } from '@/lib/store';
export default function Home() {
  const featured = products.find((p) => p.id === 'robotstofzuiger') || products[0];
  const offer = featured.offers[featured.primary]!;
  return (
    <>
      <Header />
      <main>
        <section className="container hero">
          <div className="hero-copy">
            <span className="eyebrow">● Elke dag nieuwe deals</span>
            <h1>
              Mooie producten voor een <em>dealtje.</em> Nieuw of bijna nieuw.
            </h1>
            <p>
              Gloednieuwe producten met scherpe korting, en gecontroleerde retouren die eruitzien
              als nieuw voor nog minder. Altijd met garantie.
            </p>
            <div className="button-row">
              <Link className="button" href="#deals">
                Bekijk dagdeals
              </Link>
              <Link className="button secondary" href="#conditie">
                Wat is bijna nieuw?
              </Link>
            </div>
            <div className="hero-labels">
              <div>
                <b>Nieuw</b>
                <span>Ongeopend, in originele verpakking.</span>
              </div>
              <div>
                <b>Bijna nieuw</b>
                <span>Gecontroleerde retour, werkt als nieuw.</span>
              </div>
            </div>
          </div>
          <div className="hero-feature">
            <div className="eyebrow">Deal van de dag</div>
            <div className="photo feature-photo">
              <ProductSlideshow id={featured.id} name={featured.name} />
            </div>
            <div className="feature-footer">
              <div>
                <span className="small muted">
                  {featured.cat} · {featured.sub}
                </span>
                <h2>{featured.name}</h2>
                <span className="price">
                  <strong>{euros(offer.price)}</strong>
                  <del>{euros(featured.old)}</del>
                  <span className="discount inline">−{discount(offer.price, featured.old)}%</span>
                </span>
              </div>
              <Link className="button" href={`/product/${featured.id}`}>
                Bekijk deal →
              </Link>
            </div>
          </div>
        </section>
        <PromoBanner />
        <section className="container section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Ontdek Shopesto</span>
              <h2>Shop per categorie</h2>
            </div>
            <Link href="/categorie/alle">Alle categorieën →</Link>
          </div>
          <div className="category-grid">
            {categories.map((cat, i) => (
              <Link href={categoryHref(cat)} className="category-tile" key={cat}>
                <span className="category-icon">{['⌁', '✦', '◉', '♡', '⚒', '◌', '☆'][i]}</span>
                <b>{cat}</b>
                <span>{products.filter((p) => p.cat === cat).length} deals →</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="container section" id="deals">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Zolang de voorraad strekt</span>
              <h2>
                Dagdeals <em>voor jou</em>
              </h2>
            </div>
            <Link href="/categorie/alle">Bekijk alles →</Link>
          </div>
          <div className="product-grid">
            {products.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} autoSlide />
            ))}
          </div>
          <div className="center">
            <Link className="button secondary" href="/categorie/alle">
              Bekijk alle deals
            </Link>
          </div>
        </section>
        <section className="condition-section" id="conditie">
          <div className="container condition-inner">
            <div>
              <span className="eyebrow">Een slimme keuze</span>
              <h2>
                Je weet altijd precies <em>wat je krijgt.</em>
              </h2>
              <p>
                Onze bijna nieuwe producten zijn gecontroleerd, schoongemaakt en getest. Zo scoor je
                een goede deal met 12 maanden garantie.
              </p>
              <Link className="button" href="/categorie/alle?cond=used">
                Bekijk bijna nieuw
              </Link>
            </div>
            <div className="condition-cards">
              <div>
                <b>Nieuw</b>
                <p>Ongeopend en in de originele verpakking.</p>
              </div>
              <div>
                <b>Bijna nieuw · A</b>
                <p>Als nieuw, zonder zichtbare gebruikssporen.</p>
              </div>
              <div>
                <b>Bijna nieuw · B</b>
                <p>Werkt perfect, met lichte cosmetische sporen.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
