"use client";

import { SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { FilterSidebar } from "@/components/filter-sidebar";

export function MobileFilterDrawer({
  activeCategory,
  activeFilter,
  activeSubcategory,
}: {
  activeCategory?: string;
  activeFilter?: string;
  activeSubcategory?: string;
}) {
  return (
    <Sheet>
      <SheetTrigger className="inline-flex h-9 items-center justify-center gap-2 rounded-none border-0 bg-transparent px-0 text-[13px] font-medium uppercase tracking-[0.18em] text-[#1F2A44] transition hover:text-[#6F8F72]">
        <SlidersHorizontal className="h-4 w-4" />
        Filteri
      </SheetTrigger>
      <SheetContent side="right" className="w-[92vw] max-w-md overflow-y-auto bg-[#FBF8F1] p-5">
        <SheetTitle className="text-left">Filteri proizvoda</SheetTitle>
        <div className="mt-5">
          <FilterSidebar activeCategory={activeCategory} activeFilter={activeFilter} activeSubcategory={activeSubcategory} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
