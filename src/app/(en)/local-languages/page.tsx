import type { Metadata } from "next";
import { LanguagesForm } from "@/components/languages/LanguagesForm";

const TITLE = "Sell your machines in the language your customers speak.";
const DESCRIPTION = "We help companies expanding in Africa explain and sell their machines in local languages.";

// 31 Dec 2026: reached by direct link only. Not in the menu, the footer or the sitemap, and not indexed.
export const metadata: Metadata = {
  title: "Local languages",
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  alternates: { canonical: "/local-languages" },
  openGraph: { url: "/local-languages", title: TITLE, description: DESCRIPTION, images: [{ url: "/og/kuchimoto-firm.jpg", width: 1200, height: 630 }] },
};

export default function LocalLanguagesPage() {
  return (
    <section className="container-k pt-28 pb-24 sm:pt-44 sm:pb-36" aria-labelledby="languages-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h1 id="languages-title" className="display display-xl max-w-[13em]">
            {TITLE}
          </h1>
          <p className="mt-8 max-w-[34ch] text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.45]">
            Good machines don&rsquo;t sell when customers can&rsquo;t understand them.
          </p>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-ink-2">{DESCRIPTION}</p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <LanguagesForm />
        </div>
      </div>
    </section>
  );
}
