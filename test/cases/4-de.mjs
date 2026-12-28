// 凡例 4 德文文獻。expect 取自凡例範例。
//
// 引用處（locator）：頁碼選「頁」(page)，樣式加「S.」；其他（Rn.、§、Art.）選非頁碼標籤，
// 並把標籤文字連同數字輸入，樣式照錄。
import { d, n } from "../lib/csl-json.mjs";

const de = { language: "de" };

// 4.1.5 的案例：同姓作者須在同一份文件中引用，才會補上名字
const frank = {
  id: "frank",
  type: "article-journal",
  ...de,
  author: [n("Zimmermann", "Frank")],
  title:
    "Die Verwertbarkeit von Auslandsbeweisen im Lichte der EncroChat-Ermittlungen",
  "container-title": "ZfIStW",
  page: "173",
  issued: d(2022),
};
const till = {
  id: "till",
  type: "article-journal",
  ...de,
  author: [n("Zimmermann", "Till")],
  title:
    "Die Abgrenzung von Terrorismus und Kriegsverbrechen als (völker-)strafrechtliche Herausforderung",
  "container-title": "GA",
  page: "195",
  issued: d(2022),
};
const paul = {
  id: "paul",
  type: "chapter",
  ...de,
  author: [n("Kirchhof", "Paul")],
  title: "§ 119 C. Sonderabgaben",
  editor: [n("Isensee", "Josef"), n("Kirchhof", "Paul")],
  "container-title": "Handbuch des Staatsrechts",
  volume: "V",
  edition: "3",
  issued: d(2007),
};
const gregor = {
  id: "gregor",
  type: "book",
  ...de,
  author: [n("Kirchhof", "Gregor")],
  title: "Intertemporale Freiheitssicherung",
  issued: d(2022),
};

