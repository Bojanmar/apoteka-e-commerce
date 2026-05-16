import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={post.href ?? `/blog#${post.slug}`} target={post.href ? "_blank" : undefined} className="group overflow-hidden rounded-[18px] border border-emerald-950/10 bg-white shadow-[0_10px_28px_rgba(15,54,44,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(15,54,44,0.09)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-50">
        {post.image ? (
          <Image src={post.image} alt={post.title} fill className="object-cover transition duration-300 group-hover:scale-[1.03]" />
        ) : null}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
          <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-700">{post.category}</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="mt-4 line-clamp-2 text-lg font-semibold tracking-[-0.03em] text-slate-950">{post.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
          Pročitaj savet
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </Link>
  );
}
