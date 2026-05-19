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
      <SheetTrigger className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-emerald-950/10 bg-white px-4 py-2 text-sm font-medium hover:bg-emerald-50 lg:hidden">
        <SlidersHorizontal className="h-4 w-4" />
        Filteri
      </SheetTrigger>
      <SheetContent side="bottom" className="max-h-[86vh] overflow-y-auto rounded-t-[2rem] bg-[#fbfaf6]">
        <SheetTitle className="text-left">Filteri proizvoda</SheetTitle>
        <div className="mt-5">
          <FilterSidebar activeCategory={activeCategory} activeFilter={activeFilter} activeSubcategory={activeSubcategory} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