export default [
  {
    rule: "4.1.5",
    name: "同姓作者補上名字（一）",
    items: [frank, till],
    notes: [{ cites: [{ id: "till" }] }, { cites: [{ id: "frank" }] }],
    expect:
      "Zimmermann, Frank, Die Verwertbarkeit von Auslandsbeweisen im Lichte der EncroChat-Ermittlungen, ZfIStW 2022, S. 173.",
  },
  {
    rule: "4.1.5",
    name: "同姓作者補上名字（二）",
    items: [frank, till],
    notes: [{ cites: [{ id: "frank" }] }, { cites: [{ id: "till" }] }],
    expect:
      "Zimmermann, Till, Die Abgrenzung von Terrorismus und Kriegsverbrechen als (völker-)strafrechtliche Herausforderung, GA 2022, S. 195.",
  },
  {
    rule: "4.1.5",
    name: "同姓編者亦補上名字",
    adapted: {
      from: "Kirchhof, Paul, § 119 C. Sonderabgaben, in: Isensee/Kirchhof, Paul (Hrsg.), Handbuch des Staatsrechts, Band V, 3. Aufl., 2007.",
      reason: "範例的冊數寫「Band V」；樣式依 4.5、4.7 的範例用「Bd.」",
    },
    items: [paul, gregor],
    notes: [{ cites: [{ id: "gregor" }] }, { cites: [{ id: "paul" }] }],
    expect:
      "Kirchhof, Paul, § 119 C. Sonderabgaben, in: Isensee/Kirchhof, Paul (Hrsg.), Handbuch des Staatsrechts, Bd. V, 3. Aufl., 2007.",
  },
  {
    rule: "4.1.5",
    name: "沒有同姓作者時僅列姓氏",
    source: "依 4.1.5 說明",
    items: [frank],
    expect:
      "Zimmermann, Die Verwertbarkeit von Auslandsbeweisen im Lichte der EncroChat-Ermittlungen, ZfIStW 2022, S. 173.",
  },
  {
    rule: "4.1.5",
    name: "參考文獻清單亦補上名字",
    items: [frank, till],
    bibliography:
      "Zimmermann, Frank, Die Verwertbarkeit von Auslandsbeweisen im Lichte der EncroChat-Ermittlungen, ZfIStW 2022, S. 173.",
  },
  {
    rule: "4.2",
    items: [
      {
        id: "a",
        type: "legislation",
        ...de,
        title: "Art. 2 I i.V.m. Art. 1 I GG",
      },
    ],
    expect: "Art. 2 I i.V.m. Art. 1 I GG",
  },
  {
    rule: "4.3",
    name: "裁判字號（月份全名）",
    todo: "樣式以數字輸出日期（17. 03. 2025）；本範例月份為全名（17. März 2025），與下一則範例不一致",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...de,
        authority: "BVerfG",
        genre: "Beschluss des Zweiten Senats",
        number: "2 BvE 7/25",
        issued: d(2025, 3, 17),
      },
    ],
    cite: { locator: "Rn. 1-7", label: "paragraph" },
    expect:
      "BVerfG, Beschluss des Zweiten Senats vom 17. März 2025 - 2 BvE 7/25 -, Rn. 1-7.",
  },
  {
    rule: "4.3",
    name: "裁判字號（數字日期）",
    todo: "範例用「v.」且字號後無結尾「 -」；樣式依前一則範例輸出「vom」與「- 字號 -」，兩則範例本身不一致",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...de,
        authority: "OLG München",
        genre: "Urteil",
        number: "29 U 4615/09",
        issued: d(2011, 1, 13),
      },
    ],
    expect: "OLG München, Urteil v. 13. 01. 2011 - 29 U 4615/09.",
  },
  {
    rule: "4.3",
    name: "官方彙編",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...de,
        authority: "BVerfG",
        "container-title": "BVerfGE",
        volume: "115",
        page: "320",
        issued: d(2006),
      },
    ],
    cite: { locator: "324 ff.", label: "page" },
    expect: "BVerfGE 115, 320, 324 ff.",
  },
  {
    rule: "4.3",
    name: "期刊",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...de,
        authority: "BVerfG",
        "container-title": "DÖV",
        page: "56",
        issued: d(2008),
      },
    ],
    cite: { locator: "57", label: "page" },
    expect: "BVerfG, DÖV 2008, 56, 57.",
  },
  {
    rule: "4.4",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...de,
        author: [n("Müller", "Friedrich")],
        title: "Juristische Methodik",
        edition: "6",
        issued: d(1995),
      },
    ],
    cite: { locator: "10 ff.", label: "page" },
    expect: "Müller, Juristische Methodik, 6. Aufl., 1995, S. 10 ff.",
  },
  {
    rule: "4.4",
    sample: true,
    name: "段碼",
    items: [
      {
        id: "a",
        type: "book",
        ...de,
        author: [n("Hufen", "Friedhelm")],
        title: "Staatsrecht II Grundrechte",
        edition: "9",
        issued: d(2021),
      },
    ],
    cite: { locator: "§ 39 Rn. 4", label: "paragraph" },
    expect: "Hufen, Staatsrecht II Grundrechte, 9. Aufl., 2021, § 39 Rn. 4.",
  },
  {
    rule: "4.5",
    sample: true,
    items: [
      {
        id: "a",
        type: "chapter",
        ...de,
        author: [n("Stern", "Klaus")],
        title: "Die Grundrechte und ihre Schranken",
        editor: [n("Badura", "Peter"), n("Dreier", "Horst")],
        "container-title": "Festschrift 50 Jahre Bundesverfassungsgericht",
        volume: "II",
        page: "7-15",
        issued: d(2001),
      },
    ],
    expect:
      "Stern, Die Grundrechte und ihre Schranken, in: Badura/Dreier (Hrsg.), Festschrift 50 Jahre Bundesverfassungsgericht, Bd. II, 2001, S. 7-15.",
  },
  {
    rule: "4.6",
    sample: true,
    items: [
      {
        id: "a",
        type: "article-journal",
        ...de,
        author: [n("Lang", "Joachim"), n("Englisch", "Joachim")],
        title: "Zur Verfassungswidrigkeit der neuen Mindestbesteuerung",
        "container-title": "Steuer und Wirtschaft",
        "container-title-short": "StuW",
        page: "3-24",
        issued: d(2005),
      },
    ],
    expect:
      "Lang/Englisch, Zur Verfassungswidrigkeit der neuen Mindestbesteuerung, StuW 2005, S. 3-24.",
  },
  {
    rule: "4.6",
    name: "引用該頁註腳",
    items: [
      {
        id: "a",
        type: "article-journal",
        ...de,
        author: [n("Ruland", "Franz")],
        title:
          "Das Grundgesetz und die Entwicklung des Rentenversicherungsrechts",
        "container-title-short": "NZS",
        page: "121-128",
        issued: d(2010),
      },
    ],
    cite: { locator: "122 f., Fn. 10", label: "page" },
    expect:
      "Ruland, Das Grundgesetz und die Entwicklung des Rentenversicherungsrechts, NZS 2010, S. 122 f., Fn. 10.",
  },
  {
    rule: "4.6",
    source: "雜誌類型與期刊同一格式",
    name: "雜誌文章（article-magazine）",
    items: [
      {
        id: "a",
        type: "article-magazine",
        ...de,
        author: [n("Chang", "San")],
        title: "Aufsatz A",
        "container-title": "Zeitschrift B",
        page: "3-24",
        issued: d(2005),
      },
    ],
    expect: "Chang, Aufsatz A, Zeitschrift B 2005, S. 3-24",
  },
  {
    rule: "4.7",
    sample: true,
    items: [
      {
        id: "a",
        type: "chapter",
        ...de,
        author: [n("Klein", "Hans H.")],
        editor: [n("Maunz", "Theodor"), n("Dürig", "Günter")],
        "container-title": "Grundgesetz Kommentar",
        volume: "III",
        edition: "Stand: Lfg. 38 März 2001",
      },
    ],
    cite: { locator: "Art. 21 Rn. 188 ff.", label: "paragraph" },
    expect:
      "Klein, in: Maunz/Dürig, Grundgesetz Kommentar, Bd. III, Stand: Lfg. 38 März 2001, Art. 21 Rn. 188 ff.",
  },
  {
    rule: "4.7",
    items: [
      {
        id: "a",
        type: "chapter",
        ...de,
        author: [n("Mayen", "Thomas")],
        editor: [n("Scheurle", "Klaus-Dieter"), n("Mayen", "Thomas")],
        "container-title": "TKG Kommentar",
        edition: "2",
        issued: d(2008),
      },
    ],
    cite: { locator: "§ 21 Rn. 18", label: "paragraph" },
    expect:
      "Mayen, in: Scheurle/Mayen, TKG Kommentar, 2. Aufl., 2008, § 21 Rn. 18.",
  },
  {
    rule: "4.8",
    items: [
      {
        id: "a",
        type: "book",
        ...de,
        author: [n("Alexy", "Robert")],
        title: "Theorie der Grundrechte",
        issued: d(1985),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }] },
      { noteIndex: 4, cites: [{ id: "a", locator: "55", label: "page" }] },
    ],
    expect: "Alexy (Fn. 1), S. 55.",
  },
  {
    rule: "4.8",
    name: "同一註腳有同一作者之多篇文獻",
    source: "凡例未規定；比照 2.14 加註篇名",
    items: [
      {
        id: "a",
        type: "book",
        ...de,
        author: [n("Wong", "Woo")],
        title: "Buch Eins",
        issued: d(2001),
      },
      {
        id: "b",
        type: "article-journal",
        ...de,
        author: [n("Wong", "Woo")],
        title: "Aufsatz B: Ein langer Untertitel",
        "title-short": "Aufsatz B",
        "container-title-short": "JZ",
        page: "10",
        issued: d(2003),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }, { id: "b" }] },
      { noteIndex: 3, cites: [{ id: "a", locator: "5", label: "page" }] },
    ],
    expect: "Wong, Buch Eins (Fn. 1), S. 5.",
  },
  {
    rule: "4.8",
    name: "加註篇名時優先使用短標題",
    source: "凡例未規定；比照 2.14 加註篇名",
    items: [
      {
        id: "a",
        type: "book",
        ...de,
        author: [n("Wong", "Woo")],
        title: "Buch Eins",
        issued: d(2001),
      },
      {
        id: "b",
        type: "article-journal",
        ...de,
        author: [n("Wong", "Woo")],
        title: "Aufsatz B: Ein langer Untertitel",
        "title-short": "Aufsatz B",
        "container-title-short": "JZ",
        page: "10",
        issued: d(2003),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }, { id: "b" }] },
      { noteIndex: 3, cites: [{ id: "b", locator: "5", label: "page" }] },
    ],
    expect: "Wong, Aufsatz B (Fn. 1), S. 5.",
  },
  {
    rule: "4.8",
    name: "同姓不同作者，前註補上名字",
    source: "依 4.1.5 說明",
    items: [frank, till],
    notes: [
      { noteIndex: 1, cites: [{ id: "frank" }, { id: "till" }] },
      { noteIndex: 3, cites: [{ id: "till", locator: "196", label: "page" }] },
    ],
    expect: "Zimmermann, Till (Fn. 1), S. 196.",
  },
  {
    rule: "4.10",
    items: [
      {
        id: "a",
        type: "webpage",
        ...de,
        title: "Meilensteine in der Geschichte des Bundesverfassungsgerichts",
        "container-title": "Bundesverfassungsgericht",
        issued: d(2025),
        accessed: d(2025, 6, 22),
        URL: "https://www.bundesverfassungsgericht.de/DE/DasBundesverfassungsgericht/Geschichte/geschichte_node.html",
      },
    ],
    expect:
      "Bundesverfassungsgericht (2025), Meilensteine in der Geschichte des Bundesverfassungsgerichts, in https://www.bundesverfassungsgericht.de/DE/DasBundesverfassungsgericht/Geschichte/geschichte_node.html (最後瀏覽日：2025/06/22).",
  },
  {
    rule: "4.11.1",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...de,
        author: [n("Locke", "John")],
        translator: [n("Hoffmann", "Hans Jörn")],
        editor: [n("Euchner", "Walter")],
        title: "Zwei Abhandlungen über die Regierung",
        "original-title": "Two Treatises of Government",
        issued: d(1977),
      },
    ],
    cite: { locator: "69", label: "page" },
    expect:
      "Locke, Hoffmann (Übers.), Euchner (Hrsg.), Zwei Abhandlungen über die Regierung (Two Treatises of Government), 1977, S. 69.",
  },
  {
    rule: "4.11.2",
    items: [
      {
        id: "a",
        type: "book",
        ...de,
        editor: [
          n("Behrends", "Okko"),
          n("Knütel", "Rolf"),
          n("Kupisch", "Berthold"),
          n("Seiler", "Hans Hermann"),
        ],
        title: "Corpus Iuris Civilis, Text und Übersetzung",
        volume: "2",
        issued: d(1995),
      },
    ],
    cite: { locator: "12", label: "page" },
    expect:
      "Behrends/Knütel/Kupisch/Seiler (Hrsg.), Corpus Iuris Civilis, Text und Übersetzung, Bd. 2, 1995, S. 12.",
  },
  {
    rule: "4.12",
    items: [
      { id: "a", type: "bill", ...de, title: "BT-Drs.", number: "18/9097" },
    ],
    cite: { locator: "30", label: "page" },
    expect: "BT-Drs. 18/9097, S. 30.",
  },
  {
    rule: "4.12",
    items: [
      {
        id: "a",
        type: "bill",
        ...de,
        title: "Plenarprotokoll des Bundesrates",
        number: "4/2025",
      },
    ],
    cite: { locator: "105", label: "page" },
    expect: "Plenarprotokoll des Bundesrates 4/2025, S. 105.",
  },
  {
    rule: "4.13",
    items: [
      {
        id: "a",
        type: "article-newspaper",
        ...de,
        author: [n("Schmidt", "Anna")],
        title: "Der Weg zum Bachelor. Tipps für ein erfolgreiches Studium",
        "container-title": "Nürnberger Neuigkeiten",
        page: "19-23",
        issued: d(2019, 10, 6),
      },
    ],
    expect:
      "Schmidt: Der Weg zum Bachelor. Tipps für ein erfolgreiches Studium, in: Nürnberger Neuigkeiten, 2019/10/06, S. 19-23.",
  },
  {
    rule: "4.14.1",
    items: [
      {
        id: "a",
        type: "classic",
        ...de,
        title: "Politikos",
        "title-short": "Politikos",
      },
    ],
    cite: { locator: "268e7", label: "section" },
    expect: "Politikos 268e7",
  },
  {
    rule: "4.14.1",
    items: [
      {
        id: "a",
        type: "classic",
        ...de,
        title: "Politeia",
        "title-short": "Politeia VI",
      },
    ],
    cite: { locator: "509b9", label: "section" },
    expect: "Politeia VI 509b9",
  },
  {
    rule: "4.14.2",
    items: [
      {
        id: "a",
        type: "classic",
        ...de,
        title: "Nikomachische Ethik",
        "title-short": "NE",
      },
    ],
    cite: { locator: "1135b12-17", label: "section" },
    expect: "NE 1135b12-17",
  },
  {
    rule: "4.14.3",
    items: [
      {
        id: "a",
        type: "classic",
        ...de,
        title: "Die Metaphysik der Sitten",
        "title-short": "MS",
        "container-title": "Akademieausgabe",
        "container-title-short": "AA",
        volume: "IV",
      },
    ],
    cite: { locator: "331. (5-12)", label: "page" },
    expect: "MS, AA IV, 331. (5-12)",
  },
  {
    rule: "4.14.4",
    items: [
      {
        id: "a",
        type: "classic",
        ...de,
        title: "Die Geburt der Tragödie",
        "title-short": "KSA 1 GT",
      },
    ],
    cite: { locator: "124", label: "page" },
    expect: "KSA 1 GT, S. 124.",
  },
];

