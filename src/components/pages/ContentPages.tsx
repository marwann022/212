import Image from "next/image";
import { Link } from "@/components/layout/Locale";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ViewTransition } from "react";
import { ContactEnquiryPanel } from "@/components/ContactForm";
import { productsFor } from "@/data/localized-products";
import { arabicPhases, arabicCommitments, arabicReasons } from "@/data/about-ar";
import { getMediaKind } from "@/data/media-kind";
import { reasons, sixPhases, workingCommitments, type Sector } from "@/data/site-content";
import { AboutServicesSequence, FounderCounter } from "./AboutStory";
import { PageMotion } from "./PageMotion";
import { ProductCarousel } from "./ProductCarousel";
import { ProductDetailDisclosure } from "./ProductDetailDisclosure";
import { ProductEdgeNav } from "./ProductEdgeNav";
import { ProductGallery } from "./ProductGallery";
import "./editorial-pages.css";

const BRAND_DEGREE = <bdi dir="ltr">212<sup className="degree-unit">°F</sup></bdi>;

function PageLabel({ number, children }: { number: React.ReactNode; children: React.ReactNode }) {
  return <p className="ep-label"><span>{number}</span>{children}</p>;
}

export function ProductsIndexPage({ ar = false }: { ar?: boolean }) {
  return (
    <PageMotion className="ep-page ep-products">
      <ProductCarousel />
      <section className="ep-products-close" data-reveal>
        <PageLabel number={BRAND_DEGREE}>{ar ? "منصتنا الإقليمية" : "THE REGIONAL PLATFORM"}</PageLabel>
        <p>{ar ? "المنتج نقطة البداية. نساعدك في بناء شبكة توزيع مناسبة وتوفير الدعم الفني والتواصل مع أصحاب المشروعات." : "The product is the starting point. We help put the right distribution, technical support, and project relationships around it."}</p>
        <Link className="ep-plain-button" href="/contactus#enquiry">
          <span>{ar ? "ناقش معنا أحد المجالات" : "Discuss a product area"}</span>
          <MessageCircle size={18} aria-hidden="true" />
        </Link>
      </section>
    </PageMotion>
  );
}

