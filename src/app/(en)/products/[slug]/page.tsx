import type { Metadata } from "next";
import { shareMetadata } from "@/data/share-metadata";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ProductPage } from "@/components/pages/ContentPages";
import { getProduct, products } from "@/data/products";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return shareMetadata(
    `${product.title} | 212°F Franchise Egypt`,
    product.summary,
    `/products/${product.slug}`,
  );
}

export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <><Navbar /><main id="top" className="detail-page"><ProductPage sector={product} /></main><ContactFooter /></>;
}
