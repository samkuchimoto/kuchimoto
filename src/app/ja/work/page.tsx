import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { DIRECTION } from "@/data/direction";
import { JA_WORK } from "@/data/ja";
import { PROJECTS, WORK_COUNT } from "@/data/projects";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "ポートフォリオ",
  description: JA_WORK.pageLead,
  alternates: alternates("/work", "ja"),
};

/** The portfolio in Japanese (8 Dec 2026): one card per venture, its level as an ambition and its mission. */
export default function JaWorkPage() {
  const [flagship, ...rest] = PROJECTS;
  return (
    <section className="container-k pt-32 pb-24 sm:pt-44 sm:pb-36" aria-labelledby="work-title">
      <p className="mono text-ink-2">KUCHIMOTO · PORTFOLIO {WORK_COUNT}</p>
      <h1 id="work-title" className="display display-page mt-6">
        {JA_WORK.title}
      </h1>
      <p className="mt-10 max-w-[60ch] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.7]">{JA_WORK.pageLead}</p>
      <p className="mono mt-4 max-w-[70ch] leading-relaxed text-ink-2">{DIRECTION.ja.levelsNote}</p>
      <Reveal className="mt-16 sm:mt-24">
        <ProjectCard project={flagship} feature priority lang="ja" />
      </Reveal>
      <div className="mt-20 grid gap-x-5 gap-y-20 sm:mt-28 md:grid-cols-2 lg:gap-x-6">
        {rest.map((project, i) => (
          <Reveal
            key={project.slug}
            delay={(i % 2) * 0.08}
            className={
              rest.length % 2 === 1 && i === rest.length - 1
              ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.625rem)] lg:w-[calc(50%-0.75rem)]"
              : i % 2 === 1
                ? "md:mt-24"
                : undefined
            }
          >
            <ProjectCard project={project} lang="ja" />
          </Reveal>
        ))}
      </div>
      <p className="mono mt-16 max-w-[80ch] leading-relaxed text-ink-2">
        {DIRECTION.ja.connected}
        {DIRECTION.ja.transferShown}
      </p>
    </section>
  );
}
