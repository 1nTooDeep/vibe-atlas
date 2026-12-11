import type { GlossaryTerm } from "../../types/glossary";

const G_TYPE = "字体排版纪律";
const G_COLOR = "色彩工程化规范";

/** 模块 06 · 字体排版与色彩系统（渐近式分组：先排版纪律，后色彩工程） */
export const TYPOGRAPHY_TERMS: GlossaryTerm[] = [
  {
    id: "font-families",
    moduleId: "typography",
    group: G_TYPE,
    enName: "Sans / Serif / Monospace",
    cnName: "字体三兄弟",
    tag: "无衬线 / 衬线 / 等宽",
    colloquialAliases: ["字体选择", "衬线体", "等宽字体", "换个字体"],
    oneLiner:
      "Sans-serif（Inter/苹方）干净现代，适合 UI 正文；Serif（Playfair/宋体）有文艺杂志感，适合大标题；Monospace 等宽字体每个字符同宽，必用于代码、ID、时间戳、IP 地址。",
    backendAnalogy:
      "JSON/YAML/Markdown 的分工：都是文本，语法气质决定适用场景。",
    whenToUse:
      "UI 用 sans（Inter/Noto）；编辑风标题用 serif（Playfair）；代码与数字用 mono。",
    pitfalls: "同屏别超 3 个字体家族；中文 serif 注意 webfont 体积（几 MB 级）。",
    anatomy: ["--font-sans 默认", "--font-serif 标题点缀", "--font-mono 代码/数字/ID", "行高：标题 1.1 正文 1.7"],
    annotations: [
      { label: "三字体切换对比", positionClass: "top-3 left-3" },
      { label: "mono 用于代码与 ID", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `body   { font-family: Inter, "Noto Sans SC", sans-serif; }
.title { font-family: "Playfair Display", serif; }
.code  { font-family: ui-monospace, monospace; }  /* 代码/ID/时间戳 */`,
    prompts: {
      basic:
        "建立字体体系：UI 用 Inter + Noto Sans SC，编辑风标题用 Playfair Display，代码用等宽字体。",
      pro: "实现字体三轨体系：--font-sans（Inter + Noto Sans SC 兜底）、--font-serif（Playfair Display 仅用于英文点缀标题，中文回落 Noto Serif SC）、--font-mono；标题行高 1.15、正文 1.75；同屏字体家族 ≤3；webfont 用 font-display: swap 防白屏。",
    },
  },
  {
    id: "tabular-numbers",
    moduleId: "typography",
    group: G_TYPE,
    enName: "Tabular Numbers",
    cnName: "等宽数字",
    tag: "数字不跳动的表格",
    colloquialAliases: ["等宽数字", "数字对齐", "数字每秒跳动时别左右抖动", "tabular-nums", "做看板必学"],
    oneLiner:
      "普通字体里 1 比 8 窄，倒计时或实时 QPS 监控刷新时整行文字会左右晃动——font-variant-numeric: tabular-nums 让所有数字占宽立刻锁定一致。",
    backendAnalogy:
      "格式化输出用 %8.2f 固定宽度：数值再变，列宽恒定。",
    whenToUse: "数据表格、计时器、仪表盘指标、价格跳动——后端做看板必学。",
    pitfalls: "正文段落别用（太松散）；与比例数字混排时统一风格。",
    anatomy: ["font-variant-numeric: tabular-nums", "Tailwind 类 tabular-nums", "配支持 tnum 的字体", "实时数字必开"],
    annotations: [
      { label: "左右两列对比跳动", positionClass: "top-3 left-3" },
      { label: "右列已开启等宽", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.metric {
  font-variant-numeric: tabular-nums;
}`,
    prompts: {
      basic: "仪表盘数字开启 tabular-nums 等宽数字，刷新时列不跳动。",
      pro: "为数据展示建立数字规范：所有表格、指标卡、计时器 font-variant-numeric: tabular-nums；数字变化用 300ms 数值滚动动画；正文与数据区字体分离；提供开启/关闭的并排对比（带实时自增数据）。",
    },
  },
  {
    id: "visual-hierarchy",
    moduleId: "typography",
    group: G_TYPE,
    enName: "Visual Hierarchy",
    cnName: "视觉层级",
    tag: "字号字重灰度三杠杆",
    colloquialAliases: ["文字层级", "信息层级", "别所有字都一样大一样黑", "字重对比"],
    oneLiner:
      "通过字号差 + 字重差（Bold vs Regular）+ 灰度差（slate-900 主标题 vs slate-500 辅助说明）让用户 1 秒扫出重点，而不是靠五颜六色去强调。",
    backendAnalogy:
      "日志级别 ERROR/WARN/INFO：格式相同，权重不同，扫一眼就知道先看哪行。",
    whenToUse: "卡片、表单、设置页——信息密度高又怕乱的地方。",
    pitfalls:
      "全加粗 = 全重点 = 没重点；层级梯度至少 1.4 倍字号差或 200 字重差。",
    anatomy: ["标题 600~700", "正文 400 slate-600", "辅助 400 slate-400 小 2 号", "主次字号 ≥ 1.4 倍"],
    annotations: [
      { label: "三杠杆拉开层级", positionClass: "top-3 left-3" },
      { label: "一键拍平对比", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `h1   { font-size: 24px; font-weight: 700; }
body { font-size: 14px; font-weight: 400; color: #475569; }
.meta{ font-size: 12px; color: #94a3b8; }`,
    prompts: {
      basic:
        "用字号/字重/灰度三层杠杆组织卡片信息：标题 700、正文 400 slate-600、辅助说明 12px slate-400。",
      pro: "建立文字层级规范：H1 24/700/slate-900，H2 16/600，正文 14/400/slate-600，辅助 12/400/slate-400；提供『扁平化开关』演示去掉层级后的可读性崩塌；同级信息对齐同一网格基线（4px 栅格）。",
    },
  },
  {
    id: "leading-tracking",
    moduleId: "typography",
    group: G_TYPE,
    enName: "Leading & Tracking",
    cnName: "行高与字距",
    tag: "排版的呼吸感",
    colloquialAliases: ["行高", "字距", "文字太挤", "行间距", "leading"],
    oneLiner:
      "大标题要收紧字距（tracking-tight）和行高（leading-tight）显得紧凑有力；长段落正文要放宽行高（leading-relaxed）才好读。",
    backendAnalogy:
      "像日志格式化：标题是单行摘要（紧凑无换行），正文是多行详情（留足行距才可扫读）——密度决定排版参数。",
    whenToUse: "任何多行文本：标题 ≥24px 收紧；正文与说明放宽；中文正文建议 1.7~1.8 行高。",
    pitfalls:
      "中文别用负字距（会糊）；行高压到 1.2 以下多行必挤；字距/行高要与字号联动，不是全局常数。",
    anatomy: ["标题 tracking-tight + leading-tight", "正文 leading-relaxed（1.7+）", "中文避免负字距", "参数随字号联动"],
    annotations: [
      { label: "切换 紧凑/舒展", positionClass: "top-3 left-3" },
      { label: "看标题与正文的差别", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.display { letter-spacing: -0.02em; line-height: 1.1; }
.body   { line-height: 1.75; }  /* 中文正文 1.7~1.8 */`,
    prompts: {
      basic:
        "标题用 tracking-tight + leading-tight，正文用 leading-relaxed，形成紧凑与呼吸的对比。",
      pro: "建立排版节奏 token：Display 级（≥32px）tracking-tight leading-[1.1]；H2 leading-snug；正文 1.75 行高；中文文案禁用负字距；行高随字号用 CSS 变量联动；提供 紧凑/舒展 切换演示排版呼吸感。",
    },
  },
  {
    id: "line-clamp",
    moduleId: "typography",
    group: G_TYPE,
    enName: "Line Clamp / Truncate",
    cnName: "文本截断",
    tag: "溢出自动省略号",
    colloquialAliases: ["省略号", "文字太长自动变成省略号", "截断", "单行省略", "别把卡片撑爆"],
    oneLiner:
      "后端返回字段长度不可控：truncate 单行省略、line-clamp-2 最多两行省略——别把卡片撑爆。",
    backendAnalogy:
      "像 API 的分页参数：不管数据多长，展示层只取前 N 个——truncate 是文字世界的 LIMIT。",
    whenToUse: "卡片标题、列表摘要、用户简介等长度不可控的文本。",
    pitfalls:
      "被截断的关键信息要提供完整查看路径（tooltip/详情页）；别对带操作按钮的文本做 clamp（会截掉按钮）。",
    anatomy: ["truncate：单行 + …", "line-clamp-N：N 行 + …", "配合 title/tooltip 看全文", "flex 子项要 min-w-0"],
    annotations: [
      { label: "切换截断模式", positionClass: "top-3 left-3" },
      { label: "悬停可看全文", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.one-line { overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap; }
.two-lines { display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden; }`,
    prompts: {
      basic:
        "卡片标题用 truncate 单行省略，摘要用 line-clamp-2 两行省略，溢出显示省略号。",
      pro: "实现文本截断规范：标题 truncate、摘要 line-clamp-2；flex 布局内记得 min-w-0 防止撑爆；截断文本悬停显示完整 tooltip；标题链接可进入详情看全文；中英文混排截断位置自然。",
    },
  },
  {
    id: "semantic-colors",
    moduleId: "typography",
    group: G_COLOR,
    enName: "Semantic Colors",
    cnName: "语义化配色",
    tag: "成功 / 警告 / 错误 / 信息",
    colloquialAliases: ["语义颜色", "状态色", "别直接写死红色绿色", "报错红色"],
    oneLiner:
      "别直接写死『红色/绿色』，而是在系统里定义语义角色：Primary（主品牌色，全页唯一行动焦点）、Muted（次要灰）、Success（成功）、Warning（警告）、Destructive（危险删除）。",
    backendAnalogy:
      "HTTP 状态码：2xx/4xx/5xx 各管一摊，客户端按语义处理而不是猜。",
    whenToUse: "按钮、表单校验、通知、图表状态。",
    pitfalls:
      "红色仅保留给错误/危险（Destructive），营销促销别抢用；色盲用户要配图标双编码。",
    anatomy: ["四语义 × (底/边/文) 三件套", "底 8% 边 30% 文深色", "暗色模式单独校准", "图标 + 颜色双编码"],
    annotations: [
      { label: "四语义并列", positionClass: "top-3 left-3" },
      { label: "颜色 + 图标双编码", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `:root {
  --primary: #4f46e5;  --muted: #64748b;
  --success: #16a34a;  --warning: #d97706;
  --destructive: #dc2626;
}
.alert-success {
  background: rgb(22 163 74 / .08);
  border-color: rgb(22 163 74 / .3);
  color: #166534;
}`,
    prompts: {
      basic:
        "定义语义色 token：primary/muted/success/warning/destructive 五组，各配 底 8% + 边 30% + 深色文字 三件套。",
      pro: "实现语义色系统：五语义 token（含 hover 深化档）+ 暗色模式映射；所有状态反馈组件（Alert/Toast/Badge/表单校验）统一消费 token；颜色永远配图标双编码（色盲友好）；禁止在装饰场景挪用 destructive 红。",
    },
  },
  {
    id: "dark-mode-surface",
    moduleId: "typography",
    group: G_COLOR,
    enName: "Dark Mode Surface Elevation",
    cnName: "暗黑表面灰阶",
    tag: "提亮不加深",
    colloquialAliases: ["深色模式", "暗黑模式别用纯黑", "dark surface", "夜间模式配色", "深灰阶递进"],
    oneLiner:
      "暗黑模式别用纯黑 #000000：纯黑配纯白刺眼且看不出阴影。专业暗黑模式（Discord / GitHub Dark）采用深灰阶递进——底层画布最深（#0B0F19），卡片稍浅（#111827），悬浮弹窗更浅（#1F2937），用亮度差代替阴影表现层级。",
    backendAnalogy:
      "灰度发布的环境标识：staging 比 prod 更『暗』，一眼分辨所在层级。",
    whenToUse: "暗色主题的一切分层：页面底 → 卡片 → 浮层。",
    pitfalls:
      "纯黑 #000 会刺眼且无法表达层级；阴影在暗色里失效，要换边框/提亮；饱和色要降度防荧光感。",
    anatomy: ["底 #0B0F19 → 面 #111827 → 浮层 #1F2937", "浮层用 1px 亮边框", "主色降低饱和度", "文字用 slate 三档"],
    annotations: [
      { label: "越浮越亮", positionClass: "top-3 left-3" },
      { label: "亮边框替代阴影", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-[#0b1220]",
    cssSnippet: `.theme-dark {
  --surface-0: #0b0f19;  /* 底层画布最深 */
  --surface-1: #111827;  /* 卡片稍浅 */
  --surface-2: #1f2937;  /* 悬浮弹窗更浅 */
}
.card {
  background: var(--surface-1);
  border: 1px solid rgb(255 255 255 / .06);
}`,
    prompts: {
      basic:
        "暗色模式用三级表面色：页面底 #0b0f19、卡片 #111827、浮层 #1f2937，浮层加 1px 亮边框。",
      pro: "实现暗色表面体系：三级 surface token 越浮越亮，层级靠提亮 + 1px rgba(255,255,255,.06~.1) 边框表达（阴影失效）；品牌色暗色下降饱和 15%；文字用 slate-100/300/400 三档；提供明暗切换演示层级映射关系。",
    },
  },
  {
    id: "color-rule-60-30-10",
    moduleId: "typography",
    group: G_COLOR,
    enName: "60-30-10 Rule",
    cnName: "60-30-10 配色法则",
    tag: "三色占比约束",
    colloquialAliases: ["60-30-10", "配色法则", "配色好看点", "主色调占比"],
    oneLiner:
      "限制 AI 的配色输入：60% 中性背景 + 30% 辅助卡片/文字 + 10% 唯一高饱和主行动色——给了这个词，AI 就不会再给你五颜六色的按钮。",
    backendAnalogy:
      "像资源配额：主色只有 10% 的预算，花在唯一的关键路径（CTA）上；滥用即超支，层级立刻崩。",
    whenToUse: "任何页面配色评审；让 AI『配色好看点』时，把这条规则写进 Prompt。",
    pitfalls:
      "10% 强调色必须只给主 CTA（次按钮用描边/幽灵样式）；辅助色用同色系深浅而不是多个色相；中性色占大头才稳。",
    anatomy: ["60% 中性背景", "30% 辅助层（卡片/文字）", "10% 唯一强调色", "强调色只给主 CTA"],
    annotations: [
      { label: "切换 合规/违规", positionClass: "top-3 left-3" },
      { label: "10% 只给主 CTA", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `/* 60-30-10 */
.page { background: #f8fafc; }              /* 60% 中性 */
.card { background: #fff; color: #334155; } /* 30% 辅助 */
.cta  { background: #4f46e5; }              /* 10% 强调，唯一 */`,
    prompts: {
      basic:
        "按 60-30-10 法则给页面配色：60% 中性背景 + 30% 辅助卡片文字 + 10% 唯一高饱和主行动色。",
      pro: "实现 60-30-10 对照演示：合规版（中性 60% / 辅助 30% / 单一 indigo CTA 10%）vs 违规版（五个彩色按钮同屏）；占比徽标 60/30/10 标注；次按钮一律描边幽灵样式；强调色全页唯一并写入 token；违规版标注超支的颜色。",
    },
  },
  {
    id: "contrast-ratio",
    moduleId: "typography",
    group: G_COLOR,
    enName: "Contrast Ratio (WCAG)",
    cnName: "对比度与可读性",
    tag: "WCAG AA 4.5:1",
    colloquialAliases: ["对比度", "可读性", "WCAG", "浅灰配浅灰", "黄底白字"],
    oneLiner:
      "浅灰底配浅灰字、黄底配白字之所以瞎眼，是对比度低于 3:1——WCAG AA 要求正文至少 4.5:1，给 AI 点名这个数字。",
    backendAnalogy:
      "像信噪比：低于阈值信息就被噪声淹没；4.5:1 是可读性的最低信噪比标准。",
    whenToUse: "一切文字与背景组合；写 Prompt 时直接要求『正文对比度 ≥ 4.5:1 (WCAG AA)』。",
    pitfalls:
      "大字号（≥24px）可放宽到 3:1；对比度不是越黑越好，纯黑底纯白字长时间阅读刺眼；禁用色组合要写进 lint。",
    anatomy: ["正文 ≥ 4.5:1 (AA)", "大字 ≥ 3:1", "AAA 7:1 更佳", "禁用组合入 lint"],
    annotations: [
      { label: "四组并排对比", positionClass: "top-3 left-3" },
      { label: "徽标标注比值", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `/* WCAG AA */
.good { background: #fff; color: #0f172a; } /* 16.7:1 */
.ok   { background: #fff; color: #64748b; } /* 4.8:1  */
.bad  { background: #fde047; color: #fff; } /* 1.9:1 ✗ */`,
    prompts: {
      basic:
        "正文对比度必须 ≥ 4.5:1（WCAG AA），给出达标与不达标的组合对照。",
      pro: "实现对比度演示器：四组 文字/背景 组合并排（16.7:1 AAA / 6.9:1 AA / 3.9:1 大字级 / 1.9:1 不可读），徽标用语义色标注通过与否；注明 AA 正文 4.5:1、大字 3:1、AAA 7:1；不达标组合提供修复建议（加深文字或换底色）；把禁用组合写进样式 lint 规则。",
    },
  },

  {
    id: "fluid-type",
    moduleId: "typography",
    group: G_TYPE,
    enName: "Fluid Type",
    cnName: "流式字号",
    tag: "一行 clamp 走天下",
    colloquialAliases: ["流式字号", "clamp 字号", "自适应字体", "连续缩放字号"],
    oneLiner: "clamp(最小, 首选, 最大) 一行让字号随视口连续缩放，不再写一堆断点跳变。",
    backendAnalogy: "像限流器的三参数：保底流量、弹性区间、上限封顶——字号也有自己的 SLA。",
    whenToUse: "hero 标题、display 级文字；正文仍用固定档位保可读。",
    pitfalls: "首选值用 rem + vw 混合（纯 vw 会无视用户字号设置）；最小值别低于 16px 正文线；clamp 管字号不管行高。",
    anatomy: ["clamp(min, preferred, max)", "首选 = rem + vw 混合", "连续缩放无跳变", "正文保持固定档"],
    annotations: [
      { label: "拖滑杆模拟视口", positionClass: "top-3 left-3" },
      { label: "上下限封顶保底", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `h1 {
  font-size: clamp(1.5rem, 1rem + 2.5vw, 3rem);
}
/* 320px 视口 → 24px；1440px → 48px 封顶 */`,
    prompts: {
      basic: "hero 标题用流式字号：clamp(1.5rem, 1rem + 2.5vw, 3rem)，随视口连续缩放。",
      pro: "实现 Fluid Type：display 级标题 clamp(1.5rem, 1rem + 2.5vw, 3rem)；首选值 rem+vw 混合尊重用户字号设置；正文固定 16px 档不流式；行高用 unitless 比例随字号联动；提供 320/768/1440 三档验收截图；缩放 200% 仍可读。",
    },
  },
];
