# 第三方檔案

測試與驗證用，不屬於樣式本身，也不隨樣式散布。

| 檔案                                                  | 來源                                                                          | 版本                                                           | 授權                              |
| ----------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------- |
| `locales/locales-{zh-TW,en-US,de-DE,ja-JP,fr-FR}.xml` | https://github.com/citation-style-language/locales                            | commit `e7f0c05a62d85819d669361e418ca6af617bf9db`              | CC BY-SA 3.0（見各檔 `<rights>`） |
| `schema/csl.rng`                                      | https://github.com/citation-style-language/schema 的 `schemas/styles/csl.rnc` | commit `e3ce254a72c4470a5ed3b9d23b428017d25674e9`（CSL 1.0.2） | MIT（見 `schema/LICENSE.txt`）    |

`csl.rng` 由 `csl.rnc` 以 [rnc2rng](https://pypi.org/project/rnc2rng/) 2.9.0 轉換，所引用的子檔已併入單一檔案。
轉換只為讓 libxml2（xmllint-wasm）可讀取；內容與原 schema 相同。

更新方式：

```powershell
git clone --depth 1 https://github.com/citation-style-language/locales.git
git clone --depth 1 https://github.com/citation-style-language/schema.git
pip install rnc2rng
$env:PYTHONUTF8 = 1   # rnc2rng 以系統預設編碼開檔；Windows 須強制 UTF-8
rnc2rng schema/schemas/styles/csl.rnc test/vendor/schema/csl.rng
```

輸出檔以第二個參數指定，不要用 `>` 轉向：Windows PowerShell 5.1 的 `>` 會寫成 UTF-16。

更新後修改上表的 commit。
