import type { EnTermOverlay } from "../../../types/glossary";

export const CONTENT_EN: Record<string, EnTermOverlay> = {
  "markdown-editor": {
    group: "Document editors",
    cnName: "Markdown Editor",
    tag: "Source & live preview",
    colloquialAliases: ["Markdown editing", "MD editor", "source preview", "split editor", "lightweight documents"],
    oneLiner: "Write documents with plain-text syntax and immediately preview their rendered structure. On mobile, switch between editing and preview instead of squeezing two tiny columns.",
    backendAnalogy: "A conversion pipeline with a clear input and output: Markdown is the portable persistent format, HTML is the view.",
    whenToUse: "Knowledge bases, AI reports, technical documentation, READMEs and engineering notes.",
    pitfalls: "Never inject untrusted HTML. State the supported Markdown subset, adapt split layout to small screens, and retain the draft when switching modes.",
    anatomy: ["Source text input", "Live rendered preview", "Smooth edit/split/preview switching", "Persistent draft, caret and scroll", "Character count"],
    annotations: [{label: "Switch modes without losing the draft or caret", positionClass: "top-2 left-3"}],
    prompts: {
      basic: "Build a Markdown editor with source input, live preview, edit/split/preview modes and restrained layout transitions.",
      pro: "Keep the Markdown source as the only draft state; safely render headings, lists, fenced code and quotes, disallow raw HTML and restrict URL protocols. Use desktop columns and stacked narrow-screen rows; keep panels mounted and animate grid tracks and opacity over about 200ms. Mark hidden panes inert and aria-hidden. Preserve drafts, selection/caret and reasonable scroll positions through rapid switches; use immediate reduced-motion updates and accessible labels."
    }
  },
  "rich-text-editor": {
    group: "Document editors",
    cnName: "Rich Text Editor",
    tag: "WYSIWYG · Floating formatting controls",
    colloquialAliases: ["rich text", "WYSIWYG", "article editor", "block editor", "format toolbar", "Bubble Menu", "selection toolbar"],
    oneLiner: "Display styled headings, paragraphs and quotes directly in the editor, with formatting controls floating above selected text. See Floating Toolbar under Components.",
    backendAnalogy: "Like a document's list of blocks with stable IDs: text and formatting properties are stored separately for persistence and review.",
    whenToUse: "Knowledge authoring, content management, explanatory documents and visually driven editing.",
    pitfalls: "Make block headings versus inline selection formatting explicit; sanitize pasted content, restrict link protocols, preserve undo and keyboard access. This lightweight example uses browser-native editing commands; a production editor should use a structured model.",
    anatomy: ["Editable document", "Range-anchored bubble menu", "Block headings and inline formatting", "Safe links, undo and redo", "Add/remove blocks"],
    annotations: [{label: "Select text to reveal the floating toolbar", positionClass: "top-2 left-3"}],
    prompts: {
      basic: "Create a working rich text editor with a selection-anchored toolbar, headings, bold, italic, links and undo.",
      pro: "Use a structured document model in production. Anchor the Bubble Menu to the selection Range; place it above or flip below, clamp to visible bounds and retain selection/focus. Apply bold, italic and links to the range, headings to its block. Support undo/redo, plaintext paste, HTTP(S) links, keyboard entry to the toolbar and Escape back to text; prevent mobile overflow, use a 150ms enter/exit transition or immediate reduced-motion update. Keep document actions in the fixed header, without duplicating formatting controls."
    }
  },
  "code-block": {
    group: "Structured reading",
    cnName: "Code Block",
    tag: "Highlighting · line numbers · copy",
    colloquialAliases: ["code display", "code snippet", "syntax highlighting", "copy code", "JSON display", "SQL display"],
    oneLiner: "Display code and configuration clearly with monospace text, a language label, syntax highlighting and an explicit copy action.",
    backendAnalogy: "The source string is authoritative; token colors and line numbers are presentation metadata, never part of the copied source.",
    whenToUse: "AI-generated code, API docs, log excerpts, SQL and configuration examples.",
    pitfalls: "Do not change source indentation or content for highlighting, copy line numbers accidentally, or let long lines widen the page. Report clipboard failures.",
    anatomy: ["Language label", "Monospace and syntax color", "Line numbers", "Copy state", "Local overflow and wrapping"],
    annotations: [{label: "Switch language and try copying or wrapping", positionClass: "top-2 left-3"}],
    prompts: {
      basic: "Build a code block with language label, syntax highlighting, line numbers, a copy button and a wrap toggle.",
      pro: "Preserve original source and whitespace; render safe tokens without code execution. Copy plain source without line numbers; report actual clipboard success or failure. Contain overflow locally, offer wrapping, and maintain sufficient color contrast."
    }
  },
  "diff-viewer": {
    group: "Structured reading",
    cnName: "Diff Viewer",
    tag: "Additions & deletions · before and after",
    colloquialAliases: ["code comparison", "file diff", "version comparison", "Git diff", "change review", "diff inspector"],
    oneLiner: "Show actual changes between versions using marked lines, precise line numbers, and either split or unified layout instead of only reporting that something changed.",
    backendAnalogy: "Like a version-control patch view: context lines establish location, additions and removals explain the transition between states.",
    whenToUse: "AI code edits, configuration changes, document revision review and version history.",
    pitfalls: "Never communicate changes by red and green alone: include line numbers, markers and context. Keep long lines readable and distinguish preview from applied changes.",
    anatomy: ["Filename and versions", "Addition and removal totals", "Markers and line numbers", "Unified and split modes", "Context toggle"],
    annotations: [{label: "Try split, unified and changes-only views", positionClass: "top-2 left-3"}],
    prompts: {
      basic: "Build a file diff viewer with split and unified modes, additions, removals, line numbers and summary counts.",
      pro: "Align old and new line numbers, preserve context and include +/- markers alongside color. Offer unified and changes-only views; keep horizontal overflow local on narrow screens. Identify the compared revisions and never present a preview as an applied change."
    }
  },
  "document-outline": {
    group: "Structured reading",
    cnName: "Document Outline",
    tag: "Section navigation · reading progress",
    colloquialAliases: ["table of contents", "document navigation", "article outline", "TOC", "scrollspy", "reading progress"],
    oneLiner: "Turn a long document into a clickable outline and update the active chapter as the article scrolls, so readers can understand the structure and jump to relevant content.",
    backendAnalogy: "An index of stable anchors in a document tree: headings map to content nodes, and the visible section is view state.",
    whenToUse: "Engineering handbooks, research reports, knowledge bases, AI long-form output and API documentation.",
    pitfalls: "Match the actual heading hierarchy, avoid scrolling the outer page on outline clicks, and describe reading progress as position rather than comprehension. Collapse or simplify navigation on phones.",
    anatomy: ["Semantic section headings", "Clickable outline", "Active section indicator", "Independent reading area", "Scroll-position progress"],
    annotations: [{label: "Click the outline or scroll the article", positionClass: "top-2 left-3"}],
    prompts: {
      basic: "Build a long-document reader with a table of contents, section jumping, scrollspy highlighting and reading progress.",
      pro: "Generate an outline from semantic headings and stable anchors. Track the active section while scrolling; clicking the outline scrolls only the document container. Use a sidebar on desktop and a chapter selector on mobile; support keyboard access, aria-current and a labelled progress bar, with readable line lengths."
    }
  }
};
