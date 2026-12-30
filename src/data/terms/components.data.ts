import type { GlossaryTerm } from "../../types/glossary";

const G_OVERLAY = "浮层与弹窗";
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
      pro: "实现 Segmented Control：容器灰底胶囊 + 选中指示条水平移动 200ms ease-out，保持高度稳定，减少动效时直接切换；aria-pressed 标注；选项 2~5 个超出转下拉；键盘左右切换；与 Tabs 的职责区分：它只切换参数/局部视图，不承担页面导航。",
    },
  },
  {
    id: "split-button",
    moduleId: "components",
    group: G_FORM,
    enName: "Split Button",
    cnName: "分裂按钮",
    tag: "主操作与更多操作",
    colloquialAliases: ["拆分按钮", "分割按钮", "组合按钮", "新建加下拉箭头", "一个按钮左边直接执行右边展开菜单"],
    oneLiner: "两个紧挨的独立按钮：左侧直接执行最常用操作，右侧箭头展开相关替代操作。不是单选分段控件，也不是整个按钮只负责打开菜单。",
    backendAnalogy: "默认命令与可选创建策略：主入口直接调用默认动作，菜单分支分别调用其他方法。",
    whenToUse: "新建、发送、导出等有明确默认操作，又存在少量同类替代方式的场景。",
    pitfalls: "不要把两个点击区域合并成一个；菜单不要放无关操作；没有明确默认操作时用普通菜单按钮；移动端保留至少 44px 点击区域。",
    anatomy: ["主按钮直接执行", "右侧独立箭头 + 分隔线", "锚定命令菜单", "键盘导航与关闭"],
    annotations: [
      { label: "左侧直接新建，右侧展开", positionClass: "top-3 left-3" },
      { label: "执行结果仅为模拟", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `.split-button { display: inline-flex; border-radius: 8px; }
.split-button > button { min-height: 44px; }
.split-button > button + button {
  min-width: 44px;
  border-left: 1px solid rgb(255 255 255 / .3);
}`,
    prompts: {
      basic: "实现分裂按钮 Split Button：左侧新建直接执行，右侧独立下拉箭头展开从会话新建、从模板创建，点击外部关闭。",
      pro: "实现 Split Button：主操作与菜单触发器是两个独立 button，共用圆角和背景，中间细分隔线；触发区至少 44px；右侧 aria-haspopup=menu、aria-expanded；菜单项支持上下键、Home/End、Enter/Space、Esc 关闭并归还焦点；点击外部或移走焦点关闭；150ms 淡入位移、尊重 reduced-motion；每个菜单项直接执行独立动作，不改变默认操作。",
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
    "id": "card-surface-variants",
    moduleId: "components",
    group: "卡片结构与内容",
    "enName": "Card Surface Variants",
    "cnName": "卡片表面变体",
    "tag": "描边 / 填充 / 悬浮",
    "colloquialAliases": [
      "描边卡片",
      "无边框卡片",
      "阴影卡片",
      "outline card",
      "elevated card"
    ],
    "oneLiner": "同样的信息和结构，可以通过描边、浅色填充或投影建立不同层级；表面风格决定信息是否浮在背景上。",
    "backendAnalogy": "像同一个 DTO 的不同展示视图：数据没变，呈现层决定分组和层级。",
    "whenToUse": "工具列表、首页入口、仪表盘；根据页面密度选择表面类型。",
    "pitfalls": "同一列表不要混用多套阴影与圆角；非交互卡片不要假装可点击。",
    "anatomy": [
      "Outlined：1px 描边",
      "Filled：低对比背景",
      "Elevated：轻柔阴影",
      "统一圆角与内边距"
    ],
    "annotations": [
      {
        "label": "切换不同表面",
        "positionClass": "top-3 left-3"
      },
      {
        "label": "保持内容与间距不变",
        "positionClass": "bottom-3 left-3"
      }
    ],
    "canvasBgClass": "bg-slate-50",
    "cssSnippet": ".card { border-radius: 16px; padding: 16px; }\n.outlined { border: 1px solid var(--card-border); }\n.filled { background: var(--card-fill); }\n.elevated { box-shadow: var(--card-shadow); }",
    "prompts": {
      "basic": "为同一张卡片设计 outlined、filled、elevated 三种表面，统一圆角与内边距。",
      "pro": "建立 Card tokens：radius 16px、padding 16/24px、border 1px、surface 与 elevation 语义变量；描边用于密集列表，填充用于低层级分组，阴影只用于强调；维持 AA 对比度，不可点击表面无 hover 提示。"
    }
  },
];
