import type { Metadata } from "next";
import Link from "next/link";
import { MeetingBooker } from "@/components/meet/MeetingBooker";
import { MEET } from "@/data/meet";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "面談のご予約",
  description: "Kuchimoto との30分のビデオ通話を、ご都合のよい日時でご予約いただけます。時間はお客様のタイムゾーンで表示されます。対面での面談もお申し込みいただけます。",
  alternates: alternates("/meet", "ja"),
};

const t = MEET.ja;

export default function JaMeetPage() {
  return (
    <section className="container-k pt-32 pb-24 sm:pt-44 sm:pb-36" aria-labelledby="meet-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-12">
        <div className="lg:col-span-5">
          <p className="mono text-ink-2">{t.label}</p>
          <h1 id="meet-title" className="display mt-6 text-[clamp(2.6rem,6vw,5rem)]">
            {t.title}
          </h1>
          <p className="mt-8 max-w-[40ch] text-[clamp(1.1rem,1.5vw,1.3rem)] leading-[1.7]">{t.lead}</p>
        </div>
        <div id="book" className="min-w-0 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:pt-4">
          <MeetingBooker lang="ja" />
        </div>
        <div className="lg:col-span-5">
          <div className="border-t border-hairline-strong pt-6">
            <p className="mono text-ink-2">{t.or}</p>
            <Link href="/ja/contact" className="mt-2 inline-block text-xl underline-offset-4 hover:underline">
              {t.writeLink}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
