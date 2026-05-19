import Link from "next/link";
import Image from "next/image";
import { AddToCartButton } from "@/components/add-to-cart-button";
import type { Product } from "@/types";

const formatter = new Intl.NumberFormat("sr-RS");

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group">
      <Link href={`/proizvodi/${product.slug}`} className="block overflow-hidden bg-[#f1f0eb]">
        <div className="relative aspect-[4/5]">
          <span className="absolute left-4 top-4 z-10 text-[10px] uppercase tracking-[0.24em] text-black/45">
            {product.tags[0] ?? product.category}
          </span>
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-contain p-10 mix-blend-multiply transition duration-500 ease-out group-hover:scale-[1.035] md:p-14"
            />
          ) : (
            <div className={`absolute left-1/2 top-1/2 h-28 w-20 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-gradient-to-br shadow-sm ${product.imageTone}`} />
          )}
        </div>
      </Link>
      <div className="flex items-start justify-between gap-4 pt-4">
        <Link href={`/proizvodi/${product.slug}`} className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#315c45]">{product.brand}</p>
          <h3 className="mt-2 text-sm font-normal leading-5 text-black md:text-[15px]">{product.name}</h3>
          <p className="mt-1 line-clamp-1 text-xs leading-5 text-black/48">{product.description}</p>
          <div className="mt-3 flex items-baseline gap-2">
            <p className="text-sm text-black">{formatter.format(product.price)} RSD</p>
            {product.oldPrice ? <p className="text-xs text-black/38 line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
          </div>
        </Link>
        <AddToCartButton product={product} compact className="mt-1 shrink-0" />
      </div>
    </article>
  );
}
