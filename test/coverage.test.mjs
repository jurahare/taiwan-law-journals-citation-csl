// 檢查「語言 × 文獻類型」：Zotero 各類型常用的欄位，填了就應輸出。
//
// notes.test.mjs 的案例取自《凡例》範例，範例沒有的類型不會測到；類型未在樣式中分派時，會落入
// 書籍等預設格式，刊名、網址等欄位就會無聲消失。本檔只檢查欄位有無輸出，不檢查格式。
//
// 刻意不輸出或尚未支援者，列於 OMITTED 並註明理由；日後已會輸出時，測試會要求移除。
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { d, n } from "./lib/csl-json.mjs";
import { renderNotes } from "./lib/render.mjs";

const LANGUAGES = ["zh", "en", "de", "ja", "fr"];

/** 各類型應輸出的欄位（title 一律檢查）；類型為 Zotero 可產生者 */
const FIELDS = {
  "article-journal": ["container-title"],
  "article-magazine": ["container-title"],
  "article-newspaper": ["container-title"],
  article: ["container-title"],
  chapter: ["container-title"],
  "paper-conference": ["container-title"],
  "entry-dictionary": ["container-title"],
  "entry-encyclopedia": ["container-title"],
  webpage: ["container-title", "URL"],
  post: ["container-title", "URL"],
  "post-weblog": ["container-title", "URL"],
  book: [],
  thesis: [],
  report: [],
  document: [],
  manuscript: [],
  speech: [],
};

/** 不輸出的欄位：語言 → 類型 → { 欄位: 理由 } */
const noEntry = {
  "container-title": "《凡例》未規定辭典、百科全書，暫依預設格式",
};
const OMITTED = {
  zh: {
    "paper-conference": {
      "container-title": "2.9 列研討會名稱，填 event-title",
    },
    "entry-dictionary": noEntry,
    "entry-encyclopedia": noEntry,
  },
  en: {
    "entry-dictionary": noEntry,
    "entry-encyclopedia": noEntry,
  },
  de: {
    webpage: { "container-title": "4.10 無作者時才列網站名稱" },
    post: { "container-title": "4.10 無作者時才列網站名稱" },
    "post-weblog": { "container-title": "4.10 無作者時才列網站名稱" },
    "entry-dictionary": noEntry,
    "entry-encyclopedia": noEntry,
  },
  ja: {
    article: { "container-title": "《凡例》未規定日文預印本，暫依預設格式" },
    "article-newspaper": {
      "container-title": "《凡例》未規定日文報紙，暫依預設格式",
    },
    "entry-dictionary": noEntry,
    "entry-encyclopedia": noEntry,
  },
  fr: {},
};

// 各欄位的值互不包含，以便由輸出判斷是哪個欄位
const VALUES = {
  title: "TITLE",
  "container-title": "CONTAINER",
  URL: "https://example.org/url",
};

const render = (language, type) =>
  renderNotes(
    [
      {
        id: "a",
        type,
        language,
        ...VALUES,
        "container-title-short": VALUES["container-title"],
        author: [n("Chang", "San")],
        volume: "5",
        issue: "6",
        page: "77-88",
        issued: d(2020, 1, 2),
        accessed: d(2026, 1, 2),
      },
    ],
    [{ cites: [{ id: "a" }] }],
  )[0];

for (const language of LANGUAGES) {
  describe(language, () => {
    for (const [type, fields] of Object.entries(FIELDS)) {
      test(type, () => {
        const output = render(language, type);
        const omitted = OMITTED[language][type] ?? {};
        for (const field of ["title", ...fields]) {
          const printed = output.includes(VALUES[field]);
          if (field in omitted) {
            assert.ok(!printed, `已會輸出 ${field}，請自 OMITTED 移除`);
          } else {
            assert.ok(printed, `沒有輸出 ${field}：${output}`);
          }
        }
      });
    }
  });
}

test("OMITTED 只列 FIELDS 所檢查的項目", () => {
  for (const [language, types] of Object.entries(OMITTED)) {
    for (const [type, omitted] of Object.entries(types)) {
      for (const field of Object.keys(omitted)) {
        assert.ok(
          FIELDS[type]?.includes(field),
          `${language} ${type} ${field}`,
        );
      }
    }
  }
});
