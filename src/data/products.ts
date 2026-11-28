import { sectors } from "@/data/site-content";

// The public pages read one product collection. It can be replaced by a CMS or
// database adapter later without changing the page template or product links.
const productSlugs = [
  "automation-robotics",
  "solar-energy",
  "prefabricated-steel-structure-units",
  "smart-home-device",
  "floating-houses-and-marine-architecture",
] as const;

export const products = productSlugs.map((slug) => {
  const product = sectors.find((item) => item.slug === slug);
  if (!product) throw new Error(`Missing product data for ${slug}`);
  return product;
});

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
