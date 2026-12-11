import type { GlossaryTerm } from "../../types/glossary";

const G_STATE = "组件交互状态机";
const G_PHYSICS = "动效物理与加载美学";
const G_SHOW = "入场与叙事动效";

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

  {
    id: "stagger-reveal",
    moduleId: "motion",
    group: G_SHOW,
    enName: "Stagger Reveal",
    cnName: "交错入场",
    tag: "排队进场",
    colloquialAliases: ["交错入场", "依次浮现", "瀑布式出现", "列表逐个弹出"],
    oneLiner: "一组元素不一起蹦出来，而是按 40~80ms 的间隔依次上浮淡入，视线被自然引导着扫完整组。",
    backendAnalogy: "像消息队列逐条消费：同一批消息按序出场，每一条都被看见，而不是一拥而上。",
    whenToUse: "首屏特性列表、搜索结果、仪表盘卡片组；配合进入视口触发（whileInView）。",
    pitfalls: "间隔超过 120ms 就显得拖沓；元素超过 10 个只给前几个做 stagger；必须尊重 prefers-reduced-motion。",
    anatomy: ["每项延迟 i × 60ms", "位移 12~24px + 淡入", "只播一次（once: true）", "reduced-motion 直接呈现"],
    annotations: [
      { label: "每项间隔 60ms", positionClass: "top-3 left-3" },
      { label: "点重播感受节奏", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `/* motion/react */
const list = {
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};
/* 纯 CSS: animation-delay: calc(var(--i) * 60ms) */`,
    prompts: {
      basic: "给特性列表加交错入场：每项上浮 16px + 淡入，间隔 60ms，进入视口触发一次。",
      pro: "实现 Stagger Reveal：motion 的 staggerChildren: 0.06，子项 opacity 0→1 + y 16→0（240ms ease-out）；whileInView 且 once: true；超过 10 项只 stagger 前 8 项其余直接呈现；prefers-reduced-motion 时跳过位移只保留淡入；间隔可调但默认不超过 80ms。",
    },
  },
  {
    id: "count-up",
    moduleId: "motion",
    group: G_SHOW,
    enName: "Count-Up",
    cnName: "数字滚动",
    tag: "里程表动画",
    colloquialAliases: ["数字滚动", "计数器动画", "数字翻牌", "里程表效果"],
    oneLiner: "关键指标从 0 滚到目标值，800~1500ms 内完成，让『大数字』的存在感翻倍。",
    backendAnalogy: "像压测报告最后汇总那一下：过程数据早就有了，滚动只是把结论『演』给你看。",
    whenToUse: "官网统计区（用户数 / uptime）、仪表盘 KPI 首次加载；进入视口再开始。",
    pitfalls: "必须 tabular-nums 否则宽度抖动；别超过 2s；频繁刷新的实时数字不要滚动；reduced-motion 直接显示终值。",
    anatomy: ["easeOut 缓动（先快后慢）", "tabular-nums 等宽数字", "进入视口触发一次", "千分位格式化保留"],
    annotations: [
      { label: "easeOut：先快后慢", positionClass: "top-3 left-3" },
      { label: "等宽数字防抖动", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `const easeOut = (t) => 1 - Math.pow(1 - t, 3);
function tick(now) {
  const p = Math.min((now - start) / 1200, 1);
  el.textContent = fmt(target * easeOut(p));
  if (p < 1) requestAnimationFrame(tick);
}
/* 数字容器: font-variant-numeric: tabular-nums */`,
    prompts: {
      basic: "给统计区加数字滚动：从 0 滚到目标值，1200ms easeOut，tabular-nums 等宽数字，进入视口触发一次。",
      pro: "实现 Count-Up：rAF 驱动 easeOutCubic，时长 1200ms；Intl.NumberFormat 保留千分位与小数位；font-variant-numeric: tabular-nums 防宽度抖动；IntersectionObserver 进入视口触发且只播一次；实时刷新的数字不滚动；prefers-reduced-motion 直接渲染终值。",
    },
  },
  {
    id: "marquee",
    moduleId: "motion",
    group: G_SHOW,
    enName: "Marquee",
    cnName: "跑马灯",
    tag: "无限滚动展示带",
    colloquialAliases: ["跑马灯", "滚动 logo 墙", "无缝轮播带", "走马灯"],
    oneLiner: "一排 logo 或标签匀速横移、首尾无缝衔接：内容复制两份 + translateX(-50%) 循环即可。",
    backendAnalogy: "像环形缓冲区：写指针追着读指针跑，队列永远不空也不溢出。",
    whenToUse: "官网『客户都在用』logo 墙、技术栈标签带；纯装饰位，别放需要点击的内容。",
    pitfalls: "必须 hover 暂停（WCAG 2.2.2）；内容复制两份才无缝；30~60s 一圈，太快像弹窗广告；reduced-motion 停下。",
    anatomy: ["内容 ×2 份拼接", "translateX(0 → -50%) 线性循环", "hover 暂停", "两端渐隐遮罩"],
    annotations: [
      { label: "内容 ×2 才无缝", positionClass: "top-3 left-3" },
      { label: "悬停即暂停", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 32s linear infinite;
}
.marquee:hover .marquee-track {
  animation-play-state: paused;
}
@keyframes marquee {
  to { transform: translateX(-50%); }
}`,
    prompts: {
      basic: "做一条客户 logo 跑马灯：内容复制两份，translateX(0→-50%) 32s 线性循环，hover 暂停，两端渐隐。",
      pro: "实现 Marquee logo 墙：轨道 width: max-content，内容 ×2 份（第二份 aria-hidden），translateX(-50%) 32s linear infinite；hover 与 focus-within 暂停；两端 mask-image 渐隐 32px；prefers-reduced-motion 静止并允许横向滚动；纯装饰不放可点内容。",
    },
  },
  {
    id: "view-transitions",
    moduleId: "motion",
    group: G_SHOW,
    enName: "View Transitions",
    cnName: "视图过渡",
    tag: "共享元素变形",
    colloquialAliases: ["视图过渡", "共享元素动画", "页面切换变形", "列表到详情动画"],
    oneLiner: "列表里的卡片『长成』详情页的主角：同一元素在两个视图间平滑变形，而不是硬切。",
    backendAnalogy: "像物化视图切换：底层是同一份数据，投影方式变了，用户看到连续变换而非重建。",
    whenToUse: "列表 → 详情、缩略图 → 大图、Tab 内容切换；motion 的 layoutId 或原生 View Transitions API。",
    pitfalls: "共享元素 layoutId 必须全局唯一；变形期间禁止布局抖动；低端机与 reduced-motion 降级为淡入淡出。",
    anatomy: ["同一 layoutId 跨视图", "位置 / 尺寸自动补间", "其余内容淡入淡出", "可中断可回退"],
    annotations: [
      { label: "点卡片看它『长成』详情", positionClass: "top-3 left-3" },
      { label: "layoutId 共享元素", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `/* motion/react：两个视图共享 layoutId */
<motion.div layoutId="card-1" />   // 列表里
<motion.div layoutId="card-1" />   // 详情里
/* 原生 API */
document.startViewTransition(() => renderDetail());`,
    prompts: {
      basic: "给列表到详情加共享元素过渡：motion 的 layoutId 让卡片平滑变形为详情主视觉，其余内容淡入。",
      pro: "实现 View Transitions：列表卡与详情主视觉共享唯一 layoutId（spring stiffness 300 damping 30）；其余内容 AnimatePresence 淡入淡出 150ms；返回时原路变形回列表；变形期间锁定滚动；prefers-reduced-motion 降级为交叉淡入；原生场景可用 document.startViewTransition。",
    },
  },

  {
    id: "text-scramble",
    moduleId: "motion",
    group: G_SHOW,
    enName: "Text Scramble",
    cnName: "文字乱码解码",
    tag: "黑客帝国式落定",
    colloquialAliases: ["文字乱码", "解码动画", "字符翻滚", "黑客文字"],
    oneLiner: "字符先乱码翻滚再逐位落定成真实文案，像终端解码：AI / 安全产品的『算力感』开场。",
    backendAnalogy: "像流式响应逐块到达：先给你噪声般的 chunk，语义随校验逐位确认。",
    whenToUse: "hero 标题开场、模式切换、数据刷新提示；一次 600~1200ms。",
    pitfalls: "只播一次别循环；屏幕阅读器要读最终文本（aria-live 或隐藏真文）；reduced-motion 直接显示；乱码字符集别含易混淆字。",
    anatomy: ["随机字符池翻滚", "逐位锁定落定", "600~1200ms 一次", "真文对读屏可见"],
    annotations: [
      { label: "点重播看解码", positionClass: "top-3 left-3" },
      { label: "逐位锁定，不是整段闪", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-[#0d1220]",
    cssSnippet: `/* 每帧：未锁定位置随机字符，
   锁定进度 i 随时间推进 */
frame.textContent = target
  .split("")
  .map((ch, i) =>
    i < locked ? ch : POOL[rand()]
  ).join("");`,
    prompts: {
      basic: "hero 标题加文字解码动画：乱码字符逐位落定成标题，900ms 播一次。",
      pro: "实现 Text Scramble：rAF 驱动，锁定进度 easeOut 推进，未锁定位置从字符池随机；总时长 900ms 只播一次；真实文本放 sr-only 供读屏；prefers-reduced-motion 直接渲染终值；字符池用 !<>-_/[]{}=+*^?# 避免易混淆字；重播按钮可再触发。",
    },
  },
  {
    id: "swipe-actions",
    moduleId: "motion",
    group: G_STATE,
    enName: "Swipe Actions",
    cnName: "滑动操作",
    tag: "左滑露出按钮",
    colloquialAliases: ["滑动操作", "左滑删除", "侧滑菜单", "swipe to delete"],
    oneLiner: "列表行左滑露出『置顶 / 删除』：高频操作藏在手势里，界面保持干净，但要有可见兜底。",
    backendAnalogy: "像快捷键：熟练者走手势快路径，新手走菜单慢路径，两条路到同一个 handler。",
    whenToUse: "移动端邮件 / 消息 / 待办列表；桌面端用 hover 按钮或右键兜底。",
    pitfalls: "滑动阈值明确（>40% 宽才展开）；删除要可撤销；与纵向滚动冲突时先判方向；键盘 / 读屏用户必须有等价按钮。",
    anatomy: ["横向 drag 跟手", "阈值吸附展开", "操作色语义化", "删除可撤销"],
    annotations: [
      { label: "按住行往左拖", positionClass: "top-3 left-3" },
      { label: "过阈值吸附展开", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `<motion.div
  drag="x"
  dragConstraints={{ left: -120, right: 0 }}
  dragElastic={0.1}
  onDragEnd={(_, info) =>
    snap(info.offset.x < -60 ? -120 : 0)
  }
/>`,
    prompts: {
      basic: "待办列表行左滑露出置顶 / 删除：drag 跟手，过 60px 阈值吸附展开。",
      pro: "实现 Swipe Actions：motion drag=x 跟手（elastic 0.1），onDragEnd 按位移/速度吸附 0 或 -120px；操作色语义化（置顶品牌色、删除红）；删除走乐观更新 + 5s 可撤销 toast；方向锁：横向意图明确后才接管手势；每行提供键盘可达的等价操作菜单。",
    },
  },
];
