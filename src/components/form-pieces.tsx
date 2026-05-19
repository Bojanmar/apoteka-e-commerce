import { Label } from "@/components/ui/label";

export function CheckboxLine({ label, count }: { label: string; count?: number }) {
  const id = label.toLowerCase().replaceAll(" ", "-");

  return (
    <Label htmlFor={id} className="flex cursor-pointer items-center justify-between gap-3 text-sm font-normal text-[#4D5363]">
      <span className="flex items-center gap-3">
        <input id={id} type="checkbox" className="h-4 w-4 rounded border-[#D8CDBB] accent-[#6F8F72]" />
        {label}
      </span>
      {count ? <span className="text-xs text-slate-400">{count}</span> : null}
    </Label>
  );
}
