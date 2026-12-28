import type { Metadata } from "next";
import { shareMetadata } from "@/data/share-metadata";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ProductPage } from "@/components/pages/ContentPages";
import { productsFor } from "@/data/localized-products";

const products = productsFor("ar");

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return {};
  return shareMetadata(
    `${product.title} | 212°F فرانشايز إيجيبت`,
    product.summary,
    `/products/${product.slug}`, "ar",
  );
}

export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return <><Navbar /><main id="top" className="detail-page"><ProductPage ar sector={product} /></main><ContactFooter /></>;
}
