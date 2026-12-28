import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SiteLoader } from "@/components/layout/SiteLoader";
import { shareMetadata, siteUrl } from "@/data/share-metadata";
import { SiteContext } from "@/components/layout/Locale";
import { productsFor } from "@/data/localized-products";
import type { Locale } from "@/lib/locale";
import "@/app/globals.css";
import "@/app/languages.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  // Arial in the automatic fallback would claim Arabic glyphs before IBM Plex.
  adjustFontFallback: false,
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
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

export function SiteDocument({ children, locale, font = "" }: {
  children: React.ReactNode;
  locale: Locale;
  font?: string;
}) {
  const products = productsFor(locale).map(({ slug, title, shortTitle, tabLabel, eyebrow, summary, cardSummary, briefPlaceholder, images }) => ({
    slug, title, shortTitle, tabLabel, eyebrow, summary, cardSummary, briefPlaceholder, cover: images[0],
  }));
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${plusJakartaSans.variable} ${font}`} suppressHydrationWarning>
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
