# VibeAtlas

**See the effect. Learn its name. Tell your AI exactly what to build.**

An interactive frontend visual glossary for vibe coders and backend developers, with ready-to-copy prompts and practical implementation guidance.

[**Open the live atlas →**](https://1ntoodeep.github.io/vibe-atlas/) · [中文说明](./README.zh-CN.md) · [Confusion Lab](https://1ntoodeep.github.io/vibe-atlas/?module=versus)

**129 terms** · **10 modules** · **8 comparison labs** · **9 prompt recipes** · **7 UI languages**

[![VibeAtlas homepage with live glassmorphism and plain-language search examples](./docs/screenshots/home-en.webp)](https://1ntoodeep.github.io/vibe-atlas/)

## Explore the atlas

Each screenshot is taken from the working application, using its built-in sample data. Open a linked demo to try it yourself.

| Learn the vocabulary | Compare similar patterns |
| :--- | :--- |
| [![Spacing Scale detail with backend analogy, visual cues and CSS](./docs/screenshots/pattern-detail.webp)](https://1ntoodeep.github.io/vibe-atlas/?module=basics#spacing-scale) | [![Confusion Lab comparing Modal, Drawer and Popover](./docs/screenshots/confusion-lab.webp)](https://1ntoodeep.github.io/vibe-atlas/?module=versus) |
| Inspect visual anatomy, usage, pitfalls and implementation hints. | Try easily confused UI patterns side by side. |

| Build richer dashboards | Choose the right controls |
| :--- | :--- |
| [![Filter-linked Dashboard with service filters, metrics and a line chart](./docs/screenshots/filter-dashboard.webp)](https://1ntoodeep.github.io/vibe-atlas/?module=visualization#filtered-dashboard) | [![Native versus Custom Controls with two select boxes and scroll areas](./docs/screenshots/native-controls.webp)](https://1ntoodeep.github.io/vibe-atlas/?module=components#native-vs-custom-controls) |
| See how a shared filter drives charts and metrics together. | Compare native browser controls with custom UI behavior. |

### Find a pattern even if you don't know its name

Describe what you want: “Show a toolbar when I select text.” VibeAtlas highlights relevant terms, including **Floating Toolbar / Bubble Menu**. The lookup works in Chinese and English, and uses local search rather than a model API.

[![Rich text editor with a floating formatting toolbar on selected text](./docs/screenshots/floating-toolbar.webp)](https://1ntoodeep.github.io/vibe-atlas/?module=components#floating-toolbar)

<details>
<summary>Mobile preview (Chinese UI)</summary>

<img src="./docs/screenshots/description-search-mobile.webp" width="310" alt="Mobile VibeAtlas search results for a floating toolbar" />

</details>

## Why

You can picture the interface. You tell the agent "make it modern with a nice hero section" and get something generic back, because it only knows the words you use. The vocabulary gap sits mostly on the frontend side: Modal versus Drawer versus Popover, skeleton screens, sticky headers, segmented controls, the 60-30-10 color budget.

VibeAtlas teaches those words with working demos instead of definitions. Every term has an interactive canvas, a plain-language reverse lookup, an analogy for backend engineers, a pitfall guide, and a ready-to-copy prompt for your agent.

## What's inside

- 129 terms in ten modules: basics, visual styles, layout & navigation, common components, data & workflow, motion & feedback, typography & color, AI-native UI, data visualization, and long-form content & editing. Each one has a demo you can poke at: inspect a station’s neighbors, collapse a network into districts, pan a graph with a minimap, or open a modal.
- The Data & Workflow module includes graphs, metric cards, tables and an interactive Gantt timeline. AI-native UI includes streaming output, chat composer, tool-call inspector and approval card.
- Data Visualization covers line/bar charts, heatmaps, scatter plots, gauges and a linked chart-filter dashboard. Long-form Content & Editing covers Markdown and rich text editors, code blocks, diff views and document outlines. Common Components includes a standalone floating selection toolbar (Bubble Menu) and native/custom control comparison.
- Motion & Feedback includes enter/exit (fade, slide, scale), expandable layout, crossfade, and error shake demos. A filterable Transition animation feature tag links the five charts to motion principles.
- Responsive demo footprints: compact (default), wide (two columns), and showcase (full row). Wide and showcase demos support an expanded interactive view.
- Breathing annotation badges on every canvas. Toggle them globally from the navbar, or hover a card to peek.
- Plain-word search. Type "毛玻璃", "frosted glass", "the red dot", or "灰色占位" and get the term, plus a note on which field matched.
- A backend analogy on every term: elevation is a call stack, optimistic UI is write-cache-before-commit, a combobox is a WHERE clause wearing a form field.
- Eight confusion labs for the pairs people mix up: Modal / Drawer / Popover, Toast / Banner, Skeleton / Spinner, Sticky / Fixed, Pagination / Infinite scroll, Tabs / Segmented control, Switch / Checkbox / Radio, Dropdown menu / Combobox. Each lab is a live side-by-side stage.
- Interactive scene library: four complete, fictional product examples (shop catalog, sales dashboard, document workspace and project board), with working controls, linked glossary terms and a one-click full-scene prompt.
- Nine scenario recipes: SaaS admin, AI tool hero, CRUD list page, AI chat workbench, indie landing, shop catalog, sales dashboard, document workspace, and project board. Picking one pulls its recommended terms into the prompt mixer, which composes a structured agent prompt with a Don'ts checklist at the bottom.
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

Optional browser smoke test for the interactive scene library: start a local preview and run `ATLAS_BASE_URL=http://127.0.0.1:4173 node scripts/check-scenes.mjs` with Playwright and Chromium installed. Covers 1440/390/320px, real interactions, scene prompts and Chinese navigation. Set `ATLAS_SCENE_SCREENSHOTS` to a folder to collect screenshots.

The build runs data and search checks, then TypeScript and Vite (`npm run check && tsc && vite build`). `npm run check` asserts the things a human would otherwise have to eyeball across 129 terms: every term has a canvas in `src/demos/registry.tsx`, every term has an English overlay, no orphan overlays or registrations, every recipe only references terms that exist. It also exercises plain-language search regressions. CI runs it on every push and pull request (`.github/workflows/ci.yml`).

The codebase separates data, demos, and the app shell: term data in `src/data`, one canvas per term in `src/demos`, the app shell in `src/components`. Canvases are lazy: each one is its own chunk, mounted only when it comes within 400px of the viewport (`LazyDemo`), and the non-default UI dictionaries are fetched on demand.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages. In CI the Vite base path switches to `/vibe-atlas/` (see `vite.config.ts`); rename it if you fork under a different repository name.
