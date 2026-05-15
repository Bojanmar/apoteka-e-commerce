import { Skeleton } from "@/components/ui/skeleton";

export function LoadingSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Učitavanje proizvoda">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="rounded-[2rem] border border-emerald-950/10 bg-white p-3">
          <Skeleton className="aspect-[4/3] rounded-[1.5rem]" />
          <div className="p-3">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="mt-4 h-5 w-4/5" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-6 h-10 w-full rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
