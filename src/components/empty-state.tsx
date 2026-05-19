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
    <div className="grid min-h-80 place-items-center border border-dashed border-[#D8D1C6] bg-[#FDFCF8] p-8 text-center">
      <div>
        <span className="mx-auto grid h-14 w-14 place-items-center bg-[#EEF1E8] text-[#6F8F72]">
          <SearchX className="h-6 w-6" />
        </span>
        <h2 className="mt-5 text-xl font-light text-[#1F2A44]">{title}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6D665B]">{description}</p>
        <Link href={href} className="mt-6 inline-flex h-10 items-center justify-center bg-[#1F2A44] px-4 py-2 text-sm font-medium text-white hover:bg-[#24324A]">
          {cta}
        </Link>
      </div>
    </div>
  );
}
