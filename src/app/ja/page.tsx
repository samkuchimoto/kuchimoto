import type { Metadata } from "next";
import { Consulting } from "@/components/home/Consulting";
import { DarkBand } from "@/components/home/DarkBand";
import { Engagement } from "@/components/home/Engagement";
import { Hero } from "@/components/home/Hero";
import { News } from "@/components/home/News";
import { Philosophy } from "@/components/home/Philosophy";
import { Reel } from "@/components/home/Reel";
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

/** The Japanese home page: the same sections as the English one, in Japanese. */
export default function JaHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
      <Hero lang="ja" />
      <Wedge lang="ja" />
      <News lang="ja" />
      <Consulting lang="ja" />
      <Philosophy lang="ja" />
      <Reel />
      <SelectedWork lang="ja" />
      <Engagement lang="ja" />
      <DarkBand lang="ja" />
    </>
  );
}
