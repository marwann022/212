import type { Metadata } from "next";
import { shareMetadata } from "@/data/share-metadata";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ProductsIndexPage } from "@/components/pages/ContentPages";

export const metadata: Metadata = shareMetadata(
  "Products | 212°F Franchise Egypt",
  "Explore five product areas in engineering, energy, construction, connected living, and marine design.",
  "/products",
);

export default function Products() {
  return <><Navbar /><main id="top" className="detail-page"><ProductsIndexPage /></main><ContactFooter /></>;
}
