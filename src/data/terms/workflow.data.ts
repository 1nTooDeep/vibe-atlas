import type { GlossaryTerm } from "../../types/glossary";

export const WORKFLOW_TERMS: GlossaryTerm[] = [
  {
    id: "data-table",
    demoSize: "wide",
    moduleId: "workflow",
    group: "数据呈现与浏览",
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
      { label: "编辑/删除确认", positionClass: "bottom-3 left-3" },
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
      pro: "实现专业 Data Table：容器 overflow-auto 包裹（手机不撑爆）；表头 sticky top-0 + 底边阴影；数值列 tabular-nums 右对齐；行悬停淡入 编辑/删除 操作（操作列固定右侧）；名称列 truncate 单行省略悬停看全文；行 hover bg-slate-50；编辑弹层保存数据，删除二次确认，关闭后焦点回到触发按钮；空态与加载态齐备。",
    },
  },
  {
    "id": "metric-card",
    moduleId: "workflow",
    group: "数据呈现与浏览",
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
    id: "infinite-scroll",
    moduleId: "workflow",
    group: "数据呈现与浏览",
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
    id: "stepper",
    moduleId: "workflow",
    group: "任务与流程",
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
    "id": "ego-network",
    "demoSize": "wide",
    moduleId: "workflow",
    "enName": "Ego Network / Node Inspector",
    group: "网络图探索",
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
    moduleId: "workflow",
    "enName": "Clustered Graph",
    group: "网络图探索",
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
    moduleId: "workflow",
    "enName": "Graph Minimap",
    group: "网络图探索",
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

  {
    "id": "gantt-timeline",
    "moduleId": "workflow",
    "group": "任务与流程",
    "enName": "Gantt Timeline",
    "cnName": "甘特任务时间轴",
    "tag": "时间与依赖",
    "colloquialAliases": [
      "甘特图",
      "任务排期",
      "并行任务",
      "任务时间轴"
    ],
    "oneLiner": "横向时间刻度加纵向任务泳道，显示任务开始、持续时间和并行关系；点选任务查看前置依赖。",
    "backendAnalogy": "像调度器的执行计划投影到时间轴：任务节点是记录，起止时间是区间，依赖还需要独立保存。",
    "whenToUse": "项目排期、Agent 执行计划、流水线任务耗时对比。",
    "pitfalls": "计划时间与实际时间必须区分，依赖不能仅凭时间轴位置推断；窄屏允许局部滚动。",
    "anatomy": [
      "共享时间刻度",
      "任务泳道",
      "起止时间条",
      "前置依赖检查"
    ],
    "annotations": [
      {
        "label": "点击任务查看依赖",
        "positionClass": "top-2 left-3"
      }
    ],
    "demoSize": "showcase",
    "canvasBgClass": "bg-slate-50",
    "prompts": {
      "basic": "做一个可点击的甘特图，展示任务起止时间与并行关系。",
      "pro": "基于统一时间尺度渲染任务泳道，条宽对应实际持续时间，任务可键盘点选并展示明确的依赖列表；窄屏只在画布内部横向滚动，标注示例时间。"
    }
  },
];
