# 法學期刊引註格式凡例 CSL

Unofficial CSL style for the _Law Journals Citation Style Guide_ (non-official translation), jointly developed by the four TSSCI tier 1 law journals in Taiwan.

提供臺灣四本法律學門 TSSCI 一級期刊共同制定的〈國科會人文處法律學門 TSSCI 一級期刊統一格式：法學期刊引註格式凡例（最後修訂時間：2026 年 05 月 18 日）〉（下稱《凡例》）的 CSL 檔。

> 本專案不是由法律學門或各期刊編製，也不擔保引註輸出完全正確，請自行核對。如有疑義，請以[官方公告文件](https://drive.google.com/drive/u/0/folders/15uWIodb8D7JFNnkctlm2OcJ4TWUha6dv)為準。

本 CSL 檔案可以搭配 Zotero 作為書目管理工具，並以 Microsoft Word 寫作、排版（當然也可配合 LaTeX 使用）。若您不熟悉如何使用，推薦參考[臺大參考文獻部落格相關教學](https://tul.blog.ntu.edu.tw/archives/37353)。不過，本專案最初是開發來搭配 Typst 並使用 [flamegold](https://github.com/zhenhuang-tw/flamegold) 套件，人工測試也主要是使用此環境。

## 安裝

<!-- 待 zotero-chinese 收錄臺北大學法學論叢版後，再恢復下段：
> 以下適合對 GitHub 介面操作有基本了解者。如果您不會使用 GitHub 下載、安裝，可以從 [Zotero 中文社区](https://zotero-chinese.com/styles/臺北大學法學論叢/)操作。
-->

樣式檔有兩種，差別只在註腳引註的結尾是否自帶句號：

| 樣式檔                                                        | 註腳結尾                              | 適合                   |
| ------------------------------------------------------------- | ------------------------------------- | ---------------------- |
| [有句號版](dist/taiwan-law-journals-citation-with-period.csl) | 自帶句號                              | Zotero、Microsoft Word |
| [無句號版](src/taiwan-law-journals-citation.csl)              | 不輸出句號，由使用者或 flamegold 補上 | Typst（flamegold）     |

- **Zotero**：下載[最新正式版的有句號版](https://github.com/jurahare/taiwan-law-journals-citation-csl/releases/latest/download/taiwan-law-journals-citation-with-period.csl)，在 Zotero 設定的「引用」頁面加入。
- **Typst**：將[最新正式版的無句號版](https://github.com/jurahare/taiwan-law-journals-citation-csl/releases/latest/download/taiwan-law-journals-citation.csl)放入您的專案，再以 flamegold 的 `csl` 參數傳入，例如 `csl: read("taiwan-law-journals-citation.csl")`。本樣式使用 CSL-M 擴充，Typst 內建的 `bibliography` 無法讀取。

有句號版的句號，中、日文文獻用「。」，英、德、法文文獻用「.」；同一註腳引用多種語言時，以最後一筆為準。請勿在 Suffix 欄的結尾自行加上「。」，否則會重複。

`dist/zotero-chinese/` 另有[臺北大學法學論叢版](dist/zotero-chinese/臺北大學法學論叢)，供投稿 [zotero-chinese/styles](https://github.com/zotero-chinese/styles) 之用。引註格式與有句號版完全相同，只有名稱、網址等資訊不同，並移除含敏感用語的註解，一般使用者安裝有句號版即可。

### 版本

各版本的變更見 [CHANGELOG.md](CHANGELOG.md)，舊版可在 [Releases](https://github.com/jurahare/taiwan-law-journals-citation-csl/releases) 下載；`main` 分支可能含有尚未發布的變更。Zotero 不會自動更新本樣式，請自行下載新版安裝。論文定稿前更新樣式，請重新檢查引註。

版本號採語意化版本：

- **major**：需要使用者調整，例如變更樣式的 `id`，或資料輸入方式不再相容。
- **minor**：新增文獻類型、語言或輸入方式。
- **patch**：更正引註輸出。即使只是 patch，既有引註的輸出仍可能改變。

### 從舊樣式升級

[taiwan-law-journals-csl](https://github.com/jurahare/taiwan-law-journals-csl) 是依《凡例》2025 年第 1 版製作的舊樣式。本樣式的 `id` 與它不同，Zotero 會視為另一個樣式，舊樣式不會自動更新成本樣式。請安裝本樣式，在既有文件的「文件偏好設定」改選，再移除舊樣式。兩者依據的《凡例》版本不同，改選後請重新檢查引註。

## 版本的說明

本樣式的製作依據是四刊協同公告的**通用版**（這是本專案自己的稱呼，2026 年 5 月 18 日修訂），而不是任何一刊自行公告的版本。理由如下：

- 經諮詢，《臺大法學論叢》、《政大法學評論》、《臺北大學法學論叢》、《中研院法學期刊》四本期刊的共識，是完全以《凡例》作為自己的引註格式，只是冠上各自的期刊名稱。因此，各刊版本與通用版的文字出入，不視為該刊另訂的規則。本樣式應仍適用於這四本期刊。
- 若干期刊之版本（如臺大版）有編輯錯誤或前後不一致之處，與通用版的差異，見資料專案的 [docs/DIFF.md](https://github.com/jurahare/taiwan-law-journals-citation-data/blob/main/docs/DIFF.md)。

## 相關專案

- [taiwan-law-journals-citation-reader](https://github.com/jurahare/taiwan-law-journals-citation-reader)：《凡例》的非官方[線上查閱網站](https://dev.jurahare.org/taiwan-law-journals-citation-reader)。
- [taiwan-law-journals-citation-data](https://github.com/jurahare/taiwan-law-journals-citation-data)：《凡例》的結構化資料，以及本專案對原文誤植的更正。

## 已知限制

- **轉引（4.9）**：涉及兩筆文獻，無法單以一則文獻透過 CSL 表示。在 Zotero 可將兩筆文獻放在同一引用中，並在第二筆的 Prefix 填「轉引自」，但兩筆之間的分隔仍為「; 」而非「. 」，需於定稿時手動修改。
- **同一法院之複數判決（2.5）**：CSL 無法判斷，省略後續判決的法院名稱須手動處理。
- **前註加註篇名（2.14、3.6、4.8、5.10、6.14）**：凡例 2.14 的條件是「註X中包含兩篇以上文章」，但 CSL 無法得知各註腳的內容，本樣式改以「同一作者的前註無法區分」為判斷條件。Zotero（citeproc-js）判斷時不計入註號，因此同一作者的文獻即使分見不同註腳，前註也會加註篇名。英文 3.6 未規定此情形，依 _The Bluebook_ Rule 4.2(b) 處理；德文 4.8、法文 6.14 亦未規定，比照 2.14 處理。
- **依 _The Bluebook_ 處理的英文格式（3.1.3）**：《凡例》未規定而依 _The Bluebook_ 處理者，包括 _Id._、判決的後註短式、未收入判決集的判決、前註加註篇名等，其格式與規則編號均係 Claude 憑記憶引用，尚未核對原書。使用時請自行查證。
- **英文 `[hereinafter …]`（3.6）**：依 _The Bluebook_ Rule 4.2(b)，前註使用篇名時，首次引註後應加「[hereinafter 作者姓, 短篇名]」。CSL 在輸出首次引註時無法判斷是否需要，請自行填在該則引註的 Suffix。
- **英文同姓不同作者（3.6）**：凡例只規定前註列「作者姓」，未規定作者同姓時如何處理。全文有同姓的不同作者時，Zotero 會補上名字，輸出「Woo Wong, _supra_ note 1」；即使兩人的文獻分見不同註腳，也會補上。此行為來自德文 4.1.5 所需的全域設定（`disambiguate-add-givenname`）。
- **法文同姓不同作者（6.14）**：凡例同樣未規定。Zotero 會補上名字縮寫，輸出「W. Wong, _supra_ note 1」；縮寫也相同時，首次引註與前註均改用全名。

### 搭配 Typst（citrus）使用時

flamegold 以內嵌的 [citrus](https://github.com/pku-typst/citeproc-typst) 處理 CSL。該副本依 citrus 0.2.1 修改，修正了腳註編號、引用頁範圍、姓名變數與 `shorttitle`。

以 flamegold 0.1.0（Typst 0.15.1）實測，與 citeproc-js（Zotero）有下列差異：

- **前註加註篇名（2.14）不會生效**：同一註腳引用同一作者的多篇文獻後，再次引用時只輸出「張三，註5」，不加註篇名，讀者無法分辨是哪一篇。請自行以文字寫出該則前註，例如「張三，甲文章，註5，頁41」。
- **德文同姓作者（4.1.5）**：註腳補上名字時輸出「Frank Zimmermann」，不是凡例的「Zimmermann, Frank」；參考文獻清單則只輸出姓氏，不補名字。
- **英文同姓不同作者（3.6）**：前註仍只輸出姓氏（「Wong, _supra_ note 1」），不補名字；同一註腳有同姓的不同作者時，請自行補上（依 2026-12-27 的紀錄，尚未以 flamegold 0.1.1 重測）。
- **標題中的直引號**：`'...'` 會被 Typst 依中文排版轉換為「」；請在資料中直接使用彎引號 ‘…’。

如您不使用 flamegold，而直接使用 `@preview/citrus` 0.2.1，BibLaTeX 的 `shorttitle` 不會對應到短標題，2.14 與 4.14 會改用完整標題。

另外，citrus（包括 flamegold 的內嵌副本）只從 BibLaTeX 的 `journal` 或 `booktitle` 讀取刊名與書名，不讀 `journaltitle`（依原始碼判讀）。從 Zotero 匯出 BibLaTeX 時，請把 `journaltitle` 改為 `journal`，否則期刊名不會輸出。

## 資料輸入慣例

### 語言代碼（必填）

本樣式依文獻語言選擇格式，**每一筆文獻都必須填寫語言代碼**（詳下表）。其中，繁體中文與簡體中文一律填 `zh`；這是因為凡例 2.1.2 要求簡體文獻以原文呈現，且共用同一套引註格式，本樣式也當然不會自動轉換字體。

| 文獻語言 | 代碼 |
| -------- | ---- |
| 中文     | `zh` |
| 英文     | `en` |
| 德文     | `de` |
| 日文     | `ja` |
| 法文     | `fr` |

- Zotero：填在 Language 欄。
- BibLaTeX：填在 `language` 欄，例如 `language = {zh}`。citrus 只讀取
  `language`，不讀 `langid`；如您使用 Zotero 搭配 Better BibTex 匯出書目，可於其設定處更改預設匯出的 `langid` 欄位名稱為 `language`。
- CSL-JSON：`"language": "zh"`。

未填語言時，Zotero（citeproc-js）一律套用中文格式；Typst 的 citrus
則依標題文字推測，判決、函釋等沒有標題的中文文獻會被誤判為英文，
註腳輸出「CSL STYLE ERROR」。

### 各類文獻

部分《凡例》要求無法由 CSL 自動判斷，需依下列方式輸入資料。欄位以 CSL
變數名稱標示，括號內為 Zotero 對應的英文欄位；Zotero 沒有的欄位請寫在
Extra 欄（每行一個 `變數: 值`）。

#### 各語言共通

| 情形                                  | 輸入方式                                                                                                                           |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 法條（2.2、3.2、4.2、5.2、6.2）       | 類型 `legislation`（Statute）：`title`（Name of Act）填完整條號，如「民法第184條第1項前段」                                        |
| 初版書籍（2.8.1、3.3、4.4、5.4、6.9） | `edition` 留空；填 `1` 會輸出「1版」「1st ed.」「1. Aufl.」「1版」「1e éd.」（依中、英、德、日、法順序）                           |
| 參考文獻清單排序                      | `number-of-pages`（# of Pages；無此欄位的類型填 Extra）借用為排序鍵，中文作者可填姓氏筆畫（兩位數，如 `04`）；有填者排在未填者之前 |

#### 中文文獻

| 情形                                  | 輸入方式                                                                                                                                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 引用頁                                | 純數字會自動加上「頁」；若並非純數字，應把 `頁` 字填入，例如 `頁16（邱聯恭發言）`                                                                                                                                         |
| 引用段落                              | 引用頁標籤選 paragraph（Paragraph）並填數字，輸出「第24段」（《凡例》未規定）。其他標籤（如章、節）不會自動加上單位，須填完整文字，如 `第3章`                                                                             |
| 法院裁判、判例、決議（2.3、2.5、2.6） | 類型 `legal_case`（Case）：`authority`（Court）填法院，`number`（Docket Number）填字號，Extra 填 `genre: 民事判決` 等；憲法法庭判決與司法院解釋不填 `genre`                                                               |
| 行政函釋、不受理決議（2.3、2.4）      | 類型 `legislation`（Statute）：`title`（Name of Act）照錄完整發文字號，如「財政部98/12/11台財稅字第09800554670號令」                                                                                                      |
| 專書論文（2.7.2）                     | 類型 `chapter`（Book Section）；編者與作者相同時，`editor` 留空                                                                                                                                                           |
| 有編者而無篇名之書（2.8.2.1）         | 類型 `book`（Book）：編者填 `editor`，所引部分的執筆者填 `author`                                                                                                                                                         |
| 續著、修訂、校訂者（2.8.2.2）         | `contributor`（Contributor）以單一欄位填「姚志明校訂」，輸出「邱聰智（姚志明校訂）」                                                                                                                                      |
| 研討會文章（2.9）                     | 類型 `paper-conference`（Conference Paper）：研討會名稱填 `event-title`（Conference Name），主辦單位填 `publisher`（Publisher），不加「主辦」                                                                             |
| 線上研究報告（2.8、2.15）             | 類型 `report`（Report）：有 `URL` 者預設依網路文獻（2.15）格式；有出版頁者，Extra 填 `medium: print`，改依書籍（2.8）格式，不輸出網址。只要填了 `medium`，不論內容為何都依 2.8，因此網路文獻請留空，勿填 `medium: online` |
| 學位論文（2.10）                      | `publisher`（University）填系所，`genre`（Type）填「碩士論文」或「博士論文」                                                                                                                                              |
| 中文文獻的外文作者（2.11）            | 以單欄模式輸入全名，如「Richard A. Epstein」。分欄輸入時，語言為 `zh` 的文獻在 Zotero 會輸出「Epstein Richard A.」                                                                                                        |
| 報紙（2.12）                          | 有 `URL` 者依網路報紙格式；實體報紙的版次填 `page`（Pages），不加「版」                                                                                                                                                   |
| 公報（2.13）                          | 類型 `document`（Document）：`title` 填公報名稱；Extra 填 `volume: 71` 與 `issue: 101`，僅有號次者只填 `issue: 7065`                                                                                                      |
| 前註加註篇名（2.14）                  | 有短標題時使用 `title-short`（Short Title），否則使用完整標題                                                                                                                                                             |
| 網路文獻存檔網址（2.15.2）            | Extra 填 `archive_location: https://web.archive.org/…`；有此欄時不輸出最後瀏覽日，否則須填 `accessed`（Accessed）                                                                                                         |
| 先期電子出版文章（2.15.3）            | 類型 `article`（Preprint）：期刊名填 Extra `container-title: 期刊名`，另填 `URL`                                                                                                                                          |

#### 英文文獻

| 情形                      | 輸入方式                                                                                                                                                                                                                                                   |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 判決（3.2）               | 類型 `legal_case`（Case）：案名填 `title`（Case Name），卷填 `volume`（Reporter Volume），判決集填 `container-title`（Reporter），起始頁填 `page`（First Page）；`authority`（Court）於判決集已可辨識法院時留空。後註短案名填 `title-short`（Short Title） |
| 未收入判決集之判決（3.2） | 類型 `legal_case`（Case）：不填 `container-title`；`number`（Docket Number）只填案號（如 `1:20-cv-10000`，不含「No.」），`authority`（Court）填法院，日期填到日。引用頁輸出為「slip op. at 5」                                                             |
| 期刊論文（3.5）           | 期刊縮寫填 `journalAbbreviation`（Journal Abbr）                                                                                                                                                                                                           |
| 非頁碼的引用處            | 選擇對應的引用頁標籤並只填數字，輸出「§ 4」「¶ 24」；其他標籤依 CSL 內建的英文縮寫輸出（如 chapter 為「c.」）                                                                                                                                              |
| 前註加註篇名（3.6）       | 有短標題時使用 `title-short`（Short Title），否則使用完整標題                                                                                                                                                                                              |
| 報紙（3.7）               | 版面填 `page`（Pages）；無版面而有 `URL` 者依網路文獻格式（3.10），兩者皆無時省略版面                                                                                                                                                                      |
| 英文翻譯書（3.8）         | `translator`（Translator）；原著年填 `original-date`（Original Date；無此欄位時填 Extra `original-date: 1975`）                                                                                                                                            |
| 即將出版之論文（3.9）     | 類型 `article`（Preprint）：期刊名填 Extra `container-title: YALE L.J.`                                                                                                                                                                                    |
| Working paper（3.10）     | 類型 `article`（Preprint），不填 `container-title`：`publisher`（Repository）填資料庫名稱，另填日期與 `URL`                                                                                                                                                |

#### 德文文獻

| 情形                   | 輸入方式                                                                                                                                                                                                         |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 德文判決（4.3）        | 類型 `legal_case`（Case）。引官方彙編：填 `container-title`（Reporter）、`volume`、`page`；引期刊：填 `authority`、`container-title`、日期、`page`；引裁判字號：填 `authority`、`genre`（Extra）、日期、`number` |
| 德文段碼（4.4 至 4.8） | 引用頁標籤為 page 時輸出「S.」；段碼請選其他標籤，並輸入「Rn. 4」或「§ 39 Rn. 4」                                                                                                                                |
| 前註加註篇名（4.8）    | 有短標題時使用 `title-short`（Short Title），否則使用完整標題                                                                                                                                                    |
| 德文註釋書（4.7）      | 類型 `chapter`（Book Section），`title` 留空；`edition` 可填「Stand: Lfg. 38 März 2001」                                                                                                                         |
| 德文譯著（4.11）       | `translator`（Translator）；原文書名填 Extra `original-title: Two Treatises of Government`                                                                                                                       |
| 德文議會公報（4.12）   | 類型 `report`（Report）或 `bill`（Bill）：`title` 填「BT-Drs.」，`number`（Report Number）填「18/9097」                                                                                                          |
| 德文古典文獻（4.14）   | Extra 填 `type: classic`；著作縮寫填 `title-short`（Short Title）。康德另填 `volume`（Volume，IV），並在 Extra 填 `container-title: AA`；尼采將「KSA 1 GT」整段填在 `title-short`，引用頁標籤選 page             |

#### 日文文獻

| 情形                   | 輸入方式                                                                                            |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| 法條、判決（5.2、5.3） | 類型 `legislation` 或 `legal_case`：完整引註填在 `title`，如「最大判平成22年1月20日民集64巻1号1頁」 |
| 版次（5.4）            | 數字版次只填數字（`5` 輸出「5版」）；其他版次須填完整文字，如 `増訂2版`、`新版`                     |
| 翻譯（5.5）            | 原著者填 `author`，譯者填 `translator`（Translator）                                                |
| 註釋書（5.7）          | 類型 `book`（Book）：編者填 `editor`，所引部分的執筆者填 `author`                                   |
| 前註簡略篇名（5.10）   | 填 `title-short`（Short Title）；僅在需要區分同一作者的文獻時輸出                                   |

#### 法文文獻

| 情形                               | 輸入方式                                                                                                                                                                    |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 法文法令、公報、提案（6.2 至 6.4） | 類型 `legislation` 或 `document`，完整引用內容填在 `title`，提案網址填 `URL`                                                                                                |
| 法文判決（6.5）                    | 類型 `legal_case`（Case）：`authority`（Court）填法院與分庭（如「CE, ass.」），當事人填 `title`（Case Name），字號填 `number`，另填日期；類型標示（如 QPC）填 Extra `genre` |
| 法文出版資訊（6.8、6.11）          | 出版年後的資訊（如「Les Etudes hospitalières」「Codes Dalloz」）填 `collection-title`（Series）                                                                             |
| 法文學位論文（6.10）               | `genre` 填 thèse 或 mémoire；序言作者、未出版論文的學位名接在 `publisher` 後，如「LGDJ, préf. T. Revet」                                                                    |
| 法文百科全書條目（6.12）           | 類型 `entry-encyclopedia`（Encyclopedia Article）：條目填 `title`，著作名稱填 `container-title`（Encyclopedia Title），卷冊填 `volume`                                      |
| 法文電子資源（6.13）               | 類型 `webpage`（Web Page）：欄目（如「Actualités」）填 Extra `section: Actualités`；資料庫或網站名稱填 `container-title`（Website Title）                                   |
| 前註加註篇名（6.14）               | 有短標題時使用 `title-short`（Short Title），否則使用完整標題                                                                                                               |

## 開發

請只修改 `src/` 的樣式檔。`dist/` 的有句號版與臺北大學法學論叢版，由 GitHub Actions 在推送至 `main` 後自動產生並提交，請勿手動維護；推送後請先 `git pull` 再繼續修改。

臺北大學法學論叢版的刊名、ISSN 與網址，取自[資料專案](https://github.com/jurahare/taiwan-law-journals-citation-data)的 `data/journals.json`；其餘資訊寫在 `scripts/build-journal.mjs`。同目錄的 `items.json`、`cites.json` 是網站預覽用的示例，取自 `test/cases/` 中註明 `sample: true` 的案例。

提交前請執行 `pnpm format` 統一格式。樣式檔以 [@prettier/plugin-xml](https://github.com/prettier/plugin-xml) 格式化，設定見 `.prettierrc.json`；請勿將 `xmlWhitespaceSensitivity` 改為 `ignore`，否則 `<title>` 等欄位可能被拆成多行，混入空白。

測試以《凡例》的範例比對註腳輸出，執行方式見 [test/README.md](test/README.md)。《凡例》未規定的英文引註依 _The Bluebook_ 撰寫，但尚未核對原書（參見「已知限制」段落）。

### 發布新版本

1. 將 `CHANGELOG.md` 的 `Unreleased` 改為新版本與日期，並更新 `package.json` 的 `version`。
2. 推送後等 GitHub Actions 完成，執行 `git pull`，確認 `dist/` 已是最新。
3. 打上 `vX.Y.Z` 的 tag 並推送。GitHub Actions 會以 `CHANGELOG.md` 該版本的內容建立 GitHub Release，並附上無句號版與有句號版。上方的下載連結依這兩個檔名，請勿改名。

### 投稿 zotero-chinese

發布新版本後，`submit.yml` 會以上游的工具格式化並驗證 `dist/zotero-chinese/`，再推送至 [fork](https://github.com/zhenhuang-tw/zotero-csl-styles-zh) 的 `tulr` 分支。也可在 Actions 頁面手動執行。

- 尚未開 PR：由執行摘要中的連結開啟，補上公告網頁與 PDF 後送出。
- PR 仍開啟：會自動更新。
- PR 已合併：請刪除 fork 的 `tulr` 分支，下次才會由最新的上游重新開始。

推送使用 fork 的 deploy key，私鑰存於本 repo 的 secret `ZOTERO_CHINESE_DEPLOY_KEY`；未設定時略過。

## 授權

| 範圍                                                                          | 授權                                                            |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 測試程式（`test/`，不含 `test/vendor/`）、`scripts/` 與 CI 設定（`.github/`） | [MIT](test/LICENSE)                                             |
| 第三方檔案（`test/vendor/`）                                                  | 依各自的授權，見 [test/vendor/README.md](test/vendor/README.md) |
| 其他檔案，包括樣式檔                                                          | [CC BY-SA 3.0](LICENSE)                                         |

《凡例》原文（包括測試所引用的範例）的權利屬於原制定者，不在上述授權範圍內。
