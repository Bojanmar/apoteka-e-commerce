import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/types";

export function CategoryCard({ category }: { category: Category }) {
  const Icon = category.icon;

  return (
    <Link
      href={`/proizvodi?category=${category.slug}`}
      className="group rounded-[1.6rem] border border-emerald-950/10 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,54,44,0.09)] md:rounded-[2rem] md:p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <span className={`grid h-12 w-12 place-items-center rounded-2xl ${category.accent}`}>
          <Icon className="h-5 w-5" />
        </span>
        <ArrowUpRight className="h-5 w-5 text-slate-300 transition group-hover:text-emerald-700" />
      </div>
      <h3 className="mt-5 text-base font-semibold tracking-tight text-slate-950 md:mt-6 md:text-lg">{category.name}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{category.description}</p>
      <p className="mt-5 text-xs font-medium text-slate-400">{category.productCount} proizvoda</p>
    </Link>
  );
}
