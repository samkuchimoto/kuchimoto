import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_JP, Source_Serif_4 } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";
import { JA_SITE } from "@/data/ja";
import { SITE } from "@/data/site";
import "../globals.css";

// The Japanese site's root layout (29 Nov 2026): the same shell as English, with <html lang="ja">, Japanese
// metadata and Noto Sans JP for kana and kanji (Latin stays in the display face).
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif", display: "swap" });
const noto = Noto_Sans_JP({ subsets: ["latin"], variable: "--font-noto-jp", display: "swap", weight: ["400", "500", "700"], preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: JA_SITE.title, template: "%s｜Kuchimoto" },
  description: JA_SITE.description,
  applicationName: "Kuchimoto",
  openGraph: {
    type: "website",
    siteName: "Kuchimoto",
    title: "Kuchimoto · Crafted in Code. Built to Endure.",
    description: JA_SITE.description,
    url: "/ja",
    locale: "ja_JP",
    alternateLocale: ["en_US"],
    images: [{ url: "/og/kuchimoto-crafted.jpg", width: 1200, height: 630, alt: "Kuchimoto：黒漆・玄武岩・チタンの部材を組み合わせた継手" }],
  },
  twitter: { card: "summary_large_image", title: "Kuchimoto · Crafted in Code. Built to Endure.", description: JA_SITE.description, images: ["/og/kuchimoto-crafted.jpg"] },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

const SEEN = `var d=document.documentElement;d.setAttribute("data-js","");try{if(sessionStorage.getItem("k:seen"))d.setAttribute("data-seen","");else sessionStorage.setItem("k:seen","1")}catch(e){d.setAttribute("data-seen","")}`;

export default function JaLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={`${inter.variable} ${serif.variable} ${noto.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SEEN }} />
      </head>
      <body>
        <Providers>
          <a href="#main" className="mono fixed left-4 top-4 z-[90] -translate-y-24 rounded-[2px] bg-ink px-4 py-3 text-washi focus:translate-y-0">
            {JA_SITE.skip}
          </a>
          <Header lang="ja" />
          <main id="main">{children}</main>
          <Footer lang="ja" />
        </Providers>
      </body>
    </html>
  );
}
