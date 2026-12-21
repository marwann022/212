import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Eye, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ViewTransition } from "react";
import { ContactForm } from "@/components/ContactForm";
import { products } from "@/data/products";
import { getMediaKind } from "@/data/media-kind";
import { reasons, services, values, type Sector } from "@/data/site-content";
import { PageMotion } from "./PageMotion";
import { ProductCarousel } from "./ProductCarousel";
import { ProductGallery } from "./ProductGallery";
import { ArrowRight } from "lucide-react";
import "./editorial-pages.css";

function PageLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="ep-label"><span>{number}</span>{children}</p>;
}

function ProductLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="ep-text-link" href={href}>{children}<Eye size={19} strokeWidth={1.7} aria-hidden="true" /></Link>;
}

export function ProductsIndexPage() {
  return <PageMotion className="ep-page ep-products">
    <ProductCarousel />
    <section className="ep-products-close" data-reveal><PageLabel number="212°F">THE REGIONAL PLATFORM</PageLabel><p>The product is the starting point. We help put the right distribution, technical support, and project relationships around it.</p><Link className="ep-plain-button" href="/contactus#enquiry">Discuss a product area <MessageCircle size={18} aria-hidden="true" /></Link></section>
  </PageMotion>;
}

export function ProductPage({ sector }: { sector: Sector }) {
  const productIndex = products.findIndex((item) => item.slug === sector.slug);
  const previous = products[(productIndex - 1 + products.length) % products.length];
  const next = products[(productIndex + 1) % products.length];
  const related = products.filter((item) => item.slug !== sector.slug);
  return <PageMotion className="ep-page ep-product-detail">
    <header className="ep-detail-hero"><ViewTransition name={`product-photo-${sector.slug}`} share="product-morph" default="none"><div className="ep-detail-hero-image"><Image src={sector.images[0].src} alt={sector.images[0].alt} fill loading="eager" sizes="100vw" /></div></ViewTransition><div className="ep-detail-shade" /><div className="ep-detail-hero-top"><Link href="/products">All products</Link><nav className="ep-detail-product-nav" aria-label="Browse products"><Link href={`/products/${previous.slug}`} aria-label={`Previous product: ${previous.title}`} title={previous.title}><ChevronLeft size={22} aria-hidden="true" /></Link><span>0{productIndex + 1} / 0{products.length}</span><Link href={`/products/${next.slug}`} aria-label={`Next product: ${next.title}`} title={next.title}><ChevronRight size={22} aria-hidden="true" /></Link></nav></div><div className="ep-detail-hero-copy"><PageLabel number={`0${productIndex + 1}`}>{sector.eyebrow}</PageLabel><h1>{sector.title}</h1><p className="ep-detail-summary">{sector.summary}</p>{getMediaKind(sector.images[0]) !== "Photograph" && <span className="ep-detail-image-note">Concept visual</span>}</div></header>
    <nav className="ep-detail-edge-nav" aria-label="Explore adjacent products">
      <Link className="ep-detail-edge-link is-previous" href={`/products/${previous.slug}`} aria-label={`Previous product: ${previous.title}`}><ChevronLeft size={21} aria-hidden="true" /><span><small>Previous product</small><strong>{previous.title}</strong></span></Link>
      <Link className="ep-detail-edge-link is-next" href={`/products/${next.slug}`} aria-label={`Next product: ${next.title}`}><span><small>Next product</small><strong>{next.title}</strong></span><ChevronRight size={21} aria-hidden="true" /></Link>
    </nav>
    <section className="ep-detail-overview" data-reveal><div><PageLabel number="01">THE OPPORTUNITY</PageLabel><h2>What this area covers.</h2></div><div><p className="ep-detail-lead">{sector.detail}</p><dl><div><dt>Partnership model</dt><dd>{sector.model}</dd></div><div><dt>Markets & applications</dt><dd>{sector.markets}</dd></div></dl></div></section>
    <section className="ep-detail-trends" data-reveal><div className="ep-detail-trends-heading"><PageLabel number="02">MARKET MOVEMENT</PageLabel><h2>Applications and trends.</h2></div><div className="ep-detail-trend-list">{sector.trends.map((trend, index) => <article key={trend.title}><span>0{index + 1}</span><h3>{trend.title}</h3><p>{trend.description}</p></article>)}</div></section>
    <ProductGallery key={sector.slug} title={sector.title} images={sector.images} />
    <section className="ep-detail-brief" data-reveal><div><PageLabel number="04">START WITH A BRIEF</PageLabel><h2>Tell us the scope.</h2></div><div><p>{sector.brief}</p><Link className="ep-plain-button" href={`/contactus?product=${sector.slug}#enquiry`}>Enquire about this product <MessageCircle size={18} aria-hidden="true" /></Link></div></section>
    <section className="ep-detail-related"><PageLabel number="05">OTHER PRODUCT AREAS</PageLabel><div>{related.map((item) => <ProductLink key={item.slug} href={`/products/${item.slug}`}>{item.title}</ProductLink>)}</div></section>
  </PageMotion>;
}

