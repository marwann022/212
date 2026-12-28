import { ArrowUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";

export function ContactFooter({ showCta = false }: { showCta?: boolean }) {
  return (
    <>
      {showCta && <section id="contact" className="contact-cta" aria-labelledby="contact-title" tabIndex={-1}>
        <div className="contact-content">
          <p className="section-index"><span className="tabular-nums">06</span> START A CONVERSATION</p>
          <h2 id="contact-title">Your next market<br />starts with a<br /><em>conversation.</em></h2>
          <p>Tell us what you are building. We&apos;ll get back to you to discuss the opportunity.</p>
          <ContactForm />
        </div>
        <div className="contact-visual">
          <Image
            src="/images/contact/market-expansion.png"
            alt="Aerial view connecting Egypt with Gulf and North African markets"
            fill
            sizes="(max-width: 800px) 100vw, 48vw"
            className="contact-map"
          />
          <div className="contact-visual-shade" aria-hidden="true" />
          <div className="contact-coordinates" aria-hidden="true">
            <span>CAIRO · 30.0444° N</span><i /><span>GULF · NORTH AFRICA</span>
          </div>
        </div>
      </section>}

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div>
            <p>212<sup className="degree-unit">°F</sup> FRANCHISE EGYPT LLC</p>
            <span>THE EXTRA DEGREE</span>
          </div>
          <address>
            24 Al Shaheed Mustafa Riyad St.<br />Nasr City, Cairo, Egypt
          </address>
          <div className="footer-contact">
            <a href="mailto:info@212franchise.com">info@212franchise.com</a>
            <a href="tel:+20222611018">+20 2 2261 1018</a>
            <a href="tel:+201200925552">+20 120 092 5552</a>
            <a href="https://wa.me/201200925552" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
          <nav className="footer-links" aria-label="Additional pages">
            <Link href="/">Home</Link>
            <Link href="/about-us">About us</Link>
            <Link href="/products">Products</Link>
            <Link href="/contactus">Contact us</Link>
          </nav>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} 212<sup className="degree-unit">°F</sup> Franchise Egypt</span>
            <a href="#top"><ArrowUp size={15} strokeWidth={1.8} aria-hidden="true" />Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
