// 產生投稿 zotero-chinese/styles 用的期刊版，目前只有《臺北大學法學論叢》。dist/zotero-chinese/
// 之下的目錄與該 repo 的 src/ 相同，可直接複製：
//
//   - 刊名.csl：由有句號版產生
//   - items.json、cites.json：網站預覽用的文獻與引註，取自 test/cases/ 註明 sample 的案例
//
//   pnpm build      # 寫入 dist/
//
// 平時不需自行執行：.github/workflows/build.yml 會自動產生並提交。
//
// 引註格式與有句號版完全相同，只改檔頭說明與 <info>，並移除註解中含敏感用語（SENSITIVE）的
// 各行；其餘註解都保留。刊名、ISSN 與網址取自資料專案的 data/journals.json。<info> 的寫法
// 依 zotero-chinese/styles 的 CONTRIBUTING.md。
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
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

const OUTPUT_DIR = `dist/zotero-chinese/${journal.name}`;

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
  return removeSensitiveComments(csl);
}

/**
 * 在 zotero-chinese 可能屬於敏感內容的用語。該 repo 曾將「中央研究院」「國立」改寫，因此不使用
 * 機關全銜，也不提及中央機關與民國紀年；裁判以地方法院為例。
 */
export const SENSITIVE =
  /民國|國立|中央|國科會|總統|立法院|行政院|司法院|憲法法庭|憲判字|大法官|釋憲|釋字|最高法院|最高行政法院|大理院|[內財]政部/;

/** 移除註解中含敏感用語的各行，保留同一註解的其他行；沒有剩餘內容時，移除整個註解 */
export const removeSensitiveComments = (xml) =>
  xml.replace(
    /([ \t]*)<!--([\s\S]*?)-->([ \t]*\n)?/g,
    (comment, indent, body, end = "") => {
      if (!SENSITIVE.test(body)) return comment;
      const kept = body
        .split("\n")
        .filter((line) => !SENSITIVE.test(line))
        .join("\n")
        .trim();
      return kept ? `${indent}<!-- ${kept} -->${end}` : "";
    },
  );

const CASE_FILES = ["2-zh", "3-en", "4-de", "5-ja", "6-fr"];

/** 後續引註（前註、Id.）的示範；id 的格式見 buildSamples() */
const FOLLOW_UPS = [
  [{ id: "tulr.2.8.1:1", locator: "115", label: "page" }],
  [{ id: "tulr.3.5:1", locator: "740", label: "page" }],
  [{ id: "tulr.3.5:1", locator: "742", label: "page" }],
  [{ id: "tulr.4.4:1", locator: "12", label: "page" }],
  [
    { id: "tulr.2.7.1:1", locator: "45", label: "page" },
    { id: "tulr.2.8.2.3:1", locator: "75", label: "page" },
  ],
];

/** 由註明 sample 的案例產生 items.json 與 cites.json 的內容 */
export async function buildSamples() {
  const items = [];
  const cites = [];
  const count = {};
  for (const file of CASE_FILES) {
    const { default: cases } = await import(`../test/cases/${file}.mjs`);
    for (const c of cases.filter(({ sample }) => sample)) {
      if (c.items.length !== 1 || c.notes) {
        throw new Error(`${c.rule}：sample 只能用於單筆文獻的首次引註。`);
      }
      count[c.rule] = (count[c.rule] ?? 0) + 1;
      const id = `tulr.${c.rule}:${count[c.rule]}`;
      items.push({ ...c.items[0], id });
      cites.push([{ id, ...c.cite }]);
    }
  }
  return { items, cites: [...cites, ...FOLLOW_UPS] };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const { items, cites } = await buildSamples();
  const json = (value) => `${JSON.stringify(value, null, "\t")}\n`;
  const files = {
    [`${journal.name}.csl`]: buildJournal(readFileSync(SOURCE_PATH, "utf8")),
    "items.json": json(items),
    "cites.json": json(cites),
  };
  const dir = new URL(`../${OUTPUT_DIR}/`, import.meta.url);
  mkdirSync(dir, { recursive: true });
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(new URL(encodeURIComponent(name), dir), content);
  }
  console.log(`已產生 ${OUTPUT_DIR}/`);
}
