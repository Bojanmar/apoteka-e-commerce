import { Skeleton } from "@/components/ui/skeleton";

export function ProductCardSkeleton() {
  return (
    <div className="rounded-[13px] border border-slate-100 bg-white p-2 shadow-[0_10px_28px_rgba(15,54,44,0.04)]">
      <Skeleton className="aspect-[1.02] rounded-xl bg-slate-100" />
      <div className="px-1 pb-1 pt-3">
        <Skeleton className="h-2.5 w-20 bg-slate-100" />
        <Skeleton className="mt-2 h-3.5 w-full bg-slate-100" />
        <Skeleton className="mt-1.5 h-3.5 w-3/4 bg-slate-100" />
        <div className="mt-3 flex items-end justify-between">
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-16 bg-slate-100" />
            <Skeleton className="h-3 w-12 bg-slate-100" />
          </div>
          <Skeleton className="h-8 w-8 rounded-full bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

export function PromoCardSkeleton() {
  return (
    <div className="grid grid-cols-[82px_1fr_32px] items-center gap-3 rounded-[12px] border border-slate-100 bg-white p-2 md:grid-cols-[126px_1fr_32px]">
      <Skeleton className="h-[76px] rounded-xl bg-slate-100" />
      <div>
        <Skeleton className="h-2.5 w-24 bg-slate-100" />
        <Skeleton className="mt-2 h-3.5 w-full bg-slate-100" />
        <Skeleton className="mt-1.5 h-3.5 w-3/4 bg-slate-100" />
      </div>
      <Skeleton className="h-7 w-7 rounded-full bg-slate-100" />
    </div>
  );
}

export function ArticleCardSkeleton() {
  return (
    <div className="grid grid-cols-[70px_1fr] gap-3 rounded-[14px] border border-slate-100 p-2">
      <Skeleton className="h-16 rounded-2xl bg-slate-100" />
      <div className="py-1">
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16 rounded-full bg-slate-100" />
          <Skeleton className="h-4 w-8 bg-slate-100" />
        </div>
        <Skeleton className="mt-2 h-3.5 w-full bg-slate-100" />
        <Skeleton className="mt-1.5 h-3.5 w-4/5 bg-slate-100" />
      </div>
    </div>
  );
}

