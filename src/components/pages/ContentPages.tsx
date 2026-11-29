import Image from "next/image";
import Link from "next/link";
import { Eye, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { products } from "@/data/products";
import { reasons, services, values, type Sector } from "@/data/site-content";
import { PageMotion } from "./PageMotion";
import "./editorial-pages.css";

const productImages = [
  "/images/legacy/pexels-photo-19233057-scaled.webp",
  "/images/legacy/pexels-photo-4254172-scaled.webp",
  "/images/legacy/pexels-photo-29224552-scaled.webp",
  "/images/legacy/pexels-photo-16423104-scaled.webp",
  "/images/legacy/pexels-photo-27951598-scaled.webp",
];

function PageLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="ep-label"><span>{number}</span>{children}</p>;
}

function ProductLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="ep-text-link" href={href}>{children}<Eye size={19} strokeWidth={1.7} aria-hidden="true" /></Link>;
}

export function ProductsIndexPage() {
  return <PageMotion className="ep-page ep-products">
    <header className="ep-products-hero">
      <div className="ep-products-hero-copy">
        <PageLabel number="01 / 05">THE PRODUCT AREAS</PageLabel>
        <h1>Five<br /><em>product</em><br />areas.</h1>
        <p>Five areas of engineering, energy, construction, connected living, and marine design. Explore each one to see the applications and partnership model.</p>
        <a className="ep-hero-anchor" href="#product-list">Explore the five areas</a>
      </div>
      <div className="ep-products-hero-gallery" aria-label="Explore product areas">
        {products.map((product, index) => <Link className={`ep-products-hero-tile ${index === 0 ? "ep-products-hero-tile-feature" : ""}`} href={`/products/${product.slug}`} key={product.slug} style={{ animationDelay: `${index * 80}ms` }} aria-label={`Explore ${product.title}`}>
          <Image src={productImages[index]} alt={product.images[0].alt} fill priority={index === 0} sizes={index === 0 ? "(max-width: 800px) 82vw, 52vw" : "(max-width: 800px) 62vw, 15vw"} />
          <span className="ep-products-hero-tile-label"><small>0{index + 1} / 0{products.length}</small><strong>{product.title}</strong></span>
        </Link>)}
      </div>
    </header>
    <section id="product-list" className="ep-product-index" aria-labelledby="ep-product-index-title">
      <div className="ep-product-index-side">
        <PageLabel number="01">THE RANGE</PageLabel><h2 id="ep-product-index-title">The range.</h2>
        <p>Every product area has its own technical brief, market applications, and commercial route.</p>
        <div className="ep-product-index-counter"><strong>05</strong><span>product areas</span></div>
      </div>
      <div className="ep-product-list">{products.map((product, index) => <article className="ep-product-row" key={product.slug} data-reveal>
        <Link className="ep-product-row-link" href={`/products/${product.slug}`} aria-label={`Open ${product.title} product page`}>
          <div className="ep-product-row-image"><Image src={productImages[index]} alt={product.images[0].alt} fill sizes="(max-width: 800px) 100vw, 36vw" /><span>0{index + 1} / 0{products.length}</span></div>
          <div className="ep-product-row-copy"><p className="ep-product-category">{product.eyebrow}</p><h3>{product.title}</h3><p>{product.summary}</p><span className="ep-product-open">Open product page <Eye size={19} strokeWidth={1.7} aria-hidden="true" /></span></div>
        </Link>
      </article>)}</div>
    </section>
    <section className="ep-products-close" data-reveal><PageLabel number="212°F">THE REGIONAL PLATFORM</PageLabel><p>The product is the starting point. We help put the right distribution, technical support, and project relationships around it.</p><Link className="ep-plain-button" href="/contactus">Discuss a product area <MessageCircle size={18} aria-hidden="true" /></Link></section>
  </PageMotion>;
}

