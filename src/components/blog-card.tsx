import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog#${post.slug}`} className="group rounded-[2rem] border border-emerald-950/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,54,44,0.08)]">
      <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
        <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-700">{post.category}</span>
        <span>{post.readTime}</span>
      </div>
      <h3 className="mt-8 text-xl font-semibold tracking-[-0.03em] text-slate-950">{post.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
      <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
        Pročitaj savet
        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
      </span>
    </Link>
  );
}
