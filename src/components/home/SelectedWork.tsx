import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { DIRECTION } from "@/data/direction";
import { JA_WORK } from "@/data/ja";
import { PROJECTS, WORK_COUNT } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

/** The portfolio (8 Dec 2026): the four ventures in the founder's order, each with the level it pursues and its mission. */

export function SelectedWork({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const [flagship, ...rest] = PROJECTS;
  return (
    <section className="defer-render container-k pt-24 pb-10 sm:pt-36" aria-labelledby="work-title">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="work-title" className="display display-lg lg:col-span-8">
          {ja ? JA_WORK.title : "Portfolio"}
        </h2>
        <div className="flex flex-col gap-5 lg:col-span-4 lg:items-end lg:text-right">
          <p className="max-w-[42ch] leading-relaxed text-ink-2">{DIRECTION[lang].connected}</p>
          <Link href={ja ? "/ja/work" : "/work"} className="group inline-flex items-center gap-2 text-2xl font-medium tracking-[-0.03em]">
            {ja ? JA_WORK.all : "PORTFOLIO"} <span className="text-ink-2">{WORK_COUNT}</span>
            <Arrow dir="se" className="h-6 w-6 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
          </Link>
        </div>
      </div>

      <Reveal className="mt-14 sm:mt-20">
        <ProjectCard project={flagship} feature lang={lang} />
      </Reveal>

      <div className="mt-20 grid gap-x-5 gap-y-20 sm:mt-28 md:grid-cols-2 lg:gap-x-6 lg:gap-y-28">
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
            <ProjectCard project={project} lang={lang} />
          </Reveal>
        ))}
      </div>
      <p className="mono mt-16 max-w-[80ch] text-ink-2 sm:mt-24">{DIRECTION[lang].transferShown}</p>
    </section>
  );
}
