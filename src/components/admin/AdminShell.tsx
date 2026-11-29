import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";

export const input =
  "w-full rounded-[10px] bg-surface px-3 py-2.5 text-[15px] text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)] outline-none focus:shadow-[0_0_0_1.5px_var(--color-ink)]";
export const button = "mono-12 inline-flex h-10 items-center justify-center rounded-full bg-ink px-5 font-medium text-washi hover:bg-black";
export const ghost = "mono-12 inline-flex h-10 items-center justify-center rounded-full px-5 font-medium text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)] hover:bg-white";

/** The admin frame: six links and sign out. Hidden when printing a document. */
export function AdminShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 print:p-0">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline-strong pb-5 print:hidden">
        <nav className="mono-12 flex flex-wrap gap-5">
          <Link href="/admin" className="font-semibold">KUCHIMOTO ADMIN</Link>
          <Link href="/admin">Pipeline</Link>
          <Link href="/admin/partners">Partners</Link>
          <Link href="/admin/opportunities/new">New opportunity</Link>
          <Link href="/admin/meetings">Meetings</Link>
          <Link href="/admin/payments">Payments</Link>
        </nav>
        <form action={logoutAction}>
          <button className={ghost}>Sign out</button>
        </form>
      </header>
      <h1 className="mt-8 text-3xl font-medium tracking-[-0.02em] print:hidden">{title}</h1>
      <div className="mt-8 print:mt-0">{children}</div>
    </div>
  );
}
