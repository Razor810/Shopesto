import { CartItem } from '@/components/cart-provider';
import { conditionLabels, findProduct } from './store';
export type OrderLine = { name: string; condition: string; qty: number; total: number };
export type DemoOrder = {
  nr: string;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingLabel: string;
  name: string;
  pickupPoint?: string;
  pickupPointMapUrl?: string;
};
export function getLines(items: CartItem[]) {
  return items.flatMap((item) => {
    const product = findProduct(item.id),
      offer = product?.offers[item.condition];
    return product && offer
      ? [
          {
            ...item,
            product,
            price: offer.price,
            total: offer.price * item.qty,
            label: conditionLabels[item.condition],
          },
        ]
      : [];
  });
}
export function totals(items: CartItem[], code: boolean, shipping = 'std') {
  const subtotal = getLines(items).reduce((n, x) => n + x.total, 0);
  const discount = code ? Math.round(subtotal * 10) / 100 : 0;
  const shippingCost = shipping === 'eve' ? 2.95 : shipping === 'pick' || subtotal >= 25 ? 0 : 4.95;
  return {
    subtotal,
    discount,
    shippingCost,
    total: Math.round((subtotal - discount + shippingCost) * 100) / 100,
  };
}
