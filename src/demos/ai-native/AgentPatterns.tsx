import { useState, type ReactNode } from "react";
import { ArrowUp, ChevronDown, FileText, MessageCircle, ListChecks, Paperclip, Terminal, X } from "lucide-react";
import { useI18n } from "../../i18n";

function Frame({ title, badge, children }: { title: string; badge: string; children: ReactNode }) {
  return <div className="flex h-full flex-col [justify-content:safe_center] overflow-y-auto px-3 pb-3 pt-10 sm:px-6">
    <div className="mx-auto w-full max-w-2xl shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
        <div className="min-w-0 text-sm font-bold text-slate-800">{title}</div>
        <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-500">{badge}</span>
      </header>
      {children}
    </div>
  </div>;
}
const control = "min-h-10 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-sky-600";

export function ChatComposerDemo() {
  const { t } = useI18n();
  const [value,setValue] = useState("");
  const [attached,setAttached] = useState(false);
  const [mode,setMode] = useState<"ask"|"plan">("ask");
  const [sent,setSent] = useState<{text:string; mode:"ask"|"plan"; attached:boolean}|null>(null);
  return <Frame title={t("向 AI 提问","Ask AI")} badge={t("本地模拟","Local demo")}>
    <div className="px-3 py-3 sm:px-4">
      {sent ? <div aria-live="polite" className="mb-2 rounded-xl bg-sky-50 px-3 py-2 text-xs text-slate-700">
        <p className="font-semibold text-sky-800">{t("本地消息已提交","Local message submitted")} · {sent.mode==="ask"?t("提问","Ask"):t("计划","Plan")}</p>
        <p className="mt-1 break-words">{sent.text}</p>
        {sent.attached&&<span className="text-slate-500">notes.md</span>}
      </div>:<p className="mb-3 text-xs text-slate-500">{t("输入消息，选择对话模式或添加示例附件。","Write a message, select a mode or attach a sample file.")}</p>}
      <form className="rounded-xl border border-slate-300 bg-white p-2 shadow-sm" onSubmit={(e)=>{e.preventDefault();if(!value.trim())return;setSent({text:value.trim(),mode,attached});setValue("");setAttached(false)}}>
        {attached&&<div className="mb-1 flex w-fit items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600"><FileText size={13}/>notes.md <button type="button" aria-label={t("移除附件","Remove attachment")} onClick={()=>setAttached(false)} className="grid size-7 place-items-center rounded hover:bg-white"><X size={13}/></button></div>}
        <textarea aria-label={t("消息内容","Message")} rows={2} maxLength={180} value={value} onChange={(e)=>setValue(e.target.value)} placeholder={t("例如：解释什么是死锁…","e.g. Explain deadlock…")} className="w-full resize-none rounded-lg px-2 py-2 text-sm text-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-sky-400"/>
        <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2">
          <button type="button" aria-pressed={attached} aria-label={t("添加示例附件","Attach sample file")} className="grid size-10 place-items-center rounded-lg border border-slate-200 hover:bg-slate-50" onClick={()=>setAttached(v=>!v)}><Paperclip size={16}/></button>
          {(["ask","plan"] as const).map(m=><button type="button" key={m} aria-pressed={mode===m} className={`${control} inline-flex items-center gap-1 ${mode===m?"border-sky-400 bg-sky-50 text-sky-800":""}`} onClick={()=>setMode(m)}>{m==="ask"?<MessageCircle size={14}/>:<ListChecks size={14}/>} {m==="ask"?t("提问","Ask"):t("计划","Plan")}</button>)}
          <button type="submit" disabled={!value.trim()} aria-label={t("发送消息","Send message")} className="ml-auto grid size-10 shrink-0 place-items-center rounded-full bg-slate-900 text-white disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"><ArrowUp size={18}/></button>
        </div>
      </form>
    </div>
  </Frame>;
}

export function ToolCallInspectorDemo() {
  const { t } = useI18n();
  const [details,setDetails] = useState(true);
  const [status,setStatus] = useState<"pending"|"success"|"failed">("pending");
  const labels={pending:t("待执行","Pending"),success:t("成功","Succeeded"),failed:t("失败","Failed")};
  return <Frame title={t("工具调用检查器","Tool-call inspector")} badge={t("本地模拟","Local demo")}>
    <div className="px-3 py-3 sm:px-4">
      <div className="rounded-xl border border-slate-200">
        <button type="button" aria-expanded={details} onClick={()=>setDetails(v=>!v)} className="flex w-full min-w-0 items-center gap-2 px-3 py-3 text-left">
          <Terminal size={16} className="shrink-0 text-indigo-600"/><span className="min-w-0 flex-1 truncate font-mono text-xs font-semibold">search_notes</span>
          <span aria-live="polite" className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${status==="success"?"bg-emerald-50 text-emerald-700":status==="failed"?"bg-red-50 text-red-700":"bg-slate-100 text-slate-600"}`}>{labels[status]}</span><ChevronDown size={14} className={details?"rotate-180":""}/>
        </button>
        {details&&<div className="space-y-2 border-t border-slate-100 p-3">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{t("输入参数","Input")}</p><pre className="overflow-x-auto rounded-lg bg-slate-900 p-2.5 text-xs text-slate-100">{"{ query: \"deadlock\", limit: 3 }"}</pre>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{t("执行结果","Output")}</p>
          <div aria-live="polite" className={`rounded-lg p-2 text-xs ${status==="failed"?"bg-red-50 text-red-800":"bg-slate-50 text-slate-600"}`}>{status==="pending"?t("尚无结果","No result yet"):status==="success"?t("示例：找到 3 条笔记","Example: 3 notes found"):t("示例：请求超时，可重试","Example: request timed out; retry available")}</div>
        </div>}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={control} onClick={()=>{setStatus("success");setDetails(true)}}>{t("模拟成功","Simulate success")}</button>
        <button type="button" className={control} onClick={()=>{setStatus("failed");setDetails(true)}}>{t("模拟失败","Simulate failure")}</button>
        {status!=="pending"&&<button type="button" className={control} onClick={()=>setStatus("pending")}>{t("重置","Reset")}</button>}
      </div>
    </div>
  </Frame>;
}
