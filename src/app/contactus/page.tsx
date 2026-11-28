import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ContactPage } from "@/components/pages/ContentPages";

export const metadata: Metadata = {
  title: "Contact Us | 212°F Franchise Egypt",
  description: "Talk with 212°F Franchise Egypt about market expansion, products, or a new idea.",
};

export default function ContactUs() {
  return <><Navbar /><main id="top" className="detail-page"><ContactPage /></main><ContactFooter showCta={false} /></>;
}
