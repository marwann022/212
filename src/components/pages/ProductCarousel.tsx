"use client";

import { localPath, logicalKey } from "@/lib/locale";
import Image from "next/image";
import { Link, useSite } from "@/components/layout/Locale";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Suspense, ViewTransition, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  HISTORY_ENTRY_KEY,
  buildHistoryStateWithEntryId,
  buildSyncedProductUrl,
  parseSavedCarouselState,
  resolveCarouselIndex,
  resolveTabKeyAction,
  type SavedCarouselState,
} from "@/lib/carousel-state";
import "./product-carousel.css";

const STORAGE_KEY = "212-products-carousel-state";

// Tracks whether the user has already navigated within this SPA session so an earlier
// hard reload does not falsely block Back-button focus restoration later in the session.
let hasSpaNavigated = false;

function positionFor(index: number, active: number, count: number) {
  const offset = (index - active + count) % count;
  return offset > Math.floor(count / 2) ? offset - count : offset;
}

function readExistingEntryId(): string | null {
  try {
    const navKey = (window as Window & { navigation?: { currentEntry?: { key?: string } } }).navigation?.currentEntry?.key;
    if (typeof navKey === "string" && navKey) return navKey;
    const state = window.history.state as Record<string, unknown> | null;
    if (state && typeof state[HISTORY_ENTRY_KEY] === "string" && state[HISTORY_ENTRY_KEY]) {
      return state[HISTORY_ENTRY_KEY] as string;
    }
  } catch {
    // Ignore history access errors.
  }
  return null;
}