export function ProductPage({ sector }: { sector: Sector }) {
  const productIndex = products.findIndex((item) => item.slug === sector.slug);
  const related = products.filter((item) => item.slug !== sector.slug);
  const gallery = sector.images.slice(1).filter((image) => !image.src.includes("Gemini_Generated") && !/\/\d+(?:\.hv-1)?Picture\d+/.test(image.src)).slice(0, 4);
  return <PageMotion className="ep-page ep-product-detail">
    <header className="ep-detail-hero"><Image src={productImages[productIndex]} alt={sector.images[0].alt} fill priority sizes="100vw" /><div className="ep-detail-shade" /><div className="ep-detail-hero-top"><Link href="/products">All products</Link><span>0{productIndex + 1} / 0{products.length}</span></div><div className="ep-detail-hero-copy"><PageLabel number={`0${productIndex + 1}`}>{sector.eyebrow}</PageLabel><h1 className={sector.title.length > 30 ? "ep-long-title" : undefined}>{sector.title}</h1><p>{sector.summary}</p></div></header>
    <section className="ep-detail-overview" data-reveal><div><PageLabel number="01">THE OPPORTUNITY</PageLabel><h2>What this area covers.</h2></div><div><p className="ep-detail-lead">{sector.detail}</p><dl><div><dt>Partnership model</dt><dd>{sector.model}</dd></div><div><dt>Markets & applications</dt><dd>{sector.markets}</dd></div></dl></div></section>
    <section className="ep-detail-trends" data-reveal><div className="ep-detail-trends-heading"><PageLabel number="02">MARKET MOVEMENT</PageLabel><h2>Applications and trends.</h2></div><div className="ep-detail-trend-list">{sector.trends.map((trend, index) => <article key={trend.title}><span>0{index + 1}</span><h3>{trend.title}</h3><p>{trend.description}</p></article>)}</div></section>
    {gallery.length > 0 && <section className="ep-detail-gallery" aria-label={`${sector.title} gallery`} data-reveal><div><PageLabel number="03">IN CONTEXT</PageLabel><h2>In pictures.</h2></div><div className="ep-detail-gallery-track">{gallery.map((image) => <figure key={image.src}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 82vw, 36vw" /></figure>)}</div></section>}
    <section className="ep-detail-brief" data-reveal><div><PageLabel number="04">START WITH A BRIEF</PageLabel><h2>Tell us the scope.</h2></div><div><p>{sector.brief}</p><Link className="ep-plain-button" href="/contactus">Start a conversation <MessageCircle size={18} aria-hidden="true" /></Link></div></section>
    <section className="ep-detail-related"><PageLabel number="05">OTHER PRODUCT AREAS</PageLabel><div>{related.map((item) => <ProductLink key={item.slug} href={`/products/${item.slug}`}>{item.title}</ProductLink>)}</div></section>
  </PageMotion>;
}

export function AboutPage() {
  return <PageMotion className="ep-page ep-about">
    <header className="ep-about-hero">
      <Image src="/images/legacy/pexels-photo-4254172-scaled.webp" alt="Two specialists discussing a solar installation" fill priority sizes="100vw" />
      <div className="ep-about-hero-shade" />
      <div className="ep-about-hero-copy"><PageLabel number="212°F">ABOUT US</PageLabel><h1>Where ideas<br />meet <em>markets.</em></h1><p>We work with manufacturers, product owners, entrepreneurs, and innovators across the Gulf Region and North Africa.</p></div>
      <span className="ep-about-hero-foot">CAIRO · GULF REGION · NORTH AFRICA</span>
    </header>
    <section className="ep-about-intro" aria-labelledby="ep-about-intro-title">
      <div className="ep-about-intro-copy" data-reveal><PageLabel number="01">THE COMPANY</PageLabel><h2 id="ep-about-intro-title">From <em>first entry</em><br />to lasting presence.</h2><p>We bring the commercial plan, the right partners, and the technical understanding together. Our work continues beyond the introduction, through launch and growth.</p><div className="ep-about-intro-fact"><strong>25<span>+</span></strong><span>years of market experience<br />behind the work</span></div></div>
      <div className="ep-about-intro-visual" data-reveal><figure className="ep-about-intro-photo ep-about-intro-photo-main"><Image src="/images/legacy/pexels-photo-19233057-scaled.webp" alt="Robotic arms on an automotive production line" fill sizes="(max-width: 800px) 88vw, 38vw" /></figure><figure className="ep-about-intro-photo ep-about-intro-photo-detail"><Image src="/images/legacy/pexels-photo-36003971-scaled.webp" alt="A steel section being measured during fabrication" fill sizes="(max-width: 800px) 54vw, 20vw" /></figure><div className="ep-about-intro-visual-mark">212°<span>from idea to market</span></div></div>
    </section>
    <section className="ep-about-threshold" data-reveal><PageLabel number="02">WHY 212°F</PageLabel><div className="ep-about-threshold-grid"><strong>211°</strong><p>At 211°F, water is hot. One degree later, it boils. That last degree is the work between a promising idea and a functioning market.</p><strong>212°</strong></div></section>
    <section className="ep-about-work" aria-labelledby="ep-about-work-title"><div className="ep-about-work-heading" data-reveal><PageLabel number="03">WHAT WE DO</PageLabel><h2 id="ep-about-work-title">Three ways<br />we build.</h2><p>Our work connects the commercial plan with the people who make it possible.</p><figure className="ep-about-work-image"><Image src="/images/legacy/pexels-photo-29224552-scaled.webp" alt="Steel structural units being assembled in a fabrication hall" fill sizes="(max-width: 800px) 100vw, 36vw" /><figcaption>Technical understanding. Commercial execution.</figcaption></figure></div><div className="ep-about-services">{services.map((service, index) => <article key={service.title} data-reveal><span>0{index + 1}</span><div><h3>{service.title}</h3><p>{service.intro}</p><ul>{service.points.slice(0, 4).map((point) => <li key={point}>{point}</li>)}</ul></div></article>)}</div></section>
    <section className="ep-about-purpose" aria-labelledby="ep-about-purpose-title"><div className="ep-about-purpose-intro" data-reveal><PageLabel number="04">OUR PURPOSE</PageLabel><h2 id="ep-about-purpose-title">What<br />guides us.</h2><figure><Image src="/images/hero/founder-daughter.png" alt="Two members of the 212°F team working together" fill sizes="(max-width: 800px) 100vw, 42vw" /><figcaption>212°F Franchise Egypt · Cairo</figcaption></figure></div><div className="ep-about-purpose-statements"><article data-reveal><span>01 / MISSION</span><p>Build markets, develop brands, and turn ideas into commercial realities across the Gulf Region and North Africa.</p></article><article data-reveal><span>02 / VISION</span><p>Become the most trusted regional partner for people ready to build something that lasts.</p></article></div></section>
    <section className="ep-about-principles" aria-labelledby="ep-about-principles-title"><div className="ep-about-principles-intro" data-reveal><PageLabel number="05">HOW WE WORK</PageLabel><h2 id="ep-about-principles-title">Clear commitments.</h2></div><div className="ep-about-principles-grid">{values.map((value, index) => <article key={value.title} data-reveal><figure><Image src={["/images/legacy/pexels-photo-19233057-scaled.webp", "/images/legacy/pexels-photo-36003971-scaled.webp", "/images/hero/brand-workshop.jpg"][index]} alt={["Robotic arms working on a production line", "Careful measurement of a steel section", "Two people reviewing a product design together"][index]} fill sizes="(max-width: 800px) 100vw, 33vw" /></figure><div className="ep-about-principle-copy"><span>0{index + 1} / 03</span><h3>{value.title}</h3><p>{value.description}</p></div></article>)}</div></section>
    <section className="ep-about-evidence" data-reveal><PageLabel number="06">EXPERIENCE & METHOD</PageLabel><h2>Experience behind the work.</h2><div>{reasons.map((reason, index) => <article key={reason.title}><span>0{index + 1}</span><h3>{reason.title}</h3><p>{reason.description}</p></article>)}</div></section>
  </PageMotion>;
}

export function ContactPage() {
  return <PageMotion className="ep-page ep-contact">
    <header className="ep-contact-hero"><PageLabel number="212°F">CONTACT US</PageLabel><div><h1>Let’s talk<br />about the <em>work.</em></h1><p>Tell us what you are building, the market you have in mind, and where you need support. We’ll take it from there.</p></div><span className="ep-contact-hero-index" aria-hidden="true">C / 01</span></header>
    <section className="ep-contact-body" aria-labelledby="ep-contact-heading"><div className="ep-contact-channels" data-reveal><PageLabel number="01">DIRECT CONTACT</PageLabel><h2 id="ep-contact-heading">Reach the team.</h2><div className="ep-contact-channel-list"><a href="mailto:info@212franchise.com"><Mail size={21} aria-hidden="true" /><span><small>Email</small>info@212franchise.com</span></a><a href="tel:+20222611018"><Phone size={21} aria-hidden="true" /><span><small>Office</small>+20 2 2261 1018</span></a><a href="tel:+201200925552"><Phone size={21} aria-hidden="true" /><span><small>Mobile</small>+20 120 092 5552</span></a><a href="https://wa.me/201200925552" target="_blank" rel="noopener noreferrer"><MessageCircle size={21} aria-hidden="true" /><span><small>WhatsApp</small>Message the team</span></a></div><div className="ep-contact-address"><MapPin size={22} aria-hidden="true" /><div><small>Visit us in Cairo</small><p>24 Al Shaheed Mustafa Riyad St.<br />Abbas Al Akkad, Nasr City, Cairo, Egypt</p><a href="https://maps.google.com/?q=24+Al+Shaheed+Mustafa+Riyad+Nasr+City+Cairo+Egypt" target="_blank" rel="noopener noreferrer">Open in Google Maps</a></div></div></div><div className="ep-contact-form-panel" data-reveal><PageLabel number="02">SEND A BRIEF</PageLabel><h2>What are you working on?</h2><p>Share enough context for a useful first conversation.</p><ContactForm /></div></section>
  </PageMotion>;
}
