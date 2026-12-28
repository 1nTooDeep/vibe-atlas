import type { GlossaryTerm } from "../../types/glossary";

export const CONTENT_TERMS: GlossaryTerm[] = [
  {
    id: "markdown-editor",
    moduleId: "content",
    group: "文档编辑器",
    enName: "Markdown Editor",
    cnName: "Markdown 编辑器",
    tag: "源码与实时预览",
    colloquialAliases: ["Markdown 编辑", "MD 编辑器", "源码预览", "双栏编辑", "轻量文档"],
    oneLiner: "让用户通过纯文本语法编写文档，并实时看到结构化的渲染效果；桌面支持并排，窄屏可切换编辑与预览。",
    backendAnalogy: "类似明确定义输入和渲染输出的转换管道，Markdown 源文档是可移植的持久化格式，HTML 是视图。",
    whenToUse: "知识库、AI 报告、技术文档、README 与工程师笔记。",
    pitfalls: "不要直接插入不可信 HTML；明确支持的 Markdown 语法；并排布局在手机上不可挤成两列；切换视图应保留草稿。",
    anatomy: ["源文本输入区", "实时渲染预览", "平滑的编辑、并排、预览切换", "保留草稿、光标与阅读位置", "字符统计"],
    annotations: [{label: "切换三种视图，保留草稿与光标", positionClass: "top-2 left-3"}],
    demoSize: "showcase",
    canvasBgClass: "bg-slate-50",
    prompts: {
      basic: "做一个带源码输入、实时 Markdown 预览、编辑/并排/预览三种模式及轻量布局过渡的编辑器。",
      pro: "保持 Markdown 源文档是唯一草稿状态；使用安全解析器渲染标题、列表、代码围栏及引用，拒绝原始 HTML 并限制链接协议；桌面两栏，窄屏纵向并排；两个面板保持挂载，CSS Grid 轨道和透明度约 200ms 平滑变化，隐藏面板 inert、aria-hidden，保留草稿、选区、光标和合理滚动位置；支持快速切换与 reduced-motion 直接更新，为输入和模式按钮提供可访问标签。"
    }
  },
  {
    id: "rich-text-editor",
    moduleId: "content",
    group: "文档编辑器",
    enName: "Rich Text Editor",
    cnName: "富文本编辑器",
    tag: "所见即所得 · 浮动格式工具栏",
    colloquialAliases: ["富文本", "所见即所得", "WYSIWYG", "文章编辑器", "块编辑器", "编辑工具栏", "Bubble Menu", "选中文本", "划词工具栏"],
    oneLiner: "在编辑界面直接呈现标题、正文和引用，选中文字后浮出轻量格式菜单。无需学习 Markdown 语法即可编辑，见通用组件中的 Floating Toolbar。",
    backendAnalogy: "像一个由稳定 ID 标识的文档块列表，文本和样式属性分开记录，便于保存与审查。",
    whenToUse: "知识库编写、内容管理、说明文档与需要可视化格式编辑的场景。",
    pitfalls: "别让格式按钮改变错误的内容；明确标题作用于文本块、粗体斜体链接作用于选区；必须清理粘贴内容、只允许安全链接协议，保留撤销与键盘操作。示例采用浏览器原生编辑命令，生产级编辑器应使用结构化编辑模型。",
    anatomy: ["可直接编辑的文档", "选区锚定浮动菜单", "标题层级与选区格式", "安全链接、撤销/重做", "增删文本块"],
    annotations: [{label: "拖选文字，浮动菜单随选区出现", positionClass: "top-2 left-3"}],
    demoSize: "showcase",
    canvasBgClass: "bg-slate-50",
    prompts: {
      basic: "做一个可实际编辑的富文本编辑器，选中文字时显示浮动工具栏，支持标题、粗体、斜体、链接与撤销。",
      pro: "生产级实现采用结构化文档模型；基于选区 Range 定位 Bubble Menu，在选区上方显示、空间不足时翻到下方，边界夹紧，保持选区和焦点。粗斜体、链接作用于选区，标题作用于所在块；撤销/重做可用；粘贴仅安全文本，链接限定 HTTP(S)，键盘可触达工具栏，Esc 返回正文，移动端不溢出；150ms 轻量进退场，减弱动效直接切换。顶部只保留文档级操作，不重复格式按钮。"
    }
  },
  {
    id: "code-block",
    moduleId: "content",
    group: "结构化阅读",
    enName: "Code Block",
    cnName: "代码块",
    tag: "语法高亮 · 行号 · 复制",
    colloquialAliases: ["代码展示", "代码框", "语法高亮", "复制代码", "JSON 展示", "SQL 展示"],
    oneLiner: "用等宽字体、语言标记、适度高亮和复制按钮，完整且易读地展示代码或配置内容。",
    backendAnalogy: "代码文本是源数据；语法着色与行号只是展示层，复制的是不带辅助标记的原文。",
    whenToUse: "AI 生成代码、API 文档、日志片段、SQL 与配置示例。",
    pitfalls: "不要为了高亮而更改源文本或缩进；行号不应进剪贴板；超长行要局部滚动或提供换行；剪贴板失败应明确提示。",
    anatomy: ["语言标记", "等宽字体与语法着色", "行号", "复制状态", "局部滚动与换行"],
    annotations: [{label: "切换语言并尝试复制或换行", positionClass: "top-2 left-3"}],
    demoSize: "wide",
    canvasBgClass: "bg-slate-50",
    prompts: {
      basic: "实现代码块展示组件，包含语言标签、语法高亮、行号、复制按钮及换行开关。",
      pro: "保留原始源码与空白；使用安全的 token 渲染，不执行代码；复制纯文本，不附带行号；反馈实际剪贴板结果；超长行局部水平滚动，可切换自动换行，小屏不撑宽页面；高亮颜色保证足够对比度。"
    }
  },
  {
    id: "diff-viewer",
    moduleId: "content",
    group: "结构化阅读",
    enName: "Diff Viewer",
    cnName: "差异对比视图",
    tag: "增删差异 · 原版与新版",
    colloquialAliases: ["代码对比", "文件差异", "前后版本对比", "Git Diff", "修改审查", "差异查看器"],
    oneLiner: "用增删行、行号和并排或统一布局，清楚呈现旧版到新版的具体变化，而不仅是一条修改完成消息。",
    backendAnalogy: "像版本控制的 patch 视图：未变行提供上下文，删除与新增解释状态转换。",
    whenToUse: "AI 修改代码、配置变更、文档修订审查与版本管理。",
    pitfalls: "不要单靠红绿表达差异；展示行号、符号与上下文；长行要可读；不能把预览当作已经应用的修改。",
    anatomy: ["文件名与版本", "新增删除计数", "增删符号与行号", "统一或并排视图", "上下文显隐"],
    annotations: [{label: "切换并排、统一与仅变更", positionClass: "top-2 left-3"}],
    demoSize: "showcase",
    canvasBgClass: "bg-slate-50",
    prompts: {
      basic: "实现支持并排与统一模式的文件 Diff Viewer，显示新增、删除、行号与变更统计。",
      pro: "匹配旧版与新版行号并保留上下文，包含 +/− 符号与颜色，清楚展示空白对应行；提供统一视图和仅变更开关；窄屏局部滚动，避免横向溢出；标明比较的是哪个版本，不把预览解释为已执行变更。"
    }
  },
  {
    id: "document-outline",
    moduleId: "content",
    group: "结构化阅读",
    enName: "Document Outline",
    cnName: "长文档目录与阅读定位",
    tag: "章节跳转 · 阅读进度",
    colloquialAliases: ["文档目录", "文章大纲", "章节导航", "右侧目录", "TOC", "滚动定位", "阅读进度"],
    oneLiner: "将长文按标题组织为可点击的目录，当前章节随正文滚动更新，帮助读者把握整体结构并快速跳转。",
    backendAnalogy: "像文档树上的稳定锚点索引，标题映射到内容节点，当前可视章节只是视图状态。",
    whenToUse: "技术手册、研究报告、知识库条目、AI 长文与 API 文档。",
    pitfalls: "目录层级服从真实标题结构；跳转不应带动外层页面；阅读进度是位置而非理解程度；手机目录应折叠或使用章节选择。",
    anatomy: ["语义化章节标题", "章节目录", "活动项提示", "正文独立阅读区域", "阅读位置进度"],
    annotations: [{label: "点击目录或滚动正文定位章节", positionClass: "top-2 left-3"}],
    demoSize: "showcase",
    canvasBgClass: "bg-slate-50",
    prompts: {
      basic: "做一个带章节目录、点击跳转、滚动高亮和阅读进度的长文档阅读器。",
      pro: "由真实标题生成目录并使用稳定锚点；滚动正文计算当前章节，点击目录仅滚动文档容器；桌面侧边目录，窄屏章节选择器；可键盘访问，采用 aria-current 与可访问阅读进度，正文适合长时间阅读。"
    }
  }
];
