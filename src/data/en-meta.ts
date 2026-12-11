import type { ModuleId, ModuleMeta, PromptRecipe } from "../types/glossary";

/** 模块元信息英文覆盖层（i18n） */
export const EN_MODULES: Record<
  ModuleId,
  Pick<ModuleMeta, "short" | "name" | "subtitle" | "description">
> = {
  basics: {
    short: "Basic",
    name: "Foundational Primitives",
    subtitle: "Radius · Spacing · Masks · Dividers",
    description:
      "The atomic attributes that decide a page's 'precision' and 'spatial feel' — micro-tuning words for AI. Drag the sliders to build the feel, then quote numbers in your prompts.",
  },
  styles: {
    short: "Style",
    name: "Popular Visual Styles",
    subtitle: "13 styles in vogue right now",
    description:
      "Name the style in your prompt — a hundred times more precise than 'make it pretty'. Every canvas is touchable.",
  },
  layouts: {
    short: "Layout",
    name: "Page Layouts & Skeletons",
    subtitle: "Shell · Master-detail · Sticky · Masonry",
    description:
      "How blocks are placed, and how they collapse as the screen narrows. Miniature wireframes with Desktop / Mobile toggles.",
  },
  components: {
    short: "Widget",
    name: "High-Frequency Components",
    subtitle: "Overlays · Feedback · Forms · Tables",
    description:
      "Where backend folks run out of words most often. Every canvas component really clicks — if you can't tell them apart, try them.",
  },
  motion: {
    short: "Motion",
    name: "Micro-interactions & Feedback",
    subtitle: "States · Springs · Streaming · Parallax",
    description:
      "The details that separate a toy demo from a professional product. Name the motion type plus curve parameters, and the output feels different immediately.",
  },
  typography: {
    short: "Type",
    name: "Typography & Color",
    subtitle: "Fonts · Tabular figures · Semantic color",
    description:
      "The design-system rules that decide whether a page is easy on the eyes and whether data reads clearly. Size, weight and gray are your three levers.",
  },
};

/** 场景配方英文覆盖层（i18n） */
export const EN_RECIPES: Record<string, Pick<PromptRecipe, "title" | "scenario" | "intro">> = {
  "saas-admin": {
    title: "SaaS Admin",
    scenario: "Dense, multi-role admin console",
    intro:
      "A SaaS admin console: information-dense, dominated by tables, forms and charts, with short operation paths. Prioritize scannability and efficiency; keep decorative motion restrained.",
  },
  "ai-chat": {
    title: "AI Tool Hero",
    scenario: "The front door of a conversational AI product",
    intro:
      "An AI tool's first screen: focus on the dialog and input area — futuristic but not over-decorated. Glassmorphism and aurora gradients set the mood; skeletons and micro-motion say 'generating'.",
  },
  "crud-table": {
    title: "CRUD List Page",
    scenario: "A console list-management page",
    intro:
      "A console data-list page: the table is the protagonist, with row-level actions and filters. Prioritize scannability, collapsed row actions, and complete empty/loading states; on mobile the table must scroll horizontally.",
  },
  "ai-agent-workbench": {
    title: "AI Chat Workbench",
    scenario: "Agent / conversational workbench",
    intro:
      "An AI chat / agent workbench: conversation list on the left, chat surface on the right, streaming answers, code blocks rendered in monospace. Streaming and micro-interactions dissolve the wait; commands live behind Cmd+K.",
  },
  "indie-landing": {
    title: "Indie Landing",
    scenario: "Single-page product site, conversion first",
    intro:
      "An indie developer's landing page: single-page narrative with a clear conversion goal (sign up / download). Bento grids showcase features; springy motion and scrolling detail signal craftsmanship.",
  },
};
