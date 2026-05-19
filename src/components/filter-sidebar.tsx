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

        <FilterSection index="02" title="Kategorije">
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

        <FilterSection index="03" title="Filteri">
          <div className="grid gap-6">
            {activeCategoryEntry?.subcategories?.length ? (
              <div className="grid gap-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8A8177]">Podkategorije</p>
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
            ) : null}

            <div className="grid gap-3">
              <FilterOption
                label="Na akciji"
                href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter === "akcija" ? undefined : "akcija", sort: activeSort, view })}
                active={activeFilter === "akcija"}
              />
              <FilterOption
                label="Dostupno online"
                href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter === "dostupno" ? undefined : "dostupno", sort: activeSort, view })}
                active={activeFilter === "dostupno"}
              />
              <FilterOption
                label="Preporuka farmaceuta"
                href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter === "preporuka" ? undefined : "preporuka", sort: activeSort, view })}
                active={activeFilter === "preporuka"}
              />
              <FilterOption
                label="Novo u ponudi"
                href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter === "novo" ? undefined : "novo", sort: activeSort, view })}
                active={activeFilter === "novo"}
              />
            </div>
          </div>
        </FilterSection>

        <FilterSection index="04" title="Prikaz">
          <div className="flex gap-7 text-sm uppercase tracking-[0.16em] text-[#1F2A44]">
            {["4", "8"].map((item) => (
              <Link
                key={item}
                href={productsHref({ category: activeCategory, subcategory: activeSubcategory, filter: activeFilter, sort: activeSort, view: item })}
                className={activeView === item || (!activeView && item === "8") ? "text-[#1F2A44]" : "text-[#8A8177]"}
              >
                {item}
              </Link>
            ))}
          </div>
        </FilterSection>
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
    <section className="grid gap-4 border-t border-[#D7C9B7] pt-6 first:border-t-0 first:pt-0 sm:grid-cols-[150px_1fr]">
      <div className="text-[12px] uppercase tracking-[0.14em] text-[#1F2A44]">
        <span>|{index}|</span> <span>{title}</span>
      </div>
      <div>{children}</div>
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
        "flex items-center justify-between gap-5 text-[13px] uppercase tracking-[0.08em] text-[#1F2A44] transition hover:text-[#6F8F72]",
        active && "font-medium text-[#6F8F72]"
      )}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className={cn("h-3 w-3 border border-[#D7C9B7]", active && "border-[#6F8F72] bg-[#6F8F72]")} />
        <span className="min-w-0">{label}</span>
      </span>
      {count ? <span className="text-[11px] text-[#8A8177]">{count}</span> : null}
    </Link>
  );
}
