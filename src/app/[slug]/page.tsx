import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ContactForm } from "@/components/ContactForm";
import { aboutGallery, reasons, sectors, services, values, type Sector } from "@/data/site-content";

const aboutSlugs = ["about-us", "mission-vision-values"];
const staticSlugs = [...aboutSlugs, "franchise-opportunities", "contactus"];

export function generateStaticParams() {
  return [...staticSlugs, ...sectors.map((sector) => sector.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const sector = sectors.find((item) => item.slug === slug);
  if (sector) return { title: `${sector.title} | 212°F Franchise Egypt`, description: sector.summary };
  if (aboutSlugs.includes(slug)) return { title: "About 212°F Franchise Egypt", description: "Our mission, values, three pillars, and regional market experience." };
  if (slug === "franchise-opportunities") return { title: "Franchise Opportunities | 212°F Franchise Egypt", description: "Explore our five sectors and regional franchise opportunities." };
  if (slug === "contactus") return { title: "Contact Us | 212°F Franchise Egypt", description: "Talk with 212°F Franchise Egypt about market expansion, products, or a new idea." };
  return {};
}

function DetailHero({ eyebrow, title, intro, image, alt }: { eyebrow: string; title: string; intro: string; image: string; alt: string }) {
  return (
    <header className="detail-hero">
      <div className="detail-hero-copy"><p className="section-index"><span>212°F</span> {eyebrow}</p><h1>{title}</h1><p>{intro}</p></div>
      <div className="detail-hero-image"><Image src={image} alt={alt} fill priority sizes="(max-width: 800px) 100vw, 46vw" /></div>
    </header>
  );
}

function Gallery({ images, title }: { images: { src: string; alt: string }[]; title: string }) {
  return (
    <section className="detail-gallery" aria-label={title}>
      <div className="detail-gallery-heading"><p className="section-index"><span>VISUALS</span> FROM THE ORIGINAL SITE</p><h2>{title}</h2></div>
      <div className="detail-gallery-grid">{images.map((image) => <div className="detail-gallery-item" key={image.src}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 86vw, (max-width: 1100px) 43vw, 30vw" /></div>)}</div>
    </section>
  );
}

function SectorPage({ sector }: { sector: Sector }) {
  const otherSectors = sectors.filter((item) => item.slug !== sector.slug);
  return (
    <>
      <DetailHero eyebrow={sector.eyebrow} title={sector.title} intro={sector.summary} image={sector.images[0].src} alt={sector.images[0].alt} />
      <section className="detail-two-column"><div className="detail-side-label"><p className="section-index"><span>01</span> THE OPPORTUNITY</p><h2>Built around real projects.</h2></div><div className="detail-prose"><p className="detail-lead">{sector.detail}</p><div className="detail-facts"><div><span>PARTNERSHIP MODEL</span><p>{sector.model}</p></div><div><span>MARKETS & APPLICATIONS</span><p>{sector.markets}</p></div></div></div></section>
      <section className="detail-trends"><div><p className="section-index"><span>02</span> SECTOR TRENDS</p><h2>Where the sector is moving.</h2></div><div>{sector.trends.map((trend, index) => <article key={trend.title}><span>0{index + 1}</span><h3>{trend.title}</h3><p>{trend.description}</p></article>)}</div></section>
      <Gallery images={sector.images.slice(1)} title="The work behind the opportunity." />
      <section className="detail-brief"><p className="section-index"><span>03</span> START WITH YOUR BRIEF</p><h2>Tell us what you want to build.</h2><p>{sector.brief}</p><Link href="/contactus">Start a conversation</Link></section>
      <section className="detail-related"><p className="section-index"><span>EXPLORE</span> OTHER SECTORS</p><div>{otherSectors.map((item) => <Link href={`/${item.slug}`} key={item.slug}>{item.title}</Link>)}</div></section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <DetailHero eyebrow="WHO WE ARE" title="One extra degree changes everything." intro="A regional market expansion platform for manufacturers, product owners, entrepreneurs, and innovators." image={aboutGallery[4].src} alt={aboutGallery[4].alt} />
      <section className="detail-two-column"><div className="detail-side-label"><p className="section-index"><span>01</span> WHAT IS 212°F?</p><h2>From potential to progress.</h2></div><div className="detail-prose"><p className="detail-lead">We build markets for international manufacturers, build brands for new product owners, and make ideas real for entrepreneurs and innovators. Our role is to create the commercial ecosystem behind market entry: qualified distributors, developer relationships, project pipelines, and lasting partnerships.</p><p>At 211°F, water is hot. At 212°F, it boils. That extra degree generates steam, and steam powers movement. It is the expertise, commitment, and professionalism that can turn a manufacturer into a market leader, a product into a brand, and an idea into a real business.</p></div></section>
      <section className="detail-mission" id="mission"><div><p className="section-index"><span>02</span> MISSION & VISION</p><h2>Markets that last.<br />Brands that lead.<br />Ideas that matter.</h2></div><div><article><span>OUR MISSION</span><p>We stand hand in hand with manufacturers, product owners, and innovators, building markets, developing brands, and turning ideas into commercial realities across the Gulf Region and North Africa.</p></article><article><span>OUR VISION</span><p>To be the most trusted regional partner for manufacturers, entrepreneurs, and innovators ready to build something that lasts.</p></article></div></section>
      <section className="detail-services"><div className="detail-section-heading"><p className="section-index"><span>03</span> THREE PILLARS</p><h2>What we do together.</h2></div>{services.map((service, index) => <article key={service.title} className="detail-service"><div className="detail-service-image"><Image src={service.image} alt={`${service.title} concept from the original website`} fill sizes="(max-width: 800px) 100vw, 40vw" /></div><div><span>0{index + 1}</span><h3>{service.title}</h3><p>{service.intro}</p><ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul></div></article>)}</section>
      <section className="detail-values"><div><p className="section-index"><span>04</span> OUR VALUES</p><h2>The way we work.</h2></div><div>{values.map((value) => <article key={value.title}><h3>{value.title}</h3><p>{value.description}</p></article>)}</div></section>
      <section className="detail-reasons"><div><p className="section-index"><span>05</span> WHY 212°F</p><h2>The right partner changes everything.</h2></div><div>{reasons.map((reason) => <article key={reason.title}><h3>{reason.title}</h3><p>{reason.description}</p></article>)}</div></section>
      <section className="detail-audiences"><p className="section-index"><span>06</span> WHO WE SERVE</p><h2>People ready to build.</h2><div><article><h3>International manufacturers</h3><p>Entering or expanding across the Gulf Region and North Africa.</p></article><article><h3>New product owners</h3><p>Bringing a product to market with the right positioning and distribution.</p></article><article><h3>Entrepreneurs & innovators</h3><p>Developing an idea into a viable product and business.</p></article><article><h3>Distributors & investors</h3><p>Seeking premium authorized products and regional franchise opportunities.</p></article></div></section>
      <Gallery images={aboutGallery} title="Our story in pictures." />
    </>
  );
}

function OpportunitiesPage() {
  return (
    <>
      <DetailHero eyebrow="OUR FRANCHISES" title="Five sectors. One regional platform." intro="We work with qualified franchise and brand partners in Saudi Arabia, the UAE, Egypt, and across North Africa." image="/images/legacy/1Picture1.webp" alt="212°F regional market overview" />
      <section className="detail-two-column"><div className="detail-side-label"><p className="section-index"><span>01</span> THE PLATFORM</p><h2>More than a list of products.</h2></div><div className="detail-prose"><p className="detail-lead">Each opportunity provides authorized access to a premium international brand, backed by 212°F’s franchise-holder and back-office support.</p><p>We build the network around each manufacturer: qualified distributors, developer relationships, technical training, marketing, commercial planning, and project development.</p></div></section>
      <section className="detail-opportunities"><div className="detail-section-heading"><p className="section-index"><span>02</span> FRANCHISE OPPORTUNITIES</p><h2>Explore the sectors.</h2></div><div className="detail-opportunities-grid">{sectors.map((sector, index) => <Link href={`/${sector.slug}`} key={sector.slug} className="detail-opportunity-card"><div><Image src={sector.images[0].src} alt={sector.images[0].alt} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><span>0{index + 1} / 05 · {sector.eyebrow}</span><h3>{sector.title}</h3><p>{sector.summary}</p></Link>)}</div></section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <DetailHero eyebrow="CONTACT US" title="For sight. For the future." intro="Thank you for your interest. Tell us about the market, product, or idea you want to move forward." image="/images/legacy/6Picture6.webp" alt="212°F regional partnership visual" />
      <section className="detail-contact"><div><p className="section-index"><span>212°F</span> FRANCHISE EGYPT LLC</p><h2>Start a conversation.</h2><p>24 Al Shaheed Mustafa Riyad St., Abbas Al Akkad, Nasr City, Cairo, Egypt</p><a href="mailto:info@212franchise.com">info@212franchise.com</a><a href="tel:+20222611018">+20 2 2261 1018</a><a href="tel:+201200925552">+20 120 092 5552</a><a href="https://wa.me/201200925552" target="_blank" rel="noopener noreferrer">WhatsApp us</a><a href="https://maps.google.com/?q=24+Al+Shaheed+Mustafa+Riyad+Nasr+City+Cairo+Egypt" target="_blank" rel="noopener noreferrer">View on Google Maps</a></div><ContactForm /></section>
      <div className="detail-contact-image"><Image src="/images/legacy/image-from-rawpixel-id-12181112-png.webp" alt="Robot image from the original contact page" fill sizes="(max-width: 700px) 70vw, 30vw" /></div>
    </>
  );
}

export default async function LegacyRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sector = sectors.find((item) => item.slug === slug);
  if (!sector && !staticSlugs.includes(slug)) notFound();
  return <><Navbar /><main id="top" className="detail-page">{sector ? <SectorPage sector={sector} /> : aboutSlugs.includes(slug) ? <AboutPage /> : slug === "franchise-opportunities" ? <OpportunitiesPage /> : <ContactPage />}</main><ContactFooter showCta={slug !== "contactus"} /></>;
}
