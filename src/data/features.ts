import type { FeatureId } from "../types/glossary";

/** Shared bilingual feature labels. Stable IDs also serve as URL filter keys. */
export const FEATURES: Record<FeatureId, { zh: string; en: string }> = {
  "transition-animation": { zh: "过渡动画", en: "Transition animation" },
};

export function isFeatureId(value: string | null): value is FeatureId {
  return value !== null && Object.hasOwn(FEATURES, value);
}
