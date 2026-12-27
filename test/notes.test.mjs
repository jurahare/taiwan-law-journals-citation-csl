// 以凡例範例檢查註腳輸出。案例定義於 test/cases/*.mjs，格式見 test/README.md。
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { describe, test } from "node:test";
import { filler } from "./lib/csl-json.mjs";
import { normalize, stripFinalPeriod } from "./lib/normalize.mjs";
import { renderBibliography, renderNotes } from "./lib/render.mjs";

const casesDir = new URL("./cases/", import.meta.url);
const files = existsSync(casesDir)
  ? readdirSync(casesDir)
      .filter((f) => f.endsWith(".mjs"))
      .sort()
  : [];

const comparable = (html) => stripFinalPeriod(normalize(html));

for (const file of files) {
  const { default: cases } = await import(new URL(file, casesDir));
  describe(file, () => {
    for (const c of cases) {
      const name = `${c.rule} ${
        c.name ??
        normalize(c.expect ?? c.bibliography)
          .replace(/<[^>]+>/g, "")
          .slice(0, 40)
      }`;
      test(name, { todo: c.todo }, () => {
        if (c.bibliography !== undefined) {
          const [entry] = renderBibliography(c.items);
          assert.equal(normalize(entry), normalize(c.bibliography));
          return;
        }
        const notes = c.notes ?? [
          { cites: [{ id: c.items[0].id, ...c.cite }] },
        ];
        // 一律附上填充項目，供 other() 產生「中間夾有其他文獻」的位置
        const outputs = renderNotes([...c.items, filler], notes);
        assert.equal(comparable(outputs.at(-1)), comparable(c.expect));
      });
    }
  });
}
