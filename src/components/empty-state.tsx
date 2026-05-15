import Link from "next/link";
import { SearchX } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
  cta: string;
  href: string;
};

export function EmptyState({ title, description, cta, href }: EmptyStateProps) {
  return (
    <div className="grid min-h-80 place-items-center rounded-[2rem] border border-dashed border-emerald-950/20 bg-white p-8 text-center">
      <div>
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
          <SearchX className="h-6 w-6" />
        </span>
        <h2 className="mt-5 text-xl font-semibold text-slate-950">{title}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{description}</p>
        <Link href={href} className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800">
          {cta}
        </Link>
      </div>
    </div>
  );
}
