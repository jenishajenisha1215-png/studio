
"use client";

import Link from 'next/link';
import { ShoppingCart, Menu, Search, Heart, User, Waves } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/use-cart';
import { CartSheet } from './cart-sheet';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { useWishlist } from '@/hooks/use-wishlist';
import { useSearch } from '@/hooks/use-search';

export function SiteHeader() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { searchQuery, setSearchQuery } = useSearch();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/admin', label: 'Admin' },
    { href: '/wishlist', label: 'Wishlist' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background shadow-sm">
      <div className="container flex h-16 items-center gap-4">
        {/* Mobile Menu */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Navigation</SheetTitle>
                </SheetHeader>
                <div className="py-8">
                    <Link href="/" className="flex items-center gap-2 mb-8">
                        <Waves className="h-7 w-7 text-primary" />
                        <span className="font-bold text-2xl text-primary">DobbyShop</span>
                    </Link>
                    <nav className="flex flex-col gap-4 text-lg">
                        {[...navLinks, {href: '/cart', label: 'Cart'}].map(link => (
                            <Link key={link.href} href={link.href} className="hover:text-primary transition-colors p-2 rounded-md">
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </SheetContent>
          </Sheet>
        </div>
        
        {/* Desktop Logo */}
        <Link href="/" className="hidden lg:flex items-center gap-2">
            <Waves className="h-7 w-7 text-primary" />
            <span className="font-bold text-2xl text-primary">DobbyShop</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-2 text-sm font-medium ml-6">
            {navLinks.map(link => (
                 <Link key={link.href} href={link.href} className="p-2 rounded-md transition-colors text-muted-foreground hover:text-foreground">
                    {link.label}
                </Link>
            ))}
        </nav>

        {/* Search Bar */}
        <div className="flex-1 flex items-center justify-center px-4 lg:px-8">
            <div className="w-full max-w-lg relative">
                <Input 
                  placeholder="Search DobbyShop..." 
                  className="bg-muted border-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-full pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <Search className="h-5 w-5" />
                </div>
            </div>
        </div>
        
        {/* Right side icons */}
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/login">
                    <User className="h-6 w-6" />
                    <span className="sr-only">Login</span>
                </Link>
            </Button>
            
             <Button variant="ghost" size="icon" className="relative" asChild>
                <Link href="/wishlist">
                    <Heart className="h-6 w-6" />
                    <span className="sr-only">Wishlist</span>
                    {wishlistCount > 0 && (
                        <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0 text-xs">
                            {wishlistCount}
                        </Badge>
                    )}
                </Link>
            </Button>

            <CartSheet>
                <Button variant="ghost" size="icon" className="relative">
                    <ShoppingCart className="h-6 w-6" />
                    <span className="sr-only">Cart</span>
                    {cartCount > 0 && (
                        <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0 text-xs">{cartCount}</Badge>
                    )}
                </Button>
            </CartSheet>
        </div>
      </div>
    </header>
  );
}
