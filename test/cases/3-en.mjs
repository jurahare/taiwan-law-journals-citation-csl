// 凡例 3 英文文獻。expect 取自凡例範例；有 source 者凡例無範例。
//
// source 為 bluebook 者，是凡例未規定而依 3.1.3 參照 Bluebook 的格式。其預期值與規則編號
// 都是 Claude 憑記憶推測，尚未核對原書；核對後請改為註明版次、規則編號與頁碼。
// source 為 "樣式註解" 者，預期值依樣式檔註解撰寫。
//
// 範例的格式標記與 format 欄位不一致時，以 format 為準（各案例註明）。
import { d, filler, n, other } from "../lib/csl-json.mjs";

const en = { language: "en" };

// 有此註記的案例，不能作為樣式符合 Bluebook 的證據
const bluebook = "Bluebook（Claude 憑記憶推測，尚未核對原書）";

// 3.6 前註的案例：同一作者的書籍與期刊論文
const bookOne = {
  id: "bookOne",
  type: "book",
  ...en,
  author: [n("Wong", "Woo")],
  title: "Book One",
  issued: d(2001),
};
// 與 bookOne 的作者同姓不同名
const articleC = {
  id: "articleC",
  type: "article-journal",
  ...en,
  author: [n("Wong", "San")],
  title: "Article C",
  volume: "2",
  "container-title-short": "Yale L.J.",
  page: "20",
  issued: d(2005),
};
const articleA = {
  id: "articleA",
  type: "article-journal",
  ...en,
  author: [n("Wong", "Woo")],
  title: "Article A",
  volume: "1",
  "container-title-short": "Yale L.J.",
  page: "10",
  issued: d(2003),
};

