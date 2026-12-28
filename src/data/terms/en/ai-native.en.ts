import type { EnTermOverlay } from "../../../types/glossary";

export const AI_NATIVE_EN: Record<string, EnTermOverlay> = {
  "streaming-typewriter": {
    group: "Conversation & Output",
    cnName: "Streaming Output",
    tag: "AI answers arrive token by token",
    colloquialAliases: ["streaming output", "typewriter effect", "token-by-token", "AI generation animation", "shimmer reveal"],
    oneLiner: "Don't blank-wait 2 seconds then flash the whole answer: stream token by token with a pulsing caret and a stop button — it halves the felt wait.",
    backendAnalogy: "SSE / chunked transfer: render each chunk on arrival instead of the full response — content is readable right after TTFB.",
    whenToUse: "Every AI generation surface: chat replies, code completion, long summaries.",
    pitfalls: "Streaming must not stutter (render per chunk, not per character with a timer); keep Markdown structure intact mid-code-block; 'stop generating' must abort the request, not just the animation.",
    anatomy: ["Render per chunk", "Caret pulsing at the end", "Stoppable at any time", "Caret disappears when done"],
    annotations: [
      { label: "One shot / typewriter / shimmer", positionClass: "top-3 left-3" },
      { label: "Stream can be stopped", positionClass: "bottom-3 left-3" },
    ],
    prompts: {
      basic: "Offer streaming with a choice of typing or a gentle highlight sweep on new text; include Stop, honor reduced motion.",
      pro: "Implement a streaming comparison demo: one-shot mode (2s loading, then full render) vs streaming (chunk appends + caret) vs shimmer reveal (new chunk highlight; previous chunks stay static); stop aborts the stream and keeps the partial; the caret disappears when done; simulate SSE chunks, not per-character timers; reduced-motion degrades to staged fades.",
    },
  },
  "chat-composer": {
    "group": "Conversation & Output",
    "cnName": "Chat Composer",
    "tag": "Input · Mode · Attachments",
    "colloquialAliases": [
      "AI chat input",
      "message composer",
      "attachment",
      "send button"
    ],
    "oneLiner": "Combines text, attachment, mode and send controls into one message composer.",
    "backendAnalogy": "An editor for the message request DTO: content, attachments and mode are input fields.",
    "whenToUse": "AI chat, agent workbenches and multimodal input.",
    "pitfalls": "Disable empty sends, make mode and attachments explicit, clear the draft after submission and do not imply a real model call.",
    "anatomy": [
      "Multiline input",
      "Attachment chip",
      "Mode picker",
      "Send state"
    ],
    "annotations": [
      {
        "label": "Attach a sample or send a message",
        "positionClass": "top-2 left-3"
      }
    ],
    "prompts": {
      "basic": "Build a chat composer with a text area, attachment, mode and send button.",
      "pro": "Use controlled multiline input, removable attachments and mutually exclusive modes with icons; a circular send button and hairline divider. Disable empty submission, retain sent messages and clear drafts; adapt the button row for mobile and keyboard navigation."
    }
  },
  "tool-call-inspector": {
    "group": "Tool Calls & Control",
    "cnName": "Tool-call Inspector",
    "tag": "Parameters · Status · Output",
    "colloquialAliases": [
      "tool calling",
      "MCP call UI",
      "function call card",
      "tool result"
    ],
    "oneLiner": "A collapsible record exposes a tool name, input parameters, execution state and returned output.",
    "backendAnalogy": "A visual RPC trace that separates request parameters from execution receipts.",
    "whenToUse": "Agent workbenches, debugging and visible tool execution.",
    "pitfalls": "Success needs real execution evidence. Redact sensitive inputs and do not communicate failures only through color.",
    "anatomy": [
      "Tool name",
      "Status label",
      "Request parameters",
      "Output or error"
    ],
    "annotations": [
      {
        "label": "Simulate success or failure",
        "positionClass": "top-2 left-3"
      }
    ],
    "prompts": {
      "basic": "Build an expandable tool call card with parameters, status and output.",
      "pro": "Give each tool call a stable ID linked to execution evidence; collapse details and redact sensitive values. Explicitly label pending/succeeded/failed; show errors and appropriate actions; mark simulated calls."
    }
  },
  "approval-card": {
    "group": "Tool Calls & Control",
    "cnName": "Approval Card",
    "tag": "Risk & one-time approval",
    "colloquialAliases": [
      "human in the loop",
      "tool approval",
      "confirm action",
      "approval gate"
    ],
    "oneLiner": "A rich approval card shows an agent’s proposed action, risk, scope and change preview, then separates the decision from execution evidence.",
    "backendAnalogy": "Like an authorization gate before a transaction: decision is control-plane state, and the execution result is a separate receipt.",
    "whenToUse": "Agent tool actions with side effects such as writes, deletion or publishing.",
    "pitfalls": "Do not imply broad scope or execute by default. One-time approval is not standing permission; approved is not executed.",
    "anatomy": [
      "Request ID & risk",
      "Change preview & scope",
      "One-time approval / decline",
      "Decision and execution states",
      "Execution receipt"
    ],
    "annotations": [
      {
        "label": "Review the scope before approving",
        "positionClass": "top-2 left-3"
      }
    ],
    "prompts": {
      "basic": "Build an approval card with risk level, exact scope, changed-content preview and one-time approval.",
      "pro": "Bind the approval request to an exact call ID and arguments; show rationale, risk, exact target, scope and a collapsible change preview. Denial does not invoke tools; approval enters authorized-not-executed; successful execution requires a trusted receipt. Mark simulated actions, never perform external operations."
    }
  },
};
