
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { useCart } from '@/hooks/use-cart';
import { useWishlist } from '@/hooks/use-wishlist';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { StarRating } from './ui/star-rating';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { toast } = useToast();

  const isProductInWishlist = isInWishlist(product.id);

  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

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
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0 relative bg-gray-100 rounded-t-lg flex items-center justify-center aspect-square overflow-hidden">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={200}
            height={200}
            className="object-contain transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={product.imageHint}
          />
           <Button
            size="icon"
            variant="ghost"
            className="absolute top-2 right-2 rounded-full h-9 w-9 bg-white/80 backdrop-blur-sm hover:bg-white"
            onClick={handleWishlistToggle}
            aria-label="Toggle Wishlist"
          >
            <Heart className={cn("h-5 w-5 text-gray-500", isProductInWishlist && 'fill-red-500 text-red-500')} />
          </Button>
        </CardHeader>
        <CardContent className="pt-4 flex-1 px-4">
          <CardTitle className="text-lg font-medium leading-snug mt-1 group-hover:text-primary transition-colors">{product.name}</CardTitle>
          <div className="flex items-center gap-2 mt-2">
            {averageRating > 0 && (
              <>
                <StarRating rating={averageRating} size={16} />
                <span className="text-xs text-muted-foreground">({product.reviews.length})</span>
              </>
            )}
          </div>
          <p className="text-lg font-bold mt-1">${product.price.toFixed(2)}</p>
        </CardContent>
        <CardFooter className="px-4 pb-4">
          <Button onClick={handleAddToCart} className="w-full">
            Add to Cart
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
