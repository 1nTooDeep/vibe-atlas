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
  {
    id: "shop-catalog",
    title: "商品筛选",
    scenario: "电商目录 · 分类、搜索、筛选与排序",
    intro: "设计电商商品目录：左侧分类与价格筛选，主区显示真实结果数、当前筛选条件及可复位排序；手机端筛选区可折叠。商品卡片以图片、名称、价格为主，使用一致比例与密度。筛选和结果共享同一数据源；空结果给出清空条件入口。",
    suggestedTermIds: ["media-card", "slider", "native-vs-custom-controls", "accordion", "empty-state", "responsive-breakpoints"],
  },
  {
    id: "sales-overview",
    title: "销售数据看板",
    scenario: "数据分析 · 指标、趋势与明细联动",
    intro: "设计销售分析看板：顶部时间范围和地区筛选共享状态，三项指标、趋势线与地区明细同步更新。图表尺度稳定，金额数字等宽；仅使用语义颜色区别趋势。零匹配显示空态，禁止把缺失数据当零。筛选切换采用克制的过渡并支持减弱动效。",
    suggestedTermIds: ["filtered-dashboard", "metric-card", "line-chart", "data-table", "segmented-control", "tabular-numbers"],
  },
  {
    id: "document-workspace",
    title: "文档工作台",
    scenario: "文档编辑 · 文件列表、编辑、实时预览",
    intro: "设计轻量文档工作台：文件列表与当前文档主从布局，Markdown 编辑、并排和预览三种模式保留草稿。切换文件不丢失已编辑内容；手机端列表与正文纵向排列。提供清晰的文档标题、实时预览和本地重置，避免重复工具栏与不必要的装饰。",
    suggestedTermIds: ["master-detail", "markdown-editor", "split-screen", "segmented-control", "visual-hierarchy", "crossfade"],
  },
  {
    id: "project-board",
    title: "项目管理看板",
    scenario: "协作规划 · 状态列、负责人、优先级",
    intro: "设计轻量项目看板：按待处理、进行中、完成三个状态分列；卡片显示标题、优先级、负责人，并可通过明确的状态菜单移动。状态计数和进度实时来源于卡片，支持按负责人筛选和添加事项。窄屏改为纵向分组；移动不依赖拖拽，使用语义色与克制的卡片布局。",
    suggestedTermIds: ["card-anatomy", "badge", "native-vs-custom-controls", "avatar-stack", "empty-state", "semantic-colors"],
  },
];
