// 建立 CSL-JSON 項目的小工具
export const n = (family, given, extra) => ({ family, given, ...extra });
export const lit = (literal) => ({ literal });
export const d = (...parts) => ({ "date-parts": [parts] });

// 夾在兩次引用之間的其他文獻，用來產生 subsequent（而非 ibid）位置
export const filler = {
  id: "z",
  type: "book",
  language: "en",
  title: "Filler",
  issued: { "date-parts": [[2000]] },
};
export const other = (noteIndex) => ({
  ...(noteIndex && { noteIndex }),
  cites: [{ id: "z" }],
});
