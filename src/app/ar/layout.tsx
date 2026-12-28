import { SiteDocument, siteMetadata } from "@/app/SiteDocument";

export const metadata = siteMetadata("ar");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="ar">{children}</SiteDocument>;
}