/** 未收錄的範例。examples 為範例開頭的文字，須足以在該條號下辨識 */
export const uncovered = [
  {
    rule: "4.1.5",
    reason: "同姓作者補上名字，與已收錄的 Zimmermann、Kirchhof, Paul 相同",
    examples: [
      "Kirchhof, Ferdinand, Die Kooperation",
      "Kirchhof, Gregor, Intertemporale",
    ],
  },
  {
    rule: "4.2",
    reason: "與已收錄者同為 title 照錄",
    examples: [
      "Art. 25 S. 2 HS. 2 GG",
      "Art. 12 II und III GG",
      "Art. 13 II bis V, VII GG",
      "§§ 97, 98 StPO",
      "§ 100g II S. 2 Nr. 1 lit. a StPO",
    ],
  },
  {
    rule: "4.3",
    reason: "第二則起省略法院，CSL 無從判斷（同 2.5）",
    examples: ["BVerfG, DÖV 2008, 56, 57; DÖV"],
  },
  {
    rule: "4.7",
    reason: "格式與已收錄者相同",
    examples: ["Düren, in: Tipke/Kruse, AO/FGO"],
  },
  {
    rule: "4.9",
    reason: "轉引涉及兩筆文獻，見 README 已知限制",
    examples: ["Weber, Die Dienst- und Leistungspflichten"],
  },
];
