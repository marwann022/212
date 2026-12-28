import type { Metadata } from "next";
import { shareMetadata } from "@/data/share-metadata";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ContactPage } from "@/components/pages/ContentPages";

export const metadata: Metadata = shareMetadata(
  "تواصل معنا | 212°F فرانشايز إيجيبت",
  "تواصل مع فريقنا لمناقشة التوسع في الأسواق أو تطوير منتج أو فكرة جديدة.",
  "/contactus", "ar",
);

export default function Page() {
  return <><Navbar /><main id="top" className="detail-page"><ContactPage ar /></main><ContactFooter /></>;
}
