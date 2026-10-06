'use client';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { categories, Condition, conditionLabels, findCategory, products } from '@/lib/store';
import { Header, Footer } from './site';
import { ProductCard } from './product-card';
import { SortDropdown, SortValue } from './sort-dropdown';
export function Catalog({ slug }: { slug: string }) {
  const params = useSearchParams();
  const initialCat = findCategory(slug) || 'Alle';
  const [category, setCategory] = useState(initialCat);
  const [conditions, setConditions] = useState<Condition[]>(
    params.get('cond') === 'used' ? ['A', 'B'] : params.get('cond') === 'new' ? ['new'] : [],
  );
  const [sort, setSort] = useState<SortValue>('pop');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [inStock, setInStock] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const priceRangeInvalid =
    minPrice !== '' && maxPrice !== '' && Number(minPrice) > Number(maxPrice);
  const hasFilters =
    category !== 'Alle' ||
    conditions.length > 0 ||
    minPrice !== '' ||
    maxPrice !== '' ||
    minRating > 0 ||
    inStock;
  const resetFilters = () => {
    setCategory('Alle');
    setConditions([]);
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
    setInStock(false);
  };
  const search = (params.get('zoek') || '').toLocaleLowerCase('nl');
  const list = useMemo(
    () =>
      products
        .flatMap((p) => {
          if (category !== 'Alle' && p.cat !== category) return [];
          if (priceRangeInvalid || Number(p.rating.replace(',', '.')) < minRating) return [];
          if (search && !`${p.name} ${p.cat} ${p.sub}`.toLocaleLowerCase('nl').includes(search))
            return [];
          const available = (Object.keys(p.offers) as Condition[]).filter((c) => {
            const offer = p.offers[c]!;
            return (
              (!conditions.length || conditions.includes(c)) &&
              (minPrice === '' || offer.price >= Number(minPrice)) &&
              (maxPrice === '' || offer.price <= Number(maxPrice)) &&
              (!inStock || offer.stock > 0)
            );
          });
          if (!available.length) return [];
          const c = available.includes(p.primary) ? p.primary : available[0];
          return [{ product: p, condition: c }];
        })
        .sort((a, b) =>
          sort === 'low'
            ? a.product.offers[a.condition]!.price - b.product.offers[b.condition]!.price
            : sort === 'high'
              ? b.product.offers[b.condition]!.price - a.product.offers[a.condition]!.price
              : sort === 'disc'
                ? 1 -
                  b.product.offers[b.condition]!.price / b.product.old -
                  (1 - a.product.offers[a.condition]!.price / a.product.old)
                : sort === 'highreview'
                  ? Number(b.product.rating.replace(',', '.')) -
                    Number(a.product.rating.replace(',', '.'))
                  : sort === 'lowreview'
                    ? Number(a.product.rating.replace(',', '.')) -
                      Number(b.product.rating.replace(',', '.'))
                    : b.product.sold - a.product.sold,
        ),
    [category, conditions, sort, search, minPrice, maxPrice, minRating, inStock, priceRangeInvalid],
  );
  const toggle = (c: Condition) =>
    setConditions((old) => (old.includes(c) ? old.filter((x) => x !== c) : [...old, c]));
  const title = search
    ? `Zoekresultaten voor “${params.get('zoek')}”`
    : category !== 'Alle'
      ? category
      : conditions.length === 2 && !conditions.includes('new')
        ? 'Bijna nieuw'
        : 'Alle deals';
  return (
    <>
      <Header />
      <main className="container catalog-main">
        <div className="breadcrumbs">
          <Link href="/">Home</Link> / Deals / {title}
        </div>
        <div className="catalog-title">
          <div>
            <h1>{title}</h1>
            <span className="muted">{list.length} producten gevonden</span>
          </div>
          <SortDropdown value={sort} onChange={setSort} />
        </div>
        <button
          className="filter-toggle outline-button"
          aria-expanded={filtersOpen}
          aria-controls="catalog-filters"
          onClick={() => setFiltersOpen((open) => !open)}
        >
          {filtersOpen ? 'Sluit filters' : 'Filters bekijken'}
          {hasFilters ? ' · actief' : ''}
        </button>
        <div className="catalog-layout">
          <aside id="catalog-filters" className={`filters${filtersOpen ? ' is-open' : ''}`}>
            <div>
              <h3>Verkrijgbaar als</h3>
              {(['new', 'A', 'B'] as Condition[]).map((c) => (
                <label className="filter-check" key={c}>
                  <input
                    type="checkbox"
                    checked={conditions.includes(c)}
                    onChange={() => toggle(c)}
                  />
                  <span>{conditionLabels[c]}</span>
                  <small>
                    {
                      products.filter(
                        (p) =>
                          (category === 'Alle' || p.cat === category) &&
                          (search === '' ||
                            [p.name, p.cat, p.sub]
                              .join(' ')
                              .toLocaleLowerCase('nl')
                              .includes(search)) &&
                          p.offers[c],
                      ).length
                    }
                  </small>
                </label>
              ))}
              <p className="filter-note">
                Eén product kan in meerdere condities verkrijgbaar zijn. De aantallen tellen daarom
                niet bij elkaar op.
              </p>
            </div>
            <div>
              <h3>Categorie</h3>
              {['Alle', ...categories].map((c) => (
                <button
                  className={category === c ? 'filter-category active' : 'filter-category'}
                  key={c}
                  onClick={() => setCategory(c)}
                >
                  {c === 'Alle' ? 'Alle categorieën' : c}
                  <small>
                    {c === 'Alle' ? products.length : products.filter((p) => p.cat === c).length}
                  </small>
                </button>
              ))}
            </div>
            <div>
              <h3>Prijs</h3>
              <div className="price-filter">
                <label>
                  Vanaf (€)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    placeholder="0"
                    value={minPrice}
                    onChange={(event) => setMinPrice(event.target.value)}
                  />
                </label>
                <label>
                  Tot (€)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    placeholder="Geen maximum"
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(event.target.value)}
                  />
                </label>
              </div>
              {priceRangeInvalid && (
                <p className="filter-error" role="status">
                  De maximumprijs moet minimaal gelijk zijn aan de minimumprijs.
                </p>
              )}
              <p className="filter-note">De prijs geldt voor de getoonde conditie.</p>
            </div>
            <div>
              <h3>Beoordeling</h3>
              {[0, 4, 4.5].map((rating) => (
                <label className="filter-check" key={rating}>
                  <input
                    type="radio"
                    name="min-rating"
                    checked={minRating === rating}
                    onChange={() => setMinRating(rating)}
                  />
                  <span>
                    {rating === 0
                      ? 'Alle beoordelingen'
                      : `${String(rating).replace('.', ',')} sterren en hoger`}
                  </span>
                </label>
              ))}
            </div>
            <div>
              <h3>Beschikbaarheid</h3>
              <label className="filter-check">
                <input
                  type="checkbox"
                  checked={inStock}
                  onChange={(event) => setInStock(event.target.checked)}
                />
                <span>Alleen op voorraad</span>
              </label>
            </div>
            <div className="info-box">
              <b>Wat is bijna nieuw?</b>
              <p>
                Gecontroleerde retouren en showmodellen. Getest, schoongemaakt en met 12 maanden
                garantie.
              </p>
            </div>
          </aside>
          <div className="catalog-results">
            {hasFilters && (
              <div className="chips">
                {category !== 'Alle' && (
                  <button onClick={() => setCategory('Alle')}>{category} ×</button>
                )}
                {conditions.map((c) => (
                  <button onClick={() => toggle(c)} key={c}>
                    {conditionLabels[c]} ×
                  </button>
                ))}
                {minPrice !== '' && (
                  <button onClick={() => setMinPrice('')}>Vanaf € {minPrice} ×</button>
                )}
                {maxPrice !== '' && (
                  <button onClick={() => setMaxPrice('')}>Tot € {maxPrice} ×</button>
                )}
                {minRating > 0 && (
                  <button onClick={() => setMinRating(0)}>
                    {String(minRating).replace('.', ',')} sterren en hoger ×
                  </button>
                )}
                {inStock && <button onClick={() => setInStock(false)}>Op voorraad ×</button>}
                <button className="clear" onClick={resetFilters}>
                  Wis alles
                </button>
              </div>
            )}
            {list.length ? (
              <div className="product-grid">
                {list.map((x) => (
                  <ProductCard key={x.product.id} product={x.product} condition={x.condition} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <h2>Geen deals gevonden</h2>
                <p>Pas je filters aan of bekijk alle deals.</p>
                <button className="button" onClick={resetFilters}>
                  Wis filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
