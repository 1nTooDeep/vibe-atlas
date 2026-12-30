# VibeAtlas

**看见效果，叫出名字，让 AI 听懂你想要的界面。**

为非前端开发者、后端工程师和 Vibe Coder 打造的交互式前端视觉术语图鉴。看 Demo、学术语、拿走可直接使用的 Prompt。

[**→ 在线体验**](https://1ntoodeep.github.io/vibe-atlas/) · [English](./README.md) · [对照实验室](https://1ntoodeep.github.io/vibe-atlas/?module=versus)

**129 个词条** · **10 大模块** · **8 组对照实验** · **9 套场景配方** · **7 种界面语言**

[![VibeAtlas 首页，展示玻璃拟态、自然语言搜索与导航](./docs/screenshots/home-zh.webp)](https://1ntoodeep.github.io/vibe-atlas/)

## 看看图鉴里有什么

以下是实际运行界面的截图，均使用图鉴内置示例数据。点击图片即可打开对应的互动示例。

| 学会专业术语 | 分清相似组件 |
| :--- | :--- |
| [![间距词条的视觉特征、后端类比与 CSS 拆解](./docs/screenshots/pattern-detail.webp)](https://1ntoodeep.github.io/vibe-atlas/?module=basics#spacing-scale) | [![Modal、Drawer、Popover 并排对照实验](./docs/screenshots/confusion-lab.webp)](https://1ntoodeep.github.io/vibe-atlas/?module=versus) |
| 看清视觉特征、适用场景、避坑和实现方式。 | 在同一个舞台实际操作易混组件。 |

| 组合真实业务交互 | 对照原生与定制控件 |
| :--- | :--- |
| [![筛选联动看板，包含指标、服务筛选和折线图](./docs/screenshots/filter-dashboard.webp)](https://1ntoodeep.github.io/vibe-atlas/?module=visualization#filtered-dashboard) | [![浏览器原生控件和定制控件对照](./docs/screenshots/native-controls.webp)](https://1ntoodeep.github.io/vibe-atlas/?module=components#native-vs-custom-controls) |
| 一套筛选条件，同时更新指标与图表。 | 比较选择器、悬浮提示、滚动条的交互差异。 |

### 不知道叫什么？直接描述你想要的效果

比如输入「选中文字后弹出工具栏」，就能找到 **浮动编辑工具栏（Floating Toolbar / Bubble Menu）** 等相关术语。搜索支持中英文，在本地完成，不需要调用大模型。

[![选中文字后出现的浮动格式工具栏](./docs/screenshots/floating-toolbar.webp)](https://1ntoodeep.github.io/vibe-atlas/?module=components#floating-toolbar)

<details>
<summary>手机端实机预览</summary>

<img src="./docs/screenshots/description-search-mobile.webp" width="310" alt="手机端根据描述搜索浮动工具栏的界面" />

</details>

## 为什么做这个

你能想象出界面长什么样。你告诉代理「做一个现代感的页面，带个好看的首屏」，拿回来的东西总是平庸，因为它只认识你说出的词。词汇缺口大部分在前端这一侧：Modal、Drawer、Popover 分不清，骨架屏、吸顶导航、分段控制器说不出，60-30-10 配色法则没听过。

VibeAtlas 用活着的 Demo 教这些词，而不是给定义。每个词条都有可交互的画布、大白话反查、给后端工程师的类比、避坑指南，以及可以直接复制给代理的 Prompt。

## 里面有什么

- 十大模块 129 个词条：基础设计、视觉风格、布局与导航、通用组件、数据与工作流、动效与反馈、字体与色彩、AI 原生交互、数据可视化、长文本与编辑。每个词条都有可以摸的 Demo：点车站看邻居、折叠网络分区、切换缩略图视窗，或打开弹窗。
- 每个画布上都有呼吸标注点。导航栏可全局开关，悬停卡片可局部查看。
- 大白话搜索。输入「毛玻璃」「小红点」「灰色占位」，命中词条并标出命中的字段。
- 每个词条配后端类比：海拔是调用栈，乐观更新是先写缓存再落库，Combobox 是带 WHERE 的表单字段。
- 八组易混概念对照：Modal / Drawer / Popover、Toast / Banner、Skeleton / Spinner、Sticky / Fixed、分页 / 无限滚动、Tabs / 分段控制器、Switch / Checkbox / Radio、命令菜单 / Combobox。每组都是可交互的并排舞台。
- 独立场景库：四个完整的虚构商品、销售、文档与项目管理演示，真实操作、查看组成词条、一键复制整页 Prompt。
- 九套场景配方：SaaS 后台、AI 工具首屏、CRUD 数据列表、AI 对话工作台、独立开发者 Landing、商品筛选、销售看板、文档工作台、项目看板。选中后自动带出推荐词条进配方车，合成结构化 Agent Prompt，底部附反向约束清单。
- 词条内容中英双语，界面提供七种语言选项。搜索索引随语言重建。
- 「05 数据与工作流」包含数据表格、指标卡、网络图和甘特时间轴；「08 AI 原生交互」包含流式输出、对话输入区、工具调用检查器和操作审批卡片。

- 「09 数据可视化」包含折线图、柱状图、热力图、散点图、仪表图与图表筛选联动；「10 长文本与编辑」包含 Markdown 编辑、富文本编辑、代码块、差异对比与文档大纲；「04 通用组件」新增浮动编辑工具栏和浏览器原生/定制控件对照。

- 「06 动效与反馈」新增入场与退场（淡入、滑动、缩放）、展开与收起、交叉淡化、错误抖动；「09 数据可视化」可通过「过渡动画」特性标签筛选，并跳转查看 06 动画原理。

## 怎么用

1. 用大白话搜词，或者按模块浏览。
2. 打开卡片看完整拆解：是什么、何时用、何时别用、核心 CSS，以及基础版和进阶版两档 Prompt。
3. 需要的词条点「加入配方」，选个场景，把合成好的 Prompt 复制给你的代理。

## 技术

Vite、React 19、TypeScript 严格模式、Tailwind CSS v4、motion、fuse.js、lucide-react。纯静态：词条数据都在 `src/data`，无后端。

## 开发

```bash
npm install
npm run dev
npm run build
npm run preview
npm run check
```

可选实机验收：安装 Playwright 与 Chromium，启动本地预览后运行 `ATLAS_BASE_URL=http://127.0.0.1:4173 node scripts/check-scenes.mjs`，覆盖 1440/390/320px、真实交互、复制 Prompt 与中文入口。设置 `ATLAS_SCENE_SCREENSHOTS` 可另存截图。

构建时先跑数据和搜索检查，再跑类型检查与 Vite 构建（`npm run check && tsc && vite build`）。`npm run check` 把这些以前只能靠肉眼盯的事变成断言：每个词条都在 `src/demos/registry.tsx` 里有画布、每个词条都有英文覆盖层、没有孤儿覆盖层或孤儿注册、配方的推荐词条都真实存在。也会执行自然语言搜索回归测试。CI 在每次 push 与 PR 都会跑（`.github/workflows/ci.yml`）。

数据、Demo、应用壳三层严格分离：词条数据在 `src/data`，逐词条画布在 `src/demos`，应用壳在 `src/components`。画布是惰性的：每个画布独立成 chunk，只在进入视口前后 400px 时才挂载（`LazyDemo`）；非默认语言的 UI 字典也是按需拉取。

## 部署

推送到 `main` 会触发 `.github/workflows/deploy.yml`，构建并发布到 GitHub Pages。CI 环境下 Vite 的 base 路径切换为 `/vibe-atlas/`（见 `vite.config.ts`）；fork 后改名请同步调整。
