# 更新紀錄

格式依 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.1.0/)，版本號依[語意化版本](https://semver.org/lang/zh-TW/)。何種變更屬於哪一級，見 README「版本」。

## [Unreleased]

### 修正

- 臺北大學法學論叢版的 `<rights>` 改依 zotero-chinese 的 schema 書寫，否則無法通過其驗證。引註輸出不變。
- 臺北大學法學論叢版的 `documentation` 連結，改以該刊公告的《凡例》為首。

### 變更

- 臺北大學法學論叢版移至 `dist/zotero-chinese/`，移除含敏感用語的註解，並附上投稿 zotero-chinese 所需的示例文獻。引註輸出不變。

## [1.0.0] - 2026-12-28

第一個正式版本，依《凡例》2026 年 5 月 18 日修訂的通用版製作。樣式檔的 `<updated>` 為 `2026-12-28T15:30:00+08:00`。

### 新增

- 支援《凡例》第 2 至 6 章的中、英、德、日、法文文獻，依每筆文獻的語言代碼選擇格式；包括前註，以及同一作者的前註無法區分時加註篇名。
- 參考文獻清單。
- 無句號版（`src/`）與有句號版（`dist/`）。
- 臺北大學法學論叢版（`dist/`），供投稿 zotero-chinese/styles，引註格式與有句號版相同。

### 已知問題

- 《凡例》未規定而依 _The Bluebook_ 處理的英文格式，尚未核對原書。
- 其他限制見 README「已知限制」。

### 給先前從 `main` 安裝的使用者

2026-12-28 以前的樣式檔，`<id>` 前後含有換行。更新後 Zotero 可能視為另一個樣式；若清單出現兩個同名樣式，請在既有文件的「文件偏好設定」改選新的，再移除舊的。另請重新檢查下列引註：

- 中文研究報告（`report`）：有網址者一律依網路文獻格式；有出版頁者，請在 Extra 填 `medium: print`。
- 中文引用處的標籤為段落時，輸出「第24段」，不再是「頁24」。
- 英文首次引註與 _supra_ 會輸出章節、段落等標籤，如「§ 4」。
- 中、德文雜誌文章（`article-magazine`）改依期刊論文格式，會輸出刊名與卷期。

[Unreleased]: https://github.com/jurahare/taiwan-law-journals-citation-csl/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/jurahare/taiwan-law-journals-citation-csl/releases/tag/v1.0.0
