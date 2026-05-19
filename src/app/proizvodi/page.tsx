import { Suspense } from "react";
import Link from "next/link";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { MobileFilterDrawer } from "@/components/mobile-filter-drawer";
import { PageShell } from "@/components/page-shell";
import { ProductGrid } from "@/components/product-grid";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const navigableCategories = categories.filter((category) => category.name !== "AKCIJE");

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const categoryFilters = [
  { label: "Akcije", key: "akcija", type: "filter" },
  ...navigableCategories.map((category) => ({
    label: toTitleCase(category.name),
    key: category.name,
    type: "category",
  })),
];

const filterLabels: Record<string, string> = {
  akcija: "Akcije",
  dostupno: "Dostupno online",
  popularno: "Popularno",
  preporuka: "Preporuka farmaceuta",
  novo: "Novo u ponudi",
};

function productsHref(params: { category?: string; subcategory?: string; filter?: string; view?: string }) {
  const searchParams = new URLSearchParams();

  if (params.category) searchParams.set("category", params.category);
  if (params.subcategory) searchParams.set("subcategory", params.subcategory);
  if (params.filter) searchParams.set("filter", params.filter);
  if (params.view) searchParams.set("view", params.view);

  const query = searchParams.toString();
  return query ? `/proizvodi?${query}` : "/proizvodi";
}

type ProductsPageProps = {
  searchParams?: Promise<{ filter?: string; category?: string; subcategory?: string; view?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const activeFilter = params?.filter;
  const activeCategory = params?.category;
  const activeSubcategory = params?.subcategory;
  const activeView = params?.view === "4" ? "4" : "8";
  const perPage = Number(activeView);
  const filteredProducts = products.filter((product, index) => {
    if (activeCategory && product.category !== activeCategory) return false;
    if (activeFilter === "akcija") return Boolean(product.discount);
    if (activeFilter === "dostupno") return product.available;
    if (activeFilter === "popularno") return index < 4 || product.tags.includes("imunitet");
    if (activeFilter === "preporuka") return index < 4 || product.brand === "Apotekar Select";
    if (activeFilter === "novo") return index >= products.length - 4;
    return true;
  });
  const visibleProducts = filteredProducts.slice(0, perPage);
  const listingTitle = activeSubcategory ?? (activeCategory ? toTitleCase(activeCategory) : activeFilter ? filterLabels[activeFilter] ?? "Proizvodi" : "Proizvodi");

  return (
    <PageShell>
      <section className="bg-[#F6F1EA] px-3 py-5 md:px-6 md:py-7">
        <div className="mx-auto max-w-[1480px]">
          <div className="border-b border-[#D7C9B7] pb-5">
            <div className="flex flex-col gap-5 md:flex-row md:items-center">
              <nav className="flex min-w-0 flex-1 gap-5 overflow-x-auto text-[11px] uppercase tracking-[0.16em] md:gap-6 xl:gap-8">
                {categoryFilters.map((filter) => {
                  const isFilter = filter.type === "filter";
                  const active = isFilter
                      ? activeFilter === filter.key
                      : activeCategory === filter.key;
                  const href = isFilter
                      ? productsHref({
                          category: activeCategory,
                          subcategory: activeSubcategory,
                          filter: active ? undefined : filter.key,
                          view: activeView,
                        })
                      : productsHref({
                          category: active ? undefined : filter.key,
                          filter: activeFilter,
                          view: activeView,
                        });

                  return (
                    <Link
                      key={filter.key}
                      href={href}
                      className={cn("shrink-0 text-[#8A8177] transition hover:text-[#1F2A44]", active && "text-[#1F2A44]")}
                    >
                      {filter.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="ml-auto flex shrink-0 items-center gap-7">
                <MobileFilterDrawer activeCategory={activeCategory} activeFilter={activeFilter} activeSubcategory={activeSubcategory} activeView={activeView} />
                <div className="hidden items-center gap-4 text-[13px] uppercase tracking-[0.18em] text-[#1F2A44] sm:flex">
                  <span>Prikaz</span>
                  {["4", "8"].map((view) => (
                    <Link
                      key={view}
                      href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter, view })}
                      className={cn("text-[#8A8177] transition hover:text-[#1F2A44]", activeView === view && "text-[#1F2A44]")}
                    >
                      {view}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <h1 className="mt-12 text-center text-[13px] font-medium uppercase tracking-[0.22em] text-[#1F2A44]">
              {listingTitle}
            </h1>

            <div className="mt-7 flex justify-end">
              <Select defaultValue="Preporuceno">
                <SelectTrigger className="h-9 w-[160px] rounded-none border-[#D7C9B7] bg-transparent text-xs uppercase tracking-[0.12em] md:w-[190px]">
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

          <div className="mt-8">
            <Suspense fallback={<LoadingSkeleton />}>
              <ProductGrid products={visibleProducts} />
            </Suspense>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
