import { SiteDocument, siteMetadata } from "@/app/SiteDocument";
import { IBM_Plex_Sans_Arabic } from "next/font/google";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata = siteMetadata("ar");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="ar" font={arabic.variable}>{children}</SiteDocument>;
}
