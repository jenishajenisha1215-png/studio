"use client";

import { useWishlist } from "@/hooks/use-wishlist";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { HeartCrack } from "lucide-react";
import Link from "next/link";

export function WishlistItems() {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center h-[400px]">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
          <HeartCrack className="h-10 w-10 text-muted-foreground" />
        </div>
        <h2 className="mt-6 text-xl font-semibold">Your wishlist is empty</h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Looks like you haven't added anything yet. <br />
          Start browsing to find products you love.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Browse Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {wishlistItems.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
