"use client";

import NextLink from "next/link";
import { createContext, useContext, type ComponentProps } from "react";
import { localPath, type Locale } from "@/lib/locale";
import type { Sector } from "@/data/site-content";

type ProductSummary = Pick<Sector, "slug" | "title" | "shortTitle" | "tabLabel" | "eyebrow" | "summary" | "cardSummary" | "briefPlaceholder"> & {
  cover: Sector["images"][number];
};

export const SiteContext = createContext<{ locale: Locale; products: ProductSummary[] } | null>(null);

export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("Missing site context");
  return { ...site, ar: site.locale === "ar" };
}

export function Link({ href, ...props }: ComponentProps<typeof NextLink> & { href: string }) {
  const { locale } = useSite();
  return <NextLink {...props} href={localPath(href, locale)} />;
}
