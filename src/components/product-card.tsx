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
import { useToast } from '@/components/ui/use-toast';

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
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0 relative">
          <div className="aspect-square w-full relative">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              data-ai-hint={product.imageHint}
            />
          </div>
          <Button
            size="icon"
            variant="secondary"
            className={cn("absolute top-3 right-3 rounded-full h-9 w-9 bg-background/70 hover:bg-background", 
              isProductInWishlist ? "text-destructive hover:bg-destructive/10" : "text-foreground"
            )}
            onClick={handleWishlistToggle}
          >
            <Heart className={cn("h-5 w-5", isProductInWishlist && "fill-current")} />
            <span className="sr-only">Add to wishlist</span>
          </Button>
        </CardHeader>
        <CardContent className="pt-4 flex-1">
          <p className="text-sm text-muted-foreground">{product.category}</p>
          <CardTitle className="text-lg font-medium leading-tight mt-1 group-hover:text-primary transition-colors">{product.name}</CardTitle>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
          <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
          <Button onClick={handleAddToCart} variant="outline" className="hover:bg-primary hover:text-primary-foreground border-primary text-primary">
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
