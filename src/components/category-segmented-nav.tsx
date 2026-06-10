import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type CategorySegmentItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  active?: boolean;
  priority?: boolean;
};

export function CategorySegmentedNav({ items }: { items: CategorySegmentItem[] }) {
  return (
    <div className="bg-[#FBF8F4] px-3 py-2 md:px-6">
      <nav aria-label="Kategorije" className="mx-auto grid w-full max-w-[1480px] grid-cols-2 rounded-[12px] border border-[rgba(31,42,68,0.08)] bg-[#FDFCF8] p-1 text-[11px] font-medium leading-tight tracking-[0.04em] text-[#1F2A44] shadow-[0_8px_24px_rgba(31,42,68,0.045)] sm:grid-cols-4 lg:grid-cols-8">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "group/category relative flex min-h-[44px] min-w-0 items-center justify-center gap-2 rounded-[10px] px-2 text-center text-[#1F2A44] transition-all duration-200 ease-out hover:bg-[rgba(111,143,114,0.06)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/30 lg:min-h-[46px] lg:rounded-none lg:px-3",
                index > 0 && "lg:border-l lg:border-[rgba(31,42,68,0.08)]",
                item.active && "bg-[#1F2A44] text-white shadow-[0_8px_22px_rgba(31,42,68,0.2)] hover:bg-[#1F2A44] hover:shadow-[0_10px_26px_rgba(31,42,68,0.24)] lg:rounded-[10px] lg:border-l-0"
              )}
            >
              <span className={cn("grid h-7 w-7 shrink-0 place-items-center text-[#6F8F72] transition duration-200 ease-out", item.active && "rounded-full bg-[rgba(111,143,114,0.18)]")}>
                <Icon className="h-4 w-4 stroke-[1.55]" />
              </span>
              <span className="min-w-0 text-balance">{item.label}</span>
              {item.active ? <span className="absolute bottom-1 left-1/2 h-px w-8 -translate-x-1/2 rounded-full bg-[#6F8F72]" /> : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
