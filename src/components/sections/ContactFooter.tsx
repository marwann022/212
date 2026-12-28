"use client";

import { ArrowUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { useLanguage } from "@/components/layout/LanguageContext";

export function ContactFooter({ showCta = false }: { showCta?: boolean }) {
  const { isAr } = useLanguage();

  return (
    <>
      {showCta && <section id="contact" className="contact-cta" aria-labelledby="contact-title" tabIndex={-1}>
        <div className="contact-content">
          <p className="section-index"><span className="tabular-nums">06</span> {isAr ? "ابدأ المحادثة" : "START A CONVERSATION"}</p>
          <h2 id="contact-title">
            {isAr ? (
              <>سوقك القادم<br />يبدأ<br /><em>بمحادثة.</em></>
            ) : (
              <>Your next market<br />starts with a<br /><em>conversation.</em></>
            )}
          </h2>
          <p>
            {isAr
              ? "أخبرنا عن منتجك أو خطتك، وسنتواصل معك لمناقشة الفرصة المناسبة."
              : "Tell us what you are building. We'll get back to you to discuss the opportunity."}
          </p>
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
            <p>212<sup className="degree-unit">°F</sup> {isAr ? "فرنشايز مصر" : "FRANCHISE EGYPT LLC"}</p>
            <span>{isAr ? "الدرجة الإضافية" : "THE EXTRA DEGREE"}</span>
          </div>
          <address>
            {isAr ? (
              <>24 شارع الشهيد مصطفى رياض<br />مدينة نصر، القاهرة، مصر</>
            ) : (
              <>24 Al Shaheed Mustafa Riyad St.<br />Nasr City, Cairo, Egypt</>
            )}
          </address>
          <div className="footer-contact">
            <a href="mailto:info@212franchise.com">info@212franchise.com</a>
            <a href="tel:+20222611018">+20 2 2261 1018</a>
            <a href="tel:+201200925552">+20 120 092 5552</a>
            <a href="https://wa.me/201200925552" target="_blank" rel="noopener noreferrer">{isAr ? "واتساب" : "WhatsApp"}</a>
          </div>
          <nav className="footer-links" aria-label={isAr ? "صفحات إضافية" : "Additional pages"}>
            <Link href="/">{isAr ? "الرئيسية" : "Home"}</Link>
            <Link href="/about-us">{isAr ? "من نحن" : "About us"}</Link>
            <Link href="/products">{isAr ? "المنتجات" : "Products"}</Link>
            <Link href="/contactus">{isAr ? "تواصل معنا" : "Contact us"}</Link>
          </nav>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} 212<sup className="degree-unit">°F</sup> {isAr ? "فرنشايز مصر" : "Franchise Egypt"}</span>
            <a href="#top"><ArrowUp size={15} strokeWidth={1.8} aria-hidden="true" />{isAr ? "العودة للأعلى" : "Back to top"}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
