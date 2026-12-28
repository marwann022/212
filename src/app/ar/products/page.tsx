import type { Metadata } from "next";
import { shareMetadata } from "@/data/share-metadata";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ProductsIndexPage } from "@/components/pages/ContentPages";

export const metadata: Metadata = shareMetadata(
  "المنتجات | 212°F فرانشايز إيجيبت",
  "استكشف مجالاتنا الخمسة في الأتمتة والطاقة والبناء والمنازل الذكية والعمارة البحرية.",
  "/products", "ar",
);

export default function Page() {
  return <><Navbar /><main id="top" className="detail-page"><ProductsIndexPage ar /></main><ContactFooter /></>;
}
