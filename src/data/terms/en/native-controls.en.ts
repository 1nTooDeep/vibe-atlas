import type { EnTermOverlay } from "../../../types/glossary";

export const NATIVE_CONTROLS_EN: Record<string, EnTermOverlay> = {
  "native-vs-custom-controls": {
    group: "Form Controls & Data Selection",
    cnName: "Native vs Custom Controls",
    tag: "OS-managed vs styled",
    colloquialAliases: ["native select", "custom select", "dropdown picker", "title hint", "custom tooltip", "scrollbar styling", "browser controls comparison"],
    oneLiner: "Compare the same selection, hint and scrolling tasks: native controls delegate to the browser and OS; custom controls unify styling but must implement equivalent interaction semantics.",
    backendAnalogy: "Like using the platform SDK directly versus making an adapter: an adapter can unify presentation, but cannot sacrifice correctness.",
    whenToUse: "Understand the styling limits of native selects, title hints and scrollbars before choosing to customize. Searchable/multiselect comboboxes remain a separate pattern.",
    pitfalls: "Native menus, title hints and scrollbars vary by OS, browser and device. Never assume identical screenshots. A custom picker needs keyboard and touch behavior; hints must not depend only on hover; styled scrollbars must remain usable.",
    anatomy: ["Native select vs select-only combobox", "Native title vs role=tooltip", "Default scrollbar vs real CSS-styled scrollbar", "Selection, focus, keyboard and touch"],
    annotations: [{label:"Try both dropdowns",positionClass:"top-2 left-3"}, {label:"Compare hints and scroll tracks",positionClass:"top-2 right-3"}],
    prompts: {
      basic: "Contrast native and custom Select, title/Tooltip and default/styled Scrollbar in a live experiment without replacing real browser behavior.",
      pro: "Build a native/custom controls lab. Keep the native select's system picker; provide a select-only combobox with listbox/option, aria-expanded, aria-activedescendant, aria-selected, arrows/Home/End, Enter/Escape, outside dismissal and touch selection with focus restored. Make custom Tooltip high contrast, text-only, described by aria-describedby, available on hover/focus/tap and dismissible with Escape. Use identical scrollable content and change only real scrollbar-color/width plus compatibility CSS. Explain browser/OS differences; don't replace every native control. Preserve mobile layout, keyboard access and scrolling."
    }
  }
};
