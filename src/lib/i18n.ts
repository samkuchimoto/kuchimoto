// Two languages (29 Nov 2026): English at the root, Japanese under /ja. English URLs never change.
// The Japanese pages mirror the English ones; /ja/company and /ja/partners exist in Japanese only.

export type Lang = "en" | "ja";

/** English paths that have a Japanese page. Work case studies also exist at /ja/work/[slug]. */
const MIRRORED = ["/", "/work", "/consulting", "/studio", "/monographs", "/monographs/industrial-biochar", "/contact", "/legal"];

export const toJa = (path: string) => (path === "/" ? "/ja" : `/ja${path}`);

/** A link in the visitor's language. */
export const lp = (lang: Lang, path: string) => (lang === "ja" ? toJa(path) : path);

/** The same page in the other language, or that language's home page when it has no equivalent. */
export function counterpart(pathname: string): { lang: Lang; href: string } {
  if (pathname === "/ja" || pathname.startsWith("/ja/")) {
    const en = pathname === "/ja" ? "/" : pathname.slice(3);
    const ok = MIRRORED.includes(en) || /^\/work\/[\w-]+$/.test(en);
    return { lang: "en", href: ok ? en : "/" };
  }
  const ok = MIRRORED.includes(pathname) || /^\/work\/[\w-]+$/.test(pathname);
  return { lang: "ja", href: ok ? toJa(pathname) : "/ja" };
}

/** Canonical plus hreflang for a page that exists in both languages. */
export function alternates(enPath: string, lang: Lang) {
  return {
    canonical: lang === "ja" ? toJa(enPath) : enPath,
    languages: { en: enPath, ja: toJa(enPath), "x-default": enPath },
  };
}
