import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";

// The admin is one person (Samuel). ADMIN_PASSWORD in the server environment turns it on; without it /admin does
// not exist (404). In production ADMIN_SECRET (32+ random characters) is required too, so the cookie is never a
// hash of the password. The session is a signed expiry ("exp.hmac"), httpOnly, SameSite=strict, scoped to /admin,
// 12 hours: a copied cookie stops working when it expires, and changing ADMIN_SECRET signs every session out.

const COOKIE = "k_admin";
const TTL_MS = 12 * 60 * 60_000;
const secret = () => process.env.ADMIN_SECRET || (process.env.NODE_ENV === "production" ? "" : process.env.ADMIN_PASSWORD) || "";
export const adminEnabled = () => Boolean(process.env.ADMIN_PASSWORD) && secret().length >= (process.env.NODE_ENV === "production" ? 32 : 1);

/** For pages that only need to know whether the admin exists (the sign-in page). */
export async function adminEnabledNow(): Promise<boolean> {
  await connection();
  return adminEnabled();
}
const sign = (exp: number) => createHmac("sha256", secret()).update(`kuchimoto-admin-v2.${exp}`).digest("base64url");
const token = (exp: number) => `${exp}.${sign(exp)}`;

const same = (a: string, b: string) => {
  const x = createHash("sha256").update(a).digest();
  const y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
};

export async function isAdmin(): Promise<boolean> {
  if (!adminEnabled()) return false;
  const value = (await cookies()).get(COOKIE)?.value ?? "";
  const exp = Number(value.split(".")[0]);
  if (!Number.isFinite(exp) || exp < Date.now() || exp > Date.now() + TTL_MS) return false;
  return same(value, token(exp));
}

/** Every admin page and action starts here. */
export async function requireAdmin(): Promise<void> {
  // Per request, never pre-rendered: the password and the cookie are read at request time.
  await connection();
  if (!adminEnabled()) notFound();
  if (!(await isAdmin())) redirect("/admin/login");
}

/** Failed sign-ins per address, 15 minutes. Per address, so a stranger cannot lock Samuel out. */
const failures = new Map<string, number[]>();

export async function signIn(password: string): Promise<boolean> {
  if (!adminEnabled()) return false;
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const now = Date.now();
  const recent = (failures.get(ip) ?? []).filter((t) => now - t < 15 * 60_000);
  if (recent.length >= 10) return false;
  if (!same(password, process.env.ADMIN_PASSWORD ?? "")) {
    failures.set(ip, [...recent, now]);
    if (failures.size > 5000) failures.clear();
    return false;
  }
  failures.delete(ip);
  const exp = now + TTL_MS;
  (await cookies()).set(COOKIE, token(exp), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: TTL_MS / 1000,
  });
  return true;
}

export async function signOut(): Promise<void> {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}
