"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { ViewTransition, useEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import "./product-carousel.css";

const productImages = [
  "/images/legacy/pexels-photo-19233057-scaled.webp",
  "/images/legacy/pexels-photo-4254172-scaled.webp",
  "/images/legacy/pexels-photo-29224552-scaled.webp",
  "/images/legacy/pexels-photo-16423104-scaled.webp",
  "/images/legacy/pexels-photo-27951598-scaled.webp",
];

function positionFor(index: number, active: number) {
  const offset = (index - active + products.length) % products.length;
  return offset > Math.floor(products.length / 2) ? offset - products.length : offset;
}

export function ProductCarousel() {
  const [cursor, setCursor] = useState(0);
  const active = ((cursor % products.length) + products.length) % products.length;
  const router = useRouter();
  const touchStart = useRef<number | null>(null);
  const ignoreNextClick = useRef(false);
  const clickGuardTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingMove = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    products.forEach((product) => router.prefetch(`/products/${product.slug}`));
    return () => {
      if (pendingMove.current) clearTimeout(pendingMove.current);
      if (clickGuardTimer.current) clearTimeout(clickGuardTimer.current);
    };
  }, [router]);
  const move = (step: number) => {
    if (pendingMove.current) clearTimeout(pendingMove.current);
    pendingMove.current = null;
    setCursor((current) => current + step);
  };
  const select = (index: number) => {
    const offset = positionFor(index, active);
    if (offset === 0) return;
    const step = Math.sign(offset);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (pendingMove.current) clearTimeout(pendingMove.current);
      pendingMove.current = null;
      setCursor((current) => current + offset);
      return;
    }
    if (Math.abs(offset) === 1) {
      move(step);
      return;
    }
    move(step);
    pendingMove.current = setTimeout(() => { pendingMove.current = null; move(step); }, 780);
  };

  return <section className="ep-carousel" aria-labelledby="ep-carousel-title" aria-roledescription="carousel">
    <div className="ep-carousel-backdrop" aria-hidden="true">
      {products.map((product, index) => <div className={`ep-carousel-backdrop-photo${index === active ? " is-active" : ""}`} key={product.slug}><Image src={productImages[index]} alt="" fill sizes="100vw" /></div>)}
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
      <p className="ep-label"><span>01 / 05</span>THE PRODUCT AREAS</p>
      <h1 id="ep-carousel-title">The <em>range.</em></h1>
      <p>Explore five product areas, then open a card for the full details.</p>
    </div>

    <div className="ep-carousel-stage" onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => {
      if (touchStart.current === null) return;
      const distance = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
      touchStart.current = null;
      if (Math.abs(distance) > 45) {
        ignoreNextClick.current = true;
        if (clickGuardTimer.current) clearTimeout(clickGuardTimer.current);
        clickGuardTimer.current = setTimeout(() => { ignoreNextClick.current = false; }, 500);
        move(distance < 0 ? 1 : -1);
      }
    }}>
      {Array.from({ length: 7 }, (_, offset) => cursor + offset - 3).map((virtualIndex) => {
        const position = virtualIndex - cursor;
        const index = ((virtualIndex % products.length) + products.length) % products.length;
        const product = products[index];
        const isActive = position === 0;
        return <div className={`ep-carousel-card ep-carousel-slot-${position < 0 ? `m${-position}` : `p${position}`} ${isActive ? "is-active" : ""}`} key={virtualIndex} aria-hidden={Math.abs(position) > 1}>
          <Link href={`/products/${product.slug}`} prefetch className="ep-carousel-card-hit" tabIndex={Math.abs(position) > 1 ? -1 : 0} aria-label={isActive ? `View ${product.title} product page` : `Show ${product.title}`} onClick={(event) => {
            if (ignoreNextClick.current) { event.preventDefault(); return; }
            if (!isActive) { event.preventDefault(); select(index); }
          }}>
          <ViewTransition name={isActive ? `product-photo-${product.slug}` : `carousel-photo-${virtualIndex < 0 ? `m${-virtualIndex}` : `p${virtualIndex}`}`} share="product-morph" default="none">
            <div className="ep-carousel-image"><Image src={productImages[index]} alt={product.images[0].alt} fill sizes="(max-width: 600px) 82vw, 38vw" loading={virtualIndex === 0 ? "eager" : "lazy"} /></div>
          </ViewTransition>
          <span className="ep-carousel-shade" aria-hidden="true" />
          <span className="ep-carousel-card-content">
            <span className="ep-carousel-card-number">0{index + 1} / 0{products.length} <span>{product.eyebrow}</span></span>
            <strong>{product.title}</strong>
            <span className="ep-carousel-card-summary" aria-hidden={!isActive}>{product.summary}</span>
            <span className="ep-carousel-card-action" aria-hidden={!isActive}>View product <Eye size={18} strokeWidth={1.8} aria-hidden="true" /></span>
          </span>
          </Link>
        </div>;
      })}
    </div>

    <div className="ep-carousel-controls">
      <button type="button" className="ep-carousel-control" onClick={() => move(-1)} aria-label="Previous product"><ChevronLeft size={23} strokeWidth={1.8} aria-hidden="true" /></button>
      <div className="ep-carousel-pagination" aria-label={`Product ${active + 1} of ${products.length}`}>
        <span className="ep-carousel-count">0{active + 1} <span>/ 0{products.length}</span></span>
        <div className="ep-carousel-dots">{products.map((product, index) => <button type="button" key={product.slug} className={index === active ? "is-active" : ""} onClick={() => select(index)} aria-label={`Show ${product.title}`} aria-current={index === active ? "true" : undefined} />)}</div>
      </div>
      <button type="button" className="ep-carousel-control" onClick={() => move(1)} aria-label="Next product"><ChevronRight size={23} strokeWidth={1.8} aria-hidden="true" /></button>
    </div>
    <p className="ep-carousel-announcement" aria-live="polite">{products[active].title}, product {active + 1} of {products.length}</p>
  </section>;
}
