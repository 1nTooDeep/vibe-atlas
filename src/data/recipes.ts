import type { PromptRecipe } from "../types/glossary";

/** 预设场景配方：PromptMixerDrawer 中可一键套用的「场景模板」 */
export const RECIPES: PromptRecipe[] = [
  {
    id: "saas-admin",
    title: "SaaS 后台",
    scenario: "数据密集的多角色管理后台",
    intro:
      "SaaS 后台管理界面：信息密度高，以表格、表单与图表为主，操作路径要短。优先保证可扫读性与操作效率，装饰性动效克制。",
    suggestedTermIds: [
      "collapsible-sidebar",
      "sticky-header",
      "breadcrumb",
      "tabs",
      "skeleton",
      "empty-state",
      "semantic-colors",
      "hairline-divider",
    ],
  },
  {
    id: "ai-chat",
    title: "AI 工具首屏",
    scenario: "对话式 AI 产品的门面",
    intro:
      "AI 工具首屏：聚焦对话框与输入区，要有未来感但不过度装饰。用玻璃拟态与极光渐变营造氛围，加载期用骨架屏与微动效表达『正在生成』。",
    suggestedTermIds: [
      "hero-section",
      "glassmorphism",
      "aurora-gradient",
      "container",
      "skeleton-shimmer",
      "spring-physics",
      "tabular-numbers",
    ],
  },
  {
    id: "indie-landing",
    title: "独立开发者 Landing",
    scenario: "单页产品官网，转化优先",
    intro:
      "独立开发者的产品 Landing Page：单页叙事，转化目标清晰（注册 / 下载）。用 Bento 网格陈列功能，用弹簧动效与滚动细节传达『用心打磨』的气质。",
    suggestedTermIds: [
      "hero-section",
      "bento-grid",
      "mesh-gradient",
      "scroll-snap",
      "interactive-states",
      "dark-mode-surface",
      "visual-hierarchy",
    ],
  },
  {
    id: "crud-table",
    title: "CRUD 数据列表",
    scenario: "管理后台的列表管理页",
    intro:
      "管理后台的数据列表页：表格为主体，配合行级操作与筛选。优先保证可扫读性、操作收敛与空态/加载态齐备，移动端表格必须可横向滚动。",
    suggestedTermIds: [
      "app-shell",
      "data-table",
      "drawer",
      "combobox",
      "sticky-action-bar",
      "toast",
      "empty-state",
      "semantic-colors",
    ],
  },
  {
    id: "ai-agent-workbench",
    title: "AI 对话工作台",
    scenario: "Agent / 对话式工作台",
    intro:
      "AI 对话 / Agent 工作台：左侧会话列表、右侧对话主区，回答流式输出、代码块用等宽字体渲染。等待感靠流式与微交互化解，命令入口走 Cmd+K。",
    suggestedTermIds: [
      "master-detail",
      "streaming-typewriter",
      "chat-composer",
      "tool-call-inspector",
      "approval-card",
      "command-palette",
      "micro-interaction",
      "font-families",
    ],
  },
];
