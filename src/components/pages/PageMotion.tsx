"use client";

import { useEffect, useRef } from "react";

export function PageMotion({ children, className }: { children: React.ReactNode; className: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches || !("IntersectionObserver" in window)) return;
    const targets = Array.from(element.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("ep-visible"); observer.unobserve(entry.target); }
    }, { threshold: 0.01, rootMargin: "0px 0px 0px 0px" });
    for (const target of targets) {
      if (target.getBoundingClientRect().top > window.innerHeight - 20) {
        target.classList.add("ep-reveal-ready");
        observer.observe(target);
      }
    }
    return () => observer.disconnect();
  }, []);
  return <div ref={root} className={className}>{children}</div>;
}
