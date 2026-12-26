import type { GlossaryTerm } from "../../types/glossary";

const G_OVERLAY = "浮层与弹窗";
const G_STATUS = "状态反馈与加载";
const G_NAV = "导航与高频功能件";
const G_FORM = "表单控件与数据选择";

/** 模块 04 · 高频交互组件（渐近式分组：弹窗四剑客 → 状态反馈 → 导航功能件） */
export const COMPONENTS_TERMS: GlossaryTerm[] = [
  {
    id: "modal",
    moduleId: "components",
    group: G_OVERLAY,
    enName: "Modal / Dialog",
    cnName: "模态框",
    tag: "阻断式弹窗",
    colloquialAliases: ["弹窗", "对话框", "模态", "屏幕正中间弹出来的确认框"],
    oneLiner:
      "盖住页面、强阻断交互的对话框：必须处理完当前弹窗（如确认删除、填写短表单）并关闭后，才能继续操作背后的页面——世界暂停。",
    backendAnalogy:
      "同步阻塞调用：主流程挂起，必须拿到返回值才能继续。",
    whenToUse: "确认破坏性操作、必填的表单向导、需要专注的详情。",
    pitfalls:
      "一屏最多一个；别拿 Modal 塞长内容；务必提供 Esc/遮罩关闭与焦点圈定。",
    anatomy: ["遮罩 + 居中面板", "焦点 trap", "Esc 可关", "出现动画 150~200ms"],
    annotations: [
      { label: "点按钮弹出", positionClass: "top-3 left-3" },
      { label: "遮罩阻断背后操作", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.modal-mask {
  position: fixed;
  inset: 0;
  background: rgb(2 6 23 / .45);
}
.modal-panel {
  border-radius: 20px;
  box-shadow: 0 24px 60px rgb(2 6 23 / .25);
}`,
    prompts: {
      basic:
        "实现一个 Modal 确认框：遮罩 + 居中面板，Esc 与点击遮罩可关闭。",
      pro: "实现可访问 Modal：遮罩 bg-slate-950/45 + backdrop-blur；面板出现 scale .96→1 / 180ms spring；焦点圈定（focus trap）、关闭后焦点归还触发按钮；Esc、遮罩点击、关闭按钮三种关闭方式；移动端面板改为底部卡片；杜绝背景滚动穿透。",
    },
    versusGroup: "overlay-comparison",
  },
  {
    id: "drawer",
    moduleId: "components",
    group: G_OVERLAY,
    enName: "Drawer / Sheet",
    cnName: "抽屉",
    tag: "非阻断式侧滑",
    colloquialAliases: ["侧滑面板", "抽屉弹窗", "侧边弹窗", "从屏幕右边滑出来的详情页"],
    oneLiner:
      "从屏幕边缘（通常右侧或移动端底部）滑出的大面板：适合展示表格某一行的数据详情或复杂筛选器，保留用户的列表上下文，不彻底打断主页面。",
    backendAnalogy:
      "异步任务队列：主流程继续跑，旁边开一条通道处理长任务。",
    whenToUse: "详情侧栏、购物车、筛选面板、设置面板。",
    pitfalls:
      "移动端慎用左右滑（与手势冲突）；层级深时抽屉里再开抽屉 = 灾难。",
    anatomy: ["贴边滑入（右/左/底）", "宽度 ≤ 420px 常见", "遮罩可点关闭", "内容可滚动"],
    annotations: [
      { label: "从右侧滑出", positionClass: "top-3 left-3" },
      { label: "页面只是半阻断", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.drawer {
  position: fixed;
  top: 0;
  right: 0;
  height: 100dvh;
  width: min(420px, 92vw);
  transform: translateX(100%);
  transition: transform .3s cubic-bezier(.32, .72, 0, 1);
}
.drawer.open { transform: translateX(0); }`,
    prompts: {
      basic:
        "实现右侧 Drawer：宽 420px，滑入滑出带缓动，遮罩点击关闭。",
      pro: "实现 Drawer 组件：宽 min(420px, 92vw)，transform 过渡 300ms cubic-bezier(.32,.72,0,1)（iOS 手感）；遮罩渐隐；打开时锁定 body 滚动；内容区独立滚动；移动端可改由底部滑出；无障碍 role=dialog + aria-modal。",
    },
    versusGroup: "overlay-comparison",
  },
  {
    id: "popover",
    moduleId: "components",
    group: G_OVERLAY,
    enName: "Popover",
    cnName: "气泡卡片",
    tag: "锚定轻浮层",
    colloquialAliases: ["气泡", "浮层", "点击按钮旁边冒出来的小菜单位置", "anchored弹层"],
    oneLiner:
      "锚定在触发按钮旁边的小型浮层（带或不带小箭头）：里面可以放按钮、日期选择器、微型表单等可交互内容，点击别处即关。",
    backendAnalogy:
      "带上下文的 REST GET：按需取一次，读完即走，不改变页面状态。",
    whenToUse: "筛选、emoji 面板、用户卡片、日期选择器。",
    pitfalls:
      "定位要防溢出翻转（flip/shift）；点击外部关闭要留意 iframe / shadow DOM。",
    anatomy: ["锚定触发元素", "自动翻转防出屏", "无遮罩轻浮层", "外点/Esc 关闭"],
    annotations: [
      { label: "锚定按钮下方", positionClass: "top-3 left-3" },
      { label: "点外部即关闭", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.popover {
  position: absolute;
  filter: drop-shadow(0 8px 24px rgb(2 6 23 / .18));
  border-radius: 12px;
}
/* 生产环境常配 Floating UI 做 flip / shift 定位 */`,
    prompts: {
      basic:
        "点击按钮弹出锚定其下方的 Popover 卡片，点击浮层外区域自动关闭。",
      pro: "实现 Popover：基于锚点定位并在边缘自动翻转（flip）与位移（shift）；出现动画 scale .95→1 + 120ms；外点、Esc 关闭；箭头指向触发元素；role=dialog + aria-expanded 同步；复用于用户卡、筛选面板、emoji 选择器。",
    },
    versusGroup: "overlay-comparison",
  },
  {
    id: "tooltip",
    moduleId: "components",
    group: G_OVERLAY,
    enName: "Tooltip",
    cnName: "文字提示",
    tag: "悬停小黑条",
    colloquialAliases: ["气泡提示", "悬停提示", "hint", "鼠标放上去才显示的说明"],
    oneLiner:
      "鼠标放上去才显示的黑底说明小字：仅用于纯文本解释（如解释一个图标按钮是干嘛的），移开即消失——里面绝不能放可点击按钮。",
    backendAnalogy: "代码注释：不参与执行，但关键时刻救你一命。",
    whenToUse: "图标按钮、被截断的全文、专业术语。",
    pitfalls:
      "别放可交互内容（那是 Popover）；触屏没有 hover，需长按替代或干脆不用。",
    anatomy: ["纯文本", "延迟 200~400ms 出现", "智能上下左右翻转", "小箭头可选"],
    annotations: [
      { label: "悬停 300ms 出现", positionClass: "top-3 left-3" },
      { label: "纯文字 · 即看即走", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.tip {
  border-radius: 6px;
  background: #0f172a;
  color: #fff;
  font-size: 12px;
  padding: 4px 8px;
  animation: tip-in .12s ease-out;
}`,
    prompts: {
      basic:
        "给图标按钮加 Tooltip：悬停 300ms 后显示深色小气泡提示，支持上下翻转。",
      pro: "实现 Tooltip 组件：hover/focus 300ms 延迟出现，离场立即消失；带 8px 小箭头，边缘自动翻转；纯文字、不可交互；触屏降级为长按或忽略；文本用 role=tooltip + aria-describedby 关联。",
    },
  },
  {
    id: "skeleton",
    moduleId: "components",
    group: G_STATUS,
    enName: "Skeleton",
    cnName: "骨架屏",
    tag: "灰色占位轮廓",
    colloquialAliases: ["骨架图", "灰色占位", "数据没加载出来前的灰色占位条", "占位屏"],
    oneLiner:
      "API 请求（Pending）期间，用与真实内容排版一致的灰色方块先行占位：缓解用户焦虑，也避免加载完页面突然『跳动（CLS）』。",
    backendAnalogy:
      "接口返回前先渲染表结构（schema）：字段位置先占住，数据到了按位填入。",
    whenToUse: "列表、卡片、文章等结构可预期的首次加载。",
    pitfalls: "结构不可预期时别硬画；超过 3 秒的等待要给出说明或取消选项。",
    anatomy: ["形状模拟真实内容", "低对比灰底", "扫光 shimmer 微动", "出现即被真实内容替换"],
    annotations: [
      { label: "切换 加载/完成", positionClass: "top-3 left-3" },
      { label: "结构预演", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.skeleton {
  border-radius: 8px;
  background: #e9edf3;
  overflow: hidden;
}
.skeleton::after {
  content: "";
  background: linear-gradient(90deg, transparent, #fff8, transparent);
  animation: shimmer 1.6s infinite;
}`,
    prompts: {
      basic:
        "列表加载时显示骨架屏：灰色头像圆 + 两行文字条，带扫光动画。",
      pro: "实现 Skeleton 组件族：avatar/title/text/media 四种形状可组合；扫光 1.6s 循环并尊重 prefers-reduced-motion（退化为呼吸透明度）；数据到达后 150ms 交叉淡入替换骨架；骨架布局与真实内容像素级对齐。",
    },
    versusGroup: "loading-state",
  },
  {
    id: "toast",
    moduleId: "components",
    group: G_STATUS,
    enName: "Toast / Snackbar",
    cnName: "轻提示",
    tag: "自动消失小条",
    colloquialAliases: ["轻提示", "小提示条", "snackbar", "右上角飘出来几秒后自动消失的提示"],
    oneLiner:
      "角落弹出、几秒后自动消失的非阻断式操作结果反馈：『保存成功』『已复制』——不占用用户任何点击操作。",
    backendAnalogy:
      "fire-and-forget 消息：发完就走，不阻塞主流程，也不需要用户回执。",
    whenToUse: "复制成功、保存完成、删除已撤销类轻反馈。",
    pitfalls:
      "别堆太多（队列限 3 条）；重要到必须确认的信息请用 Modal/Alert；别挡主 CTA。",
    anatomy: ["屏幕角落堆叠", "2.5~4s 自动消失", "图标 + 单行文案", "可选撤销按钮"],
    annotations: [
      { label: "点按钮触发", positionClass: "top-3 left-3" },
      { label: "底部自动消失", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.toast {
  border-radius: 10px;
  box-shadow: 0 8px 24px rgb(2 6 23 / .18);
  animation: toast-in .25s cubic-bezier(.21, 1.02, .73, 1);
}`,
    prompts: {
      basic:
        "实现 Toast 通知：底部居中弹出，2.5 秒自动消失，带滑入动画。",
      pro: "实现 Toast 系统：堆叠上限 3 条、FIFO；进场 spring 滑入、退场下沉淡出；可悬停暂停倒计时；成功/错误/信息三态配色；aria-live=polite 播报；全局单例 API（toast.success(...)）。",
    },
    versusGroup: "transient-feedback",
  },
  {
    id: "alert-banner",
    moduleId: "components",
    group: G_STATUS,
    enName: "Alert / Callout / Banner",
    cnName: "警告横幅 / 提示块",
    tag: "常驻状态横条",
    colloquialAliases: ["警告条", "横幅通知", "公告条", "页面里一直挂着的彩色提醒框"],
    oneLiner:
      "常驻在页面顶部或表单上方的持久性通知（如『API Key 即将过期』）：不自动消失，需要用户明确阅读或手动关闭。",
    backendAnalogy:
      "服务降级公告页：事故没解除就一直挂着，用户每次请求都能看到。",
    whenToUse: "系统维护公告、表单校验失败汇总、存储额度告警。",
    pitfalls:
      "全站常驻横幅会挤占视口高度（压缩 sticky 头部）；别拿它做营销弹窗。",
    anatomy: ["通栏或区块顶部", "语义色底（10% 透明度）", "常驻 + 手动关闭", "图标强化语义"],
    annotations: [
      { label: "常驻不自动消失", positionClass: "top-3 left-3" },
      { label: "必须手动关闭", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.banner {
  border: 1px solid rgb(245 158 11 / .3);
  background: rgb(245 158 11 / .08);
  color: #92400e;
  border-radius: 10px;
}`,
    prompts: {
      basic:
        "页面顶部加一条警告横幅（Alert Banner）：琥珀色语义底、图标、手动关闭按钮。",
      pro: "实现 Alert Banner：语义四态（info/success/warning/error）配色体系（8% 底 + 30% 边 + 深色文字）；常驻显示直至用户关闭或状态解除；关闭有记忆（本次会话不再出现）；出现在 sticky 导航下方并支持多条堆叠。",
    },
    versusGroup: "transient-feedback",
  },
  {
    id: "empty-state",
    moduleId: "components",
    group: G_STATUS,
    enName: "Empty State",
    cnName: "空状态",
    tag: "有温度的空白页",
    colloquialAliases: ["空页面", "无数据页", "列表没数据时中间那块引导画面"],
    oneLiner:
      "数据库返回 [] 时，别只显示一片白或冷冰冰的『无数据』：放一个柔和图标 + 友好说明 + 引导创建按钮（『暂无项目，点击新建第一个』）。",
    backendAnalogy:
      "返回 204 空响应时附带的 OPTIONS 提示：告诉你下一步能做什么。",
    whenToUse: "首次使用、搜索无结果、筛选后为空、权限不足。",
    pitfalls:
      "只写『暂无数据』等于浪费一次教学机会；插画风格要与全站统一。",
    anatomy: ["小插图/图标", "一句人话解释", "主行动按钮", "辅助说明链接"],
    annotations: [
      { label: "插图 + 引导文案", positionClass: "top-3 left-3" },
      { label: "行动按钮别缺席", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.empty { text-align: center; padding: 48px 24px; }
.empty .art { width: 96px; opacity: .85; }`,
    prompts: {
      basic: "做一个空状态页：居中插图 + 『还没有项目』+ 引导创建按钮。",
      pro: "实现 Empty State 组件：插图 + 主文案 + 次级解释 + 主 CTA『新建项目』+ 辅助『导入数据』链接；针对 首次使用/搜索无结果/筛选为空 三种语境提供差异化文案；空态卡片维持与有数据时相同的高度避免跳动。",
    },
  },
  {
    id: "command-palette",
    moduleId: "components",
    group: G_NAV,
    enName: "Command Palette / Cmd+K",
    cnName: "全局命令面板",
    tag: "键盘流效率入口",
    colloquialAliases: ["cmdk", "快捷键搜索框", "命令面板", "按快捷键弹出来的全局快速搜索框", "Ctrl+K"],
    oneLiner:
      "按 Cmd/Ctrl+K 唤出的全局快速搜索框：用纯键盘完成页面跳转、执行操作或搜索数据——现代效率应用和开发工具的标配。",
    backendAnalogy:
      "一个聚合所有操作的 fuzzy 搜索 API：输入即查询，回车即执行，把整个应用的命令空间索引起来。",
    whenToUse: "工具型产品、后台、文档站的快捷操作中枢；操作多于 10 个时价值陡增。",
    pitfalls:
      "快捷键要与浏览器/输入法避开；面板内要有键盘上下选择 + 回车执行；别把它做成第二个设置页。",
    anatomy: ["Cmd/Ctrl+K 全局唤起", "模糊搜索 + 分组结果", "↑↓ 选择 · 回车执行 · Esc 关闭", "最近使用置顶"],
    annotations: [
      { label: "点按钮或 Cmd+K", positionClass: "top-3 left-3" },
      { label: "↑↓ 选择回车执行", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.palette-mask { position: fixed; inset: 0;
  background: rgb(2 6 23 / .45); }
.palette {
  width: min(560px, 92vw);
  box-shadow: 0 24px 60px rgb(2 6 23 / .3);
}`,
    prompts: {
      basic:
        "实现 Command Palette：Cmd/Ctrl+K 唤起，顶部搜索框 + 分组命令列表，Esc 关闭。",
      pro: "实现 Command Palette：全局 keydown 监听 Cmd/Ctrl+K（输入框聚焦时不触发）；遮罩 + 居中面板 spring 入场；模糊搜索分组（页面/操作/最近使用），↑↓ 循环选择、回车执行、Esc 关闭；选中项 aria-activedescendant；面板关闭后焦点归还触发器。",
    },
  },
  {
    id: "breadcrumb",
    moduleId: "components",
    group: G_NAV,
    enName: "Breadcrumb",
    cnName: "面包屑",
    tag: "层级路径导航",
    colloquialAliases: ["面包屑导航", "路径导航", "当前位置", "首页/用户管理/编辑资料 那一串路径"],
    oneLiner:
      "『首页 / 用户管理 / 编辑资料』那一串路径：清晰告知用户当前在层级结构中的位置，并允许一键跳回任意上级目录。",
    backendAnalogy:
      "URL 路由表的可视化：/a/b/c 一目了然，且每段可点击跳转。",
    whenToUse: "层级 ≥ 3 的站点：文档、后台、电商分类。",
    pitfalls: "层级 ≤ 2 时面包屑是噪音；中间层级过多要折叠省略。",
    anatomy: ["层级路径 + / 分隔", "当前页高亮不可点", "过长折叠省略", "常配返回按钮"],
    annotations: [
      { label: "点击回退层级", positionClass: "top-3 left-3" },
      { label: "当前级不可点", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.crumbs a { color: #64748b; }
.crumbs [aria-current] { color: #0f172a; font-weight: 600; }`,
    prompts: {
      basic:
        "实现面包屑导航：首页 / 分类 / 详情，当前页高亮不可点击。",
      pro: "实现 Breadcrumb：分隔符用 chevron 图标；超过 4 级自动折叠中间项为省略号（点击展开下拉）；当前级 aria-current=page 且不可点；移动端只显示 上一级 / 当前 两级；配合 sticky header 下方固定。",
    },
  },
  {
    id: "stepper",
    moduleId: "components",
    group: G_NAV,
    enName: "Stepper",
    cnName: "步骤条",
    tag: "分步流程导航",
    colloquialAliases: ["步骤条", "流程条", "分步表单", "1填资料2校验3完成的流程条"],
    oneLiner:
      "把一个长表单拆分成多个步骤：『1. 填资料 → 2. 校验 → 3. 完成』，明确告知当前进度和剩余步骤。",
    backendAnalogy:
      "状态机的可视化：每个步骤是一个状态节点，只能按边推进/回退，不能跳到未满足前置条件的状态。",
    whenToUse: "注册向导、结算流程、多步配置——步骤 ≥ 3 且有先后依赖时。",
    pitfalls:
      "步骤超过 5 个改用分页表单；已完成步骤要允许点回修改；别把必填校验全堆到最后一步。",
    anatomy: ["编号圆点 + 连接线", "当前/已完成/未到 三态", "可点击回退已完成步", "底部 上一步/下一步"],
    annotations: [
      { label: "点击 下一步 推进", positionClass: "top-3 left-3" },
      { label: "已完成步可点回", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.step-dot[aria-current] { background: #0f172a; color: #fff; }
.step-line {
  height: 2px;
  background: linear-gradient(to right,
    #0f172a var(--done), #e2e8f0 var(--done));
}`,
    prompts: {
      basic:
        "做一个三步 Stepper：填资料 → 校验 → 完成，当前步高亮，已完成步可点击回退。",
      pro: "实现 Stepper：编号圆点 + 渐变连接线表达进度；三态样式（done/current/upcoming）；点击已完成步骤回退，未到步骤禁用；每步内容切换用 150ms 淡入；底部 上一步/下一步 按钮带禁用态；aria-current=step 标注当前步。",
    },
  },
  {
    id: "tabs",
    moduleId: "components",
    group: G_NAV,
    enName: "Tabs",
    cnName: "选项卡",
    tag: "同层内容切换",
    colloquialAliases: ["标签页", "页签", "切换栏", "tab切换"],
    oneLiner:
      "把同一层级的几块内容收进一行标签，点击切换、节省纵向空间。",
    backendAnalogy:
      "同一资源的多个视图（概览/日志/配置）：数据同源，视角切换。",
    whenToUse: "详情页多视图、设置分组、代码示例多语言。",
    pitfalls:
      "超过 6 个改用下拉；别嵌套 Tabs（Tabs 里再放 Tabs）；选中的 Tab 内容懒加载要留高度防跳。",
    anatomy: ["选中态下划线/胶囊", "键盘 ←→ 可切换", "内容区等高", "可带计数徽标"],
    annotations: [
      { label: "点击切换内容", positionClass: "top-3 left-3" },
      { label: "指示线滑动跟随", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.tab[aria-selected="true"] {
  color: #0f172a;
  font-weight: 600;
  box-shadow: inset 0 -2px 0 #0f172a;
}`,
    prompts: {
      basic:
        "实现 Tabs 选项卡：三个标签，选中态底部 2px 指示线，切换内容平滑过渡。",
      pro: "实现 Tabs：role=tablist 语义 + 键盘左右键切换；选中指示线用 layoutId 动画滑动（magic line）；内容切换 150ms 淡入；各 tab 内容高度不同时容器平滑过渡；标签支持图标 + 徽标数。",
    },
  },
  {
    id: "accordion",
    moduleId: "components",
    group: G_NAV,
    enName: "Accordion",
    cnName: "手风琴",
    tag: "折叠展开列表",
    colloquialAliases: ["折叠面板", "展开收起", "点一下标题才展开内容的折叠列表", "FAQ折叠"],
    oneLiner:
      "一列可逐个展开的问答/分组条目（常见于 FAQ 或侧边栏多级菜单）：默认收起，展开动画平滑，节省垂直空间。",
    backendAnalogy:
      "懒加载的树形接口：点开才请求子节点，默认只给首层。",
    whenToUse: "FAQ、设置分组、长表单分步。",
    pitfalls:
      "重要内容别藏在折叠里（SEO/打印都拿不到）；展开动画要用高度过渡别跳变。",
    anatomy: ["标题行 + chevron", "展开高度过渡动画", "可选单开/多开模式", "展开态标题加粗"],
    annotations: [
      { label: "点击展开收起", positionClass: "top-3 left-3" },
      { label: "高度平滑过渡", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.acc-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .25s ease;
}
.acc.open .acc-body { grid-template-rows: 1fr; }`,
    prompts: {
      basic:
        "实现 FAQ 手风琴：点击展开答案，grid-template-rows 做平滑高度过渡，chevron 旋转。",
      pro: "实现 Accordion：支持单开（手风琴）与多开两种模式；高度动画用 grid-template-rows 0fr→1fr 纯 CSS 方案；chevron 旋转 180°；键盘可达（Enter/Space 展开）；内容动态高度无需测量；展开项标题保持加粗 + 主色。",
    },
  },
  {
    id: "badge",
    moduleId: "components",
    group: G_NAV,
    enName: "Badge / Pill / Tag",
    cnName: "角标 / 胶囊标签",
    tag: "状态小标签",
    colloquialAliases: ["徽章", "角标", "小红点", "带底色圆角状状态小方块"],
    oneLiner:
      "Badge 常附着在图标右上角显示未读数（小红点）；Pill / Tag 则是圆角胶囊状，用来展示状态（运行中 / 异常）或分类标签。",
    backendAnalogy:
      "缓存行的 ETag：小体积高信息量，一眼判断要不要点进去。",
    whenToUse: "未读计数、在线状态、版本标签、权限标记。",
    pitfalls:
      "数字超 99 要显示 99+；红点必须有消失时机；别在 badge 里塞长文本。",
    anatomy: ["胶囊/圆点两种形态", "语义色或品牌色", "可嵌套于任意元素角落", "超大数字折叠 99+"],
    annotations: [
      { label: "点我加通知", positionClass: "top-3 left-3" },
      { label: "99+ 折叠显示", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.badge {
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
}
.badge-count { min-width: 20px; text-align: center; }`,
    prompts: {
      basic:
        "实现 Badge 角标：通知红点 + 计数胶囊（超 99 显示 99+）+ 状态软标签三种形态。",
      pro: "实现 Badge 体系：dot（8px 红点 + 呼吸动画）/ count（99+ 折叠）/ soft（10% 语义底胶囊）三种变体；叠加定位组件支持 -top-1 -right-1 偏移；数字变化时 scale 弹跳动画；语义色与全站 token 一致。",
    },
  },
  {
    id: "segmented-control",
    moduleId: "components",
    group: G_FORM,
    enName: "Segmented Control",
    cnName: "分段控制器",
    tag: "连体胶囊切换器",
    colloquialAliases: ["分段控制", "胶囊切换", "日周月切换", "视图切换器"],
    oneLiner:
      "[日 | 周 | 月] 或 [预览 | 代码] 那种连体胶囊单选切换器：本质是局部视图/参数切换，不是页面级 Tabs。",
    backendAnalogy:
      "像枚举参数的单选组件：一次只能选一个值，切换即改变下游渲染参数，不产生页面导航。",
    whenToUse: "同一数据的不同视图或时间粒度切换；选项 2~5 个、单行能放下时。",
    pitfalls:
      "别当页面级导航用（那是 Tabs）；超过 5 个选项改下拉；选中指示要有滑动动画暗示『同一容器的不同态』。",
    anatomy: ["连体胶囊 + 滑动指示", "单选互斥", "2~5 个选项", "切换局部内容非整页"],
    annotations: [
      { label: "切换 日/周/月", positionClass: "top-3 left-3" },
      { label: "指示块滑动", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.segmented { display: inline-flex;
  background: #f1f5f9; border-radius: 9999px; padding: 2px; }
.segment[aria-pressed="true"] {
  background: #fff; box-shadow: 0 1px 3px rgb(2 6 23 / .12); }`,
    prompts: {
      basic:
        "实现分段控制器：[日|周|月] 连体胶囊，选中白色浮起，指示块滑动过渡。",
      pro: "实现 Segmented Control：容器灰底胶囊 + 选中白底浮起（layoutId 滑动 200ms spring）；aria-pressed 标注；选项 2~5 个超出转下拉；键盘左右切换；与 Tabs 的职责区分：它只切换参数/局部视图，不承担页面导航。",
    },
  },
  {
    id: "dropdown-menu",
    moduleId: "components",
    group: G_FORM,
    enName: "Dropdown Menu",
    cnName: "上下文操作菜单",
    tag: "三点命令菜单",
    colloquialAliases: ["三点菜单", "操作菜单", "更多操作", "行末的竖点菜单"],
    oneLiner:
      "表格每行最右边那个 ⋮ 点开的命令清单：编辑 / 复制 ID / 删除（标红）——它只触发命令，不选择表单值。",
    backendAnalogy:
      "像 REST 资源上的 actions 端点：列出的每个条目都是一次 POST 命令，而不是 GET 查询表单。",
    whenToUse: "行级操作收敛（表格、卡片、文件列表）；命令超过 3 个放不下一排按钮时。",
    pitfalls:
      "别和 Select/Combobox 混淆（那是选值）；破坏性命令标红且二次确认；菜单项带图标与分隔线更专业。",
    anatomy: ["触发器 ⋯ / ⋮", "命令清单 + 图标", "破坏项标红分隔", "锚定 + 翻转定位"],
    annotations: [
      { label: "点 ⋮ 展开", positionClass: "top-3 left-3" },
      { label: "删除项标红", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.menu-item[aria-danger] { color: #dc2626; }
.menu { width: 160px;
  box-shadow: 0 8px 24px rgb(2 6 23 / .16);
  border-radius: 12px; }`,
    prompts: {
      basic:
        "实现行级 Dropdown Menu：⋮ 触发，菜单含 编辑/复制 ID/删除（标红），点外关闭。",
      pro: "实现 Dropdown Menu：锚定触发 + 边缘翻转；命令项带图标与分隔线，破坏项标红且点击后二次确认；键盘 ↑↓ 选择 Enter 执行 Esc 关闭；role=menu + menuitem 语义；与 Popover（内容容器）和 Select（选值）区分：它只承载命令。",
    },
  },
  {
    id: "combobox",
    moduleId: "components",
    group: G_FORM,
    enName: "Combobox / Autocomplete",
    cnName: "可搜索下拉选择器",
    tag: "输入过滤多选",
    colloquialAliases: ["可搜索下拉", "自动补全", "autocomplete", "多选标签", "带输入的下拉"],
    oneLiner:
      "带输入过滤的下拉选择器：接口返回 500 个用户/标签时，普通 select 根本没法找——输入过滤 + 多选标签是唯一解。",
    backendAnalogy:
      "像带 WHERE 的模糊查询接口：输入即 like %q%，选中项回填成标签集合，提交时一并带上。",
    whenToUse: "选项 > 10 个、需要搜索、或多选标签（负责人、标签、权限）场景。",
    pitfalls:
      "大数据量要配远程搜索（防抖）；键盘操作（上下/回车/esc）必须齐；多选标签要有删除；别把整个 500 项塞进 DOM。",
    anatomy: ["输入框 + 过滤", "虚拟化长列表", "多选回填为标签", "键盘完整可达"],
    annotations: [
      { label: "输入过滤试试", positionClass: "top-3 left-3" },
      { label: "选中回填标签", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.combobox-list { max-height: 200px; overflow-y: auto; }
.combobox-tag { border-radius: 9999px;
  background: rgb(99 102 241 / .1); color: #4f46e5; }`,
    prompts: {
      basic:
        "实现可搜索下拉：输入过滤用户列表，选中回填为可删除的标签。",
      pro: "实现 Combobox：输入防抖过滤（本地 500 条模拟远程），↑↓ 循环 + Enter 选中 + Esc 关闭 + Backspace 删除末尾标签；多选回填胶囊带 × 移除；列表 role=listbox + option 选中态 aria-selected；超过 100 项用虚拟滚动；空结果与加载态齐备。",
    },
  },
  {
    id: "switch-vs-checkbox",
    moduleId: "components",
    group: G_FORM,
    enName: "Switch vs Checkbox",
    cnName: "开关与复选框",
    tag: "即时生效 vs 提交生效",
    colloquialAliases: ["开关", "复选框", "什么时候用开关", "switch和checkbox区别"],
    oneLiner:
      "Switch 是即时生效的设置项（开了暗色模式立刻变），Checkbox 是提交后才生效的勾选（同意协议、批量勾选）——很多 AI 也会用混。",
    backendAnalogy:
      "Switch 像自动提交的 PATCH（每次翻转即请求），Checkbox 像攒在表单里等 POST 一起提交的字段。",
    whenToUse: "即时改变运行状态/外观用 Switch；批量选择、需确认条款、随表单提交用 Checkbox。",
    pitfalls:
      "Switch 别用在需要二次确认的破坏性设置；Checkbox 单独代表『我同意』时旁边必须有提交动作；状态文案要说清生效时机。",
    anatomy: ["Switch：立即生效 + PATCH 心智", "Checkbox：提交生效 + 表单心智", "Switch 控制单一设置", "Checkbox 支持批量/条款"],
    annotations: [
      { label: "翻转开关即时变色", positionClass: "top-3 left-3" },
      { label: "勾选后点提交才生效", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `/* Switch = 立即 PATCH */
.switch[aria-checked="true"] { background: #10b981; }
/* Checkbox = 随表单 POST */
.form-check { accent-color: #0f172a; }`,
    prompts: {
      basic:
        "并排演示 Switch 与 Checkbox：开关即时生效改变面板外观，复选框勾选后点提交才生效。",
      pro: "实现对照演示：左列 Switch 翻转即时切换卡片明暗（模拟 PATCH 即时生效，带 150ms 过渡）；右列 Checkbox 勾选多项后点 [应用] 才批量生效（提交前可反悔）；两列标注生效时机文案；Switch 用 role=switch + aria-checked，Checkbox 保留原生语义。",
    },
  },
  {
    id: "data-table",
    demoSize: "wide",
    moduleId: "components",
    group: G_FORM,
    enName: "Data Table",
    cnName: "专业数据表格",
    tag: "后端灵魂组件",
    colloquialAliases: ["数据表格", "表格规范", "企业级表格", "可滚动表格"],
    oneLiner:
      "后端灵魂组件：吸顶表头、等宽数字右对齐、行悬停显操作、文本单行省略、固定操作列——五个关键词决定表格的专业度。",
    backendAnalogy:
      "SELECT 结果集的专业渲染：列宽稳定（tabular-nums）、长文本截断（LIMIT 语义）、行级操作收敛在固定列。",
    whenToUse: "一切管理后台的数据列表；列 ≥ 4 或需要横向滚动时尤其重要。",
    pitfalls:
      "长表格手机端必须包 overflow-x-auto；数字列右对齐否则无法对比；行操作过多改 Dropdown Menu 收敛。",
    anatomy: ["吸顶表头（sticky）", "等宽数字右对齐", "行悬停显操作", "文本单行省略", "固定操作列"],
    annotations: [
      { label: "在框内上下滚动", positionClass: "top-3 left-3" },
      { label: "表头吸顶不滚走", positionClass: "top-3 right-3" },
      { label: "悬停行看操作", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.table-head { position: sticky; top: 0; background: #f8fafc; }
.num { text-align: right;
  font-variant-numeric: tabular-nums; }
.row:hover .actions { opacity: 1; }
.table-wrap { overflow: auto; } /* 手机端必包 */`,
    prompts: {
      basic:
        "实现数据表格：吸顶表头、数值列 tabular-nums 右对齐、行悬停显示操作按钮、长文本省略。",
      pro: "实现专业 Data Table：容器 overflow-auto 包裹（手机不撑爆）；表头 sticky top-0 + 底边阴影；数值列 tabular-nums 右对齐；行悬停淡入 编辑/删除 操作（操作列固定右侧）；名称列 truncate 单行省略悬停看全文；行 hover bg-slate-50；空态与加载态齐备。",
    },
  },

  {
    id: "carousel",
    moduleId: "components",
    group: G_NAV,
    enName: "Carousel",
    cnName: "轮播",
    tag: "走马观花翻页器",
    colloquialAliases: ["轮播图", "走马灯", "滑动卡片", "banner 轮播"],
    oneLiner: "同一块区域横向翻页展示多张内容：箭头 + 圆点指示器 + 手势滑动三件套。",
    backendAnalogy: "像分页查询的 UI 版：LIMIT 1 OFFSET n，圆点就是页码。",
    whenToUse: "官网 hero 展示、移动端商品图、onboarding 引导页；内容 3~7 张最合适。",
    pitfalls: "自动轮播必须可暂停且 hover 停；关键信息别只放第 2 张以后（到达率暴跌）；圆点要可点击、箭头要可聚焦。",
    anatomy: ["左右箭头 + 圆点指示", "手势 / 拖拽滑动", "循环或到头停", "自动播放可暂停"],
    annotations: [
      { label: "圆点 = 页码，可点击", positionClass: "top-3 left-3" },
      { label: "自动播放可暂停", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `.carousel {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}
.carousel > * {
  flex: 0 0 100%;
  scroll-snap-align: center;
}
/* 圆点: scrollTo({ left: i * width }) */`,
    prompts: {
      basic: "做一个 3 张内容的轮播：左右箭头 + 可点击圆点，scroll-snap 滑动，自动播放 5s 一张且 hover 暂停。",
      pro: "实现 Carousel：scroll-snap-type: x mandatory + 每屏 scroll-snap-align: center；箭头与圆点均可键盘聚焦，aria-label 报『第 x / n 张』；自动播放 5s，hover / focus-within / prefers-reduced-motion 暂停，并提供显式暂停按钮；支持触摸拖拽；关键信息放第一张。",
    },
  },
  {
    id: "infinite-scroll",
    moduleId: "components",
    group: G_STATUS,
    enName: "Infinite Scroll",
    cnName: "无限滚动",
    tag: "滚不到底的列表",
    colloquialAliases: ["无限滚动", "瀑布流加载", "滚动加载更多", "虚拟列表"],
    oneLiner: "滚近底部就自动追加下一页；配合虚拟列表只渲染视口内的行，一万条也不卡。",
    backendAnalogy: "就是游标分页的前端形态：每次带上一页最后的 id 取下一批；虚拟列表则是只 SELECT 视口窗口那几行。",
    whenToUse: "信息流、日志流、商品列表；目标明确『找东西』的场景改用分页。",
    pitfalls: "页脚永远到不了——放『加载更多』按钮兜底；返回时恢复滚动位置；长列表必须虚拟化否则 DOM 爆炸。",
    anatomy: ["IntersectionObserver 哨兵元素", "cursor 追加分页", "加载中骨架行", "虚拟窗口只渲染可见行"],
    annotations: [
      { label: "滚到底自动追加", positionClass: "top-3 left-3" },
      { label: "哨兵元素触发加载", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `const io = new IntersectionObserver(([e]) => {
  if (e.isIntersecting) loadNextCursor();
});
io.observe(sentinelEl);
/* 虚拟化: 只渲染 scrollTop 窗口内的行 */`,
    prompts: {
      basic: "给日志流加无限滚动：IntersectionObserver 哨兵滚近底部自动加载下一页，加载中显示骨架行。",
      pro: "实现 Infinite Scroll：cursor 分页（带上页最后 id），IntersectionObserver rootMargin 200px 提前触发；加载中插入 3 行骨架；到底显示『没有更多』；保留『加载更多』按钮兜底键盘用户；返回时恢复滚动位置；超过 500 行启用虚拟列表只渲染视口窗口。",
    },
  },
  {
    id: "progress-indicators",
    moduleId: "components",
    group: G_STATUS,
    enName: "Progress Indicators",
    cnName: "进度指示",
    tag: "还要等多久",
    colloquialAliases: ["进度条", "加载圈", "转圈", "百分比进度"],
    oneLiner: "能算出百分比用进度条（determinate），算不出用转圈（indeterminate）——选错会让等待显得更漫长。",
    backendAnalogy: "像任务的 metrics：有 total 就报 percentage，没有就报 heartbeat；别让调用方对着黑盒干等。",
    whenToUse: "上传 / 导出 / 构建用进度条；网络请求、未知耗时用 spinner 或骨架屏。",
    pitfalls: "假进度条（永远卡 99%）比转圈更败好感；超过 10s 的等待给取消入口；spinner 别小于 16px。",
    anatomy: ["determinate：0→100% 进度条", "indeterminate：循环动画", "百分比文字同步", "长任务可取消"],
    annotations: [
      { label: "已知总量 → 进度条", positionClass: "top-3 left-3" },
      { label: "未知耗时 → 转圈", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `/* determinate */
<progress value={pct} max={100} />
/* indeterminate: 循环位移 */
.spinner {
  border: 2px solid #e2e8f0;
  border-top-color: #0ea5e9;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}`,
    prompts: {
      basic: "给导出功能加进度反馈：已知总量用 0→100% 进度条 + 百分比文字，未知耗时用 spinner。",
      pro: "实现 Progress Indicators：determinate 用 role=progressbar + aria-valuenow 同步百分比，宽度动画 200ms linear；indeterminate 用 ≥16px spinner 或骨架屏；超过 10s 提供取消按钮；完成态给对勾 + 结果摘要；禁止卡在 99% 的假进度；reduced-motion 用静态百分比文字。",
    },
  },
  {
    id: "dropzone",
    moduleId: "components",
    group: G_FORM,
    enName: "Dropzone",
    cnName: "拖拽上传区",
    tag: "把文件扔进来",
    colloquialAliases: ["拖拽上传", "文件投放区", "拖放上传框"],
    oneLiner: "一块虚线框：文件拖进来边框变色高亮，松手即上传；点击也能打开文件选择器兜底。",
    backendAnalogy: "像消息队列的入口：dragover 是握手，drop 是投递，校验失败进死信队列（错误提示）。",
    whenToUse: "附件上传、头像更换、CSV 导入、AI 工具的多模态输入。",
    pitfalls: "dragover 必须 preventDefault 否则浏览器直接打开文件；拖入子元素会触发 dragleave 闪烁（用计数器）；给键盘用户留点击入口。",
    anatomy: ["虚线边框 + 图标引导", "dragover 高亮反馈", "类型 / 大小校验提示", "点击兜底选择文件"],
    annotations: [
      { label: "拖入时边框高亮", positionClass: "top-3 left-3" },
      { label: "点击也能选文件", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `zone.addEventListener("dragover", (e) => {
  e.preventDefault(); // 必须，否则浏览器打开文件
  zone.classList.add("drag-over");
});
zone.addEventListener("drop", (e) => {
  e.preventDefault();
  upload(e.dataTransfer.files);
});`,
    prompts: {
      basic: "做一个拖拽上传区：虚线框 + 图标引导，dragover 高亮，drop 上传，点击也能选文件。",
      pro: "实现 Dropzone：dragover/drop 均 preventDefault；dragenter/dragleave 用计数器防子元素闪烁；接受类型与大小上限写在引导文案里，校验失败给明确错误；上传中显示文件 chip + 进度；键盘可聚焦（role=button + Enter 打开选择器）；drag-over 态边框变品牌色 + 底色微亮。",
    },
  },
  {
    id: "bottom-sheet",
    moduleId: "components",
    group: G_OVERLAY,
    enName: "Bottom Sheet",
    cnName: "底部抽屉",
    tag: "从底部升起的半屏面板",
    colloquialAliases: ["底部抽屉", "底部弹层", "半屏面板", "上拉面板"],
    oneLiner: "移动端从底部滑出的半屏面板，带拖拽把手：拇指够得着，上半屏上下文还看得见。",
    backendAnalogy: "像子进程继承父进程的环境：上半屏上下文还在，面板只是临时接管下半屏的交互。",
    whenToUse: "移动端筛选、分享、操作菜单、详情预览；桌面端对应物是 Drawer / Modal。",
    pitfalls: "必须能下滑关闭 + 点遮罩关闭；内容超过 90vh 改全屏；把手只是提示，整条头部都应可拖。",
    anatomy: ["顶部拖拽把手", "圆角只在上沿", "遮罩压暗上半屏", "下滑 / 点遮罩关闭"],
    annotations: [
      { label: "把手提示可下拉", positionClass: "top-3 left-3" },
      { label: "点遮罩也能关", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.sheet {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  border-radius: 20px 20px 0 0;
  transform: translateY(100%);
  transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}
.sheet.open { transform: translateY(0); }`,
    prompts: {
      basic: "做移动端底部抽屉：从底部弹簧滑出，顶部拖拽把手，上沿 20px 圆角，点遮罩关闭。",
      pro: "实现 Bottom Sheet：motion 弹簧入场（stiffness 300 damping 30）；整条头部可拖（drag=y，下拉超 80px 或速度够快即关闭）；点遮罩 / Esc 关闭；焦点圈进面板（focus trap）；内容超 90vh 切全屏形态；上半屏遮罩 40% 黑；关闭后焦点归还触发按钮。",
    },
  },

  {
    id: "avatar-stack",
    moduleId: "components",
    group: G_NAV,
    enName: "Avatar Stack",
    cnName: "头像堆叠",
    tag: "叠在一起的协作者",
    colloquialAliases: ["头像堆叠", "重叠头像", "协作者头像", "+N 头像"],
    oneLiner: "一组头像互相压边叠放，末尾「+N」收掉溢出：协作产品『谁在场』的一眼表达。",
    backendAnalogy: "像连接池的摘要视图：不列出每条连接，只报活跃数与溢出数。",
    whenToUse: "文档协作者、评审人列表、会议参与者、任务指派。",
    pitfalls: "叠压顺序要稳定（按加入序）；+N 必须可点开看全量；头像要有边框分隔否则糊成一团；悬停展开别挡住点击。",
    anatomy: ["负 margin 叠压", "白色描边分隔", "+N 溢出计数", "悬停展开间距"],
    annotations: [
      { label: "悬停展开叠压", positionClass: "top-3 left-3" },
      { label: "+N 收掉溢出", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.stack img {
  margin-left: -10px;
  border: 2px solid #fff;
  border-radius: 50%;
}
.stack img:first-child { margin-left: 0; }`,
    prompts: {
      basic: "协作者头像堆叠：负 margin 叠压 + 2px 白描边，最多显示 5 个，其余收成 +N。",
      pro: "实现 Avatar Stack：按加入序叠压（负 margin 10px），2px 背景色描边分隔；上限 5 个 + 「+N」chip（可点开全量列表）；悬停间距展开 150ms；每个头像 alt/aria-label 报姓名；加载失败回退首字母色块；键盘可逐个聚焦。",
    },
  },
  {
    id: "context-menu",
    moduleId: "components",
    group: G_OVERLAY,
    enName: "Context Menu",
    cnName: "右键菜单",
    tag: "跟着光标落的菜单",
    colloquialAliases: ["右键菜单", "上下文菜单", "右击弹菜单", "context menu"],
    oneLiner: "右键在光标处落下一组『对当前对象』的操作：和 dropdown 不同，它属于位置与对象，不属于按钮。",
    backendAnalogy: "像 REST 的 OPTIONS：先问『这个资源能干什么』，再决定发哪个请求。",
    whenToUse: "文件管理、表格行操作、画布元素、代码编辑器。",
    pitfalls: "必须 preventDefault 原生菜单；位置要 clamp 进视口别溢出；Esc / 点外部关闭；触屏没有右键，操作要有可见入口兜底。",
    anatomy: ["contextmenu 事件定位", "视口内 clamp", "键盘可导航", "Esc / 点外部关闭"],
    annotations: [
      { label: "在区域里右键试试", positionClass: "top-3 left-3" },
      { label: "菜单属于对象与位置", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `el.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  openMenu({
    x: Math.min(e.clientX, innerWidth - menuW),
    y: Math.min(e.clientY, innerHeight - menuH),
  });
});`,
    prompts: {
      basic: "文件列表加右键菜单：contextmenu 定位、preventDefault 原生菜单、Esc 与点外部关闭。",
      pro: "实现 Context Menu：contextmenu 事件取光标坐标并 clamp 进视口；菜单 role=menu、方向键导航、Enter 执行、Esc 关闭后焦点归还触发元素；操作按当前对象动态生成；触屏提供长按或可见按钮兜底；菜单出现用 120ms 缩放淡入。",
    },
  },
  {
    id: "slider",
    moduleId: "components",
    group: G_FORM,
    enName: "Slider",
    cnName: "滑杆",
    tag: "拖着选数值",
    colloquialAliases: ["滑杆", "滑块", "range 滑条", "拖动选值"],
    oneLiner: "拖一个拇指在轨道上选数值：连续量用滑杆，精确值配输入框；双拇指选区间。",
    backendAnalogy: "像配置中心的灰度旋钮：0~100 连续可调，旁边再给一个精确数字输入兜底。",
    whenToUse: "音量 / 亮度、价格区间、 filters 阈值；选项离散且少改用 segmented。",
    pitfalls: "必须键盘可调（方向键）+ aria-valuenow；拇指热区 ≥24px；双值滑杆两拇指不能交叉；实时联动重计算要节流。",
    anatomy: ["轨道 + 已选填充", "拇指热区 ≥24px", "单值 / 双值区间", "键盘方向键可调"],
    annotations: [
      { label: "拖拇指或按方向键", positionClass: "top-3 left-3" },
      { label: "切双值选区间", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `input[type="range"] {
  accent-color: #0ea5e9;
}
/* 双值：两个 range 叠放，
   填充层 left=min% right=100-max% */`,
    prompts: {
      basic: "价格筛选用双值滑杆：两个拇指选 min~max，轨道填充区间，旁边显示数值。",
      pro: "实现 Slider：原生 range 打底（键盘方向键天然可用）+ aria-valuenow/min/max 与可读 label；拇指热区 ≥24px；双值两拇指不可交叉（clamp 互相约束）；数值气泡跟随拇指；联动查询节流 200ms；精确值配数字输入框兜底。",
    },
  },
  {
    "id": "card-anatomy",
    "moduleId": "components",
    "group": "卡片结构与内容",
    "enName": "Card Anatomy",
    "cnName": "卡片解剖",
    "tag": "标题 / 内容 / 操作",
    "colloquialAliases": [
      "卡片头部",
      "卡片内容区",
      "卡片底部",
      "卡片间距",
      "card anatomy"
    ],
    "oneLiner": "Header、body 和 footer 把一组相关信息组织成一个整体，标题定主次，内容可伸缩，主要操作位置稳定。",
    "backendAnalogy": "像一个组件的接口契约：标题说明用途，内容是 payload，页脚是可用操作。",
    "whenToUse": "可复用业务卡片、功能入口、设置项、文章摘要。",
    "pitfalls": "不要每层都加边框；只在需要时分割；可增长正文不能把操作挤出；嵌套按钮不能放在外层 button 里。",
    "anatomy": [
      "Header：标题与辅助信息",
      "Body：内容区与内边距",
      "Footer：操作与分割线",
      "等高时 footer 推到底"
    ],
    "annotations": [
      {
        "label": "开关标注查看结构",
        "positionClass": "top-3 left-3"
      },
      {
        "label": "保持操作区域稳定",
        "positionClass": "bottom-3 left-3"
      }
    ],
    "canvasBgClass": "bg-slate-50",
    "cssSnippet": ".card { display: flex; flex-direction: column; gap: 12px; padding: 16px; }\n.card__footer { margin-top: auto; }",
    "prompts": {
      "basic": "使用 Header / Body / Footer 结构，标准化 padding、gap、标题层级和底部操作。",
      "pro": "建立复用 Card 组件，header 支持 title/subtitle，body 自适应高度，footer margin-top:auto；使用 16px padding 和 12px gap token，操作不嵌套，支持键盘聚焦与响应式内容。"
    }
  },
  {
    "id": "metric-card",
    "moduleId": "components",
    "group": "卡片结构与内容",
    "enName": "Metric / KPI Card",
    "cnName": "指标卡片",
    "tag": "一个核心数字",
    "colloquialAliases": [
      "数字卡片",
      "KPI 卡片",
      "统计卡片",
      "看板指标",
      "stat card",
      "metric card"
    ],
    "oneLiner": "核心数字优先、标签给出含义和单位、趋势给出对比基准，扫一眼就能判断状态。",
    "backendAnalogy": "像一个指标接口的 DTO：value、unit、period 和 comparison 缺一不可。",
    "whenToUse": "业务大屏、运营概览、系统监控。",
    "pitfalls": "不要只用颜色表达涨跌；涨跌不是天然好坏；百分比要明示相对基准；不要在一张小卡中塞多个竞争指标。",
    "anatomy": [
      "指标名称",
      "等宽大数字 + 单位",
      "变化量 + 对比周期",
      "可选极简趋势线"
    ],
    "annotations": [
      {
        "label": "切换时间范围",
        "positionClass": "top-3 left-3"
      },
      {
        "label": "关注单位与对比周期",
        "positionClass": "bottom-3 left-3"
      }
    ],
    "canvasBgClass": "bg-slate-50",
    "cssSnippet": ".metric-value { font-variant-numeric: tabular-nums; font-size: 32px; font-weight: 650; }",
    "prompts": {
      "basic": "创建 KPI 卡片：标签、等宽大数字、单位、趋势及比较周期。",
      "pro": "实现 Metric Card：语义标题、数值和单位、明确环比 period；数字 tabular-nums，涨跌用符号+文字+颜色，不用颜色单独传达；趋势线辅助而不代替实际值，小屏仍能完整阅读。"
    }
  },
  {
    "id": "selectable-card",
    "moduleId": "components",
    "group": "卡片结构与内容",
    "enName": "Selectable Card",
    "cnName": "可选卡片",
    "tag": "整块成为选项",
    "colloquialAliases": [
      "选项卡片",
      "单选卡片",
      "选择套餐卡片",
      "radio card",
      "selectable tile"
    ],
    "oneLiner": "把单选或多选控件扩展成整张卡片，允许用标题和描述解释复杂选项，同时明确选中状态。",
    "backendAnalogy": "像有展示模型的 enum：可见 label、描述，底层仍是唯一选项值。",
    "whenToUse": "方案选择、套餐、模板、权限选项。",
    "pitfalls": "选择和导航要区分；选中不仅靠颜色，提供对勾或 radio；不要在选择卡里面嵌套链接按钮。",
    "anatomy": [
      "整卡点击区",
      "radio / check 状态",
      "明确可见焦点",
      "选中描边 + 图标"
    ],
    "annotations": [
      {
        "label": "点击选择方案",
        "positionClass": "top-3 left-3"
      },
      {
        "label": "Tab 和方向键也能选",
        "positionClass": "bottom-3 left-3"
      }
    ],
    "canvasBgClass": "bg-slate-50",
    "cssSnippet": ".option:has(input:checked) { border-color: var(--accent); background: var(--selected-surface); }\n.option:focus-within { outline: 2px solid var(--accent); }",
    "prompts": {
      "basic": "把多个方案做成可选卡片：整块点击，选中描边和 radio 指示，键盘可选。",
      "pro": "用原生 radio + label 包裹 Card，按组命名并提供可读 legend，保留键盘方向键和 focus-visible；已选态同时有描边、背景与圆形标记；不含嵌套交互，窄屏单列。"
    }
  },
  {
    "id": "media-card",
    "moduleId": "components",
    "group": "卡片结构与内容",
    "enName": "Media / Content Card",
    "cnName": "图文内容卡",
    "tag": "封面 + 摘要",
    "colloquialAliases": [
      "图文卡片",
      "文章卡片",
      "商品卡片",
      "封面卡片",
      "media card",
      "content card"
    ],
    "oneLiner": "用一张有统一比例的封面快速传达主题，再用标题、简短摘要与操作完成信息预览。",
    "backendAnalogy": "像一个索引页中对象的轻量投影：preview image、title、summary 和 link 指向完整记录。",
    "whenToUse": "文章、商品、作品集、知识库入口。",
    "pitfalls": "封面不要强行拉伸；裁切需要保留关键主体；标题截断要允许完整查看；图片是装饰时用空 alt。",
    "anatomy": [
      "稳定的封面宽高比",
      "object-fit: cover",
      "标题与辅助信息层级",
      "明确的操作或链接"
    ],
    "annotations": [
      {
        "label": "切换封面比例",
        "positionClass": "top-3 left-3"
      },
      {
        "label": "图片裁切不变形",
        "positionClass": "bottom-3 left-3"
      }
    ],
    "canvasBgClass": "bg-slate-50",
    "cssSnippet": ".cover { aspect-ratio: 16 / 9; overflow: hidden; }\n.cover img { width: 100%; height: 100%; object-fit: cover; }",
    "prompts": {
      "basic": "实现图文卡片：统一 16:9 封面、标题、摘要、明确查看入口。",
      "pro": "建立 Media Card，封面使用 aspect-ratio token 与 object-fit:cover，图片有合适 alt，标题优先可读、摘要限行但详情完整；固定比例避免布局跳动；网格在小屏自适应，无必要不整块套多个链接。"
    }
  },
  {
    "id": "ego-network",
    "demoSize": "wide",
    "moduleId": "components",
    "enName": "Ego Network / Node Inspector",
    "group": "网络图探索",
    "cnName": "一跳邻域与节点检查器",
    "tag": "点一个站，看它连着谁",
    "colloquialAliases": [
      "节点关系图",
      "选中节点看邻居",
      "一跳邻域",
      "节点详情",
      "ego network",
      "node inspector"
    ],
    "oneLiner": "点选站点，保留全图位置，只突出直接相连的站点与线路；下方检查器列出邻居。",
    "whenToUse": "排查某个服务的直接依赖，或查看人物、车站的局部联系。",
    "pitfalls": "一跳邻居不等于所有可达节点。不要在选中时重新布局，也不要把变淡的节点删掉。",
    "anatomy": [
      "固定布局",
      "选中节点双圈",
      "一跳边高亮",
      "邻居清单"
    ],
    "annotations": [
      {
        "label": "点站点查看邻居",
        "positionClass": "top-2 left-3"
      }
    ],
    "prompts": {
      "basic": "做一张一跳邻域图：点选节点突出直接邻居，下方列出名字。",
      "pro": "在固定坐标上渲染节点与无向边。点击或键盘激活节点后根据真实边计算一跳邻居，保留其余节点作背景，用双圈标出焦点并同步更新可读的邻居清单。"
    },
    "canvasBgClass": "bg-slate-50",
    "cssSnippet": ".node[aria-pressed=true] circle { stroke-width: 3; }\n.edge[data-incident=false] { stroke: #d5dbe1; }"
  },
  {
    "id": "clustered-network",
    "demoSize": "wide",
    "moduleId": "components",
    "enName": "Clustered Graph",
    "group": "网络图探索",
    "cnName": "可折叠分组图",
    "tag": "从车站退到行政区",
    "colloquialAliases": [
      "按组折叠节点",
      "聚合关系图",
      "超级节点",
      "簇图",
      "聚类图"
    ],
    "oneLiner": "把同区车站折叠成一个组节点；组间仍相连，连线上的数字表示合并了多少条跨区线路。",
    "whenToUse": "先看大图的分区和跨区联系，再展开查看组内有哪些成员。",
    "pitfalls": "组间连线数不包含组内边。务必解释分组依据，避免把手工分类说成算法发现的社群。",
    "anatomy": [
      "组节点与成员数",
      "跨组边计数",
      "展开与收起",
      "固定分组依据"
    ],
    "annotations": [
      {
        "label": "展开组内车站",
        "positionClass": "top-2 left-3"
      }
    ],
    "prompts": {
      "basic": "给网络图增加按行政区折叠与展开，保留跨组边和真实连线数量。",
      "pro": "按明确的成员分组生成组节点；只聚合跨组边，在线上标注数量。展开时显示原始节点与所有边，用同一组颜色和标签维持位置感，保留键盘可达的切换控件。"
    },
    "canvasBgClass": "bg-slate-50",
    "cssSnippet": ".group-node { fill: white; stroke-width: 3; }\n.bundled-link { stroke-width: 3.5; }"
  },
  {
    "id": "graph-minimap",
    "demoSize": "showcase",
    "moduleId": "components",
    "enName": "Graph Minimap",
    "group": "网络图探索",
    "cnName": "图导航缩略图",
    "tag": "放大局部，不丢方向",
    "colloquialAliases": [
      "图缩略导航",
      "全局与局部",
      "视口框",
      "小地图",
      "网络鸟瞰"
    ],
    "oneLiner": "主视图放大局部，缩略图始终显示整个网络；切换地区时，缩略图上的框随视窗移动。",
    "whenToUse": "节点很多、必须放大读标签，却又需要知道当前区域在全图中的位置。",
    "pitfalls": "缩略图不是第二张独立布局。两者必须共享坐标；视口框要反映实际可见范围，而非装饰。",
    "anatomy": [
      "固定全局坐标",
      "局部视窗",
      "全图缩略图",
      "同步视口框"
    ],
    "annotations": [
      {
        "label": "切换地区移动视窗",
        "positionClass": "top-2 left-3"
      }
    ],
    "prompts": {
      "basic": "做网络图的全局与局部视图，切换地区时同步移动缩略图视口框。",
      "pro": "复用同一组节点坐标和边渲染两张 SVG。主图使用由相机状态定义的 viewBox，缩略图使用全图 viewBox 并绘制相机矩形。提供键盘可操作的分区导航，窄屏也保留可读标签。"
    },
    "canvasBgClass": "bg-slate-50",
    "cssSnippet": ".main-view { aspect-ratio: 5 / 2; }\n.viewport-frame { fill: #06b6d41c; stroke: #0e7490; }"
  },
];
