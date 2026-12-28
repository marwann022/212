import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/layout/LanguageContext";
import { SiteLoader } from "@/components/layout/SiteLoader";
import { shareMetadata, siteUrl } from "@/data/share-metadata";
import "./globals.css";
import "./rtl.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "212°F Franchise Egypt",
  ...shareMetadata(
    "212°F Franchise Egypt | The Extra Degree",
    "We connect manufacturers, product owners, and innovators with the right markets across the Gulf Region and North Africa.",
  ),
  icons: {
    icon: "/images/brand/official-icon.png",
    apple: "/images/brand/official-icon.png",
  },
  other: {
    "facebook-domain-verification": "r803rvgtoimpdah9c9psaqpvi5yu3z",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${plusJakartaSans.variable} ${ibmPlexArabic.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var l=localStorage.getItem("212-lang");if(l==="ar"){document.documentElement.lang="ar";document.documentElement.dir="rtl";document.documentElement.dataset.lang="ar";}if(sessionStorage.getItem("212-intro-loader-v3")==="1"||(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)){document.documentElement.dataset.introSeen="1";}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          <SiteLoader />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
