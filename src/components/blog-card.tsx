import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group overflow-hidden border border-[#ECE6DD] bg-[#FDFCF8] transition hover:border-[#6F8F72]">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-50">
        {post.image ? (
          <Image src={post.image} alt={post.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-300 group-hover:scale-[1.03]" />
        ) : null}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
          <span className="rounded-[6px] bg-[#EEF1E8] px-3 py-1 font-medium text-[#6F8F72]">{post.category}</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="mt-4 line-clamp-2 text-lg font-light tracking-[-0.03em] text-[#1F2A44]">{post.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#6D665B]">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#6F8F72]">
          Pročitaj savet
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </Link>
  );
}