export function ProductPage({ sector, ar = false }: { sector: Sector; ar?: boolean }) {
  const products = productsFor(ar ? "ar" : "en");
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
          <Link className="ep-detail-back" href={`/products?product=${sector.slug}`}>
            <ArrowLeft size={20} aria-hidden="true" />
            <span>{ar ? "كل المنتجات" : "All products"}</span>
          </Link>
          <nav className="ep-detail-product-nav" aria-label={ar ? "تصفّح المنتجات" : "Browse products"}>
            <Link href={`/products/${previous.slug}`} aria-label={ar ? `المنتج السابق، ${previous.title}` : `Previous product: ${previous.title}`} title={previous.title}>
              <ChevronLeft size={22} aria-hidden="true" />
            </Link>
            <span dir="ltr">0{productIndex + 1} / 0{products.length}</span>
            <Link href={`/products/${next.slug}`} aria-label={ar ? `المنتج التالي، ${next.title}` : `Next product: ${next.title}`} title={next.title}>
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
              <span className="ep-detail-image-note">{ar ? (getMediaKind(sector.images[0]) === "Diagram" ? "رسم توضيحي" : "تصوّر مبدئي") : `${getMediaKind(sector.images[0])} visual`}</span>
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
          <PageLabel number="01">{ar ? "نظرة عامة" : "OVERVIEW"}</PageLabel>
          <h2>{ar ? "كيف نعمل في هذا المجال؟" : "How we work in this area."}</h2>
        </div>
        <div>
          <p className="ep-detail-lead">{sector.overview}</p>
          <dl>
            <div>
              <dt>{ar ? "نموذج الشراكة" : "Partnership model"}</dt>
              <dd>{sector.model}</dd>
            </div>
            {sector.decisiveFactLabel && sector.decisiveFact && (
              <div>
                <dt>{sector.decisiveFactLabel}</dt>
                <dd>{sector.decisiveFact}</dd>
              </div>
            )}
            <div>
              <dt>{ar ? "الأسواق المستهدفة" : "Target markets"}</dt>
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
          <PageLabel number="03">{ar ? "الخطوة التالية" : "NEXT STEP"}</PageLabel>
          <h2>{ar ? "ما نطاق مشروعك؟" : "Tell us the scope."}</h2>
        </div>
        <div>
          <p>{sector.brief}</p>
          <Link className="ep-plain-button" href={enquiryHref}>
            <span>{sector.earlyActionLabel}</span>
            <MessageCircle size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="ep-detail-related" id="related-products">
        <PageLabel number="04">{ar ? "مجالات أخرى" : "OTHER PRODUCT AREAS"}</PageLabel>
        <nav aria-label={ar ? "مجالات أخرى" : "Other product areas"}>
          {related.map((item) => (
            <Link key={item.slug} href={`/products/${item.slug}`} className="ep-related-link" aria-label={item.shortTitle}>
              <span className="ep-related-photo">
                <Image
                  src={item.images[0].src}
                  alt={item.images[0].alt}
                  fill
                  sizes="(max-width: 600px) 96px, (max-width: 1000px) 44vw, (max-width: 1440px) 22vw, 310px"
                />
              </span>
              <span>{item.shortTitle}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </section>
    </PageMotion>
  );
}

export function AboutPage({ ar = false }: { ar?: boolean }) {
  return (
    <PageMotion className="ep-page ep-about">
      <header className="ep-about-hero">
        <Image
          src="/images/legacy/Franchise-Business-people.webp"
          alt={ar ? "فريق عمل يضع خطة لدخول أسواق المنطقة" : "Business professionals collaborating on regional market-entry plans"}
          fill
          loading="eager"
          sizes="100vw"
        />
        <div className="ep-about-hero-shade" />
        <div className="ep-about-hero-copy">
          <PageLabel number={BRAND_DEGREE}>{ar ? "من نحن" : "ABOUT US"}</PageLabel>
          <h1>{ar ? <>هنا تلتقي الأفكار<br />بفرص <em>السوق.</em></> : <>Where Ideas<br />Meet <em>Markets.</em></>}</h1>
          <p>{ar ? "نساعد المصنّعين الدوليين وأصحاب المنتجات والمبتكرين على تأسيس شبكات توزيع وبناء حضور تجاري في الخليج وشمال أفريقيا." : "We help international manufacturers, product owners, and innovators establish distribution and commercial presence across the Gulf Region and North Africa."}</p>
          <div className="ep-about-hero-links">
            <a className="hero-btn-primary text-shadow-black" href="#about-work">
              <span>{ar ? "ماذا نقدّم؟" : "What we do"}</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
            <Link href="/contactus#enquiry">{ar ? "تواصل معنا" : "Contact us"}</Link>
          </div>
        </div>
        <span className="ep-about-hero-foot">{ar ? "القاهرة · الخليج · شمال أفريقيا" : "CAIRO · GULF REGION · NORTH AFRICA"}</span>
      </header>

      <section className="ep-about-intro" aria-labelledby="ep-about-intro-title">
        <div className="ep-about-intro-copy" data-reveal>
          <PageLabel number="01">{ar ? "عن الشركة" : "THE COMPANY"}</PageLabel>
          <h2 id="ep-about-intro-title">{ar ? <>من <em>دخول السوق</em><br />إلى حضور يدوم.</> : <>From <em>first entry</em><br />to lasting presence.</>}</h2>
          <p>{ar ? "نجمع بين التخطيط التجاري وشبكة الموزّعين المحليين والخبرة الفنية، ونواصل العمل معك من إطلاق المنتج إلى تنمية مبيعاته." : "We bring the commercial plan, local distributor network, and technical understanding together—staying involved through launch and ongoing sales growth."}</p>
          <div className="ep-about-intro-fact">
            <FounderCounter target={25} />
            <span>{ar ? <>عامًا من خبرة المؤسّس<br />في مواد البناء وتطوير الأعمال في المنطقة</> : <>years of founder experience<br />in building materials &amp; regional business development</>}</span>
          </div>
        </div>
        <div className="ep-about-intro-visual" data-reveal>
          <figure className="ep-about-intro-photo ep-about-intro-photo-main">
            <Image src="/images/legacy/pexels-photo-19233057-scaled.webp" alt={ar ? "أذرع روبوتية على خط إنتاج سيارات" : "Robotic arms on an automotive production line"} fill sizes="(max-width: 800px) 88vw, 38vw" />
          </figure>
          <figure className="ep-about-intro-photo ep-about-intro-photo-detail">
            <Image src="/images/legacy/pexels-photo-36003971-scaled.webp" alt={ar ? "قياس مقطع فولاذي أثناء التصنيع" : "A steel section being measured during fabrication"} fill sizes="(max-width: 800px) 54vw, 20vw" />
          </figure>
          <div className="ep-about-intro-visual-mark"><bdi dir="ltr">212°</bdi><span>{ar ? "من الفكرة إلى السوق" : "from idea to market"}</span></div>
        </div>
      </section>

      <section className="ep-about-threshold" data-reveal>
        <PageLabel number="02">{ar ? <>لماذا {BRAND_DEGREE}؟</> : <>WHY {BRAND_DEGREE}</>}</PageLabel>
        <div className="ep-about-threshold-grid">
          <strong>211°</strong>
          <p>{ar ? "درجة واحدة تحوّل الماء الساخن إلى بخار. ودورنا هو إتمام الخطوة التجارية التي تنقل المنتج من مرحلة الجاهزية إلى البيع في أسواق المنطقة." : "One degree turns hot water into steam. Our work is that final commercial step between a ready product and an active regional market."}</p>
          <strong>212°</strong>
        </div>
      </section>

      <AboutServicesSequence />

      <section className="ep-about-purpose" aria-labelledby="ep-about-purpose-title">
        <div className="ep-about-purpose-intro" data-reveal>
          <PageLabel number="04">{ar ? "غايتنا" : "OUR PURPOSE"}</PageLabel>
          <h2 id="ep-about-purpose-title">{ar ? <>ما الذي<br />يوجّهنا؟</> : <>What<br />guides us.</>}</h2>
          <figure>
            <Image src="/images/legacy/team-planning.jpg" alt={ar ? "جلسة تخطيط حول طاولة اجتماعات" : "Illustrative planning session around a conference table"} fill sizes="(max-width: 800px) 100vw, 42vw" />
            <figcaption>{ar ? "من تقييم السوق إلى بدء التوزيع" : "From market evaluation to active distribution"}</figcaption>
          </figure>
        </div>
        <div className="ep-about-purpose-statements">
          <article data-reveal>
            <span>{ar ? "01 / رسالتنا" : "01 / MISSION"}</span>
            <p>{ar ? "تحويل المنتجات والابتكارات العالمية إلى أعمال تجارية منظّمة في الخليج وشمال أفريقيا." : "Turn international products and innovations into structured regional businesses across the Gulf and North Africa."}</p>
          </article>
          <article data-reveal>
            <span>{ar ? "02 / رؤيتنا" : "02 / VISION"}</span>
            <p>{ar ? "أن نكون الشريك الإقليمي الذي يثق به المصنّعون في إدارة الامتياز التجاري ودخول الأسواق وتنمية أعمالهم على المدى الطويل." : "Be the regional franchise and market-entry partner manufacturers trust for long-term commercial execution."}</p>
          </article>
        </div>
      </section>

      <section className="ep-about-principles" aria-labelledby="ep-about-principles-title">
        <div className="ep-about-principles-intro" data-reveal>
          <PageLabel number="05">{ar ? "كيف نعمل" : "HOW WE WORK"}</PageLabel>
          <h2 id="ep-about-principles-title">{ar ? "معاييرنا في العمل." : "Practical standards."}</h2>
        </div>
        <div className="ep-about-principles-grid">
          {(ar ? arabicCommitments : workingCommitments).map((item, index) => (
            <article key={item.title} data-reveal>
              <div className="ep-about-principle-copy">
                <span dir="ltr">0{index + 1} / 03</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="ep-about-phases" data-reveal>
          <div className="ep-about-phases-head">
            <span>{ar ? "ست مراحل للتنفيذ" : "SIX-PHASE DELIVERY"}</span>
            <Link href="/#process">{ar ? "اطّلع على المنهجية كاملة في الصفحة الرئيسية" : "See the full methodology on Home"}</Link>
          </div>
          <ol className="ep-about-phases-list">
            {(ar ? arabicPhases : sixPhases).map((phase, index) => (
              <li key={phase}>
                <span>0{index + 1}</span>
                <strong>{phase}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ep-about-evidence" data-reveal>
        <PageLabel number="06">{ar ? <>الخبرة والمنهجية</> : <>EXPERIENCE &amp; METHOD</>}</PageLabel>
        <h2>{ar ? "خبرات نستند إليها." : "Experience behind the work."}</h2>
        <div>
          {(ar ? arabicReasons : reasons).map((reason, index) => (
            <article key={reason.title}>
              <span>0{index + 1}</span>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </div>
        <Link className="ep-plain-button" href="/contactus#enquiry">
          <span>{ar ? "ناقش معنا فرص الشراكة" : "Discuss a partnership"}</span>
          <MessageCircle size={18} aria-hidden="true" />
        </Link>
      </section>
    </PageMotion>
  );
}

export function ContactPage({ ar = false }: { ar?: boolean }) {
  return (
    <PageMotion className="ep-page ep-contact">
      <header className="ep-contact-hero">
        <Image src="/images/legacy/business-partnership.jpg" alt={ar ? "شريكان يتصافحان" : "Two business partners shaking hands"} fill loading="eager" sizes="100vw" />
        <div className="ep-contact-hero-shade" />
        <div className="ep-contact-hero-inner">
          <PageLabel number={BRAND_DEGREE}>{ar ? "تواصل معنا" : "CONTACT US"}</PageLabel>
          <h1>{ar ? <>لنتحدّث عن<br /><em>مشروعك.</em></> : <>Let’s start a<br /><em>conversation.</em></>}</h1>
          <p>{ar ? "حدّثنا عن مشروعك وما تطمح إليه، وسنساعدك في تحديد الخطوة التالية." : "Tell us what you are building and where you want to take it. We’ll help find the next step."}</p>
          <div className="ep-contact-quick-actions">
            <a href="tel:+20222611018"><Phone size={18} aria-hidden="true" /> {ar ? "اتصل بنا" : "Call us"}</a>
            <a href="mailto:info@212franchise.com"><Mail size={18} aria-hidden="true" /> {ar ? "راسلنا عبر البريد" : "Email us"}</a>
          </div>
        </div>
        <span className="ep-contact-hero-index">{ar ? "القاهرة · الخليج · شمال أفريقيا" : "CAIRO · GULF REGION · NORTH AFRICA"}</span>
      </header>
      <section className="ep-contact-body" aria-labelledby="ep-contact-heading">
        <div className="ep-contact-card">
          <div className="ep-contact-channels" data-reveal>
            <PageLabel number="01">{ar ? "التواصل المباشر" : "DIRECT CONTACT"}</PageLabel>
            <h2 id="ep-contact-heading">{ar ? "طرق التواصل." : "Get in touch."}</h2>
            <p className="ep-contact-panel-intro">{ar ? "تواصل معنا مباشرة أو أرسل تفاصيل مشروعك عبر النموذج." : "Reach us directly or send a brief using the form."}</p>
            <div className="ep-contact-channel-list">
              <div className="ep-contact-channel">
                <span className="ep-contact-channel-icon"><MapPin size={23} aria-hidden="true" /></span>
                <div>
                  <strong>{ar ? "المقر الرئيسي" : "Head office"}</strong>
                  <address>{ar ? <>24 شارع الشهيد مصطفى رياض<br />عباس العقاد، مدينة نصر، القاهرة، مصر</> : <>24 Al Shaheed Mustafa Riyad St.<br />Abbas Al Akkad, Nasr City, Cairo, Egypt</>}</address>
                </div>
              </div>
              <a className="ep-contact-channel" href="mailto:info@212franchise.com">
                <span className="ep-contact-channel-icon"><Mail size={23} aria-hidden="true" /></span>
                <span><strong>{ar ? "راسلنا عبر البريد" : "Email us"}</strong><span dir="ltr">info@212franchise.com</span></span>
              </a>
              <a className="ep-contact-channel" href="tel:+20222611018">
                <span className="ep-contact-channel-icon"><Phone size={23} aria-hidden="true" /></span>
                <span><strong>{ar ? "هاتف المكتب" : "Call the office"}</strong><span dir="ltr">+20 2 2261 1018</span></span>
              </a>
              <a className="ep-contact-channel" href="https://wa.me/201200925552" target="_blank" rel="noopener noreferrer">
                <span className="ep-contact-channel-icon"><MessageCircle size={23} aria-hidden="true" /></span>
                <span><strong>{ar ? "واتساب" : "WhatsApp"}</strong><span dir="ltr">+20 120 092 5552</span></span>
              </a>
            </div>
          </div>
          <ContactEnquiryPanel />
        </div>
      </section>
      <section className="ep-contact-location" aria-labelledby="ep-contact-location-heading">
        <div className="ep-contact-location-heading" data-reveal>
          <div>
            <PageLabel number="03">{ar ? "موقعنا" : "FIND US"}</PageLabel>
            <h2 id="ep-contact-location-heading">{ar ? "مكتبنا في القاهرة." : "Our Cairo office."}</h2>
          </div>
          <p>
            {ar ? <>مدينة نصر، القاهرة، مصر<br /></> : <>Nasr City, Cairo, Egypt<br /></>}
            <a href="https://maps.google.com/?q=24+Al+Shaheed+Mustafa+Riyad+Nasr+City+Cairo+Egypt" target="_blank" rel="noopener noreferrer">
              {ar ? "افتح الاتجاهات في خرائط جوجل" : "Open directions in Google Maps"}
            </a>
          </p>
        </div>
        <div className="ep-contact-map">
          <iframe
            title={ar ? "خريطة مكتب 212°F في مدينة نصر بالقاهرة" : "Map of the 212°F office in Nasr City, Cairo"}
            src={`https://www.google.com/maps?q=24%20Al%20Shaheed%20Mustafa%20Riyad%20St%20Nasr%20City%20Cairo%20Egypt&output=embed&hl=${ar ? "ar" : "en"}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </PageMotion>
  );
}
