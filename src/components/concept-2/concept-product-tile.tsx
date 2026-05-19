import Image from "next/image";
import Link from "next/link";
import { ConceptCartButton } from "@/components/concept-2/concept-cart-button";
import type { ConceptProduct } from "@/data/concept2";

const formatter = new Intl.NumberFormat("sr-RS");

export function ConceptProductTile({ product, priority = false }: { product: ConceptProduct; priority?: boolean }) {
  return (
    <article className="group">
      <Link href={`/concept-2/proizvodi/${product.slug}`} className="block overflow-hidden bg-[#f1f0eb]">
        <div className="relative aspect-[4/5]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-contain p-10 mix-blend-multiply transition duration-500 ease-out group-hover:scale-[1.035] md:p-14"
          />
          <span className="absolute left-4 top-4 text-[10px] uppercase tracking-[0.24em] text-black/45">{product.tone}</span>
        </div>
      </Link>
      <div className="flex items-start justify-between gap-4 pt-4">
        <Link href={`/concept-2/proizvodi/${product.slug}`} className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#315c45]">{product.brand}</p>
          <h3 className="mt-2 text-sm font-normal leading-5 text-black md:text-[15px]">{product.name}</h3>
          <p className="mt-1 text-xs leading-5 text-black/48">{product.size}</p>
          <p className="mt-3 text-sm text-black">{formatter.format(product.price)} RSD</p>
        </Link>
        <ConceptCartButton product={product} compact className="mt-1 shrink-0" />
      </div>
    </article>
  );
}
