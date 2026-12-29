import Fuse, { type IFuseOptions, type FuseResultMatch } from "fuse.js";
import { FEATURES } from "../data/features";
import { SEARCH_INTENTS } from "../data/search-intents";
import type { GlossaryTerm } from "../types/glossary";

export interface TermSearchMatch {
  term: GlossaryTerm;
  score: number;
  /** 命中的原始字段 key（UI 层负责按当前语言翻译展示） */
  matchedFieldKeys: string[];
}

const OPTIONS: IFuseOptions<GlossaryTerm> = {
  includeScore: true,
  includeMatches: true,
  ignoreLocation: true,
  threshold: 0.38,
  keys: [
    { name: "colloquialAliases", weight: 1.0 }, // 大白话反查是第一优先级
    { name: "cnName", weight: 0.9 },
    { name: "enName", weight: 0.7 },
    { name: "tag", weight: 0.45 },
    { name: "oneLiner", weight: 0.35 },
    { name: "anatomy", weight: 0.3 },
    { name: "features", weight: 0.8, getFn: term => (term.features ?? []).flatMap(id => [FEATURES[id].zh, FEATURES[id].en]) },
  ],
};

// Fuse handles names and typos; weighted lexical coverage handles longer descriptions.
const STOP = new Set([
  "a","an","the","i","want","to","how","do","is","it","can","that","when","after",
  "before","with","for","and","or","of","on","in","my","me","you","your","this",
  "like","as","be","are","some","something","make","should","let","get","then","please",
  "我想","想要","一个","一种","这个","那个","怎么","如何","一下","可以","能够",
  "时候","之后","出来","这样","什么","名字","叫什","有个","需要","用户","进行","有一",
  "界面","效果","的时","时会",
]);

function normalize(text: string) {
  return text.normalize("NFKC").toLowerCase().trim();
}

/** Chinese bigrams + Latin words: no dictionary or model required. */
function tokens(text: string): string[] {
  const out = new Set<string>();
  // Normalize common everyday paraphrases on both sides, not individual queries.
  const canonical = normalize(text)
    .replace(/我想(?:找|做|要|看)?(?:那种|一个)?|那种|的时候|的话|能不能|有没有|什么叫/g, " ")
    .replace(/文本|字句/g, "文字")
    .replace(/白光|亮光|扫光|一道光/g, "高光")
    .replace(/选中(?:一小段|一段|部分)/g, "选中")
    .replace(/最上面|顶端|顶栏/g, "顶部")
    .replace(/网页/g, "页面")
    .replace(/滚页面|滚动页面/g, "页面滚动")
    .replace(/不跟着走|固定住|粘住/g, "固定")
    .replace(/下拉(?:框|菜单|选择框)/g, "下拉选择")
    .replace(/多张图|几张图|多幅图|多个图表/g, "多个图表")
    .replace(/向左划|往左划|左划/g, "左滑")
    .replace(/往左滑|向左滑/g, "左滑")
    .replace(/截断显示三个点|截断显示三点/g, "截断省略号");
  for (const part of canonical.match(/\p{Script=Han}+|[a-z0-9]+(?:[+#][+#]?)?/gu) ?? []) {
    if (/^\p{Script=Han}/u.test(part)) {
      const chars = Array.from(part);
      for (let i = 0; i + 1 < chars.length; i++) {
        const gram = chars[i] + chars[i + 1];
        if (!STOP.has(gram) && !gram.includes("的") && !gram.includes("了")) out.add(gram);
      }
    } else if (!STOP.has(part) && part.length > 1) {
      out.add(part.replace(/(?:ing|s)$/, suffix => part.length > suffix.length + 3 ? "" : suffix));
    }
  }
  return [...out];
}

const FIELDS = [
  ["cnName", 1], ["enName", 1], ["colloquialAliases", 1], ["tag", 0.8],
  ["oneLiner", 0.85], ["anatomy", 0.75], ["whenToUse", 0.55], ["features", 0.9], ["searchIntent", 1],
] as const;

type Field = typeof FIELDS[number][0];
function values(term: GlossaryTerm, field: Field): readonly string[] {
  if (field === "searchIntent") return SEARCH_INTENTS[term.id] ?? [];
  if (field === "features") return (term.features ?? []).flatMap(id => [FEATURES[id].zh, FEATURES[id].en]);
  const value = term[field];
  return Array.isArray(value) ? value : value ? [value] : [];
}

/** The result always uses the current locale; alternate content only contributes search evidence. */
export function createTermSearch(terms: GlossaryTerm[], alternateTerms: GlossaryTerm[] = []) {
  const fuse = new Fuse(terms, OPTIONS);
  const variants = new Map<string, GlossaryTerm[]>();
  for (const term of alternateTerms) {
    const list = variants.get(term.id) ?? [];
    list.push(term);
    variants.set(term.id, list);
  }
  const docs = terms.map(term => {
    const words = new Map<string, { weight: number; field: Field }>();
    const names = new Map<string, Field>();
    for (const variant of [term, ...(variants.get(term.id) ?? [])]) {
      for (const [field, weight] of FIELDS) {
        for (const text of values(variant, field)) {
          if (weight === 1 && !names.has(normalize(text))) names.set(normalize(text), field);
          for (const word of tokens(text)) {
            if ((words.get(word)?.weight ?? 0) < weight) words.set(word, {weight, field});
          }
        }
      }
    }
    return { term, words, names };
  });
  const df = new Map<string, number>();
  for (const doc of docs) for (const word of doc.words.keys()) df.set(word, (df.get(word) ?? 0) + 1);
  const idf = (word: string) => Math.log(1 + (docs.length + 1) / ((df.get(word) ?? 0) + 1));
  return (query: string): TermSearchMatch[] => {
    const q = normalize(query);
    if (!q) return [];
    const fuzzy = fuse.search(query.trim()).map(r => ({
      term: r.item,
      score: r.score ?? 0,
      matchedFieldKeys: [...new Set((r.matches ?? []).map((m: FuseResultMatch) => m.key).filter((key): key is string => !!key))],
    }));
    const queryWords = tokens(q).slice(0, 100);
    const total = queryWords.reduce((sum, word) => sum + idf(word), 0);
    const descriptive = queryWords.length >= 3 || (queryWords.length >= 2 && /[a-z]/.test(q));
    const exact: TermSearchMatch[] = [];
    const descriptions: TermSearchMatch[] = [];
    for (const doc of docs) {
      const nameField = doc.names.get(q);
      if (nameField) {
        exact.push({term: doc.term, score: 0, matchedFieldKeys: [nameField]});
        continue;
      }
      if (!descriptive || total === 0) continue;
      const hits = queryWords.filter(w => doc.words.has(w));
      if (hits.length < 2) continue;
      const coverage = hits.reduce((sum, w) => sum + idf(w) * doc.words.get(w)!.weight, 0) / total;
      if (coverage < 0.24 && !(hits.length >= 4 && coverage >= 0.18)) continue;
      descriptions.push({
        term: doc.term,
        score: 1 - coverage,
        matchedFieldKeys: [...new Set(hits.map(w => doc.words.get(w)!.field))],
      });
    }
    descriptions.sort((a, b) => a.score - b.score);
    const combined = descriptive && descriptions.length
      ? [...exact, ...descriptions.filter(r => r.score <= descriptions[0].score + 0.18), ...fuzzy.filter(r => r.score < 0.12)]
      : [...exact, ...fuzzy];
    const seen = new Set<string>();
    return combined.filter(r => !seen.has(r.term.id) && !!seen.add(r.term.id));
  };
}
