import type { Metadata } from "next";
import { Investors } from "@/components/investors/Investors";
import { INVESTORS } from "@/data/investors";

export const metadata: Metadata = {
  title: "Investors",
  description: INVESTORS.en.description,
  alternates: { canonical: "/investors", languages: { en: "/investors", ja: "/ja/investors", "x-default": "/investors" } },
  openGraph: { url: "/investors", title: "Investors · Kuchimoto", description: INVESTORS.en.description, images: [{ url: "/og/kuchimoto-firm.jpg", width: 1200, height: 630 }] },
};

export default function InvestorsPage() {
  return <Investors />;
}
