import type { MetadataRoute } from "next";
import { getCatalogProducts } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/seo";
import { blogPosts } from "@/data/blogPosts";

export const dynamic = "force-dynamic";

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "daily" as const },
  { path: "/proizvodi", priority: 0.95, changeFrequency: "daily" as const },
  { path: "/kalbiotik-probiotik", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/blog", priority: 0.75, changeFrequency: "weekly" as const },
  { path: "/kontakt", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/dostava-i-placanje", priority: 0.55, changeFrequency: "monthly" as const },
  { path: "/uslovi-kupovine", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/politika-privatnosti", priority: 0.45, changeFrequency: "yearly" as const },
  { path: "/reklamacije-i-povracaj", priority: 0.45, changeFrequency: "monthly" as const },
  { path: "/obrazac-za-odustanak", priority: 0.4, changeFrequency: "monthly" as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const products = await getCatalogProducts();
  const productRoutes = products.map((product) => ({
    url: absoluteUrl(`/proizvodi/${product.slug}`),
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
    images: product.image ? [absoluteUrl(product.image)] : undefined,
  }));
  const blogRoutes = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
    images: post.image ? [absoluteUrl(post.image)] : undefined,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...productRoutes,
    ...blogRoutes,
  ];
}
