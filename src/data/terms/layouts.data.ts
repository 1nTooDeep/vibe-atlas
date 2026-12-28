import type { GlossaryTerm } from "../../types/glossary";

const G_GLOBAL = "全局结构与容器";
const G_SECTION = "经典区块排版模式";

/** 模块 03 · 页面布局与骨架（渐近式分组：先全局骨架，后区块模式） */
export const LAYOUTS_TERMS: GlossaryTerm[] = [
  {
    id: "app-shell",
    moduleId: "layouts",
    group: G_GLOBAL,
    enName: "App Shell",
    cnName: "应用外壳",
    tag: "后台圣杯架构",
    colloquialAliases: ["后台架子", "管理后台布局", "圣杯布局", "顶栏加侧栏"],
    oneLiner:
      "固定不动的顶栏 + 左侧导航 + 唯一允许滚动的主内容区——后台管理系统的标准架子。",
    backendAnalogy:
      "像应用的 Chrome 浏览器框：导航/工具栏常驻，只有标签页内容在滚动——框架永不重绘，内容按需更新。",
    whenToUse: "一切管理后台、IDE、邮件客户端等『导航常驻 + 内容滚动』的应用型界面。",
    pitfalls:
      "整页跟着滚会让导航跑飞；侧栏要自己处理内部滚动；小屏时侧栏应折叠成抽屉。",
    anatomy: ["顶栏固定（sticky/fixed）", "侧栏固定 + 独立滚动", "主内容区是唯一滚动源", "小屏侧栏转抽屉"],
    annotations: [
      { label: "滚动主区试试", positionClass: "top-3 left-3" },
      { label: "顶栏侧栏纹丝不动", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.shell {
  height: 100dvh;
  display: grid;
  grid-template:
    "top  top" auto
    "side main" 1fr / auto 1fr;
}
.shell main { overflow-y: auto; }  /* 唯一滚动源 */`,
    prompts: {
      basic:
        "做一个后台应用外壳：固定顶栏 + 左侧栏，右侧主内容区独立滚动，导航不跟随滚动。",
      pro: "实现 App Shell：grid + grid-template-areas（top/side/main），只有 main overflow-y-auto；顶栏带毛玻璃 + 阴影分层；侧栏支持折叠（复用 Collapsible Sidebar）；内容长列表滚动时导航零位移；移动端侧栏转抽屉。",
    },
  },
  {
    id: "container",
    moduleId: "layouts",
    group: G_GLOBAL,
    enName: "Container / Max-Width",
    cnName: "版心限宽容器",
    tag: "内容居中别铺太宽",
    colloquialAliases: ["版心", "内容区限宽", "居中容器", "max-width", "两边留白"],
    oneLiner:
      "在大屏幕显示器上限制内容最大宽度（如 max-w-7xl mx-auto）并水平居中：屏幕再宽，阅读列也保持舒适行长。",
    backendAnalogy:
      "像连接池上限：请求再多，并发宽度恒定，防止布局『拉稀』。",
    whenToUse: "一切正文型页面；仪表盘可放宽到 1440px。",
    pitfalls:
      "行长超 75 字符可读性骤降；断点切换时留白要连续变化，别跳变。",
    anatomy: ["max-w-7xl（1280px）常用", "margin: 0 auto", "左右安全 padding", "背景可全宽、内容限宽"],
    annotations: [
      { label: "切到通栏对比", positionClass: "top-3 left-3" },
      { label: "内容限宽居中", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.container-page {
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: 16px;
}`,
    prompts: {
      basic:
        "页面内容用 max-width: 1280px 居中容器，背景色通栏铺满，左右留 16px 安全边距。",
      pro: "建立容器体系：正文容器 max-w-3xl（72ch 行长）、页面容器 max-w-7xl；背景层全宽、内容层限宽的双层结构；断点间 padding 用 clamp(16px, 4vw, 48px) 连续缩放；演示超宽屏下不拉稀的对比。",
    },
  },
  {
    id: "sticky-header",
    moduleId: "layouts",
    group: G_GLOBAL,
    enName: "Sticky Header vs Fixed",
    cnName: "吸顶导航栏",
    tag: "滚到顶就粘住",
    colloquialAliases: ["吸顶", "粘性导航", "滚动固定头部", "sticky顶栏", "粘住不动的导航栏"],
    oneLiner:
      "平时随页面滚动，滚到指定位置才吸顶粘住，且不脱离文档流——与 Fixed（永远钉死、易遮挡内容）是两种定位哲学。",
    backendAnalogy:
      "像常驻内存的索引页：内容怎么翻页，目录始终可达。",
    whenToUse: "长列表、文档站、电商详情页——随时需要跳转的页面。",
    pitfalls:
      "吸顶后要处理内容遮挡（scroll-margin-top）；吸顶本身别太高，超过 72px 太占屏。",
    anatomy: ["position: sticky; top: 0", "先随文档滚，到顶才吸附", "占位不脱离文档流", "通常配毛玻璃"],
    annotations: [
      { label: "在框内滚动试试", positionClass: "top-3 left-3" },
      { label: "导航先滚后吸", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.header {
  position: sticky;
  top: 0;
  backdrop-filter: blur(10px);
}
section { scroll-margin-top: 72px; }`,
    prompts: {
      basic:
        "页面头部用 position: sticky 吸顶，滚动时保持可见，配合毛玻璃背景。",
      pro: "实现 sticky 导航：top-0 吸顶 + backdrop blur；滚动超过 8px 时自动加阴影与压缩高度（120ms 过渡）；锚点跳转目标设置 scroll-margin-top 防遮挡；与 fixed 方案的区别在对照实验室可对比。",
    },
    versusGroup: "positioning",
  },
  {
    id: "master-detail",
    moduleId: "layouts",
    group: G_GLOBAL,
    enName: "Master-Detail",
    cnName: "主从分栏布局",
    tag: "左列表右详情",
    colloquialAliases: ["主从布局", "列表加详情", "左侧列表右侧详情", "邮件客户端布局"],
    oneLiner:
      "左侧固定宽度列表（Master）+ 右侧详情/工作区（Detail）：邮件客户端、日志查看器、AI 对话界面的标准骨架。",
    backendAnalogy:
      "像主从复制：Master 提供索引与选择，Detail 按 selectedId 拉取并渲染详情——点击列表就是一次主键查询。",
    whenToUse: "运维台、工单系统、Chat 工作台、文件管理器——浏览与处理并存的界面。",
    pitfalls:
      "移动端 Detail 要转为全屏覆盖或抽屉；列表选中态要清晰；Detail 为空时要有空状态兜底。",
    anatomy: ["左列固定宽（280~360px）", "选中项高亮同步右侧", "Detail 独立滚动", "窄屏 Detail 转全屏/抽屉"],
    annotations: [
      { label: "点击列表切换详情", positionClass: "top-3 left-3" },
      { label: "详情区独立", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.master-detail {
  display: grid;
  grid-template-columns: 200px 1fr;
}
.master { overflow-y: auto; }
.detail { overflow-y: auto; }`,
    prompts: {
      basic:
        "做一个主从分栏布局：左侧 280px 列表可选中高亮，右侧详情区跟随切换。",
      pro: "实现 Master-Detail：左列固定宽 + 选中项高亮（accent 边）+ 列表独立滚动；右侧 Detail 头部固定 + 内容独立滚动，空态兜底；键盘上下键切换选中；<768px 时 Detail 变为全屏覆盖层并带返回按钮；选中状态与 URL 参数同步。",
    },
  },
  {
    id: "hero-section",
    moduleId: "layouts",
    group: G_SECTION,
    enName: "Hero Section",
    cnName: "首屏英雄区",
    tag: "第一屏的门面",
    colloquialAliases: ["首屏", "英雄区", "banner大图", "头图区", "网站最上面的大宣传栏"],
    oneLiner:
      "官网最顶部的门面区域：大标题（Hook）+ 一句话副标题 + 主行动按钮（CTA）+ 右侧配图/Demo，3 秒内说清『你是谁、我能干嘛』。",
    backendAnalogy:
      "README 的首段：项目一句话简介 + 徽章 + 快速开始，决定了别人读不读下去。",
    whenToUse: "官网首页、产品落地页、活动页顶部。",
    pitfalls: "别塞导航以下所有东西；标题超两行、CTA 超两个都会稀释注意力。",
    anatomy: ["超大标题（clamp 2~4rem）", "一句话副标题", "主次两个 CTA", "背景图/渐变氛围层"],
    annotations: [
      { label: "大标题 ≤ 2 行", positionClass: "top-3 left-3" },
      { label: "唯一主 CTA", positionClass: "bottom-11 left-3" },
      { label: "氛围背景层", positionClass: "bottom-3 right-3" },
    ],
    canvasBgClass: "bg-slate-100",
    cssSnippet: `.hero {
  min-height: 72svh;
  display: grid;
  place-items: center;
}`,
    prompts: {
      basic:
        "做一个 Hero 首屏：居中大标题 + 副标题 + 主 CTA 按钮 + 底部辅助链接，背景用柔和渐变。",
      pro: "实现响应式 Hero：标题 clamp(2rem, 6vw, 4rem) 且 ≤2 行；主 CTA（高对比实色）+ 次 CTA（幽灵按钮）；背景 mesh 渐变 + 极缓漂浮光斑；移动端字号与间距按比例缩放；LCP 元素优先加载，动效尊重 prefers-reduced-motion。",
    },
  },
  {
    id: "split-screen",
    moduleId: "layouts",
    group: G_SECTION,
    enName: "Split Screen",
    cnName: "左右分屏",
    tag: "一分为二的对比布局",
    colloquialAliases: ["分屏", "左右布局", "双栏", "左图右表单", "对比布局"],
    oneLiner:
      "左右 50/50 或 40/60 分割：一侧放视觉氛围图，一侧放核心操作区——常见于登录页与产品介绍，天然适合『讲 A 展示 B』。",
    backendAnalogy:
      "像主从架构：一边负责输入（文案），一边负责输出（演示），职责分离。",
    whenToUse: "登录/注册页、产品官网（文字+截图）、编辑器预览、对比页。",
    pitfalls:
      "两侧内容重量要均衡；移动端必须堆叠且决定谁在上（通常内容优先）。",
    anatomy: ["50/50 或 60/40 分栏", "分隔处对齐基线", "一侧可 sticky", "移动端纵向堆叠"],
    annotations: [
      { label: "悬停分隔区会呼吸", positionClass: "top-3 left-3" },
      { label: "移动端纵向堆叠", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.split { display: grid; grid-template-columns: 1fr 1fr; }
@media (max-width: 768px) {
  .split { grid-template-columns: 1fr; }
}`,
    prompts: {
      basic:
        "做一个左右分屏首屏：左侧标题文案 + CTA，右侧产品演示区，移动端自动上下堆叠。",
      pro: "实现 split screen：桌面 grid 1.1fr/1fr，两侧内容垂直居中；右侧演示面板 sticky；悬停分隔区时左右 flex 权重微调（54/46）产生呼吸感；移动端按『文案在上、演示在下』堆叠并保持 CTA 首屏可见。",
    },
  },
  {
    id: "collapsible-sidebar",
    moduleId: "layouts",
    group: G_SECTION,
    enName: "Collapsible Sidebar",
    cnName: "可折叠侧边栏",
    tag: "能收成图标的侧栏",
    colloquialAliases: ["侧边栏", "侧导航", "折叠面板", "汉堡侧栏", "能收起成只剩图标的侧栏"],
    oneLiner:
      "桌面端可一键在『完整文字+图标（240px）』与『仅图标（64~72px）』之间切换，移动端则变成汉堡菜单触发的抽屉。",
    backendAnalogy:
      "像服务的常驻 sidecar 进程：主流程旁边一直挂着，可按需扩缩容。",
    whenToUse: "后台管理、文档站、IDE 类产品。",
    pitfalls:
      "折叠动画别用 width 突变（会闪烁），要配过渡与内容防溢出；移动端必须转 Drawer。",
    anatomy: ["Desktop 展开 240~280px", "折叠态仅图标（72px）", "分组标题 + 项", "移动端转为抽屉"],
    annotations: [
      { label: "点击收起 / 展开", positionClass: "top-3 left-3" },
      { label: "窄屏会转抽屉", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `.sidebar { width: 260px; transition: width .25s ease; }
.sidebar.collapsed { width: 72px; }`,
    prompts: {
      basic:
        "做一个可折叠侧边栏：展开 260px，收起 72px 只留图标，带平滑过渡。",
      pro: "实现 collapsible sidebar：桌面 260px↔72px 平滑过渡（width 250ms ease），折叠后图标带 tooltip；分组标题折叠时缩为分隔线；<768px 自动转为遮罩抽屉（复用 Drawer 组件）；记住用户折叠偏好（localStorage）。",
    },
  },
  {
    id: "masonry",
    moduleId: "layouts",
    group: G_SECTION,
    enName: "Masonry Layout",
    cnName: "瀑布流布局",
    tag: "高低错落排列",
    colloquialAliases: ["瀑布流", "砌体布局", "Pinterest布局", "小红书那种格子", "图片墙"],
    oneLiner:
      "列宽相等但每张卡片高度自适应内容、紧密向上拼接不留空白行——像小红书那种高低不一错落排列的格子。",
    backendAnalogy:
      "像哈希分片：新数据按最短列（最空闲分片）落位，各列自然均衡。",
    whenToUse: "图片站、灵感收集、商品列表等卡片高度天然不齐的场景。",
    pitfalls:
      "纯 CSS columns 是竖序（阅读顺序打乱），要横序需 JS 方案；区别于标准 Grid 的等高对齐；item 别设固定高。",
    anatomy: ["3~4 列定宽", "按列最短优先落位", "卡片高度自适应", "gap 统一"],
    annotations: [
      { label: "各列高度交错", positionClass: "top-3 left-3" },
      { label: "按最短列落位", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `.masonry { columns: 3 240px; column-gap: 16px; }
.masonry > * {
  break-inside: avoid;
  margin-bottom: 16px;
}`,
    prompts: {
      basic:
        "用 CSS columns 实现瀑布流：3 列、16px 列距，卡片高度随内容自适应、不截断。",
      pro: "实现瀑布流图墙：CSS columns 3 列（<768px 2 列），break-inside: avoid；卡片高度由内容决定并预置多种占位高度演示交错；滚动加载时按最短列插入；如需严格横序请注释说明 JS 方案取舍。",
    },
  },
  {
    id: "responsive-breakpoints",
    moduleId: "layouts",
    group: G_SECTION,
    enName: "Responsive Breakpoints",
    cnName: "响应式断点",
    tag: "电脑三列手机一列",
    colloquialAliases: ["断点", "响应式", "媒体查询", "电脑三列平板两列手机一列", "移动端适配"],
    oneLiner:
      "根据屏幕宽度（Tailwind 默认 sm/md/lg/xl）自动重排网格列数或隐藏次要元素——电脑三列、平板两列、手机一列。",
    backendAnalogy:
      "像按请求量自动扩缩容的阈值：不到阈值不改架构，超过才切换拓扑。",
    whenToUse: "所有正式产品。移动优先是默认姿势。",
    pitfalls:
      "别按设备硬编码（iPhone X 之类），按内容变化定断点；断点间留过渡态，别只有两个形态。",
    anatomy: ["移动优先 min-width", "sm 640 / md 768 / lg 1024 / xl 1280", "断点只调布局不换语义", "触屏目标 ≥ 44px"],
    annotations: [
      { label: "切 Desktop/Tablet/Mobile", positionClass: "top-3 left-3" },
      { label: "画布真实缩窄坍缩", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.grid-demo { grid-template-columns: 1fr; } /* 移动优先 */
@media (min-width: 768px) {
  .grid-demo { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .grid-demo { grid-template-columns: repeat(3, 1fr); }
}`,
    prompts: {
      basic:
        "按移动优先实现响应式栅格：默认 1 列，md 2 列，lg 3 列。",
      pro: "实现断点演示器：Desktop/Tablet/Mobile 三档图标按钮切换，画布容器真实缩窄（340/240/150px），内部 3 列网格自动坍缩为 2/1 列并带过渡动画；断点定义与 Tailwind 默认对齐（sm 640/md 768/lg 1024/xl 1280）；每个档位标注当前断点名与像素宽度。",
    },
  },
  {
    id: "sticky-action-bar",
    moduleId: "layouts",
    group: G_SECTION,
    enName: "Sticky Action Bar",
    cnName: "底部吸底操作栏",
    tag: "长表单救命栏",
    colloquialAliases: ["吸底操作栏", "底部固定按钮", "批量操作条", "已选N项", "sticky footer"],
    oneLiner:
      "长表单/长列表底部的常驻操作区：[取消][保存草稿][提交] 不随滚动消失；表格勾选行后还会弹出 [已选 3 项｜导出｜删除] 的批量操作条。",
    backendAnalogy:
      "像事务的提交按钮永远在触手可及的地方：无论滚到哪里，commit 都不会丢。",
    whenToUse: "长表单、多步配置、可多选表格——主操作必须随时可达的场景。",
    pitfalls:
      "吸底栏别遮住最后一段内容（内容底部加 padding-bottom 补偿）；按钮数量 ≤3；批量条要有全选/清空。",
    anatomy: ["sticky bottom-0 常驻", "内容区 padding-bottom 补偿", "多选时切换为批量条", "主按钮右对齐"],
    annotations: [
      { label: "滚动内容试试", positionClass: "top-3 left-3" },
      { label: "勾选行看批量条", positionClass: "bottom-12 left-3" },
    ],
    canvasBgClass: "bg-white",
    cssSnippet: `.action-bar {
  position: sticky;
  bottom: 0;
  box-shadow: 0 -4px 16px rgb(2 6 23 / .08);
}
.content { padding-bottom: 64px; } /* 防遮挡 */`,
    prompts: {
      basic:
        "长表单底部加吸底操作栏：[取消][保存草稿][提交]，内容区加 padding-bottom 防遮挡。",
      pro: "实现吸底操作栏：sticky bottom-0 + 顶部阴影分层；内容区 padding-bottom 防遮挡；表格勾选行后切换为批量操作条（已选 N 项 · 导出 · 删除·标红 + 清空），全选/清空齐备；按钮 ≤3 个主按钮右对齐；出现/消失带 spring 上滑动画。",
    },
  },

  {
    id: "container-queries",
    moduleId: "layouts",
    group: G_GLOBAL,
    enName: "Container Queries",
    cnName: "容器查询",
    tag: "组件看自己的宽度",
    colloquialAliases: ["容器查询", "组件级响应式", "@container", "按容器变形态"],
    oneLiner: "组件按『自己所在容器』的宽度变形态，而不是视口——同一张卡片放侧栏是竖排，放主区是横排。",
    backendAnalogy: "像微服务只关心自己的资源配额，不关心整台物理机多大：局部自治，全局解耦。",
    whenToUse: "可复用卡片、侧栏/主区两栖组件、仪表盘 widgets；组件库的响应式正解。",
    pitfalls: "容器必须先声明 container-type: inline-size；查询的是容器不是自己；别和视口媒体查询混着管同一件事。",
    anatomy: ["container-type: inline-size", "@container (min-width: …)", "组件内部自切换形态", "与视口查询各司其职"],
    annotations: [
      { label: "拖滑杆改容器宽度", positionClass: "top-3 left-3" },
      { label: "过阈值自动换形态", positionClass: "bottom-3 left-3" },
    ],
    canvasBgClass: "bg-slate-50",
    cssSnippet: `.card-wrap {
  container-type: inline-size;
}
@container (min-width: 280px) {
  .card { flex-direction: row; }
}`,
    prompts: {
      basic: "卡片组件用容器查询：container-type: inline-size，容器 ≥280px 时从竖排切横排。",
      pro: "实现 Container Queries：外层 container-type: inline-size（可加 container-name）；@container 断点驱动卡片堆叠/横排/隐藏次要信息三档形态；组件不读视口宽度，放侧栏或主区都自适应；Tailwind v4 用 @container 与 @min-* 工具类；与视口媒体查询分工：视口管页面骨架，容器管组件形态。",
    },
  },
  {
    id: "command-palette",
    moduleId: "layouts",
    group: "导航与页面定位",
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
    moduleId: "layouts",
    group: "导航与页面定位",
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
    id: "tabs",
    moduleId: "layouts",
    group: "导航与页面定位",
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
];
