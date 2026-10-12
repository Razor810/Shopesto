'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { categories, categoryHref } from '@/lib/store';
import { company } from '@/lib/company';
import { useCart } from './cart-provider';
import { useFavorites } from './favorites-provider';
export function Header({ compact = false }: { compact?: boolean }) {
  const { count } = useCart();
  const { ids } = useFavorites();
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const search = (e: FormEvent) => {
    e.preventDefault();
    router.push(`/categorie/alle?zoek=${encodeURIComponent(query.trim())}`);
  };
  return (
    <>
      <div className="announcement">
        <span>Gratis verzending vanaf €25</span>
        <span>•</span>
        <span>30 dagen bedenktijd</span>
        <span>•</span>
        <span>12 maanden garantie, ook op bijna nieuw</span>
      </div>
      <header className="site-header">
        <div className="header-main container">
          <Link href="/" className="brand">
            <span className="brand-mark">S</span>Shopesto
          </Link>
          {!compact && (
            <form className="search" onSubmit={search}>
              <input
                aria-label="Zoek producten"
                placeholder="Zoek producten"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button>Zoeken</button>
            </form>
          )}
          {!compact && (
            <button
              type="button"
              className="mobile-menu-button"
              aria-label={menuOpen ? 'Sluit menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="shopesto-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
            </button>
          )}
          <div className="header-actions">
            <Link
              className="favorites-link"
              href="/favorieten"
              aria-label={`Favorieten, ${ids.length} producten`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.9a5.5 5.5 0 0 0-7.8 0L12 6l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.3a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
              <span className="favorites-label">Favorieten</span>
              <b>{ids.length}</b>
            </Link>
            <Link
              className="cart-link"
              href="/winkelmand"
              aria-label={`Winkelmand, ${count} producten`}
            >
              <svg
                className="cart-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 4h2l2.1 10.2a2 2 0 0 0 2 1.6h9.4a2 2 0 0 0 2-1.6L22 7H6" />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
              <span className="cart-label">Winkelmand</span>
              <b>{count}</b>
            </Link>
          </div>
        </div>
        {!compact && (
          <nav id="shopesto-nav" className={`category-nav container${menuOpen ? ' is-open' : ''}`}>
            <Link href="/#deals" onClick={() => setMenuOpen(false)}>
              Dagdeals
            </Link>
            {categories.map((c) => (
              <Link key={c} href={categoryHref(c)} onClick={() => setMenuOpen(false)}>
                {c}
              </Link>
            ))}
            <Link href="/categorie/alle?cond=used" onClick={() => setMenuOpen(false)}>
              Bijna nieuw
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link href="/" className="brand">
            <span className="brand-mark">S</span>Shopesto
          </Link>
          <p>Mooie producten voor een dealtje. Nieuw of bijna nieuw.</p>
        </div>
        <div>
          <b>Shop</b>
          <Link href="/categorie/alle">Alle deals</Link>
          <Link href="/categorie/alle?cond=new">Nieuw</Link>
          <Link href="/categorie/alle?cond=used">Bijna nieuw</Link>
        </div>
        <div>
          <b>Klantenservice</b>
          <Link href="/klantenservice#contact">Contact</Link>
          <Link href="/klantenservice#verzending">Verzending</Link>
          <Link href="/klantenservice#retourneren">Retourneren</Link>
        </div>
        <div className="footer-company">
          <b>Bedrijfsgegevens</b>
          <span>{company.name}</span>
          <address>
            {company.street}
            <br />
            {company.postalCode} {company.city}
            <br />
            {company.country}
          </address>
          <span>KvK: {company.kvk}</span>
          <span>Btw-id: {company.vat}</span>
          <a href={`mailto:${company.email}`}>E-mail: {company.email}</a>
        </div>
      </div>
      <div className="container footer-bottom">© 2026 Shopesto · Demo webshop</div>
    </footer>
  );
}