export function AboutPage() {
  return <PageMotion className="ep-page ep-about">
    <header className="ep-about-hero">
      <Image src="/images/legacy/pexels-photo-4254172-scaled.webp" alt="Two specialists discussing a solar installation" fill loading="eager" sizes="100vw" />
      <div className="ep-about-hero-shade" />
      <div className="ep-about-hero-copy"><PageLabel number="212°F">ABOUT US</PageLabel><h1>Where Ideas<br />Meet <em>Markets.</em></h1><p>We work with manufacturers, product owners, entrepreneurs, and innovators across the Gulf Region and North Africa.</p><div className="ep-about-hero-links"><a className="hero-btn-primary text-shadow-black" href="#about-work">What we do  <ArrowRight size={15} strokeWidth={2} aria-hidden="true" /></a><Link href="/contactus#enquiry">Contact us</Link></div></div>
      <span className="ep-about-hero-foot">CAIRO · GULF REGION · NORTH AFRICA</span>
    </header>
    <section className="ep-about-intro" aria-labelledby="ep-about-intro-title">
      <div className="ep-about-intro-copy" data-reveal><PageLabel number="01">THE COMPANY</PageLabel><h2 id="ep-about-intro-title">From <em>first entry</em><br />to lasting presence.</h2><p>We bring the commercial plan, the right partners, and the technical understanding together. Our work continues beyond the introduction, through launch and growth.</p><div className="ep-about-intro-fact"><strong>25<span>+</span></strong><span>years of market experience<br />behind the work</span></div></div>
      <div className="ep-about-intro-visual" data-reveal><figure className="ep-about-intro-photo ep-about-intro-photo-main"><Image src="/images/legacy/pexels-photo-19233057-scaled.webp" alt="Robotic arms on an automotive production line" fill sizes="(max-width: 800px) 88vw, 38vw" /></figure><figure className="ep-about-intro-photo ep-about-intro-photo-detail"><Image src="/images/legacy/pexels-photo-36003971-scaled.webp" alt="A steel section being measured during fabrication" fill sizes="(max-width: 800px) 54vw, 20vw" /></figure><div className="ep-about-intro-visual-mark">212°<span>from idea to market</span></div></div>
    </section>
    <section className="ep-about-threshold" data-reveal><PageLabel number="02">WHY 212°F</PageLabel><div className="ep-about-threshold-grid"><strong>211°</strong><p>At 211°F, water is hot. One degree later, it boils. That last degree is the work between a promising idea and a functioning market.</p><strong>212°</strong></div></section>
    <section className="ep-about-work" id="about-work" aria-labelledby="ep-about-work-title"><div className="ep-about-work-heading" data-reveal><PageLabel number="03">WHAT WE DO</PageLabel><h2 id="ep-about-work-title">Three ways<br />we build.</h2><p>Our work connects the commercial plan with the people who make it possible.</p><figure className="ep-about-work-image"><Image src="/images/legacy/pexels-photo-29224552-scaled.webp" alt="Steel structural units being assembled in a fabrication hall" fill sizes="(max-width: 800px) 100vw, 36vw" /><figcaption>Technical understanding. Commercial execution.</figcaption></figure></div><div className="ep-about-services">{services.map((service, index) => <article key={service.title} data-reveal><span>0{index + 1}</span><div><h3>{service.title}</h3><p>{service.intro}</p><ul>{service.points.slice(0, 4).map((point) => <li key={point}>{point}</li>)}</ul></div></article>)}</div></section>
    <section className="ep-about-purpose" aria-labelledby="ep-about-purpose-title"><div className="ep-about-purpose-intro" data-reveal><PageLabel number="04">OUR PURPOSE</PageLabel><h2 id="ep-about-purpose-title">What<br />guides us.</h2><figure><Image src="/images/legacy/team-planning.jpg" alt="A team planning together around a table" fill sizes="(max-width: 800px) 100vw, 42vw" /><figcaption>Working together, from idea to market</figcaption></figure></div><div className="ep-about-purpose-statements"><article data-reveal><span>01 / MISSION</span><p>Build markets, develop brands, and turn ideas into commercial realities across the Gulf Region and North Africa.</p></article><article data-reveal><span>02 / VISION</span><p>Become the most trusted regional partner for people ready to build something that lasts.</p></article></div></section>
    <section className="ep-about-principles" aria-labelledby="ep-about-principles-title"><div className="ep-about-principles-intro" data-reveal><PageLabel number="05">HOW WE WORK</PageLabel><h2 id="ep-about-principles-title">Clear commitments.</h2></div><div className="ep-about-principles-grid">{values.map((value, index) => <article key={value.title} data-reveal><figure><Image src={["/images/sectors/solar-smart-grid.jpg", "/images/legacy/pexels-photo-16423104-scaled.webp", "/images/hero/brand-workshop.jpg"][index]} alt={["Solar energy installation representing regional infrastructure", "Precision control interface in a modern environment", "Two people reviewing a product design together"][index]} fill sizes="(max-width: 800px) 100vw, 33vw" /></figure><div className="ep-about-principle-copy"><span>0{index + 1} / 03</span><h3>{value.title}</h3><p>{value.description}</p></div></article>)}</div></section>
    <section className="ep-about-evidence" data-reveal><PageLabel number="06">EXPERIENCE & METHOD</PageLabel><h2>Experience behind the work.</h2><div>{reasons.map((reason, index) => <article key={reason.title}><span>0{index + 1}</span><h3>{reason.title}</h3><p>{reason.description}</p></article>)}</div>
      <Link className="ep-plain-button" href="/contactus#enquiry">Discuss a partnership <MessageCircle size={18} aria-hidden="true" /></Link>
    </section>
  </PageMotion>;
}

