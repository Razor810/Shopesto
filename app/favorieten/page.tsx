'use client';

import Link from 'next/link';
import { Footer, Header } from '@/components/site';
import { ProductCard } from '@/components/product-card';
import { useFavorites } from '@/components/favorites-provider';
import { products } from '@/lib/store';

export default function FavoritesPage() {
  const { ids, ready } = useFavorites();
  const favorites = products.filter((product) => ids.includes(product.id));

  return (
    <>
      <Header />
      <main className="container favorites-main">
        <div className="breadcrumbs">
          <Link href="/">Home</Link> / Favorieten
        </div>
        <h1>Mijn favorieten</h1>
        <p className="muted">
          Bewaar producten die je later nog eens wilt bekijken. Je lijst staat alleen in deze
          browser.
        </p>
        {!ready ? (
          <div className="empty">Favorieten laden…</div>
        ) : favorites.length === 0 ? (
          <div className="empty">
            <h2>Je hebt nog geen favorieten</h2>
            <p>Tik op het hartje bij een product om het hier te bewaren.</p>
            <Link href="/categorie/alle" className="button">
              Bekijk alle deals
            </Link>
          </div>
        ) : (
          <div className="product-grid favorites-grid">
            {favorites.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
