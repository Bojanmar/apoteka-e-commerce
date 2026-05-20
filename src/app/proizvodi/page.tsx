import { Suspense } from "react";
import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { CategorySegmentedNav } from "@/components/category-segmented-nav";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { MobileFilterDrawer } from "@/components/mobile-filter-drawer";
import { PageShell } from "@/components/page-shell";
import { ProductGrid } from "@/components/product-grid";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const navigableCategories = categories.filter((category) => category.name !== "AKCIJE");

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const categoryFilters = [
  { label: "Svi proizvodi", key: "all", type: "all", icon: LayoutGrid },
  { label: "Akcije", key: "akcija", type: "filter", icon: categories[0]?.icon ?? LayoutGrid },
  ...navigableCategories.map((category) => ({
    label: toTitleCase(category.name),
    key: category.name,
    type: "category",
    icon: category.icon,
  })),
];

function productsHref(params: { category?: string; subcategory?: string; filter?: string; sort?: string; view?: string; page?: number }) {
  const searchParams = new URLSearchParams();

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
  searchParams?: Promise<{ filter?: string; category?: string; subcategory?: string; sort?: string; view?: string; page?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const activeFilter = params?.filter;
  const activeCategory = params?.category;
  const activeSubcategory = params?.subcategory;
  const activeSort = params?.sort === "price-asc" || params?.sort === "price-desc" || params?.sort === "new" ? params.sort : undefined;
  const activeView = params?.view === "4" ? "4" : "8";
  const perPage = Number(activeView);
  const requestedPage = Number(params?.page ?? "1");
  const filteredProducts = products.filter((product, index) => {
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
  const categoryNavItems = categoryFilters.map((filter) => {
    const isAll = filter.type === "all";
    const isFilter = filter.type === "filter";
    const active = isAll
      ? !activeCategory && !activeSubcategory && !activeFilter
      : isFilter
        ? activeFilter === filter.key || activeCategory === "AKCIJE"
        : activeCategory === filter.key;
    const href = isAll
      ? productsHref({ sort: activeSort, view: activeView })
      : isFilter
        ? productsHref({
            category: activeCategory === "AKCIJE" ? undefined : activeCategory,
            subcategory: activeSubcategory,
            filter: active ? undefined : filter.key,
            sort: activeSort,
            view: activeView,
            page: 1,
          })
        : productsHref({
            category: active ? undefined : filter.key,
            filter: activeFilter,
            sort: activeSort,
            view: activeView,
            page: 1,
          });

    return {
      label: filter.label,
      href,
      icon: filter.icon,
      active,
    };
  });

  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-3 py-5 md:px-6 md:py-7">
        <div className="mx-auto max-w-[1480px]">
          <div className="border-b border-[#D7C9B7] pb-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="min-w-0 flex-1 [&>div]:px-0 [&>div]:py-0">
                <CategorySegmentedNav items={categoryNavItems} />
              </div>

              <div className="flex shrink-0 items-center justify-end gap-6">
                <MobileFilterDrawer activeCategory={activeCategory} activeFilter={activeFilter} activeSort={activeSort} activeSubcategory={activeSubcategory} activeView={activeView} />
                <div className="hidden items-center gap-4 text-[12px] font-normal uppercase leading-tight tracking-[0.16em] text-[#1F2A44] sm:flex">
                  <span>Prikaz</span>
                  {["4", "8"].map((view) => (
                    <Link
                      key={view}
                      href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter, sort: activeSort, view, page: 1 })}
                      className={cn("text-[#1F2A44] opacity-55 transition hover:opacity-100", activeView === view && "opacity-100")}
                    >
                      {view}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Suspense fallback={<LoadingSkeleton />}>
              <ProductGrid products={visibleProducts} />
            </Suspense>
          </div>

          {hasPagination ? (
            <nav className="mt-12 flex items-center justify-center gap-5 border-t border-[#D7C9B7] pt-6 text-[13px] font-medium uppercase tracking-[0.18em] text-[#1F2A44]" aria-label="Paginacija proizvoda">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <Link
                  key={page}
                  href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter, sort: activeSort, view: activeView, page })}
                  className={cn("opacity-45 transition hover:opacity-100", activePage === page && "opacity-100")}
                  aria-current={activePage === page ? "page" : undefined}
                >
                  {page}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>
      </section>
    </PageShell>
  );
}