export default [
  {
    rule: "3.2",
    sample: true,
    name: "法條",
    items: [
      { id: "a", type: "legislation", ...en, title: "28 U.S.C. § 1291 (2012)" },
    ],
    expect: "28 U.S.C. § 1291 (2012).",
  },
  {
    rule: "3.2",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...en,
        title: "Dobbs v. Jackson Women’s Health Organization",
        volume: "597",
        "container-title": "U.S.",
        page: "215",
        issued: d(2022),
      },
    ],
    expect:
      "Dobbs v. Jackson Women’s Health Organization, 597 U.S. 215 (2022).",
  },
  {
    rule: "3.2",
    source: bluebook,
    name: "判決後註短式（Rule 10.9）",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...en,
        title: "Dobbs v. Jackson Women’s Health Organization",
        "title-short": "Dobbs",
        volume: "597",
        "container-title": "U.S.",
        page: "215",
        issued: d(2022),
      },
    ],
    notes: [
      { cites: [{ id: "a" }] },
      other(),
      { cites: [{ id: "a", locator: "240", label: "page" }] },
    ],
    expect: "Dobbs, 597 U.S. at 240.",
  },
  {
    rule: "3.2",
    source: bluebook,
    name: "未收入判決集，引案號與完整日期（Rule 10.8.1）",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...en,
        title: "A v. B",
        authority: "D. Mass.",
        number: "1:20-cv-10000",
        issued: d(2020, 5, 4),
      },
    ],
    expect: "A v. B, No. 1:20-cv-10000 (D. Mass. May 4, 2020).",
  },
  {
    rule: "3.2",
    source: bluebook,
    name: "slip opinion 引用頁；月份依 T12 縮寫（Rule 10.8.1）",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...en,
        title: "A v. B",
        authority: "D. Mass.",
        number: "1:20-cv-10000",
        issued: d(2020, 9, 4),
      },
    ],
    cite: { locator: "5", label: "page" },
    expect:
      "A v. B, No. 1:20-cv-10000, slip op. at 5 (D. Mass. Sept. 4, 2020).",
  },
  {
    rule: "3.2",
    source: bluebook,
    name: "slip opinion 引段落",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...en,
        title: "A v. B",
        authority: "D. Mass.",
        number: "1:20-cv-10000",
        issued: d(2020, 6, 4),
      },
    ],
    cite: { locator: "5", label: "paragraph" },
    expect: "A v. B, No. 1:20-cv-10000, slip op. ¶ 5 (D. Mass. June 4, 2020).",
  },
  {
    rule: "3.2",
    source: bluebook,
    name: "無判決集亦無案號，案名後不加逗號",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...en,
        title: "A v. B",
        authority: "D. Mass.",
        issued: d(2020, 5, 4),
      },
    ],
    expect: "A v. B (D. Mass. 2020).",
  },
  {
    rule: "3.3.1",
    items: [
      {
        id: "a",
        type: "book",
        ...en,
        author: [n("Franks", "Mary Anne")],
        title: "Fearless Speech: Breaking Free from the First Amendment",
        issued: d(2024),
      },
    ],
    expect:
      '<span class="smallcaps">Mary Anne Franks</span>, <span class="smallcaps">Fearless Speech: Breaking Free from the First Amendment</span> (2024).',
  },
  {
    rule: "3.3.1",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...en,
        author: [n("MacKinnon", "Catharine A.")],
        title: "Feminism Unmodified: Discourses on Life and Law",
        issued: d(1987),
      },
    ],
    cite: { locator: "34", label: "page" },
    expect:
      '<span class="smallcaps">Catharine A. MacKinnon</span>, <span class="smallcaps">Feminism Unmodified: Discourses on Life and Law</span> 34 (1987).',
  },
  {
    rule: "3.3.3",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...en,
        author: [
          n("Fallon", "Richard H.", { suffix: "Jr.", "comma-suffix": true }),
          n("Manning", "John F."),
          n("Meltzer", "Daniel J."),
          n("Shapiro", "David L."),
        ],
        title: "Hart and Wechsler’s The Federal Courts and the Federal System",
        edition: "6",
        issued: d(2009),
      },
    ],
    cite: { locator: "330", label: "page" },
    expect:
      '<span class="smallcaps">Richard H. Fallon, Jr.</span> <span class="smallcaps">et al.</span>, <span class="smallcaps">Hart and Wechsler</span><span class="smallcaps">’s The Federal Courts and the Federal System</span> 330 (6th ed. 2009).',
  },
  {
    rule: "3.4",
    sample: true,
    items: [
      {
        id: "a",
        type: "chapter",
        ...en,
        author: [n("Crenshaw", "Kimberlé")],
        title:
          "Race, Reform, and Retrenchment: Transformation and Legitimation in Antidiscrimination Law",
        "container-title":
          "Critical Race Theory: The Key Writings That Formed the Movement",
        editor: [
          n("Crenshaw", "Kimberlé"),
          n("Gotanda", "Neil"),
          n("Peller", "Gary"),
          n("Thomas", "Kendall"),
        ],
        page: "103-126",
        issued: d(1996),
      },
    ],
    expect:
      'Kimberlé Crenshaw, <span class="italic">Race, Reform, and Retrenchment: Transformation and Legitimation in Antidiscrimination Law, in</span> <span class="smallcaps">Critical Race Theory: The Key Writings That Formed the Movement</span> 103 (Kimberlé Crenshaw et al. eds., 1996).',
  },
  {
    rule: "3.4",
    sample: true,
    adapted: {
      from: 'Robin L. West, <span class="italic">Law</span><span class="italic">’s Sentiments</span><span class="italic">, in</span> <span class="smallcaps">Research Handbook on Law and Emotion</span> 44, 57 (Susan A. Bandes, Jody Lyneé Madeira, Kathryn D. Temple &amp; Emily Kidd White eds., 2021).',
      reason: "範例四位編者全部列出；樣式依 3.3.3 擇一採 et al.",
    },
    name: "起始頁與引用頁",
    items: [
      {
        id: "a",
        type: "chapter",
        ...en,
        author: [n("West", "Robin L.")],
        title: "Law’s Sentiments",
        "container-title": "Research Handbook on Law and Emotion",
        editor: [
          n("Bandes", "Susan A."),
          n("Madeira", "Jody Lyneé"),
          n("Temple", "Kathryn D."),
          n("White", "Emily Kidd"),
        ],
        page: "44-60",
        issued: d(2021),
      },
    ],
    cite: { locator: "57", label: "page" },
    expect:
      'Robin L. West, <span class="italic">Law</span><span class="italic">’s Sentiments</span><span class="italic">, in</span> <span class="smallcaps">Research Handbook on Law and Emotion</span> 44, 57 (Susan A. Bandes et al. eds., 2021).',
  },
  {
    rule: "3.5",
    sample: true,
    items: [
      {
        id: "a",
        type: "article-journal",
        ...en,
        author: [n("Reich", "Charles A.")],
        title: "The New Property",
        "container-title": "Yale Law Journal",
        "container-title-short": "Yale L.J.",
        volume: "73",
        page: "733-787",
        issued: d(1964),
      },
    ],
    cite: { locator: "737-38", label: "page" },
    expect:
      'Charles A. Reich, <span class="italic">The New Property</span>, 73 <span class="smallcaps">Yale L.J.</span> 733, 737-38 (1964).',
  },
  {
    rule: "3.6",
    items: [
      {
        id: "a",
        type: "article-journal",
        ...en,
        author: [n("Vogel", "Howard J.")],
        title: "Title",
        "container-title-short": "J.",
        volume: "1",
        page: "1000",
        issued: d(2000),
      },
    ],
    notes: [
      { noteIndex: 10, cites: [{ id: "a" }] },
      other(12),
      {
        noteIndex: 14,
        cites: [{ id: "a", locator: "1020, 1040-43, 1050", label: "page" }],
      },
    ],
    expect:
      'Vogel, <span class="italic">supra</span> note 10, at 1020, 1040-43, 1050.',
  },
  {
    rule: "3.6",
    name: "書籍前註作者姓為小型大寫",
    source: bluebook,
    items: [
      {
        id: "a",
        type: "book",
        ...en,
        author: [n("Franks", "Mary Anne")],
        title: "Fearless Speech",
        issued: d(2024),
      },
    ],
    notes: [
      { noteIndex: 2, cites: [{ id: "a" }] },
      other(3),
      { noteIndex: 5, cites: [{ id: "a", locator: "8", label: "page" }] },
    ],
    expect:
      '<span class="smallcaps">Franks</span>, <span class="italic">supra</span> note 2, at 8.',
  },
  {
    rule: "3.6",
    name: "依書籍格式輸出的類型，前註作者姓亦為小型大寫",
    source: "依 3.6 作者姓字體與首次引用時相同",
    items: [
      {
        id: "a",
        type: "report",
        ...en,
        author: [n("Wong", "Woo")],
        title: "Report One",
        issued: d(2001),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }] },
      other(2),
      { noteIndex: 3, cites: [{ id: "a", locator: "5", label: "page" }] },
    ],
    expect:
      '<span class="smallcaps">Wong</span>, <span class="italic">supra</span> note 1, at 5.',
  },
  {
    rule: "3.6",
    name: "同一註腳有同一作者之多篇文獻（論文篇名為斜體）",
    source: `${bluebook} Rule 4.2(b)`,
    items: [bookOne, articleA],
    notes: [
      { noteIndex: 1, cites: [{ id: "bookOne" }, { id: "articleA" }] },
      other(2),
      { noteIndex: 3, cites: [{ id: "bookOne", locator: "5", label: "page" }] },
      {
        noteIndex: 4,
        cites: [{ id: "articleA", locator: "5", label: "page" }],
      },
    ],
    expect: "Wong, <i>Article A</i>, <i>supra</i> note 1, at 5.",
  },
  {
    rule: "3.6",
    name: "同一註腳有同一作者之多篇文獻（書名為小型大寫）",
    source: `${bluebook} Rule 4.2(b)`,
    items: [bookOne, articleA],
    notes: [
      { noteIndex: 1, cites: [{ id: "bookOne" }, { id: "articleA" }] },
      other(2),
      { noteIndex: 3, cites: [{ id: "bookOne", locator: "5", label: "page" }] },
    ],
    expect:
      '<span class="smallcaps">Wong, Book One</span>, <i>supra</i> note 1, at 5.',
  },
  {
    rule: "3.6",
    name: "加註篇名時優先使用短標題",
    source: `${bluebook} Rule 4.2(b)`,
    items: [bookOne, { ...articleA, "title-short": "Short A" }],
    notes: [
      { noteIndex: 1, cites: [{ id: "bookOne" }, { id: "articleA" }] },
      other(2),
      { noteIndex: 3, cites: [{ id: "articleA" }] },
    ],
    expect: "Wong, <i>Short A</i>, <i>supra</i> note 1.",
  },
  {
    // 註號不同，本可不加篇名；citeproc-js 判斷 disambiguate 時不計入註號，故仍會加註
    rule: "3.6",
    name: "同一作者之文獻分見不同註腳，亦加註篇名",
    source: "README「已知限制」",
    items: [bookOne, articleA],
    notes: [
      { noteIndex: 1, cites: [{ id: "bookOne" }] },
      { noteIndex: 2, cites: [{ id: "articleA" }] },
      other(3),
      {
        noteIndex: 4,
        cites: [{ id: "articleA", locator: "5", label: "page" }],
      },
    ],
    expect: "Wong, <i>Article A</i>, <i>supra</i> note 2, at 5.",
  },
  {
    rule: "3.6",
    name: "同一註腳有同姓不同作者，補上名字而不加註篇名",
    source: "README「已知限制」",
    items: [bookOne, articleC],
    notes: [
      { noteIndex: 1, cites: [{ id: "bookOne" }, { id: "articleC" }] },
      other(2),
      {
        noteIndex: 3,
        cites: [{ id: "articleC", locator: "5", label: "page" }],
      },
    ],
    expect: "San Wong, <i>supra</i> note 1, at 5.",
  },
  {
    rule: "3.1.3",
    source: bluebook,
    name: "Id.（Rule 4.1）",
    items: [
      {
        id: "a",
        type: "book",
        ...en,
        author: [n("Franks", "Mary Anne")],
        title: "Fearless Speech",
        issued: d(2024),
      },
    ],
    notes: [
      { cites: [{ id: "a", locator: "5", label: "page" }] },
      { cites: [{ id: "a", locator: "5", label: "page" }] },
    ],
    expect: "<i>Id.</i>",
  },
  {
    rule: "3.1.3",
    source: bluebook,
    name: "Id. at（Rule 4.1）",
    items: [
      {
        id: "a",
        type: "book",
        ...en,
        author: [n("Franks", "Mary Anne")],
        title: "Fearless Speech",
        issued: d(2024),
      },
    ],
    notes: [
      { cites: [{ id: "a", locator: "5", label: "page" }] },
      { cites: [{ id: "a", locator: "9", label: "page" }] },
    ],
    expect: "<i>Id.</i> at 9",
  },
  {
    rule: "3.1.3",
    source: bluebook,
    name: "Id. §（Rule 4.1，非頁碼引用處）",
    items: [
      {
        id: "a",
        type: "book",
        ...en,
        author: [n("Franks", "Mary Anne")],
        title: "Fearless Speech",
        issued: d(2024),
      },
    ],
    notes: [
      { cites: [{ id: "a", locator: "3", label: "section" }] },
      { cites: [{ id: "a", locator: "4", label: "section" }] },
    ],
    expect: "<i>Id.</i> § 4",
  },
  {
    rule: "3.3.1",
    source: "樣式註解",
    name: "首次引註的非頁碼引用處，與 Id. 一致",
    items: [bookOne],
    cite: { locator: "4", label: "section" },
    expect:
      '<span class="smallcaps">Woo Wong</span>, <span class="smallcaps">Book One</span> § 4 (2001)',
  },
  {
    rule: "3.5",
    source: "樣式註解",
    name: "期刊論文的非頁碼引用處",
    items: [articleC],
    cite: { locator: "24", label: "paragraph" },
    expect:
      'San Wong, <i>Article C</i>, 2 <span class="smallcaps">Yale L.J.</span> 20, ¶ 24 (2005)',
  },
  {
    rule: "3.6",
    source: bluebook,
    name: "supra 的非頁碼引用處（不加 at）",
    items: [bookOne],
    notes: [
      { cites: [{ id: "bookOne" }] },
      other(),
      { cites: [{ id: "bookOne", locator: "4", label: "section" }] },
    ],
    expect: '<span class="smallcaps">Wong</span>, <i>supra</i> note 1, § 4',
  },
  {
    rule: "3.7",
    items: [
      {
        id: "a",
        type: "article-newspaper",
        ...en,
        author: [n("Goldman", "Ari L.")],
        title: "O’Connor Warns Politicians Risk Excommunication over Abortion",
        "container-title": "The New York Times",
        page: "A1",
        issued: d(1990, 6, 15),
      },
    ],
    expect:
      'Ari L. Goldman, <span class="italic">O’Connor Warns Politicians Risk Excommunication over Abortion</span>, <span class="smallcaps">The New York Times</span>, 1990/06/15, at A1.',
  },
  {
    rule: "3.7",
    source: bluebook,
    name: "無版面亦無網址（Rule 16.6）",
    items: [
      {
        id: "a",
        type: "article-newspaper",
        ...en,
        author: [n("Doe", "Jane")],
        title: "News",
        "container-title": "N.Y. Times",
        issued: d(2020, 5, 4),
      },
    ],
    expect:
      'Jane Doe, <span class="italic">News</span>, <span class="smallcaps">N.Y. Times</span>, 2020/05/04.',
  },
  {
    rule: "3.7",
    source: "樣式註解",
    name: "無版面但有網址依 3.10",
    items: [
      {
        id: "a",
        type: "article-newspaper",
        ...en,
        author: [n("Doe", "Jane")],
        title: "News",
        "container-title": "N.Y. Times",
        issued: d(2020, 5, 4),
        URL: "https://example.com/news",
      },
    ],
    expect:
      'Jane Doe, <span class="italic">News</span>, <span class="smallcaps">N.Y. Times</span> (2020/05/04), https://example.com/news.',
  },
  {
    rule: "3.8",
    sample: true,
    name: "翻譯書",
    items: [
      {
        id: "a",
        type: "book",
        ...en,
        author: [n("Foucault", "Michel")],
        translator: [n("Sheridan", "Alan")],
        title: "Discipline and Punish",
        edition: "2",
        issued: d(1995),
        "original-date": d(1975),
      },
    ],
    cite: { locator: "30-31", label: "page" },
    expect:
      '<span class="smallcaps">Michel Foucault</span>, <span class="smallcaps">Discipline and Punish</span> 30-31 (Alan Sheridan trans., 2nd ed. 1995) (1975).',
  },
  {
    rule: "3.8",
    adapted: {
      from: '<span class="smallcaps">Karl Marx</span> &amp; <span class="smallcaps">Frederich Engels</span>, <span class="smallcaps">The Communist Manifesto</span> (Joseph Katz ed., Samuel Moore trans., 1964) (1848).',
      reason: "CSL 對整組作者套用小型大寫，連接兩人的「&」亦在其內",
    },
    name: "編者與譯者",
    items: [
      {
        id: "a",
        type: "book",
        ...en,
        author: [n("Marx", "Karl"), n("Engels", "Frederich")],
        editor: [n("Katz", "Joseph")],
        translator: [n("Moore", "Samuel")],
        title: "The Communist Manifesto",
        issued: d(1964),
        "original-date": d(1848),
      },
    ],
    expect:
      '<span class="smallcaps">Karl Marx &amp; Frederich Engels</span>, <span class="smallcaps">The Communist Manifesto</span> (Joseph Katz ed., Samuel Moore trans., 1964) (1848).',
  },
  {
    rule: "3.9",
    sample: true,
    adapted: {
      from: 'Thomas W. Merrill &amp; Henry E. Smith, <span class="italic">Making</span> <span class="italic">Coasean</span> <span class="italic">Property More</span> <span class="italic">Coasean</span>, <span class="smallcaps">J.L. &amp; Econ</span>. (forthcoming).',
      reason: "範例的縮寫點在小型大寫標記之外；樣式將刊名縮寫整體標為小型大寫",
    },
    name: "即將出版",
    items: [
      {
        id: "a",
        type: "article",
        ...en,
        author: [n("Merrill", "Thomas W."), n("Smith", "Henry E.")],
        title: "Making Coasean Property More Coasean",
        "container-title": "Journal of Law and Economics",
        "container-title-short": "J.L. & Econ.",
        issued: d(2011),
      },
    ],
    expect:
      'Thomas W. Merrill &amp; Henry E. Smith, <span class="italic">Making Coasean Property More Coasean</span>, <span class="smallcaps">J.L. &amp; Econ.</span> (forthcoming).',
  },
  {
    rule: "3.10",
    name: "無發表日",
    items: [
      {
        id: "a",
        type: "webpage",
        ...en,
        title: "Our Stories",
        "container-title": "We Can’t Consent To This",
        URL: "https://wecantconsenttothis.uk/our-stories",
        accessed: d(2025, 4, 17),
      },
    ],
    expect:
      '<span class="italic">Our Stories</span>, <span class="smallcaps">We Can’t Consent To This</span>, https://wecantconsenttothis.uk/our-stories (last visited 2025/04/17).',
  },
  {
    rule: "3.10",
    name: "有發表日不加 last visited",
    items: [
      {
        id: "a",
        type: "webpage",
        ...en,
        author: [n("Greenhouse", "Linda")],
        title:
          "The New Anti-Abortion Argument Takes Us Back to the 19th Century",
        "container-title": "The New York Times",
        issued: d(2024, 11, 18),
        accessed: d(2025, 1, 1),
        URL: "https://www.nytimes.com/2024/11/18/opinion/abortion-medication-courts.html",
      },
    ],
    expect:
      'Linda Greenhouse, <span class="italic">The New Anti-Abortion Argument Takes Us Back to the 19th Century</span>, <span class="smallcaps">The New York Times</span> (2024/11/18), https://www.nytimes.com/2024/11/18/opinion/abortion-medication-courts.html.',
  },
  {
    rule: "3.10",
    name: "篇名含直式單引號",
    todo: "citeproc-js 將欄位內的直式引號視為引號標記，改為 locale 的外層引號“”；輸入時改用彎引號‘’即可保留（見下一則）",
    items: [
      {
        id: "a",
        type: "webpage",
        ...en,
        author: [n("Davies", "Daniel")],
        title: "Supreme Court gender ruling 'significant for services'",
        "container-title": "BBC News",
        issued: d(2025, 4, 29),
        URL: "https://www.bbc.com/news/articles/czrvjg3k07ro",
      },
    ],
    expect:
      'Daniel Davies, <span class="italic">Supreme Court gender ruling \'significant for services\'</span>, <span class="smallcaps">BBC News</span> (2025/04/29), https://www.bbc.com/news/articles/czrvjg3k07ro.',
  },
  {
    rule: "3.10",
    adapted: {
      from: 'Daniel Davies, <span class="italic">Supreme Court gender ruling \'significant for services\'</span>, <span class="smallcaps">BBC News</span> (2025/04/29), https://www.bbc.com/news/articles/czrvjg3k07ro.',
      reason: "直式引號改為彎引號，避免 citeproc-js 轉換",
    },
    name: "篇名含彎引號，原樣保留",
    items: [
      {
        id: "a",
        type: "webpage",
        ...en,
        author: [n("Davies", "Daniel")],
        title: "Supreme Court gender ruling ‘significant for services’",
        "container-title": "BBC News",
        issued: d(2025, 4, 29),
        URL: "https://www.bbc.com/news/articles/czrvjg3k07ro",
      },
    ],
    expect:
      'Daniel Davies, <span class="italic">Supreme Court gender ruling ‘significant for services’</span>, <span class="smallcaps">BBC News</span> (2025/04/29), https://www.bbc.com/news/articles/czrvjg3k07ro.',
  },
  {
    rule: "3.10",
    adapted: {
      from: 'Jens Frankenreiter, Talia B. Gillis &amp; Eric L. Talley, <span class="italic">Sex &amp; Startups</span> 25–29, <span class="smallcaps">SSRN</span> (2025/06/18), https://ssrn.com/abstract=4730878.',
      reason: "公告原文的 SSRN 未設為小型大寫；資料中的標記是依格式說明另加",
    },
    todo: "範例三位作者全部列出；樣式依 3.3.3 對三位以上作者採 et al.（3.3.3 允許擇一）",
    items: [
      {
        id: "a",
        type: "article",
        ...en,
        author: [
          n("Frankenreiter", "Jens"),
          n("Gillis", "Talia B."),
          n("Talley", "Eric L."),
        ],
        title: "Sex & Startups",
        publisher: "SSRN",
        issued: d(2025, 6, 18),
        URL: "https://ssrn.com/abstract=4730878",
      },
    ],
    cite: { locator: "25–29", label: "page" },
    expect:
      'Jens Frankenreiter, Talia B. Gillis &amp; Eric L. Talley, <span class="italic">Sex &amp; Startups</span> 25–29, SSRN (2025/06/18), https://ssrn.com/abstract=4730878.',
  },
  {
    rule: "3.10",
    sample: true,
    adapted: {
      from: 'Jens Frankenreiter, Talia B. Gillis &amp; Eric L. Talley, <span class="italic">Sex &amp; Startups</span> 25–29, <span class="smallcaps">SSRN</span> (2025/06/18), https://ssrn.com/abstract=4730878.',
      reason:
        "作者依 3.3.3 擇一採 et al.；頁碼範圍改用連字號；公告原文的 SSRN 未設為小型大寫，資料中的標記是依格式說明另加",
    },
    name: "working paper（作者 et al.）",
    items: [
      {
        id: "a",
        type: "article",
        ...en,
        author: [
          n("Frankenreiter", "Jens"),
          n("Gillis", "Talia B."),
          n("Talley", "Eric L."),
        ],
        title: "Sex & Startups",
        publisher: "SSRN",
        number: "4730878",
        "collection-title": "Working Paper Series",
        issued: d(2025, 6, 18),
        URL: "https://ssrn.com/abstract=4730878",
      },
    ],
    cite: { locator: "25-29", label: "page" },
    expect:
      'Jens Frankenreiter et al., <span class="italic">Sex &amp; Startups</span> 25-29, SSRN (2025/06/18), https://ssrn.com/abstract=4730878.',
  },
];

/** 未收錄的範例。examples 為範例開頭的文字，須足以在該條號下辨識 */
export const uncovered = [
  {
    rule: "3.2",
    reason: "依各國或聯合國的官方格式，須整段寫在 title，屬照錄",
    examples: [
      "Human Rights Act 1998, s 15(1)(b).",
      "For Women Scotland Ltd v. The",
      "United Nations General Assembly",
    ],
  },
  {
    rule: "3.3.3",
    reason: "全部作者列出；與 et al. 的範例擇一，樣式採 et al.",
    examples: ["Richard H. Fallon, Jr., John F"],
  },
  {
    rule: "3.5",
    reason: "篇名內引號不斜體、逗號斜體，屬原文排版細節，CSL 無從區分",
    examples: ["Reva B. Siegel, “The Rule of Love"],
  },
  {
    rule: "3.10",
    reason: "格式與已收錄者相同，僅無作者",
    examples: ["Statement on President Trump’s"],
  },
  {
    rule: "3.10",
    reason: "日期含時刻（8:48 PM），CSL 日期不支援",
    examples: ["Scott Shapiro (@scottjshapiro)"],
  },
];
