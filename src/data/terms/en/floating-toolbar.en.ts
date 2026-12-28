import type { EnTermOverlay } from "../../../types/glossary";

export const FLOATING_TOOLBAR_EN: Record<string, EnTermOverlay> = {
  "floating-toolbar": {
    group: "Overlays & Dialogs",
    cnName: "Floating Toolbar / Bubble Menu",
    tag: "Text selection · range anchor · inline editing",
    colloquialAliases: ["Bubble Menu", "Selection Toolbar", "Floating Toolbar", "selection menu", "text selection popover", "contextual formatting toolbar"],
    oneLiner: "Selecting text reveals a compact contextual toolbar near that range, and its actions edit the selected text. Rich Text Editor is a typical composition.",
    backendAnalogy: "An operation scoped to a precise resource: the Range defines the target. Moving focus to a toolbar must not change that target.",
    whenToUse: "Rich text, annotations, code and selected-content actions. Keep unrelated document actions in a fixed toolbar.",
    pitfalls: "Do not lose the selection when invoking a tool. Flip below if space above is insufficient and clamp to visible editor bounds. Avoid covering the target, support keyboard access, dismissal, undo and safe links without touch-screen overflow. Browser-native editing commands are used only for this lightweight demo.",
    anatomy: ["Selected text and Range anchor", "Prefer above, flip below", "Compact format actions", "Retained selection and undo", "Accessible visibility state"],
    annotations: [{label: "Select text to try the floating toolbar", positionClass: "top-2 left-3"}],
    prompts: {
      basic: "Build a floating selection toolbar for headings, bold, italic and links, applying real changes to the selected content and supporting undo.",
      pro: "Anchor the menu to the selection Range rectangle; prefer above, flip below when necessary and clamp to the visible editor bounds. Preserve the Range and focus when invoking commands; bold/italic/link affect the selected text, headings affect its block. Alt+F10 enters the toolbar and Escape returns to the document; dismiss on collapsed selection/outside click. Restrict links to HTTP(S), sanitize pasted HTML, provide touch-friendly targets, fade/translate over 150ms and respect reduced motion. Reuse the same implementation in the rich text editor."
    }
  }
};
