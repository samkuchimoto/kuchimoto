import { DarkBand } from "@/components/home/DarkBand";
import { HomeHero } from "@/components/home/HomeHero";
import { Commitments, KeyFigures, NewsBar, Practices } from "@/components/home/Institution";
import { News } from "@/components/home/News";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Wedge } from "@/components/home/Wedge";
import { SITE } from "@/data/site";

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.legalName,
  alternateName: "Kuchimoto",
  url: SITE.url,
  email: SITE.email,
  logo: `${SITE.url}/icon.svg`,
  description: SITE.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address[0],
    addressLocality: "Sheridan",
    addressRegion: "WY",
    postalCode: "82801",
    addressCountry: "US",
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
      <HomeHero />
      <NewsBar />
      <KeyFigures />
      <Practices />
      <Wedge />
      <Commitments />
      <SelectedWork />
      <News />
      <DarkBand />
    </>
  );
}
