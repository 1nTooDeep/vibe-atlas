import type { EnTermOverlay } from "../../../types/glossary";

/** 模块 01 · 基础视觉基元 —— 英文覆盖层 */
export const BASICS_EN: Record<string, EnTermOverlay> = {
  "mask-overlay": {
    group: "Space, Layers & Occlusion",
    cnName: "Mask / Overlay",
    tag: "A translucent veil over content",
    colloquialAliases: ["scrim", "mask", "dim layer", "the dark veil behind a modal", "black translucent backdrop"],
    oneLiner:
      "A translucent sheet laid between the page content and a dialog — it hints 'the layer below is not clickable right now' and locks visual focus onto the dialog.",
    backendAnalogy:
      "A transparent logging middleware: never touches the response below, just wraps visibility around it.",
    whenToUse: "Modal backdrops, text-protection scrims over photos, video vignettes.",
    pitfalls:
      "It's a layer, not a container — manage pointer-events deliberately; above ~60% opacity it smothers the content.",
    anatomy: ["Solid color + alpha (black 40–60% is the default)", "Can fade in from transparent", "Upgraded form: add backdrop-blur", "pointer-events controlled separately"],
    annotations: [
      { label: "Three scrim modes", positionClass: "top-3 left-3" },
      { label: "Black vs blurred veil", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Add a modal scrim: full-screen 45% black, click the scrim to dismiss.",
      pro: "Build a scrim system: default bg-slate-950/45 with three forms (none / pure black veil / blurred backdrop-blur veil); 200ms fades in and out; the scrim blocks scrolling and click-to-close, Esc also closes; dialog content regains pointer events automatically.",
    },
  },
  elevation: {
    group: "Space, Layers & Occlusion",
    cnName: "Elevation",
    tag: "The feeling of a floating card",
    colloquialAliases: ["shadow levels", "how high the card floats", "shadow depth", "drop shadow", "floating layers"],
    oneLiner:
      "How far a UI element sits 'above' the screen: grounded cards get shallow, sharp shadows; floating dialogs get big, diffuse ones — shadow expresses stacking.",
    backendAnalogy:
      "A call stack: deeper frames sit closer to the user; elevation visualizes stack depth.",
    whenToUse: "Cards, dropdowns, modals, floating buttons — anywhere Z-order matters.",
    pitfalls:
      "High elevation everywhere means nobody is elevated. Use translucent black for shadow color, never flat gray.",
    anatomy: ["Elevation 0–4 tiers", "Larger y-offset → light source farther away", "High tiers pair with a slight scale-up", "Dark mode swaps shadows for light borders"],
    annotations: [
      { label: "Drag to raise elevation", positionClass: "top-3 left-3" },
      { label: "Higher = slightly larger", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Define a 4-tier elevation scale for cards, deepening progressively from flat to floating.",
      pro: "Define elevation tokens: L1 0 1px 2px/.06, L2 0 4px 12px/.08, L3 0 12px 32px/.12, L4 0 24px 60px/.18; the slider also scales the card by scale(1 + lv*.04) to sell 'floating toward you'; color always rgb(15 23 42 / x); dark mode replaces shadows with 1px rgba(255,255,255,.08) borders.",
    },
  },
  "z-index": {
    group: "Space, Layers & Occlusion",
    cnName: "Z-Index",
    tag: "Who covers whom",
    colloquialAliases: ["who covers whom", "dropdown hidden behind a table", "modal blocked by the navbar", "stacking order", "z weight"],
    oneLiner:
      "Controls front-to-back occlusion on the Z axis: 'my dropdown is covered by the table' is always a misaligned z-index hierarchy.",
    backendAnalogy:
      "A priority queue's weight: bigger numbers dequeue first — but only within the same 'context'. A nested stacking context locks child z values inside its own layer.",
    whenToUse:
      "Any overlay family: Modal / Drawer / Toast / Tooltip should follow a z-tier ladder (e.g. dropdown 100 / drawer 200 / modal 300 / toast 400).",
    pitfalls:
      "z-index only compares within one stacking context; transform / opacity / filter each create a new one. Never随手 z-99999 — build a ladder token in steps of 100.",
    anatomy: ["z only compares within a sibling context", "transform etc. create new contexts", "Tier tokens (100/200/300…)", "The whole overlay family queues in order"],
    annotations: [
      { label: "Click a card to raise it", positionClass: "top-3 left-3" },
      { label: "Higher z covers lower", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Three stacked cards; clicking toggles z-10/z-20/z-30 to show who sits on top.",
      pro: "Build a z-index demo: three offset cards, click any to bring it to front (raise z immediately; border and shadow transition 200ms); include the stacking-context trap where a transformed parent breaks child z; define a z ladder token (dropdown 100 / drawer 200 / modal 300 / toast 400) consumed site-wide.",
    },
  },
  "border-radius": {
    group: "Outline, Material & Dividers",
    cnName: "Border Radius",
    tag: "Square corners go round",
    colloquialAliases: ["rounded corners", "squircle", "that silky Apple-style corner", "radius", "pill shape"],
    oneLiner:
      "The arc of a rectangle's four corners. Rule of thumb: an outer container's radius must exceed the inner button's — concentric arcs feel harmonious (outer rounded-2xl pairs with inner rounded-xl).",
    backendAnalogy:
      "Input validation strictness: 0 is a strict right angle, large values are forgiving — pure product temperament.",
    whenToUse: "Every container and button; iOS-style squircles flatter large cards.",
    pitfalls:
      "Mismatched nested radii look stiff; silky concentric circles need inner ≈ outer − padding.",
    anatomy: ["Common radius tiers 0–32px", "9999px turns into a pill", "Nested radii stay concentric (outer = inner + padding)", "Squircle flatters large cards"],
    annotations: [
      { label: "Drag outer / inner sliders", positionClass: "top-3 left-3" },
      { label: "Toggle auto-concentric", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Build a nested-radius demo: separate sliders for the outer card and inner button, contrasting 'matching nested radii (stiff)' with 'outer = inner + padding (silky concentric)'.",
      pro: "Implement a radius concentricity demo: outer/inner sliders 0–32px; an 'auto concentric' toggle sets inner = outer − padding; side-by-side stiff vs silky comparison; define radius tier tokens (sm 8 / md 12 / lg 24 / full) with a nesting rule; large cards may use an SVG mask for iOS squircle continuity.",
    },
  },
  "hairline-divider": {
    group: "Outline, Material & Dividers",
    cnName: "Hairline Divider",
    tag: "The faint border",
    colloquialAliases: ["divider", "a faint border", "an unobtrusive separator", "1px border", "hairline"],
    oneLiner:
      "Polished modern UIs (Linear / Notion) rarely use heavy shadows — they divide regions with ultra-low-contrast 1px hairlines. The cheapest breathing room there is.",
    backendAnalogy:
      "A comment line in a log: no logic, but structure becomes scannable.",
    whenToUse: "Between list rows, sections, toolbar edges.",
    pitfalls:
      "Too dark turns into a fence; on high-DPR screens 1px physical pixels vary — fall back to box-shadow or 0.5px.",
    anatomy: ["1px or 0.5px wide", "Low contrast (border-slate-200/70, border-white/10)", "Prefer border-top/bottom", "Paired whitespace beats lines"],
    annotations: [
      { label: "Heavy vs 1px, side by side", positionClass: "top-3 left-3" },
      { label: "Toggle none / hairline", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Separate list rows with a 1px low-opacity divider (border-slate-900/8) for an airy feel.",
      pro: "Build a divider system: side-by-side 'heavy stiff border' vs 'low-opacity 1px breathing border'; default 1px rgb(15 23 42/.08), dark mode border-white/10; 0.5px box-shadow fallback for high-DPR; group spacing uses 'line + 32px whitespace', inner groups use pure lines.",
    },
  },
  "backdrop-blur": {
    group: "Outline, Material & Dividers",
    cnName: "Backdrop Blur",
    tag: "The frosted effect",
    colloquialAliases: ["background blur", "frosted glass", "the blur bleeding through from below", "frosted"],
    oneLiner:
      "Applies Gaussian blur to what's behind the container — unlike plain opacity (which makes your own text unreadable), backdrop blurs only the backdrop and keeps the foreground crisp.",
    backendAnalogy:
      "Stale-while-revalidate cache: the backdrop is still there, just blurred beyond usefulness.",
    whenToUse: "Sticky navs, overlays, glass cards — strongest over colorful, busy backdrops.",
    pitfalls:
      "A perf hazard: large or nested blurs drop frames; Safari needs -webkit-; pointless over plain backdrops.",
    anatomy: ["backdrop-filter: blur(Npx)", "Paired with a translucent fill", "Often plus saturate(1.2–1.6)", "Blurs what's behind, not itself"],
    annotations: [
      { label: "Drag the blur slider", positionClass: "top-3 left-3" },
      { label: "Only the backdrop blurs", positionClass: "bottom-3 left-3" },
      { label: "Backdrop keeps moving", positionClass: "top-3 right-3" },
    ],
    prompts: {
      basic: "Build a frosted navbar: backdrop-filter: blur(12px), 35% white fill, floating over colorful content.",
      pro: "Implement a frosted layer: backdrop-filter: blur(12px) saturate(1.4) + -webkit- fallback; animate the backdrop continuously to show the effect; a 0→20px slider watches colorful text go from crisp to soft diffusion; @supports detection degrades to solid fill on low-end devices.",
    },
  },
  "gradient-types": {
    group: "Outline, Material & Dividers",
    cnName: "Gradient Types",
    tag: "Linear / Radial / Conic",
    colloquialAliases: ["linear gradient", "radial gradient", "conic gradient", "gradient background"],
    oneLiner:
      "linear transitions along a line, radial radiates from a center, conic sweeps around an angle — entirely different directionality.",
    backendAnalogy:
      "Three aggregations: linear = sequential fold, radial = center-weighted, conic = per-angle bucketing.",
    whenToUse: "linear is the workhorse (buttons/backgrounds); radial for spotlights; conic for progress rings.",
    pitfalls: "Close color stops cause banding; keep multi-color gradients ≤3; always check text contrast on top.",
    anatomy: ["linear-gradient(direction, c1, c2)", "radial-gradient(circle at …)", "conic-gradient(from …)", "Adjustable angle / stops"],
    annotations: [
      { label: "Switch gradient type", positionClass: "top-3 left-3" },
      { label: "linear angle slider", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Show all three gradients: linear 135° indigo→sky, radial pink→violet from center, conic rainbow wheel.",
      pro: "Build a gradient playground: linear/radial/conic switcher plus a 0–360° angle slider for linear; two selectable palettes; a banding comparison preview (with vs without noise); export the CSS snippet.",
    },
  },
  "aspect-ratio": {
    group: "Space, Layers & Occlusion",
    cnName: "Aspect Ratio",
    tag: "A ratio-locked frame",
    colloquialAliases: ["width-height ratio", "ratio lock", "16 by 9", "media placeholder", "prevent layout shift"],
    oneLiner: "Lock a media container's width-to-height ratio before the asset loads — zero layout jump. One CSS line.",
    backendAnalogy: "A fixed-length database field: reserve the space up front; filling it never causes a reflow.",
    whenToUse: "Video covers, galleries, ad slots — anything 'frame first, media later'.",
    pitfalls: "Match the real asset or you'll crop the subject; don't lock ratios in mixed text+image layouts.",
    anatomy: ["aspect-ratio: 16 / 9", "object-cover for cropping", "Zero CLS reserved", "Switchable per breakpoint"],
    annotations: [
      { label: "Switch preset ratios", positionClass: "top-3 left-3" },
      { label: "Ratio stays constant", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Lock media cards at aspect-ratio: 16/9 with object-cover cropping.",
      pro: "Build a ratio container: 1:1 / 4:3 / 16:9 / 21:9 switcher with a 250ms size transition to demo placeholder stability; img uses object-cover + lazy loading; mobile drops 16:9 to 4:3; zero layout shift (CLS=0).",
    },
  },
  "spacing-scale": {
    group: "Space, Layers & Occlusion",
    cnName: "Spacing Scale",
    tag: "4px stepping system",
    colloquialAliases: ["spacing", "white space", "padding", "gap", "too cramped", "messy spacing"],
    oneLiner:
      "Every spacing value steps in 4s (4/8/12/16/24…): outer container padding is the largest, group gap comes next, inner element gaps are smallest — proximity decides what sits together.",
    backendAnalogy:
      "Like code indentation: indent levels express nesting, spacing levels express intimacy. Messy spacing reads exactly like messy indentation.",
    whenToUse: "Every layout. When a page feels 'off but you can't say why', the spacing is usually off-grid.",
    pitfalls:
      "Mixing arbitrary values like 10px/15px on one page; inverted proximity (a title far from its content while unrelated elements sit close); magic numbers without tokens.",
    anatomy: ["4/8px steps (p-6 / gap-3 / gap-2)", "Decreasing: outer > group > element", "Proximity: related things sit close", "Spacing via tokens, never magic numbers"],
    annotations: [
      { label: "Toggle cramped / grid", positionClass: "top-3 left-3" },
      { label: "Outer > group > inner", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Re-layout this card on a 4px grid: outer p-6, group gap-3, text gap-2 — no arbitrary spacing values.",
      pro: "Build a spacing system: all values step in 4px tokens; outer padding (24) > group spacing (12) > inner spacing (8), decreasing by proximity; a chaotic-vs-grid toggle to show the difference; reserve stable preview height and use a 200ms segmented selector; replace every magic number with spacing tokens.",
    },
  },
  "scroll-fade-mask": {
    group: "Outline, Material & Dividers",
    cnName: "Scroll Fade Mask",
    tag: "Scroll overflow hint",
    colloquialAliases: ["fade mask", "edge fade", "scroll hint", "overflow fade", "mask-image"],
    oneLiner:
      "Fade the overflow edge of a horizontally/vertically scrolling region with mask-image: the content is cut but a gradient says 'there is more' — far classier than a hard cut.",
    backendAnalogy: "Like a hasMore flag on paginated APIs: no truncation, just a visible signal that more is coming. The faded edge is the visual hasMore.",
    whenToUse: "Horizontal tab rails, carousel edges, long list bottoms. This site's own navbar uses it.",
    pitfalls: "Keep the fade narrow (24–48px) or it looks like discoloration; don't overlap the scrollbar; skip it when a scrollbar is already visible.",
    anatomy: ["mask-image: linear-gradient(to right, black, transparent)", "Fade band 24–48px", "Signals 'more content'", "Symmetrical on both sides if needed"],
    annotations: [
      { label: "Toggle the fade", positionClass: "top-3 left-3" },
      { label: "Drag the content right", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Add a right-edge fade to the horizontally scrolling tab rail: a mask-image linear gradient, last 40px to transparent.",
      pro: "Implement edge fades: the scroll container gets mask-image: linear-gradient(to right, black calc(100%-40px), transparent); toggle left/right fades dynamically based on scrollLeft (no fade at the end); 24–48px band; hidden scrollbar; this site's own navbar applies it.",
    },
  },

  "reduced-motion": {
    group: "Accessibility & Input Ergonomics",
    cnName: "Reduced Motion",
    tag: "Honor the system's stillness switch",
    colloquialAliases: ["reduced motion", "prefers-reduced-motion", "less animation mode", "vestibular-safe motion"],
    oneLiner: "When users enable 'reduce motion' at the OS level, big movement should become a fade or stillness — a hard requirement for users with vestibular disorders.",
    backendAnalogy: "Like a degradation flag in a config center: downstream declares 'I can't take heavy traffic', upstream must switch to gentle mode instead of pretending not to see it.",
    whenToUse: "All parallax, auto-carousels, bounces and large translations; the prefers-reduced-motion query has veto power.",
    pitfalls: "Not deleting every animation — fades usually stay; test both states; JS animations must read matchMedia, CSS alone isn't enough.",
    anatomy: ["@media (prefers-reduced-motion)", "Translation / scale → fade or still", "matchMedia synced on the JS side", "All auto-play pauses"],
    annotations: [
      { label: "Flip the switch, compare modes", positionClass: "top-3 left-3" },
      { label: "Fades stay, movement stops", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Respect prefers-reduced-motion site-wide: large translations and bounces become fades, auto-carousels pause.",
      pro: "Implement a Reduced Motion strategy: CSS media query degrades translation/scale animations to fades or stillness; JS animations read matchMedia and listen for changes; auto-play (carousels / marquees / parallax) always pauses; keep opacity transitions for state readability; both modes enter the test checklist.",
    },
  },
  "touch-target": {
    group: "Accessibility & Input Ergonomics",
    cnName: "Touch Target",
    tag: "Fingers are not mice",
    colloquialAliases: ["touch target", "tap area", "44px rule", "finger-friendly sizing"],
    oneLiner: "A fingertip covers ~7–9mm: tappable elements need at least 44×44px (Apple HIG) / 48dp (Material); small icons get padding to expand the hit area.",
    backendAnalogy: "Like tolerant API design: leave margin at parameter boundaries so callers don't misfire; the hit area is margin for fingers.",
    whenToUse: "Every tappable element on mobile: icon buttons, list rows, close crosses, pagination dots.",
    pitfalls: "Visuals can be small, hit areas must be big (padding or pseudo-element expansion); ≥8px between adjacent targets prevents mis-taps; never hide tappability behind hover.",
    anatomy: ["≥44×44px hit area", "Visual size decoupled from hit area", "≥8px between neighbors", "Icon buttons padded out"],
    annotations: [
      { label: "Toggle the hit-area x-ray", positionClass: "top-3 left-3" },
      { label: "16px visual, 44px target", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Every tappable element on mobile gets a ≥44×44px hit area: pad small icons out, keep ≥8px between neighbors.",
      pro: "Enforce Touch Target rules: all tappables ≥44×44px (48dp Material), visual size decoupled from hit area (padding or ::after expansion); ≥8px net gap between neighbors; whole list rows tappable, not just text; close crosses / dots / icon buttons all pass; audit with a hit-area x-ray overlay.",
    },
  },

  "focus-trap": {
    group: "Accessibility & Input Ergonomics",
    cnName: "Focus Trap",
    tag: "Tab can't escape the dialog",
    colloquialAliases: ["focus trap", "focus containment", "Tab cycling", "modal focus loop"],
    oneLiner: "While a modal is open, Tab cycles only inside it, and closing returns focus to the trigger — keyboard users never 'fall behind the dialog'.",
    backendAnalogy: "Like a transaction's isolation level: operations inside can't see outside state, and after commit (close) the scene restores exactly.",
    whenToUse: "Every true modal: Modal / Drawer / Bottom Sheet / command palette; non-modal popovers don't trap.",
    pitfalls: "Trap only aria-modal true modals; first focus lands on the title or first actionable; closing must return focus; recompute the focusable set for dynamic content.",
    anatomy: ["Tab / Shift+Tab cycle", "First focus inside", "Return focus on close", "Focusable set recomputed"],
    annotations: [
      { label: "Open it, then press Tab", positionClass: "top-3 left-3" },
      { label: "Focus returns on close", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Modal with focus trap: Tab cycles inside, Esc closes, focus returns to the trigger button.",
      pro: "Implement Focus Trap: on open, focus lands inside (title or first action); Tab/Shift+Tab wrap at the focusable set's ends; set recomputed for dynamic content; Esc and scrim close return focus to the trigger; aria-modal=true + role=dialog; background inert or aria-hidden; non-modal overlays never trap.",
    },
  },
};
