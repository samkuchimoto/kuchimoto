import type { Metadata } from "next";
import { DarkBand } from "@/components/home/DarkBand";
import { HomeHero } from "@/components/home/HomeHero";
import { Commitments, Direction, KeyFigures, Practices } from "@/components/home/Institution";
import { News } from "@/components/home/News";
import { SelectedWork } from "@/components/home/SelectedWork";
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

/** The Japanese home page: the same sections as the English one, in Japanese (8 Dec 2026, the founder's directive). */
export default function JaHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
      <HomeHero lang="ja" />
      <Direction lang="ja" />
      <SelectedWork lang="ja" />
      <KeyFigures lang="ja" />
      <Practices lang="ja" />
      <Commitments lang="ja" />
      <News lang="ja" />
      <DarkBand lang="ja" />
    </>
  );
}
