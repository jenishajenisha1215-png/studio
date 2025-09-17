
"use client";

import { useMemo } from "react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { useSearch } from "@/hooks/use-search";
import { Search } from "lucide-react";

export default function Home() {
  const { searchQuery } = useSearch();

  const filteredProducts = useMemo(() => {
    if (!searchQuery) {
      return products;
    }
    return products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="bg-background">
      <div className="container py-8">
        <div className="bg-card p-6 rounded-lg shadow-sm">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
            {searchQuery ? 'Search Results' : 'Featured Products'}
          </h1>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center h-[400px]">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                  <Search className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="mt-6 text-xl font-semibold">No products found</h2>
              <p className="mt-2 text-center text-sm text-muted-foreground">
                  Your search for "{searchQuery}" did not match any products.
              </p>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
