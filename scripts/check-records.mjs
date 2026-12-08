// scripts/check-records.mjs (8 Dec 2026): the site's figures against the ventures' live records, so a tally typed here
// cannot drift from the ledger it quotes. Run `npm run check:records` before a push that touches figures.
// Today: Manakael's ledger tally (manakael.com/mission). Add a venture by adding a probe.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (f) => readFileSync(root + f, "utf8");

const probes = [
  {
    name: "Manakael ledger tally",
    url: "https://manakael.com/mission",
    live: (html) => {
      const m = html.replace(/<[^>]*>/g, " ").match(/(\d+) results so far: (\d+) passed, (\d+) failed/);
      return m && { total: +m[1], passed: +m[2], failed: +m[3] };
    },
    site: () => {
      const p = read("src/data/projects.ts").match(/(\d+) results so far, (\d+) passed, (\d+) failed/);
      const i = read("src/data/investors.ts").match(/Hashed ledger: (\d+) results · (\d+) passed · (\d+) failed/);
      return [
        ["projects.ts", p && { total: +p[1], passed: +p[2], failed: +p[3] }],
        ["investors.ts", i && { total: +i[1], passed: +i[2], failed: +i[3] }],
      ];
    },
  },
  {
    // The ledger holds hashes, not verdicts, so this checks the count: every result entry is a test run or blocked.
    name: "Goren Harvest ledger (tests run + blocked)",
    url: "https://gorenharvest.com/research/data/ledger.jsonl",
    live: (text) => {
      const n = text.split("\n").filter((l) => /"kind"\s*:\s*"result"/.test(l)).length;
      return n ? { total: n, passed: 0, failed: 0 } : null;
    },
    site: () => {
      const runBlocked = (m) => m && { total: +m[1] + +m[2], passed: 0, failed: 0 };
      const p = read("src/data/projects.ts").match(/before its data: (\d+) run, \d+ passed, \d+ failed, (\d+) blocked/);
      const i = read("src/data/investors.ts").match(/"(\d+) tests run · \d+ passed · \d+ failed · (\d+) blocked/);
      const r = read("src/data/research.ts").match(/"(\d+) tests run: \d+ passed, \d+ failed, (\d+) blocked/);
      return [
        ["projects.ts", runBlocked(p)],
        ["investors.ts", runBlocked(i)],
        ["research.ts", runBlocked(r)],
      ];
    },
  },
];

let bad = 0;
for (const probe of probes) {
  let live = null;
  try {
    const res = await fetch(probe.url, { headers: { "user-agent": "kuchimoto-check-records" } });
    live = probe.live(await res.text());
  } catch (e) {
    console.warn(`? ${probe.name}: could not read ${probe.url} (${e.message}); skipped`);
    continue;
  }
  if (!live) {
    console.warn(`? ${probe.name}: the live page no longer states the tally in the expected words; check by hand`);
    continue;
  }
  for (const [file, here] of probe.site()) {
    const same = here && here.total === live.total && here.passed === live.passed && here.failed === live.failed;
    if (!same) bad++;
    console.log(`${same ? "ok" : "STALE"} ${probe.name} in ${file}: site ${here ? `${here.total}/${here.passed}/${here.failed}` : "not found"}, live ${live.total}/${live.passed}/${live.failed}`);
  }
}
if (bad) {
  console.error(`check:records: ${bad} figure(s) differ from the live record. Update them from the record, never the reverse.`);
  process.exit(1);
}
