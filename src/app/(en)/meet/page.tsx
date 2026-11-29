import type { Metadata } from "next";
import Link from "next/link";
import { MeetingBooker } from "@/components/meet/MeetingBooker";
import { MEET } from "@/data/meet";
import { SITE } from "@/data/site";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Book a meeting",
  description: "Book a 30-minute video call with Kuchimoto at a time that suits you, shown in your own time zone, or ask to meet in person.",
  alternates: alternates("/meet", "en"),
  openGraph: { url: "/meet", title: "Book a meeting · Kuchimoto", images: [{ url: "/og/kuchimoto-crafted.jpg", width: 1200, height: 630 }] },
};

const t = MEET.en;

export default function MeetPage() {
  return (
    <section className="container-k pt-32 pb-24 sm:pt-44 sm:pb-36" aria-labelledby="meet-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-12">
        <div className="lg:col-span-5">
          <p className="mono text-ink-2">{t.label}</p>
          <h1 id="meet-title" className="display mt-6 text-[clamp(3.4rem,8vw,7rem)]">
            {t.title}
          </h1>
          <p className="mt-8 max-w-[40ch] text-[clamp(1.15rem,1.6vw,1.35rem)] leading-[1.5]">{t.lead}</p>
        </div>
        <div id="book" className="min-w-0 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:pt-4">
          <MeetingBooker />
        </div>
        <div className="lg:col-span-5">
          <div className="border-t border-hairline-strong pt-6">
            <p className="mono text-ink-2">{t.or}</p>
            <Link href="/contact" className="mt-2 inline-block text-xl underline-offset-4 hover:underline">
              {t.writeLink}
            </Link>
          </div>
          <div className="mt-8">
            <p className="mono text-ink-2">Entity</p>
            <p className="mt-2 leading-relaxed">
              {SITE.legalName}
              <br />
              {SITE.address[0]}, {SITE.address[1]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
