import type { ModuleId, ModuleMeta } from "../types/glossary";

/** Ten modules, ordered from foundations to application patterns. */
export const MODULES: ModuleMeta[] = [
  {
    "id": "basics",
    "no": "01",
    "short": "基础设计",
    "name": "基础设计",
    "enName": "Basics",
    "icon": "Square",
    "subtitle": "圆角 · 间距 · 阴影 · 遮罩",
    "description": "基础设计基元，直觉理解尺寸、空间、颜色及层级。"
  },
  {
    "id": "styles",
    "no": "02",
    "short": "视觉风格",
    "name": "视觉风格",
    "enName": "Styles",
    "icon": "Sparkles",
    "subtitle": "玻璃拟态 · Bento · 视觉风格",
    "description": "用可交互画布理解风格语言，写 Prompt 时直接点名。"
  },
  {
    "id": "layouts",
    "no": "03",
    "short": "布局与导航",
    "name": "布局与导航",
    "enName": "Layout & Nav",
    "icon": "LayoutTemplate",
    "subtitle": "页面骨架 · 侧栏 · 选项卡 · 导航",
    "description": "从页面骨架到导航和响应式布局，让复杂页面有清晰的方向感。"
  },
  {
    "id": "components",
    "no": "04",
    "short": "通用组件",
    "name": "通用组件",
    "enName": "Components",
    "icon": "Blocks",
    "subtitle": "弹窗 · 表单 · 卡片 · 选择控件",
    "description": "常见应用界面的可复用控件，每个示例都可以实际操作。"
  },
  {
    "id": "workflow",
    "no": "05",
    "short": "数据与工作流",
    "name": "数据与工作流",
    "enName": "Data & Workflow",
    "icon": "Network",
    "subtitle": "表格 · 指标 · 网络图 · 任务流程",
    "description": "用表格、关系图和时间轴理解信息、依赖与任务进度。"
  },
  {
    "id": "motion",
    "no": "06",
    "short": "动效与反馈",
    "name": "动效与反馈",
    "enName": "Motion & Feedback",
    "icon": "MousePointerClick",
    "subtitle": "状态 · 加载 · 提示 · 过渡",
    "description": "让用户知道系统在做什么、结果如何，以及下一步可以做什么。"
  },
  {
    "id": "typography",
    "no": "07",
    "short": "字体与色彩",
    "name": "字体与色彩",
    "enName": "Type & Color",
    "icon": "Type",
    "subtitle": "字体 · 语义色 · 对比度",
    "description": "建立清晰的文本层级、数字可读性与色彩语义。"
  },
  {
    "id": "ai-native",
    "no": "08",
    "short": "AI 原生交互",
    "name": "AI 原生交互",
    "enName": "AI-native UI",
    "icon": "Bot",
    "subtitle": "对话 · 流式输出 · 工具调用 · 审批",
    "description": "为 AI 应用设计可理解、可控制、可追踪的交互。"
  },
  {
    "id": "visualization",
    "no": "09",
    "short": "数据可视化",
    "name": "数据可视化",
    "enName": "Visualization",
    "icon": "ChartNoAxesColumn",
    "subtitle": "趋势 · 比较 · 分布 · 指标",
    "description": "用图表表达数量、变化和分布，选择适合数据与分析目标的视觉编码。"
  },
  {
    "id": "content",
    "no": "10",
    "short": "长文本与编辑",
    "name": "长文本与编辑",
    "enName": "Content & Editing",
    "icon": "FileText",
    "subtitle": "文档 · Markdown · 代码 · 版本对比",
    "description": "为长篇文章、报告、代码与编辑界面提供可阅读、可定位、可操作的设计模式。"
  }
];

export const MODULE_MAP = Object.fromEntries(
  MODULES.map((m) => [m.id, m]),
) as Record<ModuleId, ModuleMeta>;
