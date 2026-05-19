import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type SearchBarProps = {
  compact?: boolean;
  variant?: "default" | "shop";
};

export function SearchBar({ compact = false, variant = "default" }: SearchBarProps) {
  const isShop = variant === "shop";

  return (
    <form
      className={`group relative flex items-center rounded-full border transition ${
        isShop
          ? "border-[#E9E2D7] bg-[#FDFCF8] shadow-[0_16px_42px_rgba(76,61,43,0.05)] focus-within:border-[#D0C6B8]"
          : "border-emerald-900/10 bg-white shadow-[0_16px_60px_rgba(15,54,44,0.08)] focus-within:border-emerald-500"
      } ${compact ? "h-12" : "h-12 md:h-14"}`}
    >
      <Search className={`ml-5 h-5 w-5 ${isShop ? "text-[#6F8F72]" : "text-emerald-700"}`} aria-hidden="true" />
      <Input
        className={`h-full min-w-0 flex-1 border-0 bg-transparent px-4 text-sm shadow-none outline-none focus-visible:ring-0 ${
          isShop ? "text-[#1F2A44] placeholder:text-[#8B92A3]" : "placeholder:text-slate-400"
        }`}
        placeholder="Pretrazite vitamine, negu koze, bebi program..."
        aria-label="Pretraga proizvoda"
      />
      <Button
        type="button"
        variant="ghost"
        className={`mr-2 hidden rounded-full md:inline-flex ${
          isShop ? "text-[#738094] hover:bg-[#F4F0E9]" : "text-slate-500 hover:bg-emerald-50"
        }`}
        aria-label="Napredna pretraga"
      >
        <SlidersHorizontal className="h-4 w-4" />
      </Button>
      <Button className={`mr-2 rounded-full px-5 text-white ${isShop ? "bg-[#6F8F72] hover:bg-[#647F67]" : "bg-emerald-700 hover:bg-emerald-800"}`}>
        Trazi
      </Button>
    </form>
  );
}
