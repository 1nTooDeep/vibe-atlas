import { useState } from "react";
import { Columns2, List, GitCompareArrows } from "lucide-react";
import { useI18n } from "../../i18n";
import { control, frame, panel, selected } from "./ContentShell";

type Row = {kind: "context" | "change" | "add"; oldNo?: number; newNo: number; old?: string; next: string};
const rows: Row[] = [
  {kind:"context",oldNo:1,newNo:1,old:"name: report-worker",next:"name: report-worker"},
  {kind:"context",oldNo:2,newNo:2,old:"execution:",next:"execution:"},
  {kind:"change",oldNo:3,newNo:3,old:"  retries: 5",next:"  retries: 2"},
  {kind:"change",oldNo:4,newNo:4,old:"  timeout: 120",next:"  timeout: 60"},
  {kind:"add",newNo:5,next:"  preserve_draft: true"},
  {kind:"context",oldNo:5,newNo:6,old:"  mode: safe",next:"  mode: safe"},
  {kind:"context",oldNo:6,newNo:7,old:"review:",next:"review:"},
  {kind:"add",newNo:8,next:"  require_evidence: true"},
  {kind:"context",oldNo:7,newNo:9,old:"  owner: leader",next:"  owner: leader"},
];

function DiffLine({number, text, mark}: {number?: number; text?: string; mark: "+"|"-"|" "}) {
  return <div className={`grid min-w-0 grid-cols-[1.6rem_1rem_minmax(0,1fr)] gap-1 px-2 py-1 ${mark === "+" ? "bg-emerald-50 text-emerald-900" : mark === "-" ? "bg-red-50 text-red-900" : "text-slate-600"}`}>
    <span className="select-none text-right text-slate-500">{number ?? ""}</span>
    <span className="select-none font-bold">{mark}</span>
    <code className="whitespace-pre-wrap [overflow-wrap:anywhere]">{text ?? ""}</code>
  </div>;
}

export default function DiffViewerDemo() {
  const { t } = useI18n();
  const [mode, setMode] = useState<"unified"|"split">("split");
  const [changesOnly, setChangesOnly] = useState(false);
  const visible = changesOnly ? rows.filter(row=>row.kind!=="context") : rows;
  return <div className={frame}>
    <section className={panel} aria-label={t("差异对比示例","Diff viewer demo")}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700"><GitCompareArrows size={16}/> worker.yaml <span className="font-mono text-emerald-700">+4</span><span className="font-mono text-red-700">−2</span></div>
        <div className="flex flex-wrap gap-1" role="group" aria-label={t("差异视图","Diff layout")}>
          <button type="button" className={`${control} ${mode==="split"?selected:""}`} aria-pressed={mode==="split"} onClick={()=>setMode("split")}><Columns2 size={15}/>{t("并排","Split")}</button>
          <button type="button" className={`${control} ${mode==="unified"?selected:""}`} aria-pressed={mode==="unified"} onClick={()=>setMode("unified")}><List size={15}/>{t("统一","Unified")}</button>
          <button type="button" className={`${control} ${changesOnly?selected:""}`} aria-pressed={changesOnly} onClick={()=>setChangesOnly(value=>!value)}>{changesOnly?t("显示上下文","Show context"):t("仅变更","Changes only")}</button>
        </div>
      </header>
      <div className="min-w-0 overflow-x-auto" tabIndex={0} aria-label={t("文件差异","File differences")}>
        <div className={mode==="split"?"min-w-[500px]":""}>
          {mode==="split"?<div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600"><span className="px-3 py-2">{t("原版本","Before")} · v1</span><span className="px-3 py-2">{t("新版本","After")} · v2</span></div>:<div className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">{t("行内差异","Unified diff")} · v1 → v2</div>}
          <div className="font-mono text-xs leading-relaxed">
            {visible.map(row=> mode==="split" ? <div key={row.newNo} className="grid grid-cols-2 divide-x divide-slate-200">
              <DiffLine number={row.oldNo} text={row.old} mark={row.kind==="change"?"-":" "}/>
              <DiffLine number={row.newNo} text={row.next} mark={row.kind!=="context"?"+":" "}/>
            </div> : <div key={row.newNo}>
              {row.kind==="change"&&<DiffLine number={row.oldNo} text={row.old} mark="-"/>}
              <DiffLine number={row.newNo} text={row.next} mark={row.kind!=="context"?"+":" "}/>
            </div>)}
          </div>
        </div>
      </div>
      <footer className="flex flex-wrap justify-between gap-2 border-t border-slate-200 px-3 py-2 text-[11px] text-slate-500">
        <span><span className="font-semibold text-red-700">−</span> {t("删除","Removed")} · <span className="font-semibold text-emerald-700">+</span> {t("新增","Added")}</span>
        <span>{changesOnly?t("只显示发生变化的行","Showing changed lines only"):t("展示完整上下文","Showing full context")} · {t("示例文件","Sample file")}</span>
      </footer>
    </section>
  </div>;
}
