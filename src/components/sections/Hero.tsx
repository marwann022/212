"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/layout/LanguageContext";

interface HeroSlide {
  id: string;
  index: string;
  label: string;
  labelAr: string;
  lineOne: string;
  lineOneAr: string;
  lineTwo: string;
  lineTwoAr: string;
  subtitle: string;
  subtitleAr: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

const SLIDE_DURATION_MS = 3500;

const slides: HeroSlide[] = [
  {
    id: "markets",
    index: "01",
    label: "We Build Markets",
    labelAr: "نبني الأسواق",
    lineOne: "We Build",
    lineOneAr: "نبني",
    lineTwo: "Markets.",
    lineTwoAr: "الأسواق.",
    subtitle:
      "Turning regional potential into lasting commercial presence across the Gulf and North Africa.",
    subtitleAr:
      "نحوّل الإمكانيات الإقليمية إلى حضور تجاري مستدام في الخليج وشمال أفريقيا.",
    image: "/images/hero/hero-markets.jpg",
    imageAlt: "Twilight commercial skyline and coastal bridge linking regional markets",
    imagePosition: "65% 50%",
  },
  {
    id: "brands",
    index: "02",
    label: "We Build Brands",
    labelAr: "نبني العلامات",
    lineOne: "We Build",
    lineOneAr: "نبني",
    lineTwo: "Brands.",
    lineTwoAr: "العلامات.",
    subtitle:
      "Shaping international products into trusted names people recognize, value, and choose.",
    subtitleAr:
      "نصنع من المنتجات العالمية أسماء موثوقة يعرفها السوق ويختارها بثقة.",
    image: "/images/hero/hero-brands.jpg",
    imageAlt: "Sculptural navy and crimson architectural monoliths in a sunlit gallery",
    imagePosition: "64% 50%",
  },
  {
    id: "ideas",
    index: "03",
    label: "We Make Ideas Real",
    labelAr: "نحوّل الأفكار لواقع",
    lineOne: "We Make",
    lineOneAr: "نحوّل",
    lineTwo: "Ideas Real.",
    lineTwoAr: "الأفكار لواقع.",
    subtitle:
      "Connecting innovation with the partners and execution that turn vision into commercial reality.",
    subtitleAr:
      "نربط الابتكار بالشركاء والتنفيذ الدقيق لتحويل الرؤية إلى واقع تجاري ملموس.",
    image: "/images/hero/hero-ideas.jpg",
    imageAlt: "Illuminated modular steel and glass pavilion beside a coastal reflecting pool",
    imagePosition: "66% 50%",
  },
];

export function Hero() {
  const { isAr } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onVisibility = () => setIsDocumentHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isPaused =
    prefersReducedMotion || isKeyboardFocused || isManuallyPaused || isDocumentHidden || !isInView;

  const goNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(goNext, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, goNext, isPaused]);

  const selectSlide = (index: number, moveFocus = false) => {
    setActiveIndex(index);
    if (moveFocus) {
      tabRefs.current[index]?.focus();
    }
  };

