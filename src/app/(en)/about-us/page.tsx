import type { Metadata } from "next";
import { shareMetadata } from "@/data/share-metadata";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { AboutPage } from "@/components/pages/ContentPages";

export const metadata: Metadata = shareMetadata(
  "About Us | 212°F Franchise Egypt",
  "Meet 212°F Franchise Egypt and see how we build markets, develop brands, and turn ideas into commercial realities.",
  "/about-us",
);

export default function AboutUs() {
  return <><Navbar /><main id="top" className="detail-page home-main"><AboutPage /></main><ContactFooter /></>;
}
