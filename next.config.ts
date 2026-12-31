import type { NextConfig } from "next";
import { LANG_COOKIE, MIRRORED, toJa } from "./src/lib/i18n";

// Sent with every page. Vercel adds HSTS on the domains.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// The previous site (French at the root, English under /en, Japanese under
// /ja) had pages that no longer exist. Each old address lands on its
// closest page today, so shared links and search results keep working.
// A hidden case study (src/data/projects.ts, HIDDEN) sends its address to the work index. Temporary, so it can
// come back. Kept as a literal here so the config does not load the project data.
const HIDDEN_WORK = ["seal-and-staff", "bambootails", "ittsui-app"];
const HIDDEN_REDIRECTS = [
  ...HIDDEN_WORK.flatMap((slug) => [
    { source: `/work/${slug}`, destination: "/work", permanent: false },
    { source: `/ja/work/${slug}`, destination: "/ja/work", permanent: false },
  ]),
  // 4 Dec 2026: the Lab (procedural WebGL, generative audio, motion) showed the firm as a digital studio; Samuel's
  // direction is research, advanced engineering and specialised consulting. Hidden, temporarily, to the research page.
  { source: "/lab", destination: "/research", permanent: false },
];

const LEGACY_REDIRECTS: { source: string; destination: string }[] = [
  // 29 Nov 2026: /ja is the Japanese site again, so only the old /en addresses fold into the root.
  { source: "/en", destination: "/" },
  { source: "/:lang(en|ja)?/happy-homes/:path*", destination: "https://halohappyhomes.com" },
  { source: "/:lang(en|ja)?/happy-homes", destination: "https://halohappyhomes.com" },
  { source: "/:lang(en|ja)?/bambootails", destination: "https://bambootails.com" },
  { source: "/:lang(en|ja)?/a-propos", destination: "/studio" },
  { source: "/:lang(en|ja)?/demo-triage", destination: "/lab" },
  // Only the old prototype offer: /pay/<token> is the client page of a document since 30 Nov 2026.
  { source: "/:lang(en|ja)?/pay/prototype", destination: "/contact" },
  { source: "/:lang(en|ja)/pay/:path*", destination: "/contact" },
  { source: "/:lang(en|ja)?/payment-success", destination: "/contact" },
  { source: "/:lang(en|ja)?/merci", destination: "/contact" },
  { source: "/:lang(en|ja)?/thank-you", destination: "/contact" },
  { source: "/en/mentions-legales", destination: "/legal" },
  { source: "/mentions-legales", destination: "/legal" },
  { source: "/ja/mentions-legales", destination: "/ja/legal" },
  { source: "/:lang(en|ja)?/cgv", destination: "/legal" },
  { source: "/:lang(en)?/confidentialite", destination: "/legal" },
  { source: "/ja/confidentialite", destination: "/ja/legal" },
  { source: "/privacy", destination: "/legal" },
  { source: "/projects", destination: "/work" },
  // 1 Jan 2027: the page took its own name; the emails of 31 Dec 2026 link to the old address.
  { source: "/local-languages", destination: "/hometongue" },
  { source: "/en/:path*", destination: "/:path*" },
];

// Language default (29 Nov 2026). Visitors connecting from Japan start on the Japanese page; everyone else on the
// English one. A choice made with the EN / 日本語 switch (the k_lang cookie, a year) always wins, in both
// directions, so a visitor's own selection is never overridden. These run in Vercel's routing layer before the
// cache: no function call, no paid geolocation (x-vercel-ip-country is a free Vercel header). Crawlers and
// prefetches are never redirected; hreflang tells search engines which page is which. Temporary (307) only.
const PREFETCH = [
  { type: "header" as const, key: "next-router-prefetch" },
  { type: "header" as const, key: "purpose", value: "prefetch" },
];
const CRAWLER = ".*([Bb]ot|[Cc]rawl|[Ss]pider|[Ss]lurp|facebookexternalhit|[Ee]mbedly|[Pp]review).*";
const LANGUAGE_REDIRECTS = [...MIRRORED, "/work/:slug([\\w-]+)"].flatMap((en) => {
  const ja = toJa(en);
  return [
    { source: en, destination: ja, has: [{ type: "cookie" as const, key: LANG_COOKIE, value: "ja" }], missing: PREFETCH },
    { source: ja, destination: en, has: [{ type: "cookie" as const, key: LANG_COOKIE, value: "en" }], missing: PREFETCH },
    {
      source: en,
      destination: ja,
      has: [{ type: "header" as const, key: "x-vercel-ip-country", value: "JP" }],
      missing: [...PREFETCH, { type: "cookie" as const, key: LANG_COOKIE }, { type: "header" as const, key: "user-agent", value: CRAWLER }],
    },
  ];
});

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Local tests only (DATABASE_URL=pglite:memory): kept out of the server bundle.
  serverExternalPackages: ["@electric-sql/pglite"],
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"], qualities: [70, 80] },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      ...HIDDEN_REDIRECTS,
      ...LEGACY_REDIRECTS.map((r) => ({ ...r, permanent: true })),
      ...LANGUAGE_REDIRECTS.map((r) => ({ ...r, permanent: false })),
    ];
  },
};

export default nextConfig;
