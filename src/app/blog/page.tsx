import { BlogCard } from "@/components/blog-card";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { blogPosts } from "@/data/blogPosts";

export default function BlogPage() {
  return (
    <PageShell>
      <section className="px-4 py-10 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2.5rem] border border-emerald-950/10 bg-white p-6 md:p-10">
            <SectionHeading eyebrow="Zdravstveni saveti" title="Jasan edukativni sadržaj za bolji izbor proizvoda." description="Kratki tekstovi sa neutralnim informacijama, bez tvrdnji koje obećavaju medicinski ishod." />
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <div className="mt-8 rounded-[2rem] border border-emerald-950/10 bg-white p-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Teme koje vredi razviti</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Imunitet tokom sezone, osnovna kućna apoteka, nega kože leti, bezbedno čitanje deklaracija, suplementi za putovanje i higijena za porodicu.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
