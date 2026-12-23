import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Eye, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ViewTransition } from "react";
import { ContactEnquiryPanel } from "@/components/ContactForm";
import { products } from "@/data/products";
import { getMediaKind } from "@/data/media-kind";
import { reasons, sixPhases, workingCommitments, type Sector } from "@/data/site-content";
import { AboutServicesSequence, FounderCounter } from "./AboutStory";
import { PageMotion } from "./PageMotion";
import { ProductCarousel } from "./ProductCarousel";
import { ProductDetailDisclosure } from "./ProductDetailDisclosure";
import { ProductEdgeNav } from "./ProductEdgeNav";
import { ProductGallery } from "./ProductGallery";
import "./editorial-pages.css";

const BRAND_DEGREE = <>212<sup className="degree-unit">°F</sup></>;

function PageLabel({ number, children }: { number: React.ReactNode; children: React.ReactNode }) {
  return <p className="ep-label"><span>{number}</span>{children}</p>;
}

function ProductLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="ep-text-link" href={href}>{children}<Eye size={19} strokeWidth={1.7} aria-hidden="true" /></Link>;
}

export function ProductsIndexPage() {
  return (
    <PageMotion className="ep-page ep-products">
      <ProductCarousel />
      <section className="ep-products-close" data-reveal>
        <PageLabel number={BRAND_DEGREE}>THE REGIONAL PLATFORM</PageLabel>
        <p>The product is the starting point. We help put the right distribution, technical support, and project relationships around it.</p>
        <Link className="ep-plain-button" href="/contactus#enquiry">
          <span>Discuss a product area</span>
          <MessageCircle size={18} aria-hidden="true" />
        </Link>
      </section>
    </PageMotion>
  );
}

export function ProductPage({ sector }: { sector: Sector }) {
  const productIndex = products.findIndex((item) => item.slug === sector.slug);
  const previous = products[(productIndex - 1 + products.length) % products.length];
  const next = products[(productIndex + 1) % products.length];
  const related = products.filter((item) => item.slug !== sector.slug);
  const enquiryHref = `/contactus?product=${sector.slug}#enquiry`;

  return (
    <PageMotion className="ep-page ep-product-detail">
      <header className="ep-detail-hero">
        <ViewTransition name={`product-photo-${sector.slug}`} share="product-morph" default="none">
          <div className="ep-detail-hero-image">
            <Image src={sector.images[0].src} alt={sector.images[0].alt} fill loading="eager" sizes="100vw" />
          </div>
        </ViewTransition>
        <div className="ep-detail-shade" />
        <div className="ep-detail-hero-top">
          <Link href={`/products?product=${sector.slug}`}>All products</Link>
          <nav className="ep-detail-product-nav" aria-label="Browse products">
            <Link href={`/products/${previous.slug}`} aria-label={`Previous product: ${previous.title}`} title={previous.title}>
              <ChevronLeft size={22} aria-hidden="true" />
            </Link>
            <span>0{productIndex + 1} / 0{products.length}</span>
            <Link href={`/products/${next.slug}`} aria-label={`Next product: ${next.title}`} title={next.title}>
              <ChevronRight size={22} aria-hidden="true" />
            </Link>
          </nav>
        </div>
        <div className="ep-detail-hero-copy">
          <PageLabel number={`0${productIndex + 1}`}>{sector.eyebrow}</PageLabel>
          <h1>{sector.title}</h1>
          <p className="ep-detail-summary">{sector.earlyUseCase}</p>
          <div className="ep-detail-hero-actions">
            <Link className="ep-plain-button" href={enquiryHref}>
              <span>{sector.earlyActionLabel}</span>
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
            {getMediaKind(sector.images[0]) !== "Photograph" && (
              <span className="ep-detail-image-note">{getMediaKind(sector.images[0])} visual</span>
            )}
          </div>
        </div>
      </header>

      <ProductEdgeNav
        previous={{ slug: previous.slug, title: previous.title }}
        next={{ slug: next.slug, title: next.title }}
      />

      <section className="ep-detail-overview" data-reveal>
        <div>
          <PageLabel number="01">OVERVIEW</PageLabel>
          <h2>How we work in this area.</h2>
        </div>
        <div>
          <p className="ep-detail-lead">{sector.overview}</p>
          <dl>
            <div>
              <dt>Partnership model</dt>
              <dd>{sector.model}</dd>
            </div>
            {sector.decisiveFactLabel && sector.decisiveFact && (
              <div>
                <dt>{sector.decisiveFactLabel}</dt>
                <dd>{sector.decisiveFact}</dd>
              </div>
            )}
            <div>
              <dt>Target markets</dt>
              <dd>
                {sector.markets}
                {sector.marketsNote && <span className="ep-detail-market-note">{sector.marketsNote}</span>}
              </dd>
            </div>
          </dl>

          <ProductDetailDisclosure
            specGroups={sector.specGroups}
            trends={sector.trends}
            isSolar={sector.slug === "solar-energy"}
          />
        </div>
      </section>

      <ProductGallery key={sector.slug} title={sector.title} images={sector.images} />

      <section className="ep-detail-brief" data-reveal>
        <div>
          <PageLabel number="03">NEXT STEP</PageLabel>
          <h2>Tell us the scope.</h2>
        </div>
        <div>
          <p>{sector.brief}</p>
          <Link className="ep-plain-button" href={enquiryHref}>
            <span>{sector.earlyActionLabel}</span>
            <MessageCircle size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="ep-detail-related">
        <PageLabel number="04">OTHER PRODUCT AREAS</PageLabel>
        <div>
          {related.map((item) => (
            <ProductLink key={item.slug} href={`/products/${item.slug}`}>
              {item.shortTitle}
            </ProductLink>
          ))}
        </div>
      </section>
    </PageMotion>
  );
}

