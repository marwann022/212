import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutPreview() {
  return (
    <section id="about" className="about-preview" aria-labelledby="about-preview-title">
      <div className="about-preview-heading">
        <p className="section-index"><span>01</span> ABOUT US</p>
        <h2 id="about-preview-title">The extra degree<br /><em>behind every move.</em></h2>
      </div>
      <div className="about-preview-body">
        <p>
          212°F is a regional partner for manufacturers, product owners, and innovators.
          We connect ideas and products with the people, markets, and relationships that help them grow.
        </p>
        <div className="about-preview-points" aria-label="What we help build">
          <span>Markets</span><span>Brands</span><span>Ideas</span>
        </div>
        <Link href="/about-us" className="about-preview-link">
          Read our story <ArrowUpRight size={19} strokeWidth={1.7} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
