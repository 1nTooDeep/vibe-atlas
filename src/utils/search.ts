import Fuse, { type IFuseOptions, type FuseResultMatch } from "fuse.js";
import { FEATURES } from "../data/features";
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

/**
 * 创建全量词条的模糊搜索引擎。
 * 注意：传入的 terms 应当是「已本地化」的词条（App 按 locale 重建索引）。
 */
export function createTermSearch(terms: GlossaryTerm[]) {
  const fuse = new Fuse(terms, OPTIONS);
  return (query: string): TermSearchMatch[] => {
    const q = query.trim();
    if (!q) return [];
    return fuse.search(q).map((r) => {
      const keys = new Set<string>();
      for (const m of (r.matches ?? []) as FuseResultMatch[]) {
        if (m.key) keys.add(m.key);
      }
      return {
        term: r.item,
        score: r.score ?? 0,
        matchedFieldKeys: [...keys],
      };
    });
  };
}
