import Link from "next/link";
import type { Metadata } from "next";
import { BlogCard } from "@/components/blog-card";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { blogPosts } from "@/data/blogPosts";
import { cn } from "@/lib/utils";

const filters = ["Sve", "Ishrana", "Suplementi", "Probava", "Zdravlje"];

export const metadata: Metadata = {
  title: "Saveti farmaceuta i edukacija",
  description: "Edukativni tekstovi apoteke Kalitea o suplementima, probiotiku, ishrani, prevenciji i svakodnevnoj nezi.",
  alternates: {
    canonical: "/blog",
  },
};

type BlogPageProps = {
  searchParams?: Promise<{ category?: string }>;
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const activeCategory = params?.category ?? "Sve";
  const posts = activeCategory === "Sve" ? blogPosts : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-3 py-8 md:px-6 md:py-10">
        <div className="mx-auto max-w-[1480px]">
          <div className="border-b border-[#D8D1C6] pb-8">
            <SectionHeading
              eyebrow="Saveti i edukacija"
              title="Stručni vodiči za informisan izbor."
              description="Praktični tekstovi o suplementima, ishrani, prevenciji i svakodnevnoj nezi, zasnovani na edukativnom sadržaju apoteke."
            />
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#D8D1C6] pt-4">
              {filters.map((filter) => (
                <Link
                  key={filter}
                  href={filter === "Sve" ? "/blog" : `/blog?category=${encodeURIComponent(filter)}`}
                  className={cn(
                    "border-b border-transparent pb-1 text-[12px] font-normal uppercase tracking-[0.16em] text-[#1F2A44] opacity-55 transition hover:border-[#1F2A44] hover:opacity-100",
                    activeCategory === filter && "border-[#1F2A44] opacity-100"
                  )}
                >
                  {filter}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
