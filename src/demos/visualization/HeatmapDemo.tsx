import { useState } from "react";
import { useI18n } from "../../i18n";
import { ChartFrame } from "./ChartFrame";

const COUNTS = [[2,1,3,4,3,0,1],[13,21,19,27,24,8,6],[19,28,32,24,17,12,9],[7,11,8,13,9,5,3]];
const DAYS = [["一","M"],["二","T"],["三","W"],["四","T"],["五","F"],["六","S"],["日","S"]];
const FULL = [["周一","Mon"],["周二","Tue"],["周三","Wed"],["周四","Thu"],["周五","Fri"],["周六","Sat"],["周日","Sun"]];
const HOURS=["00–06","06–12","12–18","18–24"];
const COLORS=["#f1f5f9","#d1fae5","#6ee7b7","#059669","#065f46"];
const level=(n:number)=>n===0?0:n<=8?1:n<=16?2:n<=24?3:4;

export default function HeatmapDemo(){
  const {t}=useI18n();
  const [cell,setCell]=useState([2,2]);
  const [row,col]=cell;
  return <ChartFrame title={t("一周任务热力图","Weekly task heatmap")} subtitle={t("按星期 × 小时时段统计","Day of week × time bucket")}
    detail={<><strong className="text-slate-800">{t(FULL[col][0],FULL[col][1])} · {HOURS[row]}h · {COUNTS[row][col]} {t("个任务","tasks")}</strong><span className="ml-2">{t("单元格使用相同的数值区间","All cells use the same value scale")}</span></>}>
    <div className="grid grid-cols-[minmax(45px,0.9fr)_repeat(7,minmax(0,1fr))] items-center gap-1">
      <span className="text-[10px] text-slate-500">h</span>
      {DAYS.map((d,i)=><span key={i} className="text-center text-[10px] font-semibold text-slate-500" title={t(FULL[i][0],FULL[i][1])}>{t(d[0],d[1])}</span>)}
      {COUNTS.flatMap((counts,r)=>[
        <span key={`label-${r}`} className="whitespace-nowrap text-[10px] tabular-nums text-slate-500">{HOURS[r]}</span>,
        ...counts.map((n,c)=><button key={`${r}-${c}`} type="button" onClick={()=>setCell([r,c])} aria-pressed={row===r&&col===c} aria-label={`${t(FULL[c][0],FULL[c][1])} ${HOURS[r]}h: ${n} ${t("个任务","tasks")}`}
          className={`min-h-[clamp(36px,6cqw,52px)] rounded-sm text-center motion-safe:transition-shadow motion-safe:duration-200 text-[10px] font-medium tabular-nums focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-700 ${row===r&&col===c?"ring-2 ring-slate-800 ring-offset-1":""}`} style={{backgroundColor:COLORS[level(n)],color:level(n)>=3?"white":"#0f172a"}}>{n}</button>)
      ])}
    </div>
    <div className="mt-3 flex flex-wrap items-center justify-end gap-1 text-[10px] text-slate-600"><span className="mr-1">{t("任务数","Tasks")}</span>{["0","1–8","9–16","17–24","25+"].map((label,i)=><span key={label} className="flex items-center gap-1"><span className="size-2.5 rounded-sm border border-slate-200" style={{backgroundColor:COLORS[i]}}/>{label}</span>)}</div>
  </ChartFrame>;
}
