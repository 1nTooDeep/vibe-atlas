import type { GlossaryTerm } from "../../types/glossary";

export const AI_NATIVE_TERMS: GlossaryTerm[] = [
  {
    id: "streaming-typewriter",
    moduleId: "ai-native",
    group: "对话与输出",
    enName: "Streaming Output",
    cnName: "流式输出",
    tag: "AI 回答逐字出现",
    colloquialAliases: ["流式输出", "打字机效果", "逐字出现", "AI生成动画", "扫光生成文字", "shimmer reveal"],
    oneLiner:
      "AI 回答不要等 2 秒整段闪现：逐字流式输出 + 末尾闪烁光标 + 随时可停的生成按钮，等待感直接砍半。",
    backendAnalogy:
      "SSE / chunked transfer：不等完整响应，按 chunk 到达即渲染——TTFB 之后用户立刻有内容可读。",
    whenToUse: "一切 AI 生成场景：对话回复、代码补全、长文摘要。",
    pitfalls:
      "流式别卡顿（按 chunk 而非逐字符定时）；代码块中途要保持 Markdown 结构；停止生成要中断请求而不只是停动画。",
    anatomy: ["逐 chunk 渲染", "末尾光标脉动", "随时停止生成", "完成后光标消失"],
    annotations: [
      { label: "整段 / 打字 / 扫光", positionClass: "top-3 left-3" },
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
        "AI 回答用流式输出：选择打字或高光扫过新增文字效果，提供停止按钮。尊重减少动态效果。",
      pro: "实现流式输出对比演示：整段模式（loading 2s 后一次性渲染）vs 流式模式（chunk 追加 + 末尾光标 steps 闪烁）vs 扫光模式（新增 chunk 轻量高光显现，历史内容保持静态）；停止按钮中断流并保留已生成部分；完成后光标消失；按 SSE chunk 模拟而非逐字符定时；reduced-motion 退化为分段淡入。",
    },
  },

  {
    "id": "chat-composer",
    "moduleId": "ai-native",
    "group": "对话与输出",
    "enName": "Chat Composer",
    "cnName": "对话输入区",
    "tag": "输入 · 模式 · 附件",
    "colloquialAliases": [
      "AI输入框",
      "消息编辑器",
      "附件",
      "发送按钮"
    ],
    "oneLiner": "将文本、附件、模式选择与发送动作组成一个完整的消息编辑区。",
    "backendAnalogy": "相当于消息请求 DTO 的编辑器：内容、附件和 mode 是输入字段。",
    "whenToUse": "AI 聊天工具、Agent 工作台、多模态输入。",
    "pitfalls": "空内容禁用发送；明确模式和附件；发送后清理草稿，不把本地模拟当真实调用。",
    "anatomy": [
      "多行文本框",
      "附件 Chip",
      "模式选择",
      "发送状态"
    ],
    "annotations": [
      {
        "label": "尝试添加附件或发送文字",
        "positionClass": "top-2 left-3"
      }
    ],
    "demoSize": "wide",
    "canvasBgClass": "bg-slate-50",
    "prompts": {
      "basic": "实现带文本框、附件、模式选择和发送按钮的对话输入区。",
      "pro": "实现受控多行输入，附件可移除，模式采用带图标的互斥选项，圆形发送按钮与发丝线分隔；空内容禁用发送，提交后保留已发消息并清理草稿；移动端按钮换行且可键盘操作。"
    }
  },

  {
    "id": "tool-call-inspector",
    "moduleId": "ai-native",
    "group": "工具调用与控制",
    "enName": "Tool-call Inspector",
    "cnName": "工具调用检查器",
    "tag": "参数 · 状态 · 结果",
    "colloquialAliases": [
      "工具调用",
      "MCP调用展示",
      "函数调用卡片",
      "调用结果"
    ],
    "oneLiner": "用可折叠记录显示工具名、调用参数、执行状态与返回结果。",
    "backendAnalogy": "类似一次 RPC 的可视化 trace，区分请求参数与执行回执。",
    "whenToUse": "Agent 工作台、调试日志、工具执行过程可视化。",
    "pitfalls": "成功状态必须有真实执行凭据；敏感参数脱敏；失败原因不可只用颜色。",
    "anatomy": [
      "工具名",
      "状态标签",
      "请求参数",
      "结果或错误"
    ],
    "annotations": [
      {
        "label": "模拟成功或失败",
        "positionClass": "top-2 left-3"
      }
    ],
    "demoSize": "wide",
    "canvasBgClass": "bg-slate-50",
    "prompts": {
      "basic": "展示可展开的工具调用卡片，含参数、状态和结果。",
      "pro": "为每个 tool call 建立稳定 ID，与执行结果关联；参数折叠且敏感信息脱敏；pending/succeeded/failed 明确标注，失败显示错误与可用操作；示例调用必须注明模拟。"
    }
  },

  {
    "id": "approval-card",
    "moduleId": "ai-native",
    "group": "工具调用与控制",
    "enName": "Approval Card",
    "cnName": "操作审批卡片",
    "tag": "风险与一次授权",
    "colloquialAliases": [
      "人工审批",
      "工具确认",
      "操作权限",
      "Human-in-the-loop"
    ],
    "oneLiner": "清晰呈现 Agent 请求、影响范围、风险提示与内容预览，将审批决定和执行回执分开。",
    "backendAnalogy": "像事务前的授权闸门：decision 是控制面状态，执行结果属于独立的回执。",
    "whenToUse": "具有写入、删除、发布等副作用的 Agent 工具操作。",
    "pitfalls": "批准范围不可模糊，默认不执行；不允许把一次授权解释为长期权限；已批准不等于执行成功。",
    "anatomy": [
      "请求 ID 与风险",
      "操作预览与范围",
      "单次批准和拒绝",
      "审批与执行状态",
      "执行回执"
    ],
    "annotations": [
      {
        "label": "先核对操作范围，再审批",
        "positionClass": "top-2 left-3"
      }
    ],
    "demoSize": "showcase",
    "canvasBgClass": "bg-slate-50",
    "prompts": {
      "basic": "实现带风险级别、影响范围、变更预览和单次批准的操作审批卡片。",
      "pro": "审批请求与具体调用 ID 和参数绑定，展示原因、风险、精确目标、范围和可折叠变更预览；拒绝不触发调用，批准后显示待执行，收到可信回执才显示执行成功；演示注明模拟，不进行真实操作。"
    }
  },
];
