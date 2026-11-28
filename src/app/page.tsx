import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/layout/Navbar";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <AboutPreview />
      <ContactFooter />
      <ScrollToTop />
    </main>
  );
}
