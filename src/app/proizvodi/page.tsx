import { Suspense } from "react";
import { SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { FilterSidebar } from "@/components/filter-sidebar";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { MobileFilterDrawer } from "@/components/mobile-filter-drawer";
import { PageShell } from "@/components/page-shell";
import { ProductGrid } from "@/components/product-grid";
import { SearchBar } from "@/components/search-bar";
import { SectionHeading } from "@/components/section-heading";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const navigableCategories = categories.filter((category) => category.name !== "AKCIJE");

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const pillFilters = [
  { label: "Svi proizvodi", href: "/proizvodi", key: "all" },
  { label: "Akcije", href: "/proizvodi?filter=akcija", key: "akcija" },
  ...navigableCategories.map((category) => ({
    label: toTitleCase(category.name),
    href: `/proizvodi?category=${encodeURIComponent(category.name)}`,
    key: category.name,
  })),
];

type ProductsPageProps = {
  searchParams?: Promise<{ filter?: string; category?: string; subcategory?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const activeFilter = params?.filter;
  const activeCategory = params?.category;
  const activeSubcategory = params?.subcategory;
  const filteredProducts = products.filter((product, index) => {
    if (activeFilter === "akcija") return Boolean(product.discount);
    if (activeFilter === "dostupno") return product.available;
    if (activeFilter === "popularno") return index < 4 || product.tags.includes("imunitet");
    if (activeFilter === "preporuka") return index < 4 || product.brand === "Apotekar Select";
    if (activeFilter === "novo") return index >= products.length - 4;
    if (activeCategory) {
      return product.category === activeCategory;
    }
    return true;
  });
  const activeKey = activeCategory ?? activeFilter ?? "all";

  return (
    <PageShell>
      <section className="bg-[#F6F1E8] px-3 py-3 md:px-6 md:py-6">
        <div className="mx-auto max-w-[1480px]">
          <div className="rounded-[16px] border border-[#E4DCCF] bg-[#FBF8F1] p-3 shadow-[0_10px_30px_rgba(76,61,43,0.04)] md:rounded-[18px] md:p-5">
            <SectionHeading
              eyebrow="Prodavnica"
              title="Proizvodi za zdravlje, negu i porodičnu rutinu."
              description="Filtrirajte brzo, skenirajte lako i dodajte u korpu bez nepotrebnog trenja."
            />
            <div className="mt-3 md:mt-4">
              <SearchBar />
            </div>
            <div className="mt-3 flex flex-nowrap gap-2 overflow-x-auto pb-1 md:mt-4 md:flex-wrap md:overflow-visible md:pb-0">
              {pillFilters.map((filter) => (
                <Link
                  key={filter.href}
                  href={filter.href}
                  className={cn(
                    "shrink-0 rounded-full border border-[#DDD3C4] bg-[#FBF8F1] px-3 py-1.5 text-sm font-medium text-[#4D5363] transition hover:border-[#BFCFBF] hover:bg-[#F3F0E8] hover:text-[#1F2A44] md:px-3.5 md:py-2",
                    activeKey === filter.key && "border-[#6F8F72] bg-[#6F8F72] text-white hover:bg-[#637F66] hover:text-white"
                  )}
                >
                  {filter.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-row items-center justify-between gap-3 md:mt-5">
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <SlidersHorizontal className="h-4 w-4 text-[#6F8F72]" />
              Prikazano {filteredProducts.length} proizvoda
            </div>
            <div className="flex items-center gap-2">
              <MobileFilterDrawer activeCategory={activeCategory} activeFilter={activeFilter} activeSubcategory={activeSubcategory} />
              <Select defaultValue="Preporučeno">
                <SelectTrigger className="h-9 w-[150px] rounded-full border-[#DDD3C4] bg-[#FBF8F1] text-xs md:w-[190px] md:text-sm">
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

          <div className="mt-3 grid gap-4 md:mt-5 lg:grid-cols-[280px_1fr] lg:gap-5">
            <div className="hidden lg:block">
              <FilterSidebar activeCategory={activeCategory} activeFilter={activeFilter} activeSubcategory={activeSubcategory} />
            </div>
            <Suspense fallback={<LoadingSkeleton />}>
              <ProductGrid products={filteredProducts} />
            </Suspense>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
