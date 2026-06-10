import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { blogPosts } from "@/data/blogPosts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) notFound();

  return (
    <PageShell>
      <article className="bg-[#FBF8F4] px-4 py-9 md:px-6 md:py-12">
        <div className="mx-auto max-w-[1180px]">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F72]">
            <ArrowLeft className="h-4 w-4" />
            Svi saveti
          </Link>
          <header className="mt-8 max-w-4xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#6F8F72]">{post.category} · {post.readTime}</p>
            <h1 className="mt-4 text-4xl font-light leading-[1.05] tracking-[-0.055em] text-[#1F2A44] md:text-6xl">{post.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[#6D665B]">{post.excerpt}</p>
          </header>

          {post.image ? (
            <div className="relative mt-10 aspect-[16/8] overflow-hidden bg-[#F1EBE1]">
              <Image src={post.image} alt={post.title} fill priority sizes="(min-width: 1200px) 1180px, 100vw" className="object-cover" />
            </div>
          ) : null}

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="max-w-3xl space-y-8 text-base leading-8 text-[#5F5A52]">
              <section>
                <h2 className="text-2xl font-medium tracking-[-0.03em] text-[#1F2A44]">Kako doneti informisan izbor</h2>
                <p className="mt-4">{post.excerpt} Obratite pažnju na deklaraciju, preporučenu upotrebu i informacije proizvođača.</p>
              </section>
              <section>
                <h2 className="text-2xl font-medium tracking-[-0.03em] text-[#1F2A44]">Kada pitati farmaceuta</h2>
                <p className="mt-4">Ako koristite terapiju, imate hronično stanje, trudni ste ili dojite, pre izbora preparata razgovarajte sa farmaceutom ili lekarom.</p>
              </section>
              <p className="border-l-2 border-[#6F8F72] bg-[#F5F7F0] px-5 py-4 text-sm leading-7">
                Edukativni sadržaj nije zamena za dijagnozu, pregled ili individualni savet zdravstvenog stručnjaka.
              </p>
            </div>
            <aside className="h-fit border border-[#E7DED1] bg-[#FDFCF8] p-5 lg:sticky lg:top-28">
              <MessageCircle className="h-5 w-5 text-[#6F8F72]" />
              <h2 className="mt-4 text-xl font-medium text-[#1F2A44]">Imate dodatno pitanje?</h2>
              <p className="mt-3 text-sm leading-6 text-[#6D665B]">Pošaljite poruku našem timu i proverite informacije pre kupovine.</p>
              <Link href="/kontakt" className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-[6px] bg-[#1F2A44] px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                Pitaj farmaceuta
              </Link>
            </aside>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
