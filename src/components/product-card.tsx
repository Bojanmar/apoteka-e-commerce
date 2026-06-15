import Link from "next/link";
import Image from "next/image";
import { AddToCartButton } from "@/components/add-to-cart-button";
import type { Product } from "@/types";

const formatter = new Intl.NumberFormat("sr-RS");
const formatDiscount = (discount: string) => {
  const normalized = discount.replace("-", "").trim();
  return normalized.toLowerCase().startsWith("usteda") || normalized.toLowerCase().startsWith("ušteda")
    ? normalized
    : `Ušteda ${normalized}`;
};

export function ProductCard({
  product,
  variant = "soft",
}: {
  product: Product;
  variant?: "soft" | "listing";
}) {
  const isListing = variant === "listing";

  return (
    <article
      className={
        isListing
          ? "group"
          : "group border border-[#ECE6DD] bg-[#FDFCF8] p-2 transition duration-200 ease-out hover:border-[#6F8F72]"
      }
    >
      <Link href={`/proizvodi/${product.slug}`} className={isListing ? "block overflow-hidden bg-[#F1EBE1]" : "block overflow-hidden bg-transparent"}>
        <div className="relative aspect-[4/5]">
          {!product.discount ? (
            <span className="absolute left-4 top-4 z-10 text-[10px] uppercase tracking-[0.24em] text-[#6D665B]">
              {product.tags[0] ?? product.category}
            </span>
          ) : null}
          {product.discount ? (
            <span className="absolute left-4 top-4 z-10 grid min-h-11 min-w-[122px] place-items-center rounded-[6px] bg-[#1F2A44] px-3 py-2 text-center text-[10px] font-medium uppercase leading-tight tracking-[0.08em] text-white">
              {formatDiscount(product.discount)}
            </span>
          ) : null}
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-contain p-12 mix-blend-darken transition duration-500 ease-out group-hover:scale-[1.035] sm:p-10 md:p-14"
            />
          ) : (
            <div className={`absolute left-1/2 top-1/2 h-28 w-20 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-gradient-to-br shadow-sm ${product.imageTone}`} />
          )}
        </div>
      </Link>
      <div className="flex items-start justify-between gap-4 pt-4">
        <Link href={`/proizvodi/${product.slug}`} className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#6F8F72]">{product.brand}</p>
          <h3 className="mt-2 text-sm font-light leading-5 text-[#1F2A44] md:text-[15px]">{product.name}</h3>
          <p className="mt-1 line-clamp-1 text-xs leading-5 text-[#6D665B]">{product.description}</p>
          <div className="mt-3 flex items-baseline gap-2">
            <p className="text-sm text-[#1F2A44]">{formatter.format(product.price)} RSD</p>
            {product.oldPrice ? <p className="text-xs text-[#8D8275] line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
          </div>
          {product.unitPrice ? <p className="mt-1 text-[11px] text-[#8D8275]">{product.unitPrice}</p> : null}
        </Link>
        <AddToCartButton product={product} compact className="mt-1 shrink-0" />
      </div>
    </article>
  );
}
