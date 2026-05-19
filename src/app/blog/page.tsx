import Link from "next/link";
import { BlogCard } from "@/components/blog-card";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { blogPosts } from "@/data/blogPosts";
import { cn } from "@/lib/utils";

const filters = ["Sve", "Ishrana", "Suplementi", "Probava", "Zdravlje"];

type BlogPageProps = {
  searchParams?: Promise<{ category?: string }>;
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const activeCategory = params?.category ?? "Sve";
  const posts = activeCategory === "Sve" ? blogPosts : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <PageShell>
      <section className="bg-[#F6F1EA] px-3 py-3 md:px-6 md:py-5">
        <div className="mx-auto max-w-[1480px]">
          <div className="rounded-[18px] border border-[#E5D8C7] bg-[#FBF8F1] p-5 shadow-[0_18px_46px_rgba(76,61,43,0.05)] md:p-6">
            <SectionHeading
              eyebrow="Saveti i edukacija"
              title="Stručni vodiči za informisan izbor."
              description="Praktični tekstovi o suplementima, ishrani, prevenciji i svakodnevnoj nezi, zasnovani na edukativnom sadržaju apoteke."
            />
            <div className="mt-5 flex flex-wrap gap-2">
              {filters.map((filter) => (
                <Link
                  key={filter}
                  href={filter === "Sve" ? "/blog" : `/blog?category=${encodeURIComponent(filter)}`}
                  className={cn(
                    "rounded-full border border-emerald-950/10 bg-white px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800",
                    activeCategory === filter && "border-emerald-200 bg-emerald-700 text-white hover:bg-emerald-800 hover:text-white"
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
