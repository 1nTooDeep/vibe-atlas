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
      pro: "实现 Focus Ring 规范：统一 focus-visible:outline-2 outline-offset-2 主色 token；圆角元素环随形状；暗色模式换亮色环；禁止全局 outline:none；输入框聚焦时 label 同步变色；Tab 顺序符合 DOM 顺序；演示按钮调用真实 focus()、明确显示聚焦环。",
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
      pro: "实现 shimmer 扫光：::after 光带 translateX(-100%→100%) 1.6s infinite；光带颜色 rgb(255 255 255/.6)；prefers-reduced-motion 时关闭扫光、保留静态占位；长列表用 content-visibility 限制动画范围；提供重播按钮（演示用）。",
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
  {
    id: "skeleton",
    moduleId: "motion",
    group: "加载与状态反馈",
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
      { label: "1.6s Shimmer 高光", positionClass: "top-3 right-3" },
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
      pro: "实现 Skeleton 组件族：avatar/title/text/media 四种形状可组合；扫光 1.6s 循环并尊重 prefers-reduced-motion（关闭扫光、保留静态占位）；数据到达后 150ms 交叉淡入替换骨架；骨架布局与真实内容像素级对齐。",
    },
    versusGroup: "loading-state",
  },
  {
    id: "toast",
    moduleId: "motion",
    group: "加载与状态反馈",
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
    moduleId: "motion",
    group: "加载与状态反馈",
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
    moduleId: "motion",
    group: "加载与状态反馈",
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
    id: "progress-indicators",
    moduleId: "motion",
    group: "加载与状态反馈",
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
    id: "enter-exit-transition",
    moduleId: "motion",
    group: "过渡动画",
    enName: "Enter & Exit Transition",
    cnName: "入场与退场过渡",
    tag: "Fade · Slide · Scale",
    colloquialAliases: ["淡入淡出", "滑入滑出", "缩放动画", "进入动画", "退出动画", "浮现", "消失", "transition", "fade", "slide", "scale"],
    oneLiner: "让元素出现和消失有清楚的起点、终点和持续时间。淡入传递状态，滑动表达方向，轻微缩放表达浮层出现。",
    backendAnalogy: "像有明确定义的生命周期：进入、稳定、退出；退出动画完成后再卸载元素。",
    whenToUse: "通知、浮层、工具栏、临时内容及按需出现的面板。",
    pitfalls: "避免大幅位移和过长动画；只在必要时阻止交互；退出期间不可保留隐藏内容的焦点；尊重系统减弱动效。",
    anatomy: ["Fade：透明度 0 ↔ 1", "Slide：短距离位移 + 透明度", "Scale：轻微缩放 + 透明度", "180–300ms 普通时长", "进入和退出均有定义"],
    annotations: [{label: "切换效果或时长，再显示/隐藏", positionClass: "top-2 left-3"}],
    demoSize: "showcase",
    canvasBgClass: "bg-slate-50",
    prompts: {
      basic: "实现浮层的淡入淡出、短距离滑入滑出或轻微缩放，支持 180–300ms 缓动。",
      pro: "用 opacity / transform 实现显隐过渡，保证退出动画完成后卸载，控制用户操作和焦点生命周期。位移不超过 20px、缩放约 0.92–1；按场景选 180–300ms 时长；快速反复点击仍满足最终状态；系统 reduced-motion 改为无动画切换。"
    }
  },
  {
    id: "expand-collapse-transition",
    moduleId: "motion",
    group: "过渡动画",
    enName: "Expand & Collapse Transition",
    cnName: "展开与收起过渡",
    tag: "布局高度动态变化",
    colloquialAliases: ["折叠动画", "高度动画", "手风琴动效", "展开收起动画", "布局过渡", "height auto", "collapse"],
    oneLiner: "展开内容时，在实际布局中平滑增加高度，下方元素同步移动；收起时逆向进行，不会突然跳动。",
    backendAnalogy: "像可变大小的结构化文档：不是覆盖另一层，而是更新本体占用空间并重新排布后续节点。",
    whenToUse: "详情展开、高级设置、手风琴、行内检查器与折叠说明。",
    pitfalls: "不要假设内容固定高度或动画到任意大 max-height；控制复杂布局的重排成本；折叠内容不能继续接收焦点。",
    anatomy: ["自然内容高度", "0fr ↔ 1fr 布局轨道", "下方元素同步重排", "展开状态与键盘操作", "减弱动效瞬时切换"],
    annotations: [{label: "展开高级设置，对比瞬时与平滑", positionClass: "top-2 left-3"}],
    demoSize: "wide",
    canvasBgClass: "bg-slate-50",
    cssSnippet: `.details { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
.details[data-open="true"] { grid-template-rows: 1fr; }
.details > div { min-height: 0; overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .details { transition: none; } }`,
    prompts: {
      basic: "给高级设置区域添加平滑的展开与收起动画，下方内容随布局自然移动。",
      pro: "用单行 CSS Grid 的 grid-template-rows 0fr ↔ 1fr 实现自然高度展开，内部 min-height:0 + overflow:hidden；250–300ms ease；触发器同步 aria-expanded 与 aria-controls，折叠时隐藏内部焦点；快速切换可反向过渡；系统 reduced-motion 禁用动画。"
    }
  },
  {
    id: "crossfade",
    moduleId: "motion",
    group: "过渡动画",
    enName: "Crossfade",
    cnName: "交叉淡化",
    tag: "旧状态与新状态同时过渡",
    colloquialAliases: ["交叉淡入淡出", "交叠淡化", "状态替换", "切换渐变", "cross fade", "opacity transition"],
    oneLiner: "同一容器中旧内容逐渐淡出，新内容同时淡入，让状态切换连续，避免突兀闪白和容器高度跳变。",
    backendAnalogy: "像原子更新展示的过渡窗口：面向用户只有一个有效状态，视觉上允许两个快照短暂交叠。",
    whenToUse: "卡片状态、图片切换、内容快照与固定区域的信息更新。",
    pitfalls: "重叠层不应有双重焦点和重复播报；不能用动画延迟错误、确认或其他重要状态；容器尺寸保持稳定。",
    anatomy: ["固定的显示区域", "旧态 opacity 1→0", "新态 opacity 0→1", "同时过渡", "单一可访问状态"],
    annotations: [{label: "模拟状态变化，对比瞬时与交叉淡化", positionClass: "top-2 left-3"}],
    demoSize: "wide",
    canvasBgClass: "bg-slate-50",
    prompts: {
      basic: "同一张状态卡在两种内容间交叉淡入淡出，保持卡片尺寸不变。",
      pro: "稳定容器内叠放旧态与新态，opacity 同步 1→0 / 0→1，时长 200–300ms；旧态即时退出可访问树并阻止交互；真实状态和 aria-live 提示及时更新；减少动效时直接显示最终状态，不改变布局尺寸。"
    }
  },
  {
    id: "error-shake",
    moduleId: "motion",
    group: "强调与提示动画",
    enName: "Error Shake / Attention Nudge",
    cnName: "错误抖动与注意力提示",
    tag: "一次性轻微位移",
    colloquialAliases: ["抖动效果", "错误动画", "输入错误抖一下", "shake", "nudge", "校验反馈", "注意力提示"],
    oneLiner: "表单校验失败后，让错误字段短促左右移动一次，把注意力引向需要修正的地方，并保留文字说明。",
    backendAnalogy: "像一次校验失败的可见信号：动画是瞬时提醒，错误信息与校验结果才是持续状态。",
    whenToUse: "输入错误、必填缺失、用户发起但暂时无法执行的低风险操作。",
    pitfalls: "不要循环抖动、夸张晃动或只靠红色提示；别打断输入；成功和失败都需真实状态；尊重系统减弱动效。",
    anatomy: ["小幅来回平移", "200–300ms 仅一次", "错误字段与焦点", "持久文本提示", "减弱动效关闭位移"],
    annotations: [{label: "提交空名称，观察一次抖动与错误提示", positionClass: "top-2 left-3"}],
    demoSize: "wide",
    canvasBgClass: "bg-slate-50",
    prompts: {
      basic: "表单提交校验失败时，让输入框轻微左右抖动一次（280ms），并显示明确错误文字。",
      pro: "真实本地校验失败时触发一次 translateX(0,-5,5,-3,3,0) 动画，280ms ease-out；重复提交重播，输入修正即停止旧动画；字段 aria-invalid 与 aria-describedby 同步，错误说明持续可见，焦点回到问题字段；系统 reduced-motion 关闭位移，禁止永久循环。"
    }
  },
];
