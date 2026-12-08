// scripts/check-directive.mjs (8 Dec 2026): the public/internal rule, enforced. Run by `npm run check:directive`, and by
// the founder's pre-push hook before every `git push`, which is refused if this fails.
//
// The founder keeps his philosophical foundation and his technological framework internal. This repository is public
// and the site is public, so no tracked text file may carry religious references, Hebrew, rabbinical commentary or
// level classifications. The site shows the work: what was built, how it was tested, the results.
//
// Loosening a rule here is a strategic change and needs the founder's explicit authorization; adding one needs none.
// An exception is granted by him for one publication: add its path to EXCEPTIONS with the date and his words.
//
//   node scripts/check-directive.mjs            scan the tracked files
//   node scripts/check-directive.mjs --built    also scan the built pages in .next/server/app

import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const SELF = "scripts/check-directive.mjs";

/** Paths the founder has authorized, one publication each. None today. */
const EXCEPTIONS = [];

const dec = (b64) => Buffer.from(b64, "base64").toString("utf8");

const RULES = [
  // Built from code points, so this public file itself carries no Hebrew characters.
  { name: "Hebrew script", re: new RegExp(`[${String.fromCharCode(0x0590)}-${String.fromCharCode(0x05ff)}${String.fromCharCode(0xfb1d)}-${String.fromCharCode(0xfb4f)}]`, "u") },
  // The religious terms are stored encoded, so this public file does not itself publish them. Decode with
  // Buffer.from(x, "base64").toString() to read or extend the list (adding a term needs no authorization).
  { name: "religious reference", re: new RegExp(dec("XGIoVG9yYWh8VGFuYWtofFRhbG11ZFx3KnxNaWRyYXNoXHcqfE1pc2huYVx3KnxHZW1hcmF8SGFsYWtoXHcqfEthYmJhbFx3Knxab2hhcnxyYWJiaVx3KnxBbHNoaWNofEFsc2hlY2h8QWJhcmJhbmVsfEFicmF2YW5lbHxSYXNoaXxNYWltb25pZGVzfFJhbWJhbXxSYW1iYW58TWFsYmltfEJlcmtvdml0c3xLb2hlbGV0XHcqfEVjY2xlc2lhc3Rlc3xMZXZpdGljdXN8RGV1dGVyb25vbXl8UHNhbG1zP3xCaWJsZXxiaWJsaWNhbHxzY3JpcHR1cmVcdyp8SSBLaW5nc3xHaXR0aW58UGVzYWNoaW18SmVyZW1pYWh8SXNhaWFofEhhc2hlbXxwZSdhaClcYg=="), "i") },
  { name: "religious reference (Japanese)", re: new RegExp(dec("KOODiOODvOODqeODvHzjgr/jg6vjg6Djg7zjg4l844Of44OJ44Op44K344OlfOiBluabuHzliJfnjovoqJh85Lyd6YGT44Gu5pu4fOOCs+ODmOODrOODiHzjg6njg5MoPyHjg4Pjg4h844Oq44Oz44K5KSk="), "u") },
  // (?<!-) leaves HTML tokens such as autocomplete="address-level2" alone.
  { name: "level classification", re: /(?<!-)\bLevels? ?[1-5]\b|\b(five|four)[- ]levels?\b|\blevel (four|five)\b|technological hierarchy/i },
  { name: "level classification (Japanese)", re: /レベル ?[1-5１-５]|[1-5１-５]つのレベル|技術の階層/u },
  // Ambition is never a claim of achieved superiority (founder, 8 Dec 2026): leadership is earned by evidence, so no
  // leadership claim, and a comparison only beside the record test that shows it (R6d, X1b, B1, H24, G17...).
  // Plural "industry leaders" (others, as in the biochar monograph) is not a claim about us.
  {
    name: "leadership claim",
    re: /world['’]s (leading|first|best|most advanced|foremost)|\b(market|industry)[- ](leader|leading)\b|\bleading (technology|research|engineering|AI|scientific) (company|firm|institution|lab|laboratory|organi[sz]ation)\b|\bbest[- ]in[- ]class\b|\bworld[- ]class\b|\bcutting[- ]edge\b|\bstate-of-the-art\b/i,
  },
  { name: "leadership claim (Japanese)", re: /世界トップ|世界有数|世界一|業界トップ|最先端|リーディングカンパニー/u },
  { name: "superiority without a test id", re: /\b(superior\w*|outperform\w*)\b/i, unless: /\b[A-Z]{1,2}\d+[a-z]?\b/ },
  { name: "superiority without a test id (Japanese)", re: /優位|優れ|上回/u, unless: /\b[A-Z]{1,2}\d+[a-z]?\b/ },
];

const TEXT = /\.(tsx?|jsx?|mjs|cjs|json|md|mdx|txt|css|html|xml|svg|webmanifest|yml|yaml)$/i;

function tracked() {
  const out = execSync("git ls-files -z", { cwd: root, encoding: "utf8" });
  return out.split("\0").filter((f) => f && TEXT.test(f) && f !== SELF && f !== "package-lock.json" && !EXCEPTIONS.includes(f));
}

function built() {
  const dir = join(root, ".next", "server", "app");
  if (!existsSync(dir)) return [];
  const files = [];
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(html|rsc|body|meta)$/.test(name)) files.push(relative(root, p).replace(/\\/g, "/"));
    }
  };
  walk(dir);
  return files;
}

const files = [...tracked(), ...(process.argv.includes("--built") ? built() : [])];
const hits = [];

// Internal documents never enter this public repository (founder, 9 Dec 2026: "Keep internal strategic documentation
// private and prevent further unintended disclosure"): spreadsheets, office documents, keys, env files, and outreach,
// internal, private, memory or .claude folders. .gitignore keeps them out; this refuses the push if one gets in.
const INTERNAL_PATH = /\.(xlsx|xlsm|xls|docx|doc|pptx|ppt|key|pem|p12|pfx)$|(^|\/)\.env($|\.(?!example$))|(^|\/)(outreach|internal|private|memory|\.claude)\/|(^|\/)CLAUDE\.local\.md$/i;
for (const f of execSync("git ls-files -z", { cwd: root, encoding: "utf8" }).split("\0")) {
  if (f && INTERNAL_PATH.test(f)) hits.push(f + "  internal document tracked in a public repository");
}
for (const f of files) {
  const lines = readFileSync(join(root, f), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const r of RULES) {
      const m = line.match(r.re);
      if (m && !(r.unless && r.unless.test(line))) hits.push(`${f}:${i + 1}  ${r.name}: "${m[0]}"`);
    }
  });
}

if (hits.length) {
  console.error(`check:directive FAILED: ${hits.length} public line(s) carry what the founder keeps internal.`);
  for (const h of hits.slice(0, 60)) console.error("  " + h);
  if (hits.length > 60) console.error(`  ... and ${hits.length - 60} more`);
  console.error("Public pages show the work, not the foundation, the levels or unearned claims (founder, 8 Dec 2026). See CLAUDE.md.");
  process.exit(1);
}
console.log(`check:directive ok: ${files.length} public files, no religious references, Hebrew, level classifications, unsupported leadership claims or internal documents.`);
