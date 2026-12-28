// 由有句號版產生投稿 zotero-chinese/styles 用的期刊版，目前只有《臺北大學法學論叢》。
//
//   pnpm build      # 寫入 dist/
//
// 平時不需自行執行：.github/workflows/build.yml 會自動產生並提交。
//
// 引註格式與有句號版完全相同，只改檔頭註解與 <info>。刊名、ISSN 與網址取自資料專案的
// data/journals.json。<info> 的寫法依 zotero-chinese/styles 的 CONTRIBUTING.md。
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import guide from "taiwan-law-journals-citation-data/citation-style.json" with { type: "json" };
import journals from "taiwan-law-journals-citation-data/journals.json" with { type: "json" };
import {
  NOTE,
  OUTPUT,
  SOURCE,
  SOURCE_PATH,
  build,
  replaceExactly,
} from "./build-with-period.mjs";

const JOURNAL_ID = "TULR";

export const journal = journals.find(({ id }) => id === JOURNAL_ID);
if (!journal) throw new Error(`journals.json 沒有 ${JOURNAL_ID}。`);

const JOURNAL_OUTPUT = `dist/${journal.name}.csl`;
export const JOURNAL_OUTPUT_PATH = fileURLToPath(
  new URL(`../${JOURNAL_OUTPUT}`, import.meta.url),
);

const REPO = "https://github.com/jurahare/taiwan-law-journals-citation-csl";
const WITH_PERIOD_URL = `https://raw.githubusercontent.com/jurahare/taiwan-law-journals-citation-csl/refs/heads/main/${OUTPUT}`;
const GUIDE_URL = guide.sourceDataIntroduction.sourceURI;

const escapeXml = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");

export function buildJournal(source) {
  const { name, issn, sourceURI } = journal;
  const styleUrl = `https://zotero-chinese.com/styles/${name}`;
  const [year, month, day] = guide.sourceDataIntroduction.lastUpdated
    .split("-")
    .map(Number);

  let csl = build(source);
  const replace = (from, to, count, what) => {
    csl = replaceExactly(
      csl,
      from,
      to,
      count,
      what,
      "scripts/build-journal.mjs",
    );
  };

  replace(
    NOTE,
    `  ※※ 請勿手動維護本檔 ※※
  本檔由 ${REPO}
  的 scripts/build-journal.mjs 自動產生，手動修改會在下次產生時被覆寫。需要修改時：
    - 引註格式：改 ${SOURCE}。
    - 刊名、ISSN、該刊公告的網址：改 taiwan-law-journals-citation-data 的
      data/journals.json，發版後再更新 CSL 專案的依賴。
    - 本段註解與其他樣式資訊：改 scripts/build-journal.mjs。

  本檔供投稿 zotero-chinese/styles。引註格式與「有句號」版完全相同：註腳引註結尾自帶句號
  （中日文用「。」，英德法文用「.」）。因此，下文「架構說明」第 3 點不適用於本檔。
`,
    1,
    "檔頭註解",
  );
  replace(
    "<title>法學期刊引註格式凡例（有句號）</title>",
    `<title>${escapeXml(name)}</title>`,
    1,
    "<title>",
  );
  replace(
    "    <title-short>法學期刊引註（有句號）</title-short>\n",
    "",
    1,
    "<title-short>",
  );
  // <id> 與 rel="self"
  replace(WITH_PERIOD_URL, escapeXml(styleUrl), 2, "網址");
  // zotero-chinese 的網站只顯示第一個 documentation 連結，故將該刊公告的《凡例》列於首位
  const documentation = (url) =>
    `    <link\n      rel="documentation"\n      href="${escapeXml(url)}"\n    />\n`;
  replace(
    documentation(REPO) + documentation(GUIDE_URL),
    documentation(sourceURI) + documentation(REPO),
    1,
    "documentation 連結",
  );
  replace(
    '    <category field="law" />\n',
    `    <category field="law" />\n    <issn>${escapeXml(issn)}</issn>\n`,
    1,
    "<issn>",
  );
  // zotero-chinese 的 schema 只接受 http 的授權網址，且須附說明文字
  replace(
    '<rights license="https://creativecommons.org/licenses/by-sa/3.0/" />',
    '<rights license="http://creativecommons.org/licenses/by-sa/3.0/">This work is licensed under a Creative Commons Attribution-ShareAlike 3.0 License</rights>',
    1,
    "<rights>",
  );
  const summary = csl.match(/<summary>[\s\S]*?<\/summary>/)?.[0];
  replace(
    summary,
    `<summary>《${escapeXml(name)}》採用的《法學期刊引註格式凡例》（${year} 年 ${month} 月 ${day} 日修訂）。本樣式依各刊共同的通用版製作，並非期刊官方所製。德文規則 4.9 的轉引涉及兩筆文獻，無法單以一筆文獻表示。</summary>`,
    1,
    "<summary>",
  );
  return csl;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  mkdirSync(dirname(JOURNAL_OUTPUT_PATH), { recursive: true });
  writeFileSync(
    JOURNAL_OUTPUT_PATH,
    buildJournal(readFileSync(SOURCE_PATH, "utf8")),
  );
  console.log(`已產生 ${JOURNAL_OUTPUT}`);
}
