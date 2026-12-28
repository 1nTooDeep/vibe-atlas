import type { GlossaryTerm, ModuleId } from "../types/glossary";
import { BASICS_TERMS } from "./terms/basics.data";
import { STYLES_TERMS } from "./terms/styles.data";
import { LAYOUTS_TERMS } from "./terms/layouts.data";
import { FLOATING_TOOLBAR_TERM } from "./terms/floating-toolbar.data";
import { NATIVE_CONTROLS_TERMS } from "./terms/native-controls.data";
import { COMPONENTS_TERMS } from "./terms/components.data";
import { MOTION_TERMS } from "./terms/motion.data";
import { WORKFLOW_TERMS } from "./terms/workflow.data";
import { AI_NATIVE_TERMS } from "./terms/ai-native.data";
import { TYPOGRAPHY_TERMS } from "./terms/typography.data";
import { VISUALIZATION_TERMS } from "./terms/visualization.data";
import { CONTENT_TERMS } from "./terms/content.data";

/** 全站词条聚合（搜索与配方车的数据源） */
export const ALL_TERMS: GlossaryTerm[] = [
  ...BASICS_TERMS,
  ...STYLES_TERMS,
  ...LAYOUTS_TERMS,
  ...COMPONENTS_TERMS,
  ...NATIVE_CONTROLS_TERMS,
  FLOATING_TOOLBAR_TERM,
  ...WORKFLOW_TERMS,
  ...MOTION_TERMS,
  ...TYPOGRAPHY_TERMS,
  ...AI_NATIVE_TERMS,
  ...VISUALIZATION_TERMS,
  ...CONTENT_TERMS,
];

export const TERM_MAP: ReadonlyMap<string, GlossaryTerm> = new Map(
  ALL_TERMS.map((t) => [t.id, t]),
);

export const TERMS_BY_MODULE: Record<ModuleId, GlossaryTerm[]> = {
  basics: BASICS_TERMS,
  styles: STYLES_TERMS,
  layouts: LAYOUTS_TERMS,
  components: [...COMPONENTS_TERMS,...NATIVE_CONTROLS_TERMS,FLOATING_TOOLBAR_TERM],
  workflow: WORKFLOW_TERMS,
  motion: MOTION_TERMS,
  typography: TYPOGRAPHY_TERMS,
  "ai-native": AI_NATIVE_TERMS,
  visualization: VISUALIZATION_TERMS,
  content: CONTENT_TERMS,
};
