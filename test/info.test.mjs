// 檢查 <info> 中會影響安裝的欄位。
//
// Zotero 讀取 <id> 時不去除前後空白。Word 文件將樣式 id 存為 XML 屬性，其中的換行在
// 重新讀取時會變成空格，於是與已安裝樣式的 id 不符。schema 不會檢查出這個問題。
import assert from "node:assert/strict";
import { test } from "node:test";
import { build } from "../scripts/build-with-period.mjs";
import { buildJournal, journal } from "../scripts/build-journal.mjs";
import { styleXml } from "./lib/render.mjs";

const textOf = (xml, tag) =>
  xml.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`))?.[1];

for (const [name, xml] of [
  ["無句號版", styleXml],
  ["有句號版", build(styleXml)],
  [`${journal.name}版`, buildJournal(styleXml)],
]) {
  test(`${name} 的 <id> 與 rel="self" 完全相同`, () => {
    const [, self] = xml.match(/<link\s+rel="self"\s+href="([^"]*)"/);
    assert.equal(textOf(xml, "id"), self);
  });

  for (const tag of ["title", "title-short", "updated"]) {
    // 期刊版沒有 <title-short>
    if (textOf(xml, tag) === undefined) continue;
    test(`${name} 的 <${tag}> 前後沒有空白`, () => {
      assert.equal(textOf(xml, tag), textOf(xml, tag).trim());
    });
  }
}

test("各版本的 <id> 不同", () => {
  const ids = [styleXml, build(styleXml), buildJournal(styleXml)].map((xml) =>
    textOf(xml, "id"),
  );
  assert.equal(new Set(ids).size, ids.length);
});
