import { useEffect, useRef, useState } from "react";
import { Pencil, Trash2, RotateCcw } from "lucide-react";
import { useI18n } from "../../i18n";

const ROWS = [
  { name: "/api/v2/deploy", qps: "1,284", status: "running" },
  { name: "/api/v2/logs/query", qps: "862", status: "running" },
  { name: "/api/v1/legacy-auth", qps: "97", status: "deprecated" },
  { name: "/api/v2/cache/flush", qps: "45", status: "rolledback" },
  { name: "/internal/cron/cleanup", qps: "12", status: "failed" },
  { name: "/api/v2/webhooks", qps: "231", status: "running" },
  { name: "/api/v2/billing/export", qps: "8", status: "running" },
  { name: "/internal/debug/pprof", qps: "3", status: "failed" },
];

/** Data Table —— 吸顶表头 / tabular-nums / 行悬停显操作 / 单行省略 / 固定操作列 */
export default function DataTableDemo() {
  const { t } = useI18n();
  const [rows,setRows]=useState(ROWS);
  const [action,setAction]=useState<{name:string;kind:"edit"|"delete"}|null>(null);
  const [draft,setDraft]=useState("");
  const trigger=useRef<HTMLButtonElement|null>(null);
  const modal=useRef<HTMLDivElement|null>(null);
  const reset=useRef<HTMLButtonElement>(null);
  function close(){setAction(null);requestAnimationFrame(()=>{(trigger.current?.isConnected?trigger.current:reset.current)?.focus({preventScroll:true})})}
  useEffect(()=>{if(action) modal.current?.querySelector<HTMLElement>("input,button")?.focus()},[action]);
  function open(name:string,kind:"edit"|"delete",button:HTMLButtonElement){trigger.current=button;setDraft(rows.find(r=>r.name===name)?.qps??"");setAction({name,kind})}

  const statusBadge = (s: string) => {
    if (s === "running") return { text: t("运行中", "running"), cls: "bg-emerald-500/10 text-emerald-700" };
    if (s === "rolledback") return { text: t("已回滚", "rolled back"), cls: "bg-amber-500/10 text-amber-700" };
    if (s === "failed") return { text: t("已失败", "failed"), cls: "bg-rose-500/10 text-rose-700" };
    return { text: t("已弃用", "deprecated"), cls: "bg-slate-500/10 text-slate-500" };
  };

  return (
    <div className="absolute inset-0 bg-slate-50 p-3.5">
      <div inert={!!action} className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="h-full overflow-auto">
          {/* 吸顶表头 */}
          <div className="sticky top-0 z-10 flex min-w-[300px] items-center gap-2 border-b border-slate-200 bg-slate-50 px-2.5 py-[clamp(6px,1.3cqw,12px)] text-[clamp(10px,1.8cqw,14px)] font-semibold text-slate-500 shadow-[0_1px_0_rgb(2_6_23/0.06)]">
            <span className="w-[clamp(112px,34cqw,260px)] shrink-0">{t("端点", "Endpoint")}</span>
            <span className="flex-1 text-right">{t("QPS", "QPS")}</span>
            <span className="w-[clamp(48px,14cqw,96px)] shrink-0">{t("状态", "Status")}</span>
            <span className="w-[clamp(48px,14cqw,96px)] shrink-0 text-right">{t("操作", "Actions")}</span>
          </div>
          {rows.map((r) => {
            const badge = statusBadge(r.status);
            return (
              <div key={r.name} className="group flex min-w-[300px] items-center gap-2 border-b border-slate-100 px-2.5 py-[clamp(6px,1.3cqw,12px)] hover:bg-slate-50">
                <span className="w-[clamp(112px,34cqw,260px)] shrink-0 truncate font-mono text-[clamp(10px,1.8cqw,14px)] text-slate-700" title={r.name}>
                  {r.name}
                </span>
                <span className="flex-1 text-right text-[clamp(10px,1.8cqw,14px)] font-semibold tabular-nums text-slate-800">{r.qps}</span>
                <span className="w-[clamp(48px,14cqw,96px)] shrink-0">
                  <span className={`rounded-full px-1.5 py-0.5 text-[clamp(9px,1.5cqw,12px)] font-semibold ${badge.cls}`}>{badge.text}</span>
                </span>
                <span className="flex w-[clamp(48px,14cqw,96px)] shrink-0 items-center justify-end gap-1 opacity-100 transition-opacity md:opacity-60 md:group-hover:opacity-100 group-focus-within:opacity-100">
                  <button onClick={e=>open(r.name,"edit",e.currentTarget)} aria-label={t("编辑", "Edit")} className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    <Pencil size={11}/>
                  </button>
                  <button onClick={e=>open(r.name,"delete",e.currentTarget)} aria-label={t("删除", "Delete")} className="rounded p-0.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600">
                    <Trash2 size={11} />
                  </button>
                </span>
              </div>
            );
          })}
          <button ref={reset} type="button" onClick={()=>setRows(ROWS)} className="m-2 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-600 hover:bg-slate-100"><RotateCcw size={12}/>{t("重置示例","Reset demo")}</button>
        </div>
      </div>
      {action && <div className="absolute inset-0 z-20 grid place-items-center bg-slate-950/20 p-3" onClick={close}>
        <div ref={modal} role="dialog" aria-modal="true" aria-label={action.kind==="edit"?t("编辑端点","Edit endpoint"):t("删除确认","Confirm removal")} onClick={e=>e.stopPropagation()} onKeyDown={e=>{if(e.key==="Escape"){e.stopPropagation();close()} if(e.key==="Tab"){const f=Array.from(modal.current?.querySelectorAll<HTMLElement>("button,input")??[]);if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0]?.focus()}}}} className="atlas-fade-in w-full max-w-[240px] rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
          <h3 className="font-semibold text-sm text-slate-800">{action.kind==="edit"?t("编辑 QPS","Edit QPS"):t("删除此端点？","Delete this endpoint?")}</h3>
          <p className="mt-1 break-all text-[11px] text-slate-500">{action.name}</p>
          {action.kind==="edit"&&<input aria-label="QPS" value={draft} onChange={e=>setDraft(e.target.value)} className="mt-2 w-full rounded-md border border-slate-300 p-1 text-xs" />}
          <div className="mt-3 flex justify-end gap-1.5"><button type="button" className="rounded-md border border-slate-200 px-2 py-1.5 text-xs" onClick={close}>{t("取消","Cancel")}</button><button type="button" onClick={()=>{if(action.kind==="delete"){setRows(r=>r.filter(x=>x.name!==action.name))}else{setRows(r=>r.map(x=>x.name===action.name?{...x,qps:draft.trim()}:x))}close()}} disabled={action.kind==="edit"&&!/^\d[\d,]*$/.test(draft.trim())} className={`rounded-md px-2 py-1.5 text-xs text-white disabled:opacity-40 ${action.kind==="delete"?"bg-rose-600":"bg-sky-700"}`}>{action.kind==="edit"?t("保存","Save"):t("确认删除","Delete")}</button></div>
        </div>
      </div>}
    </div>
  );
}
