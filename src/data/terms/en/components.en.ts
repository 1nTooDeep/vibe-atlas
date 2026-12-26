import type { EnTermOverlay } from "../../../types/glossary";

/** 模块 04 · 高频交互组件 —— 英文覆盖层 */
export const COMPONENTS_EN: Record<string, EnTermOverlay> = {
  modal: {
    group: "Overlays & Dialogs",
    cnName: "Modal / Dialog",
    tag: "Blocking dialog",
    colloquialAliases: ["popup", "dialog", "modal box", "the confirmation box that pops up dead-center"],
    oneLiner: "A strong-blocking dialog that covers the page: you must handle it (confirm a deletion, fill a short form) and close it before touching the page behind — the world pauses.",
    backendAnalogy: "A synchronous blocking call: the main flow suspends until the value returns.",
    whenToUse: "Confirming destructive actions, mandatory wizard steps, focus-worthy details.",
    pitfalls: "One per screen; don't cram long content; always provide Esc/scrim close and a focus trap.",
    anatomy: ["Scrim + centered panel", "Focus trap", "Esc to close", "150–200ms entrance"],
    annotations: [
      { label: "Click the button to open", positionClass: "top-3 left-3" },
      { label: "Scrim blocks the background", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement a Modal confirm dialog: scrim + centered panel, closable via Esc and scrim click.",
      pro: "Implement an accessible Modal: bg-slate-950/45 scrim + backdrop-blur; panel springs in scale .96→1 over 180ms; a focus trap that returns focus to the trigger on close; Esc, scrim click and close button; bottom-sheet form on mobile; no background scroll-through.",
    },
  },
  drawer: {
    group: "Overlays & Dialogs",
    cnName: "Drawer / Sheet",
    tag: "Non-blocking side slide",
    colloquialAliases: ["side panel", "slide-out", "side sheet", "the detail page sliding in from the right edge"],
    oneLiner: "A large panel sliding in from an edge (usually the right, or bottom on mobile): ideal for a table row's data details or complex filters, preserving the user's list context instead of interrupting outright.",
    backendAnalogy: "An async task queue: the main flow keeps running while a side channel handles the long job.",
    whenToUse: "Detail sidebars, carts, filter panels, settings.",
    pitfalls: "Avoid horizontal slides on mobile (gesture conflicts); drawers inside drawers is a disaster.",
    anatomy: ["Slides from an edge (right/left/bottom)", "Width ≤ 420px typically", "Scrim click to close", "Scrollable content"],
    annotations: [
      { label: "Slides in from the right", positionClass: "top-3 left-3" },
      { label: "The page is only half-blocked", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement a right-side Drawer: 420px wide, eased slide in/out, scrim click to close.",
      pro: "Implement the Drawer: width min(420px, 92vw), transform transition 300ms cubic-bezier(.32,.72,0,1) (iOS feel); fading scrim; body scroll locked while open; independently scrollable content; slides from the bottom on mobile; role=dialog + aria-modal.",
    },
  },
  popover: {
    group: "Overlays & Dialogs",
    cnName: "Popover",
    tag: "Anchored lightweight layer",
    colloquialAliases: ["bubble", "floating card", "the little menu popping up beside a button", "anchored layer"],
    oneLiner: "A small floating layer anchored to its trigger (with or without an arrow): it can hold buttons, date pickers and micro-forms — real interactive content — and closes on outside click.",
    backendAnalogy: "A contextual GET: fetch once on demand, read, leave — page state untouched.",
    whenToUse: "Filters, emoji panels, user cards, date pickers.",
    pitfalls: "Position must flip/shift against overflow; outside-click close needs care with iframes/shadow DOM.",
    anatomy: ["Anchored to the trigger", "Auto-flips against overflow", "Scrim-free lightweight layer", "Outside click / Esc to close"],
    annotations: [
      { label: "Anchored below the button", positionClass: "top-3 left-3" },
      { label: "Click outside to dismiss", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Pop a Popover anchored below its button on click; it closes when clicking outside.",
      pro: "Implement the Popover: anchor positioning with automatic flip/shift at edges; scale .95→1 over 120ms; closes on outside click and Esc; an arrow pointing at the trigger; role=dialog + aria-expanded sync; reuse for user cards, filter panels, emoji pickers.",
    },
  },
  tooltip: {
    group: "Overlays & Dialogs",
    cnName: "Tooltip",
    tag: "The hover black tip",
    colloquialAliases: ["hover hint", "hint bubble", "the black label shown only on mouse-over"],
    oneLiner: "The small black label that appears only on mouse-over: plain-text explanations only (e.g. what an icon button does); it vanishes when the pointer leaves and must never contain clickable buttons.",
    backendAnalogy: "A code comment: never executes, but saves you at the critical moment.",
    whenToUse: "Icon buttons, truncated text, jargon terms.",
    pitfalls: "Never interactive content (that's a Popover); no hover on touch — long-press or skip.",
    anatomy: ["Plain text only", "Appears after 200–400ms", "Smart flip up/down/left/right", "Optional tiny arrow"],
    annotations: [
      { label: "Appears after 300ms hover", positionClass: "top-3 left-3" },
      { label: "Plain text · in and out", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Add a Tooltip to the icon button: a dark bubble appears after 300ms hover, flipping up/down as needed.",
      pro: "Implement the Tooltip: appears after 300ms of hover/focus, dismisses immediately on leave; an 8px arrow with edge-aware flipping; plain text, never interactive; long-press fallback or ignore on touch; role=tooltip + aria-describedby wiring.",
    },
  },
  skeleton: {
    group: "Status Feedback & Loading",
    cnName: "Skeleton",
    tag: "Gray placeholder outline",
    colloquialAliases: ["skeleton screen", "gray placeholder", "the gray bars before data loads", "loading placeholder"],
    oneLiner: "While the API request is pending, gray blocks laid out exactly like the real content hold the line: they soothe anxiety and prevent the page from 'jumping' (CLS) when data lands.",
    backendAnalogy: "Render the schema before the data arrives: field positions reserved, values drop in.",
    whenToUse: "First loads of lists, cards, articles — structure you can predict.",
    pitfalls: "Don't fake it when structure is unknowable; past 3 seconds, explain or offer a cancel.",
    anatomy: ["Shapes mimic real content", "Low-contrast gray", "shimmer micro-motion", "Cross-fades into real content"],
    annotations: [
      { label: "Toggle loading / loaded", positionClass: "top-3 left-3" },
      { label: "Structure rehearsal", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Show a skeleton while the list loads: a gray avatar circle + two text bars, with a shimmer sweep.",
      pro: "Implement a Skeleton family: composable avatar/title/text/media shapes; a 1.6s shimmer honoring prefers-reduced-motion (falls back to breathing opacity); a 150ms cross-fade into real content; skeleton layout pixel-aligned with the loaded content.",
    },
  },
  toast: {
    group: "Status Feedback & Loading",
    cnName: "Toast / Snackbar",
    tag: "Auto-dismiss notice",
    colloquialAliases: ["snackbar", "light notice", "the little strip that pops up and vanishes seconds later"],
    oneLiner: "A corner-popped, auto-dismissing result notice ('Saved', 'Copied'): non-blocking operation feedback that never takes a click from the user.",
    backendAnalogy: "Fire-and-forget messaging: sent and gone, no receipt required.",
    whenToUse: "Copy success, save complete, delete-with-undo feedback.",
    pitfalls: "Cap the queue (~3); if it truly needs confirmation use a Modal/Alert; never block the primary CTA.",
    anatomy: ["Corner stacking", "2.5–4s auto-dismiss", "Icon + single line", "Optional undo button"],
    annotations: [
      { label: "Click to fire one", positionClass: "top-3 left-3" },
      { label: "Auto-dismiss at the bottom", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement a Toast: pops at bottom-center, auto-dismisses after 2.5s, with a slide-in animation.",
      pro: "Implement a Toast system: max 3 stacked, FIFO; spring slide-in, sink-and-fade out; hover pauses the countdown; success/error/info colorways; aria-live=polite announcements; a global singleton API (toast.success(...)).",
    },
  },
  "alert-banner": {
    group: "Status Feedback & Loading",
    cnName: "Alert / Callout / Banner",
    tag: "Persistent status strip",
    colloquialAliases: ["warning bar", "announcement strip", "the colored reminder box that stays on the page"],
    oneLiner: "A persistent notice pinned to the page top or above a form (e.g. 'API Key expiring soon'): it never auto-dismisses and demands the user read it or close it manually.",
    backendAnalogy: "A degraded-service notice: up until the incident closes, visible on every request.",
    whenToUse: "Maintenance notices, form error summaries, quota warnings.",
    pitfalls: "A persistent banner eats viewport height (squeezes the sticky header); not for marketing.",
    anatomy: ["Full-width or section top", "Semantic color fill (10% opacity)", "Persistent + manual close", "Icon reinforces meaning"],
    annotations: [
      { label: "Stays until resolved", positionClass: "top-3 left-3" },
      { label: "Manual close only", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Add an Alert Banner at the page top: amber semantic fill, icon, manual close button.",
      pro: "Implement the Alert Banner: four semantic states (info/success/warning/error) using 8% fill + 30% border + dark text; stays until dismissed or resolved; dismissal remembered for the session; stacks below the sticky header.",
    },
  },
  "empty-state": {
    group: "Status Feedback & Loading",
    cnName: "Empty State",
    tag: "A friendly blank slate",
    colloquialAliases: ["empty page", "no-data view", "the guidance panel when a list has no data"],
    oneLiner: "When the database returns [], don't show a blank void or a cold 'No data': a soft icon + a friendly explanation + a create-first-one button ('No projects yet — create your first').",
    backendAnalogy: "A 204 response with OPTIONS hints: nothing here, here's what you can do next.",
    whenToUse: "First use, no search results, filtered-to-empty, insufficient permission.",
    pitfalls: "'No data' alone wastes a teaching moment; illustration style must match the product.",
    anatomy: ["A small illustration/icon", "One humane sentence", "A primary action button", "A secondary helper link"],
    annotations: [
      { label: "Illustration + guidance", positionClass: "top-3 left-3" },
      { label: "Never skip the CTA", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Build an empty state: centered illustration + 'No projects yet' + a create button.",
      pro: "Implement the Empty State: illustration + headline + sub-explanation + primary CTA 'New project' + a secondary 'Import data' link; distinct copy for first-use / no-results / filtered-empty; keep the empty card the same height as the populated one to avoid jumps.",
    },
  },
  "command-palette": {
    group: "Navigation & Workhorses",
    cnName: "Command Palette / Cmd+K",
    tag: "The keyboard-first power entry",
    colloquialAliases: ["cmdk", "the quick-search box behind a shortcut", "command palette", "global search dialog", "Ctrl+K"],
    oneLiner: "The global quick-search summoned with Cmd/Ctrl+K: jump to pages, run actions, search data — all from the keyboard. The signature of modern productivity tools.",
    backendAnalogy: "One fuzzy-search API aggregating every operation: type to query, Enter to execute — the whole app's command space, indexed.",
    whenToUse: "Tool-type products, consoles, docs; value compounds past ~10 actions.",
    pitfalls: "Pick shortcuts that dodge browser/IME conflicts; the panel needs ↑↓ selection + Enter to run; don't let it become a second settings page.",
    anatomy: ["Cmd/Ctrl+K summons it", "Fuzzy search + grouped results", "↑↓ select · Enter run · Esc close", "Recents on top"],
    annotations: [
      { label: "Button or Cmd+K", positionClass: "top-3 left-3" },
      { label: "↑↓ select, Enter run", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement a Command Palette: summoned via Cmd/Ctrl+K, a search input on top + grouped command list, Esc to close.",
      pro: "Implement the Command Palette: a global keydown for Cmd/Ctrl+K (skipped while an input is focused); scrim + centered panel springing in; fuzzy search with grouped results (pages/actions/recents), looping ↑↓ selection, Enter to run, Esc to close; aria-activedescendant on the selection; focus returns to the trigger on close.",
    },
  },
  breadcrumb: {
    group: "Navigation & Workhorses",
    cnName: "Breadcrumb",
    tag: "Hierarchy trail",
    colloquialAliases: ["breadcrumbs", "path navigation", "current location", "the Home / Users / Edit trail"],
    oneLiner: "The 'Home / User Management / Edit Profile' trail: it tells you exactly where you sit in the hierarchy and lets you jump back to any ancestor with one click.",
    backendAnalogy: "A visualized URL routing table: /a/b/c at a glance, every segment clickable.",
    whenToUse: "Sites with 3+ levels: docs, consoles, category trees.",
    pitfalls: "Noise at ≤2 levels; collapse long middles into an ellipsis.",
    anatomy: ["Path + / separators", "Current page highlighted, not clickable", "Long middles collapse", "Often paired with a back button"],
    annotations: [
      { label: "Click a level to go back", positionClass: "top-3 left-3" },
      { label: "Current level not clickable", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement breadcrumbs: Home / Category / Detail with the current page highlighted and non-clickable.",
      pro: "Implement the Breadcrumb: chevron separators; beyond 4 levels the middle collapses into an ellipsis (expandable dropdown); aria-current=page and non-clickable for the current level; mobile shows only parent / current; pinned under the sticky header.",
    },
  },
  stepper: {
    group: "Navigation & Workhorses",
    cnName: "Stepper",
    tag: "Step-by-step flow",
    colloquialAliases: ["step bar", "progress steps", "wizard steps", "the 1-fill-2-validate-3-done flow"],
    oneLiner: "Split a long form into steps: '1. Fill in info → 2. Validate → 3. Done', always telling the user the current progress and what remains.",
    backendAnalogy: "A state machine made visible: each step is a node; you may only move along edges, never jump to a state whose preconditions aren't met.",
    whenToUse: "Signup wizards, checkout flows, multi-step configs — 3+ steps with dependencies.",
    pitfalls: "Past 5 steps switch to a paginated form; completed steps must stay clickable for edits; don't pile all validation onto the last step.",
    anatomy: ["Numbered dots + connector line", "Done / current / upcoming states", "Completed steps click back", "Back / Next footer"],
    annotations: [
      { label: "Next advances the flow", positionClass: "top-3 left-3" },
      { label: "Done steps click back", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Build a three-step Stepper: fill info → validate → done, current step highlighted, completed steps clickable to go back.",
      pro: "Implement the Stepper: numbered dots + a gradient connector for progress; three states (done/current/upcoming); clicking completed steps returns, upcoming disabled; 150ms fade between step contents; Back/Next footer with disabled states; aria-current=step.",
    },
  },
  tabs: {
    group: "Navigation & Workhorses",
    cnName: "Tabs",
    tag: "Same-level switcher",
    colloquialAliases: ["tab bar", "page tabs", "the switching strip"],
    oneLiner: "Fold same-level content blocks behind one row of labels — click to switch, saving vertical space.",
    backendAnalogy: "Multiple views of one resource (overview/logs/config): same data, different lens.",
    whenToUse: "Detail-page views, grouped settings, multilingual code samples.",
    pitfalls: "Past 6 switch to a dropdown; never nest tabs; lazy content should reserve height.",
    anatomy: ["Underline/pill active state", "←→ keyboard switching", "Equal-height panels", "Optional count badges"],
    annotations: [
      { label: "Click to switch", positionClass: "top-3 left-3" },
      { label: "The indicator follows", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement Tabs: three labels, a 2px underline for the active one, smooth content transitions.",
      pro: "Implement Tabs: role=tablist semantics + arrow-key switching; the active underline slides via layoutId (magic line); 150ms content fades; the container animates between different panel heights; tabs support icons + count badges.",
    },
  },
  accordion: {
    group: "Navigation & Workhorses",
    cnName: "Accordion",
    tag: "Expand-collapse list",
    colloquialAliases: ["collapsible panel", "expand collapse", "the list where you click a title to reveal content", "FAQ accordion"],
    oneLiner: "A column of items you expand one by one (classic for FAQs and multi-level side menus): collapsed by default, smooth height animation, saving vertical space.",
    backendAnalogy: "A lazily-loaded tree endpoint: children fetched on expand, first level only by default.",
    whenToUse: "FAQs, grouped settings, long form wizards.",
    pitfalls: "Don't bury critical content (SEO/print lose it); animate height, never jump.",
    anatomy: ["Title row + chevron", "Smooth height transition", "Single-open / multi-open modes", "Bold title when expanded"],
    annotations: [
      { label: "Click to expand / collapse", positionClass: "top-3 left-3" },
      { label: "Smooth height animation", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement an FAQ accordion: click to expand answers, grid-template-rows for the smooth height transition, chevron rotating.",
      pro: "Implement the Accordion: single-open (accordion) and multi-open modes; pure-CSS height animation via grid-template-rows 0fr→1fr; chevron rotates 180°; keyboard reachable (Enter/Space); no height measuring needed for dynamic content; expanded titles stay bold + brand color.",
    },
  },
  badge: {
    group: "Navigation & Workhorses",
    cnName: "Badge / Pill / Tag",
    tag: "Tiny status label",
    colloquialAliases: ["badge", "red dot", "count bubble", "the little rounded status chip"],
    oneLiner: "Badge clings to an icon's top-right corner showing an unread count (the red dot); Pill / Tag is the rounded capsule showing status ('running', 'error') or a category label.",
    backendAnalogy: "An ETag on a cache line: tiny, information-dense, instantly actionable.",
    whenToUse: "Unread counts, online status, version tags, permission marks.",
    pitfalls: "Cap numbers at 99+; red dots must have a clear-off moment; no long text in badges.",
    anatomy: ["Dot / capsule forms", "Semantic or brand colors", "Anchors to any corner", "99+ overflow folding"],
    annotations: [
      { label: "Click to add a notification", positionClass: "top-3 left-3" },
      { label: "Folds at 99+", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement badges: a notification red dot + a count capsule (99+ folding) + a soft status pill.",
      pro: "Implement the Badge family: dot (8px red dot + breathing animation) / count (99+ folding) / soft (10% semantic fill capsule); anchored positioning with -top-1 -right-1 offsets; a scale-bounce when the number changes; semantic colors from the design tokens.",
    },
  },
  "segmented-control": {
    group: "Form Controls & Data Selection",
    cnName: "Segmented Control",
    tag: "The joined-pill switcher",
    colloquialAliases: ["segmented control", "pill switcher", "day/week/month toggle", "view switcher"],
    oneLiner: "The joined-pill switcher like [Day | Week | Month] or [Preview | Code]: essentially local view/parameter switching, not page-level Tabs.",
    backendAnalogy: "A single-select enum control: one value at a time, and switching it changes downstream rendering without any navigation.",
    whenToUse: "Switching views or granularity of the same data; 2–5 options that fit on one line.",
    pitfalls: "Not for page-level navigation (that's Tabs); past 5 options use a dropdown; a sliding indicator hints 'different states of one container'.",
    anatomy: ["Joined pills + sliding indicator", "Mutually exclusive single select", "2–5 options", "Switches local content, not the page"],
    annotations: [
      { label: "Switch day / week / month", positionClass: "top-3 left-3" },
      { label: "The indicator slides", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement a segmented control: [Day|Week|Month] joined pills, selected segment white and raised, indicator sliding between them.",
      pro: "Implement the Segmented Control: gray pill container + white raised selection (layoutId slide, 200ms spring); aria-pressed states; 2–5 options, dropdown beyond that; arrow-key switching; the Tabs distinction: it switches parameters/local views only, never page navigation.",
    },
  },
  "dropdown-menu": {
    group: "Form Controls & Data Selection",
    cnName: "Dropdown Menu",
    tag: "The ⋮ command menu",
    colloquialAliases: ["kebab menu", "action menu", "more actions", "the vertical-dots menu at row end"],
    oneLiner: "The command list opened by the ⋮ at each table row's end: Edit / Copy ID / Delete (in red) — it triggers commands and never picks form values.",
    backendAnalogy: "Like actions endpoints on a REST resource: every item listed is a POST command, not a GET query form.",
    whenToUse: "Collapsing row-level actions (tables, cards, file lists); when more than 3 commands won't fit a button row.",
    pitfalls: "Don't confuse it with Select/Combobox (those pick values); destructive commands go red with confirmation; icons and separators make it professional.",
    anatomy: ["Trigger ⋯ / ⋮", "Command list + icons", "Destructive item in red, separated", "Anchored + flipping positioning"],
    annotations: [
      { label: "Click ⋮ to open", positionClass: "top-3 left-3" },
      { label: "Delete item in red", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement a row-level Dropdown Menu: triggered by ⋮, containing Edit / Copy ID / Delete (red), closing on outside click.",
      pro: "Implement the Dropdown Menu: anchored trigger + edge flipping; items with icons and a separator, destructive item red with confirmation; ↑↓ to select, Enter to run, Esc to close; role=menu + menuitem semantics; distinct from Popover (a content container) and Select (value picking) — it carries commands only.",
    },
  },
  combobox: {
    group: "Form Controls & Data Selection",
    cnName: "Combobox / Autocomplete",
    tag: "Filtered, multi-pick",
    colloquialAliases: ["searchable dropdown", "autocomplete", "multi-select tags", "dropdown with input"],
    oneLiner: "A dropdown with input filtering: when the API returns 500 users or tags, a plain select is hopeless — typed filtering plus multi-select tags is the only answer.",
    backendAnalogy: "A fuzzy-query endpoint with a WHERE clause: typing is like %q%, selections fill a tag collection that goes out with the form.",
    whenToUse: "More than ~10 options, search needed, or multi-select tags (assignees, labels, permissions).",
    pitfalls: "Large datasets need remote search with debounce; full keyboard support (arrows/Enter/Esc) is mandatory; picked tags must be removable; never render all 500 into the DOM.",
    anatomy: ["Input + filtering", "Virtualized long lists", "Picks fill as tags", "Fully keyboard reachable"],
    annotations: [
      { label: "Type to filter", positionClass: "top-3 left-3" },
      { label: "Picks fill as tags", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement a searchable dropdown: typing filters a user list; picks fill removable tags.",
      pro: "Implement the Combobox: debounced filtering (500 local records simulating remote), looping ↑↓ + Enter to pick + Esc to close + Backspace to drop the last tag; picked capsules with × removal; role=listbox + aria-selected options; virtualized scrolling past 100 items; empty and loading states included.",
    },
  },
  "switch-vs-checkbox": {
    group: "Form Controls & Data Selection",
    cnName: "Switch vs Checkbox",
    tag: "Instant vs on-submit",
    colloquialAliases: ["toggle vs checkbox", "switch", "checkbox", "when to use a switch"],
    oneLiner: "A Switch takes effect immediately (dark mode flips at once); a Checkbox only applies after submit (agreeing to terms, batch selection) — plenty of AIs mix them up too.",
    backendAnalogy: "A Switch is an auto-committing PATCH (every flip is a request); a Checkbox is a field gathered into the form for one POST.",
    whenToUse: "Switch for instantly changing state or appearance; Checkbox for batch selection, consent, anything submitted with the form.",
    pitfalls: "Never a Switch for destructive settings that need confirmation; a lone 'I agree' Checkbox must sit next to a submit action; copy should say when it takes effect.",
    anatomy: ["Switch: instant + PATCH mindset", "Checkbox: on-submit + form mindset", "Switch controls one setting", "Checkbox supports batches/terms"],
    annotations: [
      { label: "Flip the switch, instant change", positionClass: "top-3 left-3" },
      { label: "Check, then Apply", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Demo Switch and Checkbox side by side: the switch changes the panel instantly; checkboxes apply only after hitting Apply.",
      pro: "Implement the comparison: the left Switch flips the card's theme instantly (a PATCH-style immediate effect with a 150ms transition); the right Checkbox gathers picks and applies them only on [Apply] (reversible before submitting); timing copy on both columns; Switch uses role=switch + aria-checked, Checkbox keeps native semantics.",
    },
  },
  "data-table": {
    group: "Form Controls & Data Selection",
    cnName: "Data Table",
    tag: "The backend soul component",
    colloquialAliases: ["data table", "table spec", "enterprise table", "scrollable table"],
    oneLiner: "The backend soul component: sticky headers, tabular right-aligned digits, hover-revealed row actions, truncated text, a pinned action column — five keywords that decide a table's professionalism.",
    backendAnalogy: "A professional rendering of a SELECT result set: stable column widths (tabular-nums), long text truncated (LIMIT semantics), row actions collapsed into a pinned column.",
    whenToUse: "Every console data list; critical at 4+ columns or with horizontal scrolling.",
    pitfalls: "On mobile the table must be wrapped in overflow-x-auto; number columns align right or comparisons break; too many row actions collapse into a Dropdown Menu.",
    anatomy: ["Sticky header", "tabular-nums right-aligned", "Hover reveals row actions", "Single-line truncated text", "Pinned action column"],
    annotations: [
      { label: "Scroll inside the frame", positionClass: "top-3 left-3" },
      { label: "Header pins, never scrolls away", positionClass: "top-3 right-3" },
      { label: "Hover a row for actions", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement a data table: sticky header, tabular-nums right-aligned number columns, hover-revealed row actions, truncated text.",
      pro: "Implement a professional Data Table: wrap in overflow-auto (mobile never blows out); sticky top-0 header with bottom shadow; tabular-nums right-aligned numbers; Edit/Delete fading in on row hover with the action column pinned right; name column truncate with hover full text; row hover bg-slate-50; empty and loading states included.",
    },
  },

  carousel: {
    group: "Navigation & Workhorses",
    cnName: "Carousel",
    tag: "The horizontal flip-through",
    colloquialAliases: ["carousel", "slider", "swipeable banner", "rotating cards"],
    oneLiner: "One region flips horizontally through several pieces of content: arrows + dot indicators + swipe, the classic trio.",
    backendAnalogy: "The UI form of a paginated query: LIMIT 1 OFFSET n — the dots are page numbers.",
    whenToUse: "Landing-page heroes, mobile product galleries, onboarding flows; 3–7 slides is the sweet spot.",
    pitfalls: "Auto-play must be pausable and stop on hover; never put key info only on slide 2+ (reach collapses); dots must be clickable, arrows focusable.",
    anatomy: ["Arrows + dot indicators", "Swipe / drag support", "Loop or stop at ends", "Pausable auto-play"],
    annotations: [
      { label: "Dots = page numbers, clickable", positionClass: "top-3 left-3" },
      { label: "Auto-play is pausable", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Build a 3-slide carousel: arrows + clickable dots, scroll-snap sliding, 5s auto-play that pauses on hover.",
      pro: "Implement a Carousel: scroll-snap-type: x mandatory with scroll-snap-align: center per slide; arrows and dots keyboard-focusable with aria-label 'slide x of n'; 5s auto-play pauses on hover / focus-within / prefers-reduced-motion plus an explicit pause button; touch drag supported; key info on slide one.",
    },
  },
  "infinite-scroll": {
    group: "Status Feedback & Loading",
    cnName: "Infinite Scroll",
    tag: "The list with no bottom",
    colloquialAliases: ["infinite scroll", "scroll to load more", "endless feed", "virtualized list"],
    oneLiner: "Scroll near the bottom and the next page appends itself; pair it with virtualization to render only visible rows — ten thousand items stay smooth.",
    backendAnalogy: "Cursor pagination in frontend form: each request carries the last id of the previous batch; virtualization is SELECTing only the viewport window.",
    whenToUse: "Feeds, log streams, product lists; when users hunt for something specific, use pagination instead.",
    pitfalls: "The footer becomes unreachable — keep a 'load more' button as fallback; restore scroll position on back; long lists must virtualize or the DOM explodes.",
    anatomy: ["IntersectionObserver sentinel", "Cursor-based appending", "Skeleton rows while loading", "Virtual window renders visible rows"],
    annotations: [
      { label: "Auto-appends near the bottom", positionClass: "top-3 left-3" },
      { label: "Sentinel triggers the load", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Add infinite scroll to the log stream: an IntersectionObserver sentinel loads the next page near the bottom, skeleton rows while loading.",
      pro: "Implement Infinite Scroll: cursor pagination (carry the last id), IntersectionObserver with rootMargin 200px pre-fetch; insert 3 skeleton rows while loading; show 'no more' at the end; keep a 'load more' button for keyboard users; restore scroll position on back; virtualize past 500 rows.",
    },
  },
  "progress-indicators": {
    group: "Status Feedback & Loading",
    cnName: "Progress Indicators",
    tag: "How much longer?",
    colloquialAliases: ["progress bar", "spinner", "loading circle", "percentage progress"],
    oneLiner: "Known percentage → progress bar (determinate); unknown → spinner (indeterminate). Choosing wrong makes the wait feel longer.",
    backendAnalogy: "Task metrics: with a total you report percentage, without one you report heartbeats — never make the caller stare into a black box.",
    whenToUse: "Uploads / exports / builds get progress bars; network requests and unknown durations get spinners or skeletons.",
    pitfalls: "A fake bar stuck at 99% is worse than a spinner; waits over 10s need a cancel affordance; spinners never below 16px.",
    anatomy: ["Determinate: 0→100% bar", "Indeterminate: looping animation", "Percentage text in sync", "Long tasks cancellable"],
    annotations: [
      { label: "Known total → bar", positionClass: "top-3 left-3" },
      { label: "Unknown duration → spinner", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Add progress feedback to export: a 0→100% bar with percentage text when the total is known, a spinner otherwise.",
      pro: "Implement Progress Indicators: determinate uses role=progressbar + aria-valuenow synced to the percentage, width animates 200ms linear; indeterminate uses a ≥16px spinner or skeleton; cancel button past 10s; completion shows a check + result summary; no fake 99% stalls; reduced-motion falls back to static percentage text.",
    },
  },
  dropzone: {
    group: "Form Controls & Data Selection",
    cnName: "Dropzone",
    tag: "Throw your files in",
    colloquialAliases: ["dropzone", "drag and drop upload", "file drop area"],
    oneLiner: "A dashed box: drag a file in and the border lights up, release to upload; clicking opens the file picker as fallback.",
    backendAnalogy: "A message-queue entrance: dragover is the handshake, drop is the delivery, failed validation goes to the dead-letter queue (error message).",
    whenToUse: "Attachments, avatar changes, CSV imports, multimodal inputs of AI tools.",
    pitfalls: "dragover must preventDefault or the browser opens the file; entering child elements fires dragleave flicker (use a counter); keep a click path for keyboard users.",
    anatomy: ["Dashed border + icon guidance", "dragover highlight", "Type / size validation hints", "Click fallback picker"],
    annotations: [
      { label: "Border lights up on drag-over", positionClass: "top-3 left-3" },
      { label: "Click works too", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Build a dropzone: dashed box + icon guidance, highlight on dragover, upload on drop, click to pick files.",
      pro: "Implement a Dropzone: preventDefault on dragover/drop; dragenter/dragleave counter prevents child-element flicker; accepted types and size cap stated in the guidance copy with clear validation errors; uploading shows a file chip + progress; keyboard-focusable (role=button, Enter opens the picker); drag-over state switches border to brand color with a tinted fill.",
    },
  },
  "bottom-sheet": {
    group: "Overlays & Dialogs",
    cnName: "Bottom Sheet",
    tag: "The half-screen panel from below",
    colloquialAliases: ["bottom sheet", "pull-up panel", "half-screen drawer", "mobile sheet"],
    oneLiner: "A half-screen panel sliding up from the bottom on mobile, with a drag handle: reachable by thumb, context above stays visible.",
    backendAnalogy: "Like a child process inheriting its parent's environment: the context above persists, the panel just temporarily owns the lower half of the interaction.",
    whenToUse: "Mobile filters, share menus, action menus, detail previews; the desktop counterparts are Drawer / Modal.",
    pitfalls: "Must close by dragging down AND tapping the scrim; content past 90vh becomes full-screen; the handle is a hint — the whole header should be draggable.",
    anatomy: ["Drag handle on top", "Rounded top corners only", "Scrim dims the upper half", "Drag down / tap scrim to close"],
    annotations: [
      { label: "Handle hints drag-to-close", positionClass: "top-3 left-3" },
      { label: "Scrim tap closes too", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Build a mobile bottom sheet: springs up from the bottom, drag handle on top, 20px top corners, tap scrim to close.",
      pro: "Implement a Bottom Sheet: motion spring entrance (stiffness 300 damping 30); the whole header draggable (drag=y, close past 80px offset or high velocity); scrim tap / Esc closes; focus trapped inside; content past 90vh switches to full-screen; scrim at 40% black; focus returns to the trigger on close.",
    },
  },

  "avatar-stack": {
    group: "Navigation & Workhorses",
    cnName: "Avatar Stack",
    tag: "Collaborators, overlapped",
    colloquialAliases: ["avatar stack", "overlapping avatars", "collaborator faces", "+N avatars"],
    oneLiner: "Avatars overlap edge-to-edge with a trailing '+N' absorbing overflow: the one-glance answer to 'who's here' in collaboration products.",
    backendAnalogy: "Like a connection-pool summary view: not every connection listed, just active count and overflow.",
    whenToUse: "Doc collaborators, reviewer lists, meeting participants, task assignees.",
    pitfalls: "Keep overlap order stable (join order); +N must open the full list; avatars need border separation or they blur together; hover expansion must not block clicks.",
    anatomy: ["Negative-margin overlap", "White border separation", "+N overflow count", "Hover expands spacing"],
    annotations: [
      { label: "Hover to expand the stack", positionClass: "top-3 left-3" },
      { label: "+N absorbs overflow", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Collaborator avatar stack: negative-margin overlap + 2px white borders, show at most 5, rest collapses into +N.",
      pro: "Implement Avatar Stack: join-order overlap (−10px margin), 2px surface-color borders; cap of 5 plus a '+N' chip opening the full list; hover expands spacing over 150ms; each avatar has alt/aria-label with the name; failed loads fall back to initial color blocks; keyboard-focusable one by one.",
    },
  },
  "context-menu": {
    group: "Overlays & Dialogs",
    cnName: "Context Menu",
    tag: "The menu that lands at the cursor",
    colloquialAliases: ["context menu", "right-click menu", "right-button menu"],
    oneLiner: "Right-click drops a set of actions 'for this object' at the cursor: unlike a dropdown, it belongs to a position and an object, not a button.",
    backendAnalogy: "Like REST's OPTIONS: first ask 'what can this resource do', then decide which request to send.",
    whenToUse: "File managers, table row actions, canvas elements, code editors.",
    pitfalls: "Must preventDefault the native menu; clamp position into the viewport; Esc / outside click closes; touch has no right-click — keep a visible entry point.",
    anatomy: ["contextmenu event positioning", "Viewport clamping", "Keyboard navigable", "Esc / outside closes"],
    annotations: [
      { label: "Right-click inside the area", positionClass: "top-3 left-3" },
      { label: "Belongs to object + position", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "File list with context menu: positioned at contextmenu, preventDefault native, Esc and outside click close.",
      pro: "Implement Context Menu: cursor coords from contextmenu clamped into viewport; role=menu with arrow-key navigation, Enter executes, Esc closes and returns focus; actions generated per target object; long-press or visible button fallback on touch; 120ms scale-fade entrance.",
    },
  },
  slider: {
    group: "Form Controls & Data Selection",
    cnName: "Slider",
    tag: "Drag to pick a value",
    colloquialAliases: ["slider", "range input", "thumb drag", "value slider"],
    oneLiner: "Drag a thumb along a track to pick values: continuous quantities get sliders, precise values get an input box; two thumbs pick a range.",
    backendAnalogy: "Like a canary knob in a config center: 0–100 continuously adjustable, with an exact numeric input beside it as fallback.",
    whenToUse: "Volume / brightness, price ranges, filter thresholds; few discrete options → segmented control instead.",
    pitfalls: "Must be keyboard-adjustable (arrow keys) + aria-valuenow; thumb hit area ≥24px; dual thumbs must never cross; throttle live recomputation.",
    anatomy: ["Track + selected fill", "Thumb hit area ≥24px", "Single / dual range", "Arrow-key adjustable"],
    annotations: [
      { label: "Drag the thumb or use arrows", positionClass: "top-3 left-3" },
      { label: "Switch to dual for ranges", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Price filter with a dual slider: two thumbs pick min~max, track fills the range, values shown beside.",
      pro: "Implement Slider: native range underneath (arrow keys free) + aria-valuenow/min/max with readable labels; thumb hit area ≥24px; dual thumbs clamped against crossing; value bubble follows the thumb; throttle linked queries at 200ms; numeric input fallback for precision.",
    },
  },
  "card-anatomy": {
    "group": "Card Structure & Content",
    "cnName": "Card Anatomy",
    "tag": "Header / body / footer",
    "colloquialAliases": [
      "card anatomy",
      "card header",
      "card footer",
      "card padding",
      "card layout"
    ],
    "oneLiner": "A header, body and footer group related information: the title explains intent, content grows, and actions stay in a stable position.",
    "backendAnalogy": "Like a component contract: header states purpose, body is the payload, footer exposes operations.",
    "whenToUse": "Reusable business cards, feature links, settings and article summaries.",
    "pitfalls": "Avoid boxing every nested region; separate only where needed. Growing text must not push actions out, and never nest buttons.",
    "anatomy": [
      "Header: title and metadata",
      "Body: flexible content",
      "Footer: actions and divider",
      "Bottom-align actions in equal-height cards"
    ],
    "annotations": [
      {
        "label": "Toggle anatomy labels",
        "positionClass": "top-3 left-3"
      },
      {
        "label": "Actions stay stable",
        "positionClass": "bottom-3 left-3"
      }
    ],
    "prompts": {
      "basic": "Use a header/body/footer card structure with standard padding, gap, title hierarchy and footer actions.",
      "pro": "Build a reusable Card: title/subtitle header, flexible body, margin-top:auto footer; 16px padding and 12px gap tokens; keyboard-accessible actions without nested buttons, responsive content."
    }
  },
  "metric-card": {
    "group": "Card Structure & Content",
    "cnName": "Metric / KPI Card",
    "tag": "One primary number",
    "colloquialAliases": [
      "metric card",
      "KPI card",
      "stat card",
      "dashboard metric",
      "number tile"
    ],
    "oneLiner": "Lead with one number, label its meaning and units, then show change against a named baseline. Status should be clear at a glance.",
    "backendAnalogy": "Like a metric DTO: value, unit, period, and comparison all matter.",
    "whenToUse": "Dashboards, operational summaries and monitoring.",
    "pitfalls": "Never convey change by color alone; up is not always good; name the comparison baseline and avoid competing primary numbers.",
    "anatomy": [
      "Metric label",
      "Large tabular number + unit",
      "Change and comparison period",
      "Optional miniature trend"
    ],
    "annotations": [
      {
        "label": "Switch time range",
        "positionClass": "top-3 left-3"
      },
      {
        "label": "Show units and baseline",
        "positionClass": "bottom-3 left-3"
      }
    ],
    "prompts": {
      "basic": "Build a KPI card with a label, large tabular number, unit, trend and comparison period.",
      "pro": "Implement a metric card with a semantic title, number and units, explicit comparison period, tabular numerals, signed and textual trend cues in addition to color, and a sparkline as supporting detail. Keep legible on small screens."
    }
  },
  "selectable-card": {
    "group": "Card Structure & Content",
    "cnName": "Selectable Card",
    "tag": "The whole tile is an option",
    "colloquialAliases": [
      "selectable card",
      "radio card",
      "option tile",
      "plan selector",
      "selected card"
    ],
    "oneLiner": "Turn a radio or checkbox into a full card with enough room to explain an option and a clear selected state.",
    "backendAnalogy": "An enum with a presentation model: visible label and description, backed by a single option value.",
    "whenToUse": "Choosing plans, templates, configuration and permissions.",
    "pitfalls": "Distinguish choosing from navigation; don't depend on color alone. Never nest links or buttons inside a selection label.",
    "anatomy": [
      "Full tile hit area",
      "Native radio / check indicator",
      "Visible keyboard focus",
      "Selected border plus icon"
    ],
    "annotations": [
      {
        "label": "Click to choose a plan",
        "positionClass": "top-3 left-3"
      },
      {
        "label": "Tab and arrow keys work",
        "positionClass": "bottom-3 left-3"
      }
    ],
    "prompts": {
      "basic": "Use selectable cards for choices: full-card targets, selected outline and radio indicator, keyboard selection.",
      "pro": "Wrap a native radio in a card label with a named group and readable legend. Preserve arrow keys and focus-visible; use border, background, and indicator for selection, avoid nested interactive controls and stack on narrow screens."
    }
  },
  "media-card": {
    "group": "Card Structure & Content",
    "cnName": "Media / Content Card",
    "tag": "Cover + summary",
    "colloquialAliases": [
      "media card",
      "content card",
      "article card",
      "product card",
      "image card"
    ],
    "oneLiner": "An image with a stable ratio communicates the topic quickly; title, short summary and action complete the preview.",
    "backendAnalogy": "A lightweight projection in an index: preview image, title, summary and link to the complete record.",
    "whenToUse": "Articles, products, portfolios and knowledge-base entry points.",
    "pitfalls": "Don't stretch covers; crop around the focal point, make full titles available, and use empty alt for purely decorative images.",
    "anatomy": [
      "Stable cover ratio",
      "object-fit: cover",
      "Title and secondary hierarchy",
      "Clear action or link"
    ],
    "annotations": [
      {
        "label": "Switch the cover ratio",
        "positionClass": "top-3 left-3"
      },
      {
        "label": "Crop without distortion",
        "positionClass": "bottom-3 left-3"
      }
    ],
    "prompts": {
      "basic": "Create image/content cards with consistent 16:9 cover, title, summary and explicit detail link.",
      "pro": "Build a Media Card with aspect-ratio tokens and object-fit:cover; provide appropriate alt text, readable title and excerpt with full detail available, stable sizing to prevent layout shift, responsive columns and no unnecessary nested links."
    }
  },
  "ego-network": {
    "group": "Network Exploration",
    "cnName": "Ego Network / Node Inspector",
    "tag": "Who connects to this node?",
    "colloquialAliases": [
      "network graph",
      "node and edge graph",
      "one-hop neighbors",
      "ego network",
      "node inspector",
      "focus and context"
    ],
    "oneLiner": "Select a station to highlight its immediate neighbors without moving the network. The inspector lists exactly which stops are connected.",
    "whenToUse": "Inspect a service's direct dependencies, a person's immediate contacts, or a station's connections.",
    "pitfalls": "One hop is not the entire reachable network. Don't relayout on selection or remove the rest of the map.",
    "anatomy": [
      "Stable node positions",
      "Double-ring focus",
      "Incident edges emphasized",
      "Neighbor list"
    ],
    "annotations": [
      {
        "label": "Select a station",
        "positionClass": "top-2 left-3"
      }
    ],
    "prompts": {
      "basic": "Draw a one-hop ego network. Select a node to highlight its direct neighbors and list their names.",
      "pro": "Use stable coordinates and an explicit undirected edge list. On pointer or keyboard selection, derive immediate neighbors from those edges; keep unrelated nodes visible, mark the focus with a double ring, and update a readable neighbor list."
    }
  },
  "clustered-network": {
    "group": "Network Exploration",
    "cnName": "Clustered Graph",
    "tag": "Stops → districts",
    "colloquialAliases": [
      "cluster graph",
      "grouped network",
      "collapse nodes",
      "edge bundling",
      "aggregate graph"
    ],
    "oneLiner": "Collapse stations into district nodes. Each district shows its member count; a link between districts is labeled with the number of original cross-district tracks.",
    "whenToUse": "Reveal the structure of a busy graph before expanding it to inspect the individual members.",
    "pitfalls": "Exclude internal links from cross-group counts. Explain the grouping rule; a predefined district is not an algorithmically discovered community.",
    "anatomy": [
      "Group nodes and sizes",
      "Cross-group link counts",
      "Expand/collapse control",
      "Explicit grouping rule"
    ],
    "annotations": [
      {
        "label": "Expand the districts",
        "positionClass": "top-2 left-3"
      }
    ],
    "prompts": {
      "basic": "Add district-level collapse and expansion to a network, preserving cross-group links and their true counts.",
      "pro": "Group nodes by a stated membership field. Aggregate only cross-group edges, labeling each with its multiplicity. Expansion restores the original nodes and all edges; retain the group's color and offer a keyboard-accessible control."
    }
  },
  "graph-minimap": {
    "group": "Network Exploration",
    "cnName": "Graph Minimap",
    "tag": "Keep your bearings",
    "colloquialAliases": [
      "network map",
      "graph overview",
      "minimap",
      "overview and detail",
      "viewport rectangle",
      "pan graph"
    ],
    "oneLiner": "The main view zooms into a region while a tiny map keeps the entire network visible. Move between districts and its viewport frame follows.",
    "whenToUse": "Keep orientation when the graph is too large to read without zooming or panning.",
    "pitfalls": "The overview is not a second layout. Use the same world coordinates and draw the actual camera extent, not a decorative rectangle.",
    "anatomy": [
      "Shared coordinates",
      "Zoomed viewport",
      "Whole-network overview",
      "Synchronized viewport frame"
    ],
    "annotations": [
      {
        "label": "Move the viewport",
        "positionClass": "top-2 left-3"
      }
    ],
    "prompts": {
      "basic": "Build an overview-and-detail network graph. Switching regions should move the minimap's viewport frame.",
      "pro": "Render the same nodes and edges twice. Set the main SVG viewBox from a camera rectangle and draw that rectangle in a full-world minimap. Provide keyboard-operable region controls and keep labels readable on phones."
    }
  },
};
