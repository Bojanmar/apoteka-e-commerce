"use client";

import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { categories } from "@/data/categories";
import { CheckboxLine } from "@/components/form-pieces";
import { cn } from "@/lib/utils";

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function FilterSidebar({
  activeCategory,
  activeFilter,
  activeSubcategory,
}: {
  activeCategory?: string;
  activeFilter?: string;
  activeSubcategory?: string;
}) {
  const [openSections, setOpenSections] = useState({
    categories: Boolean(activeCategory),
    subcategories: Boolean(activeCategory || activeSubcategory),
    filters: Boolean(activeFilter),
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((current) => ({
      ...current,
      [section]: !current[section],
    }));
  };

  const visibleCategories = categories.filter((category) => category.name !== "AKCIJE");
  const activeCategoryEntry = visibleCategories.find((category) => category.name === activeCategory);

  return (
    <aside className="rounded-[1.8rem] border border-[#ECE6DD] bg-[#FDFCF8] p-6 shadow-[0_18px_48px_rgba(76,61,43,0.05)]">
      <div className="mb-5 border-b border-[#F1EADF] pb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#6F8F72]">Shop filteri</p>
        <p className="mt-2 text-sm leading-6 text-[#6D665B]">Otvorite samo deo koji vam treba i filtrirajte bez guzve u interfejsu.</p>
      </div>
      <FilterSection
        index="01"
        title="Kategorije"
        open={openSections.categories}
        onToggle={() => toggleSection("categories")}
      >
        <div className="grid gap-2">
          <CheckboxLine label="Svi proizvodi" href="/proizvodi" active={!activeCategory && !activeFilter} />
          {visibleCategories.map((category) => (
            <CheckboxLine
              key={category.id}
              label={toTitleCase(category.name)}
              count={category.productCount}
              href={`/proizvodi?category=${encodeURIComponent(category.name)}`}
              active={activeCategory === category.name}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection
        index="02"
        title="Podkategorije"
        open={openSections.subcategories}
        onToggle={() => toggleSection("subcategories")}
      >
        {activeCategoryEntry?.subcategories?.length ? (
          <div className="grid gap-2">
            {activeCategoryEntry.subcategories.map((subcategory) => (
              <CheckboxLine
                key={subcategory}
                label={subcategory}
                href={`/proizvodi?category=${encodeURIComponent(activeCategoryEntry.name)}&subcategory=${encodeURIComponent(subcategory)}`}
                active={activeCategory === activeCategoryEntry.name && activeSubcategory === subcategory}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm leading-6 text-[#7A746B]">Izaberite kategoriju da biste videli podkategorije.</p>
        )}
      </FilterSection>

      <FilterSection
        index="03"
        title="Filteri"
        open={openSections.filters}
        onToggle={() => toggleSection("filters")}
      >
        <div className="grid gap-2">
          <CheckboxLine label="Na akciji" href="/proizvodi?filter=akcija" active={activeFilter === "akcija"} />
          <CheckboxLine label="Dostupno online" href="/proizvodi?filter=dostupno" active={activeFilter === "dostupno"} />
          <CheckboxLine label="Preporuka farmaceuta" href="/proizvodi?filter=preporuka" active={activeFilter === "preporuka"} />
          <CheckboxLine label="Novo u ponudi" href="/proizvodi?filter=novo" active={activeFilter === "novo"} />
        </div>
      </FilterSection>
    </aside>
  );
}

function FilterSection({
  index,
  title,
  open,
  onToggle,
  children,
}: {
  index: string;
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-[#F1EADF] first:border-t-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <span className="text-[11px] tracking-[0.18em] text-[#738094]">{index}</span>
          <span className="text-base font-medium text-[#1F2A44]">{title}</span>
        </div>
        <ChevronDown className={cn("h-4 w-4 text-[#1F2A44] transition-transform duration-200", open && "rotate-180")} />
      </button>
      {open ? <div className="pb-4 pl-9 pr-1">{children}</div> : null}
    </section>
  );
}
