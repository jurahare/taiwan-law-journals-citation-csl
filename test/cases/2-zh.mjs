// 凡例 2 中文文獻。expect 取自凡例範例（taiwan-law-journals-citation-data）。
import { d, lit, n } from "../lib/csl-json.mjs";

const zh = { language: "zh" };

// 投稿 zotero-chinese 時，部分範例的篇名較敏感，改以其他文獻示範
const substitute = "代替本條範例，供 zotero-chinese 的預覽使用；格式同本條範例";

// 2.8 前言的線上研究報告
const report = {
  id: "a",
  type: "report",
  ...zh,
  author: [n("張", "三")],
  title: "甲報告",
  issued: d(2020),
  accessed: d(2026, 1, 2),
  "number-of-pages": "11",
  URL: "https://example.org",
};

export default [
  {
    rule: "2.2",
    sample: true,
    items: [
      { id: "a", type: "legislation", ...zh, title: "民法第184條第1項前段" },
    ],
    expect: "民法第184條第1項前段。",
  },
  {
    rule: "2.3",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...zh,
        authority: "憲法法庭",
        number: "113年憲判字第10號",
        issued: d(2024),
      },
    ],
    expect: "憲法法庭113年憲判字第10號。",
  },
  {
    rule: "2.3",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...zh,
        authority: "司法院",
        number: "釋字第109號",
      },
    ],
    expect: "司法院釋字第109號。",
  },
  {
    rule: "2.3",
    name: "不受理決議（以法規類型照錄）",
    items: [
      {
        id: "a",
        type: "legislation",
        ...zh,
        title: "院台大二字第1100036313號",
      },
    ],
    expect: "院台大二字第1100036313號。",
  },
  {
    rule: "2.4",
    items: [
      {
        id: "a",
        type: "legislation",
        ...zh,
        title: "財政部98/12/11台財稅字第09800554670號令",
      },
    ],
    expect: "財政部98/12/11台財稅字第09800554670號令。",
  },
  {
    rule: "2.5",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...zh,
        authority: "最高法院",
        number: "108年度台上字第1264號",
        genre: "民事判決",
      },
    ],
    expect: "最高法院108年度台上字第1264號民事判決。",
  },
  {
    rule: "2.5",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...zh,
        authority: "大理院",
        number: "統字第1070號",
        genre: "解釋",
      },
    ],
    expect: "大理院統字第1070號解釋。",
  },
  {
    rule: "2.5",
    name: "同一註腳同一法院之複數判決",
    todo: "第二則起省略法院名稱，CSL 無從判斷；樣式註解已說明須手動處理",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...zh,
        authority: "最高法院",
        number: "104年度台上字第1700號",
        genre: "民事判決",
      },
      {
        id: "b",
        type: "legal_case",
        ...zh,
        authority: "最高法院",
        number: "106年度台上字第2428號",
        genre: "民事判決",
      },
      {
        id: "c",
        type: "legal_case",
        ...zh,
        authority: "最高法院",
        number: "110年度台上字第3166號",
        genre: "民事判決",
      },
    ],
    notes: [{ cites: [{ id: "a" }, { id: "b" }, { id: "c" }] }],
    expect:
      "最高法院104年度台上字第1700號民事判決、106年度台上字第2428號民事判決、110年度台上字第3166號民事判決。",
  },
  {
    rule: "2.5",
    sample: true,
    source: "虛構案號，供 zotero-chinese 的預覽使用；格式同本條範例",
    name: "地方法院裁判",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...zh,
        authority: "臺灣臺北地方法院",
        number: "113年度訴字第99999號",
        genre: "民事判決",
      },
    ],
    expect: "臺灣臺北地方法院113年度訴字第99999號民事判決。",
  },
  {
    rule: "2.6",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...zh,
        authority: "最高法院",
        number: "81年台上字第3521號",
        genre: "刑事判例",
      },
    ],
    expect: "最高法院81年台上字第3521號刑事判例。",
  },
  {
    rule: "2.6",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...zh,
        authority: "最高法院",
        number: "91年度第14次民事庭會議",
      },
    ],
    expect: "最高法院91年度第14次民事庭會議。",
  },
  {
    rule: "2.5",
    source: "凡例未規定；引用處標籤為段落",
    name: "裁判之段落",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...zh,
        authority: "憲法法庭",
        number: "113年憲判字第10號",
      },
    ],
    cite: { locator: "24-26", label: "paragraph" },
    expect: "憲法法庭113年憲判字第10號，第24-26段",
  },
  {
    rule: "2.7.1",
    sample: true,
    items: [
      {
        id: "a",
        type: "article-journal",
        ...zh,
        author: [n("王", "皇玉")],
        title: "論施用毒品行為之犯罪化",
        "container-title": "臺大法學論叢",
        volume: "33",
        issue: "6",
        page: "39-56",
        issued: d(2004),
      },
    ],
    expect:
      "王皇玉，論施用毒品行為之犯罪化，臺大法學論叢，33卷6期，頁39-56，2004年。",
  },
  {
    rule: "2.7.1",
    source: "雜誌類型與期刊同一格式",
    name: "雜誌文章（article-magazine）",
    items: [
      {
        id: "a",
        type: "article-magazine",
        ...zh,
        author: [n("張", "三")],
        title: "甲文章",
        "container-title": "乙雜誌",
        issue: "300",
        page: "1-20",
        issued: d(2020),
      },
    ],
    expect: "張三，甲文章，乙雜誌，300期，頁1-20，2020年",
  },
  {
    rule: "2.7.2.1",
    sample: true,
    name: "編者同作者（不填編者）",
    items: [
      {
        id: "a",
        type: "chapter",
        ...zh,
        author: [n("王", "鵬翔")],
        title: "規則是法律推理的排它性理由嗎？",
        "container-title": "2008法律思想與社會變遷",
        page: "353-379",
        issued: d(2008),
      },
    ],
    expect:
      "王鵬翔，規則是法律推理的排它性理由嗎？，收於：2008法律思想與社會變遷，頁353-379，2008年。",
  },
  {
    rule: "2.7.2.2",
    items: [
      {
        id: "a",
        type: "chapter",
        ...zh,
        author: [n("林", "子儀")],
        title: "言論自由的限制與雙軌理論",
        editor: [lit("李鴻禧教授六秩華誕祝賀論文集編輯委員會")],
        "container-title": "現代國家與憲法—李鴻禧教授六秩華誕祝賀論文集",
        issued: d(1997),
      },
    ],
    cite: { locator: "700", label: "page" },
    expect:
      "林子儀，言論自由的限制與雙軌理論，收於：李鴻禧教授六秩華誕祝賀論文集編輯委員會編，現代國家與憲法—李鴻禧教授六秩華誕祝賀論文集，頁700，1997年。",
  },
  {
    rule: "2.7.2.2",
    sample: true,
    source: substitute,
    items: [
      {
        id: "a",
        type: "chapter",
        ...zh,
        author: [n("游", "進發")],
        title: "慰撫金計算標準",
        editor: [lit("臺北大學法律學院民事法研究中心")],
        "container-title": "民法債編精選判決評釋",
        page: "73-82",
        issued: d(2021, 8),
      },
    ],
    expect:
      "游進發，慰撫金計算標準，收於：臺北大學法律學院民事法研究中心編，民法債編精選判決評釋，頁73-82，2021年。",
  },
  {
    rule: "2.8.1",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...zh,
        author: [n("王", "澤鑑")],
        title: "債法原理（一）：基本理論、債之發生",
        issued: d(1999),
      },
    ],
    cite: { locator: "110-122", label: "page" },
    expect: "王澤鑑，債法原理（一）：基本理論、債之發生，頁110-122，1999年。",
  },
  {
    rule: "2.8.2.1",
    items: [
      {
        id: "a",
        type: "book",
        ...zh,
        editor: [lit("臺灣勞動法學會")],
        author: [n("林", "佳和")],
        title: "勞動基準法釋義──施行40年之回顧與展望",
        issued: d(2024),
      },
    ],
    cite: { locator: "642-657", label: "page" },
    expect:
      "臺灣勞動法學會，勞動基準法釋義──施行40年之回顧與展望，頁642-657（林佳和執筆），2024年。",
  },
  {
    rule: "2.8.2.2",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...zh,
        author: [n("邱", "聰智")],
        contributor: [lit("姚志明校訂")],
        title: "新訂債法各論（上）",
        issued: d(2008),
      },
    ],
    cite: { locator: "23-30", label: "page" },
    expect: "邱聰智（姚志明校訂），新訂債法各論（上），頁23-30，2008年。",
  },
  {
    rule: "2.8.2.3",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...zh,
        author: [n("黃", "東熊"), n("吳", "景芳")],
        title: "刑事訴訟法論（上）",
        issued: d(2004),
      },
    ],
    cite: { locator: "70-82", label: "page" },
    expect: "黃東熊、吳景芳，刑事訴訟法論（上），頁70-82，2004年。",
  },
  {
    rule: "2.8.2.3",
    source: "依 2.8.2.3 說明；凡例無三人以上之範例",
    name: "三人以上全部列出，不用「等」",
    items: [
      {
        id: "a",
        type: "book",
        ...zh,
        author: [n("甲", "一"), n("乙", "二"), n("丙", "三"), n("丁", "四")],
        title: "書名",
        issued: d(2020),
      },
    ],
    expect: "甲一、乙二、丙三、丁四，書名，2020年。",
  },
  {
    rule: "2.9",
    items: [
      {
        id: "a",
        type: "paper-conference",
        ...zh,
        author: [n("廖", "福特")],
        title: "姓氏作為人格權—國際標準與國內實踐",
        "event-title": "第八屆「憲法解釋之理論與實務」學術研討會",
        publisher: "中央研究院法律學研究所",
        issued: d(2011, 12, 9),
      },
    ],
    cite: { locator: "10", label: "page" },
    expect:
      "廖福特，姓氏作為人格權—國際標準與國內實踐，第八屆「憲法解釋之理論與實務」學術研討會，中央研究院法律學研究所主辦，頁10，2011年12月9日。",
  },
  {
    rule: "2.9",
    sample: true,
    source: substitute,
    items: [
      {
        id: "a",
        type: "paper-conference",
        ...zh,
        author: [n("游", "進發")],
        title: "不動產交易與引進強制公證",
        "event-title": "第18届海峡两岸暨香港、澳门民法典论坛",
        publisher:
          "中国法学会民法学研究会、中国人民大学民商事法律科学研究中心、東吳大學",
        issued: d(2023, 11, 11),
      },
    ],
    cite: { locator: "1", label: "page" },
    expect:
      "游進發，不動產交易與引進強制公證，第18届海峡两岸暨香港、澳门民法典论坛，中国法学会民法学研究会、中国人民大学民商事法律科学研究中心、東吳大學主辦，頁1，2023年11月11日。",
  },
  {
    rule: "2.10",
    items: [
      {
        id: "a",
        type: "thesis",
        ...zh,
        author: [n("林", "子儀")],
        title: "國家從事公營事業之憲法基礎及界限",
        publisher: "國立臺灣大學法律學研究所",
        genre: "碩士論文",
        issued: d(1983),
      },
    ],
    cite: { locator: "30", label: "page" },
    expect:
      "林子儀，國家從事公營事業之憲法基礎及界限，國立臺灣大學法律學研究所碩士論文，頁30，1983年。",
  },
  {
    rule: "2.10",
    sample: true,
    source: substitute,
    items: [
      {
        id: "a",
        type: "thesis",
        ...zh,
        author: [n("廖", "元豪")],
        title: "競選經費管制策略之研究：自願公費選舉制度之提出",
        publisher: "東吳大學法律學研究所",
        genre: "碩士論文",
        issued: d(1995),
      },
    ],
    cite: { locator: "30", label: "page" },
    expect:
      "廖元豪，競選經費管制策略之研究：自願公費選舉制度之提出，東吳大學法律學研究所碩士論文，頁30，1995年。",
  },
  {
    rule: "2.11",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...zh,
        author: [lit("Richard A. Epstein")],
        translator: [n("簡", "資修")],
        title: "自由社會的原則",
        issued: d(2003),
      },
    ],
    cite: { locator: "35-40", label: "page" },
    expect: "Richard A. Epstein（簡資修譯），自由社會的原則，頁35-40，2003年。",
  },
  {
    rule: "2.12.1",
    items: [
      {
        id: "a",
        type: "article-newspaper",
        ...zh,
        author: [n("王", "奕琪")],
        title: "勞動節醫學生上街反過勞",
        "container-title": "大學報",
        page: "A1",
        issued: d(2012, 5, 4),
      },
    ],
    expect: "王奕琪，勞動節醫學生上街反過勞，大學報，A1版，2012年5月4日。",
  },
  {
    rule: "2.12.1",
    sample: true,
    source: substitute,
    items: [
      {
        id: "a",
        type: "article-newspaper",
        ...zh,
        author: [n("楊", "淨淳")],
        title: "台股封關周 決戰4萬點",
        "container-title": "工商時報",
        page: "A1",
        issued: d(2026, 12, 28),
      },
    ],
    expect: "楊淨淳，台股封關周 決戰4萬點，工商時報，A1版，2026年12月28日。",
  },
  {
    rule: "2.12.2",
    items: [
      {
        id: "a",
        type: "article-newspaper",
        ...zh,
        author: [n("高", "宛瑜")],
        title: "「油價漲也好」民眾：凍漲政府會內傷",
        "container-title": "聯合報",
        issued: d(2012, 4, 1),
        accessed: d(2012, 5, 3),
        URL: "http://udn.com/NEWS/BREAKINGNEWS/BREAKINGNEWS3/7000607.shtml#ixzz1qnGvJ1u1",
      },
    ],
    expect:
      "高宛瑜，「油價漲也好」民眾：凍漲政府會內傷，聯合報，2012年4月1日，http://udn.com/NEWS/BREAKINGNEWS/BREAKINGNEWS3/7000607.shtml#ixzz1qnGvJ1u1（最後瀏覽日：2012/05/03）。",
  },
  {
    rule: "2.12.2",
    sample: true,
    source: substitute,
    items: [
      {
        id: "a",
        type: "article-newspaper",
        ...zh,
        author: [n("蔡", "維斌")],
        title: "媽祖賜名全台首家「媽祖婆咖啡館」北港水道頭園區開館",
        "container-title": "聯合新聞網",
        issued: d(2026, 12, 28),
        accessed: d(2026, 12, 28),
        URL: "https://udn.com/news/story/7326/9966679",
      },
    ],
    expect:
      "蔡維斌，媽祖賜名全台首家「媽祖婆咖啡館」北港水道頭園區開館，聯合新聞網，2026年12月28日，https://udn.com/news/story/7326/9966679（最後瀏覽日：2026/12/28）。",
  },
  {
    rule: "2.13",
    items: [
      {
        id: "a",
        type: "document",
        ...zh,
        title: "立法院公報",
        volume: "71",
        issue: "101",
        issued: d(1982),
      },
    ],
    cite: { locator: "110", label: "page" },
    expect: "立法院公報，71卷101期，頁110，1982年。",
  },
  {
    rule: "2.13",
    items: [
      {
        id: "a",
        type: "document",
        ...zh,
        title: "總統府公報",
        issue: "7065",
        issued: d(2012),
      },
    ],
    cite: { locator: "28", label: "page" },
    expect: "總統府公報，7065號，頁28，2012年。",
  },
  {
    rule: "2.8.1",
    source: "凡例未規定；引用處標籤為段落",
    name: "書籍之段落",
    items: [
      {
        id: "a",
        type: "book",
        ...zh,
        author: [n("張", "三")],
        title: "甲書",
        issued: d(2020),
      },
    ],
    cite: { locator: "24", label: "paragraph" },
    expect: "張三，甲書，第24段，2020年",
  },
  {
    rule: "2.14",
    items: [
      {
        id: "a",
        type: "article-journal",
        ...zh,
        author: [n("湯", "德宗")],
        title: "篇名",
        "container-title": "期刊",
        issued: d(2000),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }] },
      { noteIndex: 3, cites: [{ id: "a" }] },
    ],
    expect: "湯德宗，註1。",
  },
  {
    rule: "2.14",
    items: [
      {
        id: "a",
        type: "article-journal",
        ...zh,
        author: [n("湯", "德宗")],
        title: "篇名",
        "container-title": "期刊",
        issued: d(2000),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }] },
      { noteIndex: 3, cites: [{ id: "a", locator: "41", label: "page" }] },
    ],
    expect: "湯德宗，註1，頁41。",
  },
  {
    rule: "2.14",
    name: "同一註腳有同一作者之多篇文獻",
    items: [
      {
        id: "a",
        type: "article-journal",
        ...zh,
        author: [n("湯", "德宗")],
        title: "台灣違憲審查制度之改革",
        "container-title": "期刊甲",
        issued: d(2000),
      },
      {
        id: "b",
        type: "article-journal",
        ...zh,
        author: [n("湯", "德宗")],
        title: "另一篇文章",
        "container-title": "期刊乙",
        issued: d(2001),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }, { id: "b" }] },
      { noteIndex: 3, cites: [{ id: "b" }] },
      { noteIndex: 4, cites: [{ id: "a", locator: "41", label: "page" }] },
    ],
    expect: "湯德宗，台灣違憲審查制度之改革，註1，頁41。",
  },
  {
    rule: "2.14",
    name: "只有編者之書，後註以編者辨識",
    source: "凡例無範例；依 2.14 格式，以 2.8.2.1 置於首位的編者代替作者",
    items: [
      {
        id: "a",
        type: "book",
        ...zh,
        editor: [n("翁", "岳生")],
        title: "行政訴訟法逐條釋義",
        issued: d(2023),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a", locator: "76", label: "page" }] },
      {
        noteIndex: 3,
        cites: [{ id: "a", locator: "頁76（許宗力執筆）", label: "page" }],
      },
    ],
    expect: "翁岳生，註1，頁76（許宗力執筆）。",
  },
  {
    rule: "2.14",
    name: "同一註腳有同一編者之多本書",
    source: "凡例無範例；依 2.14 格式，以 2.8.2.1 置於首位的編者代替作者",
    items: [
      {
        id: "a",
        type: "book",
        ...zh,
        editor: [n("翁", "岳生")],
        title: "行政訴訟法逐條釋義",
        issued: d(2023),
      },
      {
        id: "b",
        type: "book",
        ...zh,
        editor: [n("翁", "岳生")],
        title: "行政法",
        issued: d(2020),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }, { id: "b" }] },
      { noteIndex: 3, cites: [{ id: "b" }] },
      { noteIndex: 4, cites: [{ id: "a", locator: "76", label: "page" }] },
    ],
    expect: "翁岳生，行政訴訟法逐條釋義，註1，頁76。",
  },
  {
    rule: "2.14",
    source: "凡例未規定；引用處標籤為段落",
    name: "段落",
    items: [
      {
        id: "a",
        type: "book",
        ...zh,
        author: [n("張", "三")],
        title: "甲書",
        issued: d(2020),
      },
    ],
    notes: [
      { cites: [{ id: "a" }] },
      { cites: [{ id: "a", locator: "24", label: "paragraph" }] },
    ],
    expect: "張三，註1，第24段",
  },
  {
    rule: "2.15.1",
    sample: true,
    items: [
      {
        id: "a",
        type: "webpage",
        ...zh,
        author: [n("李", "建良")],
        title: "AI規範的歷史鏡象",
        "container-title": "臺灣人工智慧行動網",
        issued: d(2020, 2, 19),
        accessed: d(2025, 6, 8),
        URL: "https://ai.iias.sinica.edu.tw/ai-regulation-history-reflection/",
      },
    ],
    expect:
      "李建良，AI規範的歷史鏡象，臺灣人工智慧行動網，2020年2月19日，https://ai.iias.sinica.edu.tw/ai-regulation-history-reflection/（最後瀏覽日：2025/06/08）。",
  },
  {
    rule: "2.15.1",
    source: "依 2.8 前言；以 medium 區分為本樣式的做法",
    name: "線上研究報告：預設依網路文獻，不受姓氏筆畫（number-of-pages）影響",
    items: [{ ...report }],
    expect:
      "張三，甲報告，2020年，https://example.org（最後瀏覽日：2026/01/02）",
  },
  {
    rule: "2.8.1",
    source: "依 2.8 前言；以 medium 區分為本樣式的做法",
    name: "線上研究報告：填有 medium 者依書籍",
    items: [{ ...report, medium: "print" }],
    expect: "張三，甲報告，2020年",
  },
  {
    rule: "2.8.1",
    source: "依 2.8 前言；以 medium 區分為本樣式的做法",
    name: "研究報告：沒有網址者依書籍",
    items: [{ ...report, URL: undefined }],
    expect: "張三，甲報告，2020年",
  },
  {
    rule: "2.15.2",
    items: [
      {
        id: "a",
        type: "webpage",
        ...zh,
        author: [n("邱", "文聰")],
        title: "〈澄社評論〉旺中仙貝",
        "container-title": "自由廣場",
        issued: d(2012, 2, 3),
        URL: "http://www.libertytimes.com.tw/2012/new/feb/3/today-o8.htm",
        archive_location:
          "https://web.archive.org/web/20120408141622/http://www.libertytimes.com.tw/2012/new/feb/3/today-o8.htm",
      },
    ],
    expect:
      "邱文聰，〈澄社評論〉旺中仙貝，自由廣場，2012年2月3日，http://www.libertytimes.com.tw/2012/new/feb/3/today-o8.htm [https://web.archive.org/web/20120408141622/http://www.libertytimes.com.tw/2012/new/feb/3/today-o8.htm]。",
  },
  {
    rule: "2.15.2",
    sample: true,
    source: substitute,
    items: [
      {
        id: "a",
        type: "webpage",
        ...zh,
        author: [n("廖", "元豪")],
        title: "梁傑財案凸顯的亞裔困境",
        "container-title": "聯合報名人堂",
        issued: d(2026, 12, 11),
        URL: "https://udn.com/news/story/7340/9933178",
        archive_location:
          "https://web.archive.org/web/20261211193052/https://udn.com/news/story/7340/9933178",
      },
    ],
    expect:
      "廖元豪，梁傑財案凸顯的亞裔困境，聯合報名人堂，2026年12月11日，https://udn.com/news/story/7340/9933178 [https://web.archive.org/web/20261211193052/https://udn.com/news/story/7340/9933178]。",
  },
  {
    rule: "2.15.3",
    items: [
      {
        id: "a",
        type: "article",
        ...zh,
        author: [n("許", "家馨")],
        title: "應報即復仇？—當代應報理論及其對死刑之意涵初探",
        "container-title": "中研院法學期刊",
        issue: "15",
        page: "215-221",
        issued: d(2014),
        accessed: d(2015, 2, 13),
        URL: "publication.iias.sinica.edu.tw/90501441.pdf",
      },
    ],
    expect:
      "許家馨，應報即復仇？—當代應報理論及其對死刑之意涵初探，中研院法學期刊，15期，頁215-221，2014年，publication.iias.sinica.edu.tw/90501441.pdf（最後瀏覽日：2015/02/13）。",
  },
];

/** 未收錄的範例。examples 為範例開頭的文字，須足以在該條號下辨識 */
export const uncovered = [
  {
    rule: "2.2",
    reason: "與已收錄者同為 title 照錄",
    examples: ["憲法第27條第1項第1款", "民法第796條之1"],
  },
  {
    rule: "2.4",
    reason: "與已收錄者同為 title 照錄",
    examples: ["內政部（88）年臺內地字第8811978號函"],
  },
  {
    rule: "2.5",
    reason: "格式與已收錄的「大理院統字第1070號解釋」相同",
    examples: ["司法院院字第103號解釋", "最高法院解字第6號解釋"],
  },
  {
    rule: "2.5",
    reason: "多筆文獻的串接；各則格式與單一判決相同",
    examples: ["臺灣彰化地方法院110年度金訴字第85號刑事判決、臺灣高等法"],
  },
];
