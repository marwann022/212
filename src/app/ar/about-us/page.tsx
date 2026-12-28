import type { Metadata } from "next";
import { shareMetadata } from "@/data/share-metadata";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { AboutPage } from "@/components/pages/ContentPages";

export const metadata: Metadata = shareMetadata(
  "من نحن | 212°F فرانشايز إيجيبت",
  "تعرّف على دورنا في دخول أسواق جديدة وتطوير العلامات التجارية وتحويل الأفكار إلى منتجات.",
  "/about-us", "ar",
);

export default function Page() {
  return <><Navbar /><main id="top" className="detail-page home-main"><AboutPage ar /></main><ContactFooter /></>;
}
