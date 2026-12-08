// Two languages (29 Nov 2026): English at the root, Japanese under /ja. English URLs never change.
// The Japanese pages mirror the English ones (/company since 8 Dec 2026).

export type Lang = "en" | "ja";

/** English paths that have a Japanese page. Work case studies also exist at /ja/work/[slug]. */
export const MIRRORED = ["/", "/research", "/work", "/consulting", "/studio", "/monographs", "/monographs/industrial-biochar", "/partners", "/contact", "/meet", "/legal", "/investors", "/company"];

export const toJa = (path: string) => (path === "/" ? "/ja" : `/ja${path}`);

/** A link in the visitor's language. */
export const lp = (lang: Lang, path: string) => (lang === "ja" ? toJa(path) : path);

const isJa = (pathname: string) => pathname === "/ja" || pathname.startsWith("/ja/");
const mirrored = (enPath: string) => MIRRORED.includes(enPath) || /^\/work\/[\w-]+$/.test(enPath);

/** The same page in the other language, or null when it exists in one language only. */
export function mirror(pathname: string): { lang: Lang; href: string } | null {
  if (isJa(pathname)) {
    const en = pathname === "/ja" ? "/" : pathname.slice(3);
    return mirrored(en) ? { lang: "en", href: en } : null;
  }
  return mirrored(pathname) ? { lang: "ja", href: toJa(pathname) } : null;
}

/** The same page in the other language, or that language's home page when it has no equivalent. */
export function counterpart(pathname: string): { lang: Lang; href: string } {
  return mirror(pathname) ?? (isJa(pathname) ? { lang: "en", href: "/" } : { lang: "ja", href: "/ja" });
}

/** Canonical plus hreflang for a page that exists in both languages. */
export function alternates(enPath: string, lang: Lang) {
  return {
    canonical: lang === "ja" ? toJa(enPath) : enPath,
    languages: { en: enPath, ja: toJa(enPath), "x-default": enPath },
  };
}

/**
 * The visitor's own language choice (29 Nov 2026). Set only when they press the EN / 日本語 switch, kept a year,
 * read by src/proxy.ts. It always outranks the country default, so a choice is never overridden.
 */
export const LANG_COOKIE = "k_lang";

export function rememberLang(lang: Lang) {
  const secure = typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LANG_COOKIE}=${lang}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
}
