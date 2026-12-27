// 測試與驗證共用的路徑。樣式檔名由使用者決定；改名時只需改這裡，
// 或以環境變數 CSL_STYLE 指定其他檔案。
import { fileURLToPath } from "node:url";

export const STYLE_PATH =
  process.env.CSL_STYLE ??
  fileURLToPath(
    new URL("../../src/taiwan-law-journals-citation.csl", import.meta.url),
  );

export const LOCALES_DIR = fileURLToPath(
  new URL("../vendor/locales/", import.meta.url),
);
