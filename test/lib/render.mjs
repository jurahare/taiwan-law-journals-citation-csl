// 以 citeproc-js 依序處理註腳，模擬 Zotero 在文書處理器中的行為。
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import CSL from "citeproc";
import { LOCALES_DIR, STYLE_PATH } from "./paths.mjs";

if (!existsSync(STYLE_PATH)) {
  throw new Error(
    `找不到樣式檔：${STYLE_PATH}\n請將樣式檔放在該處，或以環境變數 CSL_STYLE 指定路徑。`,
  );
}
export const styleXml = readFileSync(STYLE_PATH, "utf8");

const locales = Object.fromEntries(
  readdirSync(LOCALES_DIR)
    .filter((f) => f.startsWith("locales-") && f.endsWith(".xml"))
    .map((f) => [f.slice(8, -4), readFileSync(join(LOCALES_DIR, f), "utf8")]),
);

// citeproc-js 可能以 "zh"、"zh-TW" 等形式要求 locale
function retrieveLocale(lang) {
  if (locales[lang]) return locales[lang];
  const base = lang.split("-")[0];
  const hit = Object.keys(locales).find((k) => k.split("-")[0] === base);
  return hit ? locales[hit] : false;
}

function makeEngine(items, style) {
  const byId = Object.fromEntries(items.map((it) => [String(it.id), it]));
  const sys = {
    retrieveLocale,
    retrieveItem: (id) => byId[String(id)],
  };
  const engine = new CSL.Engine(sys, style, "zh-TW");
  engine.setOutputFormat("html");
  return engine;
}

/**
 * 依序處理註腳，回傳每個註腳的最終輸出（HTML）。
 * @param {object[]} items CSL-JSON 項目
 * @param {Array<{noteIndex?: number, cites: object[]}>} notes
 *   cites 的每一項為 citeproc-js 的 citationItem（id、locator、label、prefix、suffix…）
 * @param {string} [style] 樣式檔內容，預設為主樣式
 */
export function renderNotes(items, notes, style = styleXml) {
  const engine = makeEngine(items, style);
  const processed = []; // [citationID, noteIndex]
  const outputs = [];
  notes.forEach((note, i) => {
    const noteIndex = note.noteIndex ?? i + 1;
    const citation = {
      citationID: `c${i}`,
      citationItems: note.cites,
      properties: { noteIndex },
    };
    const [, updates] = engine.processCitationCluster(citation, processed, []);
    processed.push([citation.citationID, noteIndex]);
    // 新增註腳可能使先前註腳的輸出改變（如 disambiguate），一併更新
    for (const [index, html] of updates) outputs[index] = html;
  });
  return outputs;
}

/** 產生參考文獻清單，回傳各筆 HTML（不含外層 div）。 */
export function renderBibliography(items, style = styleXml) {
  const engine = makeEngine(items, style);
  engine.updateItems(items.map((it) => String(it.id)));
  const [, entries] = engine.makeBibliography();
  return entries.map((e) =>
    e.replace(/^\s*<div class="csl-entry">/, "").replace(/<\/div>\s*$/, ""),
  );
}
