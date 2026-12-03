import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

// With two root layouts (English and /ja) a 404 for an unknown address has no single layout to sit in, so it is
// one plain page in both languages (29 Nov 2026).
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif", display: "swap" });

export const metadata: Metadata = { title: "Not found · Kuchimoto", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body>
        <main className="container-k flex min-h-screen flex-col justify-center gap-8 py-24">
          <p className="mono text-ink-2">404 · KUCHIMOTO</p>
          <h1 className="display display-lg">This page does not exist.</h1>
          <p lang="ja" className="text-xl text-ink-2">お探しのページは見つかりませんでした。</p>
          <div className="mono-12 flex flex-wrap gap-6">
            <Link href="/" className="underline underline-offset-4">Home</Link>
            <Link href="/contact" className="underline underline-offset-4">Inquire</Link>
            <Link href="/ja" lang="ja" className="underline underline-offset-4">日本語サイトのトップへ</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
