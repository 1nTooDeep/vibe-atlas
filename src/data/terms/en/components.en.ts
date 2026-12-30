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
      pro: "Implement the Segmented Control: gray pill container + horizontal selection indicator (200ms ease-out, fixed height, immediate under reduced motion); aria-pressed states; 2–5 options, dropdown beyond that; arrow-key switching; the Tabs distinction: it switches parameters/local views only, never page navigation.",
    },
  },
  "split-button": {
    group: "Form Controls & Data Selection",
    cnName: "Split Button",
    tag: "Primary and more actions",
    colloquialAliases: ["split action button", "create button with dropdown arrow", "primary button with separate arrow"],
    oneLiner: "Two adjacent independent buttons: the left runs the frequent default action, while the right arrow opens related alternatives. Unlike segmented controls or ordinary dropdown triggers, the main segment runs immediately.",
    backendAnalogy: "A default command and alternative creation strategies: the primary entry invokes the default action, while menu branches invoke distinct methods.",
    whenToUse: "Create, Send, or Export actions that have a clear default plus related alternatives.",
    pitfalls: "Never merge the two hit areas into one; avoid unrelated menu items; use a regular menu button if there is no clear default; retain at least 44px touch targets.",
    anatomy: ["Primary action runs directly", "Independent arrow + divider", "Anchored command menu", "Keyboard navigation and dismissal"],
    annotations: [
      { label: "Left runs; right opens menu", positionClass: "top-3 left-3" },
      { label: "Simulated outcome only", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement a Split Button: Create new on the left runs the action directly; a separate arrow opens Create from conversation and Create from template; outside click closes the menu.",
      pro: "Implement a Split Button with two independent buttons, shared fill and outer radius, a fine divider and 44px minimum touch targets. The menu trigger uses aria-haspopup=menu and aria-expanded. Provide Arrow Up/Down, Home/End, Enter/Space and Escape with focus restoration; dismiss on outside click or focus leaving; 150ms fade/slide respecting reduced motion. Each menu item executes its own action without changing the default.",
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
  "card-surface-variants": {
    group: "Card Structure & Content",
    "cnName": "Card Surface Variants",
    "tag": "Outline / filled / elevated",
    "colloquialAliases": [
      "outlined card",
      "elevated card",
      "filled card",
      "borderless card",
      "card surface"
    ],
    "oneLiner": "Keep the content fixed and switch the surface: a border, tinted fill, or restrained shadow changes the visual hierarchy.",
    "backendAnalogy": "Different views of the same DTO: data is constant, presentation establishes grouping and hierarchy.",
    "whenToUse": "Tool lists, dashboards, entry points; choose the surface according to density.",
    "pitfalls": "Do not mix unrelated shadows or radii in one list; static cards should not imply interaction.",
    "anatomy": [
      "Outlined: 1px border",
      "Filled: subtle tint",
      "Elevated: soft shadow",
      "Shared radius and padding"
    ],
    "annotations": [
      {
        "label": "Switch the card surface",
        "positionClass": "top-3 left-3"
      },
      {
        "label": "Content and spacing stay fixed",
        "positionClass": "bottom-3 left-3"
      }
    ],
    "prompts": {
      "basic": "Design outlined, filled, and elevated variants of the same card with consistent radius and padding.",
      "pro": "Define card tokens for 16px radius, 16/24px padding, 1px border, semantic surface and elevation; use outlines for dense lists, filled surfaces for grouping, and shadows only for emphasis. Maintain AA contrast and avoid interactive hover on static cards."
    }
  },
};
