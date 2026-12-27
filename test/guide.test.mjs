// 檢查測試案例與《凡例》資料是否一致：案例的預期值確實出自《凡例》，且《凡例》的每則
// 範例都有案例或列為未收錄。本檔不產生引註；樣式輸出由 notes.test.mjs 檢查。
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { describe, test } from "node:test";
import { codes, comparable, examples } from "./lib/guide.mjs";

const casesDir = new URL("./cases/", import.meta.url);
const files = await Promise.all(
  readdirSync(casesDir)
    .filter((f) => f.endsWith(".mjs"))
    .sort()
    .map(async (file) => {
      const { default: cases, uncovered = [] } = await import(
        new URL(file, casesDir)
      );
      return { file, cases, uncovered };
    }),
);

const expected = (c) => c.expect ?? c.bibliography;
const label = (c) => `${c.rule} ${c.name ?? expected(c)}`;
const report = (title, lines) =>
  assert.equal(lines.length, 0, `${title}\n${lines.join("\n")}`);

/** 同一條號下，與 html 相同的範例 */
const find = (rule, html) =>
  examples.filter((e) => e.rule === rule && e.comparable === comparable(html));

/** 未收錄清單的一項所指的範例：同一條號下，以該文字開頭者 */
const findByStart = (rule, start) =>
  examples.filter((e) => e.rule === rule && e.text.startsWith(start));

test("資料中有範例", () => {
  assert.ok(examples.length > 0);
});

for (const { file, cases, uncovered } of files) {
  describe(file, () => {
    test("條號存在於《凡例》", () => {
      report(
        "資料中沒有這些條號：",
        [...cases.map(label), ...uncovered.map((u) => u.rule)].filter(
          (s) => !codes.has(s.split(" ")[0]),
        ),
      );
    });

    test("source 與 adapted 不並用，且 adapted 註明理由", () => {
      report(
        "這些案例的註記有誤：",
        cases
          .filter((c) => c.adapted && (c.source || !c.adapted.reason))
          .map(label),
      );
    });

    test("預期值與《凡例》範例相同", () => {
      report(
        "同一條號下沒有相同的範例。請更正預期值，或以 adapted、source 註明：",
        cases
          .filter((c) => !c.source && !c.adapted)
          .filter((c) => find(c.rule, expected(c)).length === 0)
          .map(label),
      );
    });

    test("adapted.from 與《凡例》範例相同", () => {
      report(
        "同一條號下沒有與 adapted.from 相同的範例：",
        cases
          .filter((c) => c.adapted)
          .filter((c) => find(c.rule, c.adapted.from).length === 0)
          .map(label),
      );
    });

    test("預期值已與範例相同者，不再註明 source 或 adapted", () => {
      report(
        "這些案例的 source 或 adapted 已可移除：",
        cases
          .filter((c) => c.source || c.adapted)
          .filter((c) => find(c.rule, expected(c)).length > 0)
          .map(label),
      );
    });

    test("未收錄清單的每一項恰好對應一則範例，且註明理由", () => {
      report(
        "這些項目找不到範例、對應多則範例，或沒有理由：",
        uncovered.flatMap(({ rule, reason, examples: starts }) =>
          starts
            .filter((s) => !reason || findByStart(rule, s).length !== 1)
            .map((s) => `${rule} ${s}（${findByStart(rule, s).length} 則）`),
        ),
      );
    });
  });
}

test("每則範例不是有案例，就是列為未收錄，且不重複", () => {
  const covered = new Set(
    files.flatMap(({ cases }) =>
      cases.flatMap((c) =>
        c.source ? [] : find(c.rule, c.adapted?.from ?? expected(c)),
      ),
    ),
  );
  const listed = files.flatMap(({ uncovered }) =>
    uncovered.flatMap(({ rule, examples: starts }) =>
      starts.flatMap((s) => findByStart(rule, s)),
    ),
  );
  const show = (e) => `${e.rule} ${e.text}`;
  report(
    "這些範例沒有案例，也未列為未收錄：",
    examples.filter((e) => !covered.has(e) && !listed.includes(e)).map(show),
  );
  report(
    "這些範例已有案例，請自未收錄清單移除：",
    listed.filter((e) => covered.has(e)).map(show),
  );
  report(
    "這些範例在未收錄清單中重複：",
    listed.filter((e, i) => listed.indexOf(e) !== i).map(show),
  );
});
