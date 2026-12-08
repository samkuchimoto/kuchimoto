// scripts/check-records.mjs (8 Dec 2026): the site's figures against the ventures' live records, so a tally typed here
// cannot drift from the ledger it quotes. Run `npm run check:records` when publishing a substantive result. Between such
// updates the site's figures are dated and may lag the live records, by design (founder, 9 Dec 2026: no continuous
// monitoring of experimental statistics).
// Today: Manakael's ledger tally, Goren's ledger (results, passed, failed), Halo's test tally. Add a venture by adding a probe. A site figure
// that states only a total is checked on the total.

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
      const p = read("src/data/projects.ts").match(/(\d+) results (?:so far|by [^,]+|as of [^,]+), (\d+) passed, (\d+) failed/);
      const i = read("src/data/investors.ts").match(/Hashed ledger: (\d+) results · (\d+) passed · (\d+) failed/);
      return [
        ["projects.ts", p && { total: +p[1], passed: +p[2], failed: +p[3] }],
        ["investors.ts", i && { total: +i[1], passed: +i[2], failed: +i[3] }],
      ];
    },
  },
  {
    // Each result entry carries passed: true, false, or null when the test could not run (blocked).
    name: "Goren Harvest ledger (results / passed / failed)",
    url: "https://gorenharvest.com/research/data/ledger.jsonl",
    live: (text) => {
      const results = [];
      for (const line of text.split("\n")) {
        try {
          const e = JSON.parse(line);
          if (e.kind === "result") results.push(e);
        } catch {
          // not a JSON line
        }
      }
      if (!results.length) return null;
      return {
        total: results.length,
        passed: results.filter((e) => e.passed === true).length,
        failed: results.filter((e) => e.passed === false).length,
      };
    },
    site: () => {
      // Each site line states run, passed, failed and blocked; the ledger's results are run + blocked.
      const tally = (m) => m && { total: +m[1] + +m[4], passed: +m[2], failed: +m[3] };
      const pr = read("src/data/projects.ts");
      const inv = read("src/data/investors.ts");
      const res = read("src/data/research.ts");
      return [
        ["projects.ts", tally(pr.match(/before its data\. (?:By|As of) [^:]+: (\d+) run, (\d+) passed, (\d+) failed, (\d+) blocked/))],
        ["investors.ts (en)", tally(inv.match(/"(\d+) tests run · (\d+) passed · (\d+) failed · (\d+) blocked/))],
        ["investors.ts (ja)", tally(inv.match(/"テスト(\d+)件 · 合格 (\d+) · 不合格 (\d+) · 未実行 (\d+)/))],
        ["research.ts (en)", tally(res.match(/"(\d+) tests run: (\d+) passed, (\d+) failed, (\d+) blocked/))],
        ["research.ts (ja)", tally(res.match(/line: "実施したテスト(\d+)件：合格(\d+)件、不合格(\d+)件、実行できず(\d+)件/))],
      ];
    },
  },
  {
    // Halo's record API: a test counts as run unless it is planned, frozen and waiting, not built, or could not run
    // (counted apart, as Goren's blocked tests are).
    name: "Halo test record (run / passed / failed)",
    url: "https://halohappyhomes.com/api/record",
    live: (text) => {
      const list = JSON.parse(text).record;
      if (!Array.isArray(list)) return null;
      const run = list.filter((t) => t.verdict && !/^(Planned|Waiting|Not built|Frozen|Could not run)/i.test(t.verdict));
      return {
        total: run.length,
        passed: run.filter((t) => /^Passed/i.test(t.verdict)).length,
        failed: run.filter((t) => /^Failed/i.test(t.verdict)).length,
      };
    },
    site: () => {
      const totalOnly = (m) => m && { total: +m[1] };
      const tally = (m) => m && { total: +m[1], passed: +m[2], failed: +m[3] };
      const inv = read("src/data/investors.ts");
      const res = read("src/data/research.ts");
      return [
        ["projects.ts", totalOnly(read("src/data/projects.ts").match(/"Tests run[^"]*, failures kept", value: "(\d+)"/))],
        ["investors.ts (en)", tally(inv.match(/"(\d+) tests run · (\d+) passed · \d+ tie · (\d+) failed/))],
        ["investors.ts (ja)", tally(inv.match(/"テスト(\d+)件 · 合格 (\d+) · 引き分け \d+ · 不合格 (\d+)/))],
        ["research.ts (en)", totalOnly(res.match(/Halo Happy Homes · test record", line: "(\d+) tests run\./))],
        ["research.ts (ja)", totalOnly(res.match(/Halo Happy Homes · テストの記録", line: "実施したテスト(\d+)件/))],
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
    const same =
      here && here.total === live.total && (here.passed ?? live.passed) === live.passed && (here.failed ?? live.failed) === live.failed;
    if (!same) bad++;
    console.log(`${same ? "ok" : "STALE"} ${probe.name} in ${file}: site ${here ? `${here.total}/${here.passed ?? "-"}/${here.failed ?? "-"}` : "not found"}, live ${live.total}/${live.passed}/${live.failed}`);
  }
}
if (bad) {
  console.error(`check:records: ${bad} figure(s) differ from the live record. Update them from the record, never the reverse.`);
  process.exit(1);
}
