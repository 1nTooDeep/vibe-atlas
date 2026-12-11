/** 内容本地化管线：zh 为源文；zh-TW 走 opencc；en/ja/ko/es/fr 走英文覆盖层。 */
import { EN_MODULES, EN_RECIPES } from "../data/en-meta";
import { EN_TERM_OVERLAYS } from "../data/terms/en";
import type { GlossaryTerm, Locale, ModuleMeta, PromptRecipe } from "../types/glossary";
import { zhTW } from "../i18n/zhTW";

/** zh-TW 词条转换（按 id 缓存，字段级字符串也缓存） */
const termTWCache = new Map<string, GlossaryTerm>();
function convertTermTW(term: GlossaryTerm): GlossaryTerm {
  const hit = termTWCache.get(term.id);
  if (hit) return hit;
  const out: GlossaryTerm = {
    ...term,
    group: zhTW(term.group),
    cnName: zhTW(term.cnName),
    tag: zhTW(term.tag),
    colloquialAliases: term.colloquialAliases.map(zhTW),
    oneLiner: zhTW(term.oneLiner),
    whenToUse: zhTW(term.whenToUse),
    pitfalls: zhTW(term.pitfalls),
    anatomy: term.anatomy.map(zhTW),
    annotations: term.annotations.map((a) => ({ ...a, label: zhTW(a.label) })),
    prompts: { basic: zhTW(term.prompts.basic), pro: zhTW(term.prompts.pro) },
  };
  if (term.backendAnalogy) out.backendAnalogy = zhTW(term.backendAnalogy);
  termTWCache.set(term.id, out);
  return out;
}

/** 词条本地化：zh-TW 走 opencc 转换；en/ja/ko/es/fr 合并英文覆盖层，缺省字段回落中文源 */
export function localizeTerm(term: GlossaryTerm, locale: Locale): GlossaryTerm {
  if (locale === "zh") return term;
  if (locale === "zh-TW") return convertTermTW(term);
  return { ...term, ...EN_TERM_OVERLAYS[term.id] };
}

export function localizeTerms(terms: GlossaryTerm[], locale: Locale): GlossaryTerm[] {
  if (locale === "zh") return terms;
  return terms.map((t) => localizeTerm(t, locale));
}

const moduleTWCache = new Map<ModuleMeta, ModuleMeta>();
/** 模块元信息本地化 */
export function localizeModule(meta: ModuleMeta, locale: Locale): ModuleMeta {
  if (locale === "zh") return meta;
  if (locale === "zh-TW") {
    const hit = moduleTWCache.get(meta);
    if (hit) return hit;
    const out: ModuleMeta = {
      ...meta,
      name: zhTW(meta.name),
      subtitle: zhTW(meta.subtitle),
      description: zhTW(meta.description),
    };
    moduleTWCache.set(meta, out);
    return out;
  }
  return { ...meta, ...EN_MODULES[meta.id] };
}

/** 场景配方本地化 */
export function localizeRecipe(recipe: PromptRecipe, locale: Locale): PromptRecipe {
  if (locale === "zh") return recipe;
  if (locale === "zh-TW") {
    return {
      ...recipe,
      title: zhTW(recipe.title),
      scenario: zhTW(recipe.scenario),
      intro: zhTW(recipe.intro),
    };
  }
  return { ...recipe, ...EN_RECIPES[recipe.id] };
}
