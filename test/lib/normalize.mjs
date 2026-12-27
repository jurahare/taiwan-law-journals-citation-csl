// 把 citeproc-js 的 HTML 輸出與凡例範例的標記，轉成同一種可比對的形式。
//
// 凡例範例（taiwan-law-journals-citation-reader 的 citation-style.json）以
// <span class="italic">、<span class="smallcaps"> 標示格式，且常在撇號處切開；
// citeproc-js 則輸出 <i> 與 <span style="font-variant:small-caps;">。
// 兩者都先拆成「文字＋格式」片段，合併相鄰同格式片段後，再序列化為
// <i>…</i>、<sc>…</sc>，差異只會出在真正的文字或格式不同之處。
//
// 唯一的寬容：夾在兩段相同格式之間、只含空白或「, . : ;」的片段，視為同格式。
// 例如「<i>Title</i>, <i>in</i>」與「<i>Title, in</i>」視為相同；凡例範例與 format
// 欄位在這點上本身就不一致，且印刷上幾乎無從分辨。

const ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decode(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
    if (e[0] === "#") {
      const code =
        e[1] === "x" || e[1] === "X"
          ? parseInt(e.slice(2), 16)
          : Number(e.slice(1));
      return String.fromCodePoint(code);
    }
    return ENTITIES[e] ?? m;
  });
}

function styleOf(tag) {
  if (/^<i\b/.test(tag) || /class="italic"|font-style:\s*italic/.test(tag))
    return "i";
  if (/class="smallcaps"|font-variant:\s*small-caps/.test(tag)) return "sc";
  if (/^<b\b/.test(tag) || /font-weight:\s*bold/.test(tag)) return "b";
  if (/^<sup\b/.test(tag)) return "sup";
  return null; // 其他標記只影響結構，不視為格式
}

export function normalize(html) {
  const runs = [];
  const stack = [];
  for (const [, tag, text] of html.matchAll(/(<[^>]+>)|([^<]+)/g)) {
    if (text !== undefined) {
      const fmt = [...new Set(stack.filter(Boolean))].sort().join("+");
      const value = decode(text).replace(/ /g, " ");
      const last = runs.at(-1);
      if (last && last.fmt === fmt) last.text += value;
      else runs.push({ fmt, text: value });
    } else if (tag.startsWith("</")) {
      stack.pop();
    } else if (!tag.endsWith("/>")) {
      stack.push(styleOf(tag));
    }
  }
  for (let i = 1; i < runs.length - 1; i++) {
    const [prev, mid, next] = [runs[i - 1], runs[i], runs[i + 1]];
    if (
      mid.fmt !== prev.fmt &&
      prev.fmt === next.fmt &&
      /^[\s,.:;]+$/.test(mid.text)
    ) {
      prev.text += mid.text + next.text;
      runs.splice(i, 2);
      i--;
    }
  }
  return runs
    .map(({ fmt, text }) =>
      fmt
        ? fmt.split("+").reduceRight((acc, f) => `<${f}>${acc}</${f}>`, text)
        : text,
    )
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

/** 註腳引註不輸出結尾句號（見樣式檔頭說明 3），比對時去除範例結尾的「。」或「.」 */
export function stripFinalPeriod(s) {
  return s.replace(/(<\/\w+>)*[。.]((<\/\w+>)*)$/, "$1$2");
}
