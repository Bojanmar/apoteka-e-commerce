import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { MobileFilterDrawer } from "@/components/mobile-filter-drawer";
import { PageShell } from "@/components/page-shell";
import { ProductGrid } from "@/components/product-grid";
import { getCatalogCategorySummaries, getCatalogProducts } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Proizvodi - online apoteka",
  description: "Pregled proizvoda online apoteke Kalitea: vitamini, suplementi, dermokozmetika, probiotici, nega i proizvodi za porodicu.",
  alternates: {
    canonical: "/proizvodi",
  },
};

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function productsHref(params: { q?: string; category?: string; subcategory?: string; filter?: string; sort?: string; view?: string; page?: number }) {
  const searchParams = new URLSearchParams();

  if (params.q) searchParams.set("q", params.q);
  if (params.category) searchParams.set("category", params.category);
  if (params.subcategory) searchParams.set("subcategory", params.subcategory);
  if (params.filter) searchParams.set("filter", params.filter);
  if (params.sort) searchParams.set("sort", params.sort);
  if (params.view) searchParams.set("view", params.view);
  if (params.page && params.page > 1) searchParams.set("page", String(params.page));

  const query = searchParams.toString();
  return query ? `/proizvodi?${query}` : "/proizvodi";
}

type ProductsPageProps = {
  searchParams?: Promise<{ q?: string; filter?: string; category?: string; subcategory?: string; sort?: string; view?: string; page?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const activeFilter = params?.filter;
  const activeQuery = (params?.q ?? "").trim().toLowerCase();
  const activeCategory = params?.category;
  const activeSubcategory = params?.subcategory;
  const activeSort = params?.sort === "price-asc" || params?.sort === "price-desc" || params?.sort === "new" ? params.sort : undefined;
  const activeView = params?.view === "4" ? "4" : "8";
  const [products, catalogCategories] = await Promise.all([getCatalogProducts(), getCatalogCategorySummaries()]);
  const categoryFilters = [
    { label: "Akcije", key: "akcija", type: "filter", priority: true },
    { label: "Svi proizvodi", key: "all", type: "all" },
    ...catalogCategories
      .filter((category) => category.name !== "NELEK")
      .map((category) => ({
        label: toTitleCase(category.name),
        key: category.name,
        type: "category",
      })),
  ];
  const perPage = Number(activeView);
  const requestedPage = Number(params?.page ?? "1");
  const filteredProducts = products.filter((product, index) => {
    if (activeQuery) {
      const searchable = [product.name, product.brand, product.category, product.description, product.unitPrice]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(activeQuery)) return false;
    }
    if (activeCategory && product.category !== activeCategory) return false;
    if (activeFilter === "akcija") return Boolean(product.discount);
    if (activeFilter === "dostupno") return product.available;
    if (activeFilter === "popularno") return index < 4 || product.tags.includes("imunitet");
    if (activeFilter === "preporuka") return index < 4 || product.brand === "Apotekar Select";
    if (activeFilter === "novo") return index >= products.length - 4;
    return true;
  });
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (activeSort === "price-asc") return a.price - b.price;
    if (activeSort === "price-desc") return b.price - a.price;
    if (activeSort === "new") return products.indexOf(b) - products.indexOf(a);
    return products.indexOf(a) - products.indexOf(b);
  });
  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / perPage));
  const activePage = Number.isFinite(requestedPage) ? Math.min(Math.max(1, requestedPage), totalPages) : 1;
  const visibleProducts = sortedProducts.slice((activePage - 1) * perPage, activePage * perPage);
  const hasPagination = totalPages > 1;
  const paginationPages = Array.from(
    new Set([1, activePage - 1, activePage, activePage + 1, totalPages].filter((page) => page >= 1 && page <= totalPages))
  ).sort((a, b) => a - b);

  return (
    <PageShell catalogCategories={catalogCategories}>
      <section className="bg-[#FBF8F4] px-3 py-6 md:px-6 md:py-7">
        <div className="mx-auto max-w-[1480px]">
          {activeQuery ? (
            <div className="mb-5 border border-[#ECE6DD] bg-[#FDFCF8] px-4 py-3 text-sm text-[#6D665B]">
              Pretraga: <strong className="text-[#1F2A44]">{params?.q}</strong>
            </div>
          ) : null}
          <div className="border-b border-[#D7C9B7] pb-5 md:pb-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
              <div className="relative min-w-0 flex-1">
                <nav className="flex min-w-0 gap-2.5 overflow-x-auto pr-10 text-[12px] font-normal uppercase leading-tight tracking-[0.16em] text-[#1F2A44] md:gap-6 md:pr-0 xl:gap-7">
                  {categoryFilters.map((filter) => {
                    const isAll = filter.type === "all";
                    const isFilter = filter.type === "filter";
                    const active = isAll
                      ? !activeCategory && !activeSubcategory && !activeFilter
                      : isFilter
                        ? activeFilter === filter.key
                        : activeCategory === filter.key;
                    const href = isAll
                      ? productsHref({ q: params?.q, sort: activeSort, view: activeView })
                      : isFilter
                        ? productsHref({
                            q: params?.q,
                            category: activeCategory,
                            subcategory: activeSubcategory,
                            filter: active ? undefined : filter.key,
                            sort: activeSort,
                            view: activeView,
                            page: 1,
                          })
                        : productsHref({
                            q: params?.q,
                            category: active ? undefined : filter.key,
                            filter: activeFilter,
                            sort: activeSort,
                            view: activeView,
                            page: 1,
                          });

                    return (
                      <Link
                        key={filter.key}
                        href={href}
                        className={cn(
                          "shrink-0 rounded-[14px] bg-[#FDFCF8]/65 px-3 py-2 text-[#1F2A44] opacity-60 shadow-[0_8px_20px_rgba(31,42,68,0.025)] transition duration-200 ease-out hover:bg-[rgba(111,143,114,0.06)] hover:text-[#6F8F72] hover:opacity-100 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 md:rounded-none md:bg-transparent md:shadow-none",
                          filter.priority && !active && "opacity-85 ring-1 ring-[#6F8F72]/20 md:rounded-[14px] md:bg-[rgba(111,143,114,0.045)] md:ring-0",
                          active && "bg-[#1F2A44] text-white opacity-100 shadow-[0_10px_24px_rgba(31,42,68,0.16)] hover:bg-[#1F2A44] hover:text-white md:rounded-[14px] md:bg-[#1F2A44] md:text-white md:shadow-[0_10px_24px_rgba(31,42,68,0.16)]"
                        )}
                      >
                        {filter.label}
                      </Link>
                    );
                  })}
                </nav>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center bg-gradient-to-l from-[#FBF8F4] via-[#FBF8F4] to-transparent pl-7 pr-1 md:hidden">
                  <ChevronRight className="h-4 w-4 text-[#6F8F72]" />
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-end gap-6">
                <MobileFilterDrawer activeCategory={activeCategory} activeFilter={activeFilter} activeSort={activeSort} activeSubcategory={activeSubcategory} activeView={activeView} categories={catalogCategories} />
                <div className="hidden items-center gap-4 text-[12px] font-normal uppercase leading-tight tracking-[0.16em] text-[#1F2A44] sm:flex">
                  <span>Prikaz</span>
                  {["4", "8"].map((view) => (
                    <Link
                      key={view}
                      href={productsHref({ q: params?.q, category: activeCategory, subcategory: activeSubcategory, filter: activeFilter, sort: activeSort, view, page: 1 })}
                      className={cn("text-[#1F2A44] opacity-55 transition hover:opacity-100", activeView === view && "opacity-100")}
                    >
                      {view}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 md:mt-8">
            <Suspense fallback={<LoadingSkeleton />}>
              <ProductGrid products={visibleProducts} />
            </Suspense>
          </div>

          {hasPagination ? (
            <nav className="mt-12 flex items-center justify-center gap-5 border-t border-[#D7C9B7] pt-6 text-[13px] font-medium uppercase tracking-[0.18em] text-[#1F2A44]" aria-label="Paginacija proizvoda">
              {paginationPages.map((page, index) => (
                <span key={page} className="inline-flex items-center gap-5">
                  {index > 0 && page - paginationPages[index - 1] > 1 ? <span className="opacity-35">...</span> : null}
                  <Link
                    href={productsHref({ q: params?.q, category: activeCategory, subcategory: activeSubcategory, filter: activeFilter, sort: activeSort, view: activeView, page })}
                    className={cn("opacity-45 transition hover:opacity-100", activePage === page && "opacity-100")}
                    aria-current={activePage === page ? "page" : undefined}
                  >
                    {page}
                  </Link>
                </span>
              ))}
            </nav>
          ) : null}
        </div>
      </section>
    </PageShell>
  );
}
