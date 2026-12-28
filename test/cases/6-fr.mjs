// 凡例 6 法文文獻。expect 取自凡例範例。
import { d, n } from "../lib/csl-json.mjs";

const fr = { language: "fr" };

// 6.14 同姓不同作者的案例
const article = (id, given, title) => ({
  id,
  type: "article-journal",
  ...fr,
  author: [n("Wong", given)],
  title,
  "container-title-short": "RFDA",
  page: "10",
  issued: d(2003),
});
const woo = article("woo", "Woo", "Article A");
const san = article("san", "San", "Article B");
const wei = article("wei", "Wei", "Article C");

export default [
  {
    rule: "6.2.2",
    items: [
      {
        id: "a",
        type: "legislation",
        ...fr,
        title: "L. n° 2015-177, 16 févr. 2015, art. 1er, I, 1°, b",
      },
    ],
    expect: "L. n° 2015-177, 16 févr. 2015, art. 1er, I, 1°, b",
  },
  {
    rule: "6.5",
    sample: true,
    items: [
      {
        id: "a",
        type: "legal_case",
        ...fr,
        authority: "Cons. const.",
        number: "85-196 DC",
        issued: d(1985, 8, 8),
      },
    ],
    expect: "Cons. const., 8 août 1985, n° 85-196 DC",
  },
  {
    rule: "6.5",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...fr,
        authority: "Cass. crim.",
        genre: "QPC",
        number: "13-84.909",
        issued: d(2013, 11, 9),
      },
    ],
    expect: "Cass. crim., QPC, 9 nov. 2013, n° 13-84.909",
  },
  {
    rule: "6.5",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...fr,
        authority: "CA Paris, 4-1",
        number: "13/167377",
        issued: d(2016, 3, 11),
      },
    ],
    expect: "CA Paris, 4-1, 11 mars 2016, n° 13/167377",
  },
  {
    rule: "6.5",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...fr,
        authority: "CE, ass.",
        number: "384826",
        title: "Société La Chaîne Info (LCI)",
        issued: d(2015, 6, 17),
      },
    ],
    expect: "CE, ass., 17 juin 2015, n° 384826, Société La Chaîne Info (LCI).",
  },
  {
    rule: "6.5",
    name: "後註以 préc. 代替當事人",
    source: "樣式註解",
    items: [
      {
        id: "a",
        type: "legal_case",
        ...fr,
        authority: "CE, ass.",
        number: "384826",
        title: "Société La Chaîne Info (LCI)",
        issued: d(2015, 6, 17),
      },
    ],
    notes: [
      { cites: [{ id: "a" }] },
      { cites: [{ id: "z" }] },
      { cites: [{ id: "a" }] },
    ],
    expect: "CE, ass., 17 juin 2015, n° 384826, préc.",
  },
  {
    rule: "6.7",
    sample: true,
    items: [
      {
        id: "a",
        type: "article-journal",
        ...fr,
        author: [n("Cadiet", "Loïc")],
        title:
          "Le principe de loyauté devant le juge civil et le juge commercial",
        "container-title": "Procédures",
        issued: d(2015),
      },
    ],
    cite: { locator: "dossier 10", label: "section" },
    expect:
      "L. Cadiet, Le principe de loyauté devant le juge civil et le juge commercial, Procédures 2015, dossier 10.",
  },
  {
    rule: "6.7",
    items: [
      {
        id: "a",
        type: "article-journal",
        ...fr,
        author: [n("Hurlin-Sanchez", "Pierre")],
        title:
          "Répartition des sièges dans les intercommunalités, le calme avant la tempête?",
        "container-title-short": "CFP",
        issue: "344",
        issued: d(2014),
      },
    ],
    cite: { locator: "54", label: "page" },
    expect:
      "P. Hurlin-Sanchez, Répartition des sièges dans les intercommunalités, le calme avant la tempête?, CFP 2014, n° 344, 54.",
  },
  {
    rule: "6.7",
    sample: true,
    items: [
      {
        id: "a",
        type: "article-journal",
        ...fr,
        author: [n("Lagarde", "Paul")],
        title:
          "Les principes de base du nouveau règlement européen sur les successions",
        "container-title-short": "Rev. Crit. DIP",
        issued: d(2014),
      },
    ],
    cite: { locator: "700", label: "page" },
    expect:
      "P. Lagarde, Les principes de base du nouveau règlement européen sur les successions, Rev. Crit. DIP 2014, 700.",
  },
  {
    rule: "6.8",
    sample: true,
    items: [
      {
        id: "a",
        type: "chapter",
        ...fr,
        author: [n("Blanco", "Florent")],
        title: "Les vicissitudes de la conciliation médicale",
        editor: [n("Castaing", "Cécile"), n("Autre", "Anne")],
        "container-title": "Mélanges en l’honneur de Jean-Marie Clément",
        "collection-title": "Les Etudes hospitalières",
        issued: d(2014),
      },
    ],
    cite: { locator: "23", label: "page" },
    expect:
      "F. Blanco, Les vicissitudes de la conciliation médicale, in C. Castaing et a. (dir.), Mélanges en l’honneur de Jean-Marie Clément, 2014, Les Etudes hospitalières, 23.",
  },
  {
    rule: "6.9",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...fr,
        author: [n("Gautier", "Pierre-Yves")],
        title: "Propriété littéraire et artistique",
        volume: "1",
        edition: "9",
        issued: d(2015),
      },
    ],
    cite: { locator: "357", label: "page" },
    expect:
      "P.-Y. Gautier, Propriété littéraire et artistique, vol. 1, 9e éd., 2015, 357.",
  },
  {
    rule: "6.9",
    items: [
      {
        id: "a",
        type: "book",
        ...fr,
        editor: [n("Raymond", "Guy")],
        title: "Droit de la consommation",
        edition: "3",
        issued: d(2015),
      },
    ],
    cite: { locator: "456", label: "page" },
    expect: "G. Raymond (dir.), Droit de la consommation, 3e éd., 2015, 456.",
  },
  {
    rule: "6.9",
    sample: true,
    items: [
      {
        id: "a",
        type: "book",
        ...fr,
        editor: [
          n("Mbongo", "Pascal"),
          n("Hervouët", "François"),
          n("Santulli", "Carlo"),
        ],
        title: "Dictionnaire encyclopédique de l’Etat",
        issued: d(2014),
      },
    ],
    cite: { locator: "198", label: "page" },
    expect:
      "P. Mbongo et a. (dir.), Dictionnaire encyclopédique de l’Etat, 2014, 198.",
  },
  {
    rule: "6.10",
    sample: true,
    items: [
      {
        id: "a",
        type: "thesis",
        ...fr,
        author: [n("Defoort", "Benjamin")],
        title: "La décision administrative",
        genre: "thèse",
        publisher: "LGDJ",
        issued: d(2015),
      },
    ],
    cite: { locator: "706", label: "page" },
    expect: "B. Defoort, La décision administrative, thèse, 2015, LGDJ, 706.",
  },
  {
    rule: "6.11",
    items: [
      {
        id: "a",
        type: "book",
        ...fr,
        author: [n("Berre", "Sylvie"), n("Autre", "Anne")],
        title: "Environnement économique et managérial du notariat",
        issued: d(2014),
      },
    ],
    cite: { locator: "301", label: "page" },
    expect:
      "S. Berre et a., Environnement économique et managérial du notariat, 2014, 301.",
  },
  {
    rule: "6.12",
    items: [
      {
        id: "a",
        type: "entry-encyclopedia",
        ...fr,
        "container-title": "Joly Contrats internationaux",
        volume: "livre 1",
        title: "Le contrat international",
      },
    ],
    cite: { locator: "n° 120", label: "section" },
    expect:
      "Joly Contrats internationaux, livre 1, Le contrat international, n° 120.",
  },
  {
    rule: "6.13",
    items: [
      {
        id: "a",
        type: "webpage",
        ...fr,
        author: [n("Legeais", "Dominique")],
        title: "Contrats de distribution",
        "container-title": "JCl. Commercial",
      },
    ],
    cite: { locator: "Synthèse 50", label: "section" },
    expect:
      "D. Legeais, Contrats de distribution, JCl. Commercial, Synthèse 50.",
  },
  {
    rule: "6.13",
    name: "1er（凡例 6.1.2 序數不上標）",
    items: [
      {
        id: "a",
        type: "webpage",
        ...fr,
        author: [n("Simon", "Thomas")],
        title: "Focus Petit guide de survie des POS",
        section: "Actualités",
        "container-title": "Légibase Urbanisme",
        issued: d(2015, 10, 1),
      },
    ],
    expect:
      "T. Simon, Focus Petit guide de survie des POS, Actualités, Légibase Urbanisme, 1er oct. 2015.",
  },
  {
    rule: "6.14",
    items: [
      {
        id: "a",
        type: "article-journal",
        ...fr,
        author: [n("Hurlin-Sanchez", "Pierre")],
        title: "Répartition des sièges",
        "container-title-short": "CFP",
        issued: d(2014),
      },
    ],
    notes: [
      { noteIndex: 23, cites: [{ id: "a" }] },
      { noteIndex: 30, cites: [{ id: "a", locator: "55", label: "page" }] },
    ],
    expect: 'Hurlin-Sanchez, <span class="italic">supra</span> note 23, 55.',
  },
  {
    rule: "6.14",
    name: "同一註腳有同一作者之多篇文獻",
    source: "凡例未規定；比照 2.14 加註篇名",
    items: [
      {
        id: "a",
        type: "book",
        ...fr,
        author: [n("Wong", "Woo")],
        title: "Livre un",
        issued: d(2001),
      },
      {
        id: "b",
        type: "article-journal",
        ...fr,
        author: [n("Wong", "Woo")],
        title: "Article B : un long sous-titre",
        "title-short": "Article B",
        "container-title-short": "RFDA",
        page: "10",
        issued: d(2003),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }, { id: "b" }] },
      { noteIndex: 3, cites: [{ id: "a", locator: "5", label: "page" }] },
    ],
    expect: "Wong, Livre un, <i>supra</i> note 1, 5.",
  },
  {
    rule: "6.14",
    name: "加註篇名時優先使用短標題",
    source: "凡例未規定；比照 2.14 加註篇名",
    items: [
      {
        id: "a",
        type: "book",
        ...fr,
        author: [n("Wong", "Woo")],
        title: "Livre un",
        issued: d(2001),
      },
      {
        id: "b",
        type: "article-journal",
        ...fr,
        author: [n("Wong", "Woo")],
        title: "Article B : un long sous-titre",
        "title-short": "Article B",
        "container-title-short": "RFDA",
        page: "10",
        issued: d(2003),
      },
    ],
    notes: [
      { noteIndex: 1, cites: [{ id: "a" }, { id: "b" }] },
      { noteIndex: 3, cites: [{ id: "b", locator: "5", label: "page" }] },
    ],
    expect: "Wong, Article B, <i>supra</i> note 1, 5.",
  },
  {
    rule: "6.14",
    name: "同姓不同作者，前註補上名字縮寫",
    source: "凡例未規定；名字寫法與首次引註一致",
    items: [woo, san],
    notes: [
      { noteIndex: 1, cites: [{ id: "woo" }, { id: "san" }] },
      { noteIndex: 3, cites: [{ id: "woo", locator: "5", label: "page" }] },
    ],
    expect: "W. Wong, <i>supra</i> note 1, 5.",
  },
  {
    rule: "6.14",
    name: "同姓且名字縮寫相同，前註改用全名",
    source: "凡例未規定；名字寫法與首次引註一致",
    items: [woo, wei],
    notes: [
      { noteIndex: 1, cites: [{ id: "woo" }, { id: "wei" }] },
      { noteIndex: 3, cites: [{ id: "woo", locator: "5", label: "page" }] },
    ],
    expect: "Woo Wong, <i>supra</i> note 1, 5.",
  },
];

