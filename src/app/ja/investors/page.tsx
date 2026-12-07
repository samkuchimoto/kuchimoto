import type { Metadata } from "next";
import { Investors } from "@/components/investors/Investors";
import { INVESTORS } from "@/data/investors";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "投資家の皆様へ",
  description: INVESTORS.ja.description,
  alternates: alternates("/investors", "ja"),
  openGraph: { url: "/ja/investors", description: INVESTORS.ja.description, images: [{ url: "/og/kuchimoto-firm-ja.jpg", width: 1200, height: 630 }] },
};

export default function JaInvestorsPage() {
  return <Investors lang="ja" />;
}
