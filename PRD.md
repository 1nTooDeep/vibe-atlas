# VibeAtlas（Vibe Coding 前端视觉术语与 Prompt 图鉴）— PRD & 工程架构规范

## 1. 项目背景与定位

- **项目名称**：VibeAtlas（暂定，副标题：写给非前端开发者的 UI 视觉词典与 AI Prompt 图鉴）
- **目标用户**：后端工程师、算法工程师、独立开发者及非前端背景的 Vibe Coders。
- **核心痛点**：在 AI Agent 编程时代，非前端开发者能想象出界面需求，但缺乏专业前端术语词汇（例如分不清 Modal/Drawer/Popover、不知道 Skeleton/Sticky/Bento Grid），导致对 AI 的 Prompt 模糊低效。
- **产品目标**：打造一个**纯静态、高度可交互的教学图鉴网页**。不讲晦涩的底层前端原理，只通过 **“活体可交互 Demo + 结构解剖标注 + 大白话/后端类比解释 + 避坑指南 + 一键复制 AI Prompt”**，帮助用户快速掌握前端术语并精准指挥 AI Agent 开发界面。

## 2. 技术栈与强制工程约束 (Hard Rules)

1. **核心框架**：Vite + React 19 + TypeScript（开启严格类型检查）。
2. **样式方案**：Tailwind CSS v4
   - 使用 `@tailwindcss/vite` 插件。
   - 在 `src/index.css` 中直接使用 `@import "tailwindcss";`，**不要**生成传统的 `tailwind.config.js`。
3. **辅助库**：
   - `lucide-react`：图标库。
   - `fuse.js`：纯前端模糊搜索（用于实现“大白话反查术语”）。
   - `motion`（通过 `import { motion, AnimatePresence } from "motion/react"` 引入）：用于组件交互演示及弹窗过渡动画。
4. **纯静态与 GitHub Pages 托管约束（极其重要）**：
   - **零后端**：所有词条数据全部静态化存储在 `src/data/` 中。
   - **路径前缀配置**：在 `vite.config.ts` 中必须配置动态 `base`：
     `base: process.env.GITHUB_ACTIONS ? '/vibe-atlas/' : '/'`（仓库名占位符为 `vibe-atlas`，后续可由用户按实际仓库名调整）。
   - **禁止使用 `BrowserRouter`**：GitHub Pages 不支持 SPA History 模式路由（刷新会 404）。请使用 **React State + URL Query/Hash 同步**（如 `?module=styles#bento`）来管理当前选中模块与分享状态。
   - **静态资源路径**：若引用 `public/` 下资源，必须拼接 `import.meta.env.BASE_URL`。
   - **剪贴板兼容**：优先使用 `navigator.clipboard.writeText()`，捕获异常时降级使用隐藏 `<textarea>` + `document.execCommand('copy')`。

## 3. 信息架构：6 大核心分类模块 + 2 个提效工具视图

1. **`basics`（模块 01：基础视觉基元）** —— 解决最基础的描述盲区
   - 词条示例：遮罩与蒙层 (Mask / Overlay)、圆角曲率 (Border Radius / Squircle)、海拔阴影层级 (Elevation)、背景模糊 (Backdrop Blur)、1px 极细分隔线 (Hairline Divider)、渐变类型 (Linear / Radial / Conic)。
   - 交互要求：尽量提供滑动条（Slider）或开关，直观改变圆角/阴影/遮罩透明度数值。
2. **`styles`（模块 02：流行视觉风格）** —— 从现有 HTML 原型完整迁移
   - 词条清单：便当盒网格 (Bento Grid)、玻璃拟态 (Glassmorphism)、新拟物化 (Neumorphism)、黏土拟态 (Claymorphism)、新粗野主义 (Neubrutalism)、网格渐变 (Mesh Gradient)、极光渐变 (Aurora Gradient)、胶片颗粒 (Film Grain)、半调 (Halftone)、双色调 (Duotone)。
3. **`layouts`（模块 03：页面布局与骨架）**
   - 词条示例：Hero Section (首屏英雄区)、Sticky Header (吸顶导航栏)、Collapsible Sidebar (可折叠侧边栏)、Split Screen (左右分屏)、Masonry (瀑布流)、Container (版心限宽容器)、Responsive Breakpoints (响应式断点)。
   - 交互要求：用迷你线框图展示，支持一键切换 “Desktop / Mobile” 查看布局坍缩效果。
