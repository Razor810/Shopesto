'use client';

import { useEffect, useRef, useState } from 'react';

export type SortValue = 'pop' | 'disc' | 'low' | 'high' | 'highreview' | 'lowreview';

const options: { value: SortValue; label: string }[] = [
  { value: 'pop', label: 'Populariteit' },
  { value: 'disc', label: 'Hoogste korting' },
  { value: 'low', label: 'Laagste prijs' },
  { value: 'high', label: 'Hoogste prijs' },
  { value: 'highreview', label: 'Hoogste beoordeling' },
  { value: 'lowreview', label: 'Laagste beoordeling' },
];

export function SortDropdown({
  value,
  onChange,
}: {
  value: SortValue;
  onChange: (value: SortValue) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedIndex = options.findIndex((option) => option.value === value);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  const openAt = (index: number) => {
    setOpen(true);
    requestAnimationFrame(() => optionRefs.current[index]?.focus());
  };
  const choose = (next: SortValue) => {
    onChange(next);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="sort-control">
      <span>Sorteer op</span>
      <div className="sort-dropdown" ref={rootRef}>
        <button
          type="button"
          className="sort-trigger"
          ref={triggerRef}
          aria-label={`Sorteer op: ${options[selectedIndex].label}`}
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              openAt(
                event.key === 'ArrowDown'
                  ? selectedIndex
                  : (selectedIndex + options.length - 1) % options.length,
              );
            }
            if (event.key === 'Escape') setOpen(false);
          }}
        >
          <span>{options[selectedIndex].label}</span>
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {open && (
          <div className="sort-menu" role="menu" aria-label="Sorteer op">
            {options.map((option, index) => (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={option.value === value}
                className={option.value === value ? 'sort-option is-selected' : 'sort-option'}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                onClick={() => choose(option.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    event.preventDefault();
                    setOpen(false);
                    triggerRef.current?.focus();
                  } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
                    event.preventDefault();
                    const next =
                      event.key === 'Home'
                        ? 0
                        : event.key === 'End'
                          ? options.length - 1
                          : event.key === 'ArrowDown'
                            ? (index + 1) % options.length
                            : (index + options.length - 1) % options.length;
                    optionRefs.current[next]?.focus();
                  }
                }}
              >
                <span>{option.label}</span>
                <span className="sort-check" aria-hidden="true">
                  {option.value === value ? '✓' : ''}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
