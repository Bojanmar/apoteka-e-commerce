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
    <div className="bg-[#FBF8F4] px-3 py-3 md:px-6">
      <nav aria-label="Kategorije" className="mx-auto grid w-full max-w-[1480px] grid-cols-2 rounded-[18px] border border-[rgba(31,42,68,0.08)] bg-[#FDFCF8] p-2 text-[12px] font-medium leading-tight tracking-[0.04em] text-[#1F2A44] shadow-[0_12px_35px_rgba(31,42,68,0.06)] sm:grid-cols-4 lg:grid-cols-8">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "group/category relative flex min-h-[62px] min-w-0 items-center justify-center gap-2.5 rounded-[14px] px-3 text-center text-[#1F2A44] transition-all duration-200 ease-out hover:bg-[rgba(111,143,114,0.06)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/30 lg:min-h-[64px] lg:rounded-none lg:px-4",
                index > 0 && "lg:border-l lg:border-[rgba(31,42,68,0.08)]",
                item.priority && !item.active && "bg-[rgba(111,143,114,0.045)] after:absolute after:bottom-2 after:left-1/2 after:h-px after:w-8 after:-translate-x-1/2 after:bg-[#6F8F72]/45 lg:rounded-[14px]",
                item.active && "bg-[#1F2A44] text-white shadow-[0_10px_28px_rgba(31,42,68,0.22)] hover:bg-[#1F2A44] hover:shadow-[0_12px_32px_rgba(31,42,68,0.26)] lg:rounded-[14px] lg:border-l-0"
              )}
            >
              <span className={cn("grid h-9 w-9 shrink-0 place-items-center text-[#6F8F72] transition duration-200 ease-out", item.active && "rounded-full bg-[rgba(111,143,114,0.18)]")}>
                <Icon className="h-5 w-5 stroke-[1.55]" />
              </span>
              <span className="min-w-0 text-balance">{item.label}</span>
              {item.active ? <span className="absolute bottom-1.5 left-1/2 h-0.5 w-[42px] -translate-x-1/2 rounded-full bg-[#6F8F72]" /> : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
