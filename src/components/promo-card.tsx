import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Promotion } from "@/types";

export function PromoCard({ promotion }: { promotion: Promotion }) {
  return (
    <Link href={promotion.href} className={`group rounded-[2rem] border border-emerald-950/10 bg-gradient-to-br ${promotion.tone} p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,54,44,0.08)]`}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">{promotion.eyebrow}</p>
      <h3 className="mt-8 max-w-md text-2xl font-semibold tracking-[-0.03em] text-slate-950">{promotion.title}</h3>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{promotion.description}</p>
      <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
        {promotion.cta}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
