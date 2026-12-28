import type { EnTermOverlay } from "../../../types/glossary";

export const WORKFLOW_EN: Record<string, EnTermOverlay> = {
  "data-table": {
    group: "Data Display & Browsing",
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
      { label: "Edit / confirm deletion", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Implement a data table: sticky header, tabular-nums right-aligned number columns, hover-revealed row actions, truncated text.",
      pro: "Implement a professional Data Table: wrap in overflow-auto (mobile never blows out); sticky top-0 header with bottom shadow; tabular-nums right-aligned numbers; Edit/Delete fading in on row hover with the action column pinned right; name column truncate with hover full text; row hover bg-slate-50; edit in a compact form; confirm destructive deletion and restore focus; empty and loading states included.",
    },
  },
  "metric-card": {
    group: "Data Display & Browsing",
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
  "infinite-scroll": {
    group: "Data Display & Browsing",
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
  stepper: {
    group: "Tasks & Workflows",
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
  "ego-network": {
    group: "Network Graph Exploration",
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
    group: "Network Graph Exploration",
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
    group: "Network Graph Exploration",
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
  "gantt-timeline": {
    "group": "Tasks & Workflows",
    "cnName": "Gantt Timeline",
    "tag": "Time and dependencies",
    "colloquialAliases": [
      "gantt chart",
      "task schedule",
      "parallel tasks",
      "workflow timeline"
    ],
    "oneLiner": "A horizontal time scale and task lanes reveal start, duration and parallelism; select a task to inspect prerequisites.",
    "backendAnalogy": "Like projecting a scheduler plan onto a timeline: tasks are records, spans are time intervals, and dependencies remain explicit.",
    "whenToUse": "Project planning, agent execution plans, and pipeline duration comparisons.",
    "pitfalls": "Distinguish planned from actual times. Do not infer dependencies from bar position; allow localized scrolling on narrow screens.",
    "anatomy": [
      "Shared scale",
      "Task lanes",
      "Start/end bars",
      "Prerequisite inspector"
    ],
    "annotations": [
      {
        "label": "Select a task to inspect dependencies",
        "positionClass": "top-2 left-3"
      }
    ],
    "prompts": {
      "basic": "Build an interactive Gantt timeline showing task start/end and parallelism.",
      "pro": "Render task lanes on a shared time scale; bar width encodes duration, and keyboard-selectable rows expose explicit dependencies. Keep horizontal scrolling inside the canvas and label example times."
    }
  },
};
