import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";

// The admin is one person (Samuel). ADMIN_PASSWORD in the server environment turns it on; without it /admin does
// not exist (404). The session is an HMAC cookie, httpOnly, SameSite=strict, scoped to /admin, 12 hours.

const COOKIE = "k_admin";
const secret = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || "";
export const adminEnabled = () => Boolean(process.env.ADMIN_PASSWORD);

/** For pages that only need to know whether the admin exists (the sign-in page). */
export async function adminEnabledNow(): Promise<boolean> {
  await connection();
  return adminEnabled();
}
const token = () => createHmac("sha256", secret()).update("kuchimoto-admin-v1").digest("base64url");

const same = (a: string, b: string) => {
  const x = createHash("sha256").update(a).digest();
  const y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
};

export async function isAdmin(): Promise<boolean> {
  if (!adminEnabled()) return false;
  const value = (await cookies()).get(COOKIE)?.value ?? "";
  return same(value, token());
}

/** Every admin page and action starts here. */
export async function requireAdmin(): Promise<void> {
  // Per request, never pre-rendered: the password and the cookie are read at request time.
  await connection();
  if (!adminEnabled()) notFound();
  if (!(await isAdmin())) redirect("/admin/login");
}

const attempts: number[] = [];

export async function signIn(password: string): Promise<boolean> {
  if (!adminEnabled()) return false;
  const now = Date.now();
  while (attempts.length && now - attempts[0] > 15 * 60_000) attempts.shift();
  if (attempts.length >= 10) return false;
  attempts.push(now);
  if (!same(password, process.env.ADMIN_PASSWORD ?? "")) return false;
  (await cookies()).set(COOKIE, token(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: 12 * 60 * 60,
  });
  return true;
}

export async function signOut(): Promise<void> {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}
