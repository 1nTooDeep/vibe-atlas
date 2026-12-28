import type { GlossaryTerm } from "../../types/glossary";

export const NATIVE_CONTROLS_TERMS: GlossaryTerm[] = [{
  id: "native-vs-custom-controls",
  moduleId: "components",
  group: "表单控件与数据选择",
  demoSize: "showcase",
  enName: "Native vs Custom Controls",
  cnName: "原生与定制控件对照",
  tag: "系统接管 vs 样式可控",
  colloquialAliases: ["原生 Select", "自定义 Select", "下拉选择框", "title 提示", "定制 Tooltip", "Scrollbar", "滚动条样式", "浏览器控件对比"],
  oneLiner: "比较同一选择、提示和滚动任务：原生控件交给浏览器和系统，定制控件统一视觉但要自行保证交互语义。",
  backendAnalogy: "像直接使用平台 SDK 与自建适配层：后者可统一接口与呈现，但不能丢掉底层正确性。",
  whenToUse: "对照浏览器原生 Select、title 和滚动条的样式局限，决定是否值得定制。Combobox 搜索、多选仍是独立模式。",
  pitfalls: "原生菜单、title 和滚动条的外观随操作系统、浏览器与设备而异；不保证截图一致。定制选择器不能只有点击操作，提示不可依赖 hover，滚动条不能妨碍键盘与触屏滚动。",
  anatomy: ["真实原生 Select vs select-only combobox", "原生 title vs role=tooltip", "原生滚动条 vs CSS 装饰滚动条", "选中态、焦点、键盘与触屏"],
  annotations: [{label:"试两种下拉",positionClass:"top-2 left-3"}, {label:"对比提示与滚动轨道",positionClass:"top-2 right-3"}],
  canvasBgClass: "bg-slate-50",
  cssSnippet: '.custom-scroll { overflow-y: auto; scrollbar-width: thin; scrollbar-color: #64748b #f1f5f9; } /* 仍由浏览器执行滚动 */',
  prompts: {
    basic: "并排对照原生与定制 Select、title/Tooltip、默认与定制 Scrollbar，保留真正的浏览器行为。",
    pro: "实现可操作的原生/定制控件实验：原生 select 保留系统菜单；定制 select-only combobox 使用 listbox/option、aria-expanded、aria-activedescendant、aria-selected，方向键/Home/End、Enter/Esc、外点和触屏选择（选择后恢复焦点）；Tooltip 有高对比纯文本、aria-describedby、hover/focus/tap/Esc；两列使用同样可滚动内容，定制列只调整 CSS scrollbar-color/width 和兼容样式。说明跨浏览器与系统差异，不把所有原生控件替换为定制。手机端布局换行，滚动区域与键盘可达。"
  }
}];
