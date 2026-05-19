import { Suspense } from "react";
import { SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { FilterSidebar } from "@/components/filter-sidebar";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { MobileFilterDrawer } from "@/components/mobile-filter-drawer";
import { PageShell } from "@/components/page-shell";
import { ProductGrid } from "@/components/product-grid";
import { SearchBar } from "@/components/search-bar";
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
      <section className="bg-[#FBF8F4] px-3 py-3 md:px-6 md:py-6">
        <div className="mx-auto max-w-[1480px]">
          <div className="rounded-[20px] border border-[#ECE6DD] bg-[linear-gradient(180deg,#FDFCF8_0%,#FBF8F2_100%)] p-5 shadow-[0_20px_52px_rgba(76,61,43,0.05)] md:p-8">
            <div className="max-w-4xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#6F8F72]">Prodavnica</p>
              <h1 className="mt-3 text-4xl font-medium tracking-[-0.05em] text-[#1F2A44] md:text-[4rem] md:leading-[0.98]">
                Proizvodi za zdravlje, negu i porodicnu rutinu.
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-8 text-[#5A6579] md:text-[1.15rem]">
                Filtrirajte brzo, skenirajte lako i dodajte u korpu bez nepotrebnog trenja.
              </p>
            </div>

            <div className="mt-6 border-t border-[#EEE7DC] pt-5">
              <SearchBar variant="shop" />
            </div>

            <div className="mt-5 flex flex-nowrap gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0">
              {pillFilters.map((filter) => (
                <Link
                  key={filter.href}
                  href={filter.href}
                  className={cn(
                    "shrink-0 rounded-full border border-[#E7E0D5] bg-[#FCFAF6] px-4 py-2 text-[15px] font-medium text-[#4D5363] transition hover:border-[#C9D4C7] hover:bg-[#F8F4EE] hover:text-[#1F2A44]",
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
              <Select defaultValue="Preporuceno">
                <SelectTrigger className="h-9 w-[150px] rounded-full border-[#EEE9E1] bg-[#FDFCF8] text-xs md:w-[190px] md:text-sm">
                  <SelectValue placeholder="Sortiranje" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Preporuceno">Preporuceno</SelectItem>
                  <SelectItem value="Cena rastuce">Cena rastuce</SelectItem>
                  <SelectItem value="Cena opadajuce">Cena opadajuce</SelectItem>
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
