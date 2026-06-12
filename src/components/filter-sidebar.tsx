"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type FilterCategory = {
  name: string;
  count: number;
  subcategories?: string[];
};

type FilterManufacturer = {
  name: string;
  count: number;
};

function toTitleCase(value: string) {
  return value
    .toLocaleLowerCase("sr-RS")
    .split(" ")
    .map((word) => (word ? `${word[0].toLocaleUpperCase("sr-RS")}${word.slice(1)}` : word))
    .join(" ");
}

function isSystemCategory(name: string) {
  const normalized = name.toLocaleUpperCase("sr-RS");
  return normalized === "AKCIJA" || normalized === "AKCIJE" || normalized === "NELEK" || normalized === "UNCATEGORIZED";
}

function productsHref(params: { category?: string; subcategory?: string; manufacturer?: string; filter?: string; sort?: string; view?: string }) {
  const searchParams = new URLSearchParams();

  if (params.category) searchParams.set("category", params.category);
  if (params.subcategory) searchParams.set("subcategory", params.subcategory);
  if (params.manufacturer) searchParams.set("manufacturer", params.manufacturer);
  if (params.filter) searchParams.set("filter", params.filter);
  if (params.sort) searchParams.set("sort", params.sort);
  if (params.view) searchParams.set("view", params.view);

  const query = searchParams.toString();
  return query ? `/proizvodi?${query}` : "/proizvodi";
}

export function FilterSidebar({
  activeCategory,
  activeFilter,
  activeManufacturer,
  activeSort,
  activeSubcategory,
  activeView,
  categories,
  manufacturers,
  onApply,
}: {
  activeCategory?: string;
  activeFilter?: string;
  activeManufacturer?: string;
  activeSort?: string;
  activeSubcategory?: string;
  activeView?: string;
  categories?: FilterCategory[];
  manufacturers?: FilterManufacturer[];
  onApply?: () => void;
}) {
  const visibleCategories = (categories ?? []).filter((category) => !isSystemCategory(category.name));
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
      <div className="grid gap-9 sm:gap-10">
        <FilterSection index="01" title="Poredaj po">
          <div className="grid gap-3.5 text-[13px] uppercase leading-6 tracking-[0.08em] text-[#1F2A44]">
            {sortOptions.map((option) => {
              const active = activeSort === option.value || (!activeSort && !option.value);

              return (
                <Link
                  key={option.label}
                  href={productsHref({ category: activeCategory, subcategory: activeSubcategory, manufacturer: activeManufacturer, filter: activeFilter, sort: option.value, view })}
                  className={cn("rounded-[6px] px-2 py-1 transition duration-200 ease-out hover:bg-[#FDFCF8]/80 hover:text-[#6F8F72] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100", active && "font-medium text-[#6F8F72]")}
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
              href={productsHref({ category: activeCategory, subcategory: activeSubcategory, manufacturer: activeManufacturer, filter: activeFilter === "akcija" ? undefined : "akcija", sort: activeSort, view })}
              active={activeFilter === "akcija"}
            />
            <FilterOption
              label="Novo"
              href={productsHref({ category: activeCategory, subcategory: activeSubcategory, manufacturer: activeManufacturer, filter: activeFilter === "novo" ? undefined : "novo", sort: activeSort, view })}
              active={activeFilter === "novo"}
            />
            <FilterOption
              label="Na stanju"
              href={productsHref({ category: activeCategory, subcategory: activeSubcategory, manufacturer: activeManufacturer, filter: activeFilter === "dostupno" ? undefined : "dostupno", sort: activeSort, view })}
              active={activeFilter === "dostupno"}
            />
            <FilterOption
              label="Preporuka farmaceuta"
              href={productsHref({ category: activeCategory, subcategory: activeSubcategory, manufacturer: activeManufacturer, filter: activeFilter === "preporuka" ? undefined : "preporuka", sort: activeSort, view })}
              active={activeFilter === "preporuka"}
            />
          </div>
        </FilterSection>

        <FilterSection index="03" title="Kategorije">
          <div className="grid gap-3">
            {visibleCategories.map((category) => (
              <FilterOption
                key={category.name}
                label={toTitleCase(category.name)}
                count={category.count}
                href={productsHref({
                  category: activeCategory === category.name ? undefined : category.name,
                  manufacturer: activeManufacturer,
                  filter: activeFilter,
                  sort: activeSort,
                  view,
                })}
                active={activeCategory === category.name}
              />
            ))}
          </div>
        </FilterSection>

        <FilterSection index="04" title="Proizvođači">
          <div className="grid max-h-[420px] gap-3 overflow-y-auto pr-2">
            {(manufacturers ?? []).map((manufacturer) => (
              <FilterOption
                key={manufacturer.name}
                label={manufacturer.name}
                count={manufacturer.count}
                href={productsHref({
                  category: activeCategory,
                  subcategory: activeSubcategory,
                  manufacturer: activeManufacturer === manufacturer.name ? undefined : manufacturer.name,
                  filter: activeFilter,
                  sort: activeSort,
                  view,
                })}
                active={activeManufacturer === manufacturer.name}
              />
            ))}
          </div>
        </FilterSection>

        {activeCategoryEntry?.subcategories?.length ? (
          <FilterSection index="05" title="Podkategorije">
            <div className="grid gap-3">
              {activeCategoryEntry.subcategories.map((subcategory) => (
                <FilterOption
                  key={subcategory}
                  label={subcategory}
                  href={productsHref({
                    category: activeCategoryEntry.name,
                    subcategory: activeSubcategory === subcategory ? undefined : subcategory,
                    manufacturer: activeManufacturer,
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
        href={productsHref({ category: activeCategory, subcategory: activeSubcategory, manufacturer: activeManufacturer, filter: activeFilter, sort: activeSort, view })}
        onClick={onApply}
        className="mt-11 inline-flex h-11 w-full items-center justify-center rounded-[6px] border border-[#1F2A44] bg-[#FDFCF8]/55 text-[12px] uppercase tracking-[0.16em] text-[#1F2A44] transition duration-200 ease-out hover:bg-[#1F2A44] hover:text-white active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:mt-12"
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
    <section className="grid gap-5 border-t border-[#D7C9B7]/75 pt-7 first:border-t-0 first:pt-0 sm:gap-4 sm:pt-6">
      <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#1F2A44]">
        <span>|{index}|</span> <span>{title}</span>
      </div>
      <div className="pl-6 sm:pl-20">{children}</div>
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
        "grid grid-cols-[14px_minmax(0,1fr)_auto] items-start gap-4 rounded-[6px] px-2 py-1.5 text-[13px] uppercase tracking-[0.08em] text-[#1F2A44] transition duration-200 ease-out hover:bg-[#FDFCF8]/75 hover:text-[#6F8F72] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
        active && "font-medium text-[#6F8F72]"
      )}
    >
      <span className={cn("mt-[4px] h-3.5 w-3.5 border border-[#D7C9B7] bg-[#FDFCF8]/70", active && "border-[#6F8F72] bg-[#6F8F72]")} />
      <span className="min-w-0 break-words leading-[1.45]">{label}</span>
      {count ? <span className="pt-[2px] text-right text-[11px] leading-5 text-[#8A8177]">{count}</span> : <span />}
    </Link>
  );
}
