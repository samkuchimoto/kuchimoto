import type { Metadata } from "next";
import { DarkBand } from "@/components/home/DarkBand";
import { HomeHero } from "@/components/home/HomeHero";
import { Commitments, KeyFigures, NewsBar, Practices } from "@/components/home/Institution";
import { News } from "@/components/home/News";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Wedge } from "@/components/home/Wedge";
import { JA_SITE } from "@/data/ja";
import { SITE } from "@/data/site";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: JA_SITE.title },
  description: JA_SITE.description,
  alternates: alternates("/", "ja"),
};

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.legalName,
  alternateName: "Kuchimoto",
  url: `${SITE.url}/ja`,
  email: SITE.email,
  logo: `${SITE.url}/icon.svg`,
  description: JA_SITE.description,
  inLanguage: "ja",
  address: { "@type": "PostalAddress", streetAddress: SITE.address[0], addressLocality: "Sheridan", addressRegion: "WY", postalCode: "82801", addressCountry: "US" },
};

/** The Japanese home page: the same sections as the English one, in Japanese (3 Dec 2026, institutional). */
export default function JaHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
      <HomeHero lang="ja" />
      <NewsBar lang="ja" />
      <KeyFigures lang="ja" />
      <Practices lang="ja" />
      <Wedge lang="ja" />
      <Commitments lang="ja" />
      <SelectedWork lang="ja" />
      <News lang="ja" />
      <DarkBand lang="ja" />
    </>
  );
}
