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
      <section className="bg-[#FBF8F4] px-3 py-8 md:px-6 md:py-10">
        <div className="mx-auto max-w-[1480px]">
          <div className="border-b border-[#D8D1C6] pb-8">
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
                    "border border-[#ECE6DD] bg-[#FDFCF8] px-3.5 py-2 text-sm font-medium text-[#1F2A44] transition hover:border-[#6F8F72] hover:text-[#6F8F72]",
                    activeCategory === filter && "border-[#6F8F72] bg-[#6F8F72] text-white hover:bg-[#6F8F72] hover:text-white"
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
