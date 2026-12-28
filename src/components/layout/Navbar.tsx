"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Globe, Menu, MessageCircle, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/layout/LanguageContext";
import { products } from "@/data/products";

const links = [
  { href: "/", label: "Home", labelAr: "الرئيسية" },
  { href: "/about-us", label: "About Us", labelAr: "من نحن" },
];

const productTitlesAr: Record<string, string> = {
  "automation-robotics": "الأتمتة والروبوتات",
  "solar-energy": "الطاقة الشمسية",
  "prefabricated-steel-structure-units": "المباني المعدنية مسبقة التجهيز",
  "smart-home-device": "أنظمة المنزل الذكي",
  "floating-houses-and-marine-architecture": "المنازل العائمة والعمارة البحرية",
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Navbar() {
  const pathname = usePathname();
  const { isAr, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const desktopProducts = useRef<HTMLDivElement>(null);
  const desktopProductsBtn = useRef<HTMLButtonElement>(null);
  const mobileProductsBtn = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLDivElement>(null);
  const inProducts = pathname === "/products" || pathname.startsWith("/products/");
  const closeMenu = () => { setOpen(false); setProductsOpen(false); };

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 32);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1001px)");
    const overflow = document.body.style.overflow;

    // Make background landmarks inert while the mobile navigation drawer is open
    // without ever marking the header or an ancestor wrapper (e.g. <main> on Home) inert.
    const backgroundNodes: HTMLElement[] = [];
    let current: HTMLElement | null = headerRef.current;
    while (current && current !== document.body) {
      const parent: HTMLElement | null = current.parentElement;
      if (!parent) break;
      for (const sibling of Array.from(parent.children)) {
        if (sibling instanceof HTMLElement && sibling !== current) {
          backgroundNodes.push(sibling);
        }
      }
      current = parent;
    }
    const previousInert = backgroundNodes.map((node) => node.inert);
    backgroundNodes.forEach((node) => { node.inert = true; });

    const closeOnResize = () => {
      if (desktop.matches) {
        setOpen(false);
        setProductsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (productsOpen) {
          setProductsOpen(false);
          mobileProductsBtn.current?.focus();
          return;
        }
        setOpen(false);
        toggle.current?.focus();
        return;
      }

      if (event.key === "Tab" && mobilePanel.current) {
        const panelFocusable = Array.from(
          mobilePanel.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => !el.closest("[inert]") && el.offsetParent !== null);
        const focusables = toggle.current ? [toggle.current, ...panelFocusable] : panelFocusable;
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!activeEl || activeEl === first || !focusables.includes(activeEl)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!activeEl || activeEl === last || !focusables.includes(activeEl)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      backgroundNodes.forEach((node, index) => { node.inert = previousInert[index]; });
      desktop.removeEventListener("change", closeOnResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, productsOpen]);

  useEffect(() => {
    if (!productsOpen || open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (window.matchMedia("(min-width: 1001px)").matches && !desktopProducts.current?.contains(event.target as Node)) {
        setProductsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setProductsOpen(false);
        desktopProductsBtn.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [productsOpen, open]);

  const hasDarkHero = pathname === "/" || pathname === "/about-us";
  const overHero = hasDarkHero && !scrolled && !open && !productsOpen;
  const langToggleLabel = isAr ? "EN" : "عربي";
  const langToggleAria = isAr ? "Switch language to English" : "التبديل إلى اللغة العربية";

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? "is-scrolled" : ""} ${overHero ? "is-over-hero" : ""}`}>
      <div className="site-header-inner">
        <Link href="/" className="brand-mark" aria-label={isAr ? "212°F فرنشايز مصر - الرئيسية" : "212°F Franchise Egypt home"} onClick={closeMenu}>
          <Image src="/images/brand/212-logo.png" alt="212°F Franchise Egypt" width={2048} height={1443} priority />
        </Link>

        <nav className="desktop-nav" aria-label={isAr ? "التنقل الرئيسي" : "Primary navigation"}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setProductsOpen(false)}>
              {isAr ? link.labelAr : link.label}
            </Link>
          ))}
          <div
            className={`nav-products ${inProducts ? "is-active" : ""}`}
            ref={desktopProducts}
            onBlur={(event) => {
              if (!productsOpen || open) return;
              const nextTarget = event.relatedTarget as Node | null;
              if (!nextTarget || !desktopProducts.current?.contains(nextTarget)) {
                setProductsOpen(false);
              }
            }}
          >
            <Link href="/products" aria-current={pathname === "/products" ? "page" : undefined} onClick={() => setProductsOpen(false)}>
              {isAr ? "المنتجات" : "Products"}
            </Link>
            <button
              ref={desktopProductsBtn}
              type="button"
              aria-label={productsOpen ? (isAr ? "إخفاء صفحات المنتجات" : "Hide product pages") : (isAr ? "عرض صفحات المنتجات" : "Show product pages")}
              aria-expanded={productsOpen}
              aria-controls="desktop-products-menu"
              onClick={() => setProductsOpen((value) => !value)}
            >
              <ChevronDown size={17} strokeWidth={2} aria-hidden="true" />
            </button>
            <div id="desktop-products-menu" className={`nav-products-menu ${productsOpen ? "is-open" : ""}`} inert={!productsOpen}>
              <p>{isAr ? "تصفّح قطاعات المنتجات" : "Explore the product areas"}</p>
              {products.map((product, index) => (
                <Link key={product.slug} href={`/products/${product.slug}`} aria-current={pathname === `/products/${product.slug}` ? "page" : undefined} onClick={() => setProductsOpen(false)}>
                  <span className="tabular-nums">0{index + 1}</span>
                  {isAr ? (productTitlesAr[product.slug] ?? product.title) : product.title}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="nav-actions-right">
          <button
            type="button"
            className="lang-toggle"
            aria-label={langToggleAria}
            onClick={toggleLang}
          >
            <Globe size={14} strokeWidth={2} aria-hidden="true" />
            <span>{langToggleLabel}</span>
          </button>

          <Link className="nav-cta" href="/contactus" aria-current={pathname === "/contactus" ? "page" : undefined} onClick={() => setProductsOpen(false)}>
            {isAr ? "تواصل معنا" : "Contact Us"} <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
          </Link>

          <button
            ref={toggle}
            className={`menu-trigger ${open ? "is-open" : ""}`}
            type="button"
            aria-label={open ? (isAr ? "إغلاق القائمة" : "Close menu") : (isAr ? "فتح القائمة" : "Open menu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => { setOpen((value) => !value); setProductsOpen(false); }}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <div ref={mobilePanel} id="mobile-menu" className={`mobile-panel ${open ? "is-open" : ""}`} inert={!open}>
        <p>{isAr ? "فرنشايز مصر" : "FRANCHISE EGYPT"}</p>
        <nav aria-label={isAr ? "قائمة الموبايل" : "Mobile navigation"}>
          {links.map((link, index) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={closeMenu}>
              <span className="tabular-nums">0{index + 1}</span>{isAr ? link.labelAr : link.label}
            </Link>
          ))}
          <div className={`mobile-products ${inProducts ? "is-active" : ""}`}>
            <div className="mobile-products-row">
              <Link href="/products" aria-current={pathname === "/products" ? "page" : undefined} onClick={closeMenu}>
                <span className="tabular-nums">03</span>{isAr ? "المنتجات" : "Products"}
              </Link>
              <button
                ref={mobileProductsBtn}
                type="button"
                aria-label={productsOpen ? (isAr ? "إخفاء صفحات المنتجات" : "Hide product pages") : (isAr ? "عرض صفحات المنتجات" : "Show product pages")}
                aria-expanded={productsOpen}
                aria-controls="mobile-products-menu"
                onClick={() => setProductsOpen((value) => !value)}
              >
                <ChevronDown size={22} aria-hidden="true" />
              </button>
            </div>
            <div id="mobile-products-menu" className={`mobile-products-menu ${productsOpen ? "is-open" : ""}`} inert={!productsOpen}>
              {products.map((product, index) => (
                <Link key={product.slug} href={`/products/${product.slug}`} aria-current={pathname === `/products/${product.slug}` ? "page" : undefined} onClick={closeMenu}>
                  <span className="tabular-nums">0{index + 1}</span>
                  {isAr ? (productTitlesAr[product.slug] ?? product.title) : product.title}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/contactus" aria-current={pathname === "/contactus" ? "page" : undefined} onClick={closeMenu}>
            <span aria-hidden="true"><MessageCircle size={18} strokeWidth={1.8} /></span>
            {isAr ? "تواصل معنا" : "Contact Us"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