export function ContactPage() {
  return <PageMotion className="ep-page ep-contact">
    <header className="ep-contact-hero">
      <Image src="/images/legacy/business-partnership.jpg" alt="Two business partners shaking hands" fill loading="eager" sizes="100vw" />
      <div className="ep-contact-hero-shade" />
      <div className="ep-contact-hero-inner"><PageLabel number="212°F">CONTACT US</PageLabel><h1>Let’s start a<br /><em>conversation.</em></h1><p>Tell us what you are building and where you want to take it. We’ll help find the next step.</p><div className="ep-contact-quick-actions"><a href="tel:+20222611018"><Phone size={18} aria-hidden="true" /> Call us</a><a href="mailto:info@212franchise.com"><Mail size={18} aria-hidden="true" /> Email us</a></div></div>
      <span className="ep-contact-hero-index">CAIRO · GULF REGION · NORTH AFRICA</span>
    </header>
    <section className="ep-contact-body" aria-labelledby="ep-contact-heading">
      <div className="ep-contact-card">
        <div className="ep-contact-channels" data-reveal>
          <PageLabel number="01">DIRECT CONTACT</PageLabel><h2 id="ep-contact-heading">Get in touch.</h2>
          <p className="ep-contact-panel-intro">Reach us directly or send a brief using the form.</p>
          <div className="ep-contact-channel-list">
            <div className="ep-contact-channel"><span className="ep-contact-channel-icon"><MapPin size={23} aria-hidden="true" /></span><div><strong>Head office</strong><address>24 Al Shaheed Mustafa Riyad St.<br />Abbas Al Akkad, Nasr City, Cairo, Egypt</address></div></div>
            <a className="ep-contact-channel" href="mailto:info@212franchise.com"><span className="ep-contact-channel-icon"><Mail size={23} aria-hidden="true" /></span><span><strong>Email us</strong><span>info@212franchise.com</span></span></a>
            <a className="ep-contact-channel" href="tel:+20222611018"><span className="ep-contact-channel-icon"><Phone size={23} aria-hidden="true" /></span><span><strong>Call the office</strong><span>+20 2 2261 1018</span></span></a>
            <a className="ep-contact-channel" href="https://wa.me/201200925552" target="_blank" rel="noopener noreferrer"><span className="ep-contact-channel-icon"><MessageCircle size={23} aria-hidden="true" /></span><span><strong>WhatsApp</strong><span>+20 120 092 5552</span></span></a>
          </div>
        </div>
        <section className="ep-contact-form-panel" id="enquiry" aria-labelledby="enquiry-heading" tabIndex={-1}>
          <PageLabel number="02">SEND A BRIEF</PageLabel>
          <h2 id="enquiry-heading">Send a brief.</h2>
          <p>Tell us about your project. We’ll send a confirmation to your email and get in touch as soon as possible.</p>
          <ContactForm includeProduct />
        </section>
      </div>
    </section>
    <section className="ep-contact-location" aria-labelledby="ep-contact-location-heading">
      <div className="ep-contact-location-heading" data-reveal><div><PageLabel number="03">FIND US</PageLabel><h2 id="ep-contact-location-heading">Our Cairo office.</h2></div><p>Nasr City, Cairo, Egypt<br /><a href="https://maps.google.com/?q=24+Al+Shaheed+Mustafa+Riyad+Nasr+City+Cairo+Egypt" target="_blank" rel="noopener noreferrer">Open directions in Google Maps</a></p></div>
      <div className="ep-contact-map"><iframe title="Map of the 212°F office in Nasr City, Cairo" src="https://www.google.com/maps?q=24%20Al%20Shaheed%20Mustafa%20Riyad%20St%20Nasr%20City%20Cairo%20Egypt&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
    </section>
  </PageMotion>;
}
