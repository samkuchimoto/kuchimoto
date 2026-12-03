import type { Metadata } from "next";
import { Research } from "@/components/research/Research";
import { RESEARCH } from "@/data/research";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "研究",
  description: `${RESEARCH.ja.practice}。${RESEARCH.ja.lead}`,
  alternates: alternates("/research", "ja"),
  openGraph: { url: "/ja/research", images: [{ url: "/og/manakael.jpg", width: 1200, height: 630 }] },
};

export default function JaResearchPage() {
  return <Research lang="ja" />;
}
