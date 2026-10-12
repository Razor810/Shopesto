import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { CartProvider } from '@/components/cart-provider';
import { FavoritesProvider } from '@/components/favorites-provider';
import './globals.css';
import './favorites.css';
import './pickup-confirmation.css';
import './product-backgrounds.css';
const geist = localFont({
  src: './fonts/geist-latin.woff2',
  variable: '--font-geist',
  display: 'swap',
});
const mono = localFont({
  src: './fonts/geist-mono-latin.woff2',
  variable: '--font-mono',
  display: 'swap',
});
export const metadata: Metadata = {
  title: 'Shopesto · Elke dag een dealtje',
  description: 'Demo webshop met nieuwe en bijna nieuwe deals. Betalen is niet mogelijk.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className={`${geist.variable} ${mono.variable}`}>
        <CartProvider>
          <FavoritesProvider>{children}</FavoritesProvider>
        </CartProvider>
      </body>
    </html>
  );
}
