"use client";

import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { FilterSidebar } from "@/components/filter-sidebar";

type FilterCategory = {
  name: string;
  count: number;
};

type FilterManufacturer = {
  name: string;
  count: number;
};

export function MobileFilterDrawer({
  activeCategory,
  activeFilter,
  activeManufacturer,
  activeSort,
  activeSubcategory,
  activeView,
  categories,
  manufacturers,
}: {
  activeCategory?: string;
  activeFilter?: string;
  activeManufacturer?: string;
  activeSort?: string;
  activeSubcategory?: string;
  activeView?: string;
  categories?: FilterCategory[];
  manufacturers?: FilterManufacturer[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="inline-flex h-9 items-center justify-center gap-2 rounded-none border-0 bg-transparent px-0 text-[12px] font-normal uppercase leading-tight tracking-[0.16em] text-[#1F2A44] transition duration-200 ease-out hover:text-[#6F8F72] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100">
        <SlidersHorizontal className="h-4 w-4" />
        Filteri
      </SheetTrigger>
      <SheetContent side="right" className="w-[92vw] max-w-[560px] overflow-y-auto border-l border-[#D7C9B7]/80 bg-[#FBF8F1] px-6 py-10 shadow-[0_24px_80px_rgba(31,42,68,0.16)] sm:px-10 sm:py-12">
        <SheetTitle className="sr-only">Filteri proizvoda</SheetTitle>
        <div className="pb-4">
          <FilterSidebar activeCategory={activeCategory} activeFilter={activeFilter} activeManufacturer={activeManufacturer} activeSort={activeSort} activeSubcategory={activeSubcategory} activeView={activeView} categories={categories} manufacturers={manufacturers} onApply={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
