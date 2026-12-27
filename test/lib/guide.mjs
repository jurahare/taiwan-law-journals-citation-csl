// 讀取《凡例》資料（taiwan-law-journals-citation-data）的範例，供一致性測試使用。
import guide from "taiwan-law-journals-citation-data/citation-style.json" with { type: "json" };
import { normalize, stripFinalPeriod } from "./normalize.mjs";

/** 比對用的形式，與註腳比對（notes.test.mjs）相同：保留格式，去除結尾句號 */
export const comparable = (html) => stripFinalPeriod(normalize(html));

/** 不含格式標記的文字，供未收錄清單比對開頭 */
const plain = (html) => normalize(html).replace(/<[^>]+>/g, "");

const examples = [];
const codes = new Set();

const list = (value) => (value === undefined ? [] : [value].flat());

function visit(rules) {
  for (const r of rules) {
    codes.add(r.code);
    for (const html of [
      ...list(r.example),
      ...list(r.multipleTypeExample).flatMap((group) => list(group.example)),
    ]) {
      examples.push({
        rule: r.code,
        text: plain(html),
        comparable: comparable(html),
      });
    }
    visit(list(r.rule));
  }
}
visit(guide.rule);

export { codes, examples };
