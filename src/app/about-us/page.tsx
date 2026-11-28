import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { AboutPage } from "@/components/pages/ContentPages";

export const metadata: Metadata = {
  title: "About 212°F Franchise Egypt",
  description: "Our mission, values, three pillars, and regional market experience.",
};

export default function AboutUs() {
  return <><Navbar /><main id="top" className="detail-page"><AboutPage /></main><ContactFooter /></>;
}
