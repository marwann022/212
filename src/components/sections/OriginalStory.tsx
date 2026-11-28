import Image from "next/image";
import Link from "next/link";
import { homeGallery, reasons, testimonials, values } from "@/data/site-content";

export function OriginalStory() {
  return (
    <section className="archive-story" aria-labelledby="archive-story-title">
      <div className="archive-story-inner">
        <header className="archive-story-heading">
          <p className="section-index"><span>212°F</span> OUR PURPOSE</p>
          <h2 id="archive-story-title">Markets that last.<br /><em>Ideas that matter.</em></h2>
          <p>We stand hand in hand with manufacturers, product owners, and innovators across the Gulf Region and North Africa.</p>
        </header>

        <div className="archive-beliefs">
          <article><span>MISSION</span><p>Build markets, develop brands, and turn ideas into commercial realities.</p></article>
          <article><span>VISION</span><p>Become the most trusted regional partner for people ready to build something that lasts.</p></article>
          <article><span>VALUES</span><p>{values.map((value) => value.title).join(" · ")}: challenge convention, work with care, and grow together.</p></article>
        </div>

        <div className="archive-photo-strip" aria-label="Images from the original 212°F site">
          {homeGallery.slice(0, 5).map((image) => (
            <div key={image.src} className="archive-photo">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 72vw, 29vw" />
            </div>
          ))}
        </div>

        <div className="archive-reasons">
          <div><p className="section-index"><span>WHY 212°F</span> THE RIGHT PARTNER</p><h3>Experience with a method behind it.</h3></div>
          <div>{reasons.map((reason) => <article key={reason.title}><h4>{reason.title}</h4><p>{reason.description}</p></article>)}</div>
        </div>

        <div className="archive-testimonials">
          <div className="archive-testimonials-heading"><p className="section-index"><span>FROM THE ORIGINAL SITE</span> CUSTOMER STORIES</p><h3>What customers said.</h3></div>
          <div className="archive-testimonials-list">
            {testimonials.map((item) => <blockquote key={item.title}><p>“{item.quote}”</p><cite>{item.title}</cite></blockquote>)}
          </div>
        </div>

        <div className="archive-story-links">
          <Link href="/about-us">Read our full story</Link>
          <Link href="/franchise-opportunities">Explore all five sectors</Link>
        </div>
      </div>
    </section>
  );
}
