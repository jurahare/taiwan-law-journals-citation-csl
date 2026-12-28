// 檢查投稿用的期刊版：引註格式須與有句號版完全相同，<info> 須符合 zotero-chinese 的規範。
import assert from "node:assert/strict";
import { test } from "node:test";
import { buildJournal, journal } from "../scripts/build-journal.mjs";
import { build } from "../scripts/build-with-period.mjs";
import { styleXml } from "./lib/render.mjs";

const csl = buildJournal(styleXml);
const afterInfo = (xml) => xml.slice(xml.indexOf("</info>"));

test("<info> 以外的樣式內容與有句號版相同", () => {
  assert.ok(afterInfo(csl).includes("<citation"));
  assert.equal(afterInfo(csl), afterInfo(build(styleXml)));
});

test("檔案開頭提醒不要手動維護", () => {
  assert.match(csl, /^<\?xml [^>]*\?>\n<!--\n {2}※※ 請勿手動維護本檔 ※※\n/);
});

test("刊名、網址、ISSN 取自 journals.json", () => {
  const url = `https://zotero-chinese.com/styles/${journal.name}`;
  assert.ok(csl.includes(`<title>${journal.name}</title>`));
  assert.ok(csl.includes(`<id>${url}</id>`));
  assert.ok(csl.includes(`<issn>${journal.issn}</issn>`));
  // 網站只顯示第一個 documentation 連結
  assert.equal(
    csl.match(/rel="documentation"\s+href="([^"]*)"/)[1],
    journal.sourceURI,
  );
});

// zotero-chinese 的 CI 以 CSL-M schema 驗證，只接受這種寫法
test("<rights> 使用 http 的授權網址並附說明文字", () => {
  assert.match(
    csl,
    /<rights license="http:\/\/creativecommons\.org\/licenses\/by-sa\/3\.0\/">[^<]+<\/rights>/,
  );
});

// zotero-chinese 曾將「中央研究院」「國立」改寫，因此投稿的檔案不使用機關全銜
test("不含機關全銜", () => {
  assert.doesNotMatch(csl, /國立|中央研究院|國科會/);
});

test("來源檔的 <info> 改變時報錯", () => {
  const changed = styleXml.replace('<category field="law" />', "");
  assert.throws(() => buildJournal(changed), /build-journal\.mjs/);
});