4. **`components`（模块 04：高频交互组件与状态）** —— 后端开发最高频刚需
   - 词条示例：Modal (模态框)、Drawer (抽屉)、Popover (气泡卡片)、Tooltip (文字提示)、Toast (轻提示)、Alert/Banner (横幅提示)、Skeleton (骨架屏)、Empty State (空状态)、Breadcrumb (面包屑)、Tabs (选项卡)、Accordion (手风琴)、Badge (角标)。
   - 交互要求：画布内组件**必须可真实点击触发**（例如点击按钮弹出迷你 Toast 或在卡片区域内滑出迷你 Drawer）。
5. **`motion`（模块 05：微交互与状态反馈）**
   - 词条示例：Interactive States (Hover/Active/Focus/Disabled)、Skeleton Shimmer (扫光加载)、Spring Physics (弹簧阻尼动效)、Scroll Snap (滚动吸附)、Parallax (视差滚动)。
6. **`typography`（模块 06：字体排版与色彩系统）**
   - 词条示例：Sans-serif vs Serif vs Monospace、Tabular Numbers (`tabular-nums` 等宽数字防跳动)、Visual Hierarchy (字重与层级)、Semantic Colors (语义色规范)、Dark Mode Surface (深灰阶表面层级而非纯黑)。

**两个高频提效视图：**

- **易混概念对照实验室 (`VersusPanel`)**：针对极易混淆的组合提供同台点击对比：
  1. `Modal` vs `Drawer` vs `Popover`
  2. `Toast` vs `Alert Banner`
  3. `Skeleton` vs `Spinner`
  4. `Sticky` vs `Fixed`
- **Prompt 配方购物车 (`PromptMixerDrawer`)**：用户可在任意卡片点击“+ 加入配方”，勾选多个术语（如 “Sidebar + Bento Grid + Skeleton + 1px 边框”），在抽屉内一键合成为一段结构化的完整 Agent Prompt（支持导出为通用 Prompt 或 `.cursorrules` 片段）。

## 4. 推荐项目文件目录结构

```text
src/
├── App.tsx                      # 全局状态管理（搜索、模块切换、全局标注开关）
├── index.css                    # Tailwind v4 入口
├── styles/demo-effects.css      # 玻璃拟态、极光动画、SVG噪点等纯CSS视觉特效
├── types/glossary.ts            # 核心 TS 类型定义
├── utils/
│   ├── clipboard.ts             # 复制到剪贴板工具
│   └── search.ts                # Fuse.js 大白话搜索逻辑
├── data/
│   ├── modules.ts               # 6大模块元信息
│   ├── recipes.ts               # 预设场景配方（SaaS后台、AI对话页、独立开发者Landing Page）
│   └── terms/                   # 按模块拆分的纯数据文件
│       ├── basics.data.ts
│       ├── styles.data.ts
│       ├── layouts.data.ts
│       ├── components.data.ts
│       ├── motion.data.ts
│       └── typography.data.ts
├── demos/
│   ├── registry.tsx             # Demo 注册表: Record<string, React.ComponentType>
│   ├── styles/                  # 10个视觉风格的独立 React 画布组件
│   ├── basics/
│   ├── layouts/
│   ├── components/
│   ├── motion/
│   └── typography/
└── components/
    ├── layout/                  # TopNavbar, HeroBanner, ToastNotification
    ├── glossary/                # AnnotationBadge, TermCard, TermDetailModal, VersusPanel
    └── prompt-mixer/            # PromptMixerDrawer
```

## 5. 核心数据契约 (`src/types/glossary.ts`)

```typescript
export type ModuleId =
  | 'basics' | 'styles' | 'layouts' | 'components' | 'motion' | 'typography';

export interface AnnotationPoint {
  label: string;
  positionClass: string; // 例如 'top-3 left-4'
}

export interface GlossaryTerm {
  id: string;                  // 全局唯一ID，与 demos/registry.tsx 的 key 严格一致
  moduleId: ModuleId;
  enName: string;
  cnName: string;
  tag: string;
  colloquialAliases: string[]; // 【大白话反查关键词】
  oneLiner: string;
  backendAnalogy?: string;
  whenToUse: string;
  pitfalls: string;
  anatomy: string[];
  annotations: AnnotationPoint[];
  demoSize?: "compact" | "wide" | "showcase"; // 默认 compact，复杂组件按需声明
  canvasBgClass?: string;
  cssSnippet?: string;
  prompts: { basic: string; pro: string };
  versusGroup?: string;
}
```

