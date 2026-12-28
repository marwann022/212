import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteLoader } from "@/components/layout/SiteLoader";
import { shareMetadata, siteUrl } from "@/data/share-metadata";
import { SiteContext } from "@/components/layout/Locale";
import { productsFor } from "@/data/localized-products";
import type { Locale } from "@/lib/locale";
import "@/app/globals.css";
import "@/app/languages.css";

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  adjustFontFallback: false,
  weight: "300 800",
  variable: "--font-jakarta",
  display: "swap",
});

// The language switch also needs Arabic on English pages.
const alexandria = localFont({
  src: "./fonts/alexandria.woff2",
  adjustFontFallback: false,
  weight: "100 900",
  variable: "--font-arabic",
  display: "swap",
  declarations: [
    { prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+0870-08FF, U+200C-200E, U+FB50-FDFF, U+FE70-FEFF" },
  ],
});

export function siteMetadata(locale: Locale): Metadata {
  const ar = locale === "ar";
  return {
    metadataBase: siteUrl,
    applicationName: ar ? "212°F فرانشايز إيجيبت" : "212°F Franchise Egypt",
    ...shareMetadata(
      ar ? "212°F فرانشايز إيجيبت | الدرجة الإضافية" : "212°F Franchise Egypt | The Extra Degree",
      ar ? "نربط المصنّعين وأصحاب المنتجات والمبتكرين بالأسواق المناسبة في الخليج وشمال أفريقيا." : "We connect manufacturers, product owners, and innovators with the right markets across the Gulf Region and North Africa.",
      "/", locale,
    ),
    icons: {
      icon: "/images/brand/official-icon.png",
      apple: "/images/brand/official-icon.png",
    },
    other: {
      "facebook-domain-verification": "r803rvgtoimpdah9c9psaqpvi5yu3z",
    },
  };
}

export function SiteDocument({ children, locale }: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const products = productsFor(locale).map(({ slug, title, shortTitle, tabLabel, eyebrow, summary, cardSummary, briefPlaceholder, images }) => ({
    slug, title, shortTitle, tabLabel, eyebrow, summary, cardSummary, briefPlaceholder, cover: images[0],
  }));
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${plusJakartaSans.variable} ${alexandria.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("212-intro-loader-v3")==="1"||(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)){document.documentElement.dataset.introSeen="1";}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <SiteContext value={{ locale, products }}>
          <SiteLoader />
          {children}
        </SiteContext>
      </body>
    </html>
  );
}
