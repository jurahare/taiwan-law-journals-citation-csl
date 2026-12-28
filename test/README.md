# 測試

GitHub Actions（`.github/workflows/test.yml`）在推送至 `main`、開啟或更新 pull request 時執行測試，
本機不需安裝任何套件。其他分支可在 repo 的 Actions 分頁手動執行，或以 GitHub CLI：

```powershell
gh workflow run test.yml --ref 分支名稱
gh run watch               # 選擇要追蹤的執行
gh run view --log-failed   # 只看失敗步驟的紀錄
```

手動執行須待 workflow 檔已存在於 `main`。

若要在本機執行：

```powershell
pnpm install --frozen-lockfile   # 第一次執行前
pnpm test                        # 執行全部測試
```

需要 Node.js 22 以上與 pnpm；pnpm 版本記於 `package.json` 的 `packageManager`。locale 等相依檔案都在 `test/vendor/`，安裝套件後即可離線執行。

受測的樣式檔為 `src/taiwan-law-journals-citation.csl`，改測其他檔案見下方「樣式檔位置」。

## 註腳比對（`pnpm test`）

案例在 `test/cases/`，每個語言一檔，檔名以章次開頭。每則案例：

```js
{
  rule: "2.14",                       // 凡例條號
  name: "同一註腳有同一作者之多篇文獻",   // 選填；未填時以預期值開頭代替
  items: [{ id: "a", type: "article-journal", language: "zh", ... }],  // CSL-JSON
  cite: { locator: "41", label: "page" },  // 選填；單一註腳時的引用處
  notes: [                            // 選填；需要前註、Id. 時依序列出各註腳
    { noteIndex: 1, cites: [{ id: "a" }] },
    other(2),                         // 夾一則其他文獻，使後註不成為 Id.
    { noteIndex: 3, cites: [{ id: "a", locator: "41", label: "page" }] },
  ],
  expect: "湯德宗，台灣違憲審查制度之改革，註1，頁41。",  // 比對最後一個註腳
  bibliography: "…",                  // 選填；改為比對參考文獻清單第一筆
  todo: "理由",                       // 選填；已知差異，失敗不影響結果
  sample: true,                       // 選填；用於投稿 zotero-chinese 的示例
  source: "樣式註解",                 // 選填；凡例無此範例，註明預期值的依據
  adapted: {                          // 選填；預期值改寫自凡例範例
    from: "…",                        //   範例原文（可含標記）
    reason: "…",                      //   改寫的理由
  },
}
```

