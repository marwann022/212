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
  const [hideEdges, setHideEdges] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setHideEdges(visible.size > 0);
    });
    document.querySelectorAll("#product-gallery, #related-products").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [previous.slug, next.slug]);

  return (
    <nav
      className={`ep-detail-edge-nav${hideEdges ? " is-hidden" : ""}`}
      aria-label={ar ? "تصفّح المنتج السابق والتالي" : "Explore adjacent products"}
      aria-hidden={hideEdges || undefined}
      inert={hideEdges}
    >
      <Link
        className="ep-detail-edge-link is-previous"
        href={`/products/${previous.slug}`}
        tabIndex={hideEdges ? -1 : 0}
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
        tabIndex={hideEdges ? -1 : 0}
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
