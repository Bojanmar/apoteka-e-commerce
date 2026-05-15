import { Suspense } from "react";
import { SlidersHorizontal } from "lucide-react";
import { FilterSidebar } from "@/components/filter-sidebar";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { MobileFilterDrawer } from "@/components/mobile-filter-drawer";
import { PageShell } from "@/components/page-shell";
import { ProductGrid } from "@/components/product-grid";
import { SearchBar } from "@/components/search-bar";
import { SectionHeading } from "@/components/section-heading";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { products } from "@/data/products";

export default function ProductsPage() {
  return (
    <PageShell>
      <section className="px-4 py-8 md:px-6 md:py-10">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-emerald-950/10 bg-white p-5 md:rounded-[2.5rem] md:p-8">
            <SectionHeading
              eyebrow="Prodavnica"
              title="Proizvodi za zdravlje, negu i porodičnu rutinu."
              description="Filtrirajte brzo, skenirajte lako i dodajte u korpu bez nepotrebnog trenja."
            />
            <div className="mt-6">
              <SearchBar />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <SlidersHorizontal className="h-4 w-4 text-emerald-700" />
              Prikazano {products.length} proizvoda
            </div>
            <div className="flex items-center gap-3">
              <MobileFilterDrawer />
              <Select defaultValue="Preporučeno">
                <SelectTrigger className="w-[190px] rounded-full border-emerald-950/10 bg-white">
                  <SelectValue placeholder="Sortiranje" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Preporučeno">Preporučeno</SelectItem>
                  <SelectItem value="Cena rastuće">Cena rastuće</SelectItem>
                  <SelectItem value="Cena opadajuće">Cena opadajuće</SelectItem>
                  <SelectItem value="Najnovije">Najnovije</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
            <div className="hidden lg:block">
              <FilterSidebar />
            </div>
            <Suspense fallback={<LoadingSkeleton />}>
              <ProductGrid products={products} />
            </Suspense>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
