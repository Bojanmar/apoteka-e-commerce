import Link from "next/link";
import Image from "next/image";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/types";

const formatter = new Intl.NumberFormat("sr-RS");
const formatDiscount = (discount: string) => discount.replace("-", "");
const saleRed = "bg-[#df0037]";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-[10px] border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_22px_60px_rgba(15,54,44,0.08)]">
      <Link href={`/proizvodi/${product.slug}`} className="block">
        <div className="relative m-2 grid aspect-[1.05] place-items-center overflow-hidden border border-slate-100 bg-white md:m-3">
          {product.discount ? (
            <Badge className={`absolute left-3 top-3 z-10 grid h-14 w-14 place-items-center rounded-full border-0 ${saleRed} p-0 text-[18px] font-extrabold leading-none text-white shadow-[0_10px_24px_rgba(223,0,55,0.22)] md:h-16 md:w-16 md:text-[20px]`}>
              {formatDiscount(product.discount)}
            </Badge>
          ) : null}
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              width={240}
              height={190}
              className="h-[78%] w-[78%] object-contain mix-blend-multiply transition duration-200 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className={`h-20 w-14 rounded-3xl bg-gradient-to-br shadow-sm md:h-28 md:w-20 ${product.imageTone}`} />
          )}
        </div>
      </Link>
      <div className="p-3 pt-1 text-center md:p-5 md:pt-2">
        <p className="truncate text-[10px] font-medium uppercase tracking-[0.16em] text-emerald-700 md:text-xs">{product.brand}</p>
        <Link href={`/proizvodi/${product.slug}`}>
          <h3 className="mx-auto mt-1 line-clamp-2 text-[13px] font-semibold leading-4 text-slate-950 md:mt-2 md:min-h-12 md:text-base md:leading-6">{product.name}</h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500 md:mt-2 md:text-sm md:leading-6">{product.description}</p>
        <div className="mt-3 flex items-end justify-between gap-2 text-left md:mt-5 md:gap-3">
          <div className="min-w-0 flex-1 text-center">
            {product.oldPrice ? <p className="text-sm font-medium text-[#df0037] line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
            <p className="text-[20px] font-bold leading-tight text-slate-700 md:text-[28px]">{formatter.format(product.price)} RSD</p>
          </div>
          <AddToCartButton product={product} compact />
        </div>
      </div>
    </article>
  );
}
