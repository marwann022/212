"use client";

import { useSite } from "@/components/layout/Locale";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { arabicServices } from "@/data/about-ar";
import { services as englishServices } from "@/data/site-content";

export function FounderCounter({ target = 25 }: { target?: number }) {
  const { ar } = useSite();
  const [count, setCount] = useState(target);
  const rootRef = useRef<HTMLSpanElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || animatedRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      animatedRef.current = true;
      return;
    }

    let rafId: number | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || animatedRef.current) return;
        animatedRef.current = true;
        observer.disconnect();

        const duration = 680;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setCount(Math.max(1, Math.round(eased * target)));
          if (t < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            setCount(target);
          }
        };
        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <strong dir="ltr" ref={rootRef} aria-label={ar ? `أكثر من ${target}` : `${target} plus`}>
      <span aria-hidden="true">
        {count}
        <span className="ep-counter-plus">+</span>
      </span>
    </strong>
  );
}

export function AboutServicesSequence() {
  const { ar } = useSite();
  const services = ar ? arabicServices : englishServices;
  const [activeIndex, setActiveIndex] = useState(0);
  const [openRows, setOpenRows] = useState<Record<number, boolean>>({});
  const rowRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const nodes = rowRefs.current.filter((n): n is HTMLElement => n !== null);
    if (nodes.length === 0 || !("IntersectionObserver" in window)) return;

    const ratios = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let bestIndex = -1;
        let bestRatio = 0;
        nodes.forEach((node, idx) => {
          const ratio = ratios.get(node) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIndex = idx;
          }
        });
        if (bestIndex >= 0) {
          setActiveIndex(bestIndex);
        }
      },
      {
        rootMargin: "-24% 0px -36% 0px",
        threshold: [0.1, 0.35, 0.65, 0.9],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const toggleRow = (index: number) => {
    setActiveIndex(index);
    setOpenRows((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const progressScale = (activeIndex + 1) / services.length;

  return (
    <section className="ep-about-work" id="about-work" aria-labelledby="ep-about-work-title" tabIndex={-1}>
      <div className="ep-about-work-heading">
        <p className="ep-label"><span className="tabular-nums">03</span>{ar ? "ما نقدّمه" : "WHAT WE DO"}</p>
        <h2 id="ep-about-work-title">{ar ? <>ثلاثة مسارات<br />للنمو.</> : <>Three ways<br />we build.</>}</h2>

        <div className="ep-about-work-stage" aria-live="polite">
          <div className="ep-about-work-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progressScale})` }} />
          </div>
          <figure className="ep-about-work-image">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`ep-about-work-frame${index === activeIndex ? " is-active" : ""}`}
                aria-hidden={index !== activeIndex}
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 800px) 100vw, 38vw"
                />
              </div>
            ))}
            <figcaption>
              <span dir="ltr">0{activeIndex + 1} / 0{services.length}</span>
              {services[activeIndex].title}
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="ep-about-services">
        {services.map((service, index) => {
          const isActive = index === activeIndex;
          const isOpen = Boolean(openRows[index]);
          const rowProgress = (index + 1) / services.length;
          return (
            <article
              key={service.id}
              ref={(el) => { rowRefs.current[index] = el; }}
              className={`ep-about-service-row${isActive ? " is-active" : ""}`}
              onMouseEnter={() => setActiveIndex(index)}
            >
              <span className="ep-about-service-num">0{index + 1}</span>
              <div className="ep-about-service-body">
                <h3>{service.title}</h3>
                <p className="ep-about-service-result">{service.shortResult}</p>

                <div className="ep-about-service-mobile-visual">
                  <div className="ep-about-work-progress" aria-hidden="true">
                    <span style={{ transform: `scaleX(${rowProgress})` }} />
                  </div>
                  <figure>
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 800px) 92vw, 1px"
                    />
                  </figure>
                </div>

                <div className={`ep-disclosure ep-about-disclosure${isOpen ? " is-open" : ""}`}>
                  <button
                    type="button"
                    className="ep-disclosure-trigger"
                    aria-expanded={isOpen}
                    aria-label={ar ? `خطوات العمل معك، ${service.title}` : `What we do with you: ${service.title}`}
                    onClick={() => toggleRow(index)}
                  >
                    <span>{ar ? "خطوات العمل معك" : "What we do with you"}</span>
                    <span className="ep-morph-icon" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </button>
                  <div className="ep-disclosure-panel" hidden={!isOpen}>
                    <ul>
                      {service.points.slice(0, 4).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
