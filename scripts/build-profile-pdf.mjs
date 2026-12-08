// scripts/build-profile-pdf.mjs (29 Nov 2026)
// The one-page Japanese company profile (会社概要, A4) linked from /ja/company, for forwarding and ringi.
// Built from the same data files as the site, so the facts cannot drift. Needs Chrome via Playwright:
//   node scripts/build-profile-pdf.mjs [path-to-playwright]
// Writes public/docs/kuchimoto-company-profile-ja.pdf. REVIEW: native check of the Japanese before launch.

import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DIRECTION } from "../src/data/direction.ts";
import { JA_BUSINESS, JA_CONSULTING, JA_ENGINEERING, JA_PROJECTS, JA_STUDIO } from "../src/data/ja.ts";
import { HOME } from "../src/data/home.ts";
import { PROJECTS } from "../src/data/projects.ts";
import { RESEARCH } from "../src/data/research.ts";
import { SITE } from "../src/data/site.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const { chromium } = require(process.argv[2] || "C:/Users/dell/Documents/GitHub/kuchimoto-play/node_modules/playwright");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const facts = [
  ["社名", SITE.legalName],
  ["法人形態", "米国ワイオミング州のリミテッド・ライアビリティ・カンパニー（LLC）"],
  ["所在地", SITE.addressLine],
  ["事業内容", JA_BUSINESS],
  ["契約の主体", `${SITE.legalName}（米国）。日本国内に法人、事務所、従業員はありません。`],
  ["対応言語", "日本語（翻訳を併用）、英語、フランス語"],
  ["お問い合わせ", `${SITE.email} ・ ${SITE.url.replace("https://", "")}/ja`],
];

const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Plus+Jakarta+Sans:wght@500;600&display=swap">
<style>
@page { size: A4; margin: 12mm 14mm; }
* { box-sizing: border-box; }
body { margin: 0; font: 8.6pt/1.55 "Plus Jakarta Sans", "Noto Sans JP", "Yu Gothic", sans-serif; color: #111113; letter-spacing: 0.02em; }
.top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 1.2pt solid #111113; padding-bottom: 6pt; }
.brand { font-weight: 600; font-size: 15pt; letter-spacing: 0.08em; }
.kind { font-size: 9pt; color: #56565c; }
h1 { font-size: 16pt; font-weight: 500; letter-spacing: -0.01em; margin: 9pt 0 1pt; line-height: 1.2; }
.lead { font-size: 9.6pt; margin: 0 0 7pt; }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; vertical-align: top; border-bottom: 0.5pt solid #c9c5bc; padding: 3pt 0; }
th { width: 22%; font-weight: 500; color: #56565c; }
h2 { font-size: 9.4pt; font-weight: 700; margin: 9pt 0 3pt; }
.two { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8pt; }
.box { border: 0.5pt solid #c9c5bc; padding: 7pt 8pt; border-radius: 4pt; }
.box p { margin: 2pt 0 0; }
.label { font-size: 7.6pt; color: #56565c; letter-spacing: 0.06em; }
ol.levels { padding: 0; margin: 0; list-style: none; }
ol.levels li { border-bottom: 0.5pt solid #c9c5bc; padding: 2pt 0; font-size: 7.9pt; display: grid; grid-template-columns: 16% 1fr; }
ol.levels li.aim { color: #111113; } ol.levels li:not(.aim) { color: #56565c; }
.note { font-size: 7.6pt; color: #56565c; margin: 3pt 0 0; }
.lvl { color: #c8402a; font-size: 7.6pt; letter-spacing: 0.04em; }
ul.sys { padding: 0; margin: 0; list-style: none; columns: 2; column-gap: 12pt; }
ul.sys li { break-inside: avoid; font-size: 7.8pt; margin-bottom: 2pt; }
ul.sys b { font-weight: 600; }
.foot { margin-top: 7pt; border-top: 0.5pt solid #c9c5bc; padding-top: 5pt; font-size: 7.6pt; color: #56565c; display: flex; justify-content: space-between; }
</style></head><body>
<div class="top"><span class="brand">KUCHIMOTO LLC</span><span class="kind">会社概要 ・ Company profile</span></div>
<h1>${esc(HOME.ja.title)}</h1>
<p class="lead">${esc(HOME.ja.sub)}</p>
<table>${facts.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>
<h2>ポートフォリオ</h2>
<ul class="sys">${PROJECTS.map((p) => `<li><b>${esc(p.name)}</b>（${esc(p.domain)}）<span class="lvl">${p.direction ? ` レベル${p.direction.level}・目標` : ""}</span><br>${esc(JA_PROJECTS[p.slug]?.short ?? "")}</li>`).join("")}</ul>
<p class="note">${esc(DIRECTION.ja.connected)}</p>
<h2>${esc(DIRECTION.ja.levelsLabel)}</h2>
<ol class="levels">${DIRECTION.ja.levels.map((l, i) => `<li class="${i >= 3 ? "aim" : ""}"><span>${esc(DIRECTION.ja.level)}${i + 1}</span><span>${esc(l)}</span></li>`).join("")}</ol>
<p class="note">${esc(DIRECTION.ja.levelsNote)}</p>
<h2>研究、エンジニアリング、コンサルティング</h2>
<div class="two">
  <div class="box"><span class="label">${esc(RESEARCH.ja.practice)}</span><p>${esc(RESEARCH.ja.lead)}</p><p>${esc(RESEARCH.ja.method[1][1])}</p></div>
  <div class="box"><span class="label">${esc(JA_ENGINEERING.practice)}</span><p>${esc(JA_STUDIO.lead)}</p><p>各案件の範囲は書面のご提案で確定します。時間単位でのご請求は行いません。</p></div>
  <div class="box"><span class="label">${esc(JA_CONSULTING.practice)}</span><p>${esc(JA_CONSULTING.lead)}</p><p>新興国の確立した企業と、海外の資金提供者をつなぐ資金調達・取引アドバイザリーも行います。</p></div>
</div>
<div class="foot"><span>${esc(SITE.legalName)} ・ ${esc(SITE.addressLine)} ・ ${esc(SITE.email)}</span><span>2026年12月現在</span></div>
</body></html>`;

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
const out = join(root, "public", "docs", "kuchimoto-company-profile-ja.pdf");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, pdf);
console.log(`profile: ${out} (${Math.round(pdf.length / 1024)} KB)`);
