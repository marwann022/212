"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { products } from "@/data/products";

const links = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const desktopProducts = useRef<HTMLDivElement>(null);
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
    const closeOnResize = () => {
      if (desktop.matches) {
        setOpen(false);
        setProductsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };

    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnResize);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = overflow;
      desktop.removeEventListener("change", closeOnResize);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  useEffect(() => {
    if (!productsOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (window.matchMedia("(min-width: 1001px)").matches && !desktopProducts.current?.contains(event.target as Node)) setProductsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProductsOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [productsOpen]);

  const hasDarkHero = pathname === "/" || pathname === "/about-us";
  const overHero = hasDarkHero && !scrolled && !open && !productsOpen;

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${overHero ? "is-over-hero" : ""}`}>
      <div className="site-header-inner">
        <Link href="/" className="brand-mark" aria-label="212°F Franchise Egypt home" onClick={closeMenu}>
          <Image src="/images/brand/212-logo.png" alt="212°F Franchise Egypt" width={2048} height={1443} priority />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setProductsOpen(false)}>{link.label}</Link>
          ))}
          <div className={`nav-products ${inProducts ? "is-active" : ""}`} ref={desktopProducts}>
            <Link href="/products" aria-current={pathname === "/products" ? "page" : undefined} onClick={() => setProductsOpen(false)}>Products</Link>
            <button type="button" aria-label={productsOpen ? "Hide product pages" : "Show product pages"} aria-expanded={productsOpen} aria-controls="desktop-products-menu" onClick={() => setProductsOpen((value) => !value)}><ChevronDown size={17} strokeWidth={2} aria-hidden="true" /></button>
            <div id="desktop-products-menu" className={`nav-products-menu ${productsOpen ? "is-open" : ""}`} inert={!productsOpen}>
              <p>Explore the product areas</p>
              {products.map((product, index) => <Link key={product.slug} href={`/products/${product.slug}`} aria-current={pathname === `/products/${product.slug}` ? "page" : undefined} onClick={() => setProductsOpen(false)}><span>0{index + 1}</span>{product.title}</Link>)}
            </div>
          </div>
        </nav>

        <Link className="nav-cta" href="/contactus" aria-current={pathname === "/contactus" ? "page" : undefined} onClick={() => setProductsOpen(false)}>
          Contact Us <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
        </Link>

        <button
          ref={toggle}
          className={`menu-trigger ${open ? "is-open" : ""}`}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => { setOpen((value) => !value); setProductsOpen(false); }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-panel ${open ? "is-open" : ""}`} inert={!open}>
        <p>FRANCHISE EGYPT</p>
        <nav aria-label="Mobile navigation">
          {links.map((link, index) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={closeMenu}>
              <span>0{index + 1}</span>{link.label}
            </Link>
          ))}
          <div className={`mobile-products ${inProducts ? "is-active" : ""}`}>
            <div className="mobile-products-row"><Link href="/products" aria-current={pathname === "/products" ? "page" : undefined} onClick={closeMenu}><span>03</span>Products</Link><button type="button" aria-label={productsOpen ? "Hide product pages" : "Show product pages"} aria-expanded={productsOpen} aria-controls="mobile-products-menu" onClick={() => setProductsOpen((value) => !value)}><ChevronDown size={22} aria-hidden="true" /></button></div>
            <div id="mobile-products-menu" className={`mobile-products-menu ${productsOpen ? "is-open" : ""}`} inert={!productsOpen}>{products.map((product, index) => <Link key={product.slug} href={`/products/${product.slug}`} aria-current={pathname === `/products/${product.slug}` ? "page" : undefined} onClick={closeMenu}><span>0{index + 1}</span>{product.title}</Link>)}</div>
          </div>
          <Link href="/contactus" aria-current={pathname === "/contactus" ? "page" : undefined} onClick={closeMenu}><span aria-hidden="true"><MessageCircle size={18} strokeWidth={1.8} /></span>Contact Us</Link>
        </nav>
      </div>
    </header>
  );
}
