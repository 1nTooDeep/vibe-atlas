import type { GlossaryTerm, ModuleId } from "../types/glossary";
import { BASICS_TERMS } from "./terms/basics.data";
import { STYLES_TERMS } from "./terms/styles.data";
import { LAYOUTS_TERMS } from "./terms/layouts.data";
import { COMPONENTS_TERMS } from "./terms/components.data";
import { MOTION_TERMS } from "./terms/motion.data";
import { WORKFLOW_TERMS } from "./terms/workflow.data";
import { AI_NATIVE_TERMS } from "./terms/ai-native.data";
import { TYPOGRAPHY_TERMS } from "./terms/typography.data";

/** 全站词条聚合（搜索与配方车的数据源） */
export const ALL_TERMS: GlossaryTerm[] = [
  ...BASICS_TERMS,
  ...STYLES_TERMS,
  ...LAYOUTS_TERMS,
  ...COMPONENTS_TERMS,
  ...WORKFLOW_TERMS,
  ...MOTION_TERMS,
  ...TYPOGRAPHY_TERMS,
  ...AI_NATIVE_TERMS,
];

export const TERM_MAP: ReadonlyMap<string, GlossaryTerm> = new Map(
  ALL_TERMS.map((t) => [t.id, t]),
);

export const TERMS_BY_MODULE: Record<ModuleId, GlossaryTerm[]> = {
  basics: BASICS_TERMS,
  styles: STYLES_TERMS,
  layouts: LAYOUTS_TERMS,
  components: COMPONENTS_TERMS,
  workflow: WORKFLOW_TERMS,
  motion: MOTION_TERMS,
  typography: TYPOGRAPHY_TERMS,
  "ai-native": AI_NATIVE_TERMS,
};
