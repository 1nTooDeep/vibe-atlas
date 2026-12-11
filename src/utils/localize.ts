import { EN_MODULES, EN_RECIPES } from "../data/en-meta";
import { EN_TERM_OVERLAYS } from "../data/terms/en";
import type { GlossaryTerm, Locale, ModuleMeta, PromptRecipe } from "../types/glossary";

/** 词条本地化：英文走覆盖层合并，缺省字段回落中文源 */
export function localizeTerm(term: GlossaryTerm, locale: Locale): GlossaryTerm {
  if (locale === "zh") return term;
  return { ...term, ...EN_TERM_OVERLAYS[term.id] };
}

export function localizeTerms(terms: GlossaryTerm[], locale: Locale): GlossaryTerm[] {
  if (locale === "zh") return terms;
  return terms.map((t) => localizeTerm(t, locale));
}

/** 模块元信息本地化 */
export function localizeModule(meta: ModuleMeta, locale: Locale): ModuleMeta {
  if (locale === "zh") return meta;
  return { ...meta, ...EN_MODULES[meta.id] };
}

/** 场景配方本地化 */
export function localizeRecipe(recipe: PromptRecipe, locale: Locale): PromptRecipe {
  if (locale === "zh") return recipe;
  return { ...recipe, ...EN_RECIPES[recipe.id] };
}
