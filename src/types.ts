import type { LucideIcon } from "lucide-react";

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  productCount: number;
  accent: string;
  icon: LucideIcon;
  subcategories?: string[];
};

export type Product = {
  id: string;
  sku?: string;
  barcode?: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  price: number;
  oldPrice?: number;
  unitPrice?: string;
  discount?: string;
  isFeatured?: boolean;
  available: boolean;
  imageTone: string;
  image?: string;
  tags: string[];
  usage: string;
  notes: string;
};

export type Promotion = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  cta: string;
  href: string;
  tone: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  date: string;
  image?: string;
  href?: string;
};

export type Location = {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  email: string;
  image: string;
  mapEmbed: string;
  mapsHref: string;
};
