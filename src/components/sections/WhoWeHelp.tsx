"use client";

import { Building2, Factory, Handshake } from "lucide-react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const partners = [
  {
    number: "01",
    icon: Factory,
    title: "Manufacturers",
    detail: "Enter or expand across Gulf and North African markets with a structured commercial platform.",
  },
  {
    number: "02",
    icon: Handshake,
    title: "Investors & Distributors",
    detail: "Access premium international products and qualified, protected franchise opportunities.",
  },
  {
    number: "03",
    icon: Building2,
    title: "Developers & Contractors",
    detail: "Source innovative construction, energy, automation, and infrastructure solutions.",
  },
];

export function WhoWeHelp() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(min-width: 1001px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from(".partner-row", {
          y: 16,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".partner-list", start: "top 85%", once: true },
        });
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="who-we-help" aria-labelledby="partners-title">
      <div className="who-we-help-inner">
        <header className="editorial-intro" data-section="03">
          <p className="section-index"><span className="tabular-nums">03</span> WHO WE HELP</p>
          <h2 id="partners-title">Built for people<br /><em>ready to move.</em></h2>
          <p className="who-we-help-intro">A regional platform for the people building what comes next—not another directory of listings.</p>
        </header>

        <div className="partner-visual">
          <Image
            src="/images/hero/Relations.jpg"
            alt="Five business professionals standing together in front of an office analytics display"
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
            className="partner-image"
          />
          <span>RELATIONSHIPS<br />BEFORE TRANSACTIONS</span>
        </div>

        <div className="partner-list">
          {partners.map((partner) => (
            <article className="partner-row" key={partner.number}>
              <span className="partner-row-num">{partner.number}</span>
              <div className="partner-row-head">
                <h3>{partner.title}</h3>
                <partner.icon aria-hidden="true" size={24} strokeWidth={1.5} />
              </div>
              <p>{partner.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