function createEntryId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `entry-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function ensureEntryId(): string {
  const existing = readExistingEntryId();
  if (existing) return existing;
  const nextId = createEntryId();
  try {
    const nextState = buildHistoryStateWithEntryId(window.history.state, nextId);
    window.history.replaceState(nextState, "");
  } catch {
    // Ignore history replace errors.
  }
  return nextId;
}

function syncProductQuery(nextSlug: string, entryId: string) {
  try {
    const nextUrl = buildSyncedProductUrl(
      window.location.pathname,
      window.location.search,
      window.location.hash,
      nextSlug,
    );
    if (!nextUrl) return;
    const nextState = buildHistoryStateWithEntryId(window.history.state, entryId);
    window.history.replaceState(nextState, "", nextUrl);
  } catch {
    // Ignore history replace errors.
  }
}

function persistState(entryId: string, slug: string, scrollY?: number, restoreFocus = false) {
  try {
    const payload: SavedCarouselState = {
      entryId,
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
  const { ar, products, locale } = useSite();
  const slugs = useMemo(() => products.map((product) => product.slug), [products]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const querySlug = searchParams.get("product");
  const initialQueryIndex = querySlug ? slugs.indexOf(querySlug) : -1;

  const [cursor, setCursor] = useState(initialQueryIndex >= 0 ? initialQueryIndex : 0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState<{ x: number; width: number }>({ x: 0, width: 0 });
  const [overflowState, setOverflowState] = useState<{ left: boolean; right: boolean }>({ left: false, right: false });
  const active = ((cursor % products.length) + products.length) % products.length;

  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeLinkRef = useRef<HTMLAnchorElement | null>(null);
  const activeRef = useRef(active);
  const entryIdRef = useRef<string | null>(null);
  const handledEntryIdRef = useRef<string | null>(null);
  const restoreFocusToActive = useRef(false);

  // Pointer & touch gesture refs
  const pointerId = useRef<number | null>(null);
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  const gestureAxis = useRef<"none" | "x" | "y">("none");
  const ignoreNextClick = useRef(false);
  const clickGuardTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Restore originating catalogue history entry on browser Back, or honor a fresh `?product=<slug>` link.
  useEffect(() => {
    products.forEach((product) => router.prefetch(localPath(`/products/${product.slug}`, locale)));

    let frame: number | null = null;
    try {
      const existingEntryId = readExistingEntryId();
      if (existingEntryId && handledEntryIdRef.current === existingEntryId) {
        return;
      }

      const saved = parseSavedCarouselState(window.sessionStorage.getItem(STORAGE_KEY));
      const navEntry = performance.getEntriesByType?.("navigation")?.[0] as PerformanceNavigationTiming | undefined;
      const isReload = !hasSpaNavigated && navEntry?.type === "reload";

      const resolved = resolveCarouselIndex({
        querySlug,
        savedState: saved,
        currentEntryId: existingEntryId,
        validSlugs: slugs,
        isReload,
      });

      const activeEntryId = existingEntryId ?? ensureEntryId();
      entryIdRef.current = activeEntryId;

      frame = window.requestAnimationFrame(() => {
        if (handledEntryIdRef.current === activeEntryId) return;
        handledEntryIdRef.current = activeEntryId;
        const targetSlug = products[resolved.index].slug;

        if (resolved.source === "return") {
          const needsIndexChange = resolved.index !== activeRef.current;
          // Consume focus restoration immediately so subsequent refreshes never steal focus.
          persistState(activeEntryId, targetSlug, resolved.restoreScrollY, false);
          syncProductQuery(targetSlug, activeEntryId);

          if (typeof resolved.restoreScrollY === "number" && resolved.restoreScrollY > 0) {
            window.scrollTo({ top: resolved.restoreScrollY, behavior: "instant" as ScrollBehavior });
          }

          if (needsIndexChange) {
            if (resolved.restoreFocus) {
              restoreFocusToActive.current = true;
            }
            setCursor(resolved.index);
          } else if (resolved.restoreFocus) {
            window.requestAnimationFrame(() => {
              activeLinkRef.current?.focus({ preventScroll: true });
            });
          }
        } else if (resolved.source === "query") {
          if (resolved.index !== activeRef.current) {
            setCursor(resolved.index);
          }
          persistState(activeEntryId, targetSlug, undefined, false);
        } else {
          persistState(activeEntryId, targetSlug, undefined, false);
        }
      });
    } catch {
      // Ignore storage parsing errors.
    }

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      if (clickGuardTimer.current) clearTimeout(clickGuardTimer.current);
    };
  }, [querySlug, router, products, locale, slugs]);

  const updateOverflow = useCallback(() => {
    const list = tabListRef.current;
    if (!list) return;
    const maxScroll = list.scrollWidth - list.clientWidth;
    if (maxScroll <= 2) {
      setOverflowState({ left: false, right: false });
      return;
    }
    setOverflowState({
      left: list.scrollLeft > (ar ? -maxScroll : 0) + 4,
      right: list.scrollLeft < (ar ? 0 : maxScroll) - 4,
    });
  }, [ar]);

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
      list.scrollTo({ left: btnLeft - 12, behavior: "smooth" });
    } else if (btnRight > listRight - 8) {
      list.scrollTo({ left: btnRight - list.clientWidth + 12, behavior: "smooth" });
    }
    updateOverflow();
  }, [active, updateOverflow]);

  useLayoutEffect(() => {
    syncIndicator();
  }, [syncIndicator]);

  useEffect(() => {
    const observer = new ResizeObserver(syncIndicator);
    if (tabListRef.current) observer.observe(tabListRef.current);
    tabRefs.current.forEach((tab) => { if (tab) observer.observe(tab); });
    return () => observer.disconnect();
  }, [syncIndicator]);

  useEffect(() => {
    if (restoreFocusToActive.current) {
      restoreFocusToActive.current = false;
      activeLinkRef.current?.focus({ preventScroll: true });
    }
  }, [active]);

  const commitSelection = useCallback((nextIndex: number) => {
    activeRef.current = nextIndex;
    const entryId = entryIdRef.current ?? ensureEntryId();
    entryIdRef.current = entryId;
    handledEntryIdRef.current = entryId;
    const nextSlug = products[nextIndex].slug;
    syncProductQuery(nextSlug, entryId);
    persistState(entryId, nextSlug, undefined, false);
  }, [products]);

  const move = useCallback(
    (step: number) => {
      const nextActive = (((activeRef.current + step) % products.length) + products.length) % products.length;
      commitSelection(nextActive);
      setCursor((current) => current + step);
    },
    [commitSelection, products.length],
  );

  const select = useCallback(
    (index: number, preserveCardFocus = false) => {
      const offset = positionFor(index, active, products.length);
      if (offset === 0) return;
      if (preserveCardFocus) {
        restoreFocusToActive.current = true;
      }
      commitSelection(index);
      setCursor((current) => current + offset);
    },
    [active, commitSelection, products.length],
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
      move((dx < 0 ? 1 : -1) * (ar ? -1 : 1));
    } else if (wasHorizontal && Math.abs(dx) > 12) {
      armClickGuard();
    }
  };

  const handleTabListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const result = resolveTabKeyAction(logicalKey(event.key, ar), active, products.length);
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

    if (logicalKey(event.key, ar) === "ArrowRight") {
      event.preventDefault();
      move(1);
    } else if (logicalKey(event.key, ar) === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  };

  return (
    <section
      className="ep-carousel"
      aria-labelledby="ep-carousel-title"
      aria-roledescription={ar ? "عرض شرائح" : "carousel"}
      onKeyDown={handleSectionKeyDown}
    >
      <div className="ep-carousel-backdrop" aria-hidden="true">
        {products.map((product, index) => (
          <div className={`ep-carousel-backdrop-photo${index === active ? " is-active" : ""}`} key={product.slug}>
            <Image src={product.cover.src} alt="" fill sizes="100vw" />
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
        <span className="ep-carousel-coordinate">{ar ? <>30.0444° شمالًا &nbsp; / &nbsp; 31.2357° شرقًا</> : <>30.0444° N &nbsp; / &nbsp; 31.2357° E</>}</span>
      </div>

      <div className="ep-carousel-heading">
        <p className="ep-label">{ar ? "مجالات المنتجات" : "THE PRODUCT AREAS"}</p>
        <h1 id="ep-carousel-title">{ar ? <>تصفّح <em>منتجاتنا.</em></> : <>The <em>range.</em></>}</h1>
        <div
          className={`ep-carousel-selector-wrap${overflowState.left ? " has-overflow-left" : ""}${overflowState.right ? " has-overflow-right" : ""}`}
        >
          <div
            ref={tabListRef}
            className="ep-carousel-selector"
            role="tablist"
            aria-label={ar ? "اختر مجالًا" : "Select a product area"}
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
          const position = (virtualIndex - cursor) * (ar ? -1 : 1);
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
                    src={product.cover.src}
                    alt={product.cover.alt}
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
                  <span>{ar ? "عرض المنتج" : "View product"}</span>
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
                  aria-label={ar ? `عرض صفحة ${product.title}` : `View ${product.title} product page`}
                  onClick={(event) => {
                    if (ignoreNextClick.current) {
                      ignoreNextClick.current = false;
                      event.preventDefault();
                      return;
                    }
                    hasSpaNavigated = true;
                    const entryId = entryIdRef.current ?? ensureEntryId();
                    entryIdRef.current = entryId;
                    syncProductQuery(product.slug, entryId);
                    persistState(entryId, product.slug, window.scrollY, true);
                  }}
                >
                  {cardInner}
                </Link>
              ) : (
                <button
                  type="button"
                  className="ep-carousel-card-hit"
                  tabIndex={Math.abs(position) > 1 ? -1 : 0}
                  aria-label={ar ? `عرض ${product.title}` : `Show ${product.title}`}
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
        <button type="button" className="ep-carousel-control" onClick={() => move(-1)} aria-label={ar ? "المنتج السابق" : "Previous product"}>
          <ChevronLeft size={22} strokeWidth={1.8} aria-hidden="true" />
        </button>
        <div className="ep-carousel-pagination" aria-label={ar ? `المنتج ${active + 1} من ${products.length}` : `Product ${active + 1} of ${products.length}`}>
          <span dir="ltr" className="ep-carousel-count">0{active + 1} <span>/ 0{products.length}</span></span>
        </div>
        <button type="button" className="ep-carousel-control" onClick={() => move(1)} aria-label={ar ? "المنتج التالي" : "Next product"}>
          <ChevronRight size={22} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
      <p className="ep-carousel-announcement" aria-live="polite">
        {ar ? <>{products[active].title}، المنتج {active + 1} من {products.length}</> : <>{products[active].title}, product {active + 1} of {products.length}</>}
      </p>
    </section>
  );
}

export function ProductCarousel() {
  const { ar } = useSite();
  return (
    <Suspense fallback={<section className="ep-carousel" aria-label={ar ? "جارٍ تحميل المنتجات" : "Loading products"} />}>
      <ProductCarouselInner />
    </Suspense>
  );
}
