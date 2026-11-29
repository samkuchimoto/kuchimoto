import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

// English at the root, Japanese under /ja (29 Nov 2026). Each page that exists in both languages lists the other as an
// alternate (hreflang), which also covers the pages whose own metadata builds the canonical from a template.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-11-29");
  const pair = (path: string, priority: number): MetadataRoute.Sitemap => {
    const en = `${SITE.url}${path}`;
    const ja = `${SITE.url}/ja${path}`;
    const languages = { en, ja, "x-default": en };
    return [
      { url: en, lastModified: now, priority, alternates: { languages } },
      { url: ja, lastModified: now, priority: Math.max(priority - 0.1, 0.1), alternates: { languages } },
    ];
  };
  const both = ["", "/work", "/consulting", "/monographs", "/monographs/industrial-biochar", "/studio", "/contact", "/legal"].flatMap((p) =>
    pair(p, p === "" ? 1 : p === "/legal" ? 0.2 : 0.8),
  );
  const work = PROJECTS.flatMap((p) => pair(`/work/${p.slug}`, 0.7));
  const single = [
    { url: `${SITE.url}/lab`, lastModified: now, priority: 0.6 },
    { url: `${SITE.url}/ja/company`, lastModified: now, priority: 0.8 },
    { url: `${SITE.url}/ja/partners`, lastModified: now, priority: 0.7 },
  ];
  return [...both, ...work, ...single];
}
