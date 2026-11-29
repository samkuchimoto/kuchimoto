import { notFound } from "next/navigation";
import { loginAction } from "@/app/admin/actions";
import { button, input } from "@/components/admin/AdminShell";
import { adminEnabledNow } from "@/lib/server/admin-auth";

export default async function AdminLogin({ searchParams }: PageProps<"/admin/login">) {
  if (!(await adminEnabledNow())) notFound();
  const { error } = await searchParams;
  return (
    <main className="mx-auto flex min-h-screen max-w-[380px] flex-col justify-center gap-6 px-4">
      <p className="mono text-ink-2">KUCHIMOTO ADMIN</p>
      <form action={loginAction} className="flex flex-col gap-4">
        <label htmlFor="password" className="mono text-ink-2">
          Password
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={input} />
        {error && <p className="text-sm text-vermilion">Wrong password, or too many attempts. Wait a few minutes.</p>}
        <button className={button}>Sign in</button>
      </form>
    </main>
  );
}
