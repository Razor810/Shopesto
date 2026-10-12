import raw from '../data/products.json';

export type Condition = 'new' | 'A' | 'B';
export type Product = {
  id: string;
  name: string;
  cat: string;
  sub: string;
  old: number;
  rating: string;
  reviews: number;
  sold: number;
  primary: Condition;
  offers: Partial<Record<Condition, { price: number; stock: number }>>;
  desc: string;
  specs: [string, string][];
};
export const products = raw as Product[];
export const categories = [
  'Elektronica',
  'Huishouden',
  'Keuken',
  'Verzorging',
  'Tuin & klussen',
  'Sport',
  'Speelgoed',
];
export const conditionLabels: Record<Condition, string> = {
  new: 'Nieuw',
  A: 'Bijna nieuw · A',
  B: 'Bijna nieuw · B',
};
export const conditionDetails: Record<Condition, string> = {
  new: 'Ongeopend, in de originele verpakking.',
  A: 'Verpakking geopend, ongebruikt of nauwelijks gebruikt. Geen zichtbare sporen.',
  B: 'Werkt perfect. Kleine cosmetische sporen.',
};
export const euros = (n: number) =>
  new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: n % 1 ? 2 : 0,
  }).format(n);
export const discount = (price: number, old: number) => Math.round((1 - price / old) * 100);
export const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/ & /g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const categoryHref = (name: string) => `/categorie/${slug(name)}`;
export const findCategory = (value: string) => categories.find((c) => slug(c) === value);
export const findProduct = (id: string) => products.find((p) => p.id === id);
