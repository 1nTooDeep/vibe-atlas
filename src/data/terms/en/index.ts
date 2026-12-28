import type { EnTermOverlay } from "../../../types/glossary";
import { BASICS_EN } from "./basics.en";
import { FLOATING_TOOLBAR_EN } from "./floating-toolbar.en";
import { NATIVE_CONTROLS_EN } from "./native-controls.en";
import { COMPONENTS_EN } from "./components.en";
import { LAYOUTS_EN } from "./layouts.en";
import { MOTION_EN } from "./motion.en";
import { STYLES_EN } from "./styles.en";
import { WORKFLOW_EN } from "./workflow.en";
import { AI_NATIVE_EN } from "./ai-native.en";
import { TYPOGRAPHY_EN } from "./typography.en";
import { VISUALIZATION_EN } from "./visualization.en";
import { CONTENT_EN } from "./content.en";

/** TermId → 英文覆盖层（i18n 本地化的数据源） */
export const EN_TERM_OVERLAYS: Record<string, EnTermOverlay> = {
  ...BASICS_EN,
  ...STYLES_EN,
  ...LAYOUTS_EN,
  ...COMPONENTS_EN,
  ...NATIVE_CONTROLS_EN,
  ...FLOATING_TOOLBAR_EN,
  ...WORKFLOW_EN,
  ...MOTION_EN,
  ...TYPOGRAPHY_EN,
  ...AI_NATIVE_EN,
  ...VISUALIZATION_EN,
  ...CONTENT_EN,
};
