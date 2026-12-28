"use client";

import { Link, useSite } from "@/components/layout/Locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

interface AdjacentProduct {
  slug: string;
  title: string;
}

export function ProductEdgeNav({ previous, next }: { previous: AdjacentProduct; next: AdjacentProduct }) {
  const { ar } = useSite();
  const [galleryInView, setGalleryInView] = useState(false);

  useEffect(() => {
    const gallery = document.getElementById("product-gallery");
    if (!gallery || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setGalleryInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.12 },
    );
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`ep-detail-edge-nav${galleryInView ? " is-hidden" : ""}`}
      aria-label={ar ? "تصفّح المنتج السابق والتالي" : "Explore adjacent products"}
      aria-hidden={galleryInView || undefined}
      inert={galleryInView}
    >
      <Link
        className="ep-detail-edge-link is-previous"
        href={`/products/${previous.slug}`}
        tabIndex={galleryInView ? -1 : 0}
        aria-label={ar ? `المنتج السابق، ${previous.title}` : `Previous product: ${previous.title}`}
      >
        <ChevronLeft size={21} aria-hidden="true" />
        <span>
          <small>{ar ? "المنتج السابق" : "Previous product"}</small>
          <strong>{previous.title}</strong>
        </span>
      </Link>
      <Link
        className="ep-detail-edge-link is-next"
        href={`/products/${next.slug}`}
        tabIndex={galleryInView ? -1 : 0}
        aria-label={ar ? `المنتج التالي، ${next.title}` : `Next product: ${next.title}`}
      >
        <span>
          <small>{ar ? "المنتج التالي" : "Next product"}</small>
          <strong>{next.title}</strong>
        </span>
        <ChevronRight size={21} aria-hidden="true" />
      </Link>
    </nav>
  );
}
