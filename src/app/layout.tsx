import type { Metadata } from "next";
import { shareMetadata, siteUrl } from "@/data/share-metadata";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "212°F Franchise Egypt",
  ...shareMetadata(
    "212°F Franchise Egypt | The Extra Degree",
    "We connect manufacturers, product owners, and innovators with the right markets across the Gulf Region and North Africa.",
  ),
  icons: {
    icon: "/images/brand/favicon-212.png",
    apple: "/images/brand/apple-icon-212.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
