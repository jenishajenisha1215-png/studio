import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";

export default function Home() {
  return (
    <div className="bg-background">
      <div className="container py-8">
        <div className="bg-card p-6 rounded-lg shadow-sm">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Featured Products</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
