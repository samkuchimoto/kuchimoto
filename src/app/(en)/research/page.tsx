import type { Metadata } from "next";
import { Research } from "@/components/research/Research";
import { RESEARCH } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description: `Kuchimoto Research, Practice I. ${RESEARCH.en.lead} Every test written before it runs, failures kept on the record.`,
  alternates: { canonical: "/research", languages: { en: "/research", ja: "/ja/research", "x-default": "/research" } },
  openGraph: { url: "/research", title: "Research · Kuchimoto", images: [{ url: "/og/manakael.jpg", width: 1200, height: 630 }] },
};

export default function ResearchPage() {
  return <Research />;
}
