import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Promotion } from "@/types";

export function PromoCard({ promotion }: { promotion: Promotion }) {
  return (
    <Link href={promotion.href} className={`group border border-[#ECE6DD] bg-gradient-to-br ${promotion.tone} p-6 transition hover:border-[#6F8F72]`}>
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#6F8F72]">{promotion.eyebrow}</p>
      <h3 className="mt-8 max-w-md text-2xl font-light tracking-[-0.03em] text-[#1F2A44]">{promotion.title}</h3>
      <p className="mt-3 max-w-md text-sm leading-6 text-[#6D665B]">{promotion.description}</p>
      <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#6F8F72]">
        {promotion.cta}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
