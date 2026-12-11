import type { ModuleId, ModuleMeta } from "../types/glossary";

/** 6 大模块元信息（顺序即「从微观基元到宏观布局再到动态交互」的阅读顺序） */
export const MODULES: ModuleMeta[] = [
  {
    id: "basics",
    no: "01",
    short: "基元",
    name: "基础视觉基元",
    enName: "Basics",
    icon: "Square",
    subtitle: "圆角 · 间距 · 遮罩 · 分割线",
    description:
      "最底层也最高频的『描述词』。拖动滑块实时改数值，建立你对圆角、海拔、透明度的手感——写 Prompt 时能直接报数。",
  },
  {
    id: "styles",
    no: "02",
    short: "风格",
    name: "流行视觉风格",
    enName: "Styles",
    icon: "Sparkles",
    subtitle: "13 种当下最流行的风格",
    description:
      "写 Prompt 时直接点名风格，比『好看点』『高级感』精准一百倍。每个画布都可以摸。",
  },
  {
    id: "layouts",
    no: "03",
    short: "布局",
    name: "页面布局与骨架",
    enName: "Layouts",
    icon: "LayoutTemplate",
    subtitle: "外壳 · 主从 · 吸顶 · 瀑布流",
    description:
      "页面的骨骼。迷你线框图配 Desktop / Mobile 切换，看清断点之间的形态变化。",
  },
  {
    id: "components",
    no: "04",
    short: "组件",
    name: "高频交互组件",
    enName: "Components",
    icon: "Blocks",
    subtitle: "弹窗 · 反馈 · 表单 · 表格",
    description:
      "后端同学最高频刚需区。画布里的每个组件都能真实点击触发——分不清的，点开试。",
  },
  {
    id: "motion",
    no: "05",
    short: "动效",
    name: "微交互与状态反馈",
    enName: "Motion",
    icon: "MousePointerClick",
    subtitle: "四态 · 弹簧 · 流式 · 视差",
    description:
      "让界面『活』起来的词汇表。点名动效类型 + 曲线参数，AI 输出的手感立刻不一样。",
  },
  {
    id: "typography",
    no: "06",
    short: "字排",
    name: "字体排版与色彩",
    enName: "Typography",
    icon: "Type",
    subtitle: "字体 · 语义色 · 对比度",
    description:
      "文字与色彩的秩序感。字号、字重、灰度三个杠杆，比加边框加底色高级得多。",
  },
];

export const MODULE_MAP = Object.fromEntries(
  MODULES.map((m) => [m.id, m]),
) as Record<ModuleId, ModuleMeta>;
