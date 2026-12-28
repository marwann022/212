import { notFound, permanentRedirect } from "next/navigation";
import { sectors } from "@/data/site-content";
import { getProduct } from "@/data/products";

const oldPaths = ["mission-vision-values", "franchise-opportunities", ...sectors.map(({ slug }) => slug)];

export function generateStaticParams() {
  return oldPaths.map((slug) => ({ slug }));
}

export default async function OldSiteRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "mission-vision-values") permanentRedirect("/about-us");
  if (slug === "franchise-opportunities") permanentRedirect("/products");
  if (getProduct(slug)) permanentRedirect(`/products/${slug}`);
  if (sectors.some((sector) => sector.slug === slug)) permanentRedirect("/products");
  notFound();
}
