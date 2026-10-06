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
  const search = (params.get('zoek') || '').toLocaleLowerCase('nl');
  const list = useMemo(
    () =>
      products
        .flatMap((p) => {
          if (category !== 'Alle' && p.cat !== category) return [];
          if (search && !`${p.name} ${p.cat} ${p.sub}`.toLocaleLowerCase('nl').includes(search))
            return [];
          const available = (Object.keys(p.offers) as Condition[]).filter(
            (c) => !conditions.length || conditions.includes(c),
          );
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
    [category, conditions, sort, search],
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
        <div className="catalog-layout">
          <aside className="filters">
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
            <div className="info-box">
              <b>Wat is bijna nieuw?</b>
              <p>
                Gecontroleerde retouren en showmodellen. Getest, schoongemaakt en met 12 maanden
                garantie.
              </p>
            </div>
          </aside>
          <div className="catalog-results">
            {(category !== 'Alle' || conditions.length > 0) && (
              <div className="chips">
                {category !== 'Alle' && (
                  <button onClick={() => setCategory('Alle')}>{category} ×</button>
                )}
                {conditions.map((c) => (
                  <button onClick={() => toggle(c)} key={c}>
                    {conditionLabels[c]} ×
                  </button>
                ))}
                <button
                  className="clear"
                  onClick={() => {
                    setCategory('Alle');
                    setConditions([]);
                  }}
                >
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
                <button
                  className="button"
                  onClick={() => {
                    setCategory('Alle');
                    setConditions([]);
                  }}
                >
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
