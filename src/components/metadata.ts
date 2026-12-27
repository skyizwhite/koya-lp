import type { Metadata } from "next";
import { content, type Locale } from "@/content";

export function landingMetadata(locale: Locale): Metadata {
  const { title, description } = content[locale].meta;
  const url = locale === "en" ? "/" : "/ja";
  const images = [{ url: `/og-${locale}.png`, width: 1200, height: 630, alt: "" }];
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://koya.skyizwhite.dev"),
    title,
    description,
    alternates: { canonical: url, languages: { en: "/", ja: "/ja", "x-default": "/" } },
    openGraph: { type: "website", siteName: "koya", title, description, url, locale: locale === "en" ? "en_US" : "ja_JP", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
