import type { Metadata } from "next";
import { Arrow } from "@/components/ui/Icons";
import { WorkIndex } from "@/components/work/WorkIndex";
import { DIRECTION } from "@/data/direction";
import { PROJECTS } from "@/data/projects";

const LEAD = "Manakael, Goren Harvest and Ittsui Works pursue Level 5; Halo Happy Homes pursues Level 4. Each keeps its own mission.";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `${LEAD} ${DIRECTION.en.connected}`,
  alternates: { canonical: "/work", languages: { en: "/work", ja: "/ja/work", "x-default": "/work" } },
  openGraph: { url: "/work", title: "Portfolio · Kuchimoto", images: [{ url: "/og/kuchimoto-firm.jpg", width: 1200, height: 630 }] },
};

export default function WorkPage() {
  return (
    <>
      <section className="container-k pt-32 sm:pt-44" aria-labelledby="work-page-title">
        <div className="flex items-start justify-between gap-6">
          <h1 id="work-page-title" className="display display-page">
            PORTFOLIO
          </h1>
          <div className="flex flex-col items-end gap-4 pt-[1vw]">
            <span className="display text-[clamp(1.6rem,3vw,2.6rem)] leading-none text-ink-2 tabular-nums">
              {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <Arrow dir="se" className="h-7 w-7 text-ink-2" strokeWidth={1.2} />
          </div>
        </div>
        <p className="mt-10 max-w-[60ch] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.5]">{LEAD}</p>
        <p className="mono mt-4 max-w-[70ch] text-ink-2">{DIRECTION.en.levelsNote}</p>
      </section>
      <section className="container-k pt-16 pb-10" aria-labelledby="all-projects">
        <h2 id="all-projects" className="sr-only">
          All ventures
        </h2>
        <WorkIndex />
        <p className="mono mt-14 max-w-[80ch] text-ink-2">
          {DIRECTION.en.connected} {DIRECTION.en.transferShown}
        </p>
      </section>
    </>
  );
}
