"use client";

import Link from 'next/link';
import { ShoppingCart, Heart, User, Search, Menu, Package, MapPin } from 'lucide-react';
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
    <header className="sticky top-0 z-50 w-full border-b bg-primary text-primary-foreground">
      <div className="container flex h-16 items-center gap-4">
        {/* Mobile Menu & Logo */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-background text-foreground">
                <div className="py-8">
                    <Link href="/" className="flex items-center gap-2 mb-8">
                        <span className="font-bold text-2xl text-primary">ShopWave</span>
                    </Link>
                    <nav className="flex flex-col gap-4 text-lg">
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                        <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
                        <Link href="/admin" className="hover:text-primary transition-colors">Admin</Link>
                        <Link href="/cart" className="hover:text-primary transition-colors">Cart</Link>
                        <Link href="/wishlist" className="hover:text-primary transition-colors">Wishlist</Link>
                    </nav>
                </div>
            </SheetContent>
          </Sheet>
        </div>
        
        {/* Desktop Logo */}
        <Link href="/" className="hidden lg:flex items-center gap-2 p-2 rounded-md transition-colors hover:bg-primary/80">
            <span className="font-bold text-2xl">ShopWave</span>
        </Link>
        
        <nav className="hidden lg:flex items-center gap-2 text-sm font-medium">
            <Link href="/about" className="p-2 rounded-md transition-colors hover:bg-primary/80">About Us</Link>
            <Link href="/admin" className="p-2 rounded-md transition-colors hover:bg-primary/80">Admin</Link>
        </nav>

        {/* Deliver to */}
        <div className="hidden sm:flex items-center gap-2 p-2 rounded-md cursor-pointer transition-colors hover:bg-primary/80">
            <MapPin className="h-5 w-5"/>
            <div className='flex flex-col -space-y-1'>
                <span className='text-xs text-stone-300'>Deliver to</span>
                <span className='text-sm font-bold'>New York</span>
            </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 flex items-center">
            <div className="w-full relative">
                <Input placeholder="Search ShopWave..." className="bg-white text-black rounded-r-none focus:ring-accent focus:ring-2 focus:ring-offset-0" />
                <Button type="submit" size="icon" className="absolute right-0 top-0 rounded-l-none bg-accent hover:bg-accent/90">
                    <Search className="h-5 w-5 text-accent-foreground" />
                </Button>
            </div>
        </div>
        
        {/* Right side icons */}
        <div className="flex items-center gap-2">
            <Link href="/login" className="hidden md:flex flex-col -space-y-1 p-2 rounded-md transition-colors hover:bg-primary/80">
                <span className='text-xs'>Hello, sign in</span>
                <span className='font-bold text-sm'>Account & Lists</span>
            </Link>
            
             <Link href="/wishlist" className="hidden md:flex flex-col -space-y-1 p-2 rounded-md transition-colors hover:bg-primary/80">
                <span className='text-xs'>Returns</span>
                <span className='font-bold text-sm'>& Orders</span>
            </Link>

            <CartSheet>
                <Button variant="ghost" className="flex items-end gap-1 p-2 rounded-md relative">
                    <ShoppingCart className="h-7 w-7" />
                    <span className="hidden lg:block font-bold text-sm">Cart</span>
                    {cartCount > 0 && (
                        <Badge variant="destructive" className="absolute top-0 right-1 lg:left-5 h-5 w-5 justify-center p-0 text-sm bg-accent text-accent-foreground">{cartCount}</Badge>
                    )}
                </Button>
            </CartSheet>
        </div>
      </div>
    </header>
  );
}