預期值取自 [taiwan-law-journals-citation-data](https://github.com/jurahare/taiwan-law-journals-citation-data)（下稱資料 repo）
`data/citation-style.json` 的範例，可直接貼上其 `<span class="italic">`、`<span class="smallcaps">` 標記。
凡例無範例者，以 `source` 註明依據，其中依 Bluebook 者是 Claude 憑記憶推測，尚未核對原書；改寫自範例者，以 `adapted` 註明原文與理由。
未收錄的範例及理由，列於各案例檔結尾的 `uncovered`。

比對規則（`test/lib/normalize.mjs`）：

- 格式標記統一為斜體、小型大寫兩種，相鄰同格式片段合併後比對。
- 夾在兩段相同格式之間、只含空白或 `, . : ;` 的片段視為同格式（範例與 format 欄位在逗號是否斜體上本身不一致）。
- 註腳引註不輸出結尾句號，比對時去除兩邊結尾的「。」或「.」。
- 不換行空白視同一般空白。

### 與《凡例》資料的一致性

上述比對只能確認「樣式輸出等於 `expect`」。`test/guide.test.mjs` 另外確認 `expect` 等於《凡例》的範例，
兩者都通過，才表示樣式符合《凡例》。它讀取資料 repo（`package.json` 的開發依賴），以相同的比對規則檢查：

- 案例的條號存在於資料中。
- 沒有 `source`、`adapted` 的案例，`expect` 與同一條號的某則範例相同。
- `adapted.from` 與同一條號的某則範例相同；`expect` 已與範例相同者，不得再註明 `source` 或 `adapted`。
- 資料中的每則範例，不是有案例，就是列在 `uncovered`；`uncovered` 的每一項恰好對應一則範例。

`uncovered` 只記範例開頭的文字，足以在該條號下辨識即可。

更新資料版本時，修改 tag 後執行測試，再依失敗訊息更正案例：

```powershell
pnpm add -D "github:jurahare/taiwan-law-journals-citation-data#vX.Y.Z"
pnpm test
```

### schema 驗證

`test/schema.test.mjs` 以 `test/vendor/schema/csl.rng` 驗證樣式檔與 `dist/` 的各版本是否符合 CSL 1.0.2。樣式使用 CSL-M 的多重
layout，schema 只允許一個，因此測試每次只保留一種語言的 layout，逐一驗證；此外也檢查 `citation` 與 `bibliography`
的語言是否相同。

驗證使用 [xmllint](https://gitlab.gnome.org/GNOME/libxml2/-/wikis/home)。本機未安裝時會略過，由 GitHub Actions 執行。

### 語言 × 文獻類型

《凡例》範例沒有的類型，註腳比對不會測到。`test/coverage.test.mjs` 以每種語言、每種 Zotero 類型各輸出一次，檢查已填的篇名、
刊名（或書名、網站名稱）與網址都有輸出；它不檢查格式。刻意不輸出或尚未支援的組合列於該檔的 `OMITTED`，並註明理由。

### `<info>` 欄位

`test/info.test.mjs` 檢查 `<id>` 與 `rel="self"` 完全相同，且 `<title>` 等欄位前後沒有空白。Zotero 讀取 `<id>` 時不去除空白，
若 `<id>` 內含換行，Word 文件可能找不到已安裝的樣式。

### 有句號版

`test/with-period.test.mjs` 檢查 `scripts/build-with-period.mjs` 產生的「有句號」版。它直接測試腳本的輸出，不讀取
`dist/`，因此不必先執行 `pnpm build`。檢查項目：

- 所有案例的註腳輸出，都等於主樣式的輸出加上該語言的句號；已以「.」結尾者（如「Id.」「ff.」）不重複。
- 參考文獻清單與主樣式相同。
- 同一註腳引用多種語言時，以最後一筆文獻的語言決定句號。

### 期刊版

`test/journal.test.mjs` 檢查 `scripts/build-journal.mjs` 產生的臺北大學法學論叢版：除 `<info>` 與註解外，內容須與有句號版完全相同，
因此不另外比對註腳輸出；刊名、ISSN 與網址須取自資料專案；檔案開頭須有不要手動維護的提醒。

樣式檔與示例文獻不得含有可能屬於敏感內容的機關名稱，測試會檢查。但測試無法判斷篇名與主題，將案例註明 `sample: true` 前，
請自行確認。

### todo 的意義

`todo` 標記的是「凡例範例與樣式輸出不同，但原因不在樣式錯誤」的案例：範例彼此矛盾、範例與 format 欄位矛盾、
CSL 無法表達，或凡例允許擇一而樣式選了另一種。執行時仍會跑並列出差異，但不算失敗。
若日後修改樣式使其通過，node 會提示可移除 `todo`。

### 由測試發現的輸入慣例

- 英文篇名中的直式引號 `'…'`、`"…"` 會被 citeproc-js 轉為 `“…”`；要保留原樣請直接輸入彎引號 `‘…’`。

## 樣式檔位置

預設路徑定義於 `test/lib/paths.mjs`；
檔名或位置改變時只需改該處。也可用環境變數臨時指定：

```powershell
$env:CSL_STYLE = "其他.csl"; pnpm test; Remove-Item Env:CSL_STYLE
```
