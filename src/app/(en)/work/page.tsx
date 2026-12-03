import type { Metadata } from "next";
import { Engagement } from "@/components/home/Engagement";
import { Arrow } from "@/components/ui/Icons";
import { WorkIndex } from "@/components/work/WorkIndex";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Six live production platforms engineered and operated by Kuchimoto LLC: physics engines, global service platforms, B2B recruiting, civic commerce, luxury commerce and a mobile app.",
  alternates: { canonical: "/work", languages: { en: "/work", ja: "/ja/work", "x-default": "/work" } },
  openGraph: { url: "/work", title: "Work · Kuchimoto", images: [{ url: "/og/kuchimoto-crafted.jpg", width: 1200, height: 630 }] },
};

export default function WorkPage() {
  return (
    <>
      <section className="container-k pt-32 sm:pt-44" aria-labelledby="work-page-title">
        <div className="flex items-start justify-between gap-6">
          <h1 id="work-page-title" className="display display-page">
            WORK
          </h1>
          <div className="flex flex-col items-end gap-4 pt-[1vw]">
            <span className="display text-[clamp(1.6rem,3vw,2.6rem)] leading-none text-ink-2 tabular-nums">
              {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <Arrow dir="se" className="h-7 w-7 text-ink-2" strokeWidth={1.2} />
          </div>
        </div>
        <p className="mono mt-10 max-w-[56ch] text-ink-2">
          Six live production platforms engineered and operated by Kuchimoto LLC. Every one runs on its own domain,
          on code we wrote.
        </p>
      </section>
      <section className="container-k pt-16 pb-10" aria-labelledby="all-projects">
        <h2 id="all-projects" className="sr-only">
          All projects
        </h2>
        <WorkIndex />
      </section>
      <Engagement />
    </>
  );
}