export function AboutPage() {
  return (
    <PageMotion className="ep-page ep-about">
      <header className="ep-about-hero">
        <Image
          src="/images/legacy/Franchise-Business-people.webp"
          alt="Business professionals collaborating on regional market-entry plans"
          fill
          loading="eager"
          sizes="100vw"
        />
        <div className="ep-about-hero-shade" />
        <div className="ep-about-hero-copy">
          <PageLabel number={BRAND_DEGREE}>ABOUT US</PageLabel>
          <h1>Where Ideas<br />Meet <em>Markets.</em></h1>
          <p>We help international manufacturers, product owners, and innovators establish distribution and commercial presence across the Gulf Region and North Africa.</p>
          <div className="ep-about-hero-links">
            <a className="hero-btn-primary text-shadow-black" href="#about-work">
              <span>What we do</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
            <Link href="/contactus#enquiry">Contact us</Link>
          </div>
        </div>
        <span className="ep-about-hero-foot">CAIRO · GULF REGION · NORTH AFRICA</span>
      </header>

      <section className="ep-about-intro" aria-labelledby="ep-about-intro-title">
        <div className="ep-about-intro-copy" data-reveal>
          <PageLabel number="01">THE COMPANY</PageLabel>
          <h2 id="ep-about-intro-title">From <em>first entry</em><br />to lasting presence.</h2>
          <p>We bring the commercial plan, local distributor network, and technical understanding together—staying involved through launch and ongoing sales growth.</p>
          <div className="ep-about-intro-fact">
            <FounderCounter target={25} />
            <span>years of founder experience<br />in building materials &amp; regional business development</span>
          </div>
        </div>
        <div className="ep-about-intro-visual" data-reveal>
          <figure className="ep-about-intro-photo ep-about-intro-photo-main">
            <Image src="/images/legacy/pexels-photo-19233057-scaled.webp" alt="Robotic arms on an automotive production line" fill sizes="(max-width: 800px) 88vw, 38vw" />
          </figure>
          <figure className="ep-about-intro-photo ep-about-intro-photo-detail">
            <Image src="/images/legacy/pexels-photo-36003971-scaled.webp" alt="A steel section being measured during fabrication" fill sizes="(max-width: 800px) 54vw, 20vw" />
          </figure>
          <div className="ep-about-intro-visual-mark">212°<span>from idea to market</span></div>
        </div>
      </section>

      <section className="ep-about-threshold" data-reveal>
        <PageLabel number="02">WHY {BRAND_DEGREE}</PageLabel>
        <div className="ep-about-threshold-grid">
          <strong>211°</strong>
          <p>One degree turns hot water into steam. Our work is that final commercial step between a ready product and an active regional market.</p>
          <strong>212°</strong>
        </div>
      </section>

      <AboutServicesSequence />

      <section className="ep-about-purpose" aria-labelledby="ep-about-purpose-title">
        <div className="ep-about-purpose-intro" data-reveal>
          <PageLabel number="04">OUR PURPOSE</PageLabel>
          <h2 id="ep-about-purpose-title">What<br />guides us.</h2>
          <figure>
            <Image src="/images/legacy/team-planning.jpg" alt="Illustrative planning session around a conference table" fill sizes="(max-width: 800px) 100vw, 42vw" />
            <figcaption>From market evaluation to active distribution</figcaption>
          </figure>
        </div>
        <div className="ep-about-purpose-statements">
          <article data-reveal>
            <span>01 / MISSION</span>
            <p>Turn international products and innovations into structured regional businesses across the Gulf and North Africa.</p>
          </article>
          <article data-reveal>
            <span>02 / VISION</span>
            <p>Be the regional franchise and market-entry partner manufacturers trust for long-term commercial execution.</p>
          </article>
        </div>
      </section>

      <section className="ep-about-principles" aria-labelledby="ep-about-principles-title">
        <div className="ep-about-principles-intro" data-reveal>
          <PageLabel number="05">HOW WE WORK</PageLabel>
          <h2 id="ep-about-principles-title">Practical standards.</h2>
        </div>
        <div className="ep-about-principles-grid">
          {workingCommitments.map((item, index) => (
            <article key={item.title} data-reveal>
              <div className="ep-about-principle-copy">
                <span>0{index + 1} / 03</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="ep-about-phases" data-reveal>
          <div className="ep-about-phases-head">
            <span>SIX-PHASE DELIVERY</span>
            <Link href="/#process">See the full methodology on Home</Link>
          </div>
          <ol className="ep-about-phases-list">
            {sixPhases.map((phase, index) => (
              <li key={phase}>
                <span>0{index + 1}</span>
                <strong>{phase}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ep-about-evidence" data-reveal>
        <PageLabel number="06">EXPERIENCE &amp; METHOD</PageLabel>
        <h2>Experience behind the work.</h2>
        <div>
          {reasons.map((reason, index) => (
            <article key={reason.title}>
              <span>0{index + 1}</span>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </div>
        <Link className="ep-plain-button" href="/contactus#enquiry">
          <span>Discuss a partnership</span>
          <MessageCircle size={18} aria-hidden="true" />
        </Link>
      </section>
    </PageMotion>
  );
}

export function ContactPage() {
  return (
    <PageMotion className="ep-page ep-contact">
      <header className="ep-contact-hero">
        <Image src="/images/legacy/business-partnership.jpg" alt="Two business partners shaking hands" fill loading="eager" sizes="100vw" />
        <div className="ep-contact-hero-shade" />
        <div className="ep-contact-hero-inner">
          <PageLabel number={BRAND_DEGREE}>CONTACT US</PageLabel>
          <h1>Let’s start a<br /><em>conversation.</em></h1>
          <p>Tell us what you are building and where you want to take it. We’ll help find the next step.</p>
          <div className="ep-contact-quick-actions">
            <a href="tel:+20222611018"><Phone size={18} aria-hidden="true" /> Call us</a>
            <a href="mailto:info@212franchise.com"><Mail size={18} aria-hidden="true" /> Email us</a>
          </div>
        </div>
        <span className="ep-contact-hero-index">CAIRO · GULF REGION · NORTH AFRICA</span>
      </header>
      <section className="ep-contact-body" aria-labelledby="ep-contact-heading">
        <div className="ep-contact-card">
          <div className="ep-contact-channels" data-reveal>
            <PageLabel number="01">DIRECT CONTACT</PageLabel>
            <h2 id="ep-contact-heading">Get in touch.</h2>
            <p className="ep-contact-panel-intro">Reach us directly or send a brief using the form.</p>
            <div className="ep-contact-channel-list">
              <div className="ep-contact-channel">
                <span className="ep-contact-channel-icon"><MapPin size={23} aria-hidden="true" /></span>
                <div>
                  <strong>Head office</strong>
                  <address>24 Al Shaheed Mustafa Riyad St.<br />Abbas Al Akkad, Nasr City, Cairo, Egypt</address>
                </div>
              </div>
              <a className="ep-contact-channel" href="mailto:info@212franchise.com">
                <span className="ep-contact-channel-icon"><Mail size={23} aria-hidden="true" /></span>
                <span><strong>Email us</strong><span>info@212franchise.com</span></span>
              </a>
              <a className="ep-contact-channel" href="tel:+20222611018">
                <span className="ep-contact-channel-icon"><Phone size={23} aria-hidden="true" /></span>
                <span><strong>Call the office</strong><span>+20 2 2261 1018</span></span>
              </a>
              <a className="ep-contact-channel" href="https://wa.me/201200925552" target="_blank" rel="noopener noreferrer">
                <span className="ep-contact-channel-icon"><MessageCircle size={23} aria-hidden="true" /></span>
                <span><strong>WhatsApp</strong><span>+20 120 092 5552</span></span>
              </a>
            </div>
          </div>
          <ContactEnquiryPanel />
        </div>
      </section>
      <section className="ep-contact-location" aria-labelledby="ep-contact-location-heading">
        <div className="ep-contact-location-heading" data-reveal>
          <div>
            <PageLabel number="03">FIND US</PageLabel>
            <h2 id="ep-contact-location-heading">Our Cairo office.</h2>
          </div>
          <p>
            Nasr City, Cairo, Egypt<br />
            <a href="https://maps.google.com/?q=24+Al+Shaheed+Mustafa+Riyad+Nasr+City+Cairo+Egypt" target="_blank" rel="noopener noreferrer">
              Open directions in Google Maps
            </a>
          </p>
        </div>
        <div className="ep-contact-map">
          <iframe
            title="Map of the 212°F office in Nasr City, Cairo"
            src="https://www.google.com/maps?q=24%20Al%20Shaheed%20Mustafa%20Riyad%20St%20Nasr%20City%20Cairo%20Egypt&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </PageMotion>
  );
}
