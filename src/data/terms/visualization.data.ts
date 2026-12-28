import type { GlossaryTerm } from "../../types/glossary";

export const VISUALIZATION_TERMS: GlossaryTerm[] = [
  {
    id: "line-chart",
    moduleId: "visualization",
    features: ["transition-animation"],
    group: "趋势与比较",
    demoSize: "wide",
    enName: "Line Chart",
    cnName: "折线图",
    tag: "看时间趋势",
    colloquialAliases: ["趋势图", "时间序列", "折线图", "流量曲线", "历史变化"],
    oneLiner: "用连续的线连接时间序列，读趋势、波动和拐点，选中时再查看准确数值。",
    backendAnalogy: "将按时间桶聚合的指标序列（timestamp, value）映射到 x/y 轴；切换时间范围相当于变更查询窗口。",
    whenToUse: "请求吞吐量、延迟趋势、资源使用率、收入等有时间先后关系的数值。",
    pitfalls: "别连接本无顺序的分类；不要把缺失点当成零；多条曲线要有能区分的标签；轴的范围和采样周期必须明确。",
    anatomy: ["时间轴", "带单位的数值轴", "数据点与连线", "范围切换", "精确数值检查器", "定制日期选择器与数据提示"],
    annotations: [{ label: "切换时间窗口", positionClass: "top-2 right-3" }, { label: "悬停或点选查看数值", positionClass: "top-2 left-3" }],
    canvasBgClass: "bg-slate-50",
    cssSnippet: '/* 原生 SVG：保持轴与数据点使用同一坐标转换 */\n<polyline points={points} fill="none" stroke="currentColor" />',
    prompts: {
      basic: "实现折线图，显示过去 7/14 天的请求吞吐量、单位与趋势，选中日期查看准确数值。",
      pro: "按时间升序绘制 Line Chart，时间范围切换改变实际数据；Y 轴标注 req/s 与刻度，保留缺失值的断点；点击/触摸选择点，键盘用户可通过日期选择器读取数值；选中点显示前一周期变化。移动端保留首尾日期和必要间隔，不让标签重叠。窗口变化时按日期保持点的身份，在约 220ms 内缩放并裁剪可视范围；减弱动效时直接切换。日期选择复用可访问的定制 Select（箭头键、Enter、Esc、触屏）；悬停、点选或日期选择均显示高对比、边缘钳制的日期和 req/s 提示，避免原生 title。"
    }
  },
  {
    id: "bar-chart",
    moduleId: "visualization",
    features: ["transition-animation"],
    group: "趋势与比较",
    demoSize: "wide",
    enName: "Bar Chart",
    cnName: "条形图 / 柱状图",
    tag: "同口径比较",
    colloquialAliases: ["柱状图", "条形对比", "服务排名", "类别对比", "横向柱状图"],
    oneLiner: "用共享零基线的条长比较类别；横向条形尤其适合名称较长的分类。",
    backendAnalogy: "将 GROUP BY service 的聚合结果映射到条长，排序相当于 ORDER BY metric DESC。",
    whenToUse: "服务性能、地区销量、资源占用等离散类别间的同口径比较。",
    pitfalls: "条长必须从相同零点开始；不要把不同单位强行摆在同一轴；排序切换应让名称与数值一致移动。",
    anatomy: ["分类标签", "零基线", "统一量程和单位", "数值标签", "排序/指标选择"],
    annotations: [{ label: "切换指标再排序", positionClass: "top-2 right-3" }],
    canvasBgClass: "bg-slate-50",
    cssSnippet: '.bar { width: calc(var(--value) / var(--max) * 100%); }',
    prompts: {
      basic: "实现可切换指标的横向条形图，显示各服务数值、单位及排序。",
      pro: "实现 Bar Chart：统一零起点与量程，条旁提供数值和分类标签；指标切换时同步更换数值、单位和刻度，排序不会丢失选中类别；每条支持键盘激活与触摸。至少验证 320px 宽时数值和标签仍能完整看见。动画沿固定基线调整条长，排序移动整个类别行；减弱动效时取消过渡。"
    }
  },
  {
    id: "heatmap",
    moduleId: "visualization",
    features: ["transition-animation"],
    group: "分布与密度",
    demoSize: "wide",
    enName: "Heatmap",
    cnName: "热力图",
    tag: "一眼定位热点",
    colloquialAliases: ["矩阵热图", "颜色矩阵", "活跃度图", "时间热力图", "热区"],
    oneLiner: "把两个维度交叉成网格，用固定颜色区间表达数值大小，热点和冷点一眼可见。",
    backendAnalogy: "相当于把 GROUP BY day, time_bucket 的结果透视为二维矩阵，每个单元格存储聚合计数。",
    whenToUse: "时段任务密度、流量活跃度、错误分布、矩阵相关性。",
    pitfalls: "固定色阶范围和图例；颜色不能是唯一信息渠道；无记录不一定等于 0；色阶若自适应缩放，会让多个视图无法比较。",
    anatomy: ["行维度", "列维度", "颜色阶梯", "格内数值", "可选中单元格"],
    annotations: [{ label: "点选格子查看细节", positionClass: "top-2 right-3" }],
    canvasBgClass: "bg-slate-50",
    cssSnippet: '.cell { background: var(--bucket-color); color: var(--contrast-text); }',
    prompts: {
      basic: "做星期 × 小时时段的任务热力图，按统一色阶显示任务数，点格子查看详情。",
      pro: "实现 Heatmap：固定 count 分桶及图例，0 与缺失值采用不同样式；使用二维 CSS Grid，单元格显示可读数字并保证对比度；提供 aria-label 与选中态、键盘操作，触摸后下方详情给出两个维度和精确数值。选择反馈只过渡轮廓，不改变色阶与数值；减弱动效时直接显示选中态。"
    }
  },
  {
    id: "scatter-plot",
    moduleId: "visualization",
    features: ["transition-animation"],
    group: "分布与密度",
    demoSize: "wide",
    enName: "Scatter Plot",
    cnName: "散点图",
    tag: "发现相关性与异常值",
    colloquialAliases: ["散点图", "关联分布", "离群点", "相关性分析", "点位图"],
    oneLiner: "每个点代表一对同时观测的数值，帮助寻找分布、关系与离群值，而不是证明因果。",
    backendAnalogy: "将一批 (cpu_pct, latency_ms) 观测记录直接投影到二维坐标，保留单条记录而非只求平均值。",
    whenToUse: "资源使用率与请求延迟、实验数据、用户行为相关性、异常点初筛。",
    pitfalls: "相关不代表因果；数据量大时透明度和聚合要处理点重叠；两个轴必须标单位；别随意连线。",
    anatomy: ["两个带单位的坐标轴", "独立数据点", "焦点描边", "观测值检查器"],
    annotations: [{ label: "选中点查实际观测", positionClass: "top-2 right-3" }],
    canvasBgClass: "bg-slate-50",
    cssSnippet: '<circle cx={scaleX(observation.cpu)} cy={scaleY(observation.latency)} r="4" />',
    prompts: {
      basic: "实现 CPU 使用率与响应延迟的散点图，点击一个点查看真实观测。",
      pro: "实现 Scatter Plot：每个点对应原始观测记录，x 轴 CPU (%)、y 轴延迟 (ms)，清晰刻度；不随意连线；选中点以描边和数值强调，并同步一个键盘可达的观察记录选择器。离群值只标记为待调查，不能宣称因果关系。只过渡选中描边和点大小，不移动原始观测坐标；减弱动效时立即更新。"
    }
  },
  {
    id: "gauge-chart",
    moduleId: "visualization",
    features: ["transition-animation"],
    group: "状态与阈值",
    demoSize: "wide",
    enName: "Gauge Chart",
    cnName: "仪表盘图 / 阈值表",
    tag: "当前值离阈值有多远",
    colloquialAliases: ["仪表盘", "半环进度", "阈值指示器", "容量表", "gauge"],
    oneLiner: "在有明确上限和阈值时，把一个当前数值标在半环量程中，同时用文字说明状态。",
    backendAnalogy: "与告警规则类似：current / capacity 归一化为百分比，再按明确阈值映射到正常、预警和严重。",
    whenToUse: "磁盘使用率、预算占用、带上限的容量和负载状态。",
    pitfalls: "不适合比较多个指标或解释趋势；量程不应随数值变化；需要明示阈值边界，不能仅凭红绿颜色传达状态。",
    anatomy: ["固定半环刻度", "阈值区间", "当前位置标记", "数值和状态文字", "模拟状态切换"],
    annotations: [{ label: "切换示例状态", positionClass: "top-2 right-3" }],
    canvasBgClass: "bg-slate-50",
    cssSnippet: 'const pct = current / capacity * 100;\nconst status = pct >= 85 ? "critical" : pct >= 60 ? "warning" : "normal";',
    prompts: {
      basic: "做一个容量仪表盘，标明使用率、正常/预警/严重阈值与剩余容量。",
      pro: "实现 Gauge Chart：固定 0–100% 量程，阈值 <60%、60–84%、≥85% 清晰标注；状态不仅用颜色，还显示文字与精确数值；模拟状态切换时读数、标记和剩余容量同步更新。仅在单指标有明确上下限时使用。标记沿半环弧线平滑移动，而非穿过图心；减弱动效时直接定位。"
    }
  },
  {
    id: "filtered-dashboard",
    moduleId: "visualization",
    features: ["transition-animation"],
    group: "筛选联动与分析看板",
    demoSize: "showcase",
    enName: "Filter-linked Dashboard",
    cnName: "图表与筛选联动",
    tag: "同一筛选驱动多组件",
    colloquialAliases: ["筛选联动", "组合看板", "监控看板", "多图联动", "dashboard filter", "全局筛选", "图表组合"],
    oneLiner: "时间范围和服务维度共享同一筛选状态，指标卡与折线图从同一批观测值计算；无数据则明确说明，不画成零值。",
    backendAnalogy: "一次受控查询参数（range, service）得到唯一视图数据；KPI 与趋势是该结果集的派生投影，不维护两份容易漂移的筛选。",
    whenToUse: "监控、运营与分析看板；当多个图表应针对同一时间段、服务或区域同步变化时。",
    pitfalls: "避免每张图维护独立筛选，旧响应不可覆盖新条件；区分缺失和零。数据更新动画只辅助理解，不当成加载动画，不移动控制区或丢失焦点。",
    anatomy: ["共享时间与服务筛选", "当前条件与一键重置", "同一结果派生指标和趋势", "固定量程与随时间更新刻度", "明确无数据状态"],
    annotations: [{label:"共享筛选条件",positionClass:"top-2 left-3"},{label:"重置恢复默认",positionClass:"top-2 right-3"}],
    canvasBgClass: "bg-slate-50",
    cssSnippet: 'const rows = filter(observations, range, service);\nconst kpis = summarize(rows);\nconst series = toSeries(rows); // 保留 null，勿补零',
    prompts: {
      basic: "做一张监控组合看板，用近 7/14 天和服务筛选同步更新 KPI 与折线图，保留当前条件、重置及无数据状态。",
      pro: "共享时间和服务筛选状态，指标卡与趋势均从同一批筛选后的观测派生；标记单位、缺失记录与有效天数，过滤无结果时显示无数据、数值为 — 而非 0，折线中断缺失点。时间轴随范围更新且量程固定；以约 150–220ms 短淡入表现最新结果，连续切换只保留最新状态，减弱动效时直接更新；筛选控制和图例位置稳定，键盘焦点保留。手机端换行，可清除/重置到默认条件。"
    }
  },
];
