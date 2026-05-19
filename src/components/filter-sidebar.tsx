"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function productsHref(params: { category?: string; subcategory?: string; filter?: string; sort?: string; view?: string }) {
  const searchParams = new URLSearchParams();

  if (params.category) searchParams.set("category", params.category);
  if (params.subcategory) searchParams.set("subcategory", params.subcategory);
  if (params.filter) searchParams.set("filter", params.filter);
  if (params.sort) searchParams.set("sort", params.sort);
  if (params.view) searchParams.set("view", params.view);

  const query = searchParams.toString();
  return query ? `/proizvodi?${query}` : "/proizvodi";
}

export function FilterSidebar({
  activeCategory,
  activeFilter,
  activeSort,
  activeSubcategory,
  activeView,
}: {
  activeCategory?: string;
  activeFilter?: string;
  activeSort?: string;
  activeSubcategory?: string;
  activeView?: string;
}) {
  const visibleCategories = categories.filter((category) => category.name !== "AKCIJE");
  const activeCategoryEntry = visibleCategories.find((category) => category.name === activeCategory);
  const view = activeView === "4" ? "4" : activeView === "8" ? "8" : undefined;
  const sortOptions = [
    { label: "Preporuceno", value: undefined },
    { label: "Rastuca cena", value: "price-asc" },
    { label: "Opadajuca cena", value: "price-desc" },
    { label: "Novo", value: "new" },
  ];

  return (
    <aside className="bg-[#FBF8F1]">
      <div className="grid gap-10">
        <FilterSection index="01" title="Poredaj po">
          <div className="grid gap-4 text-[13px] uppercase tracking-[0.08em] text-[#1F2A44]">
            {sortOptions.map((option) => {
              const active = activeSort === option.value || (!activeSort && !option.value);

              return (
                <Link
                  key={option.label}
                  href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter, sort: option.value, view })}
                  className={cn("transition hover:text-[#6F8F72]", active && "font-medium text-[#6F8F72]")}
                >
                  {option.label}
                </Link>
              );
            })}
          </div>
        </FilterSection>

        <FilterSection index="02" title="Filteri">
          <div className="grid gap-3">
            <FilterOption
              label="Akcija"
              href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter === "akcija" ? undefined : "akcija", sort: activeSort, view })}
              active={activeFilter === "akcija"}
            />
            <FilterOption
              label="Novo"
              href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter === "novo" ? undefined : "novo", sort: activeSort, view })}
              active={activeFilter === "novo"}
            />
            <FilterOption
              label="Na stanju"
              href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter === "dostupno" ? undefined : "dostupno", sort: activeSort, view })}
              active={activeFilter === "dostupno"}
            />
            <FilterOption
              label="Preporuka farmaceuta"
              href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter === "preporuka" ? undefined : "preporuka", sort: activeSort, view })}
              active={activeFilter === "preporuka"}
            />
          </div>
        </FilterSection>

        <FilterSection index="03" title="Kategorije">
          <div className="grid gap-3">
            {visibleCategories.map((category) => (
              <FilterOption
                key={category.id}
                label={toTitleCase(category.name)}
                count={category.productCount}
                href={productsHref({
                  category: activeCategory === category.name ? undefined : category.name,
                  filter: activeFilter,
                  sort: activeSort,
                  view,
                })}
                active={activeCategory === category.name}
              />
            ))}
          </div>
        </FilterSection>

        {activeCategoryEntry?.subcategories?.length ? (
          <FilterSection index="04" title="Podkategorije">
            <div className="grid gap-3">
              {activeCategoryEntry.subcategories.map((subcategory) => (
                <FilterOption
                  key={subcategory}
                  label={subcategory}
                  href={productsHref({
                    category: activeCategoryEntry.name,
                    subcategory: activeSubcategory === subcategory ? undefined : subcategory,
                    filter: activeFilter,
                    sort: activeSort,
                    view,
                  })}
                  active={activeCategory === activeCategoryEntry.name && activeSubcategory === subcategory}
                />
              ))}
            </div>
          </FilterSection>
        ) : null}
      </div>

      <Link
        href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter, sort: activeSort, view })}
        className="mt-12 inline-flex h-10 w-full items-center justify-center border border-[#1F2A44] text-[12px] uppercase tracking-[0.16em] text-[#1F2A44] transition hover:bg-[#1F2A44] hover:text-white"
      >
        Prikazi rezultate
      </Link>
    </aside>
  );
}

function FilterSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-4 border-t border-[#D7C9B7] pt-6 first:border-t-0 first:pt-0">
      <div className="text-[12px] uppercase tracking-[0.14em] text-[#1F2A44]">
        <span>|{index}|</span> <span>{title}</span>
      </div>
      <div className="pl-10 sm:pl-20">{children}</div>
    </section>
  );
}

function FilterOption({
  label,
  count,
  href,
  active = false,
}: {
  label: string;
  count?: number;
  href: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "grid grid-cols-[12px_minmax(0,1fr)_auto] items-start gap-4 text-[13px] uppercase tracking-[0.08em] text-[#1F2A44] transition hover:text-[#6F8F72]",
        active && "font-medium text-[#6F8F72]"
      )}
    >
      <span className={cn("mt-[3px] h-3 w-3 border border-[#D7C9B7]", active && "border-[#6F8F72] bg-[#6F8F72]")} />
      <span className="min-w-0 break-words leading-5">{label}</span>
      {count ? <span className="pt-[2px] text-right text-[11px] leading-5 text-[#8A8177]">{count}</span> : <span />}
    </Link>
  );
}