  const resetPointer = () => {
    pointerStartX.current = null;
    pointerStartY.current = null;
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") return;
    pointerStartX.current = event.clientX;
    pointerStartY.current = event.clientY;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLElement>) => {
    if (pointerStartX.current === null || pointerStartY.current === null) return;
    const dx = event.clientX - pointerStartX.current;
    const dy = event.clientY - pointerStartY.current;
    resetPointer();

    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      const swipedForward = isAr ? dx > 0 : dx < 0;
      if (swipedForward) goNext();
      else goPrev();
    }
  };

  const activeSlide = slides[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="hero hero-minimal"
      aria-roledescription="carousel"
      aria-label={isAr ? "ركائز 212°F الأساسية" : "212°F core pillars"}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={resetPointer}
    >
      <div className="hero-media" aria-hidden="true">
        <div
          className="hero-track"
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {slides.map((slide, index) => (
            <div key={slide.id} className="hero-slide">
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                loading="eager"
                sizes="100vw"
                style={{ objectPosition: slide.imagePosition }}
                className="hero-slide-img"
              />
            </div>
          ))}
        </div>
        <div className="hero-scrim" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy-block">
          <div key={activeSlide.id} className="hero-copy-text">
            <h1 className="hero-title">
              <span className="hero-title-light">{isAr ? activeSlide.lineOneAr : activeSlide.lineOne}</span>
              <span className="hero-title-strong">{isAr ? activeSlide.lineTwoAr : activeSlide.lineTwo}</span>
            </h1>
            <p className="hero-copy">{isAr ? activeSlide.subtitleAr : activeSlide.subtitle}</p>
          </div>
          <div className="hero-actions">
            <a className="hero-btn-primary" href="#contact">
              <span>{isAr ? "ابدأ المحادثة" : "Start a Conversation"}</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
            <Link className="hero-btn-secondary" href="/products">
              <span>{isAr ? "استكشف المنتجات" : "Explore products"}</span>
            </Link>
          </div>
        </div>

        <div className="hero-footer">
          <p className="hero-footnote">
            {isAr
              ? "نساعد المصنّعين على إيجاد موزعين وإطلاق منتجاتهم في الخليج وشمال أفريقيا."
              : "We help manufacturers find distributors and launch products in the Gulf and North Africa."}
          </p>

          <div
            ref={controlsRef}
            className="hero-controls-group"
            onFocusCapture={(event) => {
              if (event.target instanceof HTMLElement && event.target.matches(":focus-visible")) {
                setIsKeyboardFocused(true);
              }
            }}
            onBlurCapture={(event) => {
              const nextTarget = event.relatedTarget as Node | null;
              if (!nextTarget || !controlsRef.current?.contains(nextTarget)) {
                setIsKeyboardFocused(false);
              }
            }}
          >
            <div
              className="hero-indicators"
              role="tablist"
              aria-label={isAr ? "اختر الشريحة" : "Select slide"}
              onKeyDown={(event) => {
                const forwardKey = isAr ? "ArrowLeft" : "ArrowRight";
                const backwardKey = isAr ? "ArrowRight" : "ArrowLeft";
                if (event.key === forwardKey) {
                  event.preventDefault();
                  selectSlide((activeIndex + 1) % slides.length, true);
                } else if (event.key === backwardKey) {
                  event.preventDefault();
                  selectSlide((activeIndex - 1 + slides.length) % slides.length, true);
                } else if (event.key === "Home") {
                  event.preventDefault();
                  selectSlide(0, true);
                } else if (event.key === "End") {
                  event.preventDefault();
                  selectSlide(slides.length - 1, true);
                }
              }}
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    ref={(el) => { tabRefs.current[index] = el; }}
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    className={`hero-ind${isActive ? " is-active" : ""}`}
                    onClick={() => selectSlide(index)}
                  >
                    <span className="hero-ind-label">{isAr ? slide.labelAr : slide.label}</span>
                    <span className="hero-ind-line" aria-hidden="true">
                      {isActive && (
                        <span
                          key={`${slide.id}-${activeIndex}-${isPaused ? "paused" : "running"}`}
                          className={`hero-ind-fill${isManuallyPaused || prefersReducedMotion ? " is-static" : ""}`}
                          style={{
                            animationDuration: `${SLIDE_DURATION_MS}ms`,
                            animationPlayState: isPaused ? "paused" : "running",
                          }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {!prefersReducedMotion && (
              <button
                type="button"
                className="hero-autoplay-toggle"
                aria-pressed={isManuallyPaused}
                aria-label={isManuallyPaused ? (isAr ? "استئناف العرض التلقائي" : "Resume slide rotation") : (isAr ? "إيقاف العرض التلقائي" : "Pause slide rotation")}
                onClick={() => setIsManuallyPaused((paused) => !paused)}
              >
                {isManuallyPaused ? <Play size={14} strokeWidth={2} aria-hidden="true" /> : <Pause size={14} strokeWidth={2} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