## 6. UI/UX 视觉风格与原型交互还原要求

整体采用 **“克制的现代编辑杂志风（Editorial Tech）”**：

1. **色彩与字体**：画布背景 `#f8f9fb`，纯白卡片（`rounded-3xl`, `border-slate-200/90`），字体使用 `Inter` + `Noto Sans SC`（特定复古/编辑风 Demo 使用 `Playfair Display`）。
2. **核心交互机制（必须保留并优化原型中的体验）**：
   - **全局“设计标注”开关**：顶部粘性导航栏（Sticky Header）提供开关按钮。开启时，所有卡片画布上的 `.annotation-badge`（深色半透明胶囊 + 蓝色脉冲圆点）显示；**关闭时，平时隐藏，但当鼠标悬停在卡片上时，该卡片上的标注依然会丝滑显现**，方便局部查阅。
   - **大白话实时搜索**：输入口语化词汇（如“毛玻璃”、“小红点”、“灰色占位”）能即时过滤卡片并高亮提示匹配的原因。
   - **解剖详情弹窗 (`TermDetailModal`)**：点击卡片打开，依次展示：中英文标题、大白话说明、**后端类比**、**适用场景与避坑指南**、核心特征标签、核心 CSS 代码块、以及“基础版 / 进阶版”两档 Prompt 一键复制。

## 7. GitHub Pages 自动化部署 (`deploy.yml`)

在 `.github/workflows/deploy.yml` 创建标准 GitHub Actions 工作流（使用 `actions/checkout@v7`、`actions/setup-node@v7`、`actions/configure-pages@v6`、`actions/upload-pages-artifact@v5`、`actions/deploy-pages@v5`），触发条件为 `push` 到 `main` 分支及 `workflow_dispatch`，自动运行 `npm ci && npm run build` 并发布 `./dist` 到 GitHub Pages。

## 8. 分阶段执行计划 (Milestones)

每完成一个 Milestone 请确保 `npm run build` 零报错：

- **Milestone 1：工程骨架搭建与原型迁移（MVP 基础设施）**
  1. 初始化 Vite + React + TypeScript + Tailwind v4 项目，配置 `vite.config.ts` 动态 `base` 和 `.github/workflows/deploy.yml`。
  2. 建立 `src/types/glossary.ts`、`TermCard`、`AnnotationBadge`、`TermDetailModal`、`TopNavbar`、`HeroBanner`。
  3. **完整迁移原型 HTML 中的 10 个 `styles` 词条**（保留原画布中所有细腻视觉与微交互，如 Neumorphism 点击按压、Film Grain 颗粒强度切换）并注册到 `demos/registry.tsx`。
- **Milestone 2：大白话搜索 + 补全后端最急需求的两个基础模块**
  1. 接入 `Fuse.js` 实现基于 `colloquialAliases` 的大白话搜索。
  2. 实现 **`basics`（6~8 个基础视觉基元）**，画布内置可调节 Slider（如圆角、阴影层级、遮罩透明度）。
  3. 实现 **`components`（10~12 个高频交互组件）**，确保 Modal、Drawer、Toast、Accordion、Tabs、Skeleton 在画布内真实可点击交互。
- **Milestone 3：补全剩余模块 + 对比模式 + Prompt 配方器**
  1. 补全 `layouts`、`motion`、`typography` 三个模块的词条与交互 Demo。
  2. 实现 `VersusPanel`（易混概念同台对比）。
  3. 实现 `PromptMixerDrawer`（支持勾选多词条及套用预设场景模板，一键导出完整 Agent Prompt / `.cursorrules`）。

---

## 9. v0.2 增补：渐近式二级分组 + i18n 双语 + 新增词条（2024）

### 9.1 渐近式二级分组

模块内按 `group` 字段划分二级小节，渲染为「`{no}.{i}` 分组标题」的渐近阅读结构（如 3.1 全局结构与容器 / 3.2 经典区块排版模式）：

