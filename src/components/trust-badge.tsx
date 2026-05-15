import type { LucideIcon } from "lucide-react";

type TrustBadgeProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function TrustBadge({ icon: Icon, title, description }: TrustBadgeProps) {
  return (
    <div className="rounded-[2rem] border border-emerald-950/10 bg-white p-5">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-5 font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}
