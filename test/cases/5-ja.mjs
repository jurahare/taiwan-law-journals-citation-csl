// 凡例 5 日文文獻。expect 取自凡例範例；source 為 "樣式註解" 者凡例無範例。
//
// 範例的篇名括號混用半形｢｣（5.6、5.7 一般）與全形「」（5.7 講座）；凡例本文未規定，
// 樣式一律用全形「」，本檔將半形改為全形後比對。
import { d, lit, n } from "../lib/csl-json.mjs";

const ja = { language: "ja" };

export default [
  {
    rule: "5.2",
    sample: true,
    items: [{ id: "a", type: "legislation", ...ja, title: "著作43条2号" }],
    expect: "著作43条2号。",
  },
  {
    rule: "5.3",
    sample: true,
    items: [
      {
        id: "a",
        type: "legal_case",
        ...ja,
        title: "最大判平成22年1月20日民集64巻1号1頁",
      },
    ],
    expect: "最大判平成22年1月20日民集64巻1号1頁。",
  },
  {
    rule: "5.4",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...ja,
        author: [n("塩野", "宏")],
        title: "行政法（１）行政法総論",
        edition: "5",
        issued: d(2009),
      },
    ],
    cite: { locator: "121", label: "page" },
    expect: "塩野宏『行政法（１）行政法総論』121頁（5版，2009）。",
  },
  {
    rule: "5.4",
    source: "樣式註解",
    name: "非數字版次照錄，不重複加「版」",
    items: [
      {
        id: "a",
        type: "book",
        ...ja,
        author: [n("塩野", "宏")],
        title: "行政法",
        edition: "増訂2版",
        issued: d(2009),
      },
    ],
    expect: "塩野宏『行政法』（増訂2版，2009）。",
  },
  {
    rule: "5.4",
    source: "樣式註解",
    name: "無數字之版次照錄",
    items: [
      {
        id: "a",
        type: "book",
        ...ja,
        author: [n("塩野", "宏")],
        title: "行政法",
        edition: "新版",
        issued: d(2009),
      },
    ],
    expect: "塩野宏『行政法』（新版，2009）。",
  },
  {
    rule: "5.4",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...ja,
        author: [n("小野", "昌延"), n("松村", "信夫")],
        title: "新・不正競争防止法概説",
        issued: d(2011),
      },
    ],
    cite: { locator: "91", label: "page" },
    expect: "小野昌延・松村信夫『新・不正競争防止法概説』91頁(2011)。",
  },
  {
    rule: "5.5",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...ja,
        author: [lit("オッコー・ベーレンツ")],
        translator: [n("河上", "正二")],
        title: "歴史の中の民法—ローマ法との対話",
        issued: d(2001),
      },
    ],
    cite: { locator: "73", label: "page" },
    expect:
      "オッコー・ベーレンツ著（河上正二訳）『歴史の中の民法—ローマ法との対話』73頁(2001)。",
  },
  {
    rule: "5.6",
    sample: true,
    adapted: {
      from: "山口厚｢刑法典—過去・現在とその課題｣ジュリスト1348号2-7頁(2008)。",
      reason: "範例的篇名括號為半形｢｣；樣式一律用全形「」",
    },
    items: [
      {
        id: "a",
        type: "article-journal",
        ...ja,
        author: [n("山口", "厚")],
        title: "刑法典—過去・現在とその課題",
        "container-title": "ジュリスト",
        issue: "1348",
        page: "2-7",
        issued: d(2008),
      },
    ],
    expect:
      "山口厚「刑法典—過去・現在とその課題」ジュリスト1348号2-7頁(2008)。",
  },
  {
    rule: "5.6",
    adapted: {
      from: "大村敦志｢大きな公共性から小さな公共性へ—「憲法と民法」から出発して｣法律時報76巻2号71-77頁(2004)。",
      reason: "範例的篇名括號為半形｢｣；樣式一律用全形「」",
    },
    items: [
      {
        id: "a",
        type: "article-journal",
        ...ja,
        author: [n("大村", "敦志")],
        title: "大きな公共性から小さな公共性へ—「憲法と民法」から出発して",
        "container-title": "法律時報",
        volume: "76",
        issue: "2",
        page: "71-77",
        issued: d(2004),
      },
    ],
    expect:
      "大村敦志「大きな公共性から小さな公共性へ—「憲法と民法」から出発して」法律時報76巻2号71-77頁(2004)。",
  },
  {
    rule: "5.7",
    adapted: {
      from: "岡部喜代子｢共同相続財産の占有をめぐる諸問題｣野田愛子ほか編『新家族法実務大系〔３〕相続〔１〕相続・遺産分割』137頁(2008)。",
      reason: "範例的篇名括號為半形｢｣；樣式一律用全形「」",
    },
    items: [
      {
        id: "a",
        type: "chapter",
        ...ja,
        author: [n("岡部", "喜代子")],
        title: "共同相続財産の占有をめぐる諸問題",
        editor: [n("野田", "愛子"), n("梶村", "太市"), n("某", "某")],
        "container-title": "新家族法実務大系〔３〕相続〔１〕相続・遺産分割",
        issued: d(2008),
      },
    ],
    cite: { locator: "137", label: "page" },
    expect:
      "岡部喜代子「共同相続財産の占有をめぐる諸問題」野田愛子ほか編『新家族法実務大系〔３〕相続〔１〕相続・遺産分割』137頁(2008)。",
  },
  {
    rule: "5.7",
    sample: true,
    items: [
      {
        id: "a",
        type: "chapter",
        ...ja,
        author: [n("土井", "真一")],
        title: "日本国憲法と国民の司法参加—法の支配の担い手に関する覚書",
        editor: [n("土井", "真一")],
        "container-title": "岩波講座憲法４：変容する統治システム",
        issued: d(2007),
      },
    ],
    cite: { locator: "235", label: "page" },
    expect:
      "土井真一「日本国憲法と国民の司法参加—法の支配の担い手に関する覚書」土井真一編『岩波講座憲法４：変容する統治システム』235頁(2007)。",
  },
  {
    rule: "5.7",
    items: [
      {
        id: "a",
        type: "book",
        ...ja,
        editor: [n("江頭", "憲治郎")],
        author: [n("江頭", "憲治郎")],
        title: "会社法コンメンタール６—新株予約権§§236–294",
        issued: d(2009),
      },
    ],
    cite: { locator: "16", label: "page" },
    expect:
      "江頭憲治郎編『会社法コンメンタール６—新株予約権§§236–294』16頁〔江頭憲治郎執筆〕(2009)。",
  },
  {
    rule: "5.10",
    items: [
      {
        id: "a",
        type: "book",
        ...ja,
        author: [n("碓井", "光明")],
        title: "公共契約法精義",
        issued: d(2005),
      },
    ],
    notes: [
      { noteIndex: 16, cites: [{ id: "a" }] },
      { noteIndex: 20, cites: [{ id: "a", locator: "141", label: "page" }] },
    ],
    expect: "碓井光明・前掲注(16)141頁。",
  },
  {
    rule: "5.10",
    name: "同一註腳有同一作者之多篇期刊論文",
    source: "依 5.10 說明",
    items: [
      {
        id: "a",
        type: "article-journal",
        ...ja,
        author: [n("張", "三")],
        title: "甲論文",
        "title-short": "甲",
        "container-title": "公法",
        issue: "58",
        page: "141-150",
        issued: d(1996),
      },
      {
        id: "b",
        type: "article-journal",
        ...ja,
        author: [n("張", "三")],
        title: "乙論文",
        "container-title": "公法",
        issue: "59",
        page: "20-30",
        issued: d(1997),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }, { id: "b" }] },
      { noteIndex: 3, cites: [{ id: "a", locator: "145", label: "page" }] },
    ],
    expect: "張三・前掲注(1)「甲」145頁。",
  },
  {
    rule: "5.10",
    name: "未填引用頁時不輸出文獻起訖頁",
    source: "樣式註解",
    items: [
      {
        id: "a",
        type: "article-journal",
        ...ja,
        author: [n("張", "三")],
        title: "甲論文",
        "container-title": "公法",
        issue: "58",
        page: "141-150",
        issued: d(1996),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }] },
      { noteIndex: 3, cites: [{ id: "a" }] },
    ],
    expect: "張三・前掲注(1)。",
  },
  {
    rule: "5.11",
    name: "依中文 2.15（發言者寫入引用處）",
    items: [
      {
        id: "a",
        type: "webpage",
        ...ja,
        author: [lit("法務省法制審議会")],
        title: "民法（債権関係）部会第68回会議議事録",
        accessed: d(2025, 7, 11),
        URL: "https://www.moj.go.jp/content/000113298.pdf",
      },
    ],
    cite: { locator: "頁33（鹿野幹事發言）", label: "page" },
    expect:
      "法務省法制審議会，民法（債権関係）部会第68回会議議事録，頁33（鹿野幹事發言），https://www.moj.go.jp/content/000113298.pdf（最後瀏覽日：2025/07/11）。",
  },
  {
    rule: "5.1.2.5",
    source: "凡例無參考文獻清單之範例；依 5.1.2.5 說明，文獻取自 5.4",
    name: "參考文獻以中文句號結尾",
    items: [
      {
        id: "a",
        type: "book",
        ...ja,
        author: [n("小野", "昌延"), n("松村", "信夫")],
        title: "新・不正競争防止法概説",
        issued: d(2011),
      },
    ],
    bibliography: "小野昌延・松村信夫『新・不正競争防止法概説』(2011)。",
  },
];