/** 未收錄的範例。examples 為範例開頭的文字，須足以在該條號下辨識 */
export const uncovered = [
  {
    rule: "6.1.3.1",
    reason: "分隔符號屬多筆文獻之間的串接，由使用者以 prefix、suffix 處理",
    examples: [
      "C. trav., art. R.* 1233-3-4; L",
      "G. Raymond (dir.), Droit de la",
    ],
  },
  {
    rule: "6.1.3.2",
    reason: "分隔符號屬多筆文獻之間的串接，由使用者以 prefix、suffix 處理",
    examples: [
      "L. n° 2016-162, 19 févr. 2016,",
      "CE, 9 nov. 2015, n° 342468, SAS",
    ],
  },
  {
    rule: "6.1.3.3",
    reason: "分隔符號屬多筆文獻之間的串接，由使用者以 prefix、suffix 處理",
    examples: ["CE, 9 nov. 2015, n° 342468, SAS"],
  },
  {
    rule: "6.2.1",
    reason: "完整內容照錄於 title，與已收錄的法令相同",
    examples: [
      "CMP, art. 35, II",
      "CSP, art. L. 1131-2-1, al. 4",
      "CSS, art. L. 162-12-15, al. 5",
      "C. trav., art. R.* 1233-3-4",
      "CGCT, art. D. 1115-1",
      "C. arb. sport, art. 44.2",
      "CGI, ann. II, art. 96 ter A",
    ],
  },
  {
    rule: "6.2.2",
    reason: "完整內容照錄於 title，與已收錄者相同",
    examples: [
      "L. const. n° 2008-724, 23 juill. 2008",
      "L. org. n° 2014-1392, 24 nov.",
      "L. fin. 2014 n° 2013-1278, 29 déc. 2013",
      "LFSS 2015 n° 2014-1554, 22 déc. 2014",
      "L. DADDUE n° 2013-619, 16 juill",
      "L. DMOS n° 93-121, 27 janv. 1993",
      "D. n° 2015-261, 5 mars 2015, relatif",
      "D.-L. n° 55-888, 20 mai 1955,",
      "Ord. n° 58-1067, 7 nov. 1958",
    ],
  },
  {
    rule: "6.2.3",
    reason: "完整內容照錄於 title，與已收錄的法令相同",
    examples: [
      "D., 17 juill. 2008, tendant à",
      "A., 28 août 2006, fixant la liste",
      "Circ., 31 juill. 2015, relative",
      "Circ. n° 5788-SG, 12 mai 2015,",
    ],
  },
  {
    rule: "6.3",
    reason: "公報完整內容照錄於 title",
    examples: [
      "JO n° 0116, 21 mai 2015, texte n° 1",
      "JO n° 0152, 3 juill. 2015, 11201",
      "JO n° 0261, 10 nov. 2015, texte n° 2, 20938",
      "JOAN, 23 juin 2015, 4769",
      "JO Sénat, 17 juill. 2015, 7771",
    ],
  },
  {
    rule: "6.4",
    reason: "提案完整內容照錄於 title",
    examples: ["Proposition de loi Sénat n° 680"],
  },
  {
    rule: "6.6",
    reason: "裁判彙編完整內容照錄於 title",
    examples: [
      "Rec. Cons. const., 2014, 104",
      "Bull. civ. II, n° 12",
      "Lebon, 512",
    ],
  },
  {
    rule: "6.7",
    reason: "附帶引用省略作者與篇名，屬使用者的引用方式選擇",
    examples: [
      "AJDA 2015, 100.",
      "CFP 2014, n° 344, 54.",
      "Comm. com. électr. 2010, repère 10.",
      "D. 2015, Pan., 100, obs. E. Chevrier.",
      "JCP G 2006, doctr. 100.",
      "RLDI 2015/2, n° 100.",
    ],
  },
  {
    rule: "6.10",
    reason: "序言作者、學位名無專屬欄位，須接在 publisher 後（見 README）",
    examples: [
      "J. Laurent, La propriété des droits",
      "N. Mathe, La fraude à la TVA,",
    ],
  },
  {
    rule: "6.11",
    reason: "「著者不詳」的標示無對應欄位",
    examples: ["著者不詳：Collectif, Code pénal 2016"],
  },
  {
    rule: "6.12",
    reason: "條目與編號的寫法各異，僅測一則",
    examples: [
      "TP TI service pénal, fasc. Tribunal",
      "Doc. fisc. Lefebvre, FONC-II-612.",
      "FM Litec Droit pharmaceutique, Fasc. 38.",
      "JCl. Civil Code Formulaire, Fasc. 300.",
      "FM Litec Discours et Agenda du",
    ],
  },
  {
    rule: "6.13",
    reason: "附帶引用省略作者與篇名，屬使用者的引用方式選擇",
    examples: [
      "Dalloz actualité, 1er févr. 2015",
      "www.elnet.fr",
      "Légibase Etat civil, Fiche pratique",
    ],
  },
];
