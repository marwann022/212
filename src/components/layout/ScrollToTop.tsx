"use client";

import { useSite } from "@/components/layout/Locale";

import { House } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function ScrollToTop() {
  const { ar } = useSite();
  const [scrolledPast, setScrolledPast] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [progress, setProgress] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrolledPast(window.scrollY > 520);
      setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const footerBottom = document.querySelector(".footer-bottom");
    if (!footerBottom || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setFooterVisible(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 },
    );
    observer.observe(footerBottom);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const checkFocus = () => {
      const active = document.activeElement as HTMLElement | null;
      if (!active || active === buttonRef.current) {
        setInputFocused(false);
        return;
      }
      if (active.matches("input, textarea, select") || active.closest("form")) {
        setInputFocused(true);
        return;
      }
      const btnRect = buttonRef.current?.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      if (
        btnRect &&
        activeRect.width > 0 &&
        activeRect.height > 0 &&
        activeRect.right > btnRect.left &&
        activeRect.left < btnRect.right &&
        activeRect.bottom > btnRect.top &&
        activeRect.top < btnRect.bottom
      ) {
        setInputFocused(true);
        return;
      }
      setInputFocused(false);
    };

    document.addEventListener("focusin", checkFocus);
    document.addEventListener("focusout", checkFocus);
    return () => {
      document.removeEventListener("focusin", checkFocus);
      document.removeEventListener("focusout", checkFocus);
    };
  }, []);

  const visible = scrolledPast && !footerVisible && !inputFocused;

  return (
    <button
      ref={buttonRef}
      className={`scroll-top ${visible ? "is-visible" : ""}`}
      type="button"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label={ar ? "العودة إلى أعلى الصفحة" : "Scroll back to top"}
      onClick={() => window.scrollTo({ top: 0 })}
    >
      <svg viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="24" />
        <circle
          className="scroll-top-progress"
          cx="26"
          cy="26"
          r="24"
          style={{ strokeDashoffset: 151 - 151 * progress }}
        />
      </svg>
      <House size={17} strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
