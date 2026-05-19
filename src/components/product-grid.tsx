import type { Product } from "@/types";
import { ProductCard } from "@/components/product-card";
import { EmptyState } from "@/components/empty-state";

export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) {
    return (
      <EmptyState
        title="Nema proizvoda za izabrane filtere"
        description="Promenite kategoriju, obrišite filtere ili pokušajte sa širim pojmom pretrage."
        cta="Prikaži sve proizvode"
        href="/proizvodi"
      />
    );
  }

  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} variant="listing" />
      ))}
    </div>
  );
}
