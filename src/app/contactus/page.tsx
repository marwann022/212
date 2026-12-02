import type { Metadata } from "next";
import { shareMetadata } from "@/data/share-metadata";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ContactPage } from "@/components/pages/ContentPages";

export const metadata: Metadata = shareMetadata(
  "Contact Us | 212°F Franchise Egypt",
  "Talk with 212°F Franchise Egypt about market expansion, products, or a new idea.",
  "/contactus",
);

export default function ContactUs() {
  return <><Navbar /><main id="top" className="detail-page"><ContactPage /></main><ContactFooter showCta={false} /></>;
}
