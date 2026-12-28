import type { GlossaryTerm } from "../../types/glossary";

const G_SPACE = "空间、层级与遮挡";
const G_OUTLINE = "轮廓、材质与分割";
const G_A11Y = "无障碍与输入工效";

/** 模块 01 · 基础视觉基元（渐近式分组：先空间遮挡，后轮廓材质） */
export const BASICS_TERMS: GlossaryTerm[] = [
  {
    id: "spacing-scale",
    moduleId: "basics",
    group: G_SPACE,
    enName: "Spacing Scale / 4px Grid",
    cnName: "间距栅格与留白",
    tag: "4px 步进体系",
    colloquialAliases: ["间距", "留白", "页面太挤", "间距乱", "padding", "gap"],
    oneLiner:
      "所有间距都取 4 的倍数（4/8/12/16/24…）：外层容器 padding 最大，组间 gap 次之，元素内最小——亲密性原则决定谁挨谁。",
    backendAnalogy:
      "像代码缩进：缩进层级表达嵌套关系，间距层级表达亲密关系；乱缩进的代码和乱间距的界面一样没法读。",
    whenToUse: "一切布局。页面『哪里怪怪的但说不出』，八成是间距没走栅格。",
    pitfalls:
      "同一页面混用 10px/15px 这类任意值；亲密性倒置（标题离内容远、无关元素反而近）；全靠魔法数字没有 token。",
    anatomy: ["4/8 步进（p-6 / gap-3 / gap-2）", "外层 > 组间 > 元素的递减", "亲密性原则：相关内容靠近", "间距用 token 不用魔法数"],
    annotations: [
      { label: "切换 拥挤/栅格", positionClass: "top-3 left-3" },
      { label: "外层 > 组间 > 元素", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `.card { padding: 24px; }              /* 外层 p-6 */
.section + .section { margin-top: 12px; } /* 组间 gap-3 */
.label  { margin-bottom: 8px; }           /* 元素内 gap-2 */
/* 全部是 4 的倍数 */`,
    prompts: {
      basic:
        "用 4px 栅格体系重排这张卡片：外层 p-6、组间 gap-3、文字 gap-2，杜绝任意间距值。",
      pro: "建立间距体系：全部间距取 4px 步进 token；外层容器 padding(24) > 分组间距(12) > 元素内间距(8) 递减（亲密性原则）；提供 拥挤随机间距 vs 栅格化 对比开关；稳定预留展示区、分段选择 200ms 过渡；清除所有魔法数字，改用 spacing token。",
    },
  },
  {
    id: "mask-overlay",
    moduleId: "basics",
    group: G_SPACE,
    enName: "Mask / Backdrop / Overlay",
    cnName: "遮罩层 / 蒙层",
    tag: "内容上的半透明纱",
    colloquialAliases: ["遮罩", "蒙层", "黑底透明层", "弹窗背后变暗的那层纱", "黑纱", "overlay"],
    oneLiner:
      "铺在底层内容和弹窗之间的一层半透明幕布：暗示『底层暂时不可点』，把视觉焦点锁在当前弹层上。",
    backendAnalogy:
      "像中间件的透明日志层：不改变下层响应，只在外面包一层可见性控制。",
    whenToUse: "弹窗背后的压暗层、图片上的文字保护层、视频上的暗角。",
    pitfalls:
      "遮罩是『层』不是『容器』：pointer-events 要按需放行；透明度高于 60% 会闷死内容。",
    anatomy: ["纯色 + alpha（黑 40%~60% 最常见）", "可从 transparent 渐入", "升级形态：叠加 backdrop-blur", "需单独控制 pointer-events"],
    annotations: [
      { label: "切换三档遮罩", positionClass: "top-3 left-3" },
      { label: "黑纱 vs 模糊纱", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.overlay {
  position: absolute;
  inset: 0;
  background: rgb(15 23 42 / .45);      /* 纯黑纱 */
  pointer-events: none;
}
.overlay-blur {                          /* 模糊纱 */
  backdrop-filter: blur(6px);
}`,
    prompts: {
      basic:
        "给弹窗加遮罩：全屏半透明黑色（45%），点击遮罩可关闭弹窗。",
      pro: "实现遮罩系统：默认 bg-slate-950/45，提供三档形态（无遮罩 / 纯黑纱 / backdrop-blur 模糊纱）可切换；进出 200ms 淡入淡出；遮罩层拦截滚动与点击关闭，Esc 亦可关闭；弹窗内容 pointer-events 自动恢复。",
    },
  },
  {
    id: "elevation",
    moduleId: "basics",
    group: G_SPACE,
    enName: "Elevation / Drop Shadow",
    cnName: "海拔高度 / 投影层级",
    tag: "卡片飘起来的感觉",
    colloquialAliases: ["阴影层级", "卡片飘起来的感觉", "阴影深浅", "浮起", "立体感"],
    oneLiner:
      "UI 元素离屏幕『有多高』：贴地卡片阴影浅而锐利，悬浮弹窗阴影大而弥散——用阴影表达前后关系。",
    backendAnalogy:
      "像调用栈：栈越深的元素离用户越近；elevation 就是可视化的栈深度。",
    whenToUse: "卡片、下拉菜单、弹窗、悬浮按钮——一切需要表达 Z 序的时刻。",
    pitfalls:
      "整页乱用高海拔 = 全员 VIP = 没有层级；阴影颜色用带透明度的黑，不要纯灰。",
    anatomy: ["海拔 0~4 级", "y 偏移大 → 光源更远", "高海拔可配轻微放大", "暗色模式用亮边框代替阴影"],
    annotations: [
      { label: "拖滑块升海拔", positionClass: "top-3 left-3" },
      { label: "海拔越高越放大", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.elev-1 { box-shadow: 0 1px 2px rgb(0 0 0 / .08); }
.elev-2 { box-shadow: 0 4px 12px rgb(0 0 0 / .10); }
.elev-4 { box-shadow: 0 16px 40px rgb(0 0 0 / .16); }`,
    prompts: {
      basic: "为卡片系统定义 4 级海拔阴影（elevation），从平面到悬浮渐进加深。",
      pro: "定义 elevation token：L1 0 1px 2px/.06，L2 0 4px 12px/.08，L3 0 12px 32px/.12，L4 0 24px 60px/.18；滑杆拖动时卡片同时 scale(1 + lv*.04) 强化『浮向屏幕前方』；颜色统一 rgb(15 23 42 / x)；暗色模式改用 1px rgba(255,255,255,.08) 边框表达层级。",
    },
  },
  {
    id: "z-index",
    moduleId: "basics",
    group: G_SPACE,
    enName: "Z-Index / Stacking Context",
    cnName: "层叠顺序 / 层级权重",
    tag: "谁盖住谁",
    colloquialAliases: ["谁盖住谁", "弹窗被导航栏挡住了", "层级权重", "层叠上下文", "浮层被盖住"],
    oneLiner:
      "控制元素在 Z 轴（垂直屏幕方向）的前后遮挡关系：『下拉框被表格遮住』就是没对齐 Z-Index 层级。",
    backendAnalogy:
      "像优先级队列的权重：数值大的先出队；但前提是同一个『上下文』——嵌套的 stacking context 会把子级的 z 值锁在自己的层级里。",
    whenToUse:
      "任何浮层体系：Modal / Drawer / Toast / Tooltip 都应遵守约定的 z 层级阶梯（如 dropdown 100 / drawer 200 / modal 300 / toast 400）。",
    pitfalls:
      "z-index 只在同一个 stacking context 内比较，transform / opacity / filter 都会创建新上下文；别随手 z-99999，建立 100 递增的阶梯 token。",
    anatomy: ["z 值只在同级上下文内比较", "transform 等会创建新上下文", "阶梯式 token（100/200/300…）", "浮层家族统一排队"],
    annotations: [
      { label: "点击卡片置顶", positionClass: "top-3 left-3" },
      { label: "z 值大的盖住小的", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.card-1 { z-index: 10; }
.card-2 { z-index: 20; }
.card-3 { z-index: 30; }
/* 建议阶梯：dropdown 100 / drawer 200 / modal 300 / toast 400 */`,
    prompts: {
      basic:
        "三张叠放卡片，点击切换 z-10/z-20/z-30，演示谁在最前面。",
      pro: "实现 z-index 层级演示：三张错位叠放卡片，点击任意一张把它带到最前（z 值立即提升，描边与阴影过渡 200ms）；附 stacking context 陷阱对照：父级带 transform 时子级 z 失效；建立 z 阶梯 token（dropdown 100 / drawer 200 / modal 300 / toast 400）并全站统一消费。",
    },
  },
  {
    id: "aspect-ratio",
    moduleId: "basics",
    group: G_SPACE,
    enName: "Aspect Ratio",
    cnName: "宽高比锁定",
    tag: "防抖动的比例框",
    colloquialAliases: ["宽高比", "比例锁", "16比9", "媒体占位", "防布局跳动"],
    oneLiner:
      "提前给媒体容器锁定宽高比，加载时布局不跳。aspect-ratio 一行搞定。",
    backendAnalogy:
      "像数据库的固定长度字段：先声明占位，后面填充不引起 reflow。",
    whenToUse: "视频封面、图片墙、广告位——一切『先有框后有图』的场景。",
    pitfalls: "比例要与真实素材一致，否则裁切主体；多行图文混排时别锁死比例。",
    anatomy: ["aspect-ratio: 16 / 9", "配合 object-cover 裁切", "预留 CLS 零抖动", "响应式可切换比例"],
    annotations: [
      { label: "切换预设比例", positionClass: "top-3 left-3" },
      { label: "容器比例恒定", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `.media {
  aspect-ratio: 16 / 9;
  object-fit: cover;
}`,
    prompts: {
      basic:
        "媒体卡片用 aspect-ratio: 16/9 锁定宽高比，图片 object-cover 裁切填充。",
      pro: "实现比例容器组件：支持 1:1 / 4:3 / 16:9 / 21:9 切换，切换带 250ms 尺寸过渡演示占位稳定性；img 用 object-cover + loading lazy；移动端 16:9 自动降为 4:3；杜绝布局位移（CLS=0）。",
    },
  },
  {
    id: "border-radius",
    moduleId: "basics",
    group: G_OUTLINE,
    enName: "Border Radius & Squircle",
    cnName: "圆角与平滑曲率",
    tag: "方角变圆角",
    colloquialAliases: ["圆角", "方角变圆角", "苹果那种很丝滑的圆角", "rounded", "胶囊圆角"],
    oneLiner:
      "矩形四角的弧度。经验法则：外层大容器圆角要大于内层小按钮圆角——同心圆弧才和谐（外 rounded-2xl 配内 rounded-xl）。",
    backendAnalogy:
      "像输入校验的宽松度：0 是严格直角，大值是宽容模糊，全看产品气质。",
    whenToUse: "一切容器与按钮；iOS 风格的连续曲率（squircle）用于大卡片更耐看。",
    pitfalls:
      "嵌套圆角不一致会显得生硬；内层圆角 ≈ 外层圆角 − 内边距才是丝滑同心圆。",
    anatomy: ["半径 0~32px 常用档", "9999px 变胶囊", "嵌套圆角要同心（外 = 内 + padding）", "大卡用 squircle 更自然"],
    annotations: [
      { label: "拖外 / 内圆角滑块", positionClass: "top-3 left-3" },
      { label: "勾选自动同心对比", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `.card  { border-radius: 24px; }  /* 外层大容器 */
.button { border-radius: 12px; }  /* 内层小按钮：24 - 12(padding) = 12 → 丝滑同心 */`,
    prompts: {
      basic:
        "做一个嵌套圆角演示：外层卡片与内层按钮各有圆角滑块，直观对比『嵌套圆角一致（生硬）』与『外圆角 = 内圆角 + 内边距（丝滑同心圆）』。",
      pro: "实现圆角同心演示器：外层 / 内层两个 0~32px 滑块；『自动同心』开关一键让内层圆角 = 外层圆角 − 内边距；两侧并排展示生硬与丝滑对照；建立圆角阶梯 token（sm 8 / md 12 / lg 24 / full）并规定嵌套规则；大卡可用 SVG mask 模拟 iOS squircle 连续曲率。",
    },
  },
  {
    id: "hairline-divider",
    moduleId: "basics",
    group: G_OUTLINE,
    enName: "Hairline Divider / 1px Border",
    cnName: "极细分隔线 / 微弱描边",
    tag: "浅浅的边框",
    colloquialAliases: ["分割线", "浅浅的边框", "不抢眼的分割线", "1px 边框", "hairline"],
    oneLiner:
      "现代高级感界面（Linear / Notion）很少用大块浓阴影，而是用极低对比度的 1px 细线划分区域——最便宜的呼吸感。",
    backendAnalogy:
      "像日志里的分隔注释行：不参与逻辑，但让结构立刻可扫读。",
    whenToUse: "列表项之间、区块之间、工具栏边缘。",
    pitfalls:
      "对比过强会变成『栅栏』；移动端 1px 物理像素在各 DPR 下表现不一，用 box-shadow 或 0.5px 兜底。",
    anatomy: ["1px 或 0.5px 宽", "低对比（border-slate-200/70、border-white/10）", "多用 border-top/bottom", "成对留白比线更有效"],
    annotations: [
      { label: "粗黑 vs 1px 对比", positionClass: "top-3 left-3" },
      { label: "切无线 / 发丝线", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.hairline { border-top: 1px solid rgb(15 23 42 / .08); }  /* 呼吸感 */
.heavy    { border-top: 2px solid #0f172a; }              /* 生硬对照 */
/* 高 DPR 屏 0.5px 方案 */
.thin { box-shadow: 0 .5px 0 rgb(15 23 42 / .08); }`,
    prompts: {
      basic:
        "列表项之间用 1px 低透明度分隔线（border-slate-900/8），保持轻盈呼吸感。",
      pro: "建立分隔线体系：左右并排对比『粗黑僵硬边框』vs『低透明度 1px 呼吸感边框』；默认 1px rgb(15 23 42/.08)，暗色模式 border-white/10；高 DPR 屏用 0.5px box-shadow 兜底；分组间『线 + 32px 留白』、组内『纯线』两级。",
    },
  },
  {
    id: "backdrop-blur",
    moduleId: "basics",
    group: G_OUTLINE,
    enName: "Backdrop Blur",
    cnName: "背景模糊",
    tag: "毛玻璃效果",
    colloquialAliases: ["背景模糊", "毛玻璃效果", "底层透出来的模糊感", "磨砂", "frosted"],
    oneLiner:
      "让当前容器背后的元素产生高斯模糊——区别于 opacity 单纯变透明（直接变透明字就看不清了），backdrop 只糊背景、前景保持清晰。",
    backendAnalogy:
      "像缓存的『过期但可用』：背后数据还在，只是被虚化到不影响前景判断。",
    whenToUse: "吸顶导航、浮层、玻璃卡片；背景 colorful 且杂乱时最能体现价值。",
    pitfalls:
      "性能刺客：大面积/嵌套 blur 会掉帧；Safari 需 -webkit- 前缀；底层太素则效果全无。",
    anatomy: ["backdrop-filter: blur(Npx)", "配合半透明底色", "常加 saturate(1.2~1.6)", "模糊的是背后不是自己"],
    annotations: [
      { label: "拖滑块调模糊度", positionClass: "top-3 left-3" },
      { label: "只模糊背后内容", positionClass: "bottom-3 left-3" },
      { label: "背后内容持续运动", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.frosted {
  backdrop-filter: blur(12px) saturate(1.4);
  -webkit-backdrop-filter: blur(12px) saturate(1.4);
  background: rgb(255 255 255 / .35);
}`,
    prompts: {
      basic:
        "做一个毛玻璃导航条：backdrop-filter: blur(12px)，白色 35% 半透明底，吸顶悬浮在彩色内容上。",
      pro: "实现毛玻璃层：backdrop-filter: blur(12px) saturate(1.4) + -webkit- 兜底；背景内容持续动画以展示模糊效果；滑块 0→20px 观察背后彩色文字从清晰到柔漫射的过程；对低端设备用 @supports 检测降级为实色底。",
    },
  },
  {
    id: "gradient-types",
    moduleId: "basics",
    group: G_OUTLINE,
    enName: "Gradient Types",
    cnName: "渐变三类型",
    tag: "Linear / Radial / Conic",
    colloquialAliases: ["线性渐变", "径向渐变", "锥形渐变", "conic", "渐变背景"],
    oneLiner:
      "linear 沿直线过渡、radial 从中心放射、conic 绕圆周旋转——方向感完全不同。",
    backendAnalogy:
      "像三种数据聚合：线性=按序累加，径向=按中心权重，锥形=按角度分区。",
    whenToUse:
      "linear 最百搭（按钮/背景）；radial 做聚光/光晕；conic 做进度环/色轮。",
    pitfalls:
      "色标太近会出现灰脏的 banding；多色渐变控制在 3 色内；文字叠渐变必查对比度。",
    anatomy: ["linear-gradient(方向, 色1, 色2)", "radial-gradient(circle at …)", "conic-gradient(from …)", "可调角度/色标位置"],
    annotations: [
      { label: "切换渐变类型", positionClass: "top-3 left-3" },
      { label: "linear 角度滑块", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `.linear { background: linear-gradient(135deg, #6366f1, #38bdf8); }
.radial { background: radial-gradient(circle at 30% 30%, #f472b6, #6366f1); }
.conic  { background: conic-gradient(from 0deg, #f59e0b, #ef4444, #8b5cf6, #f59e0b); }`,
    prompts: {
      basic:
        "展示三种渐变：linear 135° 靛蓝→天蓝、radial 中心粉→紫、conic 彩虹色轮。",
      pro: "构建渐变演示器：linear/radial/conic 三态切换，linear 支持 0~360° 角度滑块；渐变色允许选两组预设；预览区展示 banding 对比（加噪点 vs 不加）；导出对应 CSS 片段。",
    },
  },
  {
    id: "scroll-fade-mask",
    moduleId: "basics",
    group: G_OUTLINE,
    enName: "Scroll Fade Mask",
    cnName: "边缘渐隐遮罩",
    tag: "滚动溢出提示",
    colloquialAliases: ["渐隐遮罩", "边缘淡化", "滚动提示", "溢出渐隐", "mask-image"],
    oneLiner:
      "横向/纵向滚动溢出的边缘用 mask-image 做一层渐变透明渐隐：内容被裁切但看得见『还有更多』，比生硬截断精致得多。",
    backendAnalogy:
      "像分页接口的 hasMore 标记：不截断数据，而是告诉你后面还有——渐隐边就是视觉上的 hasMore。",
    whenToUse: "横向标签栏、轮播边缘、长列表底部；本站顶部导航栏就用了这个效果。",
    pitfalls:
      "渐隐宽度要够窄（24~48px）否则像褪色；别和滚动条重叠；纯装饰场景别加（有滚动条时多余）。",
    anatomy: ["mask-image: linear-gradient(to right, black, transparent)", "渐隐带宽 24~48px", "提示『还有更多』", "左右两侧可对称"],
    annotations: [
      { label: "开关渐隐对比", positionClass: "top-3 left-3" },
      { label: "向右拖动内容", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.fade-rail {
  overflow-x: auto;
  mask-image: linear-gradient(to right,
    black 0%, black calc(100% - 40px), transparent 100%);
}`,
    prompts: {
      basic:
        "给横向滚动的标签栏加右侧渐隐遮罩：mask-image 线性渐变，最后 40px 透明渐隐。",
      pro: "实现边缘渐隐：滚动容器 mask-image: linear-gradient(to right, black calc(100%-40px), transparent)；根据 scrollLeft 动态控制左右两侧渐隐的显隐（到头就不渐隐）；渐隐带宽 24~48px；配合隐藏滚动条；本站顶部导航栏即应用此效果。",
    },
  },

  {
    id: "reduced-motion",
    moduleId: "basics",
    group: G_A11Y,
    enName: "Reduced Motion",
    cnName: "减弱动效",
    tag: "尊重系统的静止开关",
    colloquialAliases: ["减弱动效", "减少动画", "prefers-reduced-motion", "防眩晕模式"],
    oneLiner: "用户在系统里开了『减弱动态效果』，页面就该把大位移动画换成淡入或直接静止——前庭障碍用户的刚需。",
    backendAnalogy: "像配置中心的降级开关：下游声明『我承受不了大流量』，上游必须切温和模式，而不是假装没看见。",
    whenToUse: "所有视差、自动轮播、弹跳、大面积位移；媒体查询 prefers-reduced-motion 一票否决。",
    pitfalls: "不是删掉所有动画——淡入淡出通常可保留；两种状态都要测；JS 动画要读 matchMedia，不能只靠 CSS。",
    anatomy: ["@media (prefers-reduced-motion)", "位移 / 缩放 → 淡入或静止", "JS 侧 matchMedia 同步", "自动播放类一律暂停"],
    annotations: [
      { label: "拨开关对比两种模式", positionClass: "top-3 left-3" },
      { label: "淡入可保留，位移要停", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
/* JS: matchMedia("(prefers-reduced-motion: reduce)") */`,
    prompts: {
      basic: "全站尊重 prefers-reduced-motion：大位移与弹跳动画换成淡入，自动轮播暂停。",
      pro: "实现 Reduced Motion 策略：CSS 媒体查询把位移/缩放类动画降为淡入或静止；JS 动画读 matchMedia 并监听变化；自动播放（轮播/跑马灯/视差）一律暂停；保留 opacity 过渡维持状态可读；两种模式都进测试清单。",
    },
  },
  {
    id: "touch-target",
    moduleId: "basics",
    group: G_A11Y,
    enName: "Touch Target",
    cnName: "触控目标",
    tag: "手指不是鼠标",
    colloquialAliases: ["触控目标", "点击热区", "44px 规则", "手指友好尺寸"],
    oneLiner: "指尖接触面约 7~9mm：可点元素至少 44×44px（Apple HIG）/ 48dp（Material），图标小就用 padding 撑热区。",
    backendAnalogy: "像接口的容错设计：参数边界留余量，调用方才不容易传错；热区就是给手指的容错余量。",
    whenToUse: "一切移动端可点元素：图标按钮、列表行、关闭叉、分页圆点。",
    pitfalls: "视觉可以小，热区必须大（padding 或伪元素扩区）；相邻目标间距 ≥8px 防误触；别做 hover 才能发现的可点元素。",
    anatomy: ["≥44×44px 热区", "视觉尺寸与热区解耦", "相邻间距 ≥8px", "图标按钮用 padding 撑大"],
    annotations: [
      { label: "开热区透视看真相", positionClass: "top-3 left-3" },
      { label: "视觉 16px，热区 44px", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `/* 视觉 16px 的图标，热区撑到 44px */
.icon-btn {
  padding: 14px;           /* 16 + 14×2 = 44 */
  margin: -14px;           /* 视觉占位不变 */
}
/* 或伪元素扩区 */
.icon-btn::after {
  content: "";
  position: absolute;
  inset: -14px;
}`,
    prompts: {
      basic: "移动端所有可点元素热区 ≥44×44px：小图标用 padding 撑大，相邻目标间距 ≥8px。",
      pro: "执行 Touch Target 规范：一切可点元素热区 ≥44×44px（Material 48dp），视觉尺寸与热区解耦（padding 或 ::after 扩区）；相邻目标净间距 ≥8px；列表整行可点而非只有文字；关闭叉 / 圆点 / 图标按钮全部达标；用热区透视层自查一遍。",
    },
  },

  {
    id: "focus-trap",
    moduleId: "basics",
    group: G_A11Y,
    enName: "Focus Trap",
    cnName: "焦点圈禁",
    tag: "弹窗里 Tab 不出去",
    colloquialAliases: ["焦点圈禁", "焦点陷阱", "focus trap", "Tab 循环"],
    oneLiner: "模态弹窗打开后 Tab 只在圈内循环，关闭时焦点归还触发按钮——键盘用户不会『掉进弹窗背后』。",
    backendAnalogy: "像事务的隔离级别：圈内的操作看不见圈外的状态，提交（关闭）后现场恢复原样。",
    whenToUse: "一切模态：Modal / Drawer / Bottom Sheet / 命令面板；非模态 popover 不圈。",
    pitfalls: "圈禁只给 aria-modal 的真模态；首焦点给标题或首个可操作元素；关闭必须归还焦点；动态内容要重算可聚焦集合。",
    anatomy: ["Tab / Shift+Tab 循环", "首焦点落圈内", "关闭归还触发点", "可聚焦集合动态重算"],
    annotations: [
      { label: "打开后按 Tab 试试", positionClass: "top-3 left-3" },
      { label: "关闭后焦点归还", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `panel.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const f = panel.querySelectorAll(FOCUSABLE);
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && active === first) last.focus();
  else if (!e.shiftKey && active === last) first.focus();
});`,
    prompts: {
      basic: "模态弹窗加焦点圈禁：Tab 在圈内循环，Esc 关闭，焦点归还触发按钮。",
      pro: "实现 Focus Trap：打开时焦点落入圈内（标题或首操作项）；Tab/Shift+Tab 在可聚焦集合首尾循环；集合随动态内容重算；Esc 与遮罩关闭后焦点归还触发元素；aria-modal=true + role=dialog；背景 inert 或 aria-hidden；非模态浮层不圈禁。",
    },
  },
];
