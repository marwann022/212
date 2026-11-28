import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ProductsIndexPage } from "@/components/pages/ContentPages";

export const metadata: Metadata = {
  title: "Products | 212°F Franchise Egypt",
  description: "Explore five product areas from 212°F Franchise Egypt.",
};

export default function Products() {
  return <><Navbar /><main id="top" className="detail-page"><ProductsIndexPage /></main><ContactFooter /></>;
}
