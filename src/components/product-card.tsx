"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart } from 'lucide-react';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { useCart } from '@/hooks/use-cart';
import { useWishlist } from '@/hooks/use-wishlist';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { toast } = useToast();

  const isProductInWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isProductInWishlist) {
      removeFromWishlist(product.id);
      toast({ title: 'Removed from wishlist' });
    } else {
      addToWishlist(product);
      toast({ title: 'Added to wishlist' });
    }
  };
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast({ title: 'Added to cart!' });
  }

  return (
    <Link href={`/product/${product.id}`} className="group outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg">
      <Card className="h-full flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl border-none shadow-none hover:shadow-none">
        <CardHeader className="p-0 relative bg-gray-100 rounded-lg flex items-center justify-center aspect-square">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={200}
            height={200}
            className="object-contain transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={product.imageHint}
          />
        </CardHeader>
        <CardContent className="pt-4 flex-1 px-1">
          <CardTitle className="text-base font-normal leading-tight mt-1 group-hover:text-accent-foreground transition-colors">{product.name}</CardTitle>
          <p className="text-lg font-bold mt-1">${product.price.toFixed(2)}</p>
        </CardContent>
        <CardFooter className="px-1">
          <Button onClick={handleAddToCart} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-lg">
            Add to Cart
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
