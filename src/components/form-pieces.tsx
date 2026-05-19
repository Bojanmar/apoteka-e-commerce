import Link from "next/link";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function CheckboxLine({
  label,
  count,
  href,
  active = false,
}: {
  label: string;
  count?: number;
  href?: string;
  active?: boolean;
}) {
  const id = label.toLowerCase().replaceAll(" ", "-");
  const control = (
    <>
      <span className="flex min-w-0 items-center gap-3">
        <span
          className={cn(
            "grid h-4 w-4 shrink-0 place-items-center rounded border border-[#ECE6DD] bg-[#FDFCF8]",
            active && "border-[#6F8F72] bg-[#6F8F72]"
          )}
        >
          {active ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
        </span>
        <span className="min-w-0">{label}</span>
      </span>
      {count ? <span className="text-xs text-slate-400">{count}</span> : null}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          "flex items-center justify-between gap-3 rounded-xl px-2 py-1.5 text-sm font-normal text-[#4D5363] transition hover:bg-[#F8F6F1] hover:text-[#1F2A44]",
          active && "bg-[#EEF1E8] text-[#1F2A44]"
        )}
      >
        {control}
      </Link>
    );
  }

  return (
    <Label htmlFor={id} className="flex cursor-pointer items-center justify-between gap-3 text-sm font-normal text-[#4D5363]">
      <span className="flex items-center gap-3">
        <input id={id} type="checkbox" className="h-4 w-4 rounded border-[#ECE6DD] accent-[#6F8F72]" />
        {label}
      </span>
      {count ? <span className="text-xs text-slate-400">{count}</span> : null}
    </Label>
  );
}