| 模块 | 二级分组 |
| --- | --- |
| 01 基础基元 | 空间、层级与遮挡 → 轮廓、材质与分割 |
| 02 流行风格 | 现代科技与界面美学 → 氛围背景与平面纹理 → 高频实战风格 |
| 03 布局骨架 | 全局结构与容器 → 经典区块排版模式 |
| 04 交互组件 | 浮层与弹窗 → 状态反馈与加载 → 导航与高频功能件 |
| 05 微交互动效 | 组件交互状态机 → 动效物理与加载美学 |
| 06 字排色彩 | 字体排版纪律 → 色彩工程化规范 |

### 9.2 新增词条（总计 57 个）

- **basics**：Z-Index / Stacking Context（谁盖住谁）
- **styles**：Linear-like / Dark SaaS（暗黑精致科技风）、Editorial / Swiss Style（编辑杂志风）、Retro Terminal / Pixel UI（复古终端风）
- **layouts**：App Shell（应用外壳 / 后台圣杯架构）
- **components**：Command Palette / Cmd+K（全局命令面板）、Stepper（步骤条）
- **motion**：Focus Ring（键盘聚焦轮廓环）、Micro-interaction（微交互反馈）
- **typography**：Leading & Tracking（行高与字距）、Line Clamp / Truncate（文本截断）

术语更名对齐规范：Mask / Backdrop / Overlay、Elevation / Drop Shadow、Border Radius & Squircle、Hairline Divider / 1px Border、Masonry Layout、Toast / Snackbar、Alert / Callout / Banner、Badge / Pill / Tag、Easing & Spring Physics、Dark Mode Surface Elevation。

Demo 升级：遮罩三档开关（无/黑纱/模糊纱）、海拔 L0~L4 卡片渐大渐深、嵌套同心圆角双滑块、Desktop/Tablet/Mobile 画布真实缩窄。

### 9.3 Versus 第 5 组

`Pagination vs Infinite Scroll`：后台精准查某页数据（分页器）vs 信息流刷内容（触底自动加载）。

### 9.4 i18n 双语支持（zh 默认 / en 全量）

- `I18nProvider` + `t(zh, en)` 双语直译；语言状态持久化 localStorage（`vibeatlas.locale`），同步 `<html lang>` 与 `<title>`。
- 词条/模块/配方内容为数据层：英文走**覆盖层合并**（`src/data/terms/en/*.en.ts` + `data/en-meta.ts`），缺省字段回落中文源；cssSnippet 等代码类字段共用。
- Fuse 搜索索引随 locale 重建，命中字段 key 由 UI 层翻译展示。
- 导航栏提供 EN/中文 切换按钮。
- **遮罩切换编排（确定性时序）**：扫入 240ms → 盖满（270ms）时 flushSync 同步提交整棵树 → 保持 180ms → 扫出揭开。禁止用两个独立 setTimeout 或 onAnimationComplete 的 variant 名匹配编排（motion 回传的是解析后的对象而非标签名，且并发渲染会被时间切片拖长，导致遮罩提前消失/内容裸奔跳变）。连点防抖 + FAILSAFE 兜底 + prefers-reduced-motion 直切。
- **字宽稳定性策略（CJK vs Latin）**：Hero 标题按 locale 缩放字号（en: text-3xl/4xl）+ text-balance；卡片操作行 flex-wrap、tag chip max-w-[45%] truncate；EN 下卡片/弹窗/配方车的 mono 副标题显示中文名（双语对照且避免重复）；Stepper 连接线改弹性 min-w；面包屑允许换行；长英文提示词统一收短。已用 Playwright 断言：1440/768 下 EN 切换与 zh↔en 往返均无横向溢出、无徽章裁剪、无按钮行错乱、导航单行。
- 全部 UI 文案、Demo 微文案、对照实验室、配方车均已双语。

### 9.5 TermDetailModal 配色规范（Light / Dark 双主题）

