/**
 * VibeAtlas 核心数据契约。
 * 所有词条数据（src/data/terms/*）、模块元信息（data/modules.ts）、
 * Prompt 配方（data/recipes.ts）都遵循本文件的约定。
 */

export type ModuleId =
  | "basics"
  | "styles"
  | "layouts"
  | "components"
  | "workflow"
  | "motion"
  | "typography"
  | "ai-native"
  | "visualization"
  | "content";

/** App 顶层视图：10 大模块 + 「全部」+ 对照实验室 */
export type ViewId = ModuleId | "all" | "versus" | "scenes";

/** 界面语言：简体中文为源文；zh-TW 运行时简繁转换；其余走对应覆盖层或英文回落 */
export type Locale = "zh" | "zh-TW" | "en" | "ja" | "ko" | "es" | "fr";

export interface AnnotationPoint {
  label: string;
  /** 气泡定位预设（Tailwind 位置类），确保不遮挡中心演示内容 */
  positionClass: string; // 例如 "top-3 left-3"
}

export type DemoSize = "compact" | "wide" | "showcase";

/** Cross-module properties, independent of a term’s category. */
export type FeatureId = "transition-animation";

export interface GlossaryTerm {
  id: string; // 全局唯一 ID，与 demos/registry.tsx 的 key 严格一致
  moduleId: ModuleId;
  /** 模块内的渐近式二级分组标题（如「空间、层级与遮挡」），英文由覆盖层翻译 */
  group: string;
  enName: string; // 标准英文术语，如 "Drawer"
  cnName: string; // 中文名称，如 "抽屉 / 侧滑面板"
  tag: string; // 简短副标签，如 "非阻断式侧滑"
  features?: FeatureId[]; // 可跨分类筛选的特性标记
  colloquialAliases: string[]; // 【大白话反查关键词】如 ["侧边弹窗", "右边滑出来的面板"]
  oneLiner: string; // 一句话直白解释
  backendAnalogy?: string; // 给后端看的概念类比（可选但推荐）
  whenToUse: string; // 适用场景
  pitfalls: string; // 避坑指南（告诉用户何时不要用，防止 AI 滥用）
  anatomy: string[]; // 核心视觉特征清单
  annotations: AnnotationPoint[]; // 画布上的蓝色呼吸圆点标注
  /** Preferred responsive canvas footprint (default: compact). */
  demoSize?: DemoSize;
  canvasBgClass?: string; // 画布容器默认背景类
  cssSnippet?: string; // 核心 CSS / Tailwind 实现参考
  prompts: {
    basic: string; // 简短描述型 Prompt
    pro: string; // 附带响应式/无障碍/交互细节的进阶 Agent Prompt
  };
  versusGroup?: string; // 所属对比组 ID
}

export interface ModuleMeta {
  id: ModuleId;
  no: string; // "01" ~ "10"
  short: string; // 导航条上的两字短名
  name: string; // 模块名
  enName: string;
  icon: string; // lucide-react 图标名，经 components/layout/ModuleIcon 映射
  subtitle: string; // 一句话短描述
  description: string; // 模块区头部的完整介绍
}

/**
 * 英文翻译覆盖层（i18n）：仅覆盖文案字段。
 * 其余字段（id / moduleId / canvasBgClass / cssSnippet / versusGroup 等）与中文源共用。
 */
export type EnTermOverlay = Partial<
  Pick<
    GlossaryTerm,
    | "cnName"
    | "group"
    | "tag"
    | "colloquialAliases"
    | "oneLiner"
    | "backendAnalogy"
    | "whenToUse"
    | "pitfalls"
    | "anatomy"
    | "annotations"
    | "prompts"
  >
>;

export interface PromptRecipe {
  id: string;
  title: string; // "SaaS 后台"
  scenario: string; // 一句话场景描述
  intro: string; // 合成 Prompt 时的场景与整体要求段落
  suggestedTermIds: string[]; // 推荐勾选的术语 ID
}
