import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/ui/Icons";
import { PillLink } from "@/components/ui/PillLink";
import { JA_PROJECTS, JA_WORK } from "@/data/ja";
import { getProject, PROJECTS } from "@/data/projects";
import { alternates } from "@/lib/i18n";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ja/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  const ja = JA_PROJECTS[slug];
  if (!project || !ja) return {};
  return {
    title: project.direction ? `${project.name}｜レベル${project.direction.level}を目指す事業` : project.name,
    description: ja.summary,
    alternates: alternates(`/work/${slug}`, "ja"),
    openGraph: { url: `/ja/work/${slug}`, title: `${project.name} · Kuchimoto`, images: [{ url: project.og, width: 1200, height: 630 }] },
  };
}

/** One venture in Japanese: the level it pursues (an ambition), its mission, the live site, and the English page for verified results. */
export default async function JaProjectPage({ params }: PageProps<"/ja/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  const ja = JA_PROJECTS[slug];
  if (!project || !ja) notFound();
  return (
    <article className="container-k pt-32 pb-24 sm:pt-44 sm:pb-36" aria-labelledby="project-title">
      <nav aria-label="パンくずリスト" className="mono flex items-center gap-2 text-ink-2">
        <Link href="/ja/work" className="hover:text-ink">
          {JA_WORK.title}
        </Link>
        <span aria-hidden="true">/</span>
        <span>{project.index}</span>
      </nav>
      <h1 id="project-title" className="display mt-6 text-[clamp(3rem,9vw,8rem)]" lang="en">
        {project.name}
      </h1>
      {project.direction && <p className="mono mt-6 text-vermilion">レベル{project.direction.level}・目標</p>}
      <p className="mono mt-3 text-ink-2">{ja.category.join(" · ")}</p>
      <div className="relative mt-12 aspect-[4/5] overflow-hidden rounded-[var(--radius-stage)] sm:aspect-[16/8]" style={{ backgroundColor: project.image.tone }}>
        <Image src={project.image.src} alt={`${project.name}`} fill priority quality={80} sizes="100vw" className="object-cover" />
      </div>
      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mono text-ink-2">{JA_WORK.missionLabel}</p>
          <p className="mt-4 text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.75]">{ja.summary}</p>
          {ja.pursue && <p className="mt-6 text-lg leading-[1.8]">{ja.pursue}</p>}
          {ja.bound && <p className="mt-4 leading-[1.8] text-ink-2">{ja.bound}</p>}
        </div>
        <div className="flex flex-col gap-4 lg:col-span-4 lg:col-start-9 lg:items-end">
          <PillLink href={project.url} tone="dark" external>
            {JA_WORK.live}: {project.domain}
          </PillLink>
          <Link href={`/work/${project.slug}`} hrefLang="en" className="mono-12 inline-flex items-center gap-2 text-ink">
            {JA_WORK.caseStudy}
            <Arrow className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <div className="mt-20 border-t border-hairline-strong pt-10">
        <Link href="/ja/work" className="mono-12 inline-flex items-center gap-2 text-ink">
          {JA_WORK.back}
          <Arrow className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