「中性表面 + 语义点缀」克制风，去掉大面积高饱和糖果底色：
- 后端理解捷径：中性底（`bg-slate-50` / `dark:bg-white/[0.04]`）+ 左侧 3px 靛蓝竖线（`border-l-indigo-600` / `dark:border-l-indigo-400`），标题 `text-indigo-700` / `dark:text-indigo-300`。
- 适用场景 & 避坑指南：统一中性卡片底（`bg-slate-50/70` / `dark:bg-white/[0.03]`），语义色仅保留图标与标题（emerald / amber）。
- 正文对比度 `text-slate-700` / `dark:text-slate-300`。
- 弹窗 Dark 背景 `#111622`，代码块更深 `#090D16` 拉出层级。`dark:` 跟随系统 `prefers-color-scheme`。


---

## 10. v0.3 增补：后端实战盲区补齐（57 → 70 条）

以「后端工程师用 AI 写业务系统」的实战视角补齐 13 条：basics +2（间距栅格与留白 / 边缘渐隐遮罩）、layouts +2（主从分栏 / 底部吸底操作栏）、components +5（分段控制器 / 上下文操作菜单 / 可搜索下拉选择器 / 开关与复选框 / 专业数据表格，新分组 04.4 表单控件与数据选择）、motion +2（乐观更新 / 流式输出）、typography +2（60-30-10 配色法则 / 对比度与可读性）。全站封顶 70 条。

对照实验室扩至 8 组：新增 Tabs vs Segmented、Switch vs Checkbox vs Radio、Dropdown Menu vs Combobox。配方扩至 5 套：新增 CRUD 数据列表（自动带出 App Shell / Data Table / Drawer / Combobox / Sticky Action Bar 等）、AI 对话工作台（Master-Detail / 流式输出 / Cmd+K 等）。

配方车合成 Prompt 底部默认附带【反向约束（Don'ts）】七条：禁纯黑背景 / 禁渐变滥用 / 禁炫彩图标 / 表格必包 overflow-x-auto（在 App Shell 中顶栏静态、sticky top-0 只给表头 <thead>） / 强调色全页唯一 / 禁藏行操作 / 同一页面只保留一种详情查看模式。全局要求新增 60-30-10 配色法则与 WCAG AA 4.5:1。配方车另有业务实体输入槽（这张页面管什么数据，写进 Prompt 的【业务实体】段），并在切换预设场景时替换上一场景带出的推荐词条，防止营销页组件混进后台列表页；词条与 Don'ts 冲突时以 Don'ts 与 60-30-10 为准。scroll-fade-mask 已应用于本站导航栏（渐隐提示横向溢出）。


---

## 11. v0.4 增补：多语言扩展（7 个语言区域）

Locale 扩展为 zh / zh-TW / en / ja / ko / es / fr：
- **zh-TW**：opencc-js 运行时简繁转换（台湾正体 + 词汇），转换器 chunk 懒加载（切换到繁体时才下载）；UI 与词条数据全量转换，搜索索引随语言重建，支持繁体检索。
- **ja / ko / es / fr**：UI 层全量翻译（以英文字符串为 key 的字典，覆盖 410/419 = 98%，未命中的动态拼接与演示工件回落英文）；词条深层内容回落完整英文覆盖层（技术内容英文是 ja/ko 开发文档通行做法），词条名显示英文惯用形。
- 语言切换从单按钮循环改为下拉菜单（7 项，本族语名称 + 当勾选标记）；按钮短代码定宽。
- 字体补 Noto Sans JP / KR，按 html[lang] 切换字体栈；document.title 与 html.lang 逐语言同步。
- 语言切换遮罩期间完成 zh-TW 转换器懒加载（await 后 flushSync 提交），用户无感知。


---

## 12. v0.5 增补：工程质量与传播能力

- **拆包**：manualChunks 把 react / motion / fuse.js 拆为独立 vendor chunk（主包 907KB → 530KB），业务迭代不再失效第三方库缓存；opencc 转换器维持懒加载。
- **分享卡片**：OG + Twitter Card meta、canonical、theme-color；public/og-image.png（1200×630 品牌卡，Playwright 生成）。
- **词条链接分享**：详情弹窗新增「复制链接」按钮，复制 origin+pathname+#term-id 深链；App 补 hashchange 监听，已打开的标签页粘贴深链也能直达词条。
- **键盘捷径**：「/」聚焦搜索（输入态与弹窗打开时不抢占），搜索框内 Esc 清空；搜索框右侧 kbd 提示。


---

## 13. v0.6 增补：词条扩容 70 → 83（封顶解除）

选词标准：AI 生成的界面里高频出现、但非前端开发者叫不出名字的效果。

