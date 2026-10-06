import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      { pathname: '/products/**', search: '' },
      { pathname: '/products/**', search: '?v=2' },
    ],
  },
};

export default nextConfig;
