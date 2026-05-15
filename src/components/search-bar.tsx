import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type SearchBarProps = {
  compact?: boolean;
};

export function SearchBar({ compact = false }: SearchBarProps) {
  return (
    <form
      className={`group relative flex items-center rounded-full border border-emerald-900/10 bg-white shadow-[0_16px_60px_rgba(15,54,44,0.08)] transition focus-within:border-emerald-500 ${
        compact ? "h-12" : "h-16 md:h-18"
      }`}
    >
      <Search className="ml-5 h-5 w-5 text-emerald-700" aria-hidden="true" />
      <Input
        className="h-full min-w-0 flex-1 border-0 bg-transparent px-4 text-sm shadow-none outline-none placeholder:text-slate-400 focus-visible:ring-0 md:text-base"
        placeholder="Pretražite vitamine, negu kože, bebi program..."
        aria-label="Pretraga proizvoda"
      />
      <Button
        type="button"
        variant="ghost"
        className="mr-2 hidden rounded-full text-slate-500 hover:bg-emerald-50 md:inline-flex"
        aria-label="Napredna pretraga"
      >
        <SlidersHorizontal className="h-4 w-4" />
      </Button>
      <Button className="mr-2 rounded-full bg-emerald-700 px-5 text-white hover:bg-emerald-800">
        Traži
      </Button>
    </form>
  );
}
