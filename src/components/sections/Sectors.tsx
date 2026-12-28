"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Link, useSite } from "@/components/layout/Locale";
import { useEffect, useRef, useState } from "react";

const panelImages: Record<string, string> = {
  "automation-robotics": "/images/sectors/automation-robotics.jpg",
  "solar-energy": "/images/sectors/solar-smart-grid.jpg",
  "prefabricated-steel-structure-units": "/images/sectors/prefabricated-steel.jpg",
  "smart-home-device": "/images/sectors/smart-home.jpg",
  "floating-houses-and-marine-architecture": "/images/sectors/floating-houses.jpg",
};

export function Sectors() {
  const { ar, products } = useSite();
  const [active, setActive] = useState(0);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  }, []);

  const handlePanelSelect = (index: number) => {
    setActive(index);
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
    if (window.matchMedia("(max-width: 800px)").matches) {
      scrollTimer.current = setTimeout(() => {
        scrollTimer.current = null;
        panelRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 120);
    }
  };

  return (
    <section id="sectors" className="sectors" aria-labelledby="sectors-title">
      <div className="sectors-heading editorial-intro" data-section="04">
        <p className="section-index"><span className="tabular-nums">04</span> {ar ? "المنتجات" : "PRODUCTS"}</p>
        <h2 id="sectors-title">{ar ? <>خمسة مجالات.<br /><em>منصة واحدة.</em></> : <>Five products.<br /><em>One platform.</em></>}</h2>
      </div>

      <div className="sector-film" aria-label={ar ? "خمسة مجالات للمنتجات" : "Five products"}>
        {products.map((product, index) => (
          <article
            ref={(el) => { panelRefs.current[index] = el; }}
            className={`sector-panel${active === index ? " is-active" : ""}`}
            key={product.slug}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && window.matchMedia("(width > 800px) and (hover: hover)").matches) {
                const activePanel = panelRefs.current[active];
                const focused = document.activeElement;
                if (active !== index && activePanel && focused && activePanel.contains(focused)) {
                  return;
                }
                setActive(index);
              }
            }}
          >
            <Image
              src={panelImages[product.slug]}
              alt={ar ? `مجال ${product.title}` : `${product.title} product area`}
              fill
              sizes="(max-width: 800px) 100vw, (max-width: 1700px) 46vw, 780px"
              className="sector-panel-image"
            />
            <div className="sector-panel-shade" aria-hidden="true" />
            <button
              type="button"
              className="sector-panel-toggle"
              aria-label={product.title}
              aria-expanded={active === index}
              aria-controls={`sector-detail-${index}`}
              onClick={() => handlePanelSelect(index)}
            >
              <span className="sector-panel-top"><span>0{index + 1}</span><i /><span>0{products.length}</span></span>
              <span className="sector-panel-collapsed-title">{product.title}</span>
              <span className="sector-panel-plus" aria-hidden="true">{active === index ? "−" : "+"}</span>
            </button>
            <div className="sector-panel-copy" id={`sector-detail-${index}`} inert={active !== index}>
              <p>{product.eyebrow}</p>
              <h3>{product.title}</h3>
              <div className="sector-panel-detail">
                <p>{product.summary}</p>
                <Link
                  href={`/products/${product.slug}`}
                  className="sector-explore-link"
                  aria-label={ar ? `استكشف ${product.title}` : `Explore ${product.title}`}
                >
                  <span>{ar ? "استكشف" : "Explore"}</span>
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
