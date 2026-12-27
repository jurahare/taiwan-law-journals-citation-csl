// 檢查「有句號」版：除註腳結尾的句號外，輸出須與主樣式完全相同。
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { describe, test } from "node:test";
import { PERIODS, build } from "../scripts/build-with-period.mjs";
import { d, filler, n } from "./lib/csl-json.mjs";
import { renderBibliography, renderNotes, styleXml } from "./lib/render.mjs";

const withPeriod = build(styleXml);

const plain = (html) => html.replace(/<[^>]+>/g, "");

/** 主樣式的輸出加上句號；已以「.」結尾者不重複 */
const addPeriod = (html, language) => {
  const period = PERIODS[language.split("-")[0]] ?? PERIODS[""];
  return period === "." && plain(html).endsWith(".") ? html : html + period;
};

const casesDir = new URL("./cases/", import.meta.url);
for (const file of readdirSync(casesDir).filter((f) => f.endsWith(".mjs"))) {
  const { default: cases } = await import(new URL(file, casesDir));
  test(`${file} 的案例只多出句號`, () => {
    for (const c of cases) {
      const items = [...c.items, filler];
      assert.deepEqual(
        renderBibliography(items, withPeriod),
        renderBibliography(items),
        `${c.rule} 的參考文獻清單`,
      );
      if (c.bibliography !== undefined) continue;
      const notes = c.notes ?? [{ cites: [{ id: c.items[0].id, ...c.cite }] }];
      const lastId = notes.at(-1).cites.at(-1).id;
      const { language } = items.find((it) => it.id === lastId);
      assert.equal(
        renderNotes(items, notes, withPeriod).at(-1),
        addPeriod(renderNotes(items, notes).at(-1), language),
        `${c.rule} ${c.name ?? ""}`,
      );
    }
  });
}

describe("句號", () => {
  const book = (id, language, family, title) => ({
    id,
    type: "book",
    language,
    author: [n(family, "A")],
    title,
    issued: d(2020),
  });
  const items = [
    book("zh", "zh", "張", "甲書"),
    book("ja", "ja", "王", "乙書"),
    book("en", "en", "Lee", "Book"),
    book("de", "de", "Muster", "Buch"),
    book("fr", "fr", "Exemple", "Livre"),
  ];
  const render = (...cites) =>
    plain(renderNotes(items, [{ cites }], withPeriod)[0]);

  for (const [ids, period] of [
    [["zh"], "。"],
    [["ja"], "。"],
    [["en"], "."],
    [["de"], "."],
    [["fr"], "."],
    [["zh", "en"], "."],
    [["en", "zh"], "。"],
    [["ja", "de"], "."],
    [["de", "ja"], "。"],
  ]) {
    test(`${ids.join("＋")} 以「${period}」結尾，且只出現在結尾`, () => {
      const out = render(...ids.map((id) => ({ id })));
      assert.match(out, period === "。" ? /[^。.]。$/ : /[^。.]\.$/);
      assert.equal(out.split("。").length - 1, period === "。" ? 1 : 0);
    });
  }

  test("句號在引註的後綴之後", () => {
    const suffix = " (discussing X)";
    assert.ok(render({ id: "en", suffix }).endsWith("(discussing X)."));
    assert.ok(render({ id: "zh", suffix: "，同旨" }).endsWith("，同旨。"));
  });
});

test("來源檔結構改變時報錯，不產生漏加句號的檔案", () => {
  const removed = styleXml.replace('<layout delimiter="; " locale="fr">', "");
  assert.throws(() => build(removed), /PERIODS/);
  const added = styleXml.replace(
    '<layout delimiter="; " locale="fr">',
    '<layout delimiter="; " locale="it">',
  );
  assert.throws(() => build(added), /locale="it"/);
});
