// 以 CSL 1.0.2 schema 驗證樣式檔。
//
// 樣式使用 CSL-M 的多重 layout，schema 只允許一個；因此每次只保留一個 layout（並移除其
// locale 屬性）再驗證，逐一涵蓋所有語言。其餘部分都須完全符合 1.0.2。
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "../scripts/build-with-period.mjs";
import { buildJournal, journal } from "../scripts/build-journal.mjs";
import { styleXml } from "./lib/render.mjs";

const SCHEMA = fileURLToPath(
  new URL("./vendor/schema/csl.rng", import.meta.url),
);

const xmllint = (...args) => {
  const [input, ...options] = args;
  return spawnSync("xmllint", ["--noout", "--nonet", ...options, "-"], {
    input,
    encoding: "utf8",
  });
};

// 本機未安裝 xmllint 時略過；CI 一律執行，未安裝即為失敗
const installed = !spawnSync("xmllint", ["--version"]).error;
const skip = !installed && !process.env.CI && "未安裝 xmllint";

const LAYOUT = /[ \t]*<layout\b[^>]*>[\s\S]*?<\/layout>\n?/g;

/** citation 與 bibliography 各只保留第 index 個 layout */
const keepLayout = (xml, index) =>
  xml.replace(/<(citation|bibliography)\b[^>]*>[\s\S]*?<\/\1>/g, (element) => {
    let i = 0;
    return element.replace(LAYOUT, (layout) =>
      i++ === index ? layout.replace(/ locale="[^"]*"/, "") : "",
    );
  });

const localesOf = (xml, element) => {
  const [content] = xml.match(
    new RegExp(`<${element}\\b[^>]*>[\\s\\S]*?</${element}>`),
  );
  return content
    .match(LAYOUT)
    .map((layout) => layout.match(/ locale="([^"]*)"/)?.[1] ?? "預設（中文）");
};

for (const [name, xml] of [
  ["無句號版", styleXml],
  ["有句號版", build(styleXml)],
  [`${journal.name}版`, buildJournal(styleXml)],
]) {
  test(`${name} 的 citation 與 bibliography 有相同的語言`, () => {
    assert.deepEqual(
      localesOf(xml, "citation"),
      localesOf(xml, "bibliography"),
    );
  });

  localesOf(xml, "citation").forEach((locale, index) => {
    test(`${name} 符合 CSL 1.0.2：${locale}`, { skip }, () => {
      const { status, stderr, error } = xmllint(
        keepLayout(xml, index),
        "--relaxng",
        SCHEMA,
      );
      assert.ifError(error);
      assert.equal(status, 0, stderr);
    });
  });
}
