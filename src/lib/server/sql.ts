import "server-only";
import { neon } from "@neondatabase/serverless";

// One SQL client for the whole site (29 Nov 2026). In production it is Neon over HTTP (DATABASE_URL, set by the
// Vercel integration). For local tests only, DATABASE_URL=pglite:memory gives an in-memory Postgres in the
// server process, so a test never writes to the production database. Queries are tagged templates; every
// interpolated value is sent as a parameter, never spliced into the SQL.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Row = Record<string, any>;
export type Sql = (strings: TemplateStringsArray, ...values: unknown[]) => Promise<Row[]>;

const url = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || "";

export const storageConfigured = () => Boolean(url());

// One test database per server process: Next bundles route handlers and pages separately, each with its own copy
// of this module, so the instance lives on globalThis where every bundle finds the same one.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const shared = globalThis as typeof globalThis & { __kuchimotoPglite?: Promise<any> };

export function sqlClient(): Sql {
  const u = url();
  if (u.startsWith("pglite:")) {
    if (process.env.VERCEL) throw new Error("pglite is for local tests only");
    shared.__kuchimotoPglite ??= import("@electric-sql/pglite").then(({ PGlite }) => new PGlite());
    return async (strings, ...values) => {
      const db = await shared.__kuchimotoPglite!;
      const text = strings.reduce((acc, part, i) => acc + (i ? `$${i}` : "") + part, "");
      const result = await db.query(text, values.map((v) => (v === undefined ? null : v)));
      return result.rows as Row[];
    };
  }
  return neon(u) as unknown as Sql;
}
