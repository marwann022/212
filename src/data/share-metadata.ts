import { localPath, type Locale } from "@/lib/locale";
import type { Metadata } from "next";

const siteName = "212°F Franchise Egypt";
const shareImage = {
  url: "/images/brand/share-card.png",
  width: 1200,
  height: 630,
  alt: "212°F Franchise Egypt — a partner for market entry",
  type: "image/png",
};

// Use the public domain for canonical and alternate URLs unless a deployment overrides it.
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.212franchise.com",
);

export function shareMetadata(title: string, description: string, path = "/", locale: Locale = "en"): Metadata {
  const ar = locale === "ar";
  const canonical = localPath(path, locale);
  return {
    title,
    description,
    alternates: { canonical, languages: { en: path, ar: localPath(path, "ar"), "x-default": path } },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: ar ? "212°F فرانشايز إيجيبت" : siteName,
      type: "website",
      locale: ar ? "ar_EG" : "en_US",
      images: [ar ? { ...shareImage, alt: "212°F فرانشايز إيجيبت، شريكك لدخول الأسواق" } : shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}
