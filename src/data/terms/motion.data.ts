import type { GlossaryTerm } from "../../types/glossary";

const G_STATE = "组件交互状态机";
const G_PHYSICS = "动效物理与加载美学";

/** 模块 05 · 微交互与状态反馈（渐近式分组：先状态机，后动效物理） */
export const MOTION_TERMS: GlossaryTerm[] = [
  {
    id: "interactive-states",
    moduleId: "motion",
    group: G_STATE,
    enName: "Interactive States",
    cnName: "交互四态",
    tag: "Hover / Active / Focus / Disabled",
    colloquialAliases: ["悬停状态", "按下效果", "聚焦环", "禁用态", "鼠标放上去变色按下去缩小"],
    oneLiner:
      "后端看状态机，前端按钮同样有状态机：鼠标放上去变色、按下去缩小、禁用变灰——四个状态一次说清，AI 才不会漏。",
    backendAnalogy:
      "一个接口的 4 个返回分支：200/处理中/待授权/503，状态机齐全才算健壮。",
    whenToUse: "所有可交互元素；写 Prompt 时点名四态，输出质量立涨。",
    pitfalls:
      "只写 hover 不写 active/focus 是新手标配翻车点；focus-visible 别全局禁用。",
    anatomy: ["hover：轻浮 + 阴影", "active：压暗/缩放（active:scale-95）", "focus-visible：2px 环", "disabled：降透明 + cursor-not-allowed"],
    annotations: [
      { label: "四态并列演示", positionClass: "top-3 left-3" },
      { label: "键盘 Tab 看 focus", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.btn:hover  { transform: translateY(-1px); }
.btn:active { transform: scale(.97); }
.btn:focus-visible {
  outline: 2px solid #0ea5e9;
  outline-offset: 2px;
}
.btn:disabled { opacity: .45; cursor: not-allowed; }`,
    prompts: {
      basic:
        "按钮要有完整四态：hover 上浮、active 按压、focus-visible 蓝色外环、disabled 半透明。",
      pro: "为所有交互元素建立状态规范：hover translateY(-1px)+shadow 过渡 150ms；active scale(.97)；focus-visible 用 2px 主色 outline + 2px offset；disabled opacity .45 + cursor not-allowed + 移除阴影；暗色模式 focus 环换亮色；全部状态写进设计 token。",
    },
  },
  {
    id: "focus-ring",
    moduleId: "motion",
    group: G_STATE,
    enName: "Focus Ring",
    cnName: "键盘聚焦轮廓环",
    tag: "无障碍的可见光标",
    colloquialAliases: ["聚焦环", "外圈蓝框", "按Tab键时的高亮框", "focus-visible", "焦点轮廓"],
    oneLiner:
      "按 Tab 键或点击输入框时外圈那层高亮蓝框——无障碍与键盘操作的核心提示，既美观又能明确当前光标落在哪。",
    backendAnalogy:
      "像终端里的光标：没有它，你就不知道下一个字符会落在哪；focus ring 就是界面里的光标位置指示。",
    whenToUse: "所有可交互元素；键盘导航密集的工具型产品尤其重要。",
    pitfalls:
      "别用 outline:none 把它全局干掉（键盘用户直接迷路）；鼠标点击不想出环用 :focus-visible 而不是 :focus（Tailwind 常用 focus-visible:ring-2）。",
    anatomy: ["focus-visible 才触发（鼠标点击不出）", "2px 主色环 + 2px offset", "形状随元素圆角", "暗色模式换亮色环"],
    annotations: [
      { label: "点按钮或按 Tab", positionClass: "top-3 left-3" },
      { label: "轮播聚焦看环", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.btn:focus-visible {
  outline: 2px solid #0ea5e9;
  outline-offset: 2px;
}
/* 鼠标点击不触发，键盘 Tab 才触发 */`,
    prompts: {
      basic:
        "给按钮和输入框加 focus-visible 聚焦环：2px 天蓝色 outline + 2px offset。",
      pro: "实现 Focus Ring 规范：统一 focus-visible:outline-2 outline-offset-2 主色 token；圆角元素环随形状；暗色模式换亮色环；禁止全局 outline:none；输入框聚焦时 label 同步变色；Tab 顺序符合 DOM 顺序。",
    },
  },
  {
    id: "optimistic-ui",
    moduleId: "motion",
    group: G_STATE,
    enName: "Optimistic UI",
    cnName: "乐观更新",
    tag: "不等接口先变UI",
    colloquialAliases: ["乐观更新", "先改后撤", "点赞秒变", "不等接口返回"],
    oneLiner:
      "点赞/收藏/改状态时，UI 不等接口返回就先变成成功态（给用户零延迟错觉），万一后端报错再静默回滚并弹 Toast。",
    backendAnalogy:
      "先写缓存再落库：读请求立即看到新值，写失败时回滚缓存——CAP 里选了可用性，一致性靠补偿。",
    whenToUse: "点赞、收藏、关注、简单状态翻转等高频低风险操作；删除/支付等高风险操作别用。",
    pitfalls:
      "回滚要带明确反馈（Toast 说明原因）；操作期间禁重复点击；列表数据要能按 id 精确回滚；接口有幂等要求时先防抖。",
    anatomy: ["点击即成功态（<16ms）", "请求失败静默回滚", "回滚配 Toast 说明", "成功则静默确认"],
    annotations: [
      { label: "点按钮立即 +1", positionClass: "top-3 left-3" },
      { label: "失败自动回滚", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `// 乐观更新三步
setCount((c) => c + 1);        // 1. 立即变更
const ok = await api();        // 2. 发请求
if (!ok) setCount((c) => c - 1); // 3. 失败回滚 + Toast`,
    prompts: {
      basic:
        "点赞按钮点击立即 +1 变红，800ms 后模拟接口失败则回滚并弹错误 Toast。",
      pro: "实现乐观更新：点击立即变更 UI（spring 反馈），请求期间禁重复点击；成功静默确认，失败 800ms 后按 id 精确回滚 + 错误 Toast（含原因）；提供 成功/失败 两种模拟路径；高风险操作（删除/支付）不走乐观更新。",
    },
  },
  {
    id: "skeleton-shimmer",
    moduleId: "motion",
    group: G_PHYSICS,
    enName: "Skeleton Shimmer",
    cnName: "扫光加载",
    tag: "骨架屏的高光扫过",
    colloquialAliases: ["扫光效果", "流光", "骨架屏上从左到右闪过去的那道高光", "shimmer动画"],
    oneLiner:
      "比单纯的呼吸闪烁（animate-pulse）更显高级的流光动画：一道柔和高光周期性扫过骨架占位，暗示『数据正在高速拉取中』。",
    backendAnalogy:
      "进度日志里的旋转光标 |/-\\：信息量为零，但明确表达『没挂』。",
    whenToUse: "所有 skeleton 占位、图片懒加载占位。",
    pitfalls: "扫光别太亮（白色 60% 足矣）；列表很长时只在可视区动画。",
    anatomy: ["灰底 + 透明→白→透明光带", "1.4~1.8s 循环", "translateX 实现", "reduced-motion 降级"],
    annotations: [
      { label: "光带周期扫过", positionClass: "top-3 left-3" },
      { label: "可点击重播", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.shimmer { position: relative; overflow: hidden; background: #e9edf3; }
.shimmer::after {
  content: "";
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(90deg, transparent, rgb(255 255 255 / .6), transparent);
  animation: shimmer 1.6s infinite;
}
@keyframes shimmer { to { transform: translateX(100%); } }`,
    prompts: {
      basic:
        "骨架屏加 shimmer 扫光：1.6s 循环的白色高光从左到右扫过占位块。",
      pro: "实现 shimmer 扫光：::after 光带 translateX(-100%→100%) 1.6s infinite；光带颜色 rgb(255 255 255/.6)；prefers-reduced-motion 时替换为 2s 呼吸透明度；长列表用 content-visibility 限制动画范围；提供重播按钮（演示用）。",
    },
  },
  {
    id: "spring-physics",
    moduleId: "motion",
    group: G_PHYSICS,
    enName: "Easing & Spring Physics",
    cnName: "缓动曲线与弹簧阻尼",
    tag: "别匀速，要Q弹",
    colloquialAliases: ["弹簧动画", "回弹", "阻尼动效", "别匀速直线僵硬移动", "带点Q弹的缓动"],
    oneLiner:
      "现实世界没有瞬间匀速移动的物体：ease-out（快进慢出）适合元素入场；Spring（弹簧动效）带轻微回弹感，适合弹窗和开关。",
    backendAnalogy:
      "带超调的 PID 控制器：P 冲过去、D 拉回来，而不是匀速逼近目标。",
    whenToUse: "拖拽释放、开关、抽屉、点赞心跳等需要『手感』的场合。",
    pitfalls:
      "全站乱用弹簧会晕；轻量反馈用 stiffness 300~400，大位移用 200 左右。",
    anatomy: ["stiffness 刚度", "damping 阻尼", "可带轻微 overshoot", "运动曲线不平直"],
    annotations: [
      { label: "点击观察回弹", positionClass: "top-3 left-3" },
      { label: "对比 linear 匀速", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `// motion (framer motion API)
animate(x, 240, {
  type: "spring",
  stiffness: 320,
  damping: 14,
});`,
    prompts: {
      basic:
        "开关滑块用弹簧动效：type spring，stiffness 320，damping 14，带轻微回弹。",
      pro: "统一缓动与弹簧规范：小控件 stiffness 380/damping 26（几乎无过冲）、大面板 stiffness 260/damping 20（轻微过冲）；入场用 ease-out；用 motion 库实现并封装 <Spring/> 组件；提供与 linear/ease 曲线的对比演示；数据表格展开等高频操作保持 150ms ease 不用弹簧。",
    },
  },
  {
    id: "micro-interaction",
    moduleId: "motion",
    group: G_PHYSICS,
    enName: "Micro-interaction",
    cnName: "微交互反馈",
    tag: "即时的情感化小动画",
    colloquialAliases: ["点复制图标变成小绿勾", "点赞炸出小星星", "微动效", "情感化反馈"],
    oneLiner:
      "用户触发微小动作后的即时情感化反馈：点复制图标变成小绿勾、点赞炸出小星星——用 200ms 的动画确认『操作收到了』。",
    backendAnalogy:
      "HTTP 201 的界面版：不只告诉你成功，还用一点仪式感让你确定刚才那一下真的生效了。",
    whenToUse: "复制、点赞、收藏、提交成功等高频小操作；让界面有『回应你』的生命感。",
    pitfalls:
      "高频操作别上重动画（200ms 内完成）；一次只给一个反馈焦点；失败反馈要有挽回路径（撤销）。",
    anatomy: ["触发即响应（<100ms）", "图标形变或粒子爆开", "200ms 内完成", "成功/失败双态"],
    annotations: [
      { label: "点复制 / 点赞试试", positionClass: "top-3 left-3" },
      { label: "200ms 情感化反馈", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `/* 图标形变 + spring 缩放 */
.icon-swap { animation: pop .2s cubic-bezier(.34, 1.56, .64, 1); }
@keyframes pop {
  from { transform: scale(.5); }
  to   { transform: scale(1); }
}`,
    prompts: {
      basic:
        "复制按钮点击后图标从 Copy 形变成绿色 Check，带 spring 缩放反馈。",
      pro: "实现微交互组件：复制按钮点击后图标交叉淡入形变为绿勾（200ms spring scale .5→1）并 1.5s 后还原；点赞按钮触发爱心 scale 弹跳 + 6 颗粒子向外炸开（motion 手动编排）；尊重 prefers-reduced-motion 降级为纯状态切换；所有反馈不阻塞重复点击。",
    },
  },
  {
    id: "scroll-snap",
    moduleId: "motion",
    group: G_PHYSICS,
    enName: "Scroll Snap",
    cnName: "滚动吸附",
    tag: "翻页式滚动",
    colloquialAliases: ["滚动吸附", "轮播翻页", "横向滑动卡片时自动对齐停在中间", "snap滚动"],
    oneLiner:
      "纯 CSS 就能实现类似手机相册/轮播图的丝滑磁吸对齐（snap-x snap-mandatory）：横向滑动卡片松手自动对齐停稳，无需写复杂 JS。",
    backendAnalogy:
      "分页查询的 LIMIT 对齐：无论你在哪一页停下，返回的永远是整页边界。",
    whenToUse: "横向卡片轮播、全屏章节页、图片浏览器。",
    pitfalls:
      "mandatory 在长内容上会『抢滚轮』，常用 proximity；必须保留原生滚动手感别做成假轮播。",
    anatomy: ["scroll-snap-type: x mandatory", "子项 scroll-snap-align: start", "配隐藏滚动条", "加 scroll-padding 修正"],
    annotations: [
      { label: "横向拖动试试", positionClass: "top-3 left-3" },
      { label: "松手自动吸附", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.rail {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.rail > * {
  scroll-snap-align: center;
  flex: 0 0 80%;
}`,
    prompts: {
      basic:
        "横向卡片列表加 scroll snap：x mandatory 吸附，每张卡居中对齐，隐藏滚动条。",
      pro: "实现吸附轮播：scroll-snap-type: x mandatory（移动端 proximity 防抢手势）；卡片 flex 0 0 82% + snap-align center；隐藏滚动条并配进度圆点（scroll 事件同步）；支持键盘方向键翻卡；边缘卡片渐隐（mask-image）。",
    },
  },
  {
    id: "parallax",
    moduleId: "motion",
    group: G_PHYSICS,
    enName: "Parallax",
    cnName: "视差滚动",
    tag: "多层差速滚动",
    colloquialAliases: ["视差效果", "滚动视差", "背景差速", "3D纵深", "景深滚动"],
    oneLiner:
      "背景与前景以不同速度滚动/移动，营造 2.5D 纵深——页面立刻有了空间感。",
    backendAnalogy:
      "CDN 边缘节点与源站的同步延迟：离你越近的层动得越快。",
    whenToUse: "首屏插画、长页叙事、游戏化页面。",
    pitfalls:
      "移动端大范围视差费电又晕，默认关闭；位移幅度别超层高的 20%。",
    anatomy: ["至少两层不同速率", "背景 0.3x / 前景 1x", "鼠标视差 ±8~10px", "尊重 reduced-motion"],
    annotations: [
      { label: "移动鼠标看差速", positionClass: "top-3 left-3" },
      { label: "三层不同速率", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-[#0b1220]",
    cssSnippet: `// 鼠标视差：各层按系数响应
const x = useMotionValue(0);
const bgX = useTransform(x, (v) => v * 0.25);
const fgX = useTransform(x, (v) => v * 1);`,
    prompts: {
      basic:
        "首屏插画做鼠标视差：前景随鼠标 1:1 移动，背景 0.3 倍速，营造纵深。",
      pro: "实现视差层组：3 层（远/中/近）速率 0.25/0.55/1，鼠标移动用 motion values + spring 平滑（stiffness 60）；滚动视差用 IntersectionObserver + transform；移动端与 reduced-motion 下降级为静态；位移上限 ±10px 防晕。",
    },
  },
  {
    id: "streaming-typewriter",
    moduleId: "motion",
    group: G_PHYSICS,
    enName: "Streaming Output",
    cnName: "流式输出",
    tag: "AI 回答逐字出现",
    colloquialAliases: ["流式输出", "打字机效果", "逐字出现", "AI生成动画"],
    oneLiner:
      "AI 回答不要等 2 秒整段闪现：逐字流式输出 + 末尾闪烁光标 + 随时可停的生成按钮，等待感直接砍半。",
    backendAnalogy:
      "SSE / chunked transfer：不等完整响应，按 chunk 到达即渲染——TTFB 之后用户立刻有内容可读。",
    whenToUse: "一切 AI 生成场景：对话回复、代码补全、长文摘要。",
    pitfalls:
      "流式别卡顿（按 chunk 而非逐字符定时）；代码块中途要保持 Markdown 结构；停止生成要中断请求而不只是停动画。",
    anatomy: ["逐 chunk 渲染", "末尾光标脉动", "随时停止生成", "完成后光标消失"],
    annotations: [
      { label: "切换 整段/流式", positionClass: "top-3 left-3" },
      { label: "流式可中途停止", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `// SSE chunk 渲染
for await (const chunk of stream) {
  setText((prev) => prev + chunk); // 逐 chunk 追加
}
.cursor { animation: blink 1s steps(2) infinite; }`,
    prompts: {
      basic:
        "AI 回答改为流式输出：逐字出现 + 末尾闪烁光标，提供停止生成按钮。",
      pro: "实现流式输出对比演示：整段模式（loading 2s 后一次性渲染）vs 流式模式（chunk 追加 + 末尾光标 steps 闪烁）；停止按钮中断流并保留已生成部分；完成后光标消失；按 SSE chunk 模拟而非逐字符定时；reduced-motion 退化为分段淡入。",
    },
  },
];
