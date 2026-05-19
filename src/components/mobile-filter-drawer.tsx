"use client";

import { SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { FilterSidebar } from "@/components/filter-sidebar";

export function MobileFilterDrawer({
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
  return (
    <Sheet>
      <SheetTrigger className="inline-flex h-9 items-center justify-center gap-2 rounded-none border-0 bg-transparent px-0 text-[13px] font-medium uppercase leading-tight tracking-[0.18em] text-[#1F2A44] transition hover:text-[#6F8F72]">
        <SlidersHorizontal className="h-4 w-4" />
        Filteri
      </SheetTrigger>
      <SheetContent side="right" className="w-[92vw] max-w-[560px] overflow-y-auto border-l border-[#D7C9B7] bg-[#FBF8F1] px-6 py-12 sm:px-10">
        <SheetTitle className="sr-only">Filteri proizvoda</SheetTitle>
        <div>
          <FilterSidebar activeCategory={activeCategory} activeFilter={activeFilter} activeSort={activeSort} activeSubcategory={activeSubcategory} activeView={activeView} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
