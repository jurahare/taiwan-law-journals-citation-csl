// 檢查投稿用的期刊版：引註格式須與有句號版完全相同，<info> 須符合 zotero-chinese 的規範。
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  SENSITIVE,
  buildJournal,
  buildSamples,
  journal,
  removeSensitiveComments,
} from "../scripts/build-journal.mjs";
import { build } from "../scripts/build-with-period.mjs";
import { renderNotes, styleXml } from "./lib/render.mjs";

const csl = buildJournal(styleXml);
const afterInfo = (xml) => xml.slice(xml.indexOf("</info>"));

const removeComments = (xml) => xml.replace(/\s*<!--[\s\S]*?-->/g, "");

test("<info> 與註解以外的樣式內容與有句號版相同", () => {
  const expected = removeComments(afterInfo(build(styleXml)));
  assert.ok(expected.includes("<citation"));
  assert.equal(removeComments(afterInfo(csl)), expected);
});

test("只移除註解中含敏感用語的各行", () => {
  const xml = [
    "  <!-- 保留 -->",
    "  <!-- 首行",
    "       民國紀年 -->",
    "  <!-- 釋字第1號 -->",
    "  <text />",
    "",
  ].join("\n");
  assert.equal(
    removeSensitiveComments(xml),
    "  <!-- 保留 -->\n  <!-- 首行 -->\n  <text />\n",
  );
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

const samples = await buildSamples();

test("樣式檔與示例文獻不含敏感用語", () => {
  assert.doesNotMatch(csl, SENSITIVE);
  assert.doesNotMatch(JSON.stringify(samples), SENSITIVE);
});

test("示例引註所引的文獻均存在，且都有輸出", () => {
  const { items, cites } = samples;
  const ids = new Set(items.map(({ id }) => id));
  assert.equal(ids.size, items.length);
  for (const { id } of cites.flat()) assert.ok(ids.has(id), id);
  const notes = renderNotes(
    items,
    cites.map((c) => ({ cites: c })),
    csl,
  );
  assert.equal(notes.length, cites.length);
  for (const note of notes) {
    assert.doesNotMatch(note, /CSL STYLE ERROR|undefined|^\s*$/);
  }
});

test("來源檔的 <info> 改變時報錯", () => {
  const changed = styleXml.replace('<category field="law" />', "");
  assert.throws(() => buildJournal(changed), /build-journal\.mjs/);
});
