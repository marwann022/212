import type { Metadata } from "next";

const siteName = "212°F Franchise Egypt";
const shareImage = {
  url: "/images/brand/share-card.png",
  width: 1200,
  height: 630,
  alt: "212°F Franchise Egypt — a partner for market entry",
  type: "image/png",
};

// Keep the public URL configurable when the custom domain is connected.
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://212-nine.vercel.app",
);

export function shareMetadata(title: string, description: string, path = "/"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      type: "website",
      locale: "en_US",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}
