"use client";

import { ArrowUp } from "lucide-react";
import Image from "next/image";
import { Link, useSite } from "@/components/layout/Locale";
import { ContactForm } from "@/components/ContactForm";

export function ContactFooter({ showCta = false }: { showCta?: boolean }) {
  const { ar } = useSite();
  return (
    <>
      {showCta && <section id="contact" className="contact-cta" aria-labelledby="contact-title" tabIndex={-1}>
        <div className="contact-content">
          <p className="section-index"><span className="tabular-nums">06</span> {ar ? "تواصل معنا" : "START A CONVERSATION"}</p>
          <h2 id="contact-title">{ar ? <>خطوتك الأولى<br />نحو سوق جديدة<br /><em>تبدأ هنا.</em></> : <>Your next market<br />starts with a<br /><em>conversation.</em></>}</h2>
          <p>{ar ? <>حدّثنا عن مشروعك وسنتواصل معك لمناقشة الفرصة.</> : <>Tell us what you are building. We&apos;ll get back to you to discuss the opportunity.</>}</p>
          <ContactForm />
        </div>
        <div className="contact-visual">
          <Image
            src="/images/contact/market-expansion.png"
            alt={ar ? "صورة جوية تربط مصر بأسواق الخليج وشمال أفريقيا" : "Aerial view connecting Egypt with Gulf and North African markets"}
            fill
            sizes="(max-width: 800px) 100vw, 48vw"
            className="contact-map"
          />
          <div className="contact-visual-shade" aria-hidden="true" />
          <div className="contact-coordinates" aria-hidden="true">
            <span>{ar ? "القاهرة · 30.0444° شمالًا" : "CAIRO · 30.0444° N"}</span><i /><span>{ar ? "الخليج · شمال أفريقيا" : "GULF · NORTH AFRICA"}</span>
          </div>
        </div>
      </section>}

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div>
            <p><bdi dir="ltr">212<sup className="degree-unit">°F</sup></bdi> {ar ? "فرانشايز إيجيبت ش.ذ.م.م." : "FRANCHISE EGYPT LLC"}</p>
            <span>{ar ? "الدرجة الإضافية" : "THE EXTRA DEGREE"}</span>
          </div>
          <address>
            {ar ? <>24 شارع الشهيد مصطفى رياض<br />مدينة نصر، القاهرة، مصر</> : <>24 Al Shaheed Mustafa Riyad St.<br />Nasr City, Cairo, Egypt</>}
          </address>
          <div className="footer-contact">
            <a dir="ltr" href="mailto:info@212franchise.com">info@212franchise.com</a>
            <a dir="ltr" href="tel:+20222611018">+20 2 2261 1018</a>
            <a dir="ltr" href="tel:+201200925552">+20 120 092 5552</a>
            <a href="https://wa.me/201200925552" target="_blank" rel="noopener noreferrer">{ar ? "واتساب" : "WhatsApp"}</a>
          </div>
          <nav className="footer-links" aria-label={ar ? "صفحات إضافية" : "Additional pages"}>
            <Link href="/">{ar ? "الرئيسية" : "Home"}</Link>
            <Link href="/about-us">{ar ? "من نحن" : "About us"}</Link>
            <Link href="/products">{ar ? "المنتجات" : "Products"}</Link>
            <Link href="/contactus">{ar ? "تواصل معنا" : "Contact us"}</Link>
          </nav>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} <bdi dir="ltr">212<sup className="degree-unit">°F</sup></bdi> {ar ? "فرانشايز إيجيبت" : "Franchise Egypt"}</span>
            <a href="#top"><ArrowUp size={15} strokeWidth={1.8} aria-hidden="true" />{ar ? "العودة للأعلى" : "Back to top"}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
