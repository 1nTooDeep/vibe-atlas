import type { GlossaryTerm } from "../../types/glossary";

/** Standalone component, shared with the rich text composition in module 10. */
export const FLOATING_TOOLBAR_TERM: GlossaryTerm = {
  id: "floating-toolbar",
  moduleId: "components",
  group: "浮层与弹窗",
  enName: "Floating Toolbar / Bubble Menu",
  cnName: "浮动编辑工具栏",
  tag: "划词 · 选区锚点 · 就地编辑",
  colloquialAliases: ["Bubble Menu", "Selection Toolbar", "Floating Toolbar", "文字选区工具栏", "选中文本浮动菜单", "划词工具栏", "划词弹出菜单", "富文本浮动工具栏"],
  oneLiner: "选中文字后靠近选区显示紧凑的上下文工具栏，格式操作直接作用于该选区；富文本编辑器是典型组合应用。",
  backendAnalogy: "像一次带明确资源范围的操作：选区 Range 定义目标，工具栏显示可用操作；改变焦点不应改变目标。",
  whenToUse: "富文本编辑、划词批注、代码或内容选区操作。普通页面动作仍放固定工具栏，不必让所有操作浮动。",
  pitfalls: "不能因菜单点击丢失选区；顶部空间不足时翻到下方并限制可视边界；不要覆盖操作目标。支持键盘访问、取消选择/外部点击退出、撤销和安全链接，触屏无横向溢出。原生编辑命令仅用于轻量示例。",
  anatomy: ["文本选区与 Range 锚点", "上方优先、下方回退", "紧凑格式操作", "选区保持与撤销", "可访问的显隐状态"],
  annotations: [{label: "拖选文字，试用浮动工具栏", positionClass: "top-2 left-3"}],
  demoSize: "showcase",
  canvasBgClass: "bg-slate-50",
  prompts: {
    basic: "做一个划词浮动工具栏，选中文字后在附近显示标题、粗体、斜体和链接操作；点击实际修改选区并支持撤销。",
    pro: "用选区 Range 获取锚点矩形，菜单优先上方、空间不足翻到下方，并夹紧到可视编辑容器边界；保留 Range 后再执行操作，粗斜体及链接只改选区，标题改所在块；保存选择方向与焦点，键盘 Alt+F10 可进入工具栏、Esc 返回正文，取消选择或外部点击退出；链接限定 HTTP(S)，粘贴过滤不安全 HTML，触屏控制区足够大；150ms 淡入/位移，reduced-motion 即时。与富文本编辑器复用同一实现。"
  }
};
