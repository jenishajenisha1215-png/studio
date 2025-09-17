
"use client";

import type { ReactNode } from 'react';
import { CartProvider } from '@/hooks/use-cart';
import { WishlistProvider } from '@/hooks/use-wishlist';
import { SearchProvider } from '@/hooks/use-search';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SearchProvider>
      <CartProvider>
        <WishlistProvider>
          {children}
        </WishlistProvider>
      </CartProvider>
    </SearchProvider>
  );
}
