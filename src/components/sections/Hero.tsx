"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface HeroSlide {
  id: string;
  index: string;
  label: string;
  lineOne: string;
  lineTwo: string;
  subtitle: string;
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
    lineOne: "We Build",
    lineTwo: "Markets.",
    subtitle:
      "Turning regional potential into lasting commercial presence across the Gulf and North Africa.",
    image: "/images/hero/hero-markets.jpg",
    imageAlt: "Twilight commercial skyline and coastal bridge linking regional markets",
    imagePosition: "65% 50%",
  },
  {
    id: "brands",
    index: "02",
    label: "We Build Brands",
    lineOne: "We Build",
    lineTwo: "Brands.",
    subtitle:
      "Shaping international products into trusted names people recognize, value, and choose.",
    image: "/images/hero/hero-brands.jpg",
    imageAlt: "Sculptural navy and crimson architectural monoliths in a sunlit gallery",
    imagePosition: "64% 50%",
  },
  {
    id: "ideas",
    index: "03",
    label: "We Make Ideas Real",
    lineOne: "We Make",
    lineTwo: "Ideas Real.",
    subtitle:
      "Connecting innovation with the partners and execution that turn vision into commercial reality.",
    image: "/images/hero/hero-ideas.jpg",
    imageAlt: "Illuminated modular steel and glass pavilion beside a coastal reflecting pool",
    imagePosition: "66% 50%",
  },
];

export function Hero() {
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
      if (dx < 0) goNext();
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
      aria-label="212°F core pillars"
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
              <span className="hero-title-light">{activeSlide.lineOne}</span>
              <span className="hero-title-strong">{activeSlide.lineTwo}</span>
            </h1>
            <p className="hero-copy">{activeSlide.subtitle}</p>
          </div>
          <div className="hero-actions">
            <a className="hero-btn-primary" href="#contact">
              <span>Start a Conversation</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
            <Link className="hero-btn-secondary" href="/products">
              <span>Explore products</span>
            </Link>
          </div>
        </div>

        <div className="hero-footer">
          <p className="hero-footnote">
            We help manufacturers find distributors and launch products in the Gulf and North Africa.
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
              aria-label="Select slide"
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  selectSlide((activeIndex + 1) % slides.length, true);
                } else if (event.key === "ArrowLeft") {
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
                    <span className="hero-ind-label">{slide.label}</span>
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
                aria-label={isManuallyPaused ? "Resume slide rotation" : "Pause slide rotation"}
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
