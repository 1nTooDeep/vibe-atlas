import { useState } from "react";
import { motion } from "motion/react";
import { useChartMotion } from "./ChartMotion";
import { useI18n } from "../../i18n";
import { ChartFrame, Segments } from "./ChartFrame";

const ROWS = [
  { id:"gateway", label:"Gateway", zh:"网关", requests:82, latency:45 },
  { id:"search", label:"Search", zh:"检索", requests:51, latency:120 },
  { id:"worker", label:"Worker", zh:"执行器", requests:68, latency:190 },
  { id:"storage", label:"Storage", zh:"存储", requests:34, latency:65 },
] as const;

export default function BarChartDemo(){
  const { t }=useI18n();
  const {reduced,transition}=useChartMotion();
  const [metric,setMetric]=useState<"requests"|"latency">("requests");
  const [selected,setSelected]=useState<string>("gateway");
  const [sort,setSort]=useState(false);
  const max=metric==="requests"?100:200;
  const unit=metric==="requests"?"req/s":"ms";
  const data=sort?[...ROWS].sort((a,b)=>b[metric]-a[metric]):ROWS;
  const row=ROWS.find(item=>item.id===selected)!;
  return <ChartFrame title={t("服务性能对比","Service performance")} subtitle={t("同一指标、同一单位","One metric · one unit")}
    controls={<Segments label={t("指标","Metric")} items={[{value:"requests",label:t("吞吐量","Throughput")},{value:"latency",label:t("延迟","Latency")}]} selected={metric} onChange={setMetric}/>}
    detail={<><strong className="text-slate-800">{t(row.zh,row.label)} · {row[metric]} {unit}</strong><span className="ml-2">{metric==="requests"?t("每秒平均请求数","Average requests per second"):t("P95 请求延迟","P95 request latency")}</span></>}>
      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
        <span>{unit}</span>
        <button type="button" aria-pressed={sort} onClick={()=>setSort(!sort)} className="min-h-9 rounded-md border border-slate-200 px-2 py-1 text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-sky-700">{sort?t("数值降序 ↓","Value ↓"):t("默认顺序","Default order")}</button>
      </div>
      <div className="mt-1 space-y-1">
        {data.map(item=><motion.button layout={reduced?false:"position"} transition={transition} key={item.id} type="button" onClick={()=>setSelected(item.id)} aria-pressed={item.id===selected} aria-label={`${t(item.zh,item.label)}: ${item[metric]} ${unit}`}
          className="grid min-h-[clamp(40px,6cqw,52px)] w-full grid-cols-[78px_minmax(0,1fr)_40px] items-center gap-2 rounded-md p-1 text-left text-xs hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-sky-700">
          <span className={item.id===selected?"font-semibold text-teal-800":"text-slate-600"}>{t(item.zh,item.label)}</span>
          <span className="flex h-5 items-center overflow-hidden rounded bg-slate-100"><motion.span data-chart-motion="bar" initial={false} animate={{scaleX:item[metric]/max}} transition={transition} style={{transformOrigin:"left center"}} className={`block h-full w-full rounded-r motion-safe:transition-colors motion-safe:duration-200 ${item.id===selected?"bg-teal-700":"bg-teal-300"}`}/></span>
          <span className="text-right font-semibold tabular-nums text-slate-700">{item[metric]}</span>
        </motion.button>)}
      </div>
      <div aria-hidden="true" className="ml-[86px] mr-[45px] flex justify-between border-t border-slate-200 pt-1 text-[10px] tabular-nums text-slate-500"><span>0</span><span>{max/2}</span><span>{max}</span></div>
    </ChartFrame>;
}
