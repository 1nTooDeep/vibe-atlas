# VibeAtlas

A visual glossary of frontend UI terms for people who build software with AI agents but do not write frontend code.

Live demo: https://1ntoodeep.github.io/vibe-atlas/

中文说明：[README.zh-CN.md](./README.zh-CN.md)

## Why

You can picture the interface. You tell the agent "make it modern with a nice hero section" and get something generic back, because it only knows the words you use. The vocabulary gap sits mostly on the frontend side: Modal versus Drawer versus Popover, skeleton screens, sticky headers, segmented controls, the 60-30-10 color budget.

VibeAtlas teaches those words with working demos instead of definitions. Every term has an interactive canvas, a plain-language reverse lookup, an analogy for backend engineers, a pitfall guide, and a ready-to-copy prompt for your agent.

## What's inside

- 128 terms in ten modules: basics, visual styles, layout & navigation, common components, data & workflow, motion & feedback, typography & color, AI-native UI, data visualization, and long-form content & editing. Each one has a demo you can poke at: inspect a station’s neighbors, collapse a network into districts, pan a graph with a minimap, or open a modal.
- The Data & Workflow module includes graphs, metric cards, tables and an interactive Gantt timeline. AI-native UI includes streaming output, chat composer, tool-call inspector and approval card.
- Data Visualization covers line/bar charts, heatmaps, scatter plots, gauges and a linked chart-filter dashboard. Long-form Content & Editing covers Markdown and rich text editors, code blocks, diff views and document outlines. Common Components includes a standalone floating selection toolbar (Bubble Menu) and native/custom control comparison.
- Motion & Feedback includes enter/exit (fade, slide, scale), expandable layout, crossfade, and error shake demos. A filterable Transition animation feature tag links the five charts to motion principles.
- Responsive demo footprints: compact (default), wide (two columns), and showcase (full row). Wide and showcase demos support an expanded interactive view.
- Breathing annotation badges on every canvas. Toggle them globally from the navbar, or hover a card to peek.
- Plain-word search. Type "毛玻璃", "frosted glass", "the red dot", or "灰色占位" and get the term, plus a note on which field matched.
- A backend analogy on every term: elevation is a call stack, optimistic UI is write-cache-before-commit, a combobox is a WHERE clause wearing a form field.
- Eight confusion labs for the pairs people mix up: Modal / Drawer / Popover, Toast / Banner, Skeleton / Spinner, Sticky / Fixed, Pagination / Infinite scroll, Tabs / Segmented control, Switch / Checkbox / Radio, Dropdown menu / Combobox. Each lab is a live side-by-side stage.
- Five scenario recipes: SaaS admin, AI tool hero, CRUD list page, AI chat workbench, indie landing. Picking one pulls its recommended terms into the prompt mixer, which composes a structured agent prompt with a Don'ts checklist at the bottom.
- Bilingual glossary content (Chinese/English), with seven UI locale options. The search index rebuilds per language.

## How to use it

1. Search in plain words, or browse a module.
2. Open a card for the full dissection: what it is, when to use it, when to avoid it, the core CSS, and two prompt tiers (basic and pro).
3. Hit "Add to mix" on the cards you need, choose a scenario, and copy the composed prompt into your agent.

## Tech

Vite, React 19, TypeScript in strict mode, Tailwind CSS v4, motion, fuse.js, lucide-react. Fully static: all term data lives in `src/data`, there is no backend.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
npm run check
```

The build runs the data check and the type checker first (`check-data && tsc && vite build`). `npm run check` asserts the things a human would otherwise have to eyeball across 128 terms: every term has a canvas in `src/demos/registry.tsx`, every term has an English overlay, no orphan overlays or registrations, every recipe only references terms that exist. CI runs it on every push and pull request (`.github/workflows/ci.yml`).

The codebase separates data, demos, and the app shell: term data in `src/data`, one canvas per term in `src/demos`, the app shell in `src/components`. Canvases are lazy: each one is its own chunk, mounted only when it comes within 400px of the viewport (`LazyDemo`), and the non-default UI dictionaries are fetched on demand.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages. In CI the Vite base path switches to `/vibe-atlas/` (see `vite.config.ts`); rename it if you fork under a different repository name.
