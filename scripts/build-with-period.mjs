// 由主樣式產生「有句號」版：註腳引註結尾自帶句號，中日文用「。」，英德法文用「.」。
//
//   pnpm build      # 寫入 dist/
//
// 平時不需自行執行：.github/workflows/build.yml 會在樣式檔變更後自動產生並提交。
//
// 只用文字取代、不重新序列化 XML，以保留來源檔的註解與排版。每一處取代都檢查出現次數，
// 來源檔的結構若改變，會直接報錯，不會產生漏加句號的檔案。
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));

export const SOURCE = "src/taiwan-law-journals-citation.csl";
export const OUTPUT = "dist/taiwan-law-journals-citation-with-period.csl";

export const SOURCE_PATH = at(SOURCE);
export const OUTPUT_PATH = at(OUTPUT);

/** 各語言 layout 的結尾句號；空字串代表無 locale 的預設 layout（中文） */
export const PERIODS = { "": "。", ja: "。", en: ".", de: ".", fr: "." };

/** 檔頭的說明 */
export const NOTE = `  ※ 本檔為「有句號」版，由 scripts/build-with-period.mjs 依 ${SOURCE}
    自動產生，請勿直接修改。與來源檔只有兩處不同：<info> 的名稱與網址，以及註腳引註結尾
    自帶句號（中日文用「。」，英德法文用「.」）。因此，下文「架構說明」第 3 點不適用於本檔。
`;

/** 取代恰好出現 count 次的字串；次數不符即報錯，並指出應更新的 script */
export function replaceExactly(
  text,
  from,
  to,
  count,
  what,
  script = "scripts/build-with-period.mjs",
) {
  const parts = text.split(from);
  if (parts.length - 1 !== count) {
    throw new Error(
      `${what}：預期出現 ${count} 次，實際 ${parts.length - 1} 次。來源檔的結構可能已改變，請一併更新 ${script}。`,
    );
  }
  return parts.join(to);
}

/** 在 <citation> 的每個 <layout> 加上 suffix */
function addPeriods(citation) {
  const seen = [];
  const result = citation.replace(/<layout\b([^>]*)>/g, (_, attrs) => {
    const locale = attrs.match(/\blocale="([^"]*)"/)?.[1] ?? "";
    if (/\bsuffix=/.test(attrs)) {
      throw new Error(
        `<citation> 的 layout（locale="${locale}"）已有 suffix。`,
      );
    }
    if (!(locale in PERIODS)) {
      throw new Error(`未定義 locale="${locale}" 的句號，請補在 PERIODS。`);
    }
    seen.push(locale);
    return `<layout suffix="${PERIODS[locale]}"${attrs}>`;
  });
  const expected = Object.keys(PERIODS).sort().join();
  if (seen.sort().join() !== expected) {
    throw new Error(
      `<citation> 的 layout 語言為「${seen}」，與 PERIODS 的「${expected}」不符。`,
    );
  }
  return result;
}

export function build(source) {
  let csl = source;

  csl = replaceExactly(
    csl,
    "<!--\n  依「TSSCI",
    `<!--\n${NOTE}\n  依「TSSCI`,
    1,
    "檔頭註解",
  );
  csl = replaceExactly(csl, "</title>", "（有句號）</title>", 1, "<title>");
  csl = replaceExactly(
    csl,
    "</title-short>",
    "（有句號）</title-short>",
    1,
    "<title-short>",
  );
  // <id> 與 rel="self"
  csl = replaceExactly(csl, `/main/${SOURCE}`, `/main/${OUTPUT}`, 2, "網址");

  const start = csl.indexOf("<citation\n");
  const end = csl.indexOf("</citation>");
  if (start < 0 || end < start) throw new Error("找不到 <citation>。");
  return (
    csl.slice(0, start) + addPeriods(csl.slice(start, end)) + csl.slice(end)
  );
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, build(readFileSync(SOURCE_PATH, "utf8")));
  console.log(`已產生 ${OUTPUT}`);
}