- **styles +2**（现代科技与界面美学）：spotlight-card 聚光灯卡片、gradient-border 渐变描边——AI SaaS 官网标配。
- **motion +4**（新渐进分组「入场与叙事动效」）：stagger-reveal 交错入场、count-up 数字滚动、marquee 跑马灯、view-transitions 视图过渡。
- **components +5**：carousel 轮播、infinite-scroll 无限滚动/虚拟列表、progress-indicators 进度指示、dropzone 拖拽上传区、bottom-sheet 底部抽屉。
- **basics +2**（新渐进分组「无障碍与输入工效」）：reduced-motion 减弱动效、touch-target 触控目标——AI agent 最常违反的两条纪律。
- 13 个新 Demo 全部可交互（光斑跟随、共享元素变形、哨兵追加、热区透视等）；四语字典 +63 key；繁中自动覆盖；OG 图与全部计数文案同步 83。


---

## 14. v0.7 增补：风格百宝箱 83 → 91（styles 15 → 23）

本轮全押风格模块，选词标准：一眼能认出来的视觉语言。

- **现代科技 +3**：gradient-text 渐变文字（background-clip: text）、liquid-glass 液态玻璃（边缘高光 + saturate，区别于普通毛玻璃）、holographic 全息虹彩（conic 闪膜随指针倾斜）。
- **氛围纹理 +3**：dot-grid 点阵背景（间距滑杆可调）、vaporwave 蒸汽波（条纹落日 + perspective 网格）、memphis 孟菲斯（几何纸屑可重撒）。
- **实战风格 +2**：sketch-handdrawn 手绘草图风（不对称 border-radius 抖边可重绘）、pixel-art 像素风（box-shadow 矩阵精灵 + steps() 弹跳）。
- 8 个 Demo 全部可交互；四语字典 +22 key；繁中自动覆盖；OG 图与计数文案同步 91。


---

## 15. v0.8 增补：非风格实用件 91 → 99

- **layouts +1**：container-queries 容器查询（真实 @container CSS 驱动形态切换，滑杆改容器宽度）。
- **typography +1**：fluid-type 流式字号（clamp 三参数，滑杆模拟视口，保底/弹性/封顶三态徽标）。
- **components +3**：avatar-stack 头像堆叠（+N 可点开）、context-menu 右键菜单（光标定位 + clamp）、slider 滑杆（单值/双值，原生 range 键盘天然可调）。
- **basics +1**：focus-trap 焦点圈禁（真圈禁：Tab 循环、Esc 归还焦点，focusin 实时指示）。
- **motion +2**：text-scramble 文字乱码解码（rAF 逐位锁定，sr-only 真文）、swipe-actions 滑动操作（drag 跟手 + 阈值吸附 + 删除）。
- 8 个 Demo 全部可交互；四语字典 +41 key；繁中自动覆盖；OG 图与计数文案同步 99。


## 当前信息架构（v0.9，覆盖初版六模块说明）

| 模块 ID | 编号与名称 | 内容边界 |
|---|---|---|
| basics | 01 基础设计 | 视觉基元、尺寸、层级、可访问性基础 |
| styles | 02 视觉风格 | 视觉语言与装饰风格 |
| layouts | 03 布局与导航 | 页面骨架、响应式布局、Tabs、面包屑、命令面板 |
| components | 04 通用组件 | 表单、弹窗、卡片及通用控件 |
| workflow | 05 数据与工作流 | 数据表格、指标、任务步骤、网络图、甘特时间轴 |
| motion | 06 动效与反馈 | 动态变化、加载和状态反馈 |
| typography | 07 字体与色彩 | 字体、字阶、排版、语义色与对比 |
| ai-native | 08 AI 原生交互 | 流式输出、对话输入区、工具调用检查器、操作审批卡片 |
| visualization | 09 数据可视化 | 数量比较、时间趋势、分布与指标图表 |
| content | 10 长文本与编辑 | 长文档、Markdown、代码、富文本、版本对比 |

词条 ID 不随分类改变；历史带旧 module 参数的词条深链自动定位到新模块。新复杂演示声明 demoSize，卡片支持宽幅、独占一行或展开画布。AI 原生 Demo 为纯静态、本地模拟，不访问真实模型、MCP 或外部工具。
