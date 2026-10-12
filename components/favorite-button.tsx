'use client';

import { useFavorites } from './favorites-provider';

export function FavoriteButton({
  id,
  name,
  className = '',
}: {
  id: string;
  name: string;
  className?: string;
}) {
  const { ids, ready, toggle } = useFavorites();
  const active = ids.includes(id);

  return (
    <button
      type="button"
      className={`favorite-button${active ? ' is-active' : ''}${className ? ` ${className}` : ''}`}
      aria-label={`${active ? 'Verwijder' : 'Bewaar'} ${name} ${active ? 'uit' : 'in'} favorieten`}
      aria-pressed={active}
      disabled={!ready}
      onClick={() => toggle(id)}
      title={active ? 'Verwijder uit favorieten' : 'Bewaar als favoriet'}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.8 4.9a5.5 5.5 0 0 0-7.8 0L12 6l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.3a5.5 5.5 0 0 0 0-7.8Z" />
      </svg>
    </button>
  );
}
