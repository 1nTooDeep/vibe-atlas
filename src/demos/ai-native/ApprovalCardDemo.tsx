import { useState } from "react";
import { AlertCircle, ArrowRight, Check, ChevronDown, Clock3, FilePlus2, FileText, LockKeyhole, ShieldCheck, X } from "lucide-react";
import { useI18n } from "../../i18n";

type Decision = "pending" | "approved" | "denied";
type Execution = "idle" | "succeeded" | "failed";

const secondary = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600";
const primary = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600";

/** An approval and its execution receipt are deliberately separate, local-only demo states. */
export default function ApprovalCardDemo() {
  const { t } = useI18n();
  const [decision, setDecision] = useState<Decision>("pending");
  const [execution, setExecution] = useState<Execution>("idle");
  const [preview, setPreview] = useState(true);
  const reset = () => { setDecision("pending"); setExecution("idle"); setPreview(true); };
  const simulate = (outcome: Exclude<Execution, "idle">) => {
    if (decision === "approved" && execution === "idle") setExecution(outcome);
  };
  const stateLabel = decision === "pending" ? t("等待审批", "Awaiting approval")
    : decision === "denied" ? t("已拒绝", "Declined") : t("已批准", "Approved");

  return (
    <div className="flex h-full flex-col [justify-content:safe_center] overflow-y-auto px-2.5 pb-3 pt-10 sm:px-5">
      <section className="mx-auto w-full max-w-4xl shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-label={t("操作审批示例","Approval request example")}>
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-3.5 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700"><ShieldCheck size={19}/></span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-slate-700">{t("报告助手 · 请求审批","Report agent · Approval request")}</p>
              <p className="font-mono text-[10px] text-slate-500">REQ-0042 · {t("本地模拟","Local demo")}</p>
            </div>
          </div>
          <span aria-live="polite" className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold ${decision==="pending"?"bg-amber-100 text-amber-900":decision==="approved"?"bg-emerald-100 text-emerald-800":"bg-slate-200 text-slate-700"}`}>
            {decision==="pending"?<Clock3 size={12}/>:decision==="approved"?<Check size={12}/>:<X size={12}/>}
            {stateLabel}
          </span>
        </header>
        <div className="px-3.5 pb-3 pt-3 sm:px-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex min-w-0 items-start gap-2.5">
              <FilePlus2 size={22} className="mt-0.5 shrink-0 text-sky-700"/>
              <div className="min-w-0">
                <h4 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">{t("创建报告草稿？","Create the report draft?")}</h4>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{t("需要写入文件才能保存已生成的报告。","Writing a file is required to save the generated report.")}</p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-800"><AlertCircle size={12}/>{t("中等风险 · 写入","Moderate · Write")}</span>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-[1.3fr_1fr]">
            <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-2">
                <FileText size={14} className="shrink-0 text-slate-500"/>
                <code className="min-w-0 break-all text-xs font-semibold text-slate-800">reports/draft.md</code>
                <span className="ml-auto shrink-0 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">{t("新建","NEW")}</span>
              </div>
              <button type="button" aria-expanded={preview} onClick={()=>setPreview(v=>!v)} className="flex min-h-10 w-full items-center justify-between gap-2 border-t border-slate-100 px-3 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-600">
                {t("内容预览","Content preview")} <ChevronDown size={15} className={preview?"rotate-180":""}/>
              </button>
              {preview&&<div className="border-t border-slate-100 bg-emerald-50/45 px-3 py-2 font-mono text-[11px] leading-relaxed text-emerald-900">
                <div><span className="mr-2 text-emerald-600">+</span># {t("研究报告草稿","Research report draft")}</div>
                <div><span className="mr-2 text-emerald-600">+</span>{t("摘要：主要发现与建议。","Summary: key findings & recommendations.")}</div>
              </div>}
            </div>
            <div className="min-w-0 rounded-xl border border-slate-200 px-3 py-2.5">
              <h5 className="flex items-center gap-1.5 text-xs font-bold text-slate-800"><LockKeyhole size={14} className="text-slate-500"/>{t("允许的影响范围","Allowed impact")}</h5>
              <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-xs leading-snug">
                <dt className="text-slate-500">{t("权限","Permission")}</dt><dd className="font-mono text-slate-800">write_file</dd>
                <dt className="text-slate-500">{t("文件","Files")}</dt><dd className="font-semibold text-slate-800">{t("新建 1 个，禁止覆盖","Create 1; no overwrite")}</dd>
                <dt className="text-slate-500">{t("共享","Sharing")}</dt><dd className="text-slate-800">{t("无外部传输","No external transfer")}</dd>
                <dt className="text-slate-500">{t("授权","Authorization")}</dt><dd className="font-semibold text-slate-800">{t("仅本次请求","This request only")}</dd>
              </dl>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg bg-slate-50 px-3 py-2 text-[11px]" role="status">
            <span className="font-semibold text-slate-700">{t("审批状态","Decision")}:</span>
            <span className={decision==="approved"?"font-semibold text-emerald-700":"font-medium text-slate-600"}>{stateLabel}</span>
            <ArrowRight size={13} className="text-slate-400"/>
            <span className="font-semibold text-slate-700">{t("执行状态","Execution")}:</span>
            <span className={`font-medium ${execution==="succeeded"?"text-emerald-700":execution==="failed"?"text-red-700":"text-slate-600"}`}>
              {execution==="succeeded"?t("模拟成功","Simulated success"):execution==="failed"?t("模拟失败","Simulated failure"):decision==="denied"?t("不会执行","Will not run"):decision==="approved"?t("已授权，尚未执行","Authorized, not executed"):t("已阻止","Blocked")}
            </span>
          </div>
          {execution!=="idle"&&<div className={`mt-2 flex items-start gap-1.5 rounded-lg border px-3 py-2 text-xs leading-relaxed ${execution==="succeeded"?"border-emerald-200 bg-emerald-50 text-emerald-800":"border-red-200 bg-red-50 text-red-800"}`}>
            {execution==="succeeded"?<Check size={15} className="shrink-0"/>:<AlertCircle size={15} className="shrink-0"/>}
            <span>{execution==="succeeded"?t("模拟回执：已创建 draft.md（没有真实写入）。","Simulated receipt: draft.md created (no actual file written)."):t("模拟回执：目标文件已存在，拒绝覆盖。","Simulated receipt: target already exists; overwrite blocked.")}</span>
          </div>}
        </div>
        <footer className="border-t border-slate-200 px-3.5 py-3 sm:px-5">
          {decision==="pending"?<div className="flex flex-wrap items-center justify-between gap-2">
            <p className="min-w-0 flex-1 text-[11px] leading-relaxed text-slate-500">{t("未获批准前，Agent 不会执行。","The agent cannot act until you approve.")}</p>
            <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:justify-end">
              <button type="button" onClick={()=>setDecision("denied")} className={`${secondary} flex-1 sm:flex-none`}><X size={14}/>{t("拒绝","Decline")}</button>
              <button type="button" onClick={()=>setDecision("approved")} className={`${primary} flex-1 sm:flex-none`}><Check size={15}/>{t("仅批准本次","Approve once")}</button>
            </div>
          </div>:<div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex-1 text-xs font-medium text-slate-600">{decision==="denied"?t("已取消，不会调用工具。","Canceled. No tool call will run."):execution==="idle"?t("可继续模拟执行回执。","Now simulate the execution receipt."):t("一次授权已消耗。","The one-time authorization is consumed.")}</p>
            <div className="flex flex-wrap gap-1.5">
              {decision==="approved"&&execution==="idle"&&<>
                <button type="button" onClick={()=>simulate("failed")} className={secondary}>{t("模拟失败","Simulate failure")}</button>
                <button type="button" onClick={()=>simulate("succeeded")} className={primary}>{t("模拟成功","Simulate success")}</button>
              </>}
              <button type="button" onClick={reset} className={secondary}>{t("重置","Reset")}</button>
            </div>
          </div>}
        </footer>
      </section>
    </div>
  );
}
