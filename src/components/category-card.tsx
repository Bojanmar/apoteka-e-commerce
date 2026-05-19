import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/types";

export function CategoryCard({ category }: { category: Category }) {
  const Icon = category.icon;

  return (
    <Link
      href={`/proizvodi?category=${category.slug}`}
      className="group border border-[#ECE6DD] bg-[#FDFCF8] p-4 transition duration-300 hover:border-[#6F8F72] md:p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <span className={`grid h-12 w-12 place-items-center rounded-2xl ${category.accent}`}>
          <Icon className="h-5 w-5" />
        </span>
        <ArrowUpRight className="h-5 w-5 text-[#6D665B] transition group-hover:text-[#6F8F72]" />
      </div>
      <h3 className="mt-5 text-base font-light tracking-[-0.03em] text-[#1F2A44] md:mt-6 md:text-lg">{category.name}</h3>
      <p className="mt-2 text-sm leading-6 text-[#6D665B]">{category.description}</p>
      <p className="mt-5 text-xs font-medium text-[#6D665B]">{category.productCount} proizvoda</p>
    </Link>
  );
}
