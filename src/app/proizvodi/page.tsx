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

const categoryFilters = [
  { label: "Svi proizvodi", key: "all", type: "all" },
  { label: "Akcije", key: "akcija", type: "filter" },
  ...navigableCategories.map((category) => ({
    label: toTitleCase(category.name),
    key: category.name,
    type: "category",
  })),
];

function productsHref(params: { category?: string; subcategory?: string; filter?: string }) {
  const searchParams = new URLSearchParams();

  if (params.category) searchParams.set("category", params.category);
  if (params.subcategory) searchParams.set("subcategory", params.subcategory);
  if (params.filter) searchParams.set("filter", params.filter);

  const query = searchParams.toString();
  return query ? `/proizvodi?${query}` : "/proizvodi";
}

type ProductsPageProps = {
  searchParams?: Promise<{ filter?: string; category?: string; subcategory?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const activeFilter = params?.filter;
  const activeCategory = params?.category;
  const activeSubcategory = params?.subcategory;
  const filteredProducts = products.filter((product, index) => {
    if (activeCategory && product.category !== activeCategory) return false;
    if (activeFilter === "akcija") return Boolean(product.discount);
    if (activeFilter === "dostupno") return product.available;
    if (activeFilter === "popularno") return index < 4 || product.tags.includes("imunitet");
    if (activeFilter === "preporuka") return index < 4 || product.brand === "Apotekar Select";
    if (activeFilter === "novo") return index >= products.length - 4;
    return true;
  });

  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-3 py-3 md:px-6 md:py-6">
        <div className="mx-auto max-w-[1480px]">
          <div className="relative overflow-hidden rounded-[20px] border border-[#ECE6DD] bg-[linear-gradient(180deg,#FDFCF8_0%,#FBF8F2_100%)] p-5 shadow-[0_20px_52px_rgba(76,61,43,0.05)] md:p-8">
            <div aria-hidden="true" className="pharmacy-hero-cross pointer-events-none absolute right-[10%] top-8 z-0 hidden h-72 w-72 text-[#6F8F72] lg:block xl:right-[12%] xl:h-80 xl:w-80">
              <span className="absolute left-1/2 top-0 h-full w-[34%] -translate-x-1/2 rounded-[28px] bg-current" />
              <span className="absolute left-0 top-1/2 h-[34%] w-full -translate-y-1/2 rounded-[28px] bg-current" />
            </div>

            <div className="relative z-10 max-w-4xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#6F8F72]">Prodavnica</p>
              <h1 className="mt-3 text-4xl font-medium tracking-[-0.05em] text-[#1F2A44] md:text-[4rem] md:leading-[0.98]">
                Proizvodi za zdravlje, negu i porodicnu rutinu.
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-8 text-[#5A6579] md:text-[1.15rem]">
                Filtrirajte brzo, skenirajte lako i dodajte u korpu bez nepotrebnog trenja.
              </p>
            </div>

            <div className="relative z-10 mt-6 border-t border-[#EEE7DC] pt-5">
              <SearchBar variant="shop" />
            </div>

            <div className="relative z-10 mt-6 overflow-x-auto border-t border-[#EEE7DC] pb-1 pt-5">
              <nav className="flex min-w-max items-center gap-8 border-b border-[#D9D1C5] pb-3 md:min-w-0 md:flex-wrap md:gap-9">
                {categoryFilters.map((filter) => {
                  const isAll = filter.type === "all";
                  const isFilter = filter.type === "filter";
                  const active = isAll
                    ? !activeCategory && !activeSubcategory && !activeFilter
                    : isFilter
                      ? activeFilter === filter.key
                      : activeCategory === filter.key;
                  const href = isAll
                    ? "/proizvodi"
                    : isFilter
                      ? productsHref({
                          category: activeCategory,
                          subcategory: activeSubcategory,
                          filter: active ? undefined : filter.key,
                        })
                      : productsHref({
                          category: active ? undefined : filter.key,
                          filter: activeFilter,
                        });

                  return (
                    <Link
                      key={filter.key}
                      href={href}
                      className={cn(
                        "relative shrink-0 whitespace-nowrap pb-3 text-[15px] font-medium uppercase tracking-[0.08em] text-[#7A746B] transition hover:text-[#1F2A44]",
                        "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1F2A44] after:transition-transform",
                        active && "text-[#1F2A44] after:scale-x-100"
                      )}
                    >
                      {filter.label}
                    </Link>
                  );
                })}
              </nav>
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
