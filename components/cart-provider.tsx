'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Condition, findProduct } from '@/lib/store';

export type CartItem = { id: string; condition: Condition; qty: number };
type CartContextValue = {
  items: CartItem[];
  ready: boolean;
  code: boolean;
  count: number;
  add: (id: string, condition: Condition, qty?: number) => void;
  setQty: (id: string, condition: Condition, qty: number) => void;
  clear: () => void;
  setCode: (value: boolean) => void;
};
const CartContext = createContext<CartContextValue | null>(null);
const key = 'shopesto-cart';
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [code, setCodeState] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const value = JSON.parse(localStorage.getItem(key) || '[]');
        if (Array.isArray(value))
          setItems(
            value
              .filter(
                (x: CartItem) =>
                  x &&
                  findProduct(x.id)?.offers[x.condition] &&
                  Number.isInteger(x.qty) &&
                  x.qty > 0,
              )
              .map((x: CartItem) => ({
                ...x,
                qty: Math.min(x.qty, findProduct(x.id)!.offers[x.condition]!.stock),
              })),
          );
        setCodeState(localStorage.getItem('shopesto-code') === 'DEAL10');
      } catch {}
      setReady(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(key, JSON.stringify(items));
  }, [items, ready]);
  const add = useCallback((id: string, condition: Condition, qty = 1) => {
    const stock = findProduct(id)?.offers[condition]?.stock || 0;
    if (!stock) return;
    setItems((old) => {
      const hit = old.find((x) => x.id === id && x.condition === condition);
      return hit
        ? old.map((x) => (x === hit ? { ...x, qty: Math.min(stock, x.qty + qty) } : x))
        : [...old, { id, condition, qty: Math.min(stock, qty) }];
    });
  }, []);
  const setQty = useCallback(
    (id: string, condition: Condition, qty: number) =>
      setItems((old) =>
        old
          .map((x) =>
            x.id === id && x.condition === condition
              ? { ...x, qty: Math.min(findProduct(id)?.offers[condition]?.stock || 0, qty) }
              : x,
          )
          .filter((x) => x.qty > 0),
      ),
    [],
  );
  const clear = useCallback(() => setItems([]), []);
  const setCode = useCallback((value: boolean) => {
    setCodeState(value);
    if (value) localStorage.setItem('shopesto-code', 'DEAL10');
    else localStorage.removeItem('shopesto-code');
  }, []);
  const context = useMemo(
    () => ({
      items,
      ready,
      code,
      count: items.reduce((n, x) => n + x.qty, 0),
      add,
      setQty,
      clear,
      setCode,
    }),
    [items, ready, code, add, setQty, clear, setCode],
  );
  return <CartContext.Provider value={context}>{children}</CartContext.Provider>;
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('CartProvider ontbreekt');
  return value;
}
