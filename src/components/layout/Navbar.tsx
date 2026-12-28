"use client";

import Image from "next/image";
import { Link, useSite } from "@/components/layout/Locale";
import { ChevronDown, Globe, Menu, MessageCircle, X } from "lucide-react";
import { basePath, localPath } from "@/lib/locale";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home", arabic: "الرئيسية" },
  { href: "/about-us", label: "About Us", arabic: "من نحن" },
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Navbar() {
  const { ar, products } = useSite();
  const pathname = basePath(usePathname());
  const otherLocale = ar ? "en" : "ar";
  const alternate = localPath(pathname, otherLocale);
  const languageLink = useRef<HTMLAnchorElement>(null);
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
        const focusables = [languageLink.current, toggle.current, ...panelFocusable]
          .filter((el): el is HTMLElement => el !== null);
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

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? "is-scrolled" : ""} ${overHero ? "is-over-hero" : ""}`}>
      <div className="site-header-inner">
        <Link href="/" className="brand-mark" aria-label={ar ? "الصفحة الرئيسية لشركة 212°F فرانشايز إيجيبت" : "212°F Franchise Egypt home"} onClick={closeMenu}>
          <Image src="/images/brand/212-logo.png" alt={ar ? "212°F فرانشايز إيجيبت" : "212°F Franchise Egypt"} width={2048} height={1443} priority />
        </Link>

        <nav className="desktop-nav" aria-label={ar ? "التنقل الرئيسي" : "Primary navigation"}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setProductsOpen(false)}>{ar ? link.arabic : link.label}</Link>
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
            <Link href="/products" aria-current={pathname === "/products" ? "page" : undefined} onClick={() => setProductsOpen(false)}>{ar ? "المنتجات" : "Products"}</Link>
            <button
              ref={desktopProductsBtn}
              type="button"
              aria-label={productsOpen ? (ar ? "إخفاء صفحات المنتجات" : "Hide product pages") : (ar ? "عرض صفحات المنتجات" : "Show product pages")}
              aria-expanded={productsOpen}
              aria-controls="desktop-products-menu"
              onClick={() => setProductsOpen((value) => !value)}
            >
              <ChevronDown size={17} strokeWidth={2} aria-hidden="true" />
            </button>
            <div id="desktop-products-menu" className={`nav-products-menu ${productsOpen ? "is-open" : ""}`} inert={!productsOpen}>
              <p>{ar ? "استكشف مجالات المنتجات" : "Explore the product areas"}</p>
              {products.map((product, index) => <Link key={product.slug} href={`/products/${product.slug}`} aria-current={pathname === `/products/${product.slug}` ? "page" : undefined} onClick={() => setProductsOpen(false)}><span>0{index + 1}</span>{product.title}</Link>)}
            </div>
          </div>
        </nav>

        <div className="header-actions">
          <a
            className="language-switch"
            ref={languageLink}
            href={alternate}
            hrefLang={otherLocale}
            lang={otherLocale}
            dir={ar ? "ltr" : "rtl"}
            onClick={(event) => {
              const url = new URL(alternate, window.location.origin);
              url.search = window.location.search;
              url.hash = window.location.hash;
              if (pathname === "/products") {
                const current = document.querySelector<HTMLAnchorElement>(".ep-carousel-card.is-active a");
                const slug = current?.pathname.split("/").pop();
                if (slug) url.searchParams.set("product", slug);
              }
              event.currentTarget.href = url.href;
            }}
          >
            <Globe size={18} strokeWidth={1.7} aria-hidden="true" />
            <span>{ar ? "English" : "العربية"}</span>
          </a>
          <Link className="nav-cta" href="/contactus" aria-current={pathname === "/contactus" ? "page" : undefined} onClick={() => setProductsOpen(false)}>
            {ar ? "تواصل معنا" : "Contact Us"} <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>

        <button
          ref={toggle}
          className={`menu-trigger ${open ? "is-open" : ""}`}
          type="button"
          aria-label={open ? (ar ? "إغلاق القائمة" : "Close menu") : (ar ? "فتح القائمة" : "Open menu")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => { setOpen((value) => !value); setProductsOpen(false); }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <div ref={mobilePanel} id="mobile-menu" className={`mobile-panel ${open ? "is-open" : ""}`} inert={!open}>
        <p>{ar ? "فرانشايز إيجيبت" : "FRANCHISE EGYPT"}</p>
        <nav aria-label={ar ? "قائمة التنقل على الهاتف" : "Mobile navigation"}>
          {links.map((link, index) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={closeMenu}>
              <span>0{index + 1}</span>{ar ? link.arabic : link.label}
            </Link>
          ))}
          <div className={`mobile-products ${inProducts ? "is-active" : ""}`}>
            <div className="mobile-products-row">
              <Link href="/products" aria-current={pathname === "/products" ? "page" : undefined} onClick={closeMenu}><span className="tabular-nums">03</span>{ar ? "المنتجات" : "Products"}</Link>
              <button
                ref={mobileProductsBtn}
                type="button"
                aria-label={productsOpen ? (ar ? "إخفاء صفحات المنتجات" : "Hide product pages") : (ar ? "عرض صفحات المنتجات" : "Show product pages")}
                aria-expanded={productsOpen}
                aria-controls="mobile-products-menu"
                onClick={() => setProductsOpen((value) => !value)}
              >
                <ChevronDown size={22} aria-hidden="true" />
              </button>
            </div>
            <div id="mobile-products-menu" className={`mobile-products-menu ${productsOpen ? "is-open" : ""}`} inert={!productsOpen}>{products.map((product, index) => <Link key={product.slug} href={`/products/${product.slug}`} aria-current={pathname === `/products/${product.slug}` ? "page" : undefined} onClick={closeMenu}><span>0{index + 1}</span>{product.title}</Link>)}</div>
          </div>
          <Link href="/contactus" aria-current={pathname === "/contactus" ? "page" : undefined} onClick={closeMenu}><span aria-hidden="true"><MessageCircle size={18} strokeWidth={1.8} /></span>{ar ? "تواصل معنا" : "Contact Us"}</Link>
        </nav>
      </div>
    </header>
  );
}
