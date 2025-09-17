"use client";

import Link from 'next/link';
import { ShoppingCart, Heart, User, Search, Waves, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/use-cart';
import { useWishlist } from '@/hooks/use-wishlist';
import { CartSheet } from './cart-sheet';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

export function SiteHeader() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="flex items-center gap-2">
            <Waves className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">ShopWave</span>
          </Link>
        </div>

        <div className="md:hidden mr-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <div className="py-8">
                    <Link href="/" className="flex items-center gap-2 mb-8">
                        <Waves className="h-6 w-6 text-primary" />
                        <span className="font-bold text-lg">ShopWave</span>
                    </Link>
                    <nav className="flex flex-col gap-4 text-lg">
                        <Link href="/">Home</Link>
                        <Link href="/admin">Admin</Link>
                        <Link href="/cart">Cart</Link>
                        <Link href="/wishlist">Wishlist</Link>
                    </nav>
                </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-end md:justify-center gap-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search products..." className="pl-10" />
          </div>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <Button asChild variant="ghost" size="icon" className="relative">
            <Link href="/wishlist">
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <Badge variant="destructive" className="absolute -top-1 -right-1 h-4 w-4 justify-center p-0 text-xs">{wishlistCount}</Badge>
              )}
              <span className="sr-only">Wishlist</span>
            </Link>
          </Button>
          
          <CartSheet>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge variant="destructive" className="absolute -top-1 -right-1 h-4 w-4 justify-center p-0 text-xs">{cartCount}</Badge>
              )}
              <span className="sr-only">Shopping Cart</span>
            </Button>
          </CartSheet>

          <Button asChild variant="ghost" size="icon">
            <Link href="/login">
              <User className="h-5 w-5" />
              <span className="sr-only">User Profile</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
