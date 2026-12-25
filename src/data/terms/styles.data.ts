import type { GlossaryTerm } from "../../types/glossary";

const G_MODERN = "现代科技与界面美学";
const G_ATMOS = "氛围背景与平面纹理";
const G_PRACTICAL = "高频实战风格";

/** 模块 02 · 流行视觉风格（渐近式分组：界面美学 → 背景纹理 → 实战组合风） */
export const STYLES_TERMS: GlossaryTerm[] = [
  {
    id: "bento-grid",
    moduleId: "styles",
    group: G_MODERN,
    enName: "Bento Grid",
    cnName: "便当盒网格",
    tag: "不等宽信息拼盘",
    colloquialAliases: ["便当盒布局", "格子拼图", "大小不一的卡片网格", "瓷砖布局"],
    oneLiner: "用不同跨度（跨列/跨行）的圆角卡片拼成一块『便当盒』，一眼分清主次。",
    backendAnalogy:
      "像一个按权重分栏的仪表盘首页：核心指标占大格，次要入口占小格。",
    whenToUse:
      "功能入口、特性展示、个人主页、数据概览等『多个信息块要同屏』的场景。",
    pitfalls:
      "格子一多就容易变成『瓷砖墙』。超过 7~8 块或没有明确视觉主角时，先分组或改用列表。",
    anatomy: ["不等宽/不等高的圆角瓷砖", "统一 gap 与圆角半径", "1~2 块视觉主角大卡", "卡内留白充足"],
    annotations: [
      { label: "跨 2 列 2 行的主角卡", positionClass: "top-3 left-3" },
      { label: "统一 gap 间距", positionClass: "bottom-3 left-3" },
      { label: "小卡承载次要信息", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.bento {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 12px;
}
.bento .hero {
  grid-column: span 2;
  grid-row: span 2;
}`,
    prompts: {
      basic:
        "用 Bento Grid 便当盒网格布局做功能入口页：4 列栅格，1 张跨 2 列 2 行的主角卡，其余为等宽小卡，统一 12px 间距与 24px 圆角。",
      pro: "用 Bento Grid 构建功能入口页：桌面端 4 列栅格（移动端退化为单列），1 张主角大卡跨 2 列 2 行承载核心指标，其余小卡等宽；统一 gap-3、rounded-3xl，卡片留白充足；每张卡 hover 时轻微上浮 + 阴影加深（150ms ease-out）；数字用 tabular-nums；遵守 WCAG 对比度。",
    },
  },
  {
    id: "glassmorphism",
    moduleId: "styles",
    group: G_MODERN,
    enName: "Glassmorphism",
    cnName: "玻璃拟态",
    tag: "磨砂玻璃面板",
    colloquialAliases: ["毛玻璃", "磨砂玻璃", "半透明模糊卡片", "磨砂面板"],
    oneLiner: "让面板像一块磨砂玻璃：半透明 + 背后内容被模糊，层次靠『透』而不是『盖』。",
    backendAnalogy:
      "像给函数调用包一层透明代理：看得见后面的数据流，但边界和归属清清楚楚。",
    whenToUse: "彩色背景上的浮层、导航栏、播放器、天气类 App 的信息卡。",
    pitfalls:
      "必须垫在 colorful/有内容的背景上才有意义；纯白底上等于隐形。文字注意对比度，必要时加深色遮罩。",
    anatomy: ["半透明底色 rgba(255,255,255,.1~.3)", "backdrop-filter: blur", "1px 高光白边框", "背后必须有彩色渐变/图片"],
    annotations: [
      { label: "backdrop-filter 模糊", positionClass: "top-3 left-3" },
      { label: "1px 亮边框", positionClass: "bottom-3 left-3" },
      { label: "彩色背景是前提", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-slate-900",
    cssSnippet: `.glass {
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(14px) saturate(1.4);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 20px;
}`,
    prompts: {
      basic:
        "做一张玻璃拟态（Glassmorphism）信息卡：backdrop-filter: blur(14px)，半透明白底，1px 高光白边框，放在彩色渐变背景上。",
      pro: "构建玻璃拟态卡片组：底层为多彩渐变并带缓慢漂浮光斑动画；面板使用 backdrop-filter: blur(14px) saturate(1.4) + rgba 白色 14% 底 + 1px 半透明边框；文字用白色并保证 4.5:1 对比度；支持 prefers-reduced-motion 时停止背景动画。",
    },
  },
  {
    id: "neumorphism",
    moduleId: "styles",
    group: G_MODERN,
    enName: "Neumorphism",
    cnName: "新拟物化",
    tag: "同色凹凸浮雕",
    colloquialAliases: ["软UI", "浮雕风格", "挤出效果", "同色阴影按钮"],
    oneLiner:
      "元素与背景同色，靠一亮一暗的双阴影模拟软塑凹凸浮雕（避坑：对比度低，慎用于数据表单）。",
    backendAnalogy:
      "像 JSON 的缩进层级：颜色（内容）不变，层级全靠排版（光影）暗示。",
    whenToUse: "工具类、音乐播放器、智能家居控制面板等低信息密度的柔和界面。",
    pitfalls:
      "对比度天然偏低，可读性差；状态多、信息密集的后台千万别用；必须成对出现凸起/凹陷才有体系。",
    anatomy: ["背景与元素同色（浅灰 #e8ebf2 系）", "双向阴影：右下深 + 左上亮", "按下时切换为 inset 凹陷", "圆角偏大、质感柔软"],
    annotations: [
      { label: "双向柔和阴影", positionClass: "top-3 left-3" },
      { label: "点击试试按压凹陷", positionClass: "bottom-3 left-3" },
      { label: "同色系背景", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-[#e8ebf2]",
    cssSnippet: `.neu-raised {
  background: #e8ebf2;
  box-shadow: 8px 8px 16px #c9cdd8, -8px -8px 16px #ffffff;
}
.neu-pressed {
  box-shadow: inset 6px 6px 12px #c9cdd8, inset -6px -6px 12px #ffffff;
}`,
    prompts: {
      basic:
        "做一个新拟物化（Neumorphism）控制面板：浅灰 #e8ebf2 同色背景，按钮用双向阴影做凸起效果，点击时切换为 inset 凹陷。",
      pro: "实现新拟物化控制面板：背景 #e8ebf2，所有控件同色；凸起态 box-shadow: 8px 8px 16px #c9cdd8, -8px -8px 16px #fff；按下态切换为 inset 6px 6px 12px #c9cdd8, inset -6px -6px 12px #fff；滑块轨道用凹陷内阴影、拇指用凸起；配套一个 neu 开关；为交互元素保留 aria-pressed 状态，并叠加 1px 描边兜底可感知对比。",
    },
  },
  {
    id: "claymorphism",
    moduleId: "styles",
    group: G_MODERN,
    enName: "Claymorphism",
    cnName: "黏土拟态",
    tag: "蓬松软胶立体",
    colloquialAliases: ["黏土风", "软糖风格", "果冻按钮", "胖胖的立体卡片"],
    oneLiner:
      "超大圆角 + 糖果色 + 双层内阴影营造 Q 弹 3D 软陶感——像捏软糖一样『胖乎乎』的立体。",
    backendAnalogy:
      "像 ORM 里的值对象：饱满、自包含、边界圆润，抓在手里不会硌手。",
    whenToUse: "儿童/教育/创意工具、营销页的 CTA、轻松氛围的产品。",
    pitfalls:
      "信息密集时显得幼稚；投影是彩色低透明度的，别叠在深色背景上（会变脏）。",
    anatomy: ["超大圆角（24~32px+）", "糖果色底", "双层内阴影：顶部亮 + 底部暗", "彩色柔和大投影"],
    annotations: [
      { label: "胖圆角 + 内高光", positionClass: "top-3 left-3" },
      { label: "彩色软投影", positionClass: "bottom-3 left-3" },
      { label: "hover 上浮 active 压扁", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-indigo-50",
    cssSnippet: `.clay {
  border-radius: 28px;
  box-shadow:
    inset 0 6px 12px rgba(255, 255, 255, 0.55),
    inset 0 -8px 14px rgba(0, 0, 0, 0.08),
    0 14px 28px rgba(99, 102, 241, 0.35);
}`,
    prompts: {
      basic:
        "做一组黏土拟态（Claymorphism）按钮和卡片：28px+ 大圆角、内高光 + 彩色柔投影，蓬松立体像软糖。",
      pro: "实现黏土拟态组件族：卡片 rounded-[28px] + inset 0 6px 12px rgba(255,255,255,.55) + inset 0 -8px 14px rgba(0,0,0,.08) + 彩色 35% 透明度大投影；按钮 hover 轻微上浮、active 压扁 scale(.97)；图标与文字用中饱和色；在浅色底上使用，保持 WCAG 文本对比度。",
    },
  },
  {
    id: "neubrutalism",
    moduleId: "styles",
    group: G_MODERN,
    enName: "Neubrutalism",
    cnName: "新粗野主义",
    tag: "硬边框 + 实色错影",
    colloquialAliases: ["粗野主义", "硬阴影", "黑色描边风格", "错位阴影"],
    oneLiner:
      "3px 纯黑粗框 + 零模糊硬阴影 + 高饱和撞色——故意『糙』得理直气壮。",
    backendAnalogy:
      "像原始的 println 调试输出：不优雅、零装饰，但信息直给、绝不含糊。",
    whenToUse: "创意作品集、潮流品牌、活动页等想要强个性与记忆点的场景。",
    pitfalls:
      "大面积使用会让表单/表格变得刺眼；阴影错位方向要全站统一（一般右下）。",
    anatomy: ["2~4px 纯黑描边", "实色 offset 阴影（无模糊）", "高饱和撞色块", "hover 时位移贴回阴影"],
    annotations: [
      { label: "实色偏移阴影", positionClass: "top-3 left-3" },
      { label: "hover 位移贴压", positionClass: "bottom-3 left-3" },
      { label: "粗黑描边", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-[#fef3c7]",
    cssSnippet: `.brutal {
  border: 3px solid #111;
  box-shadow: 6px 6px 0 #111;
}
.brutal:hover {
  transform: translate(2px, 2px);
  box-shadow: 4px 4px 0 #111;
}`,
    prompts: {
      basic:
        "做一个新粗野主义（Neubrutalism）按钮组：3px 黑描边、6px 实色偏移阴影、高饱和撞色，hover 时按钮位移贴向阴影。",
      pro: "实现 Neubrutalism 风格区块：全部元素 3px #111 描边 + 6px 6px 0 实色阴影；hover translate(2px,2px) 且阴影同步缩短，active 完全贴合；配色用 #facc15/#f472b6/#4ade80 等高饱和撞色；阴影方向全站统一右下；文案字体加粗，注意移动端点击区域 ≥44px。",
    },
  },
  {
    id: "mesh-gradient",
    moduleId: "styles",
    group: G_ATMOS,
    enName: "Mesh Gradient",
    cnName: "网格渐变",
    tag: "多点融合色彩雾",
    colloquialAliases: ["多色渐变", "彩色雾面背景", "色斑渐变", "柔和彩色背景"],
    oneLiner: "多坐标点径向色块自然晕染交融的流体背景——多个 radial-gradient 光源融成一片没有方向的彩色『雾』。",
    backendAnalogy:
      "像多个服务节点的负载热力图：没有单一中心，颜色由多个来源共同决定。",
    whenToUse: "首屏背景、海报、卡片封面——需要氛围但不想抢内容时。",
    pitfalls: "光源过多（>4 个）会变脏；上面放文字时务必做暗化或玻璃层。",
    anatomy: ["2~4 个 radial 光源", "transparent 半径收尾", "低饱和底色兜底", "常叠一层 blur/噪点"],
    annotations: [
      { label: "多个 radial 光源", positionClass: "top-3 left-3" },
      { label: "无方向柔和过渡", positionClass: "bottom-3 left-3" },
      { label: "可切预设色板", positionClass: "bottom-3 right-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.mesh {
  background:
    radial-gradient(at 20% 30%, #a5b4fc 0px, transparent 55%),
    radial-gradient(at 80% 20%, #67e8f9 0px, transparent 50%),
    radial-gradient(at 30% 90%, #fda4af 0px, transparent 50%),
    linear-gradient(135deg, #eef2ff, #fdf2f8);
}`,
    prompts: {
      basic:
        "给首屏做一个 mesh gradient 网格渐变背景：3~4 个 radial-gradient 彩色光源融合在浅色底上，柔和不抢内容。",
      pro: "实现 mesh 渐变背景系统：3 个 radial-gradient 光源（indigo/cyan/pink）+ 浅色 linear 兜底；提供 3 组预设色板可切换；文字区域自动叠加深色 12% 遮罩保证对比度；可选叠加细噪点纹理防 banding。",
    },
  },
  {
    id: "aurora-gradient",
    moduleId: "styles",
    group: G_ATMOS,
    enName: "Aurora Gradient",
    cnName: "极光渐变",
    tag: "暗底流动光带",
    colloquialAliases: ["极光背景", "流动渐变", "霓虹极光", "深色发光背景"],
    oneLiner:
      "暗黑基底上漂浮青绿/紫罗兰高模糊发光带——深色底上多条模糊光带缓慢漂移，像极夜天空里的 aurora。",
    backendAnalogy:
      "像后台的实时日志流：底色是黑的，信息以发光的『流』持续掠过。",
    whenToUse: "AI 产品的首屏、暗色模式 hero、发布会页面。",
    pitfalls: "动效别太快，光带太多会乱；上面放文字务必用纯白/超亮色。",
    anatomy: ["深色近黑底", "2~3 条彩色 blur 光带", "缓慢 ease-in-out 漂移动画", "光带用 radial + blur(30px+)"],
    annotations: [
      { label: "模糊彩色光带", positionClass: "top-3 left-3" },
      { label: "缓慢漂移动画", positionClass: "bottom-3 left-3" },
      { label: "近黑深色底", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-[#020617]",
    cssSnippet: `.aurora-band {
  position: absolute;
  filter: blur(40px);
  background: radial-gradient(ellipse 45% 30% at center,
    rgba(94, 234, 212, 0.5), transparent 65%);
  animation: drift 14s ease-in-out infinite alternate;
}
@keyframes drift {
  from { transform: translateX(-15%) rotate(-6deg); }
  to   { transform: translateX(15%)  rotate(5deg); }
}`,
    prompts: {
      basic:
        "做一个极光渐变（Aurora）首屏背景：近黑深色底 + 2~3 条彩色模糊光带缓慢漂移。",
      pro: "实现 Aurora 首屏：底色 #020617；3 条光带（teal/violet/sky）用 radial-gradient + blur(40px)，各自 12~18s ease-in-out 无限 alternate 漂移；文字纯白并加轻微 text-shadow；prefers-reduced-motion 时光带静止；提供暗色模式专用配色。",
    },
  },
  {
    id: "film-grain",
    moduleId: "styles",
    group: G_ATMOS,
    enName: "Film Grain",
    cnName: "胶片颗粒",
    tag: "噪点纹理质感",
    colloquialAliases: ["颗粒感", "噪点覆盖", "复古颗粒", "老照片质感"],
    oneLiner: "叠加 SVG 分形噪点纹理，消除数字塑料感——瞬间获得胶片相纸般的复古质感。",
    backendAnalogy:
      "像给响应加一层轻微的随机抖动（jitter）：不改变语义，只改变手感。",
    whenToUse: "摄影类、复古风、想去除渐变 banding 的任何场景。",
    pitfalls:
      "噪点透明度过高会显脏、影响可读性；动态噪点帧率别太高（眩晕）。",
    anatomy: ["SVG feTurbulence 噪点瓦片", "overlay/soft-light 混合", "低不透明度（15%~45%）", "可选 0.4s 微抖动"],
    annotations: [
      { label: "SVG 噪点层", positionClass: "top-3 left-3" },
      { label: "三档强度切换", positionClass: "bottom-3 left-3" },
      { label: "overlay 混合模式", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-slate-900",
    cssSnippet: `.grain::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,...feTurbulence...");
  opacity: 0.35;
  mix-blend-mode: overlay;
  pointer-events: none;
}`,
    prompts: {
      basic:
        "给这张渐变图加胶片颗粒（film grain）质感：SVG feTurbulence 噪点层，overlay 混合，35% 透明度。",
      pro: "实现可调胶片颗粒：噪点用内联 SVG feTurbulence 瓦片平铺，mix-blend-mode: overlay；提供 低/中/高 三档 opacity（.18/.35/.6）；噪点层带 0.4s steps 微抖动并尊重 prefers-reduced-motion；噪点层 pointer-events: none 不阻挡交互。",
    },
  },
  {
    id: "halftone",
    moduleId: "styles",
    group: G_ATMOS,
    enName: "Halftone",
    cnName: "半调网点",
    tag: "圆点网印刷感",
    colloquialAliases: ["波点", "网点", "报纸印刷风", "圆点纹理"],
    oneLiner: "双色交错印刷网点阵，美式波普漫画风——用规律圆点阵模拟印刷网点，复古报刊味十足。",
    backendAnalogy:
      "像把浮点数量化成固定步长的格点：连续变离散，风格化由此而来。",
    whenToUse: "海报、复古插画背景、强调『印刷/复古』气质的区块。",
    pitfalls: "点阵太密会摩尔纹；与细小正文叠排时干扰阅读。",
    anatomy: ["radial-gradient 圆点平铺", "background-size 控制点距", "常配合图片做 overlay", "点色近黑/近白"],
    annotations: [
      { label: "规律圆点阵列", positionClass: "top-3 left-3" },
      { label: "点距可调", positionClass: "bottom-3 left-3" },
      { label: "multiply 混合叠色", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-[#fef9c3]",
    cssSnippet: `.halftone {
  background-image: radial-gradient(circle, #111827 30%, transparent 31%);
  background-size: 8px 8px;
}
/* 点距可调：background-size 用 CSS 变量 --dot-size */
`,
    prompts: {
      basic:
        "做一个半调（Halftone）波点背景：radial-gradient 圆点按 8px 网格平铺，近黑色点配米黄底。",
      pro: "实现半调纹理组件：radial-gradient(circle, #111 30%, transparent 31%) 平铺，点距通过 CSS 变量 --dot-size 调节（4~16px 滑块）；与图片叠加时用 mix-blend-mode: multiply；提供网点渐隐（点大小随高度衰减）的可选模式。",
    },
  },
  {
    id: "duotone",
    moduleId: "styles",
    group: G_ATMOS,
    enName: "Duotone",
    cnName: "双色调",
    tag: "双色滤镜照片",
    colloquialAliases: ["双色滤镜", "双色调图片", "蓝橙风格", "品牌色滤镜"],
    oneLiner: "图像灰阶强行映射到一暗一亮两种高对比色彩——把图片压成灰度后用两个品牌色重新上色，宣传册质感。",
    backendAnalogy:
      "像把任意输入映射到固定的两个枚举值：细节丢失，但风格绝对一致。",
    whenToUse: "官网团队照片、播客封面、品牌统一的图片墙。",
    pitfalls: "人脸类图片选色要保守；对比不足时主体轮廓会糊掉。",
    anatomy: ["grayscale(1) 压灰", "两个品牌色分别染亮/暗部", "screen + multiply 双重混合", "整体色彩高度统一"],
    annotations: [
      { label: "灰度打底", positionClass: "top-3 left-3" },
      { label: "双染色叠加", positionClass: "bottom-3 left-3" },
      { label: "可切品牌预设", positionClass: "bottom-3 right-3" },
    ],
    canvasBgClass: "bg-slate-900",
    cssSnippet: `.duotone { background: var(--dark); }
.duotone img {
  mix-blend-mode: screen;
  filter: grayscale(1) contrast(1.1);
}
.duotone::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--light);
  mix-blend-mode: multiply;
}`,
    prompts: {
      basic:
        "把图片做成双色调（Duotone）效果：灰度打底，亮部染 #38bdf8、暗部染 #172554。",
      pro: "实现 Duotone 图片组件：img grayscale(1) contrast(1.1) 以 screen 混合叠在暗部色底上，再用亮部色 multiply 罩顶；双色可配置；提供 2 组品牌预设切换；hover 时缓慢过渡回原图（filter 过渡 400ms）作为彩蛋交互。",
    },
  },
  {
    id: "dark-saas",
    moduleId: "styles",
    group: G_PRACTICAL,
    enName: "Linear-like / Dark SaaS",
    cnName: "Linear 风 / 暗黑科技",
    tag: "高端 AI 工具质感",
    colloquialAliases: ["Linear风", "暗黑科技风", "极客暗色风", "高端黑", "黑底带微弱光晕的极客风"],
    oneLiner:
      "深灰背景 + 极细半透明白边 + 局部微弱聚光灯高光 + 克制的单色强调——当今开发者工具最火的『贵气极客风』。",
    backendAnalogy:
      "像深夜机房的指示灯：整体漆黑克制，只有关键状态以细边框和微光提示——信息密度高但不吵。",
    whenToUse: "AI 工具、开发者产品、监控台、技术品牌官网。",
    pitfalls:
      "纯黑 #000 会显脏，用 #0B0F19 系深灰；对比度靠『微光』而不是大色块；强调色全页只用一个。",
    anatomy: ["深灰底（#0B0F19 系）", "1px rgba(255,255,255,.08) 细边", "聚光灯 radial 微光", "克制单色强调 + 大量暗留白"],
    annotations: [
      { label: "深灰底 + 细白边", positionClass: "top-3 left-3" },
      { label: "聚光灯微光", positionClass: "bottom-3 left-3" },
      { label: "克制单色强调", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-[#0b0f19]",
    cssSnippet: `.dark-saas {
  background: #0b0f19;
  border: 1px solid rgb(255 255 255 / .08);
}
.spotlight {
  background: radial-gradient(ellipse 50% 40% at 50% 0%,
    rgb(129 140 248 / .18), transparent 70%);
}`,
    prompts: {
      basic:
        "做一张 Linear 风暗黑卡片：深灰底 #0b0f19、1px 半透明白边、顶部聚光灯微光、单一靛蓝强调色。",
      pro: "实现 Dark SaaS 风格区块：底色 #0b0f19；卡片 1px rgb(255 255 255/.08) 边框 + 内部 radial 聚光灯（顶部中央 indigo 12%）；文字 slate-300/500 层级；强调色全页唯一（indigo-400）；hover 微亮（bg-white/[.03]）；整页无大色块，靠细边与微光分层。",
    },
  },
  {
    id: "editorial-swiss",
    moduleId: "styles",
    group: G_PRACTICAL,
    enName: "Editorial / Swiss Style",
    cnName: "编辑杂志风 / 瑞士极简",
    tag: "黑白极简留白",
    colloquialAliases: ["瑞士风", "杂志排版", "黑白极简", "高级报纸杂志排版", "留白风"],
    oneLiner:
      "超大号衬线/无衬线标题搭配极细网格线、大量留白（Whitespace）与高对比文字排版——高级报纸杂志的秩序感。",
    backendAnalogy:
      "像一份排版精良的技术白皮书：信息密度靠网格与层级承载，而不是靠颜色和装饰。",
    whenToUse: "文档站、作品集、知识库、品牌叙事页面。",
    pitfalls:
      "留白是主角，塞满就破功；网格线要极细（1px 8% 黑）；中文大标题用 900 字重才压得住。",
    anatomy: ["超大标题（900 字重）", "32px 基线细网格", "大面积留白", "黑白高对比 + 一处点缀色"],
    annotations: [
      { label: "超大号标题", positionClass: "top-3 left-3" },
      { label: "极细基线网格", positionClass: "bottom-3 left-3" },
      { label: "大量留白", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.editorial-grid {
  background-image:
    linear-gradient(rgb(15 23 42 / .06) 1px, transparent 1px);
  background-size: 100% 32px; /* 32px 基线网格 */
}
.display {
  font-size: clamp(2rem, 6vw, 4rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
}`,
    prompts: {
      basic:
        "做一段 Swiss 风编辑排版：超大黑体标题 + 32px 基线网格线 + 大量留白，黑白高对比。",
      pro: "实现 Editorial/Swiss 排版区：32px 基线网格（linear-gradient 1px 6% 黑）；标题 clamp(2rem,6vw,4rem) font-black tracking-tight；正文窄栏（max-w-prose）与标题形成大小对比；只允许一处点缀色（如克莱因蓝）；所有间距对齐 32px 网格倍数。",
    },
  },
  {
    id: "retro-terminal",
    moduleId: "styles",
    group: G_PRACTICAL,
    enName: "Retro Terminal / Pixel UI",
    cnName: "复古终端 / 极客像素",
    tag: "CRT 黑客风",
    colloquialAliases: ["命令行风", "黑客风", "老式CRT显示器风格", "像素风", "绿色荧光字"],
    oneLiner:
      "等宽字体、直角边框、高亮荧光绿/琥珀色字、可选 ASCII 边框装饰——老式 CRT 终端的味道，做监控台和 CLI 官网一绝。",
    backendAnalogy:
      "你的本行：vim + tmux + htop 的美学。命令行 UI 的信息密度与效率，原封不动搬进浏览器。",
    whenToUse: "后端监控台、CLI 工具官网、黑客松页面、极客品牌。",
    pitfalls:
      "荧光绿大面积长时间阅读刺眼，正文用琥珀/灰绿降饱和；扫描线动画要慢；这风格容不下圆角。",
    anatomy: ["等宽字体全程", "直角边框 + 双线描边", "荧光绿/琥珀高亮 + 微弱辉光", "扫描线纹理"],
    annotations: [
      { label: "等宽 + 直角边框", positionClass: "top-3 left-3" },
      { label: "扫描线纹理", positionClass: "bottom-3 left-3" },
      { label: "荧光绿高亮", positionClass: "top-3 right-3" },
    ],
    canvasBgClass: "bg-[#051405]",
    cssSnippet: `.crt {
  background: #051405;
  color: #4ade80;
  font-family: ui-monospace, monospace;
}
.crt::after { /* 扫描线 */
  background: repeating-linear-gradient(
    to bottom, transparent 0 2px,
    rgb(0 0 0 / .25) 2px 4px);
}
.glow { text-shadow: 0 0 8px rgb(74 222 128 / .6); }`,
    prompts: {
      basic:
        "做一个复古终端卡片：黑绿配色、等宽字体、直角边框、荧光绿文字带辉光、扫描线纹理。",
      pro: "实现 CRT 终端风区块：底色 #051405，等宽字体；repeating-linear-gradient 扫描线覆盖层（pointer-events-none）；标题与关键值 #4ade80 + text-shadow 辉光，次要文字降饱和；直角双线描边；可加打字机逐字动画（尊重 prefers-reduced-motion）；正文用琥珀色避免荧光绿疲劳。",
    },
  },

  {
    id: "spotlight-card",
    moduleId: "styles",
    group: G_MODERN,
    enName: "Spotlight Card",
    cnName: "聚光灯卡片",
    tag: "鼠标跟随光斑",
    colloquialAliases: ["聚光灯卡片", "鼠标跟随高光", "光斑卡片", "手电筒效果", "hover 发光卡片"],
    oneLiner: "卡片上叠一层跟着鼠标走的径向光斑，像拿手电筒照过去——暗色 AI 官网的标配高级感。",
    backendAnalogy: "像给链路打上 trace 高亮：光标走到哪一段，哪一段被照亮，其余保持安静。",
    whenToUse: "暗色 SaaS 官网的特性卡、定价卡、Bento 网格；一屏 3~9 张卡时效果最好。",
    pitfalls: "光斑透明度压在 10%~20%，亮过文字就是灾难；触屏没有 hover，退化为静态微光；mousemove 只写 CSS 变量，别触发 React 重渲染。",
    anatomy: ["径向渐变光斑跟随光标", "CSS 变量 --x / --y 定位", "低透明度品牌色光", "边框可同步微光"],
    annotations: [
      { label: "移动鼠标，光斑跟随", positionClass: "top-3 left-3" },
      { label: "光斑透明度 ≤ 20%", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-[#0b1020]",
    cssSnippet: `.spotlight {
  position: relative;
}
.spotlight::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(
    240px circle at var(--x) var(--y),
    rgb(56 189 248 / 0.15),
    transparent 65%
  );
}
/* JS: el.style.setProperty("--x", e.offsetX + "px") */`,
    prompts: {
      basic: "给暗色特性卡加 Spotlight 聚光灯效果：径向渐变光斑跟随鼠标（CSS 变量 --x/--y），品牌色 15% 透明度，240px 半径。",
      pro: "实现 Spotlight Card：mousemove 只更新 CSS 变量（不触发重渲染），radial-gradient(240px circle at var(--x) var(--y), 品牌色/0.15, transparent 65%) 叠在卡片上；边框用同位置 1px 微光同步；触屏与 prefers-reduced-motion 退化为静态微光；光斑不得压过文字对比度。",
    },
  },
  {
    id: "gradient-border",
    moduleId: "styles",
    group: G_MODERN,
    enName: "Gradient Border",
    cnName: "渐变描边",
    tag: "会发光的边框",
    colloquialAliases: ["渐变边框", "发光描边", "彩虹边框", "霓虹边框"],
    oneLiner: "边框不是单色而是一圈渐变：内层实色走 padding-box，外层渐变走 border-box，圆角完好无损。",
    backendAnalogy: "像给 payload 包了一层带元信息的协议头：内容一个字节没动，包装层自带信息量。",
    whenToUse: "AI 产品的主 CTA、Pro 套餐卡、输入框聚焦态；一屏最多一两处才显贵。",
    pitfalls: "border-image 不支持圆角，必须用双 background + 透明 border；满屏渐变边框等于没有重点；光晕副本记得 aria-hidden。",
    anatomy: ["transparent border + 双层 background", "padding-box 实色 / border-box 渐变", "圆角完整保留", "可选 blur 光晕副本"],
    annotations: [
      { label: "双 background 技法", positionClass: "top-3 left-3" },
      { label: "一屏只留一两处", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-[#0b1020]",
    cssSnippet: `.gradient-border {
  border: 1.5px solid transparent;
  border-radius: 16px;
  background:
    linear-gradient(#0b1020, #0b1020) padding-box,
    linear-gradient(135deg, #38bdf8, #818cf8, #f472b6)
      border-box;
}`,
    prompts: {
      basic: "给 Pro 套餐卡加渐变描边：1.5px 透明 border + 双 background（padding-box 实色、border-box 三色渐变），保住 16px 圆角。",
      pro: "实现 Gradient Border：border: 1.5px solid transparent；background 双层（padding-box 面板色 / border-box 135deg 品牌三色渐变）；可选同渐变 blur(12px) 光晕副本垫底（aria-hidden、pointer-events-none）；hover 时光晕透明度 0.4→0.7；一屏最多两处；暗色底才成立。",
    },
  },

  {
    id: "gradient-text",
    moduleId: "styles",
    group: G_MODERN,
    enName: "Gradient Text",
    cnName: "渐变文字",
    tag: "标题会变色",
    colloquialAliases: ["渐变字", "彩虹标题", "彩色文字", "渐变标题"],
    oneLiner: "把渐变当文字颜色：background-clip: text + 透明文字色，AI 产品大标题的标配。",
    backendAnalogy: "像给日志输出上了色：内容一个字节没变，可读性和情绪先到位。",
    whenToUse: "hero 大标题、强调词、品牌字；正文禁用。",
    pitfalls: "必须带 -webkit-background-clip: text 兼容；渐变两端对比度都要过 AA；整段正文渐变是灾难；高对比模式回退纯色。",
    anatomy: ["background-clip: text", "color: transparent", "只给标题级文字", "可加 background-position 流动"],
    annotations: [
      { label: "换配色看情绪变化", positionClass: "top-3 left-3" },
      { label: "正文永远纯色", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.gradient-text {
  background: linear-gradient(90deg, #38bdf8, #818cf8, #f472b6);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`,
    prompts: {
      basic: "hero 大标题用渐变文字：background-clip: text + 透明文字色，品牌三色 90deg 渐变。",
      pro: "实现 Gradient Text：-webkit-background-clip: text 双写兼容；渐变两端与底色对比度均 ≥4.5:1；只用于 display 级标题，正文纯色；可选 background-size 200% + position 动画 8s 流动；forced-colors 与 prefers-contrast 下回退纯色。",
    },
  },
  {
    id: "liquid-glass",
    moduleId: "styles",
    group: G_MODERN,
    enName: "Liquid Glass",
    cnName: "液态玻璃",
    tag: "会折射的厚玻璃",
    colloquialAliases: ["液态玻璃", "苹果玻璃", "厚玻璃", "镜面玻璃"],
    oneLiner: "比普通毛玻璃多三件事：边缘镜面高光、背景提饱和、厚度投影——Apple 2025 的设计语言。",
    backendAnalogy: "像给缓存加了折射层：数据还是那份数据，呈现介质升级了。",
    whenToUse: "导航栏、浮动工具条、播放器控件；必须垫在鲜艳背景上。",
    pitfalls: "高光只在边缘 1px，满屏高光是塑料；backdrop-filter 性能敏感，别叠太多层；文字对比度仍要 AA。",
    anatomy: ["backdrop blur + saturate(180%)", "inset 1px 边缘高光", "外投影托起厚度", "圆角随容器连续"],
    annotations: [
      { label: "拨开关对比两种玻璃", positionClass: "top-3 left-3" },
      { label: "边缘高光只有 1px", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.liquid-glass {
  backdrop-filter: blur(16px) saturate(180%);
  background: rgb(255 255 255 / 0.12);
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / 0.35),
    inset 0 1px 0 rgb(255 255 255 / 0.5),
    0 8px 32px rgb(0 0 0 / 0.18);
}`,
    prompts: {
      basic: "浮动工具条用液态玻璃：backdrop blur(16px) + saturate(180%)，边缘 1px 白色高光，外投影托厚度。",
      pro: "实现 Liquid Glass：backdrop-filter: blur(16px) saturate(180%)；双层 inset 高光（1px 环 + 顶部 1px 亮边）模拟镜面折射；外投影 0 8px 32px 托起厚度；垫在饱和背景上；同屏 backdrop 层 ≤3；文字对比度 AA；不支持 backdrop-filter 时回退半透明实色。",
    },
  },
  {
    id: "holographic",
    moduleId: "styles",
    group: G_MODERN,
    enName: "Holographic Foil",
    cnName: "全息虹彩",
    tag: "宝可梦卡闪膜",
    colloquialAliases: ["全息卡", "虹彩", "闪卡", "镭射膜"],
    oneLiner: "一层 conic 彩虹膜随视角流动，像宝可梦闪卡：收藏卡与会员卡的贵气来源。",
    backendAnalogy: "像 CDN 边缘缓存：同一份内容，换个角度命中不同的光。",
    whenToUse: "会员卡、收藏卡、成就徽章；一屏只放一张主角卡。",
    pitfalls: "彩虹饱和度要压，否则俗；必须随鼠标 / 陀螺仪动，静止虹彩像贴纸；reduced-motion 静态呈现。",
    anatomy: ["conic-gradient 彩虹膜", "随指针倾斜 / 平移", "mix-blend 叠加", "细噪点增加质感"],
    annotations: [
      { label: "移动鼠标，闪膜流动", positionClass: "top-3 left-3" },
      { label: "一屏一张主角卡", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-[#0b1020]",
    cssSnippet: `.foil {
  background: conic-gradient(
    from var(--angle),
    #f87171, #fbbf24, #34d399, #38bdf8, #a78bfa, #f87171
  );
  mix-blend-mode: color-dodge;
  opacity: 0.25;
}
/* JS: --angle 与 tilt 随指针更新 */`,
    prompts: {
      basic: "会员卡加全息虹彩：conic 彩虹膜 mix-blend 叠加，随鼠标倾斜流动，饱和度压低。",
      pro: "实现 Holographic Foil：conic-gradient 彩虹膜 opacity ≤0.3 + mix-blend-mode: color-dodge；mousemove 更新 --angle 与 rotateX/Y（±8deg，只写 CSS 变量）；叠 3% 噪点增加膜感；触屏用陀螺仪或静态；prefers-reduced-motion 静止；一屏一张。",
    },
  },
  {
    id: "dot-grid",
    moduleId: "styles",
    group: G_ATMOS,
    enName: "Dot Grid",
    cnName: "点阵背景",
    tag: "工程师的坐标纸",
    colloquialAliases: ["点阵背景", "网格点背景", "坐标纸背景", "蓝图点阵"],
    oneLiner: "一层等距小圆点铺底，像坐标纸：开发工具官网『专业感』的来源。",
    backendAnalogy: "像日志的 grid 布局：信息还没来，秩序先立住了。",
    whenToUse: "开发者工具 hero、架构图画布、空状态背景。",
    pitfalls: "点要淡（8%~15% 透明度），抢内容就失败；radial-gradient 一行搞定别引图片；边缘用 mask 渐隐。",
    anatomy: ["radial-gradient 1px 圆点", "background-size 等距平铺", "低透明度", "mask 边缘渐隐"],
    annotations: [
      { label: "拖滑杆调间距", positionClass: "top-3 left-3" },
      { label: "点透明度 ≤ 15%", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.dot-grid {
  background-image: radial-gradient(
    circle,
    rgb(15 23 42 / 0.12) 1px,
    transparent 1px
  );
  background-size: 16px 16px;
  mask-image: radial-gradient(ellipse at center, black 40%, transparent 75%);
}`,
    prompts: {
      basic: "hero 背景铺点阵：radial-gradient 1px 圆点、16px 间距、12% 透明度，边缘 mask 渐隐。",
      pro: "实现 Dot Grid 背景：radial-gradient(circle, 墨色/0.12 1px, transparent 1px)，background-size 16px；mask-image 中心实边缘渐隐；点阵只做背景层不承载信息；暗色模式点色换白/0.1；提供 12/16/24px 三档间距 token。",
    },
  },
  {
    id: "vaporwave",
    moduleId: "styles",
    group: G_ATMOS,
    enName: "Vaporwave",
    cnName: "蒸汽波",
    tag: "落日网格棕榈树",
    colloquialAliases: ["蒸汽波", "复古未来", "落日网格", "synthwave"],
    oneLiner: "粉紫落日 + 透视网格地板 + 扫描线：80 年代对未来的想象，复古未来主义的氛围担当。",
    backendAnalogy: "像老终端的磷光余辉：技术过时了，美学留下来了。",
    whenToUse: "音乐 / 活动页、个人主页、彩蛋；做氛围背景而非内容载体。",
    pitfalls: "网格透视用 transform 别上 3D 引擎；文字放落日外否则对比度崩；动画要慢（20s+）。",
    anatomy: ["条纹落日", "perspective 网格地板", "扫描线叠层", "粉紫青三色"],
    annotations: [
      { label: "网格向 horizon 流动", positionClass: "top-3 left-3" },
      { label: "文字避开落日", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-[#1a0b2e]",
    cssSnippet: `.grid-floor {
  background: repeating-linear-gradient(
    to right, #f0abfc 0 1px, transparent 1px 40px
  );
  transform: perspective(200px) rotateX(60deg);
  animation: floor 20s linear infinite;
}
@keyframes floor {
  to { background-position-y: 40px; }
}`,
    prompts: {
      basic: "活动页做蒸汽波背景：条纹落日 + perspective 透视网格 + 粉紫青配色，网格 20s 缓慢流动。",
      pro: "实现 Vaporwave 氛围层：落日用 radial 渐变 + repeating-linear 横条纹裁切；地板 repeating-linear-gradient + perspective(200px) rotateX(60deg)，background-position 20s 循环；叠 2% 扫描线；文字全部放在落日区域外并保 AA；reduced-motion 停网格。",
    },
  },
  {
    id: "memphis",
    moduleId: "styles",
    group: G_ATMOS,
    enName: "Memphis",
    cnName: "孟菲斯",
    tag: "几何糖果纸屑",
    colloquialAliases: ["孟菲斯", "几何拼贴", "糖果纸屑", "80年代几何"],
    oneLiner: "三角、波浪线、圆点随意撒在粉彩底上：80 年代孟菲斯设计组的叛逆，规则就是没有规则。",
    backendAnalogy: "像混沌工程的故障注入：看似乱来，其实每个扰动都有边界。",
    whenToUse: "儿童 / 教育产品、活动页、创意机构官网。",
    pitfalls: "形状是背景层别压文字；颜色 ≤4 种否则脏；撒点要有疏密节奏，均匀分布反而假。",
    anatomy: ["几何形状散点", "粉彩底 + 高饱和点缀", "波浪线与半调点", "形状微旋转"],
    annotations: [
      { label: "点摇一摇重新撒", positionClass: "top-3 left-3" },
      { label: "形状不压文字", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-[#fdf2f8]",
    cssSnippet: `/* 形状用纯 CSS：三角 / 圆 / 波浪 */
.tri {
  width: 0; height: 0;
  border-left: 12px solid transparent;
  border-right: 12px solid transparent;
  border-bottom: 20px solid #f472b6;
  transform: rotate(var(--r));
}`,
    prompts: {
      basic: "活动页加孟菲斯装饰：粉彩底上撒三角 / 圆环 / 波浪线，4 色以内，形状微旋转。",
      pro: "实现 Memphis 装饰层：几何形状（三角/圆环/波浪/半调点）绝对定位散点，疏密有致；色板 ≤4（粉彩底 + 3 高饱和）；形状层 pointer-events-none 不压文字；入场用 spring 微旋转；提供『重撒』随机种子；深色模式降饱和。",
    },
  },
  {
    id: "sketch-handdrawn",
    moduleId: "styles",
    group: G_PRACTICAL,
    enName: "Hand-drawn / Sketch",
    cnName: "手绘草图风",
    tag: "白板上的马克笔",
    colloquialAliases: ["手绘风", "草图风", "白板风", "涂鸦边框"],
    oneLiner: "歪歪扭扭的边框 + 手写体，像 Excalidraw 白板：故意不完美，换来亲切和『还在讨论中』的松弛感。",
    backendAnalogy: "像 RFC 草稿：不追求定稿的精确，先让所有人敢提意见。",
    whenToUse: "头脑风暴工具、教程插画、早期产品官网、错误页。",
    pitfalls: "歪边框用不对称 border-radius 一行实现，别引图库；手写体只给标题；金融 / 医疗等正式场景慎用。",
    anatomy: ["不对称 border-radius 抖边", "手写字体标题", "元素微旋转", "箭头也手绘"],
    annotations: [
      { label: "点重新手绘换一笔", positionClass: "top-3 left-3" },
      { label: "歪得克制：±2deg", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-[#fffdf5]",
    cssSnippet: `.sketch {
  border: 2px solid #1e293b;
  border-radius: 255px 15px 225px 15px /
    15px 225px 15px 255px;
  transform: rotate(-0.5deg);
}`,
    prompts: {
      basic: "白板风卡片：2px 墨色边框 + 不对称 border-radius 抖边，标题手写体，整体微旋转 0.5deg。",
      pro: "实现 Hand-drawn 风格：border-radius 四角不对称（255px 15px 225px 15px / 15px 225px 15px 255px）制造手抖感；元素 rotate ±1deg 内；手写字体仅标题与标注；箭头用 SVG 曲线带抖点；提供随机种子重绘；正文仍用标准字体保可读。",
    },
  },
  {
    id: "pixel-art",
    moduleId: "styles",
    group: G_PRACTICAL,
    enName: "Pixel Art",
    cnName: "像素风",
    tag: "8-bit 复古游戏",
    colloquialAliases: ["像素风", "8bit", "复古游戏风", "马赛克风"],
    oneLiner: "大颗粒像素 + 硬边阴影 + 等宽字体，把界面做成红白机卡带：复古即个性。",
    backendAnalogy: "像定长报文协议：每个比特都在格子里，没有抗锯齿的暧昧。",
    whenToUse: "游戏化产品、彩蛋页、独立开发者主页、成就系统。",
    pitfalls: "image-rendering: pixelated 保硬边；像素字体只给标题 / 数字；表单密集页别用；动画用 steps() 才有帧感。",
    anatomy: ["box-shadow 逐格画像素", "image-rendering: pixelated", "硬投影零模糊", "steps() 阶梯动画"],
    annotations: [
      { label: "换精灵看像素画", positionClass: "top-3 left-3" },
      { label: "steps() 才有帧感", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-[#1a1c2c]",
    cssSnippet: `.pixel {
  width: 4px; height: 4px;
  /* 一格 box-shadow = 一个像素 */
  box-shadow: 4px 0 #f4b41b, 8px 0 #f4b41b, ...;
  image-rendering: pixelated;
}
.bounce {
  animation: hop 0.6s steps(2) infinite;
}`,
    prompts: {
      basic: "成就徽章做像素风：box-shadow 逐格画 8×8 精灵，硬边零模糊，steps(2) 阶梯弹跳。",
      pro: "实现 Pixel Art 风格：精灵用单元素 box-shadow 矩阵绘制（或 SVG shape-rendering: crispEdges）；image-rendering: pixelated；投影零模糊硬偏移；动画一律 steps() 保帧感；像素字体仅标题与数字；色板取自经典 8-bit 调色板（≤16 色）。",
    },
  },
  {
    "id": "card-surface-variants",
    "moduleId": "styles",
    "group": "卡片设计风格",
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
