import type { ModuleId, ModuleMeta, PromptRecipe } from "../types/glossary";

/** 模块元信息英文覆盖层（i18n） */
export const EN_MODULES: Record<
  ModuleId,
  Pick<ModuleMeta, "short" | "name" | "subtitle" | "description">
> = {
  "basics": {
    "short": "Basics",
    "name": "Basics",
    "subtitle": "Radius · Spacing · Elevation",
    "description": "Build intuition for size, spacing, elevation and visual primitives."
  },
  "styles": {
    "short": "Styles",
    "name": "Styles",
    "subtitle": "Glass · Bento · Visual styles",
    "description": "Explore visual styles in live canvases and name them in your prompts."
  },
  "layouts": {
    "short": "Layout & Nav",
    "name": "Layout & Nav",
    "subtitle": "Shell · Sidebar · Tabs · Navigation",
    "description": "Learn page structures, navigation and responsive layouts that help users find their way."
  },
  "components": {
    "short": "Components",
    "name": "Components",
    "subtitle": "Dialogs · Forms · Cards · Controls",
    "description": "Reusable UI controls for ordinary applications. Interact with the examples."
  },
  "workflow": {
    "short": "Data & Workflow",
    "name": "Data & Workflow",
    "subtitle": "Tables · Metrics · Graphs · Tasks",
    "description": "Explore complex information, relationships, dependencies and workflow progress."
  },
  "motion": {
    "short": "Motion & Feedback",
    "name": "Motion & Feedback",
    "subtitle": "States · Loading · Alerts · Transitions",
    "description": "Show what the system is doing, what happened and what users can do next."
  },
  "typography": {
    "short": "Type & Color",
    "name": "Type & Color",
    "subtitle": "Type · Semantic color · Contrast",
    "description": "Create legible typography, numeric hierarchy and meaningful color."
  },
  "ai-native": {
    "short": "AI-native UI",
    "name": "AI-native UI",
    "subtitle": "Chat · Streaming · Tools · Approval",
    "description": "Design understandable, controllable, traceable interfaces for AI applications."
  },
  "visualization": {
    "short": "Visualization",
    "name": "Data Visualization",
    "subtitle": "Trends · Comparison · Distribution · Metrics",
    "description": "Choose visual encodings that suit quantities, changes, distributions and analytical goals."
  },
  "content": {
    "short": "Content & Editing",
    "name": "Long-form Content & Editing",
    "subtitle": "Documents · Markdown · Code · Diff",
    "description": "Make articles, reports, code and editing surfaces readable, navigable and interactive."
  }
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
  "shop-catalog": {
    title: "Shop catalog",
    scenario: "Commerce · categories, search, filters and sorting",
    intro: "Design a storefront catalog with category and price filters, a real result count, active conditions and resettable sorting. Collapse filters on mobile. Product images, names and prices use consistent proportions and density. Filters and results share one source; provide reset on empty results.",
  },
  "sales-overview": {
    title: "Sales dashboard",
    scenario: "Analytics · linked metrics, trends and breakdown",
    intro: "Design a sales dashboard with shared time and region filters, three metrics, a trend line and a regional breakdown that update together. Use stable chart scales and tabular amounts; reserve semantic color for meaning. Provide an empty state without equating missing data to zero; keep transitions restrained and honor reduced motion.",
  },
  "document-workspace": {
    title: "Document workspace",
    scenario: "Editing · file list, source and live preview",
    intro: "Design a lightweight document workspace with a master-detail file list and active document. Edit, split and preview modes preserve drafts across file changes. Stack file list and content on small screens. Provide a clear document title, live preview and local reset without redundant toolbars or decoration.",
  },
  "project-board": {
    title: "Project board",
    scenario: "Planning · status columns, owners and priorities",
    intro: "Design a lightweight project board with To do, In progress and Done columns. Cards show title, priority and assignee and move using an explicit status menu. Counts and progress derive from cards. Include owner filtering and adding items. Stack groups on narrow screens; moving cards must not depend on dragging. Use restrained surfaces and semantic colors.",
  },
};
