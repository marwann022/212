"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Suspense, ViewTransition, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import {
  parseSavedCarouselState,
  resolveCarouselIndex,
  resolveTabKeyAction,
  type SavedCarouselState,
} from "@/lib/carousel-state";
import "./product-carousel.css";

const STORAGE_KEY = "212-products-carousel-state";
const PRODUCT_SLUGS = products.map((product) => product.slug);

function positionFor(index: number, active: number) {
  const offset = (index - active + products.length) % products.length;
  return offset > Math.floor(products.length / 2) ? offset - products.length : offset;
}

function persistState(slug: string, scrollY?: number, restoreFocus = false) {
  try {
    const payload: SavedCarouselState = {
      slug,
      ...(typeof scrollY === "number" ? { scrollY } : {}),
      ...(restoreFocus ? { restoreFocus: true } : {}),
    };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage access errors.
  }
}

function ProductCarouselInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const querySlug = searchParams.get("product");
  const initialQueryIndex = querySlug ? PRODUCT_SLUGS.indexOf(querySlug) : -1;

  const [cursor, setCursor] = useState(initialQueryIndex >= 0 ? initialQueryIndex : 0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState<{ x: number; width: number }>({ x: 0, width: 0 });
  const [overflowState, setOverflowState] = useState<{ left: boolean; right: boolean }>({ left: false, right: false });
  const active = ((cursor % products.length) + products.length) % products.length;

  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeLinkRef = useRef<HTMLAnchorElement | null>(null);
  const restoreFocusToActive = useRef(false);

  // Pointer & touch gesture refs
  const pointerId = useRef<number | null>(null);
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  const gestureAxis = useRef<"none" | "x" | "y">("none");
  const ignoreNextClick = useRef(false);
  const clickGuardTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Restore explicit ?product=<slug> OR saved sessionStorage state (browser Back) without overwriting saved state first.
  useEffect(() => {
    products.forEach((product) => router.prefetch(`/products/${product.slug}`));

    let frame: number | null = null;
    try {
      const saved = parseSavedCarouselState(window.sessionStorage.getItem(STORAGE_KEY));
      const resolved = resolveCarouselIndex(querySlug, saved, PRODUCT_SLUGS);

      frame = window.requestAnimationFrame(() => {
        if (resolved.source === "query") {
          setCursor(resolved.index);
          persistState(products[resolved.index].slug);
        } else if (resolved.source === "saved") {
          if (resolved.index > 0) setCursor(resolved.index);
          if (typeof resolved.restoreScrollY === "number" && resolved.restoreScrollY > 0) {
            window.scrollTo({ top: resolved.restoreScrollY, behavior: "instant" as ScrollBehavior });
          }
          if (resolved.restoreFocus) {
            // Clear restoreFocus so manual refreshes do not steal focus, and focus active card without shifting scroll.
            persistState(products[resolved.index].slug, resolved.restoreScrollY, false);
            window.requestAnimationFrame(() => {
              activeLinkRef.current?.focus({ preventScroll: true });
            });
          }
        }
      });
    } catch {
      // Ignore storage parsing errors.
    }

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      if (clickGuardTimer.current) clearTimeout(clickGuardTimer.current);
    };
  }, [querySlug, router]);

  const updateOverflow = useCallback(() => {
    const list = tabListRef.current;
    if (!list) return;
    const maxScroll = list.scrollWidth - list.clientWidth;
    if (maxScroll <= 2) {
      setOverflowState({ left: false, right: false });
      return;
    }
    setOverflowState({
      left: list.scrollLeft > 4,
      right: list.scrollLeft < maxScroll - 4,
    });
  }, []);

  // Keep the red underline indicator aligned with the active selector button and keep active tab fully visible on narrow screens.
  const syncIndicator = useCallback(() => {
    const list = tabListRef.current;
    const btn = tabRefs.current[active];
    if (!list || !btn) return;
    setIndicatorStyle({ x: btn.offsetLeft, width: btn.offsetWidth });

    const listLeft = list.scrollLeft;
    const listRight = listLeft + list.clientWidth;
    const btnLeft = btn.offsetLeft;
    const btnRight = btnLeft + btn.offsetWidth;
    if (btnLeft < listLeft + 8) {
      list.scrollTo({ left: Math.max(0, btnLeft - 12), behavior: "smooth" });
    } else if (btnRight > listRight - 8) {
      list.scrollTo({ left: btnRight - list.clientWidth + 12, behavior: "smooth" });
    }
    updateOverflow();
  }, [active, updateOverflow]);

  useLayoutEffect(() => {
    syncIndicator();
  }, [syncIndicator]);

  useEffect(() => {
    window.addEventListener("resize", syncIndicator);
    return () => window.removeEventListener("resize", syncIndicator);
  }, [syncIndicator]);

  useEffect(() => {
    if (restoreFocusToActive.current) {
      restoreFocusToActive.current = false;
      activeLinkRef.current?.focus({ preventScroll: true });
    }
  }, [active]);

  const move = useCallback((step: number) => {
    setCursor((current) => {
      const next = current + step;
      const nextActive = ((next % products.length) + products.length) % products.length;
      persistState(products[nextActive].slug);
      return next;
    });
  }, []);

  const select = useCallback(
    (index: number, preserveCardFocus = false) => {
      const offset = positionFor(index, active);
      if (offset === 0) return;
      if (preserveCardFocus) {
        restoreFocusToActive.current = true;
      }
      persistState(products[index].slug);
      setCursor((current) => current + offset);
    },
    [active],
  );

  const armClickGuard = () => {
    ignoreNextClick.current = true;
    if (clickGuardTimer.current) clearTimeout(clickGuardTimer.current);
    clickGuardTimer.current = setTimeout(() => {
      ignoreNextClick.current = false;
    }, 360);
  };

  const resetGesture = () => {
    pointerId.current = null;
    startX.current = null;
    startY.current = null;
    gestureAxis.current = "none";
    setIsDragging(false);
    setDragOffset(0);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerId.current = event.pointerId;
    startX.current = event.clientX;
    startY.current = event.clientY;
    gestureAxis.current = "none";
    setDragOffset(0);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerId.current !== event.pointerId || startX.current === null || startY.current === null) return;
    const dx = event.clientX - startX.current;
    const dy = event.clientY - startY.current;

    if (gestureAxis.current === "none") {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.15) {
        gestureAxis.current = "x";
        setIsDragging(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Ignore if capture is unsupported.
        }
      } else {
        gestureAxis.current = "y";
        return;
      }
    }

    if (gestureAxis.current === "x") {
      setDragOffset(Math.max(-180, Math.min(180, dx)));
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerId.current !== event.pointerId) return;
    const dx = startX.current !== null ? event.clientX - startX.current : 0;
    const wasHorizontal = gestureAxis.current === "x";
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore release errors.
      }
    }
    resetGesture();

    if (wasHorizontal && Math.abs(dx) > 42) {
      armClickGuard();
      move(dx < 0 ? 1 : -1);
    } else if (wasHorizontal && Math.abs(dx) > 12) {
      armClickGuard();
    }
  };

  const handleTabListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const result = resolveTabKeyAction(event.key, active, products.length);
    if (!result.handled) return;
    event.preventDefault();
    event.stopPropagation();

    if (result.keepCurrent) {
      // Keep the currently focused/selected tab selected without switching back.
      tabRefs.current[active]?.focus();
      return;
    }

    select(result.nextIndex, false);
    tabRefs.current[result.nextIndex]?.focus();
  };

  const handleSectionKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.defaultPrevented) return;
    const target = event.target as HTMLElement | null;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
    if (target && tabListRef.current?.contains(target)) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  };

  return (
    <section
      className="ep-carousel"
      aria-labelledby="ep-carousel-title"
      aria-roledescription="carousel"
      onKeyDown={handleSectionKeyDown}
    >
      <div className="ep-carousel-backdrop" aria-hidden="true">
        {products.map((product, index) => (
          <div className={`ep-carousel-backdrop-photo${index === active ? " is-active" : ""}`} key={product.slug}>
            <Image src={product.images[0].src} alt="" fill sizes="100vw" />
          </div>
        ))}
      </div>
      <div className="ep-carousel-drawing" aria-hidden="true">
        <span className="ep-carousel-degree">212°</span>
        <svg viewBox="0 0 1600 820" preserveAspectRatio="xMidYMid slice" focusable="false">
          <circle cx="800" cy="500" r="290" />
          <circle cx="800" cy="500" r="425" />
          <circle cx="800" cy="500" r="565" />
          <path className="ep-carousel-drawing-accent" d="M-70 675 C 225 505 455 765 790 560 S 1260 365 1670 540" />
          <path d="M-70 700 C 225 530 455 790 790 585 S 1260 390 1670 565" />
        </svg>
        <span className="ep-carousel-coordinate">30.0444° N &nbsp; / &nbsp; 31.2357° E</span>
      </div>

      <div className="ep-carousel-heading">
        <p className="ep-label">THE PRODUCT AREAS</p>
        <h1 id="ep-carousel-title">The <em>range.</em></h1>
        <div
          className={`ep-carousel-selector-wrap${overflowState.left ? " has-overflow-left" : ""}${overflowState.right ? " has-overflow-right" : ""}`}
        >
          <div
            ref={tabListRef}
            className="ep-carousel-selector"
            role="tablist"
            aria-label="Select a product area"
            onKeyDown={handleTabListKeyDown}
            onScroll={updateOverflow}
          >
            {products.map((product, index) => {
              const isSelected = index === active;
              return (
                <button
                  ref={(el) => { tabRefs.current[index] = el; }}
                  key={product.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className={`ep-carousel-tab${isSelected ? " is-active" : ""}`}
                  onClick={() => select(index)}
                >
                  {product.tabLabel}
                </button>
              );
            })}
            <span
              className="ep-carousel-tab-indicator"
              aria-hidden="true"
              style={{
                transform: `translate3d(${indicatorStyle.x}px, 0, 0)`,
                width: `${indicatorStyle.width}px`,
              }}
            />
          </div>
        </div>
      </div>

      <div
        className={`ep-carousel-stage${isDragging ? " is-dragging" : ""}`}
        style={{ "--drag-x": `${dragOffset}px` } as React.CSSProperties}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={resetGesture}
      >
        {Array.from({ length: 7 }, (_, offset) => cursor + offset - 3).map((virtualIndex) => {
          const position = virtualIndex - cursor;
          const index = ((virtualIndex % products.length) + products.length) % products.length;
          const product = products[index];
          const isActive = position === 0;
          const cardInner = (
            <>
              <ViewTransition
                name={isActive ? `product-photo-${product.slug}` : `carousel-photo-${virtualIndex < 0 ? `m${-virtualIndex}` : `p${virtualIndex}`}`}
                share="product-morph"
                default="none"
              >
                <div className="ep-carousel-image">
                  <Image
                    src={product.images[0].src}
                    alt={product.images[0].alt}
                    fill
                    sizes="(max-width: 600px) 82vw, 38vw"
                    loading={virtualIndex === 0 ? "eager" : "lazy"}
                    draggable={false}
                  />
                </div>
              </ViewTransition>
              <span className="ep-carousel-shade" aria-hidden="true" />
              <span className="ep-carousel-card-content">
                <span className="ep-carousel-card-eyebrow">{product.eyebrow}</span>
                <strong>{product.shortTitle}</strong>
                <span className="ep-carousel-card-summary" aria-hidden={!isActive}>{product.cardSummary}</span>
                <span className="ep-carousel-card-action" aria-hidden={!isActive}>
                  <span>View product</span>
                  <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
                </span>
              </span>
            </>
          );

          return (
            <div
              className={`ep-carousel-card ep-carousel-slot-${position < 0 ? `m${-position}` : `p${position}`} ${isActive ? "is-active" : ""}`}
              key={virtualIndex}
              aria-hidden={Math.abs(position) > 1}
            >
              {isActive ? (
                <Link
                  ref={activeLinkRef}
                  href={`/products/${product.slug}`}
                  prefetch
                  draggable={false}
                  className="ep-carousel-card-hit"
                  aria-label={`View ${product.title} product page`}
                  onClick={(event) => {
                    if (ignoreNextClick.current) {
                      ignoreNextClick.current = false;
                      event.preventDefault();
                      return;
                    }
                    persistState(product.slug, window.scrollY, true);
                  }}
                >
                  {cardInner}
                </Link>
              ) : (
                <button
                  type="button"
                  className="ep-carousel-card-hit"
                  tabIndex={Math.abs(position) > 1 ? -1 : 0}
                  aria-label={`Show ${product.title}`}
                  onClick={() => {
                    if (ignoreNextClick.current) {
                      ignoreNextClick.current = false;
                      return;
                    }
                    select(index, true);
                  }}
                >
                  {cardInner}
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="ep-carousel-controls">
        <button type="button" className="ep-carousel-control" onClick={() => move(-1)} aria-label="Previous product">
          <ChevronLeft size={22} strokeWidth={1.8} aria-hidden="true" />
        </button>
        <div className="ep-carousel-pagination" aria-label={`Product ${active + 1} of ${products.length}`}>
          <span className="ep-carousel-count">0{active + 1} <span>/ 0{products.length}</span></span>
        </div>
        <button type="button" className="ep-carousel-control" onClick={() => move(1)} aria-label="Next product">
          <ChevronRight size={22} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
      <p className="ep-carousel-announcement" aria-live="polite">
        {products[active].title}, product {active + 1} of {products.length}
      </p>
    </section>
  );
}

export function ProductCarousel() {
  return (
    <Suspense fallback={<section className="ep-carousel" aria-label="Loading products" />}>
      <ProductCarouselInner />
    </Suspense>
  );
}