/** 未收錄的範例。examples 為範例開頭的文字，須足以在該條號下辨識 */
export const uncovered = [
  {
    rule: "5.3",
    reason: "整段照錄於 title，與已收錄者相同",
    examples: [
      "福岡高宮崎支判平成22年1月29日金判1349号49頁",
      "大判大正12年4月30日刑集2巻378頁",
      "東京地判令和4年8月30日LEX/DB 25593703",
      "東京高判平成14年4月11日最高裁HP",
    ],
  },
  {
    rule: "5.7",
    reason: "格式與已收錄者相同",
    examples: ["梶村太市「和解・調停と要件事実」伊藤滋夫ほか編『民事要件事実"],
  },
  {
    rule: "5.7",
    reason:
      "「加藤一郎先生古稀記念」無編者的「編」字，屬書名的一部分，需另行設計",
    examples: ["平井宜雄｢債権者代位権の理論的位置—解約返戻金支払請求権の差"],
  },
  {
    rule: "5.8",
    reason: "判例評釋的〔裁判資訊〕無對應欄位",
    examples: ["髙部眞規子｢民事再生法上の共益債権を弁済により代位した者が民"],
  },
  {
    rule: "5.8",
    reason: "「編著」無對應的著作方式",
    examples: [
      "東京・大阪医療訴訟研究会編著『医療訴訟ケースファイルVol.3』127頁(2010)",
    ],
  },
  {
    rule: "5.9",
    reason: "座談會的〔発言〕無對應欄位",
    examples: ["綿貫芳源ほか｢行政事件訴訟法を見直す（下）｣自治研究76巻6号"],
  },
];
